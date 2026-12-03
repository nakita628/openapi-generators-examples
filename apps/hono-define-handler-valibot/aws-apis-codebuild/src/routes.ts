import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const NonEmptyStringSchema = v.pipe(v.string(), v.minCodePoints(1))

export type NonEmptyString = v.InferOutput<typeof NonEmptyStringSchema>

export const BuildIdsSchema = v.pipe(
  v.array(NonEmptyStringSchema),
  v.minLength(1),
  v.maxLength(100),
)

export type BuildIds = v.InferOutput<typeof BuildIdsSchema>

export const StringSchema = v.string()

export type String = v.InferOutput<typeof StringSchema>

export const BuildNotDeletedSchema = v.pipe(
  v.partial(
    v.object({
      id: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description('The ID of the build that could not be successfully deleted.'),
        ),
      ]),
      statusCode: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Additional information about the build that could not be successfully deleted.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Information about a build that could not be successfully deleted.'),
)

export type BuildNotDeleted = v.InferOutput<typeof BuildNotDeletedSchema>

export const BuildsNotDeletedSchema = v.array(BuildNotDeletedSchema)

export type BuildsNotDeleted = v.InferOutput<typeof BuildsNotDeletedSchema>

export const BatchDeleteBuildsOutputSchema = v.partial(
  v.object({
    buildsDeleted: v.intersect([
      BuildIdsSchema,
      v.pipe(v.any(), v.description('The IDs of the builds that were successfully deleted.')),
    ]),
    buildsNotDeleted: v.intersect([
      BuildsNotDeletedSchema,
      v.pipe(
        v.any(),
        v.description('Information about any builds that could not be successfully deleted.'),
      ),
    ]),
  }),
)

export type BatchDeleteBuildsOutput = v.InferOutput<typeof BatchDeleteBuildsOutputSchema>

export const BatchDeleteBuildsInputSchema = v.object({
  ids: v.intersect([
    BuildIdsSchema,
    v.pipe(v.any(), v.description('The IDs of the builds to delete.')),
  ]),
})

export type BatchDeleteBuildsInput = v.InferOutput<typeof BatchDeleteBuildsInputSchema>

export const InvalidInputExceptionSchema = v.any()

export type InvalidInputException = v.InferOutput<typeof InvalidInputExceptionSchema>

export const TimestampSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type Timestamp = v.InferOutput<typeof TimestampSchema>

export const StatusTypeSchema = v.picklist([
  'SUCCEEDED',
  'FAILED',
  'FAULT',
  'TIMED_OUT',
  'IN_PROGRESS',
  'STOPPED',
])

export type StatusType = v.InferOutput<typeof StatusTypeSchema>

export const BuildBatchPhaseTypeSchema = v.picklist([
  'SUBMITTED',
  'DOWNLOAD_BATCHSPEC',
  'IN_PROGRESS',
  'COMBINE_ARTIFACTS',
  'SUCCEEDED',
  'FAILED',
  'STOPPED',
])

export type BuildBatchPhaseType = v.InferOutput<typeof BuildBatchPhaseTypeSchema>

export const WrapperLongSchema = v.pipe(v.number(), v.integer())

export type WrapperLong = v.InferOutput<typeof WrapperLongSchema>

export const PhaseContextSchema = v.pipe(
  v.partial(
    v.object({
      statusCode: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The status code for the context of the build phase.')),
      ]),
      message: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "An explanation of the build phase's context. This might include a command ID and an exit code.",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Additional information about a build phase that has an error. You can use this information for troubleshooting.',
  ),
)

export type PhaseContext = v.InferOutput<typeof PhaseContextSchema>

export const PhaseContextsSchema = v.array(PhaseContextSchema)

export type PhaseContexts = v.InferOutput<typeof PhaseContextsSchema>

export const BuildBatchPhaseSchema = v.pipe(
  v.partial(
    v.object({
      phaseType: v.intersect([
        BuildBatchPhaseTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of the batch build phase. Valid values include:</p> <dl> <dt>COMBINE_ARTIFACTS</dt> <dd> <p>Build output artifacts are being combined and uploaded to the output location.</p> </dd> <dt>DOWNLOAD_BATCHSPEC</dt> <dd> <p>The batch build specification is being downloaded.</p> </dd> <dt>FAILED</dt> <dd> <p>One or more of the builds failed.</p> </dd> <dt>IN_PROGRESS</dt> <dd> <p>The batch build is in progress.</p> </dd> <dt>STOPPED</dt> <dd> <p>The batch build was stopped.</p> </dd> <dt>SUBMITTED</dt> <dd> <p>The btach build has been submitted.</p> </dd> <dt>SUCCEEDED</dt> <dd> <p>The batch build succeeded.</p> </dd> </dl>',
          ),
        ),
      ]),
      phaseStatus: v.intersect([
        StatusTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The current status of the batch build phase. Valid values include:</p> <dl> <dt>FAILED</dt> <dd> <p>The build phase failed.</p> </dd> <dt>FAULT</dt> <dd> <p>The build phase faulted.</p> </dd> <dt>IN_PROGRESS</dt> <dd> <p>The build phase is still in progress.</p> </dd> <dt>STOPPED</dt> <dd> <p>The build phase stopped.</p> </dd> <dt>SUCCEEDED</dt> <dd> <p>The build phase succeeded.</p> </dd> <dt>TIMED_OUT</dt> <dd> <p>The build phase timed out.</p> </dd> </dl>',
          ),
        ),
      ]),
      startTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('When the batch build phase started, expressed in Unix time format.'),
        ),
      ]),
      endTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('When the batch build phase ended, expressed in Unix time format.'),
        ),
      ]),
      durationInSeconds: v.intersect([
        WrapperLongSchema,
        v.pipe(
          v.any(),
          v.description(
            "How long, in seconds, between the starting and ending times of the batch build's phase.",
          ),
        ),
      ]),
      contexts: v.intersect([
        PhaseContextsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Additional information about the batch build phase. Especially to help troubleshoot a failed batch build.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains information about a stage for a batch build.'),
)

export type BuildBatchPhase = v.InferOutput<typeof BuildBatchPhaseSchema>

export const BuildBatchPhasesSchema = v.array(BuildBatchPhaseSchema)

export type BuildBatchPhases = v.InferOutput<typeof BuildBatchPhasesSchema>

export const SourceTypeSchema = v.picklist([
  'CODECOMMIT',
  'CODEPIPELINE',
  'GITHUB',
  'S3',
  'BITBUCKET',
  'GITHUB_ENTERPRISE',
  'NO_SOURCE',
])

export type SourceType = v.InferOutput<typeof SourceTypeSchema>

export const GitCloneDepthSchema = v.pipe(v.number(), v.integer(), v.minValue(0))

export type GitCloneDepth = v.InferOutput<typeof GitCloneDepthSchema>

export const WrapperBooleanSchema = v.boolean()

export type WrapperBoolean = v.InferOutput<typeof WrapperBooleanSchema>

export const GitSubmodulesConfigSchema = v.pipe(
  v.object({
    fetchSubmodules: v.intersect([
      WrapperBooleanSchema,
      v.pipe(
        v.any(),
        v.description(' Set to true to fetch Git submodules for your CodeBuild build project. '),
      ),
    ]),
  }),
  v.description(
    ' Information about the Git submodules configuration for an CodeBuild build project. ',
  ),
)

export type GitSubmodulesConfig = v.InferOutput<typeof GitSubmodulesConfigSchema>

export const SourceAuthTypeSchema = v.literal('OAUTH')

export type SourceAuthType = v.InferOutput<typeof SourceAuthTypeSchema>

export const SourceAuthSchema = v.pipe(
  v.object({
    type: v.intersect([
      SourceAuthTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<note> <p> This data type is deprecated and is no longer accurate or used. </p> </note> <p>The authorization type to use. The only valid value is <code>OAUTH</code>, which represents the OAuth authorization type.</p>',
        ),
      ),
    ]),
    resource: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The resource value that applies to the specified authorization type.'),
        ),
      ]),
    ),
  }),
  v.description(
    "<p>Information about the authorization settings for CodeBuild to access the source code to be built.</p> <p>This information is for the CodeBuild console's use only. Your code should not get or set this information directly.</p>",
  ),
)

export type SourceAuth = v.InferOutput<typeof SourceAuthSchema>

export const BuildStatusConfigSchema = v.pipe(
  v.partial(
    v.object({
      context: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies the context of the build status CodeBuild sends to the source provider. The usage of this parameter depends on the source provider.</p> <dl> <dt>Bitbucket</dt> <dd> <p>This parameter is used for the <code>name</code> parameter in the Bitbucket commit status. For more information, see <a href="https://developer.atlassian.com/bitbucket/api/2/reference/resource/repositories/%7Bworkspace%7D/%7Brepo_slug%7D/commit/%7Bnode%7D/statuses/build">build</a> in the Bitbucket API documentation.</p> </dd> <dt>GitHub/GitHub Enterprise Server</dt> <dd> <p>This parameter is used for the <code>context</code> parameter in the GitHub commit status. For more information, see <a href="https://developer.github.com/v3/repos/statuses/#create-a-commit-status">Create a commit status</a> in the GitHub developer guide.</p> </dd> </dl>',
          ),
        ),
      ]),
      targetUrl: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies the target url of the build status CodeBuild sends to the source provider. The usage of this parameter depends on the source provider.</p> <dl> <dt>Bitbucket</dt> <dd> <p>This parameter is used for the <code>url</code> parameter in the Bitbucket commit status. For more information, see <a href="https://developer.atlassian.com/bitbucket/api/2/reference/resource/repositories/%7Bworkspace%7D/%7Brepo_slug%7D/commit/%7Bnode%7D/statuses/build">build</a> in the Bitbucket API documentation.</p> </dd> <dt>GitHub/GitHub Enterprise Server</dt> <dd> <p>This parameter is used for the <code>target_url</code> parameter in the GitHub commit status. For more information, see <a href="https://developer.github.com/v3/repos/statuses/#create-a-commit-status">Create a commit status</a> in the GitHub developer guide.</p> </dd> </dl>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Contains information that defines how the CodeBuild build project reports the build status to the source provider. ',
  ),
)

export type BuildStatusConfig = v.InferOutput<typeof BuildStatusConfigSchema>

export const ProjectSourceSchema = v.pipe(
  v.object({
    type: v.intersect([
      SourceTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The type of repository that contains the source code to be built. Valid values include:</p> <ul> <li> <p> <code>BITBUCKET</code>: The source code is in a Bitbucket repository.</p> </li> <li> <p> <code>CODECOMMIT</code>: The source code is in an CodeCommit repository.</p> </li> <li> <p> <code>CODEPIPELINE</code>: The source code settings are specified in the source action of a pipeline in CodePipeline.</p> </li> <li> <p> <code>GITHUB</code>: The source code is in a GitHub or GitHub Enterprise Cloud repository.</p> </li> <li> <p> <code>GITHUB_ENTERPRISE</code>: The source code is in a GitHub Enterprise Server repository.</p> </li> <li> <p> <code>NO_SOURCE</code>: The project does not have input source code.</p> </li> <li> <p> <code>S3</code>: The source code is in an Amazon S3 bucket.</p> </li> </ul>',
        ),
      ),
    ]),
    location: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Information about the location of the source code to be built. Valid values include:</p> <ul> <li> <p>For source code settings that are specified in the source action of a pipeline in CodePipeline, <code>location</code> should not be specified. If it is specified, CodePipeline ignores it. This is because CodePipeline uses the settings in a pipeline's source action instead of this value.</p> </li> <li> <p>For source code in an CodeCommit repository, the HTTPS clone URL to the repository that contains the source code and the buildspec file (for example, <code>https://git-codecommit.&lt;region-ID&gt;.amazonaws.com/v1/repos/&lt;repo-name&gt;</code>).</p> </li> <li> <p>For source code in an Amazon S3 input bucket, one of the following. </p> <ul> <li> <p>The path to the ZIP file that contains the source code (for example, <code>&lt;bucket-name&gt;/&lt;path&gt;/&lt;object-name&gt;.zip</code>). </p> </li> <li> <p>The path to the folder that contains the source code (for example, <code>&lt;bucket-name&gt;/&lt;path-to-source-code&gt;/&lt;folder&gt;/</code>). </p> </li> </ul> </li> <li> <p>For source code in a GitHub repository, the HTTPS clone URL to the repository that contains the source and the buildspec file. You must connect your Amazon Web Services account to your GitHub account. Use the CodeBuild console to start creating a build project. When you use the console to connect (or reconnect) with GitHub, on the GitHub <b>Authorize application</b> page, for <b>Organization access</b>, choose <b>Request access</b> next to each repository you want to allow CodeBuild to have access to, and then choose <b>Authorize application</b>. (After you have connected to your GitHub account, you do not need to finish creating the build project. You can leave the CodeBuild console.) To instruct CodeBuild to use this connection, in the <code>source</code> object, set the <code>auth</code> object's <code>type</code> value to <code>OAUTH</code>.</p> </li> <li> <p>For source code in a Bitbucket repository, the HTTPS clone URL to the repository that contains the source and the buildspec file. You must connect your Amazon Web Services account to your Bitbucket account. Use the CodeBuild console to start creating a build project. When you use the console to connect (or reconnect) with Bitbucket, on the Bitbucket <b>Confirm access to your account</b> page, choose <b>Grant access</b>. (After you have connected to your Bitbucket account, you do not need to finish creating the build project. You can leave the CodeBuild console.) To instruct CodeBuild to use this connection, in the <code>source</code> object, set the <code>auth</code> object's <code>type</code> value to <code>OAUTH</code>.</p> </li> </ul> <p> If you specify <code>CODEPIPELINE</code> for the <code>Type</code> property, don't specify this property. For all of the other types, you must specify <code>Location</code>. </p>",
          ),
        ),
      ]),
    ),
    gitCloneDepth: v.optional(
      v.intersect([
        GitCloneDepthSchema,
        v.pipe(
          v.any(),
          v.description('Information about the Git clone depth for the build project.'),
        ),
      ]),
    ),
    gitSubmodulesConfig: v.optional(
      v.intersect([
        GitSubmodulesConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Information about the Git submodules configuration for the build project. ',
          ),
        ),
      ]),
    ),
    buildspec: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The buildspec file declaration to use for the builds in this build project.</p> <p> If this value is set, it can be either an inline buildspec definition, the path to an alternate buildspec file relative to the value of the built-in <code>CODEBUILD_SRC_DIR</code> environment variable, or the path to an S3 bucket. The bucket must be in the same Amazon Web Services Region as the build project. Specify the buildspec file using its ARN (for example, <code>arn:aws:s3:::my-codebuild-sample2/buildspec.yml</code>). If this value is not provided or is set to an empty string, the source code must contain a buildspec file in its root directory. For more information, see <a href="https://docs.aws.amazon.com/codebuild/latest/userguide/build-spec-ref.html#build-spec-ref-name-storage">Buildspec File Name and Storage Location</a>. </p>',
          ),
        ),
      ]),
    ),
    auth: v.optional(
      v.intersect([
        SourceAuthSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Information about the authorization settings for CodeBuild to access the source code to be built.</p> <p>This information is for the CodeBuild console's use only. Your code should not get or set this information directly.</p>",
          ),
        ),
      ]),
    ),
    reportBuildStatus: v.optional(
      v.intersect([
        WrapperBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> Set to true to report the status of a build\'s start and finish to your source provider. This option is valid only when your source provider is GitHub, GitHub Enterprise, or Bitbucket. If this is set and you use a different source provider, an <code>invalidInputException</code> is thrown. </p> <p>To be able to report the build status to the source provider, the user associated with the source provider must have write access to the repo. If the user does not have write access, the build status cannot be updated. For more information, see <a href="https://docs.aws.amazon.com/codebuild/latest/userguide/access-tokens.html">Source provider access</a> in the <i>CodeBuild User Guide</i>.</p> <p>The status of a build triggered by a webhook is always reported to your source provider. </p> <p>If your project\'s builds are triggered by a webhook, you must push a new commit to the repo for a change to this property to take effect.</p>',
          ),
        ),
      ]),
    ),
    buildStatusConfig: v.optional(
      v.intersect([
        BuildStatusConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'Contains information that defines how the build project reports the build status to the source provider. This option is only used when the source provider is <code>GITHUB</code>, <code>GITHUB_ENTERPRISE</code>, or <code>BITBUCKET</code>.',
          ),
        ),
      ]),
    ),
    insecureSsl: v.optional(
      v.intersect([
        WrapperBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Enable this flag to ignore SSL warnings while connecting to the project source code.',
          ),
        ),
      ]),
    ),
    sourceIdentifier: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'An identifier for this project source. The identifier can only contain alphanumeric characters and underscores, and must be less than 128 characters in length. ',
          ),
        ),
      ]),
    ),
  }),
  v.description('Information about the build input source code for the build project.'),
)

export type ProjectSource = v.InferOutput<typeof ProjectSourceSchema>

export const ProjectSourcesSchema = v.pipe(
  v.array(ProjectSourceSchema),
  v.minLength(0),
  v.maxLength(12),
)

export type ProjectSources = v.InferOutput<typeof ProjectSourcesSchema>

export const ProjectSourceVersionSchema = v.pipe(
  v.object({
    sourceIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'An identifier for a source in the build project. The identifier can only contain alphanumeric characters and underscores, and must be less than 128 characters in length. ',
        ),
      ),
    ]),
    sourceVersion: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The source version for the corresponding source identifier. If specified, must be one of:</p> <ul> <li> <p>For CodeCommit: the commit ID, branch, or Git tag to use.</p> </li> <li> <p>For GitHub: the commit ID, pull request ID, branch name, or tag name that corresponds to the version of the source code you want to build. If a pull request ID is specified, it must use the format <code>pr/pull-request-ID</code> (for example, <code>pr/25</code>). If a branch name is specified, the branch's HEAD commit ID is used. If not specified, the default branch's HEAD commit ID is used.</p> </li> <li> <p>For Bitbucket: the commit ID, branch name, or tag name that corresponds to the version of the source code you want to build. If a branch name is specified, the branch's HEAD commit ID is used. If not specified, the default branch's HEAD commit ID is used.</p> </li> <li> <p>For Amazon S3: the version ID of the object that represents the build input ZIP file to use.</p> </li> </ul> <p> For more information, see <a href=\"https://docs.aws.amazon.com/codebuild/latest/userguide/sample-source-version.html\">Source Version Sample with CodeBuild</a> in the <i>CodeBuild User Guide</i>. </p>",
        ),
      ),
    ]),
  }),
  v.description(' A source identifier and its corresponding version. '),
)

export type ProjectSourceVersion = v.InferOutput<typeof ProjectSourceVersionSchema>

export const ProjectSecondarySourceVersionsSchema = v.pipe(
  v.array(ProjectSourceVersionSchema),
  v.minLength(0),
  v.maxLength(12),
)

export type ProjectSecondarySourceVersions = v.InferOutput<
  typeof ProjectSecondarySourceVersionsSchema
>

export const BucketOwnerAccessSchema = v.pipe(
  v.picklist(['NONE', 'READ_ONLY', 'FULL']),
  v.description(
    '<p>Specifies the bucket owner\'s access for objects that another account uploads to their Amazon S3 bucket. By default, only the account that uploads the objects to the bucket has access to these objects. This property allows you to give the bucket owner access to these objects.</p> <note> <p>To use this property, your CodeBuild service role must have the <code>s3:PutBucketAcl</code> permission. This permission allows CodeBuild to modify the access control list for the bucket.</p> </note> <p>This property can be one of the following values:</p> <dl> <dt>NONE</dt> <dd> <p>The bucket owner does not have access to the objects. This is the default.</p> </dd> <dt>READ_ONLY</dt> <dd> <p>The bucket owner has read-only access to the objects. The uploading account retains ownership of the objects.</p> </dd> <dt>FULL</dt> <dd> <p>The bucket owner has full access to the objects. Object ownership is determined by the following criteria:</p> <ul> <li> <p>If the bucket is configured with the <b>Bucket owner preferred</b> setting, the bucket owner owns the objects. The uploading account will have object access as specified by the bucket\'s policy.</p> </li> <li> <p>Otherwise, the uploading account retains ownership of the objects.</p> </li> </ul> <p>For more information about Amazon S3 object ownership, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/about-object-ownership.html">Controlling ownership of uploaded objects using S3 Object Ownership</a> in the <i>Amazon Simple Storage Service User Guide</i>.</p> </dd> </dl>',
  ),
)

export type BucketOwnerAccess = v.InferOutput<typeof BucketOwnerAccessSchema>

export const BuildArtifactsSchema = v.pipe(
  v.partial(
    v.object({
      location: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Information about the location of the build artifacts.')),
      ]),
      sha256sum: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The SHA-256 hash of the build artifact.</p> <p>You can use this hash along with a checksum tool to confirm file integrity and authenticity.</p> <note> <p>This value is available only if the build project's <code>packaging</code> value is set to <code>ZIP</code>.</p> </note>",
          ),
        ),
      ]),
      md5sum: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The MD5 hash of the build artifact.</p> <p>You can use this hash along with a checksum tool to confirm file integrity and authenticity.</p> <note> <p>This value is available only if the build project's <code>packaging</code> value is set to <code>ZIP</code>.</p> </note>",
          ),
        ),
      ]),
      overrideArtifactName: v.intersect([
        WrapperBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            ' If this flag is set, a name specified in the buildspec file overrides the artifact name. The name specified in a buildspec file is calculated at build time and uses the Shell Command Language. For example, you can append a date and time to your artifact name so that it is always unique. ',
          ),
        ),
      ]),
      encryptionDisabled: v.intersect([
        WrapperBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Information that tells you if encryption for build artifacts is disabled. ',
          ),
        ),
      ]),
      artifactIdentifier: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description(' An identifier for this artifact definition. ')),
      ]),
      bucketOwnerAccess: BucketOwnerAccessSchema,
    }),
  ),
  v.description('Information about build output artifacts.'),
)

export type BuildArtifacts = v.InferOutput<typeof BuildArtifactsSchema>

export const BuildArtifactsListSchema = v.pipe(
  v.array(BuildArtifactsSchema),
  v.minLength(0),
  v.maxLength(12),
)

export type BuildArtifactsList = v.InferOutput<typeof BuildArtifactsListSchema>

export const CacheTypeSchema = v.picklist(['NO_CACHE', 'S3', 'LOCAL'])

export type CacheType = v.InferOutput<typeof CacheTypeSchema>

export const CacheModeSchema = v.picklist([
  'LOCAL_DOCKER_LAYER_CACHE',
  'LOCAL_SOURCE_CACHE',
  'LOCAL_CUSTOM_CACHE',
])

export type CacheMode = v.InferOutput<typeof CacheModeSchema>

export const ProjectCacheModesSchema = v.array(CacheModeSchema)

export type ProjectCacheModes = v.InferOutput<typeof ProjectCacheModesSchema>

export const ProjectCacheSchema = v.pipe(
  v.object({
    type: v.intersect([
      CacheTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The type of cache used by the build project. Valid values include:</p> <ul> <li> <p> <code>NO_CACHE</code>: The build project does not use any cache.</p> </li> <li> <p> <code>S3</code>: The build project reads and writes from and to S3.</p> </li> <li> <p> <code>LOCAL</code>: The build project stores a cache locally on a build host that is only available to that build host.</p> </li> </ul>',
        ),
      ),
    ]),
    location: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Information about the cache location: </p> <ul> <li> <p> <code>NO_CACHE</code> or <code>LOCAL</code>: This value is ignored.</p> </li> <li> <p> <code>S3</code>: This is the S3 bucket name/prefix.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    modes: v.optional(
      v.intersect([
        ProjectCacheModesSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An array of strings that specify the local cache modes. You can use one or more local cache modes at the same time. This is only used for <code>LOCAL</code> cache types.</p> <p>Possible values are:</p> <dl> <dt>LOCAL_SOURCE_CACHE</dt> <dd> <p>Caches Git metadata for primary and secondary sources. After the cache is created, subsequent builds pull only the change between commits. This mode is a good choice for projects with a clean working directory and a source that is a large Git repository. If you choose this option and your project does not use a Git repository (GitHub, GitHub Enterprise, or Bitbucket), the option is ignored. </p> </dd> <dt>LOCAL_DOCKER_LAYER_CACHE</dt> <dd> <p>Caches existing Docker layers. This mode is a good choice for projects that build or pull large Docker images. It can prevent the performance issues caused by pulling large Docker images down from the network. </p> <note> <ul> <li> <p>You can use a Docker layer cache in the Linux environment only. </p> </li> <li> <p>The <code>privileged</code> flag must be set so that your project has the required Docker permissions. </p> </li> <li> <p>You should consider the security implications before you use a Docker layer cache. </p> </li> </ul> </note> </dd> <dt>LOCAL_CUSTOM_CACHE</dt> <dd> <p>Caches directories you specify in the buildspec file. This mode is a good choice if your build scenario is not suited to one of the other three local cache modes. If you use a custom cache: </p> <ul> <li> <p>Only directories can be specified for caching. You cannot specify individual files. </p> </li> <li> <p>Symlinks are used to reference cached directories. </p> </li> <li> <p>Cached directories are linked to your build before it downloads its project sources. Cached items are overridden if a source item has the same name. Directories are specified using cache paths in the buildspec file. </p> </li> </ul> </dd> </dl>',
          ),
        ),
      ]),
    ),
  }),
  v.description('Information about the cache for the build project.'),
)

export type ProjectCache = v.InferOutput<typeof ProjectCacheSchema>

export const EnvironmentTypeSchema = v.picklist([
  'WINDOWS_CONTAINER',
  'LINUX_CONTAINER',
  'LINUX_GPU_CONTAINER',
  'ARM_CONTAINER',
  'WINDOWS_SERVER_2019_CONTAINER',
])

export type EnvironmentType = v.InferOutput<typeof EnvironmentTypeSchema>

export const ComputeTypeSchema = v.picklist([
  'BUILD_GENERAL1_SMALL',
  'BUILD_GENERAL1_MEDIUM',
  'BUILD_GENERAL1_LARGE',
  'BUILD_GENERAL1_2XLARGE',
])

export type ComputeType = v.InferOutput<typeof ComputeTypeSchema>

export const EnvironmentVariableTypeSchema = v.picklist([
  'PLAINTEXT',
  'PARAMETER_STORE',
  'SECRETS_MANAGER',
])

export type EnvironmentVariableType = v.InferOutput<typeof EnvironmentVariableTypeSchema>

