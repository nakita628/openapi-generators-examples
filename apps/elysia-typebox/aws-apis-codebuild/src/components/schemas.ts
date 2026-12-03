import { t } from 'elysia'

export const NonEmptyStringSchema = t.String({ minLength: 1 })

export const BuildIdsSchema = t.Array(NonEmptyStringSchema, { minItems: 1, maxItems: 100 })

export const StringSchema = t.String()

export const BuildNotDeletedSchema = t.Object(
  {
    id: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    statusCode: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Information about a build that could not be successfully deleted.' },
)

export const BuildsNotDeletedSchema = t.Array(BuildNotDeletedSchema)

export const BatchDeleteBuildsOutputSchema = t.Object({
  buildsDeleted: t.Optional(t.Intersect([BuildIdsSchema, t.Unknown()])),
  buildsNotDeleted: t.Optional(t.Intersect([BuildsNotDeletedSchema, t.Unknown()])),
})

export const BatchDeleteBuildsInputSchema = t.Object(
  { ids: t.Intersect([BuildIdsSchema, t.Unknown()]) },
  { title: 'BatchDeleteBuildsInput' },
)

export const InvalidInputExceptionSchema = t.Unknown()

export const TimestampSchema = t.Date()

export const StatusTypeSchema = t.UnionEnum(
  ['SUCCEEDED', 'FAILED', 'FAULT', 'TIMED_OUT', 'IN_PROGRESS', 'STOPPED'],
  { default: undefined },
)

export const BuildBatchPhaseTypeSchema = t.UnionEnum(
  [
    'SUBMITTED',
    'DOWNLOAD_BATCHSPEC',
    'IN_PROGRESS',
    'COMBINE_ARTIFACTS',
    'SUCCEEDED',
    'FAILED',
    'STOPPED',
  ],
  { default: undefined },
)

export const WrapperLongSchema = t.Integer({ maximum: 9007199254740991 })

export const PhaseContextSchema = t.Object(
  {
    statusCode: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    message: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Additional information about a build phase that has an error. You can use this information for troubleshooting.',
  },
)

export const PhaseContextsSchema = t.Array(PhaseContextSchema)

export const BuildBatchPhaseSchema = t.Object(
  {
    phaseType: t.Optional(t.Intersect([BuildBatchPhaseTypeSchema, t.Unknown()])),
    phaseStatus: t.Optional(t.Intersect([StatusTypeSchema, t.Unknown()])),
    startTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    endTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    durationInSeconds: t.Optional(t.Intersect([WrapperLongSchema, t.Unknown()])),
    contexts: t.Optional(t.Intersect([PhaseContextsSchema, t.Unknown()])),
  },
  { description: 'Contains information about a stage for a batch build.' },
)

export const BuildBatchPhasesSchema = t.Array(BuildBatchPhaseSchema)

export const SourceTypeSchema = t.UnionEnum(
  ['CODECOMMIT', 'CODEPIPELINE', 'GITHUB', 'S3', 'BITBUCKET', 'GITHUB_ENTERPRISE', 'NO_SOURCE'],
  { default: undefined },
)

export const GitCloneDepthSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const WrapperBooleanSchema = t.Boolean()

export const GitSubmodulesConfigSchema = t.Object(
  { fetchSubmodules: t.Intersect([WrapperBooleanSchema, t.Unknown()]) },
  {
    description:
      ' Information about the Git submodules configuration for an CodeBuild build project. ',
  },
)

export const SourceAuthTypeSchema = t.Literal('OAUTH')

export const SourceAuthSchema = t.Object(
  {
    type: t.Intersect([SourceAuthTypeSchema, t.Unknown()]),
    resource: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      "<p>Information about the authorization settings for CodeBuild to access the source code to be built.</p> <p>This information is for the CodeBuild console's use only. Your code should not get or set this information directly.</p>",
  },
)

export const BuildStatusConfigSchema = t.Object(
  {
    context: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    targetUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Contains information that defines how the CodeBuild build project reports the build status to the source provider. ',
  },
)

export const ProjectSourceSchema = t.Object(
  {
    type: t.Intersect([SourceTypeSchema, t.Unknown()]),
    location: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    gitCloneDepth: t.Optional(t.Intersect([GitCloneDepthSchema, t.Unknown()])),
    gitSubmodulesConfig: t.Optional(t.Intersect([GitSubmodulesConfigSchema, t.Unknown()])),
    buildspec: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    auth: t.Optional(t.Intersect([SourceAuthSchema, t.Unknown()])),
    reportBuildStatus: t.Optional(t.Intersect([WrapperBooleanSchema, t.Unknown()])),
    buildStatusConfig: t.Optional(t.Intersect([BuildStatusConfigSchema, t.Unknown()])),
    insecureSsl: t.Optional(t.Intersect([WrapperBooleanSchema, t.Unknown()])),
    sourceIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Information about the build input source code for the build project.' },
)

export const ProjectSourcesSchema = t.Array(ProjectSourceSchema, { minItems: 0, maxItems: 12 })

export const ProjectSourceVersionSchema = t.Object(
  {
    sourceIdentifier: t.Intersect([StringSchema, t.Unknown()]),
    sourceVersion: t.Intersect([StringSchema, t.Unknown()]),
  },
  { description: ' A source identifier and its corresponding version. ' },
)

export const ProjectSecondarySourceVersionsSchema = t.Array(ProjectSourceVersionSchema, {
  minItems: 0,
  maxItems: 12,
})

export const BucketOwnerAccessSchema = t.UnionEnum(['NONE', 'READ_ONLY', 'FULL'], {
  description:
    '<p>Specifies the bucket owner\'s access for objects that another account uploads to their Amazon S3 bucket. By default, only the account that uploads the objects to the bucket has access to these objects. This property allows you to give the bucket owner access to these objects.</p> <note> <p>To use this property, your CodeBuild service role must have the <code>s3:PutBucketAcl</code> permission. This permission allows CodeBuild to modify the access control list for the bucket.</p> </note> <p>This property can be one of the following values:</p> <dl> <dt>NONE</dt> <dd> <p>The bucket owner does not have access to the objects. This is the default.</p> </dd> <dt>READ_ONLY</dt> <dd> <p>The bucket owner has read-only access to the objects. The uploading account retains ownership of the objects.</p> </dd> <dt>FULL</dt> <dd> <p>The bucket owner has full access to the objects. Object ownership is determined by the following criteria:</p> <ul> <li> <p>If the bucket is configured with the <b>Bucket owner preferred</b> setting, the bucket owner owns the objects. The uploading account will have object access as specified by the bucket\'s policy.</p> </li> <li> <p>Otherwise, the uploading account retains ownership of the objects.</p> </li> </ul> <p>For more information about Amazon S3 object ownership, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/about-object-ownership.html">Controlling ownership of uploaded objects using S3 Object Ownership</a> in the <i>Amazon Simple Storage Service User Guide</i>.</p> </dd> </dl>',
  default: undefined,
})

export const BuildArtifactsSchema = t.Object(
  {
    location: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    sha256sum: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    md5sum: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    overrideArtifactName: t.Optional(t.Intersect([WrapperBooleanSchema, t.Unknown()])),
    encryptionDisabled: t.Optional(t.Intersect([WrapperBooleanSchema, t.Unknown()])),
    artifactIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    bucketOwnerAccess: t.Optional(BucketOwnerAccessSchema),
  },
  { description: 'Information about build output artifacts.' },
)

export const BuildArtifactsListSchema = t.Array(BuildArtifactsSchema, { minItems: 0, maxItems: 12 })

export const CacheTypeSchema = t.UnionEnum(['NO_CACHE', 'S3', 'LOCAL'], { default: undefined })

export const CacheModeSchema = t.UnionEnum(
  ['LOCAL_DOCKER_LAYER_CACHE', 'LOCAL_SOURCE_CACHE', 'LOCAL_CUSTOM_CACHE'],
  { default: undefined },
)

export const ProjectCacheModesSchema = t.Array(CacheModeSchema)

export const ProjectCacheSchema = t.Object(
  {
    type: t.Intersect([CacheTypeSchema, t.Unknown()]),
    location: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    modes: t.Optional(t.Intersect([ProjectCacheModesSchema, t.Unknown()])),
  },
  { description: 'Information about the cache for the build project.' },
)

export const EnvironmentTypeSchema = t.UnionEnum(
  [
    'WINDOWS_CONTAINER',
    'LINUX_CONTAINER',
    'LINUX_GPU_CONTAINER',
    'ARM_CONTAINER',
    'WINDOWS_SERVER_2019_CONTAINER',
  ],
  { default: undefined },
)

export const ComputeTypeSchema = t.UnionEnum(
  [
    'BUILD_GENERAL1_SMALL',
    'BUILD_GENERAL1_MEDIUM',
    'BUILD_GENERAL1_LARGE',
    'BUILD_GENERAL1_2XLARGE',
  ],
  { default: undefined },
)

export const EnvironmentVariableTypeSchema = t.UnionEnum(
  ['PLAINTEXT', 'PARAMETER_STORE', 'SECRETS_MANAGER'],
  { default: undefined },
)

export const EnvironmentVariableSchema = t.Object(
  {
    name: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
    value: t.Intersect([StringSchema, t.Unknown()]),
    type: t.Optional(t.Intersect([EnvironmentVariableTypeSchema, t.Unknown()])),
  },
  { description: 'Information about an environment variable for a build project or a build.' },
)

export const EnvironmentVariablesSchema = t.Array(EnvironmentVariableSchema)

export const CredentialProviderTypeSchema = t.Literal('SECRETS_MANAGER')

export const RegistryCredentialSchema = t.Object(
  {
    credential: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
    credentialProvider: t.Intersect([CredentialProviderTypeSchema, t.Unknown()]),
  },
  {
    description:
      '<p> Information about credentials that provide access to a private Docker registry. When this is set: </p> <ul> <li> <p> <code>imagePullCredentialsType</code> must be set to <code>SERVICE_ROLE</code>. </p> </li> <li> <p> images cannot be curated or an Amazon ECR image.</p> </li> </ul> <p> For more information, see <a href="https://docs.aws.amazon.com/codebuild/latest/userguide/sample-private-registry.html">Private Registry with Secrets Manager Sample for CodeBuild</a>. </p>',
  },
)

export const ImagePullCredentialsTypeSchema = t.UnionEnum(['CODEBUILD', 'SERVICE_ROLE'], {
  default: undefined,
})

export const ProjectEnvironmentSchema = t.Object(
  {
    type: t.Intersect([EnvironmentTypeSchema, t.Unknown()]),
    image: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
    computeType: t.Intersect([ComputeTypeSchema, t.Unknown()]),
    environmentVariables: t.Optional(t.Intersect([EnvironmentVariablesSchema, t.Unknown()])),
    privilegedMode: t.Optional(t.Intersect([WrapperBooleanSchema, t.Unknown()])),
    certificate: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    registryCredential: t.Optional(t.Intersect([RegistryCredentialSchema, t.Unknown()])),
    imagePullCredentialsType: t.Optional(
      t.Intersect([ImagePullCredentialsTypeSchema, t.Unknown()]),
    ),
  },
  { description: 'Information about the build environment of the build project.' },
)

export const LogsConfigStatusTypeSchema = t.UnionEnum(['ENABLED', 'DISABLED'], {
  default: undefined,
})

export const CloudWatchLogsConfigSchema = t.Object(
  {
    status: t.Intersect([LogsConfigStatusTypeSchema, t.Unknown()]),
    groupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    streamName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: ' Information about CloudWatch Logs for a build project. ' },
)

export const S3LogsConfigSchema = t.Object(
  {
    status: t.Intersect([LogsConfigStatusTypeSchema, t.Unknown()]),
    location: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    encryptionDisabled: t.Optional(t.Intersect([WrapperBooleanSchema, t.Unknown()])),
    bucketOwnerAccess: t.Optional(BucketOwnerAccessSchema),
  },
  { description: ' Information about S3 logs for a build project. ' },
)

export const LogsConfigSchema = t.Object(
  {
    cloudWatchLogs: t.Optional(t.Intersect([CloudWatchLogsConfigSchema, t.Unknown()])),
    s3Logs: t.Optional(t.Intersect([S3LogsConfigSchema, t.Unknown()])),
  },
  {
    description:
      ' Information about logs for a build project. These can be logs in CloudWatch Logs, built in a specified S3 bucket, or both. ',
  },
)

export const WrapperIntSchema = t.Integer({ maximum: 9007199254740991 })

export const BooleanSchema = t.Boolean()

export const SubnetsSchema = t.Array(NonEmptyStringSchema, { maxItems: 16 })

export const SecurityGroupIdsSchema = t.Array(NonEmptyStringSchema, { maxItems: 5 })

export const VpcConfigSchema = t.Object(
  {
    vpcId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    subnets: t.Optional(t.Intersect([SubnetsSchema, t.Unknown()])),
    securityGroupIds: t.Optional(t.Intersect([SecurityGroupIdsSchema, t.Unknown()])),
  },
  { description: 'Information about the VPC configuration that CodeBuild accesses.' },
)

export const FileSystemTypeSchema = t.Literal('EFS')

export const ProjectFileSystemLocationSchema = t.Object(
  {
    type: t.Optional(t.Intersect([FileSystemTypeSchema, t.Unknown()])),
    location: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    mountPoint: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    identifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    mountOptions: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      ' Information about a file system created by Amazon Elastic File System (EFS). For more information, see <a href="https://docs.aws.amazon.com/efs/latest/ug/whatisefs.html">What Is Amazon Elastic File System?</a> ',
  },
)

export const ProjectFileSystemLocationsSchema = t.Array(ProjectFileSystemLocationSchema)

export const ComputeTypesAllowedSchema = t.Array(NonEmptyStringSchema)

export const BatchRestrictionsSchema = t.Object(
  {
    maximumBuildsAllowed: t.Optional(t.Intersect([WrapperIntSchema, t.Unknown()])),
    computeTypesAllowed: t.Optional(t.Intersect([ComputeTypesAllowedSchema, t.Unknown()])),
  },
  { description: 'Specifies restrictions for the batch build.' },
)

export const BatchReportModeTypeSchema = t.UnionEnum(
  ['REPORT_INDIVIDUAL_BUILDS', 'REPORT_AGGREGATED_BATCH'],
  { default: undefined },
)

export const ProjectBuildBatchConfigSchema = t.Object(
  {
    serviceRole: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    combineArtifacts: t.Optional(t.Intersect([WrapperBooleanSchema, t.Unknown()])),
    restrictions: t.Optional(t.Intersect([BatchRestrictionsSchema, t.Unknown()])),
    timeoutInMins: t.Optional(t.Intersect([WrapperIntSchema, t.Unknown()])),
    batchReportMode: t.Optional(t.Intersect([BatchReportModeTypeSchema, t.Unknown()])),
  },
  { description: 'Contains configuration information about a batch build project.' },
)

export const IdentifiersSchema = t.Array(NonEmptyStringSchema)

export const ArtifactsTypeSchema = t.UnionEnum(['CODEPIPELINE', 'S3', 'NO_ARTIFACTS'], {
  default: undefined,
})

export const ResolvedArtifactSchema = t.Object(
  {
    type: t.Optional(t.Intersect([ArtifactsTypeSchema, t.Unknown()])),
    location: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    identifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Represents a resolved build artifact. A resolved artifact is an artifact that is built and deployed to the destination, such as Amazon S3.',
  },
)

export const ResolvedSecondaryArtifactsSchema = t.Array(ResolvedArtifactSchema)

export const BuildSummarySchema = t.Object(
  {
    arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    requestedOn: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    buildStatus: t.Optional(t.Intersect([StatusTypeSchema, t.Unknown()])),
    primaryArtifact: t.Optional(t.Intersect([ResolvedArtifactSchema, t.Unknown()])),
    secondaryArtifacts: t.Optional(t.Intersect([ResolvedSecondaryArtifactsSchema, t.Unknown()])),
  },
  { description: 'Contains summary information about a batch build group.' },
)

export const BuildSummariesSchema = t.Array(BuildSummarySchema)

export const BuildGroupSchema = t.Object(
  {
    identifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    dependsOn: t.Optional(t.Intersect([IdentifiersSchema, t.Unknown()])),
    ignoreFailure: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    currentBuildSummary: t.Optional(t.Intersect([BuildSummarySchema, t.Unknown()])),
    priorBuildSummaryList: t.Optional(t.Intersect([BuildSummariesSchema, t.Unknown()])),
  },
  {
    description:
      'Contains information about a batch build build group. Build groups are used to combine builds that can run in parallel, while still being able to set dependencies on other build groups.',
  },
)

export const BuildGroupsSchema = t.Array(BuildGroupSchema)

export const BuildBatchSchema = t.Object(
  {
    id: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    arn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    startTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    endTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    currentPhase: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    buildBatchStatus: t.Optional(t.Intersect([StatusTypeSchema, t.Unknown()])),
    sourceVersion: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    resolvedSourceVersion: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    projectName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    phases: t.Optional(t.Intersect([BuildBatchPhasesSchema, t.Unknown()])),
    source: t.Optional(ProjectSourceSchema),
    secondarySources: t.Optional(t.Intersect([ProjectSourcesSchema, t.Unknown()])),
    secondarySourceVersions: t.Optional(
      t.Intersect([ProjectSecondarySourceVersionsSchema, t.Unknown()]),
    ),
    artifacts: t.Optional(t.Intersect([BuildArtifactsSchema, t.Unknown()])),
    secondaryArtifacts: t.Optional(t.Intersect([BuildArtifactsListSchema, t.Unknown()])),
    cache: t.Optional(ProjectCacheSchema),
    environment: t.Optional(ProjectEnvironmentSchema),
    serviceRole: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    logConfig: t.Optional(LogsConfigSchema),
    buildTimeoutInMinutes: t.Optional(t.Intersect([WrapperIntSchema, t.Unknown()])),
    queuedTimeoutInMinutes: t.Optional(t.Intersect([WrapperIntSchema, t.Unknown()])),
    complete: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    initiator: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    vpcConfig: t.Optional(VpcConfigSchema),
    encryptionKey: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    buildBatchNumber: t.Optional(t.Intersect([WrapperLongSchema, t.Unknown()])),
    fileSystemLocations: t.Optional(t.Intersect([ProjectFileSystemLocationsSchema, t.Unknown()])),
    buildBatchConfig: t.Optional(ProjectBuildBatchConfigSchema),
    buildGroups: t.Optional(t.Intersect([BuildGroupsSchema, t.Unknown()])),
    debugSessionEnabled: t.Optional(t.Intersect([WrapperBooleanSchema, t.Unknown()])),
  },
  { description: 'Contains information about a batch build.' },
)

export const BuildBatchesSchema = t.Array(BuildBatchSchema, { minItems: 0, maxItems: 100 })

export const BuildBatchIdsSchema = t.Array(NonEmptyStringSchema, { minItems: 0, maxItems: 100 })

export const BatchGetBuildBatchesOutputSchema = t.Object({
  buildBatches: t.Optional(t.Intersect([BuildBatchesSchema, t.Unknown()])),
  buildBatchesNotFound: t.Optional(t.Intersect([BuildBatchIdsSchema, t.Unknown()])),
})

export const BatchGetBuildBatchesInputSchema = t.Object(
  { ids: t.Intersect([BuildBatchIdsSchema, t.Unknown()]) },
  { title: 'BatchGetBuildBatchesInput' },
)

export const BuildPhaseTypeSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const BuildPhaseSchema = t.Object(
  {
    phaseType: t.Optional(t.Intersect([BuildPhaseTypeSchema, t.Unknown()])),
    phaseStatus: t.Optional(t.Intersect([StatusTypeSchema, t.Unknown()])),
    startTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    endTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    durationInSeconds: t.Optional(t.Intersect([WrapperLongSchema, t.Unknown()])),
    contexts: t.Optional(t.Intersect([PhaseContextsSchema, t.Unknown()])),
  },
  { description: 'Information about a stage for a build.' },
)

export const BuildPhasesSchema = t.Array(BuildPhaseSchema)

export const LogsLocationSchema = t.Object(
  {
    groupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    streamName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    deepLink: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    s3DeepLink: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    cloudWatchLogsArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    s3LogsArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    cloudWatchLogs: t.Optional(t.Intersect([CloudWatchLogsConfigSchema, t.Unknown()])),
    s3Logs: t.Optional(t.Intersect([S3LogsConfigSchema, t.Unknown()])),
  },
  { description: 'Information about build logs in CloudWatch Logs.' },
)

export const NetworkInterfaceSchema = t.Object(
  {
    subnetId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    networkInterfaceId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'Describes a network interface.' },
)

export const ExportedEnvironmentVariableSchema = t.Object(
  {
    name: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    value: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Contains information about an exported environment variable. </p> <p>Exported environment variables are used in conjunction with CodePipeline to export environment variables from the current build stage to subsequent stages in the pipeline. For more information, see <a href="https://docs.aws.amazon.com/codepipeline/latest/userguide/actions-variables.html">Working with variables</a> in the <i>CodePipeline User Guide</i>.</p> <note> <p> During a build, the value of a variable is available starting with the <code>install</code> phase. It can be updated between the start of the <code>install</code> phase and the end of the <code>post_build</code> phase. After the <code>post_build</code> phase ends, the value of exported variables cannot change.</p> </note>',
  },
)

export const ExportedEnvironmentVariablesSchema = t.Array(ExportedEnvironmentVariableSchema)

export const BuildReportArnsSchema = t.Array(StringSchema)

export const DebugSessionSchema = t.Object(
  {
    sessionEnabled: t.Optional(t.Intersect([WrapperBooleanSchema, t.Unknown()])),
    sessionTarget: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  {
    description:
      'Contains information about the debug session for a build. For more information, see <a href="https://docs.aws.amazon.com/codebuild/latest/userguide/session-manager.html">Viewing a running build in Session Manager</a>.',
  },
)

export const BuildSchema = t.Object(
  {
    id: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    arn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    buildNumber: t.Optional(t.Intersect([WrapperLongSchema, t.Unknown()])),
    startTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    endTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    currentPhase: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    buildStatus: t.Optional(t.Intersect([StatusTypeSchema, t.Unknown()])),
    sourceVersion: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    resolvedSourceVersion: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    projectName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    phases: t.Optional(t.Intersect([BuildPhasesSchema, t.Unknown()])),
    source: t.Optional(t.Intersect([ProjectSourceSchema, t.Unknown()])),
    secondarySources: t.Optional(t.Intersect([ProjectSourcesSchema, t.Unknown()])),
    secondarySourceVersions: t.Optional(
      t.Intersect([ProjectSecondarySourceVersionsSchema, t.Unknown()]),
    ),
    artifacts: t.Optional(t.Intersect([BuildArtifactsSchema, t.Unknown()])),
    secondaryArtifacts: t.Optional(t.Intersect([BuildArtifactsListSchema, t.Unknown()])),
    cache: t.Optional(t.Intersect([ProjectCacheSchema, t.Unknown()])),
    environment: t.Optional(t.Intersect([ProjectEnvironmentSchema, t.Unknown()])),
    serviceRole: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    logs: t.Optional(t.Intersect([LogsLocationSchema, t.Unknown()])),
    timeoutInMinutes: t.Optional(t.Intersect([WrapperIntSchema, t.Unknown()])),
    queuedTimeoutInMinutes: t.Optional(t.Intersect([WrapperIntSchema, t.Unknown()])),
    buildComplete: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    initiator: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    vpcConfig: t.Optional(t.Intersect([VpcConfigSchema, t.Unknown()])),
    networkInterface: t.Optional(t.Intersect([NetworkInterfaceSchema, t.Unknown()])),
    encryptionKey: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    exportedEnvironmentVariables: t.Optional(
      t.Intersect([ExportedEnvironmentVariablesSchema, t.Unknown()]),
    ),
    reportArns: t.Optional(t.Intersect([BuildReportArnsSchema, t.Unknown()])),
    fileSystemLocations: t.Optional(t.Intersect([ProjectFileSystemLocationsSchema, t.Unknown()])),
    debugSession: t.Optional(t.Intersect([DebugSessionSchema, t.Unknown()])),
    buildBatchArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Information about a build.' },
)

export const BuildsSchema = t.Array(BuildSchema)

export const BatchGetBuildsOutputSchema = t.Object({
  builds: t.Optional(t.Intersect([BuildsSchema, t.Unknown()])),
  buildsNotFound: t.Optional(t.Intersect([BuildIdsSchema, t.Unknown()])),
})

export const BatchGetBuildsInputSchema = t.Object(
  { ids: t.Intersect([BuildIdsSchema, t.Unknown()]) },
  { title: 'BatchGetBuildsInput' },
)

export const ProjectNameSchema = t.String({
  pattern: '[A-Za-z0-9][A-Za-z0-9\\-_]{1,254}',
  minLength: 2,
  maxLength: 255,
})

export const ProjectDescriptionSchema = t.String({ minLength: 0, maxLength: 255 })

export const ArtifactNamespaceSchema = t.UnionEnum(['NONE', 'BUILD_ID'], { default: undefined })

export const ArtifactPackagingSchema = t.UnionEnum(['NONE', 'ZIP'], { default: undefined })

export const ProjectArtifactsSchema = t.Object(
  {
    type: t.Intersect([ArtifactsTypeSchema, t.Unknown()]),
    location: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    path: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    namespaceType: t.Optional(t.Intersect([ArtifactNamespaceSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    packaging: t.Optional(t.Intersect([ArtifactPackagingSchema, t.Unknown()])),
    overrideArtifactName: t.Optional(t.Intersect([WrapperBooleanSchema, t.Unknown()])),
    encryptionDisabled: t.Optional(t.Intersect([WrapperBooleanSchema, t.Unknown()])),
    artifactIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    bucketOwnerAccess: t.Optional(BucketOwnerAccessSchema),
  },
  { description: 'Information about the build output artifacts for the build project.' },
)

export const ProjectArtifactsListSchema = t.Array(ProjectArtifactsSchema, {
  minItems: 0,
  maxItems: 12,
})

export const TimeOutSchema = t.Integer({ minimum: 5, maximum: 480 })

export const KeyInputSchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=@+\\-]*)$',
  minLength: 1,
  maxLength: 127,
})

export const ValueInputSchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=@+\\-]*)$',
  minLength: 0,
  maxLength: 255,
})

