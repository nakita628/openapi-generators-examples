import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const ApprovalConfigSchema = Type.Object(
  {
    approvalRequired: Type.Optional(
      Type.Boolean({
        description:
          'Whether or not approval is needed. If this is set on a build, it will become pending when created, and will need to be explicitly approved to start.',
      }),
    ),
  },
  {
    ref: 'ApprovalConfig',
    description: 'ApprovalConfig describes configuration for manual approval of a build.',
  },
)

export type ApprovalConfig = Static<typeof ApprovalConfigSchema>

export const ApprovalResultSchema = Type.Object(
  {
    approvalTime: Type.Optional(
      Type.String({
        description: 'Output only. The time when the approval decision was made.',
        readOnly: true,
      }),
    ),
    approverAccount: Type.Optional(
      Type.String({
        description:
          'Output only. Email of the user that called the ApproveBuild API to approve or reject a build at the time that the API was called.',
        readOnly: true,
      }),
    ),
    comment: Type.Optional(
      Type.String({
        description: 'Optional. An optional comment for this manual approval result.',
      }),
    ),
    decision: Type.Optional(
      Type.Union(
        [Type.Literal('DECISION_UNSPECIFIED'), Type.Literal('APPROVED'), Type.Literal('REJECTED')],
        { description: 'Required. The decision of this manual approval.' },
      ),
    ),
    url: Type.Optional(
      Type.String({
        description:
          'Optional. An optional URL tied to this manual approval result. This field is essentially the same as comment, except that it will be rendered by the UI differently. An example use case is a link to an external job that approved this Build.',
      }),
    ),
  },
  {
    ref: 'ApprovalResult',
    description:
      'ApprovalResult describes the decision and associated metadata of a manual approval of a build.',
  },
)

export type ApprovalResult = Static<typeof ApprovalResultSchema>

export const TimeSpanSchema = Type.Object(
  {
    endTime: Type.Optional(Type.String({ description: 'End of time span.' })),
    startTime: Type.Optional(Type.String({ description: 'Start of time span.' })),
  },
  { ref: 'TimeSpan', description: 'Start and end times for a build execution phase.' },
)

export type TimeSpan = Static<typeof TimeSpanSchema>

export const ArtifactObjectsSchema = Type.Object(
  {
    location: Type.Optional(
      Type.String({
        description:
          'Cloud Storage bucket and optional object path, in the form "gs://bucket/path/to/somewhere/". (see [Bucket Name Requirements](https://cloud.google.com/storage/docs/bucket-naming#requirements)). Files in the workspace matching any path pattern will be uploaded to Cloud Storage with this location as a prefix.',
      }),
    ),
    paths: Type.Optional(
      Type.Array(Type.String(), {
        description: "Path globs used to match files in the build's workspace.",
      }),
    ),
    timing: Type.Optional(TimeSpanSchema),
  },
  {
    ref: 'ArtifactObjects',
    description:
      'Files in the workspace to upload to Cloud Storage upon successful completion of all build steps.',
  },
)

export type ArtifactObjects = Static<typeof ArtifactObjectsSchema>

export const HashSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Union([Type.Literal('NONE'), Type.Literal('SHA256'), Type.Literal('MD5')], {
        description: 'The type of hash that was performed.',
      }),
    ),
    value: Type.Optional(Type.String({ description: 'The hash value.' })),
  },
  { ref: 'Hash', description: 'Container message for hash values.' },
)

export type Hash = Static<typeof HashSchema>

export const FileHashesSchema = Type.Object(
  {
    fileHash: Type.Optional(Type.Array(HashSchema, { description: 'Collection of file hashes.' })),
  },
  {
    ref: 'FileHashes',
    description:
      'Container message for hashes of byte content of files, used in SourceProvenance messages to verify integrity of source input to the build.',
  },
)

export type FileHashes = Static<typeof FileHashesSchema>

export const ArtifactResultSchema = Type.Object(
  {
    fileHash: Type.Optional(
      Type.Array(FileHashesSchema, { description: 'The file hash of the artifact.' }),
    ),
    location: Type.Optional(
      Type.String({
        description:
          'The path of an artifact in a Google Cloud Storage bucket, with the generation number. For example, `gs://mybucket/path/to/output.jar#generation`.',
      }),
    ),
  },
  {
    ref: 'ArtifactResult',
    description:
      'An artifact that was uploaded during a build. This is a single record in the artifact manifest JSON file.',
  },
)

export type ArtifactResult = Static<typeof ArtifactResultSchema>

export const MavenArtifactSchema = Type.Object(
  {
    artifactId: Type.Optional(
      Type.String({
        description:
          'Maven `artifactId` value used when uploading the artifact to Artifact Registry.',
      }),
    ),
    groupId: Type.Optional(
      Type.String({
        description: 'Maven `groupId` value used when uploading the artifact to Artifact Registry.',
      }),
    ),
    path: Type.Optional(
      Type.String({
        description:
          "Path to an artifact in the build's workspace to be uploaded to Artifact Registry. This can be either an absolute path, e.g. /workspace/my-app/target/my-app-1.0.SNAPSHOT.jar or a relative path from /workspace, e.g. my-app/target/my-app-1.0.SNAPSHOT.jar.",
      }),
    ),
    repository: Type.Optional(
      Type.String({
        description:
          'Artifact Registry repository, in the form "https://$REGION-maven.pkg.dev/$PROJECT/$REPOSITORY" Artifact in the workspace specified by path will be uploaded to Artifact Registry with this location as a prefix.',
      }),
    ),
    version: Type.Optional(
      Type.String({
        description: 'Maven `version` value used when uploading the artifact to Artifact Registry.',
      }),
    ),
  },
  {
    ref: 'MavenArtifact',
    description:
      'A Maven artifact to upload to Artifact Registry upon successful completion of all build steps.',
  },
)

export type MavenArtifact = Static<typeof MavenArtifactSchema>

export const PythonPackageSchema = Type.Object(
  {
    paths: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "Path globs used to match files in the build's workspace. For Python/ Twine, this is usually `dist/*`, and sometimes additionally an `.asc` file.",
      }),
    ),
    repository: Type.Optional(
      Type.String({
        description:
          'Artifact Registry repository, in the form "https://$REGION-python.pkg.dev/$PROJECT/$REPOSITORY" Files in the workspace matching any path pattern will be uploaded to Artifact Registry with this location as a prefix.',
      }),
    ),
  },
  {
    ref: 'PythonPackage',
    description:
      'Python package to upload to Artifact Registry upon successful completion of all build steps. A package can encapsulate multiple objects to be uploaded to a single repository.',
  },
)

export type PythonPackage = Static<typeof PythonPackageSchema>

export const ArtifactsSchema = Type.Object(
  {
    images: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "A list of images to be pushed upon the successful completion of all build steps. The images will be pushed using the builder service account's credentials. The digests of the pushed images will be stored in the Build resource's results field. If any of the images fail to be pushed, the build is marked FAILURE.",
      }),
    ),
    mavenArtifacts: Type.Optional(
      Type.Array(MavenArtifactSchema, {
        description:
          "A list of Maven artifacts to be uploaded to Artifact Registry upon successful completion of all build steps. Artifacts in the workspace matching specified paths globs will be uploaded to the specified Artifact Registry repository using the builder service account's credentials. If any artifacts fail to be pushed, the build is marked FAILURE.",
      }),
    ),
    objects: Type.Optional(ArtifactObjectsSchema),
    pythonPackages: Type.Optional(
      Type.Array(PythonPackageSchema, {
        description:
          'A list of Python packages to be uploaded to Artifact Registry upon successful completion of all build steps. The build service account credentials will be used to perform the upload. If any objects fail to be pushed, the build is marked FAILURE.',
      }),
    ),
  },
  {
    ref: 'Artifacts',
    description:
      'Artifacts produced by a build that should be uploaded upon successful completion of all build steps.',
  },
)

export type Artifacts = Static<typeof ArtifactsSchema>

export const BitbucketServerRepositoryIdSchema = Type.Object(
  {
    projectKey: Type.Optional(
      Type.String({ description: 'Required. Identifier for the project storing the repository.' }),
    ),
    repoSlug: Type.Optional(
      Type.String({ description: 'Required. Identifier for the repository.' }),
    ),
    webhookId: Type.Optional(
      Type.Integer({
        description:
          'Output only. The ID of the webhook that was created for receiving events from this repo. We only create and manage a single webhook for each repo.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'BitbucketServerRepositoryId',
    description:
      'BitbucketServerRepositoryId identifies a specific repository hosted on a Bitbucket Server.',
  },
)

export type BitbucketServerRepositoryId = Static<typeof BitbucketServerRepositoryIdSchema>

export const StatusSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Integer({
        description: 'The status code, which should be an enum value of google.rpc.Code.',
      }),
    ),
    details: Type.Optional(
      Type.Array(
        Type.Record(
          Type.String(),
          Type.Any({
            description: 'Properties of the object. Contains field @type with type URL.',
          }),
        ),
        {
          description:
            'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
        },
      ),
    ),
    message: Type.Optional(
      Type.String({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      }),
    ),
  },
  {
    ref: 'Status',
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  },
)