export const EnvironmentVariableSchema = v.pipe(
  v.object({
    name: v.intersect([
      NonEmptyStringSchema,
      v.pipe(v.any(), v.description('The name or key of the environment variable.')),
    ]),
    value: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The value of the environment variable.</p> <important> <p>We strongly discourage the use of <code>PLAINTEXT</code> environment variables to store sensitive values, especially Amazon Web Services secret key IDs and secret access keys. <code>PLAINTEXT</code> environment variables can be displayed in plain text using the CodeBuild console and the CLI. For sensitive values, we recommend you use an environment variable of type <code>PARAMETER_STORE</code> or <code>SECRETS_MANAGER</code>. </p> </important>',
        ),
      ),
    ]),
    type: v.optional(
      v.intersect([
        EnvironmentVariableTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The type of environment variable. Valid values include:</p> <ul> <li> <p> <code>PARAMETER_STORE</code>: An environment variable stored in Systems Manager Parameter Store. To learn how to specify a parameter store environment variable, see <a href="https://docs.aws.amazon.com/codebuild/latest/userguide/build-spec-ref.html#build-spec.env.parameter-store">env/parameter-store</a> in the <i>CodeBuild User Guide</i>.</p> </li> <li> <p> <code>PLAINTEXT</code>: An environment variable in plain text format. This is the default value.</p> </li> <li> <p> <code>SECRETS_MANAGER</code>: An environment variable stored in Secrets Manager. To learn how to specify a secrets manager environment variable, see <a href="https://docs.aws.amazon.com/codebuild/latest/userguide/build-spec-ref.html#build-spec.env.secrets-manager">env/secrets-manager</a> in the <i>CodeBuild User Guide</i>.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
  }),
  v.description('Information about an environment variable for a build project or a build.'),
)

export type EnvironmentVariable = v.InferOutput<typeof EnvironmentVariableSchema>

export const EnvironmentVariablesSchema = v.array(EnvironmentVariableSchema)

export type EnvironmentVariables = v.InferOutput<typeof EnvironmentVariablesSchema>

export const CredentialProviderTypeSchema = v.literal('SECRETS_MANAGER')

export type CredentialProviderType = v.InferOutput<typeof CredentialProviderTypeSchema>

export const RegistryCredentialSchema = v.pipe(
  v.object({
    credential: v.intersect([
      NonEmptyStringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p> The Amazon Resource Name (ARN) or name of credentials created using Secrets Manager. </p> <note> <p> The <code>credential</code> can use the name of the credentials only if they exist in your current Amazon Web Services Region. </p> </note>',
        ),
      ),
    ]),
    credentialProvider: v.intersect([
      CredentialProviderTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The service that created the credentials to access a private Docker registry. The valid value, SECRETS_MANAGER, is for Secrets Manager. ',
        ),
      ),
    ]),
  }),
  v.description(
    '<p> Information about credentials that provide access to a private Docker registry. When this is set: </p> <ul> <li> <p> <code>imagePullCredentialsType</code> must be set to <code>SERVICE_ROLE</code>. </p> </li> <li> <p> images cannot be curated or an Amazon ECR image.</p> </li> </ul> <p> For more information, see <a href="https://docs.aws.amazon.com/codebuild/latest/userguide/sample-private-registry.html">Private Registry with Secrets Manager Sample for CodeBuild</a>. </p>',
  ),
)

export type RegistryCredential = v.InferOutput<typeof RegistryCredentialSchema>

export const ImagePullCredentialsTypeSchema = v.picklist(['CODEBUILD', 'SERVICE_ROLE'])

export type ImagePullCredentialsType = v.InferOutput<typeof ImagePullCredentialsTypeSchema>

export const ProjectEnvironmentSchema = v.pipe(
  v.object({
    type: v.intersect([
      EnvironmentTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The type of build environment to use for related builds.</p> <ul> <li> <p>The environment type <code>ARM_CONTAINER</code> is available only in regions US East (N. Virginia), US East (Ohio), US West (Oregon), EU (Ireland), Asia Pacific (Mumbai), Asia Pacific (Tokyo), Asia Pacific (Sydney), and EU (Frankfurt).</p> </li> <li> <p>The environment type <code>LINUX_CONTAINER</code> with compute type <code>build.general1.2xlarge</code> is available only in regions US East (N. Virginia), US East (Ohio), US West (Oregon), Canada (Central), EU (Ireland), EU (London), EU (Frankfurt), Asia Pacific (Tokyo), Asia Pacific (Seoul), Asia Pacific (Singapore), Asia Pacific (Sydney), China (Beijing), and China (Ningxia).</p> </li> <li> <p>The environment type <code>LINUX_GPU_CONTAINER</code> is available only in regions US East (N. Virginia), US East (Ohio), US West (Oregon), Canada (Central), EU (Ireland), EU (London), EU (Frankfurt), Asia Pacific (Tokyo), Asia Pacific (Seoul), Asia Pacific (Singapore), Asia Pacific (Sydney) , China (Beijing), and China (Ningxia).</p> </li> </ul> <ul> <li> <p>The environment types <code>WINDOWS_CONTAINER</code> and <code>WINDOWS_SERVER_2019_CONTAINER</code> are available only in regions US East (N. Virginia), US East (Ohio), US West (Oregon), and EU (Ireland).</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/codebuild/latest/userguide/build-env-ref-compute-types.html">Build environment compute types</a> in the <i>CodeBuild user guide</i>.</p>',
        ),
      ),
    ]),
    image: v.intersect([
      NonEmptyStringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The image tag or image digest that identifies the Docker image to use for this build project. Use the following formats:</p> <ul> <li> <p>For an image tag: <code>&lt;registry&gt;/&lt;repository&gt;:&lt;tag&gt;</code>. For example, in the Docker repository that CodeBuild uses to manage its Docker images, this would be <code>aws/codebuild/standard:4.0</code>. </p> </li> <li> <p>For an image digest: <code>&lt;registry&gt;/&lt;repository&gt;@&lt;digest&gt;</code>. For example, to specify an image with the digest "sha256:cbbf2f9a99b47fc460d422812b6a5adff7dfee951d8fa2e4a98caa0382cfbdbf," use <code>&lt;registry&gt;/&lt;repository&gt;@sha256:cbbf2f9a99b47fc460d422812b6a5adff7dfee951d8fa2e4a98caa0382cfbdbf</code>.</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/codebuild/latest/userguide/build-env-ref-available.html">Docker images provided by CodeBuild</a> in the <i>CodeBuild user guide</i>.</p>',
        ),
      ),
    ]),
    computeType: v.intersect([
      ComputeTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Information about the compute resources the build project uses. Available values include:</p> <ul> <li> <p> <code>BUILD_GENERAL1_SMALL</code>: Use up to 3 GB memory and 2 vCPUs for builds.</p> </li> <li> <p> <code>BUILD_GENERAL1_MEDIUM</code>: Use up to 7 GB memory and 4 vCPUs for builds.</p> </li> <li> <p> <code>BUILD_GENERAL1_LARGE</code>: Use up to 16 GB memory and 8 vCPUs for builds, depending on your environment type.</p> </li> <li> <p> <code>BUILD_GENERAL1_2XLARGE</code>: Use up to 145 GB memory, 72 vCPUs, and 824 GB of SSD storage for builds. This compute type supports Docker images up to 100 GB uncompressed.</p> </li> </ul> <p> If you use <code>BUILD_GENERAL1_LARGE</code>: </p> <ul> <li> <p> For environment type <code>LINUX_CONTAINER</code>, you can use up to 15 GB memory and 8 vCPUs for builds. </p> </li> <li> <p> For environment type <code>LINUX_GPU_CONTAINER</code>, you can use up to 255 GB memory, 32 vCPUs, and 4 NVIDIA Tesla V100 GPUs for builds.</p> </li> <li> <p> For environment type <code>ARM_CONTAINER</code>, you can use up to 16 GB memory and 8 vCPUs on ARM-based processors for builds.</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/codebuild/latest/userguide/build-env-ref-compute-types.html">Build Environment Compute Types</a> in the <i>CodeBuild User Guide.</i> </p>',
        ),
      ),
    ]),
    environmentVariables: v.optional(
      v.intersect([
        EnvironmentVariablesSchema,
        v.pipe(
          v.any(),
          v.description(
            'A set of environment variables to make available to builds for this build project.',
          ),
        ),
      ]),
    ),
    privilegedMode: v.optional(
      v.intersect([
        WrapperBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Enables running the Docker daemon inside a Docker container. Set to true only if the build project is used to build Docker images. Otherwise, a build that attempts to interact with the Docker daemon fails. The default setting is <code>false</code>.</p> <p>You can initialize the Docker daemon during the install phase of your build by adding one of the following sets of commands to the install phase of your buildspec file:</p> <p>If the operating system\'s base image is Ubuntu Linux:</p> <p> <code>- nohup /usr/local/bin/dockerd --host=unix:///var/run/docker.sock --host=tcp://0.0.0.0:2375 --storage-driver=overlay&amp;</code> </p> <p> <code>- timeout 15 sh -c "until docker info; do echo .; sleep 1; done"</code> </p> <p>If the operating system\'s base image is Alpine Linux and the previous command does not work, add the <code>-t</code> argument to <code>timeout</code>:</p> <p> <code>- nohup /usr/local/bin/dockerd --host=unix:///var/run/docker.sock --host=tcp://0.0.0.0:2375 --storage-driver=overlay&amp;</code> </p> <p> <code>- timeout -t 15 sh -c "until docker info; do echo .; sleep 1; done"</code> </p>',
          ),
        ),
      ]),
    ),
    certificate: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN of the Amazon S3 bucket, path prefix, and object key that contains the PEM-encoded certificate for the build project. For more information, see <a href="https://docs.aws.amazon.com/codebuild/latest/userguide/create-project-cli.html#cli.environment.certificate">certificate</a> in the <i>CodeBuild User Guide</i>.',
          ),
        ),
      ]),
    ),
    registryCredential: v.optional(
      v.intersect([
        RegistryCredentialSchema,
        v.pipe(v.any(), v.description(' The credentials for access to a private registry.')),
      ]),
    ),
    imagePullCredentialsType: v.optional(
      v.intersect([
        ImagePullCredentialsTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p> The type of credentials CodeBuild uses to pull images in your build. There are two valid values: </p> <ul> <li> <p> <code>CODEBUILD</code> specifies that CodeBuild uses its own credentials. This requires that you modify your ECR repository policy to trust CodeBuild service principal. </p> </li> <li> <p> <code>SERVICE_ROLE</code> specifies that CodeBuild uses your build project's service role. </p> </li> </ul> <p> When you use a cross-account or private registry image, you must use SERVICE_ROLE credentials. When you use an CodeBuild curated image, you must use CODEBUILD credentials. </p>",
          ),
        ),
      ]),
    ),
  }),
  v.description('Information about the build environment of the build project.'),
)

export type ProjectEnvironment = v.InferOutput<typeof ProjectEnvironmentSchema>

export const LogsConfigStatusTypeSchema = v.picklist(['ENABLED', 'DISABLED'])

export type LogsConfigStatusType = v.InferOutput<typeof LogsConfigStatusTypeSchema>

export const CloudWatchLogsConfigSchema = v.pipe(
  v.object({
    status: v.intersect([
      LogsConfigStatusTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The current status of the logs in CloudWatch Logs for a build project. Valid values are:</p> <ul> <li> <p> <code>ENABLED</code>: CloudWatch Logs are enabled for this build project.</p> </li> <li> <p> <code>DISABLED</code>: CloudWatch Logs are not enabled for this build project.</p> </li> </ul>',
        ),
      ),
    ]),
    groupName: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The group name of the logs in CloudWatch Logs. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/Working-with-log-groups-and-streams.html">Working with Log Groups and Log Streams</a>. ',
          ),
        ),
      ]),
    ),
    streamName: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The prefix of the stream name of the CloudWatch Logs. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/Working-with-log-groups-and-streams.html">Working with Log Groups and Log Streams</a>. ',
          ),
        ),
      ]),
    ),
  }),
  v.description(' Information about CloudWatch Logs for a build project. '),
)

export type CloudWatchLogsConfig = v.InferOutput<typeof CloudWatchLogsConfigSchema>

export const S3LogsConfigSchema = v.pipe(
  v.object({
    status: v.intersect([
      LogsConfigStatusTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The current status of the S3 build logs. Valid values are:</p> <ul> <li> <p> <code>ENABLED</code>: S3 build logs are enabled for this build project.</p> </li> <li> <p> <code>DISABLED</code>: S3 build logs are not enabled for this build project.</p> </li> </ul>',
        ),
      ),
    ]),
    location: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The ARN of an S3 bucket and the path prefix for S3 logs. If your Amazon S3 bucket name is <code>my-bucket</code>, and your path prefix is <code>build-log</code>, then acceptable formats are <code>my-bucket/build-log</code> or <code>arn:aws:s3:::my-bucket/build-log</code>. ',
          ),
        ),
      ]),
    ),
    encryptionDisabled: v.optional(
      v.intersect([
        WrapperBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Set to true if you do not want your S3 build log output encrypted. By default S3 build logs are encrypted. ',
          ),
        ),
      ]),
    ),
    bucketOwnerAccess: v.optional(BucketOwnerAccessSchema),
  }),
  v.description(' Information about S3 logs for a build project. '),
)

export type S3LogsConfig = v.InferOutput<typeof S3LogsConfigSchema>

export const LogsConfigSchema = v.pipe(
  v.partial(
    v.object({
      cloudWatchLogs: v.intersect([
        CloudWatchLogsConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Information about CloudWatch Logs for a build project. CloudWatch Logs are enabled by default. ',
          ),
        ),
      ]),
      s3Logs: v.intersect([
        S3LogsConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Information about logs built to an S3 bucket for a build project. S3 logs are not enabled by default. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    ' Information about logs for a build project. These can be logs in CloudWatch Logs, built in a specified S3 bucket, or both. ',
  ),
)

export type LogsConfig = v.InferOutput<typeof LogsConfigSchema>

export const WrapperIntSchema = v.pipe(v.number(), v.integer())

export type WrapperInt = v.InferOutput<typeof WrapperIntSchema>

export const BooleanSchema = v.boolean()

export type Boolean = v.InferOutput<typeof BooleanSchema>

export const SubnetsSchema = v.pipe(v.array(NonEmptyStringSchema), v.maxLength(16))

export type Subnets = v.InferOutput<typeof SubnetsSchema>

export const SecurityGroupIdsSchema = v.pipe(v.array(NonEmptyStringSchema), v.maxLength(5))

export type SecurityGroupIds = v.InferOutput<typeof SecurityGroupIdsSchema>

export const VpcConfigSchema = v.pipe(
  v.partial(
    v.object({
      vpcId: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The ID of the Amazon VPC.')),
      ]),
      subnets: v.intersect([
        SubnetsSchema,
        v.pipe(v.any(), v.description('A list of one or more subnet IDs in your Amazon VPC.')),
      ]),
      securityGroupIds: v.intersect([
        SecurityGroupIdsSchema,
        v.pipe(
          v.any(),
          v.description('A list of one or more security groups IDs in your Amazon VPC.'),
        ),
      ]),
    }),
  ),
  v.description('Information about the VPC configuration that CodeBuild accesses.'),
)

export type VpcConfig = v.InferOutput<typeof VpcConfigSchema>

export const FileSystemTypeSchema = v.literal('EFS')

export type FileSystemType = v.InferOutput<typeof FileSystemTypeSchema>

export const ProjectFileSystemLocationSchema = v.pipe(
  v.partial(
    v.object({
      type: v.intersect([
        FileSystemTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The type of the file system. The one supported type is <code>EFS</code>. ',
          ),
        ),
      ]),
      location: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A string that specifies the location of the file system created by Amazon EFS. Its format is <code>efs-dns-name:/directory-path</code>. You can find the DNS name of file system when you view it in the Amazon EFS console. The directory path is a path to a directory in the file system that CodeBuild mounts. For example, if the DNS name of a file system is <code>fs-abcd1234.efs.us-west-2.amazonaws.com</code>, and its mount directory is <code>my-efs-mount-directory</code>, then the <code>location</code> is <code>fs-abcd1234.efs.us-west-2.amazonaws.com:/my-efs-mount-directory</code>. </p> <p>The directory path in the format <code>efs-dns-name:/directory-path</code> is optional. If you do not specify a directory path, the location is only the DNS name and CodeBuild mounts the entire file system. </p>',
          ),
        ),
      ]),
      mountPoint: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The location in the container where you mount the file system. '),
        ),
      ]),
      identifier: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name used to access a file system created by Amazon EFS. CodeBuild creates an environment variable by appending the <code>identifier</code> in all capital letters to <code>CODEBUILD_</code>. For example, if you specify <code>my_efs</code> for <code>identifier</code>, a new environment variable is create named <code>CODEBUILD_MY_EFS</code>. </p> <p> The <code>identifier</code> is used to mount your file system. </p>',
          ),
        ),
      ]),
      mountOptions: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The mount options for a file system created by Amazon EFS. The default mount options used by CodeBuild are <code>nfsvers=4.1,rsize=1048576,wsize=1048576,hard,timeo=600,retrans=2</code>. For more information, see <a href="https://docs.aws.amazon.com/efs/latest/ug/mounting-fs-nfs-mount-settings.html">Recommended NFS Mount Options</a>. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    ' Information about a file system created by Amazon Elastic File System (EFS). For more information, see <a href="https://docs.aws.amazon.com/efs/latest/ug/whatisefs.html">What Is Amazon Elastic File System?</a> ',
  ),
)

export type ProjectFileSystemLocation = v.InferOutput<typeof ProjectFileSystemLocationSchema>

export const ProjectFileSystemLocationsSchema = v.array(ProjectFileSystemLocationSchema)

export type ProjectFileSystemLocations = v.InferOutput<typeof ProjectFileSystemLocationsSchema>

export const ComputeTypesAllowedSchema = v.array(NonEmptyStringSchema)

export type ComputeTypesAllowed = v.InferOutput<typeof ComputeTypesAllowedSchema>

export const BatchRestrictionsSchema = v.pipe(
  v.partial(
    v.object({
      maximumBuildsAllowed: v.intersect([
        WrapperIntSchema,
        v.pipe(v.any(), v.description('Specifies the maximum number of builds allowed.')),
      ]),
      computeTypesAllowed: v.intersect([
        ComputeTypesAllowedSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of strings that specify the compute types that are allowed for the batch build. See <a href="https://docs.aws.amazon.com/codebuild/latest/userguide/build-env-ref-compute-types.html">Build environment compute types</a> in the <i>CodeBuild User Guide</i> for these values. ',
          ),
        ),
      ]),
    }),
  ),
  v.description('Specifies restrictions for the batch build.'),
)

export type BatchRestrictions = v.InferOutput<typeof BatchRestrictionsSchema>

export const BatchReportModeTypeSchema = v.picklist([
  'REPORT_INDIVIDUAL_BUILDS',
  'REPORT_AGGREGATED_BATCH',
])

export type BatchReportModeType = v.InferOutput<typeof BatchReportModeTypeSchema>

export const ProjectBuildBatchConfigSchema = v.pipe(
  v.partial(
    v.object({
      serviceRole: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description('Specifies the service role ARN for the batch build project.'),
        ),
      ]),
      combineArtifacts: v.intersect([
        WrapperBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies if the build artifacts for the batch build should be combined into a single artifact location.',
          ),
        ),
      ]),
      restrictions: v.intersect([
        BatchRestrictionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A <code>BatchRestrictions</code> object that specifies the restrictions for the batch build.',
          ),
        ),
      ]),
      timeoutInMins: v.intersect([
        WrapperIntSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the maximum amount of time, in minutes, that the batch build must be completed in.',
          ),
        ),
      ]),
      batchReportMode: v.intersect([
        BatchReportModeTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies how build status reports are sent to the source provider for the batch build. This property is only used when the source provider for your project is Bitbucket, GitHub, or GitHub Enterprise, and your project is configured to report build statuses to the source provider.</p> <dl> <dt>REPORT_AGGREGATED_BATCH</dt> <dd> <p>(Default) Aggregate all of the build statuses into a single status report.</p> </dd> <dt>REPORT_INDIVIDUAL_BUILDS</dt> <dd> <p>Send a separate status report for each individual build.</p> </dd> </dl>',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains configuration information about a batch build project.'),
)

export type ProjectBuildBatchConfig = v.InferOutput<typeof ProjectBuildBatchConfigSchema>

export const IdentifiersSchema = v.array(NonEmptyStringSchema)

export type Identifiers = v.InferOutput<typeof IdentifiersSchema>

export const ArtifactsTypeSchema = v.picklist(['CODEPIPELINE', 'S3', 'NO_ARTIFACTS'])

export type ArtifactsType = v.InferOutput<typeof ArtifactsTypeSchema>

export const ResolvedArtifactSchema = v.pipe(
  v.partial(
    v.object({
      type: v.intersect([
        ArtifactsTypeSchema,
        v.pipe(v.any(), v.description('Specifies the type of artifact.')),
      ]),
      location: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The location of the artifact.')),
      ]),
      identifier: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The identifier of the artifact.')),
      ]),
    }),
  ),
  v.description(
    'Represents a resolved build artifact. A resolved artifact is an artifact that is built and deployed to the destination, such as Amazon S3.',
  ),
)

export type ResolvedArtifact = v.InferOutput<typeof ResolvedArtifactSchema>

export const ResolvedSecondaryArtifactsSchema = v.array(ResolvedArtifactSchema)

export type ResolvedSecondaryArtifacts = v.InferOutput<typeof ResolvedSecondaryArtifactsSchema>

export const BuildSummarySchema = v.pipe(
  v.partial(
    v.object({
      arn: v.intersect([StringSchema, v.pipe(v.any(), v.description('The batch build ARN.'))]),
      requestedOn: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('When the build was started, expressed in Unix time format.'),
        ),
      ]),
      buildStatus: v.intersect([
        StatusTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The status of the build group.</p> <dl> <dt>FAILED</dt> <dd> <p>The build group failed.</p> </dd> <dt>FAULT</dt> <dd> <p>The build group faulted.</p> </dd> <dt>IN_PROGRESS</dt> <dd> <p>The build group is still in progress.</p> </dd> <dt>STOPPED</dt> <dd> <p>The build group stopped.</p> </dd> <dt>SUCCEEDED</dt> <dd> <p>The build group succeeded.</p> </dd> <dt>TIMED_OUT</dt> <dd> <p>The build group timed out.</p> </dd> </dl>',
          ),
        ),
      ]),
      primaryArtifact: v.intersect([
        ResolvedArtifactSchema,
        v.pipe(
          v.any(),
          v.description(
            'A <code>ResolvedArtifact</code> object that represents the primary build artifacts for the build group.',
          ),
        ),
      ]),
      secondaryArtifacts: v.intersect([
        ResolvedSecondaryArtifactsSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of <code>ResolvedArtifact</code> objects that represents the secondary build artifacts for the build group.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains summary information about a batch build group.'),
)

export type BuildSummary = v.InferOutput<typeof BuildSummarySchema>

export const BuildSummariesSchema = v.array(BuildSummarySchema)

export type BuildSummaries = v.InferOutput<typeof BuildSummariesSchema>

export const BuildGroupSchema = v.pipe(
  v.partial(
    v.object({
      identifier: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Contains the identifier of the build group.')),
      ]),
      dependsOn: v.intersect([
        IdentifiersSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of strings that contain the identifiers of the build groups that this build group depends on.',
          ),
        ),
      ]),
      ignoreFailure: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Specifies if failures in this build group can be ignored.')),
      ]),
      currentBuildSummary: v.intersect([
        BuildSummarySchema,
        v.pipe(
          v.any(),
          v.description(
            'A <code>BuildSummary</code> object that contains a summary of the current build group.',
          ),
        ),
      ]),
      priorBuildSummaryList: v.intersect([
        BuildSummariesSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of <code>BuildSummary</code> objects that contain summaries of previous build groups.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Contains information about a batch build build group. Build groups are used to combine builds that can run in parallel, while still being able to set dependencies on other build groups.',
  ),
)

export type BuildGroup = v.InferOutput<typeof BuildGroupSchema>

export const BuildGroupsSchema = v.array(BuildGroupSchema)

export type BuildGroups = v.InferOutput<typeof BuildGroupsSchema>

