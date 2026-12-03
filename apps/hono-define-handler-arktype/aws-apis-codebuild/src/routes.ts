import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const NonEmptyStringSchema = type('string').narrow(
  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
)

export type NonEmptyString = typeof NonEmptyStringSchema.infer

export const BuildIdsSchema = type(type(NonEmptyStringSchema).array()).and(
  type('1 <= unknown[] <= 100'),
)

export type BuildIds = typeof BuildIdsSchema.infer

export const StringSchema = type('string')

export type String = typeof StringSchema.infer

export const BuildNotDeletedSchema = type({
  'id?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The ID of the build that could not be successfully deleted.'),
  ),
  'statusCode?': type(StringSchema).and(
    type('unknown').describe(
      'Additional information about the build that could not be successfully deleted.',
    ),
  ),
}).describe('Information about a build that could not be successfully deleted.')

export type BuildNotDeleted = typeof BuildNotDeletedSchema.infer

export const BuildsNotDeletedSchema = type(BuildNotDeletedSchema).array()

export type BuildsNotDeleted = typeof BuildsNotDeletedSchema.infer

export const BatchDeleteBuildsOutputSchema = type({
  'buildsDeleted?': type(BuildIdsSchema).and(
    type('unknown').describe('The IDs of the builds that were successfully deleted.'),
  ),
  'buildsNotDeleted?': type(BuildsNotDeletedSchema).and(
    type('unknown').describe(
      'Information about any builds that could not be successfully deleted.',
    ),
  ),
})

export type BatchDeleteBuildsOutput = typeof BatchDeleteBuildsOutputSchema.infer

export const BatchDeleteBuildsInputSchema = type({
  ids: type(BuildIdsSchema).and(type('unknown').describe('The IDs of the builds to delete.')),
})

export type BatchDeleteBuildsInput = typeof BatchDeleteBuildsInputSchema.infer

export const InvalidInputExceptionSchema = type('unknown')

export type InvalidInputException = typeof InvalidInputExceptionSchema.infer

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type Timestamp = typeof TimestampSchema.infer

export const StatusTypeSchema = type(
  "'SUCCEEDED' | 'FAILED' | 'FAULT' | 'TIMED_OUT' | 'IN_PROGRESS' | 'STOPPED'",
)

export type StatusType = typeof StatusTypeSchema.infer

export const BuildBatchPhaseTypeSchema = type(
  "'SUBMITTED' | 'DOWNLOAD_BATCHSPEC' | 'IN_PROGRESS' | 'COMBINE_ARTIFACTS' | 'SUCCEEDED' | 'FAILED' | 'STOPPED'",
)

export type BuildBatchPhaseType = typeof BuildBatchPhaseTypeSchema.infer

export const WrapperLongSchema = type('number.integer')

export type WrapperLong = typeof WrapperLongSchema.infer

export const PhaseContextSchema = type({
  'statusCode?': type(StringSchema).and(
    type('unknown').describe('The status code for the context of the build phase.'),
  ),
  'message?': type(StringSchema).and(
    type('unknown').describe(
      "An explanation of the build phase's context. This might include a command ID and an exit code.",
    ),
  ),
}).describe(
  'Additional information about a build phase that has an error. You can use this information for troubleshooting.',
)

export type PhaseContext = typeof PhaseContextSchema.infer

export const PhaseContextsSchema = type(PhaseContextSchema).array()

export type PhaseContexts = typeof PhaseContextsSchema.infer

export const BuildBatchPhaseSchema = type({
  'phaseType?': type(BuildBatchPhaseTypeSchema).and(
    type('unknown').describe(
      '<p>The name of the batch build phase. Valid values include:</p> <dl> <dt>COMBINE_ARTIFACTS</dt> <dd> <p>Build output artifacts are being combined and uploaded to the output location.</p> </dd> <dt>DOWNLOAD_BATCHSPEC</dt> <dd> <p>The batch build specification is being downloaded.</p> </dd> <dt>FAILED</dt> <dd> <p>One or more of the builds failed.</p> </dd> <dt>IN_PROGRESS</dt> <dd> <p>The batch build is in progress.</p> </dd> <dt>STOPPED</dt> <dd> <p>The batch build was stopped.</p> </dd> <dt>SUBMITTED</dt> <dd> <p>The btach build has been submitted.</p> </dd> <dt>SUCCEEDED</dt> <dd> <p>The batch build succeeded.</p> </dd> </dl>',
    ),
  ),
  'phaseStatus?': type(StatusTypeSchema).and(
    type('unknown').describe(
      '<p>The current status of the batch build phase. Valid values include:</p> <dl> <dt>FAILED</dt> <dd> <p>The build phase failed.</p> </dd> <dt>FAULT</dt> <dd> <p>The build phase faulted.</p> </dd> <dt>IN_PROGRESS</dt> <dd> <p>The build phase is still in progress.</p> </dd> <dt>STOPPED</dt> <dd> <p>The build phase stopped.</p> </dd> <dt>SUCCEEDED</dt> <dd> <p>The build phase succeeded.</p> </dd> <dt>TIMED_OUT</dt> <dd> <p>The build phase timed out.</p> </dd> </dl>',
    ),
  ),
  'startTime?': type(TimestampSchema).and(
    type('unknown').describe('When the batch build phase started, expressed in Unix time format.'),
  ),
  'endTime?': type(TimestampSchema).and(
    type('unknown').describe('When the batch build phase ended, expressed in Unix time format.'),
  ),
  'durationInSeconds?': type(WrapperLongSchema).and(
    type('unknown').describe(
      "How long, in seconds, between the starting and ending times of the batch build's phase.",
    ),
  ),
  'contexts?': type(PhaseContextsSchema).and(
    type('unknown').describe(
      'Additional information about the batch build phase. Especially to help troubleshoot a failed batch build.',
    ),
  ),
}).describe('Contains information about a stage for a batch build.')

export type BuildBatchPhase = typeof BuildBatchPhaseSchema.infer

export const BuildBatchPhasesSchema = type(BuildBatchPhaseSchema).array()

export type BuildBatchPhases = typeof BuildBatchPhasesSchema.infer

export const SourceTypeSchema = type(
  "'CODECOMMIT' | 'CODEPIPELINE' | 'GITHUB' | 'S3' | 'BITBUCKET' | 'GITHUB_ENTERPRISE' | 'NO_SOURCE'",
)

export type SourceType = typeof SourceTypeSchema.infer

export const GitCloneDepthSchema = type('number.integer >= 0')

export type GitCloneDepth = typeof GitCloneDepthSchema.infer

export const WrapperBooleanSchema = type('boolean')

export type WrapperBoolean = typeof WrapperBooleanSchema.infer

export const GitSubmodulesConfigSchema = type({
  fetchSubmodules: type(WrapperBooleanSchema).and(
    type('unknown').describe(
      ' Set to true to fetch Git submodules for your CodeBuild build project. ',
    ),
  ),
}).describe(' Information about the Git submodules configuration for an CodeBuild build project. ')

export type GitSubmodulesConfig = typeof GitSubmodulesConfigSchema.infer

export const SourceAuthTypeSchema = type("'OAUTH'")

export type SourceAuthType = typeof SourceAuthTypeSchema.infer

export const SourceAuthSchema = type({
  type: type(SourceAuthTypeSchema).and(
    type('unknown').describe(
      '<note> <p> This data type is deprecated and is no longer accurate or used. </p> </note> <p>The authorization type to use. The only valid value is <code>OAUTH</code>, which represents the OAuth authorization type.</p>',
    ),
  ),
  'resource?': type(StringSchema).and(
    type('unknown').describe(
      'The resource value that applies to the specified authorization type.',
    ),
  ),
}).describe(
  "<p>Information about the authorization settings for CodeBuild to access the source code to be built.</p> <p>This information is for the CodeBuild console's use only. Your code should not get or set this information directly.</p>",
)

export type SourceAuth = typeof SourceAuthSchema.infer

export const BuildStatusConfigSchema = type({
  'context?': type(StringSchema).and(
    type('unknown').describe(
      '<p>Specifies the context of the build status CodeBuild sends to the source provider. The usage of this parameter depends on the source provider.</p> <dl> <dt>Bitbucket</dt> <dd> <p>This parameter is used for the <code>name</code> parameter in the Bitbucket commit status. For more information, see <a href="https://developer.atlassian.com/bitbucket/api/2/reference/resource/repositories/%7Bworkspace%7D/%7Brepo_slug%7D/commit/%7Bnode%7D/statuses/build">build</a> in the Bitbucket API documentation.</p> </dd> <dt>GitHub/GitHub Enterprise Server</dt> <dd> <p>This parameter is used for the <code>context</code> parameter in the GitHub commit status. For more information, see <a href="https://developer.github.com/v3/repos/statuses/#create-a-commit-status">Create a commit status</a> in the GitHub developer guide.</p> </dd> </dl>',
    ),
  ),
  'targetUrl?': type(StringSchema).and(
    type('unknown').describe(
      '<p>Specifies the target url of the build status CodeBuild sends to the source provider. The usage of this parameter depends on the source provider.</p> <dl> <dt>Bitbucket</dt> <dd> <p>This parameter is used for the <code>url</code> parameter in the Bitbucket commit status. For more information, see <a href="https://developer.atlassian.com/bitbucket/api/2/reference/resource/repositories/%7Bworkspace%7D/%7Brepo_slug%7D/commit/%7Bnode%7D/statuses/build">build</a> in the Bitbucket API documentation.</p> </dd> <dt>GitHub/GitHub Enterprise Server</dt> <dd> <p>This parameter is used for the <code>target_url</code> parameter in the GitHub commit status. For more information, see <a href="https://developer.github.com/v3/repos/statuses/#create-a-commit-status">Create a commit status</a> in the GitHub developer guide.</p> </dd> </dl>',
    ),
  ),
}).describe(
  'Contains information that defines how the CodeBuild build project reports the build status to the source provider. ',
)

export type BuildStatusConfig = typeof BuildStatusConfigSchema.infer

export const ProjectSourceSchema = type({
  type: type(SourceTypeSchema).and(
    type('unknown').describe(
      '<p>The type of repository that contains the source code to be built. Valid values include:</p> <ul> <li> <p> <code>BITBUCKET</code>: The source code is in a Bitbucket repository.</p> </li> <li> <p> <code>CODECOMMIT</code>: The source code is in an CodeCommit repository.</p> </li> <li> <p> <code>CODEPIPELINE</code>: The source code settings are specified in the source action of a pipeline in CodePipeline.</p> </li> <li> <p> <code>GITHUB</code>: The source code is in a GitHub or GitHub Enterprise Cloud repository.</p> </li> <li> <p> <code>GITHUB_ENTERPRISE</code>: The source code is in a GitHub Enterprise Server repository.</p> </li> <li> <p> <code>NO_SOURCE</code>: The project does not have input source code.</p> </li> <li> <p> <code>S3</code>: The source code is in an Amazon S3 bucket.</p> </li> </ul>',
    ),
  ),
  'location?': type(StringSchema).and(
    type('unknown').describe(
      "<p>Information about the location of the source code to be built. Valid values include:</p> <ul> <li> <p>For source code settings that are specified in the source action of a pipeline in CodePipeline, <code>location</code> should not be specified. If it is specified, CodePipeline ignores it. This is because CodePipeline uses the settings in a pipeline's source action instead of this value.</p> </li> <li> <p>For source code in an CodeCommit repository, the HTTPS clone URL to the repository that contains the source code and the buildspec file (for example, <code>https://git-codecommit.&lt;region-ID&gt;.amazonaws.com/v1/repos/&lt;repo-name&gt;</code>).</p> </li> <li> <p>For source code in an Amazon S3 input bucket, one of the following. </p> <ul> <li> <p>The path to the ZIP file that contains the source code (for example, <code>&lt;bucket-name&gt;/&lt;path&gt;/&lt;object-name&gt;.zip</code>). </p> </li> <li> <p>The path to the folder that contains the source code (for example, <code>&lt;bucket-name&gt;/&lt;path-to-source-code&gt;/&lt;folder&gt;/</code>). </p> </li> </ul> </li> <li> <p>For source code in a GitHub repository, the HTTPS clone URL to the repository that contains the source and the buildspec file. You must connect your Amazon Web Services account to your GitHub account. Use the CodeBuild console to start creating a build project. When you use the console to connect (or reconnect) with GitHub, on the GitHub <b>Authorize application</b> page, for <b>Organization access</b>, choose <b>Request access</b> next to each repository you want to allow CodeBuild to have access to, and then choose <b>Authorize application</b>. (After you have connected to your GitHub account, you do not need to finish creating the build project. You can leave the CodeBuild console.) To instruct CodeBuild to use this connection, in the <code>source</code> object, set the <code>auth</code> object's <code>type</code> value to <code>OAUTH</code>.</p> </li> <li> <p>For source code in a Bitbucket repository, the HTTPS clone URL to the repository that contains the source and the buildspec file. You must connect your Amazon Web Services account to your Bitbucket account. Use the CodeBuild console to start creating a build project. When you use the console to connect (or reconnect) with Bitbucket, on the Bitbucket <b>Confirm access to your account</b> page, choose <b>Grant access</b>. (After you have connected to your Bitbucket account, you do not need to finish creating the build project. You can leave the CodeBuild console.) To instruct CodeBuild to use this connection, in the <code>source</code> object, set the <code>auth</code> object's <code>type</code> value to <code>OAUTH</code>.</p> </li> </ul> <p> If you specify <code>CODEPIPELINE</code> for the <code>Type</code> property, don't specify this property. For all of the other types, you must specify <code>Location</code>. </p>",
    ),
  ),
  'gitCloneDepth?': type(GitCloneDepthSchema).and(
    type('unknown').describe('Information about the Git clone depth for the build project.'),
  ),
  'gitSubmodulesConfig?': type(GitSubmodulesConfigSchema).and(
    type('unknown').describe(
      ' Information about the Git submodules configuration for the build project. ',
    ),
  ),
  'buildspec?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The buildspec file declaration to use for the builds in this build project.</p> <p> If this value is set, it can be either an inline buildspec definition, the path to an alternate buildspec file relative to the value of the built-in <code>CODEBUILD_SRC_DIR</code> environment variable, or the path to an S3 bucket. The bucket must be in the same Amazon Web Services Region as the build project. Specify the buildspec file using its ARN (for example, <code>arn:aws:s3:::my-codebuild-sample2/buildspec.yml</code>). If this value is not provided or is set to an empty string, the source code must contain a buildspec file in its root directory. For more information, see <a href="https://docs.aws.amazon.com/codebuild/latest/userguide/build-spec-ref.html#build-spec-ref-name-storage">Buildspec File Name and Storage Location</a>. </p>',
    ),
  ),
  'auth?': type(SourceAuthSchema).and(
    type('unknown').describe(
      "<p>Information about the authorization settings for CodeBuild to access the source code to be built.</p> <p>This information is for the CodeBuild console's use only. Your code should not get or set this information directly.</p>",
    ),
  ),
  'reportBuildStatus?': type(WrapperBooleanSchema).and(
    type('unknown').describe(
      '<p> Set to true to report the status of a build\'s start and finish to your source provider. This option is valid only when your source provider is GitHub, GitHub Enterprise, or Bitbucket. If this is set and you use a different source provider, an <code>invalidInputException</code> is thrown. </p> <p>To be able to report the build status to the source provider, the user associated with the source provider must have write access to the repo. If the user does not have write access, the build status cannot be updated. For more information, see <a href="https://docs.aws.amazon.com/codebuild/latest/userguide/access-tokens.html">Source provider access</a> in the <i>CodeBuild User Guide</i>.</p> <p>The status of a build triggered by a webhook is always reported to your source provider. </p> <p>If your project\'s builds are triggered by a webhook, you must push a new commit to the repo for a change to this property to take effect.</p>',
    ),
  ),
  'buildStatusConfig?': type(BuildStatusConfigSchema).and(
    type('unknown').describe(
      'Contains information that defines how the build project reports the build status to the source provider. This option is only used when the source provider is <code>GITHUB</code>, <code>GITHUB_ENTERPRISE</code>, or <code>BITBUCKET</code>.',
    ),
  ),
  'insecureSsl?': type(WrapperBooleanSchema).and(
    type('unknown').describe(
      'Enable this flag to ignore SSL warnings while connecting to the project source code.',
    ),
  ),
  'sourceIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      'An identifier for this project source. The identifier can only contain alphanumeric characters and underscores, and must be less than 128 characters in length. ',
    ),
  ),
}).describe('Information about the build input source code for the build project.')

export type ProjectSource = typeof ProjectSourceSchema.infer

export const ProjectSourcesSchema = type(type(ProjectSourceSchema).array()).and(
  type('0 <= unknown[] <= 12'),
)

export type ProjectSources = typeof ProjectSourcesSchema.infer

export const ProjectSourceVersionSchema = type({
  sourceIdentifier: type(StringSchema).and(
    type('unknown').describe(
      'An identifier for a source in the build project. The identifier can only contain alphanumeric characters and underscores, and must be less than 128 characters in length. ',
    ),
  ),
  sourceVersion: type(StringSchema).and(
    type('unknown').describe(
      "<p>The source version for the corresponding source identifier. If specified, must be one of:</p> <ul> <li> <p>For CodeCommit: the commit ID, branch, or Git tag to use.</p> </li> <li> <p>For GitHub: the commit ID, pull request ID, branch name, or tag name that corresponds to the version of the source code you want to build. If a pull request ID is specified, it must use the format <code>pr/pull-request-ID</code> (for example, <code>pr/25</code>). If a branch name is specified, the branch's HEAD commit ID is used. If not specified, the default branch's HEAD commit ID is used.</p> </li> <li> <p>For Bitbucket: the commit ID, branch name, or tag name that corresponds to the version of the source code you want to build. If a branch name is specified, the branch's HEAD commit ID is used. If not specified, the default branch's HEAD commit ID is used.</p> </li> <li> <p>For Amazon S3: the version ID of the object that represents the build input ZIP file to use.</p> </li> </ul> <p> For more information, see <a href=\"https://docs.aws.amazon.com/codebuild/latest/userguide/sample-source-version.html\">Source Version Sample with CodeBuild</a> in the <i>CodeBuild User Guide</i>. </p>",
    ),
  ),
}).describe(' A source identifier and its corresponding version. ')

export type ProjectSourceVersion = typeof ProjectSourceVersionSchema.infer

export const ProjectSecondarySourceVersionsSchema = type(
  type(ProjectSourceVersionSchema).array(),
).and(type('0 <= unknown[] <= 12'))

export type ProjectSecondarySourceVersions = typeof ProjectSecondarySourceVersionsSchema.infer

export const BucketOwnerAccessSchema = type("'NONE' | 'READ_ONLY' | 'FULL'").describe(
  '<p>Specifies the bucket owner\'s access for objects that another account uploads to their Amazon S3 bucket. By default, only the account that uploads the objects to the bucket has access to these objects. This property allows you to give the bucket owner access to these objects.</p> <note> <p>To use this property, your CodeBuild service role must have the <code>s3:PutBucketAcl</code> permission. This permission allows CodeBuild to modify the access control list for the bucket.</p> </note> <p>This property can be one of the following values:</p> <dl> <dt>NONE</dt> <dd> <p>The bucket owner does not have access to the objects. This is the default.</p> </dd> <dt>READ_ONLY</dt> <dd> <p>The bucket owner has read-only access to the objects. The uploading account retains ownership of the objects.</p> </dd> <dt>FULL</dt> <dd> <p>The bucket owner has full access to the objects. Object ownership is determined by the following criteria:</p> <ul> <li> <p>If the bucket is configured with the <b>Bucket owner preferred</b> setting, the bucket owner owns the objects. The uploading account will have object access as specified by the bucket\'s policy.</p> </li> <li> <p>Otherwise, the uploading account retains ownership of the objects.</p> </li> </ul> <p>For more information about Amazon S3 object ownership, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/about-object-ownership.html">Controlling ownership of uploaded objects using S3 Object Ownership</a> in the <i>Amazon Simple Storage Service User Guide</i>.</p> </dd> </dl>',
)

export type BucketOwnerAccess = typeof BucketOwnerAccessSchema.infer

export const BuildArtifactsSchema = type({
  'location?': type(StringSchema).and(
    type('unknown').describe('Information about the location of the build artifacts.'),
  ),
  'sha256sum?': type(StringSchema).and(
    type('unknown').describe(
      "<p>The SHA-256 hash of the build artifact.</p> <p>You can use this hash along with a checksum tool to confirm file integrity and authenticity.</p> <note> <p>This value is available only if the build project's <code>packaging</code> value is set to <code>ZIP</code>.</p> </note>",
    ),
  ),
  'md5sum?': type(StringSchema).and(
    type('unknown').describe(
      "<p>The MD5 hash of the build artifact.</p> <p>You can use this hash along with a checksum tool to confirm file integrity and authenticity.</p> <note> <p>This value is available only if the build project's <code>packaging</code> value is set to <code>ZIP</code>.</p> </note>",
    ),
  ),
  'overrideArtifactName?': type(WrapperBooleanSchema).and(
    type('unknown').describe(
      ' If this flag is set, a name specified in the buildspec file overrides the artifact name. The name specified in a buildspec file is calculated at build time and uses the Shell Command Language. For example, you can append a date and time to your artifact name so that it is always unique. ',
    ),
  ),
  'encryptionDisabled?': type(WrapperBooleanSchema).and(
    type('unknown').describe(
      ' Information that tells you if encryption for build artifacts is disabled. ',
    ),
  ),
  'artifactIdentifier?': type(StringSchema).and(
    type('unknown').describe(' An identifier for this artifact definition. '),
  ),
  'bucketOwnerAccess?': BucketOwnerAccessSchema,
}).describe('Information about build output artifacts.')

export type BuildArtifacts = typeof BuildArtifactsSchema.infer

export const BuildArtifactsListSchema = type(type(BuildArtifactsSchema).array()).and(
  type('0 <= unknown[] <= 12'),
)

export type BuildArtifactsList = typeof BuildArtifactsListSchema.infer

export const CacheTypeSchema = type("'NO_CACHE' | 'S3' | 'LOCAL'")

export type CacheType = typeof CacheTypeSchema.infer

export const CacheModeSchema = type(
  "'LOCAL_DOCKER_LAYER_CACHE' | 'LOCAL_SOURCE_CACHE' | 'LOCAL_CUSTOM_CACHE'",
)

export type CacheMode = typeof CacheModeSchema.infer

export const ProjectCacheModesSchema = type(CacheModeSchema).array()

export type ProjectCacheModes = typeof ProjectCacheModesSchema.infer

export const ProjectCacheSchema = type({
  type: type(CacheTypeSchema).and(
    type('unknown').describe(
      '<p>The type of cache used by the build project. Valid values include:</p> <ul> <li> <p> <code>NO_CACHE</code>: The build project does not use any cache.</p> </li> <li> <p> <code>S3</code>: The build project reads and writes from and to S3.</p> </li> <li> <p> <code>LOCAL</code>: The build project stores a cache locally on a build host that is only available to that build host.</p> </li> </ul>',
    ),
  ),
  'location?': type(StringSchema).and(
    type('unknown').describe(
      '<p>Information about the cache location: </p> <ul> <li> <p> <code>NO_CACHE</code> or <code>LOCAL</code>: This value is ignored.</p> </li> <li> <p> <code>S3</code>: This is the S3 bucket name/prefix.</p> </li> </ul>',
    ),
  ),
  'modes?': type(ProjectCacheModesSchema).and(
    type('unknown').describe(
      '<p>An array of strings that specify the local cache modes. You can use one or more local cache modes at the same time. This is only used for <code>LOCAL</code> cache types.</p> <p>Possible values are:</p> <dl> <dt>LOCAL_SOURCE_CACHE</dt> <dd> <p>Caches Git metadata for primary and secondary sources. After the cache is created, subsequent builds pull only the change between commits. This mode is a good choice for projects with a clean working directory and a source that is a large Git repository. If you choose this option and your project does not use a Git repository (GitHub, GitHub Enterprise, or Bitbucket), the option is ignored. </p> </dd> <dt>LOCAL_DOCKER_LAYER_CACHE</dt> <dd> <p>Caches existing Docker layers. This mode is a good choice for projects that build or pull large Docker images. It can prevent the performance issues caused by pulling large Docker images down from the network. </p> <note> <ul> <li> <p>You can use a Docker layer cache in the Linux environment only. </p> </li> <li> <p>The <code>privileged</code> flag must be set so that your project has the required Docker permissions. </p> </li> <li> <p>You should consider the security implications before you use a Docker layer cache. </p> </li> </ul> </note> </dd> <dt>LOCAL_CUSTOM_CACHE</dt> <dd> <p>Caches directories you specify in the buildspec file. This mode is a good choice if your build scenario is not suited to one of the other three local cache modes. If you use a custom cache: </p> <ul> <li> <p>Only directories can be specified for caching. You cannot specify individual files. </p> </li> <li> <p>Symlinks are used to reference cached directories. </p> </li> <li> <p>Cached directories are linked to your build before it downloads its project sources. Cached items are overridden if a source item has the same name. Directories are specified using cache paths in the buildspec file. </p> </li> </ul> </dd> </dl>',
    ),
  ),
}).describe('Information about the cache for the build project.')

export type ProjectCache = typeof ProjectCacheSchema.infer

export const EnvironmentTypeSchema = type(
  "'WINDOWS_CONTAINER' | 'LINUX_CONTAINER' | 'LINUX_GPU_CONTAINER' | 'ARM_CONTAINER' | 'WINDOWS_SERVER_2019_CONTAINER'",
)

export type EnvironmentType = typeof EnvironmentTypeSchema.infer

export const ComputeTypeSchema = type(
  "'BUILD_GENERAL1_SMALL' | 'BUILD_GENERAL1_MEDIUM' | 'BUILD_GENERAL1_LARGE' | 'BUILD_GENERAL1_2XLARGE'",
)

export type ComputeType = typeof ComputeTypeSchema.infer

export const EnvironmentVariableTypeSchema = type(
  "'PLAINTEXT' | 'PARAMETER_STORE' | 'SECRETS_MANAGER'",
)

export type EnvironmentVariableType = typeof EnvironmentVariableTypeSchema.infer