export type Status = Static<typeof StatusSchema>

export const BitbucketServerConnectedRepositorySchema = Type.Object(
  {
    parent: Type.Optional(
      Type.String({
        description:
          'The name of the `BitbucketServerConfig` that added connected repository. Format: `projects/{project}/locations/{location}/bitbucketServerConfigs/{config}`',
      }),
    ),
    repo: Type.Optional(BitbucketServerRepositoryIdSchema),
    status: Type.Optional(StatusSchema),
  },
  {
    ref: 'BitbucketServerConnectedRepository',
    description:
      '/ BitbucketServerConnectedRepository represents a connected Bitbucket Server / repository.',
  },
)

export type BitbucketServerConnectedRepository = Static<
  typeof BitbucketServerConnectedRepositorySchema
>

export const BatchCreateBitbucketServerConnectedRepositoriesResponseSchema = Type.Object(
  {
    bitbucketServerConnectedRepositories: Type.Optional(
      Type.Array(BitbucketServerConnectedRepositorySchema, {
        description: 'The connected Bitbucket Server repositories.',
      }),
    ),
  },
  {
    ref: 'BatchCreateBitbucketServerConnectedRepositoriesResponse',
    description:
      'Response of BatchCreateBitbucketServerConnectedRepositories RPC method including all successfully connected Bitbucket Server repositories.',
  },
)

export type BatchCreateBitbucketServerConnectedRepositoriesResponse = Static<
  typeof BatchCreateBitbucketServerConnectedRepositoriesResponseSchema
>

export const BatchCreateBitbucketServerConnectedRepositoriesResponseMetadataSchema = Type.Object(
  {
    completeTime: Type.Optional(Type.String({ description: 'Time the operation was completed.' })),
    config: Type.Optional(
      Type.String({
        description:
          'The name of the `BitbucketServerConfig` that added connected repositories. Format: `projects/{project}/locations/{location}/bitbucketServerConfigs/{config}`',
      }),
    ),
    createTime: Type.Optional(Type.String({ description: 'Time the operation was created.' })),
  },
  {
    ref: 'BatchCreateBitbucketServerConnectedRepositoriesResponseMetadata',
    description: 'Metadata for `BatchCreateBitbucketServerConnectedRepositories` operation.',
  },
)

export type BatchCreateBitbucketServerConnectedRepositoriesResponseMetadata = Static<
  typeof BatchCreateBitbucketServerConnectedRepositoriesResponseMetadataSchema
>

export const GitLabRepositoryIdSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description:
          'Required. Identifier for the repository. example: "namespace/project-slug", namespace is usually the username or group ID',
      }),
    ),
    webhookId: Type.Optional(
      Type.Integer({
        description:
          'Output only. The ID of the webhook that was created for receiving events from this repo. We only create and manage a single webhook for each repo.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GitLabRepositoryId',
    description:
      'GitLabRepositoryId identifies a specific repository hosted on GitLab.com or GitLabEnterprise',
  },
)

export type GitLabRepositoryId = Static<typeof GitLabRepositoryIdSchema>

export const GitLabConnectedRepositorySchema = Type.Object(
  {
    parent: Type.Optional(
      Type.String({
        description:
          'The name of the `GitLabConfig` that added connected repository. Format: `projects/{project}/locations/{location}/gitLabConfigs/{config}`',
      }),
    ),
    repo: Type.Optional(GitLabRepositoryIdSchema),
    status: Type.Optional(StatusSchema),
  },
  {
    ref: 'GitLabConnectedRepository',
    description:
      'GitLabConnectedRepository represents a GitLab connected repository request response.',
  },
)

export type GitLabConnectedRepository = Static<typeof GitLabConnectedRepositorySchema>

export const BatchCreateGitLabConnectedRepositoriesResponseSchema = Type.Object(
  {
    gitlabConnectedRepositories: Type.Optional(
      Type.Array(GitLabConnectedRepositorySchema, {
        description: "The GitLab connected repository requests' responses.",
      }),
    ),
  },
  {
    ref: 'BatchCreateGitLabConnectedRepositoriesResponse',
    description: 'Response of BatchCreateGitLabConnectedRepositories RPC method.',
  },
)

export type BatchCreateGitLabConnectedRepositoriesResponse = Static<
  typeof BatchCreateGitLabConnectedRepositoriesResponseSchema
>

export const BatchCreateGitLabConnectedRepositoriesResponseMetadataSchema = Type.Object(
  {
    completeTime: Type.Optional(Type.String({ description: 'Time the operation was completed.' })),
    config: Type.Optional(
      Type.String({
        description:
          'The name of the `GitLabConfig` that added connected repositories. Format: `projects/{project}/locations/{location}/gitLabConfigs/{config}`',
      }),
    ),
    createTime: Type.Optional(Type.String({ description: 'Time the operation was created.' })),
  },
  {
    ref: 'BatchCreateGitLabConnectedRepositoriesResponseMetadata',
    description: 'Metadata for `BatchCreateGitLabConnectedRepositories` operation.',
  },
)

export type BatchCreateGitLabConnectedRepositoriesResponseMetadata = Static<
  typeof BatchCreateGitLabConnectedRepositoriesResponseMetadataSchema
>

export const RepositorySchema = Type.Object(
  {
    annotations: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Allows clients to store small amounts of arbitrary data.',
      }),
    ),
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. Server assigned timestamp for when the connection was created.',
        readOnly: true,
      }),
    ),
    etag: Type.Optional(
      Type.String({
        description:
          'This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Immutable. Resource name of the repository, in the format `projects/*/locations/*/connections/*/repositories/*`.',
      }),
    ),
    remoteUri: Type.Optional(Type.String({ description: 'Required. Git Clone HTTPS URI.' })),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. Server assigned timestamp for when the connection was updated.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'Repository', description: 'A repository associated to a parent connection.' },
)

export type Repository = Static<typeof RepositorySchema>

export const BatchCreateRepositoriesResponseSchema = Type.Object(
  {
    repositories: Type.Optional(
      Type.Array(RepositorySchema, { description: 'Repository resources created.' }),
    ),
  },
  {
    ref: 'BatchCreateRepositoriesResponse',
    description: 'Message for response of creating repositories in batch.',
  },
)

export type BatchCreateRepositoriesResponse = Static<typeof BatchCreateRepositoriesResponseSchema>

export const BuildApprovalSchema = Type.Object(
  {
    config: Type.Optional(ApprovalConfigSchema),
    result: Type.Optional(ApprovalResultSchema),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('PENDING'),
          Type.Literal('APPROVED'),
          Type.Literal('REJECTED'),
          Type.Literal('CANCELLED'),
        ],
        { description: "Output only. The state of this build's approval.", readOnly: true },
      ),
    ),
  },
  {
    ref: 'BuildApproval',
    description: "BuildApproval describes a build's approval configuration, state, and result.",
  },
)

export type BuildApproval = Static<typeof BuildApprovalSchema>

export const InlineSecretSchema = Type.Object(
  {
    envMap: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          "Map of environment variable name to its encrypted value. Secret environment variables must be unique across all of a build's secrets, and must be used by at least one build step. Values can be at most 64 KB in size. There can be at most 100 secret values across all of a build's secrets.",
      }),
    ),
    kmsKeyName: Type.Optional(
      Type.String({
        description:
          'Resource name of Cloud KMS crypto key to decrypt the encrypted value. In format: projects/*/locations/*/keyRings/*/cryptoKeys/*',
      }),
    ),
  },
  {
    ref: 'InlineSecret',
    description:
      'Pairs a set of secret environment variables mapped to encrypted values with the Cloud KMS key to use to decrypt the value.',
  },
)

export type InlineSecret = Static<typeof InlineSecretSchema>

export const SecretManagerSecretSchema = Type.Object(
  {
    env: Type.Optional(
      Type.String({
        description:
          "Environment variable name to associate with the secret. Secret environment variables must be unique across all of a build's secrets, and must be used by at least one build step.",
      }),
    ),
    versionName: Type.Optional(
      Type.String({
        description:
          'Resource name of the SecretVersion. In format: projects/*/secrets/*/versions/*',
      }),
    ),
  },
  {
    ref: 'SecretManagerSecret',
    description: 'Pairs a secret environment variable with a SecretVersion in Secret Manager.',
  },
)

