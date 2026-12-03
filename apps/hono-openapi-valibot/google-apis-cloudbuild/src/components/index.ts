import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const ApprovalConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        approvalRequired: v.pipe(
          v.boolean(),
          v.description(
            'Whether or not approval is needed. If this is set on a build, it will become pending when created, and will need to be explicitly approved to start.',
          ),
        ),
      }),
    ),
    v.description('ApprovalConfig describes configuration for manual approval of a build.'),
  ),
  v.metadata({ ref: 'ApprovalConfig' }),
)

export type ApprovalConfig = v.InferOutput<typeof ApprovalConfigSchema>

export const ApprovalResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        approvalTime: v.pipe(
          v.string(),
          v.description('Output only. The time when the approval decision was made.'),
          v.metadata({ readOnly: true }),
        ),
        approverAccount: v.pipe(
          v.string(),
          v.description(
            'Output only. Email of the user that called the ApproveBuild API to approve or reject a build at the time that the API was called.',
          ),
          v.metadata({ readOnly: true }),
        ),
        comment: v.pipe(
          v.string(),
          v.description('Optional. An optional comment for this manual approval result.'),
        ),
        decision: v.pipe(
          v.picklist(['DECISION_UNSPECIFIED', 'APPROVED', 'REJECTED']),
          v.description('Required. The decision of this manual approval.'),
        ),
        url: v.pipe(
          v.string(),
          v.description(
            'Optional. An optional URL tied to this manual approval result. This field is essentially the same as comment, except that it will be rendered by the UI differently. An example use case is a link to an external job that approved this Build.',
          ),
        ),
      }),
    ),
    v.description(
      'ApprovalResult describes the decision and associated metadata of a manual approval of a build.',
    ),
  ),
  v.metadata({ ref: 'ApprovalResult' }),
)

export type ApprovalResult = v.InferOutput<typeof ApprovalResultSchema>

export const TimeSpanSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        endTime: v.pipe(v.string(), v.description('End of time span.')),
        startTime: v.pipe(v.string(), v.description('Start of time span.')),
      }),
    ),
    v.description('Start and end times for a build execution phase.'),
  ),
  v.metadata({ ref: 'TimeSpan' }),
)

export type TimeSpan = v.InferOutput<typeof TimeSpanSchema>

export const ArtifactObjectsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        location: v.pipe(
          v.string(),
          v.description(
            'Cloud Storage bucket and optional object path, in the form "gs://bucket/path/to/somewhere/". (see [Bucket Name Requirements](https://cloud.google.com/storage/docs/bucket-naming#requirements)). Files in the workspace matching any path pattern will be uploaded to Cloud Storage with this location as a prefix.',
          ),
        ),
        paths: v.pipe(
          v.array(v.string()),
          v.description("Path globs used to match files in the build's workspace."),
        ),
        timing: v.pipe(
          TimeSpanSchema,
          v.description('Output only. Stores timing information for pushing all artifact objects.'),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description(
      'Files in the workspace to upload to Cloud Storage upon successful completion of all build steps.',
    ),
  ),
  v.metadata({ ref: 'ArtifactObjects' }),
)

export type ArtifactObjects = v.InferOutput<typeof ArtifactObjectsSchema>

export const HashSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        type: v.pipe(
          v.picklist(['NONE', 'SHA256', 'MD5']),
          v.description('The type of hash that was performed.'),
        ),
        value: v.pipe(v.string(), v.description('The hash value.')),
      }),
    ),
    v.description('Container message for hash values.'),
  ),
  v.metadata({ ref: 'Hash' }),
)

export type Hash = v.InferOutput<typeof HashSchema>

export const FileHashesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        fileHash: v.pipe(v.array(HashSchema), v.description('Collection of file hashes.')),
      }),
    ),
    v.description(
      'Container message for hashes of byte content of files, used in SourceProvenance messages to verify integrity of source input to the build.',
    ),
  ),
  v.metadata({ ref: 'FileHashes' }),
)

export type FileHashes = v.InferOutput<typeof FileHashesSchema>

export const ArtifactResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        fileHash: v.pipe(
          v.array(FileHashesSchema),
          v.description('The file hash of the artifact.'),
        ),
        location: v.pipe(
          v.string(),
          v.description(
            'The path of an artifact in a Google Cloud Storage bucket, with the generation number. For example, `gs://mybucket/path/to/output.jar#generation`.',
          ),
        ),
      }),
    ),
    v.description(
      'An artifact that was uploaded during a build. This is a single record in the artifact manifest JSON file.',
    ),
  ),
  v.metadata({ ref: 'ArtifactResult' }),
)

export type ArtifactResult = v.InferOutput<typeof ArtifactResultSchema>

export const MavenArtifactSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        artifactId: v.pipe(
          v.string(),
          v.description(
            'Maven `artifactId` value used when uploading the artifact to Artifact Registry.',
          ),
        ),
        groupId: v.pipe(
          v.string(),
          v.description(
            'Maven `groupId` value used when uploading the artifact to Artifact Registry.',
          ),
        ),
        path: v.pipe(
          v.string(),
          v.description(
            "Path to an artifact in the build's workspace to be uploaded to Artifact Registry. This can be either an absolute path, e.g. /workspace/my-app/target/my-app-1.0.SNAPSHOT.jar or a relative path from /workspace, e.g. my-app/target/my-app-1.0.SNAPSHOT.jar.",
          ),
        ),
        repository: v.pipe(
          v.string(),
          v.description(
            'Artifact Registry repository, in the form "https://$REGION-maven.pkg.dev/$PROJECT/$REPOSITORY" Artifact in the workspace specified by path will be uploaded to Artifact Registry with this location as a prefix.',
          ),
        ),
        version: v.pipe(
          v.string(),
          v.description(
            'Maven `version` value used when uploading the artifact to Artifact Registry.',
          ),
        ),
      }),
    ),
    v.description(
      'A Maven artifact to upload to Artifact Registry upon successful completion of all build steps.',
    ),
  ),
  v.metadata({ ref: 'MavenArtifact' }),
)

export type MavenArtifact = v.InferOutput<typeof MavenArtifactSchema>

export const PythonPackageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        paths: v.pipe(
          v.array(v.string()),
          v.description(
            "Path globs used to match files in the build's workspace. For Python/ Twine, this is usually `dist/*`, and sometimes additionally an `.asc` file.",
          ),
        ),
        repository: v.pipe(
          v.string(),
          v.description(
            'Artifact Registry repository, in the form "https://$REGION-python.pkg.dev/$PROJECT/$REPOSITORY" Files in the workspace matching any path pattern will be uploaded to Artifact Registry with this location as a prefix.',
          ),
        ),
      }),
    ),
    v.description(
      'Python package to upload to Artifact Registry upon successful completion of all build steps. A package can encapsulate multiple objects to be uploaded to a single repository.',
    ),
  ),
  v.metadata({ ref: 'PythonPackage' }),
)

export type PythonPackage = v.InferOutput<typeof PythonPackageSchema>

export const ArtifactsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        images: v.pipe(
          v.array(v.string()),
          v.description(
            "A list of images to be pushed upon the successful completion of all build steps. The images will be pushed using the builder service account's credentials. The digests of the pushed images will be stored in the Build resource's results field. If any of the images fail to be pushed, the build is marked FAILURE.",
          ),
        ),
        mavenArtifacts: v.pipe(
          v.array(MavenArtifactSchema),
          v.description(
            "A list of Maven artifacts to be uploaded to Artifact Registry upon successful completion of all build steps. Artifacts in the workspace matching specified paths globs will be uploaded to the specified Artifact Registry repository using the builder service account's credentials. If any artifacts fail to be pushed, the build is marked FAILURE.",
          ),
        ),
        objects: v.pipe(
          ArtifactObjectsSchema,
          v.description(
            "A list of objects to be uploaded to Cloud Storage upon successful completion of all build steps. Files in the workspace matching specified paths globs will be uploaded to the specified Cloud Storage location using the builder service account's credentials. The location and generation of the uploaded objects will be stored in the Build resource's results field. If any objects fail to be pushed, the build is marked FAILURE.",
          ),
        ),
        pythonPackages: v.pipe(
          v.array(PythonPackageSchema),
          v.description(
            'A list of Python packages to be uploaded to Artifact Registry upon successful completion of all build steps. The build service account credentials will be used to perform the upload. If any objects fail to be pushed, the build is marked FAILURE.',
          ),
        ),
      }),
    ),
    v.description(
      'Artifacts produced by a build that should be uploaded upon successful completion of all build steps.',
    ),
  ),
  v.metadata({ ref: 'Artifacts' }),
)

export type Artifacts = v.InferOutput<typeof ArtifactsSchema>

export const BitbucketServerRepositoryIdSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        projectKey: v.pipe(
          v.string(),
          v.description('Required. Identifier for the project storing the repository.'),
        ),
        repoSlug: v.pipe(v.string(), v.description('Required. Identifier for the repository.')),
        webhookId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Output only. The ID of the webhook that was created for receiving events from this repo. We only create and manage a single webhook for each repo.',
          ),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description(
      'BitbucketServerRepositoryId identifies a specific repository hosted on a Bitbucket Server.',
    ),
  ),
  v.metadata({ ref: 'BitbucketServerRepositoryId' }),
)

export type BitbucketServerRepositoryId = v.InferOutput<typeof BitbucketServerRepositoryIdSchema>