export const TagSchema = t.Object(
  {
    key: t.Optional(t.Intersect([KeyInputSchema, t.Unknown()])),
    value: t.Optional(t.Intersect([ValueInputSchema, t.Unknown()])),
  },
  {
    description:
      '<p>A tag, consisting of a key and a value.</p> <p>This tag is available for use by Amazon Web Services services that support tags in CodeBuild.</p>',
  },
)

export const TagListSchema = t.Array(TagSchema, { minItems: 0, maxItems: 50 })

export const WebhookFilterTypeSchema = t.UnionEnum(
  ['EVENT', 'BASE_REF', 'HEAD_REF', 'ACTOR_ACCOUNT_ID', 'FILE_PATH', 'COMMIT_MESSAGE'],
  { default: undefined },
)

export const WebhookFilterSchema = t.Object(
  {
    type: t.Intersect([WebhookFilterTypeSchema, t.Unknown()]),
    pattern: t.Intersect([StringSchema, t.Unknown()]),
    excludeMatchedPattern: t.Optional(t.Intersect([WrapperBooleanSchema, t.Unknown()])),
  },
  { description: ' A filter used to determine which webhooks trigger a build. ' },
)

export const FilterGroupSchema = t.Array(WebhookFilterSchema)

export const FilterGroupsSchema = t.Array(FilterGroupSchema)

