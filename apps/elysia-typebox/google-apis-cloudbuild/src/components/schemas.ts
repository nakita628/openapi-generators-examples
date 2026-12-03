import { t } from 'elysia'

export const ApprovalConfigSchema = t.Object(
  {
    approvalRequired: t.Optional(
      t.Boolean({
        description:
          'Whether or not approval is needed. If this is set on a build, it will become pending when created, and will need to be explicitly approved to start.',
      }),
    ),
  },
  { description: 'ApprovalConfig describes configuration for manual approval of a build.' },
)

export const ApprovalResultSchema = t.Object(
  {
    approvalTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time when the approval decision was made.',
        readOnly: true,
      }),
    ),
    approverAccount: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Email of the user that called the ApproveBuild API to approve or reject a build at the time that the API was called.',
        readOnly: true,
      }),
    ),
    comment: t.Optional(
      t.String({ description: 'Optional. An optional comment for this manual approval result.' }),
    ),
    decision: t.Optional(
      t.UnionEnum(['DECISION_UNSPECIFIED', 'APPROVED', 'REJECTED'], {
        description: 'Required. The decision of this manual approval.',
        default: undefined,
      }),
    ),
    url: t.Optional(
      t.String({
        description:
          'Optional. An optional URL tied to this manual approval result. This field is essentially the same as comment, except that it will be rendered by the UI differently. An example use case is a link to an external job that approved this Build.',
      }),
    ),
  },
  {
    description:
      'ApprovalResult describes the decision and associated metadata of a manual approval of a build.',
  },
)

export const TimeSpanSchema = t.Object(
  {
    endTime: t.Optional(t.String({ description: 'End of time span.' })),
    startTime: t.Optional(t.String({ description: 'Start of time span.' })),
  },
  { description: 'Start and end times for a build execution phase.' },
)

export const ArtifactObjectsSchema = t.Object(
  {
    location: t.Optional(
      t.String({
        description:
          'Cloud Storage bucket and optional object path, in the form "gs://bucket/path/to/somewhere/". (see [Bucket Name Requirements](https://cloud.google.com/storage/docs/bucket-naming#requirements)). Files in the workspace matching any path pattern will be uploaded to Cloud Storage with this location as a prefix.',
      }),
    ),
    paths: t.Optional(
      t.Array(t.String(), {
        description: "Path globs used to match files in the build's workspace.",
      }),
    ),
    timing: t.ReadonlyOptional(TimeSpanSchema),
  },
  {
    description:
      'Files in the workspace to upload to Cloud Storage upon successful completion of all build steps.',
  },
)

export const HashSchema = t.Object(
  {
    type: t.Optional(
      t.UnionEnum(['NONE', 'SHA256', 'MD5'], {
        description: 'The type of hash that was performed.',
        default: undefined,
      }),
    ),
    value: t.Optional(t.String({ format: 'byte', description: 'The hash value.' })),
  },
  { description: 'Container message for hash values.' },
)

export const FileHashesSchema = t.Object(
  { fileHash: t.Optional(t.Array(HashSchema, { description: 'Collection of file hashes.' })) },
  {
    description:
      'Container message for hashes of byte content of files, used in SourceProvenance messages to verify integrity of source input to the build.',
  },
)

export const ArtifactResultSchema = t.Object(
  {
    fileHash: t.Optional(
      t.Array(FileHashesSchema, { description: 'The file hash of the artifact.' }),
    ),
    location: t.Optional(
      t.String({
        description:
          'The path of an artifact in a Google Cloud Storage bucket, with the generation number. For example, `gs://mybucket/path/to/output.jar#generation`.',
      }),
    ),
  },
  {
    description:
      'An artifact that was uploaded during a build. This is a single record in the artifact manifest JSON file.',
  },
)

export const MavenArtifactSchema = t.Object(
  {
    artifactId: t.Optional(
      t.String({
        description:
          'Maven `artifactId` value used when uploading the artifact to Artifact Registry.',
      }),
    ),
    groupId: t.Optional(
      t.String({
        description: 'Maven `groupId` value used when uploading the artifact to Artifact Registry.',
      }),
    ),
    path: t.Optional(
      t.String({
        description:
          "Path to an artifact in the build's workspace to be uploaded to Artifact Registry. This can be either an absolute path, e.g. /workspace/my-app/target/my-app-1.0.SNAPSHOT.jar or a relative path from /workspace, e.g. my-app/target/my-app-1.0.SNAPSHOT.jar.",
      }),
    ),
    repository: t.Optional(
      t.String({
        description:
          'Artifact Registry repository, in the form "https://$REGION-maven.pkg.dev/$PROJECT/$REPOSITORY" Artifact in the workspace specified by path will be uploaded to Artifact Registry with this location as a prefix.',
      }),
    ),
    version: t.Optional(
      t.String({
        description: 'Maven `version` value used when uploading the artifact to Artifact Registry.',
      }),
    ),
  },
  {
    description:
      'A Maven artifact to upload to Artifact Registry upon successful completion of all build steps.',
  },
)

export const PythonPackageSchema = t.Object(
  {
    paths: t.Optional(
      t.Array(t.String(), {
        description:
          "Path globs used to match files in the build's workspace. For Python/ Twine, this is usually `dist/*`, and sometimes additionally an `.asc` file.",
      }),
    ),
    repository: t.Optional(
      t.String({
        description:
          'Artifact Registry repository, in the form "https://$REGION-python.pkg.dev/$PROJECT/$REPOSITORY" Files in the workspace matching any path pattern will be uploaded to Artifact Registry with this location as a prefix.',
      }),
    ),
  },
  {
    description:
      'Python package to upload to Artifact Registry upon successful completion of all build steps. A package can encapsulate multiple objects to be uploaded to a single repository.',
  },
)

export const ArtifactsSchema = t.Object(
  {
    images: t.Optional(
      t.Array(t.String(), {
        description:
          "A list of images to be pushed upon the successful completion of all build steps. The images will be pushed using the builder service account's credentials. The digests of the pushed images will be stored in the Build resource's results field. If any of the images fail to be pushed, the build is marked FAILURE.",
      }),
    ),
    mavenArtifacts: t.Optional(
      t.Array(MavenArtifactSchema, {
        description:
          "A list of Maven artifacts to be uploaded to Artifact Registry upon successful completion of all build steps. Artifacts in the workspace matching specified paths globs will be uploaded to the specified Artifact Registry repository using the builder service account's credentials. If any artifacts fail to be pushed, the build is marked FAILURE.",
      }),
    ),
    objects: t.Optional(ArtifactObjectsSchema),
    pythonPackages: t.Optional(
      t.Array(PythonPackageSchema, {
        description:
          'A list of Python packages to be uploaded to Artifact Registry upon successful completion of all build steps. The build service account credentials will be used to perform the upload. If any objects fail to be pushed, the build is marked FAILURE.',
      }),
    ),
  },
  {
    description:
      'Artifacts produced by a build that should be uploaded upon successful completion of all build steps.',
  },
)

