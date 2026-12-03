import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ApprovalConfigSchema = type({
  'approvalRequired?': type('boolean').describe(
    'Whether or not approval is needed. If this is set on a build, it will become pending when created, and will need to be explicitly approved to start.',
  ),
}).describe('ApprovalConfig describes configuration for manual approval of a build.')

export type ApprovalConfig = typeof ApprovalConfigSchema.infer

export const ApprovalResultSchema = type({
  'approvalTime?': type('string').describe(
    'Output only. The time when the approval decision was made.',
  ),
  'approverAccount?': type('string').describe(
    'Output only. Email of the user that called the ApproveBuild API to approve or reject a build at the time that the API was called.',
  ),
  'comment?': type('string').describe(
    'Optional. An optional comment for this manual approval result.',
  ),
  'decision?': type("'DECISION_UNSPECIFIED' | 'APPROVED' | 'REJECTED'").describe(
    'Required. The decision of this manual approval.',
  ),
  'url?': type('string').describe(
    'Optional. An optional URL tied to this manual approval result. This field is essentially the same as comment, except that it will be rendered by the UI differently. An example use case is a link to an external job that approved this Build.',
  ),
}).describe(
  'ApprovalResult describes the decision and associated metadata of a manual approval of a build.',
)

export type ApprovalResult = typeof ApprovalResultSchema.infer

export const TimeSpanSchema = type({
  'endTime?': type('string').describe('End of time span.'),
  'startTime?': type('string').describe('Start of time span.'),
}).describe('Start and end times for a build execution phase.')

export type TimeSpan = typeof TimeSpanSchema.infer

export const ArtifactObjectsSchema = type({
  'location?': type('string').describe(
    'Cloud Storage bucket and optional object path, in the form "gs://bucket/path/to/somewhere/". (see [Bucket Name Requirements](https://cloud.google.com/storage/docs/bucket-naming#requirements)). Files in the workspace matching any path pattern will be uploaded to Cloud Storage with this location as a prefix.',
  ),
  'paths?': type('string[]').describe("Path globs used to match files in the build's workspace."),
  'timing?': TimeSpanSchema.describe(
    'Output only. Stores timing information for pushing all artifact objects.',
  ),
}).describe(
  'Files in the workspace to upload to Cloud Storage upon successful completion of all build steps.',
)

export type ArtifactObjects = typeof ArtifactObjectsSchema.infer

export const HashSchema = type({
  'type?': type("'NONE' | 'SHA256' | 'MD5'").describe('The type of hash that was performed.'),
  'value?': type('string').describe('The hash value.'),
}).describe('Container message for hash values.')

export type Hash = typeof HashSchema.infer

export const FileHashesSchema = type({
  'fileHash?': type(HashSchema).array().describe('Collection of file hashes.'),
}).describe(
  'Container message for hashes of byte content of files, used in SourceProvenance messages to verify integrity of source input to the build.',
)

export type FileHashes = typeof FileHashesSchema.infer

export const ArtifactResultSchema = type({
  'fileHash?': type(FileHashesSchema).array().describe('The file hash of the artifact.'),
  'location?': type('string').describe(
    'The path of an artifact in a Google Cloud Storage bucket, with the generation number. For example, `gs://mybucket/path/to/output.jar#generation`.',
  ),
}).describe(
  'An artifact that was uploaded during a build. This is a single record in the artifact manifest JSON file.',
)

export type ArtifactResult = typeof ArtifactResultSchema.infer

export const MavenArtifactSchema = type({
  'artifactId?': type('string').describe(
    'Maven `artifactId` value used when uploading the artifact to Artifact Registry.',
  ),
  'groupId?': type('string').describe(
    'Maven `groupId` value used when uploading the artifact to Artifact Registry.',
  ),
  'path?': type('string').describe(
    "Path to an artifact in the build's workspace to be uploaded to Artifact Registry. This can be either an absolute path, e.g. /workspace/my-app/target/my-app-1.0.SNAPSHOT.jar or a relative path from /workspace, e.g. my-app/target/my-app-1.0.SNAPSHOT.jar.",
  ),
  'repository?': type('string').describe(
    'Artifact Registry repository, in the form "https://$REGION-maven.pkg.dev/$PROJECT/$REPOSITORY" Artifact in the workspace specified by path will be uploaded to Artifact Registry with this location as a prefix.',
  ),
  'version?': type('string').describe(
    'Maven `version` value used when uploading the artifact to Artifact Registry.',
  ),
}).describe(
  'A Maven artifact to upload to Artifact Registry upon successful completion of all build steps.',
)

export type MavenArtifact = typeof MavenArtifactSchema.infer

export const PythonPackageSchema = type({
  'paths?': type('string[]').describe(
    "Path globs used to match files in the build's workspace. For Python/ Twine, this is usually `dist/*`, and sometimes additionally an `.asc` file.",
  ),
  'repository?': type('string').describe(
    'Artifact Registry repository, in the form "https://$REGION-python.pkg.dev/$PROJECT/$REPOSITORY" Files in the workspace matching any path pattern will be uploaded to Artifact Registry with this location as a prefix.',
  ),
}).describe(
  'Python package to upload to Artifact Registry upon successful completion of all build steps. A package can encapsulate multiple objects to be uploaded to a single repository.',
)

export type PythonPackage = typeof PythonPackageSchema.infer

export const ArtifactsSchema = type({
  'images?': type('string[]').describe(
    "A list of images to be pushed upon the successful completion of all build steps. The images will be pushed using the builder service account's credentials. The digests of the pushed images will be stored in the Build resource's results field. If any of the images fail to be pushed, the build is marked FAILURE.",
  ),
  'mavenArtifacts?': type(MavenArtifactSchema)
    .array()
    .describe(
      "A list of Maven artifacts to be uploaded to Artifact Registry upon successful completion of all build steps. Artifacts in the workspace matching specified paths globs will be uploaded to the specified Artifact Registry repository using the builder service account's credentials. If any artifacts fail to be pushed, the build is marked FAILURE.",
    ),
  'objects?': ArtifactObjectsSchema.describe(
    "A list of objects to be uploaded to Cloud Storage upon successful completion of all build steps. Files in the workspace matching specified paths globs will be uploaded to the specified Cloud Storage location using the builder service account's credentials. The location and generation of the uploaded objects will be stored in the Build resource's results field. If any objects fail to be pushed, the build is marked FAILURE.",
  ),
  'pythonPackages?': type(PythonPackageSchema)
    .array()
    .describe(
      'A list of Python packages to be uploaded to Artifact Registry upon successful completion of all build steps. The build service account credentials will be used to perform the upload. If any objects fail to be pushed, the build is marked FAILURE.',
    ),
}).describe(
  'Artifacts produced by a build that should be uploaded upon successful completion of all build steps.',
)

export type Artifacts = typeof ArtifactsSchema.infer

export const BitbucketServerRepositoryIdSchema = type({
  'projectKey?': type('string').describe(
    'Required. Identifier for the project storing the repository.',
  ),
  'repoSlug?': type('string').describe('Required. Identifier for the repository.'),
  'webhookId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Output only. The ID of the webhook that was created for receiving events from this repo. We only create and manage a single webhook for each repo.',
  ),
}).describe(
  'BitbucketServerRepositoryId identifies a specific repository hosted on a Bitbucket Server.',
)

export type BitbucketServerRepositoryId = typeof BitbucketServerRepositoryIdSchema.infer

