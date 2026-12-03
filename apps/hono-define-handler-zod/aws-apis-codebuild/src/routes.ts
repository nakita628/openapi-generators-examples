import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const NonEmptyStringSchema = z.string().min(1)

export type NonEmptyString = z.infer<typeof NonEmptyStringSchema>

export const BuildIdsSchema = z.array(NonEmptyStringSchema).min(1).max(100)

export type BuildIds = z.infer<typeof BuildIdsSchema>

export const StringSchema = z.string()

export type String = z.infer<typeof StringSchema>

export const BuildNotDeletedSchema = z
  .object({
    id: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({ description: 'The ID of the build that could not be successfully deleted.' }),
      )
      .exactOptional(),
    statusCode: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Additional information about the build that could not be successfully deleted.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a build that could not be successfully deleted.' })

export type BuildNotDeleted = z.infer<typeof BuildNotDeletedSchema>

export const BuildsNotDeletedSchema = z.array(BuildNotDeletedSchema)

export type BuildsNotDeleted = z.infer<typeof BuildsNotDeletedSchema>

export const BatchDeleteBuildsOutputSchema = z.object({
  buildsDeleted: z
    .intersection(
      BuildIdsSchema,
      z.any().meta({ description: 'The IDs of the builds that were successfully deleted.' }),
    )
    .exactOptional(),
  buildsNotDeleted: z
    .intersection(
      BuildsNotDeletedSchema,
      z
        .any()
        .meta({
          description: 'Information about any builds that could not be successfully deleted.',
        }),
    )
    .exactOptional(),
})

export type BatchDeleteBuildsOutput = z.infer<typeof BatchDeleteBuildsOutputSchema>

export const BatchDeleteBuildsInputSchema = z.object({
  ids: z.intersection(
    BuildIdsSchema,
    z.any().meta({ description: 'The IDs of the builds to delete.' }),
  ),
})

export type BatchDeleteBuildsInput = z.infer<typeof BatchDeleteBuildsInputSchema>

export const InvalidInputExceptionSchema = z.any()

export type InvalidInputException = z.infer<typeof InvalidInputExceptionSchema>

export const TimestampSchema = z.iso.datetime({ offset: true })

export type Timestamp = z.infer<typeof TimestampSchema>

export const StatusTypeSchema = z.enum([
  'SUCCEEDED',
  'FAILED',
  'FAULT',
  'TIMED_OUT',
  'IN_PROGRESS',
  'STOPPED',
])

export type StatusType = z.infer<typeof StatusTypeSchema>

export const BuildBatchPhaseTypeSchema = z.enum([
  'SUBMITTED',
  'DOWNLOAD_BATCHSPEC',
  'IN_PROGRESS',
  'COMBINE_ARTIFACTS',
  'SUCCEEDED',
  'FAILED',
  'STOPPED',
])

export type BuildBatchPhaseType = z.infer<typeof BuildBatchPhaseTypeSchema>

export const WrapperLongSchema = z.int()

export type WrapperLong = z.infer<typeof WrapperLongSchema>

export const PhaseContextSchema = z
  .object({
    statusCode: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The status code for the context of the build phase.' }),
      )
      .exactOptional(),
    message: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "An explanation of the build phase's context. This might include a command ID and an exit code.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Additional information about a build phase that has an error. You can use this information for troubleshooting.',
  })

export type PhaseContext = z.infer<typeof PhaseContextSchema>

export const PhaseContextsSchema = z.array(PhaseContextSchema)

export type PhaseContexts = z.infer<typeof PhaseContextsSchema>

export const BuildBatchPhaseSchema = z
  .object({
    phaseType: z
      .intersection(
        BuildBatchPhaseTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The name of the batch build phase. Valid values include:</p> <dl> <dt>COMBINE_ARTIFACTS</dt> <dd> <p>Build output artifacts are being combined and uploaded to the output location.</p> </dd> <dt>DOWNLOAD_BATCHSPEC</dt> <dd> <p>The batch build specification is being downloaded.</p> </dd> <dt>FAILED</dt> <dd> <p>One or more of the builds failed.</p> </dd> <dt>IN_PROGRESS</dt> <dd> <p>The batch build is in progress.</p> </dd> <dt>STOPPED</dt> <dd> <p>The batch build was stopped.</p> </dd> <dt>SUBMITTED</dt> <dd> <p>The btach build has been submitted.</p> </dd> <dt>SUCCEEDED</dt> <dd> <p>The batch build succeeded.</p> </dd> </dl>',
          }),
      )
      .exactOptional(),
    phaseStatus: z
      .intersection(
        StatusTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The current status of the batch build phase. Valid values include:</p> <dl> <dt>FAILED</dt> <dd> <p>The build phase failed.</p> </dd> <dt>FAULT</dt> <dd> <p>The build phase faulted.</p> </dd> <dt>IN_PROGRESS</dt> <dd> <p>The build phase is still in progress.</p> </dd> <dt>STOPPED</dt> <dd> <p>The build phase stopped.</p> </dd> <dt>SUCCEEDED</dt> <dd> <p>The build phase succeeded.</p> </dd> <dt>TIMED_OUT</dt> <dd> <p>The build phase timed out.</p> </dd> </dl>',
          }),
      )
      .exactOptional(),
    startTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description: 'When the batch build phase started, expressed in Unix time format.',
          }),
      )
      .exactOptional(),
    endTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description: 'When the batch build phase ended, expressed in Unix time format.',
          }),
      )
      .exactOptional(),
    durationInSeconds: z
      .intersection(
        WrapperLongSchema,
        z
          .any()
          .meta({
            description:
              "How long, in seconds, between the starting and ending times of the batch build's phase.",
          }),
      )
      .exactOptional(),
    contexts: z
      .intersection(
        PhaseContextsSchema,
        z
          .any()
          .meta({
            description:
              'Additional information about the batch build phase. Especially to help troubleshoot a failed batch build.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about a stage for a batch build.' })

export type BuildBatchPhase = z.infer<typeof BuildBatchPhaseSchema>

export const BuildBatchPhasesSchema = z.array(BuildBatchPhaseSchema)

export type BuildBatchPhases = z.infer<typeof BuildBatchPhasesSchema>

export const SourceTypeSchema = z.enum([
  'CODECOMMIT',
  'CODEPIPELINE',
  'GITHUB',
  'S3',
  'BITBUCKET',
  'GITHUB_ENTERPRISE',
  'NO_SOURCE',
])

export type SourceType = z.infer<typeof SourceTypeSchema>

export const GitCloneDepthSchema = z.int().min(0)

export type GitCloneDepth = z.infer<typeof GitCloneDepthSchema>

export const WrapperBooleanSchema = z.boolean()

export type WrapperBoolean = z.infer<typeof WrapperBooleanSchema>

export const GitSubmodulesConfigSchema = z
  .object({
    fetchSubmodules: z.intersection(
      WrapperBooleanSchema,
      z
        .any()
        .meta({
          description: ' Set to true to fetch Git submodules for your CodeBuild build project. ',
        }),
    ),
  })
  .meta({
    description:
      ' Information about the Git submodules configuration for an CodeBuild build project. ',
  })

export type GitSubmodulesConfig = z.infer<typeof GitSubmodulesConfigSchema>

export const SourceAuthTypeSchema = z.literal('OAUTH')

export type SourceAuthType = z.infer<typeof SourceAuthTypeSchema>

export const SourceAuthSchema = z
  .object({
    type: z.intersection(
      SourceAuthTypeSchema,
      z
        .any()
        .meta({
          description:
            '<note> <p> This data type is deprecated and is no longer accurate or used. </p> </note> <p>The authorization type to use. The only valid value is <code>OAUTH</code>, which represents the OAuth authorization type.</p>',
        }),
    ),
    resource: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The resource value that applies to the specified authorization type.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "<p>Information about the authorization settings for CodeBuild to access the source code to be built.</p> <p>This information is for the CodeBuild console's use only. Your code should not get or set this information directly.</p>",
  })

export type SourceAuth = z.infer<typeof SourceAuthSchema>

export const BuildStatusConfigSchema = z
  .object({
    context: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies the context of the build status CodeBuild sends to the source provider. The usage of this parameter depends on the source provider.</p> <dl> <dt>Bitbucket</dt> <dd> <p>This parameter is used for the <code>name</code> parameter in the Bitbucket commit status. For more information, see <a href="https://developer.atlassian.com/bitbucket/api/2/reference/resource/repositories/%7Bworkspace%7D/%7Brepo_slug%7D/commit/%7Bnode%7D/statuses/build">build</a> in the Bitbucket API documentation.</p> </dd> <dt>GitHub/GitHub Enterprise Server</dt> <dd> <p>This parameter is used for the <code>context</code> parameter in the GitHub commit status. For more information, see <a href="https://developer.github.com/v3/repos/statuses/#create-a-commit-status">Create a commit status</a> in the GitHub developer guide.</p> </dd> </dl>',
          }),
      )
      .exactOptional(),
    targetUrl: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies the target url of the build status CodeBuild sends to the source provider. The usage of this parameter depends on the source provider.</p> <dl> <dt>Bitbucket</dt> <dd> <p>This parameter is used for the <code>url</code> parameter in the Bitbucket commit status. For more information, see <a href="https://developer.atlassian.com/bitbucket/api/2/reference/resource/repositories/%7Bworkspace%7D/%7Brepo_slug%7D/commit/%7Bnode%7D/statuses/build">build</a> in the Bitbucket API documentation.</p> </dd> <dt>GitHub/GitHub Enterprise Server</dt> <dd> <p>This parameter is used for the <code>target_url</code> parameter in the GitHub commit status. For more information, see <a href="https://developer.github.com/v3/repos/statuses/#create-a-commit-status">Create a commit status</a> in the GitHub developer guide.</p> </dd> </dl>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains information that defines how the CodeBuild build project reports the build status to the source provider. ',
  })

export type BuildStatusConfig = z.infer<typeof BuildStatusConfigSchema>

export const ProjectSourceSchema = z
  .object({
    type: z.intersection(
      SourceTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The type of repository that contains the source code to be built. Valid values include:</p> <ul> <li> <p> <code>BITBUCKET</code>: The source code is in a Bitbucket repository.</p> </li> <li> <p> <code>CODECOMMIT</code>: The source code is in an CodeCommit repository.</p> </li> <li> <p> <code>CODEPIPELINE</code>: The source code settings are specified in the source action of a pipeline in CodePipeline.</p> </li> <li> <p> <code>GITHUB</code>: The source code is in a GitHub or GitHub Enterprise Cloud repository.</p> </li> <li> <p> <code>GITHUB_ENTERPRISE</code>: The source code is in a GitHub Enterprise Server repository.</p> </li> <li> <p> <code>NO_SOURCE</code>: The project does not have input source code.</p> </li> <li> <p> <code>S3</code>: The source code is in an Amazon S3 bucket.</p> </li> </ul>',
        }),
    ),
    location: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>Information about the location of the source code to be built. Valid values include:</p> <ul> <li> <p>For source code settings that are specified in the source action of a pipeline in CodePipeline, <code>location</code> should not be specified. If it is specified, CodePipeline ignores it. This is because CodePipeline uses the settings in a pipeline's source action instead of this value.</p> </li> <li> <p>For source code in an CodeCommit repository, the HTTPS clone URL to the repository that contains the source code and the buildspec file (for example, <code>https://git-codecommit.&lt;region-ID&gt;.amazonaws.com/v1/repos/&lt;repo-name&gt;</code>).</p> </li> <li> <p>For source code in an Amazon S3 input bucket, one of the following. </p> <ul> <li> <p>The path to the ZIP file that contains the source code (for example, <code>&lt;bucket-name&gt;/&lt;path&gt;/&lt;object-name&gt;.zip</code>). </p> </li> <li> <p>The path to the folder that contains the source code (for example, <code>&lt;bucket-name&gt;/&lt;path-to-source-code&gt;/&lt;folder&gt;/</code>). </p> </li> </ul> </li> <li> <p>For source code in a GitHub repository, the HTTPS clone URL to the repository that contains the source and the buildspec file. You must connect your Amazon Web Services account to your GitHub account. Use the CodeBuild console to start creating a build project. When you use the console to connect (or reconnect) with GitHub, on the GitHub <b>Authorize application</b> page, for <b>Organization access</b>, choose <b>Request access</b> next to each repository you want to allow CodeBuild to have access to, and then choose <b>Authorize application</b>. (After you have connected to your GitHub account, you do not need to finish creating the build project. You can leave the CodeBuild console.) To instruct CodeBuild to use this connection, in the <code>source</code> object, set the <code>auth</code> object's <code>type</code> value to <code>OAUTH</code>.</p> </li> <li> <p>For source code in a Bitbucket repository, the HTTPS clone URL to the repository that contains the source and the buildspec file. You must connect your Amazon Web Services account to your Bitbucket account. Use the CodeBuild console to start creating a build project. When you use the console to connect (or reconnect) with Bitbucket, on the Bitbucket <b>Confirm access to your account</b> page, choose <b>Grant access</b>. (After you have connected to your Bitbucket account, you do not need to finish creating the build project. You can leave the CodeBuild console.) To instruct CodeBuild to use this connection, in the <code>source</code> object, set the <code>auth</code> object's <code>type</code> value to <code>OAUTH</code>.</p> </li> </ul> <p> If you specify <code>CODEPIPELINE</code> for the <code>Type</code> property, don't specify this property. For all of the other types, you must specify <code>Location</code>. </p>",
          }),
      )
      .exactOptional(),
    gitCloneDepth: z
      .intersection(
        GitCloneDepthSchema,
        z
          .any()
          .meta({ description: 'Information about the Git clone depth for the build project.' }),
      )
      .exactOptional(),
    gitSubmodulesConfig: z
      .intersection(
        GitSubmodulesConfigSchema,
        z
          .any()
          .meta({
            description:
              ' Information about the Git submodules configuration for the build project. ',
          }),
      )
      .exactOptional(),
    buildspec: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The buildspec file declaration to use for the builds in this build project.</p> <p> If this value is set, it can be either an inline buildspec definition, the path to an alternate buildspec file relative to the value of the built-in <code>CODEBUILD_SRC_DIR</code> environment variable, or the path to an S3 bucket. The bucket must be in the same Amazon Web Services Region as the build project. Specify the buildspec file using its ARN (for example, <code>arn:aws:s3:::my-codebuild-sample2/buildspec.yml</code>). If this value is not provided or is set to an empty string, the source code must contain a buildspec file in its root directory. For more information, see <a href="https://docs.aws.amazon.com/codebuild/latest/userguide/build-spec-ref.html#build-spec-ref-name-storage">Buildspec File Name and Storage Location</a>. </p>',
          }),
      )
      .exactOptional(),
    auth: z
      .intersection(
        SourceAuthSchema,
        z
          .any()
          .meta({
            description:
              "<p>Information about the authorization settings for CodeBuild to access the source code to be built.</p> <p>This information is for the CodeBuild console's use only. Your code should not get or set this information directly.</p>",
          }),
      )
      .exactOptional(),
    reportBuildStatus: z
      .intersection(
        WrapperBooleanSchema,
        z
          .any()
          .meta({
            description:
              '<p> Set to true to report the status of a build\'s start and finish to your source provider. This option is valid only when your source provider is GitHub, GitHub Enterprise, or Bitbucket. If this is set and you use a different source provider, an <code>invalidInputException</code> is thrown. </p> <p>To be able to report the build status to the source provider, the user associated with the source provider must have write access to the repo. If the user does not have write access, the build status cannot be updated. For more information, see <a href="https://docs.aws.amazon.com/codebuild/latest/userguide/access-tokens.html">Source provider access</a> in the <i>CodeBuild User Guide</i>.</p> <p>The status of a build triggered by a webhook is always reported to your source provider. </p> <p>If your project\'s builds are triggered by a webhook, you must push a new commit to the repo for a change to this property to take effect.</p>',
          }),
      )
      .exactOptional(),
    buildStatusConfig: z
      .intersection(
        BuildStatusConfigSchema,
        z
          .any()
          .meta({
            description:
              'Contains information that defines how the build project reports the build status to the source provider. This option is only used when the source provider is <code>GITHUB</code>, <code>GITHUB_ENTERPRISE</code>, or <code>BITBUCKET</code>.',
          }),
      )
      .exactOptional(),
    insecureSsl: z
      .intersection(
        WrapperBooleanSchema,
        z
          .any()
          .meta({
            description:
              'Enable this flag to ignore SSL warnings while connecting to the project source code.',
          }),
      )
      .exactOptional(),
    sourceIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'An identifier for this project source. The identifier can only contain alphanumeric characters and underscores, and must be less than 128 characters in length. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about the build input source code for the build project.' })

export type ProjectSource = z.infer<typeof ProjectSourceSchema>

export const ProjectSourcesSchema = z.array(ProjectSourceSchema).min(0).max(12)

export type ProjectSources = z.infer<typeof ProjectSourcesSchema>

export const ProjectSourceVersionSchema = z
  .object({
    sourceIdentifier: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'An identifier for a source in the build project. The identifier can only contain alphanumeric characters and underscores, and must be less than 128 characters in length. ',
        }),
    ),
    sourceVersion: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "<p>The source version for the corresponding source identifier. If specified, must be one of:</p> <ul> <li> <p>For CodeCommit: the commit ID, branch, or Git tag to use.</p> </li> <li> <p>For GitHub: the commit ID, pull request ID, branch name, or tag name that corresponds to the version of the source code you want to build. If a pull request ID is specified, it must use the format <code>pr/pull-request-ID</code> (for example, <code>pr/25</code>). If a branch name is specified, the branch's HEAD commit ID is used. If not specified, the default branch's HEAD commit ID is used.</p> </li> <li> <p>For Bitbucket: the commit ID, branch name, or tag name that corresponds to the version of the source code you want to build. If a branch name is specified, the branch's HEAD commit ID is used. If not specified, the default branch's HEAD commit ID is used.</p> </li> <li> <p>For Amazon S3: the version ID of the object that represents the build input ZIP file to use.</p> </li> </ul> <p> For more information, see <a href=\"https://docs.aws.amazon.com/codebuild/latest/userguide/sample-source-version.html\">Source Version Sample with CodeBuild</a> in the <i>CodeBuild User Guide</i>. </p>",
        }),
    ),
  })
  .meta({ description: ' A source identifier and its corresponding version. ' })

export type ProjectSourceVersion = z.infer<typeof ProjectSourceVersionSchema>

export const ProjectSecondarySourceVersionsSchema = z
  .array(ProjectSourceVersionSchema)
  .min(0)
  .max(12)

export type ProjectSecondarySourceVersions = z.infer<typeof ProjectSecondarySourceVersionsSchema>

export const BucketOwnerAccessSchema = z
  .enum(['NONE', 'READ_ONLY', 'FULL'])
  .meta({
    description:
      '<p>Specifies the bucket owner\'s access for objects that another account uploads to their Amazon S3 bucket. By default, only the account that uploads the objects to the bucket has access to these objects. This property allows you to give the bucket owner access to these objects.</p> <note> <p>To use this property, your CodeBuild service role must have the <code>s3:PutBucketAcl</code> permission. This permission allows CodeBuild to modify the access control list for the bucket.</p> </note> <p>This property can be one of the following values:</p> <dl> <dt>NONE</dt> <dd> <p>The bucket owner does not have access to the objects. This is the default.</p> </dd> <dt>READ_ONLY</dt> <dd> <p>The bucket owner has read-only access to the objects. The uploading account retains ownership of the objects.</p> </dd> <dt>FULL</dt> <dd> <p>The bucket owner has full access to the objects. Object ownership is determined by the following criteria:</p> <ul> <li> <p>If the bucket is configured with the <b>Bucket owner preferred</b> setting, the bucket owner owns the objects. The uploading account will have object access as specified by the bucket\'s policy.</p> </li> <li> <p>Otherwise, the uploading account retains ownership of the objects.</p> </li> </ul> <p>For more information about Amazon S3 object ownership, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/about-object-ownership.html">Controlling ownership of uploaded objects using S3 Object Ownership</a> in the <i>Amazon Simple Storage Service User Guide</i>.</p> </dd> </dl>',
  })

export type BucketOwnerAccess = z.infer<typeof BucketOwnerAccessSchema>

export const BuildArtifactsSchema = z
  .object({
    location: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Information about the location of the build artifacts.' }),
      )
      .exactOptional(),
    sha256sum: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>The SHA-256 hash of the build artifact.</p> <p>You can use this hash along with a checksum tool to confirm file integrity and authenticity.</p> <note> <p>This value is available only if the build project's <code>packaging</code> value is set to <code>ZIP</code>.</p> </note>",
          }),
      )
      .exactOptional(),
    md5sum: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>The MD5 hash of the build artifact.</p> <p>You can use this hash along with a checksum tool to confirm file integrity and authenticity.</p> <note> <p>This value is available only if the build project's <code>packaging</code> value is set to <code>ZIP</code>.</p> </note>",
          }),
      )
      .exactOptional(),
    overrideArtifactName: z
      .intersection(
        WrapperBooleanSchema,
        z
          .any()
          .meta({
            description:
              ' If this flag is set, a name specified in the buildspec file overrides the artifact name. The name specified in a buildspec file is calculated at build time and uses the Shell Command Language. For example, you can append a date and time to your artifact name so that it is always unique. ',
          }),
      )
      .exactOptional(),
    encryptionDisabled: z
      .intersection(
        WrapperBooleanSchema,
        z
          .any()
          .meta({
            description:
              ' Information that tells you if encryption for build artifacts is disabled. ',
          }),
      )
      .exactOptional(),
    artifactIdentifier: z
      .intersection(
        StringSchema,
        z.any().meta({ description: ' An identifier for this artifact definition. ' }),
      )
      .exactOptional(),
    bucketOwnerAccess: BucketOwnerAccessSchema.exactOptional(),
  })
  .meta({ description: 'Information about build output artifacts.' })

export type BuildArtifacts = z.infer<typeof BuildArtifactsSchema>

export const BuildArtifactsListSchema = z.array(BuildArtifactsSchema).min(0).max(12)

export type BuildArtifactsList = z.infer<typeof BuildArtifactsListSchema>

export const CacheTypeSchema = z.enum(['NO_CACHE', 'S3', 'LOCAL'])

export type CacheType = z.infer<typeof CacheTypeSchema>

export const CacheModeSchema = z.enum([
  'LOCAL_DOCKER_LAYER_CACHE',
  'LOCAL_SOURCE_CACHE',
  'LOCAL_CUSTOM_CACHE',
])

export type CacheMode = z.infer<typeof CacheModeSchema>

export const ProjectCacheModesSchema = z.array(CacheModeSchema)

export type ProjectCacheModes = z.infer<typeof ProjectCacheModesSchema>

export const ProjectCacheSchema = z
  .object({
    type: z.intersection(
      CacheTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The type of cache used by the build project. Valid values include:</p> <ul> <li> <p> <code>NO_CACHE</code>: The build project does not use any cache.</p> </li> <li> <p> <code>S3</code>: The build project reads and writes from and to S3.</p> </li> <li> <p> <code>LOCAL</code>: The build project stores a cache locally on a build host that is only available to that build host.</p> </li> </ul>',
        }),
    ),
    location: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>Information about the cache location: </p> <ul> <li> <p> <code>NO_CACHE</code> or <code>LOCAL</code>: This value is ignored.</p> </li> <li> <p> <code>S3</code>: This is the S3 bucket name/prefix.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    modes: z
      .intersection(
        ProjectCacheModesSchema,
        z
          .any()
          .meta({
            description:
              '<p>An array of strings that specify the local cache modes. You can use one or more local cache modes at the same time. This is only used for <code>LOCAL</code> cache types.</p> <p>Possible values are:</p> <dl> <dt>LOCAL_SOURCE_CACHE</dt> <dd> <p>Caches Git metadata for primary and secondary sources. After the cache is created, subsequent builds pull only the change between commits. This mode is a good choice for projects with a clean working directory and a source that is a large Git repository. If you choose this option and your project does not use a Git repository (GitHub, GitHub Enterprise, or Bitbucket), the option is ignored. </p> </dd> <dt>LOCAL_DOCKER_LAYER_CACHE</dt> <dd> <p>Caches existing Docker layers. This mode is a good choice for projects that build or pull large Docker images. It can prevent the performance issues caused by pulling large Docker images down from the network. </p> <note> <ul> <li> <p>You can use a Docker layer cache in the Linux environment only. </p> </li> <li> <p>The <code>privileged</code> flag must be set so that your project has the required Docker permissions. </p> </li> <li> <p>You should consider the security implications before you use a Docker layer cache. </p> </li> </ul> </note> </dd> <dt>LOCAL_CUSTOM_CACHE</dt> <dd> <p>Caches directories you specify in the buildspec file. This mode is a good choice if your build scenario is not suited to one of the other three local cache modes. If you use a custom cache: </p> <ul> <li> <p>Only directories can be specified for caching. You cannot specify individual files. </p> </li> <li> <p>Symlinks are used to reference cached directories. </p> </li> <li> <p>Cached directories are linked to your build before it downloads its project sources. Cached items are overridden if a source item has the same name. Directories are specified using cache paths in the buildspec file. </p> </li> </ul> </dd> </dl>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about the cache for the build project.' })

export type ProjectCache = z.infer<typeof ProjectCacheSchema>

export const EnvironmentTypeSchema = z.enum([
  'WINDOWS_CONTAINER',
  'LINUX_CONTAINER',
  'LINUX_GPU_CONTAINER',
  'ARM_CONTAINER',
  'WINDOWS_SERVER_2019_CONTAINER',
])

export type EnvironmentType = z.infer<typeof EnvironmentTypeSchema>

export const ComputeTypeSchema = z.enum([
  'BUILD_GENERAL1_SMALL',
  'BUILD_GENERAL1_MEDIUM',
  'BUILD_GENERAL1_LARGE',
  'BUILD_GENERAL1_2XLARGE',
])

export type ComputeType = z.infer<typeof ComputeTypeSchema>

export const EnvironmentVariableTypeSchema = z.enum([
  'PLAINTEXT',
  'PARAMETER_STORE',
  'SECRETS_MANAGER',
])

export type EnvironmentVariableType = z.infer<typeof EnvironmentVariableTypeSchema>

export const EnvironmentVariableSchema = z
  .object({
    name: z.intersection(
      NonEmptyStringSchema,
      z.any().meta({ description: 'The name or key of the environment variable.' }),
    ),
    value: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The value of the environment variable.</p> <important> <p>We strongly discourage the use of <code>PLAINTEXT</code> environment variables to store sensitive values, especially Amazon Web Services secret key IDs and secret access keys. <code>PLAINTEXT</code> environment variables can be displayed in plain text using the CodeBuild console and the CLI. For sensitive values, we recommend you use an environment variable of type <code>PARAMETER_STORE</code> or <code>SECRETS_MANAGER</code>. </p> </important>',
        }),
    ),
    type: z
      .intersection(
        EnvironmentVariableTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The type of environment variable. Valid values include:</p> <ul> <li> <p> <code>PARAMETER_STORE</code>: An environment variable stored in Systems Manager Parameter Store. To learn how to specify a parameter store environment variable, see <a href="https://docs.aws.amazon.com/codebuild/latest/userguide/build-spec-ref.html#build-spec.env.parameter-store">env/parameter-store</a> in the <i>CodeBuild User Guide</i>.</p> </li> <li> <p> <code>PLAINTEXT</code>: An environment variable in plain text format. This is the default value.</p> </li> <li> <p> <code>SECRETS_MANAGER</code>: An environment variable stored in Secrets Manager. To learn how to specify a secrets manager environment variable, see <a href="https://docs.aws.amazon.com/codebuild/latest/userguide/build-spec-ref.html#build-spec.env.secrets-manager">env/secrets-manager</a> in the <i>CodeBuild User Guide</i>.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Information about an environment variable for a build project or a build.',
  })