export const StatusSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        code: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The status code, which should be an enum value of google.rpc.Code.'),
        ),
        details: v.pipe(
          v.array(
            v.record(
              v.string(),
              v.pipe(
                v.any(),
                v.description('Properties of the object. Contains field @type with type URL.'),
              ),
            ),
          ),
          v.description(
            'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
          ),
        ),
        message: v.pipe(
          v.string(),
          v.description(
            'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
          ),
        ),
      }),
    ),
    v.description(
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
    ),
  ),
  v.metadata({ ref: 'Status' }),
)

export type Status = v.InferOutput<typeof StatusSchema>

export const BitbucketServerConnectedRepositorySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        parent: v.pipe(
          v.string(),
          v.description(
            'The name of the `BitbucketServerConfig` that added connected repository. Format: `projects/{project}/locations/{location}/bitbucketServerConfigs/{config}`',
          ),
        ),
        repo: v.pipe(
          BitbucketServerRepositoryIdSchema,
          v.description('The Bitbucket Server repositories to connect.'),
        ),
        status: v.pipe(
          StatusSchema,
          v.description('Output only. The status of the repo connection request.'),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description(
      '/ BitbucketServerConnectedRepository represents a connected Bitbucket Server / repository.',
    ),
  ),
  v.metadata({ ref: 'BitbucketServerConnectedRepository' }),
)

export type BitbucketServerConnectedRepository = v.InferOutput<
  typeof BitbucketServerConnectedRepositorySchema
>

export const BatchCreateBitbucketServerConnectedRepositoriesResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        bitbucketServerConnectedRepositories: v.pipe(
          v.array(BitbucketServerConnectedRepositorySchema),
          v.description('The connected Bitbucket Server repositories.'),
        ),
      }),
    ),
    v.description(
      'Response of BatchCreateBitbucketServerConnectedRepositories RPC method including all successfully connected Bitbucket Server repositories.',
    ),
  ),
  v.metadata({ ref: 'BatchCreateBitbucketServerConnectedRepositoriesResponse' }),
)

export type BatchCreateBitbucketServerConnectedRepositoriesResponse = v.InferOutput<
  typeof BatchCreateBitbucketServerConnectedRepositoriesResponseSchema
>

export const BatchCreateBitbucketServerConnectedRepositoriesResponseMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        completeTime: v.pipe(v.string(), v.description('Time the operation was completed.')),
        config: v.pipe(
          v.string(),
          v.description(
            'The name of the `BitbucketServerConfig` that added connected repositories. Format: `projects/{project}/locations/{location}/bitbucketServerConfigs/{config}`',
          ),
        ),
        createTime: v.pipe(v.string(), v.description('Time the operation was created.')),
      }),
    ),
    v.description('Metadata for `BatchCreateBitbucketServerConnectedRepositories` operation.'),
  ),
  v.metadata({ ref: 'BatchCreateBitbucketServerConnectedRepositoriesResponseMetadata' }),
)

export type BatchCreateBitbucketServerConnectedRepositoriesResponseMetadata = v.InferOutput<
  typeof BatchCreateBitbucketServerConnectedRepositoriesResponseMetadataSchema
>

export const GitLabRepositoryIdSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(
          v.string(),
          v.description(
            'Required. Identifier for the repository. example: "namespace/project-slug", namespace is usually the username or group ID',
          ),
        ),
        webhookId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Output only. The ID of the webhook that was created for receiving events from this repo. We only create and manage a single webhook for each repo.',
          ),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description(
      'GitLabRepositoryId identifies a specific repository hosted on GitLab.com or GitLabEnterprise',
    ),
  ),
  v.metadata({ ref: 'GitLabRepositoryId' }),
)

export type GitLabRepositoryId = v.InferOutput<typeof GitLabRepositoryIdSchema>

export const GitLabConnectedRepositorySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        parent: v.pipe(
          v.string(),
          v.description(
            'The name of the `GitLabConfig` that added connected repository. Format: `projects/{project}/locations/{location}/gitLabConfigs/{config}`',
          ),
        ),
        repo: v.pipe(
          GitLabRepositoryIdSchema,
          v.description('The GitLab repositories to connect.'),
        ),
        status: v.pipe(
          StatusSchema,
          v.description('Output only. The status of the repo connection request.'),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description(
      'GitLabConnectedRepository represents a GitLab connected repository request response.',
    ),
  ),
  v.metadata({ ref: 'GitLabConnectedRepository' }),
)

export type GitLabConnectedRepository = v.InferOutput<typeof GitLabConnectedRepositorySchema>

export const BatchCreateGitLabConnectedRepositoriesResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        gitlabConnectedRepositories: v.pipe(
          v.array(GitLabConnectedRepositorySchema),
          v.description("The GitLab connected repository requests' responses."),
        ),
      }),
    ),
    v.description('Response of BatchCreateGitLabConnectedRepositories RPC method.'),
  ),
  v.metadata({ ref: 'BatchCreateGitLabConnectedRepositoriesResponse' }),
)

export type BatchCreateGitLabConnectedRepositoriesResponse = v.InferOutput<
  typeof BatchCreateGitLabConnectedRepositoriesResponseSchema
>

export const BatchCreateGitLabConnectedRepositoriesResponseMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        completeTime: v.pipe(v.string(), v.description('Time the operation was completed.')),
        config: v.pipe(
          v.string(),
          v.description(
            'The name of the `GitLabConfig` that added connected repositories. Format: `projects/{project}/locations/{location}/gitLabConfigs/{config}`',
          ),
        ),
        createTime: v.pipe(v.string(), v.description('Time the operation was created.')),
      }),
    ),
    v.description('Metadata for `BatchCreateGitLabConnectedRepositories` operation.'),
  ),
  v.metadata({ ref: 'BatchCreateGitLabConnectedRepositoriesResponseMetadata' }),
)

export type BatchCreateGitLabConnectedRepositoriesResponseMetadata = v.InferOutput<
  typeof BatchCreateGitLabConnectedRepositoriesResponseMetadataSchema
>

export const RepositorySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        annotations: v.pipe(
          v.record(v.string(), v.string()),
          v.description('Allows clients to store small amounts of arbitrary data.'),
        ),
        createTime: v.pipe(
          v.string(),
          v.description(
            'Output only. Server assigned timestamp for when the connection was created.',
          ),
          v.metadata({ readOnly: true }),
        ),
        etag: v.pipe(
          v.string(),
          v.description(
            'This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.',
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'Immutable. Resource name of the repository, in the format `projects/*/locations/*/connections/*/repositories/*`.',
          ),
        ),
        remoteUri: v.pipe(v.string(), v.description('Required. Git Clone HTTPS URI.')),
        updateTime: v.pipe(
          v.string(),
          v.description(
            'Output only. Server assigned timestamp for when the connection was updated.',
          ),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description('A repository associated to a parent connection.'),
  ),
  v.metadata({ ref: 'Repository' }),
)

export type Repository = v.InferOutput<typeof RepositorySchema>

export const BatchCreateRepositoriesResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        repositories: v.pipe(
          v.array(RepositorySchema),
          v.description('Repository resources created.'),
        ),
      }),
    ),
    v.description('Message for response of creating repositories in batch.'),
  ),
  v.metadata({ ref: 'BatchCreateRepositoriesResponse' }),
)

export type BatchCreateRepositoriesResponse = v.InferOutput<
  typeof BatchCreateRepositoriesResponseSchema
>

export const BuildApprovalSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        config: v.pipe(
          ApprovalConfigSchema,
          v.description('Output only. Configuration for manual approval of this build.'),
          v.metadata({ readOnly: true }),
        ),
        result: v.pipe(
          ApprovalResultSchema,
          v.description('Output only. Result of manual approval for this Build.'),
          v.metadata({ readOnly: true }),
        ),
        state: v.pipe(
          v.picklist(['STATE_UNSPECIFIED', 'PENDING', 'APPROVED', 'REJECTED', 'CANCELLED']),
          v.description("Output only. The state of this build's approval."),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description("BuildApproval describes a build's approval configuration, state, and result."),
  ),
  v.metadata({ ref: 'BuildApproval' }),
)

export type BuildApproval = v.InferOutput<typeof BuildApprovalSchema>

export const InlineSecretSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        envMap: v.pipe(
          v.record(v.string(), v.string()),
          v.description(
            "Map of environment variable name to its encrypted value. Secret environment variables must be unique across all of a build's secrets, and must be used by at least one build step. Values can be at most 64 KB in size. There can be at most 100 secret values across all of a build's secrets.",
          ),
        ),
        kmsKeyName: v.pipe(
          v.string(),
          v.description(
            'Resource name of Cloud KMS crypto key to decrypt the encrypted value. In format: projects/*/locations/*/keyRings/*/cryptoKeys/*',
          ),
        ),
      }),
    ),
    v.description(
      'Pairs a set of secret environment variables mapped to encrypted values with the Cloud KMS key to use to decrypt the value.',
    ),
  ),
  v.metadata({ ref: 'InlineSecret' }),
)

export type InlineSecret = v.InferOutput<typeof InlineSecretSchema>

export const SecretManagerSecretSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        env: v.pipe(
          v.string(),
          v.description(
            "Environment variable name to associate with the secret. Secret environment variables must be unique across all of a build's secrets, and must be used by at least one build step.",
          ),
        ),
        versionName: v.pipe(
          v.string(),
          v.description(
            'Resource name of the SecretVersion. In format: projects/*/secrets/*/versions/*',
          ),
        ),
      }),
    ),
    v.description('Pairs a secret environment variable with a SecretVersion in Secret Manager.'),
  ),
  v.metadata({ ref: 'SecretManagerSecret' }),
)