export const BuildBatchSchema = v.pipe(
  v.partial(
    v.object({
      id: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The identifier of the batch build.')),
      ]),
      arn: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The ARN of the batch build.')),
      ]),
      startTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The date and time that the batch build started.')),
      ]),
      endTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The date and time that the batch build ended.')),
      ]),
      currentPhase: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The current phase of the batch build.')),
      ]),
      buildBatchStatus: v.intersect([
        StatusTypeSchema,
        v.pipe(v.any(), v.description('The status of the batch build.')),
      ]),
      sourceVersion: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description('The identifier of the version of the source code to be built.'),
        ),
      ]),
      resolvedSourceVersion: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The identifier of the resolved version of this batch build's source code.</p> <ul> <li> <p>For CodeCommit, GitHub, GitHub Enterprise, and BitBucket, the commit ID.</p> </li> <li> <p>For CodePipeline, the source revision provided by CodePipeline.</p> </li> <li> <p>For Amazon S3, this does not apply.</p> </li> </ul>",
          ),
        ),
      ]),
      projectName: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The name of the batch build project.')),
      ]),
      phases: v.intersect([
        BuildBatchPhasesSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of <code>BuildBatchPhase</code> objects the specify the phases of the batch build.',
          ),
        ),
      ]),
      source: ProjectSourceSchema,
      secondarySources: v.intersect([
        ProjectSourcesSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of <code>ProjectSource</code> objects that define the sources for the batch build.',
          ),
        ),
      ]),
      secondarySourceVersions: v.intersect([
        ProjectSecondarySourceVersionsSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>An array of <code>ProjectSourceVersion</code> objects. Each <code>ProjectSourceVersion</code> must be one of: </p> <ul> <li> <p>For CodeCommit: the commit ID, branch, or Git tag to use.</p> </li> <li> <p>For GitHub: the commit ID, pull request ID, branch name, or tag name that corresponds to the version of the source code you want to build. If a pull request ID is specified, it must use the format <code>pr/pull-request-ID</code> (for example, <code>pr/25</code>). If a branch name is specified, the branch's HEAD commit ID is used. If not specified, the default branch's HEAD commit ID is used.</p> </li> <li> <p>For Bitbucket: the commit ID, branch name, or tag name that corresponds to the version of the source code you want to build. If a branch name is specified, the branch's HEAD commit ID is used. If not specified, the default branch's HEAD commit ID is used.</p> </li> <li> <p>For Amazon S3: the version ID of the object that represents the build input ZIP file to use.</p> </li> </ul>",
          ),
        ),
      ]),
      artifacts: v.intersect([
        BuildArtifactsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A <code>BuildArtifacts</code> object the defines the build artifacts for this batch build.',
          ),
        ),
      ]),
      secondaryArtifacts: v.intersect([
        BuildArtifactsListSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of <code>BuildArtifacts</code> objects the define the build artifacts for this batch build.',
          ),
        ),
      ]),
      cache: ProjectCacheSchema,
      environment: ProjectEnvironmentSchema,
      serviceRole: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The name of a service role used for builds in the batch.')),
      ]),
      logConfig: LogsConfigSchema,
      buildTimeoutInMinutes: v.intersect([
        WrapperIntSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the maximum amount of time, in minutes, that the build in a batch must be completed in.',
          ),
        ),
      ]),
      queuedTimeoutInMinutes: v.intersect([
        WrapperIntSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the amount of time, in minutes, that the batch build is allowed to be queued before it times out.',
          ),
        ),
      ]),
      complete: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Indicates if the batch build is complete.')),
      ]),
      initiator: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The entity that started the batch build. Valid values include:</p> <ul> <li> <p>If CodePipeline started the build, the pipeline's name (for example, <code>codepipeline/my-demo-pipeline</code>).</p> </li> <li> <p>If an IAM user started the build, the user's name.</p> </li> <li> <p>If the Jenkins plugin for CodeBuild started the build, the string <code>CodeBuild-Jenkins-Plugin</code>.</p> </li> </ul>",
          ),
        ),
      ]),
      vpcConfig: VpcConfigSchema,
      encryptionKey: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The Key Management Service customer master key (CMK) to be used for encrypting the batch build output artifacts.</p> <note> <p>You can use a cross-account KMS key to encrypt the build output artifacts if your service role has permission to that key. </p> </note> <p>You can specify either the Amazon Resource Name (ARN) of the CMK or, if available, the CMK's alias (using the format <code>alias/&lt;alias-name&gt;</code>).</p>",
          ),
        ),
      ]),
      buildBatchNumber: v.intersect([
        WrapperLongSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of the batch build. For each project, the <code>buildBatchNumber</code> of its first batch build is <code>1</code>. The <code>buildBatchNumber</code> of each subsequent batch build is incremented by <code>1</code>. If a batch build is deleted, the <code>buildBatchNumber</code> of other batch builds does not change.',
          ),
        ),
      ]),
      fileSystemLocations: v.intersect([
        ProjectFileSystemLocationsSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of <code>ProjectFileSystemLocation</code> objects for the batch build project. A <code>ProjectFileSystemLocation</code> object specifies the <code>identifier</code>, <code>location</code>, <code>mountOptions</code>, <code>mountPoint</code>, and <code>type</code> of a file system created using Amazon Elastic File System. ',
          ),
        ),
      ]),
      buildBatchConfig: ProjectBuildBatchConfigSchema,
      buildGroups: v.intersect([
        BuildGroupsSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of <code>BuildGroup</code> objects that define the build groups for the batch build.',
          ),
        ),
      ]),
      debugSessionEnabled: v.intersect([
        WrapperBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies if session debugging is enabled for this batch build. For more information, see <a href="https://docs.aws.amazon.com/codebuild/latest/userguide/session-manager.html">Viewing a running build in Session Manager</a>. Batch session debugging is not supported for matrix batch builds.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains information about a batch build.'),
)

export type BuildBatch = v.InferOutput<typeof BuildBatchSchema>

export const BuildBatchesSchema = v.pipe(
  v.array(BuildBatchSchema),
  v.minLength(0),
  v.maxLength(100),
)

export type BuildBatches = v.InferOutput<typeof BuildBatchesSchema>

export const BuildBatchIdsSchema = v.pipe(
  v.array(NonEmptyStringSchema),
  v.minLength(0),
  v.maxLength(100),
)

export type BuildBatchIds = v.InferOutput<typeof BuildBatchIdsSchema>

export const BatchGetBuildBatchesOutputSchema = v.partial(
  v.object({
    buildBatches: v.intersect([
      BuildBatchesSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of <code>BuildBatch</code> objects that represent the retrieved batch builds.',
        ),
      ),
    ]),
    buildBatchesNotFound: v.intersect([
      BuildBatchIdsSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array that contains the identifiers of any batch builds that are not found.',
        ),
      ),
    ]),
  }),
)

export type BatchGetBuildBatchesOutput = v.InferOutput<typeof BatchGetBuildBatchesOutputSchema>

export const BatchGetBuildBatchesInputSchema = v.object({
  ids: v.intersect([
    BuildBatchIdsSchema,
    v.pipe(
      v.any(),
      v.description('An array that contains the batch build identifiers to retrieve.'),
    ),
  ]),
})

export type BatchGetBuildBatchesInput = v.InferOutput<typeof BatchGetBuildBatchesInputSchema>

export const BuildPhaseTypeSchema = v.picklist([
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

export type BuildPhaseType = v.InferOutput<typeof BuildPhaseTypeSchema>

export const BuildPhaseSchema = v.pipe(
  v.partial(
    v.object({
      phaseType: v.intersect([
        BuildPhaseTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of the build phase. Valid values include:</p> <dl> <dt>BUILD</dt> <dd> <p>Core build activities typically occur in this build phase.</p> </dd> <dt>COMPLETED</dt> <dd> <p>The build has been completed.</p> </dd> <dt>DOWNLOAD_SOURCE</dt> <dd> <p>Source code is being downloaded in this build phase.</p> </dd> <dt>FINALIZING</dt> <dd> <p>The build process is completing in this build phase.</p> </dd> <dt>INSTALL</dt> <dd> <p>Installation activities typically occur in this build phase.</p> </dd> <dt>POST_BUILD</dt> <dd> <p>Post-build activities typically occur in this build phase.</p> </dd> <dt>PRE_BUILD</dt> <dd> <p>Pre-build activities typically occur in this build phase.</p> </dd> <dt>PROVISIONING</dt> <dd> <p>The build environment is being set up.</p> </dd> <dt>QUEUED</dt> <dd> <p>The build has been submitted and is queued behind other submitted builds.</p> </dd> <dt>SUBMITTED</dt> <dd> <p>The build has been submitted.</p> </dd> <dt>UPLOAD_ARTIFACTS</dt> <dd> <p>Build output artifacts are being uploaded to the output location.</p> </dd> </dl>',
          ),
        ),
      ]),
      phaseStatus: v.intersect([
        StatusTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The current status of the build phase. Valid values include:</p> <dl> <dt>FAILED</dt> <dd> <p>The build phase failed.</p> </dd> <dt>FAULT</dt> <dd> <p>The build phase faulted.</p> </dd> <dt>IN_PROGRESS</dt> <dd> <p>The build phase is still in progress.</p> </dd> <dt>STOPPED</dt> <dd> <p>The build phase stopped.</p> </dd> <dt>SUCCEEDED</dt> <dd> <p>The build phase succeeded.</p> </dd> <dt>TIMED_OUT</dt> <dd> <p>The build phase timed out.</p> </dd> </dl>',
          ),
        ),
      ]),
      startTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('When the build phase started, expressed in Unix time format.'),
        ),
      ]),
      endTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('When the build phase ended, expressed in Unix time format.'),
        ),
      ]),
      durationInSeconds: v.intersect([
        WrapperLongSchema,
        v.pipe(
          v.any(),
          v.description(
            "How long, in seconds, between the starting and ending times of the build's phase.",
          ),
        ),
      ]),
      contexts: v.intersect([
        PhaseContextsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Additional information about a build phase, especially to help troubleshoot a failed build.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Information about a stage for a build.'),
)

export type BuildPhase = v.InferOutput<typeof BuildPhaseSchema>

export const BuildPhasesSchema = v.array(BuildPhaseSchema)

export type BuildPhases = v.InferOutput<typeof BuildPhasesSchema>

export const LogsLocationSchema = v.pipe(
  v.partial(
    v.object({
      groupName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the CloudWatch Logs group for the build logs.')),
      ]),
      streamName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The name of the CloudWatch Logs stream for the build logs.'),
        ),
      ]),
      deepLink: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The URL to an individual build log in CloudWatch Logs.')),
      ]),
      s3DeepLink: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description(' The URL to a build log in an S3 bucket. ')),
      ]),
      cloudWatchLogsArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The ARN of CloudWatch Logs for a build project. Its format is <code>arn:${Partition}:logs:${Region}:${Account}:log-group:${LogGroupName}:log-stream:${LogStreamName}</code>. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/list_amazoncloudwatchlogs.html#amazoncloudwatchlogs-resources-for-iam-policies">Resources Defined by CloudWatch Logs</a>. ',
          ),
        ),
      ]),
      s3LogsArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The ARN of S3 logs for a build project. Its format is <code>arn:${Partition}:s3:::${BucketName}/${ObjectName}</code>. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/list_amazons3.html#amazons3-resources-for-iam-policies">Resources Defined by Amazon S3</a>. ',
          ),
        ),
      ]),
      cloudWatchLogs: v.intersect([
        CloudWatchLogsConfigSchema,
        v.pipe(v.any(), v.description(' Information about CloudWatch Logs for a build project. ')),
      ]),
      s3Logs: v.intersect([
        S3LogsConfigSchema,
        v.pipe(v.any(), v.description(' Information about S3 logs for a build project. ')),
      ]),
    }),
  ),
  v.description('Information about build logs in CloudWatch Logs.'),
)

export type LogsLocation = v.InferOutput<typeof LogsLocationSchema>

export const NetworkInterfaceSchema = v.pipe(
  v.partial(
    v.object({
      subnetId: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The ID of the subnet.')),
      ]),
      networkInterfaceId: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The ID of the network interface.')),
      ]),
    }),
  ),
  v.description('Describes a network interface.'),
)

export type NetworkInterface = v.InferOutput<typeof NetworkInterfaceSchema>

export const ExportedEnvironmentVariableSchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The name of the exported environment variable.')),
      ]),
      value: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The value assigned to the exported environment variable.')),
      ]),
    }),
  ),
  v.description(
    '<p>Contains information about an exported environment variable. </p> <p>Exported environment variables are used in conjunction with CodePipeline to export environment variables from the current build stage to subsequent stages in the pipeline. For more information, see <a href="https://docs.aws.amazon.com/codepipeline/latest/userguide/actions-variables.html">Working with variables</a> in the <i>CodePipeline User Guide</i>.</p> <note> <p> During a build, the value of a variable is available starting with the <code>install</code> phase. It can be updated between the start of the <code>install</code> phase and the end of the <code>post_build</code> phase. After the <code>post_build</code> phase ends, the value of exported variables cannot change.</p> </note>',
  ),
)

export type ExportedEnvironmentVariable = v.InferOutput<typeof ExportedEnvironmentVariableSchema>

export const ExportedEnvironmentVariablesSchema = v.array(ExportedEnvironmentVariableSchema)

export type ExportedEnvironmentVariables = v.InferOutput<typeof ExportedEnvironmentVariablesSchema>

export const BuildReportArnsSchema = v.array(StringSchema)

export type BuildReportArns = v.InferOutput<typeof BuildReportArnsSchema>

export const DebugSessionSchema = v.pipe(
  v.partial(
    v.object({
      sessionEnabled: v.intersect([
        WrapperBooleanSchema,
        v.pipe(v.any(), v.description('Specifies if session debugging is enabled for this build.')),
      ]),
      sessionTarget: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Contains the identifier of the Session Manager session used for the build. To work with the paused build, you open this session to examine, control, and resume the build.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Contains information about the debug session for a build. For more information, see <a href="https://docs.aws.amazon.com/codebuild/latest/userguide/session-manager.html">Viewing a running build in Session Manager</a>.',
  ),
)

export type DebugSession = v.InferOutput<typeof DebugSessionSchema>

export const BuildSchema = v.pipe(
  v.partial(
    v.object({
      id: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The unique ID for the build.')),
      ]),
      arn: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the build.')),
      ]),
      buildNumber: v.intersect([
        WrapperLongSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of the build. For each project, the <code>buildNumber</code> of its first build is <code>1</code>. The <code>buildNumber</code> of each subsequent build is incremented by <code>1</code>. If a build is deleted, the <code>buildNumber</code> of other builds does not change.',
          ),
        ),
      ]),
      startTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('When the build process started, expressed in Unix time format.'),
        ),
      ]),
      endTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('When the build process ended, expressed in Unix time format.'),
        ),
      ]),
      currentPhase: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The current build phase.')),
      ]),
      buildStatus: v.intersect([
        StatusTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The current status of the build. Valid values include:</p> <ul> <li> <p> <code>FAILED</code>: The build failed.</p> </li> <li> <p> <code>FAULT</code>: The build faulted.</p> </li> <li> <p> <code>IN_PROGRESS</code>: The build is still in progress.</p> </li> <li> <p> <code>STOPPED</code>: The build stopped.</p> </li> <li> <p> <code>SUCCEEDED</code>: The build succeeded.</p> </li> <li> <p> <code>TIMED_OUT</code>: The build timed out.</p> </li> </ul>',
          ),
        ),
      ]),
      sourceVersion: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Any version identifier for the version of the source code to be built. If <code>sourceVersion</code> is specified at the project level, then this <code>sourceVersion</code> (at the build level) takes precedence. </p> <p> For more information, see <a href="https://docs.aws.amazon.com/codebuild/latest/userguide/sample-source-version.html">Source Version Sample with CodeBuild</a> in the <i>CodeBuild User Guide</i>. </p>',
          ),
        ),
      ]),
      resolvedSourceVersion: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p> An identifier for the version of this build's source code. </p> <ul> <li> <p> For CodeCommit, GitHub, GitHub Enterprise, and BitBucket, the commit ID. </p> </li> <li> <p> For CodePipeline, the source revision provided by CodePipeline. </p> </li> <li> <p> For Amazon S3, this does not apply. </p> </li> </ul>",
          ),
        ),
      ]),
      projectName: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The name of the CodeBuild project.')),
      ]),
      phases: v.intersect([
        BuildPhasesSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information about all previous build phases that are complete and information about any current build phase that is not yet complete.',
          ),
        ),
      ]),
      source: v.intersect([
        ProjectSourceSchema,
        v.pipe(v.any(), v.description('Information about the source code to be built.')),
      ]),
      secondarySources: v.intersect([
        ProjectSourcesSchema,
        v.pipe(v.any(), v.description(' An array of <code>ProjectSource</code> objects. ')),
      ]),
      secondarySourceVersions: v.intersect([
        ProjectSecondarySourceVersionsSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p> An array of <code>ProjectSourceVersion</code> objects. Each <code>ProjectSourceVersion</code> must be one of: </p> <ul> <li> <p>For CodeCommit: the commit ID, branch, or Git tag to use.</p> </li> <li> <p>For GitHub: the commit ID, pull request ID, branch name, or tag name that corresponds to the version of the source code you want to build. If a pull request ID is specified, it must use the format <code>pr/pull-request-ID</code> (for example, <code>pr/25</code>). If a branch name is specified, the branch's HEAD commit ID is used. If not specified, the default branch's HEAD commit ID is used.</p> </li> <li> <p>For Bitbucket: the commit ID, branch name, or tag name that corresponds to the version of the source code you want to build. If a branch name is specified, the branch's HEAD commit ID is used. If not specified, the default branch's HEAD commit ID is used.</p> </li> <li> <p>For Amazon S3: the version ID of the object that represents the build input ZIP file to use.</p> </li> </ul>",
          ),
        ),
      ]),
      artifacts: v.intersect([
        BuildArtifactsSchema,
        v.pipe(v.any(), v.description('Information about the output artifacts for the build.')),
      ]),
      secondaryArtifacts: v.intersect([
        BuildArtifactsListSchema,
        v.pipe(v.any(), v.description(' An array of <code>ProjectArtifacts</code> objects. ')),
      ]),
      cache: v.intersect([
        ProjectCacheSchema,
        v.pipe(v.any(), v.description('Information about the cache for the build.')),
      ]),
      environment: v.intersect([
        ProjectEnvironmentSchema,
        v.pipe(v.any(), v.description('Information about the build environment for this build.')),
      ]),
      serviceRole: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The name of a service role used for this build.')),
      ]),
      logs: v.intersect([
        LogsLocationSchema,
        v.pipe(v.any(), v.description("Information about the build's logs in CloudWatch Logs.")),
      ]),
      timeoutInMinutes: v.intersect([
        WrapperIntSchema,
        v.pipe(
          v.any(),
          v.description(
            'How long, in minutes, for CodeBuild to wait before timing out this build if it does not get marked as completed.',
          ),
        ),
      ]),
      queuedTimeoutInMinutes: v.intersect([
        WrapperIntSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The number of minutes a build is allowed to be queued before it times out. ',
          ),
        ),
      ]),
      buildComplete: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('Whether the build is complete. True if complete; otherwise, false.'),
        ),
      ]),
      initiator: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The entity that started the build. Valid values include:</p> <ul> <li> <p>If CodePipeline started the build, the pipeline's name (for example, <code>codepipeline/my-demo-pipeline</code>).</p> </li> <li> <p>If an IAM user started the build, the user's name (for example, <code>MyUserName</code>).</p> </li> <li> <p>If the Jenkins plugin for CodeBuild started the build, the string <code>CodeBuild-Jenkins-Plugin</code>.</p> </li> </ul>",
          ),
        ),
      ]),
      vpcConfig: v.intersect([
        VpcConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'If your CodeBuild project accesses resources in an Amazon VPC, you provide this parameter that identifies the VPC ID and the list of security group IDs and subnet IDs. The security groups and subnets must belong to the same VPC. You must provide at least one security group and one subnet ID.',
          ),
        ),
      ]),
      networkInterface: v.intersect([
        NetworkInterfaceSchema,
        v.pipe(v.any(), v.description('Describes a network interface.')),
      ]),
      encryptionKey: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The Key Management Service customer master key (CMK) to be used for encrypting the build output artifacts.</p> <note> <p> You can use a cross-account KMS key to encrypt the build output artifacts if your service role has permission to that key. </p> </note> <p>You can specify either the Amazon Resource Name (ARN) of the CMK or, if available, the CMK's alias (using the format <code>alias/&lt;alias-name&gt;</code>).</p>",
          ),
        ),
      ]),
      exportedEnvironmentVariables: v.intersect([
        ExportedEnvironmentVariablesSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A list of exported environment variables for this build.</p> <p>Exported environment variables are used in conjunction with CodePipeline to export environment variables from the current build stage to subsequent stages in the pipeline. For more information, see <a href="https://docs.aws.amazon.com/codepipeline/latest/userguide/actions-variables.html">Working with variables</a> in the <i>CodePipeline User Guide</i>.</p>',
          ),
        ),
      ]),
      reportArns: v.intersect([
        BuildReportArnsSchema,
        v.pipe(
          v.any(),
          v.description(" An array of the ARNs associated with this build's reports. "),
        ),
      ]),
      fileSystemLocations: v.intersect([
        ProjectFileSystemLocationsSchema,
        v.pipe(
          v.any(),
          v.description(
            ' An array of <code>ProjectFileSystemLocation</code> objects for a CodeBuild build project. A <code>ProjectFileSystemLocation</code> object specifies the <code>identifier</code>, <code>location</code>, <code>mountOptions</code>, <code>mountPoint</code>, and <code>type</code> of a file system created using Amazon Elastic File System. ',
          ),
        ),
      ]),
      debugSession: v.intersect([
        DebugSessionSchema,
        v.pipe(
          v.any(),
          v.description('Contains information about the debug session for this build.'),
        ),
      ]),
      buildBatchArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN of the batch build that this build is a member of, if applicable.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Information about a build.'),
)

export type Build = v.InferOutput<typeof BuildSchema>

export const BuildsSchema = v.array(BuildSchema)

export type Builds = v.InferOutput<typeof BuildsSchema>

export const BatchGetBuildsOutputSchema = v.partial(
  v.object({
    builds: v.intersect([
      BuildsSchema,
      v.pipe(v.any(), v.description('Information about the requested builds.')),
    ]),
    buildsNotFound: v.intersect([
      BuildIdsSchema,
      v.pipe(v.any(), v.description('The IDs of builds for which information could not be found.')),
    ]),
  }),
)

export type BatchGetBuildsOutput = v.InferOutput<typeof BatchGetBuildsOutputSchema>

export const BatchGetBuildsInputSchema = v.object({
  ids: v.intersect([BuildIdsSchema, v.pipe(v.any(), v.description('The IDs of the builds.'))]),
})

export type BatchGetBuildsInput = v.InferOutput<typeof BatchGetBuildsInputSchema>

export const ProjectNameSchema = v.pipe(
  v.string(),
  v.regex(/[A-Za-z0-9][A-Za-z0-9\-_]{1,254}/),
  v.minCodePoints(2),
  v.maxCodePoints(255),
)

export type ProjectName = v.InferOutput<typeof ProjectNameSchema>

export const ProjectDescriptionSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255))

export type ProjectDescription = v.InferOutput<typeof ProjectDescriptionSchema>

export const ArtifactNamespaceSchema = v.picklist(['NONE', 'BUILD_ID'])

export type ArtifactNamespace = v.InferOutput<typeof ArtifactNamespaceSchema>

export const ArtifactPackagingSchema = v.picklist(['NONE', 'ZIP'])

export type ArtifactPackaging = v.InferOutput<typeof ArtifactPackagingSchema>

export const ProjectArtifactsSchema = v.pipe(
  v.object({
    type: v.intersect([
      ArtifactsTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The type of build output artifact. Valid values include:</p> <ul> <li> <p> <code>CODEPIPELINE</code>: The build project has build output generated through CodePipeline. </p> <note> <p>The <code>CODEPIPELINE</code> type is not supported for <code>secondaryArtifacts</code>.</p> </note> </li> <li> <p> <code>NO_ARTIFACTS</code>: The build project does not produce any build output.</p> </li> <li> <p> <code>S3</code>: The build project stores build output in Amazon S3.</p> </li> </ul>',
        ),
      ),
    ]),
    location: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Information about the build output artifact location:</p> <ul> <li> <p>If <code>type</code> is set to <code>CODEPIPELINE</code>, CodePipeline ignores this value if specified. This is because CodePipeline manages its build output locations instead of CodeBuild.</p> </li> <li> <p>If <code>type</code> is set to <code>NO_ARTIFACTS</code>, this value is ignored if specified, because no build output is produced.</p> </li> <li> <p>If <code>type</code> is set to <code>S3</code>, this is the name of the output bucket.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    path: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Along with <code>namespaceType</code> and <code>name</code>, the pattern that CodeBuild uses to name and store the output artifact:</p> <ul> <li> <p>If <code>type</code> is set to <code>CODEPIPELINE</code>, CodePipeline ignores this value if specified. This is because CodePipeline manages its build output names instead of CodeBuild.</p> </li> <li> <p>If <code>type</code> is set to <code>NO_ARTIFACTS</code>, this value is ignored if specified, because no build output is produced.</p> </li> <li> <p>If <code>type</code> is set to <code>S3</code>, this is the path to the output artifact. If <code>path</code> is not specified, <code>path</code> is not used.</p> </li> </ul> <p>For example, if <code>path</code> is set to <code>MyArtifacts</code>, <code>namespaceType</code> is set to <code>NONE</code>, and <code>name</code> is set to <code>MyArtifact.zip</code>, the output artifact is stored in the output bucket at <code>MyArtifacts/MyArtifact.zip</code>.</p>',
          ),
        ),
      ]),
    ),
    namespaceType: v.optional(
      v.intersect([
        ArtifactNamespaceSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Along with <code>path</code> and <code>name</code>, the pattern that CodeBuild uses to determine the name and location to store the output artifact:</p> <ul> <li> <p>If <code>type</code> is set to <code>CODEPIPELINE</code>, CodePipeline ignores this value if specified. This is because CodePipeline manages its build output names instead of CodeBuild.</p> </li> <li> <p>If <code>type</code> is set to <code>NO_ARTIFACTS</code>, this value is ignored if specified, because no build output is produced.</p> </li> <li> <p>If <code>type</code> is set to <code>S3</code>, valid values include:</p> <ul> <li> <p> <code>BUILD_ID</code>: Include the build ID in the location of the build output artifact.</p> </li> <li> <p> <code>NONE</code>: Do not include the build ID. This is the default if <code>namespaceType</code> is not specified.</p> </li> </ul> </li> </ul> <p>For example, if <code>path</code> is set to <code>MyArtifacts</code>, <code>namespaceType</code> is set to <code>BUILD_ID</code>, and <code>name</code> is set to <code>MyArtifact.zip</code>, the output artifact is stored in <code>MyArtifacts/&lt;build-ID&gt;/MyArtifact.zip</code>.</p>',
          ),
        ),
      ]),
    ),
    name: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Along with <code>path</code> and <code>namespaceType</code>, the pattern that CodeBuild uses to name and store the output artifact:</p> <ul> <li> <p>If <code>type</code> is set to <code>CODEPIPELINE</code>, CodePipeline ignores this value if specified. This is because CodePipeline manages its build output names instead of CodeBuild.</p> </li> <li> <p>If <code>type</code> is set to <code>NO_ARTIFACTS</code>, this value is ignored if specified, because no build output is produced.</p> </li> <li> <p>If <code>type</code> is set to <code>S3</code>, this is the name of the output artifact object. If you set the name to be a forward slash ("/"), the artifact is stored in the root of the output bucket.</p> </li> </ul> <p>For example:</p> <ul> <li> <p> If <code>path</code> is set to <code>MyArtifacts</code>, <code>namespaceType</code> is set to <code>BUILD_ID</code>, and <code>name</code> is set to <code>MyArtifact.zip</code>, then the output artifact is stored in <code>MyArtifacts/&lt;build-ID&gt;/MyArtifact.zip</code>. </p> </li> <li> <p> If <code>path</code> is empty, <code>namespaceType</code> is set to <code>NONE</code>, and <code>name</code> is set to "<code>/</code>", the output artifact is stored in the root of the output bucket. </p> </li> <li> <p> If <code>path</code> is set to <code>MyArtifacts</code>, <code>namespaceType</code> is set to <code>BUILD_ID</code>, and <code>name</code> is set to "<code>/</code>", the output artifact is stored in <code>MyArtifacts/&lt;build-ID&gt;</code>. </p> </li> </ul>',
          ),
        ),
      ]),
    ),
    packaging: v.optional(
      v.intersect([
        ArtifactPackagingSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The type of build output artifact to create:</p> <ul> <li> <p>If <code>type</code> is set to <code>CODEPIPELINE</code>, CodePipeline ignores this value if specified. This is because CodePipeline manages its build output artifacts instead of CodeBuild.</p> </li> <li> <p>If <code>type</code> is set to <code>NO_ARTIFACTS</code>, this value is ignored if specified, because no build output is produced.</p> </li> <li> <p>If <code>type</code> is set to <code>S3</code>, valid values include:</p> <ul> <li> <p> <code>NONE</code>: CodeBuild creates in the output bucket a folder that contains the build output. This is the default if <code>packaging</code> is not specified.</p> </li> <li> <p> <code>ZIP</code>: CodeBuild creates in the output bucket a ZIP file that contains the build output.</p> </li> </ul> </li> </ul>',
          ),
        ),
      ]),
    ),
    overrideArtifactName: v.optional(
      v.intersect([
        WrapperBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            ' If this flag is set, a name specified in the buildspec file overrides the artifact name. The name specified in a buildspec file is calculated at build time and uses the Shell Command Language. For example, you can append a date and time to your artifact name so that it is always unique. ',
          ),
        ),
      ]),
    ),
    encryptionDisabled: v.optional(
      v.intersect([
        WrapperBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Set to true if you do not want your output artifacts encrypted. This option is valid only if your artifacts type is Amazon S3. If this is set with another artifacts type, an invalidInputException is thrown. ',
          ),
        ),
      ]),
    ),
    artifactIdentifier: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description(' An identifier for this artifact definition. ')),
      ]),
    ),
    bucketOwnerAccess: v.optional(BucketOwnerAccessSchema),
  }),
  v.description('Information about the build output artifacts for the build project.'),
)