export const EnvironmentVariableSchema = type({
  name: type(NonEmptyStringSchema).and(
    type('unknown').describe('The name or key of the environment variable.'),
  ),
  value: type(StringSchema).and(
    type('unknown').describe(
      '<p>The value of the environment variable.</p> <important> <p>We strongly discourage the use of <code>PLAINTEXT</code> environment variables to store sensitive values, especially Amazon Web Services secret key IDs and secret access keys. <code>PLAINTEXT</code> environment variables can be displayed in plain text using the CodeBuild console and the CLI. For sensitive values, we recommend you use an environment variable of type <code>PARAMETER_STORE</code> or <code>SECRETS_MANAGER</code>. </p> </important>',
    ),
  ),
  'type?': type(EnvironmentVariableTypeSchema).and(
    type('unknown').describe(
      '<p>The type of environment variable. Valid values include:</p> <ul> <li> <p> <code>PARAMETER_STORE</code>: An environment variable stored in Systems Manager Parameter Store. To learn how to specify a parameter store environment variable, see <a href="https://docs.aws.amazon.com/codebuild/latest/userguide/build-spec-ref.html#build-spec.env.parameter-store">env/parameter-store</a> in the <i>CodeBuild User Guide</i>.</p> </li> <li> <p> <code>PLAINTEXT</code>: An environment variable in plain text format. This is the default value.</p> </li> <li> <p> <code>SECRETS_MANAGER</code>: An environment variable stored in Secrets Manager. To learn how to specify a secrets manager environment variable, see <a href="https://docs.aws.amazon.com/codebuild/latest/userguide/build-spec-ref.html#build-spec.env.secrets-manager">env/secrets-manager</a> in the <i>CodeBuild User Guide</i>.</p> </li> </ul>',
    ),
  ),
}).describe('Information about an environment variable for a build project or a build.')

export type EnvironmentVariable = typeof EnvironmentVariableSchema.infer

export const EnvironmentVariablesSchema = type(EnvironmentVariableSchema).array()

export type EnvironmentVariables = typeof EnvironmentVariablesSchema.infer

export const CredentialProviderTypeSchema = type("'SECRETS_MANAGER'")

export type CredentialProviderType = typeof CredentialProviderTypeSchema.infer

export const RegistryCredentialSchema = type({
  credential: type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p> The Amazon Resource Name (ARN) or name of credentials created using Secrets Manager. </p> <note> <p> The <code>credential</code> can use the name of the credentials only if they exist in your current Amazon Web Services Region. </p> </note>',
    ),
  ),
  credentialProvider: type(CredentialProviderTypeSchema).and(
    type('unknown').describe(
      ' The service that created the credentials to access a private Docker registry. The valid value, SECRETS_MANAGER, is for Secrets Manager. ',
    ),
  ),
}).describe(
  '<p> Information about credentials that provide access to a private Docker registry. When this is set: </p> <ul> <li> <p> <code>imagePullCredentialsType</code> must be set to <code>SERVICE_ROLE</code>. </p> </li> <li> <p> images cannot be curated or an Amazon ECR image.</p> </li> </ul> <p> For more information, see <a href="https://docs.aws.amazon.com/codebuild/latest/userguide/sample-private-registry.html">Private Registry with Secrets Manager Sample for CodeBuild</a>. </p>',
)

export type RegistryCredential = typeof RegistryCredentialSchema.infer

export const ImagePullCredentialsTypeSchema = type("'CODEBUILD' | 'SERVICE_ROLE'")

export type ImagePullCredentialsType = typeof ImagePullCredentialsTypeSchema.infer

export const ProjectEnvironmentSchema = type({
  type: type(EnvironmentTypeSchema).and(
    type('unknown').describe(
      '<p>The type of build environment to use for related builds.</p> <ul> <li> <p>The environment type <code>ARM_CONTAINER</code> is available only in regions US East (N. Virginia), US East (Ohio), US West (Oregon), EU (Ireland), Asia Pacific (Mumbai), Asia Pacific (Tokyo), Asia Pacific (Sydney), and EU (Frankfurt).</p> </li> <li> <p>The environment type <code>LINUX_CONTAINER</code> with compute type <code>build.general1.2xlarge</code> is available only in regions US East (N. Virginia), US East (Ohio), US West (Oregon), Canada (Central), EU (Ireland), EU (London), EU (Frankfurt), Asia Pacific (Tokyo), Asia Pacific (Seoul), Asia Pacific (Singapore), Asia Pacific (Sydney), China (Beijing), and China (Ningxia).</p> </li> <li> <p>The environment type <code>LINUX_GPU_CONTAINER</code> is available only in regions US East (N. Virginia), US East (Ohio), US West (Oregon), Canada (Central), EU (Ireland), EU (London), EU (Frankfurt), Asia Pacific (Tokyo), Asia Pacific (Seoul), Asia Pacific (Singapore), Asia Pacific (Sydney) , China (Beijing), and China (Ningxia).</p> </li> </ul> <ul> <li> <p>The environment types <code>WINDOWS_CONTAINER</code> and <code>WINDOWS_SERVER_2019_CONTAINER</code> are available only in regions US East (N. Virginia), US East (Ohio), US West (Oregon), and EU (Ireland).</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/codebuild/latest/userguide/build-env-ref-compute-types.html">Build environment compute types</a> in the <i>CodeBuild user guide</i>.</p>',
    ),
  ),
  image: type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The image tag or image digest that identifies the Docker image to use for this build project. Use the following formats:</p> <ul> <li> <p>For an image tag: <code>&lt;registry&gt;/&lt;repository&gt;:&lt;tag&gt;</code>. For example, in the Docker repository that CodeBuild uses to manage its Docker images, this would be <code>aws/codebuild/standard:4.0</code>. </p> </li> <li> <p>For an image digest: <code>&lt;registry&gt;/&lt;repository&gt;@&lt;digest&gt;</code>. For example, to specify an image with the digest "sha256:cbbf2f9a99b47fc460d422812b6a5adff7dfee951d8fa2e4a98caa0382cfbdbf," use <code>&lt;registry&gt;/&lt;repository&gt;@sha256:cbbf2f9a99b47fc460d422812b6a5adff7dfee951d8fa2e4a98caa0382cfbdbf</code>.</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/codebuild/latest/userguide/build-env-ref-available.html">Docker images provided by CodeBuild</a> in the <i>CodeBuild user guide</i>.</p>',
    ),
  ),
  computeType: type(ComputeTypeSchema).and(
    type('unknown').describe(
      '<p>Information about the compute resources the build project uses. Available values include:</p> <ul> <li> <p> <code>BUILD_GENERAL1_SMALL</code>: Use up to 3 GB memory and 2 vCPUs for builds.</p> </li> <li> <p> <code>BUILD_GENERAL1_MEDIUM</code>: Use up to 7 GB memory and 4 vCPUs for builds.</p> </li> <li> <p> <code>BUILD_GENERAL1_LARGE</code>: Use up to 16 GB memory and 8 vCPUs for builds, depending on your environment type.</p> </li> <li> <p> <code>BUILD_GENERAL1_2XLARGE</code>: Use up to 145 GB memory, 72 vCPUs, and 824 GB of SSD storage for builds. This compute type supports Docker images up to 100 GB uncompressed.</p> </li> </ul> <p> If you use <code>BUILD_GENERAL1_LARGE</code>: </p> <ul> <li> <p> For environment type <code>LINUX_CONTAINER</code>, you can use up to 15 GB memory and 8 vCPUs for builds. </p> </li> <li> <p> For environment type <code>LINUX_GPU_CONTAINER</code>, you can use up to 255 GB memory, 32 vCPUs, and 4 NVIDIA Tesla V100 GPUs for builds.</p> </li> <li> <p> For environment type <code>ARM_CONTAINER</code>, you can use up to 16 GB memory and 8 vCPUs on ARM-based processors for builds.</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/codebuild/latest/userguide/build-env-ref-compute-types.html">Build Environment Compute Types</a> in the <i>CodeBuild User Guide.</i> </p>',
    ),
  ),
  'environmentVariables?': type(EnvironmentVariablesSchema).and(
    type('unknown').describe(
      'A set of environment variables to make available to builds for this build project.',
    ),
  ),
  'privilegedMode?': type(WrapperBooleanSchema).and(
    type('unknown').describe(
      '<p>Enables running the Docker daemon inside a Docker container. Set to true only if the build project is used to build Docker images. Otherwise, a build that attempts to interact with the Docker daemon fails. The default setting is <code>false</code>.</p> <p>You can initialize the Docker daemon during the install phase of your build by adding one of the following sets of commands to the install phase of your buildspec file:</p> <p>If the operating system\'s base image is Ubuntu Linux:</p> <p> <code>- nohup /usr/local/bin/dockerd --host=unix:///var/run/docker.sock --host=tcp://0.0.0.0:2375 --storage-driver=overlay&amp;</code> </p> <p> <code>- timeout 15 sh -c "until docker info; do echo .; sleep 1; done"</code> </p> <p>If the operating system\'s base image is Alpine Linux and the previous command does not work, add the <code>-t</code> argument to <code>timeout</code>:</p> <p> <code>- nohup /usr/local/bin/dockerd --host=unix:///var/run/docker.sock --host=tcp://0.0.0.0:2375 --storage-driver=overlay&amp;</code> </p> <p> <code>- timeout -t 15 sh -c "until docker info; do echo .; sleep 1; done"</code> </p>',
    ),
  ),
  'certificate?': type(StringSchema).and(
    type('unknown').describe(
      'The ARN of the Amazon S3 bucket, path prefix, and object key that contains the PEM-encoded certificate for the build project. For more information, see <a href="https://docs.aws.amazon.com/codebuild/latest/userguide/create-project-cli.html#cli.environment.certificate">certificate</a> in the <i>CodeBuild User Guide</i>.',
    ),
  ),
  'registryCredential?': type(RegistryCredentialSchema).and(
    type('unknown').describe(' The credentials for access to a private registry.'),
  ),
  'imagePullCredentialsType?': type(ImagePullCredentialsTypeSchema).and(
    type('unknown').describe(
      "<p> The type of credentials CodeBuild uses to pull images in your build. There are two valid values: </p> <ul> <li> <p> <code>CODEBUILD</code> specifies that CodeBuild uses its own credentials. This requires that you modify your ECR repository policy to trust CodeBuild service principal. </p> </li> <li> <p> <code>SERVICE_ROLE</code> specifies that CodeBuild uses your build project's service role. </p> </li> </ul> <p> When you use a cross-account or private registry image, you must use SERVICE_ROLE credentials. When you use an CodeBuild curated image, you must use CODEBUILD credentials. </p>",
    ),
  ),
}).describe('Information about the build environment of the build project.')

export type ProjectEnvironment = typeof ProjectEnvironmentSchema.infer

export const LogsConfigStatusTypeSchema = type("'ENABLED' | 'DISABLED'")

export type LogsConfigStatusType = typeof LogsConfigStatusTypeSchema.infer

export const CloudWatchLogsConfigSchema = type({
  status: type(LogsConfigStatusTypeSchema).and(
    type('unknown').describe(
      '<p>The current status of the logs in CloudWatch Logs for a build project. Valid values are:</p> <ul> <li> <p> <code>ENABLED</code>: CloudWatch Logs are enabled for this build project.</p> </li> <li> <p> <code>DISABLED</code>: CloudWatch Logs are not enabled for this build project.</p> </li> </ul>',
    ),
  ),
  'groupName?': type(StringSchema).and(
    type('unknown').describe(
      ' The group name of the logs in CloudWatch Logs. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/Working-with-log-groups-and-streams.html">Working with Log Groups and Log Streams</a>. ',
    ),
  ),
  'streamName?': type(StringSchema).and(
    type('unknown').describe(
      ' The prefix of the stream name of the CloudWatch Logs. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/Working-with-log-groups-and-streams.html">Working with Log Groups and Log Streams</a>. ',
    ),
  ),
}).describe(' Information about CloudWatch Logs for a build project. ')

export type CloudWatchLogsConfig = typeof CloudWatchLogsConfigSchema.infer

export const S3LogsConfigSchema = type({
  status: type(LogsConfigStatusTypeSchema).and(
    type('unknown').describe(
      '<p>The current status of the S3 build logs. Valid values are:</p> <ul> <li> <p> <code>ENABLED</code>: S3 build logs are enabled for this build project.</p> </li> <li> <p> <code>DISABLED</code>: S3 build logs are not enabled for this build project.</p> </li> </ul>',
    ),
  ),
  'location?': type(StringSchema).and(
    type('unknown').describe(
      ' The ARN of an S3 bucket and the path prefix for S3 logs. If your Amazon S3 bucket name is <code>my-bucket</code>, and your path prefix is <code>build-log</code>, then acceptable formats are <code>my-bucket/build-log</code> or <code>arn:aws:s3:::my-bucket/build-log</code>. ',
    ),
  ),
  'encryptionDisabled?': type(WrapperBooleanSchema).and(
    type('unknown').describe(
      ' Set to true if you do not want your S3 build log output encrypted. By default S3 build logs are encrypted. ',
    ),
  ),
  'bucketOwnerAccess?': BucketOwnerAccessSchema,
}).describe(' Information about S3 logs for a build project. ')

export type S3LogsConfig = typeof S3LogsConfigSchema.infer

export const LogsConfigSchema = type({
  'cloudWatchLogs?': type(CloudWatchLogsConfigSchema).and(
    type('unknown').describe(
      ' Information about CloudWatch Logs for a build project. CloudWatch Logs are enabled by default. ',
    ),
  ),
  's3Logs?': type(S3LogsConfigSchema).and(
    type('unknown').describe(
      ' Information about logs built to an S3 bucket for a build project. S3 logs are not enabled by default. ',
    ),
  ),
}).describe(
  ' Information about logs for a build project. These can be logs in CloudWatch Logs, built in a specified S3 bucket, or both. ',
)

export type LogsConfig = typeof LogsConfigSchema.infer

export const WrapperIntSchema = type('number.integer')

export type WrapperInt = typeof WrapperIntSchema.infer

export const BooleanSchema = type('boolean')

export type Boolean = typeof BooleanSchema.infer

export const SubnetsSchema = type(type(NonEmptyStringSchema).array()).and(type('unknown[] <= 16'))

export type Subnets = typeof SubnetsSchema.infer

export const SecurityGroupIdsSchema = type(type(NonEmptyStringSchema).array()).and(
  type('unknown[] <= 5'),
)

export type SecurityGroupIds = typeof SecurityGroupIdsSchema.infer

export const VpcConfigSchema = type({
  'vpcId?': type(NonEmptyStringSchema).and(type('unknown').describe('The ID of the Amazon VPC.')),
  'subnets?': type(SubnetsSchema).and(
    type('unknown').describe('A list of one or more subnet IDs in your Amazon VPC.'),
  ),
  'securityGroupIds?': type(SecurityGroupIdsSchema).and(
    type('unknown').describe('A list of one or more security groups IDs in your Amazon VPC.'),
  ),
}).describe('Information about the VPC configuration that CodeBuild accesses.')

export type VpcConfig = typeof VpcConfigSchema.infer

export const FileSystemTypeSchema = type("'EFS'")

export type FileSystemType = typeof FileSystemTypeSchema.infer

export const ProjectFileSystemLocationSchema = type({
  'type?': type(FileSystemTypeSchema).and(
    type('unknown').describe(
      ' The type of the file system. The one supported type is <code>EFS</code>. ',
    ),
  ),
  'location?': type(StringSchema).and(
    type('unknown').describe(
      '<p>A string that specifies the location of the file system created by Amazon EFS. Its format is <code>efs-dns-name:/directory-path</code>. You can find the DNS name of file system when you view it in the Amazon EFS console. The directory path is a path to a directory in the file system that CodeBuild mounts. For example, if the DNS name of a file system is <code>fs-abcd1234.efs.us-west-2.amazonaws.com</code>, and its mount directory is <code>my-efs-mount-directory</code>, then the <code>location</code> is <code>fs-abcd1234.efs.us-west-2.amazonaws.com:/my-efs-mount-directory</code>. </p> <p>The directory path in the format <code>efs-dns-name:/directory-path</code> is optional. If you do not specify a directory path, the location is only the DNS name and CodeBuild mounts the entire file system. </p>',
    ),
  ),
  'mountPoint?': type(StringSchema).and(
    type('unknown').describe('The location in the container where you mount the file system. '),
  ),
  'identifier?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The name used to access a file system created by Amazon EFS. CodeBuild creates an environment variable by appending the <code>identifier</code> in all capital letters to <code>CODEBUILD_</code>. For example, if you specify <code>my_efs</code> for <code>identifier</code>, a new environment variable is create named <code>CODEBUILD_MY_EFS</code>. </p> <p> The <code>identifier</code> is used to mount your file system. </p>',
    ),
  ),
  'mountOptions?': type(StringSchema).and(
    type('unknown').describe(
      ' The mount options for a file system created by Amazon EFS. The default mount options used by CodeBuild are <code>nfsvers=4.1,rsize=1048576,wsize=1048576,hard,timeo=600,retrans=2</code>. For more information, see <a href="https://docs.aws.amazon.com/efs/latest/ug/mounting-fs-nfs-mount-settings.html">Recommended NFS Mount Options</a>. ',
    ),
  ),
}).describe(
  ' Information about a file system created by Amazon Elastic File System (EFS). For more information, see <a href="https://docs.aws.amazon.com/efs/latest/ug/whatisefs.html">What Is Amazon Elastic File System?</a> ',
)

export type ProjectFileSystemLocation = typeof ProjectFileSystemLocationSchema.infer

export const ProjectFileSystemLocationsSchema = type(ProjectFileSystemLocationSchema).array()

export type ProjectFileSystemLocations = typeof ProjectFileSystemLocationsSchema.infer

export const ComputeTypesAllowedSchema = type(NonEmptyStringSchema).array()

export type ComputeTypesAllowed = typeof ComputeTypesAllowedSchema.infer

export const BatchRestrictionsSchema = type({
  'maximumBuildsAllowed?': type(WrapperIntSchema).and(
    type('unknown').describe('Specifies the maximum number of builds allowed.'),
  ),
  'computeTypesAllowed?': type(ComputeTypesAllowedSchema).and(
    type('unknown').describe(
      'An array of strings that specify the compute types that are allowed for the batch build. See <a href="https://docs.aws.amazon.com/codebuild/latest/userguide/build-env-ref-compute-types.html">Build environment compute types</a> in the <i>CodeBuild User Guide</i> for these values. ',
    ),
  ),
}).describe('Specifies restrictions for the batch build.')

export type BatchRestrictions = typeof BatchRestrictionsSchema.infer

export const BatchReportModeTypeSchema = type(
  "'REPORT_INDIVIDUAL_BUILDS' | 'REPORT_AGGREGATED_BATCH'",
)

export type BatchReportModeType = typeof BatchReportModeTypeSchema.infer

export const ProjectBuildBatchConfigSchema = type({
  'serviceRole?': type(NonEmptyStringSchema).and(
    type('unknown').describe('Specifies the service role ARN for the batch build project.'),
  ),
  'combineArtifacts?': type(WrapperBooleanSchema).and(
    type('unknown').describe(
      'Specifies if the build artifacts for the batch build should be combined into a single artifact location.',
    ),
  ),
  'restrictions?': type(BatchRestrictionsSchema).and(
    type('unknown').describe(
      'A <code>BatchRestrictions</code> object that specifies the restrictions for the batch build.',
    ),
  ),
  'timeoutInMins?': type(WrapperIntSchema).and(
    type('unknown').describe(
      'Specifies the maximum amount of time, in minutes, that the batch build must be completed in.',
    ),
  ),
  'batchReportMode?': type(BatchReportModeTypeSchema).and(
    type('unknown').describe(
      '<p>Specifies how build status reports are sent to the source provider for the batch build. This property is only used when the source provider for your project is Bitbucket, GitHub, or GitHub Enterprise, and your project is configured to report build statuses to the source provider.</p> <dl> <dt>REPORT_AGGREGATED_BATCH</dt> <dd> <p>(Default) Aggregate all of the build statuses into a single status report.</p> </dd> <dt>REPORT_INDIVIDUAL_BUILDS</dt> <dd> <p>Send a separate status report for each individual build.</p> </dd> </dl>',
    ),
  ),
}).describe('Contains configuration information about a batch build project.')

export type ProjectBuildBatchConfig = typeof ProjectBuildBatchConfigSchema.infer

export const IdentifiersSchema = type(NonEmptyStringSchema).array()

export type Identifiers = typeof IdentifiersSchema.infer

export const ArtifactsTypeSchema = type("'CODEPIPELINE' | 'S3' | 'NO_ARTIFACTS'")

export type ArtifactsType = typeof ArtifactsTypeSchema.infer

export const ResolvedArtifactSchema = type({
  'type?': type(ArtifactsTypeSchema).and(
    type('unknown').describe('Specifies the type of artifact.'),
  ),
  'location?': type(StringSchema).and(type('unknown').describe('The location of the artifact.')),
  'identifier?': type(StringSchema).and(
    type('unknown').describe('The identifier of the artifact.'),
  ),
}).describe(
  'Represents a resolved build artifact. A resolved artifact is an artifact that is built and deployed to the destination, such as Amazon S3.',
)

export type ResolvedArtifact = typeof ResolvedArtifactSchema.infer

export const ResolvedSecondaryArtifactsSchema = type(ResolvedArtifactSchema).array()

export type ResolvedSecondaryArtifacts = typeof ResolvedSecondaryArtifactsSchema.infer

export const BuildSummarySchema = type({
  'arn?': type(StringSchema).and(type('unknown').describe('The batch build ARN.')),
  'requestedOn?': type(TimestampSchema).and(
    type('unknown').describe('When the build was started, expressed in Unix time format.'),
  ),
  'buildStatus?': type(StatusTypeSchema).and(
    type('unknown').describe(
      '<p>The status of the build group.</p> <dl> <dt>FAILED</dt> <dd> <p>The build group failed.</p> </dd> <dt>FAULT</dt> <dd> <p>The build group faulted.</p> </dd> <dt>IN_PROGRESS</dt> <dd> <p>The build group is still in progress.</p> </dd> <dt>STOPPED</dt> <dd> <p>The build group stopped.</p> </dd> <dt>SUCCEEDED</dt> <dd> <p>The build group succeeded.</p> </dd> <dt>TIMED_OUT</dt> <dd> <p>The build group timed out.</p> </dd> </dl>',
    ),
  ),
  'primaryArtifact?': type(ResolvedArtifactSchema).and(
    type('unknown').describe(
      'A <code>ResolvedArtifact</code> object that represents the primary build artifacts for the build group.',
    ),
  ),
  'secondaryArtifacts?': type(ResolvedSecondaryArtifactsSchema).and(
    type('unknown').describe(
      'An array of <code>ResolvedArtifact</code> objects that represents the secondary build artifacts for the build group.',
    ),
  ),
}).describe('Contains summary information about a batch build group.')

export type BuildSummary = typeof BuildSummarySchema.infer

export const BuildSummariesSchema = type(BuildSummarySchema).array()

export type BuildSummaries = typeof BuildSummariesSchema.infer

export const BuildGroupSchema = type({
  'identifier?': type(StringSchema).and(
    type('unknown').describe('Contains the identifier of the build group.'),
  ),
  'dependsOn?': type(IdentifiersSchema).and(
    type('unknown').describe(
      'An array of strings that contain the identifiers of the build groups that this build group depends on.',
    ),
  ),
  'ignoreFailure?': type(BooleanSchema).and(
    type('unknown').describe('Specifies if failures in this build group can be ignored.'),
  ),
  'currentBuildSummary?': type(BuildSummarySchema).and(
    type('unknown').describe(
      'A <code>BuildSummary</code> object that contains a summary of the current build group.',
    ),
  ),
  'priorBuildSummaryList?': type(BuildSummariesSchema).and(
    type('unknown').describe(
      'An array of <code>BuildSummary</code> objects that contain summaries of previous build groups.',
    ),
  ),
}).describe(
  'Contains information about a batch build build group. Build groups are used to combine builds that can run in parallel, while still being able to set dependencies on other build groups.',
)

export type BuildGroup = typeof BuildGroupSchema.infer

export const BuildGroupsSchema = type(BuildGroupSchema).array()

export type BuildGroups = typeof BuildGroupsSchema.infer

