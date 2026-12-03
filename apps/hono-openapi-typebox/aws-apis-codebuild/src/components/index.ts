import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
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

export const NonEmptyStringSchema = Type.String({ ref: 'NonEmptyString', minLength: 1 })

export type NonEmptyString = Static<typeof NonEmptyStringSchema>

export const BuildIdsSchema = Type.Array(NonEmptyStringSchema, {
  ref: 'BuildIds',
  minItems: 1,
  maxItems: 100,
})

export type BuildIds = Static<typeof BuildIdsSchema>

export const StringSchema = Type.String({ ref: 'String' })

export type String = Static<typeof StringSchema>

export const BuildNotDeletedSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The ID of the build that could not be successfully deleted.' }),
      ]),
    ),
    statusCode: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Additional information about the build that could not be successfully deleted.',
        }),
      ]),
    ),
  },
  {
    ref: 'BuildNotDeleted',
    description: 'Information about a build that could not be successfully deleted.',
  },
)

export type BuildNotDeleted = Static<typeof BuildNotDeletedSchema>

export const BuildsNotDeletedSchema = Type.Array(BuildNotDeletedSchema, { ref: 'BuildsNotDeleted' })

export type BuildsNotDeleted = Static<typeof BuildsNotDeletedSchema>

export const BatchDeleteBuildsOutputSchema = Type.Object(
  {
    buildsDeleted: Type.Optional(
      Type.Intersect([
        BuildIdsSchema,
        Type.Any({ description: 'The IDs of the builds that were successfully deleted.' }),
      ]),
    ),
    buildsNotDeleted: Type.Optional(
      Type.Intersect([
        BuildsNotDeletedSchema,
        Type.Any({
          description: 'Information about any builds that could not be successfully deleted.',
        }),
      ]),
    ),
  },
  { ref: 'BatchDeleteBuildsOutput' },
)

export type BatchDeleteBuildsOutput = Static<typeof BatchDeleteBuildsOutputSchema>

export const BatchDeleteBuildsInputSchema = Type.Object(
  {
    ids: Type.Intersect([
      BuildIdsSchema,
      Type.Any({ description: 'The IDs of the builds to delete.' }),
    ]),
  },
  { ref: 'BatchDeleteBuildsInput' },
)

export type BatchDeleteBuildsInput = Static<typeof BatchDeleteBuildsInputSchema>

export const InvalidInputExceptionSchema = Type.Any({ ref: 'InvalidInputException' })

export type InvalidInputException = Static<typeof InvalidInputExceptionSchema>

export const TimestampSchema = Type.String({ ref: 'Timestamp', format: 'date-time' })

export type Timestamp = Static<typeof TimestampSchema>

export const StatusTypeSchema = Type.Union(
  [
    Type.Literal('SUCCEEDED'),
    Type.Literal('FAILED'),
    Type.Literal('FAULT'),
    Type.Literal('TIMED_OUT'),
    Type.Literal('IN_PROGRESS'),
    Type.Literal('STOPPED'),
  ],
  { ref: 'StatusType' },
)

export type StatusType = Static<typeof StatusTypeSchema>

export const BuildBatchPhaseTypeSchema = Type.Union(
  [
    Type.Literal('SUBMITTED'),
    Type.Literal('DOWNLOAD_BATCHSPEC'),
    Type.Literal('IN_PROGRESS'),
    Type.Literal('COMBINE_ARTIFACTS'),
    Type.Literal('SUCCEEDED'),
    Type.Literal('FAILED'),
    Type.Literal('STOPPED'),
  ],
  { ref: 'BuildBatchPhaseType' },
)

export type BuildBatchPhaseType = Static<typeof BuildBatchPhaseTypeSchema>

export const WrapperLongSchema = Type.Integer({ ref: 'WrapperLong' })

export type WrapperLong = Static<typeof WrapperLongSchema>

export const PhaseContextSchema = Type.Object(
  {
    statusCode: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The status code for the context of the build phase.' }),
      ]),
    ),
    message: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "An explanation of the build phase's context. This might include a command ID and an exit code.",
        }),
      ]),
    ),
  },
  {
    ref: 'PhaseContext',
    description:
      'Additional information about a build phase that has an error. You can use this information for troubleshooting.',
  },
)

export type PhaseContext = Static<typeof PhaseContextSchema>

export const PhaseContextsSchema = Type.Array(PhaseContextSchema, { ref: 'PhaseContexts' })

export type PhaseContexts = Static<typeof PhaseContextsSchema>

export const BuildBatchPhaseSchema = Type.Object(
  {
    phaseType: Type.Optional(
      Type.Intersect([
        BuildBatchPhaseTypeSchema,
        Type.Any({
          description:
            '<p>The name of the batch build phase. Valid values include:</p> <dl> <dt>COMBINE_ARTIFACTS</dt> <dd> <p>Build output artifacts are being combined and uploaded to the output location.</p> </dd> <dt>DOWNLOAD_BATCHSPEC</dt> <dd> <p>The batch build specification is being downloaded.</p> </dd> <dt>FAILED</dt> <dd> <p>One or more of the builds failed.</p> </dd> <dt>IN_PROGRESS</dt> <dd> <p>The batch build is in progress.</p> </dd> <dt>STOPPED</dt> <dd> <p>The batch build was stopped.</p> </dd> <dt>SUBMITTED</dt> <dd> <p>The btach build has been submitted.</p> </dd> <dt>SUCCEEDED</dt> <dd> <p>The batch build succeeded.</p> </dd> </dl>',
        }),
      ]),
    ),
    phaseStatus: Type.Optional(
      Type.Intersect([
        StatusTypeSchema,
        Type.Any({
          description:
            '<p>The current status of the batch build phase. Valid values include:</p> <dl> <dt>FAILED</dt> <dd> <p>The build phase failed.</p> </dd> <dt>FAULT</dt> <dd> <p>The build phase faulted.</p> </dd> <dt>IN_PROGRESS</dt> <dd> <p>The build phase is still in progress.</p> </dd> <dt>STOPPED</dt> <dd> <p>The build phase stopped.</p> </dd> <dt>SUCCEEDED</dt> <dd> <p>The build phase succeeded.</p> </dd> <dt>TIMED_OUT</dt> <dd> <p>The build phase timed out.</p> </dd> </dl>',
        }),
      ]),
    ),
    startTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'When the batch build phase started, expressed in Unix time format.',
        }),
      ]),
    ),
    endTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'When the batch build phase ended, expressed in Unix time format.',
        }),
      ]),
    ),
    durationInSeconds: Type.Optional(
      Type.Intersect([
        WrapperLongSchema,
        Type.Any({
          description:
            "How long, in seconds, between the starting and ending times of the batch build's phase.",
        }),
      ]),
    ),
    contexts: Type.Optional(
      Type.Intersect([
        PhaseContextsSchema,
        Type.Any({
          description:
            'Additional information about the batch build phase. Especially to help troubleshoot a failed batch build.',
        }),
      ]),
    ),
  },
  { ref: 'BuildBatchPhase', description: 'Contains information about a stage for a batch build.' },
)

export type BuildBatchPhase = Static<typeof BuildBatchPhaseSchema>

export const BuildBatchPhasesSchema = Type.Array(BuildBatchPhaseSchema, { ref: 'BuildBatchPhases' })

export type BuildBatchPhases = Static<typeof BuildBatchPhasesSchema>

export const SourceTypeSchema = Type.Union(
  [
    Type.Literal('CODECOMMIT'),
    Type.Literal('CODEPIPELINE'),
    Type.Literal('GITHUB'),
    Type.Literal('S3'),
    Type.Literal('BITBUCKET'),
    Type.Literal('GITHUB_ENTERPRISE'),
    Type.Literal('NO_SOURCE'),
  ],
  { ref: 'SourceType' },
)

export type SourceType = Static<typeof SourceTypeSchema>

export const GitCloneDepthSchema = Type.Integer({ ref: 'GitCloneDepth', minimum: 0 })

export type GitCloneDepth = Static<typeof GitCloneDepthSchema>

export const WrapperBooleanSchema = Type.Boolean({ ref: 'WrapperBoolean' })

export type WrapperBoolean = Static<typeof WrapperBooleanSchema>

export const GitSubmodulesConfigSchema = Type.Object(
  {
    fetchSubmodules: Type.Intersect([
      WrapperBooleanSchema,
      Type.Any({
        description: ' Set to true to fetch Git submodules for your CodeBuild build project. ',
      }),
    ]),
  },
  {
    ref: 'GitSubmodulesConfig',
    description:
      ' Information about the Git submodules configuration for an CodeBuild build project. ',
  },
)

export type GitSubmodulesConfig = Static<typeof GitSubmodulesConfigSchema>

export const SourceAuthTypeSchema = Type.Literal('OAUTH', { ref: 'SourceAuthType' })

export type SourceAuthType = Static<typeof SourceAuthTypeSchema>

export const SourceAuthSchema = Type.Object(
  {
    type: Type.Intersect([
      SourceAuthTypeSchema,
      Type.Any({
        description:
          '<note> <p> This data type is deprecated and is no longer accurate or used. </p> </note> <p>The authorization type to use. The only valid value is <code>OAUTH</code>, which represents the OAuth authorization type.</p>',
      }),
    ]),
    resource: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The resource value that applies to the specified authorization type.',
        }),
      ]),
    ),
  },
  {
    ref: 'SourceAuth',
    description:
      "<p>Information about the authorization settings for CodeBuild to access the source code to be built.</p> <p>This information is for the CodeBuild console's use only. Your code should not get or set this information directly.</p>",
  },
)

export type SourceAuth = Static<typeof SourceAuthSchema>

export const BuildStatusConfigSchema = Type.Object(
  {
    context: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>Specifies the context of the build status CodeBuild sends to the source provider. The usage of this parameter depends on the source provider.</p> <dl> <dt>Bitbucket</dt> <dd> <p>This parameter is used for the <code>name</code> parameter in the Bitbucket commit status. For more information, see <a href="https://developer.atlassian.com/bitbucket/api/2/reference/resource/repositories/%7Bworkspace%7D/%7Brepo_slug%7D/commit/%7Bnode%7D/statuses/build">build</a> in the Bitbucket API documentation.</p> </dd> <dt>GitHub/GitHub Enterprise Server</dt> <dd> <p>This parameter is used for the <code>context</code> parameter in the GitHub commit status. For more information, see <a href="https://developer.github.com/v3/repos/statuses/#create-a-commit-status">Create a commit status</a> in the GitHub developer guide.</p> </dd> </dl>',
        }),
      ]),
    ),
    targetUrl: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>Specifies the target url of the build status CodeBuild sends to the source provider. The usage of this parameter depends on the source provider.</p> <dl> <dt>Bitbucket</dt> <dd> <p>This parameter is used for the <code>url</code> parameter in the Bitbucket commit status. For more information, see <a href="https://developer.atlassian.com/bitbucket/api/2/reference/resource/repositories/%7Bworkspace%7D/%7Brepo_slug%7D/commit/%7Bnode%7D/statuses/build">build</a> in the Bitbucket API documentation.</p> </dd> <dt>GitHub/GitHub Enterprise Server</dt> <dd> <p>This parameter is used for the <code>target_url</code> parameter in the GitHub commit status. For more information, see <a href="https://developer.github.com/v3/repos/statuses/#create-a-commit-status">Create a commit status</a> in the GitHub developer guide.</p> </dd> </dl>',
        }),
      ]),
    ),
  },
  {
    ref: 'BuildStatusConfig',
    description:
      'Contains information that defines how the CodeBuild build project reports the build status to the source provider. ',
  },
)

export type BuildStatusConfig = Static<typeof BuildStatusConfigSchema>

export const ProjectSourceSchema = Type.Object(
  {
    type: Type.Intersect([
      SourceTypeSchema,
      Type.Any({
        description:
          '<p>The type of repository that contains the source code to be built. Valid values include:</p> <ul> <li> <p> <code>BITBUCKET</code>: The source code is in a Bitbucket repository.</p> </li> <li> <p> <code>CODECOMMIT</code>: The source code is in an CodeCommit repository.</p> </li> <li> <p> <code>CODEPIPELINE</code>: The source code settings are specified in the source action of a pipeline in CodePipeline.</p> </li> <li> <p> <code>GITHUB</code>: The source code is in a GitHub or GitHub Enterprise Cloud repository.</p> </li> <li> <p> <code>GITHUB_ENTERPRISE</code>: The source code is in a GitHub Enterprise Server repository.</p> </li> <li> <p> <code>NO_SOURCE</code>: The project does not have input source code.</p> </li> <li> <p> <code>S3</code>: The source code is in an Amazon S3 bucket.</p> </li> </ul>',
      }),
    ]),
    location: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>Information about the location of the source code to be built. Valid values include:</p> <ul> <li> <p>For source code settings that are specified in the source action of a pipeline in CodePipeline, <code>location</code> should not be specified. If it is specified, CodePipeline ignores it. This is because CodePipeline uses the settings in a pipeline's source action instead of this value.</p> </li> <li> <p>For source code in an CodeCommit repository, the HTTPS clone URL to the repository that contains the source code and the buildspec file (for example, <code>https://git-codecommit.&lt;region-ID&gt;.amazonaws.com/v1/repos/&lt;repo-name&gt;</code>).</p> </li> <li> <p>For source code in an Amazon S3 input bucket, one of the following. </p> <ul> <li> <p>The path to the ZIP file that contains the source code (for example, <code>&lt;bucket-name&gt;/&lt;path&gt;/&lt;object-name&gt;.zip</code>). </p> </li> <li> <p>The path to the folder that contains the source code (for example, <code>&lt;bucket-name&gt;/&lt;path-to-source-code&gt;/&lt;folder&gt;/</code>). </p> </li> </ul> </li> <li> <p>For source code in a GitHub repository, the HTTPS clone URL to the repository that contains the source and the buildspec file. You must connect your Amazon Web Services account to your GitHub account. Use the CodeBuild console to start creating a build project. When you use the console to connect (or reconnect) with GitHub, on the GitHub <b>Authorize application</b> page, for <b>Organization access</b>, choose <b>Request access</b> next to each repository you want to allow CodeBuild to have access to, and then choose <b>Authorize application</b>. (After you have connected to your GitHub account, you do not need to finish creating the build project. You can leave the CodeBuild console.) To instruct CodeBuild to use this connection, in the <code>source</code> object, set the <code>auth</code> object's <code>type</code> value to <code>OAUTH</code>.</p> </li> <li> <p>For source code in a Bitbucket repository, the HTTPS clone URL to the repository that contains the source and the buildspec file. You must connect your Amazon Web Services account to your Bitbucket account. Use the CodeBuild console to start creating a build project. When you use the console to connect (or reconnect) with Bitbucket, on the Bitbucket <b>Confirm access to your account</b> page, choose <b>Grant access</b>. (After you have connected to your Bitbucket account, you do not need to finish creating the build project. You can leave the CodeBuild console.) To instruct CodeBuild to use this connection, in the <code>source</code> object, set the <code>auth</code> object's <code>type</code> value to <code>OAUTH</code>.</p> </li> </ul> <p> If you specify <code>CODEPIPELINE</code> for the <code>Type</code> property, don't specify this property. For all of the other types, you must specify <code>Location</code>. </p>",
        }),
      ]),
    ),
    gitCloneDepth: Type.Optional(
      Type.Intersect([
        GitCloneDepthSchema,
        Type.Any({ description: 'Information about the Git clone depth for the build project.' }),
      ]),
    ),
    gitSubmodulesConfig: Type.Optional(
      Type.Intersect([
        GitSubmodulesConfigSchema,
        Type.Any({
          description:
            ' Information about the Git submodules configuration for the build project. ',
        }),
      ]),
    ),
    buildspec: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The buildspec file declaration to use for the builds in this build project.</p> <p> If this value is set, it can be either an inline buildspec definition, the path to an alternate buildspec file relative to the value of the built-in <code>CODEBUILD_SRC_DIR</code> environment variable, or the path to an S3 bucket. The bucket must be in the same Amazon Web Services Region as the build project. Specify the buildspec file using its ARN (for example, <code>arn:aws:s3:::my-codebuild-sample2/buildspec.yml</code>). If this value is not provided or is set to an empty string, the source code must contain a buildspec file in its root directory. For more information, see <a href="https://docs.aws.amazon.com/codebuild/latest/userguide/build-spec-ref.html#build-spec-ref-name-storage">Buildspec File Name and Storage Location</a>. </p>',
        }),
      ]),
    ),
    auth: Type.Optional(
      Type.Intersect([
        SourceAuthSchema,
        Type.Any({
          description:
            "<p>Information about the authorization settings for CodeBuild to access the source code to be built.</p> <p>This information is for the CodeBuild console's use only. Your code should not get or set this information directly.</p>",
        }),
      ]),
    ),
    reportBuildStatus: Type.Optional(
      Type.Intersect([
        WrapperBooleanSchema,
        Type.Any({
          description:
            '<p> Set to true to report the status of a build\'s start and finish to your source provider. This option is valid only when your source provider is GitHub, GitHub Enterprise, or Bitbucket. If this is set and you use a different source provider, an <code>invalidInputException</code> is thrown. </p> <p>To be able to report the build status to the source provider, the user associated with the source provider must have write access to the repo. If the user does not have write access, the build status cannot be updated. For more information, see <a href="https://docs.aws.amazon.com/codebuild/latest/userguide/access-tokens.html">Source provider access</a> in the <i>CodeBuild User Guide</i>.</p> <p>The status of a build triggered by a webhook is always reported to your source provider. </p> <p>If your project\'s builds are triggered by a webhook, you must push a new commit to the repo for a change to this property to take effect.</p>',
        }),
      ]),
    ),
    buildStatusConfig: Type.Optional(
      Type.Intersect([
        BuildStatusConfigSchema,
        Type.Any({
          description:
            'Contains information that defines how the build project reports the build status to the source provider. This option is only used when the source provider is <code>GITHUB</code>, <code>GITHUB_ENTERPRISE</code>, or <code>BITBUCKET</code>.',
        }),
      ]),
    ),
    insecureSsl: Type.Optional(
      Type.Intersect([
        WrapperBooleanSchema,
        Type.Any({
          description:
            'Enable this flag to ignore SSL warnings while connecting to the project source code.',
        }),
      ]),
    ),
    sourceIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An identifier for this project source. The identifier can only contain alphanumeric characters and underscores, and must be less than 128 characters in length. ',
        }),
      ]),
    ),
  },
  {
    ref: 'ProjectSource',
    description: 'Information about the build input source code for the build project.',
  },
)

export type ProjectSource = Static<typeof ProjectSourceSchema>

export const ProjectSourcesSchema = Type.Array(ProjectSourceSchema, {
  ref: 'ProjectSources',
  minItems: 0,
  maxItems: 12,
})

export type ProjectSources = Static<typeof ProjectSourcesSchema>

export const ProjectSourceVersionSchema = Type.Object(
  {
    sourceIdentifier: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'An identifier for a source in the build project. The identifier can only contain alphanumeric characters and underscores, and must be less than 128 characters in length. ',
      }),
    ]),
    sourceVersion: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          "<p>The source version for the corresponding source identifier. If specified, must be one of:</p> <ul> <li> <p>For CodeCommit: the commit ID, branch, or Git tag to use.</p> </li> <li> <p>For GitHub: the commit ID, pull request ID, branch name, or tag name that corresponds to the version of the source code you want to build. If a pull request ID is specified, it must use the format <code>pr/pull-request-ID</code> (for example, <code>pr/25</code>). If a branch name is specified, the branch's HEAD commit ID is used. If not specified, the default branch's HEAD commit ID is used.</p> </li> <li> <p>For Bitbucket: the commit ID, branch name, or tag name that corresponds to the version of the source code you want to build. If a branch name is specified, the branch's HEAD commit ID is used. If not specified, the default branch's HEAD commit ID is used.</p> </li> <li> <p>For Amazon S3: the version ID of the object that represents the build input ZIP file to use.</p> </li> </ul> <p> For more information, see <a href=\"https://docs.aws.amazon.com/codebuild/latest/userguide/sample-source-version.html\">Source Version Sample with CodeBuild</a> in the <i>CodeBuild User Guide</i>. </p>",
      }),
    ]),
  },
  {
    ref: 'ProjectSourceVersion',
    description: ' A source identifier and its corresponding version. ',
  },
)

export type ProjectSourceVersion = Static<typeof ProjectSourceVersionSchema>

export const ProjectSecondarySourceVersionsSchema = Type.Array(ProjectSourceVersionSchema, {
  ref: 'ProjectSecondarySourceVersions',
  minItems: 0,
  maxItems: 12,
})

export type ProjectSecondarySourceVersions = Static<typeof ProjectSecondarySourceVersionsSchema>

export const BucketOwnerAccessSchema = Type.Union(
  [Type.Literal('NONE'), Type.Literal('READ_ONLY'), Type.Literal('FULL')],
  {
    ref: 'BucketOwnerAccess',
    description:
      '<p>Specifies the bucket owner\'s access for objects that another account uploads to their Amazon S3 bucket. By default, only the account that uploads the objects to the bucket has access to these objects. This property allows you to give the bucket owner access to these objects.</p> <note> <p>To use this property, your CodeBuild service role must have the <code>s3:PutBucketAcl</code> permission. This permission allows CodeBuild to modify the access control list for the bucket.</p> </note> <p>This property can be one of the following values:</p> <dl> <dt>NONE</dt> <dd> <p>The bucket owner does not have access to the objects. This is the default.</p> </dd> <dt>READ_ONLY</dt> <dd> <p>The bucket owner has read-only access to the objects. The uploading account retains ownership of the objects.</p> </dd> <dt>FULL</dt> <dd> <p>The bucket owner has full access to the objects. Object ownership is determined by the following criteria:</p> <ul> <li> <p>If the bucket is configured with the <b>Bucket owner preferred</b> setting, the bucket owner owns the objects. The uploading account will have object access as specified by the bucket\'s policy.</p> </li> <li> <p>Otherwise, the uploading account retains ownership of the objects.</p> </li> </ul> <p>For more information about Amazon S3 object ownership, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/about-object-ownership.html">Controlling ownership of uploaded objects using S3 Object Ownership</a> in the <i>Amazon Simple Storage Service User Guide</i>.</p> </dd> </dl>',
  },
)

export type BucketOwnerAccess = Static<typeof BucketOwnerAccessSchema>

export const BuildArtifactsSchema = Type.Object(
  {
    location: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Information about the location of the build artifacts.' }),
      ]),
    ),
    sha256sum: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>The SHA-256 hash of the build artifact.</p> <p>You can use this hash along with a checksum tool to confirm file integrity and authenticity.</p> <note> <p>This value is available only if the build project's <code>packaging</code> value is set to <code>ZIP</code>.</p> </note>",
        }),
      ]),
    ),
    md5sum: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>The MD5 hash of the build artifact.</p> <p>You can use this hash along with a checksum tool to confirm file integrity and authenticity.</p> <note> <p>This value is available only if the build project's <code>packaging</code> value is set to <code>ZIP</code>.</p> </note>",
        }),
      ]),
    ),
    overrideArtifactName: Type.Optional(
      Type.Intersect([
        WrapperBooleanSchema,
        Type.Any({
          description:
            ' If this flag is set, a name specified in the buildspec file overrides the artifact name. The name specified in a buildspec file is calculated at build time and uses the Shell Command Language. For example, you can append a date and time to your artifact name so that it is always unique. ',
        }),
      ]),
    ),
    encryptionDisabled: Type.Optional(
      Type.Intersect([
        WrapperBooleanSchema,
        Type.Any({
          description:
            ' Information that tells you if encryption for build artifacts is disabled. ',
        }),
      ]),
    ),
    artifactIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: ' An identifier for this artifact definition. ' }),
      ]),
    ),
    bucketOwnerAccess: Type.Optional(BucketOwnerAccessSchema),
  },
  { ref: 'BuildArtifacts', description: 'Information about build output artifacts.' },
)

export type BuildArtifacts = Static<typeof BuildArtifactsSchema>

export const BuildArtifactsListSchema = Type.Array(BuildArtifactsSchema, {
  ref: 'BuildArtifactsList',
  minItems: 0,
  maxItems: 12,
})

export type BuildArtifactsList = Static<typeof BuildArtifactsListSchema>

export const CacheTypeSchema = Type.Union(
  [Type.Literal('NO_CACHE'), Type.Literal('S3'), Type.Literal('LOCAL')],
  { ref: 'CacheType' },
)

export type CacheType = Static<typeof CacheTypeSchema>

export const CacheModeSchema = Type.Union(
  [
    Type.Literal('LOCAL_DOCKER_LAYER_CACHE'),
    Type.Literal('LOCAL_SOURCE_CACHE'),
    Type.Literal('LOCAL_CUSTOM_CACHE'),
  ],
  { ref: 'CacheMode' },
)

export type CacheMode = Static<typeof CacheModeSchema>

export const ProjectCacheModesSchema = Type.Array(CacheModeSchema, { ref: 'ProjectCacheModes' })

export type ProjectCacheModes = Static<typeof ProjectCacheModesSchema>

export const ProjectCacheSchema = Type.Object(
  {
    type: Type.Intersect([
      CacheTypeSchema,
      Type.Any({
        description:
          '<p>The type of cache used by the build project. Valid values include:</p> <ul> <li> <p> <code>NO_CACHE</code>: The build project does not use any cache.</p> </li> <li> <p> <code>S3</code>: The build project reads and writes from and to S3.</p> </li> <li> <p> <code>LOCAL</code>: The build project stores a cache locally on a build host that is only available to that build host.</p> </li> </ul>',
      }),
    ]),
    location: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>Information about the cache location: </p> <ul> <li> <p> <code>NO_CACHE</code> or <code>LOCAL</code>: This value is ignored.</p> </li> <li> <p> <code>S3</code>: This is the S3 bucket name/prefix.</p> </li> </ul>',
        }),
      ]),
    ),
    modes: Type.Optional(
      Type.Intersect([
        ProjectCacheModesSchema,
        Type.Any({
          description:
            '<p>An array of strings that specify the local cache modes. You can use one or more local cache modes at the same time. This is only used for <code>LOCAL</code> cache types.</p> <p>Possible values are:</p> <dl> <dt>LOCAL_SOURCE_CACHE</dt> <dd> <p>Caches Git metadata for primary and secondary sources. After the cache is created, subsequent builds pull only the change between commits. This mode is a good choice for projects with a clean working directory and a source that is a large Git repository. If you choose this option and your project does not use a Git repository (GitHub, GitHub Enterprise, or Bitbucket), the option is ignored. </p> </dd> <dt>LOCAL_DOCKER_LAYER_CACHE</dt> <dd> <p>Caches existing Docker layers. This mode is a good choice for projects that build or pull large Docker images. It can prevent the performance issues caused by pulling large Docker images down from the network. </p> <note> <ul> <li> <p>You can use a Docker layer cache in the Linux environment only. </p> </li> <li> <p>The <code>privileged</code> flag must be set so that your project has the required Docker permissions. </p> </li> <li> <p>You should consider the security implications before you use a Docker layer cache. </p> </li> </ul> </note> </dd> <dt>LOCAL_CUSTOM_CACHE</dt> <dd> <p>Caches directories you specify in the buildspec file. This mode is a good choice if your build scenario is not suited to one of the other three local cache modes. If you use a custom cache: </p> <ul> <li> <p>Only directories can be specified for caching. You cannot specify individual files. </p> </li> <li> <p>Symlinks are used to reference cached directories. </p> </li> <li> <p>Cached directories are linked to your build before it downloads its project sources. Cached items are overridden if a source item has the same name. Directories are specified using cache paths in the buildspec file. </p> </li> </ul> </dd> </dl>',
        }),
      ]),
    ),
  },
  { ref: 'ProjectCache', description: 'Information about the cache for the build project.' },
)

export type ProjectCache = Static<typeof ProjectCacheSchema>

