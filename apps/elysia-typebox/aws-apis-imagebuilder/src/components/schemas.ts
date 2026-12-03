import { t } from 'elysia'

export const NonEmptyStringSchema = t.String({ minLength: 1, maxLength: 1024 })

export const ClientTokenSchema = t.String({ minLength: 1, maxLength: 36 })

export const ImageBuildVersionArnSchema = t.String({
  pattern:
    '^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image/[a-z0-9-_]+/[0-9]+\\.[0-9]+\\.[0-9]+/[0-9]+$',
})

export const CancelImageCreationResponseSchema = t.Object({
  requestId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  clientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])),
  imageBuildVersionArn: t.Optional(t.Intersect([ImageBuildVersionArnSchema, t.Unknown()])),
})

export const ServiceExceptionSchema = t.Unknown()

export const ClientExceptionSchema = t.Unknown()

export const ServiceUnavailableExceptionSchema = t.Unknown()

export const InvalidRequestExceptionSchema = t.Unknown()

export const IdempotentParameterMismatchExceptionSchema = t.Unknown()

export const ForbiddenExceptionSchema = t.Unknown()

export const CallRateLimitExceededExceptionSchema = t.Unknown()

export const ResourceInUseExceptionSchema = t.Unknown()

export const ComponentBuildVersionArnSchema = t.String({
  pattern:
    '^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):component/[a-z0-9-_]+/[0-9]+\\.[0-9]+\\.[0-9]+/[0-9]+$',
})

export const CreateComponentResponseSchema = t.Object({
  requestId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  clientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])),
  componentBuildVersionArn: t.Optional(t.Intersect([ComponentBuildVersionArnSchema, t.Unknown()])),
})

export const OsVersionSchema = t.String({ minLength: 1 })

export const TagValueSchema = t.String({ maxLength: 256 })

export const InvalidVersionNumberExceptionSchema = t.Unknown()

export const InvalidParameterCombinationExceptionSchema = t.Unknown()

export const ServiceQuotaExceededExceptionSchema = t.Unknown()

export const ContainerRecipeArnSchema = t.String({
  pattern:
    '^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):container-recipe/[a-z0-9-_]+/[0-9]+\\.[0-9]+\\.[0-9]+$',
})

export const CreateContainerRecipeResponseSchema = t.Object({
  requestId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  clientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])),
  containerRecipeArn: t.Optional(t.Intersect([ContainerRecipeArnSchema, t.Unknown()])),
})

export const ComponentVersionArnOrBuildVersionArnSchema = t.String({
  pattern:
    '^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):component/[a-z0-9-_]+/(?:(?:([0-9]+|x)\\.([0-9]+|x)\\.([0-9]+|x))|(?:[0-9]+\\.[0-9]+\\.[0-9]+/[0-9]+))$',
})

export const ComponentParameterNameSchema = t.String({
  pattern: '[^\\x00]+',
  minLength: 1,
  maxLength: 256,
})

export const ComponentParameterValueSchema = t.String({ pattern: '[^\\x00]*', minLength: 0 })

export const ComponentParameterValueListSchema = t.Array(ComponentParameterValueSchema)

export const ComponentParameterSchema = t.Object(
  {
    name: t.Intersect([ComponentParameterNameSchema, t.Unknown()]),
    value: t.Intersect([ComponentParameterValueListSchema, t.Unknown()]),
  },
  { description: 'Contains a key/value pair that sets the named component parameter.' },
)

export const ComponentParameterListSchema = t.Array(ComponentParameterSchema, { minItems: 1 })

export const ComponentConfigurationSchema = t.Object(
  {
    componentArn: t.Intersect([ComponentVersionArnOrBuildVersionArnSchema, t.Unknown()]),
    parameters: t.Optional(t.Intersect([ComponentParameterListSchema, t.Unknown()])),
  },
  { description: 'Configuration details of the component.' },
)

export const NullableBooleanSchema = t.Boolean()

export const EbsIopsIntegerSchema = t.Integer({ minimum: 100, maximum: 64000 })

export const EbsVolumeSizeIntegerSchema = t.Integer({ minimum: 1, maximum: 16000 })

export const EbsVolumeTypeSchema = t.UnionEnum(
  ['standard', 'io1', 'io2', 'gp2', 'gp3', 'sc1', 'st1'],
  { default: undefined },
)

export const EbsVolumeThroughputSchema = t.Integer({ minimum: 125, maximum: 1000 })

export const EbsInstanceBlockDeviceSpecificationSchema = t.Object(
  {
    encrypted: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])),
    deleteOnTermination: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])),
    iops: t.Optional(t.Intersect([EbsIopsIntegerSchema, t.Unknown()])),
    kmsKeyId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    snapshotId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    volumeSize: t.Optional(t.Intersect([EbsVolumeSizeIntegerSchema, t.Unknown()])),
    volumeType: t.Optional(t.Intersect([EbsVolumeTypeSchema, t.Unknown()])),
    throughput: t.Optional(t.Intersect([EbsVolumeThroughputSchema, t.Unknown()])),
  },
  { description: 'Amazon EBS-specific block device mapping specifications.' },
)

export const EmptyStringSchema = t.String({ minLength: 0, maxLength: 0 })

export const InstanceBlockDeviceMappingSchema = t.Object(
  {
    deviceName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    ebs: t.Optional(t.Intersect([EbsInstanceBlockDeviceSpecificationSchema, t.Unknown()])),
    virtualName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    noDevice: t.Optional(t.Intersect([EmptyStringSchema, t.Unknown()])),
  },
  { description: 'Defines block device mappings for the instance used to configure your image.' },
)

export const InstanceBlockDeviceMappingsSchema = t.Array(InstanceBlockDeviceMappingSchema)

export const ContainerRepositoryServiceSchema = t.Literal('ECR')

export const ResourceAlreadyExistsExceptionSchema = t.Unknown()

export const DistributionConfigurationArnSchema = t.String({
  pattern:
    '^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):distribution-configuration/[a-z0-9-_]+$',
})

export const CreateDistributionConfigurationResponseSchema = t.Object({
  requestId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  clientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])),
  distributionConfigurationArn: t.Optional(
    t.Intersect([DistributionConfigurationArnSchema, t.Unknown()]),
  ),
})

export const AmiNameStringSchema = t.String({
  pattern: '^[-_A-Za-z0-9{][-_A-Za-z0-9\\s:{}\\.]+[-_A-Za-z0-9}]$',
  minLength: 1,
  maxLength: 127,
})

export const AccountIdSchema = t.String({ pattern: '^[0-9]{12}$' })

export const AccountListSchema = t.Array(AccountIdSchema, { minItems: 1, maxItems: 1536 })

export const TagMapSchema = t.Record(t.String(), TagValueSchema, {
  minProperties: 1,
  maxProperties: 50,
})

export const StringListSchema = t.Array(NonEmptyStringSchema)

export const OrganizationArnSchema = t.String({
  pattern: '^arn:aws[^:]*:organizations::[0-9]{12}:organization/o-[a-z0-9]{10,32}$',
})

export const OrganizationArnListSchema = t.Array(OrganizationArnSchema, {
  minItems: 1,
  maxItems: 25,
})

export const OrganizationalUnitArnSchema = t.String({
  pattern:
    '^arn:aws[^:]*:organizations::[0-9]{12}:ou/o-[a-z0-9]{10,32}/ou-[0-9a-z]{4,32}-[0-9a-z]{8,32}',
})

export const OrganizationalUnitArnListSchema = t.Array(OrganizationalUnitArnSchema, {
  minItems: 1,
  maxItems: 25,
})

export const LaunchPermissionConfigurationSchema = t.Object(
  {
    userIds: t.Optional(t.Intersect([AccountListSchema, t.Unknown()])),
    userGroups: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    organizationArns: t.Optional(t.Intersect([OrganizationArnListSchema, t.Unknown()])),
    organizationalUnitArns: t.Optional(t.Intersect([OrganizationalUnitArnListSchema, t.Unknown()])),
  },
  {
    description:
      'Describes the configuration for a launch permission. The launch permission modification request is sent to the <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_ModifyImageAttribute.html">Amazon EC2 ModifyImageAttribute</a> API on behalf of the user for each Region they have selected to distribute the AMI. To make an AMI public, set the launch permission authorized accounts to <code>all</code>. See the examples for making an AMI public at <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_ModifyImageAttribute.html">Amazon EC2 ModifyImageAttribute</a>.',
  },
)