export const BuildBatchSchema = type({
  'id?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The identifier of the batch build.'),
  ),
  'arn?': type(NonEmptyStringSchema).and(type('unknown').describe('The ARN of the batch build.')),
  'startTime?': type(TimestampSchema).and(
    type('unknown').describe('The date and time that the batch build started.'),
  ),
  'endTime?': type(TimestampSchema).and(
    type('unknown').describe('The date and time that the batch build ended.'),
  ),
  'currentPhase?': type(StringSchema).and(
    type('unknown').describe('The current phase of the batch build.'),
  ),
  'buildBatchStatus?': type(StatusTypeSchema).and(
    type('unknown').describe('The status of the batch build.'),
  ),
  'sourceVersion?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The identifier of the version of the source code to be built.'),
  ),
  'resolvedSourceVersion?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      "<p>The identifier of the resolved version of this batch build's source code.</p> <ul> <li> <p>For CodeCommit, GitHub, GitHub Enterprise, and BitBucket, the commit ID.</p> </li> <li> <p>For CodePipeline, the source revision provided by CodePipeline.</p> </li> <li> <p>For Amazon S3, this does not apply.</p> </li> </ul>",
    ),
  ),
  'projectName?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The name of the batch build project.'),
  ),
  'phases?': type(BuildBatchPhasesSchema).and(
    type('unknown').describe(
      'An array of <code>BuildBatchPhase</code> objects the specify the phases of the batch build.',
    ),
  ),
  'source?': ProjectSourceSchema,
  'secondarySources?': type(ProjectSourcesSchema).and(
    type('unknown').describe(
      'An array of <code>ProjectSource</code> objects that define the sources for the batch build.',
    ),
  ),
  'secondarySourceVersions?': type(ProjectSecondarySourceVersionsSchema).and(
    type('unknown').describe(
      "<p>An array of <code>ProjectSourceVersion</code> objects. Each <code>ProjectSourceVersion</code> must be one of: </p> <ul> <li> <p>For CodeCommit: the commit ID, branch, or Git tag to use.</p> </li> <li> <p>For GitHub: the commit ID, pull request ID, branch name, or tag name that corresponds to the version of the source code you want to build. If a pull request ID is specified, it must use the format <code>pr/pull-request-ID</code> (for example, <code>pr/25</code>). If a branch name is specified, the branch's HEAD commit ID is used. If not specified, the default branch's HEAD commit ID is used.</p> </li> <li> <p>For Bitbucket: the commit ID, branch name, or tag name that corresponds to the version of the source code you want to build. If a branch name is specified, the branch's HEAD commit ID is used. If not specified, the default branch's HEAD commit ID is used.</p> </li> <li> <p>For Amazon S3: the version ID of the object that represents the build input ZIP file to use.</p> </li> </ul>",
    ),
  ),
  'artifacts?': type(BuildArtifactsSchema).and(
    type('unknown').describe(
      'A <code>BuildArtifacts</code> object the defines the build artifacts for this batch build.',
    ),
  ),
  'secondaryArtifacts?': type(BuildArtifactsListSchema).and(
    type('unknown').describe(
      'An array of <code>BuildArtifacts</code> objects the define the build artifacts for this batch build.',
    ),
  ),
  'cache?': ProjectCacheSchema,
  'environment?': ProjectEnvironmentSchema,
  'serviceRole?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The name of a service role used for builds in the batch.'),
  ),
  'logConfig?': LogsConfigSchema,
  'buildTimeoutInMinutes?': type(WrapperIntSchema).and(
    type('unknown').describe(
      'Specifies the maximum amount of time, in minutes, that the build in a batch must be completed in.',
    ),
  ),
  'queuedTimeoutInMinutes?': type(WrapperIntSchema).and(
    type('unknown').describe(
      'Specifies the amount of time, in minutes, that the batch build is allowed to be queued before it times out.',
    ),
  ),
  'complete?': type(BooleanSchema).and(
    type('unknown').describe('Indicates if the batch build is complete.'),
  ),
  'initiator?': type(StringSchema).and(
    type('unknown').describe(
      "<p>The entity that started the batch build. Valid values include:</p> <ul> <li> <p>If CodePipeline started the build, the pipeline's name (for example, <code>codepipeline/my-demo-pipeline</code>).</p> </li> <li> <p>If an IAM user started the build, the user's name.</p> </li> <li> <p>If the Jenkins plugin for CodeBuild started the build, the string <code>CodeBuild-Jenkins-Plugin</code>.</p> </li> </ul>",
    ),
  ),
  'vpcConfig?': VpcConfigSchema,
  'encryptionKey?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      "<p>The Key Management Service customer master key (CMK) to be used for encrypting the batch build output artifacts.</p> <note> <p>You can use a cross-account KMS key to encrypt the build output artifacts if your service role has permission to that key. </p> </note> <p>You can specify either the Amazon Resource Name (ARN) of the CMK or, if available, the CMK's alias (using the format <code>alias/&lt;alias-name&gt;</code>).</p>",
    ),
  ),
  'buildBatchNumber?': type(WrapperLongSchema).and(
    type('unknown').describe(
      'The number of the batch build. For each project, the <code>buildBatchNumber</code> of its first batch build is <code>1</code>. The <code>buildBatchNumber</code> of each subsequent batch build is incremented by <code>1</code>. If a batch build is deleted, the <code>buildBatchNumber</code> of other batch builds does not change.',
    ),
  ),
  'fileSystemLocations?': type(ProjectFileSystemLocationsSchema).and(
    type('unknown').describe(
      'An array of <code>ProjectFileSystemLocation</code> objects for the batch build project. A <code>ProjectFileSystemLocation</code> object specifies the <code>identifier</code>, <code>location</code>, <code>mountOptions</code>, <code>mountPoint</code>, and <code>type</code> of a file system created using Amazon Elastic File System. ',
    ),
  ),
  'buildBatchConfig?': ProjectBuildBatchConfigSchema,
  'buildGroups?': type(BuildGroupsSchema).and(
    type('unknown').describe(
      'An array of <code>BuildGroup</code> objects that define the build groups for the batch build.',
    ),
  ),
  'debugSessionEnabled?': type(WrapperBooleanSchema).and(
    type('unknown').describe(
      'Specifies if session debugging is enabled for this batch build. For more information, see <a href="https://docs.aws.amazon.com/codebuild/latest/userguide/session-manager.html">Viewing a running build in Session Manager</a>. Batch session debugging is not supported for matrix batch builds.',
    ),
  ),
}).describe('Contains information about a batch build.')

export type BuildBatch = typeof BuildBatchSchema.infer

export const BuildBatchesSchema = type(type(BuildBatchSchema).array()).and(
  type('0 <= unknown[] <= 100'),
)

export type BuildBatches = typeof BuildBatchesSchema.infer

export const BuildBatchIdsSchema = type(type(NonEmptyStringSchema).array()).and(
  type('0 <= unknown[] <= 100'),
)

export type BuildBatchIds = typeof BuildBatchIdsSchema.infer

export const BatchGetBuildBatchesOutputSchema = type({
  'buildBatches?': type(BuildBatchesSchema).and(
    type('unknown').describe(
      'An array of <code>BuildBatch</code> objects that represent the retrieved batch builds.',
    ),
  ),
  'buildBatchesNotFound?': type(BuildBatchIdsSchema).and(
    type('unknown').describe(
      'An array that contains the identifiers of any batch builds that are not found.',
    ),
  ),
})

export type BatchGetBuildBatchesOutput = typeof BatchGetBuildBatchesOutputSchema.infer

export const BatchGetBuildBatchesInputSchema = type({
  ids: type(BuildBatchIdsSchema).and(
    type('unknown').describe('An array that contains the batch build identifiers to retrieve.'),
  ),
})

export type BatchGetBuildBatchesInput = typeof BatchGetBuildBatchesInputSchema.infer

export const BuildPhaseTypeSchema = type(
  "'SUBMITTED' | 'QUEUED' | 'PROVISIONING' | 'DOWNLOAD_SOURCE' | 'INSTALL' | 'PRE_BUILD' | 'BUILD' | 'POST_BUILD' | 'UPLOAD_ARTIFACTS' | 'FINALIZING' | 'COMPLETED'",
)

export type BuildPhaseType = typeof BuildPhaseTypeSchema.infer

export const BuildPhaseSchema = type({
  'phaseType?': type(BuildPhaseTypeSchema).and(
    type('unknown').describe(
      '<p>The name of the build phase. Valid values include:</p> <dl> <dt>BUILD</dt> <dd> <p>Core build activities typically occur in this build phase.</p> </dd> <dt>COMPLETED</dt> <dd> <p>The build has been completed.</p> </dd> <dt>DOWNLOAD_SOURCE</dt> <dd> <p>Source code is being downloaded in this build phase.</p> </dd> <dt>FINALIZING</dt> <dd> <p>The build process is completing in this build phase.</p> </dd> <dt>INSTALL</dt> <dd> <p>Installation activities typically occur in this build phase.</p> </dd> <dt>POST_BUILD</dt> <dd> <p>Post-build activities typically occur in this build phase.</p> </dd> <dt>PRE_BUILD</dt> <dd> <p>Pre-build activities typically occur in this build phase.</p> </dd> <dt>PROVISIONING</dt> <dd> <p>The build environment is being set up.</p> </dd> <dt>QUEUED</dt> <dd> <p>The build has been submitted and is queued behind other submitted builds.</p> </dd> <dt>SUBMITTED</dt> <dd> <p>The build has been submitted.</p> </dd> <dt>UPLOAD_ARTIFACTS</dt> <dd> <p>Build output artifacts are being uploaded to the output location.</p> </dd> </dl>',
    ),
  ),
  'phaseStatus?': type(StatusTypeSchema).and(
    type('unknown').describe(
      '<p>The current status of the build phase. Valid values include:</p> <dl> <dt>FAILED</dt> <dd> <p>The build phase failed.</p> </dd> <dt>FAULT</dt> <dd> <p>The build phase faulted.</p> </dd> <dt>IN_PROGRESS</dt> <dd> <p>The build phase is still in progress.</p> </dd> <dt>STOPPED</dt> <dd> <p>The build phase stopped.</p> </dd> <dt>SUCCEEDED</dt> <dd> <p>The build phase succeeded.</p> </dd> <dt>TIMED_OUT</dt> <dd> <p>The build phase timed out.</p> </dd> </dl>',
    ),
  ),
  'startTime?': type(TimestampSchema).and(
    type('unknown').describe('When the build phase started, expressed in Unix time format.'),
  ),
  'endTime?': type(TimestampSchema).and(
    type('unknown').describe('When the build phase ended, expressed in Unix time format.'),
  ),
  'durationInSeconds?': type(WrapperLongSchema).and(
    type('unknown').describe(
      "How long, in seconds, between the starting and ending times of the build's phase.",
    ),
  ),
  'contexts?': type(PhaseContextsSchema).and(
    type('unknown').describe(
      'Additional information about a build phase, especially to help troubleshoot a failed build.',
    ),
  ),
}).describe('Information about a stage for a build.')

export type BuildPhase = typeof BuildPhaseSchema.infer

export const BuildPhasesSchema = type(BuildPhaseSchema).array()

export type BuildPhases = typeof BuildPhasesSchema.infer

export const LogsLocationSchema = type({
  'groupName?': type(StringSchema).and(
    type('unknown').describe('The name of the CloudWatch Logs group for the build logs.'),
  ),
  'streamName?': type(StringSchema).and(
    type('unknown').describe('The name of the CloudWatch Logs stream for the build logs.'),
  ),
  'deepLink?': type(StringSchema).and(
    type('unknown').describe('The URL to an individual build log in CloudWatch Logs.'),
  ),
  's3DeepLink?': type(StringSchema).and(
    type('unknown').describe(' The URL to a build log in an S3 bucket. '),
  ),
  'cloudWatchLogsArn?': type(StringSchema).and(
    type('unknown').describe(
      ' The ARN of CloudWatch Logs for a build project. Its format is <code>arn:${Partition}:logs:${Region}:${Account}:log-group:${LogGroupName}:log-stream:${LogStreamName}</code>. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/list_amazoncloudwatchlogs.html#amazoncloudwatchlogs-resources-for-iam-policies">Resources Defined by CloudWatch Logs</a>. ',
    ),
  ),
  's3LogsArn?': type(StringSchema).and(
    type('unknown').describe(
      ' The ARN of S3 logs for a build project. Its format is <code>arn:${Partition}:s3:::${BucketName}/${ObjectName}</code>. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/list_amazons3.html#amazons3-resources-for-iam-policies">Resources Defined by Amazon S3</a>. ',
    ),
  ),
  'cloudWatchLogs?': type(CloudWatchLogsConfigSchema).and(
    type('unknown').describe(' Information about CloudWatch Logs for a build project. '),
  ),
  's3Logs?': type(S3LogsConfigSchema).and(
    type('unknown').describe(' Information about S3 logs for a build project. '),
  ),
}).describe('Information about build logs in CloudWatch Logs.')

export type LogsLocation = typeof LogsLocationSchema.infer

export const NetworkInterfaceSchema = type({
  'subnetId?': type(NonEmptyStringSchema).and(type('unknown').describe('The ID of the subnet.')),
  'networkInterfaceId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The ID of the network interface.'),
  ),
}).describe('Describes a network interface.')

export type NetworkInterface = typeof NetworkInterfaceSchema.infer

export const ExportedEnvironmentVariableSchema = type({
  'name?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The name of the exported environment variable.'),
  ),
  'value?': type(StringSchema).and(
    type('unknown').describe('The value assigned to the exported environment variable.'),
  ),
}).describe(
  '<p>Contains information about an exported environment variable. </p> <p>Exported environment variables are used in conjunction with CodePipeline to export environment variables from the current build stage to subsequent stages in the pipeline. For more information, see <a href="https://docs.aws.amazon.com/codepipeline/latest/userguide/actions-variables.html">Working with variables</a> in the <i>CodePipeline User Guide</i>.</p> <note> <p> During a build, the value of a variable is available starting with the <code>install</code> phase. It can be updated between the start of the <code>install</code> phase and the end of the <code>post_build</code> phase. After the <code>post_build</code> phase ends, the value of exported variables cannot change.</p> </note>',
)

export type ExportedEnvironmentVariable = typeof ExportedEnvironmentVariableSchema.infer

export const ExportedEnvironmentVariablesSchema = type(ExportedEnvironmentVariableSchema).array()

export type ExportedEnvironmentVariables = typeof ExportedEnvironmentVariablesSchema.infer

export const BuildReportArnsSchema = type(StringSchema).array()

export type BuildReportArns = typeof BuildReportArnsSchema.infer

export const DebugSessionSchema = type({
  'sessionEnabled?': type(WrapperBooleanSchema).and(
    type('unknown').describe('Specifies if session debugging is enabled for this build.'),
  ),
  'sessionTarget?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'Contains the identifier of the Session Manager session used for the build. To work with the paused build, you open this session to examine, control, and resume the build.',
    ),
  ),
}).describe(
  'Contains information about the debug session for a build. For more information, see <a href="https://docs.aws.amazon.com/codebuild/latest/userguide/session-manager.html">Viewing a running build in Session Manager</a>.',
)

export type DebugSession = typeof DebugSessionSchema.infer

export const BuildSchema = type({
  'id?': type(NonEmptyStringSchema).and(type('unknown').describe('The unique ID for the build.')),
  'arn?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the build.'),
  ),
  'buildNumber?': type(WrapperLongSchema).and(
    type('unknown').describe(
      'The number of the build. For each project, the <code>buildNumber</code> of its first build is <code>1</code>. The <code>buildNumber</code> of each subsequent build is incremented by <code>1</code>. If a build is deleted, the <code>buildNumber</code> of other builds does not change.',
    ),
  ),
  'startTime?': type(TimestampSchema).and(
    type('unknown').describe('When the build process started, expressed in Unix time format.'),
  ),
  'endTime?': type(TimestampSchema).and(
    type('unknown').describe('When the build process ended, expressed in Unix time format.'),
  ),
  'currentPhase?': type(StringSchema).and(type('unknown').describe('The current build phase.')),
  'buildStatus?': type(StatusTypeSchema).and(
    type('unknown').describe(
      '<p>The current status of the build. Valid values include:</p> <ul> <li> <p> <code>FAILED</code>: The build failed.</p> </li> <li> <p> <code>FAULT</code>: The build faulted.</p> </li> <li> <p> <code>IN_PROGRESS</code>: The build is still in progress.</p> </li> <li> <p> <code>STOPPED</code>: The build stopped.</p> </li> <li> <p> <code>SUCCEEDED</code>: The build succeeded.</p> </li> <li> <p> <code>TIMED_OUT</code>: The build timed out.</p> </li> </ul>',
    ),
  ),
  'sourceVersion?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>Any version identifier for the version of the source code to be built. If <code>sourceVersion</code> is specified at the project level, then this <code>sourceVersion</code> (at the build level) takes precedence. </p> <p> For more information, see <a href="https://docs.aws.amazon.com/codebuild/latest/userguide/sample-source-version.html">Source Version Sample with CodeBuild</a> in the <i>CodeBuild User Guide</i>. </p>',
    ),
  ),
  'resolvedSourceVersion?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      "<p> An identifier for the version of this build's source code. </p> <ul> <li> <p> For CodeCommit, GitHub, GitHub Enterprise, and BitBucket, the commit ID. </p> </li> <li> <p> For CodePipeline, the source revision provided by CodePipeline. </p> </li> <li> <p> For Amazon S3, this does not apply. </p> </li> </ul>",
    ),
  ),
  'projectName?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The name of the CodeBuild project.'),
  ),
  'phases?': type(BuildPhasesSchema).and(
    type('unknown').describe(
      'Information about all previous build phases that are complete and information about any current build phase that is not yet complete.',
    ),
  ),
  'source?': type(ProjectSourceSchema).and(
    type('unknown').describe('Information about the source code to be built.'),
  ),
  'secondarySources?': type(ProjectSourcesSchema).and(
    type('unknown').describe(' An array of <code>ProjectSource</code> objects. '),
  ),
  'secondarySourceVersions?': type(ProjectSecondarySourceVersionsSchema).and(
    type('unknown').describe(
      "<p> An array of <code>ProjectSourceVersion</code> objects. Each <code>ProjectSourceVersion</code> must be one of: </p> <ul> <li> <p>For CodeCommit: the commit ID, branch, or Git tag to use.</p> </li> <li> <p>For GitHub: the commit ID, pull request ID, branch name, or tag name that corresponds to the version of the source code you want to build. If a pull request ID is specified, it must use the format <code>pr/pull-request-ID</code> (for example, <code>pr/25</code>). If a branch name is specified, the branch's HEAD commit ID is used. If not specified, the default branch's HEAD commit ID is used.</p> </li> <li> <p>For Bitbucket: the commit ID, branch name, or tag name that corresponds to the version of the source code you want to build. If a branch name is specified, the branch's HEAD commit ID is used. If not specified, the default branch's HEAD commit ID is used.</p> </li> <li> <p>For Amazon S3: the version ID of the object that represents the build input ZIP file to use.</p> </li> </ul>",
    ),
  ),
  'artifacts?': type(BuildArtifactsSchema).and(
    type('unknown').describe('Information about the output artifacts for the build.'),
  ),
  'secondaryArtifacts?': type(BuildArtifactsListSchema).and(
    type('unknown').describe(' An array of <code>ProjectArtifacts</code> objects. '),
  ),
  'cache?': type(ProjectCacheSchema).and(
    type('unknown').describe('Information about the cache for the build.'),
  ),
  'environment?': type(ProjectEnvironmentSchema).and(
    type('unknown').describe('Information about the build environment for this build.'),
  ),
  'serviceRole?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The name of a service role used for this build.'),
  ),
  'logs?': type(LogsLocationSchema).and(
    type('unknown').describe("Information about the build's logs in CloudWatch Logs."),
  ),
  'timeoutInMinutes?': type(WrapperIntSchema).and(
    type('unknown').describe(
      'How long, in minutes, for CodeBuild to wait before timing out this build if it does not get marked as completed.',
    ),
  ),
  'queuedTimeoutInMinutes?': type(WrapperIntSchema).and(
    type('unknown').describe(
      ' The number of minutes a build is allowed to be queued before it times out. ',
    ),
  ),
  'buildComplete?': type(BooleanSchema).and(
    type('unknown').describe('Whether the build is complete. True if complete; otherwise, false.'),
  ),
  'initiator?': type(StringSchema).and(
    type('unknown').describe(
      "<p>The entity that started the build. Valid values include:</p> <ul> <li> <p>If CodePipeline started the build, the pipeline's name (for example, <code>codepipeline/my-demo-pipeline</code>).</p> </li> <li> <p>If an IAM user started the build, the user's name (for example, <code>MyUserName</code>).</p> </li> <li> <p>If the Jenkins plugin for CodeBuild started the build, the string <code>CodeBuild-Jenkins-Plugin</code>.</p> </li> </ul>",
    ),
  ),
  'vpcConfig?': type(VpcConfigSchema).and(
    type('unknown').describe(
      'If your CodeBuild project accesses resources in an Amazon VPC, you provide this parameter that identifies the VPC ID and the list of security group IDs and subnet IDs. The security groups and subnets must belong to the same VPC. You must provide at least one security group and one subnet ID.',
    ),
  ),
  'networkInterface?': type(NetworkInterfaceSchema).and(
    type('unknown').describe('Describes a network interface.'),
  ),
  'encryptionKey?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      "<p>The Key Management Service customer master key (CMK) to be used for encrypting the build output artifacts.</p> <note> <p> You can use a cross-account KMS key to encrypt the build output artifacts if your service role has permission to that key. </p> </note> <p>You can specify either the Amazon Resource Name (ARN) of the CMK or, if available, the CMK's alias (using the format <code>alias/&lt;alias-name&gt;</code>).</p>",
    ),
  ),
  'exportedEnvironmentVariables?': type(ExportedEnvironmentVariablesSchema).and(
    type('unknown').describe(
      '<p>A list of exported environment variables for this build.</p> <p>Exported environment variables are used in conjunction with CodePipeline to export environment variables from the current build stage to subsequent stages in the pipeline. For more information, see <a href="https://docs.aws.amazon.com/codepipeline/latest/userguide/actions-variables.html">Working with variables</a> in the <i>CodePipeline User Guide</i>.</p>',
    ),
  ),
  'reportArns?': type(BuildReportArnsSchema).and(
    type('unknown').describe(" An array of the ARNs associated with this build's reports. "),
  ),
  'fileSystemLocations?': type(ProjectFileSystemLocationsSchema).and(
    type('unknown').describe(
      ' An array of <code>ProjectFileSystemLocation</code> objects for a CodeBuild build project. A <code>ProjectFileSystemLocation</code> object specifies the <code>identifier</code>, <code>location</code>, <code>mountOptions</code>, <code>mountPoint</code>, and <code>type</code> of a file system created using Amazon Elastic File System. ',
    ),
  ),
  'debugSession?': type(DebugSessionSchema).and(
    type('unknown').describe('Contains information about the debug session for this build.'),
  ),
  'buildBatchArn?': type(StringSchema).and(
    type('unknown').describe(
      'The ARN of the batch build that this build is a member of, if applicable.',
    ),
  ),
}).describe('Information about a build.')

export type Build = typeof BuildSchema.infer

export const BuildsSchema = type(BuildSchema).array()

export type Builds = typeof BuildsSchema.infer

export const BatchGetBuildsOutputSchema = type({
  'builds?': type(BuildsSchema).and(
    type('unknown').describe('Information about the requested builds.'),
  ),
  'buildsNotFound?': type(BuildIdsSchema).and(
    type('unknown').describe('The IDs of builds for which information could not be found.'),
  ),
})

export type BatchGetBuildsOutput = typeof BatchGetBuildsOutputSchema.infer

export const BatchGetBuildsInputSchema = type({
  ids: type(BuildIdsSchema).and(type('unknown').describe('The IDs of the builds.')),
})

export type BatchGetBuildsInput = typeof BatchGetBuildsInputSchema.infer

export const ProjectNameSchema = type('string')
  .and(/[A-Za-z0-9][A-Za-z0-9\-_]{1,254}/)
  .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type ProjectName = typeof ProjectNameSchema.infer

export const ProjectDescriptionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type ProjectDescription = typeof ProjectDescriptionSchema.infer

export const ArtifactNamespaceSchema = type("'NONE' | 'BUILD_ID'")

export type ArtifactNamespace = typeof ArtifactNamespaceSchema.infer

export const ArtifactPackagingSchema = type("'NONE' | 'ZIP'")

export type ArtifactPackaging = typeof ArtifactPackagingSchema.infer

export const ProjectArtifactsSchema = type({
  type: type(ArtifactsTypeSchema).and(
    type('unknown').describe(
      '<p>The type of build output artifact. Valid values include:</p> <ul> <li> <p> <code>CODEPIPELINE</code>: The build project has build output generated through CodePipeline. </p> <note> <p>The <code>CODEPIPELINE</code> type is not supported for <code>secondaryArtifacts</code>.</p> </note> </li> <li> <p> <code>NO_ARTIFACTS</code>: The build project does not produce any build output.</p> </li> <li> <p> <code>S3</code>: The build project stores build output in Amazon S3.</p> </li> </ul>',
    ),
  ),
  'location?': type(StringSchema).and(
    type('unknown').describe(
      '<p>Information about the build output artifact location:</p> <ul> <li> <p>If <code>type</code> is set to <code>CODEPIPELINE</code>, CodePipeline ignores this value if specified. This is because CodePipeline manages its build output locations instead of CodeBuild.</p> </li> <li> <p>If <code>type</code> is set to <code>NO_ARTIFACTS</code>, this value is ignored if specified, because no build output is produced.</p> </li> <li> <p>If <code>type</code> is set to <code>S3</code>, this is the name of the output bucket.</p> </li> </ul>',
    ),
  ),
  'path?': type(StringSchema).and(
    type('unknown').describe(
      '<p>Along with <code>namespaceType</code> and <code>name</code>, the pattern that CodeBuild uses to name and store the output artifact:</p> <ul> <li> <p>If <code>type</code> is set to <code>CODEPIPELINE</code>, CodePipeline ignores this value if specified. This is because CodePipeline manages its build output names instead of CodeBuild.</p> </li> <li> <p>If <code>type</code> is set to <code>NO_ARTIFACTS</code>, this value is ignored if specified, because no build output is produced.</p> </li> <li> <p>If <code>type</code> is set to <code>S3</code>, this is the path to the output artifact. If <code>path</code> is not specified, <code>path</code> is not used.</p> </li> </ul> <p>For example, if <code>path</code> is set to <code>MyArtifacts</code>, <code>namespaceType</code> is set to <code>NONE</code>, and <code>name</code> is set to <code>MyArtifact.zip</code>, the output artifact is stored in the output bucket at <code>MyArtifacts/MyArtifact.zip</code>.</p>',
    ),
  ),
  'namespaceType?': type(ArtifactNamespaceSchema).and(
    type('unknown').describe(
      '<p>Along with <code>path</code> and <code>name</code>, the pattern that CodeBuild uses to determine the name and location to store the output artifact:</p> <ul> <li> <p>If <code>type</code> is set to <code>CODEPIPELINE</code>, CodePipeline ignores this value if specified. This is because CodePipeline manages its build output names instead of CodeBuild.</p> </li> <li> <p>If <code>type</code> is set to <code>NO_ARTIFACTS</code>, this value is ignored if specified, because no build output is produced.</p> </li> <li> <p>If <code>type</code> is set to <code>S3</code>, valid values include:</p> <ul> <li> <p> <code>BUILD_ID</code>: Include the build ID in the location of the build output artifact.</p> </li> <li> <p> <code>NONE</code>: Do not include the build ID. This is the default if <code>namespaceType</code> is not specified.</p> </li> </ul> </li> </ul> <p>For example, if <code>path</code> is set to <code>MyArtifacts</code>, <code>namespaceType</code> is set to <code>BUILD_ID</code>, and <code>name</code> is set to <code>MyArtifact.zip</code>, the output artifact is stored in <code>MyArtifacts/&lt;build-ID&gt;/MyArtifact.zip</code>.</p>',
    ),
  ),
  'name?': type(StringSchema).and(
    type('unknown').describe(
      '<p>Along with <code>path</code> and <code>namespaceType</code>, the pattern that CodeBuild uses to name and store the output artifact:</p> <ul> <li> <p>If <code>type</code> is set to <code>CODEPIPELINE</code>, CodePipeline ignores this value if specified. This is because CodePipeline manages its build output names instead of CodeBuild.</p> </li> <li> <p>If <code>type</code> is set to <code>NO_ARTIFACTS</code>, this value is ignored if specified, because no build output is produced.</p> </li> <li> <p>If <code>type</code> is set to <code>S3</code>, this is the name of the output artifact object. If you set the name to be a forward slash ("/"), the artifact is stored in the root of the output bucket.</p> </li> </ul> <p>For example:</p> <ul> <li> <p> If <code>path</code> is set to <code>MyArtifacts</code>, <code>namespaceType</code> is set to <code>BUILD_ID</code>, and <code>name</code> is set to <code>MyArtifact.zip</code>, then the output artifact is stored in <code>MyArtifacts/&lt;build-ID&gt;/MyArtifact.zip</code>. </p> </li> <li> <p> If <code>path</code> is empty, <code>namespaceType</code> is set to <code>NONE</code>, and <code>name</code> is set to "<code>/</code>", the output artifact is stored in the root of the output bucket. </p> </li> <li> <p> If <code>path</code> is set to <code>MyArtifacts</code>, <code>namespaceType</code> is set to <code>BUILD_ID</code>, and <code>name</code> is set to "<code>/</code>", the output artifact is stored in <code>MyArtifacts/&lt;build-ID&gt;</code>. </p> </li> </ul>',
    ),
  ),
  'packaging?': type(ArtifactPackagingSchema).and(
    type('unknown').describe(
      '<p>The type of build output artifact to create:</p> <ul> <li> <p>If <code>type</code> is set to <code>CODEPIPELINE</code>, CodePipeline ignores this value if specified. This is because CodePipeline manages its build output artifacts instead of CodeBuild.</p> </li> <li> <p>If <code>type</code> is set to <code>NO_ARTIFACTS</code>, this value is ignored if specified, because no build output is produced.</p> </li> <li> <p>If <code>type</code> is set to <code>S3</code>, valid values include:</p> <ul> <li> <p> <code>NONE</code>: CodeBuild creates in the output bucket a folder that contains the build output. This is the default if <code>packaging</code> is not specified.</p> </li> <li> <p> <code>ZIP</code>: CodeBuild creates in the output bucket a ZIP file that contains the build output.</p> </li> </ul> </li> </ul>',
    ),
  ),
  'overrideArtifactName?': type(WrapperBooleanSchema).and(
    type('unknown').describe(
      ' If this flag is set, a name specified in the buildspec file overrides the artifact name. The name specified in a buildspec file is calculated at build time and uses the Shell Command Language. For example, you can append a date and time to your artifact name so that it is always unique. ',
    ),
  ),
  'encryptionDisabled?': type(WrapperBooleanSchema).and(
    type('unknown').describe(
      ' Set to true if you do not want your output artifacts encrypted. This option is valid only if your artifacts type is Amazon S3. If this is set with another artifacts type, an invalidInputException is thrown. ',
    ),
  ),
  'artifactIdentifier?': type(StringSchema).and(
    type('unknown').describe(' An identifier for this artifact definition. '),
  ),
  'bucketOwnerAccess?': BucketOwnerAccessSchema,
}).describe('Information about the build output artifacts for the build project.')