export const StatusSchema = type({
  'code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The status code, which should be an enum value of google.rpc.Code.',
  ),
  'details?': type(
    type({
      '[string]': type('unknown').describe(
        'Properties of the object. Contains field @type with type URL.',
      ),
    }),
  )
    .array()
    .describe(
      'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
    ),
  'message?': type('string').describe(
    'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
  ),
}).describe(
  'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
)

export type Status = typeof StatusSchema.infer

export const BitbucketServerConnectedRepositorySchema = type({
  'parent?': type('string').describe(
    'The name of the `BitbucketServerConfig` that added connected repository. Format: `projects/{project}/locations/{location}/bitbucketServerConfigs/{config}`',
  ),
  'repo?': BitbucketServerRepositoryIdSchema.describe(
    'The Bitbucket Server repositories to connect.',
  ),
  'status?': StatusSchema.describe('Output only. The status of the repo connection request.'),
}).describe(
  '/ BitbucketServerConnectedRepository represents a connected Bitbucket Server / repository.',
)

export type BitbucketServerConnectedRepository =
  typeof BitbucketServerConnectedRepositorySchema.infer

export const BatchCreateBitbucketServerConnectedRepositoriesResponseSchema = type({
  'bitbucketServerConnectedRepositories?': type(BitbucketServerConnectedRepositorySchema)
    .array()
    .describe('The connected Bitbucket Server repositories.'),
}).describe(
  'Response of BatchCreateBitbucketServerConnectedRepositories RPC method including all successfully connected Bitbucket Server repositories.',
)

export type BatchCreateBitbucketServerConnectedRepositoriesResponse =
  typeof BatchCreateBitbucketServerConnectedRepositoriesResponseSchema.infer

export const BatchCreateBitbucketServerConnectedRepositoriesResponseMetadataSchema = type({
  'completeTime?': type('string').describe('Time the operation was completed.'),
  'config?': type('string').describe(
    'The name of the `BitbucketServerConfig` that added connected repositories. Format: `projects/{project}/locations/{location}/bitbucketServerConfigs/{config}`',
  ),
  'createTime?': type('string').describe('Time the operation was created.'),
}).describe('Metadata for `BatchCreateBitbucketServerConnectedRepositories` operation.')

export type BatchCreateBitbucketServerConnectedRepositoriesResponseMetadata =
  typeof BatchCreateBitbucketServerConnectedRepositoriesResponseMetadataSchema.infer

export const GitLabRepositoryIdSchema = type({
  'id?': type('string').describe(
    'Required. Identifier for the repository. example: "namespace/project-slug", namespace is usually the username or group ID',
  ),
  'webhookId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Output only. The ID of the webhook that was created for receiving events from this repo. We only create and manage a single webhook for each repo.',
  ),
}).describe(
  'GitLabRepositoryId identifies a specific repository hosted on GitLab.com or GitLabEnterprise',
)

export type GitLabRepositoryId = typeof GitLabRepositoryIdSchema.infer

export const GitLabConnectedRepositorySchema = type({
  'parent?': type('string').describe(
    'The name of the `GitLabConfig` that added connected repository. Format: `projects/{project}/locations/{location}/gitLabConfigs/{config}`',
  ),
  'repo?': GitLabRepositoryIdSchema.describe('The GitLab repositories to connect.'),
  'status?': StatusSchema.describe('Output only. The status of the repo connection request.'),
}).describe('GitLabConnectedRepository represents a GitLab connected repository request response.')

export type GitLabConnectedRepository = typeof GitLabConnectedRepositorySchema.infer

export const BatchCreateGitLabConnectedRepositoriesResponseSchema = type({
  'gitlabConnectedRepositories?': type(GitLabConnectedRepositorySchema)
    .array()
    .describe("The GitLab connected repository requests' responses."),
}).describe('Response of BatchCreateGitLabConnectedRepositories RPC method.')

export type BatchCreateGitLabConnectedRepositoriesResponse =
  typeof BatchCreateGitLabConnectedRepositoriesResponseSchema.infer

export const BatchCreateGitLabConnectedRepositoriesResponseMetadataSchema = type({
  'completeTime?': type('string').describe('Time the operation was completed.'),
  'config?': type('string').describe(
    'The name of the `GitLabConfig` that added connected repositories. Format: `projects/{project}/locations/{location}/gitLabConfigs/{config}`',
  ),
  'createTime?': type('string').describe('Time the operation was created.'),
}).describe('Metadata for `BatchCreateGitLabConnectedRepositories` operation.')

export type BatchCreateGitLabConnectedRepositoriesResponseMetadata =
  typeof BatchCreateGitLabConnectedRepositoriesResponseMetadataSchema.infer

export const RepositorySchema = type({
  'annotations?': type({ '[string]': 'string' }).describe(
    'Allows clients to store small amounts of arbitrary data.',
  ),
  'createTime?': type('string').describe(
    'Output only. Server assigned timestamp for when the connection was created.',
  ),
  'etag?': type('string').describe(
    'This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.',
  ),
  'name?': type('string').describe(
    'Immutable. Resource name of the repository, in the format `projects/*/locations/*/connections/*/repositories/*`.',
  ),
  'remoteUri?': type('string').describe('Required. Git Clone HTTPS URI.'),
  'updateTime?': type('string').describe(
    'Output only. Server assigned timestamp for when the connection was updated.',
  ),
}).describe('A repository associated to a parent connection.')

export type Repository = typeof RepositorySchema.infer

export const BatchCreateRepositoriesResponseSchema = type({
  'repositories?': type(RepositorySchema).array().describe('Repository resources created.'),
}).describe('Message for response of creating repositories in batch.')

export type BatchCreateRepositoriesResponse = typeof BatchCreateRepositoriesResponseSchema.infer

export const BuildApprovalSchema = type({
  'config?': ApprovalConfigSchema.describe(
    'Output only. Configuration for manual approval of this build.',
  ),
  'result?': ApprovalResultSchema.describe(
    'Output only. Result of manual approval for this Build.',
  ),
  'state?': type(
    "'STATE_UNSPECIFIED' | 'PENDING' | 'APPROVED' | 'REJECTED' | 'CANCELLED'",
  ).describe("Output only. The state of this build's approval."),
}).describe("BuildApproval describes a build's approval configuration, state, and result.")

export type BuildApproval = typeof BuildApprovalSchema.infer

export const InlineSecretSchema = type({
  'envMap?': type({ '[string]': 'string' }).describe(
    "Map of environment variable name to its encrypted value. Secret environment variables must be unique across all of a build's secrets, and must be used by at least one build step. Values can be at most 64 KB in size. There can be at most 100 secret values across all of a build's secrets.",
  ),
  'kmsKeyName?': type('string').describe(
    'Resource name of Cloud KMS crypto key to decrypt the encrypted value. In format: projects/*/locations/*/keyRings/*/cryptoKeys/*',
  ),
}).describe(
  'Pairs a set of secret environment variables mapped to encrypted values with the Cloud KMS key to use to decrypt the value.',
)

export type InlineSecret = typeof InlineSecretSchema.infer

export const SecretManagerSecretSchema = type({
  'env?': type('string').describe(
    "Environment variable name to associate with the secret. Secret environment variables must be unique across all of a build's secrets, and must be used by at least one build step.",
  ),
  'versionName?': type('string').describe(
    'Resource name of the SecretVersion. In format: projects/*/secrets/*/versions/*',
  ),
}).describe('Pairs a secret environment variable with a SecretVersion in Secret Manager.')

export type SecretManagerSecret = typeof SecretManagerSecretSchema.infer

export const SecretsSchema = type({
  'inline?': type(InlineSecretSchema)
    .array()
    .describe('Secrets encrypted with KMS key and the associated secret environment variable.'),
  'secretManager?': type(SecretManagerSecretSchema)
    .array()
    .describe('Secrets in Secret Manager and associated secret environment variable.'),
}).describe('Secrets and secret environment variables.')