export type SecretManagerSecret = v.InferOutput<typeof SecretManagerSecretSchema>

export const SecretsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        inline: v.pipe(
          v.array(InlineSecretSchema),
          v.description(
            'Secrets encrypted with KMS key and the associated secret environment variable.',
          ),
        ),
        secretManager: v.pipe(
          v.array(SecretManagerSecretSchema),
          v.description('Secrets in Secret Manager and associated secret environment variable.'),
        ),
      }),
    ),
    v.description('Secrets and secret environment variables.'),
  ),
  v.metadata({ ref: 'Secrets' }),
)

export type Secrets = v.InferOutput<typeof SecretsSchema>

export const FailureInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        detail: v.pipe(
          v.string(),
          v.description('Explains the failure issue in more detail using hard-coded text.'),
        ),
        type: v.pipe(
          v.picklist([
            'FAILURE_TYPE_UNSPECIFIED',
            'PUSH_FAILED',
            'PUSH_IMAGE_NOT_FOUND',
            'PUSH_NOT_AUTHORIZED',
            'LOGGING_FAILURE',
            'USER_BUILD_STEP',
            'FETCH_SOURCE_FAILED',
          ]),
          v.description('The name of the failure.'),
        ),
      }),
    ),
    v.description('A fatal problem encountered during the execution of the build.'),
  ),
  v.metadata({ ref: 'FailureInfo' }),
)

export type FailureInfo = v.InferOutput<typeof FailureInfoSchema>

export const PoolOptionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(
          v.string(),
          v.description(
            'The `WorkerPool` resource to execute the build on. You must have `cloudbuild.workerpools.use` on the project hosting the WorkerPool. Format projects/{project}/locations/{location}/workerPools/{workerPoolId}',
          ),
        ),
      }),
    ),
    v.description(
      'Details about how a build should be executed on a `WorkerPool`. See [running builds in a private pool](https://cloud.google.com/build/docs/private-pools/run-builds-in-private-pool) for more information.',
    ),
  ),
  v.metadata({ ref: 'PoolOption' }),
)

export type PoolOption = v.InferOutput<typeof PoolOptionSchema>

export const VolumeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(
          v.string(),
          v.description(
            'Name of the volume to mount. Volume names must be unique per build step and must be valid names for Docker volumes. Each named volume must be used by at least two build steps.',
          ),
        ),
        path: v.pipe(
          v.string(),
          v.description(
            'Path at which to mount the volume. Paths must be absolute and cannot conflict with other volume paths on the same build step or with certain reserved volume paths.',
          ),
        ),
      }),
    ),
    v.description(
      'Volume describes a Docker container volume which is mounted into build steps in order to persist files across build step execution.',
    ),
  ),
  v.metadata({ ref: 'Volume' }),
)

export type Volume = v.InferOutput<typeof VolumeSchema>

export const BuildOptionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        diskSizeGb: v.pipe(
          v.string(),
          v.description(
            'Requested disk size for the VM that runs the build. Note that this is *NOT* "disk free"; some of the space will be used by the operating system and build utilities. Also note that this is the minimum disk size that will be allocated for the build -- the build may run with a larger disk than requested. At present, the maximum disk size is 2000GB; builds that request more than the maximum are rejected with an error.',
          ),
        ),
        dynamicSubstitutions: v.pipe(
          v.boolean(),
          v.description(
            'Option to specify whether or not to apply bash style string operations to the substitutions. NOTE: this is always enabled for triggered builds and cannot be overridden in the build configuration file.',
          ),
        ),
        env: v.pipe(
          v.array(v.string()),
          v.description(
            'A list of global environment variable definitions that will exist for all build steps in this build. If a variable is defined in both globally and in a build step, the variable will use the build step value. The elements are of the form "KEY=VALUE" for the environment variable "KEY" being given the value "VALUE".',
          ),
        ),
        logStreamingOption: v.pipe(
          v.picklist(['STREAM_DEFAULT', 'STREAM_ON', 'STREAM_OFF']),
          v.description('Option to define build log streaming behavior to Google Cloud Storage.'),
        ),
        logging: v.pipe(
          v.picklist([
            'LOGGING_UNSPECIFIED',
            'LEGACY',
            'GCS_ONLY',
            'STACKDRIVER_ONLY',
            'CLOUD_LOGGING_ONLY',
            'NONE',
          ]),
          v.description(
            'Option to specify the logging mode, which determines if and where build logs are stored.',
          ),
        ),
        machineType: v.pipe(
          v.picklist([
            'UNSPECIFIED',
            'N1_HIGHCPU_8',
            'N1_HIGHCPU_32',
            'E2_HIGHCPU_8',
            'E2_HIGHCPU_32',
          ]),
          v.description('Compute Engine machine type on which to run the build.'),
        ),
        pool: v.pipe(
          PoolOptionSchema,
          v.description(
            'Optional. Specification for execution on a `WorkerPool`. See [running builds in a private pool](https://cloud.google.com/build/docs/private-pools/run-builds-in-private-pool) for more information.',
          ),
        ),
        requestedVerifyOption: v.pipe(
          v.picklist(['NOT_VERIFIED', 'VERIFIED']),
          v.description('Requested verifiability options.'),
        ),
        secretEnv: v.pipe(
          v.array(v.string()),
          v.description(
            "A list of global environment variables, which are encrypted using a Cloud Key Management Service crypto key. These values must be specified in the build's `Secret`. These variables will be available to all build steps in this build.",
          ),
        ),
        sourceProvenanceHash: v.pipe(
          v.array(v.picklist(['NONE', 'SHA256', 'MD5'])),
          v.description('Requested hash for SourceProvenance.'),
        ),
        substitutionOption: v.pipe(
          v.picklist(['MUST_MATCH', 'ALLOW_LOOSE']),
          v.description(
            'Option to specify behavior when there is an error in the substitution checks. NOTE: this is always set to ALLOW_LOOSE for triggered builds and cannot be overridden in the build configuration file.',
          ),
        ),
        volumes: v.pipe(
          v.array(VolumeSchema),
          v.description(
            'Global list of volumes to mount for ALL build steps Each volume is created as an empty volume prior to starting the build process. Upon completion of the build, volumes and their contents are discarded. Global volume names and paths cannot conflict with the volumes defined a build step. Using a global volume in a build with only one step is not valid as it is indicative of a build request with an incorrect configuration.',
          ),
        ),
        workerPool: v.pipe(
          v.string(),
          v.description('This field deprecated; please use `pool.name` instead.'),
        ),
      }),
    ),
    v.description('Optional arguments to enable specific features of builds.'),
  ),
  v.metadata({ ref: 'BuildOptions' }),
)

export type BuildOptions = v.InferOutput<typeof BuildOptionsSchema>

export const BuiltImageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        digest: v.pipe(v.string(), v.description('Docker Registry 2.0 digest.')),
        name: v.pipe(
          v.string(),
          v.description(
            'Name used to push the container image to Google Container Registry, as presented to `docker push`.',
          ),
        ),
        pushTiming: v.pipe(
          TimeSpanSchema,
          v.description('Output only. Stores timing information for pushing the specified image.'),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description('An image built by the pipeline.'),
  ),
  v.metadata({ ref: 'BuiltImage' }),
)

export type BuiltImage = v.InferOutput<typeof BuiltImageSchema>

export const UploadedMavenArtifactSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        fileHashes: v.pipe(
          FileHashesSchema,
          v.description('Hash types and values of the Maven Artifact.'),
        ),
        pushTiming: v.pipe(
          TimeSpanSchema,
          v.description(
            'Output only. Stores timing information for pushing the specified artifact.',
          ),
          v.metadata({ readOnly: true }),
        ),
        uri: v.pipe(v.string(), v.description('URI of the uploaded artifact.')),
      }),
    ),
    v.description('A Maven artifact uploaded using the MavenArtifact directive.'),
  ),
  v.metadata({ ref: 'UploadedMavenArtifact' }),
)

export type UploadedMavenArtifact = v.InferOutput<typeof UploadedMavenArtifactSchema>

export const UploadedPythonPackageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        fileHashes: v.pipe(
          FileHashesSchema,
          v.description('Hash types and values of the Python Artifact.'),
        ),
        pushTiming: v.pipe(
          TimeSpanSchema,
          v.description(
            'Output only. Stores timing information for pushing the specified artifact.',
          ),
          v.metadata({ readOnly: true }),
        ),
        uri: v.pipe(v.string(), v.description('URI of the uploaded artifact.')),
      }),
    ),
    v.description('Artifact uploaded using the PythonPackage directive.'),
  ),
  v.metadata({ ref: 'UploadedPythonPackage' }),
)

export type UploadedPythonPackage = v.InferOutput<typeof UploadedPythonPackageSchema>