export type SecretManagerSecret = Static<typeof SecretManagerSecretSchema>

export const SecretsSchema = Type.Object(
  {
    inline: Type.Optional(
      Type.Array(InlineSecretSchema, {
        description:
          'Secrets encrypted with KMS key and the associated secret environment variable.',
      }),
    ),
    secretManager: Type.Optional(
      Type.Array(SecretManagerSecretSchema, {
        description: 'Secrets in Secret Manager and associated secret environment variable.',
      }),
    ),
  },
  { ref: 'Secrets', description: 'Secrets and secret environment variables.' },
)

export type Secrets = Static<typeof SecretsSchema>

export const FailureInfoSchema = Type.Object(
  {
    detail: Type.Optional(
      Type.String({
        description: 'Explains the failure issue in more detail using hard-coded text.',
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('FAILURE_TYPE_UNSPECIFIED'),
          Type.Literal('PUSH_FAILED'),
          Type.Literal('PUSH_IMAGE_NOT_FOUND'),
          Type.Literal('PUSH_NOT_AUTHORIZED'),
          Type.Literal('LOGGING_FAILURE'),
          Type.Literal('USER_BUILD_STEP'),
          Type.Literal('FETCH_SOURCE_FAILED'),
        ],
        { description: 'The name of the failure.' },
      ),
    ),
  },
  {
    ref: 'FailureInfo',
    description: 'A fatal problem encountered during the execution of the build.',
  },
)

export type FailureInfo = Static<typeof FailureInfoSchema>

export const PoolOptionSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'The `WorkerPool` resource to execute the build on. You must have `cloudbuild.workerpools.use` on the project hosting the WorkerPool. Format projects/{project}/locations/{location}/workerPools/{workerPoolId}',
      }),
    ),
  },
  {
    ref: 'PoolOption',
    description:
      'Details about how a build should be executed on a `WorkerPool`. See [running builds in a private pool](https://cloud.google.com/build/docs/private-pools/run-builds-in-private-pool) for more information.',
  },
)

export type PoolOption = Static<typeof PoolOptionSchema>

export const VolumeSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'Name of the volume to mount. Volume names must be unique per build step and must be valid names for Docker volumes. Each named volume must be used by at least two build steps.',
      }),
    ),
    path: Type.Optional(
      Type.String({
        description:
          'Path at which to mount the volume. Paths must be absolute and cannot conflict with other volume paths on the same build step or with certain reserved volume paths.',
      }),
    ),
  },
  {
    ref: 'Volume',
    description:
      'Volume describes a Docker container volume which is mounted into build steps in order to persist files across build step execution.',
  },
)

export type Volume = Static<typeof VolumeSchema>

export const BuildOptionsSchema = Type.Object(
  {
    diskSizeGb: Type.Optional(
      Type.String({
        description:
          'Requested disk size for the VM that runs the build. Note that this is *NOT* "disk free"; some of the space will be used by the operating system and build utilities. Also note that this is the minimum disk size that will be allocated for the build -- the build may run with a larger disk than requested. At present, the maximum disk size is 2000GB; builds that request more than the maximum are rejected with an error.',
      }),
    ),
    dynamicSubstitutions: Type.Optional(
      Type.Boolean({
        description:
          'Option to specify whether or not to apply bash style string operations to the substitutions. NOTE: this is always enabled for triggered builds and cannot be overridden in the build configuration file.',
      }),
    ),
    env: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of global environment variable definitions that will exist for all build steps in this build. If a variable is defined in both globally and in a build step, the variable will use the build step value. The elements are of the form "KEY=VALUE" for the environment variable "KEY" being given the value "VALUE".',
      }),
    ),
    logStreamingOption: Type.Optional(
      Type.Union(
        [Type.Literal('STREAM_DEFAULT'), Type.Literal('STREAM_ON'), Type.Literal('STREAM_OFF')],
        { description: 'Option to define build log streaming behavior to Google Cloud Storage.' },
      ),
    ),
    logging: Type.Optional(
      Type.Union(
        [
          Type.Literal('LOGGING_UNSPECIFIED'),
          Type.Literal('LEGACY'),
          Type.Literal('GCS_ONLY'),
          Type.Literal('STACKDRIVER_ONLY'),
          Type.Literal('CLOUD_LOGGING_ONLY'),
          Type.Literal('NONE'),
        ],
        {
          description:
            'Option to specify the logging mode, which determines if and where build logs are stored.',
        },
      ),
    ),
    machineType: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNSPECIFIED'),
          Type.Literal('N1_HIGHCPU_8'),
          Type.Literal('N1_HIGHCPU_32'),
          Type.Literal('E2_HIGHCPU_8'),
          Type.Literal('E2_HIGHCPU_32'),
        ],
        { description: 'Compute Engine machine type on which to run the build.' },
      ),
    ),
    pool: Type.Optional(PoolOptionSchema),
    requestedVerifyOption: Type.Optional(
      Type.Union([Type.Literal('NOT_VERIFIED'), Type.Literal('VERIFIED')], {
        description: 'Requested verifiability options.',
      }),
    ),
    secretEnv: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "A list of global environment variables, which are encrypted using a Cloud Key Management Service crypto key. These values must be specified in the build's `Secret`. These variables will be available to all build steps in this build.",
      }),
    ),
    sourceProvenanceHash: Type.Optional(
      Type.Array(Type.Union([Type.Literal('NONE'), Type.Literal('SHA256'), Type.Literal('MD5')]), {
        description: 'Requested hash for SourceProvenance.',
      }),
    ),
    substitutionOption: Type.Optional(
      Type.Union([Type.Literal('MUST_MATCH'), Type.Literal('ALLOW_LOOSE')], {
        description:
          'Option to specify behavior when there is an error in the substitution checks. NOTE: this is always set to ALLOW_LOOSE for triggered builds and cannot be overridden in the build configuration file.',
      }),
    ),
    volumes: Type.Optional(
      Type.Array(VolumeSchema, {
        description:
          'Global list of volumes to mount for ALL build steps Each volume is created as an empty volume prior to starting the build process. Upon completion of the build, volumes and their contents are discarded. Global volume names and paths cannot conflict with the volumes defined a build step. Using a global volume in a build with only one step is not valid as it is indicative of a build request with an incorrect configuration.',
      }),
    ),
    workerPool: Type.Optional(
      Type.String({ description: 'This field deprecated; please use `pool.name` instead.' }),
    ),
  },
  { ref: 'BuildOptions', description: 'Optional arguments to enable specific features of builds.' },
)

export type BuildOptions = Static<typeof BuildOptionsSchema>

export const BuiltImageSchema = Type.Object(
  {
    digest: Type.Optional(Type.String({ description: 'Docker Registry 2.0 digest.' })),
    name: Type.Optional(
      Type.String({
        description:
          'Name used to push the container image to Google Container Registry, as presented to `docker push`.',
      }),
    ),
    pushTiming: Type.Optional(TimeSpanSchema),
  },
  { ref: 'BuiltImage', description: 'An image built by the pipeline.' },
)

export type BuiltImage = Static<typeof BuiltImageSchema>

export const UploadedMavenArtifactSchema = Type.Object(
  {
    fileHashes: Type.Optional(FileHashesSchema),
    pushTiming: Type.Optional(TimeSpanSchema),
    uri: Type.Optional(Type.String({ description: 'URI of the uploaded artifact.' })),
  },
  {
    ref: 'UploadedMavenArtifact',
    description: 'A Maven artifact uploaded using the MavenArtifact directive.',
  },
)

export type UploadedMavenArtifact = Static<typeof UploadedMavenArtifactSchema>

export const UploadedPythonPackageSchema = Type.Object(
  {
    fileHashes: Type.Optional(FileHashesSchema),
    pushTiming: Type.Optional(TimeSpanSchema),
    uri: Type.Optional(Type.String({ description: 'URI of the uploaded artifact.' })),
  },
  {
    ref: 'UploadedPythonPackage',
    description: 'Artifact uploaded using the PythonPackage directive.',
  },
)

export type UploadedPythonPackage = Static<typeof UploadedPythonPackageSchema>

