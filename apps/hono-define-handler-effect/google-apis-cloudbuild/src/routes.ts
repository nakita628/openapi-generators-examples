import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const ApprovalConfigSchema = Schema.Struct({
  approvalRequired: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether or not approval is needed. If this is set on a build, it will become pending when created, and will need to be explicitly approved to start.',
    }),
  ),
}).annotate({
  description: 'ApprovalConfig describes configuration for manual approval of a build.',
})

export type ApprovalConfig = Schema.Schema.Type<typeof ApprovalConfigSchema>

export const ApprovalResultSchema = Schema.Struct({
  approvalTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time when the approval decision was made.',
      readOnly: true,
    }),
  ),
  approverAccount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Email of the user that called the ApproveBuild API to approve or reject a build at the time that the API was called.',
      readOnly: true,
    }),
  ),
  comment: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. An optional comment for this manual approval result.',
    }),
  ),
  decision: Schema.optionalKey(
    Schema.Literals(['DECISION_UNSPECIFIED', 'APPROVED', 'REJECTED']).annotate({
      description: 'Required. The decision of this manual approval.',
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. An optional URL tied to this manual approval result. This field is essentially the same as comment, except that it will be rendered by the UI differently. An example use case is a link to an external job that approved this Build.',
    }),
  ),
}).annotate({
  description:
    'ApprovalResult describes the decision and associated metadata of a manual approval of a build.',
})

export type ApprovalResult = Schema.Schema.Type<typeof ApprovalResultSchema>

export const TimeSpanSchema = Schema.Struct({
  endTime: Schema.optionalKey(Schema.String.annotate({ description: 'End of time span.' })),
  startTime: Schema.optionalKey(Schema.String.annotate({ description: 'Start of time span.' })),
}).annotate({ description: 'Start and end times for a build execution phase.' })

export type TimeSpan = Schema.Schema.Type<typeof TimeSpanSchema>

export const ArtifactObjectsSchema = Schema.Struct({
  location: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Cloud Storage bucket and optional object path, in the form "gs://bucket/path/to/somewhere/". (see [Bucket Name Requirements](https://cloud.google.com/storage/docs/bucket-naming#requirements)). Files in the workspace matching any path pattern will be uploaded to Cloud Storage with this location as a prefix.',
    }),
  ),
  paths: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: "Path globs used to match files in the build's workspace.",
    }),
  ),
  timing: Schema.optionalKey(
    TimeSpanSchema.annotate({
      description: 'Output only. Stores timing information for pushing all artifact objects.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'Files in the workspace to upload to Cloud Storage upon successful completion of all build steps.',
})

export type ArtifactObjects = Schema.Schema.Type<typeof ArtifactObjectsSchema>

export const HashSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literals(['NONE', 'SHA256', 'MD5']).annotate({
      description: 'The type of hash that was performed.',
    }),
  ),
  value: Schema.optionalKey(Schema.String.annotate({ description: 'The hash value.' })),
}).annotate({ description: 'Container message for hash values.' })

export type Hash = Schema.Schema.Type<typeof HashSchema>

export const FileHashesSchema = Schema.Struct({
  fileHash: Schema.optionalKey(
    Schema.Array(HashSchema).annotate({ description: 'Collection of file hashes.' }),
  ),
}).annotate({
  description:
    'Container message for hashes of byte content of files, used in SourceProvenance messages to verify integrity of source input to the build.',
})

export type FileHashes = Schema.Schema.Type<typeof FileHashesSchema>

export const ArtifactResultSchema = Schema.Struct({
  fileHash: Schema.optionalKey(
    Schema.Array(FileHashesSchema).annotate({ description: 'The file hash of the artifact.' }),
  ),
  location: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The path of an artifact in a Google Cloud Storage bucket, with the generation number. For example, `gs://mybucket/path/to/output.jar#generation`.',
    }),
  ),
}).annotate({
  description:
    'An artifact that was uploaded during a build. This is a single record in the artifact manifest JSON file.',
})

export type ArtifactResult = Schema.Schema.Type<typeof ArtifactResultSchema>

export const MavenArtifactSchema = Schema.Struct({
  artifactId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Maven `artifactId` value used when uploading the artifact to Artifact Registry.',
    }),
  ),
  groupId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Maven `groupId` value used when uploading the artifact to Artifact Registry.',
    }),
  ),
  path: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Path to an artifact in the build's workspace to be uploaded to Artifact Registry. This can be either an absolute path, e.g. /workspace/my-app/target/my-app-1.0.SNAPSHOT.jar or a relative path from /workspace, e.g. my-app/target/my-app-1.0.SNAPSHOT.jar.",
    }),
  ),
  repository: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Artifact Registry repository, in the form "https://$REGION-maven.pkg.dev/$PROJECT/$REPOSITORY" Artifact in the workspace specified by path will be uploaded to Artifact Registry with this location as a prefix.',
    }),
  ),
  version: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Maven `version` value used when uploading the artifact to Artifact Registry.',
    }),
  ),
}).annotate({
  description:
    'A Maven artifact to upload to Artifact Registry upon successful completion of all build steps.',
})

export type MavenArtifact = Schema.Schema.Type<typeof MavenArtifactSchema>

export const PythonPackageSchema = Schema.Struct({
  paths: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "Path globs used to match files in the build's workspace. For Python/ Twine, this is usually `dist/*`, and sometimes additionally an `.asc` file.",
    }),
  ),
  repository: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Artifact Registry repository, in the form "https://$REGION-python.pkg.dev/$PROJECT/$REPOSITORY" Files in the workspace matching any path pattern will be uploaded to Artifact Registry with this location as a prefix.',
    }),
  ),
}).annotate({
  description:
    'Python package to upload to Artifact Registry upon successful completion of all build steps. A package can encapsulate multiple objects to be uploaded to a single repository.',
})

export type PythonPackage = Schema.Schema.Type<typeof PythonPackageSchema>

export const ArtifactsSchema = Schema.Struct({
  images: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "A list of images to be pushed upon the successful completion of all build steps. The images will be pushed using the builder service account's credentials. The digests of the pushed images will be stored in the Build resource's results field. If any of the images fail to be pushed, the build is marked FAILURE.",
    }),
  ),
  mavenArtifacts: Schema.optionalKey(
    Schema.Array(MavenArtifactSchema).annotate({
      description:
        "A list of Maven artifacts to be uploaded to Artifact Registry upon successful completion of all build steps. Artifacts in the workspace matching specified paths globs will be uploaded to the specified Artifact Registry repository using the builder service account's credentials. If any artifacts fail to be pushed, the build is marked FAILURE.",
    }),
  ),
  objects: Schema.optionalKey(
    ArtifactObjectsSchema.annotate({
      description:
        "A list of objects to be uploaded to Cloud Storage upon successful completion of all build steps. Files in the workspace matching specified paths globs will be uploaded to the specified Cloud Storage location using the builder service account's credentials. The location and generation of the uploaded objects will be stored in the Build resource's results field. If any objects fail to be pushed, the build is marked FAILURE.",
    }),
  ),
  pythonPackages: Schema.optionalKey(
    Schema.Array(PythonPackageSchema).annotate({
      description:
        'A list of Python packages to be uploaded to Artifact Registry upon successful completion of all build steps. The build service account credentials will be used to perform the upload. If any objects fail to be pushed, the build is marked FAILURE.',
    }),
  ),
}).annotate({
  description:
    'Artifacts produced by a build that should be uploaded upon successful completion of all build steps.',
})

export type Artifacts = Schema.Schema.Type<typeof ArtifactsSchema>

export const BitbucketServerRepositoryIdSchema = Schema.Struct({
  projectKey: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. Identifier for the project storing the repository.',
    }),
  ),
  repoSlug: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. Identifier for the repository.' }),
  ),
  webhookId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Output only. The ID of the webhook that was created for receiving events from this repo. We only create and manage a single webhook for each repo.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'BitbucketServerRepositoryId identifies a specific repository hosted on a Bitbucket Server.',
})

