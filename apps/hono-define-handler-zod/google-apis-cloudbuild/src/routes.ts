import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ApprovalConfigSchema = z
  .object({
    approvalRequired: z
      .boolean()
      .meta({
        description:
          'Whether or not approval is needed. If this is set on a build, it will become pending when created, and will need to be explicitly approved to start.',
      })
      .exactOptional(),
  })
  .meta({ description: 'ApprovalConfig describes configuration for manual approval of a build.' })

export type ApprovalConfig = z.infer<typeof ApprovalConfigSchema>

export const ApprovalResultSchema = z
  .object({
    approvalTime: z
      .string()
      .meta({
        description: 'Output only. The time when the approval decision was made.',
        readOnly: true,
      })
      .exactOptional(),
    approverAccount: z
      .string()
      .meta({
        description:
          'Output only. Email of the user that called the ApproveBuild API to approve or reject a build at the time that the API was called.',
        readOnly: true,
      })
      .exactOptional(),
    comment: z
      .string()
      .meta({ description: 'Optional. An optional comment for this manual approval result.' })
      .exactOptional(),
    decision: z
      .enum(['DECISION_UNSPECIFIED', 'APPROVED', 'REJECTED'])
      .meta({ description: 'Required. The decision of this manual approval.' })
      .exactOptional(),
    url: z
      .string()
      .meta({
        description:
          'Optional. An optional URL tied to this manual approval result. This field is essentially the same as comment, except that it will be rendered by the UI differently. An example use case is a link to an external job that approved this Build.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'ApprovalResult describes the decision and associated metadata of a manual approval of a build.',
  })

export type ApprovalResult = z.infer<typeof ApprovalResultSchema>

export const TimeSpanSchema = z
  .object({
    endTime: z.string().meta({ description: 'End of time span.' }).exactOptional(),
    startTime: z.string().meta({ description: 'Start of time span.' }).exactOptional(),
  })
  .meta({ description: 'Start and end times for a build execution phase.' })

export type TimeSpan = z.infer<typeof TimeSpanSchema>

export const ArtifactObjectsSchema = z
  .object({
    location: z
      .string()
      .meta({
        description:
          'Cloud Storage bucket and optional object path, in the form "gs://bucket/path/to/somewhere/". (see [Bucket Name Requirements](https://cloud.google.com/storage/docs/bucket-naming#requirements)). Files in the workspace matching any path pattern will be uploaded to Cloud Storage with this location as a prefix.',
      })
      .exactOptional(),
    paths: z
      .array(z.string())
      .meta({ description: "Path globs used to match files in the build's workspace." })
      .exactOptional(),
    timing: TimeSpanSchema.meta({
      description: 'Output only. Stores timing information for pushing all artifact objects.',
      readOnly: true,
    }).exactOptional(),
  })
  .meta({
    description:
      'Files in the workspace to upload to Cloud Storage upon successful completion of all build steps.',
  })

export type ArtifactObjects = z.infer<typeof ArtifactObjectsSchema>

export const HashSchema = z
  .object({
    type: z
      .enum(['NONE', 'SHA256', 'MD5'])
      .meta({ description: 'The type of hash that was performed.' })
      .exactOptional(),
    value: z.string().meta({ description: 'The hash value.' }).exactOptional(),
  })
  .meta({ description: 'Container message for hash values.' })

export type Hash = z.infer<typeof HashSchema>

export const FileHashesSchema = z
  .object({
    fileHash: z
      .array(HashSchema)
      .meta({ description: 'Collection of file hashes.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Container message for hashes of byte content of files, used in SourceProvenance messages to verify integrity of source input to the build.',
  })

export type FileHashes = z.infer<typeof FileHashesSchema>

export const ArtifactResultSchema = z
  .object({
    fileHash: z
      .array(FileHashesSchema)
      .meta({ description: 'The file hash of the artifact.' })
      .exactOptional(),
    location: z
      .string()
      .meta({
        description:
          'The path of an artifact in a Google Cloud Storage bucket, with the generation number. For example, `gs://mybucket/path/to/output.jar#generation`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An artifact that was uploaded during a build. This is a single record in the artifact manifest JSON file.',
  })

export type ArtifactResult = z.infer<typeof ArtifactResultSchema>

export const MavenArtifactSchema = z
  .object({
    artifactId: z
      .string()
      .meta({
        description:
          'Maven `artifactId` value used when uploading the artifact to Artifact Registry.',
      })
      .exactOptional(),
    groupId: z
      .string()
      .meta({
        description: 'Maven `groupId` value used when uploading the artifact to Artifact Registry.',
      })
      .exactOptional(),
    path: z
      .string()
      .meta({
        description:
          "Path to an artifact in the build's workspace to be uploaded to Artifact Registry. This can be either an absolute path, e.g. /workspace/my-app/target/my-app-1.0.SNAPSHOT.jar or a relative path from /workspace, e.g. my-app/target/my-app-1.0.SNAPSHOT.jar.",
      })
      .exactOptional(),
    repository: z
      .string()
      .meta({
        description:
          'Artifact Registry repository, in the form "https://$REGION-maven.pkg.dev/$PROJECT/$REPOSITORY" Artifact in the workspace specified by path will be uploaded to Artifact Registry with this location as a prefix.',
      })
      .exactOptional(),
    version: z
      .string()
      .meta({
        description: 'Maven `version` value used when uploading the artifact to Artifact Registry.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A Maven artifact to upload to Artifact Registry upon successful completion of all build steps.',
  })

export type MavenArtifact = z.infer<typeof MavenArtifactSchema>

export const PythonPackageSchema = z
  .object({
    paths: z
      .array(z.string())
      .meta({
        description:
          "Path globs used to match files in the build's workspace. For Python/ Twine, this is usually `dist/*`, and sometimes additionally an `.asc` file.",
      })
      .exactOptional(),
    repository: z
      .string()
      .meta({
        description:
          'Artifact Registry repository, in the form "https://$REGION-python.pkg.dev/$PROJECT/$REPOSITORY" Files in the workspace matching any path pattern will be uploaded to Artifact Registry with this location as a prefix.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Python package to upload to Artifact Registry upon successful completion of all build steps. A package can encapsulate multiple objects to be uploaded to a single repository.',
  })

export type PythonPackage = z.infer<typeof PythonPackageSchema>

export const ArtifactsSchema = z
  .object({
    images: z
      .array(z.string())
      .meta({
        description:
          "A list of images to be pushed upon the successful completion of all build steps. The images will be pushed using the builder service account's credentials. The digests of the pushed images will be stored in the Build resource's results field. If any of the images fail to be pushed, the build is marked FAILURE.",
      })
      .exactOptional(),
    mavenArtifacts: z
      .array(MavenArtifactSchema)
      .meta({
        description:
          "A list of Maven artifacts to be uploaded to Artifact Registry upon successful completion of all build steps. Artifacts in the workspace matching specified paths globs will be uploaded to the specified Artifact Registry repository using the builder service account's credentials. If any artifacts fail to be pushed, the build is marked FAILURE.",
      })
      .exactOptional(),
    objects: ArtifactObjectsSchema.meta({
      description:
        "A list of objects to be uploaded to Cloud Storage upon successful completion of all build steps. Files in the workspace matching specified paths globs will be uploaded to the specified Cloud Storage location using the builder service account's credentials. The location and generation of the uploaded objects will be stored in the Build resource's results field. If any objects fail to be pushed, the build is marked FAILURE.",
    }).exactOptional(),
    pythonPackages: z
      .array(PythonPackageSchema)
      .meta({
        description:
          'A list of Python packages to be uploaded to Artifact Registry upon successful completion of all build steps. The build service account credentials will be used to perform the upload. If any objects fail to be pushed, the build is marked FAILURE.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Artifacts produced by a build that should be uploaded upon successful completion of all build steps.',
  })

export type Artifacts = z.infer<typeof ArtifactsSchema>

export const BitbucketServerRepositoryIdSchema = z
  .object({
    projectKey: z
      .string()
      .meta({ description: 'Required. Identifier for the project storing the repository.' })
      .exactOptional(),
    repoSlug: z
      .string()
      .meta({ description: 'Required. Identifier for the repository.' })
      .exactOptional(),
    webhookId: z
      .int32()
      .meta({
        description:
          'Output only. The ID of the webhook that was created for receiving events from this repo. We only create and manage a single webhook for each repo.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'BitbucketServerRepositoryId identifies a specific repository hosted on a Bitbucket Server.',
  })

export type BitbucketServerRepositoryId = z.infer<typeof BitbucketServerRepositoryIdSchema>

export const StatusSchema = z
  .object({
    code: z
      .int32()
      .meta({ description: 'The status code, which should be an enum value of google.rpc.Code.' })
      .exactOptional(),
    details: z
      .array(
        z.record(
          z.string(),
          z
            .any()
            .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
        ),
      )
      .meta({
        description:
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  })

export type Status = z.infer<typeof StatusSchema>

export const BitbucketServerConnectedRepositorySchema = z
  .object({
    parent: z
      .string()
      .meta({
        description:
          'The name of the `BitbucketServerConfig` that added connected repository. Format: `projects/{project}/locations/{location}/bitbucketServerConfigs/{config}`',
      })
      .exactOptional(),
    repo: BitbucketServerRepositoryIdSchema.meta({
      description: 'The Bitbucket Server repositories to connect.',
    }).exactOptional(),
    status: StatusSchema.meta({
      description: 'Output only. The status of the repo connection request.',
      readOnly: true,
    }).exactOptional(),
  })
  .meta({
    description:
      '/ BitbucketServerConnectedRepository represents a connected Bitbucket Server / repository.',
  })

export type BitbucketServerConnectedRepository = z.infer<
  typeof BitbucketServerConnectedRepositorySchema
>

export const BatchCreateBitbucketServerConnectedRepositoriesResponseSchema = z
  .object({
    bitbucketServerConnectedRepositories: z
      .array(BitbucketServerConnectedRepositorySchema)
      .meta({ description: 'The connected Bitbucket Server repositories.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Response of BatchCreateBitbucketServerConnectedRepositories RPC method including all successfully connected Bitbucket Server repositories.',
  })

export type BatchCreateBitbucketServerConnectedRepositoriesResponse = z.infer<
  typeof BatchCreateBitbucketServerConnectedRepositoriesResponseSchema
>

export const BatchCreateBitbucketServerConnectedRepositoriesResponseMetadataSchema = z
  .object({
    completeTime: z
      .string()
      .meta({ description: 'Time the operation was completed.' })
      .exactOptional(),
    config: z
      .string()
      .meta({
        description:
          'The name of the `BitbucketServerConfig` that added connected repositories. Format: `projects/{project}/locations/{location}/bitbucketServerConfigs/{config}`',
      })
      .exactOptional(),
    createTime: z.string().meta({ description: 'Time the operation was created.' }).exactOptional(),
  })
  .meta({
    description: 'Metadata for `BatchCreateBitbucketServerConnectedRepositories` operation.',
  })

export type BatchCreateBitbucketServerConnectedRepositoriesResponseMetadata = z.infer<
  typeof BatchCreateBitbucketServerConnectedRepositoriesResponseMetadataSchema
>

export const GitLabRepositoryIdSchema = z
  .object({
    id: z
      .string()
      .meta({
        description:
          'Required. Identifier for the repository. example: "namespace/project-slug", namespace is usually the username or group ID',
      })
      .exactOptional(),
    webhookId: z
      .int32()
      .meta({
        description:
          'Output only. The ID of the webhook that was created for receiving events from this repo. We only create and manage a single webhook for each repo.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'GitLabRepositoryId identifies a specific repository hosted on GitLab.com or GitLabEnterprise',
  })

export type GitLabRepositoryId = z.infer<typeof GitLabRepositoryIdSchema>

export const GitLabConnectedRepositorySchema = z
  .object({
    parent: z
      .string()
      .meta({
        description:
          'The name of the `GitLabConfig` that added connected repository. Format: `projects/{project}/locations/{location}/gitLabConfigs/{config}`',
      })
      .exactOptional(),
    repo: GitLabRepositoryIdSchema.meta({
      description: 'The GitLab repositories to connect.',
    }).exactOptional(),
    status: StatusSchema.meta({
      description: 'Output only. The status of the repo connection request.',
      readOnly: true,
    }).exactOptional(),
  })
  .meta({
    description:
      'GitLabConnectedRepository represents a GitLab connected repository request response.',
  })

export type GitLabConnectedRepository = z.infer<typeof GitLabConnectedRepositorySchema>

export const BatchCreateGitLabConnectedRepositoriesResponseSchema = z
  .object({
    gitlabConnectedRepositories: z
      .array(GitLabConnectedRepositorySchema)
      .meta({ description: "The GitLab connected repository requests' responses." })
      .exactOptional(),
  })
  .meta({ description: 'Response of BatchCreateGitLabConnectedRepositories RPC method.' })

export type BatchCreateGitLabConnectedRepositoriesResponse = z.infer<
  typeof BatchCreateGitLabConnectedRepositoriesResponseSchema
>

export const BatchCreateGitLabConnectedRepositoriesResponseMetadataSchema = z
  .object({
    completeTime: z
      .string()
      .meta({ description: 'Time the operation was completed.' })
      .exactOptional(),
    config: z
      .string()
      .meta({
        description:
          'The name of the `GitLabConfig` that added connected repositories. Format: `projects/{project}/locations/{location}/gitLabConfigs/{config}`',
      })
      .exactOptional(),
    createTime: z.string().meta({ description: 'Time the operation was created.' }).exactOptional(),
  })
  .meta({ description: 'Metadata for `BatchCreateGitLabConnectedRepositories` operation.' })

export type BatchCreateGitLabConnectedRepositoriesResponseMetadata = z.infer<
  typeof BatchCreateGitLabConnectedRepositoriesResponseMetadataSchema
>

export const RepositorySchema = z
  .object({
    annotations: z
      .record(z.string(), z.string())
      .meta({ description: 'Allows clients to store small amounts of arbitrary data.' })
      .exactOptional(),
    createTime: z
      .string()
      .meta({
        description: 'Output only. Server assigned timestamp for when the connection was created.',
        readOnly: true,
      })
      .exactOptional(),
    etag: z
      .string()
      .meta({
        description:
          'This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Immutable. Resource name of the repository, in the format `projects/*/locations/*/connections/*/repositories/*`.',
      })
      .exactOptional(),
    remoteUri: z.string().meta({ description: 'Required. Git Clone HTTPS URI.' }).exactOptional(),
    updateTime: z
      .string()
      .meta({
        description: 'Output only. Server assigned timestamp for when the connection was updated.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'A repository associated to a parent connection.' })

export type Repository = z.infer<typeof RepositorySchema>

export const BatchCreateRepositoriesResponseSchema = z
  .object({
    repositories: z
      .array(RepositorySchema)
      .meta({ description: 'Repository resources created.' })
      .exactOptional(),
  })
  .meta({ description: 'Message for response of creating repositories in batch.' })

export type BatchCreateRepositoriesResponse = z.infer<typeof BatchCreateRepositoriesResponseSchema>

export const BuildApprovalSchema = z
  .object({
    config: ApprovalConfigSchema.meta({
      description: 'Output only. Configuration for manual approval of this build.',
      readOnly: true,
    }).exactOptional(),
    result: ApprovalResultSchema.meta({
      description: 'Output only. Result of manual approval for this Build.',
      readOnly: true,
    }).exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'PENDING', 'APPROVED', 'REJECTED', 'CANCELLED'])
      .meta({ description: "Output only. The state of this build's approval.", readOnly: true })
      .exactOptional(),
  })
  .meta({
    description: "BuildApproval describes a build's approval configuration, state, and result.",
  })

export type BuildApproval = z.infer<typeof BuildApprovalSchema>

export const InlineSecretSchema = z
  .object({
    envMap: z
      .record(z.string(), z.string())
      .meta({
        description:
          "Map of environment variable name to its encrypted value. Secret environment variables must be unique across all of a build's secrets, and must be used by at least one build step. Values can be at most 64 KB in size. There can be at most 100 secret values across all of a build's secrets.",
      })
      .exactOptional(),
    kmsKeyName: z
      .string()
      .meta({
        description:
          'Resource name of Cloud KMS crypto key to decrypt the encrypted value. In format: projects/*/locations/*/keyRings/*/cryptoKeys/*',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Pairs a set of secret environment variables mapped to encrypted values with the Cloud KMS key to use to decrypt the value.',
  })

export type InlineSecret = z.infer<typeof InlineSecretSchema>

export const SecretManagerSecretSchema = z
  .object({
    env: z
      .string()
      .meta({
        description:
          "Environment variable name to associate with the secret. Secret environment variables must be unique across all of a build's secrets, and must be used by at least one build step.",
      })
      .exactOptional(),
    versionName: z
      .string()
      .meta({
        description:
          'Resource name of the SecretVersion. In format: projects/*/secrets/*/versions/*',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Pairs a secret environment variable with a SecretVersion in Secret Manager.',
  })

export type SecretManagerSecret = z.infer<typeof SecretManagerSecretSchema>

export const SecretsSchema = z
  .object({
    inline: z
      .array(InlineSecretSchema)
      .meta({
        description:
          'Secrets encrypted with KMS key and the associated secret environment variable.',
      })
      .exactOptional(),
    secretManager: z
      .array(SecretManagerSecretSchema)
      .meta({
        description: 'Secrets in Secret Manager and associated secret environment variable.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Secrets and secret environment variables.' })

export type Secrets = z.infer<typeof SecretsSchema>

export const FailureInfoSchema = z
  .object({
    detail: z
      .string()
      .meta({ description: 'Explains the failure issue in more detail using hard-coded text.' })
      .exactOptional(),
    type: z
      .enum([
        'FAILURE_TYPE_UNSPECIFIED',
        'PUSH_FAILED',
        'PUSH_IMAGE_NOT_FOUND',
        'PUSH_NOT_AUTHORIZED',
        'LOGGING_FAILURE',
        'USER_BUILD_STEP',
        'FETCH_SOURCE_FAILED',
      ])
      .meta({ description: 'The name of the failure.' })
      .exactOptional(),
  })
  .meta({ description: 'A fatal problem encountered during the execution of the build.' })

export type FailureInfo = z.infer<typeof FailureInfoSchema>

export const PoolOptionSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'The `WorkerPool` resource to execute the build on. You must have `cloudbuild.workerpools.use` on the project hosting the WorkerPool. Format projects/{project}/locations/{location}/workerPools/{workerPoolId}',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Details about how a build should be executed on a `WorkerPool`. See [running builds in a private pool](https://cloud.google.com/build/docs/private-pools/run-builds-in-private-pool) for more information.',
  })

export type PoolOption = z.infer<typeof PoolOptionSchema>

export const VolumeSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'Name of the volume to mount. Volume names must be unique per build step and must be valid names for Docker volumes. Each named volume must be used by at least two build steps.',
      })
      .exactOptional(),
    path: z
      .string()
      .meta({
        description:
          'Path at which to mount the volume. Paths must be absolute and cannot conflict with other volume paths on the same build step or with certain reserved volume paths.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Volume describes a Docker container volume which is mounted into build steps in order to persist files across build step execution.',
  })

export type Volume = z.infer<typeof VolumeSchema>

export const BuildOptionsSchema = z
  .object({
    diskSizeGb: z
      .string()
      .meta({
        description:
          'Requested disk size for the VM that runs the build. Note that this is *NOT* "disk free"; some of the space will be used by the operating system and build utilities. Also note that this is the minimum disk size that will be allocated for the build -- the build may run with a larger disk than requested. At present, the maximum disk size is 2000GB; builds that request more than the maximum are rejected with an error.',
      })
      .exactOptional(),
    dynamicSubstitutions: z
      .boolean()
      .meta({
        description:
          'Option to specify whether or not to apply bash style string operations to the substitutions. NOTE: this is always enabled for triggered builds and cannot be overridden in the build configuration file.',
      })
      .exactOptional(),
    env: z
      .array(z.string())
      .meta({
        description:
          'A list of global environment variable definitions that will exist for all build steps in this build. If a variable is defined in both globally and in a build step, the variable will use the build step value. The elements are of the form "KEY=VALUE" for the environment variable "KEY" being given the value "VALUE".',
      })
      .exactOptional(),
    logStreamingOption: z
      .enum(['STREAM_DEFAULT', 'STREAM_ON', 'STREAM_OFF'])
      .meta({
        description: 'Option to define build log streaming behavior to Google Cloud Storage.',
      })
      .exactOptional(),
    logging: z
      .enum([
        'LOGGING_UNSPECIFIED',
        'LEGACY',
        'GCS_ONLY',
        'STACKDRIVER_ONLY',
        'CLOUD_LOGGING_ONLY',
        'NONE',
      ])
      .meta({
        description:
          'Option to specify the logging mode, which determines if and where build logs are stored.',
      })
      .exactOptional(),
    machineType: z
      .enum(['UNSPECIFIED', 'N1_HIGHCPU_8', 'N1_HIGHCPU_32', 'E2_HIGHCPU_8', 'E2_HIGHCPU_32'])
      .meta({ description: 'Compute Engine machine type on which to run the build.' })
      .exactOptional(),
    pool: PoolOptionSchema.meta({
      description:
        'Optional. Specification for execution on a `WorkerPool`. See [running builds in a private pool](https://cloud.google.com/build/docs/private-pools/run-builds-in-private-pool) for more information.',
    }).exactOptional(),
    requestedVerifyOption: z
      .enum(['NOT_VERIFIED', 'VERIFIED'])
      .meta({ description: 'Requested verifiability options.' })
      .exactOptional(),
    secretEnv: z
      .array(z.string())
      .meta({
        description:
          "A list of global environment variables, which are encrypted using a Cloud Key Management Service crypto key. These values must be specified in the build's `Secret`. These variables will be available to all build steps in this build.",
      })
      .exactOptional(),
    sourceProvenanceHash: z
      .array(z.enum(['NONE', 'SHA256', 'MD5']))
      .meta({ description: 'Requested hash for SourceProvenance.' })
      .exactOptional(),
    substitutionOption: z
      .enum(['MUST_MATCH', 'ALLOW_LOOSE'])
      .meta({
        description:
          'Option to specify behavior when there is an error in the substitution checks. NOTE: this is always set to ALLOW_LOOSE for triggered builds and cannot be overridden in the build configuration file.',
      })
      .exactOptional(),
    volumes: z
      .array(VolumeSchema)
      .meta({
        description:
          'Global list of volumes to mount for ALL build steps Each volume is created as an empty volume prior to starting the build process. Upon completion of the build, volumes and their contents are discarded. Global volume names and paths cannot conflict with the volumes defined a build step. Using a global volume in a build with only one step is not valid as it is indicative of a build request with an incorrect configuration.',
      })
      .exactOptional(),
    workerPool: z
      .string()
      .meta({ description: 'This field deprecated; please use `pool.name` instead.' })
      .exactOptional(),
  })
  .meta({ description: 'Optional arguments to enable specific features of builds.' })

export type BuildOptions = z.infer<typeof BuildOptionsSchema>

export const BuiltImageSchema = z
  .object({
    digest: z.string().meta({ description: 'Docker Registry 2.0 digest.' }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Name used to push the container image to Google Container Registry, as presented to `docker push`.',
      })
      .exactOptional(),
    pushTiming: TimeSpanSchema.meta({
      description: 'Output only. Stores timing information for pushing the specified image.',
      readOnly: true,
    }).exactOptional(),
  })
  .meta({ description: 'An image built by the pipeline.' })

export type BuiltImage = z.infer<typeof BuiltImageSchema>

export const UploadedMavenArtifactSchema = z
  .object({
    fileHashes: FileHashesSchema.meta({
      description: 'Hash types and values of the Maven Artifact.',
    }).exactOptional(),
    pushTiming: TimeSpanSchema.meta({
      description: 'Output only. Stores timing information for pushing the specified artifact.',
      readOnly: true,
    }).exactOptional(),
    uri: z.string().meta({ description: 'URI of the uploaded artifact.' }).exactOptional(),
  })
  .meta({ description: 'A Maven artifact uploaded using the MavenArtifact directive.' })

export type UploadedMavenArtifact = z.infer<typeof UploadedMavenArtifactSchema>

export const UploadedPythonPackageSchema = z
  .object({
    fileHashes: FileHashesSchema.meta({
      description: 'Hash types and values of the Python Artifact.',
    }).exactOptional(),
    pushTiming: TimeSpanSchema.meta({
      description: 'Output only. Stores timing information for pushing the specified artifact.',
      readOnly: true,
    }).exactOptional(),
    uri: z.string().meta({ description: 'URI of the uploaded artifact.' }).exactOptional(),
  })
  .meta({ description: 'Artifact uploaded using the PythonPackage directive.' })

export type UploadedPythonPackage = z.infer<typeof UploadedPythonPackageSchema>

export const ResultsSchema = z
  .object({
    artifactManifest: z
      .string()
      .meta({
        description:
          'Path to the artifact manifest for non-container artifacts uploaded to Cloud Storage. Only populated when artifacts are uploaded to Cloud Storage.',
      })
      .exactOptional(),
    artifactTiming: TimeSpanSchema.meta({
      description: 'Time to push all non-container artifacts to Cloud Storage.',
    }).exactOptional(),
    buildStepImages: z
      .array(z.string())
      .meta({
        description:
          'List of build step digests, in the order corresponding to build step indices.',
      })
      .exactOptional(),
    buildStepOutputs: z
      .array(z.string())
      .meta({
        description:
          'List of build step outputs, produced by builder images, in the order corresponding to build step indices. [Cloud Builders](https://cloud.google.com/cloud-build/docs/cloud-builders) can produce this output by writing to `$BUILDER_OUTPUT/output`. Only the first 4KB of data is stored.',
      })
      .exactOptional(),
    images: z
      .array(BuiltImageSchema)
      .meta({ description: 'Container images that were built as a part of the build.' })
      .exactOptional(),
    mavenArtifacts: z
      .array(UploadedMavenArtifactSchema)
      .meta({
        description: 'Maven artifacts uploaded to Artifact Registry at the end of the build.',
      })
      .exactOptional(),
    numArtifacts: z
      .string()
      .meta({
        description:
          'Number of non-container artifacts uploaded to Cloud Storage. Only populated when artifacts are uploaded to Cloud Storage.',
      })
      .exactOptional(),
    pythonPackages: z
      .array(UploadedPythonPackageSchema)
      .meta({
        description: 'Python artifacts uploaded to Artifact Registry at the end of the build.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Artifacts created by the build pipeline.' })

export type Results = z.infer<typeof ResultsSchema>

export const SecretSchema = z
  .object({
    kmsKeyName: z
      .string()
      .meta({ description: 'Cloud KMS key name to use to decrypt these envs.' })
      .exactOptional(),
    secretEnv: z
      .record(z.string(), z.string())
      .meta({
        description:
          "Map of environment variable name to its encrypted value. Secret environment variables must be unique across all of a build's secrets, and must be used by at least one build step. Values can be at most 64 KB in size. There can be at most 100 secret values across all of a build's secrets.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Pairs a set of secret environment variables containing encrypted values with the Cloud KMS key to use to decrypt the value. Note: Use `kmsKeyName` with `available_secrets` instead of using `kmsKeyName` with `secret`. For instructions see: https://cloud.google.com/cloud-build/docs/securing-builds/use-encrypted-credentials.',
  })

export type Secret = z.infer<typeof SecretSchema>

export const RepoSourceSchema = z
  .object({
    branchName: z
      .string()
      .meta({
        description:
          'Regex matching branches to build. The syntax of the regular expressions accepted is the syntax accepted by RE2 and described at https://github.com/google/re2/wiki/Syntax',
      })
      .exactOptional(),
    commitSha: z.string().meta({ description: 'Explicit commit SHA to build.' }).exactOptional(),
    dir: z
      .string()
      .meta({
        description:
          "Directory, relative to the source root, in which to run the build. This must be a relative path. If a step's `dir` is specified and is an absolute path, this value is ignored for that step's execution.",
      })
      .exactOptional(),
    invertRegex: z
      .boolean()
      .meta({
        description:
          'Only trigger a build if the revision regex does NOT match the revision regex.',
      })
      .exactOptional(),
    projectId: z
      .string()
      .meta({
        description:
          'ID of the project that owns the Cloud Source Repository. If omitted, the project ID requesting the build is assumed.',
      })
      .exactOptional(),
    repoName: z
      .string()
      .meta({ description: 'Name of the Cloud Source Repository.' })
      .exactOptional(),
    substitutions: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Substitutions to use in a triggered build. Should only be used with RunBuildTrigger',
      })
      .exactOptional(),
    tagName: z
      .string()
      .meta({
        description:
          'Regex matching tags to build. The syntax of the regular expressions accepted is the syntax accepted by RE2 and described at https://github.com/google/re2/wiki/Syntax',
      })
      .exactOptional(),
  })
  .meta({ description: 'Location of the source in a Google Cloud Source Repository.' })

export type RepoSource = z.infer<typeof RepoSourceSchema>

export const StorageSourceSchema = z
  .object({
    bucket: z
      .string()
      .meta({
        description:
          'Google Cloud Storage bucket containing the source (see [Bucket Name Requirements](https://cloud.google.com/storage/docs/bucket-naming#requirements)).',
      })
      .exactOptional(),
    generation: z
      .string()
      .meta({
        description:
          'Google Cloud Storage generation for the object. If the generation is omitted, the latest generation will be used.',
      })
      .exactOptional(),
    object: z
      .string()
      .meta({
        description:
          'Google Cloud Storage object containing the source. This object must be a zipped (`.zip`) or gzipped archive file (`.tar.gz`) containing source to build.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Location of the source in an archive file in Google Cloud Storage.' })

export type StorageSource = z.infer<typeof StorageSourceSchema>

export const StorageSourceManifestSchema = z
  .object({
    bucket: z
      .string()
      .meta({
        description:
          'Google Cloud Storage bucket containing the source manifest (see [Bucket Name Requirements](https://cloud.google.com/storage/docs/bucket-naming#requirements)).',
      })
      .exactOptional(),
    generation: z
      .string()
      .meta({
        description:
          'Google Cloud Storage generation for the object. If the generation is omitted, the latest generation will be used.',
      })
      .exactOptional(),
    object: z
      .string()
      .meta({
        description:
          'Google Cloud Storage object containing the source manifest. This object must be a JSON file.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Location of the source manifest in Google Cloud Storage. This feature is in Preview; see description [here](https://github.com/GoogleCloudPlatform/cloud-builders/tree/master/gcs-fetcher).',
  })

export type StorageSourceManifest = z.infer<typeof StorageSourceManifestSchema>

export const SourceSchema = z
  .object({
    repoSource: RepoSourceSchema.meta({
      description: 'If provided, get the source from this location in a Cloud Source Repository.',
    }).exactOptional(),
    storageSource: StorageSourceSchema.meta({
      description: 'If provided, get the source from this location in Google Cloud Storage.',
    }).exactOptional(),
    storageSourceManifest: StorageSourceManifestSchema.meta({
      description:
        'If provided, get the source from this manifest in Google Cloud Storage. This feature is in Preview; see description [here](https://github.com/GoogleCloudPlatform/cloud-builders/tree/master/gcs-fetcher).',
    }).exactOptional(),
  })
  .meta({ description: 'Location of the source in a supported storage service.' })

export type Source = z.infer<typeof SourceSchema>

export const SourceProvenanceSchema = z
  .object({
    fileHashes: z
      .record(z.string(), FileHashesSchema)
      .meta({
        description:
          'Output only. Hash(es) of the build source, which can be used to verify that the original source integrity was maintained in the build. Note that `FileHashes` will only be populated if `BuildOptions` has requested a `SourceProvenanceHash`. The keys to this map are file paths used as build source and the values contain the hash values for those files. If the build source came in a single package such as a gzipped tarfile (`.tar.gz`), the `FileHash` will be for the single path to that file.',
        readOnly: true,
      })
      .exactOptional(),
    resolvedRepoSource: RepoSourceSchema.meta({
      description:
        "A copy of the build's `source.repo_source`, if exists, with any revisions resolved.",
    }).exactOptional(),
    resolvedStorageSource: StorageSourceSchema.meta({
      description:
        "A copy of the build's `source.storage_source`, if exists, with any generations resolved.",
    }).exactOptional(),
    resolvedStorageSourceManifest: StorageSourceManifestSchema.meta({
      description:
        "A copy of the build's `source.storage_source_manifest`, if exists, with any revisions resolved. This feature is in Preview.",
    }).exactOptional(),
  })
  .meta({
    description:
      'Provenance of the source. Ways to find the original source, or verify that some source was used for this build.',
  })

export type SourceProvenance = z.infer<typeof SourceProvenanceSchema>

export const BuildStepSchema = z
  .object({
    allowExitCodes: z
      .array(z.int32())
      .meta({
        description:
          'Allow this build step to fail without failing the entire build if and only if the exit code is one of the specified codes. If allow_failure is also specified, this field will take precedence.',
      })
      .exactOptional(),
    allowFailure: z
      .boolean()
      .meta({
        description:
          'Allow this build step to fail without failing the entire build. If false, the entire build will fail if this step fails. Otherwise, the build will succeed, but this step will still have a failure status. Error information will be reported in the failure_detail field.',
      })
      .exactOptional(),
    args: z
      .array(z.string())
      .meta({
        description:
          "A list of arguments that will be presented to the step when it is started. If the image used to run the step's container has an entrypoint, the `args` are used as arguments to that entrypoint. If the image does not define an entrypoint, the first element in args is used as the entrypoint, and the remainder will be used as arguments.",
      })
      .exactOptional(),
    dir: z
      .string()
      .meta({
        description:
          "Working directory to use when running this step's container. If this value is a relative path, it is relative to the build's working directory. If this value is absolute, it may be outside the build's working directory, in which case the contents of the path may not be persisted across build step executions, unless a `volume` for that path is specified. If the build specifies a `RepoSource` with `dir` and a step with a `dir`, which specifies an absolute path, the `RepoSource` `dir` is ignored for the step's execution.",
      })
      .exactOptional(),
    entrypoint: z
      .string()
      .meta({
        description:
          "Entrypoint to be used instead of the build step image's default entrypoint. If unset, the image's default entrypoint is used.",
      })
      .exactOptional(),
    env: z
      .array(z.string())
      .meta({
        description:
          'A list of environment variable definitions to be used when running a step. The elements are of the form "KEY=VALUE" for the environment variable "KEY" being given the value "VALUE".',
      })
      .exactOptional(),
    exitCode: z
      .int32()
      .meta({ description: 'Output only. Return code from running the step.', readOnly: true })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'Unique identifier for this build step, used in `wait_for` to reference this build step as a dependency.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          "Required. The name of the container image that will run this particular build step. If the image is available in the host's Docker daemon's cache, it will be run directly. If not, the host will attempt to pull the image first, using the builder service account's credentials if necessary. The Docker daemon's cache will already have the latest versions of all of the officially supported build steps ([https://github.com/GoogleCloudPlatform/cloud-builders](https://github.com/GoogleCloudPlatform/cloud-builders)). The Docker daemon will also have cached many of the layers for some popular images, like \"ubuntu\", \"debian\", but they will be refreshed at the time you attempt to use them. If you built an image in a previous build step, it will be stored in the host's Docker daemon's cache and is available to use as the name for a later build step.",
      })
      .exactOptional(),
    pullTiming: TimeSpanSchema.meta({
      description:
        "Output only. Stores timing information for pulling this build step's builder image only.",
      readOnly: true,
    }).exactOptional(),
    script: z
      .string()
      .meta({
        description:
          'A shell script to be executed in the step. When script is provided, the user cannot specify the entrypoint or args.',
      })
      .exactOptional(),
    secretEnv: z
      .array(z.string())
      .meta({
        description:
          "A list of environment variables which are encrypted using a Cloud Key Management Service crypto key. These values must be specified in the build's `Secret`.",
      })
      .exactOptional(),
    status: z
      .enum([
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
      ])
      .meta({
        description:
          'Output only. Status of the build step. At this time, build step status is only updated on build completion; step status is not updated in real-time as the build progresses.',
        readOnly: true,
      })
      .exactOptional(),
    timeout: z
      .string()
      .meta({
        description:
          'Time limit for executing this build step. If not defined, the step has no time limit and will be allowed to continue to run until either it completes or the build itself times out.',
      })
      .exactOptional(),
    timing: TimeSpanSchema.meta({
      description: 'Output only. Stores timing information for executing this build step.',
      readOnly: true,
    }).exactOptional(),
    volumes: z
      .array(VolumeSchema)
      .meta({
        description:
          'List of volumes to mount into the build step. Each volume is created as an empty volume prior to execution of the build step. Upon completion of the build, volumes and their contents are discarded. Using a named volume in only one step is not valid as it is indicative of a build request with an incorrect configuration.',
      })
      .exactOptional(),
    waitFor: z
      .array(z.string())
      .meta({
        description:
          'The ID(s) of the step(s) that this build step depends on. This build step will not start until all the build steps in `wait_for` have completed successfully. If `wait_for` is empty, this build step will start when all previous build steps in the `Build.Steps` list have completed successfully.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A step in the build pipeline.' })

export type BuildStep = z.infer<typeof BuildStepSchema>

export const WarningSchema = z
  .object({
    priority: z
      .enum(['PRIORITY_UNSPECIFIED', 'INFO', 'WARNING', 'ALERT'])
      .meta({ description: 'The priority for this warning.' })
      .exactOptional(),
    text: z.string().meta({ description: 'Explanation of the warning generated.' }).exactOptional(),
  })
  .meta({ description: 'A non-fatal problem encountered during the execution of the build.' })

export type Warning = z.infer<typeof WarningSchema>

export const BuildSchema = z
  .object({
    approval: BuildApprovalSchema.meta({
      description:
        "Output only. Describes this build's approval configuration, status, and result.",
      readOnly: true,
    }).exactOptional(),
    artifacts: ArtifactsSchema.meta({
      description:
        'Artifacts produced by the build that should be uploaded upon successful completion of all build steps.',
    }).exactOptional(),
    availableSecrets: SecretsSchema.meta({
      description: 'Secrets and secret environment variables.',
    }).exactOptional(),
    buildTriggerId: z
      .string()
      .meta({
        description:
          'Output only. The ID of the `BuildTrigger` that triggered this build, if it was triggered automatically.',
        readOnly: true,
      })
      .exactOptional(),
    createTime: z
      .string()
      .meta({
        description: 'Output only. Time at which the request to create the build was received.',
        readOnly: true,
      })
      .exactOptional(),
    failureInfo: FailureInfoSchema.meta({
      description: 'Output only. Contains information about the build when status=FAILURE.',
      readOnly: true,
    }).exactOptional(),
    finishTime: z
      .string()
      .meta({
        description:
          "Output only. Time at which execution of the build was finished. The difference between finish_time and start_time is the duration of the build's execution.",
        readOnly: true,
      })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'Output only. Unique identifier of the build.', readOnly: true })
      .exactOptional(),
    images: z
      .array(z.string())
      .meta({
        description:
          "A list of images to be pushed upon the successful completion of all build steps. The images are pushed using the builder service account's credentials. The digests of the pushed images will be stored in the `Build` resource's results field. If any of the images fail to be pushed, the build status is marked `FAILURE`.",
      })
      .exactOptional(),
    logUrl: z
      .string()
      .meta({
        description: 'Output only. URL to logs for this build in Google Cloud Console.',
        readOnly: true,
      })
      .exactOptional(),
    logsBucket: z
      .string()
      .meta({
        description:
          'Google Cloud Storage bucket where logs should be written (see [Bucket Name Requirements](https://cloud.google.com/storage/docs/bucket-naming#requirements)). Logs file names will be of the format `${logs_bucket}/log-${build_id}.txt`.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          "Output only. The 'Build' name with format: `projects/{project}/locations/{location}/builds/{build}`, where {build} is a unique identifier generated by the service.",
        readOnly: true,
      })
      .exactOptional(),
    options: BuildOptionsSchema.meta({
      description: 'Special options for this build.',
    }).exactOptional(),
    projectId: z
      .string()
      .meta({ description: 'Output only. ID of the project.', readOnly: true })
      .exactOptional(),
    queueTtl: z
      .string()
      .meta({
        description:
          'TTL in queue for this build. If provided and the build is enqueued longer than this value, the build will expire and the build status will be `EXPIRED`. The TTL starts ticking from create_time.',
      })
      .exactOptional(),
    results: ResultsSchema.meta({
      description: 'Output only. Results of the build.',
      readOnly: true,
    }).exactOptional(),
    secrets: z
      .array(SecretSchema)
      .meta({
        description:
          'Secrets to decrypt using Cloud Key Management Service. Note: Secret Manager is the recommended technique for managing sensitive data with Cloud Build. Use `available_secrets` to configure builds to access secrets from Secret Manager. For instructions, see: https://cloud.google.com/cloud-build/docs/securing-builds/use-secrets',
      })
      .exactOptional(),
    serviceAccount: z
      .string()
      .meta({
        description:
          'IAM service account whose credentials will be used at build runtime. Must be of the format `projects/{PROJECT_ID}/serviceAccounts/{ACCOUNT}`. ACCOUNT can be email address or uniqueId of the service account. ',
      })
      .exactOptional(),
    source: SourceSchema.meta({
      description: 'The location of the source files to build.',
    }).exactOptional(),
    sourceProvenance: SourceProvenanceSchema.meta({
      description: 'Output only. A permanent fixed identifier for source.',
      readOnly: true,
    }).exactOptional(),
    startTime: z
      .string()
      .meta({
        description: 'Output only. Time at which execution of the build was started.',
        readOnly: true,
      })
      .exactOptional(),
    status: z
      .enum([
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
      ])
      .meta({ description: 'Output only. Status of the build.', readOnly: true })
      .exactOptional(),
    statusDetail: z
      .string()
      .meta({
        description: 'Output only. Customer-readable message about the current status.',
        readOnly: true,
      })
      .exactOptional(),
    steps: z
      .array(BuildStepSchema)
      .meta({ description: 'Required. The operations to be performed on the workspace.' })
      .exactOptional(),
    substitutions: z
      .record(z.string(), z.string())
      .meta({ description: 'Substitutions data for `Build` resource.' })
      .exactOptional(),
    tags: z
      .array(z.string())
      .meta({ description: 'Tags for annotation of a `Build`. These are not docker tags.' })
      .exactOptional(),
    timeout: z
      .string()
      .meta({
        description:
          'Amount of time that this build should be allowed to run, to second granularity. If this amount of time elapses, work on the build will cease and the build status will be `TIMEOUT`. `timeout` starts ticking from `startTime`. Default time is ten minutes.',
      })
      .exactOptional(),
    timing: z
      .record(z.string(), TimeSpanSchema)
      .meta({
        description:
          'Output only. Stores timing information for phases of the build. Valid keys are: * BUILD: time to execute all build steps. * PUSH: time to push all artifacts including docker images and non docker artifacts. * FETCHSOURCE: time to fetch source. * SETUPBUILD: time to set up build. If the build does not specify source or images, these keys will not be included.',
        readOnly: true,
      })
      .exactOptional(),
    warnings: z
      .array(WarningSchema)
      .meta({
        description:
          'Output only. Non-fatal problems encountered during the execution of the build.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A build resource in the Cloud Build API. At a high level, a `Build` describes where to find source code, how to build it (for example, the builder image to run on the source), and where to store the built artifacts. Fields can include the following variables, which will be expanded when the build is created: - $PROJECT_ID: the project ID of the build. - $PROJECT_NUMBER: the project number of the build. - $LOCATION: the location/region of the build. - $BUILD_ID: the autogenerated ID of the build. - $REPO_NAME: the source repository name specified by RepoSource. - $BRANCH_NAME: the branch name specified by RepoSource. - $TAG_NAME: the tag name specified by RepoSource. - $REVISION_ID or $COMMIT_SHA: the commit SHA specified by RepoSource or resolved from the specified branch or tag. - $SHORT_SHA: first 7 characters of $REVISION_ID or $COMMIT_SHA.',
  })

export type Build = z.infer<typeof BuildSchema>

export const BuildOperationMetadataSchema = z
  .object({
    build: BuildSchema.meta({
      description: 'The build that the operation is tracking.',
    }).exactOptional(),
  })
  .meta({ description: 'Metadata for build operations.' })

export type BuildOperationMetadata = z.infer<typeof BuildOperationMetadataSchema>

export const CancelOperationRequestSchema = z
  .object({})
  .meta({ description: 'The request message for Operations.CancelOperation.' })

export type CancelOperationRequest = z.infer<typeof CancelOperationRequestSchema>

export const CreateBitbucketServerConfigOperationMetadataSchema = z
  .object({
    bitbucketServerConfig: z
      .string()
      .meta({
        description:
          'The resource name of the BitbucketServerConfig to be created. Format: `projects/{project}/locations/{location}/bitbucketServerConfigs/{id}`.',
      })
      .exactOptional(),
    completeTime: z
      .string()
      .meta({ description: 'Time the operation was completed.' })
      .exactOptional(),
    createTime: z.string().meta({ description: 'Time the operation was created.' }).exactOptional(),
  })
  .meta({ description: 'Metadata for `CreateBitbucketServerConfig` operation.' })

export type CreateBitbucketServerConfigOperationMetadata = z.infer<
  typeof CreateBitbucketServerConfigOperationMetadataSchema
>

export const CreateGitHubEnterpriseConfigOperationMetadataSchema = z
  .object({
    completeTime: z
      .string()
      .meta({ description: 'Time the operation was completed.' })
      .exactOptional(),
    createTime: z.string().meta({ description: 'Time the operation was created.' }).exactOptional(),
    githubEnterpriseConfig: z
      .string()
      .meta({
        description:
          'The resource name of the GitHubEnterprise to be created. Format: `projects/{project}/locations/{location}/githubEnterpriseConfigs/{id}`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Metadata for `CreateGithubEnterpriseConfig` operation.' })

export type CreateGitHubEnterpriseConfigOperationMetadata = z.infer<
  typeof CreateGitHubEnterpriseConfigOperationMetadataSchema
>

export const CreateGitLabConfigOperationMetadataSchema = z
  .object({
    completeTime: z
      .string()
      .meta({ description: 'Time the operation was completed.' })
      .exactOptional(),
    createTime: z.string().meta({ description: 'Time the operation was created.' }).exactOptional(),
    gitlabConfig: z
      .string()
      .meta({
        description:
          'The resource name of the GitLabConfig to be created. Format: `projects/{project}/locations/{location}/gitlabConfigs/{id}`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Metadata for `CreateGitLabConfig` operation.' })

export type CreateGitLabConfigOperationMetadata = z.infer<
  typeof CreateGitLabConfigOperationMetadataSchema
>

export const CreateWorkerPoolOperationMetadataSchema = z
  .object({
    completeTime: z
      .string()
      .meta({ description: 'Time the operation was completed.' })
      .exactOptional(),
    createTime: z.string().meta({ description: 'Time the operation was created.' }).exactOptional(),
    workerPool: z
      .string()
      .meta({
        description:
          'The resource name of the `WorkerPool` to create. Format: `projects/{project}/locations/{location}/workerPools/{worker_pool}`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Metadata for the `CreateWorkerPool` operation.' })

export type CreateWorkerPoolOperationMetadata = z.infer<
  typeof CreateWorkerPoolOperationMetadataSchema
>

export const DeleteBitbucketServerConfigOperationMetadataSchema = z
  .object({
    bitbucketServerConfig: z
      .string()
      .meta({
        description:
          'The resource name of the BitbucketServerConfig to be deleted. Format: `projects/{project}/locations/{location}/bitbucketServerConfigs/{id}`.',
      })
      .exactOptional(),
    completeTime: z
      .string()
      .meta({ description: 'Time the operation was completed.' })
      .exactOptional(),
    createTime: z.string().meta({ description: 'Time the operation was created.' }).exactOptional(),
  })
  .meta({ description: 'Metadata for `DeleteBitbucketServerConfig` operation.' })

export type DeleteBitbucketServerConfigOperationMetadata = z.infer<
  typeof DeleteBitbucketServerConfigOperationMetadataSchema
>

export const DeleteGitHubEnterpriseConfigOperationMetadataSchema = z
  .object({
    completeTime: z
      .string()
      .meta({ description: 'Time the operation was completed.' })
      .exactOptional(),
    createTime: z.string().meta({ description: 'Time the operation was created.' }).exactOptional(),
    githubEnterpriseConfig: z
      .string()
      .meta({
        description:
          'The resource name of the GitHubEnterprise to be deleted. Format: `projects/{project}/locations/{location}/githubEnterpriseConfigs/{id}`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Metadata for `DeleteGitHubEnterpriseConfig` operation.' })

export type DeleteGitHubEnterpriseConfigOperationMetadata = z.infer<
  typeof DeleteGitHubEnterpriseConfigOperationMetadataSchema
>

export const DeleteGitLabConfigOperationMetadataSchema = z
  .object({
    completeTime: z
      .string()
      .meta({ description: 'Time the operation was completed.' })
      .exactOptional(),
    createTime: z.string().meta({ description: 'Time the operation was created.' }).exactOptional(),
    gitlabConfig: z
      .string()
      .meta({
        description:
          'The resource name of the GitLabConfig to be created. Format: `projects/{project}/locations/{location}/gitlabConfigs/{id}`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Metadata for `DeleteGitLabConfig` operation.' })

export type DeleteGitLabConfigOperationMetadata = z.infer<
  typeof DeleteGitLabConfigOperationMetadataSchema
>

export const DeleteWorkerPoolOperationMetadataSchema = z
  .object({
    completeTime: z
      .string()
      .meta({ description: 'Time the operation was completed.' })
      .exactOptional(),
    createTime: z.string().meta({ description: 'Time the operation was created.' }).exactOptional(),
    workerPool: z
      .string()
      .meta({
        description:
          'The resource name of the `WorkerPool` being deleted. Format: `projects/{project}/locations/{location}/workerPools/{worker_pool}`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Metadata for the `DeleteWorkerPool` operation.' })

export type DeleteWorkerPoolOperationMetadata = z.infer<
  typeof DeleteWorkerPoolOperationMetadataSchema
>

export const EmptySchema = z
  .object({})
  .meta({
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  })

export type Empty = z.infer<typeof EmptySchema>

export const GoogleDevtoolsCloudbuildV2OperationMetadataSchema = z
  .object({
    apiVersion: z
      .string()
      .meta({
        description: 'Output only. API version used to start the operation.',
        readOnly: true,
      })
      .exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'Output only. The time the operation was created.', readOnly: true })
      .exactOptional(),
    endTime: z
      .string()
      .meta({
        description: 'Output only. The time the operation finished running.',
        readOnly: true,
      })
      .exactOptional(),
    requestedCancellation: z
      .boolean()
      .meta({
        description:
          'Output only. Identifies whether the user has requested cancellation of the operation. Operations that have successfully been cancelled have Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
        readOnly: true,
      })
      .exactOptional(),
    statusMessage: z
      .string()
      .meta({
        description: 'Output only. Human-readable status of the operation, if any.',
        readOnly: true,
      })
      .exactOptional(),
    target: z
      .string()
      .meta({
        description: 'Output only. Server-defined resource path for the target of the operation.',
        readOnly: true,
      })
      .exactOptional(),
    verb: z
      .string()
      .meta({
        description: 'Output only. Name of the verb executed by the operation.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents the metadata of the long-running operation.' })

export type GoogleDevtoolsCloudbuildV2OperationMetadata = z.infer<
  typeof GoogleDevtoolsCloudbuildV2OperationMetadataSchema
>

export const HTTPDeliverySchema = z
  .object({
    uri: z
      .string()
      .meta({ description: 'The URI to which JSON-containing HTTP POST requests should be sent.' })
      .exactOptional(),
  })
  .meta({ description: 'HTTPDelivery is the delivery configuration for an HTTP notification.' })

export type HTTPDelivery = z.infer<typeof HTTPDeliverySchema>

export const NetworkConfigSchema = z
  .object({
    peeredNetwork: z
      .string()
      .meta({
        description:
          'Required. Immutable. The network definition that the workers are peered to. If this section is left empty, the workers will be peered to WorkerPool.project_id on the default network. Must be in the format `projects/{project}/global/networks/{network}`, where {project} is a project number, such as `12345`, and {network} is the name of a VPC network in the project.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Network describes the network configuration for a `WorkerPool`.' })

export type NetworkConfig = z.infer<typeof NetworkConfigSchema>

export const WorkerConfigSchema = z
  .object({
    diskSizeGb: z
      .string()
      .meta({
        description:
          'Size of the disk attached to the worker, in GB. See https://cloud.google.com/compute/docs/disks/ If `0` is specified, Cloud Build will use a standard disk size.',
      })
      .exactOptional(),
    machineType: z
      .string()
      .meta({
        description:
          'Machine Type of the worker, such as n1-standard-1. See https://cloud.google.com/compute/docs/machine-types. If left blank, Cloud Build will use a standard unspecified machine to create the worker pool.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'WorkerConfig defines the configuration to be used for a creating workers in the pool.',
  })

export type WorkerConfig = z.infer<typeof WorkerConfigSchema>

export const WorkerPoolSchema = z
  .object({
    createTime: z
      .string()
      .meta({
        description:
          'Output only. Time at which the request to create the `WorkerPool` was received.',
        readOnly: true,
      })
      .exactOptional(),
    deleteTime: z
      .string()
      .meta({
        description:
          'Output only. Time at which the request to delete the `WorkerPool` was received.',
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output only. The resource name of the `WorkerPool`. Format of the name is `projects/{project_id}/workerPools/{worker_pool_id}`, where the value of {worker_pool_id} is provided in the CreateWorkerPool request.',
        readOnly: true,
      })
      .exactOptional(),
    networkConfig: NetworkConfigSchema.meta({
      description: 'Network configuration for the `WorkerPool`.',
    }).exactOptional(),
    region: z
      .string()
      .meta({
        description:
          'Required. Immutable. The region where the `WorkerPool` runs. Only "us-central1" is currently supported. Note that `region` cannot be changed once the `WorkerPool` is created.',
      })
      .exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'CREATING', 'RUNNING', 'DELETING', 'DELETED'])
      .meta({ description: 'Output only. WorkerPool state.', readOnly: true })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({
        description:
          'Output only. Time at which the request to update the `WorkerPool` was received.',
        readOnly: true,
      })
      .exactOptional(),
    workerConfig: WorkerConfigSchema.meta({
      description: 'Worker configuration for the `WorkerPool`.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Configuration for a WorkerPool to run the builds. Workers are machines that Cloud Build uses to run your builds. By default, all workers run in a project owned by Cloud Build. To have full control over the workers that execute your builds -- such as enabling them to access private resources on your private network -- you can request Cloud Build to run the workers in your own project by creating a custom workers pool.',
  })

export type WorkerPool = z.infer<typeof WorkerPoolSchema>

export const ListWorkerPoolsResponseSchema = z
  .object({
    workerPools: z
      .array(WorkerPoolSchema)
      .meta({ description: '`WorkerPools` for the specified project.' })
      .exactOptional(),
  })
  .meta({ description: 'Response containing existing `WorkerPools`.' })

export type ListWorkerPoolsResponse = z.infer<typeof ListWorkerPoolsResponseSchema>

export const NotifierSecretRefSchema = z
  .object({
    secretRef: z
      .string()
      .meta({
        description:
          'The value of `secret_ref` should be a `name` that is registered in a `Secret` in the `secrets` list of the `Spec`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'NotifierSecretRef contains the reference to a secret stored in the corresponding NotifierSpec.',
  })

export type NotifierSecretRef = z.infer<typeof NotifierSecretRefSchema>

export const SlackDeliverySchema = z
  .object({
    webhookUri: NotifierSecretRefSchema.meta({
      description:
        'The secret reference for the Slack webhook URI for sending messages to a channel.',
    }).exactOptional(),
  })
  .meta({
    description:
      'SlackDelivery is the delivery configuration for delivering Slack messages via webhooks. See Slack webhook documentation at: https://api.slack.com/messaging/webhooks.',
  })

export type SlackDelivery = z.infer<typeof SlackDeliverySchema>

export const SMTPDeliverySchema = z
  .object({
    fromAddress: z
      .string()
      .meta({
        description:
          'This is the SMTP account/email that appears in the `From:` of the email. If empty, it is assumed to be sender.',
      })
      .exactOptional(),
    password: NotifierSecretRefSchema.meta({
      description: "The SMTP sender's password.",
    }).exactOptional(),
    port: z.string().meta({ description: 'The SMTP port of the server.' }).exactOptional(),
    recipientAddresses: z
      .array(z.string())
      .meta({
        description:
          'This is the list of addresses to which we send the email (i.e. in the `To:` of the email).',
      })
      .exactOptional(),
    senderAddress: z
      .string()
      .meta({ description: 'This is the SMTP account/email that is used to send the message.' })
      .exactOptional(),
    server: z.string().meta({ description: 'The address of the SMTP server.' }).exactOptional(),
  })
  .meta({
    description: 'SMTPDelivery is the delivery configuration for an SMTP (email) notification.',
  })

export type SMTPDelivery = z.infer<typeof SMTPDeliverySchema>

export const NotificationSchema = z
  .object({
    filter: z
      .string()
      .meta({
        description:
          'The filter string to use for notification filtering. Currently, this is assumed to be a CEL program. See https://opensource.google/projects/cel for more.',
      })
      .exactOptional(),
    httpDelivery: HTTPDeliverySchema.meta({
      description: 'Configuration for HTTP delivery.',
    }).exactOptional(),
    slackDelivery: SlackDeliverySchema.meta({
      description: 'Configuration for Slack delivery.',
    }).exactOptional(),
    smtpDelivery: SMTPDeliverySchema.meta({
      description: 'Configuration for SMTP (email) delivery.',
    }).exactOptional(),
    structDelivery: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({ description: 'Escape hatch for users to supply custom delivery configs.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Notification is the container which holds the data that is relevant to this particular notification.',
  })

export type Notification = z.infer<typeof NotificationSchema>

export const NotifierMetadataSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'The human-readable and user-given name for the notifier. For example: "repo-merge-email-notifier".',
      })
      .exactOptional(),
    notifier: z
      .string()
      .meta({
        description:
          'The string representing the name and version of notifier to deploy. Expected to be of the form of "/:". For example: "gcr.io/my-project/notifiers/smtp:1.2.34".',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'NotifierMetadata contains the data which can be used to reference or describe this notifier.',
  })

export type NotifierMetadata = z.infer<typeof NotifierMetadataSchema>

export const NotifierSecretSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'Name is the local name of the secret, such as the verbatim string "my-smtp-password".',
      })
      .exactOptional(),
    value: z
      .string()
      .meta({
        description:
          'Value is interpreted to be a resource path for fetching the actual (versioned) secret data for this secret. For example, this would be a Google Cloud Secret Manager secret version resource path like: "projects/my-project/secrets/my-secret/versions/latest".',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'NotifierSecret is the container that maps a secret name (reference) to its Google Cloud Secret Manager resource path.',
  })

export type NotifierSecret = z.infer<typeof NotifierSecretSchema>

export const NotifierSpecSchema = z
  .object({
    notification: NotificationSchema.meta({
      description: 'The configuration of this particular notifier.',
    }).exactOptional(),
    secrets: z
      .array(NotifierSecretSchema)
      .meta({
        description: 'Configurations for secret resources used by this particular notifier.',
      })
      .exactOptional(),
  })
  .meta({ description: 'NotifierSpec is the configuration container for notifications.' })

export type NotifierSpec = z.infer<typeof NotifierSpecSchema>

export const NotifierConfigSchema = z
  .object({
    apiVersion: z
      .string()
      .meta({ description: 'The API version of this configuration format.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({ description: 'The type of notifier to use (e.g. SMTPNotifier).' })
      .exactOptional(),
    metadata: NotifierMetadataSchema.meta({
      description: 'Metadata for referring to/handling/deploying this notifier.',
    }).exactOptional(),
    spec: NotifierSpecSchema.meta({
      description: 'The actual configuration for this notifier.',
    }).exactOptional(),
  })
  .meta({ description: 'NotifierConfig is the top-level configuration message.' })

export type NotifierConfig = z.infer<typeof NotifierConfigSchema>

export const OperationSchema = z
  .object({
    done: z
      .boolean()
      .meta({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      })
      .exactOptional(),
    error: StatusSchema.meta({
      description: 'The error result of the operation in case of failure or cancellation.',
    }).exactOptional(),
    metadata: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({
        description:
          'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
      })
      .exactOptional(),
    response: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({
        description:
          'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  })

export type Operation = z.infer<typeof OperationSchema>

export const OperationMetadataSchema = z
  .object({
    apiVersion: z
      .string()
      .meta({
        description: 'Output only. API version used to start the operation.',
        readOnly: true,
      })
      .exactOptional(),
    cancelRequested: z
      .boolean()
      .meta({
        description:
          'Output only. Identifies whether the user has requested cancellation of the operation. Operations that have been cancelled successfully have Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
        readOnly: true,
      })
      .exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'Output only. The time the operation was created.', readOnly: true })
      .exactOptional(),
    endTime: z
      .string()
      .meta({
        description: 'Output only. The time the operation finished running.',
        readOnly: true,
      })
      .exactOptional(),
    statusDetail: z
      .string()
      .meta({
        description: 'Output only. Human-readable status of the operation, if any.',
        readOnly: true,
      })
      .exactOptional(),
    target: z
      .string()
      .meta({
        description: 'Output only. Server-defined resource path for the target of the operation.',
        readOnly: true,
      })
      .exactOptional(),
    verb: z
      .string()
      .meta({
        description: 'Output only. Name of the verb executed by the operation.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents the metadata of the long-running operation.' })

export type OperationMetadata = z.infer<typeof OperationMetadataSchema>

export const ProcessAppManifestCallbackOperationMetadataSchema = z
  .object({
    completeTime: z
      .string()
      .meta({ description: 'Time the operation was completed.' })
      .exactOptional(),
    createTime: z.string().meta({ description: 'Time the operation was created.' }).exactOptional(),
    githubEnterpriseConfig: z
      .string()
      .meta({
        description:
          'The resource name of the GitHubEnterprise to be created. Format: `projects/{project}/locations/{location}/githubEnterpriseConfigs/{id}`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Metadata for `ProcessAppManifestCallback` operation.' })

export type ProcessAppManifestCallbackOperationMetadata = z.infer<
  typeof ProcessAppManifestCallbackOperationMetadataSchema
>

export const RunWorkflowCustomOperationMetadataSchema = z
  .object({
    apiVersion: z
      .string()
      .meta({
        description: 'Output only. API version used to start the operation.',
        readOnly: true,
      })
      .exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'Output only. The time the operation was created.', readOnly: true })
      .exactOptional(),
    endTime: z
      .string()
      .meta({
        description: 'Output only. The time the operation finished running.',
        readOnly: true,
      })
      .exactOptional(),
    pipelineRunId: z
      .string()
      .meta({
        description: 'Output only. ID of the pipeline run created by RunWorkflow.',
        readOnly: true,
      })
      .exactOptional(),
    requestedCancellation: z
      .boolean()
      .meta({
        description:
          'Output only. Identifies whether the user has requested cancellation of the operation. Operations that have successfully been cancelled have Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
        readOnly: true,
      })
      .exactOptional(),
    target: z
      .string()
      .meta({
        description: 'Output only. Server-defined resource path for the target of the operation.',
        readOnly: true,
      })
      .exactOptional(),
    verb: z
      .string()
      .meta({
        description: 'Output only. Name of the verb executed by the operation.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description: 'Represents the custom metadata of the RunWorkflow long-running operation.',
  })

export type RunWorkflowCustomOperationMetadata = z.infer<
  typeof RunWorkflowCustomOperationMetadataSchema
>

export const UpdateBitbucketServerConfigOperationMetadataSchema = z
  .object({
    bitbucketServerConfig: z
      .string()
      .meta({
        description:
          'The resource name of the BitbucketServerConfig to be updated. Format: `projects/{project}/locations/{location}/bitbucketServerConfigs/{id}`.',
      })
      .exactOptional(),
    completeTime: z
      .string()
      .meta({ description: 'Time the operation was completed.' })
      .exactOptional(),
    createTime: z.string().meta({ description: 'Time the operation was created.' }).exactOptional(),
  })
  .meta({ description: 'Metadata for `UpdateBitbucketServerConfig` operation.' })

export type UpdateBitbucketServerConfigOperationMetadata = z.infer<
  typeof UpdateBitbucketServerConfigOperationMetadataSchema
>

export const UpdateGitHubEnterpriseConfigOperationMetadataSchema = z
  .object({
    completeTime: z
      .string()
      .meta({ description: 'Time the operation was completed.' })
      .exactOptional(),
    createTime: z.string().meta({ description: 'Time the operation was created.' }).exactOptional(),
    githubEnterpriseConfig: z
      .string()
      .meta({
        description:
          'The resource name of the GitHubEnterprise to be updated. Format: `projects/{project}/locations/{location}/githubEnterpriseConfigs/{id}`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Metadata for `UpdateGitHubEnterpriseConfig` operation.' })

export type UpdateGitHubEnterpriseConfigOperationMetadata = z.infer<
  typeof UpdateGitHubEnterpriseConfigOperationMetadataSchema
>

export const UpdateGitLabConfigOperationMetadataSchema = z
  .object({
    completeTime: z
      .string()
      .meta({ description: 'Time the operation was completed.' })
      .exactOptional(),
    createTime: z.string().meta({ description: 'Time the operation was created.' }).exactOptional(),
    gitlabConfig: z
      .string()
      .meta({
        description:
          'The resource name of the GitLabConfig to be created. Format: `projects/{project}/locations/{location}/gitlabConfigs/{id}`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Metadata for `UpdateGitLabConfig` operation.' })

export type UpdateGitLabConfigOperationMetadata = z.infer<
  typeof UpdateGitLabConfigOperationMetadataSchema
>

export const UpdateWorkerPoolOperationMetadataSchema = z
  .object({
    completeTime: z
      .string()
      .meta({ description: 'Time the operation was completed.' })
      .exactOptional(),
    createTime: z.string().meta({ description: 'Time the operation was created.' }).exactOptional(),
    workerPool: z
      .string()
      .meta({
        description:
          'The resource name of the `WorkerPool` being updated. Format: `projects/{project}/locations/{location}/workerPools/{worker_pool}`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Metadata for the `UpdateWorkerPool` operation.' })

export type UpdateWorkerPoolOperationMetadata = z.infer<
  typeof UpdateWorkerPoolOperationMetadataSchema
>

export const XgafvParamsSchema = z.enum(['1', '2'])
export const AccessTokenParamsSchema = z.string()
export const AltParamsSchema = z.enum(['json', 'media', 'proto'])
export const CallbackParamsSchema = z.string()
export const FieldsParamsSchema = z.string()
export const KeyParamsSchema = z.string()
export const OauthTokenParamsSchema = z.string()
export const PrettyPrintParamsSchema = z.stringbool()
export const QuotaUserParamsSchema = z.string()
export const UploadTypeParamsSchema = z.string()
export const UploadProtocolParamsSchema = z.string()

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
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: WorkerPoolSchema,
})

export const deleteV1alpha2NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: EmptySchema,
})

export const patchV1alpha2NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    updateMask: z.string().exactOptional(),
  }),
  json: WorkerPoolSchema,
  response: WorkerPoolSchema,
})

export const postV1alpha2NameCancelHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: CancelOperationRequestSchema,
  response: EmptySchema,
})

export const getV1alpha2ParentWorkerPoolsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: ListWorkerPoolsResponseSchema,
})

export const postV1alpha2ParentWorkerPoolsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    workerPoolId: z.string().exactOptional(),
  }),
  json: WorkerPoolSchema,
  response: WorkerPoolSchema,
})