export const WebhookBuildTypeSchema = t.UnionEnum(['BUILD', 'BUILD_BATCH'], { default: undefined })

export const WebhookSchema = t.Object(
  {
    url: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    payloadUrl: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    secret: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    branchFilter: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    filterGroups: t.Optional(t.Intersect([FilterGroupsSchema, t.Unknown()])),
    buildType: t.Optional(t.Intersect([WebhookBuildTypeSchema, t.Unknown()])),
    lastModifiedSecret: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      'Information about a webhook that connects repository events to a build project in CodeBuild.',
  },
)

export const ProjectBadgeSchema = t.Object(
  {
    badgeEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    badgeRequestUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Information about the build badge for the build project.' },
)

export const ProjectVisibilityTypeSchema = t.UnionEnum(['PUBLIC_READ', 'PRIVATE'], {
  description:
    "<p>Specifies the visibility of the project's builds. Possible values are:</p> <dl> <dt>PUBLIC_READ</dt> <dd> <p>The project builds are visible to the public.</p> </dd> <dt>PRIVATE</dt> <dd> <p>The project builds are not visible to the public.</p> </dd> </dl>",
  default: undefined,
})

export const ProjectSchema = t.Object(
  {
    name: t.Optional(t.Intersect([ProjectNameSchema, t.Unknown()])),
    arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([ProjectDescriptionSchema, t.Unknown()])),
    source: t.Optional(t.Intersect([ProjectSourceSchema, t.Unknown()])),
    secondarySources: t.Optional(t.Intersect([ProjectSourcesSchema, t.Unknown()])),
    sourceVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    secondarySourceVersions: t.Optional(
      t.Intersect([ProjectSecondarySourceVersionsSchema, t.Unknown()]),
    ),
    artifacts: t.Optional(t.Intersect([ProjectArtifactsSchema, t.Unknown()])),
    secondaryArtifacts: t.Optional(t.Intersect([ProjectArtifactsListSchema, t.Unknown()])),
    cache: t.Optional(t.Intersect([ProjectCacheSchema, t.Unknown()])),
    environment: t.Optional(t.Intersect([ProjectEnvironmentSchema, t.Unknown()])),
    serviceRole: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    timeoutInMinutes: t.Optional(t.Intersect([TimeOutSchema, t.Unknown()])),
    queuedTimeoutInMinutes: t.Optional(t.Intersect([TimeOutSchema, t.Unknown()])),
    encryptionKey: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    created: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    lastModified: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    webhook: t.Optional(t.Intersect([WebhookSchema, t.Unknown()])),
    vpcConfig: t.Optional(t.Intersect([VpcConfigSchema, t.Unknown()])),
    badge: t.Optional(t.Intersect([ProjectBadgeSchema, t.Unknown()])),
    logsConfig: t.Optional(t.Intersect([LogsConfigSchema, t.Unknown()])),
    fileSystemLocations: t.Optional(t.Intersect([ProjectFileSystemLocationsSchema, t.Unknown()])),
    buildBatchConfig: t.Optional(t.Intersect([ProjectBuildBatchConfigSchema, t.Unknown()])),
    concurrentBuildLimit: t.Optional(t.Intersect([WrapperIntSchema, t.Unknown()])),
    projectVisibility: t.Optional(ProjectVisibilityTypeSchema),
    publicProjectAlias: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    resourceAccessRole: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'Information about a build project.' },
)