export type Secrets = typeof SecretsSchema.infer

export const FailureInfoSchema = type({
  'detail?': type('string').describe(
    'Explains the failure issue in more detail using hard-coded text.',
  ),
  'type?': type(
    "'FAILURE_TYPE_UNSPECIFIED' | 'PUSH_FAILED' | 'PUSH_IMAGE_NOT_FOUND' | 'PUSH_NOT_AUTHORIZED' | 'LOGGING_FAILURE' | 'USER_BUILD_STEP' | 'FETCH_SOURCE_FAILED'",
  ).describe('The name of the failure.'),
}).describe('A fatal problem encountered during the execution of the build.')

export type FailureInfo = typeof FailureInfoSchema.infer

export const PoolOptionSchema = type({
  'name?': type('string').describe(
    'The `WorkerPool` resource to execute the build on. You must have `cloudbuild.workerpools.use` on the project hosting the WorkerPool. Format projects/{project}/locations/{location}/workerPools/{workerPoolId}',
  ),
}).describe(
  'Details about how a build should be executed on a `WorkerPool`. See [running builds in a private pool](https://cloud.google.com/build/docs/private-pools/run-builds-in-private-pool) for more information.',
)

export type PoolOption = typeof PoolOptionSchema.infer

export const VolumeSchema = type({
  'name?': type('string').describe(
    'Name of the volume to mount. Volume names must be unique per build step and must be valid names for Docker volumes. Each named volume must be used by at least two build steps.',
  ),
  'path?': type('string').describe(
    'Path at which to mount the volume. Paths must be absolute and cannot conflict with other volume paths on the same build step or with certain reserved volume paths.',
  ),
}).describe(
  'Volume describes a Docker container volume which is mounted into build steps in order to persist files across build step execution.',
)

export type Volume = typeof VolumeSchema.infer

export const BuildOptionsSchema = type({
  'diskSizeGb?': type('string').describe(
    'Requested disk size for the VM that runs the build. Note that this is *NOT* "disk free"; some of the space will be used by the operating system and build utilities. Also note that this is the minimum disk size that will be allocated for the build -- the build may run with a larger disk than requested. At present, the maximum disk size is 2000GB; builds that request more than the maximum are rejected with an error.',
  ),
  'dynamicSubstitutions?': type('boolean').describe(
    'Option to specify whether or not to apply bash style string operations to the substitutions. NOTE: this is always enabled for triggered builds and cannot be overridden in the build configuration file.',
  ),
  'env?': type('string[]').describe(
    'A list of global environment variable definitions that will exist for all build steps in this build. If a variable is defined in both globally and in a build step, the variable will use the build step value. The elements are of the form "KEY=VALUE" for the environment variable "KEY" being given the value "VALUE".',
  ),
  'logStreamingOption?': type("'STREAM_DEFAULT' | 'STREAM_ON' | 'STREAM_OFF'").describe(
    'Option to define build log streaming behavior to Google Cloud Storage.',
  ),
  'logging?': type(
    "'LOGGING_UNSPECIFIED' | 'LEGACY' | 'GCS_ONLY' | 'STACKDRIVER_ONLY' | 'CLOUD_LOGGING_ONLY' | 'NONE'",
  ).describe(
    'Option to specify the logging mode, which determines if and where build logs are stored.',
  ),
  'machineType?': type(
    "'UNSPECIFIED' | 'N1_HIGHCPU_8' | 'N1_HIGHCPU_32' | 'E2_HIGHCPU_8' | 'E2_HIGHCPU_32'",
  ).describe('Compute Engine machine type on which to run the build.'),
  'pool?': PoolOptionSchema.describe(
    'Optional. Specification for execution on a `WorkerPool`. See [running builds in a private pool](https://cloud.google.com/build/docs/private-pools/run-builds-in-private-pool) for more information.',
  ),
  'requestedVerifyOption?': type("'NOT_VERIFIED' | 'VERIFIED'").describe(
    'Requested verifiability options.',
  ),
  'secretEnv?': type('string[]').describe(
    "A list of global environment variables, which are encrypted using a Cloud Key Management Service crypto key. These values must be specified in the build's `Secret`. These variables will be available to all build steps in this build.",
  ),
  'sourceProvenanceHash?': type("'NONE' | 'SHA256' | 'MD5'")
    .array()
    .describe('Requested hash for SourceProvenance.'),
  'substitutionOption?': type("'MUST_MATCH' | 'ALLOW_LOOSE'").describe(
    'Option to specify behavior when there is an error in the substitution checks. NOTE: this is always set to ALLOW_LOOSE for triggered builds and cannot be overridden in the build configuration file.',
  ),
  'volumes?': type(VolumeSchema)
    .array()
    .describe(
      'Global list of volumes to mount for ALL build steps Each volume is created as an empty volume prior to starting the build process. Upon completion of the build, volumes and their contents are discarded. Global volume names and paths cannot conflict with the volumes defined a build step. Using a global volume in a build with only one step is not valid as it is indicative of a build request with an incorrect configuration.',
    ),
  'workerPool?': type('string').describe('This field deprecated; please use `pool.name` instead.'),
}).describe('Optional arguments to enable specific features of builds.')

export type BuildOptions = typeof BuildOptionsSchema.infer

export const BuiltImageSchema = type({
  'digest?': type('string').describe('Docker Registry 2.0 digest.'),
  'name?': type('string').describe(
    'Name used to push the container image to Google Container Registry, as presented to `docker push`.',
  ),
  'pushTiming?': TimeSpanSchema.describe(
    'Output only. Stores timing information for pushing the specified image.',
  ),
}).describe('An image built by the pipeline.')

export type BuiltImage = typeof BuiltImageSchema.infer

export const UploadedMavenArtifactSchema = type({
  'fileHashes?': FileHashesSchema.describe('Hash types and values of the Maven Artifact.'),
  'pushTiming?': TimeSpanSchema.describe(
    'Output only. Stores timing information for pushing the specified artifact.',
  ),
  'uri?': type('string').describe('URI of the uploaded artifact.'),
}).describe('A Maven artifact uploaded using the MavenArtifact directive.')

export type UploadedMavenArtifact = typeof UploadedMavenArtifactSchema.infer

export const UploadedPythonPackageSchema = type({
  'fileHashes?': FileHashesSchema.describe('Hash types and values of the Python Artifact.'),
  'pushTiming?': TimeSpanSchema.describe(
    'Output only. Stores timing information for pushing the specified artifact.',
  ),
  'uri?': type('string').describe('URI of the uploaded artifact.'),
}).describe('Artifact uploaded using the PythonPackage directive.')

export type UploadedPythonPackage = typeof UploadedPythonPackageSchema.infer

export const ResultsSchema = type({
  'artifactManifest?': type('string').describe(
    'Path to the artifact manifest for non-container artifacts uploaded to Cloud Storage. Only populated when artifacts are uploaded to Cloud Storage.',
  ),
  'artifactTiming?': TimeSpanSchema.describe(
    'Time to push all non-container artifacts to Cloud Storage.',
  ),
  'buildStepImages?': type('string[]').describe(
    'List of build step digests, in the order corresponding to build step indices.',
  ),
  'buildStepOutputs?': type('string[]').describe(
    'List of build step outputs, produced by builder images, in the order corresponding to build step indices. [Cloud Builders](https://cloud.google.com/cloud-build/docs/cloud-builders) can produce this output by writing to `$BUILDER_OUTPUT/output`. Only the first 4KB of data is stored.',
  ),
  'images?': type(BuiltImageSchema)
    .array()
    .describe('Container images that were built as a part of the build.'),
  'mavenArtifacts?': type(UploadedMavenArtifactSchema)
    .array()
    .describe('Maven artifacts uploaded to Artifact Registry at the end of the build.'),
  'numArtifacts?': type('string').describe(
    'Number of non-container artifacts uploaded to Cloud Storage. Only populated when artifacts are uploaded to Cloud Storage.',
  ),
  'pythonPackages?': type(UploadedPythonPackageSchema)
    .array()
    .describe('Python artifacts uploaded to Artifact Registry at the end of the build.'),
}).describe('Artifacts created by the build pipeline.')