export type BitbucketServerRepositoryId = Schema.Schema.Type<
  typeof BitbucketServerRepositoryIdSchema
>

export const StatusSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The status code, which should be an enum value of google.rpc.Code.',
    }),
  ),
  details: Schema.optionalKey(
    Schema.Array(
      Schema.Record(
        Schema.String,
        Schema.Unknown.annotate({
          description: 'Properties of the object. Contains field @type with type URL.',
        }),
      ),
    ).annotate({
      description:
        'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
    }),
  ),
}).annotate({
  description:
    'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
})

export type Status = Schema.Schema.Type<typeof StatusSchema>

export const BitbucketServerConnectedRepositorySchema = Schema.Struct({
  parent: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the `BitbucketServerConfig` that added connected repository. Format: `projects/{project}/locations/{location}/bitbucketServerConfigs/{config}`',
    }),
  ),
  repo: Schema.optionalKey(
    BitbucketServerRepositoryIdSchema.annotate({
      description: 'The Bitbucket Server repositories to connect.',
    }),
  ),
  status: Schema.optionalKey(
    StatusSchema.annotate({
      description: 'Output only. The status of the repo connection request.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    '/ BitbucketServerConnectedRepository represents a connected Bitbucket Server / repository.',
})

export type BitbucketServerConnectedRepository = Schema.Schema.Type<
  typeof BitbucketServerConnectedRepositorySchema
>

export const BatchCreateBitbucketServerConnectedRepositoriesResponseSchema = Schema.Struct({
  bitbucketServerConnectedRepositories: Schema.optionalKey(
    Schema.Array(BitbucketServerConnectedRepositorySchema).annotate({
      description: 'The connected Bitbucket Server repositories.',
    }),
  ),
}).annotate({
  description:
    'Response of BatchCreateBitbucketServerConnectedRepositories RPC method including all successfully connected Bitbucket Server repositories.',
})

export type BatchCreateBitbucketServerConnectedRepositoriesResponse = Schema.Schema.Type<
  typeof BatchCreateBitbucketServerConnectedRepositoriesResponseSchema
>

export const BatchCreateBitbucketServerConnectedRepositoriesResponseMetadataSchema = Schema.Struct({
  completeTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Time the operation was completed.' }),
  ),
  config: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the `BitbucketServerConfig` that added connected repositories. Format: `projects/{project}/locations/{location}/bitbucketServerConfigs/{config}`',
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Time the operation was created.' }),
  ),
}).annotate({
  description: 'Metadata for `BatchCreateBitbucketServerConnectedRepositories` operation.',
})

export type BatchCreateBitbucketServerConnectedRepositoriesResponseMetadata = Schema.Schema.Type<
  typeof BatchCreateBitbucketServerConnectedRepositoriesResponseMetadataSchema
>

export const GitLabRepositoryIdSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Identifier for the repository. example: "namespace/project-slug", namespace is usually the username or group ID',
    }),
  ),
  webhookId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Output only. The ID of the webhook that was created for receiving events from this repo. We only create and manage a single webhook for each repo.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'GitLabRepositoryId identifies a specific repository hosted on GitLab.com or GitLabEnterprise',
})

export type GitLabRepositoryId = Schema.Schema.Type<typeof GitLabRepositoryIdSchema>

export const GitLabConnectedRepositorySchema = Schema.Struct({
  parent: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the `GitLabConfig` that added connected repository. Format: `projects/{project}/locations/{location}/gitLabConfigs/{config}`',
    }),
  ),
  repo: Schema.optionalKey(
    GitLabRepositoryIdSchema.annotate({ description: 'The GitLab repositories to connect.' }),
  ),
  status: Schema.optionalKey(
    StatusSchema.annotate({
      description: 'Output only. The status of the repo connection request.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'GitLabConnectedRepository represents a GitLab connected repository request response.',
})

export type GitLabConnectedRepository = Schema.Schema.Type<typeof GitLabConnectedRepositorySchema>

export const BatchCreateGitLabConnectedRepositoriesResponseSchema = Schema.Struct({
  gitlabConnectedRepositories: Schema.optionalKey(
    Schema.Array(GitLabConnectedRepositorySchema).annotate({
      description: "The GitLab connected repository requests' responses.",
    }),
  ),
}).annotate({ description: 'Response of BatchCreateGitLabConnectedRepositories RPC method.' })

export type BatchCreateGitLabConnectedRepositoriesResponse = Schema.Schema.Type<
  typeof BatchCreateGitLabConnectedRepositoriesResponseSchema
>

export const BatchCreateGitLabConnectedRepositoriesResponseMetadataSchema = Schema.Struct({
  completeTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Time the operation was completed.' }),
  ),
  config: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the `GitLabConfig` that added connected repositories. Format: `projects/{project}/locations/{location}/gitLabConfigs/{config}`',
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Time the operation was created.' }),
  ),
}).annotate({ description: 'Metadata for `BatchCreateGitLabConnectedRepositories` operation.' })

export type BatchCreateGitLabConnectedRepositoriesResponseMetadata = Schema.Schema.Type<
  typeof BatchCreateGitLabConnectedRepositoriesResponseMetadataSchema
>

export const RepositorySchema = Schema.Struct({
  annotations: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Allows clients to store small amounts of arbitrary data.',
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Server assigned timestamp for when the connection was created.',
      readOnly: true,
    }),
  ),
  etag: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Immutable. Resource name of the repository, in the format `projects/*/locations/*/connections/*/repositories/*`.',
    }),
  ),
  remoteUri: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. Git Clone HTTPS URI.' }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Server assigned timestamp for when the connection was updated.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'A repository associated to a parent connection.' })

export type Repository = Schema.Schema.Type<typeof RepositorySchema>

export const BatchCreateRepositoriesResponseSchema = Schema.Struct({
  repositories: Schema.optionalKey(
    Schema.Array(RepositorySchema).annotate({ description: 'Repository resources created.' }),
  ),
}).annotate({ description: 'Message for response of creating repositories in batch.' })

export type BatchCreateRepositoriesResponse = Schema.Schema.Type<
  typeof BatchCreateRepositoriesResponseSchema
>