export const EnvironmentTypeSchema = Type.Union(
  [
    Type.Literal('WINDOWS_CONTAINER'),
    Type.Literal('LINUX_CONTAINER'),
    Type.Literal('LINUX_GPU_CONTAINER'),
    Type.Literal('ARM_CONTAINER'),
    Type.Literal('WINDOWS_SERVER_2019_CONTAINER'),
  ],
  { ref: 'EnvironmentType' },
)

export type EnvironmentType = Static<typeof EnvironmentTypeSchema>

export const ComputeTypeSchema = Type.Union(
  [
    Type.Literal('BUILD_GENERAL1_SMALL'),
    Type.Literal('BUILD_GENERAL1_MEDIUM'),
    Type.Literal('BUILD_GENERAL1_LARGE'),
    Type.Literal('BUILD_GENERAL1_2XLARGE'),
  ],
  { ref: 'ComputeType' },
)

export type ComputeType = Static<typeof ComputeTypeSchema>

export const EnvironmentVariableTypeSchema = Type.Union(
  [Type.Literal('PLAINTEXT'), Type.Literal('PARAMETER_STORE'), Type.Literal('SECRETS_MANAGER')],
  { ref: 'EnvironmentVariableType' },
)

export type EnvironmentVariableType = Static<typeof EnvironmentVariableTypeSchema>

export const EnvironmentVariableSchema = Type.Object(
  {
    name: Type.Intersect([
      NonEmptyStringSchema,
      Type.Any({ description: 'The name or key of the environment variable.' }),
    ]),
    value: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The value of the environment variable.</p> <important> <p>We strongly discourage the use of <code>PLAINTEXT</code> environment variables to store sensitive values, especially Amazon Web Services secret key IDs and secret access keys. <code>PLAINTEXT</code> environment variables can be displayed in plain text using the CodeBuild console and the CLI. For sensitive values, we recommend you use an environment variable of type <code>PARAMETER_STORE</code> or <code>SECRETS_MANAGER</code>. </p> </important>',
      }),
    ]),
    type: Type.Optional(
      Type.Intersect([
        EnvironmentVariableTypeSchema,
        Type.Any({
          description:
            '<p>The type of environment variable. Valid values include:</p> <ul> <li> <p> <code>PARAMETER_STORE</code>: An environment variable stored in Systems Manager Parameter Store. To learn how to specify a parameter store environment variable, see <a href="https://docs.aws.amazon.com/codebuild/latest/userguide/build-spec-ref.html#build-spec.env.parameter-store">env/parameter-store</a> in the <i>CodeBuild User Guide</i>.</p> </li> <li> <p> <code>PLAINTEXT</code>: An environment variable in plain text format. This is the default value.</p> </li> <li> <p> <code>SECRETS_MANAGER</code>: An environment variable stored in Secrets Manager. To learn how to specify a secrets manager environment variable, see <a href="https://docs.aws.amazon.com/codebuild/latest/userguide/build-spec-ref.html#build-spec.env.secrets-manager">env/secrets-manager</a> in the <i>CodeBuild User Guide</i>.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'EnvironmentVariable',
    description: 'Information about an environment variable for a build project or a build.',
  },
)

export type EnvironmentVariable = Static<typeof EnvironmentVariableSchema>

export const EnvironmentVariablesSchema = Type.Array(EnvironmentVariableSchema, {
  ref: 'EnvironmentVariables',
})

export type EnvironmentVariables = Static<typeof EnvironmentVariablesSchema>

export const CredentialProviderTypeSchema = Type.Literal('SECRETS_MANAGER', {
  ref: 'CredentialProviderType',
})

export type CredentialProviderType = Static<typeof CredentialProviderTypeSchema>

export const RegistryCredentialSchema = Type.Object(
  {
    credential: Type.Intersect([
      NonEmptyStringSchema,
      Type.Any({
        description:
          '<p> The Amazon Resource Name (ARN) or name of credentials created using Secrets Manager. </p> <note> <p> The <code>credential</code> can use the name of the credentials only if they exist in your current Amazon Web Services Region. </p> </note>',
      }),
    ]),
    credentialProvider: Type.Intersect([
      CredentialProviderTypeSchema,
      Type.Any({
        description:
          ' The service that created the credentials to access a private Docker registry. The valid value, SECRETS_MANAGER, is for Secrets Manager. ',
      }),
    ]),
  },
  {
    ref: 'RegistryCredential',
    description:
      '<p> Information about credentials that provide access to a private Docker registry. When this is set: </p> <ul> <li> <p> <code>imagePullCredentialsType</code> must be set to <code>SERVICE_ROLE</code>. </p> </li> <li> <p> images cannot be curated or an Amazon ECR image.</p> </li> </ul> <p> For more information, see <a href="https://docs.aws.amazon.com/codebuild/latest/userguide/sample-private-registry.html">Private Registry with Secrets Manager Sample for CodeBuild</a>. </p>',
  },
)

export type RegistryCredential = Static<typeof RegistryCredentialSchema>

export const ImagePullCredentialsTypeSchema = Type.Union(
  [Type.Literal('CODEBUILD'), Type.Literal('SERVICE_ROLE')],
  { ref: 'ImagePullCredentialsType' },
)

export type ImagePullCredentialsType = Static<typeof ImagePullCredentialsTypeSchema>

export const ProjectEnvironmentSchema = Type.Object(
  {
    type: Type.Intersect([
      EnvironmentTypeSchema,
      Type.Any({
        description:
          '<p>The type of build environment to use for related builds.</p> <ul> <li> <p>The environment type <code>ARM_CONTAINER</code> is available only in regions US East (N. Virginia), US East (Ohio), US West (Oregon), EU (Ireland), Asia Pacific (Mumbai), Asia Pacific (Tokyo), Asia Pacific (Sydney), and EU (Frankfurt).</p> </li> <li> <p>The environment type <code>LINUX_CONTAINER</code> with compute type <code>build.general1.2xlarge</code> is available only in regions US East (N. Virginia), US East (Ohio), US West (Oregon), Canada (Central), EU (Ireland), EU (London), EU (Frankfurt), Asia Pacific (Tokyo), Asia Pacific (Seoul), Asia Pacific (Singapore), Asia Pacific (Sydney), China (Beijing), and China (Ningxia).</p> </li> <li> <p>The environment type <code>LINUX_GPU_CONTAINER</code> is available only in regions US East (N. Virginia), US East (Ohio), US West (Oregon), Canada (Central), EU (Ireland), EU (London), EU (Frankfurt), Asia Pacific (Tokyo), Asia Pacific (Seoul), Asia Pacific (Singapore), Asia Pacific (Sydney) , China (Beijing), and China (Ningxia).</p> </li> </ul> <ul> <li> <p>The environment types <code>WINDOWS_CONTAINER</code> and <code>WINDOWS_SERVER_2019_CONTAINER</code> are available only in regions US East (N. Virginia), US East (Ohio), US West (Oregon), and EU (Ireland).</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/codebuild/latest/userguide/build-env-ref-compute-types.html">Build environment compute types</a> in the <i>CodeBuild user guide</i>.</p>',
      }),
    ]),
    image: Type.Intersect([
      NonEmptyStringSchema,
      Type.Any({
        description:
          '<p>The image tag or image digest that identifies the Docker image to use for this build project. Use the following formats:</p> <ul> <li> <p>For an image tag: <code>&lt;registry&gt;/&lt;repository&gt;:&lt;tag&gt;</code>. For example, in the Docker repository that CodeBuild uses to manage its Docker images, this would be <code>aws/codebuild/standard:4.0</code>. </p> </li> <li> <p>For an image digest: <code>&lt;registry&gt;/&lt;repository&gt;@&lt;digest&gt;</code>. For example, to specify an image with the digest "sha256:cbbf2f9a99b47fc460d422812b6a5adff7dfee951d8fa2e4a98caa0382cfbdbf," use <code>&lt;registry&gt;/&lt;repository&gt;@sha256:cbbf2f9a99b47fc460d422812b6a5adff7dfee951d8fa2e4a98caa0382cfbdbf</code>.</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/codebuild/latest/userguide/build-env-ref-available.html">Docker images provided by CodeBuild</a> in the <i>CodeBuild user guide</i>.</p>',
      }),
    ]),
    computeType: Type.Intersect([
      ComputeTypeSchema,
      Type.Any({
        description:
          '<p>Information about the compute resources the build project uses. Available values include:</p> <ul> <li> <p> <code>BUILD_GENERAL1_SMALL</code>: Use up to 3 GB memory and 2 vCPUs for builds.</p> </li> <li> <p> <code>BUILD_GENERAL1_MEDIUM</code>: Use up to 7 GB memory and 4 vCPUs for builds.</p> </li> <li> <p> <code>BUILD_GENERAL1_LARGE</code>: Use up to 16 GB memory and 8 vCPUs for builds, depending on your environment type.</p> </li> <li> <p> <code>BUILD_GENERAL1_2XLARGE</code>: Use up to 145 GB memory, 72 vCPUs, and 824 GB of SSD storage for builds. This compute type supports Docker images up to 100 GB uncompressed.</p> </li> </ul> <p> If you use <code>BUILD_GENERAL1_LARGE</code>: </p> <ul> <li> <p> For environment type <code>LINUX_CONTAINER</code>, you can use up to 15 GB memory and 8 vCPUs for builds. </p> </li> <li> <p> For environment type <code>LINUX_GPU_CONTAINER</code>, you can use up to 255 GB memory, 32 vCPUs, and 4 NVIDIA Tesla V100 GPUs for builds.</p> </li> <li> <p> For environment type <code>ARM_CONTAINER</code>, you can use up to 16 GB memory and 8 vCPUs on ARM-based processors for builds.</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/codebuild/latest/userguide/build-env-ref-compute-types.html">Build Environment Compute Types</a> in the <i>CodeBuild User Guide.</i> </p>',
      }),
    ]),
    environmentVariables: Type.Optional(
      Type.Intersect([
        EnvironmentVariablesSchema,
        Type.Any({
          description:
            'A set of environment variables to make available to builds for this build project.',
        }),
      ]),
    ),
    privilegedMode: Type.Optional(
      Type.Intersect([
        WrapperBooleanSchema,
        Type.Any({
          description:
            '<p>Enables running the Docker daemon inside a Docker container. Set to true only if the build project is used to build Docker images. Otherwise, a build that attempts to interact with the Docker daemon fails. The default setting is <code>false</code>.</p> <p>You can initialize the Docker daemon during the install phase of your build by adding one of the following sets of commands to the install phase of your buildspec file:</p> <p>If the operating system\'s base image is Ubuntu Linux:</p> <p> <code>- nohup /usr/local/bin/dockerd --host=unix:///var/run/docker.sock --host=tcp://0.0.0.0:2375 --storage-driver=overlay&amp;</code> </p> <p> <code>- timeout 15 sh -c "until docker info; do echo .; sleep 1; done"</code> </p> <p>If the operating system\'s base image is Alpine Linux and the previous command does not work, add the <code>-t</code> argument to <code>timeout</code>:</p> <p> <code>- nohup /usr/local/bin/dockerd --host=unix:///var/run/docker.sock --host=tcp://0.0.0.0:2375 --storage-driver=overlay&amp;</code> </p> <p> <code>- timeout -t 15 sh -c "until docker info; do echo .; sleep 1; done"</code> </p>',
        }),
      ]),
    ),
    certificate: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The ARN of the Amazon S3 bucket, path prefix, and object key that contains the PEM-encoded certificate for the build project. For more information, see <a href="https://docs.aws.amazon.com/codebuild/latest/userguide/create-project-cli.html#cli.environment.certificate">certificate</a> in the <i>CodeBuild User Guide</i>.',
        }),
      ]),
    ),
    registryCredential: Type.Optional(
      Type.Intersect([
        RegistryCredentialSchema,
        Type.Any({ description: ' The credentials for access to a private registry.' }),
      ]),
    ),
    imagePullCredentialsType: Type.Optional(
      Type.Intersect([
        ImagePullCredentialsTypeSchema,
        Type.Any({
          description:
            "<p> The type of credentials CodeBuild uses to pull images in your build. There are two valid values: </p> <ul> <li> <p> <code>CODEBUILD</code> specifies that CodeBuild uses its own credentials. This requires that you modify your ECR repository policy to trust CodeBuild service principal. </p> </li> <li> <p> <code>SERVICE_ROLE</code> specifies that CodeBuild uses your build project's service role. </p> </li> </ul> <p> When you use a cross-account or private registry image, you must use SERVICE_ROLE credentials. When you use an CodeBuild curated image, you must use CODEBUILD credentials. </p>",
        }),
      ]),
    ),
  },
  {
    ref: 'ProjectEnvironment',
    description: 'Information about the build environment of the build project.',
  },
)

export type ProjectEnvironment = Static<typeof ProjectEnvironmentSchema>

export const LogsConfigStatusTypeSchema = Type.Union(
  [Type.Literal('ENABLED'), Type.Literal('DISABLED')],
  { ref: 'LogsConfigStatusType' },
)

export type LogsConfigStatusType = Static<typeof LogsConfigStatusTypeSchema>

export const CloudWatchLogsConfigSchema = Type.Object(
  {
    status: Type.Intersect([
      LogsConfigStatusTypeSchema,
      Type.Any({
        description:
          '<p>The current status of the logs in CloudWatch Logs for a build project. Valid values are:</p> <ul> <li> <p> <code>ENABLED</code>: CloudWatch Logs are enabled for this build project.</p> </li> <li> <p> <code>DISABLED</code>: CloudWatch Logs are not enabled for this build project.</p> </li> </ul>',
      }),
    ]),
    groupName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' The group name of the logs in CloudWatch Logs. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/Working-with-log-groups-and-streams.html">Working with Log Groups and Log Streams</a>. ',
        }),
      ]),
    ),
    streamName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' The prefix of the stream name of the CloudWatch Logs. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/Working-with-log-groups-and-streams.html">Working with Log Groups and Log Streams</a>. ',
        }),
      ]),
    ),
  },
  {
    ref: 'CloudWatchLogsConfig',
    description: ' Information about CloudWatch Logs for a build project. ',
  },
)

export type CloudWatchLogsConfig = Static<typeof CloudWatchLogsConfigSchema>

export const S3LogsConfigSchema = Type.Object(
  {
    status: Type.Intersect([
      LogsConfigStatusTypeSchema,
      Type.Any({
        description:
          '<p>The current status of the S3 build logs. Valid values are:</p> <ul> <li> <p> <code>ENABLED</code>: S3 build logs are enabled for this build project.</p> </li> <li> <p> <code>DISABLED</code>: S3 build logs are not enabled for this build project.</p> </li> </ul>',
      }),
    ]),
    location: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' The ARN of an S3 bucket and the path prefix for S3 logs. If your Amazon S3 bucket name is <code>my-bucket</code>, and your path prefix is <code>build-log</code>, then acceptable formats are <code>my-bucket/build-log</code> or <code>arn:aws:s3:::my-bucket/build-log</code>. ',
        }),
      ]),
    ),
    encryptionDisabled: Type.Optional(
      Type.Intersect([
        WrapperBooleanSchema,
        Type.Any({
          description:
            ' Set to true if you do not want your S3 build log output encrypted. By default S3 build logs are encrypted. ',
        }),
      ]),
    ),
    bucketOwnerAccess: Type.Optional(BucketOwnerAccessSchema),
  },
  { ref: 'S3LogsConfig', description: ' Information about S3 logs for a build project. ' },
)

export type S3LogsConfig = Static<typeof S3LogsConfigSchema>

export const LogsConfigSchema = Type.Object(
  {
    cloudWatchLogs: Type.Optional(
      Type.Intersect([
        CloudWatchLogsConfigSchema,
        Type.Any({
          description:
            ' Information about CloudWatch Logs for a build project. CloudWatch Logs are enabled by default. ',
        }),
      ]),
    ),
    s3Logs: Type.Optional(
      Type.Intersect([
        S3LogsConfigSchema,
        Type.Any({
          description:
            ' Information about logs built to an S3 bucket for a build project. S3 logs are not enabled by default. ',
        }),
      ]),
    ),
  },
  {
    ref: 'LogsConfig',
    description:
      ' Information about logs for a build project. These can be logs in CloudWatch Logs, built in a specified S3 bucket, or both. ',
  },
)

export type LogsConfig = Static<typeof LogsConfigSchema>

export const WrapperIntSchema = Type.Integer({ ref: 'WrapperInt' })

export type WrapperInt = Static<typeof WrapperIntSchema>

export const BooleanSchema = Type.Boolean({ ref: 'Boolean' })

export type Boolean = Static<typeof BooleanSchema>

export const SubnetsSchema = Type.Array(NonEmptyStringSchema, { ref: 'Subnets', maxItems: 16 })

export type Subnets = Static<typeof SubnetsSchema>

export const SecurityGroupIdsSchema = Type.Array(NonEmptyStringSchema, {
  ref: 'SecurityGroupIds',
  maxItems: 5,
})

export type SecurityGroupIds = Static<typeof SecurityGroupIdsSchema>

export const VpcConfigSchema = Type.Object(
  {
    vpcId: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The ID of the Amazon VPC.' }),
      ]),
    ),
    subnets: Type.Optional(
      Type.Intersect([
        SubnetsSchema,
        Type.Any({ description: 'A list of one or more subnet IDs in your Amazon VPC.' }),
      ]),
    ),
    securityGroupIds: Type.Optional(
      Type.Intersect([
        SecurityGroupIdsSchema,
        Type.Any({ description: 'A list of one or more security groups IDs in your Amazon VPC.' }),
      ]),
    ),
  },
  {
    ref: 'VpcConfig',
    description: 'Information about the VPC configuration that CodeBuild accesses.',
  },
)

export type VpcConfig = Static<typeof VpcConfigSchema>

export const FileSystemTypeSchema = Type.Literal('EFS', { ref: 'FileSystemType' })

export type FileSystemType = Static<typeof FileSystemTypeSchema>

export const ProjectFileSystemLocationSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Intersect([
        FileSystemTypeSchema,
        Type.Any({
          description: ' The type of the file system. The one supported type is <code>EFS</code>. ',
        }),
      ]),
    ),
    location: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>A string that specifies the location of the file system created by Amazon EFS. Its format is <code>efs-dns-name:/directory-path</code>. You can find the DNS name of file system when you view it in the Amazon EFS console. The directory path is a path to a directory in the file system that CodeBuild mounts. For example, if the DNS name of a file system is <code>fs-abcd1234.efs.us-west-2.amazonaws.com</code>, and its mount directory is <code>my-efs-mount-directory</code>, then the <code>location</code> is <code>fs-abcd1234.efs.us-west-2.amazonaws.com:/my-efs-mount-directory</code>. </p> <p>The directory path in the format <code>efs-dns-name:/directory-path</code> is optional. If you do not specify a directory path, the location is only the DNS name and CodeBuild mounts the entire file system. </p>',
        }),
      ]),
    ),
    mountPoint: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The location in the container where you mount the file system. ',
        }),
      ]),
    ),
    identifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The name used to access a file system created by Amazon EFS. CodeBuild creates an environment variable by appending the <code>identifier</code> in all capital letters to <code>CODEBUILD_</code>. For example, if you specify <code>my_efs</code> for <code>identifier</code>, a new environment variable is create named <code>CODEBUILD_MY_EFS</code>. </p> <p> The <code>identifier</code> is used to mount your file system. </p>',
        }),
      ]),
    ),
    mountOptions: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' The mount options for a file system created by Amazon EFS. The default mount options used by CodeBuild are <code>nfsvers=4.1,rsize=1048576,wsize=1048576,hard,timeo=600,retrans=2</code>. For more information, see <a href="https://docs.aws.amazon.com/efs/latest/ug/mounting-fs-nfs-mount-settings.html">Recommended NFS Mount Options</a>. ',
        }),
      ]),
    ),
  },
  {
    ref: 'ProjectFileSystemLocation',
    description:
      ' Information about a file system created by Amazon Elastic File System (EFS). For more information, see <a href="https://docs.aws.amazon.com/efs/latest/ug/whatisefs.html">What Is Amazon Elastic File System?</a> ',
  },
)

export type ProjectFileSystemLocation = Static<typeof ProjectFileSystemLocationSchema>

export const ProjectFileSystemLocationsSchema = Type.Array(ProjectFileSystemLocationSchema, {
  ref: 'ProjectFileSystemLocations',
})

export type ProjectFileSystemLocations = Static<typeof ProjectFileSystemLocationsSchema>

export const ComputeTypesAllowedSchema = Type.Array(NonEmptyStringSchema, {
  ref: 'ComputeTypesAllowed',
})

export type ComputeTypesAllowed = Static<typeof ComputeTypesAllowedSchema>

export const BatchRestrictionsSchema = Type.Object(
  {
    maximumBuildsAllowed: Type.Optional(
      Type.Intersect([
        WrapperIntSchema,
        Type.Any({ description: 'Specifies the maximum number of builds allowed.' }),
      ]),
    ),
    computeTypesAllowed: Type.Optional(
      Type.Intersect([
        ComputeTypesAllowedSchema,
        Type.Any({
          description:
            'An array of strings that specify the compute types that are allowed for the batch build. See <a href="https://docs.aws.amazon.com/codebuild/latest/userguide/build-env-ref-compute-types.html">Build environment compute types</a> in the <i>CodeBuild User Guide</i> for these values. ',
        }),
      ]),
    ),
  },
  { ref: 'BatchRestrictions', description: 'Specifies restrictions for the batch build.' },
)

export type BatchRestrictions = Static<typeof BatchRestrictionsSchema>

export const BatchReportModeTypeSchema = Type.Union(
  [Type.Literal('REPORT_INDIVIDUAL_BUILDS'), Type.Literal('REPORT_AGGREGATED_BATCH')],
  { ref: 'BatchReportModeType' },
)

export type BatchReportModeType = Static<typeof BatchReportModeTypeSchema>

export const ProjectBuildBatchConfigSchema = Type.Object(
  {
    serviceRole: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'Specifies the service role ARN for the batch build project.' }),
      ]),
    ),
    combineArtifacts: Type.Optional(
      Type.Intersect([
        WrapperBooleanSchema,
        Type.Any({
          description:
            'Specifies if the build artifacts for the batch build should be combined into a single artifact location.',
        }),
      ]),
    ),
    restrictions: Type.Optional(
      Type.Intersect([
        BatchRestrictionsSchema,
        Type.Any({
          description:
            'A <code>BatchRestrictions</code> object that specifies the restrictions for the batch build.',
        }),
      ]),
    ),
    timeoutInMins: Type.Optional(
      Type.Intersect([
        WrapperIntSchema,
        Type.Any({
          description:
            'Specifies the maximum amount of time, in minutes, that the batch build must be completed in.',
        }),
      ]),
    ),
    batchReportMode: Type.Optional(
      Type.Intersect([
        BatchReportModeTypeSchema,
        Type.Any({
          description:
            '<p>Specifies how build status reports are sent to the source provider for the batch build. This property is only used when the source provider for your project is Bitbucket, GitHub, or GitHub Enterprise, and your project is configured to report build statuses to the source provider.</p> <dl> <dt>REPORT_AGGREGATED_BATCH</dt> <dd> <p>(Default) Aggregate all of the build statuses into a single status report.</p> </dd> <dt>REPORT_INDIVIDUAL_BUILDS</dt> <dd> <p>Send a separate status report for each individual build.</p> </dd> </dl>',
        }),
      ]),
    ),
  },
  {
    ref: 'ProjectBuildBatchConfig',
    description: 'Contains configuration information about a batch build project.',
  },
)

export type ProjectBuildBatchConfig = Static<typeof ProjectBuildBatchConfigSchema>

export const IdentifiersSchema = Type.Array(NonEmptyStringSchema, { ref: 'Identifiers' })

export type Identifiers = Static<typeof IdentifiersSchema>

export const ArtifactsTypeSchema = Type.Union(
  [Type.Literal('CODEPIPELINE'), Type.Literal('S3'), Type.Literal('NO_ARTIFACTS')],
  { ref: 'ArtifactsType' },
)

export type ArtifactsType = Static<typeof ArtifactsTypeSchema>

export const ResolvedArtifactSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Intersect([
        ArtifactsTypeSchema,
        Type.Any({ description: 'Specifies the type of artifact.' }),
      ]),
    ),
    location: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The location of the artifact.' })]),
    ),
    identifier: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The identifier of the artifact.' })]),
    ),
  },
  {
    ref: 'ResolvedArtifact',
    description:
      'Represents a resolved build artifact. A resolved artifact is an artifact that is built and deployed to the destination, such as Amazon S3.',
  },
)

export type ResolvedArtifact = Static<typeof ResolvedArtifactSchema>

export const ResolvedSecondaryArtifactsSchema = Type.Array(ResolvedArtifactSchema, {
  ref: 'ResolvedSecondaryArtifacts',
})

export type ResolvedSecondaryArtifacts = Static<typeof ResolvedSecondaryArtifactsSchema>

export const BuildSummarySchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The batch build ARN.' })]),
    ),
    requestedOn: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'When the build was started, expressed in Unix time format.' }),
      ]),
    ),
    buildStatus: Type.Optional(
      Type.Intersect([
        StatusTypeSchema,
        Type.Any({
          description:
            '<p>The status of the build group.</p> <dl> <dt>FAILED</dt> <dd> <p>The build group failed.</p> </dd> <dt>FAULT</dt> <dd> <p>The build group faulted.</p> </dd> <dt>IN_PROGRESS</dt> <dd> <p>The build group is still in progress.</p> </dd> <dt>STOPPED</dt> <dd> <p>The build group stopped.</p> </dd> <dt>SUCCEEDED</dt> <dd> <p>The build group succeeded.</p> </dd> <dt>TIMED_OUT</dt> <dd> <p>The build group timed out.</p> </dd> </dl>',
        }),
      ]),
    ),
    primaryArtifact: Type.Optional(
      Type.Intersect([
        ResolvedArtifactSchema,
        Type.Any({
          description:
            'A <code>ResolvedArtifact</code> object that represents the primary build artifacts for the build group.',
        }),
      ]),
    ),
    secondaryArtifacts: Type.Optional(
      Type.Intersect([
        ResolvedSecondaryArtifactsSchema,
        Type.Any({
          description:
            'An array of <code>ResolvedArtifact</code> objects that represents the secondary build artifacts for the build group.',
        }),
      ]),
    ),
  },
  { ref: 'BuildSummary', description: 'Contains summary information about a batch build group.' },
)

export type BuildSummary = Static<typeof BuildSummarySchema>

export const BuildSummariesSchema = Type.Array(BuildSummarySchema, { ref: 'BuildSummaries' })

export type BuildSummaries = Static<typeof BuildSummariesSchema>

export const BuildGroupSchema = Type.Object(
  {
    identifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Contains the identifier of the build group.' }),
      ]),
    ),
    dependsOn: Type.Optional(
      Type.Intersect([
        IdentifiersSchema,
        Type.Any({
          description:
            'An array of strings that contain the identifiers of the build groups that this build group depends on.',
        }),
      ]),
    ),
    ignoreFailure: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Specifies if failures in this build group can be ignored.' }),
      ]),
    ),
    currentBuildSummary: Type.Optional(
      Type.Intersect([
        BuildSummarySchema,
        Type.Any({
          description:
            'A <code>BuildSummary</code> object that contains a summary of the current build group.',
        }),
      ]),
    ),
    priorBuildSummaryList: Type.Optional(
      Type.Intersect([
        BuildSummariesSchema,
        Type.Any({
          description:
            'An array of <code>BuildSummary</code> objects that contain summaries of previous build groups.',
        }),
      ]),
    ),
  },
  {
    ref: 'BuildGroup',
    description:
      'Contains information about a batch build build group. Build groups are used to combine builds that can run in parallel, while still being able to set dependencies on other build groups.',
  },
)

export type BuildGroup = Static<typeof BuildGroupSchema>

export const BuildGroupsSchema = Type.Array(BuildGroupSchema, { ref: 'BuildGroups' })

export type BuildGroups = Static<typeof BuildGroupsSchema>