export const BitbucketServerRepositoryIdSchema = t.Object(
  {
    projectKey: t.Optional(
      t.String({ description: 'Required. Identifier for the project storing the repository.' }),
    ),
    repoSlug: t.Optional(t.String({ description: 'Required. Identifier for the repository.' })),
    webhookId: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Output only. The ID of the webhook that was created for receiving events from this repo. We only create and manage a single webhook for each repo.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'BitbucketServerRepositoryId identifies a specific repository hosted on a Bitbucket Server.',
  },
)

export const StatusSchema = t.Object(
  {
    code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The status code, which should be an enum value of google.rpc.Code.',
      }),
    ),
    details: t.Optional(
      t.Array(t.Record(t.String(), t.Unknown()), {
        description:
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
      }),
    ),
    message: t.Optional(
      t.String({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      }),
    ),
  },
  {
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  },
)

export const BitbucketServerConnectedRepositorySchema = t.Object(
  {
    parent: t.Optional(
      t.String({
        description:
          'The name of the `BitbucketServerConfig` that added connected repository. Format: `projects/{project}/locations/{location}/bitbucketServerConfigs/{config}`',
      }),
    ),
    repo: t.Optional(BitbucketServerRepositoryIdSchema),
    status: t.ReadonlyOptional(StatusSchema),
  },
  {
    description:
      '/ BitbucketServerConnectedRepository represents a connected Bitbucket Server / repository.',
  },
)

export const BatchCreateBitbucketServerConnectedRepositoriesResponseSchema = t.Object(
  {
    bitbucketServerConnectedRepositories: t.Optional(
      t.Array(BitbucketServerConnectedRepositorySchema, {
        description: 'The connected Bitbucket Server repositories.',
      }),
    ),
  },
  {
    description:
      'Response of BatchCreateBitbucketServerConnectedRepositories RPC method including all successfully connected Bitbucket Server repositories.',
  },
)

export const BatchCreateBitbucketServerConnectedRepositoriesResponseMetadataSchema = t.Object(
  {
    completeTime: t.Optional(t.String({ description: 'Time the operation was completed.' })),
    config: t.Optional(
      t.String({
        description:
          'The name of the `BitbucketServerConfig` that added connected repositories. Format: `projects/{project}/locations/{location}/bitbucketServerConfigs/{config}`',
      }),
    ),
    createTime: t.Optional(t.String({ description: 'Time the operation was created.' })),
  },
  { description: 'Metadata for `BatchCreateBitbucketServerConnectedRepositories` operation.' },
)

export const GitLabRepositoryIdSchema = t.Object(
  {
    id: t.Optional(
      t.String({
        description:
          'Required. Identifier for the repository. example: "namespace/project-slug", namespace is usually the username or group ID',
      }),
    ),
    webhookId: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Output only. The ID of the webhook that was created for receiving events from this repo. We only create and manage a single webhook for each repo.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'GitLabRepositoryId identifies a specific repository hosted on GitLab.com or GitLabEnterprise',
  },
)

export const GitLabConnectedRepositorySchema = t.Object(
  {
    parent: t.Optional(
      t.String({
        description:
          'The name of the `GitLabConfig` that added connected repository. Format: `projects/{project}/locations/{location}/gitLabConfigs/{config}`',
      }),
    ),
    repo: t.Optional(GitLabRepositoryIdSchema),
    status: t.ReadonlyOptional(StatusSchema),
  },
  {
    description:
      'GitLabConnectedRepository represents a GitLab connected repository request response.',
  },
)

export const BatchCreateGitLabConnectedRepositoriesResponseSchema = t.Object(
  {
    gitlabConnectedRepositories: t.Optional(
      t.Array(GitLabConnectedRepositorySchema, {
        description: "The GitLab connected repository requests' responses.",
      }),
    ),
  },
  { description: 'Response of BatchCreateGitLabConnectedRepositories RPC method.' },
)

export const BatchCreateGitLabConnectedRepositoriesResponseMetadataSchema = t.Object(
  {
    completeTime: t.Optional(t.String({ description: 'Time the operation was completed.' })),
    config: t.Optional(
      t.String({
        description:
          'The name of the `GitLabConfig` that added connected repositories. Format: `projects/{project}/locations/{location}/gitLabConfigs/{config}`',
      }),
    ),
    createTime: t.Optional(t.String({ description: 'Time the operation was created.' })),
  },
  { description: 'Metadata for `BatchCreateGitLabConnectedRepositories` operation.' },
)

export const RepositorySchema = t.Object(
  {
    annotations: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'Allows clients to store small amounts of arbitrary data.',
      }),
    ),
    createTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Server assigned timestamp for when the connection was created.',
        readOnly: true,
      }),
    ),
    etag: t.Optional(
      t.String({
        description:
          'This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Immutable. Resource name of the repository, in the format `projects/*/locations/*/connections/*/repositories/*`.',
      }),
    ),
    remoteUri: t.Optional(t.String({ description: 'Required. Git Clone HTTPS URI.' })),
    updateTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Server assigned timestamp for when the connection was updated.',
        readOnly: true,
      }),
    ),
  },
  { description: 'A repository associated to a parent connection.' },
)

export const BatchCreateRepositoriesResponseSchema = t.Object(
  {
    repositories: t.Optional(
      t.Array(RepositorySchema, { description: 'Repository resources created.' }),
    ),
  },
  { description: 'Message for response of creating repositories in batch.' },
)

export const BuildApprovalSchema = t.Object(
  {
    config: t.ReadonlyOptional(ApprovalConfigSchema),
    result: t.ReadonlyOptional(ApprovalResultSchema),
    state: t.ReadonlyOptional(
      t.UnionEnum(['STATE_UNSPECIFIED', 'PENDING', 'APPROVED', 'REJECTED', 'CANCELLED'], {
        description: "Output only. The state of this build's approval.",
        readOnly: true,
        default: undefined,
      }),
    ),
  },
  { description: "BuildApproval describes a build's approval configuration, state, and result." },
)

export const InlineSecretSchema = t.Object(
  {
    envMap: t.Optional(
      t.Record(t.String(), t.String({ format: 'byte' }), {
        description:
          "Map of environment variable name to its encrypted value. Secret environment variables must be unique across all of a build's secrets, and must be used by at least one build step. Values can be at most 64 KB in size. There can be at most 100 secret values across all of a build's secrets.",
      }),
    ),
    kmsKeyName: t.Optional(
      t.String({
        description:
          'Resource name of Cloud KMS crypto key to decrypt the encrypted value. In format: projects/*/locations/*/keyRings/*/cryptoKeys/*',
      }),
    ),
  },
  {
    description:
      'Pairs a set of secret environment variables mapped to encrypted values with the Cloud KMS key to use to decrypt the value.',
  },
)

export const SecretManagerSecretSchema = t.Object(
  {
    env: t.Optional(
      t.String({
        description:
          "Environment variable name to associate with the secret. Secret environment variables must be unique across all of a build's secrets, and must be used by at least one build step.",
      }),
    ),
    versionName: t.Optional(
      t.String({
        description:
          'Resource name of the SecretVersion. In format: projects/*/secrets/*/versions/*',
      }),
    ),
  },
  { description: 'Pairs a secret environment variable with a SecretVersion in Secret Manager.' },
)