export type Results = typeof ResultsSchema.infer

export const SecretSchema = type({
  'kmsKeyName?': type('string').describe('Cloud KMS key name to use to decrypt these envs.'),
  'secretEnv?': type({ '[string]': 'string' }).describe(
    "Map of environment variable name to its encrypted value. Secret environment variables must be unique across all of a build's secrets, and must be used by at least one build step. Values can be at most 64 KB in size. There can be at most 100 secret values across all of a build's secrets.",
  ),
}).describe(
  'Pairs a set of secret environment variables containing encrypted values with the Cloud KMS key to use to decrypt the value. Note: Use `kmsKeyName` with `available_secrets` instead of using `kmsKeyName` with `secret`. For instructions see: https://cloud.google.com/cloud-build/docs/securing-builds/use-encrypted-credentials.',
)

export type Secret = typeof SecretSchema.infer

export const RepoSourceSchema = type({
  'branchName?': type('string').describe(
    'Regex matching branches to build. The syntax of the regular expressions accepted is the syntax accepted by RE2 and described at https://github.com/google/re2/wiki/Syntax',
  ),
  'commitSha?': type('string').describe('Explicit commit SHA to build.'),
  'dir?': type('string').describe(
    "Directory, relative to the source root, in which to run the build. This must be a relative path. If a step's `dir` is specified and is an absolute path, this value is ignored for that step's execution.",
  ),
  'invertRegex?': type('boolean').describe(
    'Only trigger a build if the revision regex does NOT match the revision regex.',
  ),
  'projectId?': type('string').describe(
    'ID of the project that owns the Cloud Source Repository. If omitted, the project ID requesting the build is assumed.',
  ),
  'repoName?': type('string').describe('Name of the Cloud Source Repository.'),
  'substitutions?': type({ '[string]': 'string' }).describe(
    'Substitutions to use in a triggered build. Should only be used with RunBuildTrigger',
  ),
  'tagName?': type('string').describe(
    'Regex matching tags to build. The syntax of the regular expressions accepted is the syntax accepted by RE2 and described at https://github.com/google/re2/wiki/Syntax',
  ),
}).describe('Location of the source in a Google Cloud Source Repository.')

export type RepoSource = typeof RepoSourceSchema.infer

export const StorageSourceSchema = type({
  'bucket?': type('string').describe(
    'Google Cloud Storage bucket containing the source (see [Bucket Name Requirements](https://cloud.google.com/storage/docs/bucket-naming#requirements)).',
  ),
  'generation?': type('string').describe(
    'Google Cloud Storage generation for the object. If the generation is omitted, the latest generation will be used.',
  ),
  'object?': type('string').describe(
    'Google Cloud Storage object containing the source. This object must be a zipped (`.zip`) or gzipped archive file (`.tar.gz`) containing source to build.',
  ),
}).describe('Location of the source in an archive file in Google Cloud Storage.')

export type StorageSource = typeof StorageSourceSchema.infer

export const StorageSourceManifestSchema = type({
  'bucket?': type('string').describe(
    'Google Cloud Storage bucket containing the source manifest (see [Bucket Name Requirements](https://cloud.google.com/storage/docs/bucket-naming#requirements)).',
  ),
  'generation?': type('string').describe(
    'Google Cloud Storage generation for the object. If the generation is omitted, the latest generation will be used.',
  ),
  'object?': type('string').describe(
    'Google Cloud Storage object containing the source manifest. This object must be a JSON file.',
  ),
}).describe(
  'Location of the source manifest in Google Cloud Storage. This feature is in Preview; see description [here](https://github.com/GoogleCloudPlatform/cloud-builders/tree/master/gcs-fetcher).',
)

export type StorageSourceManifest = typeof StorageSourceManifestSchema.infer

export const SourceSchema = type({
  'repoSource?': RepoSourceSchema.describe(
    'If provided, get the source from this location in a Cloud Source Repository.',
  ),
  'storageSource?': StorageSourceSchema.describe(
    'If provided, get the source from this location in Google Cloud Storage.',
  ),
  'storageSourceManifest?': StorageSourceManifestSchema.describe(
    'If provided, get the source from this manifest in Google Cloud Storage. This feature is in Preview; see description [here](https://github.com/GoogleCloudPlatform/cloud-builders/tree/master/gcs-fetcher).',
  ),
}).describe('Location of the source in a supported storage service.')

export type Source = typeof SourceSchema.infer

export const SourceProvenanceSchema = type({
  'fileHashes?': type({ '[string]': FileHashesSchema }).describe(
    'Output only. Hash(es) of the build source, which can be used to verify that the original source integrity was maintained in the build. Note that `FileHashes` will only be populated if `BuildOptions` has requested a `SourceProvenanceHash`. The keys to this map are file paths used as build source and the values contain the hash values for those files. If the build source came in a single package such as a gzipped tarfile (`.tar.gz`), the `FileHash` will be for the single path to that file.',
  ),
  'resolvedRepoSource?': RepoSourceSchema.describe(
    "A copy of the build's `source.repo_source`, if exists, with any revisions resolved.",
  ),
  'resolvedStorageSource?': StorageSourceSchema.describe(
    "A copy of the build's `source.storage_source`, if exists, with any generations resolved.",
  ),
  'resolvedStorageSourceManifest?': StorageSourceManifestSchema.describe(
    "A copy of the build's `source.storage_source_manifest`, if exists, with any revisions resolved. This feature is in Preview.",
  ),
}).describe(
  'Provenance of the source. Ways to find the original source, or verify that some source was used for this build.',
)

export type SourceProvenance = typeof SourceProvenanceSchema.infer