export const ResultsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        artifactManifest: v.pipe(
          v.string(),
          v.description(
            'Path to the artifact manifest for non-container artifacts uploaded to Cloud Storage. Only populated when artifacts are uploaded to Cloud Storage.',
          ),
        ),
        artifactTiming: v.pipe(
          TimeSpanSchema,
          v.description('Time to push all non-container artifacts to Cloud Storage.'),
        ),
        buildStepImages: v.pipe(
          v.array(v.string()),
          v.description(
            'List of build step digests, in the order corresponding to build step indices.',
          ),
        ),
        buildStepOutputs: v.pipe(
          v.array(v.string()),
          v.description(
            'List of build step outputs, produced by builder images, in the order corresponding to build step indices. [Cloud Builders](https://cloud.google.com/cloud-build/docs/cloud-builders) can produce this output by writing to `$BUILDER_OUTPUT/output`. Only the first 4KB of data is stored.',
          ),
        ),
        images: v.pipe(
          v.array(BuiltImageSchema),
          v.description('Container images that were built as a part of the build.'),
        ),
        mavenArtifacts: v.pipe(
          v.array(UploadedMavenArtifactSchema),
          v.description('Maven artifacts uploaded to Artifact Registry at the end of the build.'),
        ),
        numArtifacts: v.pipe(
          v.string(),
          v.description(
            'Number of non-container artifacts uploaded to Cloud Storage. Only populated when artifacts are uploaded to Cloud Storage.',
          ),
        ),
        pythonPackages: v.pipe(
          v.array(UploadedPythonPackageSchema),
          v.description('Python artifacts uploaded to Artifact Registry at the end of the build.'),
        ),
      }),
    ),
    v.description('Artifacts created by the build pipeline.'),
  ),
  v.metadata({ ref: 'Results' }),
)

export type Results = v.InferOutput<typeof ResultsSchema>

export const SecretSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        kmsKeyName: v.pipe(
          v.string(),
          v.description('Cloud KMS key name to use to decrypt these envs.'),
        ),
        secretEnv: v.pipe(
          v.record(v.string(), v.string()),
          v.description(
            "Map of environment variable name to its encrypted value. Secret environment variables must be unique across all of a build's secrets, and must be used by at least one build step. Values can be at most 64 KB in size. There can be at most 100 secret values across all of a build's secrets.",
          ),
        ),
      }),
    ),
    v.description(
      'Pairs a set of secret environment variables containing encrypted values with the Cloud KMS key to use to decrypt the value. Note: Use `kmsKeyName` with `available_secrets` instead of using `kmsKeyName` with `secret`. For instructions see: https://cloud.google.com/cloud-build/docs/securing-builds/use-encrypted-credentials.',
    ),
  ),
  v.metadata({ ref: 'Secret' }),
)

export type Secret = v.InferOutput<typeof SecretSchema>

export const RepoSourceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        branchName: v.pipe(
          v.string(),
          v.description(
            'Regex matching branches to build. The syntax of the regular expressions accepted is the syntax accepted by RE2 and described at https://github.com/google/re2/wiki/Syntax',
          ),
        ),
        commitSha: v.pipe(v.string(), v.description('Explicit commit SHA to build.')),
        dir: v.pipe(
          v.string(),
          v.description(
            "Directory, relative to the source root, in which to run the build. This must be a relative path. If a step's `dir` is specified and is an absolute path, this value is ignored for that step's execution.",
          ),
        ),
        invertRegex: v.pipe(
          v.boolean(),
          v.description(
            'Only trigger a build if the revision regex does NOT match the revision regex.',
          ),
        ),
        projectId: v.pipe(
          v.string(),
          v.description(
            'ID of the project that owns the Cloud Source Repository. If omitted, the project ID requesting the build is assumed.',
          ),
        ),
        repoName: v.pipe(v.string(), v.description('Name of the Cloud Source Repository.')),
        substitutions: v.pipe(
          v.record(v.string(), v.string()),
          v.description(
            'Substitutions to use in a triggered build. Should only be used with RunBuildTrigger',
          ),
        ),
        tagName: v.pipe(
          v.string(),
          v.description(
            'Regex matching tags to build. The syntax of the regular expressions accepted is the syntax accepted by RE2 and described at https://github.com/google/re2/wiki/Syntax',
          ),
        ),
      }),
    ),
    v.description('Location of the source in a Google Cloud Source Repository.'),
  ),
  v.metadata({ ref: 'RepoSource' }),
)

export type RepoSource = v.InferOutput<typeof RepoSourceSchema>

export const StorageSourceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        bucket: v.pipe(
          v.string(),
          v.description(
            'Google Cloud Storage bucket containing the source (see [Bucket Name Requirements](https://cloud.google.com/storage/docs/bucket-naming#requirements)).',
          ),
        ),
        generation: v.pipe(
          v.string(),
          v.description(
            'Google Cloud Storage generation for the object. If the generation is omitted, the latest generation will be used.',
          ),
        ),
        object: v.pipe(
          v.string(),
          v.description(
            'Google Cloud Storage object containing the source. This object must be a zipped (`.zip`) or gzipped archive file (`.tar.gz`) containing source to build.',
          ),
        ),
      }),
    ),
    v.description('Location of the source in an archive file in Google Cloud Storage.'),
  ),
  v.metadata({ ref: 'StorageSource' }),
)

export type StorageSource = v.InferOutput<typeof StorageSourceSchema>

export const StorageSourceManifestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        bucket: v.pipe(
          v.string(),
          v.description(
            'Google Cloud Storage bucket containing the source manifest (see [Bucket Name Requirements](https://cloud.google.com/storage/docs/bucket-naming#requirements)).',
          ),
        ),
        generation: v.pipe(
          v.string(),
          v.description(
            'Google Cloud Storage generation for the object. If the generation is omitted, the latest generation will be used.',
          ),
        ),
        object: v.pipe(
          v.string(),
          v.description(
            'Google Cloud Storage object containing the source manifest. This object must be a JSON file.',
          ),
        ),
      }),
    ),
    v.description(
      'Location of the source manifest in Google Cloud Storage. This feature is in Preview; see description [here](https://github.com/GoogleCloudPlatform/cloud-builders/tree/master/gcs-fetcher).',
    ),
  ),
  v.metadata({ ref: 'StorageSourceManifest' }),
)

export type StorageSourceManifest = v.InferOutput<typeof StorageSourceManifestSchema>

export const SourceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        repoSource: v.pipe(
          RepoSourceSchema,
          v.description(
            'If provided, get the source from this location in a Cloud Source Repository.',
          ),
        ),
        storageSource: v.pipe(
          StorageSourceSchema,
          v.description('If provided, get the source from this location in Google Cloud Storage.'),
        ),
        storageSourceManifest: v.pipe(
          StorageSourceManifestSchema,
          v.description(
            'If provided, get the source from this manifest in Google Cloud Storage. This feature is in Preview; see description [here](https://github.com/GoogleCloudPlatform/cloud-builders/tree/master/gcs-fetcher).',
          ),
        ),
      }),
    ),
    v.description('Location of the source in a supported storage service.'),
  ),
  v.metadata({ ref: 'Source' }),
)

export type Source = v.InferOutput<typeof SourceSchema>

export const SourceProvenanceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        fileHashes: v.pipe(
          v.record(v.string(), FileHashesSchema),
          v.description(
            'Output only. Hash(es) of the build source, which can be used to verify that the original source integrity was maintained in the build. Note that `FileHashes` will only be populated if `BuildOptions` has requested a `SourceProvenanceHash`. The keys to this map are file paths used as build source and the values contain the hash values for those files. If the build source came in a single package such as a gzipped tarfile (`.tar.gz`), the `FileHash` will be for the single path to that file.',
          ),
          v.metadata({ readOnly: true }),
        ),
        resolvedRepoSource: v.pipe(
          RepoSourceSchema,
          v.description(
            "A copy of the build's `source.repo_source`, if exists, with any revisions resolved.",
          ),
        ),
        resolvedStorageSource: v.pipe(
          StorageSourceSchema,
          v.description(
            "A copy of the build's `source.storage_source`, if exists, with any generations resolved.",
          ),
        ),
        resolvedStorageSourceManifest: v.pipe(
          StorageSourceManifestSchema,
          v.description(
            "A copy of the build's `source.storage_source_manifest`, if exists, with any revisions resolved. This feature is in Preview.",
          ),
        ),
      }),
    ),
    v.description(
      'Provenance of the source. Ways to find the original source, or verify that some source was used for this build.',
    ),
  ),
  v.metadata({ ref: 'SourceProvenance' }),
)

export type SourceProvenance = v.InferOutput<typeof SourceProvenanceSchema>