export type ProjectArtifacts = v.InferOutput<typeof ProjectArtifactsSchema>

export const ProjectArtifactsListSchema = v.pipe(
  v.array(ProjectArtifactsSchema),
  v.minLength(0),
  v.maxLength(12),
)

export type ProjectArtifactsList = v.InferOutput<typeof ProjectArtifactsListSchema>

export const TimeOutSchema = v.pipe(v.number(), v.integer(), v.minValue(5), v.maxValue(480))

export type TimeOut = v.InferOutput<typeof TimeOutSchema>

export const KeyInputSchema = v.pipe(
  v.string(),
  v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=@+\-]*)$/u),
  v.minCodePoints(1),
  v.maxCodePoints(127),
)

export type KeyInput = v.InferOutput<typeof KeyInputSchema>

export const ValueInputSchema = v.pipe(
  v.string(),
  v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=@+\-]*)$/u),
  v.minCodePoints(0),
  v.maxCodePoints(255),
)

export type ValueInput = v.InferOutput<typeof ValueInputSchema>

export const TagSchema = v.pipe(
  v.partial(
    v.object({
      key: v.intersect([KeyInputSchema, v.pipe(v.any(), v.description("The tag's key."))]),
      value: v.intersect([ValueInputSchema, v.pipe(v.any(), v.description("The tag's value."))]),
    }),
  ),
  v.description(
    '<p>A tag, consisting of a key and a value.</p> <p>This tag is available for use by Amazon Web Services services that support tags in CodeBuild.</p>',
  ),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const TagListSchema = v.pipe(v.array(TagSchema), v.minLength(0), v.maxLength(50))

export type TagList = v.InferOutput<typeof TagListSchema>

export const WebhookFilterTypeSchema = v.picklist([
  'EVENT',
  'BASE_REF',
  'HEAD_REF',
  'ACTOR_ACCOUNT_ID',
  'FILE_PATH',
  'COMMIT_MESSAGE',
])

export type WebhookFilterType = v.InferOutput<typeof WebhookFilterTypeSchema>

export const WebhookFilterSchema = v.pipe(
  v.object({
    type: v.intersect([
      WebhookFilterTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p> The type of webhook filter. There are six webhook filter types: <code>EVENT</code>, <code>ACTOR_ACCOUNT_ID</code>, <code>HEAD_REF</code>, <code>BASE_REF</code>, <code>FILE_PATH</code>, and <code>COMMIT_MESSAGE</code>. </p> <dl> <dt> EVENT </dt> <dd> <p> A webhook event triggers a build when the provided <code>pattern</code> matches one of five event types: <code>PUSH</code>, <code>PULL_REQUEST_CREATED</code>, <code>PULL_REQUEST_UPDATED</code>, <code>PULL_REQUEST_REOPENED</code>, and <code>PULL_REQUEST_MERGED</code>. The <code>EVENT</code> patterns are specified as a comma-separated string. For example, <code>PUSH, PULL_REQUEST_CREATED, PULL_REQUEST_UPDATED</code> filters all push, pull request created, and pull request updated events. </p> <note> <p> The <code>PULL_REQUEST_REOPENED</code> works with GitHub and GitHub Enterprise only. </p> </note> </dd> <dt> ACTOR_ACCOUNT_ID </dt> <dd> <p> A webhook event triggers a build when a GitHub, GitHub Enterprise, or Bitbucket account ID matches the regular expression <code>pattern</code>. </p> </dd> <dt> HEAD_REF </dt> <dd> <p> A webhook event triggers a build when the head reference matches the regular expression <code>pattern</code>. For example, <code>refs/heads/branch-name</code> and <code>refs/tags/tag-name</code>. </p> <p> Works with GitHub and GitHub Enterprise push, GitHub and GitHub Enterprise pull request, Bitbucket push, and Bitbucket pull request events. </p> </dd> <dt> BASE_REF </dt> <dd> <p> A webhook event triggers a build when the base reference matches the regular expression <code>pattern</code>. For example, <code>refs/heads/branch-name</code>. </p> <note> <p> Works with pull request events only. </p> </note> </dd> <dt> FILE_PATH </dt> <dd> <p> A webhook triggers a build when the path of a changed file matches the regular expression <code>pattern</code>. </p> <note> <p> Works with GitHub and Bitbucket events push and pull requests events. Also works with GitHub Enterprise push events, but does not work with GitHub Enterprise pull request events. </p> </note> </dd> <dt>COMMIT_MESSAGE</dt> <dd> <p>A webhook triggers a build when the head commit message matches the regular expression <code>pattern</code>.</p> <note> <p> Works with GitHub and Bitbucket events push and pull requests events. Also works with GitHub Enterprise push events, but does not work with GitHub Enterprise pull request events. </p> </note> </dd> </dl>',
        ),
      ),
    ]),
    pattern: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p> For a <code>WebHookFilter</code> that uses <code>EVENT</code> type, a comma-separated string that specifies one or more events. For example, the webhook filter <code>PUSH, PULL_REQUEST_CREATED, PULL_REQUEST_UPDATED</code> allows all push, pull request created, and pull request updated events to trigger a build. </p> <p> For a <code>WebHookFilter</code> that uses any of the other filter types, a regular expression pattern. For example, a <code>WebHookFilter</code> that uses <code>HEAD_REF</code> for its <code>type</code> and the pattern <code>^refs/heads/</code> triggers a build when the head reference is a branch with a reference name <code>refs/heads/branch-name</code>. </p>',
        ),
      ),
    ]),
    excludeMatchedPattern: v.optional(
      v.intersect([
        WrapperBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Used to indicate that the <code>pattern</code> determines which webhook events do not trigger a build. If true, then a webhook event that does not match the <code>pattern</code> triggers a build. If false, then a webhook event that matches the <code>pattern</code> triggers a build. ',
          ),
        ),
      ]),
    ),
  }),
  v.description(' A filter used to determine which webhooks trigger a build. '),
)

export type WebhookFilter = v.InferOutput<typeof WebhookFilterSchema>

export const FilterGroupSchema = v.array(WebhookFilterSchema)

export type FilterGroup = v.InferOutput<typeof FilterGroupSchema>

export const FilterGroupsSchema = v.array(FilterGroupSchema)

export type FilterGroups = v.InferOutput<typeof FilterGroupsSchema>

export const WebhookBuildTypeSchema = v.picklist(['BUILD', 'BUILD_BATCH'])

export type WebhookBuildType = v.InferOutput<typeof WebhookBuildTypeSchema>

export const WebhookSchema = v.pipe(
  v.partial(
    v.object({
      url: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The URL to the webhook.')),
      ]),
      payloadUrl: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The CodeBuild endpoint where webhook events are sent.')),
      ]),
      secret: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The secret token of the associated repository. </p> <note> <p>A Bitbucket webhook does not support <code>secret</code>. </p> </note>',
          ),
        ),
      ]),
      branchFilter: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A regular expression used to determine which repository branches are built when a webhook is triggered. If the name of a branch matches the regular expression, then it is built. If <code>branchFilter</code> is empty, then all branches are built.</p> <note> <p>It is recommended that you use <code>filterGroups</code> instead of <code>branchFilter</code>. </p> </note>',
          ),
        ),
      ]),
      filterGroups: v.intersect([
        FilterGroupsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An array of arrays of <code>WebhookFilter</code> objects used to determine which webhooks are triggered. At least one <code>WebhookFilter</code> in the array must specify <code>EVENT</code> as its <code>type</code>. </p> <p>For a build to be triggered, at least one filter group in the <code>filterGroups</code> array must pass. For a filter group to pass, each of its filters must pass. </p>',
          ),
        ),
      ]),
      buildType: v.intersect([
        WebhookBuildTypeSchema,
        v.pipe(v.any(), v.description('Specifies the type of build this webhook will trigger.')),
      ]),
      lastModifiedSecret: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            "A timestamp that indicates the last time a repository's secret token was modified. ",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Information about a webhook that connects repository events to a build project in CodeBuild.',
  ),
)

export type Webhook = v.InferOutput<typeof WebhookSchema>

export const ProjectBadgeSchema = v.pipe(
  v.partial(
    v.object({
      badgeEnabled: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            "Set this to true to generate a publicly accessible URL for your project's build badge.",
          ),
        ),
      ]),
      badgeRequestUrl: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The publicly-accessible URL through which you can access the build badge for your project. ',
          ),
        ),
      ]),
    }),
  ),
  v.description('Information about the build badge for the build project.'),
)

export type ProjectBadge = v.InferOutput<typeof ProjectBadgeSchema>

export const ProjectVisibilityTypeSchema = v.pipe(
  v.picklist(['PUBLIC_READ', 'PRIVATE']),
  v.description(
    "<p>Specifies the visibility of the project's builds. Possible values are:</p> <dl> <dt>PUBLIC_READ</dt> <dd> <p>The project builds are visible to the public.</p> </dd> <dt>PRIVATE</dt> <dd> <p>The project builds are not visible to the public.</p> </dd> </dl>",
  ),
)

export type ProjectVisibilityType = v.InferOutput<typeof ProjectVisibilityTypeSchema>

export const ProjectSchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([
        ProjectNameSchema,
        v.pipe(v.any(), v.description('The name of the build project.')),
      ]),
      arn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the build project.')),
      ]),
      description: v.intersect([
        ProjectDescriptionSchema,
        v.pipe(
          v.any(),
          v.description('A description that makes the build project easy to identify.'),
        ),
      ]),
      source: v.intersect([
        ProjectSourceSchema,
        v.pipe(
          v.any(),
          v.description('Information about the build input source code for this build project.'),
        ),
      ]),
      secondarySources: v.intersect([
        ProjectSourcesSchema,
        v.pipe(v.any(), v.description('An array of <code>ProjectSource</code> objects. ')),
      ]),
      sourceVersion: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>A version of the build input to be built for this project. If not specified, the latest version is used. If specified, it must be one of:</p> <ul> <li> <p>For CodeCommit: the commit ID, branch, or Git tag to use.</p> </li> <li> <p>For GitHub: the commit ID, pull request ID, branch name, or tag name that corresponds to the version of the source code you want to build. If a pull request ID is specified, it must use the format <code>pr/pull-request-ID</code> (for example <code>pr/25</code>). If a branch name is specified, the branch's HEAD commit ID is used. If not specified, the default branch's HEAD commit ID is used.</p> </li> <li> <p>For Bitbucket: the commit ID, branch name, or tag name that corresponds to the version of the source code you want to build. If a branch name is specified, the branch's HEAD commit ID is used. If not specified, the default branch's HEAD commit ID is used.</p> </li> <li> <p>For Amazon S3: the version ID of the object that represents the build input ZIP file to use.</p> </li> </ul> <p>If <code>sourceVersion</code> is specified at the build level, then that version takes precedence over this <code>sourceVersion</code> (at the project level). </p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/codebuild/latest/userguide/sample-source-version.html\">Source Version Sample with CodeBuild</a> in the <i>CodeBuild User Guide</i>. </p>",
          ),
        ),
      ]),
      secondarySourceVersions: v.intersect([
        ProjectSecondarySourceVersionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of <code>ProjectSourceVersion</code> objects. If <code>secondarySourceVersions</code> is specified at the build level, then they take over these <code>secondarySourceVersions</code> (at the project level). ',
          ),
        ),
      ]),
      artifacts: v.intersect([
        ProjectArtifactsSchema,
        v.pipe(
          v.any(),
          v.description('Information about the build output artifacts for the build project.'),
        ),
      ]),
      secondaryArtifacts: v.intersect([
        ProjectArtifactsListSchema,
        v.pipe(v.any(), v.description('An array of <code>ProjectArtifacts</code> objects. ')),
      ]),
      cache: v.intersect([
        ProjectCacheSchema,
        v.pipe(v.any(), v.description('Information about the cache for the build project.')),
      ]),
      environment: v.intersect([
        ProjectEnvironmentSchema,
        v.pipe(
          v.any(),
          v.description('Information about the build environment for this build project.'),
        ),
      ]),
      serviceRole: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN of the IAM role that enables CodeBuild to interact with dependent Amazon Web Services services on behalf of the Amazon Web Services account.',
          ),
        ),
      ]),
      timeoutInMinutes: v.intersect([
        TimeOutSchema,
        v.pipe(
          v.any(),
          v.description(
            'How long, in minutes, from 5 to 480 (8 hours), for CodeBuild to wait before timing out any related build that did not get marked as completed. The default is 60 minutes.',
          ),
        ),
      ]),
      queuedTimeoutInMinutes: v.intersect([
        TimeOutSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of minutes a build is allowed to be queued before it times out. ',
          ),
        ),
      ]),
      encryptionKey: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The Key Management Service customer master key (CMK) to be used for encrypting the build output artifacts.</p> <note> <p>You can use a cross-account KMS key to encrypt the build output artifacts if your service role has permission to that key. </p> </note> <p>You can specify either the Amazon Resource Name (ARN) of the CMK or, if available, the CMK's alias (using the format <code>alias/&lt;alias-name&gt;</code>). If you don't specify a value, CodeBuild uses the managed CMK for Amazon Simple Storage Service (Amazon S3). </p>",
          ),
        ),
      ]),
      tags: v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A list of tag key and value pairs associated with this build project.</p> <p>These tags are available for use by Amazon Web Services services that support CodeBuild build project tags.</p>',
          ),
        ),
      ]),
      created: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('When the build project was created, expressed in Unix time format.'),
        ),
      ]),
      lastModified: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            "When the build project's settings were last modified, expressed in Unix time format.",
          ),
        ),
      ]),
      webhook: v.intersect([
        WebhookSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information about a webhook that connects repository events to a build project in CodeBuild.',
          ),
        ),
      ]),
      vpcConfig: v.intersect([
        VpcConfigSchema,
        v.pipe(
          v.any(),
          v.description('Information about the VPC configuration that CodeBuild accesses.'),
        ),
      ]),
      badge: v.intersect([
        ProjectBadgeSchema,
        v.pipe(v.any(), v.description('Information about the build badge for the build project.')),
      ]),
      logsConfig: v.intersect([
        LogsConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information about logs for the build project. A project can create logs in CloudWatch Logs, an S3 bucket, or both. ',
          ),
        ),
      ]),
      fileSystemLocations: v.intersect([
        ProjectFileSystemLocationsSchema,
        v.pipe(
          v.any(),
          v.description(
            ' An array of <code>ProjectFileSystemLocation</code> objects for a CodeBuild build project. A <code>ProjectFileSystemLocation</code> object specifies the <code>identifier</code>, <code>location</code>, <code>mountOptions</code>, <code>mountPoint</code>, and <code>type</code> of a file system created using Amazon Elastic File System. ',
          ),
        ),
      ]),
      buildBatchConfig: v.intersect([
        ProjectBuildBatchConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'A <a>ProjectBuildBatchConfig</a> object that defines the batch build options for the project.',
          ),
        ),
      ]),
      concurrentBuildLimit: v.intersect([
        WrapperIntSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The maximum number of concurrent builds that are allowed for this project.</p> <p>New builds are only started if the current number of builds is less than or equal to this limit. If the current build count meets this limit, new builds are throttled and are not run.</p>',
          ),
        ),
      ]),
      projectVisibility: ProjectVisibilityTypeSchema,
      publicProjectAlias: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description('Contains the project identifier used with the public build APIs. '),
        ),
      ]),
      resourceAccessRole: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The ARN of the IAM role that enables CodeBuild to access the CloudWatch Logs and Amazon S3 artifacts for the project's builds.",
          ),
        ),
      ]),
    }),
  ),
  v.description('Information about a build project.'),
)

export type Project = v.InferOutput<typeof ProjectSchema>

export const ProjectsSchema = v.array(ProjectSchema)

export type Projects = v.InferOutput<typeof ProjectsSchema>

export const ProjectNamesSchema = v.pipe(
  v.array(NonEmptyStringSchema),
  v.minLength(1),
  v.maxLength(100),
)

export type ProjectNames = v.InferOutput<typeof ProjectNamesSchema>

export const BatchGetProjectsOutputSchema = v.partial(
  v.object({
    projects: v.intersect([
      ProjectsSchema,
      v.pipe(v.any(), v.description('Information about the requested build projects.')),
    ]),
    projectsNotFound: v.intersect([
      ProjectNamesSchema,
      v.pipe(
        v.any(),
        v.description('The names of build projects for which information could not be found.'),
      ),
    ]),
  }),
)

export type BatchGetProjectsOutput = v.InferOutput<typeof BatchGetProjectsOutputSchema>

export const BatchGetProjectsInputSchema = v.object({
  names: v.intersect([
    ProjectNamesSchema,
    v.pipe(
      v.any(),
      v.description(
        'The names or ARNs of the build projects. To get information about a project shared with your Amazon Web Services account, its ARN must be specified. You cannot specify a shared project using its name.',
      ),
    ),
  ]),
})

export type BatchGetProjectsInput = v.InferOutput<typeof BatchGetProjectsInputSchema>

export const ReportGroupNameSchema = v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(128))

export type ReportGroupName = v.InferOutput<typeof ReportGroupNameSchema>

export const ReportTypeSchema = v.picklist(['TEST', 'CODE_COVERAGE'])

export type ReportType = v.InferOutput<typeof ReportTypeSchema>

export const ReportExportConfigTypeSchema = v.picklist(['S3', 'NO_EXPORT'])

export type ReportExportConfigType = v.InferOutput<typeof ReportExportConfigTypeSchema>

export const ReportPackagingTypeSchema = v.picklist(['ZIP', 'NONE'])

export type ReportPackagingType = v.InferOutput<typeof ReportPackagingTypeSchema>

export const S3ReportExportConfigSchema = v.pipe(
  v.partial(
    v.object({
      bucket: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description(' The name of the S3 bucket where the raw data of a report are exported. '),
        ),
      ]),
      bucketOwner: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Web Services account identifier of the owner of the Amazon S3 bucket. This allows report data to be exported to an Amazon S3 bucket that is owned by an account other than the account running the build.',
          ),
        ),
      ]),
      path: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description(" The path to the exported report's raw data results. ")),
      ]),
      packaging: v.intersect([
        ReportPackagingTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> The type of build output artifact to create. Valid values include: </p> <ul> <li> <p> <code>NONE</code>: CodeBuild creates the raw data in the output bucket. This is the default if packaging is not specified. </p> </li> <li> <p> <code>ZIP</code>: CodeBuild creates a ZIP file with the raw data in the output bucket. </p> </li> </ul>',
          ),
        ),
      ]),
      encryptionKey: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description(" The encryption key for the report's encrypted raw data. ")),
      ]),
      encryptionDisabled: v.intersect([
        WrapperBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            ' A boolean value that specifies if the results of a report are encrypted. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(' Information about the S3 bucket where the raw data of a report are exported. '),
)

export type S3ReportExportConfig = v.InferOutput<typeof S3ReportExportConfigSchema>

export const ReportExportConfigSchema = v.pipe(
  v.partial(
    v.object({
      exportConfigType: v.intersect([
        ReportExportConfigTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> The export configuration type. Valid values are: </p> <ul> <li> <p> <code>S3</code>: The report results are exported to an S3 bucket. </p> </li> <li> <p> <code>NO_EXPORT</code>: The report results are not exported. </p> </li> </ul>',
          ),
        ),
      ]),
      s3Destination: v.intersect([
        S3ReportExportConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            ' A <code>S3ReportExportConfig</code> object that contains information about the S3 bucket where the run of a report is exported. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(' Information about the location where the run of a report is exported. '),
)

export type ReportExportConfig = v.InferOutput<typeof ReportExportConfigSchema>

export const ReportGroupStatusTypeSchema = v.picklist(['ACTIVE', 'DELETING'])

export type ReportGroupStatusType = v.InferOutput<typeof ReportGroupStatusTypeSchema>

export const ReportGroupSchema = v.pipe(
  v.partial(
    v.object({
      arn: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The ARN of the <code>ReportGroup</code>. ')),
      ]),
      name: v.intersect([
        ReportGroupNameSchema,
        v.pipe(v.any(), v.description('The name of the <code>ReportGroup</code>. ')),
      ]),
      type: v.intersect([
        ReportTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The type of the <code>ReportGroup</code>. This can be one of the following values:</p> <dl> <dt>CODE_COVERAGE</dt> <dd> <p>The report group contains code coverage reports.</p> </dd> <dt>TEST</dt> <dd> <p>The report group contains test reports.</p> </dd> </dl>',
          ),
        ),
      ]),
      exportConfig: v.intersect([
        ReportExportConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information about the destination where the raw data of this <code>ReportGroup</code> is exported. ',
          ),
        ),
      ]),
      created: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The date and time this <code>ReportGroup</code> was created. '),
        ),
      ]),
      lastModified: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The date and time this <code>ReportGroup</code> was last modified. '),
        ),
      ]),
      tags: v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A list of tag key and value pairs associated with this report group. </p> <p>These tags are available for use by Amazon Web Services services that support CodeBuild report group tags.</p>',
          ),
        ),
      ]),
      status: v.intersect([
        ReportGroupStatusTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The status of the report group. This property is read-only.</p> <p>This can be one of the following values:</p> <dl> <dt>ACTIVE</dt> <dd> <p>The report group is active.</p> </dd> <dt>DELETING</dt> <dd> <p>The report group is in the process of being deleted.</p> </dd> </dl>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'A series of reports. Each report contains information about the results from running a series of test cases. You specify the test cases for a report group in the buildspec for a build project using one or more paths to the test case files. ',
  ),
)

export type ReportGroup = v.InferOutput<typeof ReportGroupSchema>

export const ReportGroupsSchema = v.pipe(
  v.array(ReportGroupSchema),
  v.minLength(1),
  v.maxLength(100),
)

export type ReportGroups = v.InferOutput<typeof ReportGroupsSchema>

export const ReportGroupArnsSchema = v.pipe(
  v.array(NonEmptyStringSchema),
  v.minLength(1),
  v.maxLength(100),
)

export type ReportGroupArns = v.InferOutput<typeof ReportGroupArnsSchema>

export const BatchGetReportGroupsOutputSchema = v.partial(
  v.object({
    reportGroups: v.intersect([
      ReportGroupsSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The array of report groups returned by <code>BatchGetReportGroups</code>. ',
        ),
      ),
    ]),
    reportGroupsNotFound: v.intersect([
      ReportGroupArnsSchema,
      v.pipe(
        v.any(),
        v.description(
          ' An array of ARNs passed to <code>BatchGetReportGroups</code> that are not associated with a <code>ReportGroup</code>. ',
        ),
      ),
    ]),
  }),
)

export type BatchGetReportGroupsOutput = v.InferOutput<typeof BatchGetReportGroupsOutputSchema>

export const BatchGetReportGroupsInputSchema = v.object({
  reportGroupArns: v.intersect([
    ReportGroupArnsSchema,
    v.pipe(
      v.any(),
      v.description(' An array of report group ARNs that identify the report groups to return. '),
    ),
  ]),
})

export type BatchGetReportGroupsInput = v.InferOutput<typeof BatchGetReportGroupsInputSchema>

export const ReportStatusTypeSchema = v.picklist([
  'GENERATING',
  'SUCCEEDED',
  'FAILED',
  'INCOMPLETE',
  'DELETING',
])

export type ReportStatusType = v.InferOutput<typeof ReportStatusTypeSchema>

export const ReportStatusCountsSchema = v.record(v.string(), WrapperIntSchema)

export type ReportStatusCounts = v.InferOutput<typeof ReportStatusCountsSchema>

export const TestReportSummarySchema = v.pipe(
  v.object({
    total: v.intersect([
      WrapperIntSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The number of test cases in this <code>TestReportSummary</code>. The total includes truncated test cases. ',
        ),
      ),
    ]),
    statusCounts: v.intersect([
      ReportStatusCountsSchema,
      v.pipe(
        v.any(),
        v.description(
          ' A map that contains the number of each type of status returned by the test results in this <code>TestReportSummary</code>. ',
        ),
      ),
    ]),
    durationInNanoSeconds: v.intersect([
      WrapperLongSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The number of nanoseconds it took to run all of the test cases in this report. ',
        ),
      ),
    ]),
  }),
  v.description(' Information about a test report. '),
)

export type TestReportSummary = v.InferOutput<typeof TestReportSummarySchema>

export const PercentageSchema = v.pipe(v.number(), v.minValue(0), v.maxValue(100))

export type Percentage = v.InferOutput<typeof PercentageSchema>

export const NonNegativeIntSchema = v.pipe(v.number(), v.integer(), v.minValue(0))

export type NonNegativeInt = v.InferOutput<typeof NonNegativeIntSchema>

export const CodeCoverageReportSummarySchema = v.pipe(
  v.partial(
    v.object({
      lineCoveragePercentage: v.intersect([
        PercentageSchema,
        v.pipe(v.any(), v.description('The percentage of lines that are covered by your tests.')),
      ]),
      linesCovered: v.intersect([
        NonNegativeIntSchema,
        v.pipe(v.any(), v.description('The number of lines that are covered by your tests.')),
      ]),
      linesMissed: v.intersect([
        NonNegativeIntSchema,
        v.pipe(v.any(), v.description('The number of lines that are not covered by your tests.')),
      ]),
      branchCoveragePercentage: v.intersect([
        PercentageSchema,
        v.pipe(
          v.any(),
          v.description('The percentage of branches that are covered by your tests.'),
        ),
      ]),
      branchesCovered: v.intersect([
        NonNegativeIntSchema,
        v.pipe(
          v.any(),
          v.description('The number of conditional branches that are covered by your tests.'),
        ),
      ]),
      branchesMissed: v.intersect([
        NonNegativeIntSchema,
        v.pipe(
          v.any(),
          v.description('The number of conditional branches that are not covered by your tests.'),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Contains a summary of a code coverage report.</p> <p>Line coverage measures how many statements your tests cover. A statement is a single instruction, not including comments, conditionals, etc.</p> <p>Branch coverage determines if your tests cover every possible branch of a control structure, such as an <code>if</code> or <code>case</code> statement.</p>',
  ),
)

export type CodeCoverageReportSummary = v.InferOutput<typeof CodeCoverageReportSummarySchema>

export const ReportSchema = v.pipe(
  v.partial(
    v.object({
      arn: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description(' The ARN of the report run. ')),
      ]),
      type: v.intersect([
        ReportTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The type of the report that was run.</p> <dl> <dt>CODE_COVERAGE</dt> <dd> <p>A code coverage report.</p> </dd> <dt>TEST</dt> <dd> <p>A test report.</p> </dd> </dl>',
          ),
        ),
      ]),
      name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description(' The name of the report that was run. ')),
      ]),
      reportGroupArn: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description(' The ARN of the report group associated with this report. '),
        ),
      ]),
      executionId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description(' The ARN of the build run that generated this report. ')),
      ]),
      status: v.intersect([
        ReportStatusTypeSchema,
        v.pipe(v.any(), v.description(' The status of this report. ')),
      ]),
      created: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description(' The date and time this report run occurred. ')),
      ]),
      expired: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The date and time a report expires. A report expires 30 days after it is created. An expired report is not available to view in CodeBuild. ',
          ),
        ),
      ]),
      exportConfig: v.intersect([
        ReportExportConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Information about where the raw data used to generate this report was exported. ',
          ),
        ),
      ]),
      truncated: v.intersect([
        WrapperBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            ' A boolean that specifies if this report run is truncated. The list of test cases is truncated after the maximum number of test cases is reached. ',
          ),
        ),
      ]),
      testSummary: v.intersect([
        TestReportSummarySchema,
        v.pipe(
          v.any(),
          v.description(
            ' A <code>TestReportSummary</code> object that contains information about this test report. ',
          ),
        ),
      ]),
      codeCoverageSummary: v.intersect([
        CodeCoverageReportSummarySchema,
        v.pipe(
          v.any(),
          v.description(
            'A <code>CodeCoverageReportSummary</code> object that contains a code coverage summary for this report.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Information about the results from running a series of test cases during the run of a build project. The test cases are specified in the buildspec for the build project using one or more paths to the test case files. You can specify any type of tests you want, such as unit tests, integration tests, and functional tests. ',
  ),
)

export type Report = v.InferOutput<typeof ReportSchema>

export const ReportsSchema = v.pipe(v.array(ReportSchema), v.minLength(1), v.maxLength(100))

export type Reports = v.InferOutput<typeof ReportsSchema>

export const ReportArnsSchema = v.pipe(
  v.array(NonEmptyStringSchema),
  v.minLength(1),
  v.maxLength(100),
)

export type ReportArns = v.InferOutput<typeof ReportArnsSchema>

export const BatchGetReportsOutputSchema = v.partial(
  v.object({
    reports: v.intersect([
      ReportsSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The array of <code>Report</code> objects returned by <code>BatchGetReports</code>. ',
        ),
      ),
    ]),
    reportsNotFound: v.intersect([
      ReportArnsSchema,
      v.pipe(
        v.any(),
        v.description(
          ' An array of ARNs passed to <code>BatchGetReportGroups</code> that are not associated with a <code>Report</code>. ',
        ),
      ),
    ]),
  }),
)