export const BuildBatchSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The identifier of the batch build.' }),
      ]),
    ),
    arn: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The ARN of the batch build.' }),
      ]),
    ),
    startTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date and time that the batch build started.' }),
      ]),
    ),
    endTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date and time that the batch build ended.' }),
      ]),
    ),
    currentPhase: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The current phase of the batch build.' }),
      ]),
    ),
    buildBatchStatus: Type.Optional(
      Type.Intersect([
        StatusTypeSchema,
        Type.Any({ description: 'The status of the batch build.' }),
      ]),
    ),
    sourceVersion: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The identifier of the version of the source code to be built.' }),
      ]),
    ),
    resolvedSourceVersion: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            "<p>The identifier of the resolved version of this batch build's source code.</p> <ul> <li> <p>For CodeCommit, GitHub, GitHub Enterprise, and BitBucket, the commit ID.</p> </li> <li> <p>For CodePipeline, the source revision provided by CodePipeline.</p> </li> <li> <p>For Amazon S3, this does not apply.</p> </li> </ul>",
        }),
      ]),
    ),
    projectName: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The name of the batch build project.' }),
      ]),
    ),
    phases: Type.Optional(
      Type.Intersect([
        BuildBatchPhasesSchema,
        Type.Any({
          description:
            'An array of <code>BuildBatchPhase</code> objects the specify the phases of the batch build.',
        }),
      ]),
    ),
    source: Type.Optional(ProjectSourceSchema),
    secondarySources: Type.Optional(
      Type.Intersect([
        ProjectSourcesSchema,
        Type.Any({
          description:
            'An array of <code>ProjectSource</code> objects that define the sources for the batch build.',
        }),
      ]),
    ),
    secondarySourceVersions: Type.Optional(
      Type.Intersect([
        ProjectSecondarySourceVersionsSchema,
        Type.Any({
          description:
            "<p>An array of <code>ProjectSourceVersion</code> objects. Each <code>ProjectSourceVersion</code> must be one of: </p> <ul> <li> <p>For CodeCommit: the commit ID, branch, or Git tag to use.</p> </li> <li> <p>For GitHub: the commit ID, pull request ID, branch name, or tag name that corresponds to the version of the source code you want to build. If a pull request ID is specified, it must use the format <code>pr/pull-request-ID</code> (for example, <code>pr/25</code>). If a branch name is specified, the branch's HEAD commit ID is used. If not specified, the default branch's HEAD commit ID is used.</p> </li> <li> <p>For Bitbucket: the commit ID, branch name, or tag name that corresponds to the version of the source code you want to build. If a branch name is specified, the branch's HEAD commit ID is used. If not specified, the default branch's HEAD commit ID is used.</p> </li> <li> <p>For Amazon S3: the version ID of the object that represents the build input ZIP file to use.</p> </li> </ul>",
        }),
      ]),
    ),
    artifacts: Type.Optional(
      Type.Intersect([
        BuildArtifactsSchema,
        Type.Any({
          description:
            'A <code>BuildArtifacts</code> object the defines the build artifacts for this batch build.',
        }),
      ]),
    ),
    secondaryArtifacts: Type.Optional(
      Type.Intersect([
        BuildArtifactsListSchema,
        Type.Any({
          description:
            'An array of <code>BuildArtifacts</code> objects the define the build artifacts for this batch build.',
        }),
      ]),
    ),
    cache: Type.Optional(ProjectCacheSchema),
    environment: Type.Optional(ProjectEnvironmentSchema),
    serviceRole: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The name of a service role used for builds in the batch.' }),
      ]),
    ),
    logConfig: Type.Optional(LogsConfigSchema),
    buildTimeoutInMinutes: Type.Optional(
      Type.Intersect([
        WrapperIntSchema,
        Type.Any({
          description:
            'Specifies the maximum amount of time, in minutes, that the build in a batch must be completed in.',
        }),
      ]),
    ),
    queuedTimeoutInMinutes: Type.Optional(
      Type.Intersect([
        WrapperIntSchema,
        Type.Any({
          description:
            'Specifies the amount of time, in minutes, that the batch build is allowed to be queued before it times out.',
        }),
      ]),
    ),
    complete: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Indicates if the batch build is complete.' }),
      ]),
    ),
    initiator: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>The entity that started the batch build. Valid values include:</p> <ul> <li> <p>If CodePipeline started the build, the pipeline's name (for example, <code>codepipeline/my-demo-pipeline</code>).</p> </li> <li> <p>If an IAM user started the build, the user's name.</p> </li> <li> <p>If the Jenkins plugin for CodeBuild started the build, the string <code>CodeBuild-Jenkins-Plugin</code>.</p> </li> </ul>",
        }),
      ]),
    ),
    vpcConfig: Type.Optional(VpcConfigSchema),
    encryptionKey: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            "<p>The Key Management Service customer master key (CMK) to be used for encrypting the batch build output artifacts.</p> <note> <p>You can use a cross-account KMS key to encrypt the build output artifacts if your service role has permission to that key. </p> </note> <p>You can specify either the Amazon Resource Name (ARN) of the CMK or, if available, the CMK's alias (using the format <code>alias/&lt;alias-name&gt;</code>).</p>",
        }),
      ]),
    ),
    buildBatchNumber: Type.Optional(
      Type.Intersect([
        WrapperLongSchema,
        Type.Any({
          description:
            'The number of the batch build. For each project, the <code>buildBatchNumber</code> of its first batch build is <code>1</code>. The <code>buildBatchNumber</code> of each subsequent batch build is incremented by <code>1</code>. If a batch build is deleted, the <code>buildBatchNumber</code> of other batch builds does not change.',
        }),
      ]),
    ),
    fileSystemLocations: Type.Optional(
      Type.Intersect([
        ProjectFileSystemLocationsSchema,
        Type.Any({
          description:
            'An array of <code>ProjectFileSystemLocation</code> objects for the batch build project. A <code>ProjectFileSystemLocation</code> object specifies the <code>identifier</code>, <code>location</code>, <code>mountOptions</code>, <code>mountPoint</code>, and <code>type</code> of a file system created using Amazon Elastic File System. ',
        }),
      ]),
    ),
    buildBatchConfig: Type.Optional(ProjectBuildBatchConfigSchema),
    buildGroups: Type.Optional(
      Type.Intersect([
        BuildGroupsSchema,
        Type.Any({
          description:
            'An array of <code>BuildGroup</code> objects that define the build groups for the batch build.',
        }),
      ]),
    ),
    debugSessionEnabled: Type.Optional(
      Type.Intersect([
        WrapperBooleanSchema,
        Type.Any({
          description:
            'Specifies if session debugging is enabled for this batch build. For more information, see <a href="https://docs.aws.amazon.com/codebuild/latest/userguide/session-manager.html">Viewing a running build in Session Manager</a>. Batch session debugging is not supported for matrix batch builds.',
        }),
      ]),
    ),
  },
  { ref: 'BuildBatch', description: 'Contains information about a batch build.' },
)

export type BuildBatch = Static<typeof BuildBatchSchema>

export const BuildBatchesSchema = Type.Array(BuildBatchSchema, {
  ref: 'BuildBatches',
  minItems: 0,
  maxItems: 100,
})

export type BuildBatches = Static<typeof BuildBatchesSchema>

export const BuildBatchIdsSchema = Type.Array(NonEmptyStringSchema, {
  ref: 'BuildBatchIds',
  minItems: 0,
  maxItems: 100,
})

export type BuildBatchIds = Static<typeof BuildBatchIdsSchema>

export const BatchGetBuildBatchesOutputSchema = Type.Object(
  {
    buildBatches: Type.Optional(
      Type.Intersect([
        BuildBatchesSchema,
        Type.Any({
          description:
            'An array of <code>BuildBatch</code> objects that represent the retrieved batch builds.',
        }),
      ]),
    ),
    buildBatchesNotFound: Type.Optional(
      Type.Intersect([
        BuildBatchIdsSchema,
        Type.Any({
          description:
            'An array that contains the identifiers of any batch builds that are not found.',
        }),
      ]),
    ),
  },
  { ref: 'BatchGetBuildBatchesOutput' },
)

export type BatchGetBuildBatchesOutput = Static<typeof BatchGetBuildBatchesOutputSchema>

export const BatchGetBuildBatchesInputSchema = Type.Object(
  {
    ids: Type.Intersect([
      BuildBatchIdsSchema,
      Type.Any({ description: 'An array that contains the batch build identifiers to retrieve.' }),
    ]),
  },
  { ref: 'BatchGetBuildBatchesInput' },
)

export type BatchGetBuildBatchesInput = Static<typeof BatchGetBuildBatchesInputSchema>

export const BuildPhaseTypeSchema = Type.Union(
  [
    Type.Literal('SUBMITTED'),
    Type.Literal('QUEUED'),
    Type.Literal('PROVISIONING'),
    Type.Literal('DOWNLOAD_SOURCE'),
    Type.Literal('INSTALL'),
    Type.Literal('PRE_BUILD'),
    Type.Literal('BUILD'),
    Type.Literal('POST_BUILD'),
    Type.Literal('UPLOAD_ARTIFACTS'),
    Type.Literal('FINALIZING'),
    Type.Literal('COMPLETED'),
  ],
  { ref: 'BuildPhaseType' },
)

export type BuildPhaseType = Static<typeof BuildPhaseTypeSchema>

export const BuildPhaseSchema = Type.Object(
  {
    phaseType: Type.Optional(
      Type.Intersect([
        BuildPhaseTypeSchema,
        Type.Any({
          description:
            '<p>The name of the build phase. Valid values include:</p> <dl> <dt>BUILD</dt> <dd> <p>Core build activities typically occur in this build phase.</p> </dd> <dt>COMPLETED</dt> <dd> <p>The build has been completed.</p> </dd> <dt>DOWNLOAD_SOURCE</dt> <dd> <p>Source code is being downloaded in this build phase.</p> </dd> <dt>FINALIZING</dt> <dd> <p>The build process is completing in this build phase.</p> </dd> <dt>INSTALL</dt> <dd> <p>Installation activities typically occur in this build phase.</p> </dd> <dt>POST_BUILD</dt> <dd> <p>Post-build activities typically occur in this build phase.</p> </dd> <dt>PRE_BUILD</dt> <dd> <p>Pre-build activities typically occur in this build phase.</p> </dd> <dt>PROVISIONING</dt> <dd> <p>The build environment is being set up.</p> </dd> <dt>QUEUED</dt> <dd> <p>The build has been submitted and is queued behind other submitted builds.</p> </dd> <dt>SUBMITTED</dt> <dd> <p>The build has been submitted.</p> </dd> <dt>UPLOAD_ARTIFACTS</dt> <dd> <p>Build output artifacts are being uploaded to the output location.</p> </dd> </dl>',
        }),
      ]),
    ),
    phaseStatus: Type.Optional(
      Type.Intersect([
        StatusTypeSchema,
        Type.Any({
          description:
            '<p>The current status of the build phase. Valid values include:</p> <dl> <dt>FAILED</dt> <dd> <p>The build phase failed.</p> </dd> <dt>FAULT</dt> <dd> <p>The build phase faulted.</p> </dd> <dt>IN_PROGRESS</dt> <dd> <p>The build phase is still in progress.</p> </dd> <dt>STOPPED</dt> <dd> <p>The build phase stopped.</p> </dd> <dt>SUCCEEDED</dt> <dd> <p>The build phase succeeded.</p> </dd> <dt>TIMED_OUT</dt> <dd> <p>The build phase timed out.</p> </dd> </dl>',
        }),
      ]),
    ),
    startTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'When the build phase started, expressed in Unix time format.' }),
      ]),
    ),
    endTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'When the build phase ended, expressed in Unix time format.' }),
      ]),
    ),
    durationInSeconds: Type.Optional(
      Type.Intersect([
        WrapperLongSchema,
        Type.Any({
          description:
            "How long, in seconds, between the starting and ending times of the build's phase.",
        }),
      ]),
    ),
    contexts: Type.Optional(
      Type.Intersect([
        PhaseContextsSchema,
        Type.Any({
          description:
            'Additional information about a build phase, especially to help troubleshoot a failed build.',
        }),
      ]),
    ),
  },
  { ref: 'BuildPhase', description: 'Information about a stage for a build.' },
)

export type BuildPhase = Static<typeof BuildPhaseSchema>

export const BuildPhasesSchema = Type.Array(BuildPhaseSchema, { ref: 'BuildPhases' })

export type BuildPhases = Static<typeof BuildPhasesSchema>

export const LogsLocationSchema = Type.Object(
  {
    groupName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the CloudWatch Logs group for the build logs.' }),
      ]),
    ),
    streamName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the CloudWatch Logs stream for the build logs.' }),
      ]),
    ),
    deepLink: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The URL to an individual build log in CloudWatch Logs.' }),
      ]),
    ),
    s3DeepLink: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: ' The URL to a build log in an S3 bucket. ' }),
      ]),
    ),
    cloudWatchLogsArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' The ARN of CloudWatch Logs for a build project. Its format is <code>arn:${Partition}:logs:${Region}:${Account}:log-group:${LogGroupName}:log-stream:${LogStreamName}</code>. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/list_amazoncloudwatchlogs.html#amazoncloudwatchlogs-resources-for-iam-policies">Resources Defined by CloudWatch Logs</a>. ',
        }),
      ]),
    ),
    s3LogsArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' The ARN of S3 logs for a build project. Its format is <code>arn:${Partition}:s3:::${BucketName}/${ObjectName}</code>. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/list_amazons3.html#amazons3-resources-for-iam-policies">Resources Defined by Amazon S3</a>. ',
        }),
      ]),
    ),
    cloudWatchLogs: Type.Optional(
      Type.Intersect([
        CloudWatchLogsConfigSchema,
        Type.Any({ description: ' Information about CloudWatch Logs for a build project. ' }),
      ]),
    ),
    s3Logs: Type.Optional(
      Type.Intersect([
        S3LogsConfigSchema,
        Type.Any({ description: ' Information about S3 logs for a build project. ' }),
      ]),
    ),
  },
  { ref: 'LogsLocation', description: 'Information about build logs in CloudWatch Logs.' },
)

export type LogsLocation = Static<typeof LogsLocationSchema>

export const NetworkInterfaceSchema = Type.Object(
  {
    subnetId: Type.Optional(
      Type.Intersect([NonEmptyStringSchema, Type.Any({ description: 'The ID of the subnet.' })]),
    ),
    networkInterfaceId: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The ID of the network interface.' }),
      ]),
    ),
  },
  { ref: 'NetworkInterface', description: 'Describes a network interface.' },
)

export type NetworkInterface = Static<typeof NetworkInterfaceSchema>

export const ExportedEnvironmentVariableSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The name of the exported environment variable.' }),
      ]),
    ),
    value: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The value assigned to the exported environment variable.' }),
      ]),
    ),
  },
  {
    ref: 'ExportedEnvironmentVariable',
    description:
      '<p>Contains information about an exported environment variable. </p> <p>Exported environment variables are used in conjunction with CodePipeline to export environment variables from the current build stage to subsequent stages in the pipeline. For more information, see <a href="https://docs.aws.amazon.com/codepipeline/latest/userguide/actions-variables.html">Working with variables</a> in the <i>CodePipeline User Guide</i>.</p> <note> <p> During a build, the value of a variable is available starting with the <code>install</code> phase. It can be updated between the start of the <code>install</code> phase and the end of the <code>post_build</code> phase. After the <code>post_build</code> phase ends, the value of exported variables cannot change.</p> </note>',
  },
)

export type ExportedEnvironmentVariable = Static<typeof ExportedEnvironmentVariableSchema>

export const ExportedEnvironmentVariablesSchema = Type.Array(ExportedEnvironmentVariableSchema, {
  ref: 'ExportedEnvironmentVariables',
})

export type ExportedEnvironmentVariables = Static<typeof ExportedEnvironmentVariablesSchema>

export const BuildReportArnsSchema = Type.Array(StringSchema, { ref: 'BuildReportArns' })

export type BuildReportArns = Static<typeof BuildReportArnsSchema>

export const DebugSessionSchema = Type.Object(
  {
    sessionEnabled: Type.Optional(
      Type.Intersect([
        WrapperBooleanSchema,
        Type.Any({ description: 'Specifies if session debugging is enabled for this build.' }),
      ]),
    ),
    sessionTarget: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            'Contains the identifier of the Session Manager session used for the build. To work with the paused build, you open this session to examine, control, and resume the build.',
        }),
      ]),
    ),
  },
  {
    ref: 'DebugSession',
    description:
      'Contains information about the debug session for a build. For more information, see <a href="https://docs.aws.amazon.com/codebuild/latest/userguide/session-manager.html">Viewing a running build in Session Manager</a>.',
  },
)

export type DebugSession = Static<typeof DebugSessionSchema>

export const BuildSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The unique ID for the build.' }),
      ]),
    ),
    arn: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the build.' }),
      ]),
    ),
    buildNumber: Type.Optional(
      Type.Intersect([
        WrapperLongSchema,
        Type.Any({
          description:
            'The number of the build. For each project, the <code>buildNumber</code> of its first build is <code>1</code>. The <code>buildNumber</code> of each subsequent build is incremented by <code>1</code>. If a build is deleted, the <code>buildNumber</code> of other builds does not change.',
        }),
      ]),
    ),
    startTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'When the build process started, expressed in Unix time format.' }),
      ]),
    ),
    endTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'When the build process ended, expressed in Unix time format.' }),
      ]),
    ),
    currentPhase: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The current build phase.' })]),
    ),
    buildStatus: Type.Optional(
      Type.Intersect([
        StatusTypeSchema,
        Type.Any({
          description:
            '<p>The current status of the build. Valid values include:</p> <ul> <li> <p> <code>FAILED</code>: The build failed.</p> </li> <li> <p> <code>FAULT</code>: The build faulted.</p> </li> <li> <p> <code>IN_PROGRESS</code>: The build is still in progress.</p> </li> <li> <p> <code>STOPPED</code>: The build stopped.</p> </li> <li> <p> <code>SUCCEEDED</code>: The build succeeded.</p> </li> <li> <p> <code>TIMED_OUT</code>: The build timed out.</p> </li> </ul>',
        }),
      ]),
    ),
    sourceVersion: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            '<p>Any version identifier for the version of the source code to be built. If <code>sourceVersion</code> is specified at the project level, then this <code>sourceVersion</code> (at the build level) takes precedence. </p> <p> For more information, see <a href="https://docs.aws.amazon.com/codebuild/latest/userguide/sample-source-version.html">Source Version Sample with CodeBuild</a> in the <i>CodeBuild User Guide</i>. </p>',
        }),
      ]),
    ),
    resolvedSourceVersion: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            "<p> An identifier for the version of this build's source code. </p> <ul> <li> <p> For CodeCommit, GitHub, GitHub Enterprise, and BitBucket, the commit ID. </p> </li> <li> <p> For CodePipeline, the source revision provided by CodePipeline. </p> </li> <li> <p> For Amazon S3, this does not apply. </p> </li> </ul>",
        }),
      ]),
    ),
    projectName: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The name of the CodeBuild project.' }),
      ]),
    ),
    phases: Type.Optional(
      Type.Intersect([
        BuildPhasesSchema,
        Type.Any({
          description:
            'Information about all previous build phases that are complete and information about any current build phase that is not yet complete.',
        }),
      ]),
    ),
    source: Type.Optional(
      Type.Intersect([
        ProjectSourceSchema,
        Type.Any({ description: 'Information about the source code to be built.' }),
      ]),
    ),
    secondarySources: Type.Optional(
      Type.Intersect([
        ProjectSourcesSchema,
        Type.Any({ description: ' An array of <code>ProjectSource</code> objects. ' }),
      ]),
    ),
    secondarySourceVersions: Type.Optional(
      Type.Intersect([
        ProjectSecondarySourceVersionsSchema,
        Type.Any({
          description:
            "<p> An array of <code>ProjectSourceVersion</code> objects. Each <code>ProjectSourceVersion</code> must be one of: </p> <ul> <li> <p>For CodeCommit: the commit ID, branch, or Git tag to use.</p> </li> <li> <p>For GitHub: the commit ID, pull request ID, branch name, or tag name that corresponds to the version of the source code you want to build. If a pull request ID is specified, it must use the format <code>pr/pull-request-ID</code> (for example, <code>pr/25</code>). If a branch name is specified, the branch's HEAD commit ID is used. If not specified, the default branch's HEAD commit ID is used.</p> </li> <li> <p>For Bitbucket: the commit ID, branch name, or tag name that corresponds to the version of the source code you want to build. If a branch name is specified, the branch's HEAD commit ID is used. If not specified, the default branch's HEAD commit ID is used.</p> </li> <li> <p>For Amazon S3: the version ID of the object that represents the build input ZIP file to use.</p> </li> </ul>",
        }),
      ]),
    ),
    artifacts: Type.Optional(
      Type.Intersect([
        BuildArtifactsSchema,
        Type.Any({ description: 'Information about the output artifacts for the build.' }),
      ]),
    ),
    secondaryArtifacts: Type.Optional(
      Type.Intersect([
        BuildArtifactsListSchema,
        Type.Any({ description: ' An array of <code>ProjectArtifacts</code> objects. ' }),
      ]),
    ),
    cache: Type.Optional(
      Type.Intersect([
        ProjectCacheSchema,
        Type.Any({ description: 'Information about the cache for the build.' }),
      ]),
    ),
    environment: Type.Optional(
      Type.Intersect([
        ProjectEnvironmentSchema,
        Type.Any({ description: 'Information about the build environment for this build.' }),
      ]),
    ),
    serviceRole: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The name of a service role used for this build.' }),
      ]),
    ),
    logs: Type.Optional(
      Type.Intersect([
        LogsLocationSchema,
        Type.Any({ description: "Information about the build's logs in CloudWatch Logs." }),
      ]),
    ),
    timeoutInMinutes: Type.Optional(
      Type.Intersect([
        WrapperIntSchema,
        Type.Any({
          description:
            'How long, in minutes, for CodeBuild to wait before timing out this build if it does not get marked as completed.',
        }),
      ]),
    ),
    queuedTimeoutInMinutes: Type.Optional(
      Type.Intersect([
        WrapperIntSchema,
        Type.Any({
          description:
            ' The number of minutes a build is allowed to be queued before it times out. ',
        }),
      ]),
    ),
    buildComplete: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'Whether the build is complete. True if complete; otherwise, false.',
        }),
      ]),
    ),
    initiator: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>The entity that started the build. Valid values include:</p> <ul> <li> <p>If CodePipeline started the build, the pipeline's name (for example, <code>codepipeline/my-demo-pipeline</code>).</p> </li> <li> <p>If an IAM user started the build, the user's name (for example, <code>MyUserName</code>).</p> </li> <li> <p>If the Jenkins plugin for CodeBuild started the build, the string <code>CodeBuild-Jenkins-Plugin</code>.</p> </li> </ul>",
        }),
      ]),
    ),
    vpcConfig: Type.Optional(
      Type.Intersect([
        VpcConfigSchema,
        Type.Any({
          description:
            'If your CodeBuild project accesses resources in an Amazon VPC, you provide this parameter that identifies the VPC ID and the list of security group IDs and subnet IDs. The security groups and subnets must belong to the same VPC. You must provide at least one security group and one subnet ID.',
        }),
      ]),
    ),
    networkInterface: Type.Optional(
      Type.Intersect([
        NetworkInterfaceSchema,
        Type.Any({ description: 'Describes a network interface.' }),
      ]),
    ),
    encryptionKey: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            "<p>The Key Management Service customer master key (CMK) to be used for encrypting the build output artifacts.</p> <note> <p> You can use a cross-account KMS key to encrypt the build output artifacts if your service role has permission to that key. </p> </note> <p>You can specify either the Amazon Resource Name (ARN) of the CMK or, if available, the CMK's alias (using the format <code>alias/&lt;alias-name&gt;</code>).</p>",
        }),
      ]),
    ),
    exportedEnvironmentVariables: Type.Optional(
      Type.Intersect([
        ExportedEnvironmentVariablesSchema,
        Type.Any({
          description:
            '<p>A list of exported environment variables for this build.</p> <p>Exported environment variables are used in conjunction with CodePipeline to export environment variables from the current build stage to subsequent stages in the pipeline. For more information, see <a href="https://docs.aws.amazon.com/codepipeline/latest/userguide/actions-variables.html">Working with variables</a> in the <i>CodePipeline User Guide</i>.</p>',
        }),
      ]),
    ),
    reportArns: Type.Optional(
      Type.Intersect([
        BuildReportArnsSchema,
        Type.Any({ description: " An array of the ARNs associated with this build's reports. " }),
      ]),
    ),
    fileSystemLocations: Type.Optional(
      Type.Intersect([
        ProjectFileSystemLocationsSchema,
        Type.Any({
          description:
            ' An array of <code>ProjectFileSystemLocation</code> objects for a CodeBuild build project. A <code>ProjectFileSystemLocation</code> object specifies the <code>identifier</code>, <code>location</code>, <code>mountOptions</code>, <code>mountPoint</code>, and <code>type</code> of a file system created using Amazon Elastic File System. ',
        }),
      ]),
    ),
    debugSession: Type.Optional(
      Type.Intersect([
        DebugSessionSchema,
        Type.Any({ description: 'Contains information about the debug session for this build.' }),
      ]),
    ),
    buildBatchArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The ARN of the batch build that this build is a member of, if applicable.',
        }),
      ]),
    ),
  },
  { ref: 'Build', description: 'Information about a build.' },
)

export type Build = Static<typeof BuildSchema>

export const BuildsSchema = Type.Array(BuildSchema, { ref: 'Builds' })

export type Builds = Static<typeof BuildsSchema>

export const BatchGetBuildsOutputSchema = Type.Object(
  {
    builds: Type.Optional(
      Type.Intersect([
        BuildsSchema,
        Type.Any({ description: 'Information about the requested builds.' }),
      ]),
    ),
    buildsNotFound: Type.Optional(
      Type.Intersect([
        BuildIdsSchema,
        Type.Any({ description: 'The IDs of builds for which information could not be found.' }),
      ]),
    ),
  },
  { ref: 'BatchGetBuildsOutput' },
)

export type BatchGetBuildsOutput = Static<typeof BatchGetBuildsOutputSchema>

export const BatchGetBuildsInputSchema = Type.Object(
  { ids: Type.Intersect([BuildIdsSchema, Type.Any({ description: 'The IDs of the builds.' })]) },
  { ref: 'BatchGetBuildsInput' },
)

export type BatchGetBuildsInput = Static<typeof BatchGetBuildsInputSchema>

export const ProjectNameSchema = Type.String({
  ref: 'ProjectName',
  pattern: '[A-Za-z0-9][A-Za-z0-9\\-_]{1,254}',
  minLength: 2,
  maxLength: 255,
})

export type ProjectName = Static<typeof ProjectNameSchema>

export const ProjectDescriptionSchema = Type.String({
  ref: 'ProjectDescription',
  minLength: 0,
  maxLength: 255,
})

export type ProjectDescription = Static<typeof ProjectDescriptionSchema>

export const ArtifactNamespaceSchema = Type.Union(
  [Type.Literal('NONE'), Type.Literal('BUILD_ID')],
  { ref: 'ArtifactNamespace' },
)

export type ArtifactNamespace = Static<typeof ArtifactNamespaceSchema>

export const ArtifactPackagingSchema = Type.Union([Type.Literal('NONE'), Type.Literal('ZIP')], {
  ref: 'ArtifactPackaging',
})

export type ArtifactPackaging = Static<typeof ArtifactPackagingSchema>