export const BuildStepSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        allowExitCodes: v.pipe(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
          v.description(
            'Allow this build step to fail without failing the entire build if and only if the exit code is one of the specified codes. If allow_failure is also specified, this field will take precedence.',
          ),
        ),
        allowFailure: v.pipe(
          v.boolean(),
          v.description(
            'Allow this build step to fail without failing the entire build. If false, the entire build will fail if this step fails. Otherwise, the build will succeed, but this step will still have a failure status. Error information will be reported in the failure_detail field.',
          ),
        ),
        args: v.pipe(
          v.array(v.string()),
          v.description(
            "A list of arguments that will be presented to the step when it is started. If the image used to run the step's container has an entrypoint, the `args` are used as arguments to that entrypoint. If the image does not define an entrypoint, the first element in args is used as the entrypoint, and the remainder will be used as arguments.",
          ),
        ),
        dir: v.pipe(
          v.string(),
          v.description(
            "Working directory to use when running this step's container. If this value is a relative path, it is relative to the build's working directory. If this value is absolute, it may be outside the build's working directory, in which case the contents of the path may not be persisted across build step executions, unless a `volume` for that path is specified. If the build specifies a `RepoSource` with `dir` and a step with a `dir`, which specifies an absolute path, the `RepoSource` `dir` is ignored for the step's execution.",
          ),
        ),
        entrypoint: v.pipe(
          v.string(),
          v.description(
            "Entrypoint to be used instead of the build step image's default entrypoint. If unset, the image's default entrypoint is used.",
          ),
        ),
        env: v.pipe(
          v.array(v.string()),
          v.description(
            'A list of environment variable definitions to be used when running a step. The elements are of the form "KEY=VALUE" for the environment variable "KEY" being given the value "VALUE".',
          ),
        ),
        exitCode: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Output only. Return code from running the step.'),
          v.metadata({ readOnly: true }),
        ),
        id: v.pipe(
          v.string(),
          v.description(
            'Unique identifier for this build step, used in `wait_for` to reference this build step as a dependency.',
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            "Required. The name of the container image that will run this particular build step. If the image is available in the host's Docker daemon's cache, it will be run directly. If not, the host will attempt to pull the image first, using the builder service account's credentials if necessary. The Docker daemon's cache will already have the latest versions of all of the officially supported build steps ([https://github.com/GoogleCloudPlatform/cloud-builders](https://github.com/GoogleCloudPlatform/cloud-builders)). The Docker daemon will also have cached many of the layers for some popular images, like \"ubuntu\", \"debian\", but they will be refreshed at the time you attempt to use them. If you built an image in a previous build step, it will be stored in the host's Docker daemon's cache and is available to use as the name for a later build step.",
          ),
        ),
        pullTiming: v.pipe(
          TimeSpanSchema,
          v.description(
            "Output only. Stores timing information for pulling this build step's builder image only.",
          ),
          v.metadata({ readOnly: true }),
        ),
        script: v.pipe(
          v.string(),
          v.description(
            'A shell script to be executed in the step. When script is provided, the user cannot specify the entrypoint or args.',
          ),
        ),
        secretEnv: v.pipe(
          v.array(v.string()),
          v.description(
            "A list of environment variables which are encrypted using a Cloud Key Management Service crypto key. These values must be specified in the build's `Secret`.",
          ),
        ),
        status: v.pipe(
          v.picklist([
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
          ]),
          v.description(
            'Output only. Status of the build step. At this time, build step status is only updated on build completion; step status is not updated in real-time as the build progresses.',
          ),
          v.metadata({ readOnly: true }),
        ),
        timeout: v.pipe(
          v.string(),
          v.description(
            'Time limit for executing this build step. If not defined, the step has no time limit and will be allowed to continue to run until either it completes or the build itself times out.',
          ),
        ),
        timing: v.pipe(
          TimeSpanSchema,
          v.description('Output only. Stores timing information for executing this build step.'),
          v.metadata({ readOnly: true }),
        ),
        volumes: v.pipe(
          v.array(VolumeSchema),
          v.description(
            'List of volumes to mount into the build step. Each volume is created as an empty volume prior to execution of the build step. Upon completion of the build, volumes and their contents are discarded. Using a named volume in only one step is not valid as it is indicative of a build request with an incorrect configuration.',
          ),
        ),
        waitFor: v.pipe(
          v.array(v.string()),
          v.description(
            'The ID(s) of the step(s) that this build step depends on. This build step will not start until all the build steps in `wait_for` have completed successfully. If `wait_for` is empty, this build step will start when all previous build steps in the `Build.Steps` list have completed successfully.',
          ),
        ),
      }),
    ),
    v.description('A step in the build pipeline.'),
  ),
  v.metadata({ ref: 'BuildStep' }),
)

export type BuildStep = v.InferOutput<typeof BuildStepSchema>

export const WarningSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        priority: v.pipe(
          v.picklist(['PRIORITY_UNSPECIFIED', 'INFO', 'WARNING', 'ALERT']),
          v.description('The priority for this warning.'),
        ),
        text: v.pipe(v.string(), v.description('Explanation of the warning generated.')),
      }),
    ),
    v.description('A non-fatal problem encountered during the execution of the build.'),
  ),
  v.metadata({ ref: 'Warning' }),
)

export type Warning = v.InferOutput<typeof WarningSchema>

export const BuildSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        approval: v.pipe(
          BuildApprovalSchema,
          v.description(
            "Output only. Describes this build's approval configuration, status, and result.",
          ),
          v.metadata({ readOnly: true }),
        ),
        artifacts: v.pipe(
          ArtifactsSchema,
          v.description(
            'Artifacts produced by the build that should be uploaded upon successful completion of all build steps.',
          ),
        ),
        availableSecrets: v.pipe(
          SecretsSchema,
          v.description('Secrets and secret environment variables.'),
        ),
        buildTriggerId: v.pipe(
          v.string(),
          v.description(
            'Output only. The ID of the `BuildTrigger` that triggered this build, if it was triggered automatically.',
          ),
          v.metadata({ readOnly: true }),
        ),
        createTime: v.pipe(
          v.string(),
          v.description('Output only. Time at which the request to create the build was received.'),
          v.metadata({ readOnly: true }),
        ),
        failureInfo: v.pipe(
          FailureInfoSchema,
          v.description('Output only. Contains information about the build when status=FAILURE.'),
          v.metadata({ readOnly: true }),
        ),
        finishTime: v.pipe(
          v.string(),
          v.description(
            "Output only. Time at which execution of the build was finished. The difference between finish_time and start_time is the duration of the build's execution.",
          ),
          v.metadata({ readOnly: true }),
        ),
        id: v.pipe(
          v.string(),
          v.description('Output only. Unique identifier of the build.'),
          v.metadata({ readOnly: true }),
        ),
        images: v.pipe(
          v.array(v.string()),
          v.description(
            "A list of images to be pushed upon the successful completion of all build steps. The images are pushed using the builder service account's credentials. The digests of the pushed images will be stored in the `Build` resource's results field. If any of the images fail to be pushed, the build status is marked `FAILURE`.",
          ),
        ),
        logUrl: v.pipe(
          v.string(),
          v.description('Output only. URL to logs for this build in Google Cloud Console.'),
          v.metadata({ readOnly: true }),
        ),
        logsBucket: v.pipe(
          v.string(),
          v.description(
            'Google Cloud Storage bucket where logs should be written (see [Bucket Name Requirements](https://cloud.google.com/storage/docs/bucket-naming#requirements)). Logs file names will be of the format `${logs_bucket}/log-${build_id}.txt`.',
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            "Output only. The 'Build' name with format: `projects/{project}/locations/{location}/builds/{build}`, where {build} is a unique identifier generated by the service.",
          ),
          v.metadata({ readOnly: true }),
        ),
        options: v.pipe(BuildOptionsSchema, v.description('Special options for this build.')),
        projectId: v.pipe(
          v.string(),
          v.description('Output only. ID of the project.'),
          v.metadata({ readOnly: true }),
        ),
        queueTtl: v.pipe(
          v.string(),
          v.description(
            'TTL in queue for this build. If provided and the build is enqueued longer than this value, the build will expire and the build status will be `EXPIRED`. The TTL starts ticking from create_time.',
          ),
        ),
        results: v.pipe(
          ResultsSchema,
          v.description('Output only. Results of the build.'),
          v.metadata({ readOnly: true }),
        ),
        secrets: v.pipe(
          v.array(SecretSchema),
          v.description(
            'Secrets to decrypt using Cloud Key Management Service. Note: Secret Manager is the recommended technique for managing sensitive data with Cloud Build. Use `available_secrets` to configure builds to access secrets from Secret Manager. For instructions, see: https://cloud.google.com/cloud-build/docs/securing-builds/use-secrets',
          ),
        ),
        serviceAccount: v.pipe(
          v.string(),
          v.description(
            'IAM service account whose credentials will be used at build runtime. Must be of the format `projects/{PROJECT_ID}/serviceAccounts/{ACCOUNT}`. ACCOUNT can be email address or uniqueId of the service account. ',
          ),
        ),
        source: v.pipe(SourceSchema, v.description('The location of the source files to build.')),
        sourceProvenance: v.pipe(
          SourceProvenanceSchema,
          v.description('Output only. A permanent fixed identifier for source.'),
          v.metadata({ readOnly: true }),
        ),
        startTime: v.pipe(
          v.string(),
          v.description('Output only. Time at which execution of the build was started.'),
          v.metadata({ readOnly: true }),
        ),
        status: v.pipe(
          v.picklist([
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
          ]),
          v.description('Output only. Status of the build.'),
          v.metadata({ readOnly: true }),
        ),
        statusDetail: v.pipe(
          v.string(),
          v.description('Output only. Customer-readable message about the current status.'),
          v.metadata({ readOnly: true }),
        ),
        steps: v.pipe(
          v.array(BuildStepSchema),
          v.description('Required. The operations to be performed on the workspace.'),
        ),
        substitutions: v.pipe(
          v.record(v.string(), v.string()),
          v.description('Substitutions data for `Build` resource.'),
        ),
        tags: v.pipe(
          v.array(v.string()),
          v.description('Tags for annotation of a `Build`. These are not docker tags.'),
        ),
        timeout: v.pipe(
          v.string(),
          v.description(
            'Amount of time that this build should be allowed to run, to second granularity. If this amount of time elapses, work on the build will cease and the build status will be `TIMEOUT`. `timeout` starts ticking from `startTime`. Default time is ten minutes.',
          ),
        ),
        timing: v.pipe(
          v.record(v.string(), TimeSpanSchema),
          v.description(
            'Output only. Stores timing information for phases of the build. Valid keys are: * BUILD: time to execute all build steps. * PUSH: time to push all artifacts including docker images and non docker artifacts. * FETCHSOURCE: time to fetch source. * SETUPBUILD: time to set up build. If the build does not specify source or images, these keys will not be included.',
          ),
          v.metadata({ readOnly: true }),
        ),
        warnings: v.pipe(
          v.array(WarningSchema),
          v.description(
            'Output only. Non-fatal problems encountered during the execution of the build.',
          ),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description(
      'A build resource in the Cloud Build API. At a high level, a `Build` describes where to find source code, how to build it (for example, the builder image to run on the source), and where to store the built artifacts. Fields can include the following variables, which will be expanded when the build is created: - $PROJECT_ID: the project ID of the build. - $PROJECT_NUMBER: the project number of the build. - $LOCATION: the location/region of the build. - $BUILD_ID: the autogenerated ID of the build. - $REPO_NAME: the source repository name specified by RepoSource. - $BRANCH_NAME: the branch name specified by RepoSource. - $TAG_NAME: the tag name specified by RepoSource. - $REVISION_ID or $COMMIT_SHA: the commit SHA specified by RepoSource or resolved from the specified branch or tag. - $SHORT_SHA: first 7 characters of $REVISION_ID or $COMMIT_SHA.',
    ),
  ),
  v.metadata({ ref: 'Build' }),
)