export const SecretsSchema = t.Object(
  {
    inline: t.Optional(
      t.Array(InlineSecretSchema, {
        description:
          'Secrets encrypted with KMS key and the associated secret environment variable.',
      }),
    ),
    secretManager: t.Optional(
      t.Array(SecretManagerSecretSchema, {
        description: 'Secrets in Secret Manager and associated secret environment variable.',
      }),
    ),
  },
  { description: 'Secrets and secret environment variables.' },
)

export const FailureInfoSchema = t.Object(
  {
    detail: t.Optional(
      t.String({ description: 'Explains the failure issue in more detail using hard-coded text.' }),
    ),
    type: t.Optional(
      t.UnionEnum(
        [
          'FAILURE_TYPE_UNSPECIFIED',
          'PUSH_FAILED',
          'PUSH_IMAGE_NOT_FOUND',
          'PUSH_NOT_AUTHORIZED',
          'LOGGING_FAILURE',
          'USER_BUILD_STEP',
          'FETCH_SOURCE_FAILED',
        ],
        { description: 'The name of the failure.', default: undefined },
      ),
    ),
  },
  { description: 'A fatal problem encountered during the execution of the build.' },
)

export const PoolOptionSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        description:
          'The `WorkerPool` resource to execute the build on. You must have `cloudbuild.workerpools.use` on the project hosting the WorkerPool. Format projects/{project}/locations/{location}/workerPools/{workerPoolId}',
      }),
    ),
  },
  {
    description:
      'Details about how a build should be executed on a `WorkerPool`. See [running builds in a private pool](https://cloud.google.com/build/docs/private-pools/run-builds-in-private-pool) for more information.',
  },
)

export const VolumeSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        description:
          'Name of the volume to mount. Volume names must be unique per build step and must be valid names for Docker volumes. Each named volume must be used by at least two build steps.',
      }),
    ),
    path: t.Optional(
      t.String({
        description:
          'Path at which to mount the volume. Paths must be absolute and cannot conflict with other volume paths on the same build step or with certain reserved volume paths.',
      }),
    ),
  },
  {
    description:
      'Volume describes a Docker container volume which is mounted into build steps in order to persist files across build step execution.',
  },
)

export const BuildOptionsSchema = t.Object(
  {
    diskSizeGb: t.Optional(
      t.String({
        description:
          'Requested disk size for the VM that runs the build. Note that this is *NOT* "disk free"; some of the space will be used by the operating system and build utilities. Also note that this is the minimum disk size that will be allocated for the build -- the build may run with a larger disk than requested. At present, the maximum disk size is 2000GB; builds that request more than the maximum are rejected with an error.',
      }),
    ),
    dynamicSubstitutions: t.Optional(
      t.Boolean({
        description:
          'Option to specify whether or not to apply bash style string operations to the substitutions. NOTE: this is always enabled for triggered builds and cannot be overridden in the build configuration file.',
      }),
    ),
    env: t.Optional(
      t.Array(t.String(), {
        description:
          'A list of global environment variable definitions that will exist for all build steps in this build. If a variable is defined in both globally and in a build step, the variable will use the build step value. The elements are of the form "KEY=VALUE" for the environment variable "KEY" being given the value "VALUE".',
      }),
    ),
    logStreamingOption: t.Optional(
      t.UnionEnum(['STREAM_DEFAULT', 'STREAM_ON', 'STREAM_OFF'], {
        description: 'Option to define build log streaming behavior to Google Cloud Storage.',
        default: undefined,
      }),
    ),
    logging: t.Optional(
      t.UnionEnum(
        [
          'LOGGING_UNSPECIFIED',
          'LEGACY',
          'GCS_ONLY',
          'STACKDRIVER_ONLY',
          'CLOUD_LOGGING_ONLY',
          'NONE',
        ],
        {
          description:
            'Option to specify the logging mode, which determines if and where build logs are stored.',
          default: undefined,
        },
      ),
    ),
    machineType: t.Optional(
      t.UnionEnum(
        ['UNSPECIFIED', 'N1_HIGHCPU_8', 'N1_HIGHCPU_32', 'E2_HIGHCPU_8', 'E2_HIGHCPU_32'],
        {
          description: 'Compute Engine machine type on which to run the build.',
          default: undefined,
        },
      ),
    ),
    pool: t.Optional(PoolOptionSchema),
    requestedVerifyOption: t.Optional(
      t.UnionEnum(['NOT_VERIFIED', 'VERIFIED'], {
        description: 'Requested verifiability options.',
        default: undefined,
      }),
    ),
    secretEnv: t.Optional(
      t.Array(t.String(), {
        description:
          "A list of global environment variables, which are encrypted using a Cloud Key Management Service crypto key. These values must be specified in the build's `Secret`. These variables will be available to all build steps in this build.",
      }),
    ),
    sourceProvenanceHash: t.Optional(
      t.Array(t.UnionEnum(['NONE', 'SHA256', 'MD5'], { default: undefined }), {
        description: 'Requested hash for SourceProvenance.',
      }),
    ),
    substitutionOption: t.Optional(
      t.UnionEnum(['MUST_MATCH', 'ALLOW_LOOSE'], {
        description:
          'Option to specify behavior when there is an error in the substitution checks. NOTE: this is always set to ALLOW_LOOSE for triggered builds and cannot be overridden in the build configuration file.',
        default: undefined,
      }),
    ),
    volumes: t.Optional(
      t.Array(VolumeSchema, {
        description:
          'Global list of volumes to mount for ALL build steps Each volume is created as an empty volume prior to starting the build process. Upon completion of the build, volumes and their contents are discarded. Global volume names and paths cannot conflict with the volumes defined a build step. Using a global volume in a build with only one step is not valid as it is indicative of a build request with an incorrect configuration.',
      }),
    ),
    workerPool: t.Optional(
      t.String({ description: 'This field deprecated; please use `pool.name` instead.' }),
    ),
  },
  { description: 'Optional arguments to enable specific features of builds.' },
)

export const BuiltImageSchema = t.Object(
  {
    digest: t.Optional(t.String({ description: 'Docker Registry 2.0 digest.' })),
    name: t.Optional(
      t.String({
        description:
          'Name used to push the container image to Google Container Registry, as presented to `docker push`.',
      }),
    ),
    pushTiming: t.ReadonlyOptional(TimeSpanSchema),
  },
  { description: 'An image built by the pipeline.' },
)

export const UploadedMavenArtifactSchema = t.Object(
  {
    fileHashes: t.Optional(FileHashesSchema),
    pushTiming: t.ReadonlyOptional(TimeSpanSchema),
    uri: t.Optional(t.String({ description: 'URI of the uploaded artifact.' })),
  },
  { description: 'A Maven artifact uploaded using the MavenArtifact directive.' },
)

export const UploadedPythonPackageSchema = t.Object(
  {
    fileHashes: t.Optional(FileHashesSchema),
    pushTiming: t.ReadonlyOptional(TimeSpanSchema),
    uri: t.Optional(t.String({ description: 'URI of the uploaded artifact.' })),
  },
  { description: 'Artifact uploaded using the PythonPackage directive.' },
)