export const BuildStepSchema = type({
  'allowExitCodes?': type('number.integer >= -2147483648 & number.integer <= 2147483647')
    .array()
    .describe(
      'Allow this build step to fail without failing the entire build if and only if the exit code is one of the specified codes. If allow_failure is also specified, this field will take precedence.',
    ),
  'allowFailure?': type('boolean').describe(
    'Allow this build step to fail without failing the entire build. If false, the entire build will fail if this step fails. Otherwise, the build will succeed, but this step will still have a failure status. Error information will be reported in the failure_detail field.',
  ),
  'args?': type('string[]').describe(
    "A list of arguments that will be presented to the step when it is started. If the image used to run the step's container has an entrypoint, the `args` are used as arguments to that entrypoint. If the image does not define an entrypoint, the first element in args is used as the entrypoint, and the remainder will be used as arguments.",
  ),
  'dir?': type('string').describe(
    "Working directory to use when running this step's container. If this value is a relative path, it is relative to the build's working directory. If this value is absolute, it may be outside the build's working directory, in which case the contents of the path may not be persisted across build step executions, unless a `volume` for that path is specified. If the build specifies a `RepoSource` with `dir` and a step with a `dir`, which specifies an absolute path, the `RepoSource` `dir` is ignored for the step's execution.",
  ),
  'entrypoint?': type('string').describe(
    "Entrypoint to be used instead of the build step image's default entrypoint. If unset, the image's default entrypoint is used.",
  ),
  'env?': type('string[]').describe(
    'A list of environment variable definitions to be used when running a step. The elements are of the form "KEY=VALUE" for the environment variable "KEY" being given the value "VALUE".',
  ),
  'exitCode?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Output only. Return code from running the step.',
  ),
  'id?': type('string').describe(
    'Unique identifier for this build step, used in `wait_for` to reference this build step as a dependency.',
  ),
  'name?': type('string').describe(
    "Required. The name of the container image that will run this particular build step. If the image is available in the host's Docker daemon's cache, it will be run directly. If not, the host will attempt to pull the image first, using the builder service account's credentials if necessary. The Docker daemon's cache will already have the latest versions of all of the officially supported build steps ([https://github.com/GoogleCloudPlatform/cloud-builders](https://github.com/GoogleCloudPlatform/cloud-builders)). The Docker daemon will also have cached many of the layers for some popular images, like \"ubuntu\", \"debian\", but they will be refreshed at the time you attempt to use them. If you built an image in a previous build step, it will be stored in the host's Docker daemon's cache and is available to use as the name for a later build step.",
  ),
  'pullTiming?': TimeSpanSchema.describe(
    "Output only. Stores timing information for pulling this build step's builder image only.",
  ),
  'script?': type('string').describe(
    'A shell script to be executed in the step. When script is provided, the user cannot specify the entrypoint or args.',
  ),
  'secretEnv?': type('string[]').describe(
    "A list of environment variables which are encrypted using a Cloud Key Management Service crypto key. These values must be specified in the build's `Secret`.",
  ),
  'status?': type(
    "'STATUS_UNKNOWN' | 'PENDING' | 'QUEUED' | 'WORKING' | 'SUCCESS' | 'FAILURE' | 'INTERNAL_ERROR' | 'TIMEOUT' | 'CANCELLED' | 'EXPIRED'",
  ).describe(
    'Output only. Status of the build step. At this time, build step status is only updated on build completion; step status is not updated in real-time as the build progresses.',
  ),
  'timeout?': type('string').describe(
    'Time limit for executing this build step. If not defined, the step has no time limit and will be allowed to continue to run until either it completes or the build itself times out.',
  ),
  'timing?': TimeSpanSchema.describe(
    'Output only. Stores timing information for executing this build step.',
  ),
  'volumes?': type(VolumeSchema)
    .array()
    .describe(
      'List of volumes to mount into the build step. Each volume is created as an empty volume prior to execution of the build step. Upon completion of the build, volumes and their contents are discarded. Using a named volume in only one step is not valid as it is indicative of a build request with an incorrect configuration.',
    ),
  'waitFor?': type('string[]').describe(
    'The ID(s) of the step(s) that this build step depends on. This build step will not start until all the build steps in `wait_for` have completed successfully. If `wait_for` is empty, this build step will start when all previous build steps in the `Build.Steps` list have completed successfully.',
  ),
}).describe('A step in the build pipeline.')

export type BuildStep = typeof BuildStepSchema.infer

export const WarningSchema = type({
  'priority?': type("'PRIORITY_UNSPECIFIED' | 'INFO' | 'WARNING' | 'ALERT'").describe(
    'The priority for this warning.',
  ),
  'text?': type('string').describe('Explanation of the warning generated.'),
}).describe('A non-fatal problem encountered during the execution of the build.')

export type Warning = typeof WarningSchema.infer

export const BuildSchema = type({
  'approval?': BuildApprovalSchema.describe(
    "Output only. Describes this build's approval configuration, status, and result.",
  ),
  'artifacts?': ArtifactsSchema.describe(
    'Artifacts produced by the build that should be uploaded upon successful completion of all build steps.',
  ),
  'availableSecrets?': SecretsSchema.describe('Secrets and secret environment variables.'),
  'buildTriggerId?': type('string').describe(
    'Output only. The ID of the `BuildTrigger` that triggered this build, if it was triggered automatically.',
  ),
  'createTime?': type('string').describe(
    'Output only. Time at which the request to create the build was received.',
  ),
  'failureInfo?': FailureInfoSchema.describe(
    'Output only. Contains information about the build when status=FAILURE.',
  ),
  'finishTime?': type('string').describe(
    "Output only. Time at which execution of the build was finished. The difference between finish_time and start_time is the duration of the build's execution.",
  ),
  'id?': type('string').describe('Output only. Unique identifier of the build.'),
  'images?': type('string[]').describe(
    "A list of images to be pushed upon the successful completion of all build steps. The images are pushed using the builder service account's credentials. The digests of the pushed images will be stored in the `Build` resource's results field. If any of the images fail to be pushed, the build status is marked `FAILURE`.",
  ),
  'logUrl?': type('string').describe(
    'Output only. URL to logs for this build in Google Cloud Console.',
  ),
  'logsBucket?': type('string').describe(
    'Google Cloud Storage bucket where logs should be written (see [Bucket Name Requirements](https://cloud.google.com/storage/docs/bucket-naming#requirements)). Logs file names will be of the format `${logs_bucket}/log-${build_id}.txt`.',
  ),
  'name?': type('string').describe(
    "Output only. The 'Build' name with format: `projects/{project}/locations/{location}/builds/{build}`, where {build} is a unique identifier generated by the service.",
  ),
  'options?': BuildOptionsSchema.describe('Special options for this build.'),
  'projectId?': type('string').describe('Output only. ID of the project.'),
  'queueTtl?': type('string').describe(
    'TTL in queue for this build. If provided and the build is enqueued longer than this value, the build will expire and the build status will be `EXPIRED`. The TTL starts ticking from create_time.',
  ),
  'results?': ResultsSchema.describe('Output only. Results of the build.'),
  'secrets?': type(SecretSchema)
    .array()
    .describe(
      'Secrets to decrypt using Cloud Key Management Service. Note: Secret Manager is the recommended technique for managing sensitive data with Cloud Build. Use `available_secrets` to configure builds to access secrets from Secret Manager. For instructions, see: https://cloud.google.com/cloud-build/docs/securing-builds/use-secrets',
    ),
  'serviceAccount?': type('string').describe(
    'IAM service account whose credentials will be used at build runtime. Must be of the format `projects/{PROJECT_ID}/serviceAccounts/{ACCOUNT}`. ACCOUNT can be email address or uniqueId of the service account. ',
  ),
  'source?': SourceSchema.describe('The location of the source files to build.'),
  'sourceProvenance?': SourceProvenanceSchema.describe(
    'Output only. A permanent fixed identifier for source.',
  ),
  'startTime?': type('string').describe(
    'Output only. Time at which execution of the build was started.',
  ),
  'status?': type(
    "'STATUS_UNKNOWN' | 'PENDING' | 'QUEUED' | 'WORKING' | 'SUCCESS' | 'FAILURE' | 'INTERNAL_ERROR' | 'TIMEOUT' | 'CANCELLED' | 'EXPIRED'",
  ).describe('Output only. Status of the build.'),
  'statusDetail?': type('string').describe(
    'Output only. Customer-readable message about the current status.',
  ),
  'steps?': type(BuildStepSchema)
    .array()
    .describe('Required. The operations to be performed on the workspace.'),
  'substitutions?': type({ '[string]': 'string' }).describe(
    'Substitutions data for `Build` resource.',
  ),
  'tags?': type('string[]').describe(
    'Tags for annotation of a `Build`. These are not docker tags.',
  ),
  'timeout?': type('string').describe(
    'Amount of time that this build should be allowed to run, to second granularity. If this amount of time elapses, work on the build will cease and the build status will be `TIMEOUT`. `timeout` starts ticking from `startTime`. Default time is ten minutes.',
  ),
  'timing?': type({ '[string]': TimeSpanSchema }).describe(
    'Output only. Stores timing information for phases of the build. Valid keys are: * BUILD: time to execute all build steps. * PUSH: time to push all artifacts including docker images and non docker artifacts. * FETCHSOURCE: time to fetch source. * SETUPBUILD: time to set up build. If the build does not specify source or images, these keys will not be included.',
  ),
  'warnings?': type(WarningSchema)
    .array()
    .describe('Output only. Non-fatal problems encountered during the execution of the build.'),
}).describe(
  'A build resource in the Cloud Build API. At a high level, a `Build` describes where to find source code, how to build it (for example, the builder image to run on the source), and where to store the built artifacts. Fields can include the following variables, which will be expanded when the build is created: - $PROJECT_ID: the project ID of the build. - $PROJECT_NUMBER: the project number of the build. - $LOCATION: the location/region of the build. - $BUILD_ID: the autogenerated ID of the build. - $REPO_NAME: the source repository name specified by RepoSource. - $BRANCH_NAME: the branch name specified by RepoSource. - $TAG_NAME: the tag name specified by RepoSource. - $REVISION_ID or $COMMIT_SHA: the commit SHA specified by RepoSource or resolved from the specified branch or tag. - $SHORT_SHA: first 7 characters of $REVISION_ID or $COMMIT_SHA.',
)