export const ResultsSchema = Type.Object(
  {
    artifactManifest: Type.Optional(
      Type.String({
        description:
          'Path to the artifact manifest for non-container artifacts uploaded to Cloud Storage. Only populated when artifacts are uploaded to Cloud Storage.',
      }),
    ),
    artifactTiming: Type.Optional(TimeSpanSchema),
    buildStepImages: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of build step digests, in the order corresponding to build step indices.',
      }),
    ),
    buildStepOutputs: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of build step outputs, produced by builder images, in the order corresponding to build step indices. [Cloud Builders](https://cloud.google.com/cloud-build/docs/cloud-builders) can produce this output by writing to `$BUILDER_OUTPUT/output`. Only the first 4KB of data is stored.',
      }),
    ),
    images: Type.Optional(
      Type.Array(BuiltImageSchema, {
        description: 'Container images that were built as a part of the build.',
      }),
    ),
    mavenArtifacts: Type.Optional(
      Type.Array(UploadedMavenArtifactSchema, {
        description: 'Maven artifacts uploaded to Artifact Registry at the end of the build.',
      }),
    ),
    numArtifacts: Type.Optional(
      Type.String({
        description:
          'Number of non-container artifacts uploaded to Cloud Storage. Only populated when artifacts are uploaded to Cloud Storage.',
      }),
    ),
    pythonPackages: Type.Optional(
      Type.Array(UploadedPythonPackageSchema, {
        description: 'Python artifacts uploaded to Artifact Registry at the end of the build.',
      }),
    ),
  },
  { ref: 'Results', description: 'Artifacts created by the build pipeline.' },
)

export type Results = Static<typeof ResultsSchema>

export const SecretSchema = Type.Object(
  {
    kmsKeyName: Type.Optional(
      Type.String({ description: 'Cloud KMS key name to use to decrypt these envs.' }),
    ),
    secretEnv: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          "Map of environment variable name to its encrypted value. Secret environment variables must be unique across all of a build's secrets, and must be used by at least one build step. Values can be at most 64 KB in size. There can be at most 100 secret values across all of a build's secrets.",
      }),
    ),
  },
  {
    ref: 'Secret',
    description:
      'Pairs a set of secret environment variables containing encrypted values with the Cloud KMS key to use to decrypt the value. Note: Use `kmsKeyName` with `available_secrets` instead of using `kmsKeyName` with `secret`. For instructions see: https://cloud.google.com/cloud-build/docs/securing-builds/use-encrypted-credentials.',
  },
)

export type Secret = Static<typeof SecretSchema>

export const RepoSourceSchema = Type.Object(
  {
    branchName: Type.Optional(
      Type.String({
        description:
          'Regex matching branches to build. The syntax of the regular expressions accepted is the syntax accepted by RE2 and described at https://github.com/google/re2/wiki/Syntax',
      }),
    ),
    commitSha: Type.Optional(Type.String({ description: 'Explicit commit SHA to build.' })),
    dir: Type.Optional(
      Type.String({
        description:
          "Directory, relative to the source root, in which to run the build. This must be a relative path. If a step's `dir` is specified and is an absolute path, this value is ignored for that step's execution.",
      }),
    ),
    invertRegex: Type.Optional(
      Type.Boolean({
        description:
          'Only trigger a build if the revision regex does NOT match the revision regex.',
      }),
    ),
    projectId: Type.Optional(
      Type.String({
        description:
          'ID of the project that owns the Cloud Source Repository. If omitted, the project ID requesting the build is assumed.',
      }),
    ),
    repoName: Type.Optional(Type.String({ description: 'Name of the Cloud Source Repository.' })),
    substitutions: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Substitutions to use in a triggered build. Should only be used with RunBuildTrigger',
      }),
    ),
    tagName: Type.Optional(
      Type.String({
        description:
          'Regex matching tags to build. The syntax of the regular expressions accepted is the syntax accepted by RE2 and described at https://github.com/google/re2/wiki/Syntax',
      }),
    ),
  },
  { ref: 'RepoSource', description: 'Location of the source in a Google Cloud Source Repository.' },
)

export type RepoSource = Static<typeof RepoSourceSchema>

export const StorageSourceSchema = Type.Object(
  {
    bucket: Type.Optional(
      Type.String({
        description:
          'Google Cloud Storage bucket containing the source (see [Bucket Name Requirements](https://cloud.google.com/storage/docs/bucket-naming#requirements)).',
      }),
    ),
    generation: Type.Optional(
      Type.String({
        description:
          'Google Cloud Storage generation for the object. If the generation is omitted, the latest generation will be used.',
      }),
    ),
    object: Type.Optional(
      Type.String({
        description:
          'Google Cloud Storage object containing the source. This object must be a zipped (`.zip`) or gzipped archive file (`.tar.gz`) containing source to build.',
      }),
    ),
  },
  {
    ref: 'StorageSource',
    description: 'Location of the source in an archive file in Google Cloud Storage.',
  },
)

export type StorageSource = Static<typeof StorageSourceSchema>

export const StorageSourceManifestSchema = Type.Object(
  {
    bucket: Type.Optional(
      Type.String({
        description:
          'Google Cloud Storage bucket containing the source manifest (see [Bucket Name Requirements](https://cloud.google.com/storage/docs/bucket-naming#requirements)).',
      }),
    ),
    generation: Type.Optional(
      Type.String({
        description:
          'Google Cloud Storage generation for the object. If the generation is omitted, the latest generation will be used.',
      }),
    ),
    object: Type.Optional(
      Type.String({
        description:
          'Google Cloud Storage object containing the source manifest. This object must be a JSON file.',
      }),
    ),
  },
  {
    ref: 'StorageSourceManifest',
    description:
      'Location of the source manifest in Google Cloud Storage. This feature is in Preview; see description [here](https://github.com/GoogleCloudPlatform/cloud-builders/tree/master/gcs-fetcher).',
  },
)

export type StorageSourceManifest = Static<typeof StorageSourceManifestSchema>

export const SourceSchema = Type.Object(
  {
    repoSource: Type.Optional(RepoSourceSchema),
    storageSource: Type.Optional(StorageSourceSchema),
    storageSourceManifest: Type.Optional(StorageSourceManifestSchema),
  },
  { ref: 'Source', description: 'Location of the source in a supported storage service.' },
)

export type Source = Static<typeof SourceSchema>

export const SourceProvenanceSchema = Type.Object(
  {
    fileHashes: Type.Optional(
      Type.Record(Type.String(), FileHashesSchema, {
        description:
          'Output only. Hash(es) of the build source, which can be used to verify that the original source integrity was maintained in the build. Note that `FileHashes` will only be populated if `BuildOptions` has requested a `SourceProvenanceHash`. The keys to this map are file paths used as build source and the values contain the hash values for those files. If the build source came in a single package such as a gzipped tarfile (`.tar.gz`), the `FileHash` will be for the single path to that file.',
        readOnly: true,
      }),
    ),
    resolvedRepoSource: Type.Optional(RepoSourceSchema),
    resolvedStorageSource: Type.Optional(StorageSourceSchema),
    resolvedStorageSourceManifest: Type.Optional(StorageSourceManifestSchema),
  },
  {
    ref: 'SourceProvenance',
    description:
      'Provenance of the source. Ways to find the original source, or verify that some source was used for this build.',
  },
)

export type SourceProvenance = Static<typeof SourceProvenanceSchema>