export type BatchGetReportsOutput = v.InferOutput<typeof BatchGetReportsOutputSchema>

export const BatchGetReportsInputSchema = v.object({
  reportArns: v.intersect([
    ReportArnsSchema,
    v.pipe(
      v.any(),
      v.description(' An array of ARNs that identify the <code>Report</code> objects to return. '),
    ),
  ]),
})

export type BatchGetReportsInput = v.InferOutput<typeof BatchGetReportsInputSchema>

export const CreateProjectOutputSchema = v.partial(
  v.object({
    project: v.intersect([
      ProjectSchema,
      v.pipe(v.any(), v.description('Information about the build project that was created.')),
    ]),
  }),
)

export type CreateProjectOutput = v.InferOutput<typeof CreateProjectOutputSchema>

export const CreateProjectInputSchema = v.object({
  name: v.intersect([
    ProjectNameSchema,
    v.pipe(v.any(), v.description('The name of the build project.')),
  ]),
  description: v.optional(
    v.intersect([
      ProjectDescriptionSchema,
      v.pipe(
        v.any(),
        v.description('A description that makes the build project easy to identify.'),
      ),
    ]),
  ),
  source: v.intersect([
    ProjectSourceSchema,
    v.pipe(
      v.any(),
      v.description('Information about the build input source code for the build project.'),
    ),
  ]),
  secondarySources: v.optional(
    v.intersect([
      ProjectSourcesSchema,
      v.pipe(v.any(), v.description('An array of <code>ProjectSource</code> objects. ')),
    ]),
  ),
  sourceVersion: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>A version of the build input to be built for this project. If not specified, the latest version is used. If specified, it must be one of: </p> <ul> <li> <p>For CodeCommit: the commit ID, branch, or Git tag to use.</p> </li> <li> <p>For GitHub: the commit ID, pull request ID, branch name, or tag name that corresponds to the version of the source code you want to build. If a pull request ID is specified, it must use the format <code>pr/pull-request-ID</code> (for example <code>pr/25</code>). If a branch name is specified, the branch's HEAD commit ID is used. If not specified, the default branch's HEAD commit ID is used.</p> </li> <li> <p>For Bitbucket: the commit ID, branch name, or tag name that corresponds to the version of the source code you want to build. If a branch name is specified, the branch's HEAD commit ID is used. If not specified, the default branch's HEAD commit ID is used.</p> </li> <li> <p>For Amazon S3: the version ID of the object that represents the build input ZIP file to use.</p> </li> </ul> <p>If <code>sourceVersion</code> is specified at the build level, then that version takes precedence over this <code>sourceVersion</code> (at the project level). </p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/codebuild/latest/userguide/sample-source-version.html\">Source Version Sample with CodeBuild</a> in the <i>CodeBuild User Guide</i>. </p>",
        ),
      ),
    ]),
  ),
  secondarySourceVersions: v.optional(
    v.intersect([
      ProjectSecondarySourceVersionsSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of <code>ProjectSourceVersion</code> objects. If <code>secondarySourceVersions</code> is specified at the build level, then they take precedence over these <code>secondarySourceVersions</code> (at the project level). ',
        ),
      ),
    ]),
  ),
  artifacts: v.intersect([
    ProjectArtifactsSchema,
    v.pipe(
      v.any(),
      v.description('Information about the build output artifacts for the build project.'),
    ),
  ]),
  secondaryArtifacts: v.optional(
    v.intersect([
      ProjectArtifactsListSchema,
      v.pipe(v.any(), v.description('An array of <code>ProjectArtifacts</code> objects. ')),
    ]),
  ),
  cache: v.optional(
    v.intersect([
      ProjectCacheSchema,
      v.pipe(
        v.any(),
        v.description(
          'Stores recently used information so that it can be quickly accessed at a later time.',
        ),
      ),
    ]),
  ),
  environment: v.intersect([
    ProjectEnvironmentSchema,
    v.pipe(
      v.any(),
      v.description('Information about the build environment for the build project.'),
    ),
  ]),
  serviceRole: v.intersect([
    NonEmptyStringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ARN of the IAM role that enables CodeBuild to interact with dependent Amazon Web Services services on behalf of the Amazon Web Services account.',
      ),
    ),
  ]),
  timeoutInMinutes: v.optional(
    v.intersect([
      TimeOutSchema,
      v.pipe(
        v.any(),
        v.description(
          'How long, in minutes, from 5 to 480 (8 hours), for CodeBuild to wait before it times out any build that has not been marked as completed. The default is 60 minutes.',
        ),
      ),
    ]),
  ),
  queuedTimeoutInMinutes: v.optional(
    v.intersect([
      TimeOutSchema,
      v.pipe(
        v.any(),
        v.description(
          'The number of minutes a build is allowed to be queued before it times out. ',
        ),
      ),
    ]),
  ),
  encryptionKey: v.optional(
    v.intersect([
      NonEmptyStringSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The Key Management Service customer master key (CMK) to be used for encrypting the build output artifacts.</p> <note> <p>You can use a cross-account KMS key to encrypt the build output artifacts if your service role has permission to that key. </p> </note> <p>You can specify either the Amazon Resource Name (ARN) of the CMK or, if available, the CMK's alias (using the format <code>alias/&lt;alias-name&gt;</code>). </p>",
        ),
      ),
    ]),
  ),
  tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A list of tag key and value pairs associated with this build project.</p> <p>These tags are available for use by Amazon Web Services services that support CodeBuild build project tags.</p>',
        ),
      ),
    ]),
  ),
  vpcConfig: v.optional(
    v.intersect([
      VpcConfigSchema,
      v.pipe(
        v.any(),
        v.description('VpcConfig enables CodeBuild to access resources in an Amazon VPC.'),
      ),
    ]),
  ),
  badgeEnabled: v.optional(
    v.intersect([
      WrapperBooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          "Set this to true to generate a publicly accessible URL for your project's build badge.",
        ),
      ),
    ]),
  ),
  logsConfig: v.optional(
    v.intersect([
      LogsConfigSchema,
      v.pipe(
        v.any(),
        v.description(
          'Information about logs for the build project. These can be logs in CloudWatch Logs, logs uploaded to a specified S3 bucket, or both. ',
        ),
      ),
    ]),
  ),
  fileSystemLocations: v.optional(
    v.intersect([
      ProjectFileSystemLocationsSchema,
      v.pipe(
        v.any(),
        v.description(
          ' An array of <code>ProjectFileSystemLocation</code> objects for a CodeBuild build project. A <code>ProjectFileSystemLocation</code> object specifies the <code>identifier</code>, <code>location</code>, <code>mountOptions</code>, <code>mountPoint</code>, and <code>type</code> of a file system created using Amazon Elastic File System. ',
        ),
      ),
    ]),
  ),
  buildBatchConfig: v.optional(
    v.intersect([
      ProjectBuildBatchConfigSchema,
      v.pipe(
        v.any(),
        v.description(
          'A <a>ProjectBuildBatchConfig</a> object that defines the batch build options for the project.',
        ),
      ),
    ]),
  ),
  concurrentBuildLimit: v.optional(
    v.intersect([
      WrapperIntSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The maximum number of concurrent builds that are allowed for this project.</p> <p>New builds are only started if the current number of builds is less than or equal to this limit. If the current build count meets this limit, new builds are throttled and are not run.</p>',
        ),
      ),
    ]),
  ),
})

export type CreateProjectInput = v.InferOutput<typeof CreateProjectInputSchema>

export const ResourceAlreadyExistsExceptionSchema = v.any()

export type ResourceAlreadyExistsException = v.InferOutput<
  typeof ResourceAlreadyExistsExceptionSchema
>

export const AccountLimitExceededExceptionSchema = v.any()

export type AccountLimitExceededException = v.InferOutput<
  typeof AccountLimitExceededExceptionSchema
>

export const CreateReportGroupOutputSchema = v.partial(
  v.object({
    reportGroup: v.intersect([
      ReportGroupSchema,
      v.pipe(v.any(), v.description(' Information about the report group that was created. ')),
    ]),
  }),
)

export type CreateReportGroupOutput = v.InferOutput<typeof CreateReportGroupOutputSchema>

export const CreateReportGroupInputSchema = v.object({
  name: v.intersect([
    ReportGroupNameSchema,
    v.pipe(v.any(), v.description(' The name of the report group. ')),
  ]),
  type: v.intersect([
    ReportTypeSchema,
    v.pipe(v.any(), v.description(' The type of report group. ')),
  ]),
  exportConfig: v.intersect([
    ReportExportConfigSchema,
    v.pipe(
      v.any(),
      v.description(
        ' A <code>ReportExportConfig</code> object that contains information about where the report group test results are exported. ',
      ),
    ),
  ]),
  tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p> A list of tag key and value pairs associated with this report group. </p> <p>These tags are available for use by Amazon Web Services services that support CodeBuild report group tags.</p>',
        ),
      ),
    ]),
  ),
})

export type CreateReportGroupInput = v.InferOutput<typeof CreateReportGroupInputSchema>

export const CreateWebhookOutputSchema = v.partial(
  v.object({
    webhook: v.intersect([
      WebhookSchema,
      v.pipe(
        v.any(),
        v.description(
          'Information about a webhook that connects repository events to a build project in CodeBuild.',
        ),
      ),
    ]),
  }),
)

export type CreateWebhookOutput = v.InferOutput<typeof CreateWebhookOutputSchema>

export const CreateWebhookInputSchema = v.object({
  projectName: v.intersect([
    ProjectNameSchema,
    v.pipe(v.any(), v.description('The name of the CodeBuild project.')),
  ]),
  branchFilter: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A regular expression used to determine which repository branches are built when a webhook is triggered. If the name of a branch matches the regular expression, then it is built. If <code>branchFilter</code> is empty, then all branches are built.</p> <note> <p>It is recommended that you use <code>filterGroups</code> instead of <code>branchFilter</code>. </p> </note>',
        ),
      ),
    ]),
  ),
  filterGroups: v.optional(
    v.intersect([
      FilterGroupsSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>An array of arrays of <code>WebhookFilter</code> objects used to determine which webhooks are triggered. At least one <code>WebhookFilter</code> in the array must specify <code>EVENT</code> as its <code>type</code>. </p> <p>For a build to be triggered, at least one filter group in the <code>filterGroups</code> array must pass. For a filter group to pass, each of its filters must pass. </p>',
        ),
      ),
    ]),
  ),
  buildType: v.optional(
    v.intersect([
      WebhookBuildTypeSchema,
      v.pipe(v.any(), v.description('Specifies the type of build this webhook will trigger.')),
    ]),
  ),
})

export type CreateWebhookInput = v.InferOutput<typeof CreateWebhookInputSchema>

export const OAuthProviderExceptionSchema = v.any()

export type OAuthProviderException = v.InferOutput<typeof OAuthProviderExceptionSchema>

export const ResourceNotFoundExceptionSchema = v.any()

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const DeleteBuildBatchOutputSchema = v.partial(
  v.object({
    statusCode: v.intersect([StringSchema, v.pipe(v.any(), v.description('The status code.'))]),
    buildsDeleted: v.intersect([
      BuildIdsSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of strings that contain the identifiers of the builds that were deleted.',
        ),
      ),
    ]),
    buildsNotDeleted: v.intersect([
      BuildsNotDeletedSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of <code>BuildNotDeleted</code> objects that specify the builds that could not be deleted.',
        ),
      ),
    ]),
  }),
)

export type DeleteBuildBatchOutput = v.InferOutput<typeof DeleteBuildBatchOutputSchema>

export const DeleteBuildBatchInputSchema = v.object({
  id: v.intersect([
    NonEmptyStringSchema,
    v.pipe(v.any(), v.description('The identifier of the batch build to delete.')),
  ]),
})

export type DeleteBuildBatchInput = v.InferOutput<typeof DeleteBuildBatchInputSchema>

export const DeleteProjectOutputSchema = v.partial(v.object({}))

export type DeleteProjectOutput = v.InferOutput<typeof DeleteProjectOutputSchema>

export const DeleteProjectInputSchema = v.object({
  name: v.intersect([
    NonEmptyStringSchema,
    v.pipe(v.any(), v.description('The name of the build project.')),
  ]),
})

export type DeleteProjectInput = v.InferOutput<typeof DeleteProjectInputSchema>

export const DeleteReportOutputSchema = v.partial(v.object({}))

export type DeleteReportOutput = v.InferOutput<typeof DeleteReportOutputSchema>

export const DeleteReportInputSchema = v.object({
  arn: v.intersect([
    NonEmptyStringSchema,
    v.pipe(v.any(), v.description(' The ARN of the report to delete. ')),
  ]),
})

export type DeleteReportInput = v.InferOutput<typeof DeleteReportInputSchema>

export const DeleteReportGroupOutputSchema = v.partial(v.object({}))

export type DeleteReportGroupOutput = v.InferOutput<typeof DeleteReportGroupOutputSchema>

export const DeleteReportGroupInputSchema = v.object({
  arn: v.intersect([
    NonEmptyStringSchema,
    v.pipe(v.any(), v.description('The ARN of the report group to delete. ')),
  ]),
  deleteReports: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>If <code>true</code>, deletes any reports that belong to a report group before deleting the report group. </p> <p>If <code>false</code>, you must delete any reports in the report group. Use <a href="https://docs.aws.amazon.com/codebuild/latest/APIReference/API_ListReportsForReportGroup.html">ListReportsForReportGroup</a> to get the reports in a report group. Use <a href="https://docs.aws.amazon.com/codebuild/latest/APIReference/API_DeleteReport.html">DeleteReport</a> to delete the reports. If you call <code>DeleteReportGroup</code> for a report group that contains one or more reports, an exception is thrown. </p>',
        ),
      ),
    ]),
  ),
})

export type DeleteReportGroupInput = v.InferOutput<typeof DeleteReportGroupInputSchema>

export const DeleteResourcePolicyOutputSchema = v.partial(v.object({}))

export type DeleteResourcePolicyOutput = v.InferOutput<typeof DeleteResourcePolicyOutputSchema>

export const DeleteResourcePolicyInputSchema = v.object({
  resourceArn: v.intersect([
    NonEmptyStringSchema,
    v.pipe(
      v.any(),
      v.description(' The ARN of the resource that is associated with the resource policy. '),
    ),
  ]),
})

export type DeleteResourcePolicyInput = v.InferOutput<typeof DeleteResourcePolicyInputSchema>

export const DeleteSourceCredentialsOutputSchema = v.partial(
  v.object({
    arn: v.intersect([
      NonEmptyStringSchema,
      v.pipe(v.any(), v.description(' The Amazon Resource Name (ARN) of the token. ')),
    ]),
  }),
)

export type DeleteSourceCredentialsOutput = v.InferOutput<
  typeof DeleteSourceCredentialsOutputSchema
>

export const DeleteSourceCredentialsInputSchema = v.object({
  arn: v.intersect([
    NonEmptyStringSchema,
    v.pipe(v.any(), v.description(' The Amazon Resource Name (ARN) of the token.')),
  ]),
})

export type DeleteSourceCredentialsInput = v.InferOutput<typeof DeleteSourceCredentialsInputSchema>

export const DeleteWebhookOutputSchema = v.partial(v.object({}))

export type DeleteWebhookOutput = v.InferOutput<typeof DeleteWebhookOutputSchema>

export const DeleteWebhookInputSchema = v.object({
  projectName: v.intersect([
    ProjectNameSchema,
    v.pipe(v.any(), v.description('The name of the CodeBuild project.')),
  ]),
})

export type DeleteWebhookInput = v.InferOutput<typeof DeleteWebhookInputSchema>

export const CodeCoverageSchema = v.pipe(
  v.partial(
    v.object({
      id: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The identifier of the code coverage report.')),
      ]),
      reportARN: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The ARN of the report.')),
      ]),
      filePath: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The path of the test report file.')),
      ]),
      lineCoveragePercentage: v.intersect([
        PercentageSchema,
        v.pipe(v.any(), v.description('The percentage of lines that are covered by your tests.')),
      ]),
      linesCovered: v.intersect([
        NonNegativeIntSchema,
        v.pipe(v.any(), v.description('The number of lines that are covered by your tests.')),
      ]),
      linesMissed: v.intersect([
        NonNegativeIntSchema,
        v.pipe(v.any(), v.description('The number of lines that are not covered by your tests.')),
      ]),
      branchCoveragePercentage: v.intersect([
        PercentageSchema,
        v.pipe(
          v.any(),
          v.description('The percentage of branches that are covered by your tests.'),
        ),
      ]),
      branchesCovered: v.intersect([
        NonNegativeIntSchema,
        v.pipe(
          v.any(),
          v.description('The number of conditional branches that are covered by your tests.'),
        ),
      ]),
      branchesMissed: v.intersect([
        NonNegativeIntSchema,
        v.pipe(
          v.any(),
          v.description('The number of conditional branches that are not covered by your tests.'),
        ),
      ]),
      expired: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The date and time that the tests were run.')),
      ]),
    }),
  ),
  v.description(
    '<p>Contains code coverage report information.</p> <p>Line coverage measures how many statements your tests cover. A statement is a single instruction, not including comments, conditionals, etc.</p> <p>Branch coverage determines if your tests cover every possible branch of a control structure, such as an <code>if</code> or <code>case</code> statement.</p>',
  ),
)

export type CodeCoverage = v.InferOutput<typeof CodeCoverageSchema>

export const CodeCoveragesSchema = v.array(CodeCoverageSchema)

export type CodeCoverages = v.InferOutput<typeof CodeCoveragesSchema>

export const DescribeCodeCoveragesOutputSchema = v.partial(
  v.object({
    nextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'If there are more items to return, this contains a token that is passed to a subsequent call to <code>DescribeCodeCoverages</code> to retrieve the next set of items.',
        ),
      ),
    ]),
    codeCoverages: v.intersect([
      CodeCoveragesSchema,
      v.pipe(
        v.any(),
        v.description('An array of <code>CodeCoverage</code> objects that contain the results.'),
      ),
    ]),
  }),
)

export type DescribeCodeCoveragesOutput = v.InferOutput<typeof DescribeCodeCoveragesOutputSchema>

export const PageSizeSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))

export type PageSize = v.InferOutput<typeof PageSizeSchema>

export const SortOrderTypeSchema = v.picklist(['ASCENDING', 'DESCENDING'])

export type SortOrderType = v.InferOutput<typeof SortOrderTypeSchema>

export const ReportCodeCoverageSortByTypeSchema = v.picklist([
  'LINE_COVERAGE_PERCENTAGE',
  'FILE_PATH',
])

export type ReportCodeCoverageSortByType = v.InferOutput<typeof ReportCodeCoverageSortByTypeSchema>

export const DescribeCodeCoveragesInputSchema = v.object({
  reportArn: v.intersect([
    NonEmptyStringSchema,
    v.pipe(v.any(), v.description(' The ARN of the report for which test cases are returned. ')),
  ]),
  nextToken: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The <code>nextToken</code> value returned from a previous call to <code>DescribeCodeCoverages</code>. This specifies the next item to return. To return the beginning of the list, exclude this parameter.',
        ),
      ),
    ]),
  ),
  maxResults: v.optional(
    v.intersect([
      PageSizeSchema,
      v.pipe(v.any(), v.description('The maximum number of results to return.')),
    ]),
  ),
  sortOrder: v.optional(
    v.intersect([
      SortOrderTypeSchema,
      v.pipe(
        v.any(),
        v.description('Specifies if the results are sorted in ascending or descending order.'),
      ),
    ]),
  ),
  sortBy: v.optional(
    v.intersect([
      ReportCodeCoverageSortByTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies how the results are sorted. Possible values are:</p> <dl> <dt>FILE_PATH</dt> <dd> <p>The results are sorted by file path.</p> </dd> <dt>LINE_COVERAGE_PERCENTAGE</dt> <dd> <p>The results are sorted by the percentage of lines that are covered.</p> </dd> </dl>',
        ),
      ),
    ]),
  ),
  minLineCoveragePercentage: v.optional(
    v.intersect([
      PercentageSchema,
      v.pipe(v.any(), v.description('The minimum line coverage percentage to report.')),
    ]),
  ),
  maxLineCoveragePercentage: v.optional(
    v.intersect([
      PercentageSchema,
      v.pipe(v.any(), v.description('The maximum line coverage percentage to report.')),
    ]),
  ),
})

export type DescribeCodeCoveragesInput = v.InferOutput<typeof DescribeCodeCoveragesInputSchema>

export const TestCaseSchema = v.pipe(
  v.partial(
    v.object({
      reportArn: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description(' The ARN of the report to which the test case belongs. ')),
      ]),
      testRawDataPath: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(' The path to the raw data file that contains the test result. '),
        ),
      ]),
      prefix: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            ' A string that is applied to a series of related test cases. CodeBuild generates the prefix. The prefix depends on the framework used to generate the tests. ',
          ),
        ),
      ]),
      name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description(' The name of the test case. ')),
      ]),
      status: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The status returned by the test case after it was run. Valid statuses are <code>SUCCEEDED</code>, <code>FAILED</code>, <code>ERROR</code>, <code>SKIPPED</code>, and <code>UNKNOWN</code>. ',
          ),
        ),
      ]),
      durationInNanoSeconds: v.intersect([
        WrapperLongSchema,
        v.pipe(
          v.any(),
          v.description(' The number of nanoseconds it took to run this test case. '),
        ),
      ]),
      message: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            ' A message associated with a test case. For example, an error message or stack trace. ',
          ),
        ),
      ]),
      expired: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The date and time a test case expires. A test case expires 30 days after it is created. An expired test case is not available to view in CodeBuild. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    ' Information about a test case created using a framework such as NUnit or Cucumber. A test case might be a unit test or a configuration test. ',
  ),
)

export type TestCase = v.InferOutput<typeof TestCaseSchema>

export const TestCasesSchema = v.array(TestCaseSchema)

export type TestCases = v.InferOutput<typeof TestCasesSchema>

export const DescribeTestCasesOutputSchema = v.partial(
  v.object({
    nextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          ' During a previous call, the maximum number of items that can be returned is the value specified in <code>maxResults</code>. If there more items in the list, then a unique string called a <i>nextToken</i> is returned. To get the next batch of items in the list, call this operation again, adding the next token to the call. To get all of the items in the list, keep calling this operation with each subsequent next token that is returned, until no more next tokens are returned. ',
        ),
      ),
    ]),
    testCases: v.intersect([
      TestCasesSchema,
      v.pipe(v.any(), v.description(' The returned list of test cases. ')),
    ]),
  }),
)

export type DescribeTestCasesOutput = v.InferOutput<typeof DescribeTestCasesOutputSchema>

export const TestCaseFilterSchema = v.pipe(
  v.partial(
    v.object({
      status: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The status used to filter test cases. A <code>TestCaseFilter</code> can have one status. Valid values are:</p> <ul> <li> <p> <code>SUCCEEDED</code> </p> </li> <li> <p> <code>FAILED</code> </p> </li> <li> <p> <code>ERROR</code> </p> </li> <li> <p> <code>SKIPPED</code> </p> </li> <li> <p> <code>UNKNOWN</code> </p> </li> </ul>',
          ),
        ),
      ]),
      keyword: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A keyword that is used to filter on the <code>name</code> or the <code>prefix</code> of the test cases. Only test cases where the keyword is a substring of the <code>name</code> or the <code>prefix</code> will be returned.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'A filter used to return specific types of test cases. In order to pass the filter, the report must meet all of the filter properties.',
  ),
)

export type TestCaseFilter = v.InferOutput<typeof TestCaseFilterSchema>

export const DescribeTestCasesInputSchema = v.object({
  reportArn: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description(' The ARN of the report for which test cases are returned. ')),
  ]),
  nextToken: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          ' During a previous call, the maximum number of items that can be returned is the value specified in <code>maxResults</code>. If there more items in the list, then a unique string called a <i>nextToken</i> is returned. To get the next batch of items in the list, call this operation again, adding the next token to the call. To get all of the items in the list, keep calling this operation with each subsequent next token that is returned, until no more next tokens are returned. ',
        ),
      ),
    ]),
  ),
  maxResults: v.optional(
    v.intersect([
      PageSizeSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The maximum number of paginated test cases returned per response. Use <code>nextToken</code> to iterate pages in the list of returned <code>TestCase</code> objects. The default value is 100. ',
        ),
      ),
    ]),
  ),
  filter: v.optional(
    v.intersect([
      TestCaseFilterSchema,
      v.pipe(
        v.any(),
        v.description(
          ' A <code>TestCaseFilter</code> object used to filter the returned reports. ',
        ),
      ),
    ]),
  ),
})

export type DescribeTestCasesInput = v.InferOutput<typeof DescribeTestCasesInputSchema>