export type EnvironmentVariable = z.infer<typeof EnvironmentVariableSchema>

export const EnvironmentVariablesSchema = z.array(EnvironmentVariableSchema)

export type EnvironmentVariables = z.infer<typeof EnvironmentVariablesSchema>

export const CredentialProviderTypeSchema = z.literal('SECRETS_MANAGER')

export type CredentialProviderType = z.infer<typeof CredentialProviderTypeSchema>

export const RegistryCredentialSchema = z
  .object({
    credential: z.intersection(
      NonEmptyStringSchema,
      z
        .any()
        .meta({
          description:
            '<p> The Amazon Resource Name (ARN) or name of credentials created using Secrets Manager. </p> <note> <p> The <code>credential</code> can use the name of the credentials only if they exist in your current Amazon Web Services Region. </p> </note>',
        }),
    ),
    credentialProvider: z.intersection(
      CredentialProviderTypeSchema,
      z
        .any()
        .meta({
          description:
            ' The service that created the credentials to access a private Docker registry. The valid value, SECRETS_MANAGER, is for Secrets Manager. ',
        }),
    ),
  })
  .meta({
    description:
      '<p> Information about credentials that provide access to a private Docker registry. When this is set: </p> <ul> <li> <p> <code>imagePullCredentialsType</code> must be set to <code>SERVICE_ROLE</code>. </p> </li> <li> <p> images cannot be curated or an Amazon ECR image.</p> </li> </ul> <p> For more information, see <a href="https://docs.aws.amazon.com/codebuild/latest/userguide/sample-private-registry.html">Private Registry with Secrets Manager Sample for CodeBuild</a>. </p>',
  })

export type RegistryCredential = z.infer<typeof RegistryCredentialSchema>

export const ImagePullCredentialsTypeSchema = z.enum(['CODEBUILD', 'SERVICE_ROLE'])

export type ImagePullCredentialsType = z.infer<typeof ImagePullCredentialsTypeSchema>

export const ProjectEnvironmentSchema = z
  .object({
    type: z.intersection(
      EnvironmentTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The type of build environment to use for related builds.</p> <ul> <li> <p>The environment type <code>ARM_CONTAINER</code> is available only in regions US East (N. Virginia), US East (Ohio), US West (Oregon), EU (Ireland), Asia Pacific (Mumbai), Asia Pacific (Tokyo), Asia Pacific (Sydney), and EU (Frankfurt).</p> </li> <li> <p>The environment type <code>LINUX_CONTAINER</code> with compute type <code>build.general1.2xlarge</code> is available only in regions US East (N. Virginia), US East (Ohio), US West (Oregon), Canada (Central), EU (Ireland), EU (London), EU (Frankfurt), Asia Pacific (Tokyo), Asia Pacific (Seoul), Asia Pacific (Singapore), Asia Pacific (Sydney), China (Beijing), and China (Ningxia).</p> </li> <li> <p>The environment type <code>LINUX_GPU_CONTAINER</code> is available only in regions US East (N. Virginia), US East (Ohio), US West (Oregon), Canada (Central), EU (Ireland), EU (London), EU (Frankfurt), Asia Pacific (Tokyo), Asia Pacific (Seoul), Asia Pacific (Singapore), Asia Pacific (Sydney) , China (Beijing), and China (Ningxia).</p> </li> </ul> <ul> <li> <p>The environment types <code>WINDOWS_CONTAINER</code> and <code>WINDOWS_SERVER_2019_CONTAINER</code> are available only in regions US East (N. Virginia), US East (Ohio), US West (Oregon), and EU (Ireland).</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/codebuild/latest/userguide/build-env-ref-compute-types.html">Build environment compute types</a> in the <i>CodeBuild user guide</i>.</p>',
        }),
    ),
    image: z.intersection(
      NonEmptyStringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The image tag or image digest that identifies the Docker image to use for this build project. Use the following formats:</p> <ul> <li> <p>For an image tag: <code>&lt;registry&gt;/&lt;repository&gt;:&lt;tag&gt;</code>. For example, in the Docker repository that CodeBuild uses to manage its Docker images, this would be <code>aws/codebuild/standard:4.0</code>. </p> </li> <li> <p>For an image digest: <code>&lt;registry&gt;/&lt;repository&gt;@&lt;digest&gt;</code>. For example, to specify an image with the digest "sha256:cbbf2f9a99b47fc460d422812b6a5adff7dfee951d8fa2e4a98caa0382cfbdbf," use <code>&lt;registry&gt;/&lt;repository&gt;@sha256:cbbf2f9a99b47fc460d422812b6a5adff7dfee951d8fa2e4a98caa0382cfbdbf</code>.</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/codebuild/latest/userguide/build-env-ref-available.html">Docker images provided by CodeBuild</a> in the <i>CodeBuild user guide</i>.</p>',
        }),
    ),
    computeType: z.intersection(
      ComputeTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>Information about the compute resources the build project uses. Available values include:</p> <ul> <li> <p> <code>BUILD_GENERAL1_SMALL</code>: Use up to 3 GB memory and 2 vCPUs for builds.</p> </li> <li> <p> <code>BUILD_GENERAL1_MEDIUM</code>: Use up to 7 GB memory and 4 vCPUs for builds.</p> </li> <li> <p> <code>BUILD_GENERAL1_LARGE</code>: Use up to 16 GB memory and 8 vCPUs for builds, depending on your environment type.</p> </li> <li> <p> <code>BUILD_GENERAL1_2XLARGE</code>: Use up to 145 GB memory, 72 vCPUs, and 824 GB of SSD storage for builds. This compute type supports Docker images up to 100 GB uncompressed.</p> </li> </ul> <p> If you use <code>BUILD_GENERAL1_LARGE</code>: </p> <ul> <li> <p> For environment type <code>LINUX_CONTAINER</code>, you can use up to 15 GB memory and 8 vCPUs for builds. </p> </li> <li> <p> For environment type <code>LINUX_GPU_CONTAINER</code>, you can use up to 255 GB memory, 32 vCPUs, and 4 NVIDIA Tesla V100 GPUs for builds.</p> </li> <li> <p> For environment type <code>ARM_CONTAINER</code>, you can use up to 16 GB memory and 8 vCPUs on ARM-based processors for builds.</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/codebuild/latest/userguide/build-env-ref-compute-types.html">Build Environment Compute Types</a> in the <i>CodeBuild User Guide.</i> </p>',
        }),
    ),
    environmentVariables: z
      .intersection(
        EnvironmentVariablesSchema,
        z
          .any()
          .meta({
            description:
              'A set of environment variables to make available to builds for this build project.',
          }),
      )
      .exactOptional(),
    privilegedMode: z
      .intersection(
        WrapperBooleanSchema,
        z
          .any()
          .meta({
            description:
              '<p>Enables running the Docker daemon inside a Docker container. Set to true only if the build project is used to build Docker images. Otherwise, a build that attempts to interact with the Docker daemon fails. The default setting is <code>false</code>.</p> <p>You can initialize the Docker daemon during the install phase of your build by adding one of the following sets of commands to the install phase of your buildspec file:</p> <p>If the operating system\'s base image is Ubuntu Linux:</p> <p> <code>- nohup /usr/local/bin/dockerd --host=unix:///var/run/docker.sock --host=tcp://0.0.0.0:2375 --storage-driver=overlay&amp;</code> </p> <p> <code>- timeout 15 sh -c "until docker info; do echo .; sleep 1; done"</code> </p> <p>If the operating system\'s base image is Alpine Linux and the previous command does not work, add the <code>-t</code> argument to <code>timeout</code>:</p> <p> <code>- nohup /usr/local/bin/dockerd --host=unix:///var/run/docker.sock --host=tcp://0.0.0.0:2375 --storage-driver=overlay&amp;</code> </p> <p> <code>- timeout -t 15 sh -c "until docker info; do echo .; sleep 1; done"</code> </p>',
          }),
      )
      .exactOptional(),
    certificate: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The ARN of the Amazon S3 bucket, path prefix, and object key that contains the PEM-encoded certificate for the build project. For more information, see <a href="https://docs.aws.amazon.com/codebuild/latest/userguide/create-project-cli.html#cli.environment.certificate">certificate</a> in the <i>CodeBuild User Guide</i>.',
          }),
      )
      .exactOptional(),
    registryCredential: z
      .intersection(
        RegistryCredentialSchema,
        z.any().meta({ description: ' The credentials for access to a private registry.' }),
      )
      .exactOptional(),
    imagePullCredentialsType: z
      .intersection(
        ImagePullCredentialsTypeSchema,
        z
          .any()
          .meta({
            description:
              "<p> The type of credentials CodeBuild uses to pull images in your build. There are two valid values: </p> <ul> <li> <p> <code>CODEBUILD</code> specifies that CodeBuild uses its own credentials. This requires that you modify your ECR repository policy to trust CodeBuild service principal. </p> </li> <li> <p> <code>SERVICE_ROLE</code> specifies that CodeBuild uses your build project's service role. </p> </li> </ul> <p> When you use a cross-account or private registry image, you must use SERVICE_ROLE credentials. When you use an CodeBuild curated image, you must use CODEBUILD credentials. </p>",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about the build environment of the build project.' })

export type ProjectEnvironment = z.infer<typeof ProjectEnvironmentSchema>

export const LogsConfigStatusTypeSchema = z.enum(['ENABLED', 'DISABLED'])

export type LogsConfigStatusType = z.infer<typeof LogsConfigStatusTypeSchema>

export const CloudWatchLogsConfigSchema = z
  .object({
    status: z.intersection(
      LogsConfigStatusTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The current status of the logs in CloudWatch Logs for a build project. Valid values are:</p> <ul> <li> <p> <code>ENABLED</code>: CloudWatch Logs are enabled for this build project.</p> </li> <li> <p> <code>DISABLED</code>: CloudWatch Logs are not enabled for this build project.</p> </li> </ul>',
        }),
    ),
    groupName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              ' The group name of the logs in CloudWatch Logs. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/Working-with-log-groups-and-streams.html">Working with Log Groups and Log Streams</a>. ',
          }),
      )
      .exactOptional(),
    streamName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              ' The prefix of the stream name of the CloudWatch Logs. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/Working-with-log-groups-and-streams.html">Working with Log Groups and Log Streams</a>. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: ' Information about CloudWatch Logs for a build project. ' })

export type CloudWatchLogsConfig = z.infer<typeof CloudWatchLogsConfigSchema>

export const S3LogsConfigSchema = z
  .object({
    status: z.intersection(
      LogsConfigStatusTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The current status of the S3 build logs. Valid values are:</p> <ul> <li> <p> <code>ENABLED</code>: S3 build logs are enabled for this build project.</p> </li> <li> <p> <code>DISABLED</code>: S3 build logs are not enabled for this build project.</p> </li> </ul>',
        }),
    ),
    location: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              ' The ARN of an S3 bucket and the path prefix for S3 logs. If your Amazon S3 bucket name is <code>my-bucket</code>, and your path prefix is <code>build-log</code>, then acceptable formats are <code>my-bucket/build-log</code> or <code>arn:aws:s3:::my-bucket/build-log</code>. ',
          }),
      )
      .exactOptional(),
    encryptionDisabled: z
      .intersection(
        WrapperBooleanSchema,
        z
          .any()
          .meta({
            description:
              ' Set to true if you do not want your S3 build log output encrypted. By default S3 build logs are encrypted. ',
          }),
      )
      .exactOptional(),
    bucketOwnerAccess: BucketOwnerAccessSchema.exactOptional(),
  })
  .meta({ description: ' Information about S3 logs for a build project. ' })

export type S3LogsConfig = z.infer<typeof S3LogsConfigSchema>

export const LogsConfigSchema = z
  .object({
    cloudWatchLogs: z
      .intersection(
        CloudWatchLogsConfigSchema,
        z
          .any()
          .meta({
            description:
              ' Information about CloudWatch Logs for a build project. CloudWatch Logs are enabled by default. ',
          }),
      )
      .exactOptional(),
    s3Logs: z
      .intersection(
        S3LogsConfigSchema,
        z
          .any()
          .meta({
            description:
              ' Information about logs built to an S3 bucket for a build project. S3 logs are not enabled by default. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' Information about logs for a build project. These can be logs in CloudWatch Logs, built in a specified S3 bucket, or both. ',
  })

export type LogsConfig = z.infer<typeof LogsConfigSchema>

export const WrapperIntSchema = z.int()

export type WrapperInt = z.infer<typeof WrapperIntSchema>

export const BooleanSchema = z.boolean()

export type Boolean = z.infer<typeof BooleanSchema>

export const SubnetsSchema = z.array(NonEmptyStringSchema).max(16)

export type Subnets = z.infer<typeof SubnetsSchema>

export const SecurityGroupIdsSchema = z.array(NonEmptyStringSchema).max(5)

export type SecurityGroupIds = z.infer<typeof SecurityGroupIdsSchema>

export const VpcConfigSchema = z
  .object({
    vpcId: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The ID of the Amazon VPC.' }),
      )
      .exactOptional(),
    subnets: z
      .intersection(
        SubnetsSchema,
        z.any().meta({ description: 'A list of one or more subnet IDs in your Amazon VPC.' }),
      )
      .exactOptional(),
    securityGroupIds: z
      .intersection(
        SecurityGroupIdsSchema,
        z
          .any()
          .meta({ description: 'A list of one or more security groups IDs in your Amazon VPC.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about the VPC configuration that CodeBuild accesses.' })

export type VpcConfig = z.infer<typeof VpcConfigSchema>

export const FileSystemTypeSchema = z.literal('EFS')

export type FileSystemType = z.infer<typeof FileSystemTypeSchema>

export const ProjectFileSystemLocationSchema = z
  .object({
    type: z
      .intersection(
        FileSystemTypeSchema,
        z
          .any()
          .meta({
            description:
              ' The type of the file system. The one supported type is <code>EFS</code>. ',
          }),
      )
      .exactOptional(),
    location: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>A string that specifies the location of the file system created by Amazon EFS. Its format is <code>efs-dns-name:/directory-path</code>. You can find the DNS name of file system when you view it in the Amazon EFS console. The directory path is a path to a directory in the file system that CodeBuild mounts. For example, if the DNS name of a file system is <code>fs-abcd1234.efs.us-west-2.amazonaws.com</code>, and its mount directory is <code>my-efs-mount-directory</code>, then the <code>location</code> is <code>fs-abcd1234.efs.us-west-2.amazonaws.com:/my-efs-mount-directory</code>. </p> <p>The directory path in the format <code>efs-dns-name:/directory-path</code> is optional. If you do not specify a directory path, the location is only the DNS name and CodeBuild mounts the entire file system. </p>',
          }),
      )
      .exactOptional(),
    mountPoint: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The location in the container where you mount the file system. ' }),
      )
      .exactOptional(),
    identifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The name used to access a file system created by Amazon EFS. CodeBuild creates an environment variable by appending the <code>identifier</code> in all capital letters to <code>CODEBUILD_</code>. For example, if you specify <code>my_efs</code> for <code>identifier</code>, a new environment variable is create named <code>CODEBUILD_MY_EFS</code>. </p> <p> The <code>identifier</code> is used to mount your file system. </p>',
          }),
      )
      .exactOptional(),
    mountOptions: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              ' The mount options for a file system created by Amazon EFS. The default mount options used by CodeBuild are <code>nfsvers=4.1,rsize=1048576,wsize=1048576,hard,timeo=600,retrans=2</code>. For more information, see <a href="https://docs.aws.amazon.com/efs/latest/ug/mounting-fs-nfs-mount-settings.html">Recommended NFS Mount Options</a>. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' Information about a file system created by Amazon Elastic File System (EFS). For more information, see <a href="https://docs.aws.amazon.com/efs/latest/ug/whatisefs.html">What Is Amazon Elastic File System?</a> ',
  })

export type ProjectFileSystemLocation = z.infer<typeof ProjectFileSystemLocationSchema>

export const ProjectFileSystemLocationsSchema = z.array(ProjectFileSystemLocationSchema)

export type ProjectFileSystemLocations = z.infer<typeof ProjectFileSystemLocationsSchema>

export const ComputeTypesAllowedSchema = z.array(NonEmptyStringSchema)

export type ComputeTypesAllowed = z.infer<typeof ComputeTypesAllowedSchema>