export const BuildStepSchema = Type.Object(
  {
    allowExitCodes: Type.Optional(
      Type.Array(Type.Integer(), {
        description:
          'Allow this build step to fail without failing the entire build if and only if the exit code is one of the specified codes. If allow_failure is also specified, this field will take precedence.',
      }),
    ),
    allowFailure: Type.Optional(
      Type.Boolean({
        description:
          'Allow this build step to fail without failing the entire build. If false, the entire build will fail if this step fails. Otherwise, the build will succeed, but this step will still have a failure status. Error information will be reported in the failure_detail field.',
      }),
    ),
    args: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "A list of arguments that will be presented to the step when it is started. If the image used to run the step's container has an entrypoint, the `args` are used as arguments to that entrypoint. If the image does not define an entrypoint, the first element in args is used as the entrypoint, and the remainder will be used as arguments.",
      }),
    ),
    dir: Type.Optional(
      Type.String({
        description:
          "Working directory to use when running this step's container. If this value is a relative path, it is relative to the build's working directory. If this value is absolute, it may be outside the build's working directory, in which case the contents of the path may not be persisted across build step executions, unless a `volume` for that path is specified. If the build specifies a `RepoSource` with `dir` and a step with a `dir`, which specifies an absolute path, the `RepoSource` `dir` is ignored for the step's execution.",
      }),
    ),
    entrypoint: Type.Optional(
      Type.String({
        description:
          "Entrypoint to be used instead of the build step image's default entrypoint. If unset, the image's default entrypoint is used.",
      }),
    ),
    env: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of environment variable definitions to be used when running a step. The elements are of the form "KEY=VALUE" for the environment variable "KEY" being given the value "VALUE".',
      }),
    ),
    exitCode: Type.Optional(
      Type.Integer({
        description: 'Output only. Return code from running the step.',
        readOnly: true,
      }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'Unique identifier for this build step, used in `wait_for` to reference this build step as a dependency.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          "Required. The name of the container image that will run this particular build step. If the image is available in the host's Docker daemon's cache, it will be run directly. If not, the host will attempt to pull the image first, using the builder service account's credentials if necessary. The Docker daemon's cache will already have the latest versions of all of the officially supported build steps ([https://github.com/GoogleCloudPlatform/cloud-builders](https://github.com/GoogleCloudPlatform/cloud-builders)). The Docker daemon will also have cached many of the layers for some popular images, like \"ubuntu\", \"debian\", but they will be refreshed at the time you attempt to use them. If you built an image in a previous build step, it will be stored in the host's Docker daemon's cache and is available to use as the name for a later build step.",
      }),
    ),
    pullTiming: Type.Optional(TimeSpanSchema),
    script: Type.Optional(
      Type.String({
        description:
          'A shell script to be executed in the step. When script is provided, the user cannot specify the entrypoint or args.',
      }),
    ),
    secretEnv: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "A list of environment variables which are encrypted using a Cloud Key Management Service crypto key. These values must be specified in the build's `Secret`.",
      }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATUS_UNKNOWN'),
          Type.Literal('PENDING'),
          Type.Literal('QUEUED'),
          Type.Literal('WORKING'),
          Type.Literal('SUCCESS'),
          Type.Literal('FAILURE'),
          Type.Literal('INTERNAL_ERROR'),
          Type.Literal('TIMEOUT'),
          Type.Literal('CANCELLED'),
          Type.Literal('EXPIRED'),
        ],
        {
          description:
            'Output only. Status of the build step. At this time, build step status is only updated on build completion; step status is not updated in real-time as the build progresses.',
          readOnly: true,
        },
      ),
    ),
    timeout: Type.Optional(
      Type.String({
        description:
          'Time limit for executing this build step. If not defined, the step has no time limit and will be allowed to continue to run until either it completes or the build itself times out.',
      }),
    ),
    timing: Type.Optional(TimeSpanSchema),
    volumes: Type.Optional(
      Type.Array(VolumeSchema, {
        description:
          'List of volumes to mount into the build step. Each volume is created as an empty volume prior to execution of the build step. Upon completion of the build, volumes and their contents are discarded. Using a named volume in only one step is not valid as it is indicative of a build request with an incorrect configuration.',
      }),
    ),
    waitFor: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The ID(s) of the step(s) that this build step depends on. This build step will not start until all the build steps in `wait_for` have completed successfully. If `wait_for` is empty, this build step will start when all previous build steps in the `Build.Steps` list have completed successfully.',
      }),
    ),
  },
  { ref: 'BuildStep', description: 'A step in the build pipeline.' },
)

export type BuildStep = Static<typeof BuildStepSchema>

export const WarningSchema = Type.Object(
  {
    priority: Type.Optional(
      Type.Union(
        [
          Type.Literal('PRIORITY_UNSPECIFIED'),
          Type.Literal('INFO'),
          Type.Literal('WARNING'),
          Type.Literal('ALERT'),
        ],
        { description: 'The priority for this warning.' },
      ),
    ),
    text: Type.Optional(Type.String({ description: 'Explanation of the warning generated.' })),
  },
  {
    ref: 'Warning',
    description: 'A non-fatal problem encountered during the execution of the build.',
  },
)

export type Warning = Static<typeof WarningSchema>