export type Build = v.InferOutput<typeof BuildSchema>

export const BuildOperationMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        build: v.pipe(BuildSchema, v.description('The build that the operation is tracking.')),
      }),
    ),
    v.description('Metadata for build operations.'),
  ),
  v.metadata({ ref: 'BuildOperationMetadata' }),
)

export type BuildOperationMetadata = v.InferOutput<typeof BuildOperationMetadataSchema>

export const CancelOperationRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description('The request message for Operations.CancelOperation.'),
  ),
  v.metadata({ ref: 'CancelOperationRequest' }),
)

export type CancelOperationRequest = v.InferOutput<typeof CancelOperationRequestSchema>

export const CreateBitbucketServerConfigOperationMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        bitbucketServerConfig: v.pipe(
          v.string(),
          v.description(
            'The resource name of the BitbucketServerConfig to be created. Format: `projects/{project}/locations/{location}/bitbucketServerConfigs/{id}`.',
          ),
        ),
        completeTime: v.pipe(v.string(), v.description('Time the operation was completed.')),
        createTime: v.pipe(v.string(), v.description('Time the operation was created.')),
      }),
    ),
    v.description('Metadata for `CreateBitbucketServerConfig` operation.'),
  ),
  v.metadata({ ref: 'CreateBitbucketServerConfigOperationMetadata' }),
)

export type CreateBitbucketServerConfigOperationMetadata = v.InferOutput<
  typeof CreateBitbucketServerConfigOperationMetadataSchema
>

export const CreateGitHubEnterpriseConfigOperationMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        completeTime: v.pipe(v.string(), v.description('Time the operation was completed.')),
        createTime: v.pipe(v.string(), v.description('Time the operation was created.')),
        githubEnterpriseConfig: v.pipe(
          v.string(),
          v.description(
            'The resource name of the GitHubEnterprise to be created. Format: `projects/{project}/locations/{location}/githubEnterpriseConfigs/{id}`.',
          ),
        ),
      }),
    ),
    v.description('Metadata for `CreateGithubEnterpriseConfig` operation.'),
  ),
  v.metadata({ ref: 'CreateGitHubEnterpriseConfigOperationMetadata' }),
)

export type CreateGitHubEnterpriseConfigOperationMetadata = v.InferOutput<
  typeof CreateGitHubEnterpriseConfigOperationMetadataSchema
>

export const CreateGitLabConfigOperationMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        completeTime: v.pipe(v.string(), v.description('Time the operation was completed.')),
        createTime: v.pipe(v.string(), v.description('Time the operation was created.')),
        gitlabConfig: v.pipe(
          v.string(),
          v.description(
            'The resource name of the GitLabConfig to be created. Format: `projects/{project}/locations/{location}/gitlabConfigs/{id}`.',
          ),
        ),
      }),
    ),
    v.description('Metadata for `CreateGitLabConfig` operation.'),
  ),
  v.metadata({ ref: 'CreateGitLabConfigOperationMetadata' }),
)

export type CreateGitLabConfigOperationMetadata = v.InferOutput<
  typeof CreateGitLabConfigOperationMetadataSchema
>

export const CreateWorkerPoolOperationMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        completeTime: v.pipe(v.string(), v.description('Time the operation was completed.')),
        createTime: v.pipe(v.string(), v.description('Time the operation was created.')),
        workerPool: v.pipe(
          v.string(),
          v.description(
            'The resource name of the `WorkerPool` to create. Format: `projects/{project}/locations/{location}/workerPools/{worker_pool}`.',
          ),
        ),
      }),
    ),
    v.description('Metadata for the `CreateWorkerPool` operation.'),
  ),
  v.metadata({ ref: 'CreateWorkerPoolOperationMetadata' }),
)

export type CreateWorkerPoolOperationMetadata = v.InferOutput<
  typeof CreateWorkerPoolOperationMetadataSchema
>

export const DeleteBitbucketServerConfigOperationMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        bitbucketServerConfig: v.pipe(
          v.string(),
          v.description(
            'The resource name of the BitbucketServerConfig to be deleted. Format: `projects/{project}/locations/{location}/bitbucketServerConfigs/{id}`.',
          ),
        ),
        completeTime: v.pipe(v.string(), v.description('Time the operation was completed.')),
        createTime: v.pipe(v.string(), v.description('Time the operation was created.')),
      }),
    ),
    v.description('Metadata for `DeleteBitbucketServerConfig` operation.'),
  ),
  v.metadata({ ref: 'DeleteBitbucketServerConfigOperationMetadata' }),
)

export type DeleteBitbucketServerConfigOperationMetadata = v.InferOutput<
  typeof DeleteBitbucketServerConfigOperationMetadataSchema
>

export const DeleteGitHubEnterpriseConfigOperationMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        completeTime: v.pipe(v.string(), v.description('Time the operation was completed.')),
        createTime: v.pipe(v.string(), v.description('Time the operation was created.')),
        githubEnterpriseConfig: v.pipe(
          v.string(),
          v.description(
            'The resource name of the GitHubEnterprise to be deleted. Format: `projects/{project}/locations/{location}/githubEnterpriseConfigs/{id}`.',
          ),
        ),
      }),
    ),
    v.description('Metadata for `DeleteGitHubEnterpriseConfig` operation.'),
  ),
  v.metadata({ ref: 'DeleteGitHubEnterpriseConfigOperationMetadata' }),
)

export type DeleteGitHubEnterpriseConfigOperationMetadata = v.InferOutput<
  typeof DeleteGitHubEnterpriseConfigOperationMetadataSchema
>

export const DeleteGitLabConfigOperationMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        completeTime: v.pipe(v.string(), v.description('Time the operation was completed.')),
        createTime: v.pipe(v.string(), v.description('Time the operation was created.')),
        gitlabConfig: v.pipe(
          v.string(),
          v.description(
            'The resource name of the GitLabConfig to be created. Format: `projects/{project}/locations/{location}/gitlabConfigs/{id}`.',
          ),
        ),
      }),
    ),
    v.description('Metadata for `DeleteGitLabConfig` operation.'),
  ),
  v.metadata({ ref: 'DeleteGitLabConfigOperationMetadata' }),
)

export type DeleteGitLabConfigOperationMetadata = v.InferOutput<
  typeof DeleteGitLabConfigOperationMetadataSchema
>

export const DeleteWorkerPoolOperationMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        completeTime: v.pipe(v.string(), v.description('Time the operation was completed.')),
        createTime: v.pipe(v.string(), v.description('Time the operation was created.')),
        workerPool: v.pipe(
          v.string(),
          v.description(
            'The resource name of the `WorkerPool` being deleted. Format: `projects/{project}/locations/{location}/workerPools/{worker_pool}`.',
          ),
        ),
      }),
    ),
    v.description('Metadata for the `DeleteWorkerPool` operation.'),
  ),
  v.metadata({ ref: 'DeleteWorkerPoolOperationMetadata' }),
)

export type DeleteWorkerPoolOperationMetadata = v.InferOutput<
  typeof DeleteWorkerPoolOperationMetadataSchema
>

export const EmptySchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
    ),
  ),
  v.metadata({ ref: 'Empty' }),
)

export type Empty = v.InferOutput<typeof EmptySchema>

export const GoogleDevtoolsCloudbuildV2OperationMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        apiVersion: v.pipe(
          v.string(),
          v.description('Output only. API version used to start the operation.'),
          v.metadata({ readOnly: true }),
        ),
        createTime: v.pipe(
          v.string(),
          v.description('Output only. The time the operation was created.'),
          v.metadata({ readOnly: true }),
        ),
        endTime: v.pipe(
          v.string(),
          v.description('Output only. The time the operation finished running.'),
          v.metadata({ readOnly: true }),
        ),
        requestedCancellation: v.pipe(
          v.boolean(),
          v.description(
            'Output only. Identifies whether the user has requested cancellation of the operation. Operations that have successfully been cancelled have Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
          ),
          v.metadata({ readOnly: true }),
        ),
        statusMessage: v.pipe(
          v.string(),
          v.description('Output only. Human-readable status of the operation, if any.'),
          v.metadata({ readOnly: true }),
        ),
        target: v.pipe(
          v.string(),
          v.description(
            'Output only. Server-defined resource path for the target of the operation.',
          ),
          v.metadata({ readOnly: true }),
        ),
        verb: v.pipe(
          v.string(),
          v.description('Output only. Name of the verb executed by the operation.'),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description('Represents the metadata of the long-running operation.'),
  ),
  v.metadata({ ref: 'GoogleDevtoolsCloudbuildV2OperationMetadata' }),
)