export const ReportGroupTrendStatsSchema = v.pipe(
  v.partial(
    v.object({
      average: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Contains the average of all values analyzed.')),
      ]),
      max: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Contains the maximum value analyzed.')),
      ]),
      min: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Contains the minimum value analyzed.')),
      ]),
    }),
  ),
  v.description(
    'Contains trend statistics for a set of reports. The actual values depend on the type of trend being collected. For more information, see .',
  ),
)

export type ReportGroupTrendStats = v.InferOutput<typeof ReportGroupTrendStatsSchema>

export const ReportWithRawDataSchema = v.pipe(
  v.partial(
    v.object({
      reportArn: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The ARN of the report.')),
      ]),
      data: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The value of the requested data field from the report.')),
      ]),
    }),
  ),
  v.description('Contains the unmodified data for the report. For more information, see .'),
)

export type ReportWithRawData = v.InferOutput<typeof ReportWithRawDataSchema>

export const ReportGroupTrendRawDataListSchema = v.array(ReportWithRawDataSchema)

export type ReportGroupTrendRawDataList = v.InferOutput<typeof ReportGroupTrendRawDataListSchema>

export const GetReportGroupTrendOutputSchema = v.partial(
  v.object({
    stats: v.intersect([
      ReportGroupTrendStatsSchema,
      v.pipe(v.any(), v.description('Contains the accumulated trend data.')),
    ]),
    rawData: v.intersect([
      ReportGroupTrendRawDataListSchema,
      v.pipe(v.any(), v.description('An array that contains the raw data for each report.')),
    ]),
  }),
)

export type GetReportGroupTrendOutput = v.InferOutput<typeof GetReportGroupTrendOutputSchema>

export const ReportGroupTrendFieldTypeSchema = v.picklist([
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

export type ReportGroupTrendFieldType = v.InferOutput<typeof ReportGroupTrendFieldTypeSchema>

export const GetReportGroupTrendInputSchema = v.object({
  reportGroupArn: v.intersect([
    NonEmptyStringSchema,
    v.pipe(
      v.any(),
      v.description('The ARN of the report group that contains the reports to analyze.'),
    ),
  ]),
  numOfReports: v.optional(
    v.intersect([
      PageSizeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The number of reports to analyze. This operation always retrieves the most recent reports.</p> <p>If this parameter is omitted, the most recent 100 reports are analyzed.</p>',
        ),
      ),
    ]),
  ),
  trendField: v.intersect([
    ReportGroupTrendFieldTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The test report value to accumulate. This must be one of the following values:</p> <dl> <dt>Test reports:</dt> <dd> <dl> <dt>DURATION</dt> <dd> <p>Accumulate the test run times for the specified reports.</p> </dd> <dt>PASS_RATE</dt> <dd> <p>Accumulate the percentage of tests that passed for the specified test reports.</p> </dd> <dt>TOTAL</dt> <dd> <p>Accumulate the total number of tests for the specified test reports.</p> </dd> </dl> </dd> </dl> <dl> <dt>Code coverage reports:</dt> <dd> <dl> <dt>BRANCH_COVERAGE</dt> <dd> <p>Accumulate the branch coverage percentages for the specified test reports.</p> </dd> <dt>BRANCHES_COVERED</dt> <dd> <p>Accumulate the branches covered values for the specified test reports.</p> </dd> <dt>BRANCHES_MISSED</dt> <dd> <p>Accumulate the branches missed values for the specified test reports.</p> </dd> <dt>LINE_COVERAGE</dt> <dd> <p>Accumulate the line coverage percentages for the specified test reports.</p> </dd> <dt>LINES_COVERED</dt> <dd> <p>Accumulate the lines covered values for the specified test reports.</p> </dd> <dt>LINES_MISSED</dt> <dd> <p>Accumulate the lines not covered values for the specified test reports.</p> </dd> </dl> </dd> </dl>',
      ),
    ),
  ]),
})

export type GetReportGroupTrendInput = v.InferOutput<typeof GetReportGroupTrendInputSchema>

export const GetResourcePolicyOutputSchema = v.partial(
  v.object({
    policy: v.intersect([
      NonEmptyStringSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The resource policy for the resource identified by the input ARN parameter. ',
        ),
      ),
    ]),
  }),
)

export type GetResourcePolicyOutput = v.InferOutput<typeof GetResourcePolicyOutputSchema>

export const GetResourcePolicyInputSchema = v.object({
  resourceArn: v.intersect([
    NonEmptyStringSchema,
    v.pipe(
      v.any(),
      v.description(' The ARN of the resource that is associated with the resource policy. '),
    ),
  ]),
})

export type GetResourcePolicyInput = v.InferOutput<typeof GetResourcePolicyInputSchema>

export const ImportSourceCredentialsOutputSchema = v.partial(
  v.object({
    arn: v.intersect([
      NonEmptyStringSchema,
      v.pipe(v.any(), v.description(' The Amazon Resource Name (ARN) of the token. ')),
    ]),
  }),
)

export type ImportSourceCredentialsOutput = v.InferOutput<
  typeof ImportSourceCredentialsOutputSchema
>

export const SensitiveNonEmptyStringSchema = v.pipe(v.string(), v.minCodePoints(1))

export type SensitiveNonEmptyString = v.InferOutput<typeof SensitiveNonEmptyStringSchema>

export const ServerTypeSchema = v.picklist(['GITHUB', 'BITBUCKET', 'GITHUB_ENTERPRISE'])

export type ServerType = v.InferOutput<typeof ServerTypeSchema>

export const AuthTypeSchema = v.picklist(['OAUTH', 'BASIC_AUTH', 'PERSONAL_ACCESS_TOKEN'])

export type AuthType = v.InferOutput<typeof AuthTypeSchema>

export const ImportSourceCredentialsInputSchema = v.object({
  username: v.optional(
    v.intersect([
      NonEmptyStringSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The Bitbucket username when the <code>authType</code> is BASIC_AUTH. This parameter is not valid for other types of source providers or connections. ',
        ),
      ),
    ]),
  ),
  token: v.intersect([
    SensitiveNonEmptyStringSchema,
    v.pipe(
      v.any(),
      v.description(
        ' For GitHub or GitHub Enterprise, this is the personal access token. For Bitbucket, this is the app password. ',
      ),
    ),
  ]),
  serverType: v.intersect([
    ServerTypeSchema,
    v.pipe(v.any(), v.description(' The source provider used for this project. ')),
  ]),
  authType: v.intersect([
    AuthTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        ' The type of authentication used to connect to a GitHub, GitHub Enterprise, or Bitbucket repository. An OAUTH connection is not supported by the API and must be created using the CodeBuild console. ',
      ),
    ),
  ]),
  shouldOverwrite: v.optional(
    v.intersect([
      WrapperBooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          ' Set to <code>false</code> to prevent overwriting the repository source credentials. Set to <code>true</code> to overwrite the repository source credentials. The default value is <code>true</code>. ',
        ),
      ),
    ]),
  ),
})

export type ImportSourceCredentialsInput = v.InferOutput<typeof ImportSourceCredentialsInputSchema>

export const InvalidateProjectCacheOutputSchema = v.partial(v.object({}))

export type InvalidateProjectCacheOutput = v.InferOutput<typeof InvalidateProjectCacheOutputSchema>

export const InvalidateProjectCacheInputSchema = v.object({
  projectName: v.intersect([
    NonEmptyStringSchema,
    v.pipe(
      v.any(),
      v.description('The name of the CodeBuild build project that the cache is reset for.'),
    ),
  ]),
})

export type InvalidateProjectCacheInput = v.InferOutput<typeof InvalidateProjectCacheInputSchema>

export const ListBuildBatchesOutputSchema = v.partial(
  v.object({
    ids: v.intersect([
      BuildBatchIdsSchema,
      v.pipe(
        v.any(),
        v.description('An array of strings that contains the batch build identifiers.'),
      ),
    ]),
    nextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'If there are more items to return, this contains a token that is passed to a subsequent call to <code>ListBuildBatches</code> to retrieve the next set of items.',
        ),
      ),
    ]),
  }),
)

export type ListBuildBatchesOutput = v.InferOutput<typeof ListBuildBatchesOutputSchema>

export const BuildBatchFilterSchema = v.pipe(
  v.partial(
    v.object({
      status: v.intersect([
        StatusTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The status of the batch builds to retrieve. Only batch builds that have this status will be retrieved.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Specifies filters when retrieving batch builds.'),
)

export type BuildBatchFilter = v.InferOutput<typeof BuildBatchFilterSchema>

export const ListBuildBatchesInputSchema = v.partial(
  v.object({
    filter: v.intersect([
      BuildBatchFilterSchema,
      v.pipe(
        v.any(),
        v.description(
          'A <code>BuildBatchFilter</code> object that specifies the filters for the search.',
        ),
      ),
    ]),
    maxResults: v.intersect([
      PageSizeSchema,
      v.pipe(v.any(), v.description('The maximum number of results to return.')),
    ]),
    sortOrder: v.intersect([
      SortOrderTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies the sort order of the returned items. Valid values include:</p> <ul> <li> <p> <code>ASCENDING</code>: List the batch build identifiers in ascending order by identifier.</p> </li> <li> <p> <code>DESCENDING</code>: List the batch build identifiers in descending order by identifier.</p> </li> </ul>',
        ),
      ),
    ]),
    nextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The <code>nextToken</code> value returned from a previous call to <code>ListBuildBatches</code>. This specifies the next item to return. To return the beginning of the list, exclude this parameter.',
        ),
      ),
    ]),
  }),
)

export type ListBuildBatchesInput = v.InferOutput<typeof ListBuildBatchesInputSchema>

export const ListBuildBatchesForProjectOutputSchema = v.partial(
  v.object({
    ids: v.intersect([
      BuildBatchIdsSchema,
      v.pipe(
        v.any(),
        v.description('An array of strings that contains the batch build identifiers.'),
      ),
    ]),
    nextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'If there are more items to return, this contains a token that is passed to a subsequent call to <code>ListBuildBatchesForProject</code> to retrieve the next set of items.',
        ),
      ),
    ]),
  }),
)

export type ListBuildBatchesForProjectOutput = v.InferOutput<
  typeof ListBuildBatchesForProjectOutputSchema
>

export const ListBuildBatchesForProjectInputSchema = v.partial(
  v.object({
    projectName: v.intersect([
      NonEmptyStringSchema,
      v.pipe(v.any(), v.description('The name of the project.')),
    ]),
    filter: v.intersect([
      BuildBatchFilterSchema,
      v.pipe(
        v.any(),
        v.description(
          'A <code>BuildBatchFilter</code> object that specifies the filters for the search.',
        ),
      ),
    ]),
    maxResults: v.intersect([
      PageSizeSchema,
      v.pipe(v.any(), v.description('The maximum number of results to return.')),
    ]),
    sortOrder: v.intersect([
      SortOrderTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies the sort order of the returned items. Valid values include:</p> <ul> <li> <p> <code>ASCENDING</code>: List the batch build identifiers in ascending order by identifier.</p> </li> <li> <p> <code>DESCENDING</code>: List the batch build identifiers in descending order by identifier.</p> </li> </ul>',
        ),
      ),
    ]),
    nextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The <code>nextToken</code> value returned from a previous call to <code>ListBuildBatchesForProject</code>. This specifies the next item to return. To return the beginning of the list, exclude this parameter.',
        ),
      ),
    ]),
  }),
)

export type ListBuildBatchesForProjectInput = v.InferOutput<
  typeof ListBuildBatchesForProjectInputSchema
>

export const ListBuildsOutputSchema = v.partial(
  v.object({
    ids: v.intersect([
      BuildIdsSchema,
      v.pipe(
        v.any(),
        v.description('A list of build IDs, with each build ID representing a single build.'),
      ),
    ]),
    nextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'If there are more than 100 items in the list, only the first 100 items are returned, along with a unique string called a <i>nextToken</i>. To get the next batch of items in the list, call this operation again, adding the next token to the call.',
        ),
      ),
    ]),
  }),
)

export type ListBuildsOutput = v.InferOutput<typeof ListBuildsOutputSchema>

export const ListBuildsInputSchema = v.partial(
  v.object({
    sortOrder: v.intersect([
      SortOrderTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The order to list build IDs. Valid values include:</p> <ul> <li> <p> <code>ASCENDING</code>: List the build IDs in ascending order by build ID.</p> </li> <li> <p> <code>DESCENDING</code>: List the build IDs in descending order by build ID.</p> </li> </ul>',
        ),
      ),
    ]),
    nextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'During a previous call, if there are more than 100 items in the list, only the first 100 items are returned, along with a unique string called a <i>nextToken</i>. To get the next batch of items in the list, call this operation again, adding the next token to the call. To get all of the items in the list, keep calling this operation with each subsequent next token that is returned, until no more next tokens are returned.',
        ),
      ),
    ]),
  }),
)

export type ListBuildsInput = v.InferOutput<typeof ListBuildsInputSchema>

export const ListBuildsForProjectOutputSchema = v.partial(
  v.object({
    ids: v.intersect([
      BuildIdsSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of build identifiers for the specified build project, with each build ID representing a single build.',
        ),
      ),
    ]),
    nextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'If there are more than 100 items in the list, only the first 100 items are returned, along with a unique string called a <i>nextToken</i>. To get the next batch of items in the list, call this operation again, adding the next token to the call.',
        ),
      ),
    ]),
  }),
)

export type ListBuildsForProjectOutput = v.InferOutput<typeof ListBuildsForProjectOutputSchema>

export const ListBuildsForProjectInputSchema = v.object({
  projectName: v.intersect([
    NonEmptyStringSchema,
    v.pipe(v.any(), v.description('The name of the CodeBuild project.')),
  ]),
  sortOrder: v.optional(
    v.intersect([
      SortOrderTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The order to sort the results in. The results are sorted by build number, not the build identifier. If this is not specified, the results are sorted in descending order.</p> <p>Valid values include:</p> <ul> <li> <p> <code>ASCENDING</code>: List the build identifiers in ascending order, by build number.</p> </li> <li> <p> <code>DESCENDING</code>: List the build identifiers in descending order, by build number.</p> </li> </ul> <p>If the project has more than 100 builds, setting the sort order will result in an error. </p>',
        ),
      ),
    ]),
  ),
  nextToken: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'During a previous call, if there are more than 100 items in the list, only the first 100 items are returned, along with a unique string called a <i>nextToken</i>. To get the next batch of items in the list, call this operation again, adding the next token to the call. To get all of the items in the list, keep calling this operation with each subsequent next token that is returned, until no more next tokens are returned.',
        ),
      ),
    ]),
  ),
})

export type ListBuildsForProjectInput = v.InferOutput<typeof ListBuildsForProjectInputSchema>

export const PlatformTypeSchema = v.picklist(['DEBIAN', 'AMAZON_LINUX', 'UBUNTU', 'WINDOWS_SERVER'])

export type PlatformType = v.InferOutput<typeof PlatformTypeSchema>

export const LanguageTypeSchema = v.picklist([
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

export type LanguageType = v.InferOutput<typeof LanguageTypeSchema>

export const ImageVersionsSchema = v.array(StringSchema)

export type ImageVersions = v.InferOutput<typeof ImageVersionsSchema>

export const EnvironmentImageSchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the Docker image.')),
      ]),
      description: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The description of the Docker image.')),
      ]),
      versions: v.intersect([
        ImageVersionsSchema,
        v.pipe(v.any(), v.description('A list of environment image versions.')),
      ]),
    }),
  ),
  v.description('Information about a Docker image that is managed by CodeBuild.'),
)

export type EnvironmentImage = v.InferOutput<typeof EnvironmentImageSchema>

export const EnvironmentImagesSchema = v.array(EnvironmentImageSchema)

export type EnvironmentImages = v.InferOutput<typeof EnvironmentImagesSchema>

export const EnvironmentLanguageSchema = v.pipe(
  v.partial(
    v.object({
      language: v.intersect([
        LanguageTypeSchema,
        v.pipe(v.any(), v.description('The programming language for the Docker images.')),
      ]),
      images: v.intersect([
        EnvironmentImagesSchema,
        v.pipe(
          v.any(),
          v.description(
            'The list of Docker images that are related by the specified programming language.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'A set of Docker images that are related by programming language and are managed by CodeBuild.',
  ),
)

export type EnvironmentLanguage = v.InferOutput<typeof EnvironmentLanguageSchema>

export const EnvironmentLanguagesSchema = v.array(EnvironmentLanguageSchema)

export type EnvironmentLanguages = v.InferOutput<typeof EnvironmentLanguagesSchema>

export const EnvironmentPlatformSchema = v.pipe(
  v.partial(
    v.object({
      platform: v.intersect([
        PlatformTypeSchema,
        v.pipe(v.any(), v.description("The platform's name.")),
      ]),
      languages: v.intersect([
        EnvironmentLanguagesSchema,
        v.pipe(
          v.any(),
          v.description(
            'The list of programming languages that are available for the specified platform.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'A set of Docker images that are related by platform and are managed by CodeBuild.',
  ),
)

export type EnvironmentPlatform = v.InferOutput<typeof EnvironmentPlatformSchema>

export const EnvironmentPlatformsSchema = v.array(EnvironmentPlatformSchema)

export type EnvironmentPlatforms = v.InferOutput<typeof EnvironmentPlatformsSchema>

export const ListCuratedEnvironmentImagesOutputSchema = v.partial(
  v.object({
    platforms: v.intersect([
      EnvironmentPlatformsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Information about supported platforms for Docker images that are managed by CodeBuild.',
        ),
      ),
    ]),
  }),
)

export type ListCuratedEnvironmentImagesOutput = v.InferOutput<
  typeof ListCuratedEnvironmentImagesOutputSchema
>

export const ListCuratedEnvironmentImagesInputSchema = v.partial(v.object({}))

export type ListCuratedEnvironmentImagesInput = v.InferOutput<
  typeof ListCuratedEnvironmentImagesInputSchema
>

export const ListProjectsOutputSchema = v.partial(
  v.object({
    nextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'If there are more than 100 items in the list, only the first 100 items are returned, along with a unique string called a <i>nextToken</i>. To get the next batch of items in the list, call this operation again, adding the next token to the call.',
        ),
      ),
    ]),
    projects: v.intersect([
      ProjectNamesSchema,
      v.pipe(
        v.any(),
        v.description(
          'The list of build project names, with each build project name representing a single build project.',
        ),
      ),
    ]),
  }),
)

export type ListProjectsOutput = v.InferOutput<typeof ListProjectsOutputSchema>

export const ProjectSortByTypeSchema = v.picklist(['NAME', 'CREATED_TIME', 'LAST_MODIFIED_TIME'])

export type ProjectSortByType = v.InferOutput<typeof ProjectSortByTypeSchema>

export const ListProjectsInputSchema = v.partial(
  v.object({
    sortBy: v.intersect([
      ProjectSortByTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The criterion to be used to list build project names. Valid values include:</p> <ul> <li> <p> <code>CREATED_TIME</code>: List based on when each build project was created.</p> </li> <li> <p> <code>LAST_MODIFIED_TIME</code>: List based on when information about each build project was last changed.</p> </li> <li> <p> <code>NAME</code>: List based on each build project's name.</p> </li> </ul> <p>Use <code>sortOrder</code> to specify in what order to list the build project names based on the preceding criteria.</p>",
        ),
      ),
    ]),
    sortOrder: v.intersect([
      SortOrderTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The order in which to list build projects. Valid values include:</p> <ul> <li> <p> <code>ASCENDING</code>: List in ascending order.</p> </li> <li> <p> <code>DESCENDING</code>: List in descending order.</p> </li> </ul> <p>Use <code>sortBy</code> to specify the criterion to be used to list build project names.</p>',
        ),
      ),
    ]),
    nextToken: v.intersect([
      NonEmptyStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'During a previous call, if there are more than 100 items in the list, only the first 100 items are returned, along with a unique string called a <i>nextToken</i>. To get the next batch of items in the list, call this operation again, adding the next token to the call. To get all of the items in the list, keep calling this operation with each subsequent next token that is returned, until no more next tokens are returned.',
        ),
      ),
    ]),
  }),
)

export type ListProjectsInput = v.InferOutput<typeof ListProjectsInputSchema>

export const ListReportGroupsOutputSchema = v.partial(
  v.object({
    nextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          ' During a previous call, the maximum number of items that can be returned is the value specified in <code>maxResults</code>. If there more items in the list, then a unique string called a <i>nextToken</i> is returned. To get the next batch of items in the list, call this operation again, adding the next token to the call. To get all of the items in the list, keep calling this operation with each subsequent next token that is returned, until no more next tokens are returned. ',
        ),
      ),
    ]),
    reportGroups: v.intersect([
      ReportGroupArnsSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The list of ARNs for the report groups in the current Amazon Web Services account. ',
        ),
      ),
    ]),
  }),
)

export type ListReportGroupsOutput = v.InferOutput<typeof ListReportGroupsOutputSchema>

export const ReportGroupSortByTypeSchema = v.picklist([
  'NAME',
  'CREATED_TIME',
  'LAST_MODIFIED_TIME',
])

export type ReportGroupSortByType = v.InferOutput<typeof ReportGroupSortByTypeSchema>

export const ListReportGroupsInputSchema = v.partial(
  v.object({
    sortOrder: v.intersect([
      SortOrderTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          ' Used to specify the order to sort the list of returned report groups. Valid values are <code>ASCENDING</code> and <code>DESCENDING</code>. ',
        ),
      ),
    ]),
    sortBy: v.intersect([
      ReportGroupSortByTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p> The criterion to be used to list build report groups. Valid values include: </p> <ul> <li> <p> <code>CREATED_TIME</code>: List based on when each report group was created.</p> </li> <li> <p> <code>LAST_MODIFIED_TIME</code>: List based on when each report group was last changed.</p> </li> <li> <p> <code>NAME</code>: List based on each report group's name.</p> </li> </ul>",
        ),
      ),
    ]),
    nextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          ' During a previous call, the maximum number of items that can be returned is the value specified in <code>maxResults</code>. If there more items in the list, then a unique string called a <i>nextToken</i> is returned. To get the next batch of items in the list, call this operation again, adding the next token to the call. To get all of the items in the list, keep calling this operation with each subsequent next token that is returned, until no more next tokens are returned. ',
        ),
      ),
    ]),
    maxResults: v.intersect([
      PageSizeSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The maximum number of paginated report groups returned per response. Use <code>nextToken</code> to iterate pages in the list of returned <code>ReportGroup</code> objects. The default value is 100. ',
        ),
      ),
    ]),
  }),
)

export type ListReportGroupsInput = v.InferOutput<typeof ListReportGroupsInputSchema>

export const ListReportsOutputSchema = v.partial(
  v.object({
    nextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          ' During a previous call, the maximum number of items that can be returned is the value specified in <code>maxResults</code>. If there more items in the list, then a unique string called a <i>nextToken</i> is returned. To get the next batch of items in the list, call this operation again, adding the next token to the call. To get all of the items in the list, keep calling this operation with each subsequent next token that is returned, until no more next tokens are returned. ',
        ),
      ),
    ]),
    reports: v.intersect([
      ReportArnsSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The list of returned ARNs for the reports in the current Amazon Web Services account. ',
        ),
      ),
    ]),
  }),
)

export type ListReportsOutput = v.InferOutput<typeof ListReportsOutputSchema>

export const ReportFilterSchema = v.pipe(
  v.partial(
    v.object({
      status: v.intersect([
        ReportStatusTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The status used to filter reports. You can filter using one status only. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    ' A filter used to return reports with the status specified by the input <code>status</code> parameter. ',
  ),
)

export type ReportFilter = v.InferOutput<typeof ReportFilterSchema>

export const ListReportsInputSchema = v.partial(
  v.object({
    sortOrder: v.intersect([
      SortOrderTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p> Specifies the sort order for the list of returned reports. Valid values are: </p> <ul> <li> <p> <code>ASCENDING</code>: return reports in chronological order based on their creation date. </p> </li> <li> <p> <code>DESCENDING</code>: return reports in the reverse chronological order based on their creation date. </p> </li> </ul>',
        ),
      ),
    ]),
    nextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          ' During a previous call, the maximum number of items that can be returned is the value specified in <code>maxResults</code>. If there more items in the list, then a unique string called a <i>nextToken</i> is returned. To get the next batch of items in the list, call this operation again, adding the next token to the call. To get all of the items in the list, keep calling this operation with each subsequent next token that is returned, until no more next tokens are returned. ',
        ),
      ),
    ]),
    maxResults: v.intersect([
      PageSizeSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The maximum number of paginated reports returned per response. Use <code>nextToken</code> to iterate pages in the list of returned <code>Report</code> objects. The default value is 100. ',
        ),
      ),
    ]),
    filter: v.intersect([
      ReportFilterSchema,
      v.pipe(
        v.any(),
        v.description(' A <code>ReportFilter</code> object used to filter the returned reports. '),
      ),
    ]),
  }),
)

export type ListReportsInput = v.InferOutput<typeof ListReportsInputSchema>

export const ListReportsForReportGroupOutputSchema = v.partial(
  v.object({
    nextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          ' During a previous call, the maximum number of items that can be returned is the value specified in <code>maxResults</code>. If there more items in the list, then a unique string called a <i>nextToken</i> is returned. To get the next batch of items in the list, call this operation again, adding the next token to the call. To get all of the items in the list, keep calling this operation with each subsequent next token that is returned, until no more next tokens are returned. ',
        ),
      ),
    ]),
    reports: v.intersect([
      ReportArnsSchema,
      v.pipe(v.any(), v.description(' The list of report ARNs. ')),
    ]),
  }),
)

export type ListReportsForReportGroupOutput = v.InferOutput<
  typeof ListReportsForReportGroupOutputSchema
>

export const ListReportsForReportGroupInputSchema = v.object({
  reportGroupArn: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(' The ARN of the report group for which you want to return report ARNs. '),
    ),
  ]),
  nextToken: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          ' During a previous call, the maximum number of items that can be returned is the value specified in <code>maxResults</code>. If there more items in the list, then a unique string called a <i>nextToken</i> is returned. To get the next batch of items in the list, call this operation again, adding the next token to the call. To get all of the items in the list, keep calling this operation with each subsequent next token that is returned, until no more next tokens are returned. ',
        ),
      ),
    ]),
  ),
  sortOrder: v.optional(
    v.intersect([
      SortOrderTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          ' Use to specify whether the results are returned in ascending or descending order. ',
        ),
      ),
    ]),
  ),
  maxResults: v.optional(
    v.intersect([
      PageSizeSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The maximum number of paginated reports in this report group returned per response. Use <code>nextToken</code> to iterate pages in the list of returned <code>Report</code> objects. The default value is 100. ',
        ),
      ),
    ]),
  ),
  filter: v.optional(
    v.intersect([
      ReportFilterSchema,
      v.pipe(
        v.any(),
        v.description(' A <code>ReportFilter</code> object used to filter the returned reports. '),
      ),
    ]),
  ),
})

export type ListReportsForReportGroupInput = v.InferOutput<
  typeof ListReportsForReportGroupInputSchema
>

export const ProjectArnsSchema = v.pipe(
  v.array(NonEmptyStringSchema),
  v.minLength(1),
  v.maxLength(100),
)