export const BatchRestrictionsSchema = z
  .object({
    maximumBuildsAllowed: z
      .intersection(
        WrapperIntSchema,
        z.any().meta({ description: 'Specifies the maximum number of builds allowed.' }),
      )
      .exactOptional(),
    computeTypesAllowed: z
      .intersection(
        ComputeTypesAllowedSchema,
        z
          .any()
          .meta({
            description:
              'An array of strings that specify the compute types that are allowed for the batch build. See <a href="https://docs.aws.amazon.com/codebuild/latest/userguide/build-env-ref-compute-types.html">Build environment compute types</a> in the <i>CodeBuild User Guide</i> for these values. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies restrictions for the batch build.' })

export type BatchRestrictions = z.infer<typeof BatchRestrictionsSchema>

export const BatchReportModeTypeSchema = z.enum([
  'REPORT_INDIVIDUAL_BUILDS',
  'REPORT_AGGREGATED_BATCH',
])

export type BatchReportModeType = z.infer<typeof BatchReportModeTypeSchema>

export const ProjectBuildBatchConfigSchema = z
  .object({
    serviceRole: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({ description: 'Specifies the service role ARN for the batch build project.' }),
      )
      .exactOptional(),
    combineArtifacts: z
      .intersection(
        WrapperBooleanSchema,
        z
          .any()
          .meta({
            description:
              'Specifies if the build artifacts for the batch build should be combined into a single artifact location.',
          }),
      )
      .exactOptional(),
    restrictions: z
      .intersection(
        BatchRestrictionsSchema,
        z
          .any()
          .meta({
            description:
              'A <code>BatchRestrictions</code> object that specifies the restrictions for the batch build.',
          }),
      )
      .exactOptional(),
    timeoutInMins: z
      .intersection(
        WrapperIntSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the maximum amount of time, in minutes, that the batch build must be completed in.',
          }),
      )
      .exactOptional(),
    batchReportMode: z
      .intersection(
        BatchReportModeTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies how build status reports are sent to the source provider for the batch build. This property is only used when the source provider for your project is Bitbucket, GitHub, or GitHub Enterprise, and your project is configured to report build statuses to the source provider.</p> <dl> <dt>REPORT_AGGREGATED_BATCH</dt> <dd> <p>(Default) Aggregate all of the build statuses into a single status report.</p> </dd> <dt>REPORT_INDIVIDUAL_BUILDS</dt> <dd> <p>Send a separate status report for each individual build.</p> </dd> </dl>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains configuration information about a batch build project.' })

export type ProjectBuildBatchConfig = z.infer<typeof ProjectBuildBatchConfigSchema>

export const IdentifiersSchema = z.array(NonEmptyStringSchema)

export type Identifiers = z.infer<typeof IdentifiersSchema>

export const ArtifactsTypeSchema = z.enum(['CODEPIPELINE', 'S3', 'NO_ARTIFACTS'])

export type ArtifactsType = z.infer<typeof ArtifactsTypeSchema>

export const ResolvedArtifactSchema = z
  .object({
    type: z
      .intersection(
        ArtifactsTypeSchema,
        z.any().meta({ description: 'Specifies the type of artifact.' }),
      )
      .exactOptional(),
    location: z
      .intersection(StringSchema, z.any().meta({ description: 'The location of the artifact.' }))
      .exactOptional(),
    identifier: z
      .intersection(StringSchema, z.any().meta({ description: 'The identifier of the artifact.' }))
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a resolved build artifact. A resolved artifact is an artifact that is built and deployed to the destination, such as Amazon S3.',
  })

export type ResolvedArtifact = z.infer<typeof ResolvedArtifactSchema>

export const ResolvedSecondaryArtifactsSchema = z.array(ResolvedArtifactSchema)

export type ResolvedSecondaryArtifacts = z.infer<typeof ResolvedSecondaryArtifactsSchema>

export const BuildSummarySchema = z
  .object({
    arn: z
      .intersection(StringSchema, z.any().meta({ description: 'The batch build ARN.' }))
      .exactOptional(),
    requestedOn: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'When the build was started, expressed in Unix time format.' }),
      )
      .exactOptional(),
    buildStatus: z
      .intersection(
        StatusTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The status of the build group.</p> <dl> <dt>FAILED</dt> <dd> <p>The build group failed.</p> </dd> <dt>FAULT</dt> <dd> <p>The build group faulted.</p> </dd> <dt>IN_PROGRESS</dt> <dd> <p>The build group is still in progress.</p> </dd> <dt>STOPPED</dt> <dd> <p>The build group stopped.</p> </dd> <dt>SUCCEEDED</dt> <dd> <p>The build group succeeded.</p> </dd> <dt>TIMED_OUT</dt> <dd> <p>The build group timed out.</p> </dd> </dl>',
          }),
      )
      .exactOptional(),
    primaryArtifact: z
      .intersection(
        ResolvedArtifactSchema,
        z
          .any()
          .meta({
            description:
              'A <code>ResolvedArtifact</code> object that represents the primary build artifacts for the build group.',
          }),
      )
      .exactOptional(),
    secondaryArtifacts: z
      .intersection(
        ResolvedSecondaryArtifactsSchema,
        z
          .any()
          .meta({
            description:
              'An array of <code>ResolvedArtifact</code> objects that represents the secondary build artifacts for the build group.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains summary information about a batch build group.' })

export type BuildSummary = z.infer<typeof BuildSummarySchema>

export const BuildSummariesSchema = z.array(BuildSummarySchema)

export type BuildSummaries = z.infer<typeof BuildSummariesSchema>

export const BuildGroupSchema = z
  .object({
    identifier: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Contains the identifier of the build group.' }),
      )
      .exactOptional(),
    dependsOn: z
      .intersection(
        IdentifiersSchema,
        z
          .any()
          .meta({
            description:
              'An array of strings that contain the identifiers of the build groups that this build group depends on.',
          }),
      )
      .exactOptional(),
    ignoreFailure: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Specifies if failures in this build group can be ignored.' }),
      )
      .exactOptional(),
    currentBuildSummary: z
      .intersection(
        BuildSummarySchema,
        z
          .any()
          .meta({
            description:
              'A <code>BuildSummary</code> object that contains a summary of the current build group.',
          }),
      )
      .exactOptional(),
    priorBuildSummaryList: z
      .intersection(
        BuildSummariesSchema,
        z
          .any()
          .meta({
            description:
              'An array of <code>BuildSummary</code> objects that contain summaries of previous build groups.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains information about a batch build build group. Build groups are used to combine builds that can run in parallel, while still being able to set dependencies on other build groups.',
  })

export type BuildGroup = z.infer<typeof BuildGroupSchema>

export const BuildGroupsSchema = z.array(BuildGroupSchema)

export type BuildGroups = z.infer<typeof BuildGroupsSchema>

export const BuildBatchSchema = z
  .object({
    id: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The identifier of the batch build.' }),
      )
      .exactOptional(),
    arn: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The ARN of the batch build.' }),
      )
      .exactOptional(),
    startTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date and time that the batch build started.' }),
      )
      .exactOptional(),
    endTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date and time that the batch build ended.' }),
      )
      .exactOptional(),
    currentPhase: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The current phase of the batch build.' }),
      )
      .exactOptional(),
    buildBatchStatus: z
      .intersection(
        StatusTypeSchema,
        z.any().meta({ description: 'The status of the batch build.' }),
      )
      .exactOptional(),
    sourceVersion: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({ description: 'The identifier of the version of the source code to be built.' }),
      )
      .exactOptional(),
    resolvedSourceVersion: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description:
              "<p>The identifier of the resolved version of this batch build's source code.</p> <ul> <li> <p>For CodeCommit, GitHub, GitHub Enterprise, and BitBucket, the commit ID.</p> </li> <li> <p>For CodePipeline, the source revision provided by CodePipeline.</p> </li> <li> <p>For Amazon S3, this does not apply.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    projectName: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The name of the batch build project.' }),
      )
      .exactOptional(),
    phases: z
      .intersection(
        BuildBatchPhasesSchema,
        z
          .any()
          .meta({
            description:
              'An array of <code>BuildBatchPhase</code> objects the specify the phases of the batch build.',
          }),
      )
      .exactOptional(),
    source: ProjectSourceSchema.exactOptional(),
    secondarySources: z
      .intersection(
        ProjectSourcesSchema,
        z
          .any()
          .meta({
            description:
              'An array of <code>ProjectSource</code> objects that define the sources for the batch build.',
          }),
      )
      .exactOptional(),
    secondarySourceVersions: z
      .intersection(
        ProjectSecondarySourceVersionsSchema,
        z
          .any()
          .meta({
            description:
              "<p>An array of <code>ProjectSourceVersion</code> objects. Each <code>ProjectSourceVersion</code> must be one of: </p> <ul> <li> <p>For CodeCommit: the commit ID, branch, or Git tag to use.</p> </li> <li> <p>For GitHub: the commit ID, pull request ID, branch name, or tag name that corresponds to the version of the source code you want to build. If a pull request ID is specified, it must use the format <code>pr/pull-request-ID</code> (for example, <code>pr/25</code>). If a branch name is specified, the branch's HEAD commit ID is used. If not specified, the default branch's HEAD commit ID is used.</p> </li> <li> <p>For Bitbucket: the commit ID, branch name, or tag name that corresponds to the version of the source code you want to build. If a branch name is specified, the branch's HEAD commit ID is used. If not specified, the default branch's HEAD commit ID is used.</p> </li> <li> <p>For Amazon S3: the version ID of the object that represents the build input ZIP file to use.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    artifacts: z
      .intersection(
        BuildArtifactsSchema,
        z
          .any()
          .meta({
            description:
              'A <code>BuildArtifacts</code> object the defines the build artifacts for this batch build.',
          }),
      )
      .exactOptional(),
    secondaryArtifacts: z
      .intersection(
        BuildArtifactsListSchema,
        z
          .any()
          .meta({
            description:
              'An array of <code>BuildArtifacts</code> objects the define the build artifacts for this batch build.',
          }),
      )
      .exactOptional(),
    cache: ProjectCacheSchema.exactOptional(),
    environment: ProjectEnvironmentSchema.exactOptional(),
    serviceRole: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The name of a service role used for builds in the batch.' }),
      )
      .exactOptional(),
    logConfig: LogsConfigSchema.exactOptional(),
    buildTimeoutInMinutes: z
      .intersection(
        WrapperIntSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the maximum amount of time, in minutes, that the build in a batch must be completed in.',
          }),
      )
      .exactOptional(),
    queuedTimeoutInMinutes: z
      .intersection(
        WrapperIntSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the amount of time, in minutes, that the batch build is allowed to be queued before it times out.',
          }),
      )
      .exactOptional(),
    complete: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Indicates if the batch build is complete.' }),
      )
      .exactOptional(),
    initiator: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>The entity that started the batch build. Valid values include:</p> <ul> <li> <p>If CodePipeline started the build, the pipeline's name (for example, <code>codepipeline/my-demo-pipeline</code>).</p> </li> <li> <p>If an IAM user started the build, the user's name.</p> </li> <li> <p>If the Jenkins plugin for CodeBuild started the build, the string <code>CodeBuild-Jenkins-Plugin</code>.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    vpcConfig: VpcConfigSchema.exactOptional(),
    encryptionKey: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description:
              "<p>The Key Management Service customer master key (CMK) to be used for encrypting the batch build output artifacts.</p> <note> <p>You can use a cross-account KMS key to encrypt the build output artifacts if your service role has permission to that key. </p> </note> <p>You can specify either the Amazon Resource Name (ARN) of the CMK or, if available, the CMK's alias (using the format <code>alias/&lt;alias-name&gt;</code>).</p>",
          }),
      )
      .exactOptional(),
    buildBatchNumber: z
      .intersection(
        WrapperLongSchema,
        z
          .any()
          .meta({
            description:
              'The number of the batch build. For each project, the <code>buildBatchNumber</code> of its first batch build is <code>1</code>. The <code>buildBatchNumber</code> of each subsequent batch build is incremented by <code>1</code>. If a batch build is deleted, the <code>buildBatchNumber</code> of other batch builds does not change.',
          }),
      )
      .exactOptional(),
    fileSystemLocations: z
      .intersection(
        ProjectFileSystemLocationsSchema,
        z
          .any()
          .meta({
            description:
              'An array of <code>ProjectFileSystemLocation</code> objects for the batch build project. A <code>ProjectFileSystemLocation</code> object specifies the <code>identifier</code>, <code>location</code>, <code>mountOptions</code>, <code>mountPoint</code>, and <code>type</code> of a file system created using Amazon Elastic File System. ',
          }),
      )
      .exactOptional(),
    buildBatchConfig: ProjectBuildBatchConfigSchema.exactOptional(),
    buildGroups: z
      .intersection(
        BuildGroupsSchema,
        z
          .any()
          .meta({
            description:
              'An array of <code>BuildGroup</code> objects that define the build groups for the batch build.',
          }),
      )
      .exactOptional(),
    debugSessionEnabled: z
      .intersection(
        WrapperBooleanSchema,
        z
          .any()
          .meta({
            description:
              'Specifies if session debugging is enabled for this batch build. For more information, see <a href="https://docs.aws.amazon.com/codebuild/latest/userguide/session-manager.html">Viewing a running build in Session Manager</a>. Batch session debugging is not supported for matrix batch builds.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about a batch build.' })

export type BuildBatch = z.infer<typeof BuildBatchSchema>

export const BuildBatchesSchema = z.array(BuildBatchSchema).min(0).max(100)

export type BuildBatches = z.infer<typeof BuildBatchesSchema>

export const BuildBatchIdsSchema = z.array(NonEmptyStringSchema).min(0).max(100)

export type BuildBatchIds = z.infer<typeof BuildBatchIdsSchema>

export const BatchGetBuildBatchesOutputSchema = z.object({
  buildBatches: z
    .intersection(
      BuildBatchesSchema,
      z
        .any()
        .meta({
          description:
            'An array of <code>BuildBatch</code> objects that represent the retrieved batch builds.',
        }),
    )
    .exactOptional(),
  buildBatchesNotFound: z
    .intersection(
      BuildBatchIdsSchema,
      z
        .any()
        .meta({
          description:
            'An array that contains the identifiers of any batch builds that are not found.',
        }),
    )
    .exactOptional(),
})

export type BatchGetBuildBatchesOutput = z.infer<typeof BatchGetBuildBatchesOutputSchema>

export const BatchGetBuildBatchesInputSchema = z.object({
  ids: z.intersection(
    BuildBatchIdsSchema,
    z
      .any()
      .meta({ description: 'An array that contains the batch build identifiers to retrieve.' }),
  ),
})

export type BatchGetBuildBatchesInput = z.infer<typeof BatchGetBuildBatchesInputSchema>

export const BuildPhaseTypeSchema = z.enum([
  'SUBMITTED',
  'QUEUED',
  'PROVISIONING',
  'DOWNLOAD_SOURCE',
  'INSTALL',
  'PRE_BUILD',
  'BUILD',
  'POST_BUILD',
  'UPLOAD_ARTIFACTS',
  'FINALIZING',
  'COMPLETED',
])

export type BuildPhaseType = z.infer<typeof BuildPhaseTypeSchema>

export const BuildPhaseSchema = z
  .object({
    phaseType: z
      .intersection(
        BuildPhaseTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The name of the build phase. Valid values include:</p> <dl> <dt>BUILD</dt> <dd> <p>Core build activities typically occur in this build phase.</p> </dd> <dt>COMPLETED</dt> <dd> <p>The build has been completed.</p> </dd> <dt>DOWNLOAD_SOURCE</dt> <dd> <p>Source code is being downloaded in this build phase.</p> </dd> <dt>FINALIZING</dt> <dd> <p>The build process is completing in this build phase.</p> </dd> <dt>INSTALL</dt> <dd> <p>Installation activities typically occur in this build phase.</p> </dd> <dt>POST_BUILD</dt> <dd> <p>Post-build activities typically occur in this build phase.</p> </dd> <dt>PRE_BUILD</dt> <dd> <p>Pre-build activities typically occur in this build phase.</p> </dd> <dt>PROVISIONING</dt> <dd> <p>The build environment is being set up.</p> </dd> <dt>QUEUED</dt> <dd> <p>The build has been submitted and is queued behind other submitted builds.</p> </dd> <dt>SUBMITTED</dt> <dd> <p>The build has been submitted.</p> </dd> <dt>UPLOAD_ARTIFACTS</dt> <dd> <p>Build output artifacts are being uploaded to the output location.</p> </dd> </dl>',
          }),
      )
      .exactOptional(),
    phaseStatus: z
      .intersection(
        StatusTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The current status of the build phase. Valid values include:</p> <dl> <dt>FAILED</dt> <dd> <p>The build phase failed.</p> </dd> <dt>FAULT</dt> <dd> <p>The build phase faulted.</p> </dd> <dt>IN_PROGRESS</dt> <dd> <p>The build phase is still in progress.</p> </dd> <dt>STOPPED</dt> <dd> <p>The build phase stopped.</p> </dd> <dt>SUCCEEDED</dt> <dd> <p>The build phase succeeded.</p> </dd> <dt>TIMED_OUT</dt> <dd> <p>The build phase timed out.</p> </dd> </dl>',
          }),
      )
      .exactOptional(),
    startTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({ description: 'When the build phase started, expressed in Unix time format.' }),
      )
      .exactOptional(),
    endTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'When the build phase ended, expressed in Unix time format.' }),
      )
      .exactOptional(),
    durationInSeconds: z
      .intersection(
        WrapperLongSchema,
        z
          .any()
          .meta({
            description:
              "How long, in seconds, between the starting and ending times of the build's phase.",
          }),
      )
      .exactOptional(),
    contexts: z
      .intersection(
        PhaseContextsSchema,
        z
          .any()
          .meta({
            description:
              'Additional information about a build phase, especially to help troubleshoot a failed build.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a stage for a build.' })

export type BuildPhase = z.infer<typeof BuildPhaseSchema>

export const BuildPhasesSchema = z.array(BuildPhaseSchema)

export type BuildPhases = z.infer<typeof BuildPhasesSchema>

export const LogsLocationSchema = z
  .object({
    groupName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the CloudWatch Logs group for the build logs.' }),
      )
      .exactOptional(),
    streamName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the CloudWatch Logs stream for the build logs.' }),
      )
      .exactOptional(),
    deepLink: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The URL to an individual build log in CloudWatch Logs.' }),
      )
      .exactOptional(),
    s3DeepLink: z
      .intersection(
        StringSchema,
        z.any().meta({ description: ' The URL to a build log in an S3 bucket. ' }),
      )
      .exactOptional(),
    cloudWatchLogsArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              ' The ARN of CloudWatch Logs for a build project. Its format is <code>arn:${Partition}:logs:${Region}:${Account}:log-group:${LogGroupName}:log-stream:${LogStreamName}</code>. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/list_amazoncloudwatchlogs.html#amazoncloudwatchlogs-resources-for-iam-policies">Resources Defined by CloudWatch Logs</a>. ',
          }),
      )
      .exactOptional(),
    s3LogsArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              ' The ARN of S3 logs for a build project. Its format is <code>arn:${Partition}:s3:::${BucketName}/${ObjectName}</code>. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/list_amazons3.html#amazons3-resources-for-iam-policies">Resources Defined by Amazon S3</a>. ',
          }),
      )
      .exactOptional(),
    cloudWatchLogs: z
      .intersection(
        CloudWatchLogsConfigSchema,
        z.any().meta({ description: ' Information about CloudWatch Logs for a build project. ' }),
      )
      .exactOptional(),
    s3Logs: z
      .intersection(
        S3LogsConfigSchema,
        z.any().meta({ description: ' Information about S3 logs for a build project. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about build logs in CloudWatch Logs.' })

export type LogsLocation = z.infer<typeof LogsLocationSchema>

export const NetworkInterfaceSchema = z
  .object({
    subnetId: z
      .intersection(NonEmptyStringSchema, z.any().meta({ description: 'The ID of the subnet.' }))
      .exactOptional(),
    networkInterfaceId: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The ID of the network interface.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a network interface.' })

export type NetworkInterface = z.infer<typeof NetworkInterfaceSchema>

export const ExportedEnvironmentVariableSchema = z
  .object({
    name: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The name of the exported environment variable.' }),
      )
      .exactOptional(),
    value: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The value assigned to the exported environment variable.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Contains information about an exported environment variable. </p> <p>Exported environment variables are used in conjunction with CodePipeline to export environment variables from the current build stage to subsequent stages in the pipeline. For more information, see <a href="https://docs.aws.amazon.com/codepipeline/latest/userguide/actions-variables.html">Working with variables</a> in the <i>CodePipeline User Guide</i>.</p> <note> <p> During a build, the value of a variable is available starting with the <code>install</code> phase. It can be updated between the start of the <code>install</code> phase and the end of the <code>post_build</code> phase. After the <code>post_build</code> phase ends, the value of exported variables cannot change.</p> </note>',
  })

export type ExportedEnvironmentVariable = z.infer<typeof ExportedEnvironmentVariableSchema>

export const ExportedEnvironmentVariablesSchema = z.array(ExportedEnvironmentVariableSchema)

export type ExportedEnvironmentVariables = z.infer<typeof ExportedEnvironmentVariablesSchema>

export const BuildReportArnsSchema = z.array(StringSchema)

export type BuildReportArns = z.infer<typeof BuildReportArnsSchema>

export const DebugSessionSchema = z
  .object({
    sessionEnabled: z
      .intersection(
        WrapperBooleanSchema,
        z.any().meta({ description: 'Specifies if session debugging is enabled for this build.' }),
      )
      .exactOptional(),
    sessionTarget: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description:
              'Contains the identifier of the Session Manager session used for the build. To work with the paused build, you open this session to examine, control, and resume the build.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains information about the debug session for a build. For more information, see <a href="https://docs.aws.amazon.com/codebuild/latest/userguide/session-manager.html">Viewing a running build in Session Manager</a>.',
  })

export type DebugSession = z.infer<typeof DebugSessionSchema>

export const BuildSchema = z
  .object({
    id: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The unique ID for the build.' }),
      )
      .exactOptional(),
    arn: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the build.' }),
      )
      .exactOptional(),
    buildNumber: z
      .intersection(
        WrapperLongSchema,
        z
          .any()
          .meta({
            description:
              'The number of the build. For each project, the <code>buildNumber</code> of its first build is <code>1</code>. The <code>buildNumber</code> of each subsequent build is incremented by <code>1</code>. If a build is deleted, the <code>buildNumber</code> of other builds does not change.',
          }),
      )
      .exactOptional(),
    startTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({ description: 'When the build process started, expressed in Unix time format.' }),
      )
      .exactOptional(),
    endTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({ description: 'When the build process ended, expressed in Unix time format.' }),
      )
      .exactOptional(),
    currentPhase: z
      .intersection(StringSchema, z.any().meta({ description: 'The current build phase.' }))
      .exactOptional(),
    buildStatus: z
      .intersection(
        StatusTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The current status of the build. Valid values include:</p> <ul> <li> <p> <code>FAILED</code>: The build failed.</p> </li> <li> <p> <code>FAULT</code>: The build faulted.</p> </li> <li> <p> <code>IN_PROGRESS</code>: The build is still in progress.</p> </li> <li> <p> <code>STOPPED</code>: The build stopped.</p> </li> <li> <p> <code>SUCCEEDED</code>: The build succeeded.</p> </li> <li> <p> <code>TIMED_OUT</code>: The build timed out.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    sourceVersion: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description:
              '<p>Any version identifier for the version of the source code to be built. If <code>sourceVersion</code> is specified at the project level, then this <code>sourceVersion</code> (at the build level) takes precedence. </p> <p> For more information, see <a href="https://docs.aws.amazon.com/codebuild/latest/userguide/sample-source-version.html">Source Version Sample with CodeBuild</a> in the <i>CodeBuild User Guide</i>. </p>',
          }),
      )
      .exactOptional(),
    resolvedSourceVersion: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description:
              "<p> An identifier for the version of this build's source code. </p> <ul> <li> <p> For CodeCommit, GitHub, GitHub Enterprise, and BitBucket, the commit ID. </p> </li> <li> <p> For CodePipeline, the source revision provided by CodePipeline. </p> </li> <li> <p> For Amazon S3, this does not apply. </p> </li> </ul>",
          }),
      )
      .exactOptional(),
    projectName: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The name of the CodeBuild project.' }),
      )
      .exactOptional(),
    phases: z
      .intersection(
        BuildPhasesSchema,
        z
          .any()
          .meta({
            description:
              'Information about all previous build phases that are complete and information about any current build phase that is not yet complete.',
          }),
      )
      .exactOptional(),
    source: z
      .intersection(
        ProjectSourceSchema,
        z.any().meta({ description: 'Information about the source code to be built.' }),
      )
      .exactOptional(),
    secondarySources: z
      .intersection(
        ProjectSourcesSchema,
        z.any().meta({ description: ' An array of <code>ProjectSource</code> objects. ' }),
      )
      .exactOptional(),
    secondarySourceVersions: z
      .intersection(
        ProjectSecondarySourceVersionsSchema,
        z
          .any()
          .meta({
            description:
              "<p> An array of <code>ProjectSourceVersion</code> objects. Each <code>ProjectSourceVersion</code> must be one of: </p> <ul> <li> <p>For CodeCommit: the commit ID, branch, or Git tag to use.</p> </li> <li> <p>For GitHub: the commit ID, pull request ID, branch name, or tag name that corresponds to the version of the source code you want to build. If a pull request ID is specified, it must use the format <code>pr/pull-request-ID</code> (for example, <code>pr/25</code>). If a branch name is specified, the branch's HEAD commit ID is used. If not specified, the default branch's HEAD commit ID is used.</p> </li> <li> <p>For Bitbucket: the commit ID, branch name, or tag name that corresponds to the version of the source code you want to build. If a branch name is specified, the branch's HEAD commit ID is used. If not specified, the default branch's HEAD commit ID is used.</p> </li> <li> <p>For Amazon S3: the version ID of the object that represents the build input ZIP file to use.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    artifacts: z
      .intersection(
        BuildArtifactsSchema,
        z.any().meta({ description: 'Information about the output artifacts for the build.' }),
      )
      .exactOptional(),
    secondaryArtifacts: z
      .intersection(
        BuildArtifactsListSchema,
        z.any().meta({ description: ' An array of <code>ProjectArtifacts</code> objects. ' }),
      )
      .exactOptional(),
    cache: z
      .intersection(
        ProjectCacheSchema,
        z.any().meta({ description: 'Information about the cache for the build.' }),
      )
      .exactOptional(),
    environment: z
      .intersection(
        ProjectEnvironmentSchema,
        z.any().meta({ description: 'Information about the build environment for this build.' }),
      )
      .exactOptional(),
    serviceRole: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The name of a service role used for this build.' }),
      )
      .exactOptional(),
    logs: z
      .intersection(
        LogsLocationSchema,
        z.any().meta({ description: "Information about the build's logs in CloudWatch Logs." }),
      )
      .exactOptional(),
    timeoutInMinutes: z
      .intersection(
        WrapperIntSchema,
        z
          .any()
          .meta({
            description:
              'How long, in minutes, for CodeBuild to wait before timing out this build if it does not get marked as completed.',
          }),
      )
      .exactOptional(),
    queuedTimeoutInMinutes: z
      .intersection(
        WrapperIntSchema,
        z
          .any()
          .meta({
            description:
              ' The number of minutes a build is allowed to be queued before it times out. ',
          }),
      )
      .exactOptional(),
    buildComplete: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: 'Whether the build is complete. True if complete; otherwise, false.',
          }),
      )
      .exactOptional(),
    initiator: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>The entity that started the build. Valid values include:</p> <ul> <li> <p>If CodePipeline started the build, the pipeline's name (for example, <code>codepipeline/my-demo-pipeline</code>).</p> </li> <li> <p>If an IAM user started the build, the user's name (for example, <code>MyUserName</code>).</p> </li> <li> <p>If the Jenkins plugin for CodeBuild started the build, the string <code>CodeBuild-Jenkins-Plugin</code>.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    vpcConfig: z
      .intersection(
        VpcConfigSchema,
        z
          .any()
          .meta({
            description:
              'If your CodeBuild project accesses resources in an Amazon VPC, you provide this parameter that identifies the VPC ID and the list of security group IDs and subnet IDs. The security groups and subnets must belong to the same VPC. You must provide at least one security group and one subnet ID.',
          }),
      )
      .exactOptional(),
    networkInterface: z
      .intersection(
        NetworkInterfaceSchema,
        z.any().meta({ description: 'Describes a network interface.' }),
      )
      .exactOptional(),
    encryptionKey: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description:
              "<p>The Key Management Service customer master key (CMK) to be used for encrypting the build output artifacts.</p> <note> <p> You can use a cross-account KMS key to encrypt the build output artifacts if your service role has permission to that key. </p> </note> <p>You can specify either the Amazon Resource Name (ARN) of the CMK or, if available, the CMK's alias (using the format <code>alias/&lt;alias-name&gt;</code>).</p>",
          }),
      )
      .exactOptional(),
    exportedEnvironmentVariables: z
      .intersection(
        ExportedEnvironmentVariablesSchema,
        z
          .any()
          .meta({
            description:
              '<p>A list of exported environment variables for this build.</p> <p>Exported environment variables are used in conjunction with CodePipeline to export environment variables from the current build stage to subsequent stages in the pipeline. For more information, see <a href="https://docs.aws.amazon.com/codepipeline/latest/userguide/actions-variables.html">Working with variables</a> in the <i>CodePipeline User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    reportArns: z
      .intersection(
        BuildReportArnsSchema,
        z
          .any()
          .meta({ description: " An array of the ARNs associated with this build's reports. " }),
      )
      .exactOptional(),
    fileSystemLocations: z
      .intersection(
        ProjectFileSystemLocationsSchema,
        z
          .any()
          .meta({
            description:
              ' An array of <code>ProjectFileSystemLocation</code> objects for a CodeBuild build project. A <code>ProjectFileSystemLocation</code> object specifies the <code>identifier</code>, <code>location</code>, <code>mountOptions</code>, <code>mountPoint</code>, and <code>type</code> of a file system created using Amazon Elastic File System. ',
          }),
      )
      .exactOptional(),
    debugSession: z
      .intersection(
        DebugSessionSchema,
        z
          .any()
          .meta({ description: 'Contains information about the debug session for this build.' }),
      )
      .exactOptional(),
    buildBatchArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The ARN of the batch build that this build is a member of, if applicable.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a build.' })

export type Build = z.infer<typeof BuildSchema>

export const BuildsSchema = z.array(BuildSchema)

export type Builds = z.infer<typeof BuildsSchema>

export const BatchGetBuildsOutputSchema = z.object({
  builds: z
    .intersection(
      BuildsSchema,
      z.any().meta({ description: 'Information about the requested builds.' }),
    )
    .exactOptional(),
  buildsNotFound: z
    .intersection(
      BuildIdsSchema,
      z.any().meta({ description: 'The IDs of builds for which information could not be found.' }),
    )
    .exactOptional(),
})

export type BatchGetBuildsOutput = z.infer<typeof BatchGetBuildsOutputSchema>

export const BatchGetBuildsInputSchema = z.object({
  ids: z.intersection(BuildIdsSchema, z.any().meta({ description: 'The IDs of the builds.' })),
})

export type BatchGetBuildsInput = z.infer<typeof BatchGetBuildsInputSchema>

export const ProjectNameSchema = z
  .string()
  .regex(/[A-Za-z0-9][A-Za-z0-9\-_]{1,254}/)
  .min(2)
  .max(255)

export type ProjectName = z.infer<typeof ProjectNameSchema>

export const ProjectDescriptionSchema = z.string().min(0).max(255)

export type ProjectDescription = z.infer<typeof ProjectDescriptionSchema>

export const ArtifactNamespaceSchema = z.enum(['NONE', 'BUILD_ID'])

export type ArtifactNamespace = z.infer<typeof ArtifactNamespaceSchema>

export const ArtifactPackagingSchema = z.enum(['NONE', 'ZIP'])

export type ArtifactPackaging = z.infer<typeof ArtifactPackagingSchema>

export const ProjectArtifactsSchema = z
  .object({
    type: z.intersection(
      ArtifactsTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The type of build output artifact. Valid values include:</p> <ul> <li> <p> <code>CODEPIPELINE</code>: The build project has build output generated through CodePipeline. </p> <note> <p>The <code>CODEPIPELINE</code> type is not supported for <code>secondaryArtifacts</code>.</p> </note> </li> <li> <p> <code>NO_ARTIFACTS</code>: The build project does not produce any build output.</p> </li> <li> <p> <code>S3</code>: The build project stores build output in Amazon S3.</p> </li> </ul>',
        }),
    ),
    location: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>Information about the build output artifact location:</p> <ul> <li> <p>If <code>type</code> is set to <code>CODEPIPELINE</code>, CodePipeline ignores this value if specified. This is because CodePipeline manages its build output locations instead of CodeBuild.</p> </li> <li> <p>If <code>type</code> is set to <code>NO_ARTIFACTS</code>, this value is ignored if specified, because no build output is produced.</p> </li> <li> <p>If <code>type</code> is set to <code>S3</code>, this is the name of the output bucket.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    path: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>Along with <code>namespaceType</code> and <code>name</code>, the pattern that CodeBuild uses to name and store the output artifact:</p> <ul> <li> <p>If <code>type</code> is set to <code>CODEPIPELINE</code>, CodePipeline ignores this value if specified. This is because CodePipeline manages its build output names instead of CodeBuild.</p> </li> <li> <p>If <code>type</code> is set to <code>NO_ARTIFACTS</code>, this value is ignored if specified, because no build output is produced.</p> </li> <li> <p>If <code>type</code> is set to <code>S3</code>, this is the path to the output artifact. If <code>path</code> is not specified, <code>path</code> is not used.</p> </li> </ul> <p>For example, if <code>path</code> is set to <code>MyArtifacts</code>, <code>namespaceType</code> is set to <code>NONE</code>, and <code>name</code> is set to <code>MyArtifact.zip</code>, the output artifact is stored in the output bucket at <code>MyArtifacts/MyArtifact.zip</code>.</p>',
          }),
      )
      .exactOptional(),
    namespaceType: z
      .intersection(
        ArtifactNamespaceSchema,
        z
          .any()
          .meta({
            description:
              '<p>Along with <code>path</code> and <code>name</code>, the pattern that CodeBuild uses to determine the name and location to store the output artifact:</p> <ul> <li> <p>If <code>type</code> is set to <code>CODEPIPELINE</code>, CodePipeline ignores this value if specified. This is because CodePipeline manages its build output names instead of CodeBuild.</p> </li> <li> <p>If <code>type</code> is set to <code>NO_ARTIFACTS</code>, this value is ignored if specified, because no build output is produced.</p> </li> <li> <p>If <code>type</code> is set to <code>S3</code>, valid values include:</p> <ul> <li> <p> <code>BUILD_ID</code>: Include the build ID in the location of the build output artifact.</p> </li> <li> <p> <code>NONE</code>: Do not include the build ID. This is the default if <code>namespaceType</code> is not specified.</p> </li> </ul> </li> </ul> <p>For example, if <code>path</code> is set to <code>MyArtifacts</code>, <code>namespaceType</code> is set to <code>BUILD_ID</code>, and <code>name</code> is set to <code>MyArtifact.zip</code>, the output artifact is stored in <code>MyArtifacts/&lt;build-ID&gt;/MyArtifact.zip</code>.</p>',
          }),
      )
      .exactOptional(),
    name: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>Along with <code>path</code> and <code>namespaceType</code>, the pattern that CodeBuild uses to name and store the output artifact:</p> <ul> <li> <p>If <code>type</code> is set to <code>CODEPIPELINE</code>, CodePipeline ignores this value if specified. This is because CodePipeline manages its build output names instead of CodeBuild.</p> </li> <li> <p>If <code>type</code> is set to <code>NO_ARTIFACTS</code>, this value is ignored if specified, because no build output is produced.</p> </li> <li> <p>If <code>type</code> is set to <code>S3</code>, this is the name of the output artifact object. If you set the name to be a forward slash ("/"), the artifact is stored in the root of the output bucket.</p> </li> </ul> <p>For example:</p> <ul> <li> <p> If <code>path</code> is set to <code>MyArtifacts</code>, <code>namespaceType</code> is set to <code>BUILD_ID</code>, and <code>name</code> is set to <code>MyArtifact.zip</code>, then the output artifact is stored in <code>MyArtifacts/&lt;build-ID&gt;/MyArtifact.zip</code>. </p> </li> <li> <p> If <code>path</code> is empty, <code>namespaceType</code> is set to <code>NONE</code>, and <code>name</code> is set to "<code>/</code>", the output artifact is stored in the root of the output bucket. </p> </li> <li> <p> If <code>path</code> is set to <code>MyArtifacts</code>, <code>namespaceType</code> is set to <code>BUILD_ID</code>, and <code>name</code> is set to "<code>/</code>", the output artifact is stored in <code>MyArtifacts/&lt;build-ID&gt;</code>. </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    packaging: z
      .intersection(
        ArtifactPackagingSchema,
        z
          .any()
          .meta({
            description:
              '<p>The type of build output artifact to create:</p> <ul> <li> <p>If <code>type</code> is set to <code>CODEPIPELINE</code>, CodePipeline ignores this value if specified. This is because CodePipeline manages its build output artifacts instead of CodeBuild.</p> </li> <li> <p>If <code>type</code> is set to <code>NO_ARTIFACTS</code>, this value is ignored if specified, because no build output is produced.</p> </li> <li> <p>If <code>type</code> is set to <code>S3</code>, valid values include:</p> <ul> <li> <p> <code>NONE</code>: CodeBuild creates in the output bucket a folder that contains the build output. This is the default if <code>packaging</code> is not specified.</p> </li> <li> <p> <code>ZIP</code>: CodeBuild creates in the output bucket a ZIP file that contains the build output.</p> </li> </ul> </li> </ul>',
          }),
      )
      .exactOptional(),
    overrideArtifactName: z
      .intersection(
        WrapperBooleanSchema,
        z
          .any()
          .meta({
            description:
              ' If this flag is set, a name specified in the buildspec file overrides the artifact name. The name specified in a buildspec file is calculated at build time and uses the Shell Command Language. For example, you can append a date and time to your artifact name so that it is always unique. ',
          }),
      )
      .exactOptional(),
    encryptionDisabled: z
      .intersection(
        WrapperBooleanSchema,
        z
          .any()
          .meta({
            description:
              ' Set to true if you do not want your output artifacts encrypted. This option is valid only if your artifacts type is Amazon S3. If this is set with another artifacts type, an invalidInputException is thrown. ',
          }),
      )
      .exactOptional(),
    artifactIdentifier: z
      .intersection(
        StringSchema,
        z.any().meta({ description: ' An identifier for this artifact definition. ' }),
      )
      .exactOptional(),
    bucketOwnerAccess: BucketOwnerAccessSchema.exactOptional(),
  })
  .meta({ description: 'Information about the build output artifacts for the build project.' })