export const ProjectsSchema = t.Array(ProjectSchema)

export const ProjectNamesSchema = t.Array(NonEmptyStringSchema, { minItems: 1, maxItems: 100 })

export const BatchGetProjectsOutputSchema = t.Object({
  projects: t.Optional(t.Intersect([ProjectsSchema, t.Unknown()])),
  projectsNotFound: t.Optional(t.Intersect([ProjectNamesSchema, t.Unknown()])),
})

export const BatchGetProjectsInputSchema = t.Object(
  { names: t.Intersect([ProjectNamesSchema, t.Unknown()]) },
  { title: 'BatchGetProjectsInput' },
)

export const ReportGroupNameSchema = t.String({ minLength: 2, maxLength: 128 })

export const ReportTypeSchema = t.UnionEnum(['TEST', 'CODE_COVERAGE'], { default: undefined })

export const ReportExportConfigTypeSchema = t.UnionEnum(['S3', 'NO_EXPORT'], { default: undefined })

export const ReportPackagingTypeSchema = t.UnionEnum(['ZIP', 'NONE'], { default: undefined })

export const S3ReportExportConfigSchema = t.Object(
  {
    bucket: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    bucketOwner: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    path: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    packaging: t.Optional(t.Intersect([ReportPackagingTypeSchema, t.Unknown()])),
    encryptionKey: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    encryptionDisabled: t.Optional(t.Intersect([WrapperBooleanSchema, t.Unknown()])),
  },
  { description: ' Information about the S3 bucket where the raw data of a report are exported. ' },
)

export const ReportExportConfigSchema = t.Object(
  {
    exportConfigType: t.Optional(t.Intersect([ReportExportConfigTypeSchema, t.Unknown()])),
    s3Destination: t.Optional(t.Intersect([S3ReportExportConfigSchema, t.Unknown()])),
  },
  { description: ' Information about the location where the run of a report is exported. ' },
)

export const ReportGroupStatusTypeSchema = t.UnionEnum(['ACTIVE', 'DELETING'], {
  default: undefined,
})

export const ReportGroupSchema = t.Object(
  {
    arn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([ReportGroupNameSchema, t.Unknown()])),
    type: t.Optional(t.Intersect([ReportTypeSchema, t.Unknown()])),
    exportConfig: t.Optional(t.Intersect([ReportExportConfigSchema, t.Unknown()])),
    created: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    lastModified: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([ReportGroupStatusTypeSchema, t.Unknown()])),
  },
  {
    description:
      'A series of reports. Each report contains information about the results from running a series of test cases. You specify the test cases for a report group in the buildspec for a build project using one or more paths to the test case files. ',
  },
)

export const ReportGroupsSchema = t.Array(ReportGroupSchema, { minItems: 1, maxItems: 100 })

export const ReportGroupArnsSchema = t.Array(NonEmptyStringSchema, { minItems: 1, maxItems: 100 })

export const BatchGetReportGroupsOutputSchema = t.Object({
  reportGroups: t.Optional(t.Intersect([ReportGroupsSchema, t.Unknown()])),
  reportGroupsNotFound: t.Optional(t.Intersect([ReportGroupArnsSchema, t.Unknown()])),
})

export const BatchGetReportGroupsInputSchema = t.Object(
  { reportGroupArns: t.Intersect([ReportGroupArnsSchema, t.Unknown()]) },
  { title: 'BatchGetReportGroupsInput' },
)

export const ReportStatusTypeSchema = t.UnionEnum(
  ['GENERATING', 'SUCCEEDED', 'FAILED', 'INCOMPLETE', 'DELETING'],
  { default: undefined },
)