export const ResultsSchema = t.Object(
  {
    artifactManifest: t.Optional(
      t.String({
        description:
          'Path to the artifact manifest for non-container artifacts uploaded to Cloud Storage. Only populated when artifacts are uploaded to Cloud Storage.',
      }),
    ),
    artifactTiming: t.Optional(TimeSpanSchema),
    buildStepImages: t.Optional(
      t.Array(t.String(), {
        description:
          'List of build step digests, in the order corresponding to build step indices.',
      }),
    ),
    buildStepOutputs: t.Optional(
      t.Array(t.String({ format: 'byte' }), {
        description:
          'List of build step outputs, produced by builder images, in the order corresponding to build step indices. [Cloud Builders](https://cloud.google.com/cloud-build/docs/cloud-builders) can produce this output by writing to `$BUILDER_OUTPUT/output`. Only the first 4KB of data is stored.',
      }),
    ),
    images: t.Optional(
      t.Array(BuiltImageSchema, {
        description: 'Container images that were built as a part of the build.',
      }),
    ),
    mavenArtifacts: t.Optional(
      t.Array(UploadedMavenArtifactSchema, {
        description: 'Maven artifacts uploaded to Artifact Registry at the end of the build.',
      }),
    ),
    numArtifacts: t.Optional(
      t.String({
        description:
          'Number of non-container artifacts uploaded to Cloud Storage. Only populated when artifacts are uploaded to Cloud Storage.',
      }),
    ),
    pythonPackages: t.Optional(
      t.Array(UploadedPythonPackageSchema, {
        description: 'Python artifacts uploaded to Artifact Registry at the end of the build.',
      }),
    ),
  },
  { description: 'Artifacts created by the build pipeline.' },
)

export const SecretSchema = t.Object(
  {
    kmsKeyName: t.Optional(
      t.String({ description: 'Cloud KMS key name to use to decrypt these envs.' }),
    ),
    secretEnv: t.Optional(
      t.Record(t.String(), t.String({ format: 'byte' }), {
        description:
          "Map of environment variable name to its encrypted value. Secret environment variables must be unique across all of a build's secrets, and must be used by at least one build step. Values can be at most 64 KB in size. There can be at most 100 secret values across all of a build's secrets.",
      }),
    ),
  },
  {
    description:
      'Pairs a set of secret environment variables containing encrypted values with the Cloud KMS key to use to decrypt the value. Note: Use `kmsKeyName` with `available_secrets` instead of using `kmsKeyName` with `secret`. For instructions see: https://cloud.google.com/cloud-build/docs/securing-builds/use-encrypted-credentials.',
  },
)

export const RepoSourceSchema = t.Object(
  {
    branchName: t.Optional(
      t.String({
        description:
          'Regex matching branches to build. The syntax of the regular expressions accepted is the syntax accepted by RE2 and described at https://github.com/google/re2/wiki/Syntax',
      }),
    ),
    commitSha: t.Optional(t.String({ description: 'Explicit commit SHA to build.' })),
    dir: t.Optional(
      t.String({
        description:
          "Directory, relative to the source root, in which to run the build. This must be a relative path. If a step's `dir` is specified and is an absolute path, this value is ignored for that step's execution.",
      }),
    ),
    invertRegex: t.Optional(
      t.Boolean({
        description:
          'Only trigger a build if the revision regex does NOT match the revision regex.',
      }),
    ),
    projectId: t.Optional(
      t.String({
        description:
          'ID of the project that owns the Cloud Source Repository. If omitted, the project ID requesting the build is assumed.',
      }),
    ),
    repoName: t.Optional(t.String({ description: 'Name of the Cloud Source Repository.' })),
    substitutions: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Substitutions to use in a triggered build. Should only be used with RunBuildTrigger',
      }),
    ),
    tagName: t.Optional(
      t.String({
        description:
          'Regex matching tags to build. The syntax of the regular expressions accepted is the syntax accepted by RE2 and described at https://github.com/google/re2/wiki/Syntax',
      }),
    ),
  },
  { description: 'Location of the source in a Google Cloud Source Repository.' },
)

export const StorageSourceSchema = t.Object(
  {
    bucket: t.Optional(
      t.String({
        description:
          'Google Cloud Storage bucket containing the source (see [Bucket Name Requirements](https://cloud.google.com/storage/docs/bucket-naming#requirements)).',
      }),
    ),
    generation: t.Optional(
      t.String({
        description:
          'Google Cloud Storage generation for the object. If the generation is omitted, the latest generation will be used.',
      }),
    ),
    object: t.Optional(
      t.String({
        description:
          'Google Cloud Storage object containing the source. This object must be a zipped (`.zip`) or gzipped archive file (`.tar.gz`) containing source to build.',
      }),
    ),
  },
  { description: 'Location of the source in an archive file in Google Cloud Storage.' },
)

export const StorageSourceManifestSchema = t.Object(
  {
    bucket: t.Optional(
      t.String({
        description:
          'Google Cloud Storage bucket containing the source manifest (see [Bucket Name Requirements](https://cloud.google.com/storage/docs/bucket-naming#requirements)).',
      }),
    ),
    generation: t.Optional(
      t.String({
        description:
          'Google Cloud Storage generation for the object. If the generation is omitted, the latest generation will be used.',
      }),
    ),
    object: t.Optional(
      t.String({
        description:
          'Google Cloud Storage object containing the source manifest. This object must be a JSON file.',
      }),
    ),
  },
  {
    description:
      'Location of the source manifest in Google Cloud Storage. This feature is in Preview; see description [here](https://github.com/GoogleCloudPlatform/cloud-builders/tree/master/gcs-fetcher).',
  },
)

export const SourceSchema = t.Object(
  {
    repoSource: t.Optional(RepoSourceSchema),
    storageSource: t.Optional(StorageSourceSchema),
    storageSourceManifest: t.Optional(StorageSourceManifestSchema),
  },
  { description: 'Location of the source in a supported storage service.' },
)

export const SourceProvenanceSchema = t.Object(
  {
    fileHashes: t.ReadonlyOptional(
      t.Record(t.String(), FileHashesSchema, {
        description:
          'Output only. Hash(es) of the build source, which can be used to verify that the original source integrity was maintained in the build. Note that `FileHashes` will only be populated if `BuildOptions` has requested a `SourceProvenanceHash`. The keys to this map are file paths used as build source and the values contain the hash values for those files. If the build source came in a single package such as a gzipped tarfile (`.tar.gz`), the `FileHash` will be for the single path to that file.',
        readOnly: true,
      }),
    ),
    resolvedRepoSource: t.Optional(RepoSourceSchema),
    resolvedStorageSource: t.Optional(StorageSourceSchema),
    resolvedStorageSourceManifest: t.Optional(StorageSourceManifestSchema),
  },
  {
    description:
      'Provenance of the source. Ways to find the original source, or verify that some source was used for this build.',
  },
)