export type Build = typeof BuildSchema.infer

export const BuildOperationMetadataSchema = type({
  'build?': BuildSchema.describe('The build that the operation is tracking.'),
}).describe('Metadata for build operations.')

export type BuildOperationMetadata = typeof BuildOperationMetadataSchema.infer

export const CancelOperationRequestSchema = type({}).describe(
  'The request message for Operations.CancelOperation.',
)

export type CancelOperationRequest = typeof CancelOperationRequestSchema.infer

export const CreateBitbucketServerConfigOperationMetadataSchema = type({
  'bitbucketServerConfig?': type('string').describe(
    'The resource name of the BitbucketServerConfig to be created. Format: `projects/{project}/locations/{location}/bitbucketServerConfigs/{id}`.',
  ),
  'completeTime?': type('string').describe('Time the operation was completed.'),
  'createTime?': type('string').describe('Time the operation was created.'),
}).describe('Metadata for `CreateBitbucketServerConfig` operation.')

export type CreateBitbucketServerConfigOperationMetadata =
  typeof CreateBitbucketServerConfigOperationMetadataSchema.infer

export const CreateGitHubEnterpriseConfigOperationMetadataSchema = type({
  'completeTime?': type('string').describe('Time the operation was completed.'),
  'createTime?': type('string').describe('Time the operation was created.'),
  'githubEnterpriseConfig?': type('string').describe(
    'The resource name of the GitHubEnterprise to be created. Format: `projects/{project}/locations/{location}/githubEnterpriseConfigs/{id}`.',
  ),
}).describe('Metadata for `CreateGithubEnterpriseConfig` operation.')

export type CreateGitHubEnterpriseConfigOperationMetadata =
  typeof CreateGitHubEnterpriseConfigOperationMetadataSchema.infer

export const CreateGitLabConfigOperationMetadataSchema = type({
  'completeTime?': type('string').describe('Time the operation was completed.'),
  'createTime?': type('string').describe('Time the operation was created.'),
  'gitlabConfig?': type('string').describe(
    'The resource name of the GitLabConfig to be created. Format: `projects/{project}/locations/{location}/gitlabConfigs/{id}`.',
  ),
}).describe('Metadata for `CreateGitLabConfig` operation.')

export type CreateGitLabConfigOperationMetadata =
  typeof CreateGitLabConfigOperationMetadataSchema.infer

export const CreateWorkerPoolOperationMetadataSchema = type({
  'completeTime?': type('string').describe('Time the operation was completed.'),
  'createTime?': type('string').describe('Time the operation was created.'),
  'workerPool?': type('string').describe(
    'The resource name of the `WorkerPool` to create. Format: `projects/{project}/locations/{location}/workerPools/{worker_pool}`.',
  ),
}).describe('Metadata for the `CreateWorkerPool` operation.')

export type CreateWorkerPoolOperationMetadata = typeof CreateWorkerPoolOperationMetadataSchema.infer

export const DeleteBitbucketServerConfigOperationMetadataSchema = type({
  'bitbucketServerConfig?': type('string').describe(
    'The resource name of the BitbucketServerConfig to be deleted. Format: `projects/{project}/locations/{location}/bitbucketServerConfigs/{id}`.',
  ),
  'completeTime?': type('string').describe('Time the operation was completed.'),
  'createTime?': type('string').describe('Time the operation was created.'),
}).describe('Metadata for `DeleteBitbucketServerConfig` operation.')

export type DeleteBitbucketServerConfigOperationMetadata =
  typeof DeleteBitbucketServerConfigOperationMetadataSchema.infer

export const DeleteGitHubEnterpriseConfigOperationMetadataSchema = type({
  'completeTime?': type('string').describe('Time the operation was completed.'),
  'createTime?': type('string').describe('Time the operation was created.'),
  'githubEnterpriseConfig?': type('string').describe(
    'The resource name of the GitHubEnterprise to be deleted. Format: `projects/{project}/locations/{location}/githubEnterpriseConfigs/{id}`.',
  ),
}).describe('Metadata for `DeleteGitHubEnterpriseConfig` operation.')

export type DeleteGitHubEnterpriseConfigOperationMetadata =
  typeof DeleteGitHubEnterpriseConfigOperationMetadataSchema.infer

export const DeleteGitLabConfigOperationMetadataSchema = type({
  'completeTime?': type('string').describe('Time the operation was completed.'),
  'createTime?': type('string').describe('Time the operation was created.'),
  'gitlabConfig?': type('string').describe(
    'The resource name of the GitLabConfig to be created. Format: `projects/{project}/locations/{location}/gitlabConfigs/{id}`.',
  ),
}).describe('Metadata for `DeleteGitLabConfig` operation.')

export type DeleteGitLabConfigOperationMetadata =
  typeof DeleteGitLabConfigOperationMetadataSchema.infer

export const DeleteWorkerPoolOperationMetadataSchema = type({
  'completeTime?': type('string').describe('Time the operation was completed.'),
  'createTime?': type('string').describe('Time the operation was created.'),
  'workerPool?': type('string').describe(
    'The resource name of the `WorkerPool` being deleted. Format: `projects/{project}/locations/{location}/workerPools/{worker_pool}`.',
  ),
}).describe('Metadata for the `DeleteWorkerPool` operation.')

export type DeleteWorkerPoolOperationMetadata = typeof DeleteWorkerPoolOperationMetadataSchema.infer

export const EmptySchema = type({}).describe(
  'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
)

export type Empty = typeof EmptySchema.infer

export const GoogleDevtoolsCloudbuildV2OperationMetadataSchema = type({
  'apiVersion?': type('string').describe('Output only. API version used to start the operation.'),
  'createTime?': type('string').describe('Output only. The time the operation was created.'),
  'endTime?': type('string').describe('Output only. The time the operation finished running.'),
  'requestedCancellation?': type('boolean').describe(
    'Output only. Identifies whether the user has requested cancellation of the operation. Operations that have successfully been cancelled have Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
  ),
  'statusMessage?': type('string').describe(
    'Output only. Human-readable status of the operation, if any.',
  ),
  'target?': type('string').describe(
    'Output only. Server-defined resource path for the target of the operation.',
  ),
  'verb?': type('string').describe('Output only. Name of the verb executed by the operation.'),
}).describe('Represents the metadata of the long-running operation.')