export const ProjectArtifactsSchema = Type.Object(
  {
    type: Type.Intersect([
      ArtifactsTypeSchema,
      Type.Any({
        description:
          '<p>The type of build output artifact. Valid values include:</p> <ul> <li> <p> <code>CODEPIPELINE</code>: The build project has build output generated through CodePipeline. </p> <note> <p>The <code>CODEPIPELINE</code> type is not supported for <code>secondaryArtifacts</code>.</p> </note> </li> <li> <p> <code>NO_ARTIFACTS</code>: The build project does not produce any build output.</p> </li> <li> <p> <code>S3</code>: The build project stores build output in Amazon S3.</p> </li> </ul>',
      }),
    ]),
    location: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>Information about the build output artifact location:</p> <ul> <li> <p>If <code>type</code> is set to <code>CODEPIPELINE</code>, CodePipeline ignores this value if specified. This is because CodePipeline manages its build output locations instead of CodeBuild.</p> </li> <li> <p>If <code>type</code> is set to <code>NO_ARTIFACTS</code>, this value is ignored if specified, because no build output is produced.</p> </li> <li> <p>If <code>type</code> is set to <code>S3</code>, this is the name of the output bucket.</p> </li> </ul>',
        }),
      ]),
    ),
    path: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>Along with <code>namespaceType</code> and <code>name</code>, the pattern that CodeBuild uses to name and store the output artifact:</p> <ul> <li> <p>If <code>type</code> is set to <code>CODEPIPELINE</code>, CodePipeline ignores this value if specified. This is because CodePipeline manages its build output names instead of CodeBuild.</p> </li> <li> <p>If <code>type</code> is set to <code>NO_ARTIFACTS</code>, this value is ignored if specified, because no build output is produced.</p> </li> <li> <p>If <code>type</code> is set to <code>S3</code>, this is the path to the output artifact. If <code>path</code> is not specified, <code>path</code> is not used.</p> </li> </ul> <p>For example, if <code>path</code> is set to <code>MyArtifacts</code>, <code>namespaceType</code> is set to <code>NONE</code>, and <code>name</code> is set to <code>MyArtifact.zip</code>, the output artifact is stored in the output bucket at <code>MyArtifacts/MyArtifact.zip</code>.</p>',
        }),
      ]),
    ),
    namespaceType: Type.Optional(
      Type.Intersect([
        ArtifactNamespaceSchema,
        Type.Any({
          description:
            '<p>Along with <code>path</code> and <code>name</code>, the pattern that CodeBuild uses to determine the name and location to store the output artifact:</p> <ul> <li> <p>If <code>type</code> is set to <code>CODEPIPELINE</code>, CodePipeline ignores this value if specified. This is because CodePipeline manages its build output names instead of CodeBuild.</p> </li> <li> <p>If <code>type</code> is set to <code>NO_ARTIFACTS</code>, this value is ignored if specified, because no build output is produced.</p> </li> <li> <p>If <code>type</code> is set to <code>S3</code>, valid values include:</p> <ul> <li> <p> <code>BUILD_ID</code>: Include the build ID in the location of the build output artifact.</p> </li> <li> <p> <code>NONE</code>: Do not include the build ID. This is the default if <code>namespaceType</code> is not specified.</p> </li> </ul> </li> </ul> <p>For example, if <code>path</code> is set to <code>MyArtifacts</code>, <code>namespaceType</code> is set to <code>BUILD_ID</code>, and <code>name</code> is set to <code>MyArtifact.zip</code>, the output artifact is stored in <code>MyArtifacts/&lt;build-ID&gt;/MyArtifact.zip</code>.</p>',
        }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>Along with <code>path</code> and <code>namespaceType</code>, the pattern that CodeBuild uses to name and store the output artifact:</p> <ul> <li> <p>If <code>type</code> is set to <code>CODEPIPELINE</code>, CodePipeline ignores this value if specified. This is because CodePipeline manages its build output names instead of CodeBuild.</p> </li> <li> <p>If <code>type</code> is set to <code>NO_ARTIFACTS</code>, this value is ignored if specified, because no build output is produced.</p> </li> <li> <p>If <code>type</code> is set to <code>S3</code>, this is the name of the output artifact object. If you set the name to be a forward slash ("/"), the artifact is stored in the root of the output bucket.</p> </li> </ul> <p>For example:</p> <ul> <li> <p> If <code>path</code> is set to <code>MyArtifacts</code>, <code>namespaceType</code> is set to <code>BUILD_ID</code>, and <code>name</code> is set to <code>MyArtifact.zip</code>, then the output artifact is stored in <code>MyArtifacts/&lt;build-ID&gt;/MyArtifact.zip</code>. </p> </li> <li> <p> If <code>path</code> is empty, <code>namespaceType</code> is set to <code>NONE</code>, and <code>name</code> is set to "<code>/</code>", the output artifact is stored in the root of the output bucket. </p> </li> <li> <p> If <code>path</code> is set to <code>MyArtifacts</code>, <code>namespaceType</code> is set to <code>BUILD_ID</code>, and <code>name</code> is set to "<code>/</code>", the output artifact is stored in <code>MyArtifacts/&lt;build-ID&gt;</code>. </p> </li> </ul>',
        }),
      ]),
    ),
    packaging: Type.Optional(
      Type.Intersect([
        ArtifactPackagingSchema,
        Type.Any({
          description:
            '<p>The type of build output artifact to create:</p> <ul> <li> <p>If <code>type</code> is set to <code>CODEPIPELINE</code>, CodePipeline ignores this value if specified. This is because CodePipeline manages its build output artifacts instead of CodeBuild.</p> </li> <li> <p>If <code>type</code> is set to <code>NO_ARTIFACTS</code>, this value is ignored if specified, because no build output is produced.</p> </li> <li> <p>If <code>type</code> is set to <code>S3</code>, valid values include:</p> <ul> <li> <p> <code>NONE</code>: CodeBuild creates in the output bucket a folder that contains the build output. This is the default if <code>packaging</code> is not specified.</p> </li> <li> <p> <code>ZIP</code>: CodeBuild creates in the output bucket a ZIP file that contains the build output.</p> </li> </ul> </li> </ul>',
        }),
      ]),
    ),
    overrideArtifactName: Type.Optional(
      Type.Intersect([
        WrapperBooleanSchema,
        Type.Any({
          description:
            ' If this flag is set, a name specified in the buildspec file overrides the artifact name. The name specified in a buildspec file is calculated at build time and uses the Shell Command Language. For example, you can append a date and time to your artifact name so that it is always unique. ',
        }),
      ]),
    ),
    encryptionDisabled: Type.Optional(
      Type.Intersect([
        WrapperBooleanSchema,
        Type.Any({
          description:
            ' Set to true if you do not want your output artifacts encrypted. This option is valid only if your artifacts type is Amazon S3. If this is set with another artifacts type, an invalidInputException is thrown. ',
        }),
      ]),
    ),
    artifactIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: ' An identifier for this artifact definition. ' }),
      ]),
    ),
    bucketOwnerAccess: Type.Optional(BucketOwnerAccessSchema),
  },
  {
    ref: 'ProjectArtifacts',
    description: 'Information about the build output artifacts for the build project.',
  },
)

export type ProjectArtifacts = Static<typeof ProjectArtifactsSchema>

export const ProjectArtifactsListSchema = Type.Array(ProjectArtifactsSchema, {
  ref: 'ProjectArtifactsList',
  minItems: 0,
  maxItems: 12,
})

export type ProjectArtifactsList = Static<typeof ProjectArtifactsListSchema>

export const TimeOutSchema = Type.Integer({ ref: 'TimeOut', minimum: 5, maximum: 480 })

export type TimeOut = Static<typeof TimeOutSchema>

export const KeyInputSchema = Type.String({
  ref: 'KeyInput',
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=@+\\-]*)$',
  minLength: 1,
  maxLength: 127,
})

export type KeyInput = Static<typeof KeyInputSchema>

export const ValueInputSchema = Type.String({
  ref: 'ValueInput',
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=@+\\-]*)$',
  minLength: 0,
  maxLength: 255,
})

export type ValueInput = Static<typeof ValueInputSchema>

export const TagSchema = Type.Object(
  {
    key: Type.Optional(
      Type.Intersect([KeyInputSchema, Type.Any({ description: "The tag's key." })]),
    ),
    value: Type.Optional(
      Type.Intersect([ValueInputSchema, Type.Any({ description: "The tag's value." })]),
    ),
  },
  {
    ref: 'Tag',
    description:
      '<p>A tag, consisting of a key and a value.</p> <p>This tag is available for use by Amazon Web Services services that support tags in CodeBuild.</p>',
  },
)

export type Tag = Static<typeof TagSchema>

export const TagListSchema = Type.Array(TagSchema, { ref: 'TagList', minItems: 0, maxItems: 50 })

export type TagList = Static<typeof TagListSchema>

export const WebhookFilterTypeSchema = Type.Union(
  [
    Type.Literal('EVENT'),
    Type.Literal('BASE_REF'),
    Type.Literal('HEAD_REF'),
    Type.Literal('ACTOR_ACCOUNT_ID'),
    Type.Literal('FILE_PATH'),
    Type.Literal('COMMIT_MESSAGE'),
  ],
  { ref: 'WebhookFilterType' },
)

export type WebhookFilterType = Static<typeof WebhookFilterTypeSchema>

export const WebhookFilterSchema = Type.Object(
  {
    type: Type.Intersect([
      WebhookFilterTypeSchema,
      Type.Any({
        description:
          '<p> The type of webhook filter. There are six webhook filter types: <code>EVENT</code>, <code>ACTOR_ACCOUNT_ID</code>, <code>HEAD_REF</code>, <code>BASE_REF</code>, <code>FILE_PATH</code>, and <code>COMMIT_MESSAGE</code>. </p> <dl> <dt> EVENT </dt> <dd> <p> A webhook event triggers a build when the provided <code>pattern</code> matches one of five event types: <code>PUSH</code>, <code>PULL_REQUEST_CREATED</code>, <code>PULL_REQUEST_UPDATED</code>, <code>PULL_REQUEST_REOPENED</code>, and <code>PULL_REQUEST_MERGED</code>. The <code>EVENT</code> patterns are specified as a comma-separated string. For example, <code>PUSH, PULL_REQUEST_CREATED, PULL_REQUEST_UPDATED</code> filters all push, pull request created, and pull request updated events. </p> <note> <p> The <code>PULL_REQUEST_REOPENED</code> works with GitHub and GitHub Enterprise only. </p> </note> </dd> <dt> ACTOR_ACCOUNT_ID </dt> <dd> <p> A webhook event triggers a build when a GitHub, GitHub Enterprise, or Bitbucket account ID matches the regular expression <code>pattern</code>. </p> </dd> <dt> HEAD_REF </dt> <dd> <p> A webhook event triggers a build when the head reference matches the regular expression <code>pattern</code>. For example, <code>refs/heads/branch-name</code> and <code>refs/tags/tag-name</code>. </p> <p> Works with GitHub and GitHub Enterprise push, GitHub and GitHub Enterprise pull request, Bitbucket push, and Bitbucket pull request events. </p> </dd> <dt> BASE_REF </dt> <dd> <p> A webhook event triggers a build when the base reference matches the regular expression <code>pattern</code>. For example, <code>refs/heads/branch-name</code>. </p> <note> <p> Works with pull request events only. </p> </note> </dd> <dt> FILE_PATH </dt> <dd> <p> A webhook triggers a build when the path of a changed file matches the regular expression <code>pattern</code>. </p> <note> <p> Works with GitHub and Bitbucket events push and pull requests events. Also works with GitHub Enterprise push events, but does not work with GitHub Enterprise pull request events. </p> </note> </dd> <dt>COMMIT_MESSAGE</dt> <dd> <p>A webhook triggers a build when the head commit message matches the regular expression <code>pattern</code>.</p> <note> <p> Works with GitHub and Bitbucket events push and pull requests events. Also works with GitHub Enterprise push events, but does not work with GitHub Enterprise pull request events. </p> </note> </dd> </dl>',
      }),
    ]),
    pattern: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p> For a <code>WebHookFilter</code> that uses <code>EVENT</code> type, a comma-separated string that specifies one or more events. For example, the webhook filter <code>PUSH, PULL_REQUEST_CREATED, PULL_REQUEST_UPDATED</code> allows all push, pull request created, and pull request updated events to trigger a build. </p> <p> For a <code>WebHookFilter</code> that uses any of the other filter types, a regular expression pattern. For example, a <code>WebHookFilter</code> that uses <code>HEAD_REF</code> for its <code>type</code> and the pattern <code>^refs/heads/</code> triggers a build when the head reference is a branch with a reference name <code>refs/heads/branch-name</code>. </p>',
      }),
    ]),
    excludeMatchedPattern: Type.Optional(
      Type.Intersect([
        WrapperBooleanSchema,
        Type.Any({
          description:
            ' Used to indicate that the <code>pattern</code> determines which webhook events do not trigger a build. If true, then a webhook event that does not match the <code>pattern</code> triggers a build. If false, then a webhook event that matches the <code>pattern</code> triggers a build. ',
        }),
      ]),
    ),
  },
  {
    ref: 'WebhookFilter',
    description: ' A filter used to determine which webhooks trigger a build. ',
  },
)

export type WebhookFilter = Static<typeof WebhookFilterSchema>

export const FilterGroupSchema = Type.Array(WebhookFilterSchema, { ref: 'FilterGroup' })

export type FilterGroup = Static<typeof FilterGroupSchema>

export const FilterGroupsSchema = Type.Array(FilterGroupSchema, { ref: 'FilterGroups' })

export type FilterGroups = Static<typeof FilterGroupsSchema>

export const WebhookBuildTypeSchema = Type.Union(
  [Type.Literal('BUILD'), Type.Literal('BUILD_BATCH')],
  { ref: 'WebhookBuildType' },
)

export type WebhookBuildType = Static<typeof WebhookBuildTypeSchema>

export const WebhookSchema = Type.Object(
  {
    url: Type.Optional(
      Type.Intersect([NonEmptyStringSchema, Type.Any({ description: 'The URL to the webhook.' })]),
    ),
    payloadUrl: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The CodeBuild endpoint where webhook events are sent.' }),
      ]),
    ),
    secret: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            '<p>The secret token of the associated repository. </p> <note> <p>A Bitbucket webhook does not support <code>secret</code>. </p> </note>',
        }),
      ]),
    ),
    branchFilter: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>A regular expression used to determine which repository branches are built when a webhook is triggered. If the name of a branch matches the regular expression, then it is built. If <code>branchFilter</code> is empty, then all branches are built.</p> <note> <p>It is recommended that you use <code>filterGroups</code> instead of <code>branchFilter</code>. </p> </note>',
        }),
      ]),
    ),
    filterGroups: Type.Optional(
      Type.Intersect([
        FilterGroupsSchema,
        Type.Any({
          description:
            '<p>An array of arrays of <code>WebhookFilter</code> objects used to determine which webhooks are triggered. At least one <code>WebhookFilter</code> in the array must specify <code>EVENT</code> as its <code>type</code>. </p> <p>For a build to be triggered, at least one filter group in the <code>filterGroups</code> array must pass. For a filter group to pass, each of its filters must pass. </p>',
        }),
      ]),
    ),
    buildType: Type.Optional(
      Type.Intersect([
        WebhookBuildTypeSchema,
        Type.Any({ description: 'Specifies the type of build this webhook will trigger.' }),
      ]),
    ),
    lastModifiedSecret: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            "A timestamp that indicates the last time a repository's secret token was modified. ",
        }),
      ]),
    ),
  },
  {
    ref: 'Webhook',
    description:
      'Information about a webhook that connects repository events to a build project in CodeBuild.',
  },
)

export type Webhook = Static<typeof WebhookSchema>

export const ProjectBadgeSchema = Type.Object(
  {
    badgeEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            "Set this to true to generate a publicly accessible URL for your project's build badge.",
        }),
      ]),
    ),
    badgeRequestUrl: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The publicly-accessible URL through which you can access the build badge for your project. ',
        }),
      ]),
    ),
  },
  { ref: 'ProjectBadge', description: 'Information about the build badge for the build project.' },
)

export type ProjectBadge = Static<typeof ProjectBadgeSchema>

export const ProjectVisibilityTypeSchema = Type.Union(
  [Type.Literal('PUBLIC_READ'), Type.Literal('PRIVATE')],
  {
    ref: 'ProjectVisibilityType',
    description:
      "<p>Specifies the visibility of the project's builds. Possible values are:</p> <dl> <dt>PUBLIC_READ</dt> <dd> <p>The project builds are visible to the public.</p> </dd> <dt>PRIVATE</dt> <dd> <p>The project builds are not visible to the public.</p> </dd> </dl>",
  },
)

export type ProjectVisibilityType = Static<typeof ProjectVisibilityTypeSchema>

export const ProjectSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        ProjectNameSchema,
        Type.Any({ description: 'The name of the build project.' }),
      ]),
    ),
    arn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the build project.' }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        ProjectDescriptionSchema,
        Type.Any({ description: 'A description that makes the build project easy to identify.' }),
      ]),
    ),
    source: Type.Optional(
      Type.Intersect([
        ProjectSourceSchema,
        Type.Any({
          description: 'Information about the build input source code for this build project.',
        }),
      ]),
    ),
    secondarySources: Type.Optional(
      Type.Intersect([
        ProjectSourcesSchema,
        Type.Any({ description: 'An array of <code>ProjectSource</code> objects. ' }),
      ]),
    ),
    sourceVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>A version of the build input to be built for this project. If not specified, the latest version is used. If specified, it must be one of:</p> <ul> <li> <p>For CodeCommit: the commit ID, branch, or Git tag to use.</p> </li> <li> <p>For GitHub: the commit ID, pull request ID, branch name, or tag name that corresponds to the version of the source code you want to build. If a pull request ID is specified, it must use the format <code>pr/pull-request-ID</code> (for example <code>pr/25</code>). If a branch name is specified, the branch's HEAD commit ID is used. If not specified, the default branch's HEAD commit ID is used.</p> </li> <li> <p>For Bitbucket: the commit ID, branch name, or tag name that corresponds to the version of the source code you want to build. If a branch name is specified, the branch's HEAD commit ID is used. If not specified, the default branch's HEAD commit ID is used.</p> </li> <li> <p>For Amazon S3: the version ID of the object that represents the build input ZIP file to use.</p> </li> </ul> <p>If <code>sourceVersion</code> is specified at the build level, then that version takes precedence over this <code>sourceVersion</code> (at the project level). </p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/codebuild/latest/userguide/sample-source-version.html\">Source Version Sample with CodeBuild</a> in the <i>CodeBuild User Guide</i>. </p>",
        }),
      ]),
    ),
    secondarySourceVersions: Type.Optional(
      Type.Intersect([
        ProjectSecondarySourceVersionsSchema,
        Type.Any({
          description:
            'An array of <code>ProjectSourceVersion</code> objects. If <code>secondarySourceVersions</code> is specified at the build level, then they take over these <code>secondarySourceVersions</code> (at the project level). ',
        }),
      ]),
    ),
    artifacts: Type.Optional(
      Type.Intersect([
        ProjectArtifactsSchema,
        Type.Any({
          description: 'Information about the build output artifacts for the build project.',
        }),
      ]),
    ),
    secondaryArtifacts: Type.Optional(
      Type.Intersect([
        ProjectArtifactsListSchema,
        Type.Any({ description: 'An array of <code>ProjectArtifacts</code> objects. ' }),
      ]),
    ),
    cache: Type.Optional(
      Type.Intersect([
        ProjectCacheSchema,
        Type.Any({ description: 'Information about the cache for the build project.' }),
      ]),
    ),
    environment: Type.Optional(
      Type.Intersect([
        ProjectEnvironmentSchema,
        Type.Any({
          description: 'Information about the build environment for this build project.',
        }),
      ]),
    ),
    serviceRole: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            'The ARN of the IAM role that enables CodeBuild to interact with dependent Amazon Web Services services on behalf of the Amazon Web Services account.',
        }),
      ]),
    ),
    timeoutInMinutes: Type.Optional(
      Type.Intersect([
        TimeOutSchema,
        Type.Any({
          description:
            'How long, in minutes, from 5 to 480 (8 hours), for CodeBuild to wait before timing out any related build that did not get marked as completed. The default is 60 minutes.',
        }),
      ]),
    ),
    queuedTimeoutInMinutes: Type.Optional(
      Type.Intersect([
        TimeOutSchema,
        Type.Any({
          description:
            'The number of minutes a build is allowed to be queued before it times out. ',
        }),
      ]),
    ),
    encryptionKey: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            "<p>The Key Management Service customer master key (CMK) to be used for encrypting the build output artifacts.</p> <note> <p>You can use a cross-account KMS key to encrypt the build output artifacts if your service role has permission to that key. </p> </note> <p>You can specify either the Amazon Resource Name (ARN) of the CMK or, if available, the CMK's alias (using the format <code>alias/&lt;alias-name&gt;</code>). If you don't specify a value, CodeBuild uses the managed CMK for Amazon Simple Storage Service (Amazon S3). </p>",
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            '<p>A list of tag key and value pairs associated with this build project.</p> <p>These tags are available for use by Amazon Web Services services that support CodeBuild build project tags.</p>',
        }),
      ]),
    ),
    created: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'When the build project was created, expressed in Unix time format.',
        }),
      ]),
    ),
    lastModified: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            "When the build project's settings were last modified, expressed in Unix time format.",
        }),
      ]),
    ),
    webhook: Type.Optional(
      Type.Intersect([
        WebhookSchema,
        Type.Any({
          description:
            'Information about a webhook that connects repository events to a build project in CodeBuild.',
        }),
      ]),
    ),
    vpcConfig: Type.Optional(
      Type.Intersect([
        VpcConfigSchema,
        Type.Any({
          description: 'Information about the VPC configuration that CodeBuild accesses.',
        }),
      ]),
    ),
    badge: Type.Optional(
      Type.Intersect([
        ProjectBadgeSchema,
        Type.Any({ description: 'Information about the build badge for the build project.' }),
      ]),
    ),
    logsConfig: Type.Optional(
      Type.Intersect([
        LogsConfigSchema,
        Type.Any({
          description:
            'Information about logs for the build project. A project can create logs in CloudWatch Logs, an S3 bucket, or both. ',
        }),
      ]),
    ),
    fileSystemLocations: Type.Optional(
      Type.Intersect([
        ProjectFileSystemLocationsSchema,
        Type.Any({
          description:
            ' An array of <code>ProjectFileSystemLocation</code> objects for a CodeBuild build project. A <code>ProjectFileSystemLocation</code> object specifies the <code>identifier</code>, <code>location</code>, <code>mountOptions</code>, <code>mountPoint</code>, and <code>type</code> of a file system created using Amazon Elastic File System. ',
        }),
      ]),
    ),
    buildBatchConfig: Type.Optional(
      Type.Intersect([
        ProjectBuildBatchConfigSchema,
        Type.Any({
          description:
            'A <a>ProjectBuildBatchConfig</a> object that defines the batch build options for the project.',
        }),
      ]),
    ),
    concurrentBuildLimit: Type.Optional(
      Type.Intersect([
        WrapperIntSchema,
        Type.Any({
          description:
            '<p>The maximum number of concurrent builds that are allowed for this project.</p> <p>New builds are only started if the current number of builds is less than or equal to this limit. If the current build count meets this limit, new builds are throttled and are not run.</p>',
        }),
      ]),
    ),
    projectVisibility: Type.Optional(ProjectVisibilityTypeSchema),
    publicProjectAlias: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description: 'Contains the project identifier used with the public build APIs. ',
        }),
      ]),
    ),
    resourceAccessRole: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            "The ARN of the IAM role that enables CodeBuild to access the CloudWatch Logs and Amazon S3 artifacts for the project's builds.",
        }),
      ]),
    ),
  },
  { ref: 'Project', description: 'Information about a build project.' },
)

export type Project = Static<typeof ProjectSchema>

export const ProjectsSchema = Type.Array(ProjectSchema, { ref: 'Projects' })

export type Projects = Static<typeof ProjectsSchema>

export const ProjectNamesSchema = Type.Array(NonEmptyStringSchema, {
  ref: 'ProjectNames',
  minItems: 1,
  maxItems: 100,
})

export type ProjectNames = Static<typeof ProjectNamesSchema>

export const BatchGetProjectsOutputSchema = Type.Object(
  {
    projects: Type.Optional(
      Type.Intersect([
        ProjectsSchema,
        Type.Any({ description: 'Information about the requested build projects.' }),
      ]),
    ),
    projectsNotFound: Type.Optional(
      Type.Intersect([
        ProjectNamesSchema,
        Type.Any({
          description: 'The names of build projects for which information could not be found.',
        }),
      ]),
    ),
  },
  { ref: 'BatchGetProjectsOutput' },
)

export type BatchGetProjectsOutput = Static<typeof BatchGetProjectsOutputSchema>

export const BatchGetProjectsInputSchema = Type.Object(
  {
    names: Type.Intersect([
      ProjectNamesSchema,
      Type.Any({
        description:
          'The names or ARNs of the build projects. To get information about a project shared with your Amazon Web Services account, its ARN must be specified. You cannot specify a shared project using its name.',
      }),
    ]),
  },
  { ref: 'BatchGetProjectsInput' },
)

export type BatchGetProjectsInput = Static<typeof BatchGetProjectsInputSchema>

export const ReportGroupNameSchema = Type.String({
  ref: 'ReportGroupName',
  minLength: 2,
  maxLength: 128,
})

export type ReportGroupName = Static<typeof ReportGroupNameSchema>

export const ReportTypeSchema = Type.Union([Type.Literal('TEST'), Type.Literal('CODE_COVERAGE')], {
  ref: 'ReportType',
})

export type ReportType = Static<typeof ReportTypeSchema>

export const ReportExportConfigTypeSchema = Type.Union(
  [Type.Literal('S3'), Type.Literal('NO_EXPORT')],
  { ref: 'ReportExportConfigType' },
)

export type ReportExportConfigType = Static<typeof ReportExportConfigTypeSchema>

export const ReportPackagingTypeSchema = Type.Union([Type.Literal('ZIP'), Type.Literal('NONE')], {
  ref: 'ReportPackagingType',
})

export type ReportPackagingType = Static<typeof ReportPackagingTypeSchema>

export const S3ReportExportConfigSchema = Type.Object(
  {
    bucket: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description: ' The name of the S3 bucket where the raw data of a report are exported. ',
        }),
      ]),
    ),
    bucketOwner: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Web Services account identifier of the owner of the Amazon S3 bucket. This allows report data to be exported to an Amazon S3 bucket that is owned by an account other than the account running the build.',
        }),
      ]),
    ),
    path: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: " The path to the exported report's raw data results. " }),
      ]),
    ),
    packaging: Type.Optional(
      Type.Intersect([
        ReportPackagingTypeSchema,
        Type.Any({
          description:
            '<p> The type of build output artifact to create. Valid values include: </p> <ul> <li> <p> <code>NONE</code>: CodeBuild creates the raw data in the output bucket. This is the default if packaging is not specified. </p> </li> <li> <p> <code>ZIP</code>: CodeBuild creates a ZIP file with the raw data in the output bucket. </p> </li> </ul>',
        }),
      ]),
    ),
    encryptionKey: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: " The encryption key for the report's encrypted raw data. " }),
      ]),
    ),
    encryptionDisabled: Type.Optional(
      Type.Intersect([
        WrapperBooleanSchema,
        Type.Any({
          description: ' A boolean value that specifies if the results of a report are encrypted. ',
        }),
      ]),
    ),
  },
  {
    ref: 'S3ReportExportConfig',
    description: ' Information about the S3 bucket where the raw data of a report are exported. ',
  },
)

export type S3ReportExportConfig = Static<typeof S3ReportExportConfigSchema>

export const ReportExportConfigSchema = Type.Object(
  {
    exportConfigType: Type.Optional(
      Type.Intersect([
        ReportExportConfigTypeSchema,
        Type.Any({
          description:
            '<p> The export configuration type. Valid values are: </p> <ul> <li> <p> <code>S3</code>: The report results are exported to an S3 bucket. </p> </li> <li> <p> <code>NO_EXPORT</code>: The report results are not exported. </p> </li> </ul>',
        }),
      ]),
    ),
    s3Destination: Type.Optional(
      Type.Intersect([
        S3ReportExportConfigSchema,
        Type.Any({
          description:
            ' A <code>S3ReportExportConfig</code> object that contains information about the S3 bucket where the run of a report is exported. ',
        }),
      ]),
    ),
  },
  {
    ref: 'ReportExportConfig',
    description: ' Information about the location where the run of a report is exported. ',
  },
)