export const BuildStepSchema = t.Object(
  {
    allowExitCodes: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
        description:
          'Allow this build step to fail without failing the entire build if and only if the exit code is one of the specified codes. If allow_failure is also specified, this field will take precedence.',
      }),
    ),
    allowFailure: t.Optional(
      t.Boolean({
        description:
          'Allow this build step to fail without failing the entire build. If false, the entire build will fail if this step fails. Otherwise, the build will succeed, but this step will still have a failure status. Error information will be reported in the failure_detail field.',
      }),
    ),
    args: t.Optional(
      t.Array(t.String(), {
        description:
          "A list of arguments that will be presented to the step when it is started. If the image used to run the step's container has an entrypoint, the `args` are used as arguments to that entrypoint. If the image does not define an entrypoint, the first element in args is used as the entrypoint, and the remainder will be used as arguments.",
      }),
    ),
    dir: t.Optional(
      t.String({
        description:
          "Working directory to use when running this step's container. If this value is a relative path, it is relative to the build's working directory. If this value is absolute, it may be outside the build's working directory, in which case the contents of the path may not be persisted across build step executions, unless a `volume` for that path is specified. If the build specifies a `RepoSource` with `dir` and a step with a `dir`, which specifies an absolute path, the `RepoSource` `dir` is ignored for the step's execution.",
      }),
    ),
    entrypoint: t.Optional(
      t.String({
        description:
          "Entrypoint to be used instead of the build step image's default entrypoint. If unset, the image's default entrypoint is used.",
      }),
    ),
    env: t.Optional(
      t.Array(t.String(), {
        description:
          'A list of environment variable definitions to be used when running a step. The elements are of the form "KEY=VALUE" for the environment variable "KEY" being given the value "VALUE".',
      }),
    ),
    exitCode: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Output only. Return code from running the step.',
        readOnly: true,
      }),
    ),
    id: t.Optional(
      t.String({
        description:
          'Unique identifier for this build step, used in `wait_for` to reference this build step as a dependency.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          "Required. The name of the container image that will run this particular build step. If the image is available in the host's Docker daemon's cache, it will be run directly. If not, the host will attempt to pull the image first, using the builder service account's credentials if necessary. The Docker daemon's cache will already have the latest versions of all of the officially supported build steps ([https://github.com/GoogleCloudPlatform/cloud-builders](https://github.com/GoogleCloudPlatform/cloud-builders)). The Docker daemon will also have cached many of the layers for some popular images, like \"ubuntu\", \"debian\", but they will be refreshed at the time you attempt to use them. If you built an image in a previous build step, it will be stored in the host's Docker daemon's cache and is available to use as the name for a later build step.",
      }),
    ),
    pullTiming: t.ReadonlyOptional(TimeSpanSchema),
    script: t.Optional(
      t.String({
        description:
          'A shell script to be executed in the step. When script is provided, the user cannot specify the entrypoint or args.',
      }),
    ),
    secretEnv: t.Optional(
      t.Array(t.String(), {
        description:
          "A list of environment variables which are encrypted using a Cloud Key Management Service crypto key. These values must be specified in the build's `Secret`.",
      }),
    ),
    status: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'STATUS_UNKNOWN',
          'PENDING',
          'QUEUED',
          'WORKING',
          'SUCCESS',
          'FAILURE',
          'INTERNAL_ERROR',
          'TIMEOUT',
          'CANCELLED',
          'EXPIRED',
        ],
        {
          description:
            'Output only. Status of the build step. At this time, build step status is only updated on build completion; step status is not updated in real-time as the build progresses.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    timeout: t.Optional(
      t.String({
        description:
          'Time limit for executing this build step. If not defined, the step has no time limit and will be allowed to continue to run until either it completes or the build itself times out.',
      }),
    ),
    timing: t.ReadonlyOptional(TimeSpanSchema),
    volumes: t.Optional(
      t.Array(VolumeSchema, {
        description:
          'List of volumes to mount into the build step. Each volume is created as an empty volume prior to execution of the build step. Upon completion of the build, volumes and their contents are discarded. Using a named volume in only one step is not valid as it is indicative of a build request with an incorrect configuration.',
      }),
    ),
    waitFor: t.Optional(
      t.Array(t.String(), {
        description:
          'The ID(s) of the step(s) that this build step depends on. This build step will not start until all the build steps in `wait_for` have completed successfully. If `wait_for` is empty, this build step will start when all previous build steps in the `Build.Steps` list have completed successfully.',
      }),
    ),
  },
  { description: 'A step in the build pipeline.' },
)

export const WarningSchema = t.Object(
  {
    priority: t.Optional(
      t.UnionEnum(['PRIORITY_UNSPECIFIED', 'INFO', 'WARNING', 'ALERT'], {
        description: 'The priority for this warning.',
        default: undefined,
      }),
    ),
    text: t.Optional(t.String({ description: 'Explanation of the warning generated.' })),
  },
  { description: 'A non-fatal problem encountered during the execution of the build.' },
)