export type GoogleDevtoolsCloudbuildV2OperationMetadata =
  typeof GoogleDevtoolsCloudbuildV2OperationMetadataSchema.infer

export const HTTPDeliverySchema = type({
  'uri?': type('string').describe(
    'The URI to which JSON-containing HTTP POST requests should be sent.',
  ),
}).describe('HTTPDelivery is the delivery configuration for an HTTP notification.')

export type HTTPDelivery = typeof HTTPDeliverySchema.infer

export const NetworkConfigSchema = type({
  'peeredNetwork?': type('string').describe(
    'Required. Immutable. The network definition that the workers are peered to. If this section is left empty, the workers will be peered to WorkerPool.project_id on the default network. Must be in the format `projects/{project}/global/networks/{network}`, where {project} is a project number, such as `12345`, and {network} is the name of a VPC network in the project.',
  ),
}).describe('Network describes the network configuration for a `WorkerPool`.')

export type NetworkConfig = typeof NetworkConfigSchema.infer

export const WorkerConfigSchema = type({
  'diskSizeGb?': type('string').describe(
    'Size of the disk attached to the worker, in GB. See https://cloud.google.com/compute/docs/disks/ If `0` is specified, Cloud Build will use a standard disk size.',
  ),
  'machineType?': type('string').describe(
    'Machine Type of the worker, such as n1-standard-1. See https://cloud.google.com/compute/docs/machine-types. If left blank, Cloud Build will use a standard unspecified machine to create the worker pool.',
  ),
}).describe('WorkerConfig defines the configuration to be used for a creating workers in the pool.')

export type WorkerConfig = typeof WorkerConfigSchema.infer

export const WorkerPoolSchema = type({
  'createTime?': type('string').describe(
    'Output only. Time at which the request to create the `WorkerPool` was received.',
  ),
  'deleteTime?': type('string').describe(
    'Output only. Time at which the request to delete the `WorkerPool` was received.',
  ),
  'name?': type('string').describe(
    'Output only. The resource name of the `WorkerPool`. Format of the name is `projects/{project_id}/workerPools/{worker_pool_id}`, where the value of {worker_pool_id} is provided in the CreateWorkerPool request.',
  ),
  'networkConfig?': NetworkConfigSchema.describe('Network configuration for the `WorkerPool`.'),
  'region?': type('string').describe(
    'Required. Immutable. The region where the `WorkerPool` runs. Only "us-central1" is currently supported. Note that `region` cannot be changed once the `WorkerPool` is created.',
  ),
  'state?': type("'STATE_UNSPECIFIED' | 'CREATING' | 'RUNNING' | 'DELETING' | 'DELETED'").describe(
    'Output only. WorkerPool state.',
  ),
  'updateTime?': type('string').describe(
    'Output only. Time at which the request to update the `WorkerPool` was received.',
  ),
  'workerConfig?': WorkerConfigSchema.describe('Worker configuration for the `WorkerPool`.'),
}).describe(
  'Configuration for a WorkerPool to run the builds. Workers are machines that Cloud Build uses to run your builds. By default, all workers run in a project owned by Cloud Build. To have full control over the workers that execute your builds -- such as enabling them to access private resources on your private network -- you can request Cloud Build to run the workers in your own project by creating a custom workers pool.',
)

export type WorkerPool = typeof WorkerPoolSchema.infer

export const ListWorkerPoolsResponseSchema = type({
  'workerPools?': type(WorkerPoolSchema)
    .array()
    .describe('`WorkerPools` for the specified project.'),
}).describe('Response containing existing `WorkerPools`.')

export type ListWorkerPoolsResponse = typeof ListWorkerPoolsResponseSchema.infer

export const NotifierSecretRefSchema = type({
  'secretRef?': type('string').describe(
    'The value of `secret_ref` should be a `name` that is registered in a `Secret` in the `secrets` list of the `Spec`.',
  ),
}).describe(
  'NotifierSecretRef contains the reference to a secret stored in the corresponding NotifierSpec.',
)

export type NotifierSecretRef = typeof NotifierSecretRefSchema.infer

export const SlackDeliverySchema = type({
  'webhookUri?': NotifierSecretRefSchema.describe(
    'The secret reference for the Slack webhook URI for sending messages to a channel.',
  ),
}).describe(
  'SlackDelivery is the delivery configuration for delivering Slack messages via webhooks. See Slack webhook documentation at: https://api.slack.com/messaging/webhooks.',
)

export type SlackDelivery = typeof SlackDeliverySchema.infer

export const SMTPDeliverySchema = type({
  'fromAddress?': type('string').describe(
    'This is the SMTP account/email that appears in the `From:` of the email. If empty, it is assumed to be sender.',
  ),
  'password?': NotifierSecretRefSchema.describe("The SMTP sender's password."),
  'port?': type('string').describe('The SMTP port of the server.'),
  'recipientAddresses?': type('string[]').describe(
    'This is the list of addresses to which we send the email (i.e. in the `To:` of the email).',
  ),
  'senderAddress?': type('string').describe(
    'This is the SMTP account/email that is used to send the message.',
  ),
  'server?': type('string').describe('The address of the SMTP server.'),
}).describe('SMTPDelivery is the delivery configuration for an SMTP (email) notification.')

export type SMTPDelivery = typeof SMTPDeliverySchema.infer

export const NotificationSchema = type({
  'filter?': type('string').describe(
    'The filter string to use for notification filtering. Currently, this is assumed to be a CEL program. See https://opensource.google/projects/cel for more.',
  ),
  'httpDelivery?': HTTPDeliverySchema.describe('Configuration for HTTP delivery.'),
  'slackDelivery?': SlackDeliverySchema.describe('Configuration for Slack delivery.'),
  'smtpDelivery?': SMTPDeliverySchema.describe('Configuration for SMTP (email) delivery.'),
  'structDelivery?': type({
    '[string]': type('unknown').describe('Properties of the object.'),
  }).describe('Escape hatch for users to supply custom delivery configs.'),
}).describe(
  'Notification is the container which holds the data that is relevant to this particular notification.',
)

export type Notification = typeof NotificationSchema.infer

export const NotifierMetadataSchema = type({
  'name?': type('string').describe(
    'The human-readable and user-given name for the notifier. For example: "repo-merge-email-notifier".',
  ),
  'notifier?': type('string').describe(
    'The string representing the name and version of notifier to deploy. Expected to be of the form of "/:". For example: "gcr.io/my-project/notifiers/smtp:1.2.34".',
  ),
}).describe(
  'NotifierMetadata contains the data which can be used to reference or describe this notifier.',
)

export type NotifierMetadata = typeof NotifierMetadataSchema.infer

export const NotifierSecretSchema = type({
  'name?': type('string').describe(
    'Name is the local name of the secret, such as the verbatim string "my-smtp-password".',
  ),
  'value?': type('string').describe(
    'Value is interpreted to be a resource path for fetching the actual (versioned) secret data for this secret. For example, this would be a Google Cloud Secret Manager secret version resource path like: "projects/my-project/secrets/my-secret/versions/latest".',
  ),
}).describe(
  'NotifierSecret is the container that maps a secret name (reference) to its Google Cloud Secret Manager resource path.',
)

export type NotifierSecret = typeof NotifierSecretSchema.infer