export type ProjectArtifacts = z.infer<typeof ProjectArtifactsSchema>

export const ProjectArtifactsListSchema = z.array(ProjectArtifactsSchema).min(0).max(12)

export type ProjectArtifactsList = z.infer<typeof ProjectArtifactsListSchema>

export const TimeOutSchema = z.int().min(5).max(480)

export type TimeOut = z.infer<typeof TimeOutSchema>

export const KeyInputSchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=@+\-]*)$/u)
  .min(1)
  .max(127)

export type KeyInput = z.infer<typeof KeyInputSchema>

export const ValueInputSchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=@+\-]*)$/u)
  .min(0)
  .max(255)

export type ValueInput = z.infer<typeof ValueInputSchema>

export const TagSchema = z
  .object({
    key: z
      .intersection(KeyInputSchema, z.any().meta({ description: "The tag's key." }))
      .exactOptional(),
    value: z
      .intersection(ValueInputSchema, z.any().meta({ description: "The tag's value." }))
      .exactOptional(),
  })
  .meta({
    description:
      '<p>A tag, consisting of a key and a value.</p> <p>This tag is available for use by Amazon Web Services services that support tags in CodeBuild.</p>',
  })

export type Tag = z.infer<typeof TagSchema>

export const TagListSchema = z.array(TagSchema).min(0).max(50)

export type TagList = z.infer<typeof TagListSchema>

export const WebhookFilterTypeSchema = z.enum([
  'EVENT',
  'BASE_REF',
  'HEAD_REF',
  'ACTOR_ACCOUNT_ID',
  'FILE_PATH',
  'COMMIT_MESSAGE',
])

export type WebhookFilterType = z.infer<typeof WebhookFilterTypeSchema>

export const WebhookFilterSchema = z
  .object({
    type: z.intersection(
      WebhookFilterTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p> The type of webhook filter. There are six webhook filter types: <code>EVENT</code>, <code>ACTOR_ACCOUNT_ID</code>, <code>HEAD_REF</code>, <code>BASE_REF</code>, <code>FILE_PATH</code>, and <code>COMMIT_MESSAGE</code>. </p> <dl> <dt> EVENT </dt> <dd> <p> A webhook event triggers a build when the provided <code>pattern</code> matches one of five event types: <code>PUSH</code>, <code>PULL_REQUEST_CREATED</code>, <code>PULL_REQUEST_UPDATED</code>, <code>PULL_REQUEST_REOPENED</code>, and <code>PULL_REQUEST_MERGED</code>. The <code>EVENT</code> patterns are specified as a comma-separated string. For example, <code>PUSH, PULL_REQUEST_CREATED, PULL_REQUEST_UPDATED</code> filters all push, pull request created, and pull request updated events. </p> <note> <p> The <code>PULL_REQUEST_REOPENED</code> works with GitHub and GitHub Enterprise only. </p> </note> </dd> <dt> ACTOR_ACCOUNT_ID </dt> <dd> <p> A webhook event triggers a build when a GitHub, GitHub Enterprise, or Bitbucket account ID matches the regular expression <code>pattern</code>. </p> </dd> <dt> HEAD_REF </dt> <dd> <p> A webhook event triggers a build when the head reference matches the regular expression <code>pattern</code>. For example, <code>refs/heads/branch-name</code> and <code>refs/tags/tag-name</code>. </p> <p> Works with GitHub and GitHub Enterprise push, GitHub and GitHub Enterprise pull request, Bitbucket push, and Bitbucket pull request events. </p> </dd> <dt> BASE_REF </dt> <dd> <p> A webhook event triggers a build when the base reference matches the regular expression <code>pattern</code>. For example, <code>refs/heads/branch-name</code>. </p> <note> <p> Works with pull request events only. </p> </note> </dd> <dt> FILE_PATH </dt> <dd> <p> A webhook triggers a build when the path of a changed file matches the regular expression <code>pattern</code>. </p> <note> <p> Works with GitHub and Bitbucket events push and pull requests events. Also works with GitHub Enterprise push events, but does not work with GitHub Enterprise pull request events. </p> </note> </dd> <dt>COMMIT_MESSAGE</dt> <dd> <p>A webhook triggers a build when the head commit message matches the regular expression <code>pattern</code>.</p> <note> <p> Works with GitHub and Bitbucket events push and pull requests events. Also works with GitHub Enterprise push events, but does not work with GitHub Enterprise pull request events. </p> </note> </dd> </dl>',
        }),
    ),
    pattern: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p> For a <code>WebHookFilter</code> that uses <code>EVENT</code> type, a comma-separated string that specifies one or more events. For example, the webhook filter <code>PUSH, PULL_REQUEST_CREATED, PULL_REQUEST_UPDATED</code> allows all push, pull request created, and pull request updated events to trigger a build. </p> <p> For a <code>WebHookFilter</code> that uses any of the other filter types, a regular expression pattern. For example, a <code>WebHookFilter</code> that uses <code>HEAD_REF</code> for its <code>type</code> and the pattern <code>^refs/heads/</code> triggers a build when the head reference is a branch with a reference name <code>refs/heads/branch-name</code>. </p>',
        }),
    ),
    excludeMatchedPattern: z
      .intersection(
        WrapperBooleanSchema,
        z
          .any()
          .meta({
            description:
              ' Used to indicate that the <code>pattern</code> determines which webhook events do not trigger a build. If true, then a webhook event that does not match the <code>pattern</code> triggers a build. If false, then a webhook event that matches the <code>pattern</code> triggers a build. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: ' A filter used to determine which webhooks trigger a build. ' })

export type WebhookFilter = z.infer<typeof WebhookFilterSchema>

export const FilterGroupSchema = z.array(WebhookFilterSchema)

export type FilterGroup = z.infer<typeof FilterGroupSchema>

export const FilterGroupsSchema = z.array(FilterGroupSchema)

export type FilterGroups = z.infer<typeof FilterGroupsSchema>

export const WebhookBuildTypeSchema = z.enum(['BUILD', 'BUILD_BATCH'])

export type WebhookBuildType = z.infer<typeof WebhookBuildTypeSchema>

export const WebhookSchema = z
  .object({
    url: z
      .intersection(NonEmptyStringSchema, z.any().meta({ description: 'The URL to the webhook.' }))
      .exactOptional(),
    payloadUrl: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The CodeBuild endpoint where webhook events are sent.' }),
      )
      .exactOptional(),
    secret: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The secret token of the associated repository. </p> <note> <p>A Bitbucket webhook does not support <code>secret</code>. </p> </note>',
          }),
      )
      .exactOptional(),
    branchFilter: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>A regular expression used to determine which repository branches are built when a webhook is triggered. If the name of a branch matches the regular expression, then it is built. If <code>branchFilter</code> is empty, then all branches are built.</p> <note> <p>It is recommended that you use <code>filterGroups</code> instead of <code>branchFilter</code>. </p> </note>',
          }),
      )
      .exactOptional(),
    filterGroups: z
      .intersection(
        FilterGroupsSchema,
        z
          .any()
          .meta({
            description:
              '<p>An array of arrays of <code>WebhookFilter</code> objects used to determine which webhooks are triggered. At least one <code>WebhookFilter</code> in the array must specify <code>EVENT</code> as its <code>type</code>. </p> <p>For a build to be triggered, at least one filter group in the <code>filterGroups</code> array must pass. For a filter group to pass, each of its filters must pass. </p>',
          }),
      )
      .exactOptional(),
    buildType: z
      .intersection(
        WebhookBuildTypeSchema,
        z.any().meta({ description: 'Specifies the type of build this webhook will trigger.' }),
      )
      .exactOptional(),
    lastModifiedSecret: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              "A timestamp that indicates the last time a repository's secret token was modified. ",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information about a webhook that connects repository events to a build project in CodeBuild.',
  })

export type Webhook = z.infer<typeof WebhookSchema>

export const ProjectBadgeSchema = z
  .object({
    badgeEnabled: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              "Set this to true to generate a publicly accessible URL for your project's build badge.",
          }),
      )
      .exactOptional(),
    badgeRequestUrl: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The publicly-accessible URL through which you can access the build badge for your project. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about the build badge for the build project.' })

export type ProjectBadge = z.infer<typeof ProjectBadgeSchema>

export const ProjectVisibilityTypeSchema = z
  .enum(['PUBLIC_READ', 'PRIVATE'])
  .meta({
    description:
      "<p>Specifies the visibility of the project's builds. Possible values are:</p> <dl> <dt>PUBLIC_READ</dt> <dd> <p>The project builds are visible to the public.</p> </dd> <dt>PRIVATE</dt> <dd> <p>The project builds are not visible to the public.</p> </dd> </dl>",
  })

export type ProjectVisibilityType = z.infer<typeof ProjectVisibilityTypeSchema>

export const ProjectSchema = z
  .object({
    name: z
      .intersection(
        ProjectNameSchema,
        z.any().meta({ description: 'The name of the build project.' }),
      )
      .exactOptional(),
    arn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the build project.' }),
      )
      .exactOptional(),
    description: z
      .intersection(
        ProjectDescriptionSchema,
        z
          .any()
          .meta({ description: 'A description that makes the build project easy to identify.' }),
      )
      .exactOptional(),
    source: z
      .intersection(
        ProjectSourceSchema,
        z
          .any()
          .meta({
            description: 'Information about the build input source code for this build project.',
          }),
      )
      .exactOptional(),
    secondarySources: z
      .intersection(
        ProjectSourcesSchema,
        z.any().meta({ description: 'An array of <code>ProjectSource</code> objects. ' }),
      )
      .exactOptional(),
    sourceVersion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>A version of the build input to be built for this project. If not specified, the latest version is used. If specified, it must be one of:</p> <ul> <li> <p>For CodeCommit: the commit ID, branch, or Git tag to use.</p> </li> <li> <p>For GitHub: the commit ID, pull request ID, branch name, or tag name that corresponds to the version of the source code you want to build. If a pull request ID is specified, it must use the format <code>pr/pull-request-ID</code> (for example <code>pr/25</code>). If a branch name is specified, the branch's HEAD commit ID is used. If not specified, the default branch's HEAD commit ID is used.</p> </li> <li> <p>For Bitbucket: the commit ID, branch name, or tag name that corresponds to the version of the source code you want to build. If a branch name is specified, the branch's HEAD commit ID is used. If not specified, the default branch's HEAD commit ID is used.</p> </li> <li> <p>For Amazon S3: the version ID of the object that represents the build input ZIP file to use.</p> </li> </ul> <p>If <code>sourceVersion</code> is specified at the build level, then that version takes precedence over this <code>sourceVersion</code> (at the project level). </p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/codebuild/latest/userguide/sample-source-version.html\">Source Version Sample with CodeBuild</a> in the <i>CodeBuild User Guide</i>. </p>",
          }),
      )
      .exactOptional(),
    secondarySourceVersions: z
      .intersection(
        ProjectSecondarySourceVersionsSchema,
        z
          .any()
          .meta({
            description:
              'An array of <code>ProjectSourceVersion</code> objects. If <code>secondarySourceVersions</code> is specified at the build level, then they take over these <code>secondarySourceVersions</code> (at the project level). ',
          }),
      )
      .exactOptional(),
    artifacts: z
      .intersection(
        ProjectArtifactsSchema,
        z
          .any()
          .meta({
            description: 'Information about the build output artifacts for the build project.',
          }),
      )
      .exactOptional(),
    secondaryArtifacts: z
      .intersection(
        ProjectArtifactsListSchema,
        z.any().meta({ description: 'An array of <code>ProjectArtifacts</code> objects. ' }),
      )
      .exactOptional(),
    cache: z
      .intersection(
        ProjectCacheSchema,
        z.any().meta({ description: 'Information about the cache for the build project.' }),
      )
      .exactOptional(),
    environment: z
      .intersection(
        ProjectEnvironmentSchema,
        z
          .any()
          .meta({ description: 'Information about the build environment for this build project.' }),
      )
      .exactOptional(),
    serviceRole: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description:
              'The ARN of the IAM role that enables CodeBuild to interact with dependent Amazon Web Services services on behalf of the Amazon Web Services account.',
          }),
      )
      .exactOptional(),
    timeoutInMinutes: z
      .intersection(
        TimeOutSchema,
        z
          .any()
          .meta({
            description:
              'How long, in minutes, from 5 to 480 (8 hours), for CodeBuild to wait before timing out any related build that did not get marked as completed. The default is 60 minutes.',
          }),
      )
      .exactOptional(),
    queuedTimeoutInMinutes: z
      .intersection(
        TimeOutSchema,
        z
          .any()
          .meta({
            description:
              'The number of minutes a build is allowed to be queued before it times out. ',
          }),
      )
      .exactOptional(),
    encryptionKey: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description:
              "<p>The Key Management Service customer master key (CMK) to be used for encrypting the build output artifacts.</p> <note> <p>You can use a cross-account KMS key to encrypt the build output artifacts if your service role has permission to that key. </p> </note> <p>You can specify either the Amazon Resource Name (ARN) of the CMK or, if available, the CMK's alias (using the format <code>alias/&lt;alias-name&gt;</code>). If you don't specify a value, CodeBuild uses the managed CMK for Amazon Simple Storage Service (Amazon S3). </p>",
          }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        TagListSchema,
        z
          .any()
          .meta({
            description:
              '<p>A list of tag key and value pairs associated with this build project.</p> <p>These tags are available for use by Amazon Web Services services that support CodeBuild build project tags.</p>',
          }),
      )
      .exactOptional(),
    created: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description: 'When the build project was created, expressed in Unix time format.',
          }),
      )
      .exactOptional(),
    lastModified: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              "When the build project's settings were last modified, expressed in Unix time format.",
          }),
      )
      .exactOptional(),
    webhook: z
      .intersection(
        WebhookSchema,
        z
          .any()
          .meta({
            description:
              'Information about a webhook that connects repository events to a build project in CodeBuild.',
          }),
      )
      .exactOptional(),
    vpcConfig: z
      .intersection(
        VpcConfigSchema,
        z
          .any()
          .meta({
            description: 'Information about the VPC configuration that CodeBuild accesses.',
          }),
      )
      .exactOptional(),
    badge: z
      .intersection(
        ProjectBadgeSchema,
        z.any().meta({ description: 'Information about the build badge for the build project.' }),
      )
      .exactOptional(),
    logsConfig: z
      .intersection(
        LogsConfigSchema,
        z
          .any()
          .meta({
            description:
              'Information about logs for the build project. A project can create logs in CloudWatch Logs, an S3 bucket, or both. ',
          }),
      )
      .exactOptional(),
    fileSystemLocations: z
      .intersection(
        ProjectFileSystemLocationsSchema,
        z
          .any()
          .meta({
            description:
              ' An array of <code>ProjectFileSystemLocation</code> objects for a CodeBuild build project. A <code>ProjectFileSystemLocation</code> object specifies the <code>identifier</code>, <code>location</code>, <code>mountOptions</code>, <code>mountPoint</code>, and <code>type</code> of a file system created using Amazon Elastic File System. ',
          }),
      )
      .exactOptional(),
    buildBatchConfig: z
      .intersection(
        ProjectBuildBatchConfigSchema,
        z
          .any()
          .meta({
            description:
              'A <a>ProjectBuildBatchConfig</a> object that defines the batch build options for the project.',
          }),
      )
      .exactOptional(),
    concurrentBuildLimit: z
      .intersection(
        WrapperIntSchema,
        z
          .any()
          .meta({
            description:
              '<p>The maximum number of concurrent builds that are allowed for this project.</p> <p>New builds are only started if the current number of builds is less than or equal to this limit. If the current build count meets this limit, new builds are throttled and are not run.</p>',
          }),
      )
      .exactOptional(),
    projectVisibility: ProjectVisibilityTypeSchema.exactOptional(),
    publicProjectAlias: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description: 'Contains the project identifier used with the public build APIs. ',
          }),
      )
      .exactOptional(),
    resourceAccessRole: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description:
              "The ARN of the IAM role that enables CodeBuild to access the CloudWatch Logs and Amazon S3 artifacts for the project's builds.",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a build project.' })

export type Project = z.infer<typeof ProjectSchema>

export const ProjectsSchema = z.array(ProjectSchema)

export type Projects = z.infer<typeof ProjectsSchema>

export const ProjectNamesSchema = z.array(NonEmptyStringSchema).min(1).max(100)

export type ProjectNames = z.infer<typeof ProjectNamesSchema>

export const BatchGetProjectsOutputSchema = z.object({
  projects: z
    .intersection(
      ProjectsSchema,
      z.any().meta({ description: 'Information about the requested build projects.' }),
    )
    .exactOptional(),
  projectsNotFound: z
    .intersection(
      ProjectNamesSchema,
      z
        .any()
        .meta({
          description: 'The names of build projects for which information could not be found.',
        }),
    )
    .exactOptional(),
})

export type BatchGetProjectsOutput = z.infer<typeof BatchGetProjectsOutputSchema>

export const BatchGetProjectsInputSchema = z.object({
  names: z.intersection(
    ProjectNamesSchema,
    z
      .any()
      .meta({
        description:
          'The names or ARNs of the build projects. To get information about a project shared with your Amazon Web Services account, its ARN must be specified. You cannot specify a shared project using its name.',
      }),
  ),
})

export type BatchGetProjectsInput = z.infer<typeof BatchGetProjectsInputSchema>

export const ReportGroupNameSchema = z.string().min(2).max(128)

export type ReportGroupName = z.infer<typeof ReportGroupNameSchema>

export const ReportTypeSchema = z.enum(['TEST', 'CODE_COVERAGE'])

export type ReportType = z.infer<typeof ReportTypeSchema>

export const ReportExportConfigTypeSchema = z.enum(['S3', 'NO_EXPORT'])

export type ReportExportConfigType = z.infer<typeof ReportExportConfigTypeSchema>

export const ReportPackagingTypeSchema = z.enum(['ZIP', 'NONE'])

export type ReportPackagingType = z.infer<typeof ReportPackagingTypeSchema>