export type ReportExportConfig = Static<typeof ReportExportConfigSchema>

export const ReportGroupStatusTypeSchema = Type.Union(
  [Type.Literal('ACTIVE'), Type.Literal('DELETING')],
  { ref: 'ReportGroupStatusType' },
)

export type ReportGroupStatusType = Static<typeof ReportGroupStatusTypeSchema>

export const ReportGroupSchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The ARN of the <code>ReportGroup</code>. ' }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([
        ReportGroupNameSchema,
        Type.Any({ description: 'The name of the <code>ReportGroup</code>. ' }),
      ]),
    ),
    type: Type.Optional(
      Type.Intersect([
        ReportTypeSchema,
        Type.Any({
          description:
            '<p>The type of the <code>ReportGroup</code>. This can be one of the following values:</p> <dl> <dt>CODE_COVERAGE</dt> <dd> <p>The report group contains code coverage reports.</p> </dd> <dt>TEST</dt> <dd> <p>The report group contains test reports.</p> </dd> </dl>',
        }),
      ]),
    ),
    exportConfig: Type.Optional(
      Type.Intersect([
        ReportExportConfigSchema,
        Type.Any({
          description:
            'Information about the destination where the raw data of this <code>ReportGroup</code> is exported. ',
        }),
      ]),
    ),
    created: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date and time this <code>ReportGroup</code> was created. ' }),
      ]),
    ),
    lastModified: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The date and time this <code>ReportGroup</code> was last modified. ',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            '<p>A list of tag key and value pairs associated with this report group. </p> <p>These tags are available for use by Amazon Web Services services that support CodeBuild report group tags.</p>',
        }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        ReportGroupStatusTypeSchema,
        Type.Any({
          description:
            '<p>The status of the report group. This property is read-only.</p> <p>This can be one of the following values:</p> <dl> <dt>ACTIVE</dt> <dd> <p>The report group is active.</p> </dd> <dt>DELETING</dt> <dd> <p>The report group is in the process of being deleted.</p> </dd> </dl>',
        }),
      ]),
    ),
  },
  {
    ref: 'ReportGroup',
    description:
      'A series of reports. Each report contains information about the results from running a series of test cases. You specify the test cases for a report group in the buildspec for a build project using one or more paths to the test case files. ',
  },
)

export type ReportGroup = Static<typeof ReportGroupSchema>

export const ReportGroupsSchema = Type.Array(ReportGroupSchema, {
  ref: 'ReportGroups',
  minItems: 1,
  maxItems: 100,
})

export type ReportGroups = Static<typeof ReportGroupsSchema>

export const ReportGroupArnsSchema = Type.Array(NonEmptyStringSchema, {
  ref: 'ReportGroupArns',
  minItems: 1,
  maxItems: 100,
})

export type ReportGroupArns = Static<typeof ReportGroupArnsSchema>

export const BatchGetReportGroupsOutputSchema = Type.Object(
  {
    reportGroups: Type.Optional(
      Type.Intersect([
        ReportGroupsSchema,
        Type.Any({
          description:
            ' The array of report groups returned by <code>BatchGetReportGroups</code>. ',
        }),
      ]),
    ),
    reportGroupsNotFound: Type.Optional(
      Type.Intersect([
        ReportGroupArnsSchema,
        Type.Any({
          description:
            ' An array of ARNs passed to <code>BatchGetReportGroups</code> that are not associated with a <code>ReportGroup</code>. ',
        }),
      ]),
    ),
  },
  { ref: 'BatchGetReportGroupsOutput' },
)

export type BatchGetReportGroupsOutput = Static<typeof BatchGetReportGroupsOutputSchema>

export const BatchGetReportGroupsInputSchema = Type.Object(
  {
    reportGroupArns: Type.Intersect([
      ReportGroupArnsSchema,
      Type.Any({
        description: ' An array of report group ARNs that identify the report groups to return. ',
      }),
    ]),
  },
  { ref: 'BatchGetReportGroupsInput' },
)

export type BatchGetReportGroupsInput = Static<typeof BatchGetReportGroupsInputSchema>

export const ReportStatusTypeSchema = Type.Union(
  [
    Type.Literal('GENERATING'),
    Type.Literal('SUCCEEDED'),
    Type.Literal('FAILED'),
    Type.Literal('INCOMPLETE'),
    Type.Literal('DELETING'),
  ],
  { ref: 'ReportStatusType' },
)

export type ReportStatusType = Static<typeof ReportStatusTypeSchema>

export const ReportStatusCountsSchema = Type.Record(Type.String(), WrapperIntSchema, {
  ref: 'ReportStatusCounts',
})

export type ReportStatusCounts = Static<typeof ReportStatusCountsSchema>

export const TestReportSummarySchema = Type.Object(
  {
    total: Type.Intersect([
      WrapperIntSchema,
      Type.Any({
        description:
          ' The number of test cases in this <code>TestReportSummary</code>. The total includes truncated test cases. ',
      }),
    ]),
    statusCounts: Type.Intersect([
      ReportStatusCountsSchema,
      Type.Any({
        description:
          ' A map that contains the number of each type of status returned by the test results in this <code>TestReportSummary</code>. ',
      }),
    ]),
    durationInNanoSeconds: Type.Intersect([
      WrapperLongSchema,
      Type.Any({
        description:
          ' The number of nanoseconds it took to run all of the test cases in this report. ',
      }),
    ]),
  },
  { ref: 'TestReportSummary', description: ' Information about a test report. ' },
)

export type TestReportSummary = Static<typeof TestReportSummarySchema>

export const PercentageSchema = Type.Number({ ref: 'Percentage', minimum: 0, maximum: 100 })

export type Percentage = Static<typeof PercentageSchema>

export const NonNegativeIntSchema = Type.Integer({ ref: 'NonNegativeInt', minimum: 0 })

export type NonNegativeInt = Static<typeof NonNegativeIntSchema>

export const CodeCoverageReportSummarySchema = Type.Object(
  {
    lineCoveragePercentage: Type.Optional(
      Type.Intersect([
        PercentageSchema,
        Type.Any({ description: 'The percentage of lines that are covered by your tests.' }),
      ]),
    ),
    linesCovered: Type.Optional(
      Type.Intersect([
        NonNegativeIntSchema,
        Type.Any({ description: 'The number of lines that are covered by your tests.' }),
      ]),
    ),
    linesMissed: Type.Optional(
      Type.Intersect([
        NonNegativeIntSchema,
        Type.Any({ description: 'The number of lines that are not covered by your tests.' }),
      ]),
    ),
    branchCoveragePercentage: Type.Optional(
      Type.Intersect([
        PercentageSchema,
        Type.Any({ description: 'The percentage of branches that are covered by your tests.' }),
      ]),
    ),
    branchesCovered: Type.Optional(
      Type.Intersect([
        NonNegativeIntSchema,
        Type.Any({
          description: 'The number of conditional branches that are covered by your tests.',
        }),
      ]),
    ),
    branchesMissed: Type.Optional(
      Type.Intersect([
        NonNegativeIntSchema,
        Type.Any({
          description: 'The number of conditional branches that are not covered by your tests.',
        }),
      ]),
    ),
  },
  {
    ref: 'CodeCoverageReportSummary',
    description:
      '<p>Contains a summary of a code coverage report.</p> <p>Line coverage measures how many statements your tests cover. A statement is a single instruction, not including comments, conditionals, etc.</p> <p>Branch coverage determines if your tests cover every possible branch of a control structure, such as an <code>if</code> or <code>case</code> statement.</p>',
  },
)

export type CodeCoverageReportSummary = Static<typeof CodeCoverageReportSummarySchema>

export const ReportSchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: ' The ARN of the report run. ' }),
      ]),
    ),
    type: Type.Optional(
      Type.Intersect([
        ReportTypeSchema,
        Type.Any({
          description:
            '<p>The type of the report that was run.</p> <dl> <dt>CODE_COVERAGE</dt> <dd> <p>A code coverage report.</p> </dd> <dt>TEST</dt> <dd> <p>A test report.</p> </dd> </dl>',
        }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: ' The name of the report that was run. ' }),
      ]),
    ),
    reportGroupArn: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: ' The ARN of the report group associated with this report. ' }),
      ]),
    ),
    executionId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: ' The ARN of the build run that generated this report. ' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        ReportStatusTypeSchema,
        Type.Any({ description: ' The status of this report. ' }),
      ]),
    ),
    created: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: ' The date and time this report run occurred. ' }),
      ]),
    ),
    expired: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            ' The date and time a report expires. A report expires 30 days after it is created. An expired report is not available to view in CodeBuild. ',
        }),
      ]),
    ),
    exportConfig: Type.Optional(
      Type.Intersect([
        ReportExportConfigSchema,
        Type.Any({
          description:
            ' Information about where the raw data used to generate this report was exported. ',
        }),
      ]),
    ),
    truncated: Type.Optional(
      Type.Intersect([
        WrapperBooleanSchema,
        Type.Any({
          description:
            ' A boolean that specifies if this report run is truncated. The list of test cases is truncated after the maximum number of test cases is reached. ',
        }),
      ]),
    ),
    testSummary: Type.Optional(
      Type.Intersect([
        TestReportSummarySchema,
        Type.Any({
          description:
            ' A <code>TestReportSummary</code> object that contains information about this test report. ',
        }),
      ]),
    ),
    codeCoverageSummary: Type.Optional(
      Type.Intersect([
        CodeCoverageReportSummarySchema,
        Type.Any({
          description:
            'A <code>CodeCoverageReportSummary</code> object that contains a code coverage summary for this report.',
        }),
      ]),
    ),
  },
  {
    ref: 'Report',
    description:
      'Information about the results from running a series of test cases during the run of a build project. The test cases are specified in the buildspec for the build project using one or more paths to the test case files. You can specify any type of tests you want, such as unit tests, integration tests, and functional tests. ',
  },
)

export type Report = Static<typeof ReportSchema>

export const ReportsSchema = Type.Array(ReportSchema, {
  ref: 'Reports',
  minItems: 1,
  maxItems: 100,
})

export type Reports = Static<typeof ReportsSchema>

export const ReportArnsSchema = Type.Array(NonEmptyStringSchema, {
  ref: 'ReportArns',
  minItems: 1,
  maxItems: 100,
})

export type ReportArns = Static<typeof ReportArnsSchema>

export const BatchGetReportsOutputSchema = Type.Object(
  {
    reports: Type.Optional(
      Type.Intersect([
        ReportsSchema,
        Type.Any({
          description:
            ' The array of <code>Report</code> objects returned by <code>BatchGetReports</code>. ',
        }),
      ]),
    ),
    reportsNotFound: Type.Optional(
      Type.Intersect([
        ReportArnsSchema,
        Type.Any({
          description:
            ' An array of ARNs passed to <code>BatchGetReportGroups</code> that are not associated with a <code>Report</code>. ',
        }),
      ]),
    ),
  },
  { ref: 'BatchGetReportsOutput' },
)

export type BatchGetReportsOutput = Static<typeof BatchGetReportsOutputSchema>

export const BatchGetReportsInputSchema = Type.Object(
  {
    reportArns: Type.Intersect([
      ReportArnsSchema,
      Type.Any({
        description: ' An array of ARNs that identify the <code>Report</code> objects to return. ',
      }),
    ]),
  },
  { ref: 'BatchGetReportsInput' },
)

export type BatchGetReportsInput = Static<typeof BatchGetReportsInputSchema>

export const CreateProjectOutputSchema = Type.Object(
  {
    project: Type.Optional(
      Type.Intersect([
        ProjectSchema,
        Type.Any({ description: 'Information about the build project that was created.' }),
      ]),
    ),
  },
  { ref: 'CreateProjectOutput' },
)

export type CreateProjectOutput = Static<typeof CreateProjectOutputSchema>

export const CreateProjectInputSchema = Type.Object(
  {
    name: Type.Intersect([
      ProjectNameSchema,
      Type.Any({ description: 'The name of the build project.' }),
    ]),
    description: Type.Optional(
      Type.Intersect([
        ProjectDescriptionSchema,
        Type.Any({ description: 'A description that makes the build project easy to identify.' }),
      ]),
    ),
    source: Type.Intersect([
      ProjectSourceSchema,
      Type.Any({
        description: 'Information about the build input source code for the build project.',
      }),
    ]),
    secondarySources: Type.Optional(
      Type.Intersect([
        ProjectSourcesSchema,
        Type.Any({ description: 'An array of <code>ProjectSource</code> objects. ' }),
      ]),
    ),
    sourceVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>A version of the build input to be built for this project. If not specified, the latest version is used. If specified, it must be one of: </p> <ul> <li> <p>For CodeCommit: the commit ID, branch, or Git tag to use.</p> </li> <li> <p>For GitHub: the commit ID, pull request ID, branch name, or tag name that corresponds to the version of the source code you want to build. If a pull request ID is specified, it must use the format <code>pr/pull-request-ID</code> (for example <code>pr/25</code>). If a branch name is specified, the branch's HEAD commit ID is used. If not specified, the default branch's HEAD commit ID is used.</p> </li> <li> <p>For Bitbucket: the commit ID, branch name, or tag name that corresponds to the version of the source code you want to build. If a branch name is specified, the branch's HEAD commit ID is used. If not specified, the default branch's HEAD commit ID is used.</p> </li> <li> <p>For Amazon S3: the version ID of the object that represents the build input ZIP file to use.</p> </li> </ul> <p>If <code>sourceVersion</code> is specified at the build level, then that version takes precedence over this <code>sourceVersion</code> (at the project level). </p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/codebuild/latest/userguide/sample-source-version.html\">Source Version Sample with CodeBuild</a> in the <i>CodeBuild User Guide</i>. </p>",
        }),
      ]),
    ),
    secondarySourceVersions: Type.Optional(
      Type.Intersect([
        ProjectSecondarySourceVersionsSchema,
        Type.Any({
          description:
            'An array of <code>ProjectSourceVersion</code> objects. If <code>secondarySourceVersions</code> is specified at the build level, then they take precedence over these <code>secondarySourceVersions</code> (at the project level). ',
        }),
      ]),
    ),
    artifacts: Type.Intersect([
      ProjectArtifactsSchema,
      Type.Any({
        description: 'Information about the build output artifacts for the build project.',
      }),
    ]),
    secondaryArtifacts: Type.Optional(
      Type.Intersect([
        ProjectArtifactsListSchema,
        Type.Any({ description: 'An array of <code>ProjectArtifacts</code> objects. ' }),
      ]),
    ),
    cache: Type.Optional(
      Type.Intersect([
        ProjectCacheSchema,
        Type.Any({
          description:
            'Stores recently used information so that it can be quickly accessed at a later time.',
        }),
      ]),
    ),
    environment: Type.Intersect([
      ProjectEnvironmentSchema,
      Type.Any({ description: 'Information about the build environment for the build project.' }),
    ]),
    serviceRole: Type.Intersect([
      NonEmptyStringSchema,
      Type.Any({
        description:
          'The ARN of the IAM role that enables CodeBuild to interact with dependent Amazon Web Services services on behalf of the Amazon Web Services account.',
      }),
    ]),
    timeoutInMinutes: Type.Optional(
      Type.Intersect([
        TimeOutSchema,
        Type.Any({
          description:
            'How long, in minutes, from 5 to 480 (8 hours), for CodeBuild to wait before it times out any build that has not been marked as completed. The default is 60 minutes.',
        }),
      ]),
    ),
    queuedTimeoutInMinutes: Type.Optional(
      Type.Intersect([
        TimeOutSchema,
        Type.Any({
          description:
            'The number of minutes a build is allowed to be queued before it times out. ',
        }),
      ]),
    ),
    encryptionKey: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            "<p>The Key Management Service customer master key (CMK) to be used for encrypting the build output artifacts.</p> <note> <p>You can use a cross-account KMS key to encrypt the build output artifacts if your service role has permission to that key. </p> </note> <p>You can specify either the Amazon Resource Name (ARN) of the CMK or, if available, the CMK's alias (using the format <code>alias/&lt;alias-name&gt;</code>). </p>",
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            '<p>A list of tag key and value pairs associated with this build project.</p> <p>These tags are available for use by Amazon Web Services services that support CodeBuild build project tags.</p>',
        }),
      ]),
    ),
    vpcConfig: Type.Optional(
      Type.Intersect([
        VpcConfigSchema,
        Type.Any({
          description: 'VpcConfig enables CodeBuild to access resources in an Amazon VPC.',
        }),
      ]),
    ),
    badgeEnabled: Type.Optional(
      Type.Intersect([
        WrapperBooleanSchema,
        Type.Any({
          description:
            "Set this to true to generate a publicly accessible URL for your project's build badge.",
        }),
      ]),
    ),
    logsConfig: Type.Optional(
      Type.Intersect([
        LogsConfigSchema,
        Type.Any({
          description:
            'Information about logs for the build project. These can be logs in CloudWatch Logs, logs uploaded to a specified S3 bucket, or both. ',
        }),
      ]),
    ),
    fileSystemLocations: Type.Optional(
      Type.Intersect([
        ProjectFileSystemLocationsSchema,
        Type.Any({
          description:
            ' An array of <code>ProjectFileSystemLocation</code> objects for a CodeBuild build project. A <code>ProjectFileSystemLocation</code> object specifies the <code>identifier</code>, <code>location</code>, <code>mountOptions</code>, <code>mountPoint</code>, and <code>type</code> of a file system created using Amazon Elastic File System. ',
        }),
      ]),
    ),
    buildBatchConfig: Type.Optional(
      Type.Intersect([
        ProjectBuildBatchConfigSchema,
        Type.Any({
          description:
            'A <a>ProjectBuildBatchConfig</a> object that defines the batch build options for the project.',
        }),
      ]),
    ),
    concurrentBuildLimit: Type.Optional(
      Type.Intersect([
        WrapperIntSchema,
        Type.Any({
          description:
            '<p>The maximum number of concurrent builds that are allowed for this project.</p> <p>New builds are only started if the current number of builds is less than or equal to this limit. If the current build count meets this limit, new builds are throttled and are not run.</p>',
        }),
      ]),
    ),
  },
  { ref: 'CreateProjectInput' },
)

export type CreateProjectInput = Static<typeof CreateProjectInputSchema>

export const ResourceAlreadyExistsExceptionSchema = Type.Any({
  ref: 'ResourceAlreadyExistsException',
})

export type ResourceAlreadyExistsException = Static<typeof ResourceAlreadyExistsExceptionSchema>

export const AccountLimitExceededExceptionSchema = Type.Any({
  ref: 'AccountLimitExceededException',
})

export type AccountLimitExceededException = Static<typeof AccountLimitExceededExceptionSchema>

export const CreateReportGroupOutputSchema = Type.Object(
  {
    reportGroup: Type.Optional(
      Type.Intersect([
        ReportGroupSchema,
        Type.Any({ description: ' Information about the report group that was created. ' }),
      ]),
    ),
  },
  { ref: 'CreateReportGroupOutput' },
)

export type CreateReportGroupOutput = Static<typeof CreateReportGroupOutputSchema>

export const CreateReportGroupInputSchema = Type.Object(
  {
    name: Type.Intersect([
      ReportGroupNameSchema,
      Type.Any({ description: ' The name of the report group. ' }),
    ]),
    type: Type.Intersect([
      ReportTypeSchema,
      Type.Any({ description: ' The type of report group. ' }),
    ]),
    exportConfig: Type.Intersect([
      ReportExportConfigSchema,
      Type.Any({
        description:
          ' A <code>ReportExportConfig</code> object that contains information about where the report group test results are exported. ',
      }),
    ]),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            '<p> A list of tag key and value pairs associated with this report group. </p> <p>These tags are available for use by Amazon Web Services services that support CodeBuild report group tags.</p>',
        }),
      ]),
    ),
  },
  { ref: 'CreateReportGroupInput' },
)

export type CreateReportGroupInput = Static<typeof CreateReportGroupInputSchema>

export const CreateWebhookOutputSchema = Type.Object(
  {
    webhook: Type.Optional(
      Type.Intersect([
        WebhookSchema,
        Type.Any({
          description:
            'Information about a webhook that connects repository events to a build project in CodeBuild.',
        }),
      ]),
    ),
  },
  { ref: 'CreateWebhookOutput' },
)

export type CreateWebhookOutput = Static<typeof CreateWebhookOutputSchema>

export const CreateWebhookInputSchema = Type.Object(
  {
    projectName: Type.Intersect([
      ProjectNameSchema,
      Type.Any({ description: 'The name of the CodeBuild project.' }),
    ]),
    branchFilter: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>A regular expression used to determine which repository branches are built when a webhook is triggered. If the name of a branch matches the regular expression, then it is built. If <code>branchFilter</code> is empty, then all branches are built.</p> <note> <p>It is recommended that you use <code>filterGroups</code> instead of <code>branchFilter</code>. </p> </note>',
        }),
      ]),
    ),
    filterGroups: Type.Optional(
      Type.Intersect([
        FilterGroupsSchema,
        Type.Any({
          description:
            '<p>An array of arrays of <code>WebhookFilter</code> objects used to determine which webhooks are triggered. At least one <code>WebhookFilter</code> in the array must specify <code>EVENT</code> as its <code>type</code>. </p> <p>For a build to be triggered, at least one filter group in the <code>filterGroups</code> array must pass. For a filter group to pass, each of its filters must pass. </p>',
        }),
      ]),
    ),
    buildType: Type.Optional(
      Type.Intersect([
        WebhookBuildTypeSchema,
        Type.Any({ description: 'Specifies the type of build this webhook will trigger.' }),
      ]),
    ),
  },
  { ref: 'CreateWebhookInput' },
)

export type CreateWebhookInput = Static<typeof CreateWebhookInputSchema>

export const OAuthProviderExceptionSchema = Type.Any({ ref: 'OAuthProviderException' })

export type OAuthProviderException = Static<typeof OAuthProviderExceptionSchema>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const DeleteBuildBatchOutputSchema = Type.Object(
  {
    statusCode: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The status code.' })]),
    ),
    buildsDeleted: Type.Optional(
      Type.Intersect([
        BuildIdsSchema,
        Type.Any({
          description:
            'An array of strings that contain the identifiers of the builds that were deleted.',
        }),
      ]),
    ),
    buildsNotDeleted: Type.Optional(
      Type.Intersect([
        BuildsNotDeletedSchema,
        Type.Any({
          description:
            'An array of <code>BuildNotDeleted</code> objects that specify the builds that could not be deleted.',
        }),
      ]),
    ),
  },
  { ref: 'DeleteBuildBatchOutput' },
)

export type DeleteBuildBatchOutput = Static<typeof DeleteBuildBatchOutputSchema>

export const DeleteBuildBatchInputSchema = Type.Object(
  {
    id: Type.Intersect([
      NonEmptyStringSchema,
      Type.Any({ description: 'The identifier of the batch build to delete.' }),
    ]),
  },
  { ref: 'DeleteBuildBatchInput' },
)

export type DeleteBuildBatchInput = Static<typeof DeleteBuildBatchInputSchema>

export const DeleteProjectOutputSchema = Type.Object({}, { ref: 'DeleteProjectOutput' })

export type DeleteProjectOutput = Static<typeof DeleteProjectOutputSchema>

export const DeleteProjectInputSchema = Type.Object(
  {
    name: Type.Intersect([
      NonEmptyStringSchema,
      Type.Any({ description: 'The name of the build project.' }),
    ]),
  },
  { ref: 'DeleteProjectInput' },
)

export type DeleteProjectInput = Static<typeof DeleteProjectInputSchema>

export const DeleteReportOutputSchema = Type.Object({}, { ref: 'DeleteReportOutput' })

export type DeleteReportOutput = Static<typeof DeleteReportOutputSchema>

export const DeleteReportInputSchema = Type.Object(
  {
    arn: Type.Intersect([
      NonEmptyStringSchema,
      Type.Any({ description: ' The ARN of the report to delete. ' }),
    ]),
  },
  { ref: 'DeleteReportInput' },
)

export type DeleteReportInput = Static<typeof DeleteReportInputSchema>

export const DeleteReportGroupOutputSchema = Type.Object({}, { ref: 'DeleteReportGroupOutput' })

export type DeleteReportGroupOutput = Static<typeof DeleteReportGroupOutputSchema>

export const DeleteReportGroupInputSchema = Type.Object(
  {
    arn: Type.Intersect([
      NonEmptyStringSchema,
      Type.Any({ description: 'The ARN of the report group to delete. ' }),
    ]),
    deleteReports: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>If <code>true</code>, deletes any reports that belong to a report group before deleting the report group. </p> <p>If <code>false</code>, you must delete any reports in the report group. Use <a href="https://docs.aws.amazon.com/codebuild/latest/APIReference/API_ListReportsForReportGroup.html">ListReportsForReportGroup</a> to get the reports in a report group. Use <a href="https://docs.aws.amazon.com/codebuild/latest/APIReference/API_DeleteReport.html">DeleteReport</a> to delete the reports. If you call <code>DeleteReportGroup</code> for a report group that contains one or more reports, an exception is thrown. </p>',
        }),
      ]),
    ),
  },
  { ref: 'DeleteReportGroupInput' },
)

export type DeleteReportGroupInput = Static<typeof DeleteReportGroupInputSchema>

export const DeleteResourcePolicyOutputSchema = Type.Object(
  {},
  { ref: 'DeleteResourcePolicyOutput' },
)

export type DeleteResourcePolicyOutput = Static<typeof DeleteResourcePolicyOutputSchema>

export const DeleteResourcePolicyInputSchema = Type.Object(
  {
    resourceArn: Type.Intersect([
      NonEmptyStringSchema,
      Type.Any({
        description: ' The ARN of the resource that is associated with the resource policy. ',
      }),
    ]),
  },
  { ref: 'DeleteResourcePolicyInput' },
)

export type DeleteResourcePolicyInput = Static<typeof DeleteResourcePolicyInputSchema>

export const DeleteSourceCredentialsOutputSchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: ' The Amazon Resource Name (ARN) of the token. ' }),
      ]),
    ),
  },
  { ref: 'DeleteSourceCredentialsOutput' },
)

export type DeleteSourceCredentialsOutput = Static<typeof DeleteSourceCredentialsOutputSchema>

export const DeleteSourceCredentialsInputSchema = Type.Object(
  {
    arn: Type.Intersect([
      NonEmptyStringSchema,
      Type.Any({ description: ' The Amazon Resource Name (ARN) of the token.' }),
    ]),
  },
  { ref: 'DeleteSourceCredentialsInput' },
)

export type DeleteSourceCredentialsInput = Static<typeof DeleteSourceCredentialsInputSchema>

export const DeleteWebhookOutputSchema = Type.Object({}, { ref: 'DeleteWebhookOutput' })

export type DeleteWebhookOutput = Static<typeof DeleteWebhookOutputSchema>

export const DeleteWebhookInputSchema = Type.Object(
  {
    projectName: Type.Intersect([
      ProjectNameSchema,
      Type.Any({ description: 'The name of the CodeBuild project.' }),
    ]),
  },
  { ref: 'DeleteWebhookInput' },
)

export type DeleteWebhookInput = Static<typeof DeleteWebhookInputSchema>