export const BuildSchema = t.Object(
  {
    approval: t.ReadonlyOptional(BuildApprovalSchema),
    artifacts: t.Optional(ArtifactsSchema),
    availableSecrets: t.Optional(SecretsSchema),
    buildTriggerId: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The ID of the `BuildTrigger` that triggered this build, if it was triggered automatically.',
        readOnly: true,
      }),
    ),
    createTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Time at which the request to create the build was received.',
        readOnly: true,
      }),
    ),
    failureInfo: t.ReadonlyOptional(FailureInfoSchema),
    finishTime: t.ReadonlyOptional(
      t.String({
        description:
          "Output only. Time at which execution of the build was finished. The difference between finish_time and start_time is the duration of the build's execution.",
        readOnly: true,
      }),
    ),
    id: t.ReadonlyOptional(
      t.String({ description: 'Output only. Unique identifier of the build.', readOnly: true }),
    ),
    images: t.Optional(
      t.Array(t.String(), {
        description:
          "A list of images to be pushed upon the successful completion of all build steps. The images are pushed using the builder service account's credentials. The digests of the pushed images will be stored in the `Build` resource's results field. If any of the images fail to be pushed, the build status is marked `FAILURE`.",
      }),
    ),
    logUrl: t.ReadonlyOptional(
      t.String({
        description: 'Output only. URL to logs for this build in Google Cloud Console.',
        readOnly: true,
      }),
    ),
    logsBucket: t.Optional(
      t.String({
        description:
          'Google Cloud Storage bucket where logs should be written (see [Bucket Name Requirements](https://cloud.google.com/storage/docs/bucket-naming#requirements)). Logs file names will be of the format `${logs_bucket}/log-${build_id}.txt`.',
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({
        description:
          "Output only. The 'Build' name with format: `projects/{project}/locations/{location}/builds/{build}`, where {build} is a unique identifier generated by the service.",
        readOnly: true,
      }),
    ),
    options: t.Optional(BuildOptionsSchema),
    projectId: t.ReadonlyOptional(
      t.String({ description: 'Output only. ID of the project.', readOnly: true }),
    ),
    queueTtl: t.Optional(
      t.String({
        description:
          'TTL in queue for this build. If provided and the build is enqueued longer than this value, the build will expire and the build status will be `EXPIRED`. The TTL starts ticking from create_time.',
      }),
    ),
    results: t.ReadonlyOptional(ResultsSchema),
    secrets: t.Optional(
      t.Array(SecretSchema, {
        description:
          'Secrets to decrypt using Cloud Key Management Service. Note: Secret Manager is the recommended technique for managing sensitive data with Cloud Build. Use `available_secrets` to configure builds to access secrets from Secret Manager. For instructions, see: https://cloud.google.com/cloud-build/docs/securing-builds/use-secrets',
      }),
    ),
    serviceAccount: t.Optional(
      t.String({
        description:
          'IAM service account whose credentials will be used at build runtime. Must be of the format `projects/{PROJECT_ID}/serviceAccounts/{ACCOUNT}`. ACCOUNT can be email address or uniqueId of the service account. ',
      }),
    ),
    source: t.Optional(SourceSchema),
    sourceProvenance: t.ReadonlyOptional(SourceProvenanceSchema),
    startTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Time at which execution of the build was started.',
        readOnly: true,
      }),
    ),
    status: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'STATUS_UNKNOWN',
          'PENDING',
          'QUEUED',
          'WORKING',
          'SUCCESS',
          'FAILURE',
          'INTERNAL_ERROR',
          'TIMEOUT',
          'CANCELLED',
          'EXPIRED',
        ],
        { description: 'Output only. Status of the build.', readOnly: true, default: undefined },
      ),
    ),
    statusDetail: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Customer-readable message about the current status.',
        readOnly: true,
      }),
    ),
    steps: t.Optional(
      t.Array(BuildStepSchema, {
        description: 'Required. The operations to be performed on the workspace.',
      }),
    ),
    substitutions: t.Optional(
      t.Record(t.String(), t.String(), { description: 'Substitutions data for `Build` resource.' }),
    ),
    tags: t.Optional(
      t.Array(t.String(), {
        description: 'Tags for annotation of a `Build`. These are not docker tags.',
      }),
    ),
    timeout: t.Optional(
      t.String({
        description:
          'Amount of time that this build should be allowed to run, to second granularity. If this amount of time elapses, work on the build will cease and the build status will be `TIMEOUT`. `timeout` starts ticking from `startTime`. Default time is ten minutes.',
      }),
    ),
    timing: t.ReadonlyOptional(
      t.Record(t.String(), TimeSpanSchema, {
        description:
          'Output only. Stores timing information for phases of the build. Valid keys are: * BUILD: time to execute all build steps. * PUSH: time to push all artifacts including docker images and non docker artifacts. * FETCHSOURCE: time to fetch source. * SETUPBUILD: time to set up build. If the build does not specify source or images, these keys will not be included.',
        readOnly: true,
      }),
    ),
    warnings: t.ReadonlyOptional(
      t.Array(WarningSchema, {
        description:
          'Output only. Non-fatal problems encountered during the execution of the build.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'A build resource in the Cloud Build API. At a high level, a `Build` describes where to find source code, how to build it (for example, the builder image to run on the source), and where to store the built artifacts. Fields can include the following variables, which will be expanded when the build is created: - $PROJECT_ID: the project ID of the build. - $PROJECT_NUMBER: the project number of the build. - $LOCATION: the location/region of the build. - $BUILD_ID: the autogenerated ID of the build. - $REPO_NAME: the source repository name specified by RepoSource. - $BRANCH_NAME: the branch name specified by RepoSource. - $TAG_NAME: the tag name specified by RepoSource. - $REVISION_ID or $COMMIT_SHA: the commit SHA specified by RepoSource or resolved from the specified branch or tag. - $SHORT_SHA: first 7 characters of $REVISION_ID or $COMMIT_SHA.',
  },
)

export const BuildOperationMetadataSchema = t.Object(
  { build: t.Optional(BuildSchema) },
  { description: 'Metadata for build operations.' },
)

export const CancelOperationRequestSchema = t.Object(
  {},
  { description: 'The request message for Operations.CancelOperation.' },
)

export const CreateBitbucketServerConfigOperationMetadataSchema = t.Object(
  {
    bitbucketServerConfig: t.Optional(
      t.String({
        description:
          'The resource name of the BitbucketServerConfig to be created. Format: `projects/{project}/locations/{location}/bitbucketServerConfigs/{id}`.',
      }),
    ),
    completeTime: t.Optional(t.String({ description: 'Time the operation was completed.' })),
    createTime: t.Optional(t.String({ description: 'Time the operation was created.' })),
  },
  { description: 'Metadata for `CreateBitbucketServerConfig` operation.' },
)

export const CreateGitHubEnterpriseConfigOperationMetadataSchema = t.Object(
  {
    completeTime: t.Optional(t.String({ description: 'Time the operation was completed.' })),
    createTime: t.Optional(t.String({ description: 'Time the operation was created.' })),
    githubEnterpriseConfig: t.Optional(
      t.String({
        description:
          'The resource name of the GitHubEnterprise to be created. Format: `projects/{project}/locations/{location}/githubEnterpriseConfigs/{id}`.',
      }),
    ),
  },
  { description: 'Metadata for `CreateGithubEnterpriseConfig` operation.' },
)

export const CreateGitLabConfigOperationMetadataSchema = t.Object(
  {
    completeTime: t.Optional(t.String({ description: 'Time the operation was completed.' })),
    createTime: t.Optional(t.String({ description: 'Time the operation was created.' })),
    gitlabConfig: t.Optional(
      t.String({
        description:
          'The resource name of the GitLabConfig to be created. Format: `projects/{project}/locations/{location}/gitlabConfigs/{id}`.',
      }),
    ),
  },
  { description: 'Metadata for `CreateGitLabConfig` operation.' },
)

export const CreateWorkerPoolOperationMetadataSchema = t.Object(
  {
    completeTime: t.Optional(t.String({ description: 'Time the operation was completed.' })),
    createTime: t.Optional(t.String({ description: 'Time the operation was created.' })),
    workerPool: t.Optional(
      t.String({
        description:
          'The resource name of the `WorkerPool` to create. Format: `projects/{project}/locations/{location}/workerPools/{worker_pool}`.',
      }),
    ),
  },
  { description: 'Metadata for the `CreateWorkerPool` operation.' },
)

export const DeleteBitbucketServerConfigOperationMetadataSchema = t.Object(
  {
    bitbucketServerConfig: t.Optional(
      t.String({
        description:
          'The resource name of the BitbucketServerConfig to be deleted. Format: `projects/{project}/locations/{location}/bitbucketServerConfigs/{id}`.',
      }),
    ),
    completeTime: t.Optional(t.String({ description: 'Time the operation was completed.' })),
    createTime: t.Optional(t.String({ description: 'Time the operation was created.' })),
  },
  { description: 'Metadata for `DeleteBitbucketServerConfig` operation.' },
)

export const DeleteGitHubEnterpriseConfigOperationMetadataSchema = t.Object(
  {
    completeTime: t.Optional(t.String({ description: 'Time the operation was completed.' })),
    createTime: t.Optional(t.String({ description: 'Time the operation was created.' })),
    githubEnterpriseConfig: t.Optional(
      t.String({
        description:
          'The resource name of the GitHubEnterprise to be deleted. Format: `projects/{project}/locations/{location}/githubEnterpriseConfigs/{id}`.',
      }),
    ),
  },
  { description: 'Metadata for `DeleteGitHubEnterpriseConfig` operation.' },
)

export const DeleteGitLabConfigOperationMetadataSchema = t.Object(
  {
    completeTime: t.Optional(t.String({ description: 'Time the operation was completed.' })),
    createTime: t.Optional(t.String({ description: 'Time the operation was created.' })),
    gitlabConfig: t.Optional(
      t.String({
        description:
          'The resource name of the GitLabConfig to be created. Format: `projects/{project}/locations/{location}/gitlabConfigs/{id}`.',
      }),
    ),
  },
  { description: 'Metadata for `DeleteGitLabConfig` operation.' },
)

export const DeleteWorkerPoolOperationMetadataSchema = t.Object(
  {
    completeTime: t.Optional(t.String({ description: 'Time the operation was completed.' })),
    createTime: t.Optional(t.String({ description: 'Time the operation was created.' })),
    workerPool: t.Optional(
      t.String({
        description:
          'The resource name of the `WorkerPool` being deleted. Format: `projects/{project}/locations/{location}/workerPools/{worker_pool}`.',
      }),
    ),
  },
  { description: 'Metadata for the `DeleteWorkerPool` operation.' },
)

export const EmptySchema = t.Object(
  {},
  {
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export const GoogleDevtoolsCloudbuildV2OperationMetadataSchema = t.Object(
  {
    apiVersion: t.ReadonlyOptional(
      t.String({
        description: 'Output only. API version used to start the operation.',
        readOnly: true,
      }),
    ),
    createTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. The time the operation was created.', readOnly: true }),
    ),
    endTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time the operation finished running.',
        readOnly: true,
      }),
    ),
    requestedCancellation: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Output only. Identifies whether the user has requested cancellation of the operation. Operations that have successfully been cancelled have Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
        readOnly: true,
      }),
    ),
    statusMessage: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Human-readable status of the operation, if any.',
        readOnly: true,
      }),
    ),
    target: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Server-defined resource path for the target of the operation.',
        readOnly: true,
      }),
    ),
    verb: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Name of the verb executed by the operation.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Represents the metadata of the long-running operation.' },
)