export const S3ReportExportConfigSchema = z
  .object({
    bucket: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description: ' The name of the S3 bucket where the raw data of a report are exported. ',
          }),
      )
      .exactOptional(),
    bucketOwner: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Web Services account identifier of the owner of the Amazon S3 bucket. This allows report data to be exported to an Amazon S3 bucket that is owned by an account other than the account running the build.',
          }),
      )
      .exactOptional(),
    path: z
      .intersection(
        StringSchema,
        z.any().meta({ description: " The path to the exported report's raw data results. " }),
      )
      .exactOptional(),
    packaging: z
      .intersection(
        ReportPackagingTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p> The type of build output artifact to create. Valid values include: </p> <ul> <li> <p> <code>NONE</code>: CodeBuild creates the raw data in the output bucket. This is the default if packaging is not specified. </p> </li> <li> <p> <code>ZIP</code>: CodeBuild creates a ZIP file with the raw data in the output bucket. </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    encryptionKey: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: " The encryption key for the report's encrypted raw data. " }),
      )
      .exactOptional(),
    encryptionDisabled: z
      .intersection(
        WrapperBooleanSchema,
        z
          .any()
          .meta({
            description:
              ' A boolean value that specifies if the results of a report are encrypted. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: ' Information about the S3 bucket where the raw data of a report are exported. ',
  })

export type S3ReportExportConfig = z.infer<typeof S3ReportExportConfigSchema>

export const ReportExportConfigSchema = z
  .object({
    exportConfigType: z
      .intersection(
        ReportExportConfigTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p> The export configuration type. Valid values are: </p> <ul> <li> <p> <code>S3</code>: The report results are exported to an S3 bucket. </p> </li> <li> <p> <code>NO_EXPORT</code>: The report results are not exported. </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    s3Destination: z
      .intersection(
        S3ReportExportConfigSchema,
        z
          .any()
          .meta({
            description:
              ' A <code>S3ReportExportConfig</code> object that contains information about the S3 bucket where the run of a report is exported. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: ' Information about the location where the run of a report is exported. ' })

export type ReportExportConfig = z.infer<typeof ReportExportConfigSchema>

export const ReportGroupStatusTypeSchema = z.enum(['ACTIVE', 'DELETING'])

export type ReportGroupStatusType = z.infer<typeof ReportGroupStatusTypeSchema>

export const ReportGroupSchema = z
  .object({
    arn: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The ARN of the <code>ReportGroup</code>. ' }),
      )
      .exactOptional(),
    name: z
      .intersection(
        ReportGroupNameSchema,
        z.any().meta({ description: 'The name of the <code>ReportGroup</code>. ' }),
      )
      .exactOptional(),
    type: z
      .intersection(
        ReportTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The type of the <code>ReportGroup</code>. This can be one of the following values:</p> <dl> <dt>CODE_COVERAGE</dt> <dd> <p>The report group contains code coverage reports.</p> </dd> <dt>TEST</dt> <dd> <p>The report group contains test reports.</p> </dd> </dl>',
          }),
      )
      .exactOptional(),
    exportConfig: z
      .intersection(
        ReportExportConfigSchema,
        z
          .any()
          .meta({
            description:
              'Information about the destination where the raw data of this <code>ReportGroup</code> is exported. ',
          }),
      )
      .exactOptional(),
    created: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({ description: 'The date and time this <code>ReportGroup</code> was created. ' }),
      )
      .exactOptional(),
    lastModified: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description: 'The date and time this <code>ReportGroup</code> was last modified. ',
          }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        TagListSchema,
        z
          .any()
          .meta({
            description:
              '<p>A list of tag key and value pairs associated with this report group. </p> <p>These tags are available for use by Amazon Web Services services that support CodeBuild report group tags.</p>',
          }),
      )
      .exactOptional(),
    status: z
      .intersection(
        ReportGroupStatusTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The status of the report group. This property is read-only.</p> <p>This can be one of the following values:</p> <dl> <dt>ACTIVE</dt> <dd> <p>The report group is active.</p> </dd> <dt>DELETING</dt> <dd> <p>The report group is in the process of being deleted.</p> </dd> </dl>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A series of reports. Each report contains information about the results from running a series of test cases. You specify the test cases for a report group in the buildspec for a build project using one or more paths to the test case files. ',
  })

export type ReportGroup = z.infer<typeof ReportGroupSchema>

export const ReportGroupsSchema = z.array(ReportGroupSchema).min(1).max(100)

export type ReportGroups = z.infer<typeof ReportGroupsSchema>

export const ReportGroupArnsSchema = z.array(NonEmptyStringSchema).min(1).max(100)

export type ReportGroupArns = z.infer<typeof ReportGroupArnsSchema>

export const BatchGetReportGroupsOutputSchema = z.object({
  reportGroups: z
    .intersection(
      ReportGroupsSchema,
      z
        .any()
        .meta({
          description:
            ' The array of report groups returned by <code>BatchGetReportGroups</code>. ',
        }),
    )
    .exactOptional(),
  reportGroupsNotFound: z
    .intersection(
      ReportGroupArnsSchema,
      z
        .any()
        .meta({
          description:
            ' An array of ARNs passed to <code>BatchGetReportGroups</code> that are not associated with a <code>ReportGroup</code>. ',
        }),
    )
    .exactOptional(),
})

export type BatchGetReportGroupsOutput = z.infer<typeof BatchGetReportGroupsOutputSchema>

export const BatchGetReportGroupsInputSchema = z.object({
  reportGroupArns: z.intersection(
    ReportGroupArnsSchema,
    z
      .any()
      .meta({
        description: ' An array of report group ARNs that identify the report groups to return. ',
      }),
  ),
})

export type BatchGetReportGroupsInput = z.infer<typeof BatchGetReportGroupsInputSchema>

export const ReportStatusTypeSchema = z.enum([
  'GENERATING',
  'SUCCEEDED',
  'FAILED',
  'INCOMPLETE',
  'DELETING',
])

export type ReportStatusType = z.infer<typeof ReportStatusTypeSchema>

export const ReportStatusCountsSchema = z.record(z.string(), WrapperIntSchema)

export type ReportStatusCounts = z.infer<typeof ReportStatusCountsSchema>

export const TestReportSummarySchema = z
  .object({
    total: z.intersection(
      WrapperIntSchema,
      z
        .any()
        .meta({
          description:
            ' The number of test cases in this <code>TestReportSummary</code>. The total includes truncated test cases. ',
        }),
    ),
    statusCounts: z.intersection(
      ReportStatusCountsSchema,
      z
        .any()
        .meta({
          description:
            ' A map that contains the number of each type of status returned by the test results in this <code>TestReportSummary</code>. ',
        }),
    ),
    durationInNanoSeconds: z.intersection(
      WrapperLongSchema,
      z
        .any()
        .meta({
          description:
            ' The number of nanoseconds it took to run all of the test cases in this report. ',
        }),
    ),
  })
  .meta({ description: ' Information about a test report. ' })

export type TestReportSummary = z.infer<typeof TestReportSummarySchema>

export const PercentageSchema = z.number().min(0).max(100)

export type Percentage = z.infer<typeof PercentageSchema>

export const NonNegativeIntSchema = z.int().min(0)

export type NonNegativeInt = z.infer<typeof NonNegativeIntSchema>

export const CodeCoverageReportSummarySchema = z
  .object({
    lineCoveragePercentage: z
      .intersection(
        PercentageSchema,
        z.any().meta({ description: 'The percentage of lines that are covered by your tests.' }),
      )
      .exactOptional(),
    linesCovered: z
      .intersection(
        NonNegativeIntSchema,
        z.any().meta({ description: 'The number of lines that are covered by your tests.' }),
      )
      .exactOptional(),
    linesMissed: z
      .intersection(
        NonNegativeIntSchema,
        z.any().meta({ description: 'The number of lines that are not covered by your tests.' }),
      )
      .exactOptional(),
    branchCoveragePercentage: z
      .intersection(
        PercentageSchema,
        z.any().meta({ description: 'The percentage of branches that are covered by your tests.' }),
      )
      .exactOptional(),
    branchesCovered: z
      .intersection(
        NonNegativeIntSchema,
        z
          .any()
          .meta({
            description: 'The number of conditional branches that are covered by your tests.',
          }),
      )
      .exactOptional(),
    branchesMissed: z
      .intersection(
        NonNegativeIntSchema,
        z
          .any()
          .meta({
            description: 'The number of conditional branches that are not covered by your tests.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Contains a summary of a code coverage report.</p> <p>Line coverage measures how many statements your tests cover. A statement is a single instruction, not including comments, conditionals, etc.</p> <p>Branch coverage determines if your tests cover every possible branch of a control structure, such as an <code>if</code> or <code>case</code> statement.</p>',
  })

export type CodeCoverageReportSummary = z.infer<typeof CodeCoverageReportSummarySchema>

export const ReportSchema = z
  .object({
    arn: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: ' The ARN of the report run. ' }),
      )
      .exactOptional(),
    type: z
      .intersection(
        ReportTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The type of the report that was run.</p> <dl> <dt>CODE_COVERAGE</dt> <dd> <p>A code coverage report.</p> </dd> <dt>TEST</dt> <dd> <p>A test report.</p> </dd> </dl>',
          }),
      )
      .exactOptional(),
    name: z
      .intersection(
        StringSchema,
        z.any().meta({ description: ' The name of the report that was run. ' }),
      )
      .exactOptional(),
    reportGroupArn: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: ' The ARN of the report group associated with this report. ' }),
      )
      .exactOptional(),
    executionId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: ' The ARN of the build run that generated this report. ' }),
      )
      .exactOptional(),
    status: z
      .intersection(
        ReportStatusTypeSchema,
        z.any().meta({ description: ' The status of this report. ' }),
      )
      .exactOptional(),
    created: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: ' The date and time this report run occurred. ' }),
      )
      .exactOptional(),
    expired: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              ' The date and time a report expires. A report expires 30 days after it is created. An expired report is not available to view in CodeBuild. ',
          }),
      )
      .exactOptional(),
    exportConfig: z
      .intersection(
        ReportExportConfigSchema,
        z
          .any()
          .meta({
            description:
              ' Information about where the raw data used to generate this report was exported. ',
          }),
      )
      .exactOptional(),
    truncated: z
      .intersection(
        WrapperBooleanSchema,
        z
          .any()
          .meta({
            description:
              ' A boolean that specifies if this report run is truncated. The list of test cases is truncated after the maximum number of test cases is reached. ',
          }),
      )
      .exactOptional(),
    testSummary: z
      .intersection(
        TestReportSummarySchema,
        z
          .any()
          .meta({
            description:
              ' A <code>TestReportSummary</code> object that contains information about this test report. ',
          }),
      )
      .exactOptional(),
    codeCoverageSummary: z
      .intersection(
        CodeCoverageReportSummarySchema,
        z
          .any()
          .meta({
            description:
              'A <code>CodeCoverageReportSummary</code> object that contains a code coverage summary for this report.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information about the results from running a series of test cases during the run of a build project. The test cases are specified in the buildspec for the build project using one or more paths to the test case files. You can specify any type of tests you want, such as unit tests, integration tests, and functional tests. ',
  })

export type Report = z.infer<typeof ReportSchema>

export const ReportsSchema = z.array(ReportSchema).min(1).max(100)

export type Reports = z.infer<typeof ReportsSchema>

export const ReportArnsSchema = z.array(NonEmptyStringSchema).min(1).max(100)

export type ReportArns = z.infer<typeof ReportArnsSchema>

export const BatchGetReportsOutputSchema = z.object({
  reports: z
    .intersection(
      ReportsSchema,
      z
        .any()
        .meta({
          description:
            ' The array of <code>Report</code> objects returned by <code>BatchGetReports</code>. ',
        }),
    )
    .exactOptional(),
  reportsNotFound: z
    .intersection(
      ReportArnsSchema,
      z
        .any()
        .meta({
          description:
            ' An array of ARNs passed to <code>BatchGetReportGroups</code> that are not associated with a <code>Report</code>. ',
        }),
    )
    .exactOptional(),
})

export type BatchGetReportsOutput = z.infer<typeof BatchGetReportsOutputSchema>

export const BatchGetReportsInputSchema = z.object({
  reportArns: z.intersection(
    ReportArnsSchema,
    z
      .any()
      .meta({
        description: ' An array of ARNs that identify the <code>Report</code> objects to return. ',
      }),
  ),
})

export type BatchGetReportsInput = z.infer<typeof BatchGetReportsInputSchema>

export const CreateProjectOutputSchema = z.object({
  project: z
    .intersection(
      ProjectSchema,
      z.any().meta({ description: 'Information about the build project that was created.' }),
    )
    .exactOptional(),
})

export type CreateProjectOutput = z.infer<typeof CreateProjectOutputSchema>

export const CreateProjectInputSchema = z.object({
  name: z.intersection(
    ProjectNameSchema,
    z.any().meta({ description: 'The name of the build project.' }),
  ),
  description: z
    .intersection(
      ProjectDescriptionSchema,
      z.any().meta({ description: 'A description that makes the build project easy to identify.' }),
    )
    .exactOptional(),
  source: z.intersection(
    ProjectSourceSchema,
    z
      .any()
      .meta({
        description: 'Information about the build input source code for the build project.',
      }),
  ),
  secondarySources: z
    .intersection(
      ProjectSourcesSchema,
      z.any().meta({ description: 'An array of <code>ProjectSource</code> objects. ' }),
    )
    .exactOptional(),
  sourceVersion: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "<p>A version of the build input to be built for this project. If not specified, the latest version is used. If specified, it must be one of: </p> <ul> <li> <p>For CodeCommit: the commit ID, branch, or Git tag to use.</p> </li> <li> <p>For GitHub: the commit ID, pull request ID, branch name, or tag name that corresponds to the version of the source code you want to build. If a pull request ID is specified, it must use the format <code>pr/pull-request-ID</code> (for example <code>pr/25</code>). If a branch name is specified, the branch's HEAD commit ID is used. If not specified, the default branch's HEAD commit ID is used.</p> </li> <li> <p>For Bitbucket: the commit ID, branch name, or tag name that corresponds to the version of the source code you want to build. If a branch name is specified, the branch's HEAD commit ID is used. If not specified, the default branch's HEAD commit ID is used.</p> </li> <li> <p>For Amazon S3: the version ID of the object that represents the build input ZIP file to use.</p> </li> </ul> <p>If <code>sourceVersion</code> is specified at the build level, then that version takes precedence over this <code>sourceVersion</code> (at the project level). </p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/codebuild/latest/userguide/sample-source-version.html\">Source Version Sample with CodeBuild</a> in the <i>CodeBuild User Guide</i>. </p>",
        }),
    )
    .exactOptional(),
  secondarySourceVersions: z
    .intersection(
      ProjectSecondarySourceVersionsSchema,
      z
        .any()
        .meta({
          description:
            'An array of <code>ProjectSourceVersion</code> objects. If <code>secondarySourceVersions</code> is specified at the build level, then they take precedence over these <code>secondarySourceVersions</code> (at the project level). ',
        }),
    )
    .exactOptional(),
  artifacts: z.intersection(
    ProjectArtifactsSchema,
    z
      .any()
      .meta({ description: 'Information about the build output artifacts for the build project.' }),
  ),
  secondaryArtifacts: z
    .intersection(
      ProjectArtifactsListSchema,
      z.any().meta({ description: 'An array of <code>ProjectArtifacts</code> objects. ' }),
    )
    .exactOptional(),
  cache: z
    .intersection(
      ProjectCacheSchema,
      z
        .any()
        .meta({
          description:
            'Stores recently used information so that it can be quickly accessed at a later time.',
        }),
    )
    .exactOptional(),
  environment: z.intersection(
    ProjectEnvironmentSchema,
    z.any().meta({ description: 'Information about the build environment for the build project.' }),
  ),
  serviceRole: z.intersection(
    NonEmptyStringSchema,
    z
      .any()
      .meta({
        description:
          'The ARN of the IAM role that enables CodeBuild to interact with dependent Amazon Web Services services on behalf of the Amazon Web Services account.',
      }),
  ),
  timeoutInMinutes: z
    .intersection(
      TimeOutSchema,
      z
        .any()
        .meta({
          description:
            'How long, in minutes, from 5 to 480 (8 hours), for CodeBuild to wait before it times out any build that has not been marked as completed. The default is 60 minutes.',
        }),
    )
    .exactOptional(),
  queuedTimeoutInMinutes: z
    .intersection(
      TimeOutSchema,
      z
        .any()
        .meta({
          description:
            'The number of minutes a build is allowed to be queued before it times out. ',
        }),
    )
    .exactOptional(),
  encryptionKey: z
    .intersection(
      NonEmptyStringSchema,
      z
        .any()
        .meta({
          description:
            "<p>The Key Management Service customer master key (CMK) to be used for encrypting the build output artifacts.</p> <note> <p>You can use a cross-account KMS key to encrypt the build output artifacts if your service role has permission to that key. </p> </note> <p>You can specify either the Amazon Resource Name (ARN) of the CMK or, if available, the CMK's alias (using the format <code>alias/&lt;alias-name&gt;</code>). </p>",
        }),
    )
    .exactOptional(),
  tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            '<p>A list of tag key and value pairs associated with this build project.</p> <p>These tags are available for use by Amazon Web Services services that support CodeBuild build project tags.</p>',
        }),
    )
    .exactOptional(),
  vpcConfig: z
    .intersection(
      VpcConfigSchema,
      z
        .any()
        .meta({ description: 'VpcConfig enables CodeBuild to access resources in an Amazon VPC.' }),
    )
    .exactOptional(),
  badgeEnabled: z
    .intersection(
      WrapperBooleanSchema,
      z
        .any()
        .meta({
          description:
            "Set this to true to generate a publicly accessible URL for your project's build badge.",
        }),
    )
    .exactOptional(),
  logsConfig: z
    .intersection(
      LogsConfigSchema,
      z
        .any()
        .meta({
          description:
            'Information about logs for the build project. These can be logs in CloudWatch Logs, logs uploaded to a specified S3 bucket, or both. ',
        }),
    )
    .exactOptional(),
  fileSystemLocations: z
    .intersection(
      ProjectFileSystemLocationsSchema,
      z
        .any()
        .meta({
          description:
            ' An array of <code>ProjectFileSystemLocation</code> objects for a CodeBuild build project. A <code>ProjectFileSystemLocation</code> object specifies the <code>identifier</code>, <code>location</code>, <code>mountOptions</code>, <code>mountPoint</code>, and <code>type</code> of a file system created using Amazon Elastic File System. ',
        }),
    )
    .exactOptional(),
  buildBatchConfig: z
    .intersection(
      ProjectBuildBatchConfigSchema,
      z
        .any()
        .meta({
          description:
            'A <a>ProjectBuildBatchConfig</a> object that defines the batch build options for the project.',
        }),
    )
    .exactOptional(),
  concurrentBuildLimit: z
    .intersection(
      WrapperIntSchema,
      z
        .any()
        .meta({
          description:
            '<p>The maximum number of concurrent builds that are allowed for this project.</p> <p>New builds are only started if the current number of builds is less than or equal to this limit. If the current build count meets this limit, new builds are throttled and are not run.</p>',
        }),
    )
    .exactOptional(),
})

export type CreateProjectInput = z.infer<typeof CreateProjectInputSchema>

export const ResourceAlreadyExistsExceptionSchema = z.any()

export type ResourceAlreadyExistsException = z.infer<typeof ResourceAlreadyExistsExceptionSchema>

export const AccountLimitExceededExceptionSchema = z.any()

export type AccountLimitExceededException = z.infer<typeof AccountLimitExceededExceptionSchema>

export const CreateReportGroupOutputSchema = z.object({
  reportGroup: z
    .intersection(
      ReportGroupSchema,
      z.any().meta({ description: ' Information about the report group that was created. ' }),
    )
    .exactOptional(),
})

export type CreateReportGroupOutput = z.infer<typeof CreateReportGroupOutputSchema>

export const CreateReportGroupInputSchema = z.object({
  name: z.intersection(
    ReportGroupNameSchema,
    z.any().meta({ description: ' The name of the report group. ' }),
  ),
  type: z.intersection(
    ReportTypeSchema,
    z.any().meta({ description: ' The type of report group. ' }),
  ),
  exportConfig: z.intersection(
    ReportExportConfigSchema,
    z
      .any()
      .meta({
        description:
          ' A <code>ReportExportConfig</code> object that contains information about where the report group test results are exported. ',
      }),
  ),
  tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            '<p> A list of tag key and value pairs associated with this report group. </p> <p>These tags are available for use by Amazon Web Services services that support CodeBuild report group tags.</p>',
        }),
    )
    .exactOptional(),
})

export type CreateReportGroupInput = z.infer<typeof CreateReportGroupInputSchema>

export const CreateWebhookOutputSchema = z.object({
  webhook: z
    .intersection(
      WebhookSchema,
      z
        .any()
        .meta({
          description:
            'Information about a webhook that connects repository events to a build project in CodeBuild.',
        }),
    )
    .exactOptional(),
})

export type CreateWebhookOutput = z.infer<typeof CreateWebhookOutputSchema>

export const CreateWebhookInputSchema = z.object({
  projectName: z.intersection(
    ProjectNameSchema,
    z.any().meta({ description: 'The name of the CodeBuild project.' }),
  ),
  branchFilter: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>A regular expression used to determine which repository branches are built when a webhook is triggered. If the name of a branch matches the regular expression, then it is built. If <code>branchFilter</code> is empty, then all branches are built.</p> <note> <p>It is recommended that you use <code>filterGroups</code> instead of <code>branchFilter</code>. </p> </note>',
        }),
    )
    .exactOptional(),
  filterGroups: z
    .intersection(
      FilterGroupsSchema,
      z
        .any()
        .meta({
          description:
            '<p>An array of arrays of <code>WebhookFilter</code> objects used to determine which webhooks are triggered. At least one <code>WebhookFilter</code> in the array must specify <code>EVENT</code> as its <code>type</code>. </p> <p>For a build to be triggered, at least one filter group in the <code>filterGroups</code> array must pass. For a filter group to pass, each of its filters must pass. </p>',
        }),
    )
    .exactOptional(),
  buildType: z
    .intersection(
      WebhookBuildTypeSchema,
      z.any().meta({ description: 'Specifies the type of build this webhook will trigger.' }),
    )
    .exactOptional(),
})

export type CreateWebhookInput = z.infer<typeof CreateWebhookInputSchema>

export const OAuthProviderExceptionSchema = z.any()

export type OAuthProviderException = z.infer<typeof OAuthProviderExceptionSchema>

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const DeleteBuildBatchOutputSchema = z.object({
  statusCode: z
    .intersection(StringSchema, z.any().meta({ description: 'The status code.' }))
    .exactOptional(),
  buildsDeleted: z
    .intersection(
      BuildIdsSchema,
      z
        .any()
        .meta({
          description:
            'An array of strings that contain the identifiers of the builds that were deleted.',
        }),
    )
    .exactOptional(),
  buildsNotDeleted: z
    .intersection(
      BuildsNotDeletedSchema,
      z
        .any()
        .meta({
          description:
            'An array of <code>BuildNotDeleted</code> objects that specify the builds that could not be deleted.',
        }),
    )
    .exactOptional(),
})

export type DeleteBuildBatchOutput = z.infer<typeof DeleteBuildBatchOutputSchema>

export const DeleteBuildBatchInputSchema = z.object({
  id: z.intersection(
    NonEmptyStringSchema,
    z.any().meta({ description: 'The identifier of the batch build to delete.' }),
  ),
})

export type DeleteBuildBatchInput = z.infer<typeof DeleteBuildBatchInputSchema>

export const DeleteProjectOutputSchema = z.object({})

export type DeleteProjectOutput = z.infer<typeof DeleteProjectOutputSchema>

export const DeleteProjectInputSchema = z.object({
  name: z.intersection(
    NonEmptyStringSchema,
    z.any().meta({ description: 'The name of the build project.' }),
  ),
})

export type DeleteProjectInput = z.infer<typeof DeleteProjectInputSchema>

export const DeleteReportOutputSchema = z.object({})

export type DeleteReportOutput = z.infer<typeof DeleteReportOutputSchema>

export const DeleteReportInputSchema = z.object({
  arn: z.intersection(
    NonEmptyStringSchema,
    z.any().meta({ description: ' The ARN of the report to delete. ' }),
  ),
})

export type DeleteReportInput = z.infer<typeof DeleteReportInputSchema>

export const DeleteReportGroupOutputSchema = z.object({})

export type DeleteReportGroupOutput = z.infer<typeof DeleteReportGroupOutputSchema>

export const DeleteReportGroupInputSchema = z.object({
  arn: z.intersection(
    NonEmptyStringSchema,
    z.any().meta({ description: 'The ARN of the report group to delete. ' }),
  ),
  deleteReports: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            '<p>If <code>true</code>, deletes any reports that belong to a report group before deleting the report group. </p> <p>If <code>false</code>, you must delete any reports in the report group. Use <a href="https://docs.aws.amazon.com/codebuild/latest/APIReference/API_ListReportsForReportGroup.html">ListReportsForReportGroup</a> to get the reports in a report group. Use <a href="https://docs.aws.amazon.com/codebuild/latest/APIReference/API_DeleteReport.html">DeleteReport</a> to delete the reports. If you call <code>DeleteReportGroup</code> for a report group that contains one or more reports, an exception is thrown. </p>',
        }),
    )
    .exactOptional(),
})

export type DeleteReportGroupInput = z.infer<typeof DeleteReportGroupInputSchema>

export const DeleteResourcePolicyOutputSchema = z.object({})

export type DeleteResourcePolicyOutput = z.infer<typeof DeleteResourcePolicyOutputSchema>

export const DeleteResourcePolicyInputSchema = z.object({
  resourceArn: z.intersection(
    NonEmptyStringSchema,
    z
      .any()
      .meta({
        description: ' The ARN of the resource that is associated with the resource policy. ',
      }),
  ),
})

export type DeleteResourcePolicyInput = z.infer<typeof DeleteResourcePolicyInputSchema>

export const DeleteSourceCredentialsOutputSchema = z.object({
  arn: z
    .intersection(
      NonEmptyStringSchema,
      z.any().meta({ description: ' The Amazon Resource Name (ARN) of the token. ' }),
    )
    .exactOptional(),
})

export type DeleteSourceCredentialsOutput = z.infer<typeof DeleteSourceCredentialsOutputSchema>

export const DeleteSourceCredentialsInputSchema = z.object({
  arn: z.intersection(
    NonEmptyStringSchema,
    z.any().meta({ description: ' The Amazon Resource Name (ARN) of the token.' }),
  ),
})

export type DeleteSourceCredentialsInput = z.infer<typeof DeleteSourceCredentialsInputSchema>

export const DeleteWebhookOutputSchema = z.object({})

export type DeleteWebhookOutput = z.infer<typeof DeleteWebhookOutputSchema>

export const DeleteWebhookInputSchema = z.object({
  projectName: z.intersection(
    ProjectNameSchema,
    z.any().meta({ description: 'The name of the CodeBuild project.' }),
  ),
})

export type DeleteWebhookInput = z.infer<typeof DeleteWebhookInputSchema>

export const CodeCoverageSchema = z
  .object({
    id: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The identifier of the code coverage report.' }),
      )
      .exactOptional(),
    reportARN: z
      .intersection(NonEmptyStringSchema, z.any().meta({ description: 'The ARN of the report.' }))
      .exactOptional(),
    filePath: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The path of the test report file.' }),
      )
      .exactOptional(),
    lineCoveragePercentage: z
      .intersection(
        PercentageSchema,
        z.any().meta({ description: 'The percentage of lines that are covered by your tests.' }),
      )
      .exactOptional(),
    linesCovered: z
      .intersection(
        NonNegativeIntSchema,
        z.any().meta({ description: 'The number of lines that are covered by your tests.' }),
      )
      .exactOptional(),
    linesMissed: z
      .intersection(
        NonNegativeIntSchema,
        z.any().meta({ description: 'The number of lines that are not covered by your tests.' }),
      )
      .exactOptional(),
    branchCoveragePercentage: z
      .intersection(
        PercentageSchema,
        z.any().meta({ description: 'The percentage of branches that are covered by your tests.' }),
      )
      .exactOptional(),
    branchesCovered: z
      .intersection(
        NonNegativeIntSchema,
        z
          .any()
          .meta({
            description: 'The number of conditional branches that are covered by your tests.',
          }),
      )
      .exactOptional(),
    branchesMissed: z
      .intersection(
        NonNegativeIntSchema,
        z
          .any()
          .meta({
            description: 'The number of conditional branches that are not covered by your tests.',
          }),
      )
      .exactOptional(),
    expired: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date and time that the tests were run.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Contains code coverage report information.</p> <p>Line coverage measures how many statements your tests cover. A statement is a single instruction, not including comments, conditionals, etc.</p> <p>Branch coverage determines if your tests cover every possible branch of a control structure, such as an <code>if</code> or <code>case</code> statement.</p>',
  })

export type CodeCoverage = z.infer<typeof CodeCoverageSchema>

export const CodeCoveragesSchema = z.array(CodeCoverageSchema)

export type CodeCoverages = z.infer<typeof CodeCoveragesSchema>

export const DescribeCodeCoveragesOutputSchema = z.object({
  nextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'If there are more items to return, this contains a token that is passed to a subsequent call to <code>DescribeCodeCoverages</code> to retrieve the next set of items.',
        }),
    )
    .exactOptional(),
  codeCoverages: z
    .intersection(
      CodeCoveragesSchema,
      z
        .any()
        .meta({
          description: 'An array of <code>CodeCoverage</code> objects that contain the results.',
        }),
    )
    .exactOptional(),
})

export type DescribeCodeCoveragesOutput = z.infer<typeof DescribeCodeCoveragesOutputSchema>

export const PageSizeSchema = z.int().min(1).max(100)

export type PageSize = z.infer<typeof PageSizeSchema>

export const SortOrderTypeSchema = z.enum(['ASCENDING', 'DESCENDING'])

export type SortOrderType = z.infer<typeof SortOrderTypeSchema>

export const ReportCodeCoverageSortByTypeSchema = z.enum(['LINE_COVERAGE_PERCENTAGE', 'FILE_PATH'])

export type ReportCodeCoverageSortByType = z.infer<typeof ReportCodeCoverageSortByTypeSchema>

export const DescribeCodeCoveragesInputSchema = z.object({
  reportArn: z.intersection(
    NonEmptyStringSchema,
    z.any().meta({ description: ' The ARN of the report for which test cases are returned. ' }),
  ),
  nextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The <code>nextToken</code> value returned from a previous call to <code>DescribeCodeCoverages</code>. This specifies the next item to return. To return the beginning of the list, exclude this parameter.',
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      PageSizeSchema,
      z.any().meta({ description: 'The maximum number of results to return.' }),
    )
    .exactOptional(),
  sortOrder: z
    .intersection(
      SortOrderTypeSchema,
      z
        .any()
        .meta({
          description: 'Specifies if the results are sorted in ascending or descending order.',
        }),
    )
    .exactOptional(),
  sortBy: z
    .intersection(
      ReportCodeCoverageSortByTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies how the results are sorted. Possible values are:</p> <dl> <dt>FILE_PATH</dt> <dd> <p>The results are sorted by file path.</p> </dd> <dt>LINE_COVERAGE_PERCENTAGE</dt> <dd> <p>The results are sorted by the percentage of lines that are covered.</p> </dd> </dl>',
        }),
    )
    .exactOptional(),
  minLineCoveragePercentage: z
    .intersection(
      PercentageSchema,
      z.any().meta({ description: 'The minimum line coverage percentage to report.' }),
    )
    .exactOptional(),
  maxLineCoveragePercentage: z
    .intersection(
      PercentageSchema,
      z.any().meta({ description: 'The maximum line coverage percentage to report.' }),
    )
    .exactOptional(),
})

export type DescribeCodeCoveragesInput = z.infer<typeof DescribeCodeCoveragesInputSchema>

export const TestCaseSchema = z
  .object({
    reportArn: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: ' The ARN of the report to which the test case belongs. ' }),
      )
      .exactOptional(),
    testRawDataPath: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: ' The path to the raw data file that contains the test result. ' }),
      )
      .exactOptional(),
    prefix: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              ' A string that is applied to a series of related test cases. CodeBuild generates the prefix. The prefix depends on the framework used to generate the tests. ',
          }),
      )
      .exactOptional(),
    name: z
      .intersection(StringSchema, z.any().meta({ description: ' The name of the test case. ' }))
      .exactOptional(),
    status: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              ' The status returned by the test case after it was run. Valid statuses are <code>SUCCEEDED</code>, <code>FAILED</code>, <code>ERROR</code>, <code>SKIPPED</code>, and <code>UNKNOWN</code>. ',
          }),
      )
      .exactOptional(),
    durationInNanoSeconds: z
      .intersection(
        WrapperLongSchema,
        z.any().meta({ description: ' The number of nanoseconds it took to run this test case. ' }),
      )
      .exactOptional(),
    message: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              ' A message associated with a test case. For example, an error message or stack trace. ',
          }),
      )
      .exactOptional(),
    expired: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              ' The date and time a test case expires. A test case expires 30 days after it is created. An expired test case is not available to view in CodeBuild. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' Information about a test case created using a framework such as NUnit or Cucumber. A test case might be a unit test or a configuration test. ',
  })

export type TestCase = z.infer<typeof TestCaseSchema>

export const TestCasesSchema = z.array(TestCaseSchema)

export type TestCases = z.infer<typeof TestCasesSchema>

export const DescribeTestCasesOutputSchema = z.object({
  nextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            ' During a previous call, the maximum number of items that can be returned is the value specified in <code>maxResults</code>. If there more items in the list, then a unique string called a <i>nextToken</i> is returned. To get the next batch of items in the list, call this operation again, adding the next token to the call. To get all of the items in the list, keep calling this operation with each subsequent next token that is returned, until no more next tokens are returned. ',
        }),
    )
    .exactOptional(),
  testCases: z
    .intersection(
      TestCasesSchema,
      z.any().meta({ description: ' The returned list of test cases. ' }),
    )
    .exactOptional(),
})

export type DescribeTestCasesOutput = z.infer<typeof DescribeTestCasesOutputSchema>

export const TestCaseFilterSchema = z
  .object({
    status: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The status used to filter test cases. A <code>TestCaseFilter</code> can have one status. Valid values are:</p> <ul> <li> <p> <code>SUCCEEDED</code> </p> </li> <li> <p> <code>FAILED</code> </p> </li> <li> <p> <code>ERROR</code> </p> </li> <li> <p> <code>SKIPPED</code> </p> </li> <li> <p> <code>UNKNOWN</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    keyword: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A keyword that is used to filter on the <code>name</code> or the <code>prefix</code> of the test cases. Only test cases where the keyword is a substring of the <code>name</code> or the <code>prefix</code> will be returned.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A filter used to return specific types of test cases. In order to pass the filter, the report must meet all of the filter properties.',
  })

export type TestCaseFilter = z.infer<typeof TestCaseFilterSchema>

export const DescribeTestCasesInputSchema = z.object({
  reportArn: z.intersection(
    StringSchema,
    z.any().meta({ description: ' The ARN of the report for which test cases are returned. ' }),
  ),
  nextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            ' During a previous call, the maximum number of items that can be returned is the value specified in <code>maxResults</code>. If there more items in the list, then a unique string called a <i>nextToken</i> is returned. To get the next batch of items in the list, call this operation again, adding the next token to the call. To get all of the items in the list, keep calling this operation with each subsequent next token that is returned, until no more next tokens are returned. ',
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      PageSizeSchema,
      z
        .any()
        .meta({
          description:
            ' The maximum number of paginated test cases returned per response. Use <code>nextToken</code> to iterate pages in the list of returned <code>TestCase</code> objects. The default value is 100. ',
        }),
    )
    .exactOptional(),
  filter: z
    .intersection(
      TestCaseFilterSchema,
      z
        .any()
        .meta({
          description:
            ' A <code>TestCaseFilter</code> object used to filter the returned reports. ',
        }),
    )
    .exactOptional(),
})