export const CodeCoverageSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The identifier of the code coverage report.' }),
      ]),
    ),
    reportARN: Type.Optional(
      Type.Intersect([NonEmptyStringSchema, Type.Any({ description: 'The ARN of the report.' })]),
    ),
    filePath: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The path of the test report file.' }),
      ]),
    ),
    lineCoveragePercentage: Type.Optional(
      Type.Intersect([
        PercentageSchema,
        Type.Any({ description: 'The percentage of lines that are covered by your tests.' }),
      ]),
    ),
    linesCovered: Type.Optional(
      Type.Intersect([
        NonNegativeIntSchema,
        Type.Any({ description: 'The number of lines that are covered by your tests.' }),
      ]),
    ),
    linesMissed: Type.Optional(
      Type.Intersect([
        NonNegativeIntSchema,
        Type.Any({ description: 'The number of lines that are not covered by your tests.' }),
      ]),
    ),
    branchCoveragePercentage: Type.Optional(
      Type.Intersect([
        PercentageSchema,
        Type.Any({ description: 'The percentage of branches that are covered by your tests.' }),
      ]),
    ),
    branchesCovered: Type.Optional(
      Type.Intersect([
        NonNegativeIntSchema,
        Type.Any({
          description: 'The number of conditional branches that are covered by your tests.',
        }),
      ]),
    ),
    branchesMissed: Type.Optional(
      Type.Intersect([
        NonNegativeIntSchema,
        Type.Any({
          description: 'The number of conditional branches that are not covered by your tests.',
        }),
      ]),
    ),
    expired: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date and time that the tests were run.' }),
      ]),
    ),
  },
  {
    ref: 'CodeCoverage',
    description:
      '<p>Contains code coverage report information.</p> <p>Line coverage measures how many statements your tests cover. A statement is a single instruction, not including comments, conditionals, etc.</p> <p>Branch coverage determines if your tests cover every possible branch of a control structure, such as an <code>if</code> or <code>case</code> statement.</p>',
  },
)

export type CodeCoverage = Static<typeof CodeCoverageSchema>

export const CodeCoveragesSchema = Type.Array(CodeCoverageSchema, { ref: 'CodeCoverages' })

export type CodeCoverages = Static<typeof CodeCoveragesSchema>

export const DescribeCodeCoveragesOutputSchema = Type.Object(
  {
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'If there are more items to return, this contains a token that is passed to a subsequent call to <code>DescribeCodeCoverages</code> to retrieve the next set of items.',
        }),
      ]),
    ),
    codeCoverages: Type.Optional(
      Type.Intersect([
        CodeCoveragesSchema,
        Type.Any({
          description: 'An array of <code>CodeCoverage</code> objects that contain the results.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeCodeCoveragesOutput' },
)

export type DescribeCodeCoveragesOutput = Static<typeof DescribeCodeCoveragesOutputSchema>

export const PageSizeSchema = Type.Integer({ ref: 'PageSize', minimum: 1, maximum: 100 })

export type PageSize = Static<typeof PageSizeSchema>

export const SortOrderTypeSchema = Type.Union(
  [Type.Literal('ASCENDING'), Type.Literal('DESCENDING')],
  { ref: 'SortOrderType' },
)

export type SortOrderType = Static<typeof SortOrderTypeSchema>

export const ReportCodeCoverageSortByTypeSchema = Type.Union(
  [Type.Literal('LINE_COVERAGE_PERCENTAGE'), Type.Literal('FILE_PATH')],
  { ref: 'ReportCodeCoverageSortByType' },
)

export type ReportCodeCoverageSortByType = Static<typeof ReportCodeCoverageSortByTypeSchema>

export const DescribeCodeCoveragesInputSchema = Type.Object(
  {
    reportArn: Type.Intersect([
      NonEmptyStringSchema,
      Type.Any({ description: ' The ARN of the report for which test cases are returned. ' }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The <code>nextToken</code> value returned from a previous call to <code>DescribeCodeCoverages</code>. This specifies the next item to return. To return the beginning of the list, exclude this parameter.',
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        PageSizeSchema,
        Type.Any({ description: 'The maximum number of results to return.' }),
      ]),
    ),
    sortOrder: Type.Optional(
      Type.Intersect([
        SortOrderTypeSchema,
        Type.Any({
          description: 'Specifies if the results are sorted in ascending or descending order.',
        }),
      ]),
    ),
    sortBy: Type.Optional(
      Type.Intersect([
        ReportCodeCoverageSortByTypeSchema,
        Type.Any({
          description:
            '<p>Specifies how the results are sorted. Possible values are:</p> <dl> <dt>FILE_PATH</dt> <dd> <p>The results are sorted by file path.</p> </dd> <dt>LINE_COVERAGE_PERCENTAGE</dt> <dd> <p>The results are sorted by the percentage of lines that are covered.</p> </dd> </dl>',
        }),
      ]),
    ),
    minLineCoveragePercentage: Type.Optional(
      Type.Intersect([
        PercentageSchema,
        Type.Any({ description: 'The minimum line coverage percentage to report.' }),
      ]),
    ),
    maxLineCoveragePercentage: Type.Optional(
      Type.Intersect([
        PercentageSchema,
        Type.Any({ description: 'The maximum line coverage percentage to report.' }),
      ]),
    ),
  },
  { ref: 'DescribeCodeCoveragesInput' },
)

export type DescribeCodeCoveragesInput = Static<typeof DescribeCodeCoveragesInputSchema>

export const TestCaseSchema = Type.Object(
  {
    reportArn: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: ' The ARN of the report to which the test case belongs. ' }),
      ]),
    ),
    testRawDataPath: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: ' The path to the raw data file that contains the test result. ' }),
      ]),
    ),
    prefix: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' A string that is applied to a series of related test cases. CodeBuild generates the prefix. The prefix depends on the framework used to generate the tests. ',
        }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: ' The name of the test case. ' })]),
    ),
    status: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' The status returned by the test case after it was run. Valid statuses are <code>SUCCEEDED</code>, <code>FAILED</code>, <code>ERROR</code>, <code>SKIPPED</code>, and <code>UNKNOWN</code>. ',
        }),
      ]),
    ),
    durationInNanoSeconds: Type.Optional(
      Type.Intersect([
        WrapperLongSchema,
        Type.Any({ description: ' The number of nanoseconds it took to run this test case. ' }),
      ]),
    ),
    message: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' A message associated with a test case. For example, an error message or stack trace. ',
        }),
      ]),
    ),
    expired: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            ' The date and time a test case expires. A test case expires 30 days after it is created. An expired test case is not available to view in CodeBuild. ',
        }),
      ]),
    ),
  },
  {
    ref: 'TestCase',
    description:
      ' Information about a test case created using a framework such as NUnit or Cucumber. A test case might be a unit test or a configuration test. ',
  },
)

export type TestCase = Static<typeof TestCaseSchema>

export const TestCasesSchema = Type.Array(TestCaseSchema, { ref: 'TestCases' })

export type TestCases = Static<typeof TestCasesSchema>

export const DescribeTestCasesOutputSchema = Type.Object(
  {
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' During a previous call, the maximum number of items that can be returned is the value specified in <code>maxResults</code>. If there more items in the list, then a unique string called a <i>nextToken</i> is returned. To get the next batch of items in the list, call this operation again, adding the next token to the call. To get all of the items in the list, keep calling this operation with each subsequent next token that is returned, until no more next tokens are returned. ',
        }),
      ]),
    ),
    testCases: Type.Optional(
      Type.Intersect([
        TestCasesSchema,
        Type.Any({ description: ' The returned list of test cases. ' }),
      ]),
    ),
  },
  { ref: 'DescribeTestCasesOutput' },
)

export type DescribeTestCasesOutput = Static<typeof DescribeTestCasesOutputSchema>

export const TestCaseFilterSchema = Type.Object(
  {
    status: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The status used to filter test cases. A <code>TestCaseFilter</code> can have one status. Valid values are:</p> <ul> <li> <p> <code>SUCCEEDED</code> </p> </li> <li> <p> <code>FAILED</code> </p> </li> <li> <p> <code>ERROR</code> </p> </li> <li> <p> <code>SKIPPED</code> </p> </li> <li> <p> <code>UNKNOWN</code> </p> </li> </ul>',
        }),
      ]),
    ),
    keyword: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A keyword that is used to filter on the <code>name</code> or the <code>prefix</code> of the test cases. Only test cases where the keyword is a substring of the <code>name</code> or the <code>prefix</code> will be returned.',
        }),
      ]),
    ),
  },
  {
    ref: 'TestCaseFilter',
    description:
      'A filter used to return specific types of test cases. In order to pass the filter, the report must meet all of the filter properties.',
  },
)

export type TestCaseFilter = Static<typeof TestCaseFilterSchema>

export const DescribeTestCasesInputSchema = Type.Object(
  {
    reportArn: Type.Intersect([
      StringSchema,
      Type.Any({ description: ' The ARN of the report for which test cases are returned. ' }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' During a previous call, the maximum number of items that can be returned is the value specified in <code>maxResults</code>. If there more items in the list, then a unique string called a <i>nextToken</i> is returned. To get the next batch of items in the list, call this operation again, adding the next token to the call. To get all of the items in the list, keep calling this operation with each subsequent next token that is returned, until no more next tokens are returned. ',
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        PageSizeSchema,
        Type.Any({
          description:
            ' The maximum number of paginated test cases returned per response. Use <code>nextToken</code> to iterate pages in the list of returned <code>TestCase</code> objects. The default value is 100. ',
        }),
      ]),
    ),
    filter: Type.Optional(
      Type.Intersect([
        TestCaseFilterSchema,
        Type.Any({
          description:
            ' A <code>TestCaseFilter</code> object used to filter the returned reports. ',
        }),
      ]),
    ),
  },
  { ref: 'DescribeTestCasesInput' },
)

export type DescribeTestCasesInput = Static<typeof DescribeTestCasesInputSchema>

export const ReportGroupTrendStatsSchema = Type.Object(
  {
    average: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Contains the average of all values analyzed.' }),
      ]),
    ),
    max: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Contains the maximum value analyzed.' }),
      ]),
    ),
    min: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Contains the minimum value analyzed.' }),
      ]),
    ),
  },
  {
    ref: 'ReportGroupTrendStats',
    description:
      'Contains trend statistics for a set of reports. The actual values depend on the type of trend being collected. For more information, see .',
  },
)

export type ReportGroupTrendStats = Static<typeof ReportGroupTrendStatsSchema>

export const ReportWithRawDataSchema = Type.Object(
  {
    reportArn: Type.Optional(
      Type.Intersect([NonEmptyStringSchema, Type.Any({ description: 'The ARN of the report.' })]),
    ),
    data: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The value of the requested data field from the report.' }),
      ]),
    ),
  },
  {
    ref: 'ReportWithRawData',
    description: 'Contains the unmodified data for the report. For more information, see .',
  },
)

export type ReportWithRawData = Static<typeof ReportWithRawDataSchema>

export const ReportGroupTrendRawDataListSchema = Type.Array(ReportWithRawDataSchema, {
  ref: 'ReportGroupTrendRawDataList',
})

export type ReportGroupTrendRawDataList = Static<typeof ReportGroupTrendRawDataListSchema>

export const GetReportGroupTrendOutputSchema = Type.Object(
  {
    stats: Type.Optional(
      Type.Intersect([
        ReportGroupTrendStatsSchema,
        Type.Any({ description: 'Contains the accumulated trend data.' }),
      ]),
    ),
    rawData: Type.Optional(
      Type.Intersect([
        ReportGroupTrendRawDataListSchema,
        Type.Any({ description: 'An array that contains the raw data for each report.' }),
      ]),
    ),
  },
  { ref: 'GetReportGroupTrendOutput' },
)

export type GetReportGroupTrendOutput = Static<typeof GetReportGroupTrendOutputSchema>

export const ReportGroupTrendFieldTypeSchema = Type.Union(
  [
    Type.Literal('PASS_RATE'),
    Type.Literal('DURATION'),
    Type.Literal('TOTAL'),
    Type.Literal('LINE_COVERAGE'),
    Type.Literal('LINES_COVERED'),
    Type.Literal('LINES_MISSED'),
    Type.Literal('BRANCH_COVERAGE'),
    Type.Literal('BRANCHES_COVERED'),
    Type.Literal('BRANCHES_MISSED'),
  ],
  { ref: 'ReportGroupTrendFieldType' },
)

export type ReportGroupTrendFieldType = Static<typeof ReportGroupTrendFieldTypeSchema>

export const GetReportGroupTrendInputSchema = Type.Object(
  {
    reportGroupArn: Type.Intersect([
      NonEmptyStringSchema,
      Type.Any({
        description: 'The ARN of the report group that contains the reports to analyze.',
      }),
    ]),
    numOfReports: Type.Optional(
      Type.Intersect([
        PageSizeSchema,
        Type.Any({
          description:
            '<p>The number of reports to analyze. This operation always retrieves the most recent reports.</p> <p>If this parameter is omitted, the most recent 100 reports are analyzed.</p>',
        }),
      ]),
    ),
    trendField: Type.Intersect([
      ReportGroupTrendFieldTypeSchema,
      Type.Any({
        description:
          '<p>The test report value to accumulate. This must be one of the following values:</p> <dl> <dt>Test reports:</dt> <dd> <dl> <dt>DURATION</dt> <dd> <p>Accumulate the test run times for the specified reports.</p> </dd> <dt>PASS_RATE</dt> <dd> <p>Accumulate the percentage of tests that passed for the specified test reports.</p> </dd> <dt>TOTAL</dt> <dd> <p>Accumulate the total number of tests for the specified test reports.</p> </dd> </dl> </dd> </dl> <dl> <dt>Code coverage reports:</dt> <dd> <dl> <dt>BRANCH_COVERAGE</dt> <dd> <p>Accumulate the branch coverage percentages for the specified test reports.</p> </dd> <dt>BRANCHES_COVERED</dt> <dd> <p>Accumulate the branches covered values for the specified test reports.</p> </dd> <dt>BRANCHES_MISSED</dt> <dd> <p>Accumulate the branches missed values for the specified test reports.</p> </dd> <dt>LINE_COVERAGE</dt> <dd> <p>Accumulate the line coverage percentages for the specified test reports.</p> </dd> <dt>LINES_COVERED</dt> <dd> <p>Accumulate the lines covered values for the specified test reports.</p> </dd> <dt>LINES_MISSED</dt> <dd> <p>Accumulate the lines not covered values for the specified test reports.</p> </dd> </dl> </dd> </dl>',
      }),
    ]),
  },
  { ref: 'GetReportGroupTrendInput' },
)

export type GetReportGroupTrendInput = Static<typeof GetReportGroupTrendInputSchema>

export const GetResourcePolicyOutputSchema = Type.Object(
  {
    policy: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            ' The resource policy for the resource identified by the input ARN parameter. ',
        }),
      ]),
    ),
  },
  { ref: 'GetResourcePolicyOutput' },
)

export type GetResourcePolicyOutput = Static<typeof GetResourcePolicyOutputSchema>

export const GetResourcePolicyInputSchema = Type.Object(
  {
    resourceArn: Type.Intersect([
      NonEmptyStringSchema,
      Type.Any({
        description: ' The ARN of the resource that is associated with the resource policy. ',
      }),
    ]),
  },
  { ref: 'GetResourcePolicyInput' },
)

export type GetResourcePolicyInput = Static<typeof GetResourcePolicyInputSchema>

export const ImportSourceCredentialsOutputSchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: ' The Amazon Resource Name (ARN) of the token. ' }),
      ]),
    ),
  },
  { ref: 'ImportSourceCredentialsOutput' },
)

export type ImportSourceCredentialsOutput = Static<typeof ImportSourceCredentialsOutputSchema>

export const SensitiveNonEmptyStringSchema = Type.String({
  ref: 'SensitiveNonEmptyString',
  minLength: 1,
})

export type SensitiveNonEmptyString = Static<typeof SensitiveNonEmptyStringSchema>

export const ServerTypeSchema = Type.Union(
  [Type.Literal('GITHUB'), Type.Literal('BITBUCKET'), Type.Literal('GITHUB_ENTERPRISE')],
  { ref: 'ServerType' },
)

export type ServerType = Static<typeof ServerTypeSchema>

export const AuthTypeSchema = Type.Union(
  [Type.Literal('OAUTH'), Type.Literal('BASIC_AUTH'), Type.Literal('PERSONAL_ACCESS_TOKEN')],
  { ref: 'AuthType' },
)

export type AuthType = Static<typeof AuthTypeSchema>

export const ImportSourceCredentialsInputSchema = Type.Object(
  {
    username: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            ' The Bitbucket username when the <code>authType</code> is BASIC_AUTH. This parameter is not valid for other types of source providers or connections. ',
        }),
      ]),
    ),
    token: Type.Intersect([
      SensitiveNonEmptyStringSchema,
      Type.Any({
        description:
          ' For GitHub or GitHub Enterprise, this is the personal access token. For Bitbucket, this is the app password. ',
      }),
    ]),
    serverType: Type.Intersect([
      ServerTypeSchema,
      Type.Any({ description: ' The source provider used for this project. ' }),
    ]),
    authType: Type.Intersect([
      AuthTypeSchema,
      Type.Any({
        description:
          ' The type of authentication used to connect to a GitHub, GitHub Enterprise, or Bitbucket repository. An OAUTH connection is not supported by the API and must be created using the CodeBuild console. ',
      }),
    ]),
    shouldOverwrite: Type.Optional(
      Type.Intersect([
        WrapperBooleanSchema,
        Type.Any({
          description:
            ' Set to <code>false</code> to prevent overwriting the repository source credentials. Set to <code>true</code> to overwrite the repository source credentials. The default value is <code>true</code>. ',
        }),
      ]),
    ),
  },
  { ref: 'ImportSourceCredentialsInput' },
)

export type ImportSourceCredentialsInput = Static<typeof ImportSourceCredentialsInputSchema>

export const InvalidateProjectCacheOutputSchema = Type.Object(
  {},
  { ref: 'InvalidateProjectCacheOutput' },
)

export type InvalidateProjectCacheOutput = Static<typeof InvalidateProjectCacheOutputSchema>

export const InvalidateProjectCacheInputSchema = Type.Object(
  {
    projectName: Type.Intersect([
      NonEmptyStringSchema,
      Type.Any({
        description: 'The name of the CodeBuild build project that the cache is reset for.',
      }),
    ]),
  },
  { ref: 'InvalidateProjectCacheInput' },
)

export type InvalidateProjectCacheInput = Static<typeof InvalidateProjectCacheInputSchema>

export const ListBuildBatchesOutputSchema = Type.Object(
  {
    ids: Type.Optional(
      Type.Intersect([
        BuildBatchIdsSchema,
        Type.Any({ description: 'An array of strings that contains the batch build identifiers.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'If there are more items to return, this contains a token that is passed to a subsequent call to <code>ListBuildBatches</code> to retrieve the next set of items.',
        }),
      ]),
    ),
  },
  { ref: 'ListBuildBatchesOutput' },
)

export type ListBuildBatchesOutput = Static<typeof ListBuildBatchesOutputSchema>

export const BuildBatchFilterSchema = Type.Object(
  {
    status: Type.Optional(
      Type.Intersect([
        StatusTypeSchema,
        Type.Any({
          description:
            'The status of the batch builds to retrieve. Only batch builds that have this status will be retrieved.',
        }),
      ]),
    ),
  },
  { ref: 'BuildBatchFilter', description: 'Specifies filters when retrieving batch builds.' },
)

export type BuildBatchFilter = Static<typeof BuildBatchFilterSchema>

export const ListBuildBatchesInputSchema = Type.Object(
  {
    filter: Type.Optional(
      Type.Intersect([
        BuildBatchFilterSchema,
        Type.Any({
          description:
            'A <code>BuildBatchFilter</code> object that specifies the filters for the search.',
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        PageSizeSchema,
        Type.Any({ description: 'The maximum number of results to return.' }),
      ]),
    ),
    sortOrder: Type.Optional(
      Type.Intersect([
        SortOrderTypeSchema,
        Type.Any({
          description:
            '<p>Specifies the sort order of the returned items. Valid values include:</p> <ul> <li> <p> <code>ASCENDING</code>: List the batch build identifiers in ascending order by identifier.</p> </li> <li> <p> <code>DESCENDING</code>: List the batch build identifiers in descending order by identifier.</p> </li> </ul>',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The <code>nextToken</code> value returned from a previous call to <code>ListBuildBatches</code>. This specifies the next item to return. To return the beginning of the list, exclude this parameter.',
        }),
      ]),
    ),
  },
  { ref: 'ListBuildBatchesInput' },
)

export type ListBuildBatchesInput = Static<typeof ListBuildBatchesInputSchema>

export const ListBuildBatchesForProjectOutputSchema = Type.Object(
  {
    ids: Type.Optional(
      Type.Intersect([
        BuildBatchIdsSchema,
        Type.Any({ description: 'An array of strings that contains the batch build identifiers.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'If there are more items to return, this contains a token that is passed to a subsequent call to <code>ListBuildBatchesForProject</code> to retrieve the next set of items.',
        }),
      ]),
    ),
  },
  { ref: 'ListBuildBatchesForProjectOutput' },
)

export type ListBuildBatchesForProjectOutput = Static<typeof ListBuildBatchesForProjectOutputSchema>

export const ListBuildBatchesForProjectInputSchema = Type.Object(
  {
    projectName: Type.Optional(
      Type.Intersect([NonEmptyStringSchema, Type.Any({ description: 'The name of the project.' })]),
    ),
    filter: Type.Optional(
      Type.Intersect([
        BuildBatchFilterSchema,
        Type.Any({
          description:
            'A <code>BuildBatchFilter</code> object that specifies the filters for the search.',
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        PageSizeSchema,
        Type.Any({ description: 'The maximum number of results to return.' }),
      ]),
    ),
    sortOrder: Type.Optional(
      Type.Intersect([
        SortOrderTypeSchema,
        Type.Any({
          description:
            '<p>Specifies the sort order of the returned items. Valid values include:</p> <ul> <li> <p> <code>ASCENDING</code>: List the batch build identifiers in ascending order by identifier.</p> </li> <li> <p> <code>DESCENDING</code>: List the batch build identifiers in descending order by identifier.</p> </li> </ul>',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The <code>nextToken</code> value returned from a previous call to <code>ListBuildBatchesForProject</code>. This specifies the next item to return. To return the beginning of the list, exclude this parameter.',
        }),
      ]),
    ),
  },
  { ref: 'ListBuildBatchesForProjectInput' },
)

export type ListBuildBatchesForProjectInput = Static<typeof ListBuildBatchesForProjectInputSchema>

export const ListBuildsOutputSchema = Type.Object(
  {
    ids: Type.Optional(
      Type.Intersect([
        BuildIdsSchema,
        Type.Any({
          description: 'A list of build IDs, with each build ID representing a single build.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'If there are more than 100 items in the list, only the first 100 items are returned, along with a unique string called a <i>nextToken</i>. To get the next batch of items in the list, call this operation again, adding the next token to the call.',
        }),
      ]),
    ),
  },
  { ref: 'ListBuildsOutput' },
)

export type ListBuildsOutput = Static<typeof ListBuildsOutputSchema>

export const ListBuildsInputSchema = Type.Object(
  {
    sortOrder: Type.Optional(
      Type.Intersect([
        SortOrderTypeSchema,
        Type.Any({
          description:
            '<p>The order to list build IDs. Valid values include:</p> <ul> <li> <p> <code>ASCENDING</code>: List the build IDs in ascending order by build ID.</p> </li> <li> <p> <code>DESCENDING</code>: List the build IDs in descending order by build ID.</p> </li> </ul>',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'During a previous call, if there are more than 100 items in the list, only the first 100 items are returned, along with a unique string called a <i>nextToken</i>. To get the next batch of items in the list, call this operation again, adding the next token to the call. To get all of the items in the list, keep calling this operation with each subsequent next token that is returned, until no more next tokens are returned.',
        }),
      ]),
    ),
  },
  { ref: 'ListBuildsInput' },
)

export type ListBuildsInput = Static<typeof ListBuildsInputSchema>

export const ListBuildsForProjectOutputSchema = Type.Object(
  {
    ids: Type.Optional(
      Type.Intersect([
        BuildIdsSchema,
        Type.Any({
          description:
            'A list of build identifiers for the specified build project, with each build ID representing a single build.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'If there are more than 100 items in the list, only the first 100 items are returned, along with a unique string called a <i>nextToken</i>. To get the next batch of items in the list, call this operation again, adding the next token to the call.',
        }),
      ]),
    ),
  },
  { ref: 'ListBuildsForProjectOutput' },
)

export type ListBuildsForProjectOutput = Static<typeof ListBuildsForProjectOutputSchema>

export const ListBuildsForProjectInputSchema = Type.Object(
  {
    projectName: Type.Intersect([
      NonEmptyStringSchema,
      Type.Any({ description: 'The name of the CodeBuild project.' }),
    ]),
    sortOrder: Type.Optional(
      Type.Intersect([
        SortOrderTypeSchema,
        Type.Any({
          description:
            '<p>The order to sort the results in. The results are sorted by build number, not the build identifier. If this is not specified, the results are sorted in descending order.</p> <p>Valid values include:</p> <ul> <li> <p> <code>ASCENDING</code>: List the build identifiers in ascending order, by build number.</p> </li> <li> <p> <code>DESCENDING</code>: List the build identifiers in descending order, by build number.</p> </li> </ul> <p>If the project has more than 100 builds, setting the sort order will result in an error. </p>',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'During a previous call, if there are more than 100 items in the list, only the first 100 items are returned, along with a unique string called a <i>nextToken</i>. To get the next batch of items in the list, call this operation again, adding the next token to the call. To get all of the items in the list, keep calling this operation with each subsequent next token that is returned, until no more next tokens are returned.',
        }),
      ]),
    ),
  },
  { ref: 'ListBuildsForProjectInput' },
)

export type ListBuildsForProjectInput = Static<typeof ListBuildsForProjectInputSchema>

export const PlatformTypeSchema = Type.Union(
  [
    Type.Literal('DEBIAN'),
    Type.Literal('AMAZON_LINUX'),
    Type.Literal('UBUNTU'),
    Type.Literal('WINDOWS_SERVER'),
  ],
  { ref: 'PlatformType' },
)

export type PlatformType = Static<typeof PlatformTypeSchema>

export const LanguageTypeSchema = Type.Union(
  [
    Type.Literal('JAVA'),
    Type.Literal('PYTHON'),
    Type.Literal('NODE_JS'),
    Type.Literal('RUBY'),
    Type.Literal('GOLANG'),
    Type.Literal('DOCKER'),
    Type.Literal('ANDROID'),
    Type.Literal('DOTNET'),
    Type.Literal('BASE'),
    Type.Literal('PHP'),
  ],
  { ref: 'LanguageType' },
)

export type LanguageType = Static<typeof LanguageTypeSchema>

export const ImageVersionsSchema = Type.Array(StringSchema, { ref: 'ImageVersions' })

export type ImageVersions = Static<typeof ImageVersionsSchema>

export const EnvironmentImageSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the Docker image.' })]),
    ),
    description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The description of the Docker image.' }),
      ]),
    ),
    versions: Type.Optional(
      Type.Intersect([
        ImageVersionsSchema,
        Type.Any({ description: 'A list of environment image versions.' }),
      ]),
    ),
  },
  {
    ref: 'EnvironmentImage',
    description: 'Information about a Docker image that is managed by CodeBuild.',
  },
)

export type EnvironmentImage = Static<typeof EnvironmentImageSchema>

export const EnvironmentImagesSchema = Type.Array(EnvironmentImageSchema, {
  ref: 'EnvironmentImages',
})

export type EnvironmentImages = Static<typeof EnvironmentImagesSchema>

export const EnvironmentLanguageSchema = Type.Object(
  {
    language: Type.Optional(
      Type.Intersect([
        LanguageTypeSchema,
        Type.Any({ description: 'The programming language for the Docker images.' }),
      ]),
    ),
    images: Type.Optional(
      Type.Intersect([
        EnvironmentImagesSchema,
        Type.Any({
          description:
            'The list of Docker images that are related by the specified programming language.',
        }),
      ]),
    ),
  },
  {
    ref: 'EnvironmentLanguage',
    description:
      'A set of Docker images that are related by programming language and are managed by CodeBuild.',
  },
)

export type EnvironmentLanguage = Static<typeof EnvironmentLanguageSchema>

export const EnvironmentLanguagesSchema = Type.Array(EnvironmentLanguageSchema, {
  ref: 'EnvironmentLanguages',
})

export type EnvironmentLanguages = Static<typeof EnvironmentLanguagesSchema>