export const NotifierSpecSchema = type({
  'notification?': NotificationSchema.describe('The configuration of this particular notifier.'),
  'secrets?': type(NotifierSecretSchema)
    .array()
    .describe('Configurations for secret resources used by this particular notifier.'),
}).describe('NotifierSpec is the configuration container for notifications.')

export type NotifierSpec = typeof NotifierSpecSchema.infer

export const NotifierConfigSchema = type({
  'apiVersion?': type('string').describe('The API version of this configuration format.'),
  'kind?': type('string').describe('The type of notifier to use (e.g. SMTPNotifier).'),
  'metadata?': NotifierMetadataSchema.describe(
    'Metadata for referring to/handling/deploying this notifier.',
  ),
  'spec?': NotifierSpecSchema.describe('The actual configuration for this notifier.'),
}).describe('NotifierConfig is the top-level configuration message.')

export type NotifierConfig = typeof NotifierConfigSchema.infer

export const OperationSchema = type({
  'done?': type('boolean').describe(
    'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
  ),
  'error?': StatusSchema.describe(
    'The error result of the operation in case of failure or cancellation.',
  ),
  'metadata?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe(
    'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
  ),
  'name?': type('string').describe(
    'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
  ),
  'response?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe(
    'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
  ),
}).describe(
  'This resource represents a long-running operation that is the result of a network API call.',
)

export type Operation = typeof OperationSchema.infer

export const OperationMetadataSchema = type({
  'apiVersion?': type('string').describe('Output only. API version used to start the operation.'),
  'cancelRequested?': type('boolean').describe(
    'Output only. Identifies whether the user has requested cancellation of the operation. Operations that have been cancelled successfully have Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
  ),
  'createTime?': type('string').describe('Output only. The time the operation was created.'),
  'endTime?': type('string').describe('Output only. The time the operation finished running.'),
  'statusDetail?': type('string').describe(
    'Output only. Human-readable status of the operation, if any.',
  ),
  'target?': type('string').describe(
    'Output only. Server-defined resource path for the target of the operation.',
  ),
  'verb?': type('string').describe('Output only. Name of the verb executed by the operation.'),
}).describe('Represents the metadata of the long-running operation.')

export type OperationMetadata = typeof OperationMetadataSchema.infer

export const ProcessAppManifestCallbackOperationMetadataSchema = type({
  'completeTime?': type('string').describe('Time the operation was completed.'),
  'createTime?': type('string').describe('Time the operation was created.'),
  'githubEnterpriseConfig?': type('string').describe(
    'The resource name of the GitHubEnterprise to be created. Format: `projects/{project}/locations/{location}/githubEnterpriseConfigs/{id}`.',
  ),
}).describe('Metadata for `ProcessAppManifestCallback` operation.')

export type ProcessAppManifestCallbackOperationMetadata =
  typeof ProcessAppManifestCallbackOperationMetadataSchema.infer

export const RunWorkflowCustomOperationMetadataSchema = type({
  'apiVersion?': type('string').describe('Output only. API version used to start the operation.'),
  'createTime?': type('string').describe('Output only. The time the operation was created.'),
  'endTime?': type('string').describe('Output only. The time the operation finished running.'),
  'pipelineRunId?': type('string').describe(
    'Output only. ID of the pipeline run created by RunWorkflow.',
  ),
  'requestedCancellation?': type('boolean').describe(
    'Output only. Identifies whether the user has requested cancellation of the operation. Operations that have successfully been cancelled have Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
  ),
  'target?': type('string').describe(
    'Output only. Server-defined resource path for the target of the operation.',
  ),
  'verb?': type('string').describe('Output only. Name of the verb executed by the operation.'),
}).describe('Represents the custom metadata of the RunWorkflow long-running operation.')

export type RunWorkflowCustomOperationMetadata =
  typeof RunWorkflowCustomOperationMetadataSchema.infer

export const UpdateBitbucketServerConfigOperationMetadataSchema = type({
  'bitbucketServerConfig?': type('string').describe(
    'The resource name of the BitbucketServerConfig to be updated. Format: `projects/{project}/locations/{location}/bitbucketServerConfigs/{id}`.',
  ),
  'completeTime?': type('string').describe('Time the operation was completed.'),
  'createTime?': type('string').describe('Time the operation was created.'),
}).describe('Metadata for `UpdateBitbucketServerConfig` operation.')

export type UpdateBitbucketServerConfigOperationMetadata =
  typeof UpdateBitbucketServerConfigOperationMetadataSchema.infer

export const UpdateGitHubEnterpriseConfigOperationMetadataSchema = type({
  'completeTime?': type('string').describe('Time the operation was completed.'),
  'createTime?': type('string').describe('Time the operation was created.'),
  'githubEnterpriseConfig?': type('string').describe(
    'The resource name of the GitHubEnterprise to be updated. Format: `projects/{project}/locations/{location}/githubEnterpriseConfigs/{id}`.',
  ),
}).describe('Metadata for `UpdateGitHubEnterpriseConfig` operation.')

export type UpdateGitHubEnterpriseConfigOperationMetadata =
  typeof UpdateGitHubEnterpriseConfigOperationMetadataSchema.infer

export const UpdateGitLabConfigOperationMetadataSchema = type({
  'completeTime?': type('string').describe('Time the operation was completed.'),
  'createTime?': type('string').describe('Time the operation was created.'),
  'gitlabConfig?': type('string').describe(
    'The resource name of the GitLabConfig to be created. Format: `projects/{project}/locations/{location}/gitlabConfigs/{id}`.',
  ),
}).describe('Metadata for `UpdateGitLabConfig` operation.')

export type UpdateGitLabConfigOperationMetadata =
  typeof UpdateGitLabConfigOperationMetadataSchema.infer

export const UpdateWorkerPoolOperationMetadataSchema = type({
  'completeTime?': type('string').describe('Time the operation was completed.'),
  'createTime?': type('string').describe('Time the operation was created.'),
  'workerPool?': type('string').describe(
    'The resource name of the `WorkerPool` being updated. Format: `projects/{project}/locations/{location}/workerPools/{worker_pool}`.',
  ),
}).describe('Metadata for the `UpdateWorkerPool` operation.')

export type UpdateWorkerPoolOperationMetadata = typeof UpdateWorkerPoolOperationMetadataSchema.infer

export const XgafvParamsSchema = type("'1' | '2'")
export const AccessTokenParamsSchema = type('string')
export const AltParamsSchema = type("'json' | 'media' | 'proto'")
export const CallbackParamsSchema = type('string')
export const FieldsParamsSchema = type('string')
export const KeyParamsSchema = type('string')
export const OauthTokenParamsSchema = type('string')
export const PrettyPrintParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const QuotaUserParamsSchema = type('string')
export const UploadTypeParamsSchema = type('string')
export const UploadProtocolParamsSchema = type('string')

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

export const getV1alpha2NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': WorkerPoolSchema['~standard'] },
})

export const deleteV1alpha2NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': EmptySchema['~standard'] },
})

export const patchV1alpha2NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'updateMask?': 'string',
    })['~standard'],
  },
  json: { '~standard': WorkerPoolSchema['~standard'] },
  response: { '~standard': WorkerPoolSchema['~standard'] },
})

export const postV1alpha2NameCancelHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': CancelOperationRequestSchema['~standard'] },
  response: { '~standard': EmptySchema['~standard'] },
})

export const getV1alpha2ParentWorkerPoolsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListWorkerPoolsResponseSchema['~standard'] },
})

export const postV1alpha2ParentWorkerPoolsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'workerPoolId?': 'string',
    })['~standard'],
  },
  json: { '~standard': WorkerPoolSchema['~standard'] },
  response: { '~standard': WorkerPoolSchema['~standard'] },
})