export const HTTPDeliverySchema = t.Object(
  {
    uri: t.Optional(
      t.String({
        description: 'The URI to which JSON-containing HTTP POST requests should be sent.',
      }),
    ),
  },
  { description: 'HTTPDelivery is the delivery configuration for an HTTP notification.' },
)

export const NetworkConfigSchema = t.Object(
  {
    peeredNetwork: t.Optional(
      t.String({
        description:
          'Required. Immutable. The network definition that the workers are peered to. If this section is left empty, the workers will be peered to WorkerPool.project_id on the default network. Must be in the format `projects/{project}/global/networks/{network}`, where {project} is a project number, such as `12345`, and {network} is the name of a VPC network in the project.',
      }),
    ),
  },
  { description: 'Network describes the network configuration for a `WorkerPool`.' },
)

export const WorkerConfigSchema = t.Object(
  {
    diskSizeGb: t.Optional(
      t.String({
        description:
          'Size of the disk attached to the worker, in GB. See https://cloud.google.com/compute/docs/disks/ If `0` is specified, Cloud Build will use a standard disk size.',
      }),
    ),
    machineType: t.Optional(
      t.String({
        description:
          'Machine Type of the worker, such as n1-standard-1. See https://cloud.google.com/compute/docs/machine-types. If left blank, Cloud Build will use a standard unspecified machine to create the worker pool.',
      }),
    ),
  },
  {
    description:
      'WorkerConfig defines the configuration to be used for a creating workers in the pool.',
  },
)

export const WorkerPoolSchema = t.Object(
  {
    createTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Time at which the request to create the `WorkerPool` was received.',
        readOnly: true,
      }),
    ),
    deleteTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Time at which the request to delete the `WorkerPool` was received.',
        readOnly: true,
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The resource name of the `WorkerPool`. Format of the name is `projects/{project_id}/workerPools/{worker_pool_id}`, where the value of {worker_pool_id} is provided in the CreateWorkerPool request.',
        readOnly: true,
      }),
    ),
    networkConfig: t.Optional(NetworkConfigSchema),
    region: t.Optional(
      t.String({
        description:
          'Required. Immutable. The region where the `WorkerPool` runs. Only "us-central1" is currently supported. Note that `region` cannot be changed once the `WorkerPool` is created.',
      }),
    ),
    state: t.ReadonlyOptional(
      t.UnionEnum(['STATE_UNSPECIFIED', 'CREATING', 'RUNNING', 'DELETING', 'DELETED'], {
        description: 'Output only. WorkerPool state.',
        readOnly: true,
        default: undefined,
      }),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Time at which the request to update the `WorkerPool` was received.',
        readOnly: true,
      }),
    ),
    workerConfig: t.Optional(WorkerConfigSchema),
  },
  {
    description:
      'Configuration for a WorkerPool to run the builds. Workers are machines that Cloud Build uses to run your builds. By default, all workers run in a project owned by Cloud Build. To have full control over the workers that execute your builds -- such as enabling them to access private resources on your private network -- you can request Cloud Build to run the workers in your own project by creating a custom workers pool.',
  },
)

export const ListWorkerPoolsResponseSchema = t.Object(
  {
    workerPools: t.Optional(
      t.Array(WorkerPoolSchema, { description: '`WorkerPools` for the specified project.' }),
    ),
  },
  { description: 'Response containing existing `WorkerPools`.' },
)

export const NotifierSecretRefSchema = t.Object(
  {
    secretRef: t.Optional(
      t.String({
        description:
          'The value of `secret_ref` should be a `name` that is registered in a `Secret` in the `secrets` list of the `Spec`.',
      }),
    ),
  },
  {
    description:
      'NotifierSecretRef contains the reference to a secret stored in the corresponding NotifierSpec.',
  },
)

export const SlackDeliverySchema = t.Object(
  { webhookUri: t.Optional(NotifierSecretRefSchema) },
  {
    description:
      'SlackDelivery is the delivery configuration for delivering Slack messages via webhooks. See Slack webhook documentation at: https://api.slack.com/messaging/webhooks.',
  },
)

export const SMTPDeliverySchema = t.Object(
  {
    fromAddress: t.Optional(
      t.String({
        description:
          'This is the SMTP account/email that appears in the `From:` of the email. If empty, it is assumed to be sender.',
      }),
    ),
    password: t.Optional(NotifierSecretRefSchema),
    port: t.Optional(t.String({ description: 'The SMTP port of the server.' })),
    recipientAddresses: t.Optional(
      t.Array(t.String(), {
        description:
          'This is the list of addresses to which we send the email (i.e. in the `To:` of the email).',
      }),
    ),
    senderAddress: t.Optional(
      t.String({ description: 'This is the SMTP account/email that is used to send the message.' }),
    ),
    server: t.Optional(t.String({ description: 'The address of the SMTP server.' })),
  },
  { description: 'SMTPDelivery is the delivery configuration for an SMTP (email) notification.' },
)