export type ProjectArns = v.InferOutput<typeof ProjectArnsSchema>

export const ListSharedProjectsOutputSchema = v.partial(
  v.object({
    nextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          ' During a previous call, the maximum number of items that can be returned is the value specified in <code>maxResults</code>. If there more items in the list, then a unique string called a <i>nextToken</i> is returned. To get the next batch of items in the list, call this operation again, adding the next token to the call. To get all of the items in the list, keep calling this operation with each subsequent next token that is returned, until no more next tokens are returned. ',
        ),
      ),
    ]),
    projects: v.intersect([
      ProjectArnsSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The list of ARNs for the build projects shared with the current Amazon Web Services account or user. ',
        ),
      ),
    ]),
  }),
)

export type ListSharedProjectsOutput = v.InferOutput<typeof ListSharedProjectsOutputSchema>

export const SharedResourceSortByTypeSchema = v.picklist(['ARN', 'MODIFIED_TIME'])

export type SharedResourceSortByType = v.InferOutput<typeof SharedResourceSortByTypeSchema>

export const ListSharedProjectsInputSchema = v.partial(
  v.object({
    sortBy: v.intersect([
      SharedResourceSortByTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p> The criterion to be used to list build projects shared with the current Amazon Web Services account or user. Valid values include: </p> <ul> <li> <p> <code>ARN</code>: List based on the ARN. </p> </li> <li> <p> <code>MODIFIED_TIME</code>: List based on when information about the shared project was last changed. </p> </li> </ul>',
        ),
      ),
    ]),
    sortOrder: v.intersect([
      SortOrderTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The order in which to list shared build projects. Valid values include:</p> <ul> <li> <p> <code>ASCENDING</code>: List in ascending order.</p> </li> <li> <p> <code>DESCENDING</code>: List in descending order.</p> </li> </ul>',
        ),
      ),
    ]),
    maxResults: v.intersect([
      PageSizeSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The maximum number of paginated shared build projects returned per response. Use <code>nextToken</code> to iterate pages in the list of returned <code>Project</code> objects. The default value is 100. ',
        ),
      ),
    ]),
    nextToken: v.intersect([
      NonEmptyStringSchema,
      v.pipe(
        v.any(),
        v.description(
          ' During a previous call, the maximum number of items that can be returned is the value specified in <code>maxResults</code>. If there more items in the list, then a unique string called a <i>nextToken</i> is returned. To get the next batch of items in the list, call this operation again, adding the next token to the call. To get all of the items in the list, keep calling this operation with each subsequent next token that is returned, until no more next tokens are returned. ',
        ),
      ),
    ]),
  }),
)

export type ListSharedProjectsInput = v.InferOutput<typeof ListSharedProjectsInputSchema>

export const ListSharedReportGroupsOutputSchema = v.partial(
  v.object({
    nextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          ' During a previous call, the maximum number of items that can be returned is the value specified in <code>maxResults</code>. If there more items in the list, then a unique string called a <i>nextToken</i> is returned. To get the next batch of items in the list, call this operation again, adding the next token to the call. To get all of the items in the list, keep calling this operation with each subsequent next token that is returned, until no more next tokens are returned. ',
        ),
      ),
    ]),
    reportGroups: v.intersect([
      ReportGroupArnsSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The list of ARNs for the report groups shared with the current Amazon Web Services account or user. ',
        ),
      ),
    ]),
  }),
)

export type ListSharedReportGroupsOutput = v.InferOutput<typeof ListSharedReportGroupsOutputSchema>

export const ListSharedReportGroupsInputSchema = v.partial(
  v.object({
    sortOrder: v.intersect([
      SortOrderTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The order in which to list shared report groups. Valid values include:</p> <ul> <li> <p> <code>ASCENDING</code>: List in ascending order.</p> </li> <li> <p> <code>DESCENDING</code>: List in descending order.</p> </li> </ul>',
        ),
      ),
    ]),
    sortBy: v.intersect([
      SharedResourceSortByTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p> The criterion to be used to list report groups shared with the current Amazon Web Services account or user. Valid values include: </p> <ul> <li> <p> <code>ARN</code>: List based on the ARN. </p> </li> <li> <p> <code>MODIFIED_TIME</code>: List based on when information about the shared report group was last changed. </p> </li> </ul>',
        ),
      ),
    ]),
    nextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          ' During a previous call, the maximum number of items that can be returned is the value specified in <code>maxResults</code>. If there more items in the list, then a unique string called a <i>nextToken</i> is returned. To get the next batch of items in the list, call this operation again, adding the next token to the call. To get all of the items in the list, keep calling this operation with each subsequent next token that is returned, until no more next tokens are returned. ',
        ),
      ),
    ]),
    maxResults: v.intersect([
      PageSizeSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The maximum number of paginated shared report groups per response. Use <code>nextToken</code> to iterate pages in the list of returned <code>ReportGroup</code> objects. The default value is 100. ',
        ),
      ),
    ]),
  }),
)

export type ListSharedReportGroupsInput = v.InferOutput<typeof ListSharedReportGroupsInputSchema>

export const SourceCredentialsInfoSchema = v.pipe(
  v.partial(
    v.object({
      arn: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description(' The Amazon Resource Name (ARN) of the token. ')),
      ]),
      serverType: v.intersect([
        ServerTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The type of source provider. The valid options are GITHUB, GITHUB_ENTERPRISE, or BITBUCKET. ',
          ),
        ),
      ]),
      authType: v.intersect([
        AuthTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The type of authentication used by the credentials. Valid options are OAUTH, BASIC_AUTH, or PERSONAL_ACCESS_TOKEN. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    ' Information about the credentials for a GitHub, GitHub Enterprise, or Bitbucket repository. ',
  ),
)

export type SourceCredentialsInfo = v.InferOutput<typeof SourceCredentialsInfoSchema>

export const SourceCredentialsInfosSchema = v.array(SourceCredentialsInfoSchema)

export type SourceCredentialsInfos = v.InferOutput<typeof SourceCredentialsInfosSchema>

export const ListSourceCredentialsOutputSchema = v.partial(
  v.object({
    sourceCredentialsInfos: v.intersect([
      SourceCredentialsInfosSchema,
      v.pipe(
        v.any(),
        v.description(
          ' A list of <code>SourceCredentialsInfo</code> objects. Each <code>SourceCredentialsInfo</code> object includes the authentication type, token ARN, and type of source provider for one set of credentials. ',
        ),
      ),
    ]),
  }),
)

export type ListSourceCredentialsOutput = v.InferOutput<typeof ListSourceCredentialsOutputSchema>

export const ListSourceCredentialsInputSchema = v.partial(v.object({}))

export type ListSourceCredentialsInput = v.InferOutput<typeof ListSourceCredentialsInputSchema>

export const PutResourcePolicyOutputSchema = v.partial(
  v.object({
    resourceArn: v.intersect([
      NonEmptyStringSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The ARN of the <code>Project</code> or <code>ReportGroup</code> resource that is associated with a resource policy. ',
        ),
      ),
    ]),
  }),
)

export type PutResourcePolicyOutput = v.InferOutput<typeof PutResourcePolicyOutputSchema>

export const PutResourcePolicyInputSchema = v.object({
  policy: v.intersect([
    NonEmptyStringSchema,
    v.pipe(
      v.any(),
      v.description(
        ' A JSON-formatted resource policy. For more information, see <a href="https://docs.aws.amazon.com/codebuild/latest/userguide/project-sharing.html#project-sharing-share">Sharing a Project</a> and <a href="https://docs.aws.amazon.com/codebuild/latest/userguide/report-groups-sharing.html#report-groups-sharing-share">Sharing a Report Group</a> in the <i>CodeBuild User Guide</i>. ',
      ),
    ),
  ]),
  resourceArn: v.intersect([
    NonEmptyStringSchema,
    v.pipe(
      v.any(),
      v.description(
        ' The ARN of the <code>Project</code> or <code>ReportGroup</code> resource you want to associate with a resource policy. ',
      ),
    ),
  ]),
})

export type PutResourcePolicyInput = v.InferOutput<typeof PutResourcePolicyInputSchema>

export const RetryBuildOutputSchema = v.partial(v.object({ build: BuildSchema }))

export type RetryBuildOutput = v.InferOutput<typeof RetryBuildOutputSchema>

export const RetryBuildInputSchema = v.partial(
  v.object({
    id: v.intersect([
      NonEmptyStringSchema,
      v.pipe(v.any(), v.description('Specifies the identifier of the build to restart.')),
    ]),
  }),
)

export type RetryBuildInput = v.InferOutput<typeof RetryBuildInputSchema>

export const RetryBuildBatchOutputSchema = v.partial(v.object({ buildBatch: BuildBatchSchema }))

export type RetryBuildBatchOutput = v.InferOutput<typeof RetryBuildBatchOutputSchema>

export const RetryBuildBatchTypeSchema = v.picklist(['RETRY_ALL_BUILDS', 'RETRY_FAILED_BUILDS'])

export type RetryBuildBatchType = v.InferOutput<typeof RetryBuildBatchTypeSchema>

export const RetryBuildBatchInputSchema = v.partial(
  v.object({
    id: v.intersect([
      NonEmptyStringSchema,
      v.pipe(v.any(), v.description('Specifies the identifier of the batch build to restart.')),
    ]),
    retryType: v.intersect([
      RetryBuildBatchTypeSchema,
      v.pipe(v.any(), v.description('Specifies the type of retry to perform.')),
    ]),
  }),
)

export type RetryBuildBatchInput = v.InferOutput<typeof RetryBuildBatchInputSchema>

export const StartBuildOutputSchema = v.partial(
  v.object({
    build: v.intersect([
      BuildSchema,
      v.pipe(v.any(), v.description('Information about the build to be run.')),
    ]),
  }),
)

export type StartBuildOutput = v.InferOutput<typeof StartBuildOutputSchema>

export const StartBuildInputSchema = v.object({
  projectName: v.intersect([
    NonEmptyStringSchema,
    v.pipe(
      v.any(),
      v.description('The name of the CodeBuild build project to start running a build.'),
    ),
  ]),
  secondarySourcesOverride: v.optional(
    v.intersect([
      ProjectSourcesSchema,
      v.pipe(v.any(), v.description(' An array of <code>ProjectSource</code> objects. ')),
    ]),
  ),
  secondarySourcesVersionOverride: v.optional(
    v.intersect([
      ProjectSecondarySourceVersionsSchema,
      v.pipe(
        v.any(),
        v.description(
          " An array of <code>ProjectSourceVersion</code> objects that specify one or more versions of the project's secondary sources to be used for this build only. ",
        ),
      ),
    ]),
  ),
  sourceVersion: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The version of the build input to be built, for this build only. If not specified, the latest version is used. If specified, the contents depends on the source provider:</p> <dl> <dt>CodeCommit</dt> <dd> <p>The commit ID, branch, or Git tag to use.</p> </dd> <dt>GitHub</dt> <dd> <p>The commit ID, pull request ID, branch name, or tag name that corresponds to the version of the source code you want to build. If a pull request ID is specified, it must use the format <code>pr/pull-request-ID</code> (for example <code>pr/25</code>). If a branch name is specified, the branch's HEAD commit ID is used. If not specified, the default branch's HEAD commit ID is used.</p> </dd> <dt>Bitbucket</dt> <dd> <p>The commit ID, branch name, or tag name that corresponds to the version of the source code you want to build. If a branch name is specified, the branch's HEAD commit ID is used. If not specified, the default branch's HEAD commit ID is used.</p> </dd> <dt>Amazon S3</dt> <dd> <p>The version ID of the object that represents the build input ZIP file to use.</p> </dd> </dl> <p>If <code>sourceVersion</code> is specified at the project level, then this <code>sourceVersion</code> (at the build level) takes precedence. </p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/codebuild/latest/userguide/sample-source-version.html\">Source Version Sample with CodeBuild</a> in the <i>CodeBuild User Guide</i>. </p>",
        ),
      ),
    ]),
  ),
  artifactsOverride: v.optional(
    v.intersect([
      ProjectArtifactsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Build output artifact settings that override, for this build only, the latest ones already defined in the build project.',
        ),
      ),
    ]),
  ),
  secondaryArtifactsOverride: v.optional(
    v.intersect([
      ProjectArtifactsListSchema,
      v.pipe(v.any(), v.description(' An array of <code>ProjectArtifacts</code> objects. ')),
    ]),
  ),
  environmentVariablesOverride: v.optional(
    v.intersect([
      EnvironmentVariablesSchema,
      v.pipe(
        v.any(),
        v.description(
          'A set of environment variables that overrides, for this build only, the latest ones already defined in the build project.',
        ),
      ),
    ]),
  ),
  sourceTypeOverride: v.optional(
    v.intersect([
      SourceTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'A source input type, for this build, that overrides the source input defined in the build project.',
        ),
      ),
    ]),
  ),
  sourceLocationOverride: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A location that overrides, for this build, the source location for the one defined in the build project.',
        ),
      ),
    ]),
  ),
  sourceAuthOverride: v.optional(
    v.intersect([
      SourceAuthSchema,
      v.pipe(
        v.any(),
        v.description(
          "An authorization type for this build that overrides the one defined in the build project. This override applies only if the build project's source is BitBucket or GitHub.",
        ),
      ),
    ]),
  ),
  gitCloneDepthOverride: v.optional(
    v.intersect([
      GitCloneDepthSchema,
      v.pipe(
        v.any(),
        v.description(
          'The user-defined depth of history, with a minimum value of 0, that overrides, for this build only, any previous depth of history defined in the build project.',
        ),
      ),
    ]),
  ),
  gitSubmodulesConfigOverride: v.optional(
    v.intersect([
      GitSubmodulesConfigSchema,
      v.pipe(
        v.any(),
        v.description(
          ' Information about the Git submodules configuration for this build of an CodeBuild build project. ',
        ),
      ),
    ]),
  ),
  buildspecOverride: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A buildspec file declaration that overrides, for this build only, the latest one already defined in the build project.</p> <p> If this value is set, it can be either an inline buildspec definition, the path to an alternate buildspec file relative to the value of the built-in <code>CODEBUILD_SRC_DIR</code> environment variable, or the path to an S3 bucket. The bucket must be in the same Amazon Web Services Region as the build project. Specify the buildspec file using its ARN (for example, <code>arn:aws:s3:::my-codebuild-sample2/buildspec.yml</code>). If this value is not provided or is set to an empty string, the source code must contain a buildspec file in its root directory. For more information, see <a href="https://docs.aws.amazon.com/codebuild/latest/userguide/build-spec-ref.html#build-spec-ref-name-storage">Buildspec File Name and Storage Location</a>. </p>',
        ),
      ),
    ]),
  ),
  insecureSslOverride: v.optional(
    v.intersect([
      WrapperBooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          "Enable this flag to override the insecure SSL setting that is specified in the build project. The insecure SSL setting determines whether to ignore SSL warnings while connecting to the project source code. This override applies only if the build's source is GitHub Enterprise.",
        ),
      ),
    ]),
  ),
  reportBuildStatusOverride: v.optional(
    v.intersect([
      WrapperBooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p> Set to true to report to your source provider the status of a build\'s start and completion. If you use this option with a source provider other than GitHub, GitHub Enterprise, or Bitbucket, an <code>invalidInputException</code> is thrown. </p> <p>To be able to report the build status to the source provider, the user associated with the source provider must have write access to the repo. If the user does not have write access, the build status cannot be updated. For more information, see <a href="https://docs.aws.amazon.com/codebuild/latest/userguide/access-tokens.html">Source provider access</a> in the <i>CodeBuild User Guide</i>.</p> <note> <p> The status of a build triggered by a webhook is always reported to your source provider. </p> </note>',
        ),
      ),
    ]),
  ),
  buildStatusConfigOverride: v.optional(
    v.intersect([
      BuildStatusConfigSchema,
      v.pipe(
        v.any(),
        v.description(
          'Contains information that defines how the build project reports the build status to the source provider. This option is only used when the source provider is <code>GITHUB</code>, <code>GITHUB_ENTERPRISE</code>, or <code>BITBUCKET</code>.',
        ),
      ),
    ]),
  ),
  environmentTypeOverride: v.optional(
    v.intersect([
      EnvironmentTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'A container type for this build that overrides the one specified in the build project.',
        ),
      ),
    ]),
  ),
  imageOverride: v.optional(
    v.intersect([
      NonEmptyStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of an image for this build that overrides the one specified in the build project.',
        ),
      ),
    ]),
  ),
  computeTypeOverride: v.optional(
    v.intersect([
      ComputeTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of a compute type for this build that overrides the one specified in the build project.',
        ),
      ),
    ]),
  ),
  certificateOverride: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of a certificate for this build that overrides the one specified in the build project.',
        ),
      ),
    ]),
  ),
  cacheOverride: v.optional(
    v.intersect([
      ProjectCacheSchema,
      v.pipe(
        v.any(),
        v.description(
          'A ProjectCache object specified for this build that overrides the one defined in the build project.',
        ),
      ),
    ]),
  ),
  serviceRoleOverride: v.optional(
    v.intersect([
      NonEmptyStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of a service role for this build that overrides the one specified in the build project.',
        ),
      ),
    ]),
  ),
  privilegedModeOverride: v.optional(
    v.intersect([
      WrapperBooleanSchema,
      v.pipe(
        v.any(),
        v.description('Enable this flag to override privileged mode in the build project.'),
      ),
    ]),
  ),
  timeoutInMinutesOverride: v.optional(
    v.intersect([
      TimeOutSchema,
      v.pipe(
        v.any(),
        v.description(
          'The number of build timeout minutes, from 5 to 480 (8 hours), that overrides, for this build only, the latest setting already defined in the build project.',
        ),
      ),
    ]),
  ),
  queuedTimeoutInMinutesOverride: v.optional(
    v.intersect([
      TimeOutSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The number of minutes a build is allowed to be queued before it times out. ',
        ),
      ),
    ]),
  ),
  encryptionKeyOverride: v.optional(
    v.intersect([
      NonEmptyStringSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The Key Management Service customer master key (CMK) that overrides the one specified in the build project. The CMK key encrypts the build output artifacts.</p> <note> <p> You can use a cross-account KMS key to encrypt the build output artifacts if your service role has permission to that key. </p> </note> <p>You can specify either the Amazon Resource Name (ARN) of the CMK or, if available, the CMK's alias (using the format <code>alias/&lt;alias-name&gt;</code>).</p>",
        ),
      ),
    ]),
  ),
  logsConfigOverride: v.optional(
    v.intersect([
      LogsConfigSchema,
      v.pipe(
        v.any(),
        v.description(
          ' Log settings for this build that override the log settings defined in the build project. ',
        ),
      ),
    ]),
  ),
  registryCredentialOverride: v.optional(
    v.intersect([
      RegistryCredentialSchema,
      v.pipe(v.any(), v.description(' The credentials for access to a private registry. ')),
    ]),
  ),
  imagePullCredentialsTypeOverride: v.optional(
    v.intersect([
      ImagePullCredentialsTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The type of credentials CodeBuild uses to pull images in your build. There are two valid values: </p> <dl> <dt>CODEBUILD</dt> <dd> <p>Specifies that CodeBuild uses its own credentials. This requires that you modify your ECR repository policy to trust CodeBuild's service principal.</p> </dd> <dt>SERVICE_ROLE</dt> <dd> <p>Specifies that CodeBuild uses your build project's service role. </p> </dd> </dl> <p>When using a cross-account or private registry image, you must use <code>SERVICE_ROLE</code> credentials. When using an CodeBuild curated image, you must use <code>CODEBUILD</code> credentials. </p>",
        ),
      ),
    ]),
  ),
  debugSessionEnabled: v.optional(
    v.intersect([
      WrapperBooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies if session debugging is enabled for this build. For more information, see <a href="https://docs.aws.amazon.com/codebuild/latest/userguide/session-manager.html">Viewing a running build in Session Manager</a>.',
        ),
      ),
    ]),
  ),
})

export type StartBuildInput = v.InferOutput<typeof StartBuildInputSchema>

export const StartBuildBatchOutputSchema = v.partial(
  v.object({
    buildBatch: v.intersect([
      BuildBatchSchema,
      v.pipe(
        v.any(),
        v.description(
          'A <code>BuildBatch</code> object that contains information about the batch build.',
        ),
      ),
    ]),
  }),
)

export type StartBuildBatchOutput = v.InferOutput<typeof StartBuildBatchOutputSchema>

export const StartBuildBatchInputSchema = v.object({
  projectName: v.intersect([
    NonEmptyStringSchema,
    v.pipe(v.any(), v.description('The name of the project.')),
  ]),
  secondarySourcesOverride: v.optional(
    v.intersect([
      ProjectSourcesSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of <code>ProjectSource</code> objects that override the secondary sources defined in the batch build project.',
        ),
      ),
    ]),
  ),
  secondarySourcesVersionOverride: v.optional(
    v.intersect([
      ProjectSecondarySourceVersionsSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of <code>ProjectSourceVersion</code> objects that override the secondary source versions in the batch build project.',
        ),
      ),
    ]),
  ),
  sourceVersion: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The version of the batch build input to be built, for this build only. If not specified, the latest version is used. If specified, the contents depends on the source provider:</p> <dl> <dt>CodeCommit</dt> <dd> <p>The commit ID, branch, or Git tag to use.</p> </dd> <dt>GitHub</dt> <dd> <p>The commit ID, pull request ID, branch name, or tag name that corresponds to the version of the source code you want to build. If a pull request ID is specified, it must use the format <code>pr/pull-request-ID</code> (for example <code>pr/25</code>). If a branch name is specified, the branch's HEAD commit ID is used. If not specified, the default branch's HEAD commit ID is used.</p> </dd> <dt>Bitbucket</dt> <dd> <p>The commit ID, branch name, or tag name that corresponds to the version of the source code you want to build. If a branch name is specified, the branch's HEAD commit ID is used. If not specified, the default branch's HEAD commit ID is used.</p> </dd> <dt>Amazon S3</dt> <dd> <p>The version ID of the object that represents the build input ZIP file to use.</p> </dd> </dl> <p>If <code>sourceVersion</code> is specified at the project level, then this <code>sourceVersion</code> (at the build level) takes precedence. </p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/codebuild/latest/userguide/sample-source-version.html\">Source Version Sample with CodeBuild</a> in the <i>CodeBuild User Guide</i>. </p>",
        ),
      ),
    ]),
  ),
  artifactsOverride: v.optional(
    v.intersect([
      ProjectArtifactsSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of <code>ProjectArtifacts</code> objects that contains information about the build output artifact overrides for the build project.',
        ),
      ),
    ]),
  ),
  secondaryArtifactsOverride: v.optional(
    v.intersect([
      ProjectArtifactsListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of <code>ProjectArtifacts</code> objects that override the secondary artifacts defined in the batch build project.',
        ),
      ),
    ]),
  ),
  environmentVariablesOverride: v.optional(
    v.intersect([
      EnvironmentVariablesSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of <code>EnvironmentVariable</code> objects that override, or add to, the environment variables defined in the batch build project.',
        ),
      ),
    ]),
  ),
  sourceTypeOverride: v.optional(
    v.intersect([
      SourceTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The source input type that overrides the source input defined in the batch build project.',
        ),
      ),
    ]),
  ),
  sourceLocationOverride: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A location that overrides, for this batch build, the source location defined in the batch build project.',
        ),
      ),
    ]),
  ),
  sourceAuthOverride: v.optional(
    v.intersect([
      SourceAuthSchema,
      v.pipe(
        v.any(),
        v.description(
          "A <code>SourceAuth</code> object that overrides the one defined in the batch build project. This override applies only if the build project's source is BitBucket or GitHub.",
        ),
      ),
    ]),
  ),
  gitCloneDepthOverride: v.optional(
    v.intersect([
      GitCloneDepthSchema,
      v.pipe(
        v.any(),
        v.description(
          'The user-defined depth of history, with a minimum value of 0, that overrides, for this batch build only, any previous depth of history defined in the batch build project.',
        ),
      ),
    ]),
  ),
  gitSubmodulesConfigOverride: v.optional(
    v.intersect([
      GitSubmodulesConfigSchema,
      v.pipe(
        v.any(),
        v.description(
          'A <code>GitSubmodulesConfig</code> object that overrides the Git submodules configuration for this batch build.',
        ),
      ),
    ]),
  ),
  buildspecOverride: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A buildspec file declaration that overrides, for this build only, the latest one already defined in the build project.</p> <p>If this value is set, it can be either an inline buildspec definition, the path to an alternate buildspec file relative to the value of the built-in <code>CODEBUILD_SRC_DIR</code> environment variable, or the path to an S3 bucket. The bucket must be in the same Amazon Web Services Region as the build project. Specify the buildspec file using its ARN (for example, <code>arn:aws:s3:::my-codebuild-sample2/buildspec.yml</code>). If this value is not provided or is set to an empty string, the source code must contain a buildspec file in its root directory. For more information, see <a href="https://docs.aws.amazon.com/codebuild/latest/userguide/build-spec-ref.html#build-spec-ref-name-storage">Buildspec File Name and Storage Location</a>. </p>',
        ),
      ),
    ]),
  ),
  insecureSslOverride: v.optional(
    v.intersect([
      WrapperBooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          "Enable this flag to override the insecure SSL setting that is specified in the batch build project. The insecure SSL setting determines whether to ignore SSL warnings while connecting to the project source code. This override applies only if the build's source is GitHub Enterprise.",
        ),
      ),
    ]),
  ),
  reportBuildBatchStatusOverride: v.optional(
    v.intersect([
      WrapperBooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>Set to <code>true</code> to report to your source provider the status of a batch build's start and completion. If you use this option with a source provider other than GitHub, GitHub Enterprise, or Bitbucket, an <code>invalidInputException</code> is thrown. </p> <note> <p>The status of a build triggered by a webhook is always reported to your source provider. </p> </note>",
        ),
      ),
    ]),
  ),
  environmentTypeOverride: v.optional(
    v.intersect([
      EnvironmentTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'A container type for this batch build that overrides the one specified in the batch build project.',
        ),
      ),
    ]),
  ),
  imageOverride: v.optional(
    v.intersect([
      NonEmptyStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of an image for this batch build that overrides the one specified in the batch build project.',
        ),
      ),
    ]),
  ),
  computeTypeOverride: v.optional(
    v.intersect([
      ComputeTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of a compute type for this batch build that overrides the one specified in the batch build project.',
        ),
      ),
    ]),
  ),
  certificateOverride: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of a certificate for this batch build that overrides the one specified in the batch build project.',
        ),
      ),
    ]),
  ),
  cacheOverride: v.optional(
    v.intersect([
      ProjectCacheSchema,
      v.pipe(
        v.any(),
        v.description('A <code>ProjectCache</code> object that specifies cache overrides.'),
      ),
    ]),
  ),
  serviceRoleOverride: v.optional(
    v.intersect([
      NonEmptyStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of a service role for this batch build that overrides the one specified in the batch build project.',
        ),
      ),
    ]),
  ),
  privilegedModeOverride: v.optional(
    v.intersect([
      WrapperBooleanSchema,
      v.pipe(
        v.any(),
        v.description('Enable this flag to override privileged mode in the batch build project.'),
      ),
    ]),
  ),
  buildTimeoutInMinutesOverride: v.optional(
    v.intersect([
      TimeOutSchema,
      v.pipe(
        v.any(),
        v.description('Overrides the build timeout specified in the batch build project.'),
      ),
    ]),
  ),
  queuedTimeoutInMinutesOverride: v.optional(
    v.intersect([
      TimeOutSchema,
      v.pipe(
        v.any(),
        v.description(
          'The number of minutes a batch build is allowed to be queued before it times out.',
        ),
      ),
    ]),
  ),
  encryptionKeyOverride: v.optional(
    v.intersect([
      NonEmptyStringSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The Key Management Service customer master key (CMK) that overrides the one specified in the batch build project. The CMK key encrypts the build output artifacts.</p> <note> <p>You can use a cross-account KMS key to encrypt the build output artifacts if your service role has permission to that key. </p> </note> <p>You can specify either the Amazon Resource Name (ARN) of the CMK or, if available, the CMK's alias (using the format <code>alias/&lt;alias-name&gt;</code>).</p>",
        ),
      ),
    ]),
  ),
  logsConfigOverride: v.optional(
    v.intersect([
      LogsConfigSchema,
      v.pipe(
        v.any(),
        v.description(
          'A <code>LogsConfig</code> object that override the log settings defined in the batch build project.',
        ),
      ),
    ]),
  ),
  registryCredentialOverride: v.optional(
    v.intersect([
      RegistryCredentialSchema,
      v.pipe(
        v.any(),
        v.description(
          'A <code>RegistryCredential</code> object that overrides credentials for access to a private registry.',
        ),
      ),
    ]),
  ),
  imagePullCredentialsTypeOverride: v.optional(
    v.intersect([
      ImagePullCredentialsTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The type of credentials CodeBuild uses to pull images in your batch build. There are two valid values: </p> <dl> <dt>CODEBUILD</dt> <dd> <p>Specifies that CodeBuild uses its own credentials. This requires that you modify your ECR repository policy to trust CodeBuild's service principal.</p> </dd> <dt>SERVICE_ROLE</dt> <dd> <p>Specifies that CodeBuild uses your build project's service role. </p> </dd> </dl> <p>When using a cross-account or private registry image, you must use <code>SERVICE_ROLE</code> credentials. When using an CodeBuild curated image, you must use <code>CODEBUILD</code> credentials. </p>",
        ),
      ),
    ]),
  ),
  buildBatchConfigOverride: v.optional(
    v.intersect([
      ProjectBuildBatchConfigSchema,
      v.pipe(
        v.any(),
        v.description(
          'A <code>BuildBatchConfigOverride</code> object that contains batch build configuration overrides.',
        ),
      ),
    ]),
  ),
  debugSessionEnabled: v.optional(
    v.intersect([
      WrapperBooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies if session debugging is enabled for this batch build. For more information, see <a href="https://docs.aws.amazon.com/codebuild/latest/userguide/session-manager.html">Viewing a running build in Session Manager</a>. Batch session debugging is not supported for matrix batch builds.',
        ),
      ),
    ]),
  ),
})