export const EnvironmentPlatformSchema = Type.Object(
  {
    platform: Type.Optional(
      Type.Intersect([PlatformTypeSchema, Type.Any({ description: "The platform's name." })]),
    ),
    languages: Type.Optional(
      Type.Intersect([
        EnvironmentLanguagesSchema,
        Type.Any({
          description:
            'The list of programming languages that are available for the specified platform.',
        }),
      ]),
    ),
  },
  {
    ref: 'EnvironmentPlatform',
    description:
      'A set of Docker images that are related by platform and are managed by CodeBuild.',
  },
)

export type EnvironmentPlatform = Static<typeof EnvironmentPlatformSchema>

export const EnvironmentPlatformsSchema = Type.Array(EnvironmentPlatformSchema, {
  ref: 'EnvironmentPlatforms',
})

export type EnvironmentPlatforms = Static<typeof EnvironmentPlatformsSchema>

export const ListCuratedEnvironmentImagesOutputSchema = Type.Object(
  {
    platforms: Type.Optional(
      Type.Intersect([
        EnvironmentPlatformsSchema,
        Type.Any({
          description:
            'Information about supported platforms for Docker images that are managed by CodeBuild.',
        }),
      ]),
    ),
  },
  { ref: 'ListCuratedEnvironmentImagesOutput' },
)

export type ListCuratedEnvironmentImagesOutput = Static<
  typeof ListCuratedEnvironmentImagesOutputSchema
>

export const ListCuratedEnvironmentImagesInputSchema = Type.Object(
  {},
  { ref: 'ListCuratedEnvironmentImagesInput' },
)

export type ListCuratedEnvironmentImagesInput = Static<
  typeof ListCuratedEnvironmentImagesInputSchema
>

export const ListProjectsOutputSchema = Type.Object(
  {
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'If there are more than 100 items in the list, only the first 100 items are returned, along with a unique string called a <i>nextToken</i>. To get the next batch of items in the list, call this operation again, adding the next token to the call.',
        }),
      ]),
    ),
    projects: Type.Optional(
      Type.Intersect([
        ProjectNamesSchema,
        Type.Any({
          description:
            'The list of build project names, with each build project name representing a single build project.',
        }),
      ]),
    ),
  },
  { ref: 'ListProjectsOutput' },
)

export type ListProjectsOutput = Static<typeof ListProjectsOutputSchema>

export const ProjectSortByTypeSchema = Type.Union(
  [Type.Literal('NAME'), Type.Literal('CREATED_TIME'), Type.Literal('LAST_MODIFIED_TIME')],
  { ref: 'ProjectSortByType' },
)

export type ProjectSortByType = Static<typeof ProjectSortByTypeSchema>

export const ListProjectsInputSchema = Type.Object(
  {
    sortBy: Type.Optional(
      Type.Intersect([
        ProjectSortByTypeSchema,
        Type.Any({
          description:
            "<p>The criterion to be used to list build project names. Valid values include:</p> <ul> <li> <p> <code>CREATED_TIME</code>: List based on when each build project was created.</p> </li> <li> <p> <code>LAST_MODIFIED_TIME</code>: List based on when information about each build project was last changed.</p> </li> <li> <p> <code>NAME</code>: List based on each build project's name.</p> </li> </ul> <p>Use <code>sortOrder</code> to specify in what order to list the build project names based on the preceding criteria.</p>",
        }),
      ]),
    ),
    sortOrder: Type.Optional(
      Type.Intersect([
        SortOrderTypeSchema,
        Type.Any({
          description:
            '<p>The order in which to list build projects. Valid values include:</p> <ul> <li> <p> <code>ASCENDING</code>: List in ascending order.</p> </li> <li> <p> <code>DESCENDING</code>: List in descending order.</p> </li> </ul> <p>Use <code>sortBy</code> to specify the criterion to be used to list build project names.</p>',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            'During a previous call, if there are more than 100 items in the list, only the first 100 items are returned, along with a unique string called a <i>nextToken</i>. To get the next batch of items in the list, call this operation again, adding the next token to the call. To get all of the items in the list, keep calling this operation with each subsequent next token that is returned, until no more next tokens are returned.',
        }),
      ]),
    ),
  },
  { ref: 'ListProjectsInput' },
)

export type ListProjectsInput = Static<typeof ListProjectsInputSchema>

export const ListReportGroupsOutputSchema = Type.Object(
  {
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' During a previous call, the maximum number of items that can be returned is the value specified in <code>maxResults</code>. If there more items in the list, then a unique string called a <i>nextToken</i> is returned. To get the next batch of items in the list, call this operation again, adding the next token to the call. To get all of the items in the list, keep calling this operation with each subsequent next token that is returned, until no more next tokens are returned. ',
        }),
      ]),
    ),
    reportGroups: Type.Optional(
      Type.Intersect([
        ReportGroupArnsSchema,
        Type.Any({
          description:
            ' The list of ARNs for the report groups in the current Amazon Web Services account. ',
        }),
      ]),
    ),
  },
  { ref: 'ListReportGroupsOutput' },
)

export type ListReportGroupsOutput = Static<typeof ListReportGroupsOutputSchema>

export const ReportGroupSortByTypeSchema = Type.Union(
  [Type.Literal('NAME'), Type.Literal('CREATED_TIME'), Type.Literal('LAST_MODIFIED_TIME')],
  { ref: 'ReportGroupSortByType' },
)

export type ReportGroupSortByType = Static<typeof ReportGroupSortByTypeSchema>

export const ListReportGroupsInputSchema = Type.Object(
  {
    sortOrder: Type.Optional(
      Type.Intersect([
        SortOrderTypeSchema,
        Type.Any({
          description:
            ' Used to specify the order to sort the list of returned report groups. Valid values are <code>ASCENDING</code> and <code>DESCENDING</code>. ',
        }),
      ]),
    ),
    sortBy: Type.Optional(
      Type.Intersect([
        ReportGroupSortByTypeSchema,
        Type.Any({
          description:
            "<p> The criterion to be used to list build report groups. Valid values include: </p> <ul> <li> <p> <code>CREATED_TIME</code>: List based on when each report group was created.</p> </li> <li> <p> <code>LAST_MODIFIED_TIME</code>: List based on when each report group was last changed.</p> </li> <li> <p> <code>NAME</code>: List based on each report group's name.</p> </li> </ul>",
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' During a previous call, the maximum number of items that can be returned is the value specified in <code>maxResults</code>. If there more items in the list, then a unique string called a <i>nextToken</i> is returned. To get the next batch of items in the list, call this operation again, adding the next token to the call. To get all of the items in the list, keep calling this operation with each subsequent next token that is returned, until no more next tokens are returned. ',
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        PageSizeSchema,
        Type.Any({
          description:
            ' The maximum number of paginated report groups returned per response. Use <code>nextToken</code> to iterate pages in the list of returned <code>ReportGroup</code> objects. The default value is 100. ',
        }),
      ]),
    ),
  },
  { ref: 'ListReportGroupsInput' },
)

export type ListReportGroupsInput = Static<typeof ListReportGroupsInputSchema>

export const ListReportsOutputSchema = Type.Object(
  {
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' During a previous call, the maximum number of items that can be returned is the value specified in <code>maxResults</code>. If there more items in the list, then a unique string called a <i>nextToken</i> is returned. To get the next batch of items in the list, call this operation again, adding the next token to the call. To get all of the items in the list, keep calling this operation with each subsequent next token that is returned, until no more next tokens are returned. ',
        }),
      ]),
    ),
    reports: Type.Optional(
      Type.Intersect([
        ReportArnsSchema,
        Type.Any({
          description:
            ' The list of returned ARNs for the reports in the current Amazon Web Services account. ',
        }),
      ]),
    ),
  },
  { ref: 'ListReportsOutput' },
)

export type ListReportsOutput = Static<typeof ListReportsOutputSchema>

export const ReportFilterSchema = Type.Object(
  {
    status: Type.Optional(
      Type.Intersect([
        ReportStatusTypeSchema,
        Type.Any({
          description: ' The status used to filter reports. You can filter using one status only. ',
        }),
      ]),
    ),
  },
  {
    ref: 'ReportFilter',
    description:
      ' A filter used to return reports with the status specified by the input <code>status</code> parameter. ',
  },
)

export type ReportFilter = Static<typeof ReportFilterSchema>

export const ListReportsInputSchema = Type.Object(
  {
    sortOrder: Type.Optional(
      Type.Intersect([
        SortOrderTypeSchema,
        Type.Any({
          description:
            '<p> Specifies the sort order for the list of returned reports. Valid values are: </p> <ul> <li> <p> <code>ASCENDING</code>: return reports in chronological order based on their creation date. </p> </li> <li> <p> <code>DESCENDING</code>: return reports in the reverse chronological order based on their creation date. </p> </li> </ul>',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' During a previous call, the maximum number of items that can be returned is the value specified in <code>maxResults</code>. If there more items in the list, then a unique string called a <i>nextToken</i> is returned. To get the next batch of items in the list, call this operation again, adding the next token to the call. To get all of the items in the list, keep calling this operation with each subsequent next token that is returned, until no more next tokens are returned. ',
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        PageSizeSchema,
        Type.Any({
          description:
            ' The maximum number of paginated reports returned per response. Use <code>nextToken</code> to iterate pages in the list of returned <code>Report</code> objects. The default value is 100. ',
        }),
      ]),
    ),
    filter: Type.Optional(
      Type.Intersect([
        ReportFilterSchema,
        Type.Any({
          description: ' A <code>ReportFilter</code> object used to filter the returned reports. ',
        }),
      ]),
    ),
  },
  { ref: 'ListReportsInput' },
)

export type ListReportsInput = Static<typeof ListReportsInputSchema>

export const ListReportsForReportGroupOutputSchema = Type.Object(
  {
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' During a previous call, the maximum number of items that can be returned is the value specified in <code>maxResults</code>. If there more items in the list, then a unique string called a <i>nextToken</i> is returned. To get the next batch of items in the list, call this operation again, adding the next token to the call. To get all of the items in the list, keep calling this operation with each subsequent next token that is returned, until no more next tokens are returned. ',
        }),
      ]),
    ),
    reports: Type.Optional(
      Type.Intersect([ReportArnsSchema, Type.Any({ description: ' The list of report ARNs. ' })]),
    ),
  },
  { ref: 'ListReportsForReportGroupOutput' },
)

export type ListReportsForReportGroupOutput = Static<typeof ListReportsForReportGroupOutputSchema>

export const ListReportsForReportGroupInputSchema = Type.Object(
  {
    reportGroupArn: Type.Intersect([
      StringSchema,
      Type.Any({
        description: ' The ARN of the report group for which you want to return report ARNs. ',
      }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' During a previous call, the maximum number of items that can be returned is the value specified in <code>maxResults</code>. If there more items in the list, then a unique string called a <i>nextToken</i> is returned. To get the next batch of items in the list, call this operation again, adding the next token to the call. To get all of the items in the list, keep calling this operation with each subsequent next token that is returned, until no more next tokens are returned. ',
        }),
      ]),
    ),
    sortOrder: Type.Optional(
      Type.Intersect([
        SortOrderTypeSchema,
        Type.Any({
          description:
            ' Use to specify whether the results are returned in ascending or descending order. ',
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        PageSizeSchema,
        Type.Any({
          description:
            ' The maximum number of paginated reports in this report group returned per response. Use <code>nextToken</code> to iterate pages in the list of returned <code>Report</code> objects. The default value is 100. ',
        }),
      ]),
    ),
    filter: Type.Optional(
      Type.Intersect([
        ReportFilterSchema,
        Type.Any({
          description: ' A <code>ReportFilter</code> object used to filter the returned reports. ',
        }),
      ]),
    ),
  },
  { ref: 'ListReportsForReportGroupInput' },
)

export type ListReportsForReportGroupInput = Static<typeof ListReportsForReportGroupInputSchema>

export const ProjectArnsSchema = Type.Array(NonEmptyStringSchema, {
  ref: 'ProjectArns',
  minItems: 1,
  maxItems: 100,
})

export type ProjectArns = Static<typeof ProjectArnsSchema>

export const ListSharedProjectsOutputSchema = Type.Object(
  {
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' During a previous call, the maximum number of items that can be returned is the value specified in <code>maxResults</code>. If there more items in the list, then a unique string called a <i>nextToken</i> is returned. To get the next batch of items in the list, call this operation again, adding the next token to the call. To get all of the items in the list, keep calling this operation with each subsequent next token that is returned, until no more next tokens are returned. ',
        }),
      ]),
    ),
    projects: Type.Optional(
      Type.Intersect([
        ProjectArnsSchema,
        Type.Any({
          description:
            ' The list of ARNs for the build projects shared with the current Amazon Web Services account or user. ',
        }),
      ]),
    ),
  },
  { ref: 'ListSharedProjectsOutput' },
)

export type ListSharedProjectsOutput = Static<typeof ListSharedProjectsOutputSchema>

export const SharedResourceSortByTypeSchema = Type.Union(
  [Type.Literal('ARN'), Type.Literal('MODIFIED_TIME')],
  { ref: 'SharedResourceSortByType' },
)

export type SharedResourceSortByType = Static<typeof SharedResourceSortByTypeSchema>

export const ListSharedProjectsInputSchema = Type.Object(
  {
    sortBy: Type.Optional(
      Type.Intersect([
        SharedResourceSortByTypeSchema,
        Type.Any({
          description:
            '<p> The criterion to be used to list build projects shared with the current Amazon Web Services account or user. Valid values include: </p> <ul> <li> <p> <code>ARN</code>: List based on the ARN. </p> </li> <li> <p> <code>MODIFIED_TIME</code>: List based on when information about the shared project was last changed. </p> </li> </ul>',
        }),
      ]),
    ),
    sortOrder: Type.Optional(
      Type.Intersect([
        SortOrderTypeSchema,
        Type.Any({
          description:
            '<p>The order in which to list shared build projects. Valid values include:</p> <ul> <li> <p> <code>ASCENDING</code>: List in ascending order.</p> </li> <li> <p> <code>DESCENDING</code>: List in descending order.</p> </li> </ul>',
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        PageSizeSchema,
        Type.Any({
          description:
            ' The maximum number of paginated shared build projects returned per response. Use <code>nextToken</code> to iterate pages in the list of returned <code>Project</code> objects. The default value is 100. ',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            ' During a previous call, the maximum number of items that can be returned is the value specified in <code>maxResults</code>. If there more items in the list, then a unique string called a <i>nextToken</i> is returned. To get the next batch of items in the list, call this operation again, adding the next token to the call. To get all of the items in the list, keep calling this operation with each subsequent next token that is returned, until no more next tokens are returned. ',
        }),
      ]),
    ),
  },
  { ref: 'ListSharedProjectsInput' },
)

export type ListSharedProjectsInput = Static<typeof ListSharedProjectsInputSchema>

export const ListSharedReportGroupsOutputSchema = Type.Object(
  {
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' During a previous call, the maximum number of items that can be returned is the value specified in <code>maxResults</code>. If there more items in the list, then a unique string called a <i>nextToken</i> is returned. To get the next batch of items in the list, call this operation again, adding the next token to the call. To get all of the items in the list, keep calling this operation with each subsequent next token that is returned, until no more next tokens are returned. ',
        }),
      ]),
    ),
    reportGroups: Type.Optional(
      Type.Intersect([
        ReportGroupArnsSchema,
        Type.Any({
          description:
            ' The list of ARNs for the report groups shared with the current Amazon Web Services account or user. ',
        }),
      ]),
    ),
  },
  { ref: 'ListSharedReportGroupsOutput' },
)

export type ListSharedReportGroupsOutput = Static<typeof ListSharedReportGroupsOutputSchema>

export const ListSharedReportGroupsInputSchema = Type.Object(
  {
    sortOrder: Type.Optional(
      Type.Intersect([
        SortOrderTypeSchema,
        Type.Any({
          description:
            '<p>The order in which to list shared report groups. Valid values include:</p> <ul> <li> <p> <code>ASCENDING</code>: List in ascending order.</p> </li> <li> <p> <code>DESCENDING</code>: List in descending order.</p> </li> </ul>',
        }),
      ]),
    ),
    sortBy: Type.Optional(
      Type.Intersect([
        SharedResourceSortByTypeSchema,
        Type.Any({
          description:
            '<p> The criterion to be used to list report groups shared with the current Amazon Web Services account or user. Valid values include: </p> <ul> <li> <p> <code>ARN</code>: List based on the ARN. </p> </li> <li> <p> <code>MODIFIED_TIME</code>: List based on when information about the shared report group was last changed. </p> </li> </ul>',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' During a previous call, the maximum number of items that can be returned is the value specified in <code>maxResults</code>. If there more items in the list, then a unique string called a <i>nextToken</i> is returned. To get the next batch of items in the list, call this operation again, adding the next token to the call. To get all of the items in the list, keep calling this operation with each subsequent next token that is returned, until no more next tokens are returned. ',
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        PageSizeSchema,
        Type.Any({
          description:
            ' The maximum number of paginated shared report groups per response. Use <code>nextToken</code> to iterate pages in the list of returned <code>ReportGroup</code> objects. The default value is 100. ',
        }),
      ]),
    ),
  },
  { ref: 'ListSharedReportGroupsInput' },
)

export type ListSharedReportGroupsInput = Static<typeof ListSharedReportGroupsInputSchema>

export const SourceCredentialsInfoSchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: ' The Amazon Resource Name (ARN) of the token. ' }),
      ]),
    ),
    serverType: Type.Optional(
      Type.Intersect([
        ServerTypeSchema,
        Type.Any({
          description:
            ' The type of source provider. The valid options are GITHUB, GITHUB_ENTERPRISE, or BITBUCKET. ',
        }),
      ]),
    ),
    authType: Type.Optional(
      Type.Intersect([
        AuthTypeSchema,
        Type.Any({
          description:
            ' The type of authentication used by the credentials. Valid options are OAUTH, BASIC_AUTH, or PERSONAL_ACCESS_TOKEN. ',
        }),
      ]),
    ),
  },
  {
    ref: 'SourceCredentialsInfo',
    description:
      ' Information about the credentials for a GitHub, GitHub Enterprise, or Bitbucket repository. ',
  },
)

export type SourceCredentialsInfo = Static<typeof SourceCredentialsInfoSchema>

export const SourceCredentialsInfosSchema = Type.Array(SourceCredentialsInfoSchema, {
  ref: 'SourceCredentialsInfos',
})

export type SourceCredentialsInfos = Static<typeof SourceCredentialsInfosSchema>

export const ListSourceCredentialsOutputSchema = Type.Object(
  {
    sourceCredentialsInfos: Type.Optional(
      Type.Intersect([
        SourceCredentialsInfosSchema,
        Type.Any({
          description:
            ' A list of <code>SourceCredentialsInfo</code> objects. Each <code>SourceCredentialsInfo</code> object includes the authentication type, token ARN, and type of source provider for one set of credentials. ',
        }),
      ]),
    ),
  },
  { ref: 'ListSourceCredentialsOutput' },
)

export type ListSourceCredentialsOutput = Static<typeof ListSourceCredentialsOutputSchema>

export const ListSourceCredentialsInputSchema = Type.Object(
  {},
  { ref: 'ListSourceCredentialsInput' },
)

export type ListSourceCredentialsInput = Static<typeof ListSourceCredentialsInputSchema>

export const PutResourcePolicyOutputSchema = Type.Object(
  {
    resourceArn: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            ' The ARN of the <code>Project</code> or <code>ReportGroup</code> resource that is associated with a resource policy. ',
        }),
      ]),
    ),
  },
  { ref: 'PutResourcePolicyOutput' },
)

export type PutResourcePolicyOutput = Static<typeof PutResourcePolicyOutputSchema>

export const PutResourcePolicyInputSchema = Type.Object(
  {
    policy: Type.Intersect([
      NonEmptyStringSchema,
      Type.Any({
        description:
          ' A JSON-formatted resource policy. For more information, see <a href="https://docs.aws.amazon.com/codebuild/latest/userguide/project-sharing.html#project-sharing-share">Sharing a Project</a> and <a href="https://docs.aws.amazon.com/codebuild/latest/userguide/report-groups-sharing.html#report-groups-sharing-share">Sharing a Report Group</a> in the <i>CodeBuild User Guide</i>. ',
      }),
    ]),
    resourceArn: Type.Intersect([
      NonEmptyStringSchema,
      Type.Any({
        description:
          ' The ARN of the <code>Project</code> or <code>ReportGroup</code> resource you want to associate with a resource policy. ',
      }),
    ]),
  },
  { ref: 'PutResourcePolicyInput' },
)

export type PutResourcePolicyInput = Static<typeof PutResourcePolicyInputSchema>

export const RetryBuildOutputSchema = Type.Object(
  { build: Type.Optional(BuildSchema) },
  { ref: 'RetryBuildOutput' },
)

export type RetryBuildOutput = Static<typeof RetryBuildOutputSchema>

export const RetryBuildInputSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'Specifies the identifier of the build to restart.' }),
      ]),
    ),
  },
  { ref: 'RetryBuildInput' },
)

export type RetryBuildInput = Static<typeof RetryBuildInputSchema>

export const RetryBuildBatchOutputSchema = Type.Object(
  { buildBatch: Type.Optional(BuildBatchSchema) },
  { ref: 'RetryBuildBatchOutput' },
)

export type RetryBuildBatchOutput = Static<typeof RetryBuildBatchOutputSchema>

export const RetryBuildBatchTypeSchema = Type.Union(
  [Type.Literal('RETRY_ALL_BUILDS'), Type.Literal('RETRY_FAILED_BUILDS')],
  { ref: 'RetryBuildBatchType' },
)

export type RetryBuildBatchType = Static<typeof RetryBuildBatchTypeSchema>

export const RetryBuildBatchInputSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'Specifies the identifier of the batch build to restart.' }),
      ]),
    ),
    retryType: Type.Optional(
      Type.Intersect([
        RetryBuildBatchTypeSchema,
        Type.Any({ description: 'Specifies the type of retry to perform.' }),
      ]),
    ),
  },
  { ref: 'RetryBuildBatchInput' },
)

export type RetryBuildBatchInput = Static<typeof RetryBuildBatchInputSchema>

export const StartBuildOutputSchema = Type.Object(
  {
    build: Type.Optional(
      Type.Intersect([
        BuildSchema,
        Type.Any({ description: 'Information about the build to be run.' }),
      ]),
    ),
  },
  { ref: 'StartBuildOutput' },
)

export type StartBuildOutput = Static<typeof StartBuildOutputSchema>

export const StartBuildInputSchema = Type.Object(
  {
    projectName: Type.Intersect([
      NonEmptyStringSchema,
      Type.Any({
        description: 'The name of the CodeBuild build project to start running a build.',
      }),
    ]),
    secondarySourcesOverride: Type.Optional(
      Type.Intersect([
        ProjectSourcesSchema,
        Type.Any({ description: ' An array of <code>ProjectSource</code> objects. ' }),
      ]),
    ),
    secondarySourcesVersionOverride: Type.Optional(
      Type.Intersect([
        ProjectSecondarySourceVersionsSchema,
        Type.Any({
          description:
            " An array of <code>ProjectSourceVersion</code> objects that specify one or more versions of the project's secondary sources to be used for this build only. ",
        }),
      ]),
    ),
    sourceVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>The version of the build input to be built, for this build only. If not specified, the latest version is used. If specified, the contents depends on the source provider:</p> <dl> <dt>CodeCommit</dt> <dd> <p>The commit ID, branch, or Git tag to use.</p> </dd> <dt>GitHub</dt> <dd> <p>The commit ID, pull request ID, branch name, or tag name that corresponds to the version of the source code you want to build. If a pull request ID is specified, it must use the format <code>pr/pull-request-ID</code> (for example <code>pr/25</code>). If a branch name is specified, the branch's HEAD commit ID is used. If not specified, the default branch's HEAD commit ID is used.</p> </dd> <dt>Bitbucket</dt> <dd> <p>The commit ID, branch name, or tag name that corresponds to the version of the source code you want to build. If a branch name is specified, the branch's HEAD commit ID is used. If not specified, the default branch's HEAD commit ID is used.</p> </dd> <dt>Amazon S3</dt> <dd> <p>The version ID of the object that represents the build input ZIP file to use.</p> </dd> </dl> <p>If <code>sourceVersion</code> is specified at the project level, then this <code>sourceVersion</code> (at the build level) takes precedence. </p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/codebuild/latest/userguide/sample-source-version.html\">Source Version Sample with CodeBuild</a> in the <i>CodeBuild User Guide</i>. </p>",
        }),
      ]),
    ),
    artifactsOverride: Type.Optional(
      Type.Intersect([
        ProjectArtifactsSchema,
        Type.Any({
          description:
            'Build output artifact settings that override, for this build only, the latest ones already defined in the build project.',
        }),
      ]),
    ),
    secondaryArtifactsOverride: Type.Optional(
      Type.Intersect([
        ProjectArtifactsListSchema,
        Type.Any({ description: ' An array of <code>ProjectArtifacts</code> objects. ' }),
      ]),
    ),
    environmentVariablesOverride: Type.Optional(
      Type.Intersect([
        EnvironmentVariablesSchema,
        Type.Any({
          description:
            'A set of environment variables that overrides, for this build only, the latest ones already defined in the build project.',
        }),
      ]),
    ),
    sourceTypeOverride: Type.Optional(
      Type.Intersect([
        SourceTypeSchema,
        Type.Any({
          description:
            'A source input type, for this build, that overrides the source input defined in the build project.',
        }),
      ]),
    ),
    sourceLocationOverride: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A location that overrides, for this build, the source location for the one defined in the build project.',
        }),
      ]),
    ),
    sourceAuthOverride: Type.Optional(
      Type.Intersect([
        SourceAuthSchema,
        Type.Any({
          description:
            "An authorization type for this build that overrides the one defined in the build project. This override applies only if the build project's source is BitBucket or GitHub.",
        }),
      ]),
    ),
    gitCloneDepthOverride: Type.Optional(
      Type.Intersect([
        GitCloneDepthSchema,
        Type.Any({
          description:
            'The user-defined depth of history, with a minimum value of 0, that overrides, for this build only, any previous depth of history defined in the build project.',
        }),
      ]),
    ),
    gitSubmodulesConfigOverride: Type.Optional(
      Type.Intersect([
        GitSubmodulesConfigSchema,
        Type.Any({
          description:
            ' Information about the Git submodules configuration for this build of an CodeBuild build project. ',
        }),
      ]),
    ),
    buildspecOverride: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>A buildspec file declaration that overrides, for this build only, the latest one already defined in the build project.</p> <p> If this value is set, it can be either an inline buildspec definition, the path to an alternate buildspec file relative to the value of the built-in <code>CODEBUILD_SRC_DIR</code> environment variable, or the path to an S3 bucket. The bucket must be in the same Amazon Web Services Region as the build project. Specify the buildspec file using its ARN (for example, <code>arn:aws:s3:::my-codebuild-sample2/buildspec.yml</code>). If this value is not provided or is set to an empty string, the source code must contain a buildspec file in its root directory. For more information, see <a href="https://docs.aws.amazon.com/codebuild/latest/userguide/build-spec-ref.html#build-spec-ref-name-storage">Buildspec File Name and Storage Location</a>. </p>',
        }),
      ]),
    ),
    insecureSslOverride: Type.Optional(
      Type.Intersect([
        WrapperBooleanSchema,
        Type.Any({
          description:
            "Enable this flag to override the insecure SSL setting that is specified in the build project. The insecure SSL setting determines whether to ignore SSL warnings while connecting to the project source code. This override applies only if the build's source is GitHub Enterprise.",
        }),
      ]),
    ),
    reportBuildStatusOverride: Type.Optional(
      Type.Intersect([
        WrapperBooleanSchema,
        Type.Any({
          description:
            '<p> Set to true to report to your source provider the status of a build\'s start and completion. If you use this option with a source provider other than GitHub, GitHub Enterprise, or Bitbucket, an <code>invalidInputException</code> is thrown. </p> <p>To be able to report the build status to the source provider, the user associated with the source provider must have write access to the repo. If the user does not have write access, the build status cannot be updated. For more information, see <a href="https://docs.aws.amazon.com/codebuild/latest/userguide/access-tokens.html">Source provider access</a> in the <i>CodeBuild User Guide</i>.</p> <note> <p> The status of a build triggered by a webhook is always reported to your source provider. </p> </note>',
        }),
      ]),
    ),
    buildStatusConfigOverride: Type.Optional(
      Type.Intersect([
        BuildStatusConfigSchema,
        Type.Any({
          description:
            'Contains information that defines how the build project reports the build status to the source provider. This option is only used when the source provider is <code>GITHUB</code>, <code>GITHUB_ENTERPRISE</code>, or <code>BITBUCKET</code>.',
        }),
      ]),
    ),
    environmentTypeOverride: Type.Optional(
      Type.Intersect([
        EnvironmentTypeSchema,
        Type.Any({
          description:
            'A container type for this build that overrides the one specified in the build project.',
        }),
      ]),
    ),
    imageOverride: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            'The name of an image for this build that overrides the one specified in the build project.',
        }),
      ]),
    ),
    computeTypeOverride: Type.Optional(
      Type.Intersect([
        ComputeTypeSchema,
        Type.Any({
          description:
            'The name of a compute type for this build that overrides the one specified in the build project.',
        }),
      ]),
    ),
    certificateOverride: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of a certificate for this build that overrides the one specified in the build project.',
        }),
      ]),
    ),
    cacheOverride: Type.Optional(
      Type.Intersect([
        ProjectCacheSchema,
        Type.Any({
          description:
            'A ProjectCache object specified for this build that overrides the one defined in the build project.',
        }),
      ]),
    ),
    serviceRoleOverride: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            'The name of a service role for this build that overrides the one specified in the build project.',
        }),
      ]),
    ),
    privilegedModeOverride: Type.Optional(
      Type.Intersect([
        WrapperBooleanSchema,
        Type.Any({
          description: 'Enable this flag to override privileged mode in the build project.',
        }),
      ]),
    ),
    timeoutInMinutesOverride: Type.Optional(
      Type.Intersect([
        TimeOutSchema,
        Type.Any({
          description:
            'The number of build timeout minutes, from 5 to 480 (8 hours), that overrides, for this build only, the latest setting already defined in the build project.',
        }),
      ]),
    ),
    queuedTimeoutInMinutesOverride: Type.Optional(
      Type.Intersect([
        TimeOutSchema,
        Type.Any({
          description:
            ' The number of minutes a build is allowed to be queued before it times out. ',
        }),
      ]),
    ),
    encryptionKeyOverride: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            "<p>The Key Management Service customer master key (CMK) that overrides the one specified in the build project. The CMK key encrypts the build output artifacts.</p> <note> <p> You can use a cross-account KMS key to encrypt the build output artifacts if your service role has permission to that key. </p> </note> <p>You can specify either the Amazon Resource Name (ARN) of the CMK or, if available, the CMK's alias (using the format <code>alias/&lt;alias-name&gt;</code>).</p>",
        }),
      ]),
    ),
    logsConfigOverride: Type.Optional(
      Type.Intersect([
        LogsConfigSchema,
        Type.Any({
          description:
            ' Log settings for this build that override the log settings defined in the build project. ',
        }),
      ]),
    ),
    registryCredentialOverride: Type.Optional(
      Type.Intersect([
        RegistryCredentialSchema,
        Type.Any({ description: ' The credentials for access to a private registry. ' }),
      ]),
    ),
    imagePullCredentialsTypeOverride: Type.Optional(
      Type.Intersect([
        ImagePullCredentialsTypeSchema,
        Type.Any({
          description:
            "<p>The type of credentials CodeBuild uses to pull images in your build. There are two valid values: </p> <dl> <dt>CODEBUILD</dt> <dd> <p>Specifies that CodeBuild uses its own credentials. This requires that you modify your ECR repository policy to trust CodeBuild's service principal.</p> </dd> <dt>SERVICE_ROLE</dt> <dd> <p>Specifies that CodeBuild uses your build project's service role. </p> </dd> </dl> <p>When using a cross-account or private registry image, you must use <code>SERVICE_ROLE</code> credentials. When using an CodeBuild curated image, you must use <code>CODEBUILD</code> credentials. </p>",
        }),
      ]),
    ),
    debugSessionEnabled: Type.Optional(
      Type.Intersect([
        WrapperBooleanSchema,
        Type.Any({
          description:
            'Specifies if session debugging is enabled for this build. For more information, see <a href="https://docs.aws.amazon.com/codebuild/latest/userguide/session-manager.html">Viewing a running build in Session Manager</a>.',
        }),
      ]),
    ),
  },
  { ref: 'StartBuildInput' },
)