export const BuildSchema = Type.Object(
  {
    approval: Type.Optional(BuildApprovalSchema),
    artifacts: Type.Optional(ArtifactsSchema),
    availableSecrets: Type.Optional(SecretsSchema),
    buildTriggerId: Type.Optional(
      Type.String({
        description:
          'Output only. The ID of the `BuildTrigger` that triggered this build, if it was triggered automatically.',
        readOnly: true,
      }),
    ),
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. Time at which the request to create the build was received.',
        readOnly: true,
      }),
    ),
    failureInfo: Type.Optional(FailureInfoSchema),
    finishTime: Type.Optional(
      Type.String({
        description:
          "Output only. Time at which execution of the build was finished. The difference between finish_time and start_time is the duration of the build's execution.",
        readOnly: true,
      }),
    ),
    id: Type.Optional(
      Type.String({ description: 'Output only. Unique identifier of the build.', readOnly: true }),
    ),
    images: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "A list of images to be pushed upon the successful completion of all build steps. The images are pushed using the builder service account's credentials. The digests of the pushed images will be stored in the `Build` resource's results field. If any of the images fail to be pushed, the build status is marked `FAILURE`.",
      }),
    ),
    logUrl: Type.Optional(
      Type.String({
        description: 'Output only. URL to logs for this build in Google Cloud Console.',
        readOnly: true,
      }),
    ),
    logsBucket: Type.Optional(
      Type.String({
        description:
          'Google Cloud Storage bucket where logs should be written (see [Bucket Name Requirements](https://cloud.google.com/storage/docs/bucket-naming#requirements)). Logs file names will be of the format `${logs_bucket}/log-${build_id}.txt`.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          "Output only. The 'Build' name with format: `projects/{project}/locations/{location}/builds/{build}`, where {build} is a unique identifier generated by the service.",
        readOnly: true,
      }),
    ),
    options: Type.Optional(BuildOptionsSchema),
    projectId: Type.Optional(
      Type.String({ description: 'Output only. ID of the project.', readOnly: true }),
    ),
    queueTtl: Type.Optional(
      Type.String({
        description:
          'TTL in queue for this build. If provided and the build is enqueued longer than this value, the build will expire and the build status will be `EXPIRED`. The TTL starts ticking from create_time.',
      }),
    ),
    results: Type.Optional(ResultsSchema),
    secrets: Type.Optional(
      Type.Array(SecretSchema, {
        description:
          'Secrets to decrypt using Cloud Key Management Service. Note: Secret Manager is the recommended technique for managing sensitive data with Cloud Build. Use `available_secrets` to configure builds to access secrets from Secret Manager. For instructions, see: https://cloud.google.com/cloud-build/docs/securing-builds/use-secrets',
      }),
    ),
    serviceAccount: Type.Optional(
      Type.String({
        description:
          'IAM service account whose credentials will be used at build runtime. Must be of the format `projects/{PROJECT_ID}/serviceAccounts/{ACCOUNT}`. ACCOUNT can be email address or uniqueId of the service account. ',
      }),
    ),
    source: Type.Optional(SourceSchema),
    sourceProvenance: Type.Optional(SourceProvenanceSchema),
    startTime: Type.Optional(
      Type.String({
        description: 'Output only. Time at which execution of the build was started.',
        readOnly: true,
      }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATUS_UNKNOWN'),
          Type.Literal('PENDING'),
          Type.Literal('QUEUED'),
          Type.Literal('WORKING'),
          Type.Literal('SUCCESS'),
          Type.Literal('FAILURE'),
          Type.Literal('INTERNAL_ERROR'),
          Type.Literal('TIMEOUT'),
          Type.Literal('CANCELLED'),
          Type.Literal('EXPIRED'),
        ],
        { description: 'Output only. Status of the build.', readOnly: true },
      ),
    ),
    statusDetail: Type.Optional(
      Type.String({
        description: 'Output only. Customer-readable message about the current status.',
        readOnly: true,
      }),
    ),
    steps: Type.Optional(
      Type.Array(BuildStepSchema, {
        description: 'Required. The operations to be performed on the workspace.',
      }),
    ),
    substitutions: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Substitutions data for `Build` resource.',
      }),
    ),
    tags: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Tags for annotation of a `Build`. These are not docker tags.',
      }),
    ),
    timeout: Type.Optional(
      Type.String({
        description:
          'Amount of time that this build should be allowed to run, to second granularity. If this amount of time elapses, work on the build will cease and the build status will be `TIMEOUT`. `timeout` starts ticking from `startTime`. Default time is ten minutes.',
      }),
    ),
    timing: Type.Optional(
      Type.Record(Type.String(), TimeSpanSchema, {
        description:
          'Output only. Stores timing information for phases of the build. Valid keys are: * BUILD: time to execute all build steps. * PUSH: time to push all artifacts including docker images and non docker artifacts. * FETCHSOURCE: time to fetch source. * SETUPBUILD: time to set up build. If the build does not specify source or images, these keys will not be included.',
        readOnly: true,
      }),
    ),
    warnings: Type.Optional(
      Type.Array(WarningSchema, {
        description:
          'Output only. Non-fatal problems encountered during the execution of the build.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'Build',
    description:
      'A build resource in the Cloud Build API. At a high level, a `Build` describes where to find source code, how to build it (for example, the builder image to run on the source), and where to store the built artifacts. Fields can include the following variables, which will be expanded when the build is created: - $PROJECT_ID: the project ID of the build. - $PROJECT_NUMBER: the project number of the build. - $LOCATION: the location/region of the build. - $BUILD_ID: the autogenerated ID of the build. - $REPO_NAME: the source repository name specified by RepoSource. - $BRANCH_NAME: the branch name specified by RepoSource. - $TAG_NAME: the tag name specified by RepoSource. - $REVISION_ID or $COMMIT_SHA: the commit SHA specified by RepoSource or resolved from the specified branch or tag. - $SHORT_SHA: first 7 characters of $REVISION_ID or $COMMIT_SHA.',
  },
)

export type Build = Static<typeof BuildSchema>

export const BuildOperationMetadataSchema = Type.Object(
  { build: Type.Optional(BuildSchema) },
  { ref: 'BuildOperationMetadata', description: 'Metadata for build operations.' },
)

export type BuildOperationMetadata = Static<typeof BuildOperationMetadataSchema>

export const CancelOperationRequestSchema = Type.Object(
  {},
  {
    ref: 'CancelOperationRequest',
    description: 'The request message for Operations.CancelOperation.',
  },
)

export type CancelOperationRequest = Static<typeof CancelOperationRequestSchema>

export const CreateBitbucketServerConfigOperationMetadataSchema = Type.Object(
  {
    bitbucketServerConfig: Type.Optional(
      Type.String({
        description:
          'The resource name of the BitbucketServerConfig to be created. Format: `projects/{project}/locations/{location}/bitbucketServerConfigs/{id}`.',
      }),
    ),
    completeTime: Type.Optional(Type.String({ description: 'Time the operation was completed.' })),
    createTime: Type.Optional(Type.String({ description: 'Time the operation was created.' })),
  },
  {
    ref: 'CreateBitbucketServerConfigOperationMetadata',
    description: 'Metadata for `CreateBitbucketServerConfig` operation.',
  },
)

export type CreateBitbucketServerConfigOperationMetadata = Static<
  typeof CreateBitbucketServerConfigOperationMetadataSchema
>

export const CreateGitHubEnterpriseConfigOperationMetadataSchema = Type.Object(
  {
    completeTime: Type.Optional(Type.String({ description: 'Time the operation was completed.' })),
    createTime: Type.Optional(Type.String({ description: 'Time the operation was created.' })),
    githubEnterpriseConfig: Type.Optional(
      Type.String({
        description:
          'The resource name of the GitHubEnterprise to be created. Format: `projects/{project}/locations/{location}/githubEnterpriseConfigs/{id}`.',
      }),
    ),
  },
  {
    ref: 'CreateGitHubEnterpriseConfigOperationMetadata',
    description: 'Metadata for `CreateGithubEnterpriseConfig` operation.',
  },
)

export type CreateGitHubEnterpriseConfigOperationMetadata = Static<
  typeof CreateGitHubEnterpriseConfigOperationMetadataSchema
>

export const CreateGitLabConfigOperationMetadataSchema = Type.Object(
  {
    completeTime: Type.Optional(Type.String({ description: 'Time the operation was completed.' })),
    createTime: Type.Optional(Type.String({ description: 'Time the operation was created.' })),
    gitlabConfig: Type.Optional(
      Type.String({
        description:
          'The resource name of the GitLabConfig to be created. Format: `projects/{project}/locations/{location}/gitlabConfigs/{id}`.',
      }),
    ),
  },
  {
    ref: 'CreateGitLabConfigOperationMetadata',
    description: 'Metadata for `CreateGitLabConfig` operation.',
  },
)

export type CreateGitLabConfigOperationMetadata = Static<
  typeof CreateGitLabConfigOperationMetadataSchema
>

export const CreateWorkerPoolOperationMetadataSchema = Type.Object(
  {
    completeTime: Type.Optional(Type.String({ description: 'Time the operation was completed.' })),
    createTime: Type.Optional(Type.String({ description: 'Time the operation was created.' })),
    workerPool: Type.Optional(
      Type.String({
        description:
          'The resource name of the `WorkerPool` to create. Format: `projects/{project}/locations/{location}/workerPools/{worker_pool}`.',
      }),
    ),
  },
  {
    ref: 'CreateWorkerPoolOperationMetadata',
    description: 'Metadata for the `CreateWorkerPool` operation.',
  },
)

export type CreateWorkerPoolOperationMetadata = Static<
  typeof CreateWorkerPoolOperationMetadataSchema
>

export const DeleteBitbucketServerConfigOperationMetadataSchema = Type.Object(
  {
    bitbucketServerConfig: Type.Optional(
      Type.String({
        description:
          'The resource name of the BitbucketServerConfig to be deleted. Format: `projects/{project}/locations/{location}/bitbucketServerConfigs/{id}`.',
      }),
    ),
    completeTime: Type.Optional(Type.String({ description: 'Time the operation was completed.' })),
    createTime: Type.Optional(Type.String({ description: 'Time the operation was created.' })),
  },
  {
    ref: 'DeleteBitbucketServerConfigOperationMetadata',
    description: 'Metadata for `DeleteBitbucketServerConfig` operation.',
  },
)

export type DeleteBitbucketServerConfigOperationMetadata = Static<
  typeof DeleteBitbucketServerConfigOperationMetadataSchema
>

export const DeleteGitHubEnterpriseConfigOperationMetadataSchema = Type.Object(
  {
    completeTime: Type.Optional(Type.String({ description: 'Time the operation was completed.' })),
    createTime: Type.Optional(Type.String({ description: 'Time the operation was created.' })),
    githubEnterpriseConfig: Type.Optional(
      Type.String({
        description:
          'The resource name of the GitHubEnterprise to be deleted. Format: `projects/{project}/locations/{location}/githubEnterpriseConfigs/{id}`.',
      }),
    ),
  },
  {
    ref: 'DeleteGitHubEnterpriseConfigOperationMetadata',
    description: 'Metadata for `DeleteGitHubEnterpriseConfig` operation.',
  },
)

export type DeleteGitHubEnterpriseConfigOperationMetadata = Static<
  typeof DeleteGitHubEnterpriseConfigOperationMetadataSchema
>

export const DeleteGitLabConfigOperationMetadataSchema = Type.Object(
  {
    completeTime: Type.Optional(Type.String({ description: 'Time the operation was completed.' })),
    createTime: Type.Optional(Type.String({ description: 'Time the operation was created.' })),
    gitlabConfig: Type.Optional(
      Type.String({
        description:
          'The resource name of the GitLabConfig to be created. Format: `projects/{project}/locations/{location}/gitlabConfigs/{id}`.',
      }),
    ),
  },
  {
    ref: 'DeleteGitLabConfigOperationMetadata',
    description: 'Metadata for `DeleteGitLabConfig` operation.',
  },
)

export type DeleteGitLabConfigOperationMetadata = Static<
  typeof DeleteGitLabConfigOperationMetadataSchema
>

export const DeleteWorkerPoolOperationMetadataSchema = Type.Object(
  {
    completeTime: Type.Optional(Type.String({ description: 'Time the operation was completed.' })),
    createTime: Type.Optional(Type.String({ description: 'Time the operation was created.' })),
    workerPool: Type.Optional(
      Type.String({
        description:
          'The resource name of the `WorkerPool` being deleted. Format: `projects/{project}/locations/{location}/workerPools/{worker_pool}`.',
      }),
    ),
  },
  {
    ref: 'DeleteWorkerPoolOperationMetadata',
    description: 'Metadata for the `DeleteWorkerPool` operation.',
  },
)

export type DeleteWorkerPoolOperationMetadata = Static<
  typeof DeleteWorkerPoolOperationMetadataSchema
>

export const EmptySchema = Type.Object(
  {},
  {
    ref: 'Empty',
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export type Empty = Static<typeof EmptySchema>

export const GoogleDevtoolsCloudbuildV2OperationMetadataSchema = Type.Object(
  {
    apiVersion: Type.Optional(
      Type.String({
        description: 'Output only. API version used to start the operation.',
        readOnly: true,
      }),
    ),
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The time the operation was created.',
        readOnly: true,
      }),
    ),
    endTime: Type.Optional(
      Type.String({
        description: 'Output only. The time the operation finished running.',
        readOnly: true,
      }),
    ),
    requestedCancellation: Type.Optional(
      Type.Boolean({
        description:
          'Output only. Identifies whether the user has requested cancellation of the operation. Operations that have successfully been cancelled have Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
        readOnly: true,
      }),
    ),
    statusMessage: Type.Optional(
      Type.String({
        description: 'Output only. Human-readable status of the operation, if any.',
        readOnly: true,
      }),
    ),
    target: Type.Optional(
      Type.String({
        description: 'Output only. Server-defined resource path for the target of the operation.',
        readOnly: true,
      }),
    ),
    verb: Type.Optional(
      Type.String({
        description: 'Output only. Name of the verb executed by the operation.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleDevtoolsCloudbuildV2OperationMetadata',
    description: 'Represents the metadata of the long-running operation.',
  },
)

export type GoogleDevtoolsCloudbuildV2OperationMetadata = Static<
  typeof GoogleDevtoolsCloudbuildV2OperationMetadataSchema
>

export const HTTPDeliverySchema = Type.Object(
  {
    uri: Type.Optional(
      Type.String({
        description: 'The URI to which JSON-containing HTTP POST requests should be sent.',
      }),
    ),
  },
  {
    ref: 'HTTPDelivery',
    description: 'HTTPDelivery is the delivery configuration for an HTTP notification.',
  },
)

export type HTTPDelivery = Static<typeof HTTPDeliverySchema>

export const NetworkConfigSchema = Type.Object(
  {
    peeredNetwork: Type.Optional(
      Type.String({
        description:
          'Required. Immutable. The network definition that the workers are peered to. If this section is left empty, the workers will be peered to WorkerPool.project_id on the default network. Must be in the format `projects/{project}/global/networks/{network}`, where {project} is a project number, such as `12345`, and {network} is the name of a VPC network in the project.',
      }),
    ),
  },
  {
    ref: 'NetworkConfig',
    description: 'Network describes the network configuration for a `WorkerPool`.',
  },
)

export type NetworkConfig = Static<typeof NetworkConfigSchema>

export const WorkerConfigSchema = Type.Object(
  {
    diskSizeGb: Type.Optional(
      Type.String({
        description:
          'Size of the disk attached to the worker, in GB. See https://cloud.google.com/compute/docs/disks/ If `0` is specified, Cloud Build will use a standard disk size.',
      }),
    ),
    machineType: Type.Optional(
      Type.String({
        description:
          'Machine Type of the worker, such as n1-standard-1. See https://cloud.google.com/compute/docs/machine-types. If left blank, Cloud Build will use a standard unspecified machine to create the worker pool.',
      }),
    ),
  },
  {
    ref: 'WorkerConfig',
    description:
      'WorkerConfig defines the configuration to be used for a creating workers in the pool.',
  },
)

export type WorkerConfig = Static<typeof WorkerConfigSchema>

export const WorkerPoolSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({
        description:
          'Output only. Time at which the request to create the `WorkerPool` was received.',
        readOnly: true,
      }),
    ),
    deleteTime: Type.Optional(
      Type.String({
        description:
          'Output only. Time at which the request to delete the `WorkerPool` was received.',
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. The resource name of the `WorkerPool`. Format of the name is `projects/{project_id}/workerPools/{worker_pool_id}`, where the value of {worker_pool_id} is provided in the CreateWorkerPool request.',
        readOnly: true,
      }),
    ),
    networkConfig: Type.Optional(NetworkConfigSchema),
    region: Type.Optional(
      Type.String({
        description:
          'Required. Immutable. The region where the `WorkerPool` runs. Only "us-central1" is currently supported. Note that `region` cannot be changed once the `WorkerPool` is created.',
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('CREATING'),
          Type.Literal('RUNNING'),
          Type.Literal('DELETING'),
          Type.Literal('DELETED'),
        ],
        { description: 'Output only. WorkerPool state.', readOnly: true },
      ),
    ),
    updateTime: Type.Optional(
      Type.String({
        description:
          'Output only. Time at which the request to update the `WorkerPool` was received.',
        readOnly: true,
      }),
    ),
    workerConfig: Type.Optional(WorkerConfigSchema),
  },
  {
    ref: 'WorkerPool',
    description:
      'Configuration for a WorkerPool to run the builds. Workers are machines that Cloud Build uses to run your builds. By default, all workers run in a project owned by Cloud Build. To have full control over the workers that execute your builds -- such as enabling them to access private resources on your private network -- you can request Cloud Build to run the workers in your own project by creating a custom workers pool.',
  },
)