export const AmiDistributionConfigurationSchema = t.Object(
  {
    name: t.Optional(t.Intersect([AmiNameStringSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    targetAccountIds: t.Optional(t.Intersect([AccountListSchema, t.Unknown()])),
    amiTags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
    kmsKeyId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    launchPermission: t.Optional(t.Intersect([LaunchPermissionConfigurationSchema, t.Unknown()])),
  },
  { description: 'Define and configure the output AMIs of the pipeline.' },
)

export const TargetContainerRepositorySchema = t.Object(
  {
    service: t.Intersect([ContainerRepositoryServiceSchema, t.Unknown()]),
    repositoryName: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
  },
  { description: 'The container repository where the output container image is stored.' },
)

export const ContainerDistributionConfigurationSchema = t.Object(
  {
    description: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    containerTags: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    targetRepository: t.Intersect([TargetContainerRepositorySchema, t.Unknown()]),
  },
  {
    description:
      'Container distribution settings for encryption, licensing, and sharing in a specific Region.',
  },
)

export const LicenseConfigurationArnSchema = t.String({
  pattern:
    '^arn:aws[^:]*:license-manager:[^:]+:[0-9]{12}:license-configuration:lic-[a-z0-9-_]{32}$',
})

export const LicenseConfigurationArnListSchema = t.Array(LicenseConfigurationArnSchema, {
  minItems: 1,
  maxItems: 50,
})

export const LaunchTemplateIdSchema = t.String({ pattern: '^lt-[a-z0-9-_]{17}$' })

export const BooleanSchema = t.Boolean()

export const LaunchTemplateConfigurationSchema = t.Object(
  {
    launchTemplateId: t.Intersect([LaunchTemplateIdSchema, t.Unknown()]),
    accountId: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
    setDefaultVersion: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { description: 'Identifies an Amazon EC2 launch template to use for a specific account.' },
)

export const LaunchTemplateConfigurationListSchema = t.Array(LaunchTemplateConfigurationSchema, {
  minItems: 1,
  maxItems: 100,
})

export const DiskImageFormatSchema = t.UnionEnum(['VMDK', 'RAW', 'VHD'], { default: undefined })

export const S3ExportConfigurationSchema = t.Object(
  {
    roleName: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
    diskImageFormat: t.Intersect([DiskImageFormatSchema, t.Unknown()]),
    s3Bucket: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
    s3Prefix: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  {
    description:
      'Properties that configure export from your build instance to a compatible file format for your VM.',
  },
)

export const TargetResourceCountSchema = t.Integer({ minimum: 1, maximum: 10000 })

export const FastLaunchSnapshotConfigurationSchema = t.Object(
  { targetResourceCount: t.Optional(t.Intersect([TargetResourceCountSchema, t.Unknown()])) },
  {
    description:
      'Configuration settings for creating and managing pre-provisioned snapshots for a fast-launch enabled Windows AMI.',
  },
)

export const MaxParallelLaunchesSchema = t.Integer({ minimum: 1, maximum: 10000 })

export const FastLaunchLaunchTemplateSpecificationSchema = t.Object(
  {
    launchTemplateId: t.Optional(t.Intersect([LaunchTemplateIdSchema, t.Unknown()])),
    launchTemplateName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    launchTemplateVersion: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Identifies the launch template that the associated Windows AMI uses for launching an instance when faster launching is enabled.</p> <note> <p>You can specify either the <code>launchTemplateName</code> or the <code>launchTemplateId</code>, but not both.</p> </note>',
  },
)

export const FastLaunchConfigurationSchema = t.Object(
  {
    enabled: t.Intersect([BooleanSchema, t.Unknown()]),
    snapshotConfiguration: t.Optional(
      t.Intersect([FastLaunchSnapshotConfigurationSchema, t.Unknown()]),
    ),
    maxParallelLaunches: t.Optional(t.Intersect([MaxParallelLaunchesSchema, t.Unknown()])),
    launchTemplate: t.Optional(
      t.Intersect([FastLaunchLaunchTemplateSpecificationSchema, t.Unknown()]),
    ),
    accountId: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
  },
  { description: 'Define and configure faster launching for output Windows AMIs.' },
)

export const FastLaunchConfigurationListSchema = t.Array(FastLaunchConfigurationSchema, {
  minItems: 1,
  maxItems: 1000,
})

export const DistributionSchema = t.Object(
  {
    region: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
    amiDistributionConfiguration: t.Optional(
      t.Intersect([AmiDistributionConfigurationSchema, t.Unknown()]),
    ),
    containerDistributionConfiguration: t.Optional(
      t.Intersect([ContainerDistributionConfigurationSchema, t.Unknown()]),
    ),
    licenseConfigurationArns: t.Optional(
      t.Intersect([LicenseConfigurationArnListSchema, t.Unknown()]),
    ),
    launchTemplateConfigurations: t.Optional(
      t.Intersect([LaunchTemplateConfigurationListSchema, t.Unknown()]),
    ),
    s3ExportConfiguration: t.Optional(t.Intersect([S3ExportConfigurationSchema, t.Unknown()])),
    fastLaunchConfigurations: t.Optional(
      t.Intersect([FastLaunchConfigurationListSchema, t.Unknown()]),
    ),
  },
  { description: 'Defines the settings for a specific Region.' },
)

export const CreateImageResponseSchema = t.Object({
  requestId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  clientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])),
  imageBuildVersionArn: t.Optional(t.Intersect([ImageBuildVersionArnSchema, t.Unknown()])),
})

export const ImageTestsTimeoutMinutesSchema = t.Integer({ minimum: 60, maximum: 1440 })

export const EcrConfigurationSchema = t.Object(
  {
    repositoryName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    containerTags: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
  },
  {
    description:
      'Settings that Image Builder uses to configure the ECR repository and the output container images that Amazon Inspector scans.',
  },
)

export const ImagePipelineArnSchema = t.String({
  pattern: '^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image-pipeline/[a-z0-9-_]+$',
})

export const CreateImagePipelineResponseSchema = t.Object({
  requestId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  clientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])),
  imagePipelineArn: t.Optional(t.Intersect([ImagePipelineArnSchema, t.Unknown()])),
})

export const TimezoneSchema = t.String({
  pattern: '[a-zA-Z0-9]{2,}(?:\\/[a-zA-z0-9-_+]+)*',
  minLength: 3,
  maxLength: 100,
})

export const PipelineExecutionStartConditionSchema = t.UnionEnum(
  ['EXPRESSION_MATCH_ONLY', 'EXPRESSION_MATCH_AND_DEPENDENCY_UPDATES_AVAILABLE'],
  { default: undefined },
)

export const ImageRecipeArnSchema = t.String({
  pattern:
    '^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image-recipe/[a-z0-9-_]+/[0-9]+\\.[0-9]+\\.[0-9]+$',
})

export const CreateImageRecipeResponseSchema = t.Object({
  requestId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  clientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])),
  imageRecipeArn: t.Optional(t.Intersect([ImageRecipeArnSchema, t.Unknown()])),
})

export const SystemsManagerAgentSchema = t.Object(
  { uninstallAfterBuild: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])) },
  { description: 'Contains settings for the Systems Manager agent on your build instance.' },
)

export const UserDataOverrideSchema = t.String({
  pattern: '^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$',
  minLength: 1,
  maxLength: 21847,
})

export const InfrastructureConfigurationArnSchema = t.String({
  pattern:
    '^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):infrastructure-configuration/[a-z0-9-_]+$',
})

export const CreateInfrastructureConfigurationResponseSchema = t.Object({
  requestId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  clientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])),
  infrastructureConfigurationArn: t.Optional(
    t.Intersect([InfrastructureConfigurationArnSchema, t.Unknown()]),
  ),
})

export const InstanceTypeSchema = t.String()

export const S3LogsSchema = t.Object(
  {
    s3BucketName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    s3KeyPrefix: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'Amazon S3 logging configuration.' },
)

export const HttpTokensSchema = t.String({ pattern: 'optional|required' })

export const HttpPutResponseHopLimitSchema = t.Integer({ minimum: 1, maximum: 64 })

export const DeleteComponentResponseSchema = t.Object({
  requestId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  componentBuildVersionArn: t.Optional(t.Intersect([ComponentBuildVersionArnSchema, t.Unknown()])),
})

export const ResourceDependencyExceptionSchema = t.Unknown()

export const DeleteContainerRecipeResponseSchema = t.Object({
  requestId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  containerRecipeArn: t.Optional(t.Intersect([ContainerRecipeArnSchema, t.Unknown()])),
})

export const DeleteDistributionConfigurationResponseSchema = t.Object({
  requestId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  distributionConfigurationArn: t.Optional(
    t.Intersect([DistributionConfigurationArnSchema, t.Unknown()]),
  ),
})

export const DeleteImageResponseSchema = t.Object({
  requestId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  imageBuildVersionArn: t.Optional(t.Intersect([ImageBuildVersionArnSchema, t.Unknown()])),
})

export const DeleteImagePipelineResponseSchema = t.Object({
  requestId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  imagePipelineArn: t.Optional(t.Intersect([ImagePipelineArnSchema, t.Unknown()])),
})

export const DeleteImageRecipeResponseSchema = t.Object({
  requestId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  imageRecipeArn: t.Optional(t.Intersect([ImageRecipeArnSchema, t.Unknown()])),
})

export const DeleteInfrastructureConfigurationResponseSchema = t.Object({
  requestId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  infrastructureConfigurationArn: t.Optional(
    t.Intersect([InfrastructureConfigurationArnSchema, t.Unknown()]),
  ),
})

export const ImageBuilderArnSchema = t.String({
  pattern:
    '^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):(?:image-recipe|container-recipe|infrastructure-configuration|distribution-configuration|component|image|image-pipeline|workflow\\/(?:build|test|distribution))/[a-z0-9-_]+(?:/(?:(?:x|[0-9]+)\\.(?:x|[0-9]+)\\.(?:x|[0-9]+))(?:/[0-9]+)?)?$',
})

export const ResourceNameSchema = t.String({
  pattern: '^[-_A-Za-z-0-9][-_A-Za-z0-9 ]{1,126}[-_A-Za-z-0-9]$',
})

export const VersionNumberSchema = t.String({ pattern: '^[0-9]+\\.[0-9]+\\.[0-9]+$' })

export const ComponentTypeSchema = t.UnionEnum(['BUILD', 'TEST'], { default: undefined })

export const PlatformSchema = t.UnionEnum(['Windows', 'Linux'], { default: undefined })

export const OsVersionListSchema = t.Array(OsVersionSchema, { minItems: 1, maxItems: 25 })

export const ComponentStatusSchema = t.Literal('DEPRECATED')