export const BuildApprovalSchema = Schema.Struct({
  config: Schema.optionalKey(
    ApprovalConfigSchema.annotate({
      description: 'Output only. Configuration for manual approval of this build.',
      readOnly: true,
    }),
  ),
  result: Schema.optionalKey(
    ApprovalResultSchema.annotate({
      description: 'Output only. Result of manual approval for this Build.',
      readOnly: true,
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['STATE_UNSPECIFIED', 'PENDING', 'APPROVED', 'REJECTED', 'CANCELLED']).annotate(
      { description: "Output only. The state of this build's approval.", readOnly: true },
    ),
  ),
}).annotate({
  description: "BuildApproval describes a build's approval configuration, state, and result.",
})

export type BuildApproval = Schema.Schema.Type<typeof BuildApprovalSchema>

export const InlineSecretSchema = Schema.Struct({
  envMap: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        "Map of environment variable name to its encrypted value. Secret environment variables must be unique across all of a build's secrets, and must be used by at least one build step. Values can be at most 64 KB in size. There can be at most 100 secret values across all of a build's secrets.",
    }),
  ),
  kmsKeyName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Resource name of Cloud KMS crypto key to decrypt the encrypted value. In format: projects/*/locations/*/keyRings/*/cryptoKeys/*',
    }),
  ),
}).annotate({
  description:
    'Pairs a set of secret environment variables mapped to encrypted values with the Cloud KMS key to use to decrypt the value.',
})

export type InlineSecret = Schema.Schema.Type<typeof InlineSecretSchema>

export const SecretManagerSecretSchema = Schema.Struct({
  env: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Environment variable name to associate with the secret. Secret environment variables must be unique across all of a build's secrets, and must be used by at least one build step.",
    }),
  ),
  versionName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Resource name of the SecretVersion. In format: projects/*/secrets/*/versions/*',
    }),
  ),
}).annotate({
  description: 'Pairs a secret environment variable with a SecretVersion in Secret Manager.',
})

export type SecretManagerSecret = Schema.Schema.Type<typeof SecretManagerSecretSchema>

export const SecretsSchema = Schema.Struct({
  inline: Schema.optionalKey(
    Schema.Array(InlineSecretSchema).annotate({
      description: 'Secrets encrypted with KMS key and the associated secret environment variable.',
    }),
  ),
  secretManager: Schema.optionalKey(
    Schema.Array(SecretManagerSecretSchema).annotate({
      description: 'Secrets in Secret Manager and associated secret environment variable.',
    }),
  ),
}).annotate({ description: 'Secrets and secret environment variables.' })

export type Secrets = Schema.Schema.Type<typeof SecretsSchema>

export const FailureInfoSchema = Schema.Struct({
  detail: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Explains the failure issue in more detail using hard-coded text.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'FAILURE_TYPE_UNSPECIFIED',
      'PUSH_FAILED',
      'PUSH_IMAGE_NOT_FOUND',
      'PUSH_NOT_AUTHORIZED',
      'LOGGING_FAILURE',
      'USER_BUILD_STEP',
      'FETCH_SOURCE_FAILED',
    ]).annotate({ description: 'The name of the failure.' }),
  ),
}).annotate({ description: 'A fatal problem encountered during the execution of the build.' })

export type FailureInfo = Schema.Schema.Type<typeof FailureInfoSchema>

export const PoolOptionSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `WorkerPool` resource to execute the build on. You must have `cloudbuild.workerpools.use` on the project hosting the WorkerPool. Format projects/{project}/locations/{location}/workerPools/{workerPoolId}',
    }),
  ),
}).annotate({
  description:
    'Details about how a build should be executed on a `WorkerPool`. See [running builds in a private pool](https://cloud.google.com/build/docs/private-pools/run-builds-in-private-pool) for more information.',
})

export type PoolOption = Schema.Schema.Type<typeof PoolOptionSchema>

export const VolumeSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of the volume to mount. Volume names must be unique per build step and must be valid names for Docker volumes. Each named volume must be used by at least two build steps.',
    }),
  ),
  path: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Path at which to mount the volume. Paths must be absolute and cannot conflict with other volume paths on the same build step or with certain reserved volume paths.',
    }),
  ),
}).annotate({
  description:
    'Volume describes a Docker container volume which is mounted into build steps in order to persist files across build step execution.',
})

export type Volume = Schema.Schema.Type<typeof VolumeSchema>

export const BuildOptionsSchema = Schema.Struct({
  diskSizeGb: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Requested disk size for the VM that runs the build. Note that this is *NOT* "disk free"; some of the space will be used by the operating system and build utilities. Also note that this is the minimum disk size that will be allocated for the build -- the build may run with a larger disk than requested. At present, the maximum disk size is 2000GB; builds that request more than the maximum are rejected with an error.',
    }),
  ),
  dynamicSubstitutions: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Option to specify whether or not to apply bash style string operations to the substitutions. NOTE: this is always enabled for triggered builds and cannot be overridden in the build configuration file.',
    }),
  ),
  env: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A list of global environment variable definitions that will exist for all build steps in this build. If a variable is defined in both globally and in a build step, the variable will use the build step value. The elements are of the form "KEY=VALUE" for the environment variable "KEY" being given the value "VALUE".',
    }),
  ),
  logStreamingOption: Schema.optionalKey(
    Schema.Literals(['STREAM_DEFAULT', 'STREAM_ON', 'STREAM_OFF']).annotate({
      description: 'Option to define build log streaming behavior to Google Cloud Storage.',
    }),
  ),
  logging: Schema.optionalKey(
    Schema.Literals([
      'LOGGING_UNSPECIFIED',
      'LEGACY',
      'GCS_ONLY',
      'STACKDRIVER_ONLY',
      'CLOUD_LOGGING_ONLY',
      'NONE',
    ]).annotate({
      description:
        'Option to specify the logging mode, which determines if and where build logs are stored.',
    }),
  ),
  machineType: Schema.optionalKey(
    Schema.Literals([
      'UNSPECIFIED',
      'N1_HIGHCPU_8',
      'N1_HIGHCPU_32',
      'E2_HIGHCPU_8',
      'E2_HIGHCPU_32',
    ]).annotate({ description: 'Compute Engine machine type on which to run the build.' }),
  ),
  pool: Schema.optionalKey(
    PoolOptionSchema.annotate({
      description:
        'Optional. Specification for execution on a `WorkerPool`. See [running builds in a private pool](https://cloud.google.com/build/docs/private-pools/run-builds-in-private-pool) for more information.',
    }),
  ),
  requestedVerifyOption: Schema.optionalKey(
    Schema.Literals(['NOT_VERIFIED', 'VERIFIED']).annotate({
      description: 'Requested verifiability options.',
    }),
  ),
  secretEnv: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "A list of global environment variables, which are encrypted using a Cloud Key Management Service crypto key. These values must be specified in the build's `Secret`. These variables will be available to all build steps in this build.",
    }),
  ),
  sourceProvenanceHash: Schema.optionalKey(
    Schema.Array(Schema.Literals(['NONE', 'SHA256', 'MD5'])).annotate({
      description: 'Requested hash for SourceProvenance.',
    }),
  ),
  substitutionOption: Schema.optionalKey(
    Schema.Literals(['MUST_MATCH', 'ALLOW_LOOSE']).annotate({
      description:
        'Option to specify behavior when there is an error in the substitution checks. NOTE: this is always set to ALLOW_LOOSE for triggered builds and cannot be overridden in the build configuration file.',
    }),
  ),
  volumes: Schema.optionalKey(
    Schema.Array(VolumeSchema).annotate({
      description:
        'Global list of volumes to mount for ALL build steps Each volume is created as an empty volume prior to starting the build process. Upon completion of the build, volumes and their contents are discarded. Global volume names and paths cannot conflict with the volumes defined a build step. Using a global volume in a build with only one step is not valid as it is indicative of a build request with an incorrect configuration.',
    }),
  ),
  workerPool: Schema.optionalKey(
    Schema.String.annotate({
      description: 'This field deprecated; please use `pool.name` instead.',
    }),
  ),
}).annotate({ description: 'Optional arguments to enable specific features of builds.' })

export type BuildOptions = Schema.Schema.Type<typeof BuildOptionsSchema>

export const BuiltImageSchema = Schema.Struct({
  digest: Schema.optionalKey(
    Schema.String.annotate({ description: 'Docker Registry 2.0 digest.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name used to push the container image to Google Container Registry, as presented to `docker push`.',
    }),
  ),
  pushTiming: Schema.optionalKey(
    TimeSpanSchema.annotate({
      description: 'Output only. Stores timing information for pushing the specified image.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'An image built by the pipeline.' })

export type BuiltImage = Schema.Schema.Type<typeof BuiltImageSchema>

export const UploadedMavenArtifactSchema = Schema.Struct({
  fileHashes: Schema.optionalKey(
    FileHashesSchema.annotate({ description: 'Hash types and values of the Maven Artifact.' }),
  ),
  pushTiming: Schema.optionalKey(
    TimeSpanSchema.annotate({
      description: 'Output only. Stores timing information for pushing the specified artifact.',
      readOnly: true,
    }),
  ),
  uri: Schema.optionalKey(Schema.String.annotate({ description: 'URI of the uploaded artifact.' })),
}).annotate({ description: 'A Maven artifact uploaded using the MavenArtifact directive.' })

export type UploadedMavenArtifact = Schema.Schema.Type<typeof UploadedMavenArtifactSchema>

export const UploadedPythonPackageSchema = Schema.Struct({
  fileHashes: Schema.optionalKey(
    FileHashesSchema.annotate({ description: 'Hash types and values of the Python Artifact.' }),
  ),
  pushTiming: Schema.optionalKey(
    TimeSpanSchema.annotate({
      description: 'Output only. Stores timing information for pushing the specified artifact.',
      readOnly: true,
    }),
  ),
  uri: Schema.optionalKey(Schema.String.annotate({ description: 'URI of the uploaded artifact.' })),
}).annotate({ description: 'Artifact uploaded using the PythonPackage directive.' })

export type UploadedPythonPackage = Schema.Schema.Type<typeof UploadedPythonPackageSchema>

export const ResultsSchema = Schema.Struct({
  artifactManifest: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Path to the artifact manifest for non-container artifacts uploaded to Cloud Storage. Only populated when artifacts are uploaded to Cloud Storage.',
    }),
  ),
  artifactTiming: Schema.optionalKey(
    TimeSpanSchema.annotate({
      description: 'Time to push all non-container artifacts to Cloud Storage.',
    }),
  ),
  buildStepImages: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of build step digests, in the order corresponding to build step indices.',
    }),
  ),
  buildStepOutputs: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'List of build step outputs, produced by builder images, in the order corresponding to build step indices. [Cloud Builders](https://cloud.google.com/cloud-build/docs/cloud-builders) can produce this output by writing to `$BUILDER_OUTPUT/output`. Only the first 4KB of data is stored.',
    }),
  ),
  images: Schema.optionalKey(
    Schema.Array(BuiltImageSchema).annotate({
      description: 'Container images that were built as a part of the build.',
    }),
  ),
  mavenArtifacts: Schema.optionalKey(
    Schema.Array(UploadedMavenArtifactSchema).annotate({
      description: 'Maven artifacts uploaded to Artifact Registry at the end of the build.',
    }),
  ),
  numArtifacts: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Number of non-container artifacts uploaded to Cloud Storage. Only populated when artifacts are uploaded to Cloud Storage.',
    }),
  ),
  pythonPackages: Schema.optionalKey(
    Schema.Array(UploadedPythonPackageSchema).annotate({
      description: 'Python artifacts uploaded to Artifact Registry at the end of the build.',
    }),
  ),
}).annotate({ description: 'Artifacts created by the build pipeline.' })

export type Results = Schema.Schema.Type<typeof ResultsSchema>

export const SecretSchema = Schema.Struct({
  kmsKeyName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Cloud KMS key name to use to decrypt these envs.' }),
  ),
  secretEnv: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        "Map of environment variable name to its encrypted value. Secret environment variables must be unique across all of a build's secrets, and must be used by at least one build step. Values can be at most 64 KB in size. There can be at most 100 secret values across all of a build's secrets.",
    }),
  ),
}).annotate({
  description:
    'Pairs a set of secret environment variables containing encrypted values with the Cloud KMS key to use to decrypt the value. Note: Use `kmsKeyName` with `available_secrets` instead of using `kmsKeyName` with `secret`. For instructions see: https://cloud.google.com/cloud-build/docs/securing-builds/use-encrypted-credentials.',
})

export type Secret = Schema.Schema.Type<typeof SecretSchema>

export const RepoSourceSchema = Schema.Struct({
  branchName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Regex matching branches to build. The syntax of the regular expressions accepted is the syntax accepted by RE2 and described at https://github.com/google/re2/wiki/Syntax',
    }),
  ),
  commitSha: Schema.optionalKey(
    Schema.String.annotate({ description: 'Explicit commit SHA to build.' }),
  ),
  dir: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Directory, relative to the source root, in which to run the build. This must be a relative path. If a step's `dir` is specified and is an absolute path, this value is ignored for that step's execution.",
    }),
  ),
  invertRegex: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Only trigger a build if the revision regex does NOT match the revision regex.',
    }),
  ),
  projectId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'ID of the project that owns the Cloud Source Repository. If omitted, the project ID requesting the build is assumed.',
    }),
  ),
  repoName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of the Cloud Source Repository.' }),
  ),
  substitutions: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Substitutions to use in a triggered build. Should only be used with RunBuildTrigger',
    }),
  ),
  tagName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Regex matching tags to build. The syntax of the regular expressions accepted is the syntax accepted by RE2 and described at https://github.com/google/re2/wiki/Syntax',
    }),
  ),
}).annotate({ description: 'Location of the source in a Google Cloud Source Repository.' })

export type RepoSource = Schema.Schema.Type<typeof RepoSourceSchema>

export const StorageSourceSchema = Schema.Struct({
  bucket: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Google Cloud Storage bucket containing the source (see [Bucket Name Requirements](https://cloud.google.com/storage/docs/bucket-naming#requirements)).',
    }),
  ),
  generation: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Google Cloud Storage generation for the object. If the generation is omitted, the latest generation will be used.',
    }),
  ),
  object: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Google Cloud Storage object containing the source. This object must be a zipped (`.zip`) or gzipped archive file (`.tar.gz`) containing source to build.',
    }),
  ),
}).annotate({ description: 'Location of the source in an archive file in Google Cloud Storage.' })

export type StorageSource = Schema.Schema.Type<typeof StorageSourceSchema>

export const StorageSourceManifestSchema = Schema.Struct({
  bucket: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Google Cloud Storage bucket containing the source manifest (see [Bucket Name Requirements](https://cloud.google.com/storage/docs/bucket-naming#requirements)).',
    }),
  ),
  generation: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Google Cloud Storage generation for the object. If the generation is omitted, the latest generation will be used.',
    }),
  ),
  object: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Google Cloud Storage object containing the source manifest. This object must be a JSON file.',
    }),
  ),
}).annotate({
  description:
    'Location of the source manifest in Google Cloud Storage. This feature is in Preview; see description [here](https://github.com/GoogleCloudPlatform/cloud-builders/tree/master/gcs-fetcher).',
})

export type StorageSourceManifest = Schema.Schema.Type<typeof StorageSourceManifestSchema>

export const SourceSchema = Schema.Struct({
  repoSource: Schema.optionalKey(
    RepoSourceSchema.annotate({
      description: 'If provided, get the source from this location in a Cloud Source Repository.',
    }),
  ),
  storageSource: Schema.optionalKey(
    StorageSourceSchema.annotate({
      description: 'If provided, get the source from this location in Google Cloud Storage.',
    }),
  ),
  storageSourceManifest: Schema.optionalKey(
    StorageSourceManifestSchema.annotate({
      description:
        'If provided, get the source from this manifest in Google Cloud Storage. This feature is in Preview; see description [here](https://github.com/GoogleCloudPlatform/cloud-builders/tree/master/gcs-fetcher).',
    }),
  ),
}).annotate({ description: 'Location of the source in a supported storage service.' })

export type Source = Schema.Schema.Type<typeof SourceSchema>

export const SourceProvenanceSchema = Schema.Struct({
  fileHashes: Schema.optionalKey(
    Schema.Record(Schema.String, FileHashesSchema).annotate({
      description:
        'Output only. Hash(es) of the build source, which can be used to verify that the original source integrity was maintained in the build. Note that `FileHashes` will only be populated if `BuildOptions` has requested a `SourceProvenanceHash`. The keys to this map are file paths used as build source and the values contain the hash values for those files. If the build source came in a single package such as a gzipped tarfile (`.tar.gz`), the `FileHash` will be for the single path to that file.',
      readOnly: true,
    }),
  ),
  resolvedRepoSource: Schema.optionalKey(
    RepoSourceSchema.annotate({
      description:
        "A copy of the build's `source.repo_source`, if exists, with any revisions resolved.",
    }),
  ),
  resolvedStorageSource: Schema.optionalKey(
    StorageSourceSchema.annotate({
      description:
        "A copy of the build's `source.storage_source`, if exists, with any generations resolved.",
    }),
  ),
  resolvedStorageSourceManifest: Schema.optionalKey(
    StorageSourceManifestSchema.annotate({
      description:
        "A copy of the build's `source.storage_source_manifest`, if exists, with any revisions resolved. This feature is in Preview.",
    }),
  ),
}).annotate({
  description:
    'Provenance of the source. Ways to find the original source, or verify that some source was used for this build.',
})

export type SourceProvenance = Schema.Schema.Type<typeof SourceProvenanceSchema>

export const BuildStepSchema = Schema.Struct({
  allowExitCodes: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt32())).annotate({
      description:
        'Allow this build step to fail without failing the entire build if and only if the exit code is one of the specified codes. If allow_failure is also specified, this field will take precedence.',
    }),
  ),
  allowFailure: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Allow this build step to fail without failing the entire build. If false, the entire build will fail if this step fails. Otherwise, the build will succeed, but this step will still have a failure status. Error information will be reported in the failure_detail field.',
    }),
  ),
  args: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "A list of arguments that will be presented to the step when it is started. If the image used to run the step's container has an entrypoint, the `args` are used as arguments to that entrypoint. If the image does not define an entrypoint, the first element in args is used as the entrypoint, and the remainder will be used as arguments.",
    }),
  ),
  dir: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Working directory to use when running this step's container. If this value is a relative path, it is relative to the build's working directory. If this value is absolute, it may be outside the build's working directory, in which case the contents of the path may not be persisted across build step executions, unless a `volume` for that path is specified. If the build specifies a `RepoSource` with `dir` and a step with a `dir`, which specifies an absolute path, the `RepoSource` `dir` is ignored for the step's execution.",
    }),
  ),
  entrypoint: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Entrypoint to be used instead of the build step image's default entrypoint. If unset, the image's default entrypoint is used.",
    }),
  ),
  env: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A list of environment variable definitions to be used when running a step. The elements are of the form "KEY=VALUE" for the environment variable "KEY" being given the value "VALUE".',
    }),
  ),
  exitCode: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Output only. Return code from running the step.',
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Unique identifier for this build step, used in `wait_for` to reference this build step as a dependency.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Required. The name of the container image that will run this particular build step. If the image is available in the host's Docker daemon's cache, it will be run directly. If not, the host will attempt to pull the image first, using the builder service account's credentials if necessary. The Docker daemon's cache will already have the latest versions of all of the officially supported build steps ([https://github.com/GoogleCloudPlatform/cloud-builders](https://github.com/GoogleCloudPlatform/cloud-builders)). The Docker daemon will also have cached many of the layers for some popular images, like \"ubuntu\", \"debian\", but they will be refreshed at the time you attempt to use them. If you built an image in a previous build step, it will be stored in the host's Docker daemon's cache and is available to use as the name for a later build step.",
    }),
  ),
  pullTiming: Schema.optionalKey(
    TimeSpanSchema.annotate({
      description:
        "Output only. Stores timing information for pulling this build step's builder image only.",
      readOnly: true,
    }),
  ),
  script: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A shell script to be executed in the step. When script is provided, the user cannot specify the entrypoint or args.',
    }),
  ),
  secretEnv: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "A list of environment variables which are encrypted using a Cloud Key Management Service crypto key. These values must be specified in the build's `Secret`.",
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description:
        'Output only. Status of the build step. At this time, build step status is only updated on build completion; step status is not updated in real-time as the build progresses.',
      readOnly: true,
    }),
  ),
  timeout: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Time limit for executing this build step. If not defined, the step has no time limit and will be allowed to continue to run until either it completes or the build itself times out.',
    }),
  ),
  timing: Schema.optionalKey(
    TimeSpanSchema.annotate({
      description: 'Output only. Stores timing information for executing this build step.',
      readOnly: true,
    }),
  ),
  volumes: Schema.optionalKey(
    Schema.Array(VolumeSchema).annotate({
      description:
        'List of volumes to mount into the build step. Each volume is created as an empty volume prior to execution of the build step. Upon completion of the build, volumes and their contents are discarded. Using a named volume in only one step is not valid as it is indicative of a build request with an incorrect configuration.',
    }),
  ),
  waitFor: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The ID(s) of the step(s) that this build step depends on. This build step will not start until all the build steps in `wait_for` have completed successfully. If `wait_for` is empty, this build step will start when all previous build steps in the `Build.Steps` list have completed successfully.',
    }),
  ),
}).annotate({ description: 'A step in the build pipeline.' })

export type BuildStep = Schema.Schema.Type<typeof BuildStepSchema>

export const WarningSchema = Schema.Struct({
  priority: Schema.optionalKey(
    Schema.Literals(['PRIORITY_UNSPECIFIED', 'INFO', 'WARNING', 'ALERT']).annotate({
      description: 'The priority for this warning.',
    }),
  ),
  text: Schema.optionalKey(
    Schema.String.annotate({ description: 'Explanation of the warning generated.' }),
  ),
}).annotate({ description: 'A non-fatal problem encountered during the execution of the build.' })

export type Warning = Schema.Schema.Type<typeof WarningSchema>

export const BuildSchema = Schema.Struct({
  approval: Schema.optionalKey(
    BuildApprovalSchema.annotate({
      description:
        "Output only. Describes this build's approval configuration, status, and result.",
      readOnly: true,
    }),
  ),
  artifacts: Schema.optionalKey(
    ArtifactsSchema.annotate({
      description:
        'Artifacts produced by the build that should be uploaded upon successful completion of all build steps.',
    }),
  ),
  availableSecrets: Schema.optionalKey(
    SecretsSchema.annotate({ description: 'Secrets and secret environment variables.' }),
  ),
  buildTriggerId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The ID of the `BuildTrigger` that triggered this build, if it was triggered automatically.',
      readOnly: true,
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Time at which the request to create the build was received.',
      readOnly: true,
    }),
  ),
  failureInfo: Schema.optionalKey(
    FailureInfoSchema.annotate({
      description: 'Output only. Contains information about the build when status=FAILURE.',
      readOnly: true,
    }),
  ),
  finishTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Output only. Time at which execution of the build was finished. The difference between finish_time and start_time is the duration of the build's execution.",
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Unique identifier of the build.',
      readOnly: true,
    }),
  ),
  images: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "A list of images to be pushed upon the successful completion of all build steps. The images are pushed using the builder service account's credentials. The digests of the pushed images will be stored in the `Build` resource's results field. If any of the images fail to be pushed, the build status is marked `FAILURE`.",
    }),
  ),
  logUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. URL to logs for this build in Google Cloud Console.',
      readOnly: true,
    }),
  ),
  logsBucket: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Google Cloud Storage bucket where logs should be written (see [Bucket Name Requirements](https://cloud.google.com/storage/docs/bucket-naming#requirements)). Logs file names will be of the format `${logs_bucket}/log-${build_id}.txt`.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Output only. The 'Build' name with format: `projects/{project}/locations/{location}/builds/{build}`, where {build} is a unique identifier generated by the service.",
      readOnly: true,
    }),
  ),
  options: Schema.optionalKey(
    BuildOptionsSchema.annotate({ description: 'Special options for this build.' }),
  ),
  projectId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. ID of the project.', readOnly: true }),
  ),
  queueTtl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'TTL in queue for this build. If provided and the build is enqueued longer than this value, the build will expire and the build status will be `EXPIRED`. The TTL starts ticking from create_time.',
    }),
  ),
  results: Schema.optionalKey(
    ResultsSchema.annotate({ description: 'Output only. Results of the build.', readOnly: true }),
  ),
  secrets: Schema.optionalKey(
    Schema.Array(SecretSchema).annotate({
      description:
        'Secrets to decrypt using Cloud Key Management Service. Note: Secret Manager is the recommended technique for managing sensitive data with Cloud Build. Use `available_secrets` to configure builds to access secrets from Secret Manager. For instructions, see: https://cloud.google.com/cloud-build/docs/securing-builds/use-secrets',
    }),
  ),
  serviceAccount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'IAM service account whose credentials will be used at build runtime. Must be of the format `projects/{PROJECT_ID}/serviceAccounts/{ACCOUNT}`. ACCOUNT can be email address or uniqueId of the service account. ',
    }),
  ),
  source: Schema.optionalKey(
    SourceSchema.annotate({ description: 'The location of the source files to build.' }),
  ),
  sourceProvenance: Schema.optionalKey(
    SourceProvenanceSchema.annotate({
      description: 'Output only. A permanent fixed identifier for source.',
      readOnly: true,
    }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Time at which execution of the build was started.',
      readOnly: true,
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'Output only. Status of the build.', readOnly: true }),
  ),
  statusDetail: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Customer-readable message about the current status.',
      readOnly: true,
    }),
  ),
  steps: Schema.optionalKey(
    Schema.Array(BuildStepSchema).annotate({
      description: 'Required. The operations to be performed on the workspace.',
    }),
  ),
  substitutions: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Substitutions data for `Build` resource.',
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Tags for annotation of a `Build`. These are not docker tags.',
    }),
  ),
  timeout: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Amount of time that this build should be allowed to run, to second granularity. If this amount of time elapses, work on the build will cease and the build status will be `TIMEOUT`. `timeout` starts ticking from `startTime`. Default time is ten minutes.',
    }),
  ),
  timing: Schema.optionalKey(
    Schema.Record(Schema.String, TimeSpanSchema).annotate({
      description:
        'Output only. Stores timing information for phases of the build. Valid keys are: * BUILD: time to execute all build steps. * PUSH: time to push all artifacts including docker images and non docker artifacts. * FETCHSOURCE: time to fetch source. * SETUPBUILD: time to set up build. If the build does not specify source or images, these keys will not be included.',
      readOnly: true,
    }),
  ),
  warnings: Schema.optionalKey(
    Schema.Array(WarningSchema).annotate({
      description: 'Output only. Non-fatal problems encountered during the execution of the build.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'A build resource in the Cloud Build API. At a high level, a `Build` describes where to find source code, how to build it (for example, the builder image to run on the source), and where to store the built artifacts. Fields can include the following variables, which will be expanded when the build is created: - $PROJECT_ID: the project ID of the build. - $PROJECT_NUMBER: the project number of the build. - $LOCATION: the location/region of the build. - $BUILD_ID: the autogenerated ID of the build. - $REPO_NAME: the source repository name specified by RepoSource. - $BRANCH_NAME: the branch name specified by RepoSource. - $TAG_NAME: the tag name specified by RepoSource. - $REVISION_ID or $COMMIT_SHA: the commit SHA specified by RepoSource or resolved from the specified branch or tag. - $SHORT_SHA: first 7 characters of $REVISION_ID or $COMMIT_SHA.',
})

export type Build = Schema.Schema.Type<typeof BuildSchema>

export const BuildOperationMetadataSchema = Schema.Struct({
  build: Schema.optionalKey(
    BuildSchema.annotate({ description: 'The build that the operation is tracking.' }),
  ),
}).annotate({ description: 'Metadata for build operations.' })

export type BuildOperationMetadata = Schema.Schema.Type<typeof BuildOperationMetadataSchema>

export const CancelOperationRequestSchema = Schema.Struct({}).annotate({
  description: 'The request message for Operations.CancelOperation.',
})

export type CancelOperationRequest = Schema.Schema.Type<typeof CancelOperationRequestSchema>

export const CreateBitbucketServerConfigOperationMetadataSchema = Schema.Struct({
  bitbucketServerConfig: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource name of the BitbucketServerConfig to be created. Format: `projects/{project}/locations/{location}/bitbucketServerConfigs/{id}`.',
    }),
  ),
  completeTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Time the operation was completed.' }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Time the operation was created.' }),
  ),
}).annotate({ description: 'Metadata for `CreateBitbucketServerConfig` operation.' })

export type CreateBitbucketServerConfigOperationMetadata = Schema.Schema.Type<
  typeof CreateBitbucketServerConfigOperationMetadataSchema
>

export const CreateGitHubEnterpriseConfigOperationMetadataSchema = Schema.Struct({
  completeTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Time the operation was completed.' }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Time the operation was created.' }),
  ),
  githubEnterpriseConfig: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource name of the GitHubEnterprise to be created. Format: `projects/{project}/locations/{location}/githubEnterpriseConfigs/{id}`.',
    }),
  ),
}).annotate({ description: 'Metadata for `CreateGithubEnterpriseConfig` operation.' })

export type CreateGitHubEnterpriseConfigOperationMetadata = Schema.Schema.Type<
  typeof CreateGitHubEnterpriseConfigOperationMetadataSchema
>

export const CreateGitLabConfigOperationMetadataSchema = Schema.Struct({
  completeTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Time the operation was completed.' }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Time the operation was created.' }),
  ),
  gitlabConfig: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource name of the GitLabConfig to be created. Format: `projects/{project}/locations/{location}/gitlabConfigs/{id}`.',
    }),
  ),
}).annotate({ description: 'Metadata for `CreateGitLabConfig` operation.' })

export type CreateGitLabConfigOperationMetadata = Schema.Schema.Type<
  typeof CreateGitLabConfigOperationMetadataSchema
>

export const CreateWorkerPoolOperationMetadataSchema = Schema.Struct({
  completeTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Time the operation was completed.' }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Time the operation was created.' }),
  ),
  workerPool: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource name of the `WorkerPool` to create. Format: `projects/{project}/locations/{location}/workerPools/{worker_pool}`.',
    }),
  ),
}).annotate({ description: 'Metadata for the `CreateWorkerPool` operation.' })

export type CreateWorkerPoolOperationMetadata = Schema.Schema.Type<
  typeof CreateWorkerPoolOperationMetadataSchema
>

export const DeleteBitbucketServerConfigOperationMetadataSchema = Schema.Struct({
  bitbucketServerConfig: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource name of the BitbucketServerConfig to be deleted. Format: `projects/{project}/locations/{location}/bitbucketServerConfigs/{id}`.',
    }),
  ),
  completeTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Time the operation was completed.' }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Time the operation was created.' }),
  ),
}).annotate({ description: 'Metadata for `DeleteBitbucketServerConfig` operation.' })

export type DeleteBitbucketServerConfigOperationMetadata = Schema.Schema.Type<
  typeof DeleteBitbucketServerConfigOperationMetadataSchema
>

export const DeleteGitHubEnterpriseConfigOperationMetadataSchema = Schema.Struct({
  completeTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Time the operation was completed.' }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Time the operation was created.' }),
  ),
  githubEnterpriseConfig: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource name of the GitHubEnterprise to be deleted. Format: `projects/{project}/locations/{location}/githubEnterpriseConfigs/{id}`.',
    }),
  ),
}).annotate({ description: 'Metadata for `DeleteGitHubEnterpriseConfig` operation.' })

export type DeleteGitHubEnterpriseConfigOperationMetadata = Schema.Schema.Type<
  typeof DeleteGitHubEnterpriseConfigOperationMetadataSchema
>

export const DeleteGitLabConfigOperationMetadataSchema = Schema.Struct({
  completeTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Time the operation was completed.' }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Time the operation was created.' }),
  ),
  gitlabConfig: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource name of the GitLabConfig to be created. Format: `projects/{project}/locations/{location}/gitlabConfigs/{id}`.',
    }),
  ),
}).annotate({ description: 'Metadata for `DeleteGitLabConfig` operation.' })

export type DeleteGitLabConfigOperationMetadata = Schema.Schema.Type<
  typeof DeleteGitLabConfigOperationMetadataSchema
>

export const DeleteWorkerPoolOperationMetadataSchema = Schema.Struct({
  completeTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Time the operation was completed.' }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Time the operation was created.' }),
  ),
  workerPool: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource name of the `WorkerPool` being deleted. Format: `projects/{project}/locations/{location}/workerPools/{worker_pool}`.',
    }),
  ),
}).annotate({ description: 'Metadata for the `DeleteWorkerPool` operation.' })

export type DeleteWorkerPoolOperationMetadata = Schema.Schema.Type<
  typeof DeleteWorkerPoolOperationMetadataSchema
>

export const EmptySchema = Schema.Struct({}).annotate({
  description:
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
})

export type Empty = Schema.Schema.Type<typeof EmptySchema>

export const GoogleDevtoolsCloudbuildV2OperationMetadataSchema = Schema.Struct({
  apiVersion: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. API version used to start the operation.',
      readOnly: true,
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time the operation was created.',
      readOnly: true,
    }),
  ),
  endTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time the operation finished running.',
      readOnly: true,
    }),
  ),
  requestedCancellation: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Output only. Identifies whether the user has requested cancellation of the operation. Operations that have successfully been cancelled have Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
      readOnly: true,
    }),
  ),
  statusMessage: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Human-readable status of the operation, if any.',
      readOnly: true,
    }),
  ),
  target: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Server-defined resource path for the target of the operation.',
      readOnly: true,
    }),
  ),
  verb: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Name of the verb executed by the operation.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Represents the metadata of the long-running operation.' })

export type GoogleDevtoolsCloudbuildV2OperationMetadata = Schema.Schema.Type<
  typeof GoogleDevtoolsCloudbuildV2OperationMetadataSchema
>

export const HTTPDeliverySchema = Schema.Struct({
  uri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URI to which JSON-containing HTTP POST requests should be sent.',
    }),
  ),
}).annotate({ description: 'HTTPDelivery is the delivery configuration for an HTTP notification.' })

export type HTTPDelivery = Schema.Schema.Type<typeof HTTPDeliverySchema>

export const NetworkConfigSchema = Schema.Struct({
  peeredNetwork: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Immutable. The network definition that the workers are peered to. If this section is left empty, the workers will be peered to WorkerPool.project_id on the default network. Must be in the format `projects/{project}/global/networks/{network}`, where {project} is a project number, such as `12345`, and {network} is the name of a VPC network in the project.',
    }),
  ),
}).annotate({ description: 'Network describes the network configuration for a `WorkerPool`.' })

export type NetworkConfig = Schema.Schema.Type<typeof NetworkConfigSchema>

export const WorkerConfigSchema = Schema.Struct({
  diskSizeGb: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Size of the disk attached to the worker, in GB. See https://cloud.google.com/compute/docs/disks/ If `0` is specified, Cloud Build will use a standard disk size.',
    }),
  ),
  machineType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Machine Type of the worker, such as n1-standard-1. See https://cloud.google.com/compute/docs/machine-types. If left blank, Cloud Build will use a standard unspecified machine to create the worker pool.',
    }),
  ),
}).annotate({
  description:
    'WorkerConfig defines the configuration to be used for a creating workers in the pool.',
})

export type WorkerConfig = Schema.Schema.Type<typeof WorkerConfigSchema>

export const WorkerPoolSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Time at which the request to create the `WorkerPool` was received.',
      readOnly: true,
    }),
  ),
  deleteTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Time at which the request to delete the `WorkerPool` was received.',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The resource name of the `WorkerPool`. Format of the name is `projects/{project_id}/workerPools/{worker_pool_id}`, where the value of {worker_pool_id} is provided in the CreateWorkerPool request.',
      readOnly: true,
    }),
  ),
  networkConfig: Schema.optionalKey(
    NetworkConfigSchema.annotate({ description: 'Network configuration for the `WorkerPool`.' }),
  ),
  region: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Immutable. The region where the `WorkerPool` runs. Only "us-central1" is currently supported. Note that `region` cannot be changed once the `WorkerPool` is created.',
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['STATE_UNSPECIFIED', 'CREATING', 'RUNNING', 'DELETING', 'DELETED']).annotate({
      description: 'Output only. WorkerPool state.',
      readOnly: true,
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Time at which the request to update the `WorkerPool` was received.',
      readOnly: true,
    }),
  ),
  workerConfig: Schema.optionalKey(
    WorkerConfigSchema.annotate({ description: 'Worker configuration for the `WorkerPool`.' }),
  ),
}).annotate({
  description:
    'Configuration for a WorkerPool to run the builds. Workers are machines that Cloud Build uses to run your builds. By default, all workers run in a project owned by Cloud Build. To have full control over the workers that execute your builds -- such as enabling them to access private resources on your private network -- you can request Cloud Build to run the workers in your own project by creating a custom workers pool.',
})

export type WorkerPool = Schema.Schema.Type<typeof WorkerPoolSchema>

export const ListWorkerPoolsResponseSchema = Schema.Struct({
  workerPools: Schema.optionalKey(
    Schema.Array(WorkerPoolSchema).annotate({
      description: '`WorkerPools` for the specified project.',
    }),
  ),
}).annotate({ description: 'Response containing existing `WorkerPools`.' })

export type ListWorkerPoolsResponse = Schema.Schema.Type<typeof ListWorkerPoolsResponseSchema>

export const NotifierSecretRefSchema = Schema.Struct({
  secretRef: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The value of `secret_ref` should be a `name` that is registered in a `Secret` in the `secrets` list of the `Spec`.',
    }),
  ),
}).annotate({
  description:
    'NotifierSecretRef contains the reference to a secret stored in the corresponding NotifierSpec.',
})

export type NotifierSecretRef = Schema.Schema.Type<typeof NotifierSecretRefSchema>

export const SlackDeliverySchema = Schema.Struct({
  webhookUri: Schema.optionalKey(
    NotifierSecretRefSchema.annotate({
      description:
        'The secret reference for the Slack webhook URI for sending messages to a channel.',
    }),
  ),
}).annotate({
  description:
    'SlackDelivery is the delivery configuration for delivering Slack messages via webhooks. See Slack webhook documentation at: https://api.slack.com/messaging/webhooks.',
})

export type SlackDelivery = Schema.Schema.Type<typeof SlackDeliverySchema>

export const SMTPDeliverySchema = Schema.Struct({
  fromAddress: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This is the SMTP account/email that appears in the `From:` of the email. If empty, it is assumed to be sender.',
    }),
  ),
  password: Schema.optionalKey(
    NotifierSecretRefSchema.annotate({ description: "The SMTP sender's password." }),
  ),
  port: Schema.optionalKey(Schema.String.annotate({ description: 'The SMTP port of the server.' })),
  recipientAddresses: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'This is the list of addresses to which we send the email (i.e. in the `To:` of the email).',
    }),
  ),
  senderAddress: Schema.optionalKey(
    Schema.String.annotate({
      description: 'This is the SMTP account/email that is used to send the message.',
    }),
  ),
  server: Schema.optionalKey(
    Schema.String.annotate({ description: 'The address of the SMTP server.' }),
  ),
}).annotate({
  description: 'SMTPDelivery is the delivery configuration for an SMTP (email) notification.',
})

export type SMTPDelivery = Schema.Schema.Type<typeof SMTPDeliverySchema>

export const NotificationSchema = Schema.Struct({
  filter: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The filter string to use for notification filtering. Currently, this is assumed to be a CEL program. See https://opensource.google/projects/cel for more.',
    }),
  ),
  httpDelivery: Schema.optionalKey(
    HTTPDeliverySchema.annotate({ description: 'Configuration for HTTP delivery.' }),
  ),
  slackDelivery: Schema.optionalKey(
    SlackDeliverySchema.annotate({ description: 'Configuration for Slack delivery.' }),
  ),
  smtpDelivery: Schema.optionalKey(
    SMTPDeliverySchema.annotate({ description: 'Configuration for SMTP (email) delivery.' }),
  ),
  structDelivery: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ).annotate({ description: 'Escape hatch for users to supply custom delivery configs.' }),
  ),
}).annotate({
  description:
    'Notification is the container which holds the data that is relevant to this particular notification.',
})

export type Notification = Schema.Schema.Type<typeof NotificationSchema>

export const NotifierMetadataSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The human-readable and user-given name for the notifier. For example: "repo-merge-email-notifier".',
    }),
  ),
  notifier: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The string representing the name and version of notifier to deploy. Expected to be of the form of "/:". For example: "gcr.io/my-project/notifiers/smtp:1.2.34".',
    }),
  ),
}).annotate({
  description:
    'NotifierMetadata contains the data which can be used to reference or describe this notifier.',
})

export type NotifierMetadata = Schema.Schema.Type<typeof NotifierMetadataSchema>

export const NotifierSecretSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name is the local name of the secret, such as the verbatim string "my-smtp-password".',
    }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Value is interpreted to be a resource path for fetching the actual (versioned) secret data for this secret. For example, this would be a Google Cloud Secret Manager secret version resource path like: "projects/my-project/secrets/my-secret/versions/latest".',
    }),
  ),
}).annotate({
  description:
    'NotifierSecret is the container that maps a secret name (reference) to its Google Cloud Secret Manager resource path.',
})

export type NotifierSecret = Schema.Schema.Type<typeof NotifierSecretSchema>

export const NotifierSpecSchema = Schema.Struct({
  notification: Schema.optionalKey(
    NotificationSchema.annotate({ description: 'The configuration of this particular notifier.' }),
  ),
  secrets: Schema.optionalKey(
    Schema.Array(NotifierSecretSchema).annotate({
      description: 'Configurations for secret resources used by this particular notifier.',
    }),
  ),
}).annotate({ description: 'NotifierSpec is the configuration container for notifications.' })

export type NotifierSpec = Schema.Schema.Type<typeof NotifierSpecSchema>

export const NotifierConfigSchema = Schema.Struct({
  apiVersion: Schema.optionalKey(
    Schema.String.annotate({ description: 'The API version of this configuration format.' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({ description: 'The type of notifier to use (e.g. SMTPNotifier).' }),
  ),
  metadata: Schema.optionalKey(
    NotifierMetadataSchema.annotate({
      description: 'Metadata for referring to/handling/deploying this notifier.',
    }),
  ),
  spec: Schema.optionalKey(
    NotifierSpecSchema.annotate({ description: 'The actual configuration for this notifier.' }),
  ),
}).annotate({ description: 'NotifierConfig is the top-level configuration message.' })

export type NotifierConfig = Schema.Schema.Type<typeof NotifierConfigSchema>

export const OperationSchema = Schema.Struct({
  done: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
    }),
  ),
  error: Schema.optionalKey(
    StatusSchema.annotate({
      description: 'The error result of the operation in case of failure or cancellation.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ).annotate({
      description:
        'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
    }),
  ),
  response: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ).annotate({
      description:
        'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
    }),
  ),
}).annotate({
  description:
    'This resource represents a long-running operation that is the result of a network API call.',
})

export type Operation = Schema.Schema.Type<typeof OperationSchema>

export const OperationMetadataSchema = Schema.Struct({
  apiVersion: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. API version used to start the operation.',
      readOnly: true,
    }),
  ),
  cancelRequested: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Output only. Identifies whether the user has requested cancellation of the operation. Operations that have been cancelled successfully have Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
      readOnly: true,
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time the operation was created.',
      readOnly: true,
    }),
  ),
  endTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time the operation finished running.',
      readOnly: true,
    }),
  ),
  statusDetail: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Human-readable status of the operation, if any.',
      readOnly: true,
    }),
  ),
  target: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Server-defined resource path for the target of the operation.',
      readOnly: true,
    }),
  ),
  verb: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Name of the verb executed by the operation.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Represents the metadata of the long-running operation.' })

export type OperationMetadata = Schema.Schema.Type<typeof OperationMetadataSchema>

export const ProcessAppManifestCallbackOperationMetadataSchema = Schema.Struct({
  completeTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Time the operation was completed.' }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Time the operation was created.' }),
  ),
  githubEnterpriseConfig: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource name of the GitHubEnterprise to be created. Format: `projects/{project}/locations/{location}/githubEnterpriseConfigs/{id}`.',
    }),
  ),
}).annotate({ description: 'Metadata for `ProcessAppManifestCallback` operation.' })

export type ProcessAppManifestCallbackOperationMetadata = Schema.Schema.Type<
  typeof ProcessAppManifestCallbackOperationMetadataSchema
>

export const RunWorkflowCustomOperationMetadataSchema = Schema.Struct({
  apiVersion: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. API version used to start the operation.',
      readOnly: true,
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time the operation was created.',
      readOnly: true,
    }),
  ),
  endTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time the operation finished running.',
      readOnly: true,
    }),
  ),
  pipelineRunId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. ID of the pipeline run created by RunWorkflow.',
      readOnly: true,
    }),
  ),
  requestedCancellation: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Output only. Identifies whether the user has requested cancellation of the operation. Operations that have successfully been cancelled have Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
      readOnly: true,
    }),
  ),
  target: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Server-defined resource path for the target of the operation.',
      readOnly: true,
    }),
  ),
  verb: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Name of the verb executed by the operation.',
      readOnly: true,
    }),
  ),
}).annotate({
  description: 'Represents the custom metadata of the RunWorkflow long-running operation.',
})

export type RunWorkflowCustomOperationMetadata = Schema.Schema.Type<
  typeof RunWorkflowCustomOperationMetadataSchema
>

export const UpdateBitbucketServerConfigOperationMetadataSchema = Schema.Struct({
  bitbucketServerConfig: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource name of the BitbucketServerConfig to be updated. Format: `projects/{project}/locations/{location}/bitbucketServerConfigs/{id}`.',
    }),
  ),
  completeTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Time the operation was completed.' }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Time the operation was created.' }),
  ),
}).annotate({ description: 'Metadata for `UpdateBitbucketServerConfig` operation.' })

export type UpdateBitbucketServerConfigOperationMetadata = Schema.Schema.Type<
  typeof UpdateBitbucketServerConfigOperationMetadataSchema
>

export const UpdateGitHubEnterpriseConfigOperationMetadataSchema = Schema.Struct({
  completeTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Time the operation was completed.' }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Time the operation was created.' }),
  ),
  githubEnterpriseConfig: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource name of the GitHubEnterprise to be updated. Format: `projects/{project}/locations/{location}/githubEnterpriseConfigs/{id}`.',
    }),
  ),
}).annotate({ description: 'Metadata for `UpdateGitHubEnterpriseConfig` operation.' })

export type UpdateGitHubEnterpriseConfigOperationMetadata = Schema.Schema.Type<
  typeof UpdateGitHubEnterpriseConfigOperationMetadataSchema
>

export const UpdateGitLabConfigOperationMetadataSchema = Schema.Struct({
  completeTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Time the operation was completed.' }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Time the operation was created.' }),
  ),
  gitlabConfig: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource name of the GitLabConfig to be created. Format: `projects/{project}/locations/{location}/gitlabConfigs/{id}`.',
    }),
  ),
}).annotate({ description: 'Metadata for `UpdateGitLabConfig` operation.' })

export type UpdateGitLabConfigOperationMetadata = Schema.Schema.Type<
  typeof UpdateGitLabConfigOperationMetadataSchema
>

export const UpdateWorkerPoolOperationMetadataSchema = Schema.Struct({
  completeTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Time the operation was completed.' }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Time the operation was created.' }),
  ),
  workerPool: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource name of the `WorkerPool` being updated. Format: `projects/{project}/locations/{location}/workerPools/{worker_pool}`.',
    }),
  ),
}).annotate({ description: 'Metadata for the `UpdateWorkerPool` operation.' })

export type UpdateWorkerPoolOperationMetadata = Schema.Schema.Type<
  typeof UpdateWorkerPoolOperationMetadataSchema
>

export const XgafvParamsSchema = Schema.Literals(['1', '2'])
export const AccessTokenParamsSchema = Schema.String
export const AltParamsSchema = Schema.Literals(['json', 'media', 'proto'])
export const CallbackParamsSchema = Schema.String
export const FieldsParamsSchema = Schema.String
export const KeyParamsSchema = Schema.String
export const OauthTokenParamsSchema = Schema.String
export const PrettyPrintParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const QuotaUserParamsSchema = Schema.String
export const UploadTypeParamsSchema = Schema.String
export const UploadProtocolParamsSchema = Schema.String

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
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(WorkerPoolSchema),
})

export const deleteV1alpha2NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const patchV1alpha2NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      updateMask: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(WorkerPoolSchema),
  response: Schema.toStandardSchemaV1(WorkerPoolSchema),
})

export const postV1alpha2NameCancelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(CancelOperationRequestSchema),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const getV1alpha2ParentWorkerPoolsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListWorkerPoolsResponseSchema),
})

export const postV1alpha2ParentWorkerPoolsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      workerPoolId: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(WorkerPoolSchema),
  response: Schema.toStandardSchemaV1(WorkerPoolSchema),
})