export const NotificationSchema = t.Object(
  {
    filter: t.Optional(
      t.String({
        description:
          'The filter string to use for notification filtering. Currently, this is assumed to be a CEL program. See https://opensource.google/projects/cel for more.',
      }),
    ),
    httpDelivery: t.Optional(HTTPDeliverySchema),
    slackDelivery: t.Optional(SlackDeliverySchema),
    smtpDelivery: t.Optional(SMTPDeliverySchema),
    structDelivery: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description: 'Escape hatch for users to supply custom delivery configs.',
      }),
    ),
  },
  {
    description:
      'Notification is the container which holds the data that is relevant to this particular notification.',
  },
)

export const NotifierMetadataSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        description:
          'The human-readable and user-given name for the notifier. For example: "repo-merge-email-notifier".',
      }),
    ),
    notifier: t.Optional(
      t.String({
        description:
          'The string representing the name and version of notifier to deploy. Expected to be of the form of "/:". For example: "gcr.io/my-project/notifiers/smtp:1.2.34".',
      }),
    ),
  },
  {
    description:
      'NotifierMetadata contains the data which can be used to reference or describe this notifier.',
  },
)

export const NotifierSecretSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        description:
          'Name is the local name of the secret, such as the verbatim string "my-smtp-password".',
      }),
    ),
    value: t.Optional(
      t.String({
        description:
          'Value is interpreted to be a resource path for fetching the actual (versioned) secret data for this secret. For example, this would be a Google Cloud Secret Manager secret version resource path like: "projects/my-project/secrets/my-secret/versions/latest".',
      }),
    ),
  },
  {
    description:
      'NotifierSecret is the container that maps a secret name (reference) to its Google Cloud Secret Manager resource path.',
  },
)

export const NotifierSpecSchema = t.Object(
  {
    notification: t.Optional(NotificationSchema),
    secrets: t.Optional(
      t.Array(NotifierSecretSchema, {
        description: 'Configurations for secret resources used by this particular notifier.',
      }),
    ),
  },
  { description: 'NotifierSpec is the configuration container for notifications.' },
)

export const NotifierConfigSchema = t.Object(
  {
    apiVersion: t.Optional(
      t.String({ description: 'The API version of this configuration format.' }),
    ),
    kind: t.Optional(t.String({ description: 'The type of notifier to use (e.g. SMTPNotifier).' })),
    metadata: t.Optional(NotifierMetadataSchema),
    spec: t.Optional(NotifierSpecSchema),
  },
  { description: 'NotifierConfig is the top-level configuration message.' },
)

export const OperationSchema = t.Object(
  {
    done: t.Optional(
      t.Boolean({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      }),
    ),
    error: t.Optional(StatusSchema),
    metadata: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
      }),
    ),
    response: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
      }),
    ),
  },
  {
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  },
)

export const OperationMetadataSchema = t.Object(
  {
    apiVersion: t.ReadonlyOptional(
      t.String({
        description: 'Output only. API version used to start the operation.',
        readOnly: true,
      }),
    ),
    cancelRequested: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Output only. Identifies whether the user has requested cancellation of the operation. Operations that have been cancelled successfully have Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
        readOnly: true,
      }),
    ),
    createTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. The time the operation was created.', readOnly: true }),
    ),
    endTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time the operation finished running.',
        readOnly: true,
      }),
    ),
    statusDetail: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Human-readable status of the operation, if any.',
        readOnly: true,
      }),
    ),
    target: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Server-defined resource path for the target of the operation.',
        readOnly: true,
      }),
    ),
    verb: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Name of the verb executed by the operation.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Represents the metadata of the long-running operation.' },
)

export const ProcessAppManifestCallbackOperationMetadataSchema = t.Object(
  {
    completeTime: t.Optional(t.String({ description: 'Time the operation was completed.' })),
    createTime: t.Optional(t.String({ description: 'Time the operation was created.' })),
    githubEnterpriseConfig: t.Optional(
      t.String({
        description:
          'The resource name of the GitHubEnterprise to be created. Format: `projects/{project}/locations/{location}/githubEnterpriseConfigs/{id}`.',
      }),
    ),
  },
  { description: 'Metadata for `ProcessAppManifestCallback` operation.' },
)

export const RunWorkflowCustomOperationMetadataSchema = t.Object(
  {
    apiVersion: t.ReadonlyOptional(
      t.String({
        description: 'Output only. API version used to start the operation.',
        readOnly: true,
      }),
    ),
    createTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. The time the operation was created.', readOnly: true }),
    ),
    endTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time the operation finished running.',
        readOnly: true,
      }),
    ),
    pipelineRunId: t.ReadonlyOptional(
      t.String({
        description: 'Output only. ID of the pipeline run created by RunWorkflow.',
        readOnly: true,
      }),
    ),
    requestedCancellation: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Output only. Identifies whether the user has requested cancellation of the operation. Operations that have successfully been cancelled have Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
        readOnly: true,
      }),
    ),
    target: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Server-defined resource path for the target of the operation.',
        readOnly: true,
      }),
    ),
    verb: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Name of the verb executed by the operation.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Represents the custom metadata of the RunWorkflow long-running operation.' },
)

export const UpdateBitbucketServerConfigOperationMetadataSchema = t.Object(
  {
    bitbucketServerConfig: t.Optional(
      t.String({
        description:
          'The resource name of the BitbucketServerConfig to be updated. Format: `projects/{project}/locations/{location}/bitbucketServerConfigs/{id}`.',
      }),
    ),
    completeTime: t.Optional(t.String({ description: 'Time the operation was completed.' })),
    createTime: t.Optional(t.String({ description: 'Time the operation was created.' })),
  },
  { description: 'Metadata for `UpdateBitbucketServerConfig` operation.' },
)

export const UpdateGitHubEnterpriseConfigOperationMetadataSchema = t.Object(
  {
    completeTime: t.Optional(t.String({ description: 'Time the operation was completed.' })),
    createTime: t.Optional(t.String({ description: 'Time the operation was created.' })),
    githubEnterpriseConfig: t.Optional(
      t.String({
        description:
          'The resource name of the GitHubEnterprise to be updated. Format: `projects/{project}/locations/{location}/githubEnterpriseConfigs/{id}`.',
      }),
    ),
  },
  { description: 'Metadata for `UpdateGitHubEnterpriseConfig` operation.' },
)

export const UpdateGitLabConfigOperationMetadataSchema = t.Object(
  {
    completeTime: t.Optional(t.String({ description: 'Time the operation was completed.' })),
    createTime: t.Optional(t.String({ description: 'Time the operation was created.' })),
    gitlabConfig: t.Optional(
      t.String({
        description:
          'The resource name of the GitLabConfig to be created. Format: `projects/{project}/locations/{location}/gitlabConfigs/{id}`.',
      }),
    ),
  },
  { description: 'Metadata for `UpdateGitLabConfig` operation.' },
)

export const UpdateWorkerPoolOperationMetadataSchema = t.Object(
  {
    completeTime: t.Optional(t.String({ description: 'Time the operation was completed.' })),
    createTime: t.Optional(t.String({ description: 'Time the operation was created.' })),
    workerPool: t.Optional(
      t.String({
        description:
          'The resource name of the `WorkerPool` being updated. Format: `projects/{project}/locations/{location}/workerPools/{worker_pool}`.',
      }),
    ),
  },
  { description: 'Metadata for the `UpdateWorkerPool` operation.' },
)