export type ProjectArtifacts = typeof ProjectArtifactsSchema.infer

export const ProjectArtifactsListSchema = type(type(ProjectArtifactsSchema).array()).and(
  type('0 <= unknown[] <= 12'),
)

export type ProjectArtifactsList = typeof ProjectArtifactsListSchema.infer

export const TimeOutSchema = type('number.integer >= 5 & number.integer <= 480')

export type TimeOut = typeof TimeOutSchema.infer

export const KeyInputSchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=@+\-]*)$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 127 || ctx.mustBe('at most 127 characters'))

export type KeyInput = typeof KeyInputSchema.infer

export const ValueInputSchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=@+\-]*)$/u)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type ValueInput = typeof ValueInputSchema.infer

export const TagSchema = type({
  'key?': type(KeyInputSchema).and(type('unknown').describe("The tag's key.")),
  'value?': type(ValueInputSchema).and(type('unknown').describe("The tag's value.")),
}).describe(
  '<p>A tag, consisting of a key and a value.</p> <p>This tag is available for use by Amazon Web Services services that support tags in CodeBuild.</p>',
)

export type Tag = typeof TagSchema.infer

export const TagListSchema = type(type(TagSchema).array()).and(type('0 <= unknown[] <= 50'))

export type TagList = typeof TagListSchema.infer

export const WebhookFilterTypeSchema = type(
  "'EVENT' | 'BASE_REF' | 'HEAD_REF' | 'ACTOR_ACCOUNT_ID' | 'FILE_PATH' | 'COMMIT_MESSAGE'",
)

export type WebhookFilterType = typeof WebhookFilterTypeSchema.infer

export const WebhookFilterSchema = type({
  type: type(WebhookFilterTypeSchema).and(
    type('unknown').describe(
      '<p> The type of webhook filter. There are six webhook filter types: <code>EVENT</code>, <code>ACTOR_ACCOUNT_ID</code>, <code>HEAD_REF</code>, <code>BASE_REF</code>, <code>FILE_PATH</code>, and <code>COMMIT_MESSAGE</code>. </p> <dl> <dt> EVENT </dt> <dd> <p> A webhook event triggers a build when the provided <code>pattern</code> matches one of five event types: <code>PUSH</code>, <code>PULL_REQUEST_CREATED</code>, <code>PULL_REQUEST_UPDATED</code>, <code>PULL_REQUEST_REOPENED</code>, and <code>PULL_REQUEST_MERGED</code>. The <code>EVENT</code> patterns are specified as a comma-separated string. For example, <code>PUSH, PULL_REQUEST_CREATED, PULL_REQUEST_UPDATED</code> filters all push, pull request created, and pull request updated events. </p> <note> <p> The <code>PULL_REQUEST_REOPENED</code> works with GitHub and GitHub Enterprise only. </p> </note> </dd> <dt> ACTOR_ACCOUNT_ID </dt> <dd> <p> A webhook event triggers a build when a GitHub, GitHub Enterprise, or Bitbucket account ID matches the regular expression <code>pattern</code>. </p> </dd> <dt> HEAD_REF </dt> <dd> <p> A webhook event triggers a build when the head reference matches the regular expression <code>pattern</code>. For example, <code>refs/heads/branch-name</code> and <code>refs/tags/tag-name</code>. </p> <p> Works with GitHub and GitHub Enterprise push, GitHub and GitHub Enterprise pull request, Bitbucket push, and Bitbucket pull request events. </p> </dd> <dt> BASE_REF </dt> <dd> <p> A webhook event triggers a build when the base reference matches the regular expression <code>pattern</code>. For example, <code>refs/heads/branch-name</code>. </p> <note> <p> Works with pull request events only. </p> </note> </dd> <dt> FILE_PATH </dt> <dd> <p> A webhook triggers a build when the path of a changed file matches the regular expression <code>pattern</code>. </p> <note> <p> Works with GitHub and Bitbucket events push and pull requests events. Also works with GitHub Enterprise push events, but does not work with GitHub Enterprise pull request events. </p> </note> </dd> <dt>COMMIT_MESSAGE</dt> <dd> <p>A webhook triggers a build when the head commit message matches the regular expression <code>pattern</code>.</p> <note> <p> Works with GitHub and Bitbucket events push and pull requests events. Also works with GitHub Enterprise push events, but does not work with GitHub Enterprise pull request events. </p> </note> </dd> </dl>',
    ),
  ),
  pattern: type(StringSchema).and(
    type('unknown').describe(
      '<p> For a <code>WebHookFilter</code> that uses <code>EVENT</code> type, a comma-separated string that specifies one or more events. For example, the webhook filter <code>PUSH, PULL_REQUEST_CREATED, PULL_REQUEST_UPDATED</code> allows all push, pull request created, and pull request updated events to trigger a build. </p> <p> For a <code>WebHookFilter</code> that uses any of the other filter types, a regular expression pattern. For example, a <code>WebHookFilter</code> that uses <code>HEAD_REF</code> for its <code>type</code> and the pattern <code>^refs/heads/</code> triggers a build when the head reference is a branch with a reference name <code>refs/heads/branch-name</code>. </p>',
    ),
  ),
  'excludeMatchedPattern?': type(WrapperBooleanSchema).and(
    type('unknown').describe(
      ' Used to indicate that the <code>pattern</code> determines which webhook events do not trigger a build. If true, then a webhook event that does not match the <code>pattern</code> triggers a build. If false, then a webhook event that matches the <code>pattern</code> triggers a build. ',
    ),
  ),
}).describe(' A filter used to determine which webhooks trigger a build. ')

export type WebhookFilter = typeof WebhookFilterSchema.infer

export const FilterGroupSchema = type(WebhookFilterSchema).array()

export type FilterGroup = typeof FilterGroupSchema.infer

export const FilterGroupsSchema = type(FilterGroupSchema).array()

export type FilterGroups = typeof FilterGroupsSchema.infer

export const WebhookBuildTypeSchema = type("'BUILD' | 'BUILD_BATCH'")

export type WebhookBuildType = typeof WebhookBuildTypeSchema.infer

export const WebhookSchema = type({
  'url?': type(NonEmptyStringSchema).and(type('unknown').describe('The URL to the webhook.')),
  'payloadUrl?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The CodeBuild endpoint where webhook events are sent.'),
  ),
  'secret?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The secret token of the associated repository. </p> <note> <p>A Bitbucket webhook does not support <code>secret</code>. </p> </note>',
    ),
  ),
  'branchFilter?': type(StringSchema).and(
    type('unknown').describe(
      '<p>A regular expression used to determine which repository branches are built when a webhook is triggered. If the name of a branch matches the regular expression, then it is built. If <code>branchFilter</code> is empty, then all branches are built.</p> <note> <p>It is recommended that you use <code>filterGroups</code> instead of <code>branchFilter</code>. </p> </note>',
    ),
  ),
  'filterGroups?': type(FilterGroupsSchema).and(
    type('unknown').describe(
      '<p>An array of arrays of <code>WebhookFilter</code> objects used to determine which webhooks are triggered. At least one <code>WebhookFilter</code> in the array must specify <code>EVENT</code> as its <code>type</code>. </p> <p>For a build to be triggered, at least one filter group in the <code>filterGroups</code> array must pass. For a filter group to pass, each of its filters must pass. </p>',
    ),
  ),
  'buildType?': type(WebhookBuildTypeSchema).and(
    type('unknown').describe('Specifies the type of build this webhook will trigger.'),
  ),
  'lastModifiedSecret?': type(TimestampSchema).and(
    type('unknown').describe(
      "A timestamp that indicates the last time a repository's secret token was modified. ",
    ),
  ),
}).describe(
  'Information about a webhook that connects repository events to a build project in CodeBuild.',
)

export type Webhook = typeof WebhookSchema.infer

export const ProjectBadgeSchema = type({
  'badgeEnabled?': type(BooleanSchema).and(
    type('unknown').describe(
      "Set this to true to generate a publicly accessible URL for your project's build badge.",
    ),
  ),
  'badgeRequestUrl?': type(StringSchema).and(
    type('unknown').describe(
      'The publicly-accessible URL through which you can access the build badge for your project. ',
    ),
  ),
}).describe('Information about the build badge for the build project.')

export type ProjectBadge = typeof ProjectBadgeSchema.infer

export const ProjectVisibilityTypeSchema = type("'PUBLIC_READ' | 'PRIVATE'").describe(
  "<p>Specifies the visibility of the project's builds. Possible values are:</p> <dl> <dt>PUBLIC_READ</dt> <dd> <p>The project builds are visible to the public.</p> </dd> <dt>PRIVATE</dt> <dd> <p>The project builds are not visible to the public.</p> </dd> </dl>",
)

export type ProjectVisibilityType = typeof ProjectVisibilityTypeSchema.infer

export const ProjectSchema = type({
  'name?': type(ProjectNameSchema).and(type('unknown').describe('The name of the build project.')),
  'arn?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the build project.'),
  ),
  'description?': type(ProjectDescriptionSchema).and(
    type('unknown').describe('A description that makes the build project easy to identify.'),
  ),
  'source?': type(ProjectSourceSchema).and(
    type('unknown').describe(
      'Information about the build input source code for this build project.',
    ),
  ),
  'secondarySources?': type(ProjectSourcesSchema).and(
    type('unknown').describe('An array of <code>ProjectSource</code> objects. '),
  ),
  'sourceVersion?': type(StringSchema).and(
    type('unknown').describe(
      "<p>A version of the build input to be built for this project. If not specified, the latest version is used. If specified, it must be one of:</p> <ul> <li> <p>For CodeCommit: the commit ID, branch, or Git tag to use.</p> </li> <li> <p>For GitHub: the commit ID, pull request ID, branch name, or tag name that corresponds to the version of the source code you want to build. If a pull request ID is specified, it must use the format <code>pr/pull-request-ID</code> (for example <code>pr/25</code>). If a branch name is specified, the branch's HEAD commit ID is used. If not specified, the default branch's HEAD commit ID is used.</p> </li> <li> <p>For Bitbucket: the commit ID, branch name, or tag name that corresponds to the version of the source code you want to build. If a branch name is specified, the branch's HEAD commit ID is used. If not specified, the default branch's HEAD commit ID is used.</p> </li> <li> <p>For Amazon S3: the version ID of the object that represents the build input ZIP file to use.</p> </li> </ul> <p>If <code>sourceVersion</code> is specified at the build level, then that version takes precedence over this <code>sourceVersion</code> (at the project level). </p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/codebuild/latest/userguide/sample-source-version.html\">Source Version Sample with CodeBuild</a> in the <i>CodeBuild User Guide</i>. </p>",
    ),
  ),
  'secondarySourceVersions?': type(ProjectSecondarySourceVersionsSchema).and(
    type('unknown').describe(
      'An array of <code>ProjectSourceVersion</code> objects. If <code>secondarySourceVersions</code> is specified at the build level, then they take over these <code>secondarySourceVersions</code> (at the project level). ',
    ),
  ),
  'artifacts?': type(ProjectArtifactsSchema).and(
    type('unknown').describe('Information about the build output artifacts for the build project.'),
  ),
  'secondaryArtifacts?': type(ProjectArtifactsListSchema).and(
    type('unknown').describe('An array of <code>ProjectArtifacts</code> objects. '),
  ),
  'cache?': type(ProjectCacheSchema).and(
    type('unknown').describe('Information about the cache for the build project.'),
  ),
  'environment?': type(ProjectEnvironmentSchema).and(
    type('unknown').describe('Information about the build environment for this build project.'),
  ),
  'serviceRole?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The ARN of the IAM role that enables CodeBuild to interact with dependent Amazon Web Services services on behalf of the Amazon Web Services account.',
    ),
  ),
  'timeoutInMinutes?': type(TimeOutSchema).and(
    type('unknown').describe(
      'How long, in minutes, from 5 to 480 (8 hours), for CodeBuild to wait before timing out any related build that did not get marked as completed. The default is 60 minutes.',
    ),
  ),
  'queuedTimeoutInMinutes?': type(TimeOutSchema).and(
    type('unknown').describe(
      'The number of minutes a build is allowed to be queued before it times out. ',
    ),
  ),
  'encryptionKey?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      "<p>The Key Management Service customer master key (CMK) to be used for encrypting the build output artifacts.</p> <note> <p>You can use a cross-account KMS key to encrypt the build output artifacts if your service role has permission to that key. </p> </note> <p>You can specify either the Amazon Resource Name (ARN) of the CMK or, if available, the CMK's alias (using the format <code>alias/&lt;alias-name&gt;</code>). If you don't specify a value, CodeBuild uses the managed CMK for Amazon Simple Storage Service (Amazon S3). </p>",
    ),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe(
      '<p>A list of tag key and value pairs associated with this build project.</p> <p>These tags are available for use by Amazon Web Services services that support CodeBuild build project tags.</p>',
    ),
  ),
  'created?': type(TimestampSchema).and(
    type('unknown').describe('When the build project was created, expressed in Unix time format.'),
  ),
  'lastModified?': type(TimestampSchema).and(
    type('unknown').describe(
      "When the build project's settings were last modified, expressed in Unix time format.",
    ),
  ),
  'webhook?': type(WebhookSchema).and(
    type('unknown').describe(
      'Information about a webhook that connects repository events to a build project in CodeBuild.',
    ),
  ),
  'vpcConfig?': type(VpcConfigSchema).and(
    type('unknown').describe('Information about the VPC configuration that CodeBuild accesses.'),
  ),
  'badge?': type(ProjectBadgeSchema).and(
    type('unknown').describe('Information about the build badge for the build project.'),
  ),
  'logsConfig?': type(LogsConfigSchema).and(
    type('unknown').describe(
      'Information about logs for the build project. A project can create logs in CloudWatch Logs, an S3 bucket, or both. ',
    ),
  ),
  'fileSystemLocations?': type(ProjectFileSystemLocationsSchema).and(
    type('unknown').describe(
      ' An array of <code>ProjectFileSystemLocation</code> objects for a CodeBuild build project. A <code>ProjectFileSystemLocation</code> object specifies the <code>identifier</code>, <code>location</code>, <code>mountOptions</code>, <code>mountPoint</code>, and <code>type</code> of a file system created using Amazon Elastic File System. ',
    ),
  ),
  'buildBatchConfig?': type(ProjectBuildBatchConfigSchema).and(
    type('unknown').describe(
      'A <a>ProjectBuildBatchConfig</a> object that defines the batch build options for the project.',
    ),
  ),
  'concurrentBuildLimit?': type(WrapperIntSchema).and(
    type('unknown').describe(
      '<p>The maximum number of concurrent builds that are allowed for this project.</p> <p>New builds are only started if the current number of builds is less than or equal to this limit. If the current build count meets this limit, new builds are throttled and are not run.</p>',
    ),
  ),
  'projectVisibility?': ProjectVisibilityTypeSchema,
  'publicProjectAlias?': type(NonEmptyStringSchema).and(
    type('unknown').describe('Contains the project identifier used with the public build APIs. '),
  ),
  'resourceAccessRole?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      "The ARN of the IAM role that enables CodeBuild to access the CloudWatch Logs and Amazon S3 artifacts for the project's builds.",
    ),
  ),
}).describe('Information about a build project.')

export type Project = typeof ProjectSchema.infer

export const ProjectsSchema = type(ProjectSchema).array()

export type Projects = typeof ProjectsSchema.infer

export const ProjectNamesSchema = type(type(NonEmptyStringSchema).array()).and(
  type('1 <= unknown[] <= 100'),
)

export type ProjectNames = typeof ProjectNamesSchema.infer

export const BatchGetProjectsOutputSchema = type({
  'projects?': type(ProjectsSchema).and(
    type('unknown').describe('Information about the requested build projects.'),
  ),
  'projectsNotFound?': type(ProjectNamesSchema).and(
    type('unknown').describe(
      'The names of build projects for which information could not be found.',
    ),
  ),
})

export type BatchGetProjectsOutput = typeof BatchGetProjectsOutputSchema.infer

export const BatchGetProjectsInputSchema = type({
  names: type(ProjectNamesSchema).and(
    type('unknown').describe(
      'The names or ARNs of the build projects. To get information about a project shared with your Amazon Web Services account, its ARN must be specified. You cannot specify a shared project using its name.',
    ),
  ),
})

export type BatchGetProjectsInput = typeof BatchGetProjectsInputSchema.infer

export const ReportGroupNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type ReportGroupName = typeof ReportGroupNameSchema.infer

export const ReportTypeSchema = type("'TEST' | 'CODE_COVERAGE'")

export type ReportType = typeof ReportTypeSchema.infer

export const ReportExportConfigTypeSchema = type("'S3' | 'NO_EXPORT'")

export type ReportExportConfigType = typeof ReportExportConfigTypeSchema.infer

export const ReportPackagingTypeSchema = type("'ZIP' | 'NONE'")

export type ReportPackagingType = typeof ReportPackagingTypeSchema.infer

export const S3ReportExportConfigSchema = type({
  'bucket?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      ' The name of the S3 bucket where the raw data of a report are exported. ',
    ),
  ),
  'bucketOwner?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Web Services account identifier of the owner of the Amazon S3 bucket. This allows report data to be exported to an Amazon S3 bucket that is owned by an account other than the account running the build.',
    ),
  ),
  'path?': type(StringSchema).and(
    type('unknown').describe(" The path to the exported report's raw data results. "),
  ),
  'packaging?': type(ReportPackagingTypeSchema).and(
    type('unknown').describe(
      '<p> The type of build output artifact to create. Valid values include: </p> <ul> <li> <p> <code>NONE</code>: CodeBuild creates the raw data in the output bucket. This is the default if packaging is not specified. </p> </li> <li> <p> <code>ZIP</code>: CodeBuild creates a ZIP file with the raw data in the output bucket. </p> </li> </ul>',
    ),
  ),
  'encryptionKey?': type(NonEmptyStringSchema).and(
    type('unknown').describe(" The encryption key for the report's encrypted raw data. "),
  ),
  'encryptionDisabled?': type(WrapperBooleanSchema).and(
    type('unknown').describe(
      ' A boolean value that specifies if the results of a report are encrypted. ',
    ),
  ),
}).describe(' Information about the S3 bucket where the raw data of a report are exported. ')

export type S3ReportExportConfig = typeof S3ReportExportConfigSchema.infer

export const ReportExportConfigSchema = type({
  'exportConfigType?': type(ReportExportConfigTypeSchema).and(
    type('unknown').describe(
      '<p> The export configuration type. Valid values are: </p> <ul> <li> <p> <code>S3</code>: The report results are exported to an S3 bucket. </p> </li> <li> <p> <code>NO_EXPORT</code>: The report results are not exported. </p> </li> </ul>',
    ),
  ),
  's3Destination?': type(S3ReportExportConfigSchema).and(
    type('unknown').describe(
      ' A <code>S3ReportExportConfig</code> object that contains information about the S3 bucket where the run of a report is exported. ',
    ),
  ),
}).describe(' Information about the location where the run of a report is exported. ')

export type ReportExportConfig = typeof ReportExportConfigSchema.infer

export const ReportGroupStatusTypeSchema = type("'ACTIVE' | 'DELETING'")

export type ReportGroupStatusType = typeof ReportGroupStatusTypeSchema.infer

export const ReportGroupSchema = type({
  'arn?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The ARN of the <code>ReportGroup</code>. '),
  ),
  'name?': type(ReportGroupNameSchema).and(
    type('unknown').describe('The name of the <code>ReportGroup</code>. '),
  ),
  'type?': type(ReportTypeSchema).and(
    type('unknown').describe(
      '<p>The type of the <code>ReportGroup</code>. This can be one of the following values:</p> <dl> <dt>CODE_COVERAGE</dt> <dd> <p>The report group contains code coverage reports.</p> </dd> <dt>TEST</dt> <dd> <p>The report group contains test reports.</p> </dd> </dl>',
    ),
  ),
  'exportConfig?': type(ReportExportConfigSchema).and(
    type('unknown').describe(
      'Information about the destination where the raw data of this <code>ReportGroup</code> is exported. ',
    ),
  ),
  'created?': type(TimestampSchema).and(
    type('unknown').describe('The date and time this <code>ReportGroup</code> was created. '),
  ),
  'lastModified?': type(TimestampSchema).and(
    type('unknown').describe('The date and time this <code>ReportGroup</code> was last modified. '),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe(
      '<p>A list of tag key and value pairs associated with this report group. </p> <p>These tags are available for use by Amazon Web Services services that support CodeBuild report group tags.</p>',
    ),
  ),
  'status?': type(ReportGroupStatusTypeSchema).and(
    type('unknown').describe(
      '<p>The status of the report group. This property is read-only.</p> <p>This can be one of the following values:</p> <dl> <dt>ACTIVE</dt> <dd> <p>The report group is active.</p> </dd> <dt>DELETING</dt> <dd> <p>The report group is in the process of being deleted.</p> </dd> </dl>',
    ),
  ),
}).describe(
  'A series of reports. Each report contains information about the results from running a series of test cases. You specify the test cases for a report group in the buildspec for a build project using one or more paths to the test case files. ',
)

export type ReportGroup = typeof ReportGroupSchema.infer

export const ReportGroupsSchema = type(type(ReportGroupSchema).array()).and(
  type('1 <= unknown[] <= 100'),
)

export type ReportGroups = typeof ReportGroupsSchema.infer

export const ReportGroupArnsSchema = type(type(NonEmptyStringSchema).array()).and(
  type('1 <= unknown[] <= 100'),
)

export type ReportGroupArns = typeof ReportGroupArnsSchema.infer

export const BatchGetReportGroupsOutputSchema = type({
  'reportGroups?': type(ReportGroupsSchema).and(
    type('unknown').describe(
      ' The array of report groups returned by <code>BatchGetReportGroups</code>. ',
    ),
  ),
  'reportGroupsNotFound?': type(ReportGroupArnsSchema).and(
    type('unknown').describe(
      ' An array of ARNs passed to <code>BatchGetReportGroups</code> that are not associated with a <code>ReportGroup</code>. ',
    ),
  ),
})

export type BatchGetReportGroupsOutput = typeof BatchGetReportGroupsOutputSchema.infer

export const BatchGetReportGroupsInputSchema = type({
  reportGroupArns: type(ReportGroupArnsSchema).and(
    type('unknown').describe(
      ' An array of report group ARNs that identify the report groups to return. ',
    ),
  ),
})

export type BatchGetReportGroupsInput = typeof BatchGetReportGroupsInputSchema.infer

export const ReportStatusTypeSchema = type(
  "'GENERATING' | 'SUCCEEDED' | 'FAILED' | 'INCOMPLETE' | 'DELETING'",
)

export type ReportStatusType = typeof ReportStatusTypeSchema.infer

export const ReportStatusCountsSchema = type({ '[string]': WrapperIntSchema })

export type ReportStatusCounts = typeof ReportStatusCountsSchema.infer

export const TestReportSummarySchema = type({
  total: type(WrapperIntSchema).and(
    type('unknown').describe(
      ' The number of test cases in this <code>TestReportSummary</code>. The total includes truncated test cases. ',
    ),
  ),
  statusCounts: type(ReportStatusCountsSchema).and(
    type('unknown').describe(
      ' A map that contains the number of each type of status returned by the test results in this <code>TestReportSummary</code>. ',
    ),
  ),
  durationInNanoSeconds: type(WrapperLongSchema).and(
    type('unknown').describe(
      ' The number of nanoseconds it took to run all of the test cases in this report. ',
    ),
  ),
}).describe(' Information about a test report. ')