export type DescribeTestCasesInput = z.infer<typeof DescribeTestCasesInputSchema>

export const ReportGroupTrendStatsSchema = z
  .object({
    average: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Contains the average of all values analyzed.' }),
      )
      .exactOptional(),
    max: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Contains the maximum value analyzed.' }),
      )
      .exactOptional(),
    min: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Contains the minimum value analyzed.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains trend statistics for a set of reports. The actual values depend on the type of trend being collected. For more information, see .',
  })

export type ReportGroupTrendStats = z.infer<typeof ReportGroupTrendStatsSchema>

export const ReportWithRawDataSchema = z
  .object({
    reportArn: z
      .intersection(NonEmptyStringSchema, z.any().meta({ description: 'The ARN of the report.' }))
      .exactOptional(),
    data: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The value of the requested data field from the report.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the unmodified data for the report. For more information, see .' })

export type ReportWithRawData = z.infer<typeof ReportWithRawDataSchema>

export const ReportGroupTrendRawDataListSchema = z.array(ReportWithRawDataSchema)

export type ReportGroupTrendRawDataList = z.infer<typeof ReportGroupTrendRawDataListSchema>

export const GetReportGroupTrendOutputSchema = z.object({
  stats: z
    .intersection(
      ReportGroupTrendStatsSchema,
      z.any().meta({ description: 'Contains the accumulated trend data.' }),
    )
    .exactOptional(),
  rawData: z
    .intersection(
      ReportGroupTrendRawDataListSchema,
      z.any().meta({ description: 'An array that contains the raw data for each report.' }),
    )
    .exactOptional(),
})

export type GetReportGroupTrendOutput = z.infer<typeof GetReportGroupTrendOutputSchema>

export const ReportGroupTrendFieldTypeSchema = z.enum([
  'PASS_RATE',
  'DURATION',
  'TOTAL',
  'LINE_COVERAGE',
  'LINES_COVERED',
  'LINES_MISSED',
  'BRANCH_COVERAGE',
  'BRANCHES_COVERED',
  'BRANCHES_MISSED',
])

export type ReportGroupTrendFieldType = z.infer<typeof ReportGroupTrendFieldTypeSchema>

export const GetReportGroupTrendInputSchema = z.object({
  reportGroupArn: z.intersection(
    NonEmptyStringSchema,
    z
      .any()
      .meta({ description: 'The ARN of the report group that contains the reports to analyze.' }),
  ),
  numOfReports: z
    .intersection(
      PageSizeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The number of reports to analyze. This operation always retrieves the most recent reports.</p> <p>If this parameter is omitted, the most recent 100 reports are analyzed.</p>',
        }),
    )
    .exactOptional(),
  trendField: z.intersection(
    ReportGroupTrendFieldTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The test report value to accumulate. This must be one of the following values:</p> <dl> <dt>Test reports:</dt> <dd> <dl> <dt>DURATION</dt> <dd> <p>Accumulate the test run times for the specified reports.</p> </dd> <dt>PASS_RATE</dt> <dd> <p>Accumulate the percentage of tests that passed for the specified test reports.</p> </dd> <dt>TOTAL</dt> <dd> <p>Accumulate the total number of tests for the specified test reports.</p> </dd> </dl> </dd> </dl> <dl> <dt>Code coverage reports:</dt> <dd> <dl> <dt>BRANCH_COVERAGE</dt> <dd> <p>Accumulate the branch coverage percentages for the specified test reports.</p> </dd> <dt>BRANCHES_COVERED</dt> <dd> <p>Accumulate the branches covered values for the specified test reports.</p> </dd> <dt>BRANCHES_MISSED</dt> <dd> <p>Accumulate the branches missed values for the specified test reports.</p> </dd> <dt>LINE_COVERAGE</dt> <dd> <p>Accumulate the line coverage percentages for the specified test reports.</p> </dd> <dt>LINES_COVERED</dt> <dd> <p>Accumulate the lines covered values for the specified test reports.</p> </dd> <dt>LINES_MISSED</dt> <dd> <p>Accumulate the lines not covered values for the specified test reports.</p> </dd> </dl> </dd> </dl>',
      }),
  ),
})

export type GetReportGroupTrendInput = z.infer<typeof GetReportGroupTrendInputSchema>

export const GetResourcePolicyOutputSchema = z.object({
  policy: z
    .intersection(
      NonEmptyStringSchema,
      z
        .any()
        .meta({
          description:
            ' The resource policy for the resource identified by the input ARN parameter. ',
        }),
    )
    .exactOptional(),
})

export type GetResourcePolicyOutput = z.infer<typeof GetResourcePolicyOutputSchema>

export const GetResourcePolicyInputSchema = z.object({
  resourceArn: z.intersection(
    NonEmptyStringSchema,
    z
      .any()
      .meta({
        description: ' The ARN of the resource that is associated with the resource policy. ',
      }),
  ),
})

export type GetResourcePolicyInput = z.infer<typeof GetResourcePolicyInputSchema>

export const ImportSourceCredentialsOutputSchema = z.object({
  arn: z
    .intersection(
      NonEmptyStringSchema,
      z.any().meta({ description: ' The Amazon Resource Name (ARN) of the token. ' }),
    )
    .exactOptional(),
})

export type ImportSourceCredentialsOutput = z.infer<typeof ImportSourceCredentialsOutputSchema>

export const SensitiveNonEmptyStringSchema = z.string().min(1)

export type SensitiveNonEmptyString = z.infer<typeof SensitiveNonEmptyStringSchema>

export const ServerTypeSchema = z.enum(['GITHUB', 'BITBUCKET', 'GITHUB_ENTERPRISE'])

export type ServerType = z.infer<typeof ServerTypeSchema>

export const AuthTypeSchema = z.enum(['OAUTH', 'BASIC_AUTH', 'PERSONAL_ACCESS_TOKEN'])

export type AuthType = z.infer<typeof AuthTypeSchema>

export const ImportSourceCredentialsInputSchema = z.object({
  username: z
    .intersection(
      NonEmptyStringSchema,
      z
        .any()
        .meta({
          description:
            ' The Bitbucket username when the <code>authType</code> is BASIC_AUTH. This parameter is not valid for other types of source providers or connections. ',
        }),
    )
    .exactOptional(),
  token: z.intersection(
    SensitiveNonEmptyStringSchema,
    z
      .any()
      .meta({
        description:
          ' For GitHub or GitHub Enterprise, this is the personal access token. For Bitbucket, this is the app password. ',
      }),
  ),
  serverType: z.intersection(
    ServerTypeSchema,
    z.any().meta({ description: ' The source provider used for this project. ' }),
  ),
  authType: z.intersection(
    AuthTypeSchema,
    z
      .any()
      .meta({
        description:
          ' The type of authentication used to connect to a GitHub, GitHub Enterprise, or Bitbucket repository. An OAUTH connection is not supported by the API and must be created using the CodeBuild console. ',
      }),
  ),
  shouldOverwrite: z
    .intersection(
      WrapperBooleanSchema,
      z
        .any()
        .meta({
          description:
            ' Set to <code>false</code> to prevent overwriting the repository source credentials. Set to <code>true</code> to overwrite the repository source credentials. The default value is <code>true</code>. ',
        }),
    )
    .exactOptional(),
})

export type ImportSourceCredentialsInput = z.infer<typeof ImportSourceCredentialsInputSchema>

export const InvalidateProjectCacheOutputSchema = z.object({})

export type InvalidateProjectCacheOutput = z.infer<typeof InvalidateProjectCacheOutputSchema>

export const InvalidateProjectCacheInputSchema = z.object({
  projectName: z.intersection(
    NonEmptyStringSchema,
    z
      .any()
      .meta({
        description: 'The name of the CodeBuild build project that the cache is reset for.',
      }),
  ),
})

export type InvalidateProjectCacheInput = z.infer<typeof InvalidateProjectCacheInputSchema>

export const ListBuildBatchesOutputSchema = z.object({
  ids: z
    .intersection(
      BuildBatchIdsSchema,
      z
        .any()
        .meta({ description: 'An array of strings that contains the batch build identifiers.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'If there are more items to return, this contains a token that is passed to a subsequent call to <code>ListBuildBatches</code> to retrieve the next set of items.',
        }),
    )
    .exactOptional(),
})

export type ListBuildBatchesOutput = z.infer<typeof ListBuildBatchesOutputSchema>

export const BuildBatchFilterSchema = z
  .object({
    status: z
      .intersection(
        StatusTypeSchema,
        z
          .any()
          .meta({
            description:
              'The status of the batch builds to retrieve. Only batch builds that have this status will be retrieved.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies filters when retrieving batch builds.' })

export type BuildBatchFilter = z.infer<typeof BuildBatchFilterSchema>

export const ListBuildBatchesInputSchema = z.object({
  filter: z
    .intersection(
      BuildBatchFilterSchema,
      z
        .any()
        .meta({
          description:
            'A <code>BuildBatchFilter</code> object that specifies the filters for the search.',
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      PageSizeSchema,
      z.any().meta({ description: 'The maximum number of results to return.' }),
    )
    .exactOptional(),
  sortOrder: z
    .intersection(
      SortOrderTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies the sort order of the returned items. Valid values include:</p> <ul> <li> <p> <code>ASCENDING</code>: List the batch build identifiers in ascending order by identifier.</p> </li> <li> <p> <code>DESCENDING</code>: List the batch build identifiers in descending order by identifier.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The <code>nextToken</code> value returned from a previous call to <code>ListBuildBatches</code>. This specifies the next item to return. To return the beginning of the list, exclude this parameter.',
        }),
    )
    .exactOptional(),
})

export type ListBuildBatchesInput = z.infer<typeof ListBuildBatchesInputSchema>

export const ListBuildBatchesForProjectOutputSchema = z.object({
  ids: z
    .intersection(
      BuildBatchIdsSchema,
      z
        .any()
        .meta({ description: 'An array of strings that contains the batch build identifiers.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'If there are more items to return, this contains a token that is passed to a subsequent call to <code>ListBuildBatchesForProject</code> to retrieve the next set of items.',
        }),
    )
    .exactOptional(),
})

export type ListBuildBatchesForProjectOutput = z.infer<
  typeof ListBuildBatchesForProjectOutputSchema
>

export const ListBuildBatchesForProjectInputSchema = z.object({
  projectName: z
    .intersection(NonEmptyStringSchema, z.any().meta({ description: 'The name of the project.' }))
    .exactOptional(),
  filter: z
    .intersection(
      BuildBatchFilterSchema,
      z
        .any()
        .meta({
          description:
            'A <code>BuildBatchFilter</code> object that specifies the filters for the search.',
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      PageSizeSchema,
      z.any().meta({ description: 'The maximum number of results to return.' }),
    )
    .exactOptional(),
  sortOrder: z
    .intersection(
      SortOrderTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies the sort order of the returned items. Valid values include:</p> <ul> <li> <p> <code>ASCENDING</code>: List the batch build identifiers in ascending order by identifier.</p> </li> <li> <p> <code>DESCENDING</code>: List the batch build identifiers in descending order by identifier.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The <code>nextToken</code> value returned from a previous call to <code>ListBuildBatchesForProject</code>. This specifies the next item to return. To return the beginning of the list, exclude this parameter.',
        }),
    )
    .exactOptional(),
})

export type ListBuildBatchesForProjectInput = z.infer<typeof ListBuildBatchesForProjectInputSchema>

export const ListBuildsOutputSchema = z.object({
  ids: z
    .intersection(
      BuildIdsSchema,
      z
        .any()
        .meta({
          description: 'A list of build IDs, with each build ID representing a single build.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'If there are more than 100 items in the list, only the first 100 items are returned, along with a unique string called a <i>nextToken</i>. To get the next batch of items in the list, call this operation again, adding the next token to the call.',
        }),
    )
    .exactOptional(),
})

export type ListBuildsOutput = z.infer<typeof ListBuildsOutputSchema>

export const ListBuildsInputSchema = z.object({
  sortOrder: z
    .intersection(
      SortOrderTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The order to list build IDs. Valid values include:</p> <ul> <li> <p> <code>ASCENDING</code>: List the build IDs in ascending order by build ID.</p> </li> <li> <p> <code>DESCENDING</code>: List the build IDs in descending order by build ID.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'During a previous call, if there are more than 100 items in the list, only the first 100 items are returned, along with a unique string called a <i>nextToken</i>. To get the next batch of items in the list, call this operation again, adding the next token to the call. To get all of the items in the list, keep calling this operation with each subsequent next token that is returned, until no more next tokens are returned.',
        }),
    )
    .exactOptional(),
})

export type ListBuildsInput = z.infer<typeof ListBuildsInputSchema>

export const ListBuildsForProjectOutputSchema = z.object({
  ids: z
    .intersection(
      BuildIdsSchema,
      z
        .any()
        .meta({
          description:
            'A list of build identifiers for the specified build project, with each build ID representing a single build.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'If there are more than 100 items in the list, only the first 100 items are returned, along with a unique string called a <i>nextToken</i>. To get the next batch of items in the list, call this operation again, adding the next token to the call.',
        }),
    )
    .exactOptional(),
})

export type ListBuildsForProjectOutput = z.infer<typeof ListBuildsForProjectOutputSchema>

export const ListBuildsForProjectInputSchema = z.object({
  projectName: z.intersection(
    NonEmptyStringSchema,
    z.any().meta({ description: 'The name of the CodeBuild project.' }),
  ),
  sortOrder: z
    .intersection(
      SortOrderTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The order to sort the results in. The results are sorted by build number, not the build identifier. If this is not specified, the results are sorted in descending order.</p> <p>Valid values include:</p> <ul> <li> <p> <code>ASCENDING</code>: List the build identifiers in ascending order, by build number.</p> </li> <li> <p> <code>DESCENDING</code>: List the build identifiers in descending order, by build number.</p> </li> </ul> <p>If the project has more than 100 builds, setting the sort order will result in an error. </p>',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'During a previous call, if there are more than 100 items in the list, only the first 100 items are returned, along with a unique string called a <i>nextToken</i>. To get the next batch of items in the list, call this operation again, adding the next token to the call. To get all of the items in the list, keep calling this operation with each subsequent next token that is returned, until no more next tokens are returned.',
        }),
    )
    .exactOptional(),
})

export type ListBuildsForProjectInput = z.infer<typeof ListBuildsForProjectInputSchema>

export const PlatformTypeSchema = z.enum(['DEBIAN', 'AMAZON_LINUX', 'UBUNTU', 'WINDOWS_SERVER'])

export type PlatformType = z.infer<typeof PlatformTypeSchema>

export const LanguageTypeSchema = z.enum([
  'JAVA',
  'PYTHON',
  'NODE_JS',
  'RUBY',
  'GOLANG',
  'DOCKER',
  'ANDROID',
  'DOTNET',
  'BASE',
  'PHP',
])

export type LanguageType = z.infer<typeof LanguageTypeSchema>

export const ImageVersionsSchema = z.array(StringSchema)

export type ImageVersions = z.infer<typeof ImageVersionsSchema>

export const EnvironmentImageSchema = z
  .object({
    name: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the Docker image.' }))
      .exactOptional(),
    description: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The description of the Docker image.' }),
      )
      .exactOptional(),
    versions: z
      .intersection(
        ImageVersionsSchema,
        z.any().meta({ description: 'A list of environment image versions.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a Docker image that is managed by CodeBuild.' })

export type EnvironmentImage = z.infer<typeof EnvironmentImageSchema>

export const EnvironmentImagesSchema = z.array(EnvironmentImageSchema)

export type EnvironmentImages = z.infer<typeof EnvironmentImagesSchema>

export const EnvironmentLanguageSchema = z
  .object({
    language: z
      .intersection(
        LanguageTypeSchema,
        z.any().meta({ description: 'The programming language for the Docker images.' }),
      )
      .exactOptional(),
    images: z
      .intersection(
        EnvironmentImagesSchema,
        z
          .any()
          .meta({
            description:
              'The list of Docker images that are related by the specified programming language.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A set of Docker images that are related by programming language and are managed by CodeBuild.',
  })

export type EnvironmentLanguage = z.infer<typeof EnvironmentLanguageSchema>

export const EnvironmentLanguagesSchema = z.array(EnvironmentLanguageSchema)

export type EnvironmentLanguages = z.infer<typeof EnvironmentLanguagesSchema>

export const EnvironmentPlatformSchema = z
  .object({
    platform: z
      .intersection(PlatformTypeSchema, z.any().meta({ description: "The platform's name." }))
      .exactOptional(),
    languages: z
      .intersection(
        EnvironmentLanguagesSchema,
        z
          .any()
          .meta({
            description:
              'The list of programming languages that are available for the specified platform.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A set of Docker images that are related by platform and are managed by CodeBuild.',
  })

export type EnvironmentPlatform = z.infer<typeof EnvironmentPlatformSchema>

export const EnvironmentPlatformsSchema = z.array(EnvironmentPlatformSchema)

export type EnvironmentPlatforms = z.infer<typeof EnvironmentPlatformsSchema>

export const ListCuratedEnvironmentImagesOutputSchema = z.object({
  platforms: z
    .intersection(
      EnvironmentPlatformsSchema,
      z
        .any()
        .meta({
          description:
            'Information about supported platforms for Docker images that are managed by CodeBuild.',
        }),
    )
    .exactOptional(),
})

export type ListCuratedEnvironmentImagesOutput = z.infer<
  typeof ListCuratedEnvironmentImagesOutputSchema
>

export const ListCuratedEnvironmentImagesInputSchema = z.object({})

export type ListCuratedEnvironmentImagesInput = z.infer<
  typeof ListCuratedEnvironmentImagesInputSchema
>

export const ListProjectsOutputSchema = z.object({
  nextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'If there are more than 100 items in the list, only the first 100 items are returned, along with a unique string called a <i>nextToken</i>. To get the next batch of items in the list, call this operation again, adding the next token to the call.',
        }),
    )
    .exactOptional(),
  projects: z
    .intersection(
      ProjectNamesSchema,
      z
        .any()
        .meta({
          description:
            'The list of build project names, with each build project name representing a single build project.',
        }),
    )
    .exactOptional(),
})

export type ListProjectsOutput = z.infer<typeof ListProjectsOutputSchema>

export const ProjectSortByTypeSchema = z.enum(['NAME', 'CREATED_TIME', 'LAST_MODIFIED_TIME'])

export type ProjectSortByType = z.infer<typeof ProjectSortByTypeSchema>

export const ListProjectsInputSchema = z.object({
  sortBy: z
    .intersection(
      ProjectSortByTypeSchema,
      z
        .any()
        .meta({
          description:
            "<p>The criterion to be used to list build project names. Valid values include:</p> <ul> <li> <p> <code>CREATED_TIME</code>: List based on when each build project was created.</p> </li> <li> <p> <code>LAST_MODIFIED_TIME</code>: List based on when information about each build project was last changed.</p> </li> <li> <p> <code>NAME</code>: List based on each build project's name.</p> </li> </ul> <p>Use <code>sortOrder</code> to specify in what order to list the build project names based on the preceding criteria.</p>",
        }),
    )
    .exactOptional(),
  sortOrder: z
    .intersection(
      SortOrderTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The order in which to list build projects. Valid values include:</p> <ul> <li> <p> <code>ASCENDING</code>: List in ascending order.</p> </li> <li> <p> <code>DESCENDING</code>: List in descending order.</p> </li> </ul> <p>Use <code>sortBy</code> to specify the criterion to be used to list build project names.</p>',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NonEmptyStringSchema,
      z
        .any()
        .meta({
          description:
            'During a previous call, if there are more than 100 items in the list, only the first 100 items are returned, along with a unique string called a <i>nextToken</i>. To get the next batch of items in the list, call this operation again, adding the next token to the call. To get all of the items in the list, keep calling this operation with each subsequent next token that is returned, until no more next tokens are returned.',
        }),
    )
    .exactOptional(),
})

export type ListProjectsInput = z.infer<typeof ListProjectsInputSchema>

export const ListReportGroupsOutputSchema = z.object({
  nextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            ' During a previous call, the maximum number of items that can be returned is the value specified in <code>maxResults</code>. If there more items in the list, then a unique string called a <i>nextToken</i> is returned. To get the next batch of items in the list, call this operation again, adding the next token to the call. To get all of the items in the list, keep calling this operation with each subsequent next token that is returned, until no more next tokens are returned. ',
        }),
    )
    .exactOptional(),
  reportGroups: z
    .intersection(
      ReportGroupArnsSchema,
      z
        .any()
        .meta({
          description:
            ' The list of ARNs for the report groups in the current Amazon Web Services account. ',
        }),
    )
    .exactOptional(),
})

export type ListReportGroupsOutput = z.infer<typeof ListReportGroupsOutputSchema>

export const ReportGroupSortByTypeSchema = z.enum(['NAME', 'CREATED_TIME', 'LAST_MODIFIED_TIME'])

export type ReportGroupSortByType = z.infer<typeof ReportGroupSortByTypeSchema>

export const ListReportGroupsInputSchema = z.object({
  sortOrder: z
    .intersection(
      SortOrderTypeSchema,
      z
        .any()
        .meta({
          description:
            ' Used to specify the order to sort the list of returned report groups. Valid values are <code>ASCENDING</code> and <code>DESCENDING</code>. ',
        }),
    )
    .exactOptional(),
  sortBy: z
    .intersection(
      ReportGroupSortByTypeSchema,
      z
        .any()
        .meta({
          description:
            "<p> The criterion to be used to list build report groups. Valid values include: </p> <ul> <li> <p> <code>CREATED_TIME</code>: List based on when each report group was created.</p> </li> <li> <p> <code>LAST_MODIFIED_TIME</code>: List based on when each report group was last changed.</p> </li> <li> <p> <code>NAME</code>: List based on each report group's name.</p> </li> </ul>",
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            ' During a previous call, the maximum number of items that can be returned is the value specified in <code>maxResults</code>. If there more items in the list, then a unique string called a <i>nextToken</i> is returned. To get the next batch of items in the list, call this operation again, adding the next token to the call. To get all of the items in the list, keep calling this operation with each subsequent next token that is returned, until no more next tokens are returned. ',
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      PageSizeSchema,
      z
        .any()
        .meta({
          description:
            ' The maximum number of paginated report groups returned per response. Use <code>nextToken</code> to iterate pages in the list of returned <code>ReportGroup</code> objects. The default value is 100. ',
        }),
    )
    .exactOptional(),
})

export type ListReportGroupsInput = z.infer<typeof ListReportGroupsInputSchema>

export const ListReportsOutputSchema = z.object({
  nextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            ' During a previous call, the maximum number of items that can be returned is the value specified in <code>maxResults</code>. If there more items in the list, then a unique string called a <i>nextToken</i> is returned. To get the next batch of items in the list, call this operation again, adding the next token to the call. To get all of the items in the list, keep calling this operation with each subsequent next token that is returned, until no more next tokens are returned. ',
        }),
    )
    .exactOptional(),
  reports: z
    .intersection(
      ReportArnsSchema,
      z
        .any()
        .meta({
          description:
            ' The list of returned ARNs for the reports in the current Amazon Web Services account. ',
        }),
    )
    .exactOptional(),
})

export type ListReportsOutput = z.infer<typeof ListReportsOutputSchema>

export const ReportFilterSchema = z
  .object({
    status: z
      .intersection(
        ReportStatusTypeSchema,
        z
          .any()
          .meta({
            description:
              ' The status used to filter reports. You can filter using one status only. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' A filter used to return reports with the status specified by the input <code>status</code> parameter. ',
  })

export type ReportFilter = z.infer<typeof ReportFilterSchema>

export const ListReportsInputSchema = z.object({
  sortOrder: z
    .intersection(
      SortOrderTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p> Specifies the sort order for the list of returned reports. Valid values are: </p> <ul> <li> <p> <code>ASCENDING</code>: return reports in chronological order based on their creation date. </p> </li> <li> <p> <code>DESCENDING</code>: return reports in the reverse chronological order based on their creation date. </p> </li> </ul>',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            ' During a previous call, the maximum number of items that can be returned is the value specified in <code>maxResults</code>. If there more items in the list, then a unique string called a <i>nextToken</i> is returned. To get the next batch of items in the list, call this operation again, adding the next token to the call. To get all of the items in the list, keep calling this operation with each subsequent next token that is returned, until no more next tokens are returned. ',
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      PageSizeSchema,
      z
        .any()
        .meta({
          description:
            ' The maximum number of paginated reports returned per response. Use <code>nextToken</code> to iterate pages in the list of returned <code>Report</code> objects. The default value is 100. ',
        }),
    )
    .exactOptional(),
  filter: z
    .intersection(
      ReportFilterSchema,
      z
        .any()
        .meta({
          description: ' A <code>ReportFilter</code> object used to filter the returned reports. ',
        }),
    )
    .exactOptional(),
})

export type ListReportsInput = z.infer<typeof ListReportsInputSchema>

export const ListReportsForReportGroupOutputSchema = z.object({
  nextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            ' During a previous call, the maximum number of items that can be returned is the value specified in <code>maxResults</code>. If there more items in the list, then a unique string called a <i>nextToken</i> is returned. To get the next batch of items in the list, call this operation again, adding the next token to the call. To get all of the items in the list, keep calling this operation with each subsequent next token that is returned, until no more next tokens are returned. ',
        }),
    )
    .exactOptional(),
  reports: z
    .intersection(ReportArnsSchema, z.any().meta({ description: ' The list of report ARNs. ' }))
    .exactOptional(),
})

export type ListReportsForReportGroupOutput = z.infer<typeof ListReportsForReportGroupOutputSchema>

export const ListReportsForReportGroupInputSchema = z.object({
  reportGroupArn: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description: ' The ARN of the report group for which you want to return report ARNs. ',
      }),
  ),
  nextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            ' During a previous call, the maximum number of items that can be returned is the value specified in <code>maxResults</code>. If there more items in the list, then a unique string called a <i>nextToken</i> is returned. To get the next batch of items in the list, call this operation again, adding the next token to the call. To get all of the items in the list, keep calling this operation with each subsequent next token that is returned, until no more next tokens are returned. ',
        }),
    )
    .exactOptional(),
  sortOrder: z
    .intersection(
      SortOrderTypeSchema,
      z
        .any()
        .meta({
          description:
            ' Use to specify whether the results are returned in ascending or descending order. ',
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      PageSizeSchema,
      z
        .any()
        .meta({
          description:
            ' The maximum number of paginated reports in this report group returned per response. Use <code>nextToken</code> to iterate pages in the list of returned <code>Report</code> objects. The default value is 100. ',
        }),
    )
    .exactOptional(),
  filter: z
    .intersection(
      ReportFilterSchema,
      z
        .any()
        .meta({
          description: ' A <code>ReportFilter</code> object used to filter the returned reports. ',
        }),
    )
    .exactOptional(),
})

export type ListReportsForReportGroupInput = z.infer<typeof ListReportsForReportGroupInputSchema>

export const ProjectArnsSchema = z.array(NonEmptyStringSchema).min(1).max(100)

export type ProjectArns = z.infer<typeof ProjectArnsSchema>