export const ComponentStateSchema = t.Object(
  {
    status: t.Optional(t.Intersect([ComponentStatusSchema, t.Unknown()])),
    reason: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  {
    description:
      'A group of fields that describe the current status of components that are no longer active.',
  },
)

export const ComponentParameterTypeSchema = t.String({
  pattern: '^String|Integer|Boolean|StringList$',
  minLength: 1,
  maxLength: 20,
})

export const ComponentParameterDescriptionSchema = t.String({
  pattern: '[^\\x00]+',
  minLength: 1,
  maxLength: 1024,
})

export const ComponentParameterDetailSchema = t.Object(
  {
    name: t.Intersect([ComponentParameterNameSchema, t.Unknown()]),
    type: t.Intersect([ComponentParameterTypeSchema, t.Unknown()]),
    defaultValue: t.Optional(t.Intersect([ComponentParameterValueListSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([ComponentParameterDescriptionSchema, t.Unknown()])),
  },
  {
    description:
      'Defines a parameter that is used to provide configuration details for the component.',
  },
)

export const ComponentParameterDetailListSchema = t.Array(ComponentParameterDetailSchema)

export const ComponentDataSchema = t.String()

export const DateTimeSchema = t.String()

export const ComponentSchema = t.Object(
  {
    arn: t.Optional(t.Intersect([ImageBuilderArnSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    version: t.Optional(t.Intersect([VersionNumberSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    changeDescription: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    type: t.Optional(t.Intersect([ComponentTypeSchema, t.Unknown()])),
    platform: t.Optional(t.Intersect([PlatformSchema, t.Unknown()])),
    supportedOsVersions: t.Optional(t.Intersect([OsVersionListSchema, t.Unknown()])),
    state: t.Optional(t.Intersect([ComponentStateSchema, t.Unknown()])),
    parameters: t.Optional(t.Intersect([ComponentParameterDetailListSchema, t.Unknown()])),
    owner: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    data: t.Optional(t.Intersect([ComponentDataSchema, t.Unknown()])),
    kmsKeyId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    encrypted: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])),
    dateCreated: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
    publisher: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    obfuscate: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { description: 'A detailed view of a component.' },
)

export const GetComponentResponseSchema = t.Object({
  requestId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  component: t.Optional(t.Intersect([ComponentSchema, t.Unknown()])),
})

export const ResourcePolicyDocumentSchema = t.String({ minLength: 1, maxLength: 30000 })

export const GetComponentPolicyResponseSchema = t.Object({
  requestId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  policy: t.Optional(t.Intersect([ResourcePolicyDocumentSchema, t.Unknown()])),
})

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const ContainerTypeSchema = t.Literal('DOCKER')

export const ComponentConfigurationListSchema = t.Array(ComponentConfigurationSchema, {
  minItems: 1,
})

export const InstanceConfigurationSchema = t.Object(
  {
    image: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    blockDeviceMappings: t.Optional(t.Intersect([InstanceBlockDeviceMappingsSchema, t.Unknown()])),
  },
  {
    description:
      'Defines a custom base AMI and block device mapping configurations of an instance used for building and testing container images.',
  },
)

export const DockerFileTemplateSchema = t.String()

export const ContainerRecipeSchema = t.Object(
  {
    arn: t.Optional(t.Intersect([ImageBuilderArnSchema, t.Unknown()])),
    containerType: t.Optional(t.Intersect([ContainerTypeSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    platform: t.Optional(t.Intersect([PlatformSchema, t.Unknown()])),
    owner: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    version: t.Optional(t.Intersect([VersionNumberSchema, t.Unknown()])),
    components: t.Optional(t.Intersect([ComponentConfigurationListSchema, t.Unknown()])),
    instanceConfiguration: t.Optional(t.Intersect([InstanceConfigurationSchema, t.Unknown()])),
    dockerfileTemplateData: t.Optional(t.Intersect([DockerFileTemplateSchema, t.Unknown()])),
    kmsKeyId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    encrypted: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])),
    parentImage: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    dateCreated: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
    workingDirectory: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    targetRepository: t.Optional(t.Intersect([TargetContainerRepositorySchema, t.Unknown()])),
  },
  { description: 'A container recipe.' },
)

export const GetContainerRecipeResponseSchema = t.Object({
  requestId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  containerRecipe: t.Optional(t.Intersect([ContainerRecipeSchema, t.Unknown()])),
})

export const GetContainerRecipePolicyResponseSchema = t.Object({
  requestId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  policy: t.Optional(t.Intersect([ResourcePolicyDocumentSchema, t.Unknown()])),
})

export const DistributionListSchema = t.Array(DistributionSchema)

export const DistributionTimeoutMinutesSchema = t.Integer({ minimum: 30, maximum: 720 })

export const DistributionConfigurationSchema = t.Object(
  {
    arn: t.Optional(t.Intersect([ImageBuilderArnSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    distributions: t.Optional(t.Intersect([DistributionListSchema, t.Unknown()])),
    timeoutMinutes: t.Intersect([DistributionTimeoutMinutesSchema, t.Unknown()]),
    dateCreated: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    dateUpdated: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  { description: 'A distribution configuration.' },
)

export const GetDistributionConfigurationResponseSchema = t.Object({
  requestId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  distributionConfiguration: t.Optional(
    t.Intersect([DistributionConfigurationSchema, t.Unknown()]),
  ),
})

export const ImageTypeSchema = t.UnionEnum(['AMI', 'DOCKER'], { default: undefined })

export const ImageStatusSchema = t.UnionEnum(
  [
    'PENDING',
    'CREATING',
    'BUILDING',
    'TESTING',
    'DISTRIBUTING',
    'INTEGRATING',
    'AVAILABLE',
    'CANCELLED',
    'FAILED',
    'DEPRECATED',
    'DELETED',
  ],
  { default: undefined },
)

export const ImageStateSchema = t.Object(
  {
    status: t.Optional(t.Intersect([ImageStatusSchema, t.Unknown()])),
    reason: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'Image status and the reason for that status.' },
)

export const AdditionalInstanceConfigurationSchema = t.Object(
  {
    systemsManagerAgent: t.Optional(t.Intersect([SystemsManagerAgentSchema, t.Unknown()])),
    userDataOverride: t.Optional(t.Intersect([UserDataOverrideSchema, t.Unknown()])),
  },
  {
    description:
      '<p>In addition to your infrastructure configuration, these settings provide an extra layer of control over your build instances. You can also specify commands to run on launch for all of your build instances.</p> <p>Image Builder does not automatically install the Systems Manager agent on Windows instances. If your base image includes the Systems Manager agent, then the AMI that you create will also include the agent. For Linux instances, if the base image does not already include the Systems Manager agent, Image Builder installs it. For Linux instances where Image Builder installs the Systems Manager agent, you can choose whether to keep it for the AMI that you create.</p>',
  },
)

export const ImageRecipeSchema = t.Object(
  {
    arn: t.Optional(t.Intersect([ImageBuilderArnSchema, t.Unknown()])),
    type: t.Optional(t.Intersect([ImageTypeSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    platform: t.Optional(t.Intersect([PlatformSchema, t.Unknown()])),
    owner: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    version: t.Optional(t.Intersect([VersionNumberSchema, t.Unknown()])),
    components: t.Optional(t.Intersect([ComponentConfigurationListSchema, t.Unknown()])),
    parentImage: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    blockDeviceMappings: t.Optional(t.Intersect([InstanceBlockDeviceMappingsSchema, t.Unknown()])),
    dateCreated: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
    workingDirectory: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    additionalInstanceConfiguration: t.Optional(
      t.Intersect([AdditionalInstanceConfigurationSchema, t.Unknown()]),
    ),
  },
  { description: 'An image recipe.' },
)

export const ArnSchema = t.String()

export const InstanceTypeListSchema = t.Array(InstanceTypeSchema)

export const InstanceProfileNameTypeSchema = t.String({
  pattern: '^[\\w+=,.@-]+$',
  minLength: 1,
  maxLength: 256,
})

export const SecurityGroupIdsSchema = t.Array(NonEmptyStringSchema)

export const LoggingSchema = t.Object(
  { s3Logs: t.Optional(t.Intersect([S3LogsSchema, t.Unknown()])) },
  { description: 'Logging configuration defines where Image Builder uploads your logs.' },
)

export const ResourceTagMapSchema = t.Record(t.String(), TagValueSchema, {
  minProperties: 1,
  maxProperties: 30,
})

export const InstanceMetadataOptionsSchema = t.Object(
  {
    httpTokens: t.Optional(t.Intersect([HttpTokensSchema, t.Unknown()])),
    httpPutResponseHopLimit: t.Optional(t.Intersect([HttpPutResponseHopLimitSchema, t.Unknown()])),
  },
  {
    description:
      'The instance metadata options that apply to the HTTP requests that pipeline builds use to launch EC2 build and test instances. For more information about instance metadata options, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/configuring-instance-metadata-options.html">Configure the instance metadata options</a> in the <i> <i>Amazon EC2 User Guide</i> </i> for Linux instances, or <a href="https://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/configuring-instance-metadata-options.html">Configure the instance metadata options</a> in the <i> <i>Amazon EC2 Windows Guide</i> </i> for Windows instances.',
  },
)

export const InfrastructureConfigurationSchema = t.Object(
  {
    arn: t.Optional(t.Intersect([ImageBuilderArnSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    instanceTypes: t.Optional(t.Intersect([InstanceTypeListSchema, t.Unknown()])),
    instanceProfileName: t.Optional(t.Intersect([InstanceProfileNameTypeSchema, t.Unknown()])),
    securityGroupIds: t.Optional(t.Intersect([SecurityGroupIdsSchema, t.Unknown()])),
    subnetId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    logging: t.Optional(t.Intersect([LoggingSchema, t.Unknown()])),
    keyPair: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    terminateInstanceOnFailure: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])),
    snsTopicArn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    dateCreated: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    dateUpdated: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    resourceTags: t.Optional(t.Intersect([ResourceTagMapSchema, t.Unknown()])),
    instanceMetadataOptions: t.Optional(t.Intersect([InstanceMetadataOptionsSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  { description: 'Details of the infrastructure configuration.' },
)

export const ImageTestsConfigurationSchema = t.Object(
  {
    imageTestsEnabled: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])),
    timeoutMinutes: t.Optional(t.Intersect([ImageTestsTimeoutMinutesSchema, t.Unknown()])),
  },
  {
    description:
      'Configure image tests for your pipeline build. Tests run after building the image, to verify that the AMI or container image is valid before distributing it.',
  },
)

export const AmiSchema = t.Object(
  {
    region: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    image: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    state: t.Optional(ImageStateSchema),
    accountId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'Details of an Amazon EC2 AMI.' },
)

export const AmiListSchema = t.Array(AmiSchema)

export const ContainerSchema = t.Object(
  {
    region: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    imageUris: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
  },
  { description: 'A container encapsulates the runtime environment for an application.' },
)

export const ContainerListSchema = t.Array(ContainerSchema)

export const OutputResourcesSchema = t.Object(
  {
    amis: t.Optional(t.Intersect([AmiListSchema, t.Unknown()])),
    containers: t.Optional(t.Intersect([ContainerListSchema, t.Unknown()])),
  },
  { description: 'The resources produced by this image.' },
)

export const BuildTypeSchema = t.UnionEnum(['USER_INITIATED', 'SCHEDULED', 'IMPORT'], {
  default: undefined,
})

export const ImageSourceSchema = t.UnionEnum(
  ['AMAZON_MANAGED', 'AWS_MARKETPLACE', 'IMPORTED', 'CUSTOM'],
  { default: undefined },
)

export const ImageScanStatusSchema = t.UnionEnum(
  ['PENDING', 'SCANNING', 'COLLECTING', 'COMPLETED', 'ABANDONED', 'FAILED', 'TIMED_OUT'],
  { default: undefined },
)

export const ImageScanStateSchema = t.Object(
  {
    status: t.Optional(t.Intersect([ImageScanStatusSchema, t.Unknown()])),
    reason: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  {
    description:
      'Shows the vulnerability scan status for a specific image, and the reason for that status.',
  },
)

export const ImageScanningConfigurationSchema = t.Object(
  {
    imageScanningEnabled: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])),
    ecrConfiguration: t.Optional(t.Intersect([EcrConfigurationSchema, t.Unknown()])),
  },
  { description: 'Contains settings for Image Builder image resource and container image scans.' },
)

export const ImageSchema = t.Object(
  {
    arn: t.Optional(t.Intersect([ImageBuilderArnSchema, t.Unknown()])),
    type: t.Optional(t.Intersect([ImageTypeSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    version: t.Optional(t.Intersect([VersionNumberSchema, t.Unknown()])),
    platform: t.Optional(t.Intersect([PlatformSchema, t.Unknown()])),
    enhancedImageMetadataEnabled: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])),
    osVersion: t.Optional(t.Intersect([OsVersionSchema, t.Unknown()])),
    state: t.Optional(t.Intersect([ImageStateSchema, t.Unknown()])),
    imageRecipe: t.Optional(t.Intersect([ImageRecipeSchema, t.Unknown()])),
    containerRecipe: t.Optional(t.Intersect([ContainerRecipeSchema, t.Unknown()])),
    sourcePipelineName: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    sourcePipelineArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    infrastructureConfiguration: t.Optional(
      t.Intersect([InfrastructureConfigurationSchema, t.Unknown()]),
    ),
    distributionConfiguration: t.Optional(
      t.Intersect([DistributionConfigurationSchema, t.Unknown()]),
    ),
    imageTestsConfiguration: t.Optional(t.Intersect([ImageTestsConfigurationSchema, t.Unknown()])),
    dateCreated: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    outputResources: t.Optional(t.Intersect([OutputResourcesSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
    buildType: t.Optional(t.Intersect([BuildTypeSchema, t.Unknown()])),
    imageSource: t.Optional(t.Intersect([ImageSourceSchema, t.Unknown()])),
    scanState: t.Optional(t.Intersect([ImageScanStateSchema, t.Unknown()])),
    imageScanningConfiguration: t.Optional(
      t.Intersect([ImageScanningConfigurationSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'An Image Builder image. You must specify exactly one recipe for the image – either a container recipe (<code>containerRecipe</code>), which creates a container image, or an image recipe (<code>imageRecipe</code>), which creates an AMI.',
  },
)

export const GetImageResponseSchema = t.Object({
  requestId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  image: t.Optional(t.Intersect([ImageSchema, t.Unknown()])),
})

export const ScheduleSchema = t.Object(
  {
    scheduleExpression: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    timezone: t.Optional(t.Intersect([TimezoneSchema, t.Unknown()])),
    pipelineExecutionStartCondition: t.Optional(
      t.Intersect([PipelineExecutionStartConditionSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'A schedule configures how often and when a pipeline will automatically create a new image.',
  },
)

export const PipelineStatusSchema = t.UnionEnum(['DISABLED', 'ENABLED'], { default: undefined })

export const ImagePipelineSchema = t.Object(
  {
    arn: t.Optional(t.Intersect([ImageBuilderArnSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    platform: t.Optional(t.Intersect([PlatformSchema, t.Unknown()])),
    enhancedImageMetadataEnabled: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])),
    imageRecipeArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    containerRecipeArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    infrastructureConfigurationArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    distributionConfigurationArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    imageTestsConfiguration: t.Optional(t.Intersect([ImageTestsConfigurationSchema, t.Unknown()])),
    schedule: t.Optional(t.Intersect([ScheduleSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([PipelineStatusSchema, t.Unknown()])),
    dateCreated: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    dateUpdated: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    dateLastRun: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    dateNextRun: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
    imageScanningConfiguration: t.Optional(
      t.Intersect([ImageScanningConfigurationSchema, t.Unknown()]),
    ),
  },
  { description: 'Details of an image pipeline.' },
)

export const GetImagePipelineResponseSchema = t.Object({
  requestId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  imagePipeline: t.Optional(t.Intersect([ImagePipelineSchema, t.Unknown()])),
})

export const GetImagePolicyResponseSchema = t.Object({
  requestId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  policy: t.Optional(t.Intersect([ResourcePolicyDocumentSchema, t.Unknown()])),
})

export const GetImageRecipeResponseSchema = t.Object({
  requestId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  imageRecipe: t.Optional(t.Intersect([ImageRecipeSchema, t.Unknown()])),
})

export const GetImageRecipePolicyResponseSchema = t.Object({
  requestId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  policy: t.Optional(t.Intersect([ResourcePolicyDocumentSchema, t.Unknown()])),
})

export const GetInfrastructureConfigurationResponseSchema = t.Object(
  {
    requestId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    infrastructureConfiguration: t.Optional(
      t.Intersect([InfrastructureConfigurationSchema, t.Unknown()]),
    ),
  },
  { description: 'GetInfrastructureConfiguration response object.' },
)

export const WorkflowBuildVersionArnSchema = t.String({
  pattern:
    '^arn:aws(?:-[a-z]+)*:imagebuilder:[a-z]{2,}(?:-[a-z]+)+-[0-9]+:(?:[0-9]{12}|aws):workflow/(build|test|distribution)/[a-z0-9-_]+/[0-9]+\\.[0-9]+\\.[0-9]+/[0-9]+$',
  maxLength: 1024,
})

export const WorkflowExecutionIdSchema = t.String({
  pattern: '^wf-[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
})

export const WorkflowTypeSchema = t.UnionEnum(['BUILD', 'TEST', 'DISTRIBUTION'], {
  default: undefined,
})

export const WorkflowExecutionStatusSchema = t.UnionEnum(
  [
    'PENDING',
    'SKIPPED',
    'RUNNING',
    'COMPLETED',
    'FAILED',
    'ROLLBACK_IN_PROGRESS',
    'ROLLBACK_COMPLETED',
  ],
  { default: undefined },
)

export const WorkflowExecutionMessageSchema = t.String({ minLength: 0, maxLength: 500 })

export const WorkflowStepCountSchema = t.Integer({ maximum: 9007199254740991 })

export const GetWorkflowExecutionResponseSchema = t.Object({
  requestId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  workflowBuildVersionArn: t.Optional(t.Intersect([WorkflowBuildVersionArnSchema, t.Unknown()])),
  workflowExecutionId: t.Optional(t.Intersect([WorkflowExecutionIdSchema, t.Unknown()])),
  imageBuildVersionArn: t.Optional(t.Intersect([ImageBuildVersionArnSchema, t.Unknown()])),
  type: t.Optional(t.Intersect([WorkflowTypeSchema, t.Unknown()])),
  status: t.Optional(t.Intersect([WorkflowExecutionStatusSchema, t.Unknown()])),
  message: t.Optional(t.Intersect([WorkflowExecutionMessageSchema, t.Unknown()])),
  totalStepCount: t.Optional(t.Intersect([WorkflowStepCountSchema, t.Unknown()])),
  totalStepsSucceeded: t.Optional(t.Intersect([WorkflowStepCountSchema, t.Unknown()])),
  totalStepsFailed: t.Optional(t.Intersect([WorkflowStepCountSchema, t.Unknown()])),
  totalStepsSkipped: t.Optional(t.Intersect([WorkflowStepCountSchema, t.Unknown()])),
  startTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
  endTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
})

export const WorkflowStepExecutionIdSchema = t.String({
  pattern: '^step-[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
})

export const WorkflowStepNameSchema = t.String({ pattern: '^[A-Za-z][A-Za-z0-9-_]{1,99}$' })

export const WorkflowStepDescriptionSchema = t.String({ minLength: 0, maxLength: 500 })

export const WorkflowStepActionSchema = t.String({ pattern: '^[A-Za-z][A-Za-z0-9-_]{1,99}$' })

export const WorkflowStepExecutionStatusSchema = t.UnionEnum(
  ['PENDING', 'SKIPPED', 'RUNNING', 'COMPLETED', 'FAILED'],
  { default: undefined },
)

export const WorkflowStepExecutionRollbackStatusSchema = t.UnionEnum(
  ['RUNNING', 'COMPLETED', 'SKIPPED', 'FAILED'],
  { default: undefined },
)

export const WorkflowStepMessageSchema = t.String({ minLength: 0, maxLength: 500 })

export const WorkflowStepInputsSchema = t.String()

export const WorkflowStepOutputsSchema = t.String()

export const WorkflowStepTimeoutSecondsIntegerSchema = t.Integer({ minimum: 0, maximum: 43200 })

export const GetWorkflowStepExecutionResponseSchema = t.Object({
  requestId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  stepExecutionId: t.Optional(t.Intersect([WorkflowStepExecutionIdSchema, t.Unknown()])),
  workflowBuildVersionArn: t.Optional(t.Intersect([WorkflowBuildVersionArnSchema, t.Unknown()])),
  workflowExecutionId: t.Optional(t.Intersect([WorkflowExecutionIdSchema, t.Unknown()])),
  imageBuildVersionArn: t.Optional(t.Intersect([ImageBuildVersionArnSchema, t.Unknown()])),
  name: t.Optional(t.Intersect([WorkflowStepNameSchema, t.Unknown()])),
  description: t.Optional(t.Intersect([WorkflowStepDescriptionSchema, t.Unknown()])),
  action: t.Optional(t.Intersect([WorkflowStepActionSchema, t.Unknown()])),
  status: t.Optional(t.Intersect([WorkflowStepExecutionStatusSchema, t.Unknown()])),
  rollbackStatus: t.Optional(t.Intersect([WorkflowStepExecutionRollbackStatusSchema, t.Unknown()])),
  message: t.Optional(t.Intersect([WorkflowStepMessageSchema, t.Unknown()])),
  inputs: t.Optional(t.Intersect([WorkflowStepInputsSchema, t.Unknown()])),
  outputs: t.Optional(t.Intersect([WorkflowStepOutputsSchema, t.Unknown()])),
  startTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
  endTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
  onFailure: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  timeoutSeconds: t.Optional(t.Intersect([WorkflowStepTimeoutSecondsIntegerSchema, t.Unknown()])),
})

export const ImportComponentResponseSchema = t.Object({
  requestId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  clientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])),
  componentBuildVersionArn: t.Optional(t.Intersect([ComponentBuildVersionArnSchema, t.Unknown()])),
})

export const ImportVmImageResponseSchema = t.Object({
  requestId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  imageArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  clientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])),
})

export const ComponentSummarySchema = t.Object(
  {
    arn: t.Optional(t.Intersect([ImageBuilderArnSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    version: t.Optional(t.Intersect([VersionNumberSchema, t.Unknown()])),
    platform: t.Optional(t.Intersect([PlatformSchema, t.Unknown()])),
    supportedOsVersions: t.Optional(t.Intersect([OsVersionListSchema, t.Unknown()])),
    state: t.Optional(t.Intersect([ComponentStateSchema, t.Unknown()])),
    type: t.Optional(t.Intersect([ComponentTypeSchema, t.Unknown()])),
    owner: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    changeDescription: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    dateCreated: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
    publisher: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    obfuscate: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { description: 'A high-level summary of a component.' },
)

export const ComponentSummaryListSchema = t.Array(ComponentSummarySchema)

export const PaginationTokenSchema = t.String({ minLength: 1, maxLength: 65535 })

export const ListComponentBuildVersionsResponseSchema = t.Object({
  requestId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  componentSummaryList: t.Optional(t.Intersect([ComponentSummaryListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const InvalidPaginationTokenExceptionSchema = t.Unknown()

export const ComponentVersionSchema = t.Object(
  {
    arn: t.Optional(t.Intersect([ImageBuilderArnSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    version: t.Optional(t.Intersect([VersionNumberSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    platform: t.Optional(t.Intersect([PlatformSchema, t.Unknown()])),
    supportedOsVersions: t.Optional(t.Intersect([OsVersionListSchema, t.Unknown()])),
    type: t.Optional(t.Intersect([ComponentTypeSchema, t.Unknown()])),
    owner: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    dateCreated: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
  },
  {
    description:
      'The defining characteristics of a specific version of an Amazon Web Services TOE component.',
  },
)

export const ComponentVersionListSchema = t.Array(ComponentVersionSchema)

export const ListComponentsResponseSchema = t.Object({
  requestId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  componentVersionList: t.Optional(t.Intersect([ComponentVersionListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const FilterNameSchema = t.String({ pattern: '^[a-zA-Z]{1,1024}$' })

export const FilterValueSchema = t.String({ pattern: '^[0-9a-zA-Z./_ :-]{1,1024}$' })

export const FilterValuesSchema = t.Array(FilterValueSchema, { minItems: 1, maxItems: 10 })

export const FilterSchema = t.Object(
  {
    name: t.Optional(t.Intersect([FilterNameSchema, t.Unknown()])),
    values: t.Optional(t.Intersect([FilterValuesSchema, t.Unknown()])),
  },
  {
    description:
      'A filter name and value pair that is used to return a more specific list of results from a list operation. Filters can be used to match a set of resources by specific criteria, such as tags, attributes, or IDs.',
  },
)

export const ContainerRecipeSummarySchema = t.Object(
  {
    arn: t.Optional(t.Intersect([ImageBuilderArnSchema, t.Unknown()])),
    containerType: t.Optional(t.Intersect([ContainerTypeSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    platform: t.Optional(t.Intersect([PlatformSchema, t.Unknown()])),
    owner: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    parentImage: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    dateCreated: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  { description: 'A summary of a container recipe' },
)

export const ContainerRecipeSummaryListSchema = t.Array(ContainerRecipeSummarySchema)

export const ListContainerRecipesResponseSchema = t.Object({
  requestId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  containerRecipeSummaryList: t.Optional(
    t.Intersect([ContainerRecipeSummaryListSchema, t.Unknown()]),
  ),
  nextToken: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
})

export const RegionListSchema = t.Array(NonEmptyStringSchema)

export const DistributionConfigurationSummarySchema = t.Object(
  {
    arn: t.Optional(t.Intersect([ImageBuilderArnSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    dateCreated: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    dateUpdated: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
    regions: t.Optional(t.Intersect([RegionListSchema, t.Unknown()])),
  },
  { description: 'A high-level overview of a distribution configuration.' },
)

export const DistributionConfigurationSummaryListSchema = t.Array(
  DistributionConfigurationSummarySchema,
)

export const ListDistributionConfigurationsResponseSchema = t.Object({
  requestId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  distributionConfigurationSummaryList: t.Optional(
    t.Intersect([DistributionConfigurationSummaryListSchema, t.Unknown()]),
  ),
  nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const ImageSummarySchema = t.Object(
  {
    arn: t.Optional(t.Intersect([ImageBuilderArnSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    type: t.Optional(t.Intersect([ImageTypeSchema, t.Unknown()])),
    version: t.Optional(t.Intersect([VersionNumberSchema, t.Unknown()])),
    platform: t.Optional(t.Intersect([PlatformSchema, t.Unknown()])),
    osVersion: t.Optional(t.Intersect([OsVersionSchema, t.Unknown()])),
    state: t.Optional(t.Intersect([ImageStateSchema, t.Unknown()])),
    owner: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    dateCreated: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    outputResources: t.Optional(t.Intersect([OutputResourcesSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
    buildType: t.Optional(t.Intersect([BuildTypeSchema, t.Unknown()])),
    imageSource: t.Optional(t.Intersect([ImageSourceSchema, t.Unknown()])),
  },
  { description: 'An image summary.' },
)

export const ImageSummaryListSchema = t.Array(ImageSummarySchema)

export const ListImageBuildVersionsResponseSchema = t.Object({
  requestId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  imageSummaryList: t.Optional(t.Intersect([ImageSummaryListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const ImagePackageSchema = t.Object(
  {
    packageName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    packageVersion: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'Represents a package installed on an Image Builder image.' },
)

export const ImagePackageListSchema = t.Array(ImagePackageSchema)

export const ListImagePackagesResponseSchema = t.Object({
  requestId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  imagePackageList: t.Optional(t.Intersect([ImagePackageListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const ListImagePipelineImagesResponseSchema = t.Object({
  requestId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  imageSummaryList: t.Optional(t.Intersect([ImageSummaryListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const ImagePipelineListSchema = t.Array(ImagePipelineSchema)

export const ListImagePipelinesResponseSchema = t.Object({
  requestId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  imagePipelineList: t.Optional(t.Intersect([ImagePipelineListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const ImageRecipeSummarySchema = t.Object(
  {
    arn: t.Optional(t.Intersect([ImageBuilderArnSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    platform: t.Optional(t.Intersect([PlatformSchema, t.Unknown()])),
    owner: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    parentImage: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    dateCreated: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  { description: 'A summary of an image recipe.' },
)

export const ImageRecipeSummaryListSchema = t.Array(ImageRecipeSummarySchema)

export const ListImageRecipesResponseSchema = t.Object({
  requestId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  imageRecipeSummaryList: t.Optional(t.Intersect([ImageRecipeSummaryListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const SeverityCountNumberSchema = t.Integer({ maximum: 9007199254740991 })

export const SeverityCountsSchema = t.Object(
  {
    all: t.Optional(t.Intersect([SeverityCountNumberSchema, t.Unknown()])),
    critical: t.Optional(t.Intersect([SeverityCountNumberSchema, t.Unknown()])),
    high: t.Optional(t.Intersect([SeverityCountNumberSchema, t.Unknown()])),
    medium: t.Optional(t.Intersect([SeverityCountNumberSchema, t.Unknown()])),
  },
  {
    description:
      'Includes counts by severity level for medium severity and higher level findings, plus a total for all of the findings for the specified filter.',
  },
)

export const AccountAggregationSchema = t.Object(
  {
    accountId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    severityCounts: t.Optional(t.Intersect([SeverityCountsSchema, t.Unknown()])),
  },
  {
    description:
      'Contains counts of vulnerability findings from image scans that run when you create new Image Builder images, or build new versions of existing images. The vulnerability counts are grouped by severity level. The counts are aggregated across resources to create the final tally for the account that owns them.',
  },
)

export const ImageAggregationSchema = t.Object(
  {
    imageBuildVersionArn: t.Optional(t.Intersect([ImageBuildVersionArnSchema, t.Unknown()])),
    severityCounts: t.Optional(t.Intersect([SeverityCountsSchema, t.Unknown()])),
  },
  { description: 'Contains vulnerability counts for a specific image.' },
)

export const ImagePipelineAggregationSchema = t.Object(
  {
    imagePipelineArn: t.Optional(t.Intersect([ImagePipelineArnSchema, t.Unknown()])),
    severityCounts: t.Optional(t.Intersect([SeverityCountsSchema, t.Unknown()])),
  },
  { description: 'Contains vulnerability counts for a specific image pipeline.' },
)

export const VulnerabilityIdAggregationSchema = t.Object(
  {
    vulnerabilityId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    severityCounts: t.Optional(t.Intersect([SeverityCountsSchema, t.Unknown()])),
  },
  { description: 'Includes counts of image and pipeline resource findings by vulnerability.' },
)

export const ImageScanFindingAggregationSchema = t.Object(
  {
    accountAggregation: t.Optional(t.Intersect([AccountAggregationSchema, t.Unknown()])),
    imageAggregation: t.Optional(t.Intersect([ImageAggregationSchema, t.Unknown()])),
    imagePipelineAggregation: t.Optional(
      t.Intersect([ImagePipelineAggregationSchema, t.Unknown()]),
    ),
    vulnerabilityIdAggregation: t.Optional(
      t.Intersect([VulnerabilityIdAggregationSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'This returns exactly one type of aggregation, based on the filter that Image Builder applies in its API action.',
  },
)

export const ImageScanFindingAggregationsListSchema = t.Array(ImageScanFindingAggregationSchema)

export const ListImageScanFindingAggregationsResponseSchema = t.Object({
  requestId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  aggregationType: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  responses: t.Optional(t.Intersect([ImageScanFindingAggregationsListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const RemediationRecommendationSchema = t.Object(
  {
    text: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    url: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'Details about the recommended course of action to remediate the finding.' },
)

export const RemediationSchema = t.Object(
  { recommendation: t.Optional(t.Intersect([RemediationRecommendationSchema, t.Unknown()])) },
  { description: 'Information about how to remediate a finding.' },
)

export const DateTimeTimestampSchema = t.Date()

export const NonNegativeDoubleSchema = t.Number({ format: 'double', minimum: 0 })

export const CvssScoreAdjustmentSchema = t.Object(
  {
    metric: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    reason: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  {
    description:
      'Details about an adjustment that Amazon Inspector made to the CVSS score for a finding.',
  },
)

export const CvssScoreAdjustmentListSchema = t.Array(CvssScoreAdjustmentSchema)

export const CvssScoreDetailsSchema = t.Object(
  {
    scoreSource: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    cvssSource: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    version: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    score: t.Optional(t.Intersect([NonNegativeDoubleSchema, t.Unknown()])),
    scoringVector: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    adjustments: t.Optional(t.Intersect([CvssScoreAdjustmentListSchema, t.Unknown()])),
  },
  {
    description:
      'Details about the source of the score, and the factors that determined the adjustments to create the final score.',
  },
)

export const InspectorScoreDetailsSchema = t.Object(
  { adjustedCvss: t.Optional(t.Intersect([CvssScoreDetailsSchema, t.Unknown()])) },
  {
    description:
      'Information about the factors that influenced the score that Amazon Inspector assigned for a finding.',
  },
)

export const VulnerabilityIdSchema = t.String()

export const SourceLayerHashSchema = t.String()

export const PackageEpochSchema = t.Integer({ maximum: 9007199254740991 })

export const PackageArchitectureSchema = t.String()

export const VulnerablePackageSchema = t.Object(
  {
    name: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    version: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    sourceLayerHash: t.Optional(t.Intersect([SourceLayerHashSchema, t.Unknown()])),
    epoch: t.Optional(t.Intersect([PackageEpochSchema, t.Unknown()])),
    release: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    arch: t.Optional(t.Intersect([PackageArchitectureSchema, t.Unknown()])),
    packageManager: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    filePath: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    fixedInVersion: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    remediation: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  {
    description:
      'Information about a vulnerable package that Amazon Inspector identifies in a finding.',
  },
)

export const VulnerablePackageListSchema = t.Array(VulnerablePackageSchema)

export const CvssScoreSchema = t.Object(
  {
    baseScore: t.Optional(t.Intersect([NonNegativeDoubleSchema, t.Unknown()])),
    scoringVector: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    version: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    source: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  {
    description:
      'Amazon Inspector generates a risk score for each finding. This score helps you to prioritize findings, to focus on the most critical findings and the most vulnerable resources. The score uses the Common Vulnerability Scoring System (CVSS) format. This format is a modification of the base CVSS score that the National Vulnerability Database (NVD) provides. For more information about severity levels, see <a href="https://docs.aws.amazon.com/inspector/latest/user/findings-understanding-severity.html">Severity levels for Amazon Inspector findings</a> in the <i>Amazon Inspector User Guide</i>.',
  },
)

export const CvssScoreListSchema = t.Array(CvssScoreSchema)

export const VulnerabilityIdListSchema = t.Array(VulnerabilityIdSchema)

export const NonEmptyStringListSchema = t.Array(NonEmptyStringSchema, { minItems: 1 })

export const PackageVulnerabilityDetailsSchema = t.Object(
  {
    vulnerabilityId: t.Intersect([VulnerabilityIdSchema, t.Unknown()]),
    vulnerablePackages: t.Optional(t.Intersect([VulnerablePackageListSchema, t.Unknown()])),
    source: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    cvss: t.Optional(t.Intersect([CvssScoreListSchema, t.Unknown()])),
    relatedVulnerabilities: t.Optional(t.Intersect([VulnerabilityIdListSchema, t.Unknown()])),
    sourceUrl: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    vendorSeverity: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    vendorCreatedAt: t.Optional(t.Intersect([DateTimeTimestampSchema, t.Unknown()])),
    vendorUpdatedAt: t.Optional(t.Intersect([DateTimeTimestampSchema, t.Unknown()])),
    referenceUrls: t.Optional(t.Intersect([NonEmptyStringListSchema, t.Unknown()])),
  },
  { description: 'Information about package vulnerability findings.' },
)

export const ImageScanFindingSchema = t.Object(
  {
    awsAccountId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    imageBuildVersionArn: t.Optional(t.Intersect([ImageBuildVersionArnSchema, t.Unknown()])),
    imagePipelineArn: t.Optional(t.Intersect([ImagePipelineArnSchema, t.Unknown()])),
    type: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    title: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    remediation: t.Optional(t.Intersect([RemediationSchema, t.Unknown()])),
    severity: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    firstObservedAt: t.Optional(t.Intersect([DateTimeTimestampSchema, t.Unknown()])),
    updatedAt: t.Optional(t.Intersect([DateTimeTimestampSchema, t.Unknown()])),
    inspectorScore: t.Optional(t.Intersect([NonNegativeDoubleSchema, t.Unknown()])),
    inspectorScoreDetails: t.Optional(t.Intersect([InspectorScoreDetailsSchema, t.Unknown()])),
    packageVulnerabilityDetails: t.Optional(
      t.Intersect([PackageVulnerabilityDetailsSchema, t.Unknown()]),
    ),
    fixAvailable: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'Contains details about a vulnerability scan finding.' },
)

export const ImageScanFindingsListSchema = t.Array(ImageScanFindingSchema, { maxItems: 25 })

export const ListImageScanFindingsResponseSchema = t.Object({
  requestId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  findings: t.Optional(t.Intersect([ImageScanFindingsListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const ImageScanFindingsFilterValuesSchema = t.Array(FilterValueSchema, {
  minItems: 1,
  maxItems: 1,
})

export const ImageScanFindingsFilterSchema = t.Object(
  {
    name: t.Optional(t.Intersect([FilterNameSchema, t.Unknown()])),
    values: t.Optional(t.Intersect([ImageScanFindingsFilterValuesSchema, t.Unknown()])),
  },
  {
    description:
      'A name value pair that Image Builder applies to streamline results from the vulnerability scan findings list action.',
  },
)

export const ImageVersionSchema = t.Object(
  {
    arn: t.Optional(t.Intersect([ImageBuilderArnSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    type: t.Optional(t.Intersect([ImageTypeSchema, t.Unknown()])),
    version: t.Optional(t.Intersect([VersionNumberSchema, t.Unknown()])),
    platform: t.Optional(t.Intersect([PlatformSchema, t.Unknown()])),
    osVersion: t.Optional(t.Intersect([OsVersionSchema, t.Unknown()])),
    owner: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    dateCreated: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    buildType: t.Optional(t.Intersect([BuildTypeSchema, t.Unknown()])),
    imageSource: t.Optional(t.Intersect([ImageSourceSchema, t.Unknown()])),
  },
  { description: 'The defining characteristics of a specific version of an Image Builder image.' },
)

export const ImageVersionListSchema = t.Array(ImageVersionSchema)

export const ListImagesResponseSchema = t.Object({
  requestId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  imageVersionList: t.Optional(t.Intersect([ImageVersionListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const InfrastructureConfigurationSummarySchema = t.Object(
  {
    arn: t.Optional(t.Intersect([ImageBuilderArnSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    dateCreated: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    dateUpdated: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    resourceTags: t.Optional(t.Intersect([ResourceTagMapSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
    instanceTypes: t.Optional(t.Intersect([InstanceTypeListSchema, t.Unknown()])),
    instanceProfileName: t.Optional(t.Intersect([InstanceProfileNameTypeSchema, t.Unknown()])),
  },
  { description: 'The infrastructure used when building Amazon EC2 AMIs.' },
)

export const InfrastructureConfigurationSummaryListSchema = t.Array(
  InfrastructureConfigurationSummarySchema,
)

export const ListInfrastructureConfigurationsResponseSchema = t.Object({
  requestId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  infrastructureConfigurationSummaryList: t.Optional(
    t.Intersect([InfrastructureConfigurationSummaryListSchema, t.Unknown()]),
  ),
  nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const ListTagsForResourceResponseSchema = t.Object({
  tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
})

export const InvalidParameterExceptionSchema = t.Unknown()

export const WorkflowExecutionMetadataSchema = t.Object(
  {
    workflowBuildVersionArn: t.Optional(t.Intersect([WorkflowBuildVersionArnSchema, t.Unknown()])),
    workflowExecutionId: t.Optional(t.Intersect([WorkflowExecutionIdSchema, t.Unknown()])),
    type: t.Optional(t.Intersect([WorkflowTypeSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([WorkflowExecutionStatusSchema, t.Unknown()])),
    message: t.Optional(t.Intersect([WorkflowExecutionMessageSchema, t.Unknown()])),
    totalStepCount: t.Optional(t.Intersect([WorkflowStepCountSchema, t.Unknown()])),
    totalStepsSucceeded: t.Optional(t.Intersect([WorkflowStepCountSchema, t.Unknown()])),
    totalStepsFailed: t.Optional(t.Intersect([WorkflowStepCountSchema, t.Unknown()])),
    totalStepsSkipped: t.Optional(t.Intersect([WorkflowStepCountSchema, t.Unknown()])),
    startTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    endTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
  },
  {
    description:
      'Metadata that includes details and status from this runtime instance of the workflow.',
  },
)

export const WorkflowExecutionsListSchema = t.Array(WorkflowExecutionMetadataSchema)

export const ImageBuildMessageSchema = t.String({ minLength: 0, maxLength: 500 })

export const ListWorkflowExecutionsResponseSchema = t.Object({
  requestId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  workflowExecutions: t.Optional(t.Intersect([WorkflowExecutionsListSchema, t.Unknown()])),
  imageBuildVersionArn: t.Optional(t.Intersect([ImageBuildVersionArnSchema, t.Unknown()])),
  message: t.Optional(t.Intersect([ImageBuildMessageSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const WorkflowStepMetadataSchema = t.Object(
  {
    stepExecutionId: t.Optional(t.Intersect([WorkflowStepExecutionIdSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([WorkflowStepNameSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([WorkflowStepDescriptionSchema, t.Unknown()])),
    action: t.Optional(t.Intersect([WorkflowStepActionSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([WorkflowStepExecutionStatusSchema, t.Unknown()])),
    rollbackStatus: t.Optional(
      t.Intersect([WorkflowStepExecutionRollbackStatusSchema, t.Unknown()]),
    ),
    message: t.Optional(t.Intersect([WorkflowStepMessageSchema, t.Unknown()])),
    inputs: t.Optional(t.Intersect([WorkflowStepInputsSchema, t.Unknown()])),
    outputs: t.Optional(t.Intersect([WorkflowStepOutputsSchema, t.Unknown()])),
    startTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    endTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
  },
  { description: 'Runtime details and status for the workflow step.' },
)

export const WorkflowStepExecutionsListSchema = t.Array(WorkflowStepMetadataSchema)

export const ListWorkflowStepExecutionsResponseSchema = t.Object({
  requestId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  steps: t.Optional(t.Intersect([WorkflowStepExecutionsListSchema, t.Unknown()])),
  workflowBuildVersionArn: t.Optional(t.Intersect([WorkflowBuildVersionArnSchema, t.Unknown()])),
  workflowExecutionId: t.Optional(t.Intersect([WorkflowExecutionIdSchema, t.Unknown()])),
  imageBuildVersionArn: t.Optional(t.Intersect([ImageBuildVersionArnSchema, t.Unknown()])),
  message: t.Optional(t.Intersect([ImageBuildMessageSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const PutComponentPolicyResponseSchema = t.Object({
  requestId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  componentArn: t.Optional(t.Intersect([ComponentBuildVersionArnSchema, t.Unknown()])),
})

export const InvalidParameterValueExceptionSchema = t.Unknown()

export const PutContainerRecipePolicyResponseSchema = t.Object({
  requestId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  containerRecipeArn: t.Optional(t.Intersect([ContainerRecipeArnSchema, t.Unknown()])),
})

export const PutImagePolicyResponseSchema = t.Object({
  requestId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  imageArn: t.Optional(t.Intersect([ImageBuildVersionArnSchema, t.Unknown()])),
})

export const PutImageRecipePolicyResponseSchema = t.Object({
  requestId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  imageRecipeArn: t.Optional(t.Intersect([ImageRecipeArnSchema, t.Unknown()])),
})

export const StartImagePipelineExecutionResponseSchema = t.Object({
  requestId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  clientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])),
  imageBuildVersionArn: t.Optional(t.Intersect([ImageBuildVersionArnSchema, t.Unknown()])),
})

export const TagResourceResponseSchema = t.Object({})

export const UntagResourceResponseSchema = t.Object({})

export const TagKeySchema = t.String({
  pattern: '^(?!aws:)[a-zA-Z+-=._:/]+$',
  minLength: 1,
  maxLength: 128,
})

export const UpdateDistributionConfigurationResponseSchema = t.Object({
  requestId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  clientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])),
  distributionConfigurationArn: t.Optional(
    t.Intersect([DistributionConfigurationArnSchema, t.Unknown()]),
  ),
})

export const UpdateImagePipelineResponseSchema = t.Object({
  requestId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  clientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])),
  imagePipelineArn: t.Optional(t.Intersect([ImagePipelineArnSchema, t.Unknown()])),
})

export const UpdateInfrastructureConfigurationResponseSchema = t.Object({
  requestId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  clientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])),
  infrastructureConfigurationArn: t.Optional(
    t.Intersect([InfrastructureConfigurationArnSchema, t.Unknown()]),
  ),
})

export const CancelImageCreationRequestSchema = t.Object(
  {
    imageBuildVersionArn: t.Intersect([ImageBuildVersionArnSchema, t.Unknown()]),
    clientToken: t.Intersect([ClientTokenSchema, t.Unknown()]),
  },
  { title: 'CancelImageCreationRequest' },
)

export const ComponentFormatSchema = t.Literal('SHELL')

export const ComponentVersionArnSchema = t.String({
  pattern:
    '^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):component/[a-z0-9-_]+/[0-9]+\\.[0-9]+\\.[0-9]+$',
})

export const InlineComponentDataSchema = t.String({
  pattern: '[^\\x00]+',
  minLength: 1,
  maxLength: 16000,
})

export const UriSchema = t.String()

export const CreateComponentRequestSchema = t.Object(
  {
    name: t.Intersect([ResourceNameSchema, t.Unknown()]),
    semanticVersion: t.Intersect([VersionNumberSchema, t.Unknown()]),
    description: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    changeDescription: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    platform: t.Intersect([PlatformSchema, t.Unknown()]),
    supportedOsVersions: t.Optional(t.Intersect([OsVersionListSchema, t.Unknown()])),
    data: t.Optional(t.Intersect([InlineComponentDataSchema, t.Unknown()])),
    uri: t.Optional(t.Intersect([UriSchema, t.Unknown()])),
    kmsKeyId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
    clientToken: t.Intersect([ClientTokenSchema, t.Unknown()]),
  },
  { title: 'CreateComponentRequest' },
)

export const InlineDockerFileTemplateSchema = t.String({
  pattern: '[^\\x00]+',
  minLength: 1,
  maxLength: 16000,
})

export const CreateContainerRecipeRequestSchema = t.Object(
  {
    containerType: t.Intersect([ContainerTypeSchema, t.Unknown()]),
    name: t.Intersect([ResourceNameSchema, t.Unknown()]),
    description: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    semanticVersion: t.Intersect([VersionNumberSchema, t.Unknown()]),
    components: t.Intersect([ComponentConfigurationListSchema, t.Unknown()]),
    instanceConfiguration: t.Optional(t.Intersect([InstanceConfigurationSchema, t.Unknown()])),
    dockerfileTemplateData: t.Optional(t.Intersect([InlineDockerFileTemplateSchema, t.Unknown()])),
    dockerfileTemplateUri: t.Optional(t.Intersect([UriSchema, t.Unknown()])),
    platformOverride: t.Optional(t.Intersect([PlatformSchema, t.Unknown()])),
    imageOsVersionOverride: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    parentImage: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
    workingDirectory: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    targetRepository: t.Intersect([TargetContainerRepositorySchema, t.Unknown()]),
    kmsKeyId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    clientToken: t.Intersect([ClientTokenSchema, t.Unknown()]),
  },
  { title: 'CreateContainerRecipeRequest' },
)

export const CreateDistributionConfigurationRequestSchema = t.Object(
  {
    name: t.Intersect([ResourceNameSchema, t.Unknown()]),
    description: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    distributions: t.Intersect([DistributionListSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
    clientToken: t.Intersect([ClientTokenSchema, t.Unknown()]),
  },
  { title: 'CreateDistributionConfigurationRequest' },
)

export const CreateImagePipelineRequestSchema = t.Object(
  {
    name: t.Intersect([ResourceNameSchema, t.Unknown()]),
    description: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    imageRecipeArn: t.Optional(t.Intersect([ImageRecipeArnSchema, t.Unknown()])),
    containerRecipeArn: t.Optional(t.Intersect([ContainerRecipeArnSchema, t.Unknown()])),
    infrastructureConfigurationArn: t.Intersect([
      InfrastructureConfigurationArnSchema,
      t.Unknown(),
    ]),
    distributionConfigurationArn: t.Optional(
      t.Intersect([DistributionConfigurationArnSchema, t.Unknown()]),
    ),
    imageTestsConfiguration: t.Optional(t.Intersect([ImageTestsConfigurationSchema, t.Unknown()])),
    enhancedImageMetadataEnabled: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])),
    schedule: t.Optional(t.Intersect([ScheduleSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([PipelineStatusSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
    clientToken: t.Intersect([ClientTokenSchema, t.Unknown()]),
    imageScanningConfiguration: t.Optional(
      t.Intersect([ImageScanningConfigurationSchema, t.Unknown()]),
    ),
  },
  { title: 'CreateImagePipelineRequest' },
)

export const CreateImageRecipeRequestSchema = t.Object(
  {
    name: t.Intersect([ResourceNameSchema, t.Unknown()]),
    description: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    semanticVersion: t.Intersect([VersionNumberSchema, t.Unknown()]),
    components: t.Intersect([ComponentConfigurationListSchema, t.Unknown()]),
    parentImage: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
    blockDeviceMappings: t.Optional(t.Intersect([InstanceBlockDeviceMappingsSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
    workingDirectory: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    additionalInstanceConfiguration: t.Optional(
      t.Intersect([AdditionalInstanceConfigurationSchema, t.Unknown()]),
    ),
    clientToken: t.Intersect([ClientTokenSchema, t.Unknown()]),
  },
  { title: 'CreateImageRecipeRequest' },
)

export const CreateImageRequestSchema = t.Object(
  {
    imageRecipeArn: t.Optional(t.Intersect([ImageRecipeArnSchema, t.Unknown()])),
    containerRecipeArn: t.Optional(t.Intersect([ContainerRecipeArnSchema, t.Unknown()])),
    distributionConfigurationArn: t.Optional(
      t.Intersect([DistributionConfigurationArnSchema, t.Unknown()]),
    ),
    infrastructureConfigurationArn: t.Intersect([
      InfrastructureConfigurationArnSchema,
      t.Unknown(),
    ]),
    imageTestsConfiguration: t.Optional(t.Intersect([ImageTestsConfigurationSchema, t.Unknown()])),
    enhancedImageMetadataEnabled: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
    clientToken: t.Intersect([ClientTokenSchema, t.Unknown()]),
    imageScanningConfiguration: t.Optional(
      t.Intersect([ImageScanningConfigurationSchema, t.Unknown()]),
    ),
  },
  { title: 'CreateImageRequest' },
)

export const SnsTopicArnSchema = t.String({
  pattern: '^arn:aws[^:]*:sns:[^:]+:[0-9]{12}:[a-zA-Z0-9-_]{1,256}$',
})

export const CreateInfrastructureConfigurationRequestSchema = t.Object(
  {
    name: t.Intersect([ResourceNameSchema, t.Unknown()]),
    description: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    instanceTypes: t.Optional(t.Intersect([InstanceTypeListSchema, t.Unknown()])),
    instanceProfileName: t.Intersect([InstanceProfileNameTypeSchema, t.Unknown()]),
    securityGroupIds: t.Optional(t.Intersect([SecurityGroupIdsSchema, t.Unknown()])),
    subnetId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    logging: t.Optional(t.Intersect([LoggingSchema, t.Unknown()])),
    keyPair: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    terminateInstanceOnFailure: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])),
    snsTopicArn: t.Optional(t.Intersect([SnsTopicArnSchema, t.Unknown()])),
    resourceTags: t.Optional(t.Intersect([ResourceTagMapSchema, t.Unknown()])),
    instanceMetadataOptions: t.Optional(t.Intersect([InstanceMetadataOptionsSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
    clientToken: t.Intersect([ClientTokenSchema, t.Unknown()]),
  },
  { title: 'CreateInfrastructureConfigurationRequest' },
)

export const DeleteComponentRequestSchema = t.Object({}, { title: 'DeleteComponentRequest' })

export const DeleteContainerRecipeRequestSchema = t.Object(
  {},
  { title: 'DeleteContainerRecipeRequest' },
)

export const DeleteDistributionConfigurationRequestSchema = t.Object(
  {},
  { title: 'DeleteDistributionConfigurationRequest' },
)

export const DeleteImagePipelineRequestSchema = t.Object(
  {},
  { title: 'DeleteImagePipelineRequest' },
)

export const DeleteImageRecipeRequestSchema = t.Object({}, { title: 'DeleteImageRecipeRequest' })

export const DeleteImageRequestSchema = t.Object({}, { title: 'DeleteImageRequest' })

export const DeleteInfrastructureConfigurationRequestSchema = t.Object(
  {},
  { title: 'DeleteInfrastructureConfigurationRequest' },
)

export const FilterListSchema = t.Array(FilterSchema, { minItems: 1, maxItems: 10 })

export const GetComponentPolicyRequestSchema = t.Object({}, { title: 'GetComponentPolicyRequest' })

export const GetComponentRequestSchema = t.Object({}, { title: 'GetComponentRequest' })

export const GetContainerRecipePolicyRequestSchema = t.Object(
  {},
  { title: 'GetContainerRecipePolicyRequest' },
)

export const GetContainerRecipeRequestSchema = t.Object({}, { title: 'GetContainerRecipeRequest' })

export const GetDistributionConfigurationRequestSchema = t.Object(
  {},
  { title: 'GetDistributionConfigurationRequest' },
)

export const GetImagePipelineRequestSchema = t.Object({}, { title: 'GetImagePipelineRequest' })

export const GetImagePolicyRequestSchema = t.Object({}, { title: 'GetImagePolicyRequest' })

export const GetImageRecipePolicyRequestSchema = t.Object(
  {},
  { title: 'GetImageRecipePolicyRequest' },
)

export const GetImageRecipeRequestSchema = t.Object({}, { title: 'GetImageRecipeRequest' })

export const ImageVersionArnOrBuildVersionArnSchema = t.String({
  pattern:
    '^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image/[a-z0-9-_]+/(?:(?:([0-9]+|x)\\.([0-9]+|x)\\.([0-9]+|x))|(?:[0-9]+\\.[0-9]+\\.[0-9]+/[0-9]+))$',
})

export const GetImageRequestSchema = t.Object({}, { title: 'GetImageRequest' })

export const GetInfrastructureConfigurationRequestSchema = t.Object(
  {},
  {
    title: 'GetInfrastructureConfigurationRequest',
    description: 'GetInfrastructureConfiguration request object.',
  },
)

export const GetWorkflowExecutionRequestSchema = t.Object(
  {},
  { title: 'GetWorkflowExecutionRequest' },
)

export const GetWorkflowStepExecutionRequestSchema = t.Object(
  {},
  { title: 'GetWorkflowStepExecutionRequest' },
)

export const ImageScanFindingsFilterListSchema = t.Array(ImageScanFindingsFilterSchema, {
  minItems: 1,
  maxItems: 1,
})

export const ImageVersionArnSchema = t.String({
  pattern:
    '^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image/[a-z0-9-_]+/[0-9]+\\.[0-9]+\\.[0-9]+$',
})

export const ImportComponentRequestSchema = t.Object(
  {
    name: t.Intersect([ResourceNameSchema, t.Unknown()]),
    semanticVersion: t.Intersect([VersionNumberSchema, t.Unknown()]),
    description: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    changeDescription: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    type: t.Intersect([ComponentTypeSchema, t.Unknown()]),
    format: t.Intersect([ComponentFormatSchema, t.Unknown()]),
    platform: t.Intersect([PlatformSchema, t.Unknown()]),
    data: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    uri: t.Optional(t.Intersect([UriSchema, t.Unknown()])),
    kmsKeyId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
    clientToken: t.Intersect([ClientTokenSchema, t.Unknown()]),
  },
  { title: 'ImportComponentRequest' },
)

export const ImportVmImageRequestSchema = t.Object(
  {
    name: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
    semanticVersion: t.Intersect([VersionNumberSchema, t.Unknown()]),
    description: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    platform: t.Intersect([PlatformSchema, t.Unknown()]),
    osVersion: t.Optional(t.Intersect([OsVersionSchema, t.Unknown()])),
    vmImportTaskId: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
    clientToken: t.Intersect([ClientTokenSchema, t.Unknown()]),
  },
  { title: 'ImportVmImageRequest' },
)

export const RestrictedIntegerSchema = t.Integer({ minimum: 1, maximum: 25 })

export const ListComponentBuildVersionsRequestSchema = t.Object(
  {
    componentVersionArn: t.Intersect([ComponentVersionArnSchema, t.Unknown()]),
    maxResults: t.Optional(t.Intersect([RestrictedIntegerSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  { title: 'ListComponentBuildVersionsRequest' },
)

export const OwnershipSchema = t.UnionEnum(['Self', 'Shared', 'Amazon', 'ThirdParty'], {
  default: undefined,
})

export const ListComponentsRequestSchema = t.Object(
  {
    owner: t.Optional(t.Intersect([OwnershipSchema, t.Unknown()])),
    filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    byName: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([RestrictedIntegerSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  { title: 'ListComponentsRequest' },
)

export const ListContainerRecipesRequestSchema = t.Object(
  {
    owner: t.Optional(t.Intersect([OwnershipSchema, t.Unknown()])),
    filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([RestrictedIntegerSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { title: 'ListContainerRecipesRequest' },
)

export const ListDistributionConfigurationsRequestSchema = t.Object(
  {
    filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([RestrictedIntegerSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  { title: 'ListDistributionConfigurationsRequest' },
)

export const ListImageBuildVersionsRequestSchema = t.Object(
  {
    imageVersionArn: t.Intersect([ImageVersionArnSchema, t.Unknown()]),
    filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([RestrictedIntegerSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  { title: 'ListImageBuildVersionsRequest' },
)

export const ListImagePackagesRequestSchema = t.Object(
  {
    imageBuildVersionArn: t.Intersect([ImageBuildVersionArnSchema, t.Unknown()]),
    maxResults: t.Optional(t.Intersect([RestrictedIntegerSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  { title: 'ListImagePackagesRequest' },
)

export const ListImagePipelineImagesRequestSchema = t.Object(
  {
    imagePipelineArn: t.Intersect([ImagePipelineArnSchema, t.Unknown()]),
    filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([RestrictedIntegerSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  { title: 'ListImagePipelineImagesRequest' },
)

export const ListImagePipelinesRequestSchema = t.Object(
  {
    filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([RestrictedIntegerSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  { title: 'ListImagePipelinesRequest' },
)

export const ListImageRecipesRequestSchema = t.Object(
  {
    owner: t.Optional(t.Intersect([OwnershipSchema, t.Unknown()])),
    filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([RestrictedIntegerSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  { title: 'ListImageRecipesRequest' },
)

export const ListImageScanFindingAggregationsRequestSchema = t.Object(
  {
    filter: t.Optional(FilterSchema),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  { title: 'ListImageScanFindingAggregationsRequest' },
)

export const ListImageScanFindingsRequestSchema = t.Object(
  {
    filters: t.Optional(t.Intersect([ImageScanFindingsFilterListSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([RestrictedIntegerSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  { title: 'ListImageScanFindingsRequest' },
)

export const ListImagesRequestSchema = t.Object(
  {
    owner: t.Optional(t.Intersect([OwnershipSchema, t.Unknown()])),
    filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    byName: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([RestrictedIntegerSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    includeDeprecated: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])),
  },
  { title: 'ListImagesRequest' },
)

export const ListInfrastructureConfigurationsRequestSchema = t.Object(
  {
    filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([RestrictedIntegerSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  { title: 'ListInfrastructureConfigurationsRequest' },
)

export const ListTagsForResourceRequestSchema = t.Object(
  {},
  { title: 'ListTagsForResourceRequest' },
)

export const ListWorkflowExecutionsRequestSchema = t.Object(
  {
    maxResults: t.Optional(t.Intersect([RestrictedIntegerSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    imageBuildVersionArn: t.Intersect([ImageBuildVersionArnSchema, t.Unknown()]),
  },
  { title: 'ListWorkflowExecutionsRequest' },
)

export const ListWorkflowStepExecutionsRequestSchema = t.Object(
  {
    maxResults: t.Optional(t.Intersect([RestrictedIntegerSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    workflowExecutionId: t.Intersect([WorkflowExecutionIdSchema, t.Unknown()]),
  },
  { title: 'ListWorkflowStepExecutionsRequest' },
)

export const PutComponentPolicyRequestSchema = t.Object(
  {
    componentArn: t.Intersect([ComponentBuildVersionArnSchema, t.Unknown()]),
    policy: t.Intersect([ResourcePolicyDocumentSchema, t.Unknown()]),
  },
  { title: 'PutComponentPolicyRequest' },
)

export const PutContainerRecipePolicyRequestSchema = t.Object(
  {
    containerRecipeArn: t.Intersect([ContainerRecipeArnSchema, t.Unknown()]),
    policy: t.Intersect([ResourcePolicyDocumentSchema, t.Unknown()]),
  },
  { title: 'PutContainerRecipePolicyRequest' },
)

export const PutImagePolicyRequestSchema = t.Object(
  {
    imageArn: t.Intersect([ImageBuildVersionArnSchema, t.Unknown()]),
    policy: t.Intersect([ResourcePolicyDocumentSchema, t.Unknown()]),
  },
  { title: 'PutImagePolicyRequest' },
)

export const PutImageRecipePolicyRequestSchema = t.Object(
  {
    imageRecipeArn: t.Intersect([ImageRecipeArnSchema, t.Unknown()]),
    policy: t.Intersect([ResourcePolicyDocumentSchema, t.Unknown()]),
  },
  { title: 'PutImageRecipePolicyRequest' },
)

export const StartImagePipelineExecutionRequestSchema = t.Object(
  {
    imagePipelineArn: t.Intersect([ImagePipelineArnSchema, t.Unknown()]),
    clientToken: t.Intersect([ClientTokenSchema, t.Unknown()]),
  },
  { title: 'StartImagePipelineExecutionRequest' },
)

export const TagKeyListSchema = t.Array(TagKeySchema, { minItems: 1, maxItems: 50 })

export const TagResourceRequestSchema = t.Object(
  { tags: t.Intersect([TagMapSchema, t.Unknown()]) },
  { title: 'TagResourceRequest' },
)

export const UntagResourceRequestSchema = t.Object({}, { title: 'UntagResourceRequest' })

export const UpdateDistributionConfigurationRequestSchema = t.Object(
  {
    distributionConfigurationArn: t.Intersect([DistributionConfigurationArnSchema, t.Unknown()]),
    description: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    distributions: t.Intersect([DistributionListSchema, t.Unknown()]),
    clientToken: t.Intersect([ClientTokenSchema, t.Unknown()]),
  },
  { title: 'UpdateDistributionConfigurationRequest' },
)

export const UpdateImagePipelineRequestSchema = t.Object(
  {
    imagePipelineArn: t.Intersect([ImagePipelineArnSchema, t.Unknown()]),
    description: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    imageRecipeArn: t.Optional(t.Intersect([ImageRecipeArnSchema, t.Unknown()])),
    containerRecipeArn: t.Optional(t.Intersect([ContainerRecipeArnSchema, t.Unknown()])),
    infrastructureConfigurationArn: t.Intersect([
      InfrastructureConfigurationArnSchema,
      t.Unknown(),
    ]),
    distributionConfigurationArn: t.Optional(
      t.Intersect([DistributionConfigurationArnSchema, t.Unknown()]),
    ),
    imageTestsConfiguration: t.Optional(t.Intersect([ImageTestsConfigurationSchema, t.Unknown()])),
    enhancedImageMetadataEnabled: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])),
    schedule: t.Optional(t.Intersect([ScheduleSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([PipelineStatusSchema, t.Unknown()])),
    clientToken: t.Intersect([ClientTokenSchema, t.Unknown()]),
    imageScanningConfiguration: t.Optional(
      t.Intersect([ImageScanningConfigurationSchema, t.Unknown()]),
    ),
  },
  { title: 'UpdateImagePipelineRequest' },
)

export const UpdateInfrastructureConfigurationRequestSchema = t.Object(
  {
    infrastructureConfigurationArn: t.Intersect([
      InfrastructureConfigurationArnSchema,
      t.Unknown(),
    ]),
    description: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    instanceTypes: t.Optional(t.Intersect([InstanceTypeListSchema, t.Unknown()])),
    instanceProfileName: t.Intersect([InstanceProfileNameTypeSchema, t.Unknown()]),
    securityGroupIds: t.Optional(t.Intersect([SecurityGroupIdsSchema, t.Unknown()])),
    subnetId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    logging: t.Optional(t.Intersect([LoggingSchema, t.Unknown()])),
    keyPair: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    terminateInstanceOnFailure: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])),
    snsTopicArn: t.Optional(t.Intersect([SnsTopicArnSchema, t.Unknown()])),
    clientToken: t.Intersect([ClientTokenSchema, t.Unknown()]),
    resourceTags: t.Optional(t.Intersect([ResourceTagMapSchema, t.Unknown()])),
    instanceMetadataOptions: t.Optional(t.Intersect([InstanceMetadataOptionsSchema, t.Unknown()])),
  },
  { title: 'UpdateInfrastructureConfigurationRequest' },
)