export type GoogleDevtoolsCloudbuildV2OperationMetadata = v.InferOutput<
  typeof GoogleDevtoolsCloudbuildV2OperationMetadataSchema
>

export const HTTPDeliverySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        uri: v.pipe(
          v.string(),
          v.description('The URI to which JSON-containing HTTP POST requests should be sent.'),
        ),
      }),
    ),
    v.description('HTTPDelivery is the delivery configuration for an HTTP notification.'),
  ),
  v.metadata({ ref: 'HTTPDelivery' }),
)

export type HTTPDelivery = v.InferOutput<typeof HTTPDeliverySchema>

export const NetworkConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        peeredNetwork: v.pipe(
          v.string(),
          v.description(
            'Required. Immutable. The network definition that the workers are peered to. If this section is left empty, the workers will be peered to WorkerPool.project_id on the default network. Must be in the format `projects/{project}/global/networks/{network}`, where {project} is a project number, such as `12345`, and {network} is the name of a VPC network in the project.',
          ),
        ),
      }),
    ),
    v.description('Network describes the network configuration for a `WorkerPool`.'),
  ),
  v.metadata({ ref: 'NetworkConfig' }),
)

export type NetworkConfig = v.InferOutput<typeof NetworkConfigSchema>

export const WorkerConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        diskSizeGb: v.pipe(
          v.string(),
          v.description(
            'Size of the disk attached to the worker, in GB. See https://cloud.google.com/compute/docs/disks/ If `0` is specified, Cloud Build will use a standard disk size.',
          ),
        ),
        machineType: v.pipe(
          v.string(),
          v.description(
            'Machine Type of the worker, such as n1-standard-1. See https://cloud.google.com/compute/docs/machine-types. If left blank, Cloud Build will use a standard unspecified machine to create the worker pool.',
          ),
        ),
      }),
    ),
    v.description(
      'WorkerConfig defines the configuration to be used for a creating workers in the pool.',
    ),
  ),
  v.metadata({ ref: 'WorkerConfig' }),
)

export type WorkerConfig = v.InferOutput<typeof WorkerConfigSchema>

export const WorkerPoolSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        createTime: v.pipe(
          v.string(),
          v.description(
            'Output only. Time at which the request to create the `WorkerPool` was received.',
          ),
          v.metadata({ readOnly: true }),
        ),
        deleteTime: v.pipe(
          v.string(),
          v.description(
            'Output only. Time at which the request to delete the `WorkerPool` was received.',
          ),
          v.metadata({ readOnly: true }),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'Output only. The resource name of the `WorkerPool`. Format of the name is `projects/{project_id}/workerPools/{worker_pool_id}`, where the value of {worker_pool_id} is provided in the CreateWorkerPool request.',
          ),
          v.metadata({ readOnly: true }),
        ),
        networkConfig: v.pipe(
          NetworkConfigSchema,
          v.description('Network configuration for the `WorkerPool`.'),
        ),
        region: v.pipe(
          v.string(),
          v.description(
            'Required. Immutable. The region where the `WorkerPool` runs. Only "us-central1" is currently supported. Note that `region` cannot be changed once the `WorkerPool` is created.',
          ),
        ),
        state: v.pipe(
          v.picklist(['STATE_UNSPECIFIED', 'CREATING', 'RUNNING', 'DELETING', 'DELETED']),
          v.description('Output only. WorkerPool state.'),
          v.metadata({ readOnly: true }),
        ),
        updateTime: v.pipe(
          v.string(),
          v.description(
            'Output only. Time at which the request to update the `WorkerPool` was received.',
          ),
          v.metadata({ readOnly: true }),
        ),
        workerConfig: v.pipe(
          WorkerConfigSchema,
          v.description('Worker configuration for the `WorkerPool`.'),
        ),
      }),
    ),
    v.description(
      'Configuration for a WorkerPool to run the builds. Workers are machines that Cloud Build uses to run your builds. By default, all workers run in a project owned by Cloud Build. To have full control over the workers that execute your builds -- such as enabling them to access private resources on your private network -- you can request Cloud Build to run the workers in your own project by creating a custom workers pool.',
    ),
  ),
  v.metadata({ ref: 'WorkerPool' }),
)

export type WorkerPool = v.InferOutput<typeof WorkerPoolSchema>

export const ListWorkerPoolsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        workerPools: v.pipe(
          v.array(WorkerPoolSchema),
          v.description('`WorkerPools` for the specified project.'),
        ),
      }),
    ),
    v.description('Response containing existing `WorkerPools`.'),
  ),
  v.metadata({ ref: 'ListWorkerPoolsResponse' }),
)

export type ListWorkerPoolsResponse = v.InferOutput<typeof ListWorkerPoolsResponseSchema>

export const NotifierSecretRefSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        secretRef: v.pipe(
          v.string(),
          v.description(
            'The value of `secret_ref` should be a `name` that is registered in a `Secret` in the `secrets` list of the `Spec`.',
          ),
        ),
      }),
    ),
    v.description(
      'NotifierSecretRef contains the reference to a secret stored in the corresponding NotifierSpec.',
    ),
  ),
  v.metadata({ ref: 'NotifierSecretRef' }),
)

export type NotifierSecretRef = v.InferOutput<typeof NotifierSecretRefSchema>

export const SlackDeliverySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        webhookUri: v.pipe(
          NotifierSecretRefSchema,
          v.description(
            'The secret reference for the Slack webhook URI for sending messages to a channel.',
          ),
        ),
      }),
    ),
    v.description(
      'SlackDelivery is the delivery configuration for delivering Slack messages via webhooks. See Slack webhook documentation at: https://api.slack.com/messaging/webhooks.',
    ),
  ),
  v.metadata({ ref: 'SlackDelivery' }),
)

export type SlackDelivery = v.InferOutput<typeof SlackDeliverySchema>

export const SMTPDeliverySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        fromAddress: v.pipe(
          v.string(),
          v.description(
            'This is the SMTP account/email that appears in the `From:` of the email. If empty, it is assumed to be sender.',
          ),
        ),
        password: v.pipe(NotifierSecretRefSchema, v.description("The SMTP sender's password.")),
        port: v.pipe(v.string(), v.description('The SMTP port of the server.')),
        recipientAddresses: v.pipe(
          v.array(v.string()),
          v.description(
            'This is the list of addresses to which we send the email (i.e. in the `To:` of the email).',
          ),
        ),
        senderAddress: v.pipe(
          v.string(),
          v.description('This is the SMTP account/email that is used to send the message.'),
        ),
        server: v.pipe(v.string(), v.description('The address of the SMTP server.')),
      }),
    ),
    v.description('SMTPDelivery is the delivery configuration for an SMTP (email) notification.'),
  ),
  v.metadata({ ref: 'SMTPDelivery' }),
)

export type SMTPDelivery = v.InferOutput<typeof SMTPDeliverySchema>

export const NotificationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        filter: v.pipe(
          v.string(),
          v.description(
            'The filter string to use for notification filtering. Currently, this is assumed to be a CEL program. See https://opensource.google/projects/cel for more.',
          ),
        ),
        httpDelivery: v.pipe(HTTPDeliverySchema, v.description('Configuration for HTTP delivery.')),
        slackDelivery: v.pipe(
          SlackDeliverySchema,
          v.description('Configuration for Slack delivery.'),
        ),
        smtpDelivery: v.pipe(
          SMTPDeliverySchema,
          v.description('Configuration for SMTP (email) delivery.'),
        ),
        structDelivery: v.pipe(
          v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
          v.description('Escape hatch for users to supply custom delivery configs.'),
        ),
      }),
    ),
    v.description(
      'Notification is the container which holds the data that is relevant to this particular notification.',
    ),
  ),
  v.metadata({ ref: 'Notification' }),
)

export type Notification = v.InferOutput<typeof NotificationSchema>

export const NotifierMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(
          v.string(),
          v.description(
            'The human-readable and user-given name for the notifier. For example: "repo-merge-email-notifier".',
          ),
        ),
        notifier: v.pipe(
          v.string(),
          v.description(
            'The string representing the name and version of notifier to deploy. Expected to be of the form of "/:". For example: "gcr.io/my-project/notifiers/smtp:1.2.34".',
          ),
        ),
      }),
    ),
    v.description(
      'NotifierMetadata contains the data which can be used to reference or describe this notifier.',
    ),
  ),
  v.metadata({ ref: 'NotifierMetadata' }),
)

export type NotifierMetadata = v.InferOutput<typeof NotifierMetadataSchema>

export const NotifierSecretSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(
          v.string(),
          v.description(
            'Name is the local name of the secret, such as the verbatim string "my-smtp-password".',
          ),
        ),
        value: v.pipe(
          v.string(),
          v.description(
            'Value is interpreted to be a resource path for fetching the actual (versioned) secret data for this secret. For example, this would be a Google Cloud Secret Manager secret version resource path like: "projects/my-project/secrets/my-secret/versions/latest".',
          ),
        ),
      }),
    ),
    v.description(
      'NotifierSecret is the container that maps a secret name (reference) to its Google Cloud Secret Manager resource path.',
    ),
  ),
  v.metadata({ ref: 'NotifierSecret' }),
)

export type NotifierSecret = v.InferOutput<typeof NotifierSecretSchema>

export const NotifierSpecSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        notification: v.pipe(
          NotificationSchema,
          v.description('The configuration of this particular notifier.'),
        ),
        secrets: v.pipe(
          v.array(NotifierSecretSchema),
          v.description('Configurations for secret resources used by this particular notifier.'),
        ),
      }),
    ),
    v.description('NotifierSpec is the configuration container for notifications.'),
  ),
  v.metadata({ ref: 'NotifierSpec' }),
)