export const ListSharedProjectsOutputSchema = z.object({
  nextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            ' During a previous call, the maximum number of items that can be returned is the value specified in <code>maxResults</code>. If there more items in the list, then a unique string called a <i>nextToken</i> is returned. To get the next batch of items in the list, call this operation again, adding the next token to the call. To get all of the items in the list, keep calling this operation with each subsequent next token that is returned, until no more next tokens are returned. ',
        }),
    )
    .exactOptional(),
  projects: z
    .intersection(
      ProjectArnsSchema,
      z
        .any()
        .meta({
          description:
            ' The list of ARNs for the build projects shared with the current Amazon Web Services account or user. ',
        }),
    )
    .exactOptional(),
})

export type ListSharedProjectsOutput = z.infer<typeof ListSharedProjectsOutputSchema>

export const SharedResourceSortByTypeSchema = z.enum(['ARN', 'MODIFIED_TIME'])

export type SharedResourceSortByType = z.infer<typeof SharedResourceSortByTypeSchema>

export const ListSharedProjectsInputSchema = z.object({
  sortBy: z
    .intersection(
      SharedResourceSortByTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p> The criterion to be used to list build projects shared with the current Amazon Web Services account or user. Valid values include: </p> <ul> <li> <p> <code>ARN</code>: List based on the ARN. </p> </li> <li> <p> <code>MODIFIED_TIME</code>: List based on when information about the shared project was last changed. </p> </li> </ul>',
        }),
    )
    .exactOptional(),
  sortOrder: z
    .intersection(
      SortOrderTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The order in which to list shared build projects. Valid values include:</p> <ul> <li> <p> <code>ASCENDING</code>: List in ascending order.</p> </li> <li> <p> <code>DESCENDING</code>: List in descending order.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      PageSizeSchema,
      z
        .any()
        .meta({
          description:
            ' The maximum number of paginated shared build projects returned per response. Use <code>nextToken</code> to iterate pages in the list of returned <code>Project</code> objects. The default value is 100. ',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NonEmptyStringSchema,
      z
        .any()
        .meta({
          description:
            ' During a previous call, the maximum number of items that can be returned is the value specified in <code>maxResults</code>. If there more items in the list, then a unique string called a <i>nextToken</i> is returned. To get the next batch of items in the list, call this operation again, adding the next token to the call. To get all of the items in the list, keep calling this operation with each subsequent next token that is returned, until no more next tokens are returned. ',
        }),
    )
    .exactOptional(),
})

export type ListSharedProjectsInput = z.infer<typeof ListSharedProjectsInputSchema>

export const ListSharedReportGroupsOutputSchema = z.object({
  nextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            ' During a previous call, the maximum number of items that can be returned is the value specified in <code>maxResults</code>. If there more items in the list, then a unique string called a <i>nextToken</i> is returned. To get the next batch of items in the list, call this operation again, adding the next token to the call. To get all of the items in the list, keep calling this operation with each subsequent next token that is returned, until no more next tokens are returned. ',
        }),
    )
    .exactOptional(),
  reportGroups: z
    .intersection(
      ReportGroupArnsSchema,
      z
        .any()
        .meta({
          description:
            ' The list of ARNs for the report groups shared with the current Amazon Web Services account or user. ',
        }),
    )
    .exactOptional(),
})

export type ListSharedReportGroupsOutput = z.infer<typeof ListSharedReportGroupsOutputSchema>

export const ListSharedReportGroupsInputSchema = z.object({
  sortOrder: z
    .intersection(
      SortOrderTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The order in which to list shared report groups. Valid values include:</p> <ul> <li> <p> <code>ASCENDING</code>: List in ascending order.</p> </li> <li> <p> <code>DESCENDING</code>: List in descending order.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  sortBy: z
    .intersection(
      SharedResourceSortByTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p> The criterion to be used to list report groups shared with the current Amazon Web Services account or user. Valid values include: </p> <ul> <li> <p> <code>ARN</code>: List based on the ARN. </p> </li> <li> <p> <code>MODIFIED_TIME</code>: List based on when information about the shared report group was last changed. </p> </li> </ul>',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            ' During a previous call, the maximum number of items that can be returned is the value specified in <code>maxResults</code>. If there more items in the list, then a unique string called a <i>nextToken</i> is returned. To get the next batch of items in the list, call this operation again, adding the next token to the call. To get all of the items in the list, keep calling this operation with each subsequent next token that is returned, until no more next tokens are returned. ',
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      PageSizeSchema,
      z
        .any()
        .meta({
          description:
            ' The maximum number of paginated shared report groups per response. Use <code>nextToken</code> to iterate pages in the list of returned <code>ReportGroup</code> objects. The default value is 100. ',
        }),
    )
    .exactOptional(),
})

export type ListSharedReportGroupsInput = z.infer<typeof ListSharedReportGroupsInputSchema>

export const SourceCredentialsInfoSchema = z
  .object({
    arn: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: ' The Amazon Resource Name (ARN) of the token. ' }),
      )
      .exactOptional(),
    serverType: z
      .intersection(
        ServerTypeSchema,
        z
          .any()
          .meta({
            description:
              ' The type of source provider. The valid options are GITHUB, GITHUB_ENTERPRISE, or BITBUCKET. ',
          }),
      )
      .exactOptional(),
    authType: z
      .intersection(
        AuthTypeSchema,
        z
          .any()
          .meta({
            description:
              ' The type of authentication used by the credentials. Valid options are OAUTH, BASIC_AUTH, or PERSONAL_ACCESS_TOKEN. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' Information about the credentials for a GitHub, GitHub Enterprise, or Bitbucket repository. ',
  })

export type SourceCredentialsInfo = z.infer<typeof SourceCredentialsInfoSchema>

export const SourceCredentialsInfosSchema = z.array(SourceCredentialsInfoSchema)

export type SourceCredentialsInfos = z.infer<typeof SourceCredentialsInfosSchema>

export const ListSourceCredentialsOutputSchema = z.object({
  sourceCredentialsInfos: z
    .intersection(
      SourceCredentialsInfosSchema,
      z
        .any()
        .meta({
          description:
            ' A list of <code>SourceCredentialsInfo</code> objects. Each <code>SourceCredentialsInfo</code> object includes the authentication type, token ARN, and type of source provider for one set of credentials. ',
        }),
    )
    .exactOptional(),
})

export type ListSourceCredentialsOutput = z.infer<typeof ListSourceCredentialsOutputSchema>

export const ListSourceCredentialsInputSchema = z.object({})

export type ListSourceCredentialsInput = z.infer<typeof ListSourceCredentialsInputSchema>

export const PutResourcePolicyOutputSchema = z.object({
  resourceArn: z
    .intersection(
      NonEmptyStringSchema,
      z
        .any()
        .meta({
          description:
            ' The ARN of the <code>Project</code> or <code>ReportGroup</code> resource that is associated with a resource policy. ',
        }),
    )
    .exactOptional(),
})

export type PutResourcePolicyOutput = z.infer<typeof PutResourcePolicyOutputSchema>

export const PutResourcePolicyInputSchema = z.object({
  policy: z.intersection(
    NonEmptyStringSchema,
    z
      .any()
      .meta({
        description:
          ' A JSON-formatted resource policy. For more information, see <a href="https://docs.aws.amazon.com/codebuild/latest/userguide/project-sharing.html#project-sharing-share">Sharing a Project</a> and <a href="https://docs.aws.amazon.com/codebuild/latest/userguide/report-groups-sharing.html#report-groups-sharing-share">Sharing a Report Group</a> in the <i>CodeBuild User Guide</i>. ',
      }),
  ),
  resourceArn: z.intersection(
    NonEmptyStringSchema,
    z
      .any()
      .meta({
        description:
          ' The ARN of the <code>Project</code> or <code>ReportGroup</code> resource you want to associate with a resource policy. ',
      }),
  ),
})

export type PutResourcePolicyInput = z.infer<typeof PutResourcePolicyInputSchema>

export const RetryBuildOutputSchema = z.object({ build: BuildSchema.exactOptional() })

export type RetryBuildOutput = z.infer<typeof RetryBuildOutputSchema>

export const RetryBuildInputSchema = z.object({
  id: z
    .intersection(
      NonEmptyStringSchema,
      z.any().meta({ description: 'Specifies the identifier of the build to restart.' }),
    )
    .exactOptional(),
})

export type RetryBuildInput = z.infer<typeof RetryBuildInputSchema>

export const RetryBuildBatchOutputSchema = z.object({
  buildBatch: BuildBatchSchema.exactOptional(),
})

export type RetryBuildBatchOutput = z.infer<typeof RetryBuildBatchOutputSchema>

export const RetryBuildBatchTypeSchema = z.enum(['RETRY_ALL_BUILDS', 'RETRY_FAILED_BUILDS'])

export type RetryBuildBatchType = z.infer<typeof RetryBuildBatchTypeSchema>

export const RetryBuildBatchInputSchema = z.object({
  id: z
    .intersection(
      NonEmptyStringSchema,
      z.any().meta({ description: 'Specifies the identifier of the batch build to restart.' }),
    )
    .exactOptional(),
  retryType: z
    .intersection(
      RetryBuildBatchTypeSchema,
      z.any().meta({ description: 'Specifies the type of retry to perform.' }),
    )
    .exactOptional(),
})

export type RetryBuildBatchInput = z.infer<typeof RetryBuildBatchInputSchema>

export const StartBuildOutputSchema = z.object({
  build: z
    .intersection(
      BuildSchema,
      z.any().meta({ description: 'Information about the build to be run.' }),
    )
    .exactOptional(),
})

export type StartBuildOutput = z.infer<typeof StartBuildOutputSchema>

export const StartBuildInputSchema = z.object({
  projectName: z.intersection(
    NonEmptyStringSchema,
    z
      .any()
      .meta({ description: 'The name of the CodeBuild build project to start running a build.' }),
  ),
  secondarySourcesOverride: z
    .intersection(
      ProjectSourcesSchema,
      z.any().meta({ description: ' An array of <code>ProjectSource</code> objects. ' }),
    )
    .exactOptional(),
  secondarySourcesVersionOverride: z
    .intersection(
      ProjectSecondarySourceVersionsSchema,
      z
        .any()
        .meta({
          description:
            " An array of <code>ProjectSourceVersion</code> objects that specify one or more versions of the project's secondary sources to be used for this build only. ",
        }),
    )
    .exactOptional(),
  sourceVersion: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "<p>The version of the build input to be built, for this build only. If not specified, the latest version is used. If specified, the contents depends on the source provider:</p> <dl> <dt>CodeCommit</dt> <dd> <p>The commit ID, branch, or Git tag to use.</p> </dd> <dt>GitHub</dt> <dd> <p>The commit ID, pull request ID, branch name, or tag name that corresponds to the version of the source code you want to build. If a pull request ID is specified, it must use the format <code>pr/pull-request-ID</code> (for example <code>pr/25</code>). If a branch name is specified, the branch's HEAD commit ID is used. If not specified, the default branch's HEAD commit ID is used.</p> </dd> <dt>Bitbucket</dt> <dd> <p>The commit ID, branch name, or tag name that corresponds to the version of the source code you want to build. If a branch name is specified, the branch's HEAD commit ID is used. If not specified, the default branch's HEAD commit ID is used.</p> </dd> <dt>Amazon S3</dt> <dd> <p>The version ID of the object that represents the build input ZIP file to use.</p> </dd> </dl> <p>If <code>sourceVersion</code> is specified at the project level, then this <code>sourceVersion</code> (at the build level) takes precedence. </p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/codebuild/latest/userguide/sample-source-version.html\">Source Version Sample with CodeBuild</a> in the <i>CodeBuild User Guide</i>. </p>",
        }),
    )
    .exactOptional(),
  artifactsOverride: z
    .intersection(
      ProjectArtifactsSchema,
      z
        .any()
        .meta({
          description:
            'Build output artifact settings that override, for this build only, the latest ones already defined in the build project.',
        }),
    )
    .exactOptional(),
  secondaryArtifactsOverride: z
    .intersection(
      ProjectArtifactsListSchema,
      z.any().meta({ description: ' An array of <code>ProjectArtifacts</code> objects. ' }),
    )
    .exactOptional(),
  environmentVariablesOverride: z
    .intersection(
      EnvironmentVariablesSchema,
      z
        .any()
        .meta({
          description:
            'A set of environment variables that overrides, for this build only, the latest ones already defined in the build project.',
        }),
    )
    .exactOptional(),
  sourceTypeOverride: z
    .intersection(
      SourceTypeSchema,
      z
        .any()
        .meta({
          description:
            'A source input type, for this build, that overrides the source input defined in the build project.',
        }),
    )
    .exactOptional(),
  sourceLocationOverride: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'A location that overrides, for this build, the source location for the one defined in the build project.',
        }),
    )
    .exactOptional(),
  sourceAuthOverride: z
    .intersection(
      SourceAuthSchema,
      z
        .any()
        .meta({
          description:
            "An authorization type for this build that overrides the one defined in the build project. This override applies only if the build project's source is BitBucket or GitHub.",
        }),
    )
    .exactOptional(),
  gitCloneDepthOverride: z
    .intersection(
      GitCloneDepthSchema,
      z
        .any()
        .meta({
          description:
            'The user-defined depth of history, with a minimum value of 0, that overrides, for this build only, any previous depth of history defined in the build project.',
        }),
    )
    .exactOptional(),
  gitSubmodulesConfigOverride: z
    .intersection(
      GitSubmodulesConfigSchema,
      z
        .any()
        .meta({
          description:
            ' Information about the Git submodules configuration for this build of an CodeBuild build project. ',
        }),
    )
    .exactOptional(),
  buildspecOverride: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>A buildspec file declaration that overrides, for this build only, the latest one already defined in the build project.</p> <p> If this value is set, it can be either an inline buildspec definition, the path to an alternate buildspec file relative to the value of the built-in <code>CODEBUILD_SRC_DIR</code> environment variable, or the path to an S3 bucket. The bucket must be in the same Amazon Web Services Region as the build project. Specify the buildspec file using its ARN (for example, <code>arn:aws:s3:::my-codebuild-sample2/buildspec.yml</code>). If this value is not provided or is set to an empty string, the source code must contain a buildspec file in its root directory. For more information, see <a href="https://docs.aws.amazon.com/codebuild/latest/userguide/build-spec-ref.html#build-spec-ref-name-storage">Buildspec File Name and Storage Location</a>. </p>',
        }),
    )
    .exactOptional(),
  insecureSslOverride: z
    .intersection(
      WrapperBooleanSchema,
      z
        .any()
        .meta({
          description:
            "Enable this flag to override the insecure SSL setting that is specified in the build project. The insecure SSL setting determines whether to ignore SSL warnings while connecting to the project source code. This override applies only if the build's source is GitHub Enterprise.",
        }),
    )
    .exactOptional(),
  reportBuildStatusOverride: z
    .intersection(
      WrapperBooleanSchema,
      z
        .any()
        .meta({
          description:
            '<p> Set to true to report to your source provider the status of a build\'s start and completion. If you use this option with a source provider other than GitHub, GitHub Enterprise, or Bitbucket, an <code>invalidInputException</code> is thrown. </p> <p>To be able to report the build status to the source provider, the user associated with the source provider must have write access to the repo. If the user does not have write access, the build status cannot be updated. For more information, see <a href="https://docs.aws.amazon.com/codebuild/latest/userguide/access-tokens.html">Source provider access</a> in the <i>CodeBuild User Guide</i>.</p> <note> <p> The status of a build triggered by a webhook is always reported to your source provider. </p> </note>',
        }),
    )
    .exactOptional(),
  buildStatusConfigOverride: z
    .intersection(
      BuildStatusConfigSchema,
      z
        .any()
        .meta({
          description:
            'Contains information that defines how the build project reports the build status to the source provider. This option is only used when the source provider is <code>GITHUB</code>, <code>GITHUB_ENTERPRISE</code>, or <code>BITBUCKET</code>.',
        }),
    )
    .exactOptional(),
  environmentTypeOverride: z
    .intersection(
      EnvironmentTypeSchema,
      z
        .any()
        .meta({
          description:
            'A container type for this build that overrides the one specified in the build project.',
        }),
    )
    .exactOptional(),
  imageOverride: z
    .intersection(
      NonEmptyStringSchema,
      z
        .any()
        .meta({
          description:
            'The name of an image for this build that overrides the one specified in the build project.',
        }),
    )
    .exactOptional(),
  computeTypeOverride: z
    .intersection(
      ComputeTypeSchema,
      z
        .any()
        .meta({
          description:
            'The name of a compute type for this build that overrides the one specified in the build project.',
        }),
    )
    .exactOptional(),
  certificateOverride: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The name of a certificate for this build that overrides the one specified in the build project.',
        }),
    )
    .exactOptional(),
  cacheOverride: z
    .intersection(
      ProjectCacheSchema,
      z
        .any()
        .meta({
          description:
            'A ProjectCache object specified for this build that overrides the one defined in the build project.',
        }),
    )
    .exactOptional(),
  serviceRoleOverride: z
    .intersection(
      NonEmptyStringSchema,
      z
        .any()
        .meta({
          description:
            'The name of a service role for this build that overrides the one specified in the build project.',
        }),
    )
    .exactOptional(),
  privilegedModeOverride: z
    .intersection(
      WrapperBooleanSchema,
      z
        .any()
        .meta({
          description: 'Enable this flag to override privileged mode in the build project.',
        }),
    )
    .exactOptional(),
  timeoutInMinutesOverride: z
    .intersection(
      TimeOutSchema,
      z
        .any()
        .meta({
          description:
            'The number of build timeout minutes, from 5 to 480 (8 hours), that overrides, for this build only, the latest setting already defined in the build project.',
        }),
    )
    .exactOptional(),
  queuedTimeoutInMinutesOverride: z
    .intersection(
      TimeOutSchema,
      z
        .any()
        .meta({
          description:
            ' The number of minutes a build is allowed to be queued before it times out. ',
        }),
    )
    .exactOptional(),
  encryptionKeyOverride: z
    .intersection(
      NonEmptyStringSchema,
      z
        .any()
        .meta({
          description:
            "<p>The Key Management Service customer master key (CMK) that overrides the one specified in the build project. The CMK key encrypts the build output artifacts.</p> <note> <p> You can use a cross-account KMS key to encrypt the build output artifacts if your service role has permission to that key. </p> </note> <p>You can specify either the Amazon Resource Name (ARN) of the CMK or, if available, the CMK's alias (using the format <code>alias/&lt;alias-name&gt;</code>).</p>",
        }),
    )
    .exactOptional(),
  logsConfigOverride: z
    .intersection(
      LogsConfigSchema,
      z
        .any()
        .meta({
          description:
            ' Log settings for this build that override the log settings defined in the build project. ',
        }),
    )
    .exactOptional(),
  registryCredentialOverride: z
    .intersection(
      RegistryCredentialSchema,
      z.any().meta({ description: ' The credentials for access to a private registry. ' }),
    )
    .exactOptional(),
  imagePullCredentialsTypeOverride: z
    .intersection(
      ImagePullCredentialsTypeSchema,
      z
        .any()
        .meta({
          description:
            "<p>The type of credentials CodeBuild uses to pull images in your build. There are two valid values: </p> <dl> <dt>CODEBUILD</dt> <dd> <p>Specifies that CodeBuild uses its own credentials. This requires that you modify your ECR repository policy to trust CodeBuild's service principal.</p> </dd> <dt>SERVICE_ROLE</dt> <dd> <p>Specifies that CodeBuild uses your build project's service role. </p> </dd> </dl> <p>When using a cross-account or private registry image, you must use <code>SERVICE_ROLE</code> credentials. When using an CodeBuild curated image, you must use <code>CODEBUILD</code> credentials. </p>",
        }),
    )
    .exactOptional(),
  debugSessionEnabled: z
    .intersection(
      WrapperBooleanSchema,
      z
        .any()
        .meta({
          description:
            'Specifies if session debugging is enabled for this build. For more information, see <a href="https://docs.aws.amazon.com/codebuild/latest/userguide/session-manager.html">Viewing a running build in Session Manager</a>.',
        }),
    )
    .exactOptional(),
})

export type StartBuildInput = z.infer<typeof StartBuildInputSchema>

export const StartBuildBatchOutputSchema = z.object({
  buildBatch: z
    .intersection(
      BuildBatchSchema,
      z
        .any()
        .meta({
          description:
            'A <code>BuildBatch</code> object that contains information about the batch build.',
        }),
    )
    .exactOptional(),
})

export type StartBuildBatchOutput = z.infer<typeof StartBuildBatchOutputSchema>

export const StartBuildBatchInputSchema = z.object({
  projectName: z.intersection(
    NonEmptyStringSchema,
    z.any().meta({ description: 'The name of the project.' }),
  ),
  secondarySourcesOverride: z
    .intersection(
      ProjectSourcesSchema,
      z
        .any()
        .meta({
          description:
            'An array of <code>ProjectSource</code> objects that override the secondary sources defined in the batch build project.',
        }),
    )
    .exactOptional(),
  secondarySourcesVersionOverride: z
    .intersection(
      ProjectSecondarySourceVersionsSchema,
      z
        .any()
        .meta({
          description:
            'An array of <code>ProjectSourceVersion</code> objects that override the secondary source versions in the batch build project.',
        }),
    )
    .exactOptional(),
  sourceVersion: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "<p>The version of the batch build input to be built, for this build only. If not specified, the latest version is used. If specified, the contents depends on the source provider:</p> <dl> <dt>CodeCommit</dt> <dd> <p>The commit ID, branch, or Git tag to use.</p> </dd> <dt>GitHub</dt> <dd> <p>The commit ID, pull request ID, branch name, or tag name that corresponds to the version of the source code you want to build. If a pull request ID is specified, it must use the format <code>pr/pull-request-ID</code> (for example <code>pr/25</code>). If a branch name is specified, the branch's HEAD commit ID is used. If not specified, the default branch's HEAD commit ID is used.</p> </dd> <dt>Bitbucket</dt> <dd> <p>The commit ID, branch name, or tag name that corresponds to the version of the source code you want to build. If a branch name is specified, the branch's HEAD commit ID is used. If not specified, the default branch's HEAD commit ID is used.</p> </dd> <dt>Amazon S3</dt> <dd> <p>The version ID of the object that represents the build input ZIP file to use.</p> </dd> </dl> <p>If <code>sourceVersion</code> is specified at the project level, then this <code>sourceVersion</code> (at the build level) takes precedence. </p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/codebuild/latest/userguide/sample-source-version.html\">Source Version Sample with CodeBuild</a> in the <i>CodeBuild User Guide</i>. </p>",
        }),
    )
    .exactOptional(),
  artifactsOverride: z
    .intersection(
      ProjectArtifactsSchema,
      z
        .any()
        .meta({
          description:
            'An array of <code>ProjectArtifacts</code> objects that contains information about the build output artifact overrides for the build project.',
        }),
    )
    .exactOptional(),
  secondaryArtifactsOverride: z
    .intersection(
      ProjectArtifactsListSchema,
      z
        .any()
        .meta({
          description:
            'An array of <code>ProjectArtifacts</code> objects that override the secondary artifacts defined in the batch build project.',
        }),
    )
    .exactOptional(),
  environmentVariablesOverride: z
    .intersection(
      EnvironmentVariablesSchema,
      z
        .any()
        .meta({
          description:
            'An array of <code>EnvironmentVariable</code> objects that override, or add to, the environment variables defined in the batch build project.',
        }),
    )
    .exactOptional(),
  sourceTypeOverride: z
    .intersection(
      SourceTypeSchema,
      z
        .any()
        .meta({
          description:
            'The source input type that overrides the source input defined in the batch build project.',
        }),
    )
    .exactOptional(),
  sourceLocationOverride: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'A location that overrides, for this batch build, the source location defined in the batch build project.',
        }),
    )
    .exactOptional(),
  sourceAuthOverride: z
    .intersection(
      SourceAuthSchema,
      z
        .any()
        .meta({
          description:
            "A <code>SourceAuth</code> object that overrides the one defined in the batch build project. This override applies only if the build project's source is BitBucket or GitHub.",
        }),
    )
    .exactOptional(),
  gitCloneDepthOverride: z
    .intersection(
      GitCloneDepthSchema,
      z
        .any()
        .meta({
          description:
            'The user-defined depth of history, with a minimum value of 0, that overrides, for this batch build only, any previous depth of history defined in the batch build project.',
        }),
    )
    .exactOptional(),
  gitSubmodulesConfigOverride: z
    .intersection(
      GitSubmodulesConfigSchema,
      z
        .any()
        .meta({
          description:
            'A <code>GitSubmodulesConfig</code> object that overrides the Git submodules configuration for this batch build.',
        }),
    )
    .exactOptional(),
  buildspecOverride: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>A buildspec file declaration that overrides, for this build only, the latest one already defined in the build project.</p> <p>If this value is set, it can be either an inline buildspec definition, the path to an alternate buildspec file relative to the value of the built-in <code>CODEBUILD_SRC_DIR</code> environment variable, or the path to an S3 bucket. The bucket must be in the same Amazon Web Services Region as the build project. Specify the buildspec file using its ARN (for example, <code>arn:aws:s3:::my-codebuild-sample2/buildspec.yml</code>). If this value is not provided or is set to an empty string, the source code must contain a buildspec file in its root directory. For more information, see <a href="https://docs.aws.amazon.com/codebuild/latest/userguide/build-spec-ref.html#build-spec-ref-name-storage">Buildspec File Name and Storage Location</a>. </p>',
        }),
    )
    .exactOptional(),
  insecureSslOverride: z
    .intersection(
      WrapperBooleanSchema,
      z
        .any()
        .meta({
          description:
            "Enable this flag to override the insecure SSL setting that is specified in the batch build project. The insecure SSL setting determines whether to ignore SSL warnings while connecting to the project source code. This override applies only if the build's source is GitHub Enterprise.",
        }),
    )
    .exactOptional(),
  reportBuildBatchStatusOverride: z
    .intersection(
      WrapperBooleanSchema,
      z
        .any()
        .meta({
          description:
            "<p>Set to <code>true</code> to report to your source provider the status of a batch build's start and completion. If you use this option with a source provider other than GitHub, GitHub Enterprise, or Bitbucket, an <code>invalidInputException</code> is thrown. </p> <note> <p>The status of a build triggered by a webhook is always reported to your source provider. </p> </note>",
        }),
    )
    .exactOptional(),
  environmentTypeOverride: z
    .intersection(
      EnvironmentTypeSchema,
      z
        .any()
        .meta({
          description:
            'A container type for this batch build that overrides the one specified in the batch build project.',
        }),
    )
    .exactOptional(),
  imageOverride: z
    .intersection(
      NonEmptyStringSchema,
      z
        .any()
        .meta({
          description:
            'The name of an image for this batch build that overrides the one specified in the batch build project.',
        }),
    )
    .exactOptional(),
  computeTypeOverride: z
    .intersection(
      ComputeTypeSchema,
      z
        .any()
        .meta({
          description:
            'The name of a compute type for this batch build that overrides the one specified in the batch build project.',
        }),
    )
    .exactOptional(),
  certificateOverride: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The name of a certificate for this batch build that overrides the one specified in the batch build project.',
        }),
    )
    .exactOptional(),
  cacheOverride: z
    .intersection(
      ProjectCacheSchema,
      z
        .any()
        .meta({
          description: 'A <code>ProjectCache</code> object that specifies cache overrides.',
        }),
    )
    .exactOptional(),
  serviceRoleOverride: z
    .intersection(
      NonEmptyStringSchema,
      z
        .any()
        .meta({
          description:
            'The name of a service role for this batch build that overrides the one specified in the batch build project.',
        }),
    )
    .exactOptional(),
  privilegedModeOverride: z
    .intersection(
      WrapperBooleanSchema,
      z
        .any()
        .meta({
          description: 'Enable this flag to override privileged mode in the batch build project.',
        }),
    )
    .exactOptional(),
  buildTimeoutInMinutesOverride: z
    .intersection(
      TimeOutSchema,
      z
        .any()
        .meta({ description: 'Overrides the build timeout specified in the batch build project.' }),
    )
    .exactOptional(),
  queuedTimeoutInMinutesOverride: z
    .intersection(
      TimeOutSchema,
      z
        .any()
        .meta({
          description:
            'The number of minutes a batch build is allowed to be queued before it times out.',
        }),
    )
    .exactOptional(),
  encryptionKeyOverride: z
    .intersection(
      NonEmptyStringSchema,
      z
        .any()
        .meta({
          description:
            "<p>The Key Management Service customer master key (CMK) that overrides the one specified in the batch build project. The CMK key encrypts the build output artifacts.</p> <note> <p>You can use a cross-account KMS key to encrypt the build output artifacts if your service role has permission to that key. </p> </note> <p>You can specify either the Amazon Resource Name (ARN) of the CMK or, if available, the CMK's alias (using the format <code>alias/&lt;alias-name&gt;</code>).</p>",
        }),
    )
    .exactOptional(),
  logsConfigOverride: z
    .intersection(
      LogsConfigSchema,
      z
        .any()
        .meta({
          description:
            'A <code>LogsConfig</code> object that override the log settings defined in the batch build project.',
        }),
    )
    .exactOptional(),
  registryCredentialOverride: z
    .intersection(
      RegistryCredentialSchema,
      z
        .any()
        .meta({
          description:
            'A <code>RegistryCredential</code> object that overrides credentials for access to a private registry.',
        }),
    )
    .exactOptional(),
  imagePullCredentialsTypeOverride: z
    .intersection(
      ImagePullCredentialsTypeSchema,
      z
        .any()
        .meta({
          description:
            "<p>The type of credentials CodeBuild uses to pull images in your batch build. There are two valid values: </p> <dl> <dt>CODEBUILD</dt> <dd> <p>Specifies that CodeBuild uses its own credentials. This requires that you modify your ECR repository policy to trust CodeBuild's service principal.</p> </dd> <dt>SERVICE_ROLE</dt> <dd> <p>Specifies that CodeBuild uses your build project's service role. </p> </dd> </dl> <p>When using a cross-account or private registry image, you must use <code>SERVICE_ROLE</code> credentials. When using an CodeBuild curated image, you must use <code>CODEBUILD</code> credentials. </p>",
        }),
    )
    .exactOptional(),
  buildBatchConfigOverride: z
    .intersection(
      ProjectBuildBatchConfigSchema,
      z
        .any()
        .meta({
          description:
            'A <code>BuildBatchConfigOverride</code> object that contains batch build configuration overrides.',
        }),
    )
    .exactOptional(),
  debugSessionEnabled: z
    .intersection(
      WrapperBooleanSchema,
      z
        .any()
        .meta({
          description:
            'Specifies if session debugging is enabled for this batch build. For more information, see <a href="https://docs.aws.amazon.com/codebuild/latest/userguide/session-manager.html">Viewing a running build in Session Manager</a>. Batch session debugging is not supported for matrix batch builds.',
        }),
    )
    .exactOptional(),
})