export const ReportStatusCountsSchema = t.Record(t.String(), WrapperIntSchema)

export const TestReportSummarySchema = t.Object(
  {
    total: t.Intersect([WrapperIntSchema, t.Unknown()]),
    statusCounts: t.Intersect([ReportStatusCountsSchema, t.Unknown()]),
    durationInNanoSeconds: t.Intersect([WrapperLongSchema, t.Unknown()]),
  },
  { description: ' Information about a test report. ' },
)

export const PercentageSchema = t.Number({ format: 'double', minimum: 0, maximum: 100 })

export const NonNegativeIntSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const CodeCoverageReportSummarySchema = t.Object(
  {
    lineCoveragePercentage: t.Optional(t.Intersect([PercentageSchema, t.Unknown()])),
    linesCovered: t.Optional(t.Intersect([NonNegativeIntSchema, t.Unknown()])),
    linesMissed: t.Optional(t.Intersect([NonNegativeIntSchema, t.Unknown()])),
    branchCoveragePercentage: t.Optional(t.Intersect([PercentageSchema, t.Unknown()])),
    branchesCovered: t.Optional(t.Intersect([NonNegativeIntSchema, t.Unknown()])),
    branchesMissed: t.Optional(t.Intersect([NonNegativeIntSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Contains a summary of a code coverage report.</p> <p>Line coverage measures how many statements your tests cover. A statement is a single instruction, not including comments, conditionals, etc.</p> <p>Branch coverage determines if your tests cover every possible branch of a control structure, such as an <code>if</code> or <code>case</code> statement.</p>',
  },
)

export const ReportSchema = t.Object(
  {
    arn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    type: t.Optional(t.Intersect([ReportTypeSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    reportGroupArn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    executionId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([ReportStatusTypeSchema, t.Unknown()])),
    created: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    expired: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    exportConfig: t.Optional(t.Intersect([ReportExportConfigSchema, t.Unknown()])),
    truncated: t.Optional(t.Intersect([WrapperBooleanSchema, t.Unknown()])),
    testSummary: t.Optional(t.Intersect([TestReportSummarySchema, t.Unknown()])),
    codeCoverageSummary: t.Optional(t.Intersect([CodeCoverageReportSummarySchema, t.Unknown()])),
  },
  {
    description:
      'Information about the results from running a series of test cases during the run of a build project. The test cases are specified in the buildspec for the build project using one or more paths to the test case files. You can specify any type of tests you want, such as unit tests, integration tests, and functional tests. ',
  },
)

export const ReportsSchema = t.Array(ReportSchema, { minItems: 1, maxItems: 100 })

export const ReportArnsSchema = t.Array(NonEmptyStringSchema, { minItems: 1, maxItems: 100 })

export const BatchGetReportsOutputSchema = t.Object({
  reports: t.Optional(t.Intersect([ReportsSchema, t.Unknown()])),
  reportsNotFound: t.Optional(t.Intersect([ReportArnsSchema, t.Unknown()])),
})

export const BatchGetReportsInputSchema = t.Object(
  { reportArns: t.Intersect([ReportArnsSchema, t.Unknown()]) },
  { title: 'BatchGetReportsInput' },
)

export const CreateProjectOutputSchema = t.Object({
  project: t.Optional(t.Intersect([ProjectSchema, t.Unknown()])),
})

export const CreateProjectInputSchema = t.Object(
  {
    name: t.Intersect([ProjectNameSchema, t.Unknown()]),
    description: t.Optional(t.Intersect([ProjectDescriptionSchema, t.Unknown()])),
    source: t.Intersect([ProjectSourceSchema, t.Unknown()]),
    secondarySources: t.Optional(t.Intersect([ProjectSourcesSchema, t.Unknown()])),
    sourceVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    secondarySourceVersions: t.Optional(
      t.Intersect([ProjectSecondarySourceVersionsSchema, t.Unknown()]),
    ),
    artifacts: t.Intersect([ProjectArtifactsSchema, t.Unknown()]),
    secondaryArtifacts: t.Optional(t.Intersect([ProjectArtifactsListSchema, t.Unknown()])),
    cache: t.Optional(t.Intersect([ProjectCacheSchema, t.Unknown()])),
    environment: t.Intersect([ProjectEnvironmentSchema, t.Unknown()]),
    serviceRole: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
    timeoutInMinutes: t.Optional(t.Intersect([TimeOutSchema, t.Unknown()])),
    queuedTimeoutInMinutes: t.Optional(t.Intersect([TimeOutSchema, t.Unknown()])),
    encryptionKey: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    vpcConfig: t.Optional(t.Intersect([VpcConfigSchema, t.Unknown()])),
    badgeEnabled: t.Optional(t.Intersect([WrapperBooleanSchema, t.Unknown()])),
    logsConfig: t.Optional(t.Intersect([LogsConfigSchema, t.Unknown()])),
    fileSystemLocations: t.Optional(t.Intersect([ProjectFileSystemLocationsSchema, t.Unknown()])),
    buildBatchConfig: t.Optional(t.Intersect([ProjectBuildBatchConfigSchema, t.Unknown()])),
    concurrentBuildLimit: t.Optional(t.Intersect([WrapperIntSchema, t.Unknown()])),
  },
  { title: 'CreateProjectInput' },
)

export const ResourceAlreadyExistsExceptionSchema = t.Unknown()

export const AccountLimitExceededExceptionSchema = t.Unknown()

export const CreateReportGroupOutputSchema = t.Object({
  reportGroup: t.Optional(t.Intersect([ReportGroupSchema, t.Unknown()])),
})

export const CreateReportGroupInputSchema = t.Object(
  {
    name: t.Intersect([ReportGroupNameSchema, t.Unknown()]),
    type: t.Intersect([ReportTypeSchema, t.Unknown()]),
    exportConfig: t.Intersect([ReportExportConfigSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateReportGroupInput' },
)

export const CreateWebhookOutputSchema = t.Object({
  webhook: t.Optional(t.Intersect([WebhookSchema, t.Unknown()])),
})

export const CreateWebhookInputSchema = t.Object(
  {
    projectName: t.Intersect([ProjectNameSchema, t.Unknown()]),
    branchFilter: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    filterGroups: t.Optional(t.Intersect([FilterGroupsSchema, t.Unknown()])),
    buildType: t.Optional(t.Intersect([WebhookBuildTypeSchema, t.Unknown()])),
  },
  { title: 'CreateWebhookInput' },
)

export const OAuthProviderExceptionSchema = t.Unknown()

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const DeleteBuildBatchOutputSchema = t.Object({
  statusCode: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  buildsDeleted: t.Optional(t.Intersect([BuildIdsSchema, t.Unknown()])),
  buildsNotDeleted: t.Optional(t.Intersect([BuildsNotDeletedSchema, t.Unknown()])),
})

export const DeleteBuildBatchInputSchema = t.Object(
  { id: t.Intersect([NonEmptyStringSchema, t.Unknown()]) },
  { title: 'DeleteBuildBatchInput' },
)

export const DeleteProjectOutputSchema = t.Object({})

export const DeleteProjectInputSchema = t.Object(
  { name: t.Intersect([NonEmptyStringSchema, t.Unknown()]) },
  { title: 'DeleteProjectInput' },
)

export const DeleteReportOutputSchema = t.Object({})

export const DeleteReportInputSchema = t.Object(
  { arn: t.Intersect([NonEmptyStringSchema, t.Unknown()]) },
  { title: 'DeleteReportInput' },
)

export const DeleteReportGroupOutputSchema = t.Object({})

export const DeleteReportGroupInputSchema = t.Object(
  {
    arn: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
    deleteReports: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DeleteReportGroupInput' },
)

export const DeleteResourcePolicyOutputSchema = t.Object({})

export const DeleteResourcePolicyInputSchema = t.Object(
  { resourceArn: t.Intersect([NonEmptyStringSchema, t.Unknown()]) },
  { title: 'DeleteResourcePolicyInput' },
)

export const DeleteSourceCredentialsOutputSchema = t.Object({
  arn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
})

export const DeleteSourceCredentialsInputSchema = t.Object(
  { arn: t.Intersect([NonEmptyStringSchema, t.Unknown()]) },
  { title: 'DeleteSourceCredentialsInput' },
)

export const DeleteWebhookOutputSchema = t.Object({})

export const DeleteWebhookInputSchema = t.Object(
  { projectName: t.Intersect([ProjectNameSchema, t.Unknown()]) },
  { title: 'DeleteWebhookInput' },
)

export const CodeCoverageSchema = t.Object(
  {
    id: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    reportARN: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    filePath: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    lineCoveragePercentage: t.Optional(t.Intersect([PercentageSchema, t.Unknown()])),
    linesCovered: t.Optional(t.Intersect([NonNegativeIntSchema, t.Unknown()])),
    linesMissed: t.Optional(t.Intersect([NonNegativeIntSchema, t.Unknown()])),
    branchCoveragePercentage: t.Optional(t.Intersect([PercentageSchema, t.Unknown()])),
    branchesCovered: t.Optional(t.Intersect([NonNegativeIntSchema, t.Unknown()])),
    branchesMissed: t.Optional(t.Intersect([NonNegativeIntSchema, t.Unknown()])),
    expired: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Contains code coverage report information.</p> <p>Line coverage measures how many statements your tests cover. A statement is a single instruction, not including comments, conditionals, etc.</p> <p>Branch coverage determines if your tests cover every possible branch of a control structure, such as an <code>if</code> or <code>case</code> statement.</p>',
  },
)

export const CodeCoveragesSchema = t.Array(CodeCoverageSchema)

export const DescribeCodeCoveragesOutputSchema = t.Object({
  nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  codeCoverages: t.Optional(t.Intersect([CodeCoveragesSchema, t.Unknown()])),
})

export const PageSizeSchema = t.Integer({ minimum: 1, maximum: 100 })

export const SortOrderTypeSchema = t.UnionEnum(['ASCENDING', 'DESCENDING'], { default: undefined })

export const ReportCodeCoverageSortByTypeSchema = t.UnionEnum(
  ['LINE_COVERAGE_PERCENTAGE', 'FILE_PATH'],
  { default: undefined },
)

export const DescribeCodeCoveragesInputSchema = t.Object(
  {
    reportArn: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
    nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([PageSizeSchema, t.Unknown()])),
    sortOrder: t.Optional(t.Intersect([SortOrderTypeSchema, t.Unknown()])),
    sortBy: t.Optional(t.Intersect([ReportCodeCoverageSortByTypeSchema, t.Unknown()])),
    minLineCoveragePercentage: t.Optional(t.Intersect([PercentageSchema, t.Unknown()])),
    maxLineCoveragePercentage: t.Optional(t.Intersect([PercentageSchema, t.Unknown()])),
  },
  { title: 'DescribeCodeCoveragesInput' },
)

export const TestCaseSchema = t.Object(
  {
    reportArn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    testRawDataPath: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    prefix: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    durationInNanoSeconds: t.Optional(t.Intersect([WrapperLongSchema, t.Unknown()])),
    message: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    expired: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      ' Information about a test case created using a framework such as NUnit or Cucumber. A test case might be a unit test or a configuration test. ',
  },
)

export const TestCasesSchema = t.Array(TestCaseSchema)

export const DescribeTestCasesOutputSchema = t.Object({
  nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  testCases: t.Optional(t.Intersect([TestCasesSchema, t.Unknown()])),
})

export const TestCaseFilterSchema = t.Object(
  {
    status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    keyword: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'A filter used to return specific types of test cases. In order to pass the filter, the report must meet all of the filter properties.',
  },
)

export const DescribeTestCasesInputSchema = t.Object(
  {
    reportArn: t.Intersect([StringSchema, t.Unknown()]),
    nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([PageSizeSchema, t.Unknown()])),
    filter: t.Optional(t.Intersect([TestCaseFilterSchema, t.Unknown()])),
  },
  { title: 'DescribeTestCasesInput' },
)

export const ReportGroupTrendStatsSchema = t.Object(
  {
    average: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    max: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    min: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Contains trend statistics for a set of reports. The actual values depend on the type of trend being collected. For more information, see .',
  },
)

export const ReportWithRawDataSchema = t.Object(
  {
    reportArn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    data: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Contains the unmodified data for the report. For more information, see .' },
)

export const ReportGroupTrendRawDataListSchema = t.Array(ReportWithRawDataSchema)

export const GetReportGroupTrendOutputSchema = t.Object({
  stats: t.Optional(t.Intersect([ReportGroupTrendStatsSchema, t.Unknown()])),
  rawData: t.Optional(t.Intersect([ReportGroupTrendRawDataListSchema, t.Unknown()])),
})

export const ReportGroupTrendFieldTypeSchema = t.UnionEnum(
  [
    'PASS_RATE',
    'DURATION',
    'TOTAL',
    'LINE_COVERAGE',
    'LINES_COVERED',
    'LINES_MISSED',
    'BRANCH_COVERAGE',
    'BRANCHES_COVERED',
    'BRANCHES_MISSED',
  ],
  { default: undefined },
)

export const GetReportGroupTrendInputSchema = t.Object(
  {
    reportGroupArn: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
    numOfReports: t.Optional(t.Intersect([PageSizeSchema, t.Unknown()])),
    trendField: t.Intersect([ReportGroupTrendFieldTypeSchema, t.Unknown()]),
  },
  { title: 'GetReportGroupTrendInput' },
)

export const GetResourcePolicyOutputSchema = t.Object({
  policy: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
})

export const GetResourcePolicyInputSchema = t.Object(
  { resourceArn: t.Intersect([NonEmptyStringSchema, t.Unknown()]) },
  { title: 'GetResourcePolicyInput' },
)

export const ImportSourceCredentialsOutputSchema = t.Object({
  arn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
})

export const SensitiveNonEmptyStringSchema = t.String({ minLength: 1 })

export const ServerTypeSchema = t.UnionEnum(['GITHUB', 'BITBUCKET', 'GITHUB_ENTERPRISE'], {
  default: undefined,
})

export const AuthTypeSchema = t.UnionEnum(['OAUTH', 'BASIC_AUTH', 'PERSONAL_ACCESS_TOKEN'], {
  default: undefined,
})

export const ImportSourceCredentialsInputSchema = t.Object(
  {
    username: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    token: t.Intersect([SensitiveNonEmptyStringSchema, t.Unknown()]),
    serverType: t.Intersect([ServerTypeSchema, t.Unknown()]),
    authType: t.Intersect([AuthTypeSchema, t.Unknown()]),
    shouldOverwrite: t.Optional(t.Intersect([WrapperBooleanSchema, t.Unknown()])),
  },
  { title: 'ImportSourceCredentialsInput' },
)

export const InvalidateProjectCacheOutputSchema = t.Object({})

export const InvalidateProjectCacheInputSchema = t.Object(
  { projectName: t.Intersect([NonEmptyStringSchema, t.Unknown()]) },
  { title: 'InvalidateProjectCacheInput' },
)

export const ListBuildBatchesOutputSchema = t.Object({
  ids: t.Optional(t.Intersect([BuildBatchIdsSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const BuildBatchFilterSchema = t.Object(
  { status: t.Optional(t.Intersect([StatusTypeSchema, t.Unknown()])) },
  { description: 'Specifies filters when retrieving batch builds.' },
)

export const ListBuildBatchesInputSchema = t.Object(
  {
    filter: t.Optional(t.Intersect([BuildBatchFilterSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([PageSizeSchema, t.Unknown()])),
    sortOrder: t.Optional(t.Intersect([SortOrderTypeSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'ListBuildBatchesInput' },
)

export const ListBuildBatchesForProjectOutputSchema = t.Object({
  ids: t.Optional(t.Intersect([BuildBatchIdsSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ListBuildBatchesForProjectInputSchema = t.Object(
  {
    projectName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    filter: t.Optional(t.Intersect([BuildBatchFilterSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([PageSizeSchema, t.Unknown()])),
    sortOrder: t.Optional(t.Intersect([SortOrderTypeSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'ListBuildBatchesForProjectInput' },
)

export const ListBuildsOutputSchema = t.Object({
  ids: t.Optional(t.Intersect([BuildIdsSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ListBuildsInputSchema = t.Object(
  {
    sortOrder: t.Optional(t.Intersect([SortOrderTypeSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'ListBuildsInput' },
)

export const ListBuildsForProjectOutputSchema = t.Object({
  ids: t.Optional(t.Intersect([BuildIdsSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ListBuildsForProjectInputSchema = t.Object(
  {
    projectName: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
    sortOrder: t.Optional(t.Intersect([SortOrderTypeSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'ListBuildsForProjectInput' },
)

export const PlatformTypeSchema = t.UnionEnum(
  ['DEBIAN', 'AMAZON_LINUX', 'UBUNTU', 'WINDOWS_SERVER'],
  { default: undefined },
)

export const LanguageTypeSchema = t.UnionEnum(
  ['JAVA', 'PYTHON', 'NODE_JS', 'RUBY', 'GOLANG', 'DOCKER', 'ANDROID', 'DOTNET', 'BASE', 'PHP'],
  { default: undefined },
)

export const ImageVersionsSchema = t.Array(StringSchema)

export const EnvironmentImageSchema = t.Object(
  {
    name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    versions: t.Optional(t.Intersect([ImageVersionsSchema, t.Unknown()])),
  },
  { description: 'Information about a Docker image that is managed by CodeBuild.' },
)

export const EnvironmentImagesSchema = t.Array(EnvironmentImageSchema)

export const EnvironmentLanguageSchema = t.Object(
  {
    language: t.Optional(t.Intersect([LanguageTypeSchema, t.Unknown()])),
    images: t.Optional(t.Intersect([EnvironmentImagesSchema, t.Unknown()])),
  },
  {
    description:
      'A set of Docker images that are related by programming language and are managed by CodeBuild.',
  },
)

export const EnvironmentLanguagesSchema = t.Array(EnvironmentLanguageSchema)

export const EnvironmentPlatformSchema = t.Object(
  {
    platform: t.Optional(t.Intersect([PlatformTypeSchema, t.Unknown()])),
    languages: t.Optional(t.Intersect([EnvironmentLanguagesSchema, t.Unknown()])),
  },
  {
    description:
      'A set of Docker images that are related by platform and are managed by CodeBuild.',
  },
)

export const EnvironmentPlatformsSchema = t.Array(EnvironmentPlatformSchema)

export const ListCuratedEnvironmentImagesOutputSchema = t.Object({
  platforms: t.Optional(t.Intersect([EnvironmentPlatformsSchema, t.Unknown()])),
})

export const ListCuratedEnvironmentImagesInputSchema = t.Object(
  {},
  { title: 'ListCuratedEnvironmentImagesInput' },
)

export const ListProjectsOutputSchema = t.Object({
  nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  projects: t.Optional(t.Intersect([ProjectNamesSchema, t.Unknown()])),
})

export const ProjectSortByTypeSchema = t.UnionEnum(['NAME', 'CREATED_TIME', 'LAST_MODIFIED_TIME'], {
  default: undefined,
})

export const ListProjectsInputSchema = t.Object(
  {
    sortBy: t.Optional(t.Intersect([ProjectSortByTypeSchema, t.Unknown()])),
    sortOrder: t.Optional(t.Intersect([SortOrderTypeSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { title: 'ListProjectsInput' },
)

export const ListReportGroupsOutputSchema = t.Object({
  nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  reportGroups: t.Optional(t.Intersect([ReportGroupArnsSchema, t.Unknown()])),
})

export const ReportGroupSortByTypeSchema = t.UnionEnum(
  ['NAME', 'CREATED_TIME', 'LAST_MODIFIED_TIME'],
  { default: undefined },
)

export const ListReportGroupsInputSchema = t.Object(
  {
    sortOrder: t.Optional(t.Intersect([SortOrderTypeSchema, t.Unknown()])),
    sortBy: t.Optional(t.Intersect([ReportGroupSortByTypeSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([PageSizeSchema, t.Unknown()])),
  },
  { title: 'ListReportGroupsInput' },
)

export const ListReportsOutputSchema = t.Object({
  nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  reports: t.Optional(t.Intersect([ReportArnsSchema, t.Unknown()])),
})

export const ReportFilterSchema = t.Object(
  { status: t.Optional(t.Intersect([ReportStatusTypeSchema, t.Unknown()])) },
  {
    description:
      ' A filter used to return reports with the status specified by the input <code>status</code> parameter. ',
  },
)

export const ListReportsInputSchema = t.Object(
  {
    sortOrder: t.Optional(t.Intersect([SortOrderTypeSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([PageSizeSchema, t.Unknown()])),
    filter: t.Optional(t.Intersect([ReportFilterSchema, t.Unknown()])),
  },
  { title: 'ListReportsInput' },
)

export const ListReportsForReportGroupOutputSchema = t.Object({
  nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  reports: t.Optional(t.Intersect([ReportArnsSchema, t.Unknown()])),
})

export const ListReportsForReportGroupInputSchema = t.Object(
  {
    reportGroupArn: t.Intersect([StringSchema, t.Unknown()]),
    nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    sortOrder: t.Optional(t.Intersect([SortOrderTypeSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([PageSizeSchema, t.Unknown()])),
    filter: t.Optional(t.Intersect([ReportFilterSchema, t.Unknown()])),
  },
  { title: 'ListReportsForReportGroupInput' },
)

export const ProjectArnsSchema = t.Array(NonEmptyStringSchema, { minItems: 1, maxItems: 100 })

export const ListSharedProjectsOutputSchema = t.Object({
  nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  projects: t.Optional(t.Intersect([ProjectArnsSchema, t.Unknown()])),
})

export const SharedResourceSortByTypeSchema = t.UnionEnum(['ARN', 'MODIFIED_TIME'], {
  default: undefined,
})

export const ListSharedProjectsInputSchema = t.Object(
  {
    sortBy: t.Optional(t.Intersect([SharedResourceSortByTypeSchema, t.Unknown()])),
    sortOrder: t.Optional(t.Intersect([SortOrderTypeSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([PageSizeSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { title: 'ListSharedProjectsInput' },
)

export const ListSharedReportGroupsOutputSchema = t.Object({
  nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  reportGroups: t.Optional(t.Intersect([ReportGroupArnsSchema, t.Unknown()])),
})

export const ListSharedReportGroupsInputSchema = t.Object(
  {
    sortOrder: t.Optional(t.Intersect([SortOrderTypeSchema, t.Unknown()])),
    sortBy: t.Optional(t.Intersect([SharedResourceSortByTypeSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([PageSizeSchema, t.Unknown()])),
  },
  { title: 'ListSharedReportGroupsInput' },
)

export const SourceCredentialsInfoSchema = t.Object(
  {
    arn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    serverType: t.Optional(t.Intersect([ServerTypeSchema, t.Unknown()])),
    authType: t.Optional(t.Intersect([AuthTypeSchema, t.Unknown()])),
  },
  {
    description:
      ' Information about the credentials for a GitHub, GitHub Enterprise, or Bitbucket repository. ',
  },
)

export const SourceCredentialsInfosSchema = t.Array(SourceCredentialsInfoSchema)

export const ListSourceCredentialsOutputSchema = t.Object({
  sourceCredentialsInfos: t.Optional(t.Intersect([SourceCredentialsInfosSchema, t.Unknown()])),
})

export const ListSourceCredentialsInputSchema = t.Object(
  {},
  { title: 'ListSourceCredentialsInput' },
)

export const PutResourcePolicyOutputSchema = t.Object({
  resourceArn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
})

export const PutResourcePolicyInputSchema = t.Object(
  {
    policy: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
    resourceArn: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
  },
  { title: 'PutResourcePolicyInput' },
)

export const RetryBuildOutputSchema = t.Object({ build: t.Optional(BuildSchema) })

export const RetryBuildInputSchema = t.Object(
  { id: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])) },
  { title: 'RetryBuildInput' },
)

export const RetryBuildBatchOutputSchema = t.Object({ buildBatch: t.Optional(BuildBatchSchema) })

export const RetryBuildBatchTypeSchema = t.UnionEnum(['RETRY_ALL_BUILDS', 'RETRY_FAILED_BUILDS'], {
  default: undefined,
})

export const RetryBuildBatchInputSchema = t.Object(
  {
    id: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    retryType: t.Optional(t.Intersect([RetryBuildBatchTypeSchema, t.Unknown()])),
  },
  { title: 'RetryBuildBatchInput' },
)

export const StartBuildOutputSchema = t.Object({
  build: t.Optional(t.Intersect([BuildSchema, t.Unknown()])),
})

export const StartBuildInputSchema = t.Object(
  {
    projectName: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
    secondarySourcesOverride: t.Optional(t.Intersect([ProjectSourcesSchema, t.Unknown()])),
    secondarySourcesVersionOverride: t.Optional(
      t.Intersect([ProjectSecondarySourceVersionsSchema, t.Unknown()]),
    ),
    sourceVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    artifactsOverride: t.Optional(t.Intersect([ProjectArtifactsSchema, t.Unknown()])),
    secondaryArtifactsOverride: t.Optional(t.Intersect([ProjectArtifactsListSchema, t.Unknown()])),
    environmentVariablesOverride: t.Optional(
      t.Intersect([EnvironmentVariablesSchema, t.Unknown()]),
    ),
    sourceTypeOverride: t.Optional(t.Intersect([SourceTypeSchema, t.Unknown()])),
    sourceLocationOverride: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    sourceAuthOverride: t.Optional(t.Intersect([SourceAuthSchema, t.Unknown()])),
    gitCloneDepthOverride: t.Optional(t.Intersect([GitCloneDepthSchema, t.Unknown()])),
    gitSubmodulesConfigOverride: t.Optional(t.Intersect([GitSubmodulesConfigSchema, t.Unknown()])),
    buildspecOverride: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    insecureSslOverride: t.Optional(t.Intersect([WrapperBooleanSchema, t.Unknown()])),
    reportBuildStatusOverride: t.Optional(t.Intersect([WrapperBooleanSchema, t.Unknown()])),
    buildStatusConfigOverride: t.Optional(t.Intersect([BuildStatusConfigSchema, t.Unknown()])),
    environmentTypeOverride: t.Optional(t.Intersect([EnvironmentTypeSchema, t.Unknown()])),
    imageOverride: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    computeTypeOverride: t.Optional(t.Intersect([ComputeTypeSchema, t.Unknown()])),
    certificateOverride: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    cacheOverride: t.Optional(t.Intersect([ProjectCacheSchema, t.Unknown()])),
    serviceRoleOverride: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    privilegedModeOverride: t.Optional(t.Intersect([WrapperBooleanSchema, t.Unknown()])),
    timeoutInMinutesOverride: t.Optional(t.Intersect([TimeOutSchema, t.Unknown()])),
    queuedTimeoutInMinutesOverride: t.Optional(t.Intersect([TimeOutSchema, t.Unknown()])),
    encryptionKeyOverride: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    logsConfigOverride: t.Optional(t.Intersect([LogsConfigSchema, t.Unknown()])),
    registryCredentialOverride: t.Optional(t.Intersect([RegistryCredentialSchema, t.Unknown()])),
    imagePullCredentialsTypeOverride: t.Optional(
      t.Intersect([ImagePullCredentialsTypeSchema, t.Unknown()]),
    ),
    debugSessionEnabled: t.Optional(t.Intersect([WrapperBooleanSchema, t.Unknown()])),
  },
  { title: 'StartBuildInput' },
)

export const StartBuildBatchOutputSchema = t.Object({
  buildBatch: t.Optional(t.Intersect([BuildBatchSchema, t.Unknown()])),
})

export const StartBuildBatchInputSchema = t.Object(
  {
    projectName: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
    secondarySourcesOverride: t.Optional(t.Intersect([ProjectSourcesSchema, t.Unknown()])),
    secondarySourcesVersionOverride: t.Optional(
      t.Intersect([ProjectSecondarySourceVersionsSchema, t.Unknown()]),
    ),
    sourceVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    artifactsOverride: t.Optional(t.Intersect([ProjectArtifactsSchema, t.Unknown()])),
    secondaryArtifactsOverride: t.Optional(t.Intersect([ProjectArtifactsListSchema, t.Unknown()])),
    environmentVariablesOverride: t.Optional(
      t.Intersect([EnvironmentVariablesSchema, t.Unknown()]),
    ),
    sourceTypeOverride: t.Optional(t.Intersect([SourceTypeSchema, t.Unknown()])),
    sourceLocationOverride: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    sourceAuthOverride: t.Optional(t.Intersect([SourceAuthSchema, t.Unknown()])),
    gitCloneDepthOverride: t.Optional(t.Intersect([GitCloneDepthSchema, t.Unknown()])),
    gitSubmodulesConfigOverride: t.Optional(t.Intersect([GitSubmodulesConfigSchema, t.Unknown()])),
    buildspecOverride: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    insecureSslOverride: t.Optional(t.Intersect([WrapperBooleanSchema, t.Unknown()])),
    reportBuildBatchStatusOverride: t.Optional(t.Intersect([WrapperBooleanSchema, t.Unknown()])),
    environmentTypeOverride: t.Optional(t.Intersect([EnvironmentTypeSchema, t.Unknown()])),
    imageOverride: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    computeTypeOverride: t.Optional(t.Intersect([ComputeTypeSchema, t.Unknown()])),
    certificateOverride: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    cacheOverride: t.Optional(t.Intersect([ProjectCacheSchema, t.Unknown()])),
    serviceRoleOverride: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    privilegedModeOverride: t.Optional(t.Intersect([WrapperBooleanSchema, t.Unknown()])),
    buildTimeoutInMinutesOverride: t.Optional(t.Intersect([TimeOutSchema, t.Unknown()])),
    queuedTimeoutInMinutesOverride: t.Optional(t.Intersect([TimeOutSchema, t.Unknown()])),
    encryptionKeyOverride: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    logsConfigOverride: t.Optional(t.Intersect([LogsConfigSchema, t.Unknown()])),
    registryCredentialOverride: t.Optional(t.Intersect([RegistryCredentialSchema, t.Unknown()])),
    imagePullCredentialsTypeOverride: t.Optional(
      t.Intersect([ImagePullCredentialsTypeSchema, t.Unknown()]),
    ),
    buildBatchConfigOverride: t.Optional(t.Intersect([ProjectBuildBatchConfigSchema, t.Unknown()])),
    debugSessionEnabled: t.Optional(t.Intersect([WrapperBooleanSchema, t.Unknown()])),
  },
  { title: 'StartBuildBatchInput' },
)

export const StopBuildOutputSchema = t.Object({
  build: t.Optional(t.Intersect([BuildSchema, t.Unknown()])),
})

export const StopBuildInputSchema = t.Object(
  { id: t.Intersect([NonEmptyStringSchema, t.Unknown()]) },
  { title: 'StopBuildInput' },
)

export const StopBuildBatchOutputSchema = t.Object({ buildBatch: t.Optional(BuildBatchSchema) })

export const StopBuildBatchInputSchema = t.Object(
  { id: t.Intersect([NonEmptyStringSchema, t.Unknown()]) },
  { title: 'StopBuildBatchInput' },
)

export const UpdateProjectOutputSchema = t.Object({
  project: t.Optional(t.Intersect([ProjectSchema, t.Unknown()])),
})

export const UpdateProjectInputSchema = t.Object(
  {
    name: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
    description: t.Optional(t.Intersect([ProjectDescriptionSchema, t.Unknown()])),
    source: t.Optional(t.Intersect([ProjectSourceSchema, t.Unknown()])),
    secondarySources: t.Optional(t.Intersect([ProjectSourcesSchema, t.Unknown()])),
    sourceVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    secondarySourceVersions: t.Optional(
      t.Intersect([ProjectSecondarySourceVersionsSchema, t.Unknown()]),
    ),
    artifacts: t.Optional(t.Intersect([ProjectArtifactsSchema, t.Unknown()])),
    secondaryArtifacts: t.Optional(t.Intersect([ProjectArtifactsListSchema, t.Unknown()])),
    cache: t.Optional(t.Intersect([ProjectCacheSchema, t.Unknown()])),
    environment: t.Optional(t.Intersect([ProjectEnvironmentSchema, t.Unknown()])),
    serviceRole: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    timeoutInMinutes: t.Optional(t.Intersect([TimeOutSchema, t.Unknown()])),
    queuedTimeoutInMinutes: t.Optional(t.Intersect([TimeOutSchema, t.Unknown()])),
    encryptionKey: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    vpcConfig: t.Optional(t.Intersect([VpcConfigSchema, t.Unknown()])),
    badgeEnabled: t.Optional(t.Intersect([WrapperBooleanSchema, t.Unknown()])),
    logsConfig: t.Optional(t.Intersect([LogsConfigSchema, t.Unknown()])),
    fileSystemLocations: t.Optional(t.Intersect([ProjectFileSystemLocationsSchema, t.Unknown()])),
    buildBatchConfig: t.Optional(ProjectBuildBatchConfigSchema),
    concurrentBuildLimit: t.Optional(t.Intersect([WrapperIntSchema, t.Unknown()])),
  },
  { title: 'UpdateProjectInput' },
)

export const UpdateProjectVisibilityOutputSchema = t.Object({
  projectArn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  publicProjectAlias: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  projectVisibility: t.Optional(ProjectVisibilityTypeSchema),
})

export const UpdateProjectVisibilityInputSchema = t.Object(
  {
    projectArn: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
    projectVisibility: ProjectVisibilityTypeSchema,
    resourceAccessRole: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { title: 'UpdateProjectVisibilityInput' },
)

export const UpdateReportGroupOutputSchema = t.Object({
  reportGroup: t.Optional(t.Intersect([ReportGroupSchema, t.Unknown()])),
})

export const UpdateReportGroupInputSchema = t.Object(
  {
    arn: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
    exportConfig: t.Optional(t.Intersect([ReportExportConfigSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'UpdateReportGroupInput' },
)

export const UpdateWebhookOutputSchema = t.Object({
  webhook: t.Optional(t.Intersect([WebhookSchema, t.Unknown()])),
})

export const UpdateWebhookInputSchema = t.Object(
  {
    projectName: t.Intersect([ProjectNameSchema, t.Unknown()]),
    branchFilter: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    rotateSecret: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    filterGroups: t.Optional(t.Intersect([FilterGroupsSchema, t.Unknown()])),
    buildType: t.Optional(t.Intersect([WebhookBuildTypeSchema, t.Unknown()])),
  },
  { title: 'UpdateWebhookInput' },
)