export type WorkerPool = Static<typeof WorkerPoolSchema>

export const ListWorkerPoolsResponseSchema = Type.Object(
  {
    workerPools: Type.Optional(
      Type.Array(WorkerPoolSchema, { description: '`WorkerPools` for the specified project.' }),
    ),
  },
  { ref: 'ListWorkerPoolsResponse', description: 'Response containing existing `WorkerPools`.' },
)

export type ListWorkerPoolsResponse = Static<typeof ListWorkerPoolsResponseSchema>

export const NotifierSecretRefSchema = Type.Object(
  {
    secretRef: Type.Optional(
      Type.String({
        description:
          'The value of `secret_ref` should be a `name` that is registered in a `Secret` in the `secrets` list of the `Spec`.',
      }),
    ),
  },
  {
    ref: 'NotifierSecretRef',
    description:
      'NotifierSecretRef contains the reference to a secret stored in the corresponding NotifierSpec.',
  },
)

export type NotifierSecretRef = Static<typeof NotifierSecretRefSchema>

export const SlackDeliverySchema = Type.Object(
  { webhookUri: Type.Optional(NotifierSecretRefSchema) },
  {
    ref: 'SlackDelivery',
    description:
      'SlackDelivery is the delivery configuration for delivering Slack messages via webhooks. See Slack webhook documentation at: https://api.slack.com/messaging/webhooks.',
  },
)

export type SlackDelivery = Static<typeof SlackDeliverySchema>

export const SMTPDeliverySchema = Type.Object(
  {
    fromAddress: Type.Optional(
      Type.String({
        description:
          'This is the SMTP account/email that appears in the `From:` of the email. If empty, it is assumed to be sender.',
      }),
    ),
    password: Type.Optional(NotifierSecretRefSchema),
    port: Type.Optional(Type.String({ description: 'The SMTP port of the server.' })),
    recipientAddresses: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'This is the list of addresses to which we send the email (i.e. in the `To:` of the email).',
      }),
    ),
    senderAddress: Type.Optional(
      Type.String({
        description: 'This is the SMTP account/email that is used to send the message.',
      }),
    ),
    server: Type.Optional(Type.String({ description: 'The address of the SMTP server.' })),
  },
  {
    ref: 'SMTPDelivery',
    description: 'SMTPDelivery is the delivery configuration for an SMTP (email) notification.',
  },
)

export type SMTPDelivery = Static<typeof SMTPDeliverySchema>

export const NotificationSchema = Type.Object(
  {
    filter: Type.Optional(
      Type.String({
        description:
          'The filter string to use for notification filtering. Currently, this is assumed to be a CEL program. See https://opensource.google/projects/cel for more.',
      }),
    ),
    httpDelivery: Type.Optional(HTTPDeliverySchema),
    slackDelivery: Type.Optional(SlackDeliverySchema),
    smtpDelivery: Type.Optional(SMTPDeliverySchema),
    structDelivery: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' }), {
        description: 'Escape hatch for users to supply custom delivery configs.',
      }),
    ),
  },
  {
    ref: 'Notification',
    description:
      'Notification is the container which holds the data that is relevant to this particular notification.',
  },
)

export type Notification = Static<typeof NotificationSchema>

export const NotifierMetadataSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'The human-readable and user-given name for the notifier. For example: "repo-merge-email-notifier".',
      }),
    ),
    notifier: Type.Optional(
      Type.String({
        description:
          'The string representing the name and version of notifier to deploy. Expected to be of the form of "/:". For example: "gcr.io/my-project/notifiers/smtp:1.2.34".',
      }),
    ),
  },
  {
    ref: 'NotifierMetadata',
    description:
      'NotifierMetadata contains the data which can be used to reference or describe this notifier.',
  },
)

export type NotifierMetadata = Static<typeof NotifierMetadataSchema>

export const NotifierSecretSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'Name is the local name of the secret, such as the verbatim string "my-smtp-password".',
      }),
    ),
    value: Type.Optional(
      Type.String({
        description:
          'Value is interpreted to be a resource path for fetching the actual (versioned) secret data for this secret. For example, this would be a Google Cloud Secret Manager secret version resource path like: "projects/my-project/secrets/my-secret/versions/latest".',
      }),
    ),
  },
  {
    ref: 'NotifierSecret',
    description:
      'NotifierSecret is the container that maps a secret name (reference) to its Google Cloud Secret Manager resource path.',
  },
)