export type StartBuildBatchInput = z.infer<typeof StartBuildBatchInputSchema>

export const StopBuildOutputSchema = z.object({
  build: z
    .intersection(BuildSchema, z.any().meta({ description: 'Information about the build.' }))
    .exactOptional(),
})

export type StopBuildOutput = z.infer<typeof StopBuildOutputSchema>

export const StopBuildInputSchema = z.object({
  id: z.intersection(NonEmptyStringSchema, z.any().meta({ description: 'The ID of the build.' })),
})

export type StopBuildInput = z.infer<typeof StopBuildInputSchema>

export const StopBuildBatchOutputSchema = z.object({ buildBatch: BuildBatchSchema.exactOptional() })

export type StopBuildBatchOutput = z.infer<typeof StopBuildBatchOutputSchema>

export const StopBuildBatchInputSchema = z.object({
  id: z.intersection(
    NonEmptyStringSchema,
    z.any().meta({ description: 'The identifier of the batch build to stop.' }),
  ),
})

export type StopBuildBatchInput = z.infer<typeof StopBuildBatchInputSchema>

export const UpdateProjectOutputSchema = z.object({
  project: z
    .intersection(
      ProjectSchema,
      z.any().meta({ description: 'Information about the build project that was changed.' }),
    )
    .exactOptional(),
})

export type UpdateProjectOutput = z.infer<typeof UpdateProjectOutputSchema>

export const UpdateProjectInputSchema = z.object({
  name: z.intersection(
    NonEmptyStringSchema,
    z
      .any()
      .meta({
        description:
          "<p>The name of the build project.</p> <note> <p>You cannot change a build project's name.</p> </note>",
      }),
  ),
  description: z
    .intersection(
      ProjectDescriptionSchema,
      z.any().meta({ description: 'A new or replacement description of the build project.' }),
    )
    .exactOptional(),
  source: z
    .intersection(
      ProjectSourceSchema,
      z
        .any()
        .meta({
          description:
            'Information to be changed about the build input source code for the build project.',
        }),
    )
    .exactOptional(),
  secondarySources: z
    .intersection(
      ProjectSourcesSchema,
      z.any().meta({ description: ' An array of <code>ProjectSource</code> objects. ' }),
    )
    .exactOptional(),
  sourceVersion: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "<p> A version of the build input to be built for this project. If not specified, the latest version is used. If specified, it must be one of: </p> <ul> <li> <p>For CodeCommit: the commit ID, branch, or Git tag to use.</p> </li> <li> <p>For GitHub: the commit ID, pull request ID, branch name, or tag name that corresponds to the version of the source code you want to build. If a pull request ID is specified, it must use the format <code>pr/pull-request-ID</code> (for example <code>pr/25</code>). If a branch name is specified, the branch's HEAD commit ID is used. If not specified, the default branch's HEAD commit ID is used.</p> </li> <li> <p>For Bitbucket: the commit ID, branch name, or tag name that corresponds to the version of the source code you want to build. If a branch name is specified, the branch's HEAD commit ID is used. If not specified, the default branch's HEAD commit ID is used.</p> </li> <li> <p>For Amazon S3: the version ID of the object that represents the build input ZIP file to use.</p> </li> </ul> <p> If <code>sourceVersion</code> is specified at the build level, then that version takes precedence over this <code>sourceVersion</code> (at the project level). </p> <p> For more information, see <a href=\"https://docs.aws.amazon.com/codebuild/latest/userguide/sample-source-version.html\">Source Version Sample with CodeBuild</a> in the <i>CodeBuild User Guide</i>. </p>",
        }),
    )
    .exactOptional(),
  secondarySourceVersions: z
    .intersection(
      ProjectSecondarySourceVersionsSchema,
      z
        .any()
        .meta({
          description:
            ' An array of <code>ProjectSourceVersion</code> objects. If <code>secondarySourceVersions</code> is specified at the build level, then they take over these <code>secondarySourceVersions</code> (at the project level). ',
        }),
    )
    .exactOptional(),
  artifacts: z
    .intersection(
      ProjectArtifactsSchema,
      z
        .any()
        .meta({
          description:
            'Information to be changed about the build output artifacts for the build project.',
        }),
    )
    .exactOptional(),
  secondaryArtifacts: z
    .intersection(
      ProjectArtifactsListSchema,
      z.any().meta({ description: ' An array of <code>ProjectArtifact</code> objects. ' }),
    )
    .exactOptional(),
  cache: z
    .intersection(
      ProjectCacheSchema,
      z
        .any()
        .meta({
          description:
            'Stores recently used information so that it can be quickly accessed at a later time.',
        }),
    )
    .exactOptional(),
  environment: z
    .intersection(
      ProjectEnvironmentSchema,
      z
        .any()
        .meta({
          description:
            'Information to be changed about the build environment for the build project.',
        }),
    )
    .exactOptional(),
  serviceRole: z
    .intersection(
      NonEmptyStringSchema,
      z
        .any()
        .meta({
          description:
            'The replacement ARN of the IAM role that enables CodeBuild to interact with dependent Amazon Web Services services on behalf of the Amazon Web Services account.',
        }),
    )
    .exactOptional(),
  timeoutInMinutes: z
    .intersection(
      TimeOutSchema,
      z
        .any()
        .meta({
          description:
            'The replacement value in minutes, from 5 to 480 (8 hours), for CodeBuild to wait before timing out any related build that did not get marked as completed.',
        }),
    )
    .exactOptional(),
  queuedTimeoutInMinutes: z
    .intersection(
      TimeOutSchema,
      z
        .any()
        .meta({
          description:
            ' The number of minutes a build is allowed to be queued before it times out. ',
        }),
    )
    .exactOptional(),
  encryptionKey: z
    .intersection(
      NonEmptyStringSchema,
      z
        .any()
        .meta({
          description:
            "<p>The Key Management Service customer master key (CMK) to be used for encrypting the build output artifacts.</p> <note> <p> You can use a cross-account KMS key to encrypt the build output artifacts if your service role has permission to that key. </p> </note> <p>You can specify either the Amazon Resource Name (ARN) of the CMK or, if available, the CMK's alias (using the format <code>alias/&lt;alias-name&gt;</code>). </p>",
        }),
    )
    .exactOptional(),
  tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            '<p>An updated list of tag key and value pairs associated with this build project.</p> <p>These tags are available for use by Amazon Web Services services that support CodeBuild build project tags.</p>',
        }),
    )
    .exactOptional(),
  vpcConfig: z
    .intersection(
      VpcConfigSchema,
      z
        .any()
        .meta({ description: 'VpcConfig enables CodeBuild to access resources in an Amazon VPC.' }),
    )
    .exactOptional(),
  badgeEnabled: z
    .intersection(
      WrapperBooleanSchema,
      z
        .any()
        .meta({
          description:
            "Set this to true to generate a publicly accessible URL for your project's build badge.",
        }),
    )
    .exactOptional(),
  logsConfig: z
    .intersection(
      LogsConfigSchema,
      z
        .any()
        .meta({
          description:
            ' Information about logs for the build project. A project can create logs in CloudWatch Logs, logs in an S3 bucket, or both. ',
        }),
    )
    .exactOptional(),
  fileSystemLocations: z
    .intersection(
      ProjectFileSystemLocationsSchema,
      z
        .any()
        .meta({
          description:
            ' An array of <code>ProjectFileSystemLocation</code> objects for a CodeBuild build project. A <code>ProjectFileSystemLocation</code> object specifies the <code>identifier</code>, <code>location</code>, <code>mountOptions</code>, <code>mountPoint</code>, and <code>type</code> of a file system created using Amazon Elastic File System. ',
        }),
    )
    .exactOptional(),
  buildBatchConfig: ProjectBuildBatchConfigSchema.exactOptional(),
  concurrentBuildLimit: z
    .intersection(
      WrapperIntSchema,
      z
        .any()
        .meta({
          description:
            '<p>The maximum number of concurrent builds that are allowed for this project.</p> <p>New builds are only started if the current number of builds is less than or equal to this limit. If the current build count meets this limit, new builds are throttled and are not run.</p> <p>To remove this limit, set this value to -1.</p>',
        }),
    )
    .exactOptional(),
})

export type UpdateProjectInput = z.infer<typeof UpdateProjectInputSchema>

export const UpdateProjectVisibilityOutputSchema = z.object({
  projectArn: z
    .intersection(
      NonEmptyStringSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the build project.' }),
    )
    .exactOptional(),
  publicProjectAlias: z
    .intersection(
      NonEmptyStringSchema,
      z
        .any()
        .meta({ description: 'Contains the project identifier used with the public build APIs. ' }),
    )
    .exactOptional(),
  projectVisibility: ProjectVisibilityTypeSchema.exactOptional(),
})

export type UpdateProjectVisibilityOutput = z.infer<typeof UpdateProjectVisibilityOutputSchema>

export const UpdateProjectVisibilityInputSchema = z.object({
  projectArn: z.intersection(
    NonEmptyStringSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the build project.' }),
  ),
  projectVisibility: ProjectVisibilityTypeSchema,
  resourceAccessRole: z
    .intersection(
      NonEmptyStringSchema,
      z
        .any()
        .meta({
          description:
            "The ARN of the IAM role that enables CodeBuild to access the CloudWatch Logs and Amazon S3 artifacts for the project's builds.",
        }),
    )
    .exactOptional(),
})

export type UpdateProjectVisibilityInput = z.infer<typeof UpdateProjectVisibilityInputSchema>

export const UpdateReportGroupOutputSchema = z.object({
  reportGroup: z
    .intersection(
      ReportGroupSchema,
      z.any().meta({ description: ' Information about the updated report group. ' }),
    )
    .exactOptional(),
})

export type UpdateReportGroupOutput = z.infer<typeof UpdateReportGroupOutputSchema>

export const UpdateReportGroupInputSchema = z.object({
  arn: z.intersection(
    NonEmptyStringSchema,
    z.any().meta({ description: ' The ARN of the report group to update. ' }),
  ),
  exportConfig: z
    .intersection(
      ReportExportConfigSchema,
      z
        .any()
        .meta({
          description:
            '<p> Used to specify an updated export type. Valid values are: </p> <ul> <li> <p> <code>S3</code>: The report results are exported to an S3 bucket. </p> </li> <li> <p> <code>NO_EXPORT</code>: The report results are not exported. </p> </li> </ul>',
        }),
    )
    .exactOptional(),
  tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            '<p> An updated list of tag key and value pairs associated with this report group. </p> <p>These tags are available for use by Amazon Web Services services that support CodeBuild report group tags.</p>',
        }),
    )
    .exactOptional(),
})

export type UpdateReportGroupInput = z.infer<typeof UpdateReportGroupInputSchema>

export const UpdateWebhookOutputSchema = z.object({
  webhook: z
    .intersection(
      WebhookSchema,
      z
        .any()
        .meta({
          description:
            " Information about a repository's webhook that is associated with a project in CodeBuild. ",
        }),
    )
    .exactOptional(),
})

export type UpdateWebhookOutput = z.infer<typeof UpdateWebhookOutputSchema>

export const UpdateWebhookInputSchema = z.object({
  projectName: z.intersection(
    ProjectNameSchema,
    z.any().meta({ description: 'The name of the CodeBuild project.' }),
  ),
  branchFilter: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>A regular expression used to determine which repository branches are built when a webhook is triggered. If the name of a branch matches the regular expression, then it is built. If <code>branchFilter</code> is empty, then all branches are built.</p> <note> <p> It is recommended that you use <code>filterGroups</code> instead of <code>branchFilter</code>. </p> </note>',
        }),
    )
    .exactOptional(),
  rotateSecret: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            " A boolean value that specifies whether the associated GitHub repository's secret token should be updated. If you use Bitbucket for your repository, <code>rotateSecret</code> is ignored. ",
        }),
    )
    .exactOptional(),
  filterGroups: z
    .intersection(
      FilterGroupsSchema,
      z
        .any()
        .meta({
          description:
            ' An array of arrays of <code>WebhookFilter</code> objects used to determine if a webhook event can trigger a build. A filter group must contain at least one <code>EVENT</code> <code>WebhookFilter</code>. ',
        }),
    )
    .exactOptional(),
  buildType: z
    .intersection(
      WebhookBuildTypeSchema,
      z.any().meta({ description: 'Specifies the type of build this webhook will trigger.' }),
    )
    .exactOptional(),
})

export type UpdateWebhookInput = z.infer<typeof UpdateWebhookInputSchema>

export const XAmzContentSha256ParamsSchema = z.string()
export const XAmzDateParamsSchema = z.string()
export const XAmzAlgorithmParamsSchema = z.string()
export const XAmzCredentialParamsSchema = z.string()
export const XAmzSecurityTokenParamsSchema = z.string()
export const XAmzSignatureParamsSchema = z.string()
export const XAmzSignedHeadersParamsSchema = z.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postXAmzTargetCodeBuild20161006BatchDeleteBuildsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodeBuild_20161006.BatchDeleteBuilds'),
  }),
  json: BatchDeleteBuildsInputSchema,
  response: BatchDeleteBuildsOutputSchema,
})

export const postXAmzTargetCodeBuild20161006BatchGetBuildBatchesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodeBuild_20161006.BatchGetBuildBatches'),
  }),
  json: BatchGetBuildBatchesInputSchema,
  response: BatchGetBuildBatchesOutputSchema,
})

export const postXAmzTargetCodeBuild20161006BatchGetBuildsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodeBuild_20161006.BatchGetBuilds'),
  }),
  json: BatchGetBuildsInputSchema,
  response: BatchGetBuildsOutputSchema,
})

export const postXAmzTargetCodeBuild20161006BatchGetProjectsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodeBuild_20161006.BatchGetProjects'),
  }),
  json: BatchGetProjectsInputSchema,
  response: BatchGetProjectsOutputSchema,
})

export const postXAmzTargetCodeBuild20161006BatchGetReportGroupsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodeBuild_20161006.BatchGetReportGroups'),
  }),
  json: BatchGetReportGroupsInputSchema,
  response: BatchGetReportGroupsOutputSchema,
})

export const postXAmzTargetCodeBuild20161006BatchGetReportsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodeBuild_20161006.BatchGetReports'),
  }),
  json: BatchGetReportsInputSchema,
  response: BatchGetReportsOutputSchema,
})

export const postXAmzTargetCodeBuild20161006CreateProjectHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodeBuild_20161006.CreateProject'),
  }),
  json: CreateProjectInputSchema,
  response: CreateProjectOutputSchema,
})

export const postXAmzTargetCodeBuild20161006CreateReportGroupHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodeBuild_20161006.CreateReportGroup'),
  }),
  json: CreateReportGroupInputSchema,
  response: CreateReportGroupOutputSchema,
})

export const postXAmzTargetCodeBuild20161006CreateWebhookHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodeBuild_20161006.CreateWebhook'),
  }),
  json: CreateWebhookInputSchema,
  response: CreateWebhookOutputSchema,
})

export const postXAmzTargetCodeBuild20161006DeleteBuildBatchHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodeBuild_20161006.DeleteBuildBatch'),
  }),
  json: DeleteBuildBatchInputSchema,
  response: DeleteBuildBatchOutputSchema,
})

export const postXAmzTargetCodeBuild20161006DeleteProjectHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodeBuild_20161006.DeleteProject'),
  }),
  json: DeleteProjectInputSchema,
  response: DeleteProjectOutputSchema,
})

export const postXAmzTargetCodeBuild20161006DeleteReportHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodeBuild_20161006.DeleteReport'),
  }),
  json: DeleteReportInputSchema,
  response: DeleteReportOutputSchema,
})

export const postXAmzTargetCodeBuild20161006DeleteReportGroupHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodeBuild_20161006.DeleteReportGroup'),
  }),
  json: DeleteReportGroupInputSchema,
  response: DeleteReportGroupOutputSchema,
})

export const postXAmzTargetCodeBuild20161006DeleteResourcePolicyHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodeBuild_20161006.DeleteResourcePolicy'),
  }),
  json: DeleteResourcePolicyInputSchema,
  response: DeleteResourcePolicyOutputSchema,
})

export const postXAmzTargetCodeBuild20161006DeleteSourceCredentialsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodeBuild_20161006.DeleteSourceCredentials'),
  }),
  json: DeleteSourceCredentialsInputSchema,
  response: DeleteSourceCredentialsOutputSchema,
})

export const postXAmzTargetCodeBuild20161006DeleteWebhookHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodeBuild_20161006.DeleteWebhook'),
  }),
  json: DeleteWebhookInputSchema,
  response: DeleteWebhookOutputSchema,
})

export const postXAmzTargetCodeBuild20161006DescribeCodeCoveragesHandler = defineHandler({
  query: z.object({
    maxResults: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodeBuild_20161006.DescribeCodeCoverages'),
  }),
  json: DescribeCodeCoveragesInputSchema,
  response: DescribeCodeCoveragesOutputSchema,
})

export const postXAmzTargetCodeBuild20161006DescribeTestCasesHandler = defineHandler({
  query: z.object({
    maxResults: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodeBuild_20161006.DescribeTestCases'),
  }),
  json: DescribeTestCasesInputSchema,
  response: DescribeTestCasesOutputSchema,
})

export const postXAmzTargetCodeBuild20161006GetReportGroupTrendHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodeBuild_20161006.GetReportGroupTrend'),
  }),
  json: GetReportGroupTrendInputSchema,
  response: GetReportGroupTrendOutputSchema,
})

export const postXAmzTargetCodeBuild20161006GetResourcePolicyHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodeBuild_20161006.GetResourcePolicy'),
  }),
  json: GetResourcePolicyInputSchema,
  response: GetResourcePolicyOutputSchema,
})

export const postXAmzTargetCodeBuild20161006ImportSourceCredentialsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodeBuild_20161006.ImportSourceCredentials'),
  }),
  json: ImportSourceCredentialsInputSchema,
  response: ImportSourceCredentialsOutputSchema,
})

export const postXAmzTargetCodeBuild20161006InvalidateProjectCacheHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodeBuild_20161006.InvalidateProjectCache'),
  }),
  json: InvalidateProjectCacheInputSchema,
  response: InvalidateProjectCacheOutputSchema,
})

export const postXAmzTargetCodeBuild20161006ListBuildBatchesHandler = defineHandler({
  query: z.object({
    maxResults: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodeBuild_20161006.ListBuildBatches'),
  }),
  json: ListBuildBatchesInputSchema,
  response: ListBuildBatchesOutputSchema,
})

export const postXAmzTargetCodeBuild20161006ListBuildBatchesForProjectHandler = defineHandler({
  query: z.object({
    maxResults: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodeBuild_20161006.ListBuildBatchesForProject'),
  }),
  json: ListBuildBatchesForProjectInputSchema,
  response: ListBuildBatchesForProjectOutputSchema,
})

export const postXAmzTargetCodeBuild20161006ListBuildsHandler = defineHandler({
  query: z.object({ nextToken: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodeBuild_20161006.ListBuilds'),
  }),
  json: ListBuildsInputSchema,
  response: ListBuildsOutputSchema,
})

export const postXAmzTargetCodeBuild20161006ListBuildsForProjectHandler = defineHandler({
  query: z.object({ nextToken: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodeBuild_20161006.ListBuildsForProject'),
  }),
  json: ListBuildsForProjectInputSchema,
  response: ListBuildsForProjectOutputSchema,
})

export const postXAmzTargetCodeBuild20161006ListCuratedEnvironmentImagesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodeBuild_20161006.ListCuratedEnvironmentImages'),
  }),
  json: ListCuratedEnvironmentImagesInputSchema,
  response: ListCuratedEnvironmentImagesOutputSchema,
})

export const postXAmzTargetCodeBuild20161006ListProjectsHandler = defineHandler({
  query: z.object({ nextToken: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodeBuild_20161006.ListProjects'),
  }),
  json: ListProjectsInputSchema,
  response: ListProjectsOutputSchema,
})

export const postXAmzTargetCodeBuild20161006ListReportGroupsHandler = defineHandler({
  query: z.object({
    maxResults: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodeBuild_20161006.ListReportGroups'),
  }),
  json: ListReportGroupsInputSchema,
  response: ListReportGroupsOutputSchema,
})

export const postXAmzTargetCodeBuild20161006ListReportsHandler = defineHandler({
  query: z.object({
    maxResults: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodeBuild_20161006.ListReports'),
  }),
  json: ListReportsInputSchema,
  response: ListReportsOutputSchema,
})

export const postXAmzTargetCodeBuild20161006ListReportsForReportGroupHandler = defineHandler({
  query: z.object({
    maxResults: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodeBuild_20161006.ListReportsForReportGroup'),
  }),
  json: ListReportsForReportGroupInputSchema,
  response: ListReportsForReportGroupOutputSchema,
})

export const postXAmzTargetCodeBuild20161006ListSharedProjectsHandler = defineHandler({
  query: z.object({
    maxResults: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodeBuild_20161006.ListSharedProjects'),
  }),
  json: ListSharedProjectsInputSchema,
  response: ListSharedProjectsOutputSchema,
})

export const postXAmzTargetCodeBuild20161006ListSharedReportGroupsHandler = defineHandler({
  query: z.object({
    maxResults: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodeBuild_20161006.ListSharedReportGroups'),
  }),
  json: ListSharedReportGroupsInputSchema,
  response: ListSharedReportGroupsOutputSchema,
})

export const postXAmzTargetCodeBuild20161006ListSourceCredentialsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodeBuild_20161006.ListSourceCredentials'),
  }),
  json: ListSourceCredentialsInputSchema,
  response: ListSourceCredentialsOutputSchema,
})

export const postXAmzTargetCodeBuild20161006PutResourcePolicyHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodeBuild_20161006.PutResourcePolicy'),
  }),
  json: PutResourcePolicyInputSchema,
  response: PutResourcePolicyOutputSchema,
})

export const postXAmzTargetCodeBuild20161006RetryBuildHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodeBuild_20161006.RetryBuild'),
  }),
  json: RetryBuildInputSchema,
  response: RetryBuildOutputSchema,
})

export const postXAmzTargetCodeBuild20161006RetryBuildBatchHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodeBuild_20161006.RetryBuildBatch'),
  }),
  json: RetryBuildBatchInputSchema,
  response: RetryBuildBatchOutputSchema,
})

export const postXAmzTargetCodeBuild20161006StartBuildHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodeBuild_20161006.StartBuild'),
  }),
  json: StartBuildInputSchema,
  response: StartBuildOutputSchema,
})

export const postXAmzTargetCodeBuild20161006StartBuildBatchHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodeBuild_20161006.StartBuildBatch'),
  }),
  json: StartBuildBatchInputSchema,
  response: StartBuildBatchOutputSchema,
})

export const postXAmzTargetCodeBuild20161006StopBuildHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodeBuild_20161006.StopBuild'),
  }),
  json: StopBuildInputSchema,
  response: StopBuildOutputSchema,
})

export const postXAmzTargetCodeBuild20161006StopBuildBatchHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodeBuild_20161006.StopBuildBatch'),
  }),
  json: StopBuildBatchInputSchema,
  response: StopBuildBatchOutputSchema,
})

export const postXAmzTargetCodeBuild20161006UpdateProjectHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodeBuild_20161006.UpdateProject'),
  }),
  json: UpdateProjectInputSchema,
  response: UpdateProjectOutputSchema,
})

export const postXAmzTargetCodeBuild20161006UpdateProjectVisibilityHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodeBuild_20161006.UpdateProjectVisibility'),
  }),
  json: UpdateProjectVisibilityInputSchema,
  response: UpdateProjectVisibilityOutputSchema,
})

export const postXAmzTargetCodeBuild20161006UpdateReportGroupHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodeBuild_20161006.UpdateReportGroup'),
  }),
  json: UpdateReportGroupInputSchema,
  response: UpdateReportGroupOutputSchema,
})

export const postXAmzTargetCodeBuild20161006UpdateWebhookHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CodeBuild_20161006.UpdateWebhook'),
  }),
  json: UpdateWebhookInputSchema,
  response: UpdateWebhookOutputSchema,
})