export type StartBuildBatchInput = v.InferOutput<typeof StartBuildBatchInputSchema>

export const StopBuildOutputSchema = v.partial(
  v.object({
    build: v.intersect([
      BuildSchema,
      v.pipe(v.any(), v.description('Information about the build.')),
    ]),
  }),
)

export type StopBuildOutput = v.InferOutput<typeof StopBuildOutputSchema>

export const StopBuildInputSchema = v.object({
  id: v.intersect([NonEmptyStringSchema, v.pipe(v.any(), v.description('The ID of the build.'))]),
})

export type StopBuildInput = v.InferOutput<typeof StopBuildInputSchema>

export const StopBuildBatchOutputSchema = v.partial(v.object({ buildBatch: BuildBatchSchema }))

export type StopBuildBatchOutput = v.InferOutput<typeof StopBuildBatchOutputSchema>

export const StopBuildBatchInputSchema = v.object({
  id: v.intersect([
    NonEmptyStringSchema,
    v.pipe(v.any(), v.description('The identifier of the batch build to stop.')),
  ]),
})

export type StopBuildBatchInput = v.InferOutput<typeof StopBuildBatchInputSchema>

export const UpdateProjectOutputSchema = v.partial(
  v.object({
    project: v.intersect([
      ProjectSchema,
      v.pipe(v.any(), v.description('Information about the build project that was changed.')),
    ]),
  }),
)

export type UpdateProjectOutput = v.InferOutput<typeof UpdateProjectOutputSchema>

export const UpdateProjectInputSchema = v.object({
  name: v.intersect([
    NonEmptyStringSchema,
    v.pipe(
      v.any(),
      v.description(
        "<p>The name of the build project.</p> <note> <p>You cannot change a build project's name.</p> </note>",
      ),
    ),
  ]),
  description: v.optional(
    v.intersect([
      ProjectDescriptionSchema,
      v.pipe(v.any(), v.description('A new or replacement description of the build project.')),
    ]),
  ),
  source: v.optional(
    v.intersect([
      ProjectSourceSchema,
      v.pipe(
        v.any(),
        v.description(
          'Information to be changed about the build input source code for the build project.',
        ),
      ),
    ]),
  ),
  secondarySources: v.optional(
    v.intersect([
      ProjectSourcesSchema,
      v.pipe(v.any(), v.description(' An array of <code>ProjectSource</code> objects. ')),
    ]),
  ),
  sourceVersion: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p> A version of the build input to be built for this project. If not specified, the latest version is used. If specified, it must be one of: </p> <ul> <li> <p>For CodeCommit: the commit ID, branch, or Git tag to use.</p> </li> <li> <p>For GitHub: the commit ID, pull request ID, branch name, or tag name that corresponds to the version of the source code you want to build. If a pull request ID is specified, it must use the format <code>pr/pull-request-ID</code> (for example <code>pr/25</code>). If a branch name is specified, the branch's HEAD commit ID is used. If not specified, the default branch's HEAD commit ID is used.</p> </li> <li> <p>For Bitbucket: the commit ID, branch name, or tag name that corresponds to the version of the source code you want to build. If a branch name is specified, the branch's HEAD commit ID is used. If not specified, the default branch's HEAD commit ID is used.</p> </li> <li> <p>For Amazon S3: the version ID of the object that represents the build input ZIP file to use.</p> </li> </ul> <p> If <code>sourceVersion</code> is specified at the build level, then that version takes precedence over this <code>sourceVersion</code> (at the project level). </p> <p> For more information, see <a href=\"https://docs.aws.amazon.com/codebuild/latest/userguide/sample-source-version.html\">Source Version Sample with CodeBuild</a> in the <i>CodeBuild User Guide</i>. </p>",
        ),
      ),
    ]),
  ),
  secondarySourceVersions: v.optional(
    v.intersect([
      ProjectSecondarySourceVersionsSchema,
      v.pipe(
        v.any(),
        v.description(
          ' An array of <code>ProjectSourceVersion</code> objects. If <code>secondarySourceVersions</code> is specified at the build level, then they take over these <code>secondarySourceVersions</code> (at the project level). ',
        ),
      ),
    ]),
  ),
  artifacts: v.optional(
    v.intersect([
      ProjectArtifactsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Information to be changed about the build output artifacts for the build project.',
        ),
      ),
    ]),
  ),
  secondaryArtifacts: v.optional(
    v.intersect([
      ProjectArtifactsListSchema,
      v.pipe(v.any(), v.description(' An array of <code>ProjectArtifact</code> objects. ')),
    ]),
  ),
  cache: v.optional(
    v.intersect([
      ProjectCacheSchema,
      v.pipe(
        v.any(),
        v.description(
          'Stores recently used information so that it can be quickly accessed at a later time.',
        ),
      ),
    ]),
  ),
  environment: v.optional(
    v.intersect([
      ProjectEnvironmentSchema,
      v.pipe(
        v.any(),
        v.description(
          'Information to be changed about the build environment for the build project.',
        ),
      ),
    ]),
  ),
  serviceRole: v.optional(
    v.intersect([
      NonEmptyStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The replacement ARN of the IAM role that enables CodeBuild to interact with dependent Amazon Web Services services on behalf of the Amazon Web Services account.',
        ),
      ),
    ]),
  ),
  timeoutInMinutes: v.optional(
    v.intersect([
      TimeOutSchema,
      v.pipe(
        v.any(),
        v.description(
          'The replacement value in minutes, from 5 to 480 (8 hours), for CodeBuild to wait before timing out any related build that did not get marked as completed.',
        ),
      ),
    ]),
  ),
  queuedTimeoutInMinutes: v.optional(
    v.intersect([
      TimeOutSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The number of minutes a build is allowed to be queued before it times out. ',
        ),
      ),
    ]),
  ),
  encryptionKey: v.optional(
    v.intersect([
      NonEmptyStringSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The Key Management Service customer master key (CMK) to be used for encrypting the build output artifacts.</p> <note> <p> You can use a cross-account KMS key to encrypt the build output artifacts if your service role has permission to that key. </p> </note> <p>You can specify either the Amazon Resource Name (ARN) of the CMK or, if available, the CMK's alias (using the format <code>alias/&lt;alias-name&gt;</code>). </p>",
        ),
      ),
    ]),
  ),
  tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>An updated list of tag key and value pairs associated with this build project.</p> <p>These tags are available for use by Amazon Web Services services that support CodeBuild build project tags.</p>',
        ),
      ),
    ]),
  ),
  vpcConfig: v.optional(
    v.intersect([
      VpcConfigSchema,
      v.pipe(
        v.any(),
        v.description('VpcConfig enables CodeBuild to access resources in an Amazon VPC.'),
      ),
    ]),
  ),
  badgeEnabled: v.optional(
    v.intersect([
      WrapperBooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          "Set this to true to generate a publicly accessible URL for your project's build badge.",
        ),
      ),
    ]),
  ),
  logsConfig: v.optional(
    v.intersect([
      LogsConfigSchema,
      v.pipe(
        v.any(),
        v.description(
          ' Information about logs for the build project. A project can create logs in CloudWatch Logs, logs in an S3 bucket, or both. ',
        ),
      ),
    ]),
  ),
  fileSystemLocations: v.optional(
    v.intersect([
      ProjectFileSystemLocationsSchema,
      v.pipe(
        v.any(),
        v.description(
          ' An array of <code>ProjectFileSystemLocation</code> objects for a CodeBuild build project. A <code>ProjectFileSystemLocation</code> object specifies the <code>identifier</code>, <code>location</code>, <code>mountOptions</code>, <code>mountPoint</code>, and <code>type</code> of a file system created using Amazon Elastic File System. ',
        ),
      ),
    ]),
  ),
  buildBatchConfig: v.optional(ProjectBuildBatchConfigSchema),
  concurrentBuildLimit: v.optional(
    v.intersect([
      WrapperIntSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The maximum number of concurrent builds that are allowed for this project.</p> <p>New builds are only started if the current number of builds is less than or equal to this limit. If the current build count meets this limit, new builds are throttled and are not run.</p> <p>To remove this limit, set this value to -1.</p>',
        ),
      ),
    ]),
  ),
})

export type UpdateProjectInput = v.InferOutput<typeof UpdateProjectInputSchema>

export const UpdateProjectVisibilityOutputSchema = v.partial(
  v.object({
    projectArn: v.intersect([
      NonEmptyStringSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the build project.')),
    ]),
    publicProjectAlias: v.intersect([
      NonEmptyStringSchema,
      v.pipe(
        v.any(),
        v.description('Contains the project identifier used with the public build APIs. '),
      ),
    ]),
    projectVisibility: ProjectVisibilityTypeSchema,
  }),
)

export type UpdateProjectVisibilityOutput = v.InferOutput<
  typeof UpdateProjectVisibilityOutputSchema
>

export const UpdateProjectVisibilityInputSchema = v.object({
  projectArn: v.intersect([
    NonEmptyStringSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the build project.')),
  ]),
  projectVisibility: ProjectVisibilityTypeSchema,
  resourceAccessRole: v.optional(
    v.intersect([
      NonEmptyStringSchema,
      v.pipe(
        v.any(),
        v.description(
          "The ARN of the IAM role that enables CodeBuild to access the CloudWatch Logs and Amazon S3 artifacts for the project's builds.",
        ),
      ),
    ]),
  ),
})

export type UpdateProjectVisibilityInput = v.InferOutput<typeof UpdateProjectVisibilityInputSchema>

export const UpdateReportGroupOutputSchema = v.partial(
  v.object({
    reportGroup: v.intersect([
      ReportGroupSchema,
      v.pipe(v.any(), v.description(' Information about the updated report group. ')),
    ]),
  }),
)

export type UpdateReportGroupOutput = v.InferOutput<typeof UpdateReportGroupOutputSchema>

export const UpdateReportGroupInputSchema = v.object({
  arn: v.intersect([
    NonEmptyStringSchema,
    v.pipe(v.any(), v.description(' The ARN of the report group to update. ')),
  ]),
  exportConfig: v.optional(
    v.intersect([
      ReportExportConfigSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p> Used to specify an updated export type. Valid values are: </p> <ul> <li> <p> <code>S3</code>: The report results are exported to an S3 bucket. </p> </li> <li> <p> <code>NO_EXPORT</code>: The report results are not exported. </p> </li> </ul>',
        ),
      ),
    ]),
  ),
  tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p> An updated list of tag key and value pairs associated with this report group. </p> <p>These tags are available for use by Amazon Web Services services that support CodeBuild report group tags.</p>',
        ),
      ),
    ]),
  ),
})

export type UpdateReportGroupInput = v.InferOutput<typeof UpdateReportGroupInputSchema>

export const UpdateWebhookOutputSchema = v.partial(
  v.object({
    webhook: v.intersect([
      WebhookSchema,
      v.pipe(
        v.any(),
        v.description(
          " Information about a repository's webhook that is associated with a project in CodeBuild. ",
        ),
      ),
    ]),
  }),
)

export type UpdateWebhookOutput = v.InferOutput<typeof UpdateWebhookOutputSchema>

export const UpdateWebhookInputSchema = v.object({
  projectName: v.intersect([
    ProjectNameSchema,
    v.pipe(v.any(), v.description('The name of the CodeBuild project.')),
  ]),
  branchFilter: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A regular expression used to determine which repository branches are built when a webhook is triggered. If the name of a branch matches the regular expression, then it is built. If <code>branchFilter</code> is empty, then all branches are built.</p> <note> <p> It is recommended that you use <code>filterGroups</code> instead of <code>branchFilter</code>. </p> </note>',
        ),
      ),
    ]),
  ),
  rotateSecret: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          " A boolean value that specifies whether the associated GitHub repository's secret token should be updated. If you use Bitbucket for your repository, <code>rotateSecret</code> is ignored. ",
        ),
      ),
    ]),
  ),
  filterGroups: v.optional(
    v.intersect([
      FilterGroupsSchema,
      v.pipe(
        v.any(),
        v.description(
          ' An array of arrays of <code>WebhookFilter</code> objects used to determine if a webhook event can trigger a build. A filter group must contain at least one <code>EVENT</code> <code>WebhookFilter</code>. ',
        ),
      ),
    ]),
  ),
  buildType: v.optional(
    v.intersect([
      WebhookBuildTypeSchema,
      v.pipe(v.any(), v.description('Specifies the type of build this webhook will trigger.')),
    ]),
  ),
})

export type UpdateWebhookInput = v.InferOutput<typeof UpdateWebhookInputSchema>

export const XAmzContentSha256ParamsSchema = v.string()
export const XAmzDateParamsSchema = v.string()
export const XAmzAlgorithmParamsSchema = v.string()
export const XAmzCredentialParamsSchema = v.string()
export const XAmzSecurityTokenParamsSchema = v.string()
export const XAmzSignatureParamsSchema = v.string()
export const XAmzSignedHeadersParamsSchema = v.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postXAmzTargetCodeBuild20161006BatchDeleteBuildsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CodeBuild_20161006.BatchDeleteBuilds'),
  }),
  json: BatchDeleteBuildsInputSchema,
  response: BatchDeleteBuildsOutputSchema,
})

export const postXAmzTargetCodeBuild20161006BatchGetBuildBatchesHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CodeBuild_20161006.BatchGetBuildBatches'),
  }),
  json: BatchGetBuildBatchesInputSchema,
  response: BatchGetBuildBatchesOutputSchema,
})

export const postXAmzTargetCodeBuild20161006BatchGetBuildsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CodeBuild_20161006.BatchGetBuilds'),
  }),
  json: BatchGetBuildsInputSchema,
  response: BatchGetBuildsOutputSchema,
})

export const postXAmzTargetCodeBuild20161006BatchGetProjectsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CodeBuild_20161006.BatchGetProjects'),
  }),
  json: BatchGetProjectsInputSchema,
  response: BatchGetProjectsOutputSchema,
})

export const postXAmzTargetCodeBuild20161006BatchGetReportGroupsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CodeBuild_20161006.BatchGetReportGroups'),
  }),
  json: BatchGetReportGroupsInputSchema,
  response: BatchGetReportGroupsOutputSchema,
})

export const postXAmzTargetCodeBuild20161006BatchGetReportsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CodeBuild_20161006.BatchGetReports'),
  }),
  json: BatchGetReportsInputSchema,
  response: BatchGetReportsOutputSchema,
})

export const postXAmzTargetCodeBuild20161006CreateProjectHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CodeBuild_20161006.CreateProject'),
  }),
  json: CreateProjectInputSchema,
  response: CreateProjectOutputSchema,
})

export const postXAmzTargetCodeBuild20161006CreateReportGroupHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CodeBuild_20161006.CreateReportGroup'),
  }),
  json: CreateReportGroupInputSchema,
  response: CreateReportGroupOutputSchema,
})

export const postXAmzTargetCodeBuild20161006CreateWebhookHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CodeBuild_20161006.CreateWebhook'),
  }),
  json: CreateWebhookInputSchema,
  response: CreateWebhookOutputSchema,
})

export const postXAmzTargetCodeBuild20161006DeleteBuildBatchHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CodeBuild_20161006.DeleteBuildBatch'),
  }),
  json: DeleteBuildBatchInputSchema,
  response: DeleteBuildBatchOutputSchema,
})

export const postXAmzTargetCodeBuild20161006DeleteProjectHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CodeBuild_20161006.DeleteProject'),
  }),
  json: DeleteProjectInputSchema,
  response: DeleteProjectOutputSchema,
})

export const postXAmzTargetCodeBuild20161006DeleteReportHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CodeBuild_20161006.DeleteReport'),
  }),
  json: DeleteReportInputSchema,
  response: DeleteReportOutputSchema,
})

export const postXAmzTargetCodeBuild20161006DeleteReportGroupHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CodeBuild_20161006.DeleteReportGroup'),
  }),
  json: DeleteReportGroupInputSchema,
  response: DeleteReportGroupOutputSchema,
})

export const postXAmzTargetCodeBuild20161006DeleteResourcePolicyHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CodeBuild_20161006.DeleteResourcePolicy'),
  }),
  json: DeleteResourcePolicyInputSchema,
  response: DeleteResourcePolicyOutputSchema,
})

export const postXAmzTargetCodeBuild20161006DeleteSourceCredentialsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CodeBuild_20161006.DeleteSourceCredentials'),
  }),
  json: DeleteSourceCredentialsInputSchema,
  response: DeleteSourceCredentialsOutputSchema,
})

export const postXAmzTargetCodeBuild20161006DeleteWebhookHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CodeBuild_20161006.DeleteWebhook'),
  }),
  json: DeleteWebhookInputSchema,
  response: DeleteWebhookOutputSchema,
})

export const postXAmzTargetCodeBuild20161006DescribeCodeCoveragesHandler = defineHandler({
  query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CodeBuild_20161006.DescribeCodeCoverages'),
  }),
  json: DescribeCodeCoveragesInputSchema,
  response: DescribeCodeCoveragesOutputSchema,
})

export const postXAmzTargetCodeBuild20161006DescribeTestCasesHandler = defineHandler({
  query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CodeBuild_20161006.DescribeTestCases'),
  }),
  json: DescribeTestCasesInputSchema,
  response: DescribeTestCasesOutputSchema,
})

export const postXAmzTargetCodeBuild20161006GetReportGroupTrendHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CodeBuild_20161006.GetReportGroupTrend'),
  }),
  json: GetReportGroupTrendInputSchema,
  response: GetReportGroupTrendOutputSchema,
})

export const postXAmzTargetCodeBuild20161006GetResourcePolicyHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CodeBuild_20161006.GetResourcePolicy'),
  }),
  json: GetResourcePolicyInputSchema,
  response: GetResourcePolicyOutputSchema,
})

export const postXAmzTargetCodeBuild20161006ImportSourceCredentialsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CodeBuild_20161006.ImportSourceCredentials'),
  }),
  json: ImportSourceCredentialsInputSchema,
  response: ImportSourceCredentialsOutputSchema,
})

export const postXAmzTargetCodeBuild20161006InvalidateProjectCacheHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CodeBuild_20161006.InvalidateProjectCache'),
  }),
  json: InvalidateProjectCacheInputSchema,
  response: InvalidateProjectCacheOutputSchema,
})

export const postXAmzTargetCodeBuild20161006ListBuildBatchesHandler = defineHandler({
  query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CodeBuild_20161006.ListBuildBatches'),
  }),
  json: ListBuildBatchesInputSchema,
  response: ListBuildBatchesOutputSchema,
})

export const postXAmzTargetCodeBuild20161006ListBuildBatchesForProjectHandler = defineHandler({
  query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CodeBuild_20161006.ListBuildBatchesForProject'),
  }),
  json: ListBuildBatchesForProjectInputSchema,
  response: ListBuildBatchesForProjectOutputSchema,
})

export const postXAmzTargetCodeBuild20161006ListBuildsHandler = defineHandler({
  query: v.partial(v.object({ nextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CodeBuild_20161006.ListBuilds'),
  }),
  json: ListBuildsInputSchema,
  response: ListBuildsOutputSchema,
})

export const postXAmzTargetCodeBuild20161006ListBuildsForProjectHandler = defineHandler({
  query: v.partial(v.object({ nextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CodeBuild_20161006.ListBuildsForProject'),
  }),
  json: ListBuildsForProjectInputSchema,
  response: ListBuildsForProjectOutputSchema,
})

export const postXAmzTargetCodeBuild20161006ListCuratedEnvironmentImagesHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CodeBuild_20161006.ListCuratedEnvironmentImages'),
  }),
  json: ListCuratedEnvironmentImagesInputSchema,
  response: ListCuratedEnvironmentImagesOutputSchema,
})

export const postXAmzTargetCodeBuild20161006ListProjectsHandler = defineHandler({
  query: v.partial(v.object({ nextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CodeBuild_20161006.ListProjects'),
  }),
  json: ListProjectsInputSchema,
  response: ListProjectsOutputSchema,
})

export const postXAmzTargetCodeBuild20161006ListReportGroupsHandler = defineHandler({
  query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CodeBuild_20161006.ListReportGroups'),
  }),
  json: ListReportGroupsInputSchema,
  response: ListReportGroupsOutputSchema,
})

export const postXAmzTargetCodeBuild20161006ListReportsHandler = defineHandler({
  query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CodeBuild_20161006.ListReports'),
  }),
  json: ListReportsInputSchema,
  response: ListReportsOutputSchema,
})

export const postXAmzTargetCodeBuild20161006ListReportsForReportGroupHandler = defineHandler({
  query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CodeBuild_20161006.ListReportsForReportGroup'),
  }),
  json: ListReportsForReportGroupInputSchema,
  response: ListReportsForReportGroupOutputSchema,
})

export const postXAmzTargetCodeBuild20161006ListSharedProjectsHandler = defineHandler({
  query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CodeBuild_20161006.ListSharedProjects'),
  }),
  json: ListSharedProjectsInputSchema,
  response: ListSharedProjectsOutputSchema,
})

export const postXAmzTargetCodeBuild20161006ListSharedReportGroupsHandler = defineHandler({
  query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CodeBuild_20161006.ListSharedReportGroups'),
  }),
  json: ListSharedReportGroupsInputSchema,
  response: ListSharedReportGroupsOutputSchema,
})

export const postXAmzTargetCodeBuild20161006ListSourceCredentialsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CodeBuild_20161006.ListSourceCredentials'),
  }),
  json: ListSourceCredentialsInputSchema,
  response: ListSourceCredentialsOutputSchema,
})

export const postXAmzTargetCodeBuild20161006PutResourcePolicyHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CodeBuild_20161006.PutResourcePolicy'),
  }),
  json: PutResourcePolicyInputSchema,
  response: PutResourcePolicyOutputSchema,
})

export const postXAmzTargetCodeBuild20161006RetryBuildHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CodeBuild_20161006.RetryBuild'),
  }),
  json: RetryBuildInputSchema,
  response: RetryBuildOutputSchema,
})

export const postXAmzTargetCodeBuild20161006RetryBuildBatchHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CodeBuild_20161006.RetryBuildBatch'),
  }),
  json: RetryBuildBatchInputSchema,
  response: RetryBuildBatchOutputSchema,
})

export const postXAmzTargetCodeBuild20161006StartBuildHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CodeBuild_20161006.StartBuild'),
  }),
  json: StartBuildInputSchema,
  response: StartBuildOutputSchema,
})

export const postXAmzTargetCodeBuild20161006StartBuildBatchHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CodeBuild_20161006.StartBuildBatch'),
  }),
  json: StartBuildBatchInputSchema,
  response: StartBuildBatchOutputSchema,
})

export const postXAmzTargetCodeBuild20161006StopBuildHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CodeBuild_20161006.StopBuild'),
  }),
  json: StopBuildInputSchema,
  response: StopBuildOutputSchema,
})

export const postXAmzTargetCodeBuild20161006StopBuildBatchHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CodeBuild_20161006.StopBuildBatch'),
  }),
  json: StopBuildBatchInputSchema,
  response: StopBuildBatchOutputSchema,
})

export const postXAmzTargetCodeBuild20161006UpdateProjectHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CodeBuild_20161006.UpdateProject'),
  }),
  json: UpdateProjectInputSchema,
  response: UpdateProjectOutputSchema,
})

export const postXAmzTargetCodeBuild20161006UpdateProjectVisibilityHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CodeBuild_20161006.UpdateProjectVisibility'),
  }),
  json: UpdateProjectVisibilityInputSchema,
  response: UpdateProjectVisibilityOutputSchema,
})

export const postXAmzTargetCodeBuild20161006UpdateReportGroupHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CodeBuild_20161006.UpdateReportGroup'),
  }),
  json: UpdateReportGroupInputSchema,
  response: UpdateReportGroupOutputSchema,
})

export const postXAmzTargetCodeBuild20161006UpdateWebhookHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CodeBuild_20161006.UpdateWebhook'),
  }),
  json: UpdateWebhookInputSchema,
  response: UpdateWebhookOutputSchema,
})