export type TestReportSummary = typeof TestReportSummarySchema.infer

export const PercentageSchema = type('number >= 0 & number <= 100')

export type Percentage = typeof PercentageSchema.infer

export const NonNegativeIntSchema = type('number.integer >= 0')

export type NonNegativeInt = typeof NonNegativeIntSchema.infer

export const CodeCoverageReportSummarySchema = type({
  'lineCoveragePercentage?': type(PercentageSchema).and(
    type('unknown').describe('The percentage of lines that are covered by your tests.'),
  ),
  'linesCovered?': type(NonNegativeIntSchema).and(
    type('unknown').describe('The number of lines that are covered by your tests.'),
  ),
  'linesMissed?': type(NonNegativeIntSchema).and(
    type('unknown').describe('The number of lines that are not covered by your tests.'),
  ),
  'branchCoveragePercentage?': type(PercentageSchema).and(
    type('unknown').describe('The percentage of branches that are covered by your tests.'),
  ),
  'branchesCovered?': type(NonNegativeIntSchema).and(
    type('unknown').describe('The number of conditional branches that are covered by your tests.'),
  ),
  'branchesMissed?': type(NonNegativeIntSchema).and(
    type('unknown').describe(
      'The number of conditional branches that are not covered by your tests.',
    ),
  ),
}).describe(
  '<p>Contains a summary of a code coverage report.</p> <p>Line coverage measures how many statements your tests cover. A statement is a single instruction, not including comments, conditionals, etc.</p> <p>Branch coverage determines if your tests cover every possible branch of a control structure, such as an <code>if</code> or <code>case</code> statement.</p>',
)

export type CodeCoverageReportSummary = typeof CodeCoverageReportSummarySchema.infer

export const ReportSchema = type({
  'arn?': type(NonEmptyStringSchema).and(type('unknown').describe(' The ARN of the report run. ')),
  'type?': type(ReportTypeSchema).and(
    type('unknown').describe(
      '<p>The type of the report that was run.</p> <dl> <dt>CODE_COVERAGE</dt> <dd> <p>A code coverage report.</p> </dd> <dt>TEST</dt> <dd> <p>A test report.</p> </dd> </dl>',
    ),
  ),
  'name?': type(StringSchema).and(
    type('unknown').describe(' The name of the report that was run. '),
  ),
  'reportGroupArn?': type(NonEmptyStringSchema).and(
    type('unknown').describe(' The ARN of the report group associated with this report. '),
  ),
  'executionId?': type(StringSchema).and(
    type('unknown').describe(' The ARN of the build run that generated this report. '),
  ),
  'status?': type(ReportStatusTypeSchema).and(
    type('unknown').describe(' The status of this report. '),
  ),
  'created?': type(TimestampSchema).and(
    type('unknown').describe(' The date and time this report run occurred. '),
  ),
  'expired?': type(TimestampSchema).and(
    type('unknown').describe(
      ' The date and time a report expires. A report expires 30 days after it is created. An expired report is not available to view in CodeBuild. ',
    ),
  ),
  'exportConfig?': type(ReportExportConfigSchema).and(
    type('unknown').describe(
      ' Information about where the raw data used to generate this report was exported. ',
    ),
  ),
  'truncated?': type(WrapperBooleanSchema).and(
    type('unknown').describe(
      ' A boolean that specifies if this report run is truncated. The list of test cases is truncated after the maximum number of test cases is reached. ',
    ),
  ),
  'testSummary?': type(TestReportSummarySchema).and(
    type('unknown').describe(
      ' A <code>TestReportSummary</code> object that contains information about this test report. ',
    ),
  ),
  'codeCoverageSummary?': type(CodeCoverageReportSummarySchema).and(
    type('unknown').describe(
      'A <code>CodeCoverageReportSummary</code> object that contains a code coverage summary for this report.',
    ),
  ),
}).describe(
  'Information about the results from running a series of test cases during the run of a build project. The test cases are specified in the buildspec for the build project using one or more paths to the test case files. You can specify any type of tests you want, such as unit tests, integration tests, and functional tests. ',
)

export type Report = typeof ReportSchema.infer

export const ReportsSchema = type(type(ReportSchema).array()).and(type('1 <= unknown[] <= 100'))

export type Reports = typeof ReportsSchema.infer

export const ReportArnsSchema = type(type(NonEmptyStringSchema).array()).and(
  type('1 <= unknown[] <= 100'),
)

export type ReportArns = typeof ReportArnsSchema.infer

export const BatchGetReportsOutputSchema = type({
  'reports?': type(ReportsSchema).and(
    type('unknown').describe(
      ' The array of <code>Report</code> objects returned by <code>BatchGetReports</code>. ',
    ),
  ),
  'reportsNotFound?': type(ReportArnsSchema).and(
    type('unknown').describe(
      ' An array of ARNs passed to <code>BatchGetReportGroups</code> that are not associated with a <code>Report</code>. ',
    ),
  ),
})

export type BatchGetReportsOutput = typeof BatchGetReportsOutputSchema.infer

export const BatchGetReportsInputSchema = type({
  reportArns: type(ReportArnsSchema).and(
    type('unknown').describe(
      ' An array of ARNs that identify the <code>Report</code> objects to return. ',
    ),
  ),
})

export type BatchGetReportsInput = typeof BatchGetReportsInputSchema.infer

export const CreateProjectOutputSchema = type({
  'project?': type(ProjectSchema).and(
    type('unknown').describe('Information about the build project that was created.'),
  ),
})

export type CreateProjectOutput = typeof CreateProjectOutputSchema.infer

export const CreateProjectInputSchema = type({
  name: type(ProjectNameSchema).and(type('unknown').describe('The name of the build project.')),
  'description?': type(ProjectDescriptionSchema).and(
    type('unknown').describe('A description that makes the build project easy to identify.'),
  ),
  source: type(ProjectSourceSchema).and(
    type('unknown').describe(
      'Information about the build input source code for the build project.',
    ),
  ),
  'secondarySources?': type(ProjectSourcesSchema).and(
    type('unknown').describe('An array of <code>ProjectSource</code> objects. '),
  ),
  'sourceVersion?': type(StringSchema).and(
    type('unknown').describe(
      "<p>A version of the build input to be built for this project. If not specified, the latest version is used. If specified, it must be one of: </p> <ul> <li> <p>For CodeCommit: the commit ID, branch, or Git tag to use.</p> </li> <li> <p>For GitHub: the commit ID, pull request ID, branch name, or tag name that corresponds to the version of the source code you want to build. If a pull request ID is specified, it must use the format <code>pr/pull-request-ID</code> (for example <code>pr/25</code>). If a branch name is specified, the branch's HEAD commit ID is used. If not specified, the default branch's HEAD commit ID is used.</p> </li> <li> <p>For Bitbucket: the commit ID, branch name, or tag name that corresponds to the version of the source code you want to build. If a branch name is specified, the branch's HEAD commit ID is used. If not specified, the default branch's HEAD commit ID is used.</p> </li> <li> <p>For Amazon S3: the version ID of the object that represents the build input ZIP file to use.</p> </li> </ul> <p>If <code>sourceVersion</code> is specified at the build level, then that version takes precedence over this <code>sourceVersion</code> (at the project level). </p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/codebuild/latest/userguide/sample-source-version.html\">Source Version Sample with CodeBuild</a> in the <i>CodeBuild User Guide</i>. </p>",
    ),
  ),
  'secondarySourceVersions?': type(ProjectSecondarySourceVersionsSchema).and(
    type('unknown').describe(
      'An array of <code>ProjectSourceVersion</code> objects. If <code>secondarySourceVersions</code> is specified at the build level, then they take precedence over these <code>secondarySourceVersions</code> (at the project level). ',
    ),
  ),
  artifacts: type(ProjectArtifactsSchema).and(
    type('unknown').describe('Information about the build output artifacts for the build project.'),
  ),
  'secondaryArtifacts?': type(ProjectArtifactsListSchema).and(
    type('unknown').describe('An array of <code>ProjectArtifacts</code> objects. '),
  ),
  'cache?': type(ProjectCacheSchema).and(
    type('unknown').describe(
      'Stores recently used information so that it can be quickly accessed at a later time.',
    ),
  ),
  environment: type(ProjectEnvironmentSchema).and(
    type('unknown').describe('Information about the build environment for the build project.'),
  ),
  serviceRole: type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The ARN of the IAM role that enables CodeBuild to interact with dependent Amazon Web Services services on behalf of the Amazon Web Services account.',
    ),
  ),
  'timeoutInMinutes?': type(TimeOutSchema).and(
    type('unknown').describe(
      'How long, in minutes, from 5 to 480 (8 hours), for CodeBuild to wait before it times out any build that has not been marked as completed. The default is 60 minutes.',
    ),
  ),
  'queuedTimeoutInMinutes?': type(TimeOutSchema).and(
    type('unknown').describe(
      'The number of minutes a build is allowed to be queued before it times out. ',
    ),
  ),
  'encryptionKey?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      "<p>The Key Management Service customer master key (CMK) to be used for encrypting the build output artifacts.</p> <note> <p>You can use a cross-account KMS key to encrypt the build output artifacts if your service role has permission to that key. </p> </note> <p>You can specify either the Amazon Resource Name (ARN) of the CMK or, if available, the CMK's alias (using the format <code>alias/&lt;alias-name&gt;</code>). </p>",
    ),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe(
      '<p>A list of tag key and value pairs associated with this build project.</p> <p>These tags are available for use by Amazon Web Services services that support CodeBuild build project tags.</p>',
    ),
  ),
  'vpcConfig?': type(VpcConfigSchema).and(
    type('unknown').describe('VpcConfig enables CodeBuild to access resources in an Amazon VPC.'),
  ),
  'badgeEnabled?': type(WrapperBooleanSchema).and(
    type('unknown').describe(
      "Set this to true to generate a publicly accessible URL for your project's build badge.",
    ),
  ),
  'logsConfig?': type(LogsConfigSchema).and(
    type('unknown').describe(
      'Information about logs for the build project. These can be logs in CloudWatch Logs, logs uploaded to a specified S3 bucket, or both. ',
    ),
  ),
  'fileSystemLocations?': type(ProjectFileSystemLocationsSchema).and(
    type('unknown').describe(
      ' An array of <code>ProjectFileSystemLocation</code> objects for a CodeBuild build project. A <code>ProjectFileSystemLocation</code> object specifies the <code>identifier</code>, <code>location</code>, <code>mountOptions</code>, <code>mountPoint</code>, and <code>type</code> of a file system created using Amazon Elastic File System. ',
    ),
  ),
  'buildBatchConfig?': type(ProjectBuildBatchConfigSchema).and(
    type('unknown').describe(
      'A <a>ProjectBuildBatchConfig</a> object that defines the batch build options for the project.',
    ),
  ),
  'concurrentBuildLimit?': type(WrapperIntSchema).and(
    type('unknown').describe(
      '<p>The maximum number of concurrent builds that are allowed for this project.</p> <p>New builds are only started if the current number of builds is less than or equal to this limit. If the current build count meets this limit, new builds are throttled and are not run.</p>',
    ),
  ),
})

export type CreateProjectInput = typeof CreateProjectInputSchema.infer

export const ResourceAlreadyExistsExceptionSchema = type('unknown')

export type ResourceAlreadyExistsException = typeof ResourceAlreadyExistsExceptionSchema.infer

export const AccountLimitExceededExceptionSchema = type('unknown')

export type AccountLimitExceededException = typeof AccountLimitExceededExceptionSchema.infer

export const CreateReportGroupOutputSchema = type({
  'reportGroup?': type(ReportGroupSchema).and(
    type('unknown').describe(' Information about the report group that was created. '),
  ),
})

export type CreateReportGroupOutput = typeof CreateReportGroupOutputSchema.infer

export const CreateReportGroupInputSchema = type({
  name: type(ReportGroupNameSchema).and(
    type('unknown').describe(' The name of the report group. '),
  ),
  type: type(ReportTypeSchema).and(type('unknown').describe(' The type of report group. ')),
  exportConfig: type(ReportExportConfigSchema).and(
    type('unknown').describe(
      ' A <code>ReportExportConfig</code> object that contains information about where the report group test results are exported. ',
    ),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe(
      '<p> A list of tag key and value pairs associated with this report group. </p> <p>These tags are available for use by Amazon Web Services services that support CodeBuild report group tags.</p>',
    ),
  ),
})

export type CreateReportGroupInput = typeof CreateReportGroupInputSchema.infer

export const CreateWebhookOutputSchema = type({
  'webhook?': type(WebhookSchema).and(
    type('unknown').describe(
      'Information about a webhook that connects repository events to a build project in CodeBuild.',
    ),
  ),
})

export type CreateWebhookOutput = typeof CreateWebhookOutputSchema.infer

export const CreateWebhookInputSchema = type({
  projectName: type(ProjectNameSchema).and(
    type('unknown').describe('The name of the CodeBuild project.'),
  ),
  'branchFilter?': type(StringSchema).and(
    type('unknown').describe(
      '<p>A regular expression used to determine which repository branches are built when a webhook is triggered. If the name of a branch matches the regular expression, then it is built. If <code>branchFilter</code> is empty, then all branches are built.</p> <note> <p>It is recommended that you use <code>filterGroups</code> instead of <code>branchFilter</code>. </p> </note>',
    ),
  ),
  'filterGroups?': type(FilterGroupsSchema).and(
    type('unknown').describe(
      '<p>An array of arrays of <code>WebhookFilter</code> objects used to determine which webhooks are triggered. At least one <code>WebhookFilter</code> in the array must specify <code>EVENT</code> as its <code>type</code>. </p> <p>For a build to be triggered, at least one filter group in the <code>filterGroups</code> array must pass. For a filter group to pass, each of its filters must pass. </p>',
    ),
  ),
  'buildType?': type(WebhookBuildTypeSchema).and(
    type('unknown').describe('Specifies the type of build this webhook will trigger.'),
  ),
})

export type CreateWebhookInput = typeof CreateWebhookInputSchema.infer

export const OAuthProviderExceptionSchema = type('unknown')

export type OAuthProviderException = typeof OAuthProviderExceptionSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const DeleteBuildBatchOutputSchema = type({
  'statusCode?': type(StringSchema).and(type('unknown').describe('The status code.')),
  'buildsDeleted?': type(BuildIdsSchema).and(
    type('unknown').describe(
      'An array of strings that contain the identifiers of the builds that were deleted.',
    ),
  ),
  'buildsNotDeleted?': type(BuildsNotDeletedSchema).and(
    type('unknown').describe(
      'An array of <code>BuildNotDeleted</code> objects that specify the builds that could not be deleted.',
    ),
  ),
})

export type DeleteBuildBatchOutput = typeof DeleteBuildBatchOutputSchema.infer

export const DeleteBuildBatchInputSchema = type({
  id: type(NonEmptyStringSchema).and(
    type('unknown').describe('The identifier of the batch build to delete.'),
  ),
})

export type DeleteBuildBatchInput = typeof DeleteBuildBatchInputSchema.infer

export const DeleteProjectOutputSchema = type({})

export type DeleteProjectOutput = typeof DeleteProjectOutputSchema.infer

export const DeleteProjectInputSchema = type({
  name: type(NonEmptyStringSchema).and(type('unknown').describe('The name of the build project.')),
})

export type DeleteProjectInput = typeof DeleteProjectInputSchema.infer

export const DeleteReportOutputSchema = type({})

export type DeleteReportOutput = typeof DeleteReportOutputSchema.infer

export const DeleteReportInputSchema = type({
  arn: type(NonEmptyStringSchema).and(
    type('unknown').describe(' The ARN of the report to delete. '),
  ),
})

export type DeleteReportInput = typeof DeleteReportInputSchema.infer

export const DeleteReportGroupOutputSchema = type({})

export type DeleteReportGroupOutput = typeof DeleteReportGroupOutputSchema.infer

export const DeleteReportGroupInputSchema = type({
  arn: type(NonEmptyStringSchema).and(
    type('unknown').describe('The ARN of the report group to delete. '),
  ),
  'deleteReports?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>If <code>true</code>, deletes any reports that belong to a report group before deleting the report group. </p> <p>If <code>false</code>, you must delete any reports in the report group. Use <a href="https://docs.aws.amazon.com/codebuild/latest/APIReference/API_ListReportsForReportGroup.html">ListReportsForReportGroup</a> to get the reports in a report group. Use <a href="https://docs.aws.amazon.com/codebuild/latest/APIReference/API_DeleteReport.html">DeleteReport</a> to delete the reports. If you call <code>DeleteReportGroup</code> for a report group that contains one or more reports, an exception is thrown. </p>',
    ),
  ),
})

export type DeleteReportGroupInput = typeof DeleteReportGroupInputSchema.infer

export const DeleteResourcePolicyOutputSchema = type({})

export type DeleteResourcePolicyOutput = typeof DeleteResourcePolicyOutputSchema.infer

export const DeleteResourcePolicyInputSchema = type({
  resourceArn: type(NonEmptyStringSchema).and(
    type('unknown').describe(
      ' The ARN of the resource that is associated with the resource policy. ',
    ),
  ),
})

export type DeleteResourcePolicyInput = typeof DeleteResourcePolicyInputSchema.infer

export const DeleteSourceCredentialsOutputSchema = type({
  'arn?': type(NonEmptyStringSchema).and(
    type('unknown').describe(' The Amazon Resource Name (ARN) of the token. '),
  ),
})

export type DeleteSourceCredentialsOutput = typeof DeleteSourceCredentialsOutputSchema.infer

export const DeleteSourceCredentialsInputSchema = type({
  arn: type(NonEmptyStringSchema).and(
    type('unknown').describe(' The Amazon Resource Name (ARN) of the token.'),
  ),
})

export type DeleteSourceCredentialsInput = typeof DeleteSourceCredentialsInputSchema.infer

export const DeleteWebhookOutputSchema = type({})

export type DeleteWebhookOutput = typeof DeleteWebhookOutputSchema.infer

export const DeleteWebhookInputSchema = type({
  projectName: type(ProjectNameSchema).and(
    type('unknown').describe('The name of the CodeBuild project.'),
  ),
})

export type DeleteWebhookInput = typeof DeleteWebhookInputSchema.infer

export const CodeCoverageSchema = type({
  'id?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The identifier of the code coverage report.'),
  ),
  'reportARN?': type(NonEmptyStringSchema).and(type('unknown').describe('The ARN of the report.')),
  'filePath?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The path of the test report file.'),
  ),
  'lineCoveragePercentage?': type(PercentageSchema).and(
    type('unknown').describe('The percentage of lines that are covered by your tests.'),
  ),
  'linesCovered?': type(NonNegativeIntSchema).and(
    type('unknown').describe('The number of lines that are covered by your tests.'),
  ),
  'linesMissed?': type(NonNegativeIntSchema).and(
    type('unknown').describe('The number of lines that are not covered by your tests.'),
  ),
  'branchCoveragePercentage?': type(PercentageSchema).and(
    type('unknown').describe('The percentage of branches that are covered by your tests.'),
  ),
  'branchesCovered?': type(NonNegativeIntSchema).and(
    type('unknown').describe('The number of conditional branches that are covered by your tests.'),
  ),
  'branchesMissed?': type(NonNegativeIntSchema).and(
    type('unknown').describe(
      'The number of conditional branches that are not covered by your tests.',
    ),
  ),
  'expired?': type(TimestampSchema).and(
    type('unknown').describe('The date and time that the tests were run.'),
  ),
}).describe(
  '<p>Contains code coverage report information.</p> <p>Line coverage measures how many statements your tests cover. A statement is a single instruction, not including comments, conditionals, etc.</p> <p>Branch coverage determines if your tests cover every possible branch of a control structure, such as an <code>if</code> or <code>case</code> statement.</p>',
)

export type CodeCoverage = typeof CodeCoverageSchema.infer

export const CodeCoveragesSchema = type(CodeCoverageSchema).array()

export type CodeCoverages = typeof CodeCoveragesSchema.infer

export const DescribeCodeCoveragesOutputSchema = type({
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      'If there are more items to return, this contains a token that is passed to a subsequent call to <code>DescribeCodeCoverages</code> to retrieve the next set of items.',
    ),
  ),
  'codeCoverages?': type(CodeCoveragesSchema).and(
    type('unknown').describe(
      'An array of <code>CodeCoverage</code> objects that contain the results.',
    ),
  ),
})

export type DescribeCodeCoveragesOutput = typeof DescribeCodeCoveragesOutputSchema.infer

export const PageSizeSchema = type('number.integer >= 1 & number.integer <= 100')

export type PageSize = typeof PageSizeSchema.infer

export const SortOrderTypeSchema = type("'ASCENDING' | 'DESCENDING'")

export type SortOrderType = typeof SortOrderTypeSchema.infer

export const ReportCodeCoverageSortByTypeSchema = type("'LINE_COVERAGE_PERCENTAGE' | 'FILE_PATH'")

export type ReportCodeCoverageSortByType = typeof ReportCodeCoverageSortByTypeSchema.infer

export const DescribeCodeCoveragesInputSchema = type({
  reportArn: type(NonEmptyStringSchema).and(
    type('unknown').describe(' The ARN of the report for which test cases are returned. '),
  ),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The <code>nextToken</code> value returned from a previous call to <code>DescribeCodeCoverages</code>. This specifies the next item to return. To return the beginning of the list, exclude this parameter.',
    ),
  ),
  'maxResults?': type(PageSizeSchema).and(
    type('unknown').describe('The maximum number of results to return.'),
  ),
  'sortOrder?': type(SortOrderTypeSchema).and(
    type('unknown').describe(
      'Specifies if the results are sorted in ascending or descending order.',
    ),
  ),
  'sortBy?': type(ReportCodeCoverageSortByTypeSchema).and(
    type('unknown').describe(
      '<p>Specifies how the results are sorted. Possible values are:</p> <dl> <dt>FILE_PATH</dt> <dd> <p>The results are sorted by file path.</p> </dd> <dt>LINE_COVERAGE_PERCENTAGE</dt> <dd> <p>The results are sorted by the percentage of lines that are covered.</p> </dd> </dl>',
    ),
  ),
  'minLineCoveragePercentage?': type(PercentageSchema).and(
    type('unknown').describe('The minimum line coverage percentage to report.'),
  ),
  'maxLineCoveragePercentage?': type(PercentageSchema).and(
    type('unknown').describe('The maximum line coverage percentage to report.'),
  ),
})

export type DescribeCodeCoveragesInput = typeof DescribeCodeCoveragesInputSchema.infer

export const TestCaseSchema = type({
  'reportArn?': type(NonEmptyStringSchema).and(
    type('unknown').describe(' The ARN of the report to which the test case belongs. '),
  ),
  'testRawDataPath?': type(StringSchema).and(
    type('unknown').describe(' The path to the raw data file that contains the test result. '),
  ),
  'prefix?': type(StringSchema).and(
    type('unknown').describe(
      ' A string that is applied to a series of related test cases. CodeBuild generates the prefix. The prefix depends on the framework used to generate the tests. ',
    ),
  ),
  'name?': type(StringSchema).and(type('unknown').describe(' The name of the test case. ')),
  'status?': type(StringSchema).and(
    type('unknown').describe(
      ' The status returned by the test case after it was run. Valid statuses are <code>SUCCEEDED</code>, <code>FAILED</code>, <code>ERROR</code>, <code>SKIPPED</code>, and <code>UNKNOWN</code>. ',
    ),
  ),
  'durationInNanoSeconds?': type(WrapperLongSchema).and(
    type('unknown').describe(' The number of nanoseconds it took to run this test case. '),
  ),
  'message?': type(StringSchema).and(
    type('unknown').describe(
      ' A message associated with a test case. For example, an error message or stack trace. ',
    ),
  ),
  'expired?': type(TimestampSchema).and(
    type('unknown').describe(
      ' The date and time a test case expires. A test case expires 30 days after it is created. An expired test case is not available to view in CodeBuild. ',
    ),
  ),
}).describe(
  ' Information about a test case created using a framework such as NUnit or Cucumber. A test case might be a unit test or a configuration test. ',
)

export type TestCase = typeof TestCaseSchema.infer

export const TestCasesSchema = type(TestCaseSchema).array()

export type TestCases = typeof TestCasesSchema.infer

export const DescribeTestCasesOutputSchema = type({
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      ' During a previous call, the maximum number of items that can be returned is the value specified in <code>maxResults</code>. If there more items in the list, then a unique string called a <i>nextToken</i> is returned. To get the next batch of items in the list, call this operation again, adding the next token to the call. To get all of the items in the list, keep calling this operation with each subsequent next token that is returned, until no more next tokens are returned. ',
    ),
  ),
  'testCases?': type(TestCasesSchema).and(
    type('unknown').describe(' The returned list of test cases. '),
  ),
})

export type DescribeTestCasesOutput = typeof DescribeTestCasesOutputSchema.infer

export const TestCaseFilterSchema = type({
  'status?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The status used to filter test cases. A <code>TestCaseFilter</code> can have one status. Valid values are:</p> <ul> <li> <p> <code>SUCCEEDED</code> </p> </li> <li> <p> <code>FAILED</code> </p> </li> <li> <p> <code>ERROR</code> </p> </li> <li> <p> <code>SKIPPED</code> </p> </li> <li> <p> <code>UNKNOWN</code> </p> </li> </ul>',
    ),
  ),
  'keyword?': type(StringSchema).and(
    type('unknown').describe(
      'A keyword that is used to filter on the <code>name</code> or the <code>prefix</code> of the test cases. Only test cases where the keyword is a substring of the <code>name</code> or the <code>prefix</code> will be returned.',
    ),
  ),
}).describe(
  'A filter used to return specific types of test cases. In order to pass the filter, the report must meet all of the filter properties.',
)

export type TestCaseFilter = typeof TestCaseFilterSchema.infer

export const DescribeTestCasesInputSchema = type({
  reportArn: type(StringSchema).and(
    type('unknown').describe(' The ARN of the report for which test cases are returned. '),
  ),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      ' During a previous call, the maximum number of items that can be returned is the value specified in <code>maxResults</code>. If there more items in the list, then a unique string called a <i>nextToken</i> is returned. To get the next batch of items in the list, call this operation again, adding the next token to the call. To get all of the items in the list, keep calling this operation with each subsequent next token that is returned, until no more next tokens are returned. ',
    ),
  ),
  'maxResults?': type(PageSizeSchema).and(
    type('unknown').describe(
      ' The maximum number of paginated test cases returned per response. Use <code>nextToken</code> to iterate pages in the list of returned <code>TestCase</code> objects. The default value is 100. ',
    ),
  ),
  'filter?': type(TestCaseFilterSchema).and(
    type('unknown').describe(
      ' A <code>TestCaseFilter</code> object used to filter the returned reports. ',
    ),
  ),
})