export type NotifierSpec = v.InferOutput<typeof NotifierSpecSchema>

export const NotifierConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        apiVersion: v.pipe(
          v.string(),
          v.description('The API version of this configuration format.'),
        ),
        kind: v.pipe(v.string(), v.description('The type of notifier to use (e.g. SMTPNotifier).')),
        metadata: v.pipe(
          NotifierMetadataSchema,
          v.description('Metadata for referring to/handling/deploying this notifier.'),
        ),
        spec: v.pipe(
          NotifierSpecSchema,
          v.description('The actual configuration for this notifier.'),
        ),
      }),
    ),
    v.description('NotifierConfig is the top-level configuration message.'),
  ),
  v.metadata({ ref: 'NotifierConfig' }),
)

export type NotifierConfig = v.InferOutput<typeof NotifierConfigSchema>

export const OperationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        done: v.pipe(
          v.boolean(),
          v.description(
            'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
          ),
        ),
        error: v.pipe(
          StatusSchema,
          v.description('The error result of the operation in case of failure or cancellation.'),
        ),
        metadata: v.pipe(
          v.record(
            v.string(),
            v.pipe(
              v.any(),
              v.description('Properties of the object. Contains field @type with type URL.'),
            ),
          ),
          v.description(
            'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
          ),
        ),
        response: v.pipe(
          v.record(
            v.string(),
            v.pipe(
              v.any(),
              v.description('Properties of the object. Contains field @type with type URL.'),
            ),
          ),
          v.description(
            'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
          ),
        ),
      }),
    ),
    v.description(
      'This resource represents a long-running operation that is the result of a network API call.',
    ),
  ),
  v.metadata({ ref: 'Operation' }),
)

export type Operation = v.InferOutput<typeof OperationSchema>

export const OperationMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        apiVersion: v.pipe(
          v.string(),
          v.description('Output only. API version used to start the operation.'),
          v.metadata({ readOnly: true }),
        ),
        cancelRequested: v.pipe(
          v.boolean(),
          v.description(
            'Output only. Identifies whether the user has requested cancellation of the operation. Operations that have been cancelled successfully have Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
          ),
          v.metadata({ readOnly: true }),
        ),
        createTime: v.pipe(
          v.string(),
          v.description('Output only. The time the operation was created.'),
          v.metadata({ readOnly: true }),
        ),
        endTime: v.pipe(
          v.string(),
          v.description('Output only. The time the operation finished running.'),
          v.metadata({ readOnly: true }),
        ),
        statusDetail: v.pipe(
          v.string(),
          v.description('Output only. Human-readable status of the operation, if any.'),
          v.metadata({ readOnly: true }),
        ),
        target: v.pipe(
          v.string(),
          v.description(
            'Output only. Server-defined resource path for the target of the operation.',
          ),
          v.metadata({ readOnly: true }),
        ),
        verb: v.pipe(
          v.string(),
          v.description('Output only. Name of the verb executed by the operation.'),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description('Represents the metadata of the long-running operation.'),
  ),
  v.metadata({ ref: 'OperationMetadata' }),
)

export type OperationMetadata = v.InferOutput<typeof OperationMetadataSchema>

export const ProcessAppManifestCallbackOperationMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        completeTime: v.pipe(v.string(), v.description('Time the operation was completed.')),
        createTime: v.pipe(v.string(), v.description('Time the operation was created.')),
        githubEnterpriseConfig: v.pipe(
          v.string(),
          v.description(
            'The resource name of the GitHubEnterprise to be created. Format: `projects/{project}/locations/{location}/githubEnterpriseConfigs/{id}`.',
          ),
        ),
      }),
    ),
    v.description('Metadata for `ProcessAppManifestCallback` operation.'),
  ),
  v.metadata({ ref: 'ProcessAppManifestCallbackOperationMetadata' }),
)

export type ProcessAppManifestCallbackOperationMetadata = v.InferOutput<
  typeof ProcessAppManifestCallbackOperationMetadataSchema
>

export const RunWorkflowCustomOperationMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        apiVersion: v.pipe(
          v.string(),
          v.description('Output only. API version used to start the operation.'),
          v.metadata({ readOnly: true }),
        ),
        createTime: v.pipe(
          v.string(),
          v.description('Output only. The time the operation was created.'),
          v.metadata({ readOnly: true }),
        ),
        endTime: v.pipe(
          v.string(),
          v.description('Output only. The time the operation finished running.'),
          v.metadata({ readOnly: true }),
        ),
        pipelineRunId: v.pipe(
          v.string(),
          v.description('Output only. ID of the pipeline run created by RunWorkflow.'),
          v.metadata({ readOnly: true }),
        ),
        requestedCancellation: v.pipe(
          v.boolean(),
          v.description(
            'Output only. Identifies whether the user has requested cancellation of the operation. Operations that have successfully been cancelled have Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
          ),
          v.metadata({ readOnly: true }),
        ),
        target: v.pipe(
          v.string(),
          v.description(
            'Output only. Server-defined resource path for the target of the operation.',
          ),
          v.metadata({ readOnly: true }),
        ),
        verb: v.pipe(
          v.string(),
          v.description('Output only. Name of the verb executed by the operation.'),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description('Represents the custom metadata of the RunWorkflow long-running operation.'),
  ),
  v.metadata({ ref: 'RunWorkflowCustomOperationMetadata' }),
)

export type RunWorkflowCustomOperationMetadata = v.InferOutput<
  typeof RunWorkflowCustomOperationMetadataSchema
>

export const UpdateBitbucketServerConfigOperationMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        bitbucketServerConfig: v.pipe(
          v.string(),
          v.description(
            'The resource name of the BitbucketServerConfig to be updated. Format: `projects/{project}/locations/{location}/bitbucketServerConfigs/{id}`.',
          ),
        ),
        completeTime: v.pipe(v.string(), v.description('Time the operation was completed.')),
        createTime: v.pipe(v.string(), v.description('Time the operation was created.')),
      }),
    ),
    v.description('Metadata for `UpdateBitbucketServerConfig` operation.'),
  ),
  v.metadata({ ref: 'UpdateBitbucketServerConfigOperationMetadata' }),
)

export type UpdateBitbucketServerConfigOperationMetadata = v.InferOutput<
  typeof UpdateBitbucketServerConfigOperationMetadataSchema
>

export const UpdateGitHubEnterpriseConfigOperationMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        completeTime: v.pipe(v.string(), v.description('Time the operation was completed.')),
        createTime: v.pipe(v.string(), v.description('Time the operation was created.')),
        githubEnterpriseConfig: v.pipe(
          v.string(),
          v.description(
            'The resource name of the GitHubEnterprise to be updated. Format: `projects/{project}/locations/{location}/githubEnterpriseConfigs/{id}`.',
          ),
        ),
      }),
    ),
    v.description('Metadata for `UpdateGitHubEnterpriseConfig` operation.'),
  ),
  v.metadata({ ref: 'UpdateGitHubEnterpriseConfigOperationMetadata' }),
)

export type UpdateGitHubEnterpriseConfigOperationMetadata = v.InferOutput<
  typeof UpdateGitHubEnterpriseConfigOperationMetadataSchema
>

export const UpdateGitLabConfigOperationMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        completeTime: v.pipe(v.string(), v.description('Time the operation was completed.')),
        createTime: v.pipe(v.string(), v.description('Time the operation was created.')),
        gitlabConfig: v.pipe(
          v.string(),
          v.description(
            'The resource name of the GitLabConfig to be created. Format: `projects/{project}/locations/{location}/gitlabConfigs/{id}`.',
          ),
        ),
      }),
    ),
    v.description('Metadata for `UpdateGitLabConfig` operation.'),
  ),
  v.metadata({ ref: 'UpdateGitLabConfigOperationMetadata' }),
)

export type UpdateGitLabConfigOperationMetadata = v.InferOutput<
  typeof UpdateGitLabConfigOperationMetadataSchema
>

export const UpdateWorkerPoolOperationMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        completeTime: v.pipe(v.string(), v.description('Time the operation was completed.')),
        createTime: v.pipe(v.string(), v.description('Time the operation was created.')),
        workerPool: v.pipe(
          v.string(),
          v.description(
            'The resource name of the `WorkerPool` being updated. Format: `projects/{project}/locations/{location}/workerPools/{worker_pool}`.',
          ),
        ),
      }),
    ),
    v.description('Metadata for the `UpdateWorkerPool` operation.'),
  ),
  v.metadata({ ref: 'UpdateWorkerPoolOperationMetadata' }),
)

export type UpdateWorkerPoolOperationMetadata = v.InferOutput<
  typeof UpdateWorkerPoolOperationMetadataSchema
>

export const XgafvParamsSchema = resolver(v.picklist(['1', '2']))
export const AccessTokenParamsSchema = resolver(v.string())
export const AltParamsSchema = resolver(v.picklist(['json', 'media', 'proto']))
export const CallbackParamsSchema = resolver(v.string())
export const FieldsParamsSchema = resolver(v.string())
export const KeyParamsSchema = resolver(v.string())
export const OauthTokenParamsSchema = resolver(v.string())
export const PrettyPrintParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const QuotaUserParamsSchema = resolver(v.string())
export const UploadTypeParamsSchema = resolver(v.string())
export const UploadProtocolParamsSchema = resolver(v.string())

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