export type StartBuildInput = Static<typeof StartBuildInputSchema>

export const StartBuildBatchOutputSchema = Type.Object(
  {
    buildBatch: Type.Optional(
      Type.Intersect([
        BuildBatchSchema,
        Type.Any({
          description:
            'A <code>BuildBatch</code> object that contains information about the batch build.',
        }),
      ]),
    ),
  },
  { ref: 'StartBuildBatchOutput' },
)

export type StartBuildBatchOutput = Static<typeof StartBuildBatchOutputSchema>

export const StartBuildBatchInputSchema = Type.Object(
  {
    projectName: Type.Intersect([
      NonEmptyStringSchema,
      Type.Any({ description: 'The name of the project.' }),
    ]),
    secondarySourcesOverride: Type.Optional(
      Type.Intersect([
        ProjectSourcesSchema,
        Type.Any({
          description:
            'An array of <code>ProjectSource</code> objects that override the secondary sources defined in the batch build project.',
        }),
      ]),
    ),
    secondarySourcesVersionOverride: Type.Optional(
      Type.Intersect([
        ProjectSecondarySourceVersionsSchema,
        Type.Any({
          description:
            'An array of <code>ProjectSourceVersion</code> objects that override the secondary source versions in the batch build project.',
        }),
      ]),
    ),
    sourceVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>The version of the batch build input to be built, for this build only. If not specified, the latest version is used. If specified, the contents depends on the source provider:</p> <dl> <dt>CodeCommit</dt> <dd> <p>The commit ID, branch, or Git tag to use.</p> </dd> <dt>GitHub</dt> <dd> <p>The commit ID, pull request ID, branch name, or tag name that corresponds to the version of the source code you want to build. If a pull request ID is specified, it must use the format <code>pr/pull-request-ID</code> (for example <code>pr/25</code>). If a branch name is specified, the branch's HEAD commit ID is used. If not specified, the default branch's HEAD commit ID is used.</p> </dd> <dt>Bitbucket</dt> <dd> <p>The commit ID, branch name, or tag name that corresponds to the version of the source code you want to build. If a branch name is specified, the branch's HEAD commit ID is used. If not specified, the default branch's HEAD commit ID is used.</p> </dd> <dt>Amazon S3</dt> <dd> <p>The version ID of the object that represents the build input ZIP file to use.</p> </dd> </dl> <p>If <code>sourceVersion</code> is specified at the project level, then this <code>sourceVersion</code> (at the build level) takes precedence. </p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/codebuild/latest/userguide/sample-source-version.html\">Source Version Sample with CodeBuild</a> in the <i>CodeBuild User Guide</i>. </p>",
        }),
      ]),
    ),
    artifactsOverride: Type.Optional(
      Type.Intersect([
        ProjectArtifactsSchema,
        Type.Any({
          description:
            'An array of <code>ProjectArtifacts</code> objects that contains information about the build output artifact overrides for the build project.',
        }),
      ]),
    ),
    secondaryArtifactsOverride: Type.Optional(
      Type.Intersect([
        ProjectArtifactsListSchema,
        Type.Any({
          description:
            'An array of <code>ProjectArtifacts</code> objects that override the secondary artifacts defined in the batch build project.',
        }),
      ]),
    ),
    environmentVariablesOverride: Type.Optional(
      Type.Intersect([
        EnvironmentVariablesSchema,
        Type.Any({
          description:
            'An array of <code>EnvironmentVariable</code> objects that override, or add to, the environment variables defined in the batch build project.',
        }),
      ]),
    ),
    sourceTypeOverride: Type.Optional(
      Type.Intersect([
        SourceTypeSchema,
        Type.Any({
          description:
            'The source input type that overrides the source input defined in the batch build project.',
        }),
      ]),
    ),
    sourceLocationOverride: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A location that overrides, for this batch build, the source location defined in the batch build project.',
        }),
      ]),
    ),
    sourceAuthOverride: Type.Optional(
      Type.Intersect([
        SourceAuthSchema,
        Type.Any({
          description:
            "A <code>SourceAuth</code> object that overrides the one defined in the batch build project. This override applies only if the build project's source is BitBucket or GitHub.",
        }),
      ]),
    ),
    gitCloneDepthOverride: Type.Optional(
      Type.Intersect([
        GitCloneDepthSchema,
        Type.Any({
          description:
            'The user-defined depth of history, with a minimum value of 0, that overrides, for this batch build only, any previous depth of history defined in the batch build project.',
        }),
      ]),
    ),
    gitSubmodulesConfigOverride: Type.Optional(
      Type.Intersect([
        GitSubmodulesConfigSchema,
        Type.Any({
          description:
            'A <code>GitSubmodulesConfig</code> object that overrides the Git submodules configuration for this batch build.',
        }),
      ]),
    ),
    buildspecOverride: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>A buildspec file declaration that overrides, for this build only, the latest one already defined in the build project.</p> <p>If this value is set, it can be either an inline buildspec definition, the path to an alternate buildspec file relative to the value of the built-in <code>CODEBUILD_SRC_DIR</code> environment variable, or the path to an S3 bucket. The bucket must be in the same Amazon Web Services Region as the build project. Specify the buildspec file using its ARN (for example, <code>arn:aws:s3:::my-codebuild-sample2/buildspec.yml</code>). If this value is not provided or is set to an empty string, the source code must contain a buildspec file in its root directory. For more information, see <a href="https://docs.aws.amazon.com/codebuild/latest/userguide/build-spec-ref.html#build-spec-ref-name-storage">Buildspec File Name and Storage Location</a>. </p>',
        }),
      ]),
    ),
    insecureSslOverride: Type.Optional(
      Type.Intersect([
        WrapperBooleanSchema,
        Type.Any({
          description:
            "Enable this flag to override the insecure SSL setting that is specified in the batch build project. The insecure SSL setting determines whether to ignore SSL warnings while connecting to the project source code. This override applies only if the build's source is GitHub Enterprise.",
        }),
      ]),
    ),
    reportBuildBatchStatusOverride: Type.Optional(
      Type.Intersect([
        WrapperBooleanSchema,
        Type.Any({
          description:
            "<p>Set to <code>true</code> to report to your source provider the status of a batch build's start and completion. If you use this option with a source provider other than GitHub, GitHub Enterprise, or Bitbucket, an <code>invalidInputException</code> is thrown. </p> <note> <p>The status of a build triggered by a webhook is always reported to your source provider. </p> </note>",
        }),
      ]),
    ),
    environmentTypeOverride: Type.Optional(
      Type.Intersect([
        EnvironmentTypeSchema,
        Type.Any({
          description:
            'A container type for this batch build that overrides the one specified in the batch build project.',
        }),
      ]),
    ),
    imageOverride: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            'The name of an image for this batch build that overrides the one specified in the batch build project.',
        }),
      ]),
    ),
    computeTypeOverride: Type.Optional(
      Type.Intersect([
        ComputeTypeSchema,
        Type.Any({
          description:
            'The name of a compute type for this batch build that overrides the one specified in the batch build project.',
        }),
      ]),
    ),
    certificateOverride: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of a certificate for this batch build that overrides the one specified in the batch build project.',
        }),
      ]),
    ),
    cacheOverride: Type.Optional(
      Type.Intersect([
        ProjectCacheSchema,
        Type.Any({
          description: 'A <code>ProjectCache</code> object that specifies cache overrides.',
        }),
      ]),
    ),
    serviceRoleOverride: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            'The name of a service role for this batch build that overrides the one specified in the batch build project.',
        }),
      ]),
    ),
    privilegedModeOverride: Type.Optional(
      Type.Intersect([
        WrapperBooleanSchema,
        Type.Any({
          description: 'Enable this flag to override privileged mode in the batch build project.',
        }),
      ]),
    ),
    buildTimeoutInMinutesOverride: Type.Optional(
      Type.Intersect([
        TimeOutSchema,
        Type.Any({
          description: 'Overrides the build timeout specified in the batch build project.',
        }),
      ]),
    ),
    queuedTimeoutInMinutesOverride: Type.Optional(
      Type.Intersect([
        TimeOutSchema,
        Type.Any({
          description:
            'The number of minutes a batch build is allowed to be queued before it times out.',
        }),
      ]),
    ),
    encryptionKeyOverride: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            "<p>The Key Management Service customer master key (CMK) that overrides the one specified in the batch build project. The CMK key encrypts the build output artifacts.</p> <note> <p>You can use a cross-account KMS key to encrypt the build output artifacts if your service role has permission to that key. </p> </note> <p>You can specify either the Amazon Resource Name (ARN) of the CMK or, if available, the CMK's alias (using the format <code>alias/&lt;alias-name&gt;</code>).</p>",
        }),
      ]),
    ),
    logsConfigOverride: Type.Optional(
      Type.Intersect([
        LogsConfigSchema,
        Type.Any({
          description:
            'A <code>LogsConfig</code> object that override the log settings defined in the batch build project.',
        }),
      ]),
    ),
    registryCredentialOverride: Type.Optional(
      Type.Intersect([
        RegistryCredentialSchema,
        Type.Any({
          description:
            'A <code>RegistryCredential</code> object that overrides credentials for access to a private registry.',
        }),
      ]),
    ),
    imagePullCredentialsTypeOverride: Type.Optional(
      Type.Intersect([
        ImagePullCredentialsTypeSchema,
        Type.Any({
          description:
            "<p>The type of credentials CodeBuild uses to pull images in your batch build. There are two valid values: </p> <dl> <dt>CODEBUILD</dt> <dd> <p>Specifies that CodeBuild uses its own credentials. This requires that you modify your ECR repository policy to trust CodeBuild's service principal.</p> </dd> <dt>SERVICE_ROLE</dt> <dd> <p>Specifies that CodeBuild uses your build project's service role. </p> </dd> </dl> <p>When using a cross-account or private registry image, you must use <code>SERVICE_ROLE</code> credentials. When using an CodeBuild curated image, you must use <code>CODEBUILD</code> credentials. </p>",
        }),
      ]),
    ),
    buildBatchConfigOverride: Type.Optional(
      Type.Intersect([
        ProjectBuildBatchConfigSchema,
        Type.Any({
          description:
            'A <code>BuildBatchConfigOverride</code> object that contains batch build configuration overrides.',
        }),
      ]),
    ),
    debugSessionEnabled: Type.Optional(
      Type.Intersect([
        WrapperBooleanSchema,
        Type.Any({
          description:
            'Specifies if session debugging is enabled for this batch build. For more information, see <a href="https://docs.aws.amazon.com/codebuild/latest/userguide/session-manager.html">Viewing a running build in Session Manager</a>. Batch session debugging is not supported for matrix batch builds.',
        }),
      ]),
    ),
  },
  { ref: 'StartBuildBatchInput' },
)

export type StartBuildBatchInput = Static<typeof StartBuildBatchInputSchema>

export const StopBuildOutputSchema = Type.Object(
  {
    build: Type.Optional(
      Type.Intersect([BuildSchema, Type.Any({ description: 'Information about the build.' })]),
    ),
  },
  { ref: 'StopBuildOutput' },
)

export type StopBuildOutput = Static<typeof StopBuildOutputSchema>

export const StopBuildInputSchema = Type.Object(
  { id: Type.Intersect([NonEmptyStringSchema, Type.Any({ description: 'The ID of the build.' })]) },
  { ref: 'StopBuildInput' },
)

export type StopBuildInput = Static<typeof StopBuildInputSchema>

export const StopBuildBatchOutputSchema = Type.Object(
  { buildBatch: Type.Optional(BuildBatchSchema) },
  { ref: 'StopBuildBatchOutput' },
)

export type StopBuildBatchOutput = Static<typeof StopBuildBatchOutputSchema>

export const StopBuildBatchInputSchema = Type.Object(
  {
    id: Type.Intersect([
      NonEmptyStringSchema,
      Type.Any({ description: 'The identifier of the batch build to stop.' }),
    ]),
  },
  { ref: 'StopBuildBatchInput' },
)

export type StopBuildBatchInput = Static<typeof StopBuildBatchInputSchema>

export const UpdateProjectOutputSchema = Type.Object(
  {
    project: Type.Optional(
      Type.Intersect([
        ProjectSchema,
        Type.Any({ description: 'Information about the build project that was changed.' }),
      ]),
    ),
  },
  { ref: 'UpdateProjectOutput' },
)

export type UpdateProjectOutput = Static<typeof UpdateProjectOutputSchema>

export const UpdateProjectInputSchema = Type.Object(
  {
    name: Type.Intersect([
      NonEmptyStringSchema,
      Type.Any({
        description:
          "<p>The name of the build project.</p> <note> <p>You cannot change a build project's name.</p> </note>",
      }),
    ]),
    description: Type.Optional(
      Type.Intersect([
        ProjectDescriptionSchema,
        Type.Any({ description: 'A new or replacement description of the build project.' }),
      ]),
    ),
    source: Type.Optional(
      Type.Intersect([
        ProjectSourceSchema,
        Type.Any({
          description:
            'Information to be changed about the build input source code for the build project.',
        }),
      ]),
    ),
    secondarySources: Type.Optional(
      Type.Intersect([
        ProjectSourcesSchema,
        Type.Any({ description: ' An array of <code>ProjectSource</code> objects. ' }),
      ]),
    ),
    sourceVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p> A version of the build input to be built for this project. If not specified, the latest version is used. If specified, it must be one of: </p> <ul> <li> <p>For CodeCommit: the commit ID, branch, or Git tag to use.</p> </li> <li> <p>For GitHub: the commit ID, pull request ID, branch name, or tag name that corresponds to the version of the source code you want to build. If a pull request ID is specified, it must use the format <code>pr/pull-request-ID</code> (for example <code>pr/25</code>). If a branch name is specified, the branch's HEAD commit ID is used. If not specified, the default branch's HEAD commit ID is used.</p> </li> <li> <p>For Bitbucket: the commit ID, branch name, or tag name that corresponds to the version of the source code you want to build. If a branch name is specified, the branch's HEAD commit ID is used. If not specified, the default branch's HEAD commit ID is used.</p> </li> <li> <p>For Amazon S3: the version ID of the object that represents the build input ZIP file to use.</p> </li> </ul> <p> If <code>sourceVersion</code> is specified at the build level, then that version takes precedence over this <code>sourceVersion</code> (at the project level). </p> <p> For more information, see <a href=\"https://docs.aws.amazon.com/codebuild/latest/userguide/sample-source-version.html\">Source Version Sample with CodeBuild</a> in the <i>CodeBuild User Guide</i>. </p>",
        }),
      ]),
    ),
    secondarySourceVersions: Type.Optional(
      Type.Intersect([
        ProjectSecondarySourceVersionsSchema,
        Type.Any({
          description:
            ' An array of <code>ProjectSourceVersion</code> objects. If <code>secondarySourceVersions</code> is specified at the build level, then they take over these <code>secondarySourceVersions</code> (at the project level). ',
        }),
      ]),
    ),
    artifacts: Type.Optional(
      Type.Intersect([
        ProjectArtifactsSchema,
        Type.Any({
          description:
            'Information to be changed about the build output artifacts for the build project.',
        }),
      ]),
    ),
    secondaryArtifacts: Type.Optional(
      Type.Intersect([
        ProjectArtifactsListSchema,
        Type.Any({ description: ' An array of <code>ProjectArtifact</code> objects. ' }),
      ]),
    ),
    cache: Type.Optional(
      Type.Intersect([
        ProjectCacheSchema,
        Type.Any({
          description:
            'Stores recently used information so that it can be quickly accessed at a later time.',
        }),
      ]),
    ),
    environment: Type.Optional(
      Type.Intersect([
        ProjectEnvironmentSchema,
        Type.Any({
          description:
            'Information to be changed about the build environment for the build project.',
        }),
      ]),
    ),
    serviceRole: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            'The replacement ARN of the IAM role that enables CodeBuild to interact with dependent Amazon Web Services services on behalf of the Amazon Web Services account.',
        }),
      ]),
    ),
    timeoutInMinutes: Type.Optional(
      Type.Intersect([
        TimeOutSchema,
        Type.Any({
          description:
            'The replacement value in minutes, from 5 to 480 (8 hours), for CodeBuild to wait before timing out any related build that did not get marked as completed.',
        }),
      ]),
    ),
    queuedTimeoutInMinutes: Type.Optional(
      Type.Intersect([
        TimeOutSchema,
        Type.Any({
          description:
            ' The number of minutes a build is allowed to be queued before it times out. ',
        }),
      ]),
    ),
    encryptionKey: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            "<p>The Key Management Service customer master key (CMK) to be used for encrypting the build output artifacts.</p> <note> <p> You can use a cross-account KMS key to encrypt the build output artifacts if your service role has permission to that key. </p> </note> <p>You can specify either the Amazon Resource Name (ARN) of the CMK or, if available, the CMK's alias (using the format <code>alias/&lt;alias-name&gt;</code>). </p>",
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            '<p>An updated list of tag key and value pairs associated with this build project.</p> <p>These tags are available for use by Amazon Web Services services that support CodeBuild build project tags.</p>',
        }),
      ]),
    ),
    vpcConfig: Type.Optional(
      Type.Intersect([
        VpcConfigSchema,
        Type.Any({
          description: 'VpcConfig enables CodeBuild to access resources in an Amazon VPC.',
        }),
      ]),
    ),
    badgeEnabled: Type.Optional(
      Type.Intersect([
        WrapperBooleanSchema,
        Type.Any({
          description:
            "Set this to true to generate a publicly accessible URL for your project's build badge.",
        }),
      ]),
    ),
    logsConfig: Type.Optional(
      Type.Intersect([
        LogsConfigSchema,
        Type.Any({
          description:
            ' Information about logs for the build project. A project can create logs in CloudWatch Logs, logs in an S3 bucket, or both. ',
        }),
      ]),
    ),
    fileSystemLocations: Type.Optional(
      Type.Intersect([
        ProjectFileSystemLocationsSchema,
        Type.Any({
          description:
            ' An array of <code>ProjectFileSystemLocation</code> objects for a CodeBuild build project. A <code>ProjectFileSystemLocation</code> object specifies the <code>identifier</code>, <code>location</code>, <code>mountOptions</code>, <code>mountPoint</code>, and <code>type</code> of a file system created using Amazon Elastic File System. ',
        }),
      ]),
    ),
    buildBatchConfig: Type.Optional(ProjectBuildBatchConfigSchema),
    concurrentBuildLimit: Type.Optional(
      Type.Intersect([
        WrapperIntSchema,
        Type.Any({
          description:
            '<p>The maximum number of concurrent builds that are allowed for this project.</p> <p>New builds are only started if the current number of builds is less than or equal to this limit. If the current build count meets this limit, new builds are throttled and are not run.</p> <p>To remove this limit, set this value to -1.</p>',
        }),
      ]),
    ),
  },
  { ref: 'UpdateProjectInput' },
)

export type UpdateProjectInput = Static<typeof UpdateProjectInputSchema>

export const UpdateProjectVisibilityOutputSchema = Type.Object(
  {
    projectArn: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the build project.' }),
      ]),
    ),
    publicProjectAlias: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description: 'Contains the project identifier used with the public build APIs. ',
        }),
      ]),
    ),
    projectVisibility: Type.Optional(ProjectVisibilityTypeSchema),
  },
  { ref: 'UpdateProjectVisibilityOutput' },
)

export type UpdateProjectVisibilityOutput = Static<typeof UpdateProjectVisibilityOutputSchema>

export const UpdateProjectVisibilityInputSchema = Type.Object(
  {
    projectArn: Type.Intersect([
      NonEmptyStringSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the build project.' }),
    ]),
    projectVisibility: ProjectVisibilityTypeSchema,
    resourceAccessRole: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            "The ARN of the IAM role that enables CodeBuild to access the CloudWatch Logs and Amazon S3 artifacts for the project's builds.",
        }),
      ]),
    ),
  },
  { ref: 'UpdateProjectVisibilityInput' },
)

export type UpdateProjectVisibilityInput = Static<typeof UpdateProjectVisibilityInputSchema>

export const UpdateReportGroupOutputSchema = Type.Object(
  {
    reportGroup: Type.Optional(
      Type.Intersect([
        ReportGroupSchema,
        Type.Any({ description: ' Information about the updated report group. ' }),
      ]),
    ),
  },
  { ref: 'UpdateReportGroupOutput' },
)

export type UpdateReportGroupOutput = Static<typeof UpdateReportGroupOutputSchema>

export const UpdateReportGroupInputSchema = Type.Object(
  {
    arn: Type.Intersect([
      NonEmptyStringSchema,
      Type.Any({ description: ' The ARN of the report group to update. ' }),
    ]),
    exportConfig: Type.Optional(
      Type.Intersect([
        ReportExportConfigSchema,
        Type.Any({
          description:
            '<p> Used to specify an updated export type. Valid values are: </p> <ul> <li> <p> <code>S3</code>: The report results are exported to an S3 bucket. </p> </li> <li> <p> <code>NO_EXPORT</code>: The report results are not exported. </p> </li> </ul>',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            '<p> An updated list of tag key and value pairs associated with this report group. </p> <p>These tags are available for use by Amazon Web Services services that support CodeBuild report group tags.</p>',
        }),
      ]),
    ),
  },
  { ref: 'UpdateReportGroupInput' },
)

export type UpdateReportGroupInput = Static<typeof UpdateReportGroupInputSchema>

export const UpdateWebhookOutputSchema = Type.Object(
  {
    webhook: Type.Optional(
      Type.Intersect([
        WebhookSchema,
        Type.Any({
          description:
            " Information about a repository's webhook that is associated with a project in CodeBuild. ",
        }),
      ]),
    ),
  },
  { ref: 'UpdateWebhookOutput' },
)

export type UpdateWebhookOutput = Static<typeof UpdateWebhookOutputSchema>

export const UpdateWebhookInputSchema = Type.Object(
  {
    projectName: Type.Intersect([
      ProjectNameSchema,
      Type.Any({ description: 'The name of the CodeBuild project.' }),
    ]),
    branchFilter: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>A regular expression used to determine which repository branches are built when a webhook is triggered. If the name of a branch matches the regular expression, then it is built. If <code>branchFilter</code> is empty, then all branches are built.</p> <note> <p> It is recommended that you use <code>filterGroups</code> instead of <code>branchFilter</code>. </p> </note>',
        }),
      ]),
    ),
    rotateSecret: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            " A boolean value that specifies whether the associated GitHub repository's secret token should be updated. If you use Bitbucket for your repository, <code>rotateSecret</code> is ignored. ",
        }),
      ]),
    ),
    filterGroups: Type.Optional(
      Type.Intersect([
        FilterGroupsSchema,
        Type.Any({
          description:
            ' An array of arrays of <code>WebhookFilter</code> objects used to determine if a webhook event can trigger a build. A filter group must contain at least one <code>EVENT</code> <code>WebhookFilter</code>. ',
        }),
      ]),
    ),
    buildType: Type.Optional(
      Type.Intersect([
        WebhookBuildTypeSchema,
        Type.Any({ description: 'Specifies the type of build this webhook will trigger.' }),
      ]),
    ),
  },
  { ref: 'UpdateWebhookInput' },
)

export type UpdateWebhookInput = Static<typeof UpdateWebhookInputSchema>

export const XAmzContentSha256ParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzDateParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzAlgorithmParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzCredentialParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSecurityTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignatureParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignedHeadersParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