export type DescribeTestCasesInput = typeof DescribeTestCasesInputSchema.infer

export const ReportGroupTrendStatsSchema = type({
  'average?': type(StringSchema).and(
    type('unknown').describe('Contains the average of all values analyzed.'),
  ),
  'max?': type(StringSchema).and(type('unknown').describe('Contains the maximum value analyzed.')),
  'min?': type(StringSchema).and(type('unknown').describe('Contains the minimum value analyzed.')),
}).describe(
  'Contains trend statistics for a set of reports. The actual values depend on the type of trend being collected. For more information, see .',
)

export type ReportGroupTrendStats = typeof ReportGroupTrendStatsSchema.infer

export const ReportWithRawDataSchema = type({
  'reportArn?': type(NonEmptyStringSchema).and(type('unknown').describe('The ARN of the report.')),
  'data?': type(StringSchema).and(
    type('unknown').describe('The value of the requested data field from the report.'),
  ),
}).describe('Contains the unmodified data for the report. For more information, see .')

export type ReportWithRawData = typeof ReportWithRawDataSchema.infer

export const ReportGroupTrendRawDataListSchema = type(ReportWithRawDataSchema).array()

export type ReportGroupTrendRawDataList = typeof ReportGroupTrendRawDataListSchema.infer

export const GetReportGroupTrendOutputSchema = type({
  'stats?': type(ReportGroupTrendStatsSchema).and(
    type('unknown').describe('Contains the accumulated trend data.'),
  ),
  'rawData?': type(ReportGroupTrendRawDataListSchema).and(
    type('unknown').describe('An array that contains the raw data for each report.'),
  ),
})

export type GetReportGroupTrendOutput = typeof GetReportGroupTrendOutputSchema.infer

export const ReportGroupTrendFieldTypeSchema = type(
  "'PASS_RATE' | 'DURATION' | 'TOTAL' | 'LINE_COVERAGE' | 'LINES_COVERED' | 'LINES_MISSED' | 'BRANCH_COVERAGE' | 'BRANCHES_COVERED' | 'BRANCHES_MISSED'",
)

export type ReportGroupTrendFieldType = typeof ReportGroupTrendFieldTypeSchema.infer

export const GetReportGroupTrendInputSchema = type({
  reportGroupArn: type(NonEmptyStringSchema).and(
    type('unknown').describe('The ARN of the report group that contains the reports to analyze.'),
  ),
  'numOfReports?': type(PageSizeSchema).and(
    type('unknown').describe(
      '<p>The number of reports to analyze. This operation always retrieves the most recent reports.</p> <p>If this parameter is omitted, the most recent 100 reports are analyzed.</p>',
    ),
  ),
  trendField: type(ReportGroupTrendFieldTypeSchema).and(
    type('unknown').describe(
      '<p>The test report value to accumulate. This must be one of the following values:</p> <dl> <dt>Test reports:</dt> <dd> <dl> <dt>DURATION</dt> <dd> <p>Accumulate the test run times for the specified reports.</p> </dd> <dt>PASS_RATE</dt> <dd> <p>Accumulate the percentage of tests that passed for the specified test reports.</p> </dd> <dt>TOTAL</dt> <dd> <p>Accumulate the total number of tests for the specified test reports.</p> </dd> </dl> </dd> </dl> <dl> <dt>Code coverage reports:</dt> <dd> <dl> <dt>BRANCH_COVERAGE</dt> <dd> <p>Accumulate the branch coverage percentages for the specified test reports.</p> </dd> <dt>BRANCHES_COVERED</dt> <dd> <p>Accumulate the branches covered values for the specified test reports.</p> </dd> <dt>BRANCHES_MISSED</dt> <dd> <p>Accumulate the branches missed values for the specified test reports.</p> </dd> <dt>LINE_COVERAGE</dt> <dd> <p>Accumulate the line coverage percentages for the specified test reports.</p> </dd> <dt>LINES_COVERED</dt> <dd> <p>Accumulate the lines covered values for the specified test reports.</p> </dd> <dt>LINES_MISSED</dt> <dd> <p>Accumulate the lines not covered values for the specified test reports.</p> </dd> </dl> </dd> </dl>',
    ),
  ),
})

export type GetReportGroupTrendInput = typeof GetReportGroupTrendInputSchema.infer

export const GetResourcePolicyOutputSchema = type({
  'policy?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      ' The resource policy for the resource identified by the input ARN parameter. ',
    ),
  ),
})

export type GetResourcePolicyOutput = typeof GetResourcePolicyOutputSchema.infer

export const GetResourcePolicyInputSchema = type({
  resourceArn: type(NonEmptyStringSchema).and(
    type('unknown').describe(
      ' The ARN of the resource that is associated with the resource policy. ',
    ),
  ),
})

export type GetResourcePolicyInput = typeof GetResourcePolicyInputSchema.infer

export const ImportSourceCredentialsOutputSchema = type({
  'arn?': type(NonEmptyStringSchema).and(
    type('unknown').describe(' The Amazon Resource Name (ARN) of the token. '),
  ),
})

export type ImportSourceCredentialsOutput = typeof ImportSourceCredentialsOutputSchema.infer

export const SensitiveNonEmptyStringSchema = type('string').narrow(
  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
)

export type SensitiveNonEmptyString = typeof SensitiveNonEmptyStringSchema.infer

export const ServerTypeSchema = type("'GITHUB' | 'BITBUCKET' | 'GITHUB_ENTERPRISE'")

export type ServerType = typeof ServerTypeSchema.infer

export const AuthTypeSchema = type("'OAUTH' | 'BASIC_AUTH' | 'PERSONAL_ACCESS_TOKEN'")

export type AuthType = typeof AuthTypeSchema.infer

export const ImportSourceCredentialsInputSchema = type({
  'username?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      ' The Bitbucket username when the <code>authType</code> is BASIC_AUTH. This parameter is not valid for other types of source providers or connections. ',
    ),
  ),
  token: type(SensitiveNonEmptyStringSchema).and(
    type('unknown').describe(
      ' For GitHub or GitHub Enterprise, this is the personal access token. For Bitbucket, this is the app password. ',
    ),
  ),
  serverType: type(ServerTypeSchema).and(
    type('unknown').describe(' The source provider used for this project. '),
  ),
  authType: type(AuthTypeSchema).and(
    type('unknown').describe(
      ' The type of authentication used to connect to a GitHub, GitHub Enterprise, or Bitbucket repository. An OAUTH connection is not supported by the API and must be created using the CodeBuild console. ',
    ),
  ),
  'shouldOverwrite?': type(WrapperBooleanSchema).and(
    type('unknown').describe(
      ' Set to <code>false</code> to prevent overwriting the repository source credentials. Set to <code>true</code> to overwrite the repository source credentials. The default value is <code>true</code>. ',
    ),
  ),
})

export type ImportSourceCredentialsInput = typeof ImportSourceCredentialsInputSchema.infer

export const InvalidateProjectCacheOutputSchema = type({})

export type InvalidateProjectCacheOutput = typeof InvalidateProjectCacheOutputSchema.infer

export const InvalidateProjectCacheInputSchema = type({
  projectName: type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The name of the CodeBuild build project that the cache is reset for.',
    ),
  ),
})

export type InvalidateProjectCacheInput = typeof InvalidateProjectCacheInputSchema.infer

export const ListBuildBatchesOutputSchema = type({
  'ids?': type(BuildBatchIdsSchema).and(
    type('unknown').describe('An array of strings that contains the batch build identifiers.'),
  ),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      'If there are more items to return, this contains a token that is passed to a subsequent call to <code>ListBuildBatches</code> to retrieve the next set of items.',
    ),
  ),
})

export type ListBuildBatchesOutput = typeof ListBuildBatchesOutputSchema.infer

export const BuildBatchFilterSchema = type({
  'status?': type(StatusTypeSchema).and(
    type('unknown').describe(
      'The status of the batch builds to retrieve. Only batch builds that have this status will be retrieved.',
    ),
  ),
}).describe('Specifies filters when retrieving batch builds.')

export type BuildBatchFilter = typeof BuildBatchFilterSchema.infer

export const ListBuildBatchesInputSchema = type({
  'filter?': type(BuildBatchFilterSchema).and(
    type('unknown').describe(
      'A <code>BuildBatchFilter</code> object that specifies the filters for the search.',
    ),
  ),
  'maxResults?': type(PageSizeSchema).and(
    type('unknown').describe('The maximum number of results to return.'),
  ),
  'sortOrder?': type(SortOrderTypeSchema).and(
    type('unknown').describe(
      '<p>Specifies the sort order of the returned items. Valid values include:</p> <ul> <li> <p> <code>ASCENDING</code>: List the batch build identifiers in ascending order by identifier.</p> </li> <li> <p> <code>DESCENDING</code>: List the batch build identifiers in descending order by identifier.</p> </li> </ul>',
    ),
  ),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The <code>nextToken</code> value returned from a previous call to <code>ListBuildBatches</code>. This specifies the next item to return. To return the beginning of the list, exclude this parameter.',
    ),
  ),
})

export type ListBuildBatchesInput = typeof ListBuildBatchesInputSchema.infer

export const ListBuildBatchesForProjectOutputSchema = type({
  'ids?': type(BuildBatchIdsSchema).and(
    type('unknown').describe('An array of strings that contains the batch build identifiers.'),
  ),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      'If there are more items to return, this contains a token that is passed to a subsequent call to <code>ListBuildBatchesForProject</code> to retrieve the next set of items.',
    ),
  ),
})

export type ListBuildBatchesForProjectOutput = typeof ListBuildBatchesForProjectOutputSchema.infer

export const ListBuildBatchesForProjectInputSchema = type({
  'projectName?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The name of the project.'),
  ),
  'filter?': type(BuildBatchFilterSchema).and(
    type('unknown').describe(
      'A <code>BuildBatchFilter</code> object that specifies the filters for the search.',
    ),
  ),
  'maxResults?': type(PageSizeSchema).and(
    type('unknown').describe('The maximum number of results to return.'),
  ),
  'sortOrder?': type(SortOrderTypeSchema).and(
    type('unknown').describe(
      '<p>Specifies the sort order of the returned items. Valid values include:</p> <ul> <li> <p> <code>ASCENDING</code>: List the batch build identifiers in ascending order by identifier.</p> </li> <li> <p> <code>DESCENDING</code>: List the batch build identifiers in descending order by identifier.</p> </li> </ul>',
    ),
  ),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The <code>nextToken</code> value returned from a previous call to <code>ListBuildBatchesForProject</code>. This specifies the next item to return. To return the beginning of the list, exclude this parameter.',
    ),
  ),
})

export type ListBuildBatchesForProjectInput = typeof ListBuildBatchesForProjectInputSchema.infer

export const ListBuildsOutputSchema = type({
  'ids?': type(BuildIdsSchema).and(
    type('unknown').describe(
      'A list of build IDs, with each build ID representing a single build.',
    ),
  ),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      'If there are more than 100 items in the list, only the first 100 items are returned, along with a unique string called a <i>nextToken</i>. To get the next batch of items in the list, call this operation again, adding the next token to the call.',
    ),
  ),
})

export type ListBuildsOutput = typeof ListBuildsOutputSchema.infer

export const ListBuildsInputSchema = type({
  'sortOrder?': type(SortOrderTypeSchema).and(
    type('unknown').describe(
      '<p>The order to list build IDs. Valid values include:</p> <ul> <li> <p> <code>ASCENDING</code>: List the build IDs in ascending order by build ID.</p> </li> <li> <p> <code>DESCENDING</code>: List the build IDs in descending order by build ID.</p> </li> </ul>',
    ),
  ),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      'During a previous call, if there are more than 100 items in the list, only the first 100 items are returned, along with a unique string called a <i>nextToken</i>. To get the next batch of items in the list, call this operation again, adding the next token to the call. To get all of the items in the list, keep calling this operation with each subsequent next token that is returned, until no more next tokens are returned.',
    ),
  ),
})

export type ListBuildsInput = typeof ListBuildsInputSchema.infer

export const ListBuildsForProjectOutputSchema = type({
  'ids?': type(BuildIdsSchema).and(
    type('unknown').describe(
      'A list of build identifiers for the specified build project, with each build ID representing a single build.',
    ),
  ),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      'If there are more than 100 items in the list, only the first 100 items are returned, along with a unique string called a <i>nextToken</i>. To get the next batch of items in the list, call this operation again, adding the next token to the call.',
    ),
  ),
})

export type ListBuildsForProjectOutput = typeof ListBuildsForProjectOutputSchema.infer

export const ListBuildsForProjectInputSchema = type({
  projectName: type(NonEmptyStringSchema).and(
    type('unknown').describe('The name of the CodeBuild project.'),
  ),
  'sortOrder?': type(SortOrderTypeSchema).and(
    type('unknown').describe(
      '<p>The order to sort the results in. The results are sorted by build number, not the build identifier. If this is not specified, the results are sorted in descending order.</p> <p>Valid values include:</p> <ul> <li> <p> <code>ASCENDING</code>: List the build identifiers in ascending order, by build number.</p> </li> <li> <p> <code>DESCENDING</code>: List the build identifiers in descending order, by build number.</p> </li> </ul> <p>If the project has more than 100 builds, setting the sort order will result in an error. </p>',
    ),
  ),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      'During a previous call, if there are more than 100 items in the list, only the first 100 items are returned, along with a unique string called a <i>nextToken</i>. To get the next batch of items in the list, call this operation again, adding the next token to the call. To get all of the items in the list, keep calling this operation with each subsequent next token that is returned, until no more next tokens are returned.',
    ),
  ),
})

export type ListBuildsForProjectInput = typeof ListBuildsForProjectInputSchema.infer

export const PlatformTypeSchema = type("'DEBIAN' | 'AMAZON_LINUX' | 'UBUNTU' | 'WINDOWS_SERVER'")

export type PlatformType = typeof PlatformTypeSchema.infer

export const LanguageTypeSchema = type(
  "'JAVA' | 'PYTHON' | 'NODE_JS' | 'RUBY' | 'GOLANG' | 'DOCKER' | 'ANDROID' | 'DOTNET' | 'BASE' | 'PHP'",
)

export type LanguageType = typeof LanguageTypeSchema.infer

export const ImageVersionsSchema = type(StringSchema).array()

export type ImageVersions = typeof ImageVersionsSchema.infer

export const EnvironmentImageSchema = type({
  'name?': type(StringSchema).and(type('unknown').describe('The name of the Docker image.')),
  'description?': type(StringSchema).and(
    type('unknown').describe('The description of the Docker image.'),
  ),
  'versions?': type(ImageVersionsSchema).and(
    type('unknown').describe('A list of environment image versions.'),
  ),
}).describe('Information about a Docker image that is managed by CodeBuild.')

export type EnvironmentImage = typeof EnvironmentImageSchema.infer

export const EnvironmentImagesSchema = type(EnvironmentImageSchema).array()

export type EnvironmentImages = typeof EnvironmentImagesSchema.infer

export const EnvironmentLanguageSchema = type({
  'language?': type(LanguageTypeSchema).and(
    type('unknown').describe('The programming language for the Docker images.'),
  ),
  'images?': type(EnvironmentImagesSchema).and(
    type('unknown').describe(
      'The list of Docker images that are related by the specified programming language.',
    ),
  ),
}).describe(
  'A set of Docker images that are related by programming language and are managed by CodeBuild.',
)

export type EnvironmentLanguage = typeof EnvironmentLanguageSchema.infer

export const EnvironmentLanguagesSchema = type(EnvironmentLanguageSchema).array()

export type EnvironmentLanguages = typeof EnvironmentLanguagesSchema.infer

export const EnvironmentPlatformSchema = type({
  'platform?': type(PlatformTypeSchema).and(type('unknown').describe("The platform's name.")),
  'languages?': type(EnvironmentLanguagesSchema).and(
    type('unknown').describe(
      'The list of programming languages that are available for the specified platform.',
    ),
  ),
}).describe('A set of Docker images that are related by platform and are managed by CodeBuild.')

export type EnvironmentPlatform = typeof EnvironmentPlatformSchema.infer

export const EnvironmentPlatformsSchema = type(EnvironmentPlatformSchema).array()

export type EnvironmentPlatforms = typeof EnvironmentPlatformsSchema.infer

export const ListCuratedEnvironmentImagesOutputSchema = type({
  'platforms?': type(EnvironmentPlatformsSchema).and(
    type('unknown').describe(
      'Information about supported platforms for Docker images that are managed by CodeBuild.',
    ),
  ),
})

export type ListCuratedEnvironmentImagesOutput =
  typeof ListCuratedEnvironmentImagesOutputSchema.infer

export const ListCuratedEnvironmentImagesInputSchema = type({})

export type ListCuratedEnvironmentImagesInput = typeof ListCuratedEnvironmentImagesInputSchema.infer

export const ListProjectsOutputSchema = type({
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      'If there are more than 100 items in the list, only the first 100 items are returned, along with a unique string called a <i>nextToken</i>. To get the next batch of items in the list, call this operation again, adding the next token to the call.',
    ),
  ),
  'projects?': type(ProjectNamesSchema).and(
    type('unknown').describe(
      'The list of build project names, with each build project name representing a single build project.',
    ),
  ),
})

export type ListProjectsOutput = typeof ListProjectsOutputSchema.infer

export const ProjectSortByTypeSchema = type("'NAME' | 'CREATED_TIME' | 'LAST_MODIFIED_TIME'")

export type ProjectSortByType = typeof ProjectSortByTypeSchema.infer

export const ListProjectsInputSchema = type({
  'sortBy?': type(ProjectSortByTypeSchema).and(
    type('unknown').describe(
      "<p>The criterion to be used to list build project names. Valid values include:</p> <ul> <li> <p> <code>CREATED_TIME</code>: List based on when each build project was created.</p> </li> <li> <p> <code>LAST_MODIFIED_TIME</code>: List based on when information about each build project was last changed.</p> </li> <li> <p> <code>NAME</code>: List based on each build project's name.</p> </li> </ul> <p>Use <code>sortOrder</code> to specify in what order to list the build project names based on the preceding criteria.</p>",
    ),
  ),
  'sortOrder?': type(SortOrderTypeSchema).and(
    type('unknown').describe(
      '<p>The order in which to list build projects. Valid values include:</p> <ul> <li> <p> <code>ASCENDING</code>: List in ascending order.</p> </li> <li> <p> <code>DESCENDING</code>: List in descending order.</p> </li> </ul> <p>Use <code>sortBy</code> to specify the criterion to be used to list build project names.</p>',
    ),
  ),
  'nextToken?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'During a previous call, if there are more than 100 items in the list, only the first 100 items are returned, along with a unique string called a <i>nextToken</i>. To get the next batch of items in the list, call this operation again, adding the next token to the call. To get all of the items in the list, keep calling this operation with each subsequent next token that is returned, until no more next tokens are returned.',
    ),
  ),
})

export type ListProjectsInput = typeof ListProjectsInputSchema.infer

export const ListReportGroupsOutputSchema = type({
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      ' During a previous call, the maximum number of items that can be returned is the value specified in <code>maxResults</code>. If there more items in the list, then a unique string called a <i>nextToken</i> is returned. To get the next batch of items in the list, call this operation again, adding the next token to the call. To get all of the items in the list, keep calling this operation with each subsequent next token that is returned, until no more next tokens are returned. ',
    ),
  ),
  'reportGroups?': type(ReportGroupArnsSchema).and(
    type('unknown').describe(
      ' The list of ARNs for the report groups in the current Amazon Web Services account. ',
    ),
  ),
})

export type ListReportGroupsOutput = typeof ListReportGroupsOutputSchema.infer

export const ReportGroupSortByTypeSchema = type("'NAME' | 'CREATED_TIME' | 'LAST_MODIFIED_TIME'")

export type ReportGroupSortByType = typeof ReportGroupSortByTypeSchema.infer

export const ListReportGroupsInputSchema = type({
  'sortOrder?': type(SortOrderTypeSchema).and(
    type('unknown').describe(
      ' Used to specify the order to sort the list of returned report groups. Valid values are <code>ASCENDING</code> and <code>DESCENDING</code>. ',
    ),
  ),
  'sortBy?': type(ReportGroupSortByTypeSchema).and(
    type('unknown').describe(
      "<p> The criterion to be used to list build report groups. Valid values include: </p> <ul> <li> <p> <code>CREATED_TIME</code>: List based on when each report group was created.</p> </li> <li> <p> <code>LAST_MODIFIED_TIME</code>: List based on when each report group was last changed.</p> </li> <li> <p> <code>NAME</code>: List based on each report group's name.</p> </li> </ul>",
    ),
  ),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      ' During a previous call, the maximum number of items that can be returned is the value specified in <code>maxResults</code>. If there more items in the list, then a unique string called a <i>nextToken</i> is returned. To get the next batch of items in the list, call this operation again, adding the next token to the call. To get all of the items in the list, keep calling this operation with each subsequent next token that is returned, until no more next tokens are returned. ',
    ),
  ),
  'maxResults?': type(PageSizeSchema).and(
    type('unknown').describe(
      ' The maximum number of paginated report groups returned per response. Use <code>nextToken</code> to iterate pages in the list of returned <code>ReportGroup</code> objects. The default value is 100. ',
    ),
  ),
})

export type ListReportGroupsInput = typeof ListReportGroupsInputSchema.infer

export const ListReportsOutputSchema = type({
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      ' During a previous call, the maximum number of items that can be returned is the value specified in <code>maxResults</code>. If there more items in the list, then a unique string called a <i>nextToken</i> is returned. To get the next batch of items in the list, call this operation again, adding the next token to the call. To get all of the items in the list, keep calling this operation with each subsequent next token that is returned, until no more next tokens are returned. ',
    ),
  ),
  'reports?': type(ReportArnsSchema).and(
    type('unknown').describe(
      ' The list of returned ARNs for the reports in the current Amazon Web Services account. ',
    ),
  ),
})

export type ListReportsOutput = typeof ListReportsOutputSchema.infer

export const ReportFilterSchema = type({
  'status?': type(ReportStatusTypeSchema).and(
    type('unknown').describe(
      ' The status used to filter reports. You can filter using one status only. ',
    ),
  ),
}).describe(
  ' A filter used to return reports with the status specified by the input <code>status</code> parameter. ',
)

export type ReportFilter = typeof ReportFilterSchema.infer

export const ListReportsInputSchema = type({
  'sortOrder?': type(SortOrderTypeSchema).and(
    type('unknown').describe(
      '<p> Specifies the sort order for the list of returned reports. Valid values are: </p> <ul> <li> <p> <code>ASCENDING</code>: return reports in chronological order based on their creation date. </p> </li> <li> <p> <code>DESCENDING</code>: return reports in the reverse chronological order based on their creation date. </p> </li> </ul>',
    ),
  ),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      ' During a previous call, the maximum number of items that can be returned is the value specified in <code>maxResults</code>. If there more items in the list, then a unique string called a <i>nextToken</i> is returned. To get the next batch of items in the list, call this operation again, adding the next token to the call. To get all of the items in the list, keep calling this operation with each subsequent next token that is returned, until no more next tokens are returned. ',
    ),
  ),
  'maxResults?': type(PageSizeSchema).and(
    type('unknown').describe(
      ' The maximum number of paginated reports returned per response. Use <code>nextToken</code> to iterate pages in the list of returned <code>Report</code> objects. The default value is 100. ',
    ),
  ),
  'filter?': type(ReportFilterSchema).and(
    type('unknown').describe(
      ' A <code>ReportFilter</code> object used to filter the returned reports. ',
    ),
  ),
})

export type ListReportsInput = typeof ListReportsInputSchema.infer

export const ListReportsForReportGroupOutputSchema = type({
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      ' During a previous call, the maximum number of items that can be returned is the value specified in <code>maxResults</code>. If there more items in the list, then a unique string called a <i>nextToken</i> is returned. To get the next batch of items in the list, call this operation again, adding the next token to the call. To get all of the items in the list, keep calling this operation with each subsequent next token that is returned, until no more next tokens are returned. ',
    ),
  ),
  'reports?': type(ReportArnsSchema).and(type('unknown').describe(' The list of report ARNs. ')),
})

export type ListReportsForReportGroupOutput = typeof ListReportsForReportGroupOutputSchema.infer

export const ListReportsForReportGroupInputSchema = type({
  reportGroupArn: type(StringSchema).and(
    type('unknown').describe(
      ' The ARN of the report group for which you want to return report ARNs. ',
    ),
  ),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      ' During a previous call, the maximum number of items that can be returned is the value specified in <code>maxResults</code>. If there more items in the list, then a unique string called a <i>nextToken</i> is returned. To get the next batch of items in the list, call this operation again, adding the next token to the call. To get all of the items in the list, keep calling this operation with each subsequent next token that is returned, until no more next tokens are returned. ',
    ),
  ),
  'sortOrder?': type(SortOrderTypeSchema).and(
    type('unknown').describe(
      ' Use to specify whether the results are returned in ascending or descending order. ',
    ),
  ),
  'maxResults?': type(PageSizeSchema).and(
    type('unknown').describe(
      ' The maximum number of paginated reports in this report group returned per response. Use <code>nextToken</code> to iterate pages in the list of returned <code>Report</code> objects. The default value is 100. ',
    ),
  ),
  'filter?': type(ReportFilterSchema).and(
    type('unknown').describe(
      ' A <code>ReportFilter</code> object used to filter the returned reports. ',
    ),
  ),
})

export type ListReportsForReportGroupInput = typeof ListReportsForReportGroupInputSchema.infer

export const ProjectArnsSchema = type(type(NonEmptyStringSchema).array()).and(
  type('1 <= unknown[] <= 100'),
)

export type ProjectArns = typeof ProjectArnsSchema.infer