export type NotifierSecret = Static<typeof NotifierSecretSchema>

export const NotifierSpecSchema = Type.Object(
  {
    notification: Type.Optional(NotificationSchema),
    secrets: Type.Optional(
      Type.Array(NotifierSecretSchema, {
        description: 'Configurations for secret resources used by this particular notifier.',
      }),
    ),
  },
  {
    ref: 'NotifierSpec',
    description: 'NotifierSpec is the configuration container for notifications.',
  },
)

export type NotifierSpec = Static<typeof NotifierSpecSchema>

export const NotifierConfigSchema = Type.Object(
  {
    apiVersion: Type.Optional(
      Type.String({ description: 'The API version of this configuration format.' }),
    ),
    kind: Type.Optional(
      Type.String({ description: 'The type of notifier to use (e.g. SMTPNotifier).' }),
    ),
    metadata: Type.Optional(NotifierMetadataSchema),
    spec: Type.Optional(NotifierSpecSchema),
  },
  { ref: 'NotifierConfig', description: 'NotifierConfig is the top-level configuration message.' },
)

export type NotifierConfig = Static<typeof NotifierConfigSchema>

export const OperationSchema = Type.Object(
  {
    done: Type.Optional(
      Type.Boolean({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      }),
    ),
    error: Type.Optional(StatusSchema),
    metadata: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
        },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
      }),
    ),
    response: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
        },
      ),
    ),
  },
  {
    ref: 'Operation',
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  },
)

export type Operation = Static<typeof OperationSchema>

export const OperationMetadataSchema = Type.Object(
  {
    apiVersion: Type.Optional(
      Type.String({
        description: 'Output only. API version used to start the operation.',
        readOnly: true,
      }),
    ),
    cancelRequested: Type.Optional(
      Type.Boolean({
        description:
          'Output only. Identifies whether the user has requested cancellation of the operation. Operations that have been cancelled successfully have Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
        readOnly: true,
      }),
    ),
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The time the operation was created.',
        readOnly: true,
      }),
    ),
    endTime: Type.Optional(
      Type.String({
        description: 'Output only. The time the operation finished running.',
        readOnly: true,
      }),
    ),
    statusDetail: Type.Optional(
      Type.String({
        description: 'Output only. Human-readable status of the operation, if any.',
        readOnly: true,
      }),
    ),
    target: Type.Optional(
      Type.String({
        description: 'Output only. Server-defined resource path for the target of the operation.',
        readOnly: true,
      }),
    ),
    verb: Type.Optional(
      Type.String({
        description: 'Output only. Name of the verb executed by the operation.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'OperationMetadata',
    description: 'Represents the metadata of the long-running operation.',
  },
)

export type OperationMetadata = Static<typeof OperationMetadataSchema>

export const ProcessAppManifestCallbackOperationMetadataSchema = Type.Object(
  {
    completeTime: Type.Optional(Type.String({ description: 'Time the operation was completed.' })),
    createTime: Type.Optional(Type.String({ description: 'Time the operation was created.' })),
    githubEnterpriseConfig: Type.Optional(
      Type.String({
        description:
          'The resource name of the GitHubEnterprise to be created. Format: `projects/{project}/locations/{location}/githubEnterpriseConfigs/{id}`.',
      }),
    ),
  },
  {
    ref: 'ProcessAppManifestCallbackOperationMetadata',
    description: 'Metadata for `ProcessAppManifestCallback` operation.',
  },
)

export type ProcessAppManifestCallbackOperationMetadata = Static<
  typeof ProcessAppManifestCallbackOperationMetadataSchema
>

export const RunWorkflowCustomOperationMetadataSchema = Type.Object(
  {
    apiVersion: Type.Optional(
      Type.String({
        description: 'Output only. API version used to start the operation.',
        readOnly: true,
      }),
    ),
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The time the operation was created.',
        readOnly: true,
      }),
    ),
    endTime: Type.Optional(
      Type.String({
        description: 'Output only. The time the operation finished running.',
        readOnly: true,
      }),
    ),
    pipelineRunId: Type.Optional(
      Type.String({
        description: 'Output only. ID of the pipeline run created by RunWorkflow.',
        readOnly: true,
      }),
    ),
    requestedCancellation: Type.Optional(
      Type.Boolean({
        description:
          'Output only. Identifies whether the user has requested cancellation of the operation. Operations that have successfully been cancelled have Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
        readOnly: true,
      }),
    ),
    target: Type.Optional(
      Type.String({
        description: 'Output only. Server-defined resource path for the target of the operation.',
        readOnly: true,
      }),
    ),
    verb: Type.Optional(
      Type.String({
        description: 'Output only. Name of the verb executed by the operation.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'RunWorkflowCustomOperationMetadata',
    description: 'Represents the custom metadata of the RunWorkflow long-running operation.',
  },
)

export type RunWorkflowCustomOperationMetadata = Static<
  typeof RunWorkflowCustomOperationMetadataSchema
>

export const UpdateBitbucketServerConfigOperationMetadataSchema = Type.Object(
  {
    bitbucketServerConfig: Type.Optional(
      Type.String({
        description:
          'The resource name of the BitbucketServerConfig to be updated. Format: `projects/{project}/locations/{location}/bitbucketServerConfigs/{id}`.',
      }),
    ),
    completeTime: Type.Optional(Type.String({ description: 'Time the operation was completed.' })),
    createTime: Type.Optional(Type.String({ description: 'Time the operation was created.' })),
  },
  {
    ref: 'UpdateBitbucketServerConfigOperationMetadata',
    description: 'Metadata for `UpdateBitbucketServerConfig` operation.',
  },
)

export type UpdateBitbucketServerConfigOperationMetadata = Static<
  typeof UpdateBitbucketServerConfigOperationMetadataSchema
>

export const UpdateGitHubEnterpriseConfigOperationMetadataSchema = Type.Object(
  {
    completeTime: Type.Optional(Type.String({ description: 'Time the operation was completed.' })),
    createTime: Type.Optional(Type.String({ description: 'Time the operation was created.' })),
    githubEnterpriseConfig: Type.Optional(
      Type.String({
        description:
          'The resource name of the GitHubEnterprise to be updated. Format: `projects/{project}/locations/{location}/githubEnterpriseConfigs/{id}`.',
      }),
    ),
  },
  {
    ref: 'UpdateGitHubEnterpriseConfigOperationMetadata',
    description: 'Metadata for `UpdateGitHubEnterpriseConfig` operation.',
  },
)

export type UpdateGitHubEnterpriseConfigOperationMetadata = Static<
  typeof UpdateGitHubEnterpriseConfigOperationMetadataSchema
>

export const UpdateGitLabConfigOperationMetadataSchema = Type.Object(
  {
    completeTime: Type.Optional(Type.String({ description: 'Time the operation was completed.' })),
    createTime: Type.Optional(Type.String({ description: 'Time the operation was created.' })),
    gitlabConfig: Type.Optional(
      Type.String({
        description:
          'The resource name of the GitLabConfig to be created. Format: `projects/{project}/locations/{location}/gitlabConfigs/{id}`.',
      }),
    ),
  },
  {
    ref: 'UpdateGitLabConfigOperationMetadata',
    description: 'Metadata for `UpdateGitLabConfig` operation.',
  },
)

export type UpdateGitLabConfigOperationMetadata = Static<
  typeof UpdateGitLabConfigOperationMetadataSchema
>

export const UpdateWorkerPoolOperationMetadataSchema = Type.Object(
  {
    completeTime: Type.Optional(Type.String({ description: 'Time the operation was completed.' })),
    createTime: Type.Optional(Type.String({ description: 'Time the operation was created.' })),
    workerPool: Type.Optional(
      Type.String({
        description:
          'The resource name of the `WorkerPool` being updated. Format: `projects/{project}/locations/{location}/workerPools/{worker_pool}`.',
      }),
    ),
  },
  {
    ref: 'UpdateWorkerPoolOperationMetadata',
    description: 'Metadata for the `UpdateWorkerPool` operation.',
  },
)

export type UpdateWorkerPoolOperationMetadata = Static<
  typeof UpdateWorkerPoolOperationMetadataSchema
>

export const XgafvParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('1'), Type.Literal('2')])),
)
export const AccessTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AltParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
  ),
)
export const CallbackParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FieldsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const KeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OauthTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PrettyPrintParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const QuotaUserParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadProtocolParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
      },
    },
  },
  type: 'oauth2',
}
export const Oauth2cSecurityScheme = {
  description: 'Oauth 2.0 authorizationCode authentication',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}