export const ListSharedProjectsOutputSchema = type({
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      ' During a previous call, the maximum number of items that can be returned is the value specified in <code>maxResults</code>. If there more items in the list, then a unique string called a <i>nextToken</i> is returned. To get the next batch of items in the list, call this operation again, adding the next token to the call. To get all of the items in the list, keep calling this operation with each subsequent next token that is returned, until no more next tokens are returned. ',
    ),
  ),
  'projects?': type(ProjectArnsSchema).and(
    type('unknown').describe(
      ' The list of ARNs for the build projects shared with the current Amazon Web Services account or user. ',
    ),
  ),
})

export type ListSharedProjectsOutput = typeof ListSharedProjectsOutputSchema.infer

export const SharedResourceSortByTypeSchema = type("'ARN' | 'MODIFIED_TIME'")

export type SharedResourceSortByType = typeof SharedResourceSortByTypeSchema.infer

export const ListSharedProjectsInputSchema = type({
  'sortBy?': type(SharedResourceSortByTypeSchema).and(
    type('unknown').describe(
      '<p> The criterion to be used to list build projects shared with the current Amazon Web Services account or user. Valid values include: </p> <ul> <li> <p> <code>ARN</code>: List based on the ARN. </p> </li> <li> <p> <code>MODIFIED_TIME</code>: List based on when information about the shared project was last changed. </p> </li> </ul>',
    ),
  ),
  'sortOrder?': type(SortOrderTypeSchema).and(
    type('unknown').describe(
      '<p>The order in which to list shared build projects. Valid values include:</p> <ul> <li> <p> <code>ASCENDING</code>: List in ascending order.</p> </li> <li> <p> <code>DESCENDING</code>: List in descending order.</p> </li> </ul>',
    ),
  ),
  'maxResults?': type(PageSizeSchema).and(
    type('unknown').describe(
      ' The maximum number of paginated shared build projects returned per response. Use <code>nextToken</code> to iterate pages in the list of returned <code>Project</code> objects. The default value is 100. ',
    ),
  ),
  'nextToken?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      ' During a previous call, the maximum number of items that can be returned is the value specified in <code>maxResults</code>. If there more items in the list, then a unique string called a <i>nextToken</i> is returned. To get the next batch of items in the list, call this operation again, adding the next token to the call. To get all of the items in the list, keep calling this operation with each subsequent next token that is returned, until no more next tokens are returned. ',
    ),
  ),
})

export type ListSharedProjectsInput = typeof ListSharedProjectsInputSchema.infer

export const ListSharedReportGroupsOutputSchema = type({
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      ' During a previous call, the maximum number of items that can be returned is the value specified in <code>maxResults</code>. If there more items in the list, then a unique string called a <i>nextToken</i> is returned. To get the next batch of items in the list, call this operation again, adding the next token to the call. To get all of the items in the list, keep calling this operation with each subsequent next token that is returned, until no more next tokens are returned. ',
    ),
  ),
  'reportGroups?': type(ReportGroupArnsSchema).and(
    type('unknown').describe(
      ' The list of ARNs for the report groups shared with the current Amazon Web Services account or user. ',
    ),
  ),
})

export type ListSharedReportGroupsOutput = typeof ListSharedReportGroupsOutputSchema.infer

export const ListSharedReportGroupsInputSchema = type({
  'sortOrder?': type(SortOrderTypeSchema).and(
    type('unknown').describe(
      '<p>The order in which to list shared report groups. Valid values include:</p> <ul> <li> <p> <code>ASCENDING</code>: List in ascending order.</p> </li> <li> <p> <code>DESCENDING</code>: List in descending order.</p> </li> </ul>',
    ),
  ),
  'sortBy?': type(SharedResourceSortByTypeSchema).and(
    type('unknown').describe(
      '<p> The criterion to be used to list report groups shared with the current Amazon Web Services account or user. Valid values include: </p> <ul> <li> <p> <code>ARN</code>: List based on the ARN. </p> </li> <li> <p> <code>MODIFIED_TIME</code>: List based on when information about the shared report group was last changed. </p> </li> </ul>',
    ),
  ),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      ' During a previous call, the maximum number of items that can be returned is the value specified in <code>maxResults</code>. If there more items in the list, then a unique string called a <i>nextToken</i> is returned. To get the next batch of items in the list, call this operation again, adding the next token to the call. To get all of the items in the list, keep calling this operation with each subsequent next token that is returned, until no more next tokens are returned. ',
    ),
  ),
  'maxResults?': type(PageSizeSchema).and(
    type('unknown').describe(
      ' The maximum number of paginated shared report groups per response. Use <code>nextToken</code> to iterate pages in the list of returned <code>ReportGroup</code> objects. The default value is 100. ',
    ),
  ),
})

export type ListSharedReportGroupsInput = typeof ListSharedReportGroupsInputSchema.infer

export const SourceCredentialsInfoSchema = type({
  'arn?': type(NonEmptyStringSchema).and(
    type('unknown').describe(' The Amazon Resource Name (ARN) of the token. '),
  ),
  'serverType?': type(ServerTypeSchema).and(
    type('unknown').describe(
      ' The type of source provider. The valid options are GITHUB, GITHUB_ENTERPRISE, or BITBUCKET. ',
    ),
  ),
  'authType?': type(AuthTypeSchema).and(
    type('unknown').describe(
      ' The type of authentication used by the credentials. Valid options are OAUTH, BASIC_AUTH, or PERSONAL_ACCESS_TOKEN. ',
    ),
  ),
}).describe(
  ' Information about the credentials for a GitHub, GitHub Enterprise, or Bitbucket repository. ',
)

export type SourceCredentialsInfo = typeof SourceCredentialsInfoSchema.infer

export const SourceCredentialsInfosSchema = type(SourceCredentialsInfoSchema).array()

export type SourceCredentialsInfos = typeof SourceCredentialsInfosSchema.infer

export const ListSourceCredentialsOutputSchema = type({
  'sourceCredentialsInfos?': type(SourceCredentialsInfosSchema).and(
    type('unknown').describe(
      ' A list of <code>SourceCredentialsInfo</code> objects. Each <code>SourceCredentialsInfo</code> object includes the authentication type, token ARN, and type of source provider for one set of credentials. ',
    ),
  ),
})

export type ListSourceCredentialsOutput = typeof ListSourceCredentialsOutputSchema.infer

export const ListSourceCredentialsInputSchema = type({})

export type ListSourceCredentialsInput = typeof ListSourceCredentialsInputSchema.infer

export const PutResourcePolicyOutputSchema = type({
  'resourceArn?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      ' The ARN of the <code>Project</code> or <code>ReportGroup</code> resource that is associated with a resource policy. ',
    ),
  ),
})

export type PutResourcePolicyOutput = typeof PutResourcePolicyOutputSchema.infer

export const PutResourcePolicyInputSchema = type({
  policy: type(NonEmptyStringSchema).and(
    type('unknown').describe(
      ' A JSON-formatted resource policy. For more information, see <a href="https://docs.aws.amazon.com/codebuild/latest/userguide/project-sharing.html#project-sharing-share">Sharing a Project</a> and <a href="https://docs.aws.amazon.com/codebuild/latest/userguide/report-groups-sharing.html#report-groups-sharing-share">Sharing a Report Group</a> in the <i>CodeBuild User Guide</i>. ',
    ),
  ),
  resourceArn: type(NonEmptyStringSchema).and(
    type('unknown').describe(
      ' The ARN of the <code>Project</code> or <code>ReportGroup</code> resource you want to associate with a resource policy. ',
    ),
  ),
})

export type PutResourcePolicyInput = typeof PutResourcePolicyInputSchema.infer

export const RetryBuildOutputSchema = type({ 'build?': BuildSchema })

export type RetryBuildOutput = typeof RetryBuildOutputSchema.infer

export const RetryBuildInputSchema = type({
  'id?': type(NonEmptyStringSchema).and(
    type('unknown').describe('Specifies the identifier of the build to restart.'),
  ),
})

export type RetryBuildInput = typeof RetryBuildInputSchema.infer

export const RetryBuildBatchOutputSchema = type({ 'buildBatch?': BuildBatchSchema })

export type RetryBuildBatchOutput = typeof RetryBuildBatchOutputSchema.infer

export const RetryBuildBatchTypeSchema = type("'RETRY_ALL_BUILDS' | 'RETRY_FAILED_BUILDS'")

export type RetryBuildBatchType = typeof RetryBuildBatchTypeSchema.infer

export const RetryBuildBatchInputSchema = type({
  'id?': type(NonEmptyStringSchema).and(
    type('unknown').describe('Specifies the identifier of the batch build to restart.'),
  ),
  'retryType?': type(RetryBuildBatchTypeSchema).and(
    type('unknown').describe('Specifies the type of retry to perform.'),
  ),
})

export type RetryBuildBatchInput = typeof RetryBuildBatchInputSchema.infer

export const StartBuildOutputSchema = type({
  'build?': type(BuildSchema).and(
    type('unknown').describe('Information about the build to be run.'),
  ),
})

export type StartBuildOutput = typeof StartBuildOutputSchema.infer

export const StartBuildInputSchema = type({
  projectName: type(NonEmptyStringSchema).and(
    type('unknown').describe('The name of the CodeBuild build project to start running a build.'),
  ),
  'secondarySourcesOverride?': type(ProjectSourcesSchema).and(
    type('unknown').describe(' An array of <code>ProjectSource</code> objects. '),
  ),
  'secondarySourcesVersionOverride?': type(ProjectSecondarySourceVersionsSchema).and(
    type('unknown').describe(
      " An array of <code>ProjectSourceVersion</code> objects that specify one or more versions of the project's secondary sources to be used for this build only. ",
    ),
  ),
  'sourceVersion?': type(StringSchema).and(
    type('unknown').describe(
      "<p>The version of the build input to be built, for this build only. If not specified, the latest version is used. If specified, the contents depends on the source provider:</p> <dl> <dt>CodeCommit</dt> <dd> <p>The commit ID, branch, or Git tag to use.</p> </dd> <dt>GitHub</dt> <dd> <p>The commit ID, pull request ID, branch name, or tag name that corresponds to the version of the source code you want to build. If a pull request ID is specified, it must use the format <code>pr/pull-request-ID</code> (for example <code>pr/25</code>). If a branch name is specified, the branch's HEAD commit ID is used. If not specified, the default branch's HEAD commit ID is used.</p> </dd> <dt>Bitbucket</dt> <dd> <p>The commit ID, branch name, or tag name that corresponds to the version of the source code you want to build. If a branch name is specified, the branch's HEAD commit ID is used. If not specified, the default branch's HEAD commit ID is used.</p> </dd> <dt>Amazon S3</dt> <dd> <p>The version ID of the object that represents the build input ZIP file to use.</p> </dd> </dl> <p>If <code>sourceVersion</code> is specified at the project level, then this <code>sourceVersion</code> (at the build level) takes precedence. </p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/codebuild/latest/userguide/sample-source-version.html\">Source Version Sample with CodeBuild</a> in the <i>CodeBuild User Guide</i>. </p>",
    ),
  ),
  'artifactsOverride?': type(ProjectArtifactsSchema).and(
    type('unknown').describe(
      'Build output artifact settings that override, for this build only, the latest ones already defined in the build project.',
    ),
  ),
  'secondaryArtifactsOverride?': type(ProjectArtifactsListSchema).and(
    type('unknown').describe(' An array of <code>ProjectArtifacts</code> objects. '),
  ),
  'environmentVariablesOverride?': type(EnvironmentVariablesSchema).and(
    type('unknown').describe(
      'A set of environment variables that overrides, for this build only, the latest ones already defined in the build project.',
    ),
  ),
  'sourceTypeOverride?': type(SourceTypeSchema).and(
    type('unknown').describe(
      'A source input type, for this build, that overrides the source input defined in the build project.',
    ),
  ),
  'sourceLocationOverride?': type(StringSchema).and(
    type('unknown').describe(
      'A location that overrides, for this build, the source location for the one defined in the build project.',
    ),
  ),
  'sourceAuthOverride?': type(SourceAuthSchema).and(
    type('unknown').describe(
      "An authorization type for this build that overrides the one defined in the build project. This override applies only if the build project's source is BitBucket or GitHub.",
    ),
  ),
  'gitCloneDepthOverride?': type(GitCloneDepthSchema).and(
    type('unknown').describe(
      'The user-defined depth of history, with a minimum value of 0, that overrides, for this build only, any previous depth of history defined in the build project.',
    ),
  ),
  'gitSubmodulesConfigOverride?': type(GitSubmodulesConfigSchema).and(
    type('unknown').describe(
      ' Information about the Git submodules configuration for this build of an CodeBuild build project. ',
    ),
  ),
  'buildspecOverride?': type(StringSchema).and(
    type('unknown').describe(
      '<p>A buildspec file declaration that overrides, for this build only, the latest one already defined in the build project.</p> <p> If this value is set, it can be either an inline buildspec definition, the path to an alternate buildspec file relative to the value of the built-in <code>CODEBUILD_SRC_DIR</code> environment variable, or the path to an S3 bucket. The bucket must be in the same Amazon Web Services Region as the build project. Specify the buildspec file using its ARN (for example, <code>arn:aws:s3:::my-codebuild-sample2/buildspec.yml</code>). If this value is not provided or is set to an empty string, the source code must contain a buildspec file in its root directory. For more information, see <a href="https://docs.aws.amazon.com/codebuild/latest/userguide/build-spec-ref.html#build-spec-ref-name-storage">Buildspec File Name and Storage Location</a>. </p>',
    ),
  ),
  'insecureSslOverride?': type(WrapperBooleanSchema).and(
    type('unknown').describe(
      "Enable this flag to override the insecure SSL setting that is specified in the build project. The insecure SSL setting determines whether to ignore SSL warnings while connecting to the project source code. This override applies only if the build's source is GitHub Enterprise.",
    ),
  ),
  'reportBuildStatusOverride?': type(WrapperBooleanSchema).and(
    type('unknown').describe(
      '<p> Set to true to report to your source provider the status of a build\'s start and completion. If you use this option with a source provider other than GitHub, GitHub Enterprise, or Bitbucket, an <code>invalidInputException</code> is thrown. </p> <p>To be able to report the build status to the source provider, the user associated with the source provider must have write access to the repo. If the user does not have write access, the build status cannot be updated. For more information, see <a href="https://docs.aws.amazon.com/codebuild/latest/userguide/access-tokens.html">Source provider access</a> in the <i>CodeBuild User Guide</i>.</p> <note> <p> The status of a build triggered by a webhook is always reported to your source provider. </p> </note>',
    ),
  ),
  'buildStatusConfigOverride?': type(BuildStatusConfigSchema).and(
    type('unknown').describe(
      'Contains information that defines how the build project reports the build status to the source provider. This option is only used when the source provider is <code>GITHUB</code>, <code>GITHUB_ENTERPRISE</code>, or <code>BITBUCKET</code>.',
    ),
  ),
  'environmentTypeOverride?': type(EnvironmentTypeSchema).and(
    type('unknown').describe(
      'A container type for this build that overrides the one specified in the build project.',
    ),
  ),
  'imageOverride?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The name of an image for this build that overrides the one specified in the build project.',
    ),
  ),
  'computeTypeOverride?': type(ComputeTypeSchema).and(
    type('unknown').describe(
      'The name of a compute type for this build that overrides the one specified in the build project.',
    ),
  ),
  'certificateOverride?': type(StringSchema).and(
    type('unknown').describe(
      'The name of a certificate for this build that overrides the one specified in the build project.',
    ),
  ),
  'cacheOverride?': type(ProjectCacheSchema).and(
    type('unknown').describe(
      'A ProjectCache object specified for this build that overrides the one defined in the build project.',
    ),
  ),
  'serviceRoleOverride?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The name of a service role for this build that overrides the one specified in the build project.',
    ),
  ),
  'privilegedModeOverride?': type(WrapperBooleanSchema).and(
    type('unknown').describe('Enable this flag to override privileged mode in the build project.'),
  ),
  'timeoutInMinutesOverride?': type(TimeOutSchema).and(
    type('unknown').describe(
      'The number of build timeout minutes, from 5 to 480 (8 hours), that overrides, for this build only, the latest setting already defined in the build project.',
    ),
  ),
  'queuedTimeoutInMinutesOverride?': type(TimeOutSchema).and(
    type('unknown').describe(
      ' The number of minutes a build is allowed to be queued before it times out. ',
    ),
  ),
  'encryptionKeyOverride?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      "<p>The Key Management Service customer master key (CMK) that overrides the one specified in the build project. The CMK key encrypts the build output artifacts.</p> <note> <p> You can use a cross-account KMS key to encrypt the build output artifacts if your service role has permission to that key. </p> </note> <p>You can specify either the Amazon Resource Name (ARN) of the CMK or, if available, the CMK's alias (using the format <code>alias/&lt;alias-name&gt;</code>).</p>",
    ),
  ),
  'logsConfigOverride?': type(LogsConfigSchema).and(
    type('unknown').describe(
      ' Log settings for this build that override the log settings defined in the build project. ',
    ),
  ),
  'registryCredentialOverride?': type(RegistryCredentialSchema).and(
    type('unknown').describe(' The credentials for access to a private registry. '),
  ),
  'imagePullCredentialsTypeOverride?': type(ImagePullCredentialsTypeSchema).and(
    type('unknown').describe(
      "<p>The type of credentials CodeBuild uses to pull images in your build. There are two valid values: </p> <dl> <dt>CODEBUILD</dt> <dd> <p>Specifies that CodeBuild uses its own credentials. This requires that you modify your ECR repository policy to trust CodeBuild's service principal.</p> </dd> <dt>SERVICE_ROLE</dt> <dd> <p>Specifies that CodeBuild uses your build project's service role. </p> </dd> </dl> <p>When using a cross-account or private registry image, you must use <code>SERVICE_ROLE</code> credentials. When using an CodeBuild curated image, you must use <code>CODEBUILD</code> credentials. </p>",
    ),
  ),
  'debugSessionEnabled?': type(WrapperBooleanSchema).and(
    type('unknown').describe(
      'Specifies if session debugging is enabled for this build. For more information, see <a href="https://docs.aws.amazon.com/codebuild/latest/userguide/session-manager.html">Viewing a running build in Session Manager</a>.',
    ),
  ),
})

export type StartBuildInput = typeof StartBuildInputSchema.infer

export const StartBuildBatchOutputSchema = type({
  'buildBatch?': type(BuildBatchSchema).and(
    type('unknown').describe(
      'A <code>BuildBatch</code> object that contains information about the batch build.',
    ),
  ),
})

export type StartBuildBatchOutput = typeof StartBuildBatchOutputSchema.infer

export const StartBuildBatchInputSchema = type({
  projectName: type(NonEmptyStringSchema).and(type('unknown').describe('The name of the project.')),
  'secondarySourcesOverride?': type(ProjectSourcesSchema).and(
    type('unknown').describe(
      'An array of <code>ProjectSource</code> objects that override the secondary sources defined in the batch build project.',
    ),
  ),
  'secondarySourcesVersionOverride?': type(ProjectSecondarySourceVersionsSchema).and(
    type('unknown').describe(
      'An array of <code>ProjectSourceVersion</code> objects that override the secondary source versions in the batch build project.',
    ),
  ),
  'sourceVersion?': type(StringSchema).and(
    type('unknown').describe(
      "<p>The version of the batch build input to be built, for this build only. If not specified, the latest version is used. If specified, the contents depends on the source provider:</p> <dl> <dt>CodeCommit</dt> <dd> <p>The commit ID, branch, or Git tag to use.</p> </dd> <dt>GitHub</dt> <dd> <p>The commit ID, pull request ID, branch name, or tag name that corresponds to the version of the source code you want to build. If a pull request ID is specified, it must use the format <code>pr/pull-request-ID</code> (for example <code>pr/25</code>). If a branch name is specified, the branch's HEAD commit ID is used. If not specified, the default branch's HEAD commit ID is used.</p> </dd> <dt>Bitbucket</dt> <dd> <p>The commit ID, branch name, or tag name that corresponds to the version of the source code you want to build. If a branch name is specified, the branch's HEAD commit ID is used. If not specified, the default branch's HEAD commit ID is used.</p> </dd> <dt>Amazon S3</dt> <dd> <p>The version ID of the object that represents the build input ZIP file to use.</p> </dd> </dl> <p>If <code>sourceVersion</code> is specified at the project level, then this <code>sourceVersion</code> (at the build level) takes precedence. </p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/codebuild/latest/userguide/sample-source-version.html\">Source Version Sample with CodeBuild</a> in the <i>CodeBuild User Guide</i>. </p>",
    ),
  ),
  'artifactsOverride?': type(ProjectArtifactsSchema).and(
    type('unknown').describe(
      'An array of <code>ProjectArtifacts</code> objects that contains information about the build output artifact overrides for the build project.',
    ),
  ),
  'secondaryArtifactsOverride?': type(ProjectArtifactsListSchema).and(
    type('unknown').describe(
      'An array of <code>ProjectArtifacts</code> objects that override the secondary artifacts defined in the batch build project.',
    ),
  ),
  'environmentVariablesOverride?': type(EnvironmentVariablesSchema).and(
    type('unknown').describe(
      'An array of <code>EnvironmentVariable</code> objects that override, or add to, the environment variables defined in the batch build project.',
    ),
  ),
  'sourceTypeOverride?': type(SourceTypeSchema).and(
    type('unknown').describe(
      'The source input type that overrides the source input defined in the batch build project.',
    ),
  ),
  'sourceLocationOverride?': type(StringSchema).and(
    type('unknown').describe(
      'A location that overrides, for this batch build, the source location defined in the batch build project.',
    ),
  ),
  'sourceAuthOverride?': type(SourceAuthSchema).and(
    type('unknown').describe(
      "A <code>SourceAuth</code> object that overrides the one defined in the batch build project. This override applies only if the build project's source is BitBucket or GitHub.",
    ),
  ),
  'gitCloneDepthOverride?': type(GitCloneDepthSchema).and(
    type('unknown').describe(
      'The user-defined depth of history, with a minimum value of 0, that overrides, for this batch build only, any previous depth of history defined in the batch build project.',
    ),
  ),
  'gitSubmodulesConfigOverride?': type(GitSubmodulesConfigSchema).and(
    type('unknown').describe(
      'A <code>GitSubmodulesConfig</code> object that overrides the Git submodules configuration for this batch build.',
    ),
  ),
  'buildspecOverride?': type(StringSchema).and(
    type('unknown').describe(
      '<p>A buildspec file declaration that overrides, for this build only, the latest one already defined in the build project.</p> <p>If this value is set, it can be either an inline buildspec definition, the path to an alternate buildspec file relative to the value of the built-in <code>CODEBUILD_SRC_DIR</code> environment variable, or the path to an S3 bucket. The bucket must be in the same Amazon Web Services Region as the build project. Specify the buildspec file using its ARN (for example, <code>arn:aws:s3:::my-codebuild-sample2/buildspec.yml</code>). If this value is not provided or is set to an empty string, the source code must contain a buildspec file in its root directory. For more information, see <a href="https://docs.aws.amazon.com/codebuild/latest/userguide/build-spec-ref.html#build-spec-ref-name-storage">Buildspec File Name and Storage Location</a>. </p>',
    ),
  ),
  'insecureSslOverride?': type(WrapperBooleanSchema).and(
    type('unknown').describe(
      "Enable this flag to override the insecure SSL setting that is specified in the batch build project. The insecure SSL setting determines whether to ignore SSL warnings while connecting to the project source code. This override applies only if the build's source is GitHub Enterprise.",
    ),
  ),
  'reportBuildBatchStatusOverride?': type(WrapperBooleanSchema).and(
    type('unknown').describe(
      "<p>Set to <code>true</code> to report to your source provider the status of a batch build's start and completion. If you use this option with a source provider other than GitHub, GitHub Enterprise, or Bitbucket, an <code>invalidInputException</code> is thrown. </p> <note> <p>The status of a build triggered by a webhook is always reported to your source provider. </p> </note>",
    ),
  ),
  'environmentTypeOverride?': type(EnvironmentTypeSchema).and(
    type('unknown').describe(
      'A container type for this batch build that overrides the one specified in the batch build project.',
    ),
  ),
  'imageOverride?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The name of an image for this batch build that overrides the one specified in the batch build project.',
    ),
  ),
  'computeTypeOverride?': type(ComputeTypeSchema).and(
    type('unknown').describe(
      'The name of a compute type for this batch build that overrides the one specified in the batch build project.',
    ),
  ),
  'certificateOverride?': type(StringSchema).and(
    type('unknown').describe(
      'The name of a certificate for this batch build that overrides the one specified in the batch build project.',
    ),
  ),
  'cacheOverride?': type(ProjectCacheSchema).and(
    type('unknown').describe('A <code>ProjectCache</code> object that specifies cache overrides.'),
  ),
  'serviceRoleOverride?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The name of a service role for this batch build that overrides the one specified in the batch build project.',
    ),
  ),
  'privilegedModeOverride?': type(WrapperBooleanSchema).and(
    type('unknown').describe(
      'Enable this flag to override privileged mode in the batch build project.',
    ),
  ),
  'buildTimeoutInMinutesOverride?': type(TimeOutSchema).and(
    type('unknown').describe('Overrides the build timeout specified in the batch build project.'),
  ),
  'queuedTimeoutInMinutesOverride?': type(TimeOutSchema).and(
    type('unknown').describe(
      'The number of minutes a batch build is allowed to be queued before it times out.',
    ),
  ),
  'encryptionKeyOverride?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      "<p>The Key Management Service customer master key (CMK) that overrides the one specified in the batch build project. The CMK key encrypts the build output artifacts.</p> <note> <p>You can use a cross-account KMS key to encrypt the build output artifacts if your service role has permission to that key. </p> </note> <p>You can specify either the Amazon Resource Name (ARN) of the CMK or, if available, the CMK's alias (using the format <code>alias/&lt;alias-name&gt;</code>).</p>",
    ),
  ),
  'logsConfigOverride?': type(LogsConfigSchema).and(
    type('unknown').describe(
      'A <code>LogsConfig</code> object that override the log settings defined in the batch build project.',
    ),
  ),
  'registryCredentialOverride?': type(RegistryCredentialSchema).and(
    type('unknown').describe(
      'A <code>RegistryCredential</code> object that overrides credentials for access to a private registry.',
    ),
  ),
  'imagePullCredentialsTypeOverride?': type(ImagePullCredentialsTypeSchema).and(
    type('unknown').describe(
      "<p>The type of credentials CodeBuild uses to pull images in your batch build. There are two valid values: </p> <dl> <dt>CODEBUILD</dt> <dd> <p>Specifies that CodeBuild uses its own credentials. This requires that you modify your ECR repository policy to trust CodeBuild's service principal.</p> </dd> <dt>SERVICE_ROLE</dt> <dd> <p>Specifies that CodeBuild uses your build project's service role. </p> </dd> </dl> <p>When using a cross-account or private registry image, you must use <code>SERVICE_ROLE</code> credentials. When using an CodeBuild curated image, you must use <code>CODEBUILD</code> credentials. </p>",
    ),
  ),
  'buildBatchConfigOverride?': type(ProjectBuildBatchConfigSchema).and(
    type('unknown').describe(
      'A <code>BuildBatchConfigOverride</code> object that contains batch build configuration overrides.',
    ),
  ),
  'debugSessionEnabled?': type(WrapperBooleanSchema).and(
    type('unknown').describe(
      'Specifies if session debugging is enabled for this batch build. For more information, see <a href="https://docs.aws.amazon.com/codebuild/latest/userguide/session-manager.html">Viewing a running build in Session Manager</a>. Batch session debugging is not supported for matrix batch builds.',
    ),
  ),
})

export type StartBuildBatchInput = typeof StartBuildBatchInputSchema.infer

export const StopBuildOutputSchema = type({
  'build?': type(BuildSchema).and(type('unknown').describe('Information about the build.')),
})

export type StopBuildOutput = typeof StopBuildOutputSchema.infer

export const StopBuildInputSchema = type({
  id: type(NonEmptyStringSchema).and(type('unknown').describe('The ID of the build.')),
})

export type StopBuildInput = typeof StopBuildInputSchema.infer

export const StopBuildBatchOutputSchema = type({ 'buildBatch?': BuildBatchSchema })

export type StopBuildBatchOutput = typeof StopBuildBatchOutputSchema.infer

export const StopBuildBatchInputSchema = type({
  id: type(NonEmptyStringSchema).and(
    type('unknown').describe('The identifier of the batch build to stop.'),
  ),
})

export type StopBuildBatchInput = typeof StopBuildBatchInputSchema.infer

export const UpdateProjectOutputSchema = type({
  'project?': type(ProjectSchema).and(
    type('unknown').describe('Information about the build project that was changed.'),
  ),
})

export type UpdateProjectOutput = typeof UpdateProjectOutputSchema.infer

export const UpdateProjectInputSchema = type({
  name: type(NonEmptyStringSchema).and(
    type('unknown').describe(
      "<p>The name of the build project.</p> <note> <p>You cannot change a build project's name.</p> </note>",
    ),
  ),
  'description?': type(ProjectDescriptionSchema).and(
    type('unknown').describe('A new or replacement description of the build project.'),
  ),
  'source?': type(ProjectSourceSchema).and(
    type('unknown').describe(
      'Information to be changed about the build input source code for the build project.',
    ),
  ),
  'secondarySources?': type(ProjectSourcesSchema).and(
    type('unknown').describe(' An array of <code>ProjectSource</code> objects. '),
  ),
  'sourceVersion?': type(StringSchema).and(
    type('unknown').describe(
      "<p> A version of the build input to be built for this project. If not specified, the latest version is used. If specified, it must be one of: </p> <ul> <li> <p>For CodeCommit: the commit ID, branch, or Git tag to use.</p> </li> <li> <p>For GitHub: the commit ID, pull request ID, branch name, or tag name that corresponds to the version of the source code you want to build. If a pull request ID is specified, it must use the format <code>pr/pull-request-ID</code> (for example <code>pr/25</code>). If a branch name is specified, the branch's HEAD commit ID is used. If not specified, the default branch's HEAD commit ID is used.</p> </li> <li> <p>For Bitbucket: the commit ID, branch name, or tag name that corresponds to the version of the source code you want to build. If a branch name is specified, the branch's HEAD commit ID is used. If not specified, the default branch's HEAD commit ID is used.</p> </li> <li> <p>For Amazon S3: the version ID of the object that represents the build input ZIP file to use.</p> </li> </ul> <p> If <code>sourceVersion</code> is specified at the build level, then that version takes precedence over this <code>sourceVersion</code> (at the project level). </p> <p> For more information, see <a href=\"https://docs.aws.amazon.com/codebuild/latest/userguide/sample-source-version.html\">Source Version Sample with CodeBuild</a> in the <i>CodeBuild User Guide</i>. </p>",
    ),
  ),
  'secondarySourceVersions?': type(ProjectSecondarySourceVersionsSchema).and(
    type('unknown').describe(
      ' An array of <code>ProjectSourceVersion</code> objects. If <code>secondarySourceVersions</code> is specified at the build level, then they take over these <code>secondarySourceVersions</code> (at the project level). ',
    ),
  ),
  'artifacts?': type(ProjectArtifactsSchema).and(
    type('unknown').describe(
      'Information to be changed about the build output artifacts for the build project.',
    ),
  ),
  'secondaryArtifacts?': type(ProjectArtifactsListSchema).and(
    type('unknown').describe(' An array of <code>ProjectArtifact</code> objects. '),
  ),
  'cache?': type(ProjectCacheSchema).and(
    type('unknown').describe(
      'Stores recently used information so that it can be quickly accessed at a later time.',
    ),
  ),
  'environment?': type(ProjectEnvironmentSchema).and(
    type('unknown').describe(
      'Information to be changed about the build environment for the build project.',
    ),
  ),
  'serviceRole?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The replacement ARN of the IAM role that enables CodeBuild to interact with dependent Amazon Web Services services on behalf of the Amazon Web Services account.',
    ),
  ),
  'timeoutInMinutes?': type(TimeOutSchema).and(
    type('unknown').describe(
      'The replacement value in minutes, from 5 to 480 (8 hours), for CodeBuild to wait before timing out any related build that did not get marked as completed.',
    ),
  ),
  'queuedTimeoutInMinutes?': type(TimeOutSchema).and(
    type('unknown').describe(
      ' The number of minutes a build is allowed to be queued before it times out. ',
    ),
  ),
  'encryptionKey?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      "<p>The Key Management Service customer master key (CMK) to be used for encrypting the build output artifacts.</p> <note> <p> You can use a cross-account KMS key to encrypt the build output artifacts if your service role has permission to that key. </p> </note> <p>You can specify either the Amazon Resource Name (ARN) of the CMK or, if available, the CMK's alias (using the format <code>alias/&lt;alias-name&gt;</code>). </p>",
    ),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe(
      '<p>An updated list of tag key and value pairs associated with this build project.</p> <p>These tags are available for use by Amazon Web Services services that support CodeBuild build project tags.</p>',
    ),
  ),
  'vpcConfig?': type(VpcConfigSchema).and(
    type('unknown').describe('VpcConfig enables CodeBuild to access resources in an Amazon VPC.'),
  ),
  'badgeEnabled?': type(WrapperBooleanSchema).and(
    type('unknown').describe(
      "Set this to true to generate a publicly accessible URL for your project's build badge.",
    ),
  ),
  'logsConfig?': type(LogsConfigSchema).and(
    type('unknown').describe(
      ' Information about logs for the build project. A project can create logs in CloudWatch Logs, logs in an S3 bucket, or both. ',
    ),
  ),
  'fileSystemLocations?': type(ProjectFileSystemLocationsSchema).and(
    type('unknown').describe(
      ' An array of <code>ProjectFileSystemLocation</code> objects for a CodeBuild build project. A <code>ProjectFileSystemLocation</code> object specifies the <code>identifier</code>, <code>location</code>, <code>mountOptions</code>, <code>mountPoint</code>, and <code>type</code> of a file system created using Amazon Elastic File System. ',
    ),
  ),
  'buildBatchConfig?': ProjectBuildBatchConfigSchema,
  'concurrentBuildLimit?': type(WrapperIntSchema).and(
    type('unknown').describe(
      '<p>The maximum number of concurrent builds that are allowed for this project.</p> <p>New builds are only started if the current number of builds is less than or equal to this limit. If the current build count meets this limit, new builds are throttled and are not run.</p> <p>To remove this limit, set this value to -1.</p>',
    ),
  ),
})

export type UpdateProjectInput = typeof UpdateProjectInputSchema.infer

export const UpdateProjectVisibilityOutputSchema = type({
  'projectArn?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the build project.'),
  ),
  'publicProjectAlias?': type(NonEmptyStringSchema).and(
    type('unknown').describe('Contains the project identifier used with the public build APIs. '),
  ),
  'projectVisibility?': ProjectVisibilityTypeSchema,
})

export type UpdateProjectVisibilityOutput = typeof UpdateProjectVisibilityOutputSchema.infer

export const UpdateProjectVisibilityInputSchema = type({
  projectArn: type(NonEmptyStringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the build project.'),
  ),
  projectVisibility: ProjectVisibilityTypeSchema,
  'resourceAccessRole?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      "The ARN of the IAM role that enables CodeBuild to access the CloudWatch Logs and Amazon S3 artifacts for the project's builds.",
    ),
  ),
})

export type UpdateProjectVisibilityInput = typeof UpdateProjectVisibilityInputSchema.infer

export const UpdateReportGroupOutputSchema = type({
  'reportGroup?': type(ReportGroupSchema).and(
    type('unknown').describe(' Information about the updated report group. '),
  ),
})

export type UpdateReportGroupOutput = typeof UpdateReportGroupOutputSchema.infer

export const UpdateReportGroupInputSchema = type({
  arn: type(NonEmptyStringSchema).and(
    type('unknown').describe(' The ARN of the report group to update. '),
  ),
  'exportConfig?': type(ReportExportConfigSchema).and(
    type('unknown').describe(
      '<p> Used to specify an updated export type. Valid values are: </p> <ul> <li> <p> <code>S3</code>: The report results are exported to an S3 bucket. </p> </li> <li> <p> <code>NO_EXPORT</code>: The report results are not exported. </p> </li> </ul>',
    ),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe(
      '<p> An updated list of tag key and value pairs associated with this report group. </p> <p>These tags are available for use by Amazon Web Services services that support CodeBuild report group tags.</p>',
    ),
  ),
})

export type UpdateReportGroupInput = typeof UpdateReportGroupInputSchema.infer

export const UpdateWebhookOutputSchema = type({
  'webhook?': type(WebhookSchema).and(
    type('unknown').describe(
      " Information about a repository's webhook that is associated with a project in CodeBuild. ",
    ),
  ),
})

export type UpdateWebhookOutput = typeof UpdateWebhookOutputSchema.infer

export const UpdateWebhookInputSchema = type({
  projectName: type(ProjectNameSchema).and(
    type('unknown').describe('The name of the CodeBuild project.'),
  ),
  'branchFilter?': type(StringSchema).and(
    type('unknown').describe(
      '<p>A regular expression used to determine which repository branches are built when a webhook is triggered. If the name of a branch matches the regular expression, then it is built. If <code>branchFilter</code> is empty, then all branches are built.</p> <note> <p> It is recommended that you use <code>filterGroups</code> instead of <code>branchFilter</code>. </p> </note>',
    ),
  ),
  'rotateSecret?': type(BooleanSchema).and(
    type('unknown').describe(
      " A boolean value that specifies whether the associated GitHub repository's secret token should be updated. If you use Bitbucket for your repository, <code>rotateSecret</code> is ignored. ",
    ),
  ),
  'filterGroups?': type(FilterGroupsSchema).and(
    type('unknown').describe(
      ' An array of arrays of <code>WebhookFilter</code> objects used to determine if a webhook event can trigger a build. A filter group must contain at least one <code>EVENT</code> <code>WebhookFilter</code>. ',
    ),
  ),
  'buildType?': type(WebhookBuildTypeSchema).and(
    type('unknown').describe('Specifies the type of build this webhook will trigger.'),
  ),
})

export type UpdateWebhookInput = typeof UpdateWebhookInputSchema.infer

export const XAmzContentSha256ParamsSchema = type('string')
export const XAmzDateParamsSchema = type('string')
export const XAmzAlgorithmParamsSchema = type('string')
export const XAmzCredentialParamsSchema = type('string')
export const XAmzSecurityTokenParamsSchema = type('string')
export const XAmzSignatureParamsSchema = type('string')
export const XAmzSignedHeadersParamsSchema = type('string')

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postXAmzTargetCodeBuild20161006BatchDeleteBuildsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeBuild_20161006.BatchDeleteBuilds'",
    })['~standard'],
  },
  json: { '~standard': BatchDeleteBuildsInputSchema['~standard'] },
  response: { '~standard': BatchDeleteBuildsOutputSchema['~standard'] },
})

export const postXAmzTargetCodeBuild20161006BatchGetBuildBatchesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeBuild_20161006.BatchGetBuildBatches'",
    })['~standard'],
  },
  json: { '~standard': BatchGetBuildBatchesInputSchema['~standard'] },
  response: { '~standard': BatchGetBuildBatchesOutputSchema['~standard'] },
})

export const postXAmzTargetCodeBuild20161006BatchGetBuildsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeBuild_20161006.BatchGetBuilds'",
    })['~standard'],
  },
  json: { '~standard': BatchGetBuildsInputSchema['~standard'] },
  response: { '~standard': BatchGetBuildsOutputSchema['~standard'] },
})

export const postXAmzTargetCodeBuild20161006BatchGetProjectsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeBuild_20161006.BatchGetProjects'",
    })['~standard'],
  },
  json: { '~standard': BatchGetProjectsInputSchema['~standard'] },
  response: { '~standard': BatchGetProjectsOutputSchema['~standard'] },
})

export const postXAmzTargetCodeBuild20161006BatchGetReportGroupsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeBuild_20161006.BatchGetReportGroups'",
    })['~standard'],
  },
  json: { '~standard': BatchGetReportGroupsInputSchema['~standard'] },
  response: { '~standard': BatchGetReportGroupsOutputSchema['~standard'] },
})

export const postXAmzTargetCodeBuild20161006BatchGetReportsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeBuild_20161006.BatchGetReports'",
    })['~standard'],
  },
  json: { '~standard': BatchGetReportsInputSchema['~standard'] },
  response: { '~standard': BatchGetReportsOutputSchema['~standard'] },
})

export const postXAmzTargetCodeBuild20161006CreateProjectHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeBuild_20161006.CreateProject'",
    })['~standard'],
  },
  json: { '~standard': CreateProjectInputSchema['~standard'] },
  response: { '~standard': CreateProjectOutputSchema['~standard'] },
})

export const postXAmzTargetCodeBuild20161006CreateReportGroupHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeBuild_20161006.CreateReportGroup'",
    })['~standard'],
  },
  json: { '~standard': CreateReportGroupInputSchema['~standard'] },
  response: { '~standard': CreateReportGroupOutputSchema['~standard'] },
})

export const postXAmzTargetCodeBuild20161006CreateWebhookHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeBuild_20161006.CreateWebhook'",
    })['~standard'],
  },
  json: { '~standard': CreateWebhookInputSchema['~standard'] },
  response: { '~standard': CreateWebhookOutputSchema['~standard'] },
})

export const postXAmzTargetCodeBuild20161006DeleteBuildBatchHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeBuild_20161006.DeleteBuildBatch'",
    })['~standard'],
  },
  json: { '~standard': DeleteBuildBatchInputSchema['~standard'] },
  response: { '~standard': DeleteBuildBatchOutputSchema['~standard'] },
})

export const postXAmzTargetCodeBuild20161006DeleteProjectHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeBuild_20161006.DeleteProject'",
    })['~standard'],
  },
  json: { '~standard': DeleteProjectInputSchema['~standard'] },
  response: { '~standard': DeleteProjectOutputSchema['~standard'] },
})

export const postXAmzTargetCodeBuild20161006DeleteReportHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeBuild_20161006.DeleteReport'",
    })['~standard'],
  },
  json: { '~standard': DeleteReportInputSchema['~standard'] },
  response: { '~standard': DeleteReportOutputSchema['~standard'] },
})

export const postXAmzTargetCodeBuild20161006DeleteReportGroupHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeBuild_20161006.DeleteReportGroup'",
    })['~standard'],
  },
  json: { '~standard': DeleteReportGroupInputSchema['~standard'] },
  response: { '~standard': DeleteReportGroupOutputSchema['~standard'] },
})

export const postXAmzTargetCodeBuild20161006DeleteResourcePolicyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeBuild_20161006.DeleteResourcePolicy'",
    })['~standard'],
  },
  json: { '~standard': DeleteResourcePolicyInputSchema['~standard'] },
  response: { '~standard': DeleteResourcePolicyOutputSchema['~standard'] },
})

export const postXAmzTargetCodeBuild20161006DeleteSourceCredentialsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeBuild_20161006.DeleteSourceCredentials'",
    })['~standard'],
  },
  json: { '~standard': DeleteSourceCredentialsInputSchema['~standard'] },
  response: { '~standard': DeleteSourceCredentialsOutputSchema['~standard'] },
})

export const postXAmzTargetCodeBuild20161006DeleteWebhookHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeBuild_20161006.DeleteWebhook'",
    })['~standard'],
  },
  json: { '~standard': DeleteWebhookInputSchema['~standard'] },
  response: { '~standard': DeleteWebhookOutputSchema['~standard'] },
})

export const postXAmzTargetCodeBuild20161006DescribeCodeCoveragesHandler = defineHandler({
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeBuild_20161006.DescribeCodeCoverages'",
    })['~standard'],
  },
  json: { '~standard': DescribeCodeCoveragesInputSchema['~standard'] },
  response: { '~standard': DescribeCodeCoveragesOutputSchema['~standard'] },
})

export const postXAmzTargetCodeBuild20161006DescribeTestCasesHandler = defineHandler({
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeBuild_20161006.DescribeTestCases'",
    })['~standard'],
  },
  json: { '~standard': DescribeTestCasesInputSchema['~standard'] },
  response: { '~standard': DescribeTestCasesOutputSchema['~standard'] },
})

export const postXAmzTargetCodeBuild20161006GetReportGroupTrendHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeBuild_20161006.GetReportGroupTrend'",
    })['~standard'],
  },
  json: { '~standard': GetReportGroupTrendInputSchema['~standard'] },
  response: { '~standard': GetReportGroupTrendOutputSchema['~standard'] },
})

export const postXAmzTargetCodeBuild20161006GetResourcePolicyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeBuild_20161006.GetResourcePolicy'",
    })['~standard'],
  },
  json: { '~standard': GetResourcePolicyInputSchema['~standard'] },
  response: { '~standard': GetResourcePolicyOutputSchema['~standard'] },
})

export const postXAmzTargetCodeBuild20161006ImportSourceCredentialsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeBuild_20161006.ImportSourceCredentials'",
    })['~standard'],
  },
  json: { '~standard': ImportSourceCredentialsInputSchema['~standard'] },
  response: { '~standard': ImportSourceCredentialsOutputSchema['~standard'] },
})

export const postXAmzTargetCodeBuild20161006InvalidateProjectCacheHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeBuild_20161006.InvalidateProjectCache'",
    })['~standard'],
  },
  json: { '~standard': InvalidateProjectCacheInputSchema['~standard'] },
  response: { '~standard': InvalidateProjectCacheOutputSchema['~standard'] },
})

export const postXAmzTargetCodeBuild20161006ListBuildBatchesHandler = defineHandler({
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeBuild_20161006.ListBuildBatches'",
    })['~standard'],
  },
  json: { '~standard': ListBuildBatchesInputSchema['~standard'] },
  response: { '~standard': ListBuildBatchesOutputSchema['~standard'] },
})

export const postXAmzTargetCodeBuild20161006ListBuildBatchesForProjectHandler = defineHandler({
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeBuild_20161006.ListBuildBatchesForProject'",
    })['~standard'],
  },
  json: { '~standard': ListBuildBatchesForProjectInputSchema['~standard'] },
  response: { '~standard': ListBuildBatchesForProjectOutputSchema['~standard'] },
})

export const postXAmzTargetCodeBuild20161006ListBuildsHandler = defineHandler({
  query: { '~standard': type({ 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeBuild_20161006.ListBuilds'",
    })['~standard'],
  },
  json: { '~standard': ListBuildsInputSchema['~standard'] },
  response: { '~standard': ListBuildsOutputSchema['~standard'] },
})

export const postXAmzTargetCodeBuild20161006ListBuildsForProjectHandler = defineHandler({
  query: { '~standard': type({ 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeBuild_20161006.ListBuildsForProject'",
    })['~standard'],
  },
  json: { '~standard': ListBuildsForProjectInputSchema['~standard'] },
  response: { '~standard': ListBuildsForProjectOutputSchema['~standard'] },
})

export const postXAmzTargetCodeBuild20161006ListCuratedEnvironmentImagesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeBuild_20161006.ListCuratedEnvironmentImages'",
    })['~standard'],
  },
  json: { '~standard': ListCuratedEnvironmentImagesInputSchema['~standard'] },
  response: { '~standard': ListCuratedEnvironmentImagesOutputSchema['~standard'] },
})

export const postXAmzTargetCodeBuild20161006ListProjectsHandler = defineHandler({
  query: { '~standard': type({ 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeBuild_20161006.ListProjects'",
    })['~standard'],
  },
  json: { '~standard': ListProjectsInputSchema['~standard'] },
  response: { '~standard': ListProjectsOutputSchema['~standard'] },
})

export const postXAmzTargetCodeBuild20161006ListReportGroupsHandler = defineHandler({
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeBuild_20161006.ListReportGroups'",
    })['~standard'],
  },
  json: { '~standard': ListReportGroupsInputSchema['~standard'] },
  response: { '~standard': ListReportGroupsOutputSchema['~standard'] },
})

export const postXAmzTargetCodeBuild20161006ListReportsHandler = defineHandler({
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeBuild_20161006.ListReports'",
    })['~standard'],
  },
  json: { '~standard': ListReportsInputSchema['~standard'] },
  response: { '~standard': ListReportsOutputSchema['~standard'] },
})

export const postXAmzTargetCodeBuild20161006ListReportsForReportGroupHandler = defineHandler({
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeBuild_20161006.ListReportsForReportGroup'",
    })['~standard'],
  },
  json: { '~standard': ListReportsForReportGroupInputSchema['~standard'] },
  response: { '~standard': ListReportsForReportGroupOutputSchema['~standard'] },
})

export const postXAmzTargetCodeBuild20161006ListSharedProjectsHandler = defineHandler({
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeBuild_20161006.ListSharedProjects'",
    })['~standard'],
  },
  json: { '~standard': ListSharedProjectsInputSchema['~standard'] },
  response: { '~standard': ListSharedProjectsOutputSchema['~standard'] },
})

export const postXAmzTargetCodeBuild20161006ListSharedReportGroupsHandler = defineHandler({
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeBuild_20161006.ListSharedReportGroups'",
    })['~standard'],
  },
  json: { '~standard': ListSharedReportGroupsInputSchema['~standard'] },
  response: { '~standard': ListSharedReportGroupsOutputSchema['~standard'] },
})

export const postXAmzTargetCodeBuild20161006ListSourceCredentialsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeBuild_20161006.ListSourceCredentials'",
    })['~standard'],
  },
  json: { '~standard': ListSourceCredentialsInputSchema['~standard'] },
  response: { '~standard': ListSourceCredentialsOutputSchema['~standard'] },
})

export const postXAmzTargetCodeBuild20161006PutResourcePolicyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeBuild_20161006.PutResourcePolicy'",
    })['~standard'],
  },
  json: { '~standard': PutResourcePolicyInputSchema['~standard'] },
  response: { '~standard': PutResourcePolicyOutputSchema['~standard'] },
})

export const postXAmzTargetCodeBuild20161006RetryBuildHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeBuild_20161006.RetryBuild'",
    })['~standard'],
  },
  json: { '~standard': RetryBuildInputSchema['~standard'] },
  response: { '~standard': RetryBuildOutputSchema['~standard'] },
})

export const postXAmzTargetCodeBuild20161006RetryBuildBatchHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeBuild_20161006.RetryBuildBatch'",
    })['~standard'],
  },
  json: { '~standard': RetryBuildBatchInputSchema['~standard'] },
  response: { '~standard': RetryBuildBatchOutputSchema['~standard'] },
})

export const postXAmzTargetCodeBuild20161006StartBuildHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeBuild_20161006.StartBuild'",
    })['~standard'],
  },
  json: { '~standard': StartBuildInputSchema['~standard'] },
  response: { '~standard': StartBuildOutputSchema['~standard'] },
})

export const postXAmzTargetCodeBuild20161006StartBuildBatchHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeBuild_20161006.StartBuildBatch'",
    })['~standard'],
  },
  json: { '~standard': StartBuildBatchInputSchema['~standard'] },
  response: { '~standard': StartBuildBatchOutputSchema['~standard'] },
})

export const postXAmzTargetCodeBuild20161006StopBuildHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeBuild_20161006.StopBuild'",
    })['~standard'],
  },
  json: { '~standard': StopBuildInputSchema['~standard'] },
  response: { '~standard': StopBuildOutputSchema['~standard'] },
})

export const postXAmzTargetCodeBuild20161006StopBuildBatchHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeBuild_20161006.StopBuildBatch'",
    })['~standard'],
  },
  json: { '~standard': StopBuildBatchInputSchema['~standard'] },
  response: { '~standard': StopBuildBatchOutputSchema['~standard'] },
})

export const postXAmzTargetCodeBuild20161006UpdateProjectHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeBuild_20161006.UpdateProject'",
    })['~standard'],
  },
  json: { '~standard': UpdateProjectInputSchema['~standard'] },
  response: { '~standard': UpdateProjectOutputSchema['~standard'] },
})

export const postXAmzTargetCodeBuild20161006UpdateProjectVisibilityHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeBuild_20161006.UpdateProjectVisibility'",
    })['~standard'],
  },
  json: { '~standard': UpdateProjectVisibilityInputSchema['~standard'] },
  response: { '~standard': UpdateProjectVisibilityOutputSchema['~standard'] },
})

export const postXAmzTargetCodeBuild20161006UpdateReportGroupHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeBuild_20161006.UpdateReportGroup'",
    })['~standard'],
  },
  json: { '~standard': UpdateReportGroupInputSchema['~standard'] },
  response: { '~standard': UpdateReportGroupOutputSchema['~standard'] },
})

export const postXAmzTargetCodeBuild20161006UpdateWebhookHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeBuild_20161006.UpdateWebhook'",
    })['~standard'],
  },
  json: { '~standard': UpdateWebhookInputSchema['~standard'] },
  response: { '~standard': UpdateWebhookOutputSchema['~standard'] },
})
