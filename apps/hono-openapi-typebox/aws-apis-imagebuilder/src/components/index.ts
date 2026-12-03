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

export const NonEmptyStringSchema = Type.String({
  ref: 'NonEmptyString',
  minLength: 1,
  maxLength: 1024,
})

export type NonEmptyString = Static<typeof NonEmptyStringSchema>

export const ClientTokenSchema = Type.String({ ref: 'ClientToken', minLength: 1, maxLength: 36 })

export type ClientToken = Static<typeof ClientTokenSchema>

export const ImageBuildVersionArnSchema = Type.String({
  ref: 'ImageBuildVersionArn',
  pattern:
    '^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image/[a-z0-9-_]+/[0-9]+\\.[0-9]+\\.[0-9]+/[0-9]+$',
})

export type ImageBuildVersionArn = Static<typeof ImageBuildVersionArnSchema>

export const CancelImageCreationResponseSchema = Type.Object(
  {
    requestId: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The request ID that uniquely identifies this request.' }),
      ]),
    ),
    clientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({ description: 'The idempotency token that was used for this request.' }),
      ]),
    ),
    imageBuildVersionArn: Type.Optional(
      Type.Intersect([
        ImageBuildVersionArnSchema,
        Type.Any({ description: 'The ARN of the image whose creation this request canceled.' }),
      ]),
    ),
  },
  { ref: 'CancelImageCreationResponse' },
)

export type CancelImageCreationResponse = Static<typeof CancelImageCreationResponseSchema>

export const ServiceExceptionSchema = Type.Any({ ref: 'ServiceException' })

export type ServiceException = Static<typeof ServiceExceptionSchema>

export const ClientExceptionSchema = Type.Any({ ref: 'ClientException' })

export type ClientException = Static<typeof ClientExceptionSchema>

export const ServiceUnavailableExceptionSchema = Type.Any({ ref: 'ServiceUnavailableException' })

export type ServiceUnavailableException = Static<typeof ServiceUnavailableExceptionSchema>

export const InvalidRequestExceptionSchema = Type.Any({ ref: 'InvalidRequestException' })

export type InvalidRequestException = Static<typeof InvalidRequestExceptionSchema>

export const IdempotentParameterMismatchExceptionSchema = Type.Any({
  ref: 'IdempotentParameterMismatchException',
})

export type IdempotentParameterMismatchException = Static<
  typeof IdempotentParameterMismatchExceptionSchema
>

export const ForbiddenExceptionSchema = Type.Any({ ref: 'ForbiddenException' })

export type ForbiddenException = Static<typeof ForbiddenExceptionSchema>

export const CallRateLimitExceededExceptionSchema = Type.Any({
  ref: 'CallRateLimitExceededException',
})

export type CallRateLimitExceededException = Static<typeof CallRateLimitExceededExceptionSchema>

export const ResourceInUseExceptionSchema = Type.Any({ ref: 'ResourceInUseException' })

export type ResourceInUseException = Static<typeof ResourceInUseExceptionSchema>

export const ComponentBuildVersionArnSchema = Type.String({
  ref: 'ComponentBuildVersionArn',
  pattern:
    '^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):component/[a-z0-9-_]+/[0-9]+\\.[0-9]+\\.[0-9]+/[0-9]+$',
})

export type ComponentBuildVersionArn = Static<typeof ComponentBuildVersionArnSchema>

export const CreateComponentResponseSchema = Type.Object(
  {
    requestId: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The request ID that uniquely identifies this request.' }),
      ]),
    ),
    clientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({ description: 'The idempotency token used to make this request idempotent.' }),
      ]),
    ),
    componentBuildVersionArn: Type.Optional(
      Type.Intersect([
        ComponentBuildVersionArnSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the component that this request created.',
        }),
      ]),
    ),
  },
  { ref: 'CreateComponentResponse' },
)

export type CreateComponentResponse = Static<typeof CreateComponentResponseSchema>

export const OsVersionSchema = Type.String({ ref: 'OsVersion', minLength: 1 })

export type OsVersion = Static<typeof OsVersionSchema>

export const TagValueSchema = Type.String({ ref: 'TagValue', maxLength: 256 })

export type TagValue = Static<typeof TagValueSchema>

export const InvalidVersionNumberExceptionSchema = Type.Any({
  ref: 'InvalidVersionNumberException',
})

export type InvalidVersionNumberException = Static<typeof InvalidVersionNumberExceptionSchema>

export const InvalidParameterCombinationExceptionSchema = Type.Any({
  ref: 'InvalidParameterCombinationException',
})

export type InvalidParameterCombinationException = Static<
  typeof InvalidParameterCombinationExceptionSchema
>

export const ServiceQuotaExceededExceptionSchema = Type.Any({
  ref: 'ServiceQuotaExceededException',
})

export type ServiceQuotaExceededException = Static<typeof ServiceQuotaExceededExceptionSchema>

export const ContainerRecipeArnSchema = Type.String({
  ref: 'ContainerRecipeArn',
  pattern:
    '^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):container-recipe/[a-z0-9-_]+/[0-9]+\\.[0-9]+\\.[0-9]+$',
})

export type ContainerRecipeArn = Static<typeof ContainerRecipeArnSchema>

export const CreateContainerRecipeResponseSchema = Type.Object(
  {
    requestId: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The request ID that uniquely identifies this request.' }),
      ]),
    ),
    clientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({ description: 'The client token used to make this request idempotent.' }),
      ]),
    ),
    containerRecipeArn: Type.Optional(
      Type.Intersect([
        ContainerRecipeArnSchema,
        Type.Any({
          description:
            'Returns the Amazon Resource Name (ARN) of the container recipe that the request created.',
        }),
      ]),
    ),
  },
  { ref: 'CreateContainerRecipeResponse' },
)

export type CreateContainerRecipeResponse = Static<typeof CreateContainerRecipeResponseSchema>

export const ComponentVersionArnOrBuildVersionArnSchema = Type.String({
  ref: 'ComponentVersionArnOrBuildVersionArn',
  pattern:
    '^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):component/[a-z0-9-_]+/(?:(?:([0-9]+|x)\\.([0-9]+|x)\\.([0-9]+|x))|(?:[0-9]+\\.[0-9]+\\.[0-9]+/[0-9]+))$',
})

export type ComponentVersionArnOrBuildVersionArn = Static<
  typeof ComponentVersionArnOrBuildVersionArnSchema
>

export const ComponentParameterNameSchema = Type.String({
  ref: 'ComponentParameterName',
  pattern: '[^\\x00]+',
  minLength: 1,
  maxLength: 256,
})

export type ComponentParameterName = Static<typeof ComponentParameterNameSchema>

export const ComponentParameterValueSchema = Type.String({
  ref: 'ComponentParameterValue',
  pattern: '[^\\x00]*',
  minLength: 0,
})

export type ComponentParameterValue = Static<typeof ComponentParameterValueSchema>

export const ComponentParameterValueListSchema = Type.Array(ComponentParameterValueSchema, {
  ref: 'ComponentParameterValueList',
})

export type ComponentParameterValueList = Static<typeof ComponentParameterValueListSchema>

export const ComponentParameterSchema = Type.Object(
  {
    name: Type.Intersect([
      ComponentParameterNameSchema,
      Type.Any({ description: 'The name of the component parameter to set.' }),
    ]),
    value: Type.Intersect([
      ComponentParameterValueListSchema,
      Type.Any({ description: 'Sets the value for the named component parameter.' }),
    ]),
  },
  {
    ref: 'ComponentParameter',
    description: 'Contains a key/value pair that sets the named component parameter.',
  },
)

export type ComponentParameter = Static<typeof ComponentParameterSchema>

export const ComponentParameterListSchema = Type.Array(ComponentParameterSchema, {
  ref: 'ComponentParameterList',
  minItems: 1,
})

export type ComponentParameterList = Static<typeof ComponentParameterListSchema>

export const ComponentConfigurationSchema = Type.Object(
  {
    componentArn: Type.Intersect([
      ComponentVersionArnOrBuildVersionArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the component.' }),
    ]),
    parameters: Type.Optional(
      Type.Intersect([
        ComponentParameterListSchema,
        Type.Any({
          description:
            'A group of parameter settings that Image Builder uses to configure the component for a specific recipe.',
        }),
      ]),
    ),
  },
  { ref: 'ComponentConfiguration', description: 'Configuration details of the component.' },
)

export type ComponentConfiguration = Static<typeof ComponentConfigurationSchema>

export const NullableBooleanSchema = Type.Boolean({ ref: 'NullableBoolean' })

export type NullableBoolean = Static<typeof NullableBooleanSchema>

export const EbsIopsIntegerSchema = Type.Integer({
  ref: 'EbsIopsInteger',
  minimum: 100,
  maximum: 64000,
})

export type EbsIopsInteger = Static<typeof EbsIopsIntegerSchema>

export const EbsVolumeSizeIntegerSchema = Type.Integer({
  ref: 'EbsVolumeSizeInteger',
  minimum: 1,
  maximum: 16000,
})

export type EbsVolumeSizeInteger = Static<typeof EbsVolumeSizeIntegerSchema>

export const EbsVolumeTypeSchema = Type.Union(
  [
    Type.Literal('standard'),
    Type.Literal('io1'),
    Type.Literal('io2'),
    Type.Literal('gp2'),
    Type.Literal('gp3'),
    Type.Literal('sc1'),
    Type.Literal('st1'),
  ],
  { ref: 'EbsVolumeType' },
)

export type EbsVolumeType = Static<typeof EbsVolumeTypeSchema>

export const EbsVolumeThroughputSchema = Type.Integer({
  ref: 'EbsVolumeThroughput',
  minimum: 125,
  maximum: 1000,
})

export type EbsVolumeThroughput = Static<typeof EbsVolumeThroughputSchema>

export const EbsInstanceBlockDeviceSpecificationSchema = Type.Object(
  {
    encrypted: Type.Optional(
      Type.Intersect([
        NullableBooleanSchema,
        Type.Any({ description: 'Use to configure device encryption.' }),
      ]),
    ),
    deleteOnTermination: Type.Optional(
      Type.Intersect([
        NullableBooleanSchema,
        Type.Any({
          description: 'Use to configure delete on termination of the associated device.',
        }),
      ]),
    ),
    iops: Type.Optional(
      Type.Intersect([
        EbsIopsIntegerSchema,
        Type.Any({ description: 'Use to configure device IOPS.' }),
      ]),
    ),
    kmsKeyId: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description: 'Use to configure the KMS key to use when encrypting the device.',
        }),
      ]),
    ),
    snapshotId: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The snapshot that defines the device contents.' }),
      ]),
    ),
    volumeSize: Type.Optional(
      Type.Intersect([
        EbsVolumeSizeIntegerSchema,
        Type.Any({ description: "Use to override the device's volume size." }),
      ]),
    ),
    volumeType: Type.Optional(
      Type.Intersect([
        EbsVolumeTypeSchema,
        Type.Any({ description: "Use to override the device's volume type." }),
      ]),
    ),
    throughput: Type.Optional(
      Type.Intersect([
        EbsVolumeThroughputSchema,
        Type.Any({
          description:
            ' <b>For GP3 volumes only</b> – The throughput in MiB/s that the volume supports.',
        }),
      ]),
    ),
  },
  {
    ref: 'EbsInstanceBlockDeviceSpecification',
    description: 'Amazon EBS-specific block device mapping specifications.',
  },
)

export type EbsInstanceBlockDeviceSpecification = Static<
  typeof EbsInstanceBlockDeviceSpecificationSchema
>

export const EmptyStringSchema = Type.String({ ref: 'EmptyString', minLength: 0, maxLength: 0 })

export type EmptyString = Static<typeof EmptyStringSchema>

export const InstanceBlockDeviceMappingSchema = Type.Object(
  {
    deviceName: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The device to which these mappings apply.' }),
      ]),
    ),
    ebs: Type.Optional(
      Type.Intersect([
        EbsInstanceBlockDeviceSpecificationSchema,
        Type.Any({
          description: 'Use to manage Amazon EBS-specific configuration for this mapping.',
        }),
      ]),
    ),
    virtualName: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'Use to manage instance ephemeral devices.' }),
      ]),
    ),
    noDevice: Type.Optional(
      Type.Intersect([
        EmptyStringSchema,
        Type.Any({ description: 'Use to remove a mapping from the base image.' }),
      ]),
    ),
  },
  {
    ref: 'InstanceBlockDeviceMapping',
    description: 'Defines block device mappings for the instance used to configure your image.',
  },
)

export type InstanceBlockDeviceMapping = Static<typeof InstanceBlockDeviceMappingSchema>

export const InstanceBlockDeviceMappingsSchema = Type.Array(InstanceBlockDeviceMappingSchema, {
  ref: 'InstanceBlockDeviceMappings',
})

export type InstanceBlockDeviceMappings = Static<typeof InstanceBlockDeviceMappingsSchema>

export const ContainerRepositoryServiceSchema = Type.Literal('ECR', {
  ref: 'ContainerRepositoryService',
})

export type ContainerRepositoryService = Static<typeof ContainerRepositoryServiceSchema>

export const ResourceAlreadyExistsExceptionSchema = Type.Any({
  ref: 'ResourceAlreadyExistsException',
})

export type ResourceAlreadyExistsException = Static<typeof ResourceAlreadyExistsExceptionSchema>

export const DistributionConfigurationArnSchema = Type.String({
  ref: 'DistributionConfigurationArn',
  pattern:
    '^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):distribution-configuration/[a-z0-9-_]+$',
})

export type DistributionConfigurationArn = Static<typeof DistributionConfigurationArnSchema>

export const CreateDistributionConfigurationResponseSchema = Type.Object(
  {
    requestId: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The request ID that uniquely identifies this request.' }),
      ]),
    ),
    clientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({ description: 'The idempotency token used to make this request idempotent.' }),
      ]),
    ),
    distributionConfigurationArn: Type.Optional(
      Type.Intersect([
        DistributionConfigurationArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the distribution configuration that was created by this request.',
        }),
      ]),
    ),
  },
  { ref: 'CreateDistributionConfigurationResponse' },
)

export type CreateDistributionConfigurationResponse = Static<
  typeof CreateDistributionConfigurationResponseSchema
>

export const AmiNameStringSchema = Type.String({
  ref: 'AmiNameString',
  pattern: '^[-_A-Za-z0-9{][-_A-Za-z0-9\\s:{}\\.]+[-_A-Za-z0-9}]$',
  minLength: 1,
  maxLength: 127,
})

export type AmiNameString = Static<typeof AmiNameStringSchema>

export const AccountIdSchema = Type.String({ ref: 'AccountId', pattern: '^[0-9]{12}$' })

export type AccountId = Static<typeof AccountIdSchema>

export const AccountListSchema = Type.Array(AccountIdSchema, {
  ref: 'AccountList',
  minItems: 1,
  maxItems: 1536,
})

export type AccountList = Static<typeof AccountListSchema>

export const TagMapSchema = Type.Record(Type.String(), TagValueSchema, {
  ref: 'TagMap',
  minProperties: 1,
  maxProperties: 50,
})

export type TagMap = Static<typeof TagMapSchema>

export const StringListSchema = Type.Array(NonEmptyStringSchema, { ref: 'StringList' })

export type StringList = Static<typeof StringListSchema>

export const OrganizationArnSchema = Type.String({
  ref: 'OrganizationArn',
  pattern: '^arn:aws[^:]*:organizations::[0-9]{12}:organization/o-[a-z0-9]{10,32}$',
})

export type OrganizationArn = Static<typeof OrganizationArnSchema>

export const OrganizationArnListSchema = Type.Array(OrganizationArnSchema, {
  ref: 'OrganizationArnList',
  minItems: 1,
  maxItems: 25,
})

export type OrganizationArnList = Static<typeof OrganizationArnListSchema>

export const OrganizationalUnitArnSchema = Type.String({
  ref: 'OrganizationalUnitArn',
  pattern:
    '^arn:aws[^:]*:organizations::[0-9]{12}:ou/o-[a-z0-9]{10,32}/ou-[0-9a-z]{4,32}-[0-9a-z]{8,32}',
})

export type OrganizationalUnitArn = Static<typeof OrganizationalUnitArnSchema>

export const OrganizationalUnitArnListSchema = Type.Array(OrganizationalUnitArnSchema, {
  ref: 'OrganizationalUnitArnList',
  minItems: 1,
  maxItems: 25,
})

export type OrganizationalUnitArnList = Static<typeof OrganizationalUnitArnListSchema>

export const LaunchPermissionConfigurationSchema = Type.Object(
  {
    userIds: Type.Optional(
      Type.Intersect([
        AccountListSchema,
        Type.Any({ description: 'The Amazon Web Services account ID.' }),
      ]),
    ),
    userGroups: Type.Optional(
      Type.Intersect([StringListSchema, Type.Any({ description: 'The name of the group.' })]),
    ),
    organizationArns: Type.Optional(
      Type.Intersect([
        OrganizationArnListSchema,
        Type.Any({
          description:
            'The ARN for an Amazon Web Services Organization that you want to share your AMI with. For more information, see <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_introduction.html">What is Organizations?</a>.',
        }),
      ]),
    ),
    organizationalUnitArns: Type.Optional(
      Type.Intersect([
        OrganizationalUnitArnListSchema,
        Type.Any({
          description:
            'The ARN for an Organizations organizational unit (OU) that you want to share your AMI with. For more information about key concepts for Organizations, see <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_getting-started_concepts.html">Organizations terminology and concepts</a>.',
        }),
      ]),
    ),
  },
  {
    ref: 'LaunchPermissionConfiguration',
    description:
      'Describes the configuration for a launch permission. The launch permission modification request is sent to the <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_ModifyImageAttribute.html">Amazon EC2 ModifyImageAttribute</a> API on behalf of the user for each Region they have selected to distribute the AMI. To make an AMI public, set the launch permission authorized accounts to <code>all</code>. See the examples for making an AMI public at <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_ModifyImageAttribute.html">Amazon EC2 ModifyImageAttribute</a>.',
  },
)

export type LaunchPermissionConfiguration = Static<typeof LaunchPermissionConfigurationSchema>

export const AmiDistributionConfigurationSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        AmiNameStringSchema,
        Type.Any({ description: 'The name of the output AMI.' }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            'The description of the AMI distribution configuration. Minimum and maximum length are in characters.',
        }),
      ]),
    ),
    targetAccountIds: Type.Optional(
      Type.Intersect([
        AccountListSchema,
        Type.Any({ description: 'The ID of an account to which you want to distribute an image.' }),
      ]),
    ),
    amiTags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({ description: 'The tags to apply to AMIs distributed to this Region.' }),
      ]),
    ),
    kmsKeyId: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The KMS key identifier used to encrypt the distributed image.' }),
      ]),
    ),
    launchPermission: Type.Optional(
      Type.Intersect([
        LaunchPermissionConfigurationSchema,
        Type.Any({
          description:
            'Launch permissions can be used to configure which Amazon Web Services accounts can use the AMI to launch instances.',
        }),
      ]),
    ),
  },
  {
    ref: 'AmiDistributionConfiguration',
    description: 'Define and configure the output AMIs of the pipeline.',
  },
)

export type AmiDistributionConfiguration = Static<typeof AmiDistributionConfigurationSchema>

export const TargetContainerRepositorySchema = Type.Object(
  {
    service: Type.Intersect([
      ContainerRepositoryServiceSchema,
      Type.Any({ description: 'Specifies the service in which this image was registered.' }),
    ]),
    repositoryName: Type.Intersect([
      NonEmptyStringSchema,
      Type.Any({
        description:
          'The name of the container repository where the output container image is stored. This name is prefixed by the repository location.',
      }),
    ]),
  },
  {
    ref: 'TargetContainerRepository',
    description: 'The container repository where the output container image is stored.',
  },
)

export type TargetContainerRepository = Static<typeof TargetContainerRepositorySchema>

export const ContainerDistributionConfigurationSchema = Type.Object(
  {
    description: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The description of the container distribution configuration.' }),
      ]),
    ),
    containerTags: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description: 'Tags that are attached to the container distribution configuration.',
        }),
      ]),
    ),
    targetRepository: Type.Intersect([
      TargetContainerRepositorySchema,
      Type.Any({
        description: 'The destination repository for the container distribution configuration.',
      }),
    ]),
  },
  {
    ref: 'ContainerDistributionConfiguration',
    description:
      'Container distribution settings for encryption, licensing, and sharing in a specific Region.',
  },
)

export type ContainerDistributionConfiguration = Static<
  typeof ContainerDistributionConfigurationSchema
>

export const LicenseConfigurationArnSchema = Type.String({
  ref: 'LicenseConfigurationArn',
  pattern:
    '^arn:aws[^:]*:license-manager:[^:]+:[0-9]{12}:license-configuration:lic-[a-z0-9-_]{32}$',
})

export type LicenseConfigurationArn = Static<typeof LicenseConfigurationArnSchema>

export const LicenseConfigurationArnListSchema = Type.Array(LicenseConfigurationArnSchema, {
  ref: 'LicenseConfigurationArnList',
  minItems: 1,
  maxItems: 50,
})

export type LicenseConfigurationArnList = Static<typeof LicenseConfigurationArnListSchema>

export const LaunchTemplateIdSchema = Type.String({
  ref: 'LaunchTemplateId',
  pattern: '^lt-[a-z0-9-_]{17}$',
})

export type LaunchTemplateId = Static<typeof LaunchTemplateIdSchema>

export const BooleanSchema = Type.Boolean({ ref: 'Boolean' })

export type Boolean = Static<typeof BooleanSchema>

export const LaunchTemplateConfigurationSchema = Type.Object(
  {
    launchTemplateId: Type.Intersect([
      LaunchTemplateIdSchema,
      Type.Any({ description: 'Identifies the Amazon EC2 launch template to use.' }),
    ]),
    accountId: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({ description: 'The account ID that this configuration applies to.' }),
      ]),
    ),
    setDefaultVersion: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Set the specified Amazon EC2 launch template as the default launch template for the specified account.',
        }),
      ]),
    ),
  },
  {
    ref: 'LaunchTemplateConfiguration',
    description: 'Identifies an Amazon EC2 launch template to use for a specific account.',
  },
)

export type LaunchTemplateConfiguration = Static<typeof LaunchTemplateConfigurationSchema>

export const LaunchTemplateConfigurationListSchema = Type.Array(LaunchTemplateConfigurationSchema, {
  ref: 'LaunchTemplateConfigurationList',
  minItems: 1,
  maxItems: 100,
})

export type LaunchTemplateConfigurationList = Static<typeof LaunchTemplateConfigurationListSchema>

export const DiskImageFormatSchema = Type.Union(
  [Type.Literal('VMDK'), Type.Literal('RAW'), Type.Literal('VHD')],
  { ref: 'DiskImageFormat' },
)

export type DiskImageFormat = Static<typeof DiskImageFormatSchema>

export const S3ExportConfigurationSchema = Type.Object(
  {
    roleName: Type.Intersect([
      NonEmptyStringSchema,
      Type.Any({
        description:
          'The name of the role that grants VM Import/Export permission to export images to your S3 bucket.',
      }),
    ]),
    diskImageFormat: Type.Intersect([
      DiskImageFormatSchema,
      Type.Any({
        description:
          '<p>Export the updated image to one of the following supported disk image formats:</p> <ul> <li> <p> <b>Virtual Hard Disk (VHD)</b> – Compatible with Citrix Xen and Microsoft Hyper-V virtualization products.</p> </li> <li> <p> <b>Stream-optimized ESX Virtual Machine Disk (VMDK)</b> – Compatible with VMware ESX and VMware vSphere versions 4, 5, and 6.</p> </li> <li> <p> <b>Raw</b> – Raw format.</p> </li> </ul>',
      }),
    ]),
    s3Bucket: Type.Intersect([
      NonEmptyStringSchema,
      Type.Any({
        description: 'The S3 bucket in which to store the output disk images for your VM.',
      }),
    ]),
    s3Prefix: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            'The Amazon S3 path for the bucket where the output disk images for your VM are stored.',
        }),
      ]),
    ),
  },
  {
    ref: 'S3ExportConfiguration',
    description:
      'Properties that configure export from your build instance to a compatible file format for your VM.',
  },
)

export type S3ExportConfiguration = Static<typeof S3ExportConfigurationSchema>

export const TargetResourceCountSchema = Type.Integer({
  ref: 'TargetResourceCount',
  minimum: 1,
  maximum: 10000,
})

export type TargetResourceCount = Static<typeof TargetResourceCountSchema>

export const FastLaunchSnapshotConfigurationSchema = Type.Object(
  {
    targetResourceCount: Type.Optional(
      Type.Intersect([
        TargetResourceCountSchema,
        Type.Any({
          description:
            'The number of pre-provisioned snapshots to keep on hand for a fast-launch enabled Windows AMI.',
        }),
      ]),
    ),
  },
  {
    ref: 'FastLaunchSnapshotConfiguration',
    description:
      'Configuration settings for creating and managing pre-provisioned snapshots for a fast-launch enabled Windows AMI.',
  },
)

export type FastLaunchSnapshotConfiguration = Static<typeof FastLaunchSnapshotConfigurationSchema>

export const MaxParallelLaunchesSchema = Type.Integer({
  ref: 'MaxParallelLaunches',
  minimum: 1,
  maximum: 10000,
})

export type MaxParallelLaunches = Static<typeof MaxParallelLaunchesSchema>

export const FastLaunchLaunchTemplateSpecificationSchema = Type.Object(
  {
    launchTemplateId: Type.Optional(
      Type.Intersect([
        LaunchTemplateIdSchema,
        Type.Any({
          description:
            'The ID of the launch template to use for faster launching for a Windows AMI.',
        }),
      ]),
    ),
    launchTemplateName: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            'The name of the launch template to use for faster launching for a Windows AMI.',
        }),
      ]),
    ),
    launchTemplateVersion: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            'The version of the launch template to use for faster launching for a Windows AMI.',
        }),
      ]),
    ),
  },
  {
    ref: 'FastLaunchLaunchTemplateSpecification',
    description:
      '<p>Identifies the launch template that the associated Windows AMI uses for launching an instance when faster launching is enabled.</p> <note> <p>You can specify either the <code>launchTemplateName</code> or the <code>launchTemplateId</code>, but not both.</p> </note>',
  },
)

export type FastLaunchLaunchTemplateSpecification = Static<
  typeof FastLaunchLaunchTemplateSpecificationSchema
>

export const FastLaunchConfigurationSchema = Type.Object(
  {
    enabled: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          'A Boolean that represents the current state of faster launching for the Windows AMI. Set to <code>true</code> to start using Windows faster launching, or <code>false</code> to stop using it.',
      }),
    ]),
    snapshotConfiguration: Type.Optional(
      Type.Intersect([
        FastLaunchSnapshotConfigurationSchema,
        Type.Any({
          description:
            'Configuration settings for managing the number of snapshots that are created from pre-provisioned instances for the Windows AMI when faster launching is enabled.',
        }),
      ]),
    ),
    maxParallelLaunches: Type.Optional(
      Type.Intersect([
        MaxParallelLaunchesSchema,
        Type.Any({
          description:
            'The maximum number of parallel instances that are launched for creating resources.',
        }),
      ]),
    ),
    launchTemplate: Type.Optional(
      Type.Intersect([
        FastLaunchLaunchTemplateSpecificationSchema,
        Type.Any({
          description:
            'The launch template that the fast-launch enabled Windows AMI uses when it launches Windows instances to create pre-provisioned snapshots.',
        }),
      ]),
    ),
    accountId: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({ description: 'The owner account ID for the fast-launch enabled Windows AMI.' }),
      ]),
    ),
  },
  {
    ref: 'FastLaunchConfiguration',
    description: 'Define and configure faster launching for output Windows AMIs.',
  },
)

export type FastLaunchConfiguration = Static<typeof FastLaunchConfigurationSchema>

export const FastLaunchConfigurationListSchema = Type.Array(FastLaunchConfigurationSchema, {
  ref: 'FastLaunchConfigurationList',
  minItems: 1,
  maxItems: 1000,
})

export type FastLaunchConfigurationList = Static<typeof FastLaunchConfigurationListSchema>

export const DistributionSchema = Type.Object(
  {
    region: Type.Intersect([NonEmptyStringSchema, Type.Any({ description: 'The target Region.' })]),
    amiDistributionConfiguration: Type.Optional(
      Type.Intersect([
        AmiDistributionConfigurationSchema,
        Type.Any({
          description: 'The specific AMI settings; for example, launch permissions or AMI tags.',
        }),
      ]),
    ),
    containerDistributionConfiguration: Type.Optional(
      Type.Intersect([
        ContainerDistributionConfigurationSchema,
        Type.Any({
          description:
            'Container distribution settings for encryption, licensing, and sharing in a specific Region.',
        }),
      ]),
    ),
    licenseConfigurationArns: Type.Optional(
      Type.Intersect([
        LicenseConfigurationArnListSchema,
        Type.Any({
          description:
            'The License Manager Configuration to associate with the AMI in the specified Region.',
        }),
      ]),
    ),
    launchTemplateConfigurations: Type.Optional(
      Type.Intersect([
        LaunchTemplateConfigurationListSchema,
        Type.Any({
          description:
            'A group of launchTemplateConfiguration settings that apply to image distribution for specified accounts.',
        }),
      ]),
    ),
    s3ExportConfiguration: Type.Optional(
      Type.Intersect([
        S3ExportConfigurationSchema,
        Type.Any({
          description:
            'Configure export settings to deliver disk images created from your image build, using a file format that is compatible with your VMs in that Region.',
        }),
      ]),
    ),
    fastLaunchConfigurations: Type.Optional(
      Type.Intersect([
        FastLaunchConfigurationListSchema,
        Type.Any({
          description: 'The Windows faster-launching configurations to use for AMI distribution.',
        }),
      ]),
    ),
  },
  { ref: 'Distribution', description: 'Defines the settings for a specific Region.' },
)

export type Distribution = Static<typeof DistributionSchema>

export const CreateImageResponseSchema = Type.Object(
  {
    requestId: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The request ID that uniquely identifies this request.' }),
      ]),
    ),
    clientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({ description: 'The idempotency token used to make this request idempotent.' }),
      ]),
    ),
    imageBuildVersionArn: Type.Optional(
      Type.Intersect([
        ImageBuildVersionArnSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the image that this request created.',
        }),
      ]),
    ),
  },
  { ref: 'CreateImageResponse' },
)

export type CreateImageResponse = Static<typeof CreateImageResponseSchema>

export const ImageTestsTimeoutMinutesSchema = Type.Integer({
  ref: 'ImageTestsTimeoutMinutes',
  minimum: 60,
  maximum: 1440,
})

export type ImageTestsTimeoutMinutes = Static<typeof ImageTestsTimeoutMinutesSchema>

export const EcrConfigurationSchema = Type.Object(
  {
    repositoryName: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            'The name of the container repository that Amazon Inspector scans to identify findings for your container images. The name includes the path for the repository location. If you don’t provide this information, Image Builder creates a repository in your account named <code>image-builder-image-scanning-repository</code> for vulnerability scans of your output container images.',
        }),
      ]),
    ),
    containerTags: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description:
            'Tags for Image Builder to apply to the output container image that &amp;INS; scans. Tags can help you identify and manage your scanned images.',
        }),
      ]),
    ),
  },
  {
    ref: 'EcrConfiguration',
    description:
      'Settings that Image Builder uses to configure the ECR repository and the output container images that Amazon Inspector scans.',
  },
)

export type EcrConfiguration = Static<typeof EcrConfigurationSchema>

export const ImagePipelineArnSchema = Type.String({
  ref: 'ImagePipelineArn',
  pattern: '^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image-pipeline/[a-z0-9-_]+$',
})

export type ImagePipelineArn = Static<typeof ImagePipelineArnSchema>

export const CreateImagePipelineResponseSchema = Type.Object(
  {
    requestId: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The request ID that uniquely identifies this request.' }),
      ]),
    ),
    clientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({ description: 'The idempotency token used to make this request idempotent.' }),
      ]),
    ),
    imagePipelineArn: Type.Optional(
      Type.Intersect([
        ImagePipelineArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the image pipeline that was created by this request.',
        }),
      ]),
    ),
  },
  { ref: 'CreateImagePipelineResponse' },
)

export type CreateImagePipelineResponse = Static<typeof CreateImagePipelineResponseSchema>

export const TimezoneSchema = Type.String({
  ref: 'Timezone',
  pattern: '[a-zA-Z0-9]{2,}(?:\\/[a-zA-z0-9-_+]+)*',
  minLength: 3,
  maxLength: 100,
})

export type Timezone = Static<typeof TimezoneSchema>

export const PipelineExecutionStartConditionSchema = Type.Union(
  [
    Type.Literal('EXPRESSION_MATCH_ONLY'),
    Type.Literal('EXPRESSION_MATCH_AND_DEPENDENCY_UPDATES_AVAILABLE'),
  ],
  { ref: 'PipelineExecutionStartCondition' },
)

export type PipelineExecutionStartCondition = Static<typeof PipelineExecutionStartConditionSchema>

export const ImageRecipeArnSchema = Type.String({
  ref: 'ImageRecipeArn',
  pattern:
    '^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image-recipe/[a-z0-9-_]+/[0-9]+\\.[0-9]+\\.[0-9]+$',
})

export type ImageRecipeArn = Static<typeof ImageRecipeArnSchema>

export const CreateImageRecipeResponseSchema = Type.Object(
  {
    requestId: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The request ID that uniquely identifies this request.' }),
      ]),
    ),
    clientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({ description: 'The idempotency token used to make this request idempotent.' }),
      ]),
    ),
    imageRecipeArn: Type.Optional(
      Type.Intersect([
        ImageRecipeArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the image recipe that was created by this request.',
        }),
      ]),
    ),
  },
  { ref: 'CreateImageRecipeResponse' },
)

export type CreateImageRecipeResponse = Static<typeof CreateImageRecipeResponseSchema>

export const SystemsManagerAgentSchema = Type.Object(
  {
    uninstallAfterBuild: Type.Optional(
      Type.Intersect([
        NullableBooleanSchema,
        Type.Any({
          description:
            "Controls whether the Systems Manager agent is removed from your final build image, prior to creating the new AMI. If this is set to true, then the agent is removed from the final image. If it's set to false, then the agent is left in, so that it is included in the new AMI. The default value is false.",
        }),
      ]),
    ),
  },
  {
    ref: 'SystemsManagerAgent',
    description: 'Contains settings for the Systems Manager agent on your build instance.',
  },
)

export type SystemsManagerAgent = Static<typeof SystemsManagerAgentSchema>

export const UserDataOverrideSchema = Type.String({
  ref: 'UserDataOverride',
  pattern: '^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$',
  minLength: 1,
  maxLength: 21847,
})

export type UserDataOverride = Static<typeof UserDataOverrideSchema>

export const InfrastructureConfigurationArnSchema = Type.String({
  ref: 'InfrastructureConfigurationArn',
  pattern:
    '^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):infrastructure-configuration/[a-z0-9-_]+$',
})

export type InfrastructureConfigurationArn = Static<typeof InfrastructureConfigurationArnSchema>

export const CreateInfrastructureConfigurationResponseSchema = Type.Object(
  {
    requestId: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The request ID that uniquely identifies this request.' }),
      ]),
    ),
    clientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({ description: 'The idempotency token used to make this request idempotent.' }),
      ]),
    ),
    infrastructureConfigurationArn: Type.Optional(
      Type.Intersect([
        InfrastructureConfigurationArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the infrastructure configuration that was created by this request.',
        }),
      ]),
    ),
  },
  { ref: 'CreateInfrastructureConfigurationResponse' },
)

export type CreateInfrastructureConfigurationResponse = Static<
  typeof CreateInfrastructureConfigurationResponseSchema
>

export const InstanceTypeSchema = Type.String({ ref: 'InstanceType' })

export type InstanceType = Static<typeof InstanceTypeSchema>

export const S3LogsSchema = Type.Object(
  {
    s3BucketName: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The S3 bucket in which to store the logs.' }),
      ]),
    ),
    s3KeyPrefix: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The Amazon S3 path to the bucket where the logs are stored.' }),
      ]),
    ),
  },
  { ref: 'S3Logs', description: 'Amazon S3 logging configuration.' },
)

export type S3Logs = Static<typeof S3LogsSchema>

export const HttpTokensSchema = Type.String({ ref: 'HttpTokens', pattern: 'optional|required' })

export type HttpTokens = Static<typeof HttpTokensSchema>

export const HttpPutResponseHopLimitSchema = Type.Integer({
  ref: 'HttpPutResponseHopLimit',
  minimum: 1,
  maximum: 64,
})

export type HttpPutResponseHopLimit = Static<typeof HttpPutResponseHopLimitSchema>

export const DeleteComponentResponseSchema = Type.Object(
  {
    requestId: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The request ID that uniquely identifies this request.' }),
      ]),
    ),
    componentBuildVersionArn: Type.Optional(
      Type.Intersect([
        ComponentBuildVersionArnSchema,
        Type.Any({
          description: 'The ARN of the component build version that this request deleted.',
        }),
      ]),
    ),
  },
  { ref: 'DeleteComponentResponse' },
)

export type DeleteComponentResponse = Static<typeof DeleteComponentResponseSchema>

export const ResourceDependencyExceptionSchema = Type.Any({ ref: 'ResourceDependencyException' })

export type ResourceDependencyException = Static<typeof ResourceDependencyExceptionSchema>

export const DeleteContainerRecipeResponseSchema = Type.Object(
  {
    requestId: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The request ID that uniquely identifies this request.' }),
      ]),
    ),
    containerRecipeArn: Type.Optional(
      Type.Intersect([
        ContainerRecipeArnSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the container recipe that was deleted.',
        }),
      ]),
    ),
  },
  { ref: 'DeleteContainerRecipeResponse' },
)

export type DeleteContainerRecipeResponse = Static<typeof DeleteContainerRecipeResponseSchema>

export const DeleteDistributionConfigurationResponseSchema = Type.Object(
  {
    requestId: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The request ID that uniquely identifies this request.' }),
      ]),
    ),
    distributionConfigurationArn: Type.Optional(
      Type.Intersect([
        DistributionConfigurationArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the distribution configuration that was deleted.',
        }),
      ]),
    ),
  },
  { ref: 'DeleteDistributionConfigurationResponse' },
)

export type DeleteDistributionConfigurationResponse = Static<
  typeof DeleteDistributionConfigurationResponseSchema
>

export const DeleteImageResponseSchema = Type.Object(
  {
    requestId: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The request ID that uniquely identifies this request.' }),
      ]),
    ),
    imageBuildVersionArn: Type.Optional(
      Type.Intersect([
        ImageBuildVersionArnSchema,
        Type.Any({
          description: 'The ARN of the Image Builder image resource that this request deleted.',
        }),
      ]),
    ),
  },
  { ref: 'DeleteImageResponse' },
)

export type DeleteImageResponse = Static<typeof DeleteImageResponseSchema>

export const DeleteImagePipelineResponseSchema = Type.Object(
  {
    requestId: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The request ID that uniquely identifies this request.' }),
      ]),
    ),
    imagePipelineArn: Type.Optional(
      Type.Intersect([
        ImagePipelineArnSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the image pipeline that was deleted.',
        }),
      ]),
    ),
  },
  { ref: 'DeleteImagePipelineResponse' },
)

export type DeleteImagePipelineResponse = Static<typeof DeleteImagePipelineResponseSchema>

export const DeleteImageRecipeResponseSchema = Type.Object(
  {
    requestId: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The request ID that uniquely identifies this request.' }),
      ]),
    ),
    imageRecipeArn: Type.Optional(
      Type.Intersect([
        ImageRecipeArnSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the image recipe that was deleted.',
        }),
      ]),
    ),
  },
  { ref: 'DeleteImageRecipeResponse' },
)

export type DeleteImageRecipeResponse = Static<typeof DeleteImageRecipeResponseSchema>

export const DeleteInfrastructureConfigurationResponseSchema = Type.Object(
  {
    requestId: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The request ID that uniquely identifies this request.' }),
      ]),
    ),
    infrastructureConfigurationArn: Type.Optional(
      Type.Intersect([
        InfrastructureConfigurationArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the infrastructure configuration that was deleted.',
        }),
      ]),
    ),
  },
  { ref: 'DeleteInfrastructureConfigurationResponse' },
)

export type DeleteInfrastructureConfigurationResponse = Static<
  typeof DeleteInfrastructureConfigurationResponseSchema
>

export const ImageBuilderArnSchema = Type.String({
  ref: 'ImageBuilderArn',
  pattern:
    '^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):(?:image-recipe|container-recipe|infrastructure-configuration|distribution-configuration|component|image|image-pipeline|workflow\\/(?:build|test|distribution))/[a-z0-9-_]+(?:/(?:(?:x|[0-9]+)\\.(?:x|[0-9]+)\\.(?:x|[0-9]+))(?:/[0-9]+)?)?$',
})

export type ImageBuilderArn = Static<typeof ImageBuilderArnSchema>

export const ResourceNameSchema = Type.String({
  ref: 'ResourceName',
  pattern: '^[-_A-Za-z-0-9][-_A-Za-z0-9 ]{1,126}[-_A-Za-z-0-9]$',
})

export type ResourceName = Static<typeof ResourceNameSchema>

export const VersionNumberSchema = Type.String({
  ref: 'VersionNumber',
  pattern: '^[0-9]+\\.[0-9]+\\.[0-9]+$',
})

export type VersionNumber = Static<typeof VersionNumberSchema>

export const ComponentTypeSchema = Type.Union([Type.Literal('BUILD'), Type.Literal('TEST')], {
  ref: 'ComponentType',
})

export type ComponentType = Static<typeof ComponentTypeSchema>

export const PlatformSchema = Type.Union([Type.Literal('Windows'), Type.Literal('Linux')], {
  ref: 'Platform',
})

export type Platform = Static<typeof PlatformSchema>

export const OsVersionListSchema = Type.Array(OsVersionSchema, {
  ref: 'OsVersionList',
  minItems: 1,
  maxItems: 25,
})

export type OsVersionList = Static<typeof OsVersionListSchema>

export const ComponentStatusSchema = Type.Literal('DEPRECATED', { ref: 'ComponentStatus' })

export type ComponentStatus = Static<typeof ComponentStatusSchema>

export const ComponentStateSchema = Type.Object(
  {
    status: Type.Optional(
      Type.Intersect([
        ComponentStatusSchema,
        Type.Any({ description: 'The current state of the component.' }),
      ]),
    ),
    reason: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'Describes how or why the component changed state.' }),
      ]),
    ),
  },
  {
    ref: 'ComponentState',
    description:
      'A group of fields that describe the current status of components that are no longer active.',
  },
)

export type ComponentState = Static<typeof ComponentStateSchema>

export const ComponentParameterTypeSchema = Type.String({
  ref: 'ComponentParameterType',
  pattern: '^String|Integer|Boolean|StringList$',
  minLength: 1,
  maxLength: 20,
})

export type ComponentParameterType = Static<typeof ComponentParameterTypeSchema>

export const ComponentParameterDescriptionSchema = Type.String({
  ref: 'ComponentParameterDescription',
  pattern: '[^\\x00]+',
  minLength: 1,
  maxLength: 1024,
})

export type ComponentParameterDescription = Static<typeof ComponentParameterDescriptionSchema>

export const ComponentParameterDetailSchema = Type.Object(
  {
    name: Type.Intersect([
      ComponentParameterNameSchema,
      Type.Any({ description: 'The name of this input parameter.' }),
    ]),
    type: Type.Intersect([
      ComponentParameterTypeSchema,
      Type.Any({
        description:
          'The type of input this parameter provides. The currently supported value is "string".',
      }),
    ]),
    defaultValue: Type.Optional(
      Type.Intersect([
        ComponentParameterValueListSchema,
        Type.Any({ description: 'The default value of this parameter if no input is provided.' }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        ComponentParameterDescriptionSchema,
        Type.Any({ description: 'Describes this parameter.' }),
      ]),
    ),
  },
  {
    ref: 'ComponentParameterDetail',
    description:
      'Defines a parameter that is used to provide configuration details for the component.',
  },
)

export type ComponentParameterDetail = Static<typeof ComponentParameterDetailSchema>

export const ComponentParameterDetailListSchema = Type.Array(ComponentParameterDetailSchema, {
  ref: 'ComponentParameterDetailList',
})

export type ComponentParameterDetailList = Static<typeof ComponentParameterDetailListSchema>

export const ComponentDataSchema = Type.String({ ref: 'ComponentData' })

export type ComponentData = Static<typeof ComponentDataSchema>

export const DateTimeSchema = Type.String({ ref: 'DateTime' })

export type DateTime = Static<typeof DateTimeSchema>

export const ComponentSchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([
        ImageBuilderArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the component.' }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([ResourceNameSchema, Type.Any({ description: 'The name of the component.' })]),
    ),
    version: Type.Optional(
      Type.Intersect([
        VersionNumberSchema,
        Type.Any({ description: 'The version of the component.' }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The description of the component.' }),
      ]),
    ),
    changeDescription: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The change description of the component.' }),
      ]),
    ),
    type: Type.Optional(
      Type.Intersect([
        ComponentTypeSchema,
        Type.Any({
          description:
            'The component type specifies whether Image Builder uses the component to build the image or only to test it.',
        }),
      ]),
    ),
    platform: Type.Optional(
      Type.Intersect([
        PlatformSchema,
        Type.Any({ description: 'The operating system platform of the component.' }),
      ]),
    ),
    supportedOsVersions: Type.Optional(
      Type.Intersect([
        OsVersionListSchema,
        Type.Any({
          description:
            'The operating system (OS) version supported by the component. If the OS information is available, Image Builder performs a prefix match against the base image OS version during image recipe creation.',
        }),
      ]),
    ),
    state: Type.Optional(
      Type.Intersect([
        ComponentStateSchema,
        Type.Any({
          description:
            'Describes the current status of the component. This is used for components that are no longer active.',
        }),
      ]),
    ),
    parameters: Type.Optional(
      Type.Intersect([
        ComponentParameterDetailListSchema,
        Type.Any({
          description:
            'Contains parameter details for each of the parameters that the component document defined for the component.',
        }),
      ]),
    ),
    owner: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The owner of the component.' }),
      ]),
    ),
    data: Type.Optional(
      Type.Intersect([
        ComponentDataSchema,
        Type.Any({
          description: 'Component data contains the YAML document content for the component.',
        }),
      ]),
    ),
    kmsKeyId: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The KMS key identifier used to encrypt the component.' }),
      ]),
    ),
    encrypted: Type.Optional(
      Type.Intersect([
        NullableBooleanSchema,
        Type.Any({ description: 'The encryption status of the component.' }),
      ]),
    ),
    dateCreated: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The date that Image Builder created the component.' }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({ description: 'The tags that apply to the component.' }),
      ]),
    ),
    publisher: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            'Contains the name of the publisher if this is a third-party component. Otherwise, this property is empty.',
        }),
      ]),
    ),
    obfuscate: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Indicates whether component source is hidden from view in the console, and from component detail results for API, CLI, or SDK operations.',
        }),
      ]),
    ),
  },
  { ref: 'Component', description: 'A detailed view of a component.' },
)

export type Component = Static<typeof ComponentSchema>

export const GetComponentResponseSchema = Type.Object(
  {
    requestId: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The request ID that uniquely identifies this request.' }),
      ]),
    ),
    component: Type.Optional(
      Type.Intersect([
        ComponentSchema,
        Type.Any({ description: 'The component object associated with the specified ARN.' }),
      ]),
    ),
  },
  { ref: 'GetComponentResponse' },
)

export type GetComponentResponse = Static<typeof GetComponentResponseSchema>

export const ResourcePolicyDocumentSchema = Type.String({
  ref: 'ResourcePolicyDocument',
  minLength: 1,
  maxLength: 30000,
})

export type ResourcePolicyDocument = Static<typeof ResourcePolicyDocumentSchema>

export const GetComponentPolicyResponseSchema = Type.Object(
  {
    requestId: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The request ID that uniquely identifies this request.' }),
      ]),
    ),
    policy: Type.Optional(
      Type.Intersect([
        ResourcePolicyDocumentSchema,
        Type.Any({ description: 'The component policy.' }),
      ]),
    ),
  },
  { ref: 'GetComponentPolicyResponse' },
)

export type GetComponentPolicyResponse = Static<typeof GetComponentPolicyResponseSchema>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const ContainerTypeSchema = Type.Literal('DOCKER', { ref: 'ContainerType' })

export type ContainerType = Static<typeof ContainerTypeSchema>

export const ComponentConfigurationListSchema = Type.Array(ComponentConfigurationSchema, {
  ref: 'ComponentConfigurationList',
  minItems: 1,
})

export type ComponentConfigurationList = Static<typeof ComponentConfigurationListSchema>

export const InstanceConfigurationSchema = Type.Object(
  {
    image: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            'The AMI ID to use as the base image for a container build and test instance. If not specified, Image Builder will use the appropriate ECS-optimized AMI as a base image.',
        }),
      ]),
    ),
    blockDeviceMappings: Type.Optional(
      Type.Intersect([
        InstanceBlockDeviceMappingsSchema,
        Type.Any({
          description:
            'Defines the block devices to attach for building an instance from this Image Builder AMI.',
        }),
      ]),
    ),
  },
  {
    ref: 'InstanceConfiguration',
    description:
      'Defines a custom base AMI and block device mapping configurations of an instance used for building and testing container images.',
  },
)

export type InstanceConfiguration = Static<typeof InstanceConfigurationSchema>

export const DockerFileTemplateSchema = Type.String({ ref: 'DockerFileTemplate' })

export type DockerFileTemplate = Static<typeof DockerFileTemplateSchema>

export const ContainerRecipeSchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([
        ImageBuilderArnSchema,
        Type.Any({
          description:
            "<p>The Amazon Resource Name (ARN) of the container recipe.</p> <note> <p>Semantic versioning is included in each object's Amazon Resource Name (ARN), at the level that applies to that object as follows:</p> <ol> <li> <p>Versionless ARNs and Name ARNs do not include specific values in any of the nodes. The nodes are either left off entirely, or they are specified as wildcards, for example: x.x.x.</p> </li> <li> <p>Version ARNs have only the first three nodes: &lt;major&gt;.&lt;minor&gt;.&lt;patch&gt;</p> </li> <li> <p>Build version ARNs have all four nodes, and point to a specific build for a specific version of an object.</p> </li> </ol> </note>",
        }),
      ]),
    ),
    containerType: Type.Optional(
      Type.Intersect([
        ContainerTypeSchema,
        Type.Any({ description: 'Specifies the type of container, such as Docker.' }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({ description: 'The name of the container recipe.' }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The description of the container recipe.' }),
      ]),
    ),
    platform: Type.Optional(
      Type.Intersect([
        PlatformSchema,
        Type.Any({
          description: 'The system platform for the container, such as Windows or Linux.',
        }),
      ]),
    ),
    owner: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The owner of the container recipe.' }),
      ]),
    ),
    version: Type.Optional(
      Type.Intersect([
        VersionNumberSchema,
        Type.Any({
          description:
            '<p>The semantic version of the container recipe.</p> <note> <p>The semantic version has four nodes: &lt;major&gt;.&lt;minor&gt;.&lt;patch&gt;/&lt;build&gt;. You can assign values for the first three, and can filter on all of them.</p> <p> <b>Assignment:</b> For the first three nodes you can assign any positive integer value, including zero, with an upper limit of 2^30-1, or 1073741823 for each node. Image Builder automatically assigns the build number to the fourth node.</p> <p> <b>Patterns:</b> You can use any numeric pattern that adheres to the assignment requirements for the nodes that you can assign. For example, you might choose a software version pattern, such as 1.0.0, or a date, such as 2021.01.01.</p> <p> <b>Filtering:</b> With semantic versioning, you have the flexibility to use wildcards (x) to specify the most recent versions or nodes when selecting the base image or components for your recipe. When you use a wildcard in any node, all nodes to the right of the first wildcard must also be wildcards.</p> </note>',
        }),
      ]),
    ),
    components: Type.Optional(
      Type.Intersect([
        ComponentConfigurationListSchema,
        Type.Any({
          description:
            'Build and test components that are included in the container recipe. Recipes require a minimum of one build component, and can have a maximum of 20 build and test components in any combination.',
        }),
      ]),
    ),
    instanceConfiguration: Type.Optional(
      Type.Intersect([
        InstanceConfigurationSchema,
        Type.Any({
          description:
            'A group of options that can be used to configure an instance for building and testing container images.',
        }),
      ]),
    ),
    dockerfileTemplateData: Type.Optional(
      Type.Intersect([
        DockerFileTemplateSchema,
        Type.Any({
          description:
            'Dockerfiles are text documents that are used to build Docker containers, and ensure that they contain all of the elements required by the application running inside. The template data consists of contextual variables where Image Builder places build information or scripts, based on your container image recipe.',
        }),
      ]),
    ),
    kmsKeyId: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            'Identifies which KMS key is used to encrypt the container image for distribution to the target Region.',
        }),
      ]),
    ),
    encrypted: Type.Optional(
      Type.Intersect([
        NullableBooleanSchema,
        Type.Any({ description: 'A flag that indicates if the target container is encrypted.' }),
      ]),
    ),
    parentImage: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The base image for the container recipe.' }),
      ]),
    ),
    dateCreated: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The date when this container recipe was created.' }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({ description: 'Tags that are attached to the container recipe.' }),
      ]),
    ),
    workingDirectory: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The working directory for use during build and test workflows.' }),
      ]),
    ),
    targetRepository: Type.Optional(
      Type.Intersect([
        TargetContainerRepositorySchema,
        Type.Any({ description: 'The destination repository for the container image.' }),
      ]),
    ),
  },
  { ref: 'ContainerRecipe', description: 'A container recipe.' },
)

export type ContainerRecipe = Static<typeof ContainerRecipeSchema>

export const GetContainerRecipeResponseSchema = Type.Object(
  {
    requestId: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The request ID that uniquely identifies this request.' }),
      ]),
    ),
    containerRecipe: Type.Optional(
      Type.Intersect([
        ContainerRecipeSchema,
        Type.Any({ description: 'The container recipe object that is returned.' }),
      ]),
    ),
  },
  { ref: 'GetContainerRecipeResponse' },
)

export type GetContainerRecipeResponse = Static<typeof GetContainerRecipeResponseSchema>

export const GetContainerRecipePolicyResponseSchema = Type.Object(
  {
    requestId: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The request ID that uniquely identifies this request.' }),
      ]),
    ),
    policy: Type.Optional(
      Type.Intersect([
        ResourcePolicyDocumentSchema,
        Type.Any({ description: 'The container recipe policy object that is returned.' }),
      ]),
    ),
  },
  { ref: 'GetContainerRecipePolicyResponse' },
)

export type GetContainerRecipePolicyResponse = Static<typeof GetContainerRecipePolicyResponseSchema>

export const DistributionListSchema = Type.Array(DistributionSchema, { ref: 'DistributionList' })

export type DistributionList = Static<typeof DistributionListSchema>

export const DistributionTimeoutMinutesSchema = Type.Integer({
  ref: 'DistributionTimeoutMinutes',
  minimum: 30,
  maximum: 720,
})

export type DistributionTimeoutMinutes = Static<typeof DistributionTimeoutMinutesSchema>

export const DistributionConfigurationSchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([
        ImageBuilderArnSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the distribution configuration.',
        }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({ description: 'The name of the distribution configuration.' }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The description of the distribution configuration.' }),
      ]),
    ),
    distributions: Type.Optional(
      Type.Intersect([
        DistributionListSchema,
        Type.Any({
          description:
            'The distribution objects that apply Region-specific settings for the deployment of the image to targeted Regions.',
        }),
      ]),
    ),
    timeoutMinutes: Type.Intersect([
      DistributionTimeoutMinutesSchema,
      Type.Any({
        description: 'The maximum duration in minutes for this distribution configuration.',
      }),
    ]),
    dateCreated: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The date on which this distribution configuration was created.' }),
      ]),
    ),
    dateUpdated: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description: 'The date on which this distribution configuration was last updated.',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({ description: 'The tags of the distribution configuration.' }),
      ]),
    ),
  },
  { ref: 'DistributionConfiguration', description: 'A distribution configuration.' },
)

export type DistributionConfiguration = Static<typeof DistributionConfigurationSchema>

export const GetDistributionConfigurationResponseSchema = Type.Object(
  {
    requestId: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The request ID that uniquely identifies this request.' }),
      ]),
    ),
    distributionConfiguration: Type.Optional(
      Type.Intersect([
        DistributionConfigurationSchema,
        Type.Any({ description: 'The distribution configuration object.' }),
      ]),
    ),
  },
  { ref: 'GetDistributionConfigurationResponse' },
)

export type GetDistributionConfigurationResponse = Static<
  typeof GetDistributionConfigurationResponseSchema
>

export const ImageTypeSchema = Type.Union([Type.Literal('AMI'), Type.Literal('DOCKER')], {
  ref: 'ImageType',
})

export type ImageType = Static<typeof ImageTypeSchema>

export const ImageStatusSchema = Type.Union(
  [
    Type.Literal('PENDING'),
    Type.Literal('CREATING'),
    Type.Literal('BUILDING'),
    Type.Literal('TESTING'),
    Type.Literal('DISTRIBUTING'),
    Type.Literal('INTEGRATING'),
    Type.Literal('AVAILABLE'),
    Type.Literal('CANCELLED'),
    Type.Literal('FAILED'),
    Type.Literal('DEPRECATED'),
    Type.Literal('DELETED'),
  ],
  { ref: 'ImageStatus' },
)

export type ImageStatus = Static<typeof ImageStatusSchema>

export const ImageStateSchema = Type.Object(
  {
    status: Type.Optional(
      Type.Intersect([ImageStatusSchema, Type.Any({ description: 'The status of the image.' })]),
    ),
    reason: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The reason for the status of the image.' }),
      ]),
    ),
  },
  { ref: 'ImageState', description: 'Image status and the reason for that status.' },
)

export type ImageState = Static<typeof ImageStateSchema>

export const AdditionalInstanceConfigurationSchema = Type.Object(
  {
    systemsManagerAgent: Type.Optional(
      Type.Intersect([
        SystemsManagerAgentSchema,
        Type.Any({
          description: 'Contains settings for the Systems Manager agent on your build instance.',
        }),
      ]),
    ),
    userDataOverride: Type.Optional(
      Type.Intersect([
        UserDataOverrideSchema,
        Type.Any({
          description:
            '<p>Use this property to provide commands or a command script to run when you launch your build instance.</p> <p>The userDataOverride property replaces any commands that Image Builder might have added to ensure that Systems Manager is installed on your Linux build instance. If you override the user data, make sure that you add commands to install Systems Manager, if it is not pre-installed on your base image.</p> <note> <p>The user data is always base 64 encoded. For example, the following commands are encoded as <code>IyEvYmluL2Jhc2gKbWtkaXIgLXAgL3Zhci9iYi8KdG91Y2ggL3Zhci$</code>:</p> <p> <i>#!/bin/bash</i> </p> <p>mkdir -p /var/bb/</p> <p>touch /var</p> </note>',
        }),
      ]),
    ),
  },
  {
    ref: 'AdditionalInstanceConfiguration',
    description:
      '<p>In addition to your infrastructure configuration, these settings provide an extra layer of control over your build instances. You can also specify commands to run on launch for all of your build instances.</p> <p>Image Builder does not automatically install the Systems Manager agent on Windows instances. If your base image includes the Systems Manager agent, then the AMI that you create will also include the agent. For Linux instances, if the base image does not already include the Systems Manager agent, Image Builder installs it. For Linux instances where Image Builder installs the Systems Manager agent, you can choose whether to keep it for the AMI that you create.</p>',
  },
)

export type AdditionalInstanceConfiguration = Static<typeof AdditionalInstanceConfigurationSchema>

export const ImageRecipeSchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([
        ImageBuilderArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the image recipe.' }),
      ]),
    ),
    type: Type.Optional(
      Type.Intersect([
        ImageTypeSchema,
        Type.Any({
          description:
            'Specifies which type of image is created by the recipe - an AMI or a container image.',
        }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({ description: 'The name of the image recipe.' }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The description of the image recipe.' }),
      ]),
    ),
    platform: Type.Optional(
      Type.Intersect([
        PlatformSchema,
        Type.Any({ description: 'The platform of the image recipe.' }),
      ]),
    ),
    owner: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The owner of the image recipe.' }),
      ]),
    ),
    version: Type.Optional(
      Type.Intersect([
        VersionNumberSchema,
        Type.Any({ description: 'The version of the image recipe.' }),
      ]),
    ),
    components: Type.Optional(
      Type.Intersect([
        ComponentConfigurationListSchema,
        Type.Any({
          description:
            'The components that are included in the image recipe. Recipes require a minimum of one build component, and can have a maximum of 20 build and test components in any combination.',
        }),
      ]),
    ),
    parentImage: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The base image of the image recipe.' }),
      ]),
    ),
    blockDeviceMappings: Type.Optional(
      Type.Intersect([
        InstanceBlockDeviceMappingsSchema,
        Type.Any({
          description: 'The block device mappings to apply when creating images from this recipe.',
        }),
      ]),
    ),
    dateCreated: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The date on which this image recipe was created.' }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([TagMapSchema, Type.Any({ description: 'The tags of the image recipe.' })]),
    ),
    workingDirectory: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description: 'The working directory to be used during build and test workflows.',
        }),
      ]),
    ),
    additionalInstanceConfiguration: Type.Optional(
      Type.Intersect([
        AdditionalInstanceConfigurationSchema,
        Type.Any({
          description:
            'Before you create a new AMI, Image Builder launches temporary Amazon EC2 instances to build and test your image configuration. Instance configuration adds a layer of control over those instances. You can define settings and add scripts to run when an instance is launched from your AMI.',
        }),
      ]),
    ),
  },
  { ref: 'ImageRecipe', description: 'An image recipe.' },
)

export type ImageRecipe = Static<typeof ImageRecipeSchema>

export const ArnSchema = Type.String({ ref: 'Arn' })

export type Arn = Static<typeof ArnSchema>

export const InstanceTypeListSchema = Type.Array(InstanceTypeSchema, { ref: 'InstanceTypeList' })

export type InstanceTypeList = Static<typeof InstanceTypeListSchema>

export const InstanceProfileNameTypeSchema = Type.String({
  ref: 'InstanceProfileNameType',
  pattern: '^[\\w+=,.@-]+$',
  minLength: 1,
  maxLength: 256,
})

export type InstanceProfileNameType = Static<typeof InstanceProfileNameTypeSchema>

export const SecurityGroupIdsSchema = Type.Array(NonEmptyStringSchema, { ref: 'SecurityGroupIds' })

export type SecurityGroupIds = Static<typeof SecurityGroupIdsSchema>

export const LoggingSchema = Type.Object(
  {
    s3Logs: Type.Optional(
      Type.Intersect([
        S3LogsSchema,
        Type.Any({ description: 'The Amazon S3 logging configuration.' }),
      ]),
    ),
  },
  {
    ref: 'Logging',
    description: 'Logging configuration defines where Image Builder uploads your logs.',
  },
)

export type Logging = Static<typeof LoggingSchema>

export const ResourceTagMapSchema = Type.Record(Type.String(), TagValueSchema, {
  ref: 'ResourceTagMap',
  minProperties: 1,
  maxProperties: 30,
})

export type ResourceTagMap = Static<typeof ResourceTagMapSchema>

export const InstanceMetadataOptionsSchema = Type.Object(
  {
    httpTokens: Type.Optional(
      Type.Intersect([
        HttpTokensSchema,
        Type.Any({
          description:
            '<p>Indicates whether a signed token header is required for instance metadata retrieval requests. The values affect the response as follows:</p> <ul> <li> <p> <b>required</b> – When you retrieve the IAM role credentials, version 2.0 credentials are returned in all cases.</p> </li> <li> <p> <b>optional</b> – You can include a signed token header in your request to retrieve instance metadata, or you can leave it out. If you include it, version 2.0 credentials are returned for the IAM role. Otherwise, version 1.0 credentials are returned.</p> </li> </ul> <p>The default setting is <b>optional</b>.</p>',
        }),
      ]),
    ),
    httpPutResponseHopLimit: Type.Optional(
      Type.Intersect([
        HttpPutResponseHopLimitSchema,
        Type.Any({
          description:
            'Limit the number of hops that an instance metadata request can traverse to reach its destination. The default is one hop. However, if HTTP tokens are required, container image builds need a minimum of two hops.',
        }),
      ]),
    ),
  },
  {
    ref: 'InstanceMetadataOptions',
    description:
      'The instance metadata options that apply to the HTTP requests that pipeline builds use to launch EC2 build and test instances. For more information about instance metadata options, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/configuring-instance-metadata-options.html">Configure the instance metadata options</a> in the <i> <i>Amazon EC2 User Guide</i> </i> for Linux instances, or <a href="https://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/configuring-instance-metadata-options.html">Configure the instance metadata options</a> in the <i> <i>Amazon EC2 Windows Guide</i> </i> for Windows instances.',
  },
)

export type InstanceMetadataOptions = Static<typeof InstanceMetadataOptionsSchema>

export const InfrastructureConfigurationSchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([
        ImageBuilderArnSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the infrastructure configuration.',
        }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({ description: 'The name of the infrastructure configuration.' }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The description of the infrastructure configuration.' }),
      ]),
    ),
    instanceTypes: Type.Optional(
      Type.Intersect([
        InstanceTypeListSchema,
        Type.Any({ description: 'The instance types of the infrastructure configuration.' }),
      ]),
    ),
    instanceProfileName: Type.Optional(
      Type.Intersect([
        InstanceProfileNameTypeSchema,
        Type.Any({ description: 'The instance profile of the infrastructure configuration.' }),
      ]),
    ),
    securityGroupIds: Type.Optional(
      Type.Intersect([
        SecurityGroupIdsSchema,
        Type.Any({ description: 'The security group IDs of the infrastructure configuration.' }),
      ]),
    ),
    subnetId: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The subnet ID of the infrastructure configuration.' }),
      ]),
    ),
    logging: Type.Optional(
      Type.Intersect([
        LoggingSchema,
        Type.Any({ description: 'The logging configuration of the infrastructure configuration.' }),
      ]),
    ),
    keyPair: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The Amazon EC2 key pair of the infrastructure configuration.' }),
      ]),
    ),
    terminateInstanceOnFailure: Type.Optional(
      Type.Intersect([
        NullableBooleanSchema,
        Type.Any({
          description:
            'The terminate instance on failure configuration of the infrastructure configuration.',
        }),
      ]),
    ),
    snsTopicArn: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) for the SNS topic to which we send image build event notifications.</p> <note> <p>EC2 Image Builder is unable to send notifications to SNS topics that are encrypted using keys from other accounts. The key that is used to encrypt the SNS topic must reside in the account that the Image Builder service runs under.</p> </note>',
        }),
      ]),
    ),
    dateCreated: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description: 'The date on which the infrastructure configuration was created.',
        }),
      ]),
    ),
    dateUpdated: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description: 'The date on which the infrastructure configuration was last updated.',
        }),
      ]),
    ),
    resourceTags: Type.Optional(
      Type.Intersect([
        ResourceTagMapSchema,
        Type.Any({ description: 'The tags attached to the resource created by Image Builder.' }),
      ]),
    ),
    instanceMetadataOptions: Type.Optional(
      Type.Intersect([
        InstanceMetadataOptionsSchema,
        Type.Any({
          description:
            'The instance metadata option settings for the infrastructure configuration.',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({ description: 'The tags of the infrastructure configuration.' }),
      ]),
    ),
  },
  {
    ref: 'InfrastructureConfiguration',
    description: 'Details of the infrastructure configuration.',
  },
)

export type InfrastructureConfiguration = Static<typeof InfrastructureConfigurationSchema>

export const ImageTestsConfigurationSchema = Type.Object(
  {
    imageTestsEnabled: Type.Optional(
      Type.Intersect([
        NullableBooleanSchema,
        Type.Any({
          description:
            'Determines if tests should run after building the image. Image Builder defaults to enable tests to run following the image build, before image distribution.',
        }),
      ]),
    ),
    timeoutMinutes: Type.Optional(
      Type.Intersect([
        ImageTestsTimeoutMinutesSchema,
        Type.Any({
          description:
            '<p>The maximum time in minutes that tests are permitted to run.</p> <note> <p>The timeoutMinutes attribute is not currently active. This value is ignored.</p> </note>',
        }),
      ]),
    ),
  },
  {
    ref: 'ImageTestsConfiguration',
    description:
      'Configure image tests for your pipeline build. Tests run after building the image, to verify that the AMI or container image is valid before distributing it.',
  },
)

export type ImageTestsConfiguration = Static<typeof ImageTestsConfigurationSchema>

export const AmiSchema = Type.Object(
  {
    region: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The Amazon Web Services Region of the Amazon EC2 AMI.' }),
      ]),
    ),
    image: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The AMI ID of the Amazon EC2 AMI.' }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The name of the Amazon EC2 AMI.' }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            'The description of the Amazon EC2 AMI. Minimum and maximum length are in characters.',
        }),
      ]),
    ),
    state: Type.Optional(ImageStateSchema),
    accountId: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The account ID of the owner of the AMI.' }),
      ]),
    ),
  },
  { ref: 'Ami', description: 'Details of an Amazon EC2 AMI.' },
)

export type Ami = Static<typeof AmiSchema>

export const AmiListSchema = Type.Array(AmiSchema, { ref: 'AmiList' })

export type AmiList = Static<typeof AmiListSchema>

export const ContainerSchema = Type.Object(
  {
    region: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            'Containers and container images are Region-specific. This is the Region context for the container.',
        }),
      ]),
    ),
    imageUris: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({ description: 'A list of URIs for containers created in the context Region.' }),
      ]),
    ),
  },
  {
    ref: 'Container',
    description: 'A container encapsulates the runtime environment for an application.',
  },
)

export type Container = Static<typeof ContainerSchema>

export const ContainerListSchema = Type.Array(ContainerSchema, { ref: 'ContainerList' })

export type ContainerList = Static<typeof ContainerListSchema>

export const OutputResourcesSchema = Type.Object(
  {
    amis: Type.Optional(
      Type.Intersect([
        AmiListSchema,
        Type.Any({ description: 'The Amazon EC2 AMIs created by this image.' }),
      ]),
    ),
    containers: Type.Optional(
      Type.Intersect([
        ContainerListSchema,
        Type.Any({
          description:
            'Container images that the pipeline has generated and stored in the output repository.',
        }),
      ]),
    ),
  },
  { ref: 'OutputResources', description: 'The resources produced by this image.' },
)

export type OutputResources = Static<typeof OutputResourcesSchema>

export const BuildTypeSchema = Type.Union(
  [Type.Literal('USER_INITIATED'), Type.Literal('SCHEDULED'), Type.Literal('IMPORT')],
  { ref: 'BuildType' },
)

export type BuildType = Static<typeof BuildTypeSchema>

export const ImageSourceSchema = Type.Union(
  [
    Type.Literal('AMAZON_MANAGED'),
    Type.Literal('AWS_MARKETPLACE'),
    Type.Literal('IMPORTED'),
    Type.Literal('CUSTOM'),
  ],
  { ref: 'ImageSource' },
)

export type ImageSource = Static<typeof ImageSourceSchema>

export const ImageScanStatusSchema = Type.Union(
  [
    Type.Literal('PENDING'),
    Type.Literal('SCANNING'),
    Type.Literal('COLLECTING'),
    Type.Literal('COMPLETED'),
    Type.Literal('ABANDONED'),
    Type.Literal('FAILED'),
    Type.Literal('TIMED_OUT'),
  ],
  { ref: 'ImageScanStatus' },
)

export type ImageScanStatus = Static<typeof ImageScanStatusSchema>

export const ImageScanStateSchema = Type.Object(
  {
    status: Type.Optional(
      Type.Intersect([
        ImageScanStatusSchema,
        Type.Any({ description: 'The current state of vulnerability scans for the image.' }),
      ]),
    ),
    reason: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The reason for the scan status for the image.' }),
      ]),
    ),
  },
  {
    ref: 'ImageScanState',
    description:
      'Shows the vulnerability scan status for a specific image, and the reason for that status.',
  },
)

export type ImageScanState = Static<typeof ImageScanStateSchema>

export const ImageScanningConfigurationSchema = Type.Object(
  {
    imageScanningEnabled: Type.Optional(
      Type.Intersect([
        NullableBooleanSchema,
        Type.Any({
          description:
            'A setting that indicates whether Image Builder keeps a snapshot of the vulnerability scans that Amazon Inspector runs against the build instance when you create a new image.',
        }),
      ]),
    ),
    ecrConfiguration: Type.Optional(
      Type.Intersect([
        EcrConfigurationSchema,
        Type.Any({ description: 'Contains Amazon ECR settings for vulnerability scans.' }),
      ]),
    ),
  },
  {
    ref: 'ImageScanningConfiguration',
    description: 'Contains settings for Image Builder image resource and container image scans.',
  },
)

export type ImageScanningConfiguration = Static<typeof ImageScanningConfigurationSchema>

export const ImageSchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([
        ImageBuilderArnSchema,
        Type.Any({
          description:
            "<p>The Amazon Resource Name (ARN) of the image.</p> <note> <p>Semantic versioning is included in each object's Amazon Resource Name (ARN), at the level that applies to that object as follows:</p> <ol> <li> <p>Versionless ARNs and Name ARNs do not include specific values in any of the nodes. The nodes are either left off entirely, or they are specified as wildcards, for example: x.x.x.</p> </li> <li> <p>Version ARNs have only the first three nodes: &lt;major&gt;.&lt;minor&gt;.&lt;patch&gt;</p> </li> <li> <p>Build version ARNs have all four nodes, and point to a specific build for a specific version of an object.</p> </li> </ol> </note>",
        }),
      ]),
    ),
    type: Type.Optional(
      Type.Intersect([
        ImageTypeSchema,
        Type.Any({
          description: 'Specifies whether this image produces an AMI or a container image.',
        }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([ResourceNameSchema, Type.Any({ description: 'The name of the image.' })]),
    ),
    version: Type.Optional(
      Type.Intersect([
        VersionNumberSchema,
        Type.Any({
          description:
            '<p>The semantic version of the image.</p> <note> <p>The semantic version has four nodes: &lt;major&gt;.&lt;minor&gt;.&lt;patch&gt;/&lt;build&gt;. You can assign values for the first three, and can filter on all of them.</p> <p> <b>Assignment:</b> For the first three nodes you can assign any positive integer value, including zero, with an upper limit of 2^30-1, or 1073741823 for each node. Image Builder automatically assigns the build number to the fourth node.</p> <p> <b>Patterns:</b> You can use any numeric pattern that adheres to the assignment requirements for the nodes that you can assign. For example, you might choose a software version pattern, such as 1.0.0, or a date, such as 2021.01.01.</p> <p> <b>Filtering:</b> With semantic versioning, you have the flexibility to use wildcards (x) to specify the most recent versions or nodes when selecting the base image or components for your recipe. When you use a wildcard in any node, all nodes to the right of the first wildcard must also be wildcards.</p> </note>',
        }),
      ]),
    ),
    platform: Type.Optional(
      Type.Intersect([
        PlatformSchema,
        Type.Any({ description: 'The image operating system platform, such as Linux or Windows.' }),
      ]),
    ),
    enhancedImageMetadataEnabled: Type.Optional(
      Type.Intersect([
        NullableBooleanSchema,
        Type.Any({
          description:
            'Indicates whether Image Builder collects additional information about the image, such as the operating system (OS) version and package list.',
        }),
      ]),
    ),
    osVersion: Type.Optional(
      Type.Intersect([
        OsVersionSchema,
        Type.Any({
          description:
            'The operating system version for instances that launch from this image. For example, Amazon Linux 2, Ubuntu 18, or Microsoft Windows Server 2019.',
        }),
      ]),
    ),
    state: Type.Optional(
      Type.Intersect([ImageStateSchema, Type.Any({ description: 'The state of the image.' })]),
    ),
    imageRecipe: Type.Optional(
      Type.Intersect([
        ImageRecipeSchema,
        Type.Any({
          description:
            'For images that distribute an AMI, this is the image recipe that Image Builder used to create the image. For container images, this is empty.',
        }),
      ]),
    ),
    containerRecipe: Type.Optional(
      Type.Intersect([
        ContainerRecipeSchema,
        Type.Any({
          description:
            'For container images, this is the container recipe that Image Builder used to create the image. For images that distribute an AMI, this is empty.',
        }),
      ]),
    ),
    sourcePipelineName: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({ description: 'The name of the image pipeline that created this image.' }),
      ]),
    ),
    sourcePipelineArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the image pipeline that created this image.',
        }),
      ]),
    ),
    infrastructureConfiguration: Type.Optional(
      Type.Intersect([
        InfrastructureConfigurationSchema,
        Type.Any({
          description: 'The infrastructure that Image Builder used to create this image.',
        }),
      ]),
    ),
    distributionConfiguration: Type.Optional(
      Type.Intersect([
        DistributionConfigurationSchema,
        Type.Any({
          description:
            'The distribution configuration that Image Builder used to create this image.',
        }),
      ]),
    ),
    imageTestsConfiguration: Type.Optional(
      Type.Intersect([
        ImageTestsConfigurationSchema,
        Type.Any({
          description: 'The image tests that ran when that Image Builder created this image.',
        }),
      ]),
    ),
    dateCreated: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The date on which Image Builder created this image.' }),
      ]),
    ),
    outputResources: Type.Optional(
      Type.Intersect([
        OutputResourcesSchema,
        Type.Any({
          description: 'The output resources that Image Builder produces for this image.',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({ description: 'The tags that apply to this image.' }),
      ]),
    ),
    buildType: Type.Optional(
      Type.Intersect([
        BuildTypeSchema,
        Type.Any({
          description:
            '<p>Indicates the type of build that created this image. The build can be initiated in the following ways:</p> <ul> <li> <p> <b>USER_INITIATED</b> – A manual pipeline build request.</p> </li> <li> <p> <b>SCHEDULED</b> – A pipeline build initiated by a cron expression in the Image Builder pipeline, or from EventBridge.</p> </li> <li> <p> <b>IMPORT</b> – A VM import created the image to use as the base image for the recipe.</p> </li> </ul>',
        }),
      ]),
    ),
    imageSource: Type.Optional(
      Type.Intersect([
        ImageSourceSchema,
        Type.Any({
          description: 'The origin of the base image that Image Builder used to build this image.',
        }),
      ]),
    ),
    scanState: Type.Optional(
      Type.Intersect([
        ImageScanStateSchema,
        Type.Any({
          description: 'Contains information about the current state of scans for this image.',
        }),
      ]),
    ),
    imageScanningConfiguration: Type.Optional(
      Type.Intersect([
        ImageScanningConfigurationSchema,
        Type.Any({ description: 'Contains settings for vulnerability scans.' }),
      ]),
    ),
  },
  {
    ref: 'Image',
    description:
      'An Image Builder image. You must specify exactly one recipe for the image – either a container recipe (<code>containerRecipe</code>), which creates a container image, or an image recipe (<code>imageRecipe</code>), which creates an AMI.',
  },
)

export type Image = Static<typeof ImageSchema>

export const GetImageResponseSchema = Type.Object(
  {
    requestId: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The request ID that uniquely identifies this request.' }),
      ]),
    ),
    image: Type.Optional(
      Type.Intersect([ImageSchema, Type.Any({ description: 'The image object.' })]),
    ),
  },
  { ref: 'GetImageResponse' },
)

export type GetImageResponse = Static<typeof GetImageResponseSchema>

export const ScheduleSchema = Type.Object(
  {
    scheduleExpression: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            '<p>The cron expression determines how often EC2 Image Builder evaluates your <code>pipelineExecutionStartCondition</code>.</p> <p>For information on how to format a cron expression in Image Builder, see <a href="https://docs.aws.amazon.com/imagebuilder/latest/userguide/image-builder-cron.html">Use cron expressions in EC2 Image Builder</a>.</p>',
        }),
      ]),
    ),
    timezone: Type.Optional(
      Type.Intersect([
        TimezoneSchema,
        Type.Any({
          description:
            'The timezone that applies to the scheduling expression. For example, "Etc/UTC", "America/Los_Angeles" in the <a href="https://www.joda.org/joda-time/timezones.html">IANA timezone format</a>. If not specified this defaults to UTC.',
        }),
      ]),
    ),
    pipelineExecutionStartCondition: Type.Optional(
      Type.Intersect([
        PipelineExecutionStartConditionSchema,
        Type.Any({
          description:
            'The condition configures when the pipeline should trigger a new image build. When the <code>pipelineExecutionStartCondition</code> is set to <code>EXPRESSION_MATCH_AND_DEPENDENCY_UPDATES_AVAILABLE</code>, and you use semantic version filters on the base image or components in your image recipe, EC2 Image Builder will build a new image only when there are new versions of the image or components in your recipe that match the semantic version filter. When it is set to <code>EXPRESSION_MATCH_ONLY</code>, it will build a new image every time the CRON expression matches the current time. For semantic version syntax, see <a href="https://docs.aws.amazon.com/imagebuilder/latest/APIReference/API_CreateComponent.html">CreateComponent</a> in the <i> EC2 Image Builder API Reference</i>.',
        }),
      ]),
    ),
  },
  {
    ref: 'Schedule',
    description:
      'A schedule configures how often and when a pipeline will automatically create a new image.',
  },
)

export type Schedule = Static<typeof ScheduleSchema>

export const PipelineStatusSchema = Type.Union(
  [Type.Literal('DISABLED'), Type.Literal('ENABLED')],
  { ref: 'PipelineStatus' },
)

export type PipelineStatus = Static<typeof PipelineStatusSchema>

export const ImagePipelineSchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([
        ImageBuilderArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the image pipeline.' }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({ description: 'The name of the image pipeline.' }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The description of the image pipeline.' }),
      ]),
    ),
    platform: Type.Optional(
      Type.Intersect([
        PlatformSchema,
        Type.Any({ description: 'The platform of the image pipeline.' }),
      ]),
    ),
    enhancedImageMetadataEnabled: Type.Optional(
      Type.Intersect([
        NullableBooleanSchema,
        Type.Any({
          description:
            'Collects additional information about the image being created, including the operating system (OS) version and package list. This information is used to enhance the overall experience of using EC2 Image Builder. Enabled by default.',
        }),
      ]),
    ),
    imageRecipeArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the image recipe associated with this image pipeline.',
        }),
      ]),
    ),
    containerRecipeArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the container recipe that is used for this pipeline.',
        }),
      ]),
    ),
    infrastructureConfigurationArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the infrastructure configuration associated with this image pipeline.',
        }),
      ]),
    ),
    distributionConfigurationArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the distribution configuration associated with this image pipeline.',
        }),
      ]),
    ),
    imageTestsConfiguration: Type.Optional(
      Type.Intersect([
        ImageTestsConfigurationSchema,
        Type.Any({ description: 'The image tests configuration of the image pipeline.' }),
      ]),
    ),
    schedule: Type.Optional(
      Type.Intersect([
        ScheduleSchema,
        Type.Any({ description: 'The schedule of the image pipeline.' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        PipelineStatusSchema,
        Type.Any({ description: 'The status of the image pipeline.' }),
      ]),
    ),
    dateCreated: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The date on which this image pipeline was created.' }),
      ]),
    ),
    dateUpdated: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The date on which this image pipeline was last updated.' }),
      ]),
    ),
    dateLastRun: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'This is no longer supported, and does not return a value.' }),
      ]),
    ),
    dateNextRun: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'This is no longer supported, and does not return a value.' }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([TagMapSchema, Type.Any({ description: 'The tags of this image pipeline.' })]),
    ),
    imageScanningConfiguration: Type.Optional(
      Type.Intersect([
        ImageScanningConfigurationSchema,
        Type.Any({ description: 'Contains settings for vulnerability scans.' }),
      ]),
    ),
  },
  { ref: 'ImagePipeline', description: 'Details of an image pipeline.' },
)

export type ImagePipeline = Static<typeof ImagePipelineSchema>

export const GetImagePipelineResponseSchema = Type.Object(
  {
    requestId: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The request ID that uniquely identifies this request.' }),
      ]),
    ),
    imagePipeline: Type.Optional(
      Type.Intersect([
        ImagePipelineSchema,
        Type.Any({ description: 'The image pipeline object.' }),
      ]),
    ),
  },
  { ref: 'GetImagePipelineResponse' },
)

export type GetImagePipelineResponse = Static<typeof GetImagePipelineResponseSchema>

export const GetImagePolicyResponseSchema = Type.Object(
  {
    requestId: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The request ID that uniquely identifies this request.' }),
      ]),
    ),
    policy: Type.Optional(
      Type.Intersect([
        ResourcePolicyDocumentSchema,
        Type.Any({ description: 'The image policy object.' }),
      ]),
    ),
  },
  { ref: 'GetImagePolicyResponse' },
)

export type GetImagePolicyResponse = Static<typeof GetImagePolicyResponseSchema>

export const GetImageRecipeResponseSchema = Type.Object(
  {
    requestId: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The request ID that uniquely identifies this request.' }),
      ]),
    ),
    imageRecipe: Type.Optional(
      Type.Intersect([ImageRecipeSchema, Type.Any({ description: 'The image recipe object.' })]),
    ),
  },
  { ref: 'GetImageRecipeResponse' },
)

export type GetImageRecipeResponse = Static<typeof GetImageRecipeResponseSchema>

export const GetImageRecipePolicyResponseSchema = Type.Object(
  {
    requestId: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The request ID that uniquely identifies this request.' }),
      ]),
    ),
    policy: Type.Optional(
      Type.Intersect([
        ResourcePolicyDocumentSchema,
        Type.Any({ description: 'The image recipe policy object.' }),
      ]),
    ),
  },
  { ref: 'GetImageRecipePolicyResponse' },
)

export type GetImageRecipePolicyResponse = Static<typeof GetImageRecipePolicyResponseSchema>

export const GetInfrastructureConfigurationResponseSchema = Type.Object(
  {
    requestId: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The request ID that uniquely identifies this request.' }),
      ]),
    ),
    infrastructureConfiguration: Type.Optional(
      Type.Intersect([
        InfrastructureConfigurationSchema,
        Type.Any({ description: 'The infrastructure configuration object.' }),
      ]),
    ),
  },
  {
    ref: 'GetInfrastructureConfigurationResponse',
    description: 'GetInfrastructureConfiguration response object.',
  },
)

export type GetInfrastructureConfigurationResponse = Static<
  typeof GetInfrastructureConfigurationResponseSchema
>

export const WorkflowBuildVersionArnSchema = Type.String({
  ref: 'WorkflowBuildVersionArn',
  pattern:
    '^arn:aws(?:-[a-z]+)*:imagebuilder:[a-z]{2,}(?:-[a-z]+)+-[0-9]+:(?:[0-9]{12}|aws):workflow/(build|test|distribution)/[a-z0-9-_]+/[0-9]+\\.[0-9]+\\.[0-9]+/[0-9]+$',
  maxLength: 1024,
})

export type WorkflowBuildVersionArn = Static<typeof WorkflowBuildVersionArnSchema>

export const WorkflowExecutionIdSchema = Type.String({
  ref: 'WorkflowExecutionId',
  pattern: '^wf-[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
})

export type WorkflowExecutionId = Static<typeof WorkflowExecutionIdSchema>

export const WorkflowTypeSchema = Type.Union(
  [Type.Literal('BUILD'), Type.Literal('TEST'), Type.Literal('DISTRIBUTION')],
  { ref: 'WorkflowType' },
)

export type WorkflowType = Static<typeof WorkflowTypeSchema>

export const WorkflowExecutionStatusSchema = Type.Union(
  [
    Type.Literal('PENDING'),
    Type.Literal('SKIPPED'),
    Type.Literal('RUNNING'),
    Type.Literal('COMPLETED'),
    Type.Literal('FAILED'),
    Type.Literal('ROLLBACK_IN_PROGRESS'),
    Type.Literal('ROLLBACK_COMPLETED'),
  ],
  { ref: 'WorkflowExecutionStatus' },
)

export type WorkflowExecutionStatus = Static<typeof WorkflowExecutionStatusSchema>

export const WorkflowExecutionMessageSchema = Type.String({
  ref: 'WorkflowExecutionMessage',
  minLength: 0,
  maxLength: 500,
})

export type WorkflowExecutionMessage = Static<typeof WorkflowExecutionMessageSchema>

export const WorkflowStepCountSchema = Type.Integer({ ref: 'WorkflowStepCount' })

export type WorkflowStepCount = Static<typeof WorkflowStepCountSchema>

export const GetWorkflowExecutionResponseSchema = Type.Object(
  {
    requestId: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The request ID that uniquely identifies this request.' }),
      ]),
    ),
    workflowBuildVersionArn: Type.Optional(
      Type.Intersect([
        WorkflowBuildVersionArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the build version for the Image Builder workflow resource that defines the specified runtime instance of the workflow.',
        }),
      ]),
    ),
    workflowExecutionId: Type.Optional(
      Type.Intersect([
        WorkflowExecutionIdSchema,
        Type.Any({
          description:
            'The unique identifier that Image Builder assigned to keep track of runtime details when it ran the workflow.',
        }),
      ]),
    ),
    imageBuildVersionArn: Type.Optional(
      Type.Intersect([
        ImageBuildVersionArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the image resource build version that the specified runtime instance of the workflow created.',
        }),
      ]),
    ),
    type: Type.Optional(
      Type.Intersect([
        WorkflowTypeSchema,
        Type.Any({
          description:
            'The type of workflow that Image Builder ran for the specified runtime instance of the workflow.',
        }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        WorkflowExecutionStatusSchema,
        Type.Any({
          description:
            'The current runtime status for the specified runtime instance of the workflow.',
        }),
      ]),
    ),
    message: Type.Optional(
      Type.Intersect([
        WorkflowExecutionMessageSchema,
        Type.Any({
          description:
            'The output message from the specified runtime instance of the workflow, if applicable.',
        }),
      ]),
    ),
    totalStepCount: Type.Optional(
      Type.Intersect([
        WorkflowStepCountSchema,
        Type.Any({
          description:
            'The total number of steps in the specified runtime instance of the workflow that ran. This number should equal the sum of the step counts for steps that succeeded, were skipped, and failed.',
        }),
      ]),
    ),
    totalStepsSucceeded: Type.Optional(
      Type.Intersect([
        WorkflowStepCountSchema,
        Type.Any({
          description:
            'A runtime count for the number of steps that ran successfully in the specified runtime instance of the workflow.',
        }),
      ]),
    ),
    totalStepsFailed: Type.Optional(
      Type.Intersect([
        WorkflowStepCountSchema,
        Type.Any({
          description:
            'A runtime count for the number of steps that failed in the specified runtime instance of the workflow.',
        }),
      ]),
    ),
    totalStepsSkipped: Type.Optional(
      Type.Intersect([
        WorkflowStepCountSchema,
        Type.Any({
          description:
            'A runtime count for the number of steps that were skipped in the specified runtime instance of the workflow.',
        }),
      ]),
    ),
    startTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description: 'The timestamp when the specified runtime instance of the workflow started.',
        }),
      ]),
    ),
    endTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description:
            'The timestamp when the specified runtime instance of the workflow finished.',
        }),
      ]),
    ),
  },
  { ref: 'GetWorkflowExecutionResponse' },
)

export type GetWorkflowExecutionResponse = Static<typeof GetWorkflowExecutionResponseSchema>

export const WorkflowStepExecutionIdSchema = Type.String({
  ref: 'WorkflowStepExecutionId',
  pattern: '^step-[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
})

export type WorkflowStepExecutionId = Static<typeof WorkflowStepExecutionIdSchema>

export const WorkflowStepNameSchema = Type.String({
  ref: 'WorkflowStepName',
  pattern: '^[A-Za-z][A-Za-z0-9-_]{1,99}$',
})

export type WorkflowStepName = Static<typeof WorkflowStepNameSchema>

export const WorkflowStepDescriptionSchema = Type.String({
  ref: 'WorkflowStepDescription',
  minLength: 0,
  maxLength: 500,
})

export type WorkflowStepDescription = Static<typeof WorkflowStepDescriptionSchema>

export const WorkflowStepActionSchema = Type.String({
  ref: 'WorkflowStepAction',
  pattern: '^[A-Za-z][A-Za-z0-9-_]{1,99}$',
})

export type WorkflowStepAction = Static<typeof WorkflowStepActionSchema>

export const WorkflowStepExecutionStatusSchema = Type.Union(
  [
    Type.Literal('PENDING'),
    Type.Literal('SKIPPED'),
    Type.Literal('RUNNING'),
    Type.Literal('COMPLETED'),
    Type.Literal('FAILED'),
  ],
  { ref: 'WorkflowStepExecutionStatus' },
)

export type WorkflowStepExecutionStatus = Static<typeof WorkflowStepExecutionStatusSchema>

export const WorkflowStepExecutionRollbackStatusSchema = Type.Union(
  [
    Type.Literal('RUNNING'),
    Type.Literal('COMPLETED'),
    Type.Literal('SKIPPED'),
    Type.Literal('FAILED'),
  ],
  { ref: 'WorkflowStepExecutionRollbackStatus' },
)

export type WorkflowStepExecutionRollbackStatus = Static<
  typeof WorkflowStepExecutionRollbackStatusSchema
>

export const WorkflowStepMessageSchema = Type.String({
  ref: 'WorkflowStepMessage',
  minLength: 0,
  maxLength: 500,
})

export type WorkflowStepMessage = Static<typeof WorkflowStepMessageSchema>

export const WorkflowStepInputsSchema = Type.String({ ref: 'WorkflowStepInputs' })

export type WorkflowStepInputs = Static<typeof WorkflowStepInputsSchema>

export const WorkflowStepOutputsSchema = Type.String({ ref: 'WorkflowStepOutputs' })

export type WorkflowStepOutputs = Static<typeof WorkflowStepOutputsSchema>

export const WorkflowStepTimeoutSecondsIntegerSchema = Type.Integer({
  ref: 'WorkflowStepTimeoutSecondsInteger',
  minimum: 0,
  maximum: 43200,
})

export type WorkflowStepTimeoutSecondsInteger = Static<
  typeof WorkflowStepTimeoutSecondsIntegerSchema
>

export const GetWorkflowStepExecutionResponseSchema = Type.Object(
  {
    requestId: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The request ID that uniquely identifies this request.' }),
      ]),
    ),
    stepExecutionId: Type.Optional(
      Type.Intersect([
        WorkflowStepExecutionIdSchema,
        Type.Any({
          description:
            'The unique identifier for the runtime version of the workflow step that you specified in the request.',
        }),
      ]),
    ),
    workflowBuildVersionArn: Type.Optional(
      Type.Intersect([
        WorkflowBuildVersionArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the build version for the Image Builder workflow resource that defines this workflow step.',
        }),
      ]),
    ),
    workflowExecutionId: Type.Optional(
      Type.Intersect([
        WorkflowExecutionIdSchema,
        Type.Any({
          description:
            'The unique identifier that Image Builder assigned to keep track of runtime details when it ran the workflow.',
        }),
      ]),
    ),
    imageBuildVersionArn: Type.Optional(
      Type.Intersect([
        ImageBuildVersionArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the image resource build version that the specified runtime instance of the workflow step creates.',
        }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([
        WorkflowStepNameSchema,
        Type.Any({
          description: 'The name of the specified runtime instance of the workflow step.',
        }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        WorkflowStepDescriptionSchema,
        Type.Any({ description: 'Describes the specified workflow step.' }),
      ]),
    ),
    action: Type.Optional(
      Type.Intersect([
        WorkflowStepActionSchema,
        Type.Any({ description: 'The name of the action that the specified step performs.' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        WorkflowStepExecutionStatusSchema,
        Type.Any({
          description: 'The current status for the specified runtime version of the workflow step.',
        }),
      ]),
    ),
    rollbackStatus: Type.Optional(
      Type.Intersect([
        WorkflowStepExecutionRollbackStatusSchema,
        Type.Any({
          description:
            'Reports on the rollback status of the specified runtime version of the workflow step, if applicable.',
        }),
      ]),
    ),
    message: Type.Optional(
      Type.Intersect([
        WorkflowStepMessageSchema,
        Type.Any({
          description:
            'The output message from the specified runtime instance of the workflow step, if applicable.',
        }),
      ]),
    ),
    inputs: Type.Optional(
      Type.Intersect([
        WorkflowStepInputsSchema,
        Type.Any({
          description:
            'Input parameters that Image Builder provided for the specified runtime instance of the workflow step.',
        }),
      ]),
    ),
    outputs: Type.Optional(
      Type.Intersect([
        WorkflowStepOutputsSchema,
        Type.Any({
          description:
            'The file names that the specified runtime version of the workflow step created as output.',
        }),
      ]),
    ),
    startTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description:
            'The timestamp when the specified runtime version of the workflow step started.',
        }),
      ]),
    ),
    endTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description:
            'The timestamp when the specified runtime instance of the workflow step finished.',
        }),
      ]),
    ),
    onFailure: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The action to perform if the workflow step fails.' }),
      ]),
    ),
    timeoutSeconds: Type.Optional(
      Type.Intersect([
        WorkflowStepTimeoutSecondsIntegerSchema,
        Type.Any({
          description: 'The maximum duration in seconds for this step to complete its action.',
        }),
      ]),
    ),
  },
  { ref: 'GetWorkflowStepExecutionResponse' },
)

export type GetWorkflowStepExecutionResponse = Static<typeof GetWorkflowStepExecutionResponseSchema>

export const ImportComponentResponseSchema = Type.Object(
  {
    requestId: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The request ID that uniquely identifies this request.' }),
      ]),
    ),
    clientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({ description: 'The idempotency token used to make this request idempotent.' }),
      ]),
    ),
    componentBuildVersionArn: Type.Optional(
      Type.Intersect([
        ComponentBuildVersionArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the imported component.' }),
      ]),
    ),
  },
  { ref: 'ImportComponentResponse' },
)

export type ImportComponentResponse = Static<typeof ImportComponentResponseSchema>

export const ImportVmImageResponseSchema = Type.Object(
  {
    requestId: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The request ID that uniquely identifies this request.' }),
      ]),
    ),
    imageArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the AMI that was created during the VM import process. This AMI is used as the base image for the recipe that imported the VM.',
        }),
      ]),
    ),
    clientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({ description: 'The idempotency token that was used for this request.' }),
      ]),
    ),
  },
  { ref: 'ImportVmImageResponse' },
)

export type ImportVmImageResponse = Static<typeof ImportVmImageResponseSchema>

export const ComponentSummarySchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([
        ImageBuilderArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the component.' }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([ResourceNameSchema, Type.Any({ description: 'The name of the component.' })]),
    ),
    version: Type.Optional(
      Type.Intersect([
        VersionNumberSchema,
        Type.Any({ description: 'The version of the component.' }),
      ]),
    ),
    platform: Type.Optional(
      Type.Intersect([
        PlatformSchema,
        Type.Any({ description: 'The operating system platform of the component.' }),
      ]),
    ),
    supportedOsVersions: Type.Optional(
      Type.Intersect([
        OsVersionListSchema,
        Type.Any({
          description:
            'The operating system (OS) version that the component supports. If the OS information is available, Image Builder performs a prefix match against the base image OS version during image recipe creation.',
        }),
      ]),
    ),
    state: Type.Optional(
      Type.Intersect([
        ComponentStateSchema,
        Type.Any({ description: 'Describes the current status of the component.' }),
      ]),
    ),
    type: Type.Optional(
      Type.Intersect([
        ComponentTypeSchema,
        Type.Any({
          description:
            'The component type specifies whether Image Builder uses the component to build the image or only to test it.',
        }),
      ]),
    ),
    owner: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The owner of the component.' }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The description of the component.' }),
      ]),
    ),
    changeDescription: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description: 'The change description for the current version of the component.',
        }),
      ]),
    ),
    dateCreated: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The original creation date of the component.' }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({ description: 'The tags that apply to the component.' }),
      ]),
    ),
    publisher: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            'Contains the name of the publisher if this is a third-party component. Otherwise, this property is empty.',
        }),
      ]),
    ),
    obfuscate: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Indicates whether component source is hidden from view in the console, and from component detail results for API, CLI, or SDK operations.',
        }),
      ]),
    ),
  },
  { ref: 'ComponentSummary', description: 'A high-level summary of a component.' },
)

export type ComponentSummary = Static<typeof ComponentSummarySchema>

export const ComponentSummaryListSchema = Type.Array(ComponentSummarySchema, {
  ref: 'ComponentSummaryList',
})

export type ComponentSummaryList = Static<typeof ComponentSummaryListSchema>

export const PaginationTokenSchema = Type.String({
  ref: 'PaginationToken',
  minLength: 1,
  maxLength: 65535,
})

export type PaginationToken = Static<typeof PaginationTokenSchema>

export const ListComponentBuildVersionsResponseSchema = Type.Object(
  {
    requestId: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The request ID that uniquely identifies this request.' }),
      ]),
    ),
    componentSummaryList: Type.Optional(
      Type.Intersect([
        ComponentSummaryListSchema,
        Type.Any({
          description: 'The list of component summaries for the specified semantic version.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            "The next token used for paginated responses. When this field isn't empty, there are additional elements that the service has'ot included in this request. Use this token with the next request to retrieve additional objects.",
        }),
      ]),
    ),
  },
  { ref: 'ListComponentBuildVersionsResponse' },
)

export type ListComponentBuildVersionsResponse = Static<
  typeof ListComponentBuildVersionsResponseSchema
>

export const InvalidPaginationTokenExceptionSchema = Type.Any({
  ref: 'InvalidPaginationTokenException',
})

export type InvalidPaginationTokenException = Static<typeof InvalidPaginationTokenExceptionSchema>

export const ComponentVersionSchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([
        ImageBuilderArnSchema,
        Type.Any({
          description:
            "<p>The Amazon Resource Name (ARN) of the component.</p> <note> <p>Semantic versioning is included in each object's Amazon Resource Name (ARN), at the level that applies to that object as follows:</p> <ol> <li> <p>Versionless ARNs and Name ARNs do not include specific values in any of the nodes. The nodes are either left off entirely, or they are specified as wildcards, for example: x.x.x.</p> </li> <li> <p>Version ARNs have only the first three nodes: &lt;major&gt;.&lt;minor&gt;.&lt;patch&gt;</p> </li> <li> <p>Build version ARNs have all four nodes, and point to a specific build for a specific version of an object.</p> </li> </ol> </note>",
        }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([ResourceNameSchema, Type.Any({ description: 'The name of the component.' })]),
    ),
    version: Type.Optional(
      Type.Intersect([
        VersionNumberSchema,
        Type.Any({
          description:
            '<p>The semantic version of the component.</p> <note> <p>The semantic version has four nodes: &lt;major&gt;.&lt;minor&gt;.&lt;patch&gt;/&lt;build&gt;. You can assign values for the first three, and can filter on all of them.</p> <p> <b>Assignment:</b> For the first three nodes you can assign any positive integer value, including zero, with an upper limit of 2^30-1, or 1073741823 for each node. Image Builder automatically assigns the build number to the fourth node.</p> <p> <b>Patterns:</b> You can use any numeric pattern that adheres to the assignment requirements for the nodes that you can assign. For example, you might choose a software version pattern, such as 1.0.0, or a date, such as 2021.01.01.</p> <p> <b>Filtering:</b> With semantic versioning, you have the flexibility to use wildcards (x) to specify the most recent versions or nodes when selecting the base image or components for your recipe. When you use a wildcard in any node, all nodes to the right of the first wildcard must also be wildcards.</p> </note>',
        }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The description of the component.' }),
      ]),
    ),
    platform: Type.Optional(
      Type.Intersect([PlatformSchema, Type.Any({ description: 'The platform of the component.' })]),
    ),
    supportedOsVersions: Type.Optional(
      Type.Intersect([
        OsVersionListSchema,
        Type.Any({
          description:
            'he operating system (OS) version supported by the component. If the OS information is available, a prefix match is performed against the base image OS version during image recipe creation.',
        }),
      ]),
    ),
    type: Type.Optional(
      Type.Intersect([
        ComponentTypeSchema,
        Type.Any({
          description:
            'The type of the component denotes whether the component is used to build the image or only to test it.',
        }),
      ]),
    ),
    owner: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The owner of the component.' }),
      ]),
    ),
    dateCreated: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The date that the component was created.' }),
      ]),
    ),
  },
  {
    ref: 'ComponentVersion',
    description:
      'The defining characteristics of a specific version of an Amazon Web Services TOE component.',
  },
)

export type ComponentVersion = Static<typeof ComponentVersionSchema>

export const ComponentVersionListSchema = Type.Array(ComponentVersionSchema, {
  ref: 'ComponentVersionList',
})

export type ComponentVersionList = Static<typeof ComponentVersionListSchema>

export const ListComponentsResponseSchema = Type.Object(
  {
    requestId: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The request ID that uniquely identifies this request.' }),
      ]),
    ),
    componentVersionList: Type.Optional(
      Type.Intersect([
        ComponentVersionListSchema,
        Type.Any({
          description:
            '<p>The list of component semantic versions.</p> <note> <p>The semantic version has four nodes: &lt;major&gt;.&lt;minor&gt;.&lt;patch&gt;/&lt;build&gt;. You can assign values for the first three, and can filter on all of them.</p> </note>',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            "The next token used for paginated responses. When this field isn't empty, there are additional elements that the service has'ot included in this request. Use this token with the next request to retrieve additional objects.",
        }),
      ]),
    ),
  },
  { ref: 'ListComponentsResponse' },
)

export type ListComponentsResponse = Static<typeof ListComponentsResponseSchema>

export const FilterNameSchema = Type.String({ ref: 'FilterName', pattern: '^[a-zA-Z]{1,1024}$' })

export type FilterName = Static<typeof FilterNameSchema>

export const FilterValueSchema = Type.String({
  ref: 'FilterValue',
  pattern: '^[0-9a-zA-Z./_ :-]{1,1024}$',
})

export type FilterValue = Static<typeof FilterValueSchema>

export const FilterValuesSchema = Type.Array(FilterValueSchema, {
  ref: 'FilterValues',
  minItems: 1,
  maxItems: 10,
})

export type FilterValues = Static<typeof FilterValuesSchema>

export const FilterSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        FilterNameSchema,
        Type.Any({ description: 'The name of the filter. Filter names are case-sensitive.' }),
      ]),
    ),
    values: Type.Optional(
      Type.Intersect([
        FilterValuesSchema,
        Type.Any({ description: 'The filter values. Filter values are case-sensitive.' }),
      ]),
    ),
  },
  {
    ref: 'Filter',
    description:
      'A filter name and value pair that is used to return a more specific list of results from a list operation. Filters can be used to match a set of resources by specific criteria, such as tags, attributes, or IDs.',
  },
)

export type Filter = Static<typeof FilterSchema>

export const ContainerRecipeSummarySchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([
        ImageBuilderArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the container recipe.' }),
      ]),
    ),
    containerType: Type.Optional(
      Type.Intersect([
        ContainerTypeSchema,
        Type.Any({ description: 'Specifies the type of container, such as "Docker".' }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({ description: 'The name of the container recipe.' }),
      ]),
    ),
    platform: Type.Optional(
      Type.Intersect([
        PlatformSchema,
        Type.Any({
          description: 'The system platform for the container, such as Windows or Linux.',
        }),
      ]),
    ),
    owner: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The owner of the container recipe.' }),
      ]),
    ),
    parentImage: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The base image for the container recipe.' }),
      ]),
    ),
    dateCreated: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The date when this container recipe was created.' }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({ description: 'Tags that are attached to the container recipe.' }),
      ]),
    ),
  },
  { ref: 'ContainerRecipeSummary', description: 'A summary of a container recipe' },
)

export type ContainerRecipeSummary = Static<typeof ContainerRecipeSummarySchema>

export const ContainerRecipeSummaryListSchema = Type.Array(ContainerRecipeSummarySchema, {
  ref: 'ContainerRecipeSummaryList',
})

export type ContainerRecipeSummaryList = Static<typeof ContainerRecipeSummaryListSchema>

export const ListContainerRecipesResponseSchema = Type.Object(
  {
    requestId: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The request ID that uniquely identifies this request.' }),
      ]),
    ),
    containerRecipeSummaryList: Type.Optional(
      Type.Intersect([
        ContainerRecipeSummaryListSchema,
        Type.Any({ description: 'The list of container recipes returned for the request.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            "The next token used for paginated responses. When this field isn't empty, there are additional elements that the service has'ot included in this request. Use this token with the next request to retrieve additional objects.",
        }),
      ]),
    ),
  },
  { ref: 'ListContainerRecipesResponse' },
)

export type ListContainerRecipesResponse = Static<typeof ListContainerRecipesResponseSchema>

export const RegionListSchema = Type.Array(NonEmptyStringSchema, { ref: 'RegionList' })

export type RegionList = Static<typeof RegionListSchema>

export const DistributionConfigurationSummarySchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([
        ImageBuilderArnSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the distribution configuration.',
        }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({ description: 'The name of the distribution configuration.' }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The description of the distribution configuration.' }),
      ]),
    ),
    dateCreated: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The date on which the distribution configuration was created.' }),
      ]),
    ),
    dateUpdated: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The date on which the distribution configuration was updated.' }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({ description: 'The tags associated with the distribution configuration.' }),
      ]),
    ),
    regions: Type.Optional(
      Type.Intersect([
        RegionListSchema,
        Type.Any({ description: 'A list of Regions where the container image is distributed to.' }),
      ]),
    ),
  },
  {
    ref: 'DistributionConfigurationSummary',
    description: 'A high-level overview of a distribution configuration.',
  },
)

export type DistributionConfigurationSummary = Static<typeof DistributionConfigurationSummarySchema>

export const DistributionConfigurationSummaryListSchema = Type.Array(
  DistributionConfigurationSummarySchema,
  { ref: 'DistributionConfigurationSummaryList' },
)

export type DistributionConfigurationSummaryList = Static<
  typeof DistributionConfigurationSummaryListSchema
>

export const ListDistributionConfigurationsResponseSchema = Type.Object(
  {
    requestId: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The request ID that uniquely identifies this request.' }),
      ]),
    ),
    distributionConfigurationSummaryList: Type.Optional(
      Type.Intersect([
        DistributionConfigurationSummaryListSchema,
        Type.Any({ description: 'The list of distributions.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            "The next token used for paginated responses. When this field isn't empty, there are additional elements that the service has'ot included in this request. Use this token with the next request to retrieve additional objects.",
        }),
      ]),
    ),
  },
  { ref: 'ListDistributionConfigurationsResponse' },
)

export type ListDistributionConfigurationsResponse = Static<
  typeof ListDistributionConfigurationsResponseSchema
>

export const ImageSummarySchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([
        ImageBuilderArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the image.' }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([ResourceNameSchema, Type.Any({ description: 'The name of the image.' })]),
    ),
    type: Type.Optional(
      Type.Intersect([
        ImageTypeSchema,
        Type.Any({
          description: 'Specifies whether this image produces an AMI or a container image.',
        }),
      ]),
    ),
    version: Type.Optional(
      Type.Intersect([VersionNumberSchema, Type.Any({ description: 'The version of the image.' })]),
    ),
    platform: Type.Optional(
      Type.Intersect([
        PlatformSchema,
        Type.Any({ description: 'The image operating system platform, such as Linux or Windows.' }),
      ]),
    ),
    osVersion: Type.Optional(
      Type.Intersect([
        OsVersionSchema,
        Type.Any({
          description:
            'The operating system version of the instances that launch from this image. For example, Amazon Linux 2, Ubuntu 18, or Microsoft Windows Server 2019.',
        }),
      ]),
    ),
    state: Type.Optional(
      Type.Intersect([ImageStateSchema, Type.Any({ description: 'The state of the image.' })]),
    ),
    owner: Type.Optional(
      Type.Intersect([NonEmptyStringSchema, Type.Any({ description: 'The owner of the image.' })]),
    ),
    dateCreated: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The date on which Image Builder created this image.' }),
      ]),
    ),
    outputResources: Type.Optional(
      Type.Intersect([
        OutputResourcesSchema,
        Type.Any({
          description:
            'The output resources that Image Builder produced when it created this image.',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({ description: 'The tags that apply to this image.' }),
      ]),
    ),
    buildType: Type.Optional(
      Type.Intersect([
        BuildTypeSchema,
        Type.Any({
          description:
            '<p>Indicates the type of build that created this image. The build can be initiated in the following ways:</p> <ul> <li> <p> <b>USER_INITIATED</b> – A manual pipeline build request.</p> </li> <li> <p> <b>SCHEDULED</b> – A pipeline build initiated by a cron expression in the Image Builder pipeline, or from EventBridge.</p> </li> <li> <p> <b>IMPORT</b> – A VM import created the image to use as the base image for the recipe.</p> </li> </ul>',
        }),
      ]),
    ),
    imageSource: Type.Optional(
      Type.Intersect([
        ImageSourceSchema,
        Type.Any({
          description: 'The origin of the base image that Image Builder used to build this image.',
        }),
      ]),
    ),
  },
  { ref: 'ImageSummary', description: 'An image summary.' },
)

export type ImageSummary = Static<typeof ImageSummarySchema>

export const ImageSummaryListSchema = Type.Array(ImageSummarySchema, { ref: 'ImageSummaryList' })

export type ImageSummaryList = Static<typeof ImageSummaryListSchema>

export const ListImageBuildVersionsResponseSchema = Type.Object(
  {
    requestId: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The request ID that uniquely identifies this request.' }),
      ]),
    ),
    imageSummaryList: Type.Optional(
      Type.Intersect([
        ImageSummaryListSchema,
        Type.Any({ description: 'The list of image build versions.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            "The next token used for paginated responses. When this field isn't empty, there are additional elements that the service has'ot included in this request. Use this token with the next request to retrieve additional objects.",
        }),
      ]),
    ),
  },
  { ref: 'ListImageBuildVersionsResponse' },
)

export type ListImageBuildVersionsResponse = Static<typeof ListImageBuildVersionsResponseSchema>

export const ImagePackageSchema = Type.Object(
  {
    packageName: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            'The name of the package as reported to the operating system package manager.',
        }),
      ]),
    ),
    packageVersion: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            'The version of the package as reported to the operating system package manager.',
        }),
      ]),
    ),
  },
  { ref: 'ImagePackage', description: 'Represents a package installed on an Image Builder image.' },
)

export type ImagePackage = Static<typeof ImagePackageSchema>

export const ImagePackageListSchema = Type.Array(ImagePackageSchema, { ref: 'ImagePackageList' })

export type ImagePackageList = Static<typeof ImagePackageListSchema>

export const ListImagePackagesResponseSchema = Type.Object(
  {
    requestId: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The request ID that uniquely identifies this request.' }),
      ]),
    ),
    imagePackageList: Type.Optional(
      Type.Intersect([
        ImagePackageListSchema,
        Type.Any({ description: 'The list of Image Packages returned in the response.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            "The next token used for paginated responses. When this field isn't empty, there are additional elements that the service has'ot included in this request. Use this token with the next request to retrieve additional objects.",
        }),
      ]),
    ),
  },
  { ref: 'ListImagePackagesResponse' },
)

export type ListImagePackagesResponse = Static<typeof ListImagePackagesResponseSchema>

export const ListImagePipelineImagesResponseSchema = Type.Object(
  {
    requestId: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The request ID that uniquely identifies this request.' }),
      ]),
    ),
    imageSummaryList: Type.Optional(
      Type.Intersect([
        ImageSummaryListSchema,
        Type.Any({ description: 'The list of images built by this pipeline.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            "The next token used for paginated responses. When this field isn't empty, there are additional elements that the service has'ot included in this request. Use this token with the next request to retrieve additional objects.",
        }),
      ]),
    ),
  },
  { ref: 'ListImagePipelineImagesResponse' },
)

export type ListImagePipelineImagesResponse = Static<typeof ListImagePipelineImagesResponseSchema>

export const ImagePipelineListSchema = Type.Array(ImagePipelineSchema, { ref: 'ImagePipelineList' })

export type ImagePipelineList = Static<typeof ImagePipelineListSchema>

export const ListImagePipelinesResponseSchema = Type.Object(
  {
    requestId: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The request ID that uniquely identifies this request.' }),
      ]),
    ),
    imagePipelineList: Type.Optional(
      Type.Intersect([
        ImagePipelineListSchema,
        Type.Any({ description: 'The list of image pipelines.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            "The next token used for paginated responses. When this field isn't empty, there are additional elements that the service has'ot included in this request. Use this token with the next request to retrieve additional objects.",
        }),
      ]),
    ),
  },
  { ref: 'ListImagePipelinesResponse' },
)

export type ListImagePipelinesResponse = Static<typeof ListImagePipelinesResponseSchema>

export const ImageRecipeSummarySchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([
        ImageBuilderArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the image recipe.' }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({ description: 'The name of the image recipe.' }),
      ]),
    ),
    platform: Type.Optional(
      Type.Intersect([
        PlatformSchema,
        Type.Any({ description: 'The platform of the image recipe.' }),
      ]),
    ),
    owner: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The owner of the image recipe.' }),
      ]),
    ),
    parentImage: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The base image of the image recipe.' }),
      ]),
    ),
    dateCreated: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The date on which this image recipe was created.' }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([TagMapSchema, Type.Any({ description: 'The tags of the image recipe.' })]),
    ),
  },
  { ref: 'ImageRecipeSummary', description: 'A summary of an image recipe.' },
)

export type ImageRecipeSummary = Static<typeof ImageRecipeSummarySchema>

export const ImageRecipeSummaryListSchema = Type.Array(ImageRecipeSummarySchema, {
  ref: 'ImageRecipeSummaryList',
})

export type ImageRecipeSummaryList = Static<typeof ImageRecipeSummaryListSchema>

export const ListImageRecipesResponseSchema = Type.Object(
  {
    requestId: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The request ID that uniquely identifies this request.' }),
      ]),
    ),
    imageRecipeSummaryList: Type.Optional(
      Type.Intersect([
        ImageRecipeSummaryListSchema,
        Type.Any({ description: 'The list of image pipelines.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            "The next token used for paginated responses. When this field isn't empty, there are additional elements that the service has'ot included in this request. Use this token with the next request to retrieve additional objects.",
        }),
      ]),
    ),
  },
  { ref: 'ListImageRecipesResponse' },
)

export type ListImageRecipesResponse = Static<typeof ListImageRecipesResponseSchema>

export const SeverityCountNumberSchema = Type.Integer({ ref: 'SeverityCountNumber' })

export type SeverityCountNumber = Static<typeof SeverityCountNumberSchema>

export const SeverityCountsSchema = Type.Object(
  {
    all: Type.Optional(
      Type.Intersect([
        SeverityCountNumberSchema,
        Type.Any({
          description:
            'The total number of findings across all severity levels for the specified filter.',
        }),
      ]),
    ),
    critical: Type.Optional(
      Type.Intersect([
        SeverityCountNumberSchema,
        Type.Any({
          description: 'The number of critical severity findings for the specified filter.',
        }),
      ]),
    ),
    high: Type.Optional(
      Type.Intersect([
        SeverityCountNumberSchema,
        Type.Any({ description: 'The number of high severity findings for the specified filter.' }),
      ]),
    ),
    medium: Type.Optional(
      Type.Intersect([
        SeverityCountNumberSchema,
        Type.Any({
          description: 'The number of medium severity findings for the specified filter.',
        }),
      ]),
    ),
  },
  {
    ref: 'SeverityCounts',
    description:
      'Includes counts by severity level for medium severity and higher level findings, plus a total for all of the findings for the specified filter.',
  },
)

export type SeverityCounts = Static<typeof SeverityCountsSchema>

export const AccountAggregationSchema = Type.Object(
  {
    accountId: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description: 'Identifies the account that owns the aggregated resource findings.',
        }),
      ]),
    ),
    severityCounts: Type.Optional(
      Type.Intersect([
        SeverityCountsSchema,
        Type.Any({
          description:
            'Counts by severity level for medium severity and higher level findings, plus a total for all of the findings.',
        }),
      ]),
    ),
  },
  {
    ref: 'AccountAggregation',
    description:
      'Contains counts of vulnerability findings from image scans that run when you create new Image Builder images, or build new versions of existing images. The vulnerability counts are grouped by severity level. The counts are aggregated across resources to create the final tally for the account that owns them.',
  },
)

export type AccountAggregation = Static<typeof AccountAggregationSchema>

export const ImageAggregationSchema = Type.Object(
  {
    imageBuildVersionArn: Type.Optional(
      Type.Intersect([
        ImageBuildVersionArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) that identifies the image for this aggregation.',
        }),
      ]),
    ),
    severityCounts: Type.Optional(
      Type.Intersect([
        SeverityCountsSchema,
        Type.Any({
          description:
            'Counts by severity level for medium severity and higher level findings, plus a total for all of the findings for the specified image.',
        }),
      ]),
    ),
  },
  { ref: 'ImageAggregation', description: 'Contains vulnerability counts for a specific image.' },
)

export type ImageAggregation = Static<typeof ImageAggregationSchema>

export const ImagePipelineAggregationSchema = Type.Object(
  {
    imagePipelineArn: Type.Optional(
      Type.Intersect([
        ImagePipelineArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) that identifies the image pipeline for this aggregation.',
        }),
      ]),
    ),
    severityCounts: Type.Optional(
      Type.Intersect([
        SeverityCountsSchema,
        Type.Any({
          description:
            'Counts by severity level for medium severity and higher level findings, plus a total for all of the findings for the specified image pipeline.',
        }),
      ]),
    ),
  },
  {
    ref: 'ImagePipelineAggregation',
    description: 'Contains vulnerability counts for a specific image pipeline.',
  },
)

export type ImagePipelineAggregation = Static<typeof ImagePipelineAggregationSchema>

export const VulnerabilityIdAggregationSchema = Type.Object(
  {
    vulnerabilityId: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The vulnerability Id for this set of counts.' }),
      ]),
    ),
    severityCounts: Type.Optional(
      Type.Intersect([
        SeverityCountsSchema,
        Type.Any({
          description:
            'Counts by severity level for medium severity and higher level findings, plus a total for all of the findings for the specified vulnerability.',
        }),
      ]),
    ),
  },
  {
    ref: 'VulnerabilityIdAggregation',
    description: 'Includes counts of image and pipeline resource findings by vulnerability.',
  },
)

export type VulnerabilityIdAggregation = Static<typeof VulnerabilityIdAggregationSchema>

export const ImageScanFindingAggregationSchema = Type.Object(
  {
    accountAggregation: Type.Optional(
      Type.Intersect([
        AccountAggregationSchema,
        Type.Any({
          description: 'Returns an object that contains severity counts based on an account ID.',
        }),
      ]),
    ),
    imageAggregation: Type.Optional(
      Type.Intersect([
        ImageAggregationSchema,
        Type.Any({
          description:
            'Returns an object that contains severity counts based on the Amazon Resource Name (ARN) for a specific image.',
        }),
      ]),
    ),
    imagePipelineAggregation: Type.Optional(
      Type.Intersect([
        ImagePipelineAggregationSchema,
        Type.Any({
          description:
            'Returns an object that contains severity counts based on an image pipeline ARN.',
        }),
      ]),
    ),
    vulnerabilityIdAggregation: Type.Optional(
      Type.Intersect([
        VulnerabilityIdAggregationSchema,
        Type.Any({
          description: 'Returns an object that contains severity counts based on vulnerability ID.',
        }),
      ]),
    ),
  },
  {
    ref: 'ImageScanFindingAggregation',
    description:
      'This returns exactly one type of aggregation, based on the filter that Image Builder applies in its API action.',
  },
)

export type ImageScanFindingAggregation = Static<typeof ImageScanFindingAggregationSchema>

export const ImageScanFindingAggregationsListSchema = Type.Array(
  ImageScanFindingAggregationSchema,
  { ref: 'ImageScanFindingAggregationsList' },
)

export type ImageScanFindingAggregationsList = Static<typeof ImageScanFindingAggregationsListSchema>

export const ListImageScanFindingAggregationsResponseSchema = Type.Object(
  {
    requestId: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The request ID that uniquely identifies this request.' }),
      ]),
    ),
    aggregationType: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            '<p>The aggregation type specifies what type of key is used to group the image scan findings. Image Builder returns results based on the request filter. If you didn\'t specify a filter in the request, the type defaults to <code>accountId</code>.</p> <p class="title"> <b>Aggregation types</b> </p> <ul> <li> <p>accountId</p> </li> <li> <p>imageBuildVersionArn</p> </li> <li> <p>imagePipelineArn</p> </li> <li> <p>vulnerabilityId</p> </li> </ul> <p>Each aggregation includes counts by severity level for medium severity and higher level findings, plus a total for all of the findings for each key value.</p>',
        }),
      ]),
    ),
    responses: Type.Optional(
      Type.Intersect([
        ImageScanFindingAggregationsListSchema,
        Type.Any({
          description:
            'An array of image scan finding aggregations that match the filter criteria.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            "The next token used for paginated responses. When this field isn't empty, there are additional elements that the service has'ot included in this request. Use this token with the next request to retrieve additional objects.",
        }),
      ]),
    ),
  },
  { ref: 'ListImageScanFindingAggregationsResponse' },
)

export type ListImageScanFindingAggregationsResponse = Static<
  typeof ListImageScanFindingAggregationsResponseSchema
>

export const RemediationRecommendationSchema = Type.Object(
  {
    text: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The recommended course of action to remediate the finding.' }),
      ]),
    ),
    url: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            'A link to more information about the recommended remediation for this vulnerability.',
        }),
      ]),
    ),
  },
  {
    ref: 'RemediationRecommendation',
    description: 'Details about the recommended course of action to remediate the finding.',
  },
)

export type RemediationRecommendation = Static<typeof RemediationRecommendationSchema>

export const RemediationSchema = Type.Object(
  {
    recommendation: Type.Optional(
      Type.Intersect([
        RemediationRecommendationSchema,
        Type.Any({
          description:
            'An object that contains information about the recommended course of action to remediate the finding.',
        }),
      ]),
    ),
  },
  { ref: 'Remediation', description: 'Information about how to remediate a finding.' },
)

export type Remediation = Static<typeof RemediationSchema>

export const DateTimeTimestampSchema = Type.String({
  ref: 'DateTimeTimestamp',
  format: 'date-time',
})

export type DateTimeTimestamp = Static<typeof DateTimeTimestampSchema>

export const NonNegativeDoubleSchema = Type.Number({ ref: 'NonNegativeDouble', minimum: 0 })

export type NonNegativeDouble = Static<typeof NonNegativeDoubleSchema>

export const CvssScoreAdjustmentSchema = Type.Object(
  {
    metric: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description: 'The metric that Amazon Inspector used to adjust the CVSS score.',
        }),
      ]),
    ),
    reason: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The reason for the CVSS score adjustment.' }),
      ]),
    ),
  },
  {
    ref: 'CvssScoreAdjustment',
    description:
      'Details about an adjustment that Amazon Inspector made to the CVSS score for a finding.',
  },
)

export type CvssScoreAdjustment = Static<typeof CvssScoreAdjustmentSchema>

export const CvssScoreAdjustmentListSchema = Type.Array(CvssScoreAdjustmentSchema, {
  ref: 'CvssScoreAdjustmentList',
})

export type CvssScoreAdjustmentList = Static<typeof CvssScoreAdjustmentListSchema>

export const CvssScoreDetailsSchema = Type.Object(
  {
    scoreSource: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The source for the CVSS score.' }),
      ]),
    ),
    cvssSource: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The source of the finding.' }),
      ]),
    ),
    version: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The CVSS version that generated the score.' }),
      ]),
    ),
    score: Type.Optional(
      Type.Intersect([NonNegativeDoubleSchema, Type.Any({ description: 'The CVSS score.' })]),
    ),
    scoringVector: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'A vector that measures the severity of the vulnerability.' }),
      ]),
    ),
    adjustments: Type.Optional(
      Type.Intersect([
        CvssScoreAdjustmentListSchema,
        Type.Any({
          description:
            'An object that contains details about an adjustment that Amazon Inspector made to the CVSS score for the finding.',
        }),
      ]),
    ),
  },
  {
    ref: 'CvssScoreDetails',
    description:
      'Details about the source of the score, and the factors that determined the adjustments to create the final score.',
  },
)

export type CvssScoreDetails = Static<typeof CvssScoreDetailsSchema>

export const InspectorScoreDetailsSchema = Type.Object(
  {
    adjustedCvss: Type.Optional(
      Type.Intersect([
        CvssScoreDetailsSchema,
        Type.Any({
          description:
            'An object that contains details about an adjustment that Amazon Inspector made to the CVSS score for the finding.',
        }),
      ]),
    ),
  },
  {
    ref: 'InspectorScoreDetails',
    description:
      'Information about the factors that influenced the score that Amazon Inspector assigned for a finding.',
  },
)

export type InspectorScoreDetails = Static<typeof InspectorScoreDetailsSchema>

export const VulnerabilityIdSchema = Type.String({ ref: 'VulnerabilityId' })

export type VulnerabilityId = Static<typeof VulnerabilityIdSchema>

export const SourceLayerHashSchema = Type.String({ ref: 'SourceLayerHash' })

export type SourceLayerHash = Static<typeof SourceLayerHashSchema>

export const PackageEpochSchema = Type.Integer({ ref: 'PackageEpoch' })

export type PackageEpoch = Static<typeof PackageEpochSchema>

export const PackageArchitectureSchema = Type.String({ ref: 'PackageArchitecture' })

export type PackageArchitecture = Static<typeof PackageArchitectureSchema>

export const VulnerablePackageSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The name of the vulnerable package.' }),
      ]),
    ),
    version: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The version of the vulnerable package.' }),
      ]),
    ),
    sourceLayerHash: Type.Optional(
      Type.Intersect([
        SourceLayerHashSchema,
        Type.Any({ description: 'The source layer hash of the vulnerable package.' }),
      ]),
    ),
    epoch: Type.Optional(
      Type.Intersect([
        PackageEpochSchema,
        Type.Any({ description: 'The epoch of the vulnerable package.' }),
      ]),
    ),
    release: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The release of the vulnerable package.' }),
      ]),
    ),
    arch: Type.Optional(
      Type.Intersect([
        PackageArchitectureSchema,
        Type.Any({ description: 'The architecture of the vulnerable package.' }),
      ]),
    ),
    packageManager: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The package manager of the vulnerable package.' }),
      ]),
    ),
    filePath: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The file path of the vulnerable package.' }),
      ]),
    ),
    fixedInVersion: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description: 'The version of the package that contains the vulnerability fix.',
        }),
      ]),
    ),
    remediation: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            'The code to run in your environment to update packages with a fix available.',
        }),
      ]),
    ),
  },
  {
    ref: 'VulnerablePackage',
    description:
      'Information about a vulnerable package that Amazon Inspector identifies in a finding.',
  },
)

export type VulnerablePackage = Static<typeof VulnerablePackageSchema>

export const VulnerablePackageListSchema = Type.Array(VulnerablePackageSchema, {
  ref: 'VulnerablePackageList',
})

export type VulnerablePackageList = Static<typeof VulnerablePackageListSchema>

export const CvssScoreSchema = Type.Object(
  {
    baseScore: Type.Optional(
      Type.Intersect([NonNegativeDoubleSchema, Type.Any({ description: 'The CVSS base score.' })]),
    ),
    scoringVector: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The vector string of the CVSS score.' }),
      ]),
    ),
    version: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The CVSS version that generated the score.' }),
      ]),
    ),
    source: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The source of the CVSS score.' }),
      ]),
    ),
  },
  {
    ref: 'CvssScore',
    description:
      'Amazon Inspector generates a risk score for each finding. This score helps you to prioritize findings, to focus on the most critical findings and the most vulnerable resources. The score uses the Common Vulnerability Scoring System (CVSS) format. This format is a modification of the base CVSS score that the National Vulnerability Database (NVD) provides. For more information about severity levels, see <a href="https://docs.aws.amazon.com/inspector/latest/user/findings-understanding-severity.html">Severity levels for Amazon Inspector findings</a> in the <i>Amazon Inspector User Guide</i>.',
  },
)

export type CvssScore = Static<typeof CvssScoreSchema>

export const CvssScoreListSchema = Type.Array(CvssScoreSchema, { ref: 'CvssScoreList' })

export type CvssScoreList = Static<typeof CvssScoreListSchema>

export const VulnerabilityIdListSchema = Type.Array(VulnerabilityIdSchema, {
  ref: 'VulnerabilityIdList',
})

export type VulnerabilityIdList = Static<typeof VulnerabilityIdListSchema>

export const NonEmptyStringListSchema = Type.Array(NonEmptyStringSchema, {
  ref: 'NonEmptyStringList',
  minItems: 1,
})

export type NonEmptyStringList = Static<typeof NonEmptyStringListSchema>

export const PackageVulnerabilityDetailsSchema = Type.Object(
  {
    vulnerabilityId: Type.Intersect([
      VulnerabilityIdSchema,
      Type.Any({ description: 'A unique identifier for this vulnerability.' }),
    ]),
    vulnerablePackages: Type.Optional(
      Type.Intersect([
        VulnerablePackageListSchema,
        Type.Any({ description: 'The packages that this vulnerability impacts.' }),
      ]),
    ),
    source: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The source of the vulnerability information.' }),
      ]),
    ),
    cvss: Type.Optional(
      Type.Intersect([
        CvssScoreListSchema,
        Type.Any({
          description:
            'CVSS scores for one or more vulnerabilities that Amazon Inspector identified for a package.',
        }),
      ]),
    ),
    relatedVulnerabilities: Type.Optional(
      Type.Intersect([
        VulnerabilityIdListSchema,
        Type.Any({
          description: 'Vulnerabilities that are often related to the findings for the package.',
        }),
      ]),
    ),
    sourceUrl: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'A link to the source of the vulnerability information.' }),
      ]),
    ),
    vendorSeverity: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description: 'The severity that the vendor assigned to this vulnerability type.',
        }),
      ]),
    ),
    vendorCreatedAt: Type.Optional(
      Type.Intersect([
        DateTimeTimestampSchema,
        Type.Any({
          description:
            "The date and time when this vulnerability was first added to the vendor's database.",
        }),
      ]),
    ),
    vendorUpdatedAt: Type.Optional(
      Type.Intersect([
        DateTimeTimestampSchema,
        Type.Any({
          description:
            'The date and time when the vendor last updated this vulnerability in their database.',
        }),
      ]),
    ),
    referenceUrls: Type.Optional(
      Type.Intersect([
        NonEmptyStringListSchema,
        Type.Any({
          description:
            'Links to web pages that contain details about the vulnerabilities that Amazon Inspector identified for the package.',
        }),
      ]),
    ),
  },
  {
    ref: 'PackageVulnerabilityDetails',
    description: 'Information about package vulnerability findings.',
  },
)

export type PackageVulnerabilityDetails = Static<typeof PackageVulnerabilityDetailsSchema>

export const ImageScanFindingSchema = Type.Object(
  {
    awsAccountId: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description: "The Amazon Web Services account ID that's associated with the finding.",
        }),
      ]),
    ),
    imageBuildVersionArn: Type.Optional(
      Type.Intersect([
        ImageBuildVersionArnSchema,
        Type.Any({
          description:
            "The Amazon Resource Name (ARN) of the image build version that's associated with the finding.",
        }),
      ]),
    ),
    imagePipelineArn: Type.Optional(
      Type.Intersect([
        ImagePipelineArnSchema,
        Type.Any({
          description:
            "The Amazon Resource Name (ARN) of the image pipeline that's associated with the finding.",
        }),
      ]),
    ),
    type: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            'The type of the finding. Image Builder looks for findings of the type <code>PACKAGE_VULNERABILITY</code> that apply to output images, and excludes other types.',
        }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The description of the finding.' }),
      ]),
    ),
    title: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The title of the finding.' }),
      ]),
    ),
    remediation: Type.Optional(
      Type.Intersect([
        RemediationSchema,
        Type.Any({
          description: 'An object that contains the details about how to remediate the finding.',
        }),
      ]),
    ),
    severity: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The severity of the finding.' }),
      ]),
    ),
    firstObservedAt: Type.Optional(
      Type.Intersect([
        DateTimeTimestampSchema,
        Type.Any({ description: 'The date and time when the finding was first observed.' }),
      ]),
    ),
    updatedAt: Type.Optional(
      Type.Intersect([
        DateTimeTimestampSchema,
        Type.Any({ description: 'The timestamp when the finding was last updated.' }),
      ]),
    ),
    inspectorScore: Type.Optional(
      Type.Intersect([
        NonNegativeDoubleSchema,
        Type.Any({ description: 'The score that Amazon Inspector assigned for the finding.' }),
      ]),
    ),
    inspectorScoreDetails: Type.Optional(
      Type.Intersect([
        InspectorScoreDetailsSchema,
        Type.Any({ description: 'An object that contains details of the Amazon Inspector score.' }),
      ]),
    ),
    packageVulnerabilityDetails: Type.Optional(
      Type.Intersect([
        PackageVulnerabilityDetailsSchema,
        Type.Any({
          description: 'An object that contains the details of a package vulnerability finding.',
        }),
      ]),
    ),
    fixAvailable: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            'Details about whether a fix is available for any of the packages that are identified in the finding through a version update.',
        }),
      ]),
    ),
  },
  { ref: 'ImageScanFinding', description: 'Contains details about a vulnerability scan finding.' },
)

export type ImageScanFinding = Static<typeof ImageScanFindingSchema>

export const ImageScanFindingsListSchema = Type.Array(ImageScanFindingSchema, {
  ref: 'ImageScanFindingsList',
  maxItems: 25,
})

export type ImageScanFindingsList = Static<typeof ImageScanFindingsListSchema>

export const ListImageScanFindingsResponseSchema = Type.Object(
  {
    requestId: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The request ID that uniquely identifies this request.' }),
      ]),
    ),
    findings: Type.Optional(
      Type.Intersect([
        ImageScanFindingsListSchema,
        Type.Any({
          description:
            'The image scan findings for your account that meet your request filter criteria.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            "The next token used for paginated responses. When this field isn't empty, there are additional elements that the service has'ot included in this request. Use this token with the next request to retrieve additional objects.",
        }),
      ]),
    ),
  },
  { ref: 'ListImageScanFindingsResponse' },
)

export type ListImageScanFindingsResponse = Static<typeof ListImageScanFindingsResponseSchema>

export const ImageScanFindingsFilterValuesSchema = Type.Array(FilterValueSchema, {
  ref: 'ImageScanFindingsFilterValues',
  minItems: 1,
  maxItems: 1,
})

export type ImageScanFindingsFilterValues = Static<typeof ImageScanFindingsFilterValuesSchema>

export const ImageScanFindingsFilterSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        FilterNameSchema,
        Type.Any({
          description:
            'The name of the image scan finding filter. Filter names are case-sensitive.',
        }),
      ]),
    ),
    values: Type.Optional(
      Type.Intersect([
        ImageScanFindingsFilterValuesSchema,
        Type.Any({ description: 'The filter values. Filter values are case-sensitive.' }),
      ]),
    ),
  },
  {
    ref: 'ImageScanFindingsFilter',
    description:
      'A name value pair that Image Builder applies to streamline results from the vulnerability scan findings list action.',
  },
)

export type ImageScanFindingsFilter = Static<typeof ImageScanFindingsFilterSchema>

export const ImageVersionSchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([
        ImageBuilderArnSchema,
        Type.Any({
          description:
            "<p>The Amazon Resource Name (ARN) of a specific version of an Image Builder image.</p> <note> <p>Semantic versioning is included in each object's Amazon Resource Name (ARN), at the level that applies to that object as follows:</p> <ol> <li> <p>Versionless ARNs and Name ARNs do not include specific values in any of the nodes. The nodes are either left off entirely, or they are specified as wildcards, for example: x.x.x.</p> </li> <li> <p>Version ARNs have only the first three nodes: &lt;major&gt;.&lt;minor&gt;.&lt;patch&gt;</p> </li> <li> <p>Build version ARNs have all four nodes, and point to a specific build for a specific version of an object.</p> </li> </ol> </note>",
        }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({ description: 'The name of this specific version of an Image Builder image.' }),
      ]),
    ),
    type: Type.Optional(
      Type.Intersect([
        ImageTypeSchema,
        Type.Any({
          description: 'Specifies whether this image produces an AMI or a container image.',
        }),
      ]),
    ),
    version: Type.Optional(
      Type.Intersect([
        VersionNumberSchema,
        Type.Any({
          description:
            '<p>Details for a specific version of an Image Builder image. This version follows the semantic version syntax.</p> <note> <p>The semantic version has four nodes: &lt;major&gt;.&lt;minor&gt;.&lt;patch&gt;/&lt;build&gt;. You can assign values for the first three, and can filter on all of them.</p> <p> <b>Assignment:</b> For the first three nodes you can assign any positive integer value, including zero, with an upper limit of 2^30-1, or 1073741823 for each node. Image Builder automatically assigns the build number to the fourth node.</p> <p> <b>Patterns:</b> You can use any numeric pattern that adheres to the assignment requirements for the nodes that you can assign. For example, you might choose a software version pattern, such as 1.0.0, or a date, such as 2021.01.01.</p> <p> <b>Filtering:</b> With semantic versioning, you have the flexibility to use wildcards (x) to specify the most recent versions or nodes when selecting the base image or components for your recipe. When you use a wildcard in any node, all nodes to the right of the first wildcard must also be wildcards.</p> </note>',
        }),
      ]),
    ),
    platform: Type.Optional(
      Type.Intersect([
        PlatformSchema,
        Type.Any({
          description:
            'The operating system platform of the image version, for example "Windows" or "Linux".',
        }),
      ]),
    ),
    osVersion: Type.Optional(
      Type.Intersect([
        OsVersionSchema,
        Type.Any({
          description:
            'The operating system version of the Amazon EC2 build instance. For example, Amazon Linux 2, Ubuntu 18, or Microsoft Windows Server 2019.',
        }),
      ]),
    ),
    owner: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The owner of the image version.' }),
      ]),
    ),
    dateCreated: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description:
            'The date on which this specific version of the Image Builder image was created.',
        }),
      ]),
    ),
    buildType: Type.Optional(
      Type.Intersect([
        BuildTypeSchema,
        Type.Any({
          description:
            '<p>Indicates the type of build that created this image. The build can be initiated in the following ways:</p> <ul> <li> <p> <b>USER_INITIATED</b> – A manual pipeline build request.</p> </li> <li> <p> <b>SCHEDULED</b> – A pipeline build initiated by a cron expression in the Image Builder pipeline, or from EventBridge.</p> </li> <li> <p> <b>IMPORT</b> – A VM import created the image to use as the base image for the recipe.</p> </li> </ul>',
        }),
      ]),
    ),
    imageSource: Type.Optional(
      Type.Intersect([
        ImageSourceSchema,
        Type.Any({
          description: 'The origin of the base image that Image Builder used to build this image.',
        }),
      ]),
    ),
  },
  {
    ref: 'ImageVersion',
    description: 'The defining characteristics of a specific version of an Image Builder image.',
  },
)

export type ImageVersion = Static<typeof ImageVersionSchema>

export const ImageVersionListSchema = Type.Array(ImageVersionSchema, { ref: 'ImageVersionList' })

export type ImageVersionList = Static<typeof ImageVersionListSchema>

export const ListImagesResponseSchema = Type.Object(
  {
    requestId: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The request ID that uniquely identifies this request.' }),
      ]),
    ),
    imageVersionList: Type.Optional(
      Type.Intersect([
        ImageVersionListSchema,
        Type.Any({
          description:
            '<p>The list of image semantic versions.</p> <note> <p>The semantic version has four nodes: &lt;major&gt;.&lt;minor&gt;.&lt;patch&gt;/&lt;build&gt;. You can assign values for the first three, and can filter on all of them.</p> <p> <b>Filtering:</b> With semantic versioning, you have the flexibility to use wildcards (x) to specify the most recent versions or nodes when selecting the base image or components for your recipe. When you use a wildcard in any node, all nodes to the right of the first wildcard must also be wildcards.</p> </note>',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            "The next token used for paginated responses. When this field isn't empty, there are additional elements that the service has'ot included in this request. Use this token with the next request to retrieve additional objects.",
        }),
      ]),
    ),
  },
  { ref: 'ListImagesResponse' },
)

export type ListImagesResponse = Static<typeof ListImagesResponseSchema>

export const InfrastructureConfigurationSummarySchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([
        ImageBuilderArnSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the infrastructure configuration.',
        }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({ description: 'The name of the infrastructure configuration.' }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The description of the infrastructure configuration.' }),
      ]),
    ),
    dateCreated: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description: 'The date on which the infrastructure configuration was created.',
        }),
      ]),
    ),
    dateUpdated: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description: 'The date on which the infrastructure configuration was last updated.',
        }),
      ]),
    ),
    resourceTags: Type.Optional(
      Type.Intersect([
        ResourceTagMapSchema,
        Type.Any({ description: 'The tags attached to the image created by Image Builder.' }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({ description: 'The tags of the infrastructure configuration.' }),
      ]),
    ),
    instanceTypes: Type.Optional(
      Type.Intersect([
        InstanceTypeListSchema,
        Type.Any({ description: 'The instance types of the infrastructure configuration.' }),
      ]),
    ),
    instanceProfileName: Type.Optional(
      Type.Intersect([
        InstanceProfileNameTypeSchema,
        Type.Any({ description: 'The instance profile of the infrastructure configuration.' }),
      ]),
    ),
  },
  {
    ref: 'InfrastructureConfigurationSummary',
    description: 'The infrastructure used when building Amazon EC2 AMIs.',
  },
)

export type InfrastructureConfigurationSummary = Static<
  typeof InfrastructureConfigurationSummarySchema
>

export const InfrastructureConfigurationSummaryListSchema = Type.Array(
  InfrastructureConfigurationSummarySchema,
  { ref: 'InfrastructureConfigurationSummaryList' },
)

export type InfrastructureConfigurationSummaryList = Static<
  typeof InfrastructureConfigurationSummaryListSchema
>

export const ListInfrastructureConfigurationsResponseSchema = Type.Object(
  {
    requestId: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The request ID that uniquely identifies this request.' }),
      ]),
    ),
    infrastructureConfigurationSummaryList: Type.Optional(
      Type.Intersect([
        InfrastructureConfigurationSummaryListSchema,
        Type.Any({ description: 'The list of infrastructure configurations.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            "The next token used for paginated responses. When this field isn't empty, there are additional elements that the service has'ot included in this request. Use this token with the next request to retrieve additional objects.",
        }),
      ]),
    ),
  },
  { ref: 'ListInfrastructureConfigurationsResponse' },
)

export type ListInfrastructureConfigurationsResponse = Static<
  typeof ListInfrastructureConfigurationsResponseSchema
>

export const ListTagsForResourceResponseSchema = Type.Object(
  {
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({ description: 'The tags for the specified resource.' }),
      ]),
    ),
  },
  { ref: 'ListTagsForResourceResponse' },
)

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const InvalidParameterExceptionSchema = Type.Any({ ref: 'InvalidParameterException' })

export type InvalidParameterException = Static<typeof InvalidParameterExceptionSchema>

export const WorkflowExecutionMetadataSchema = Type.Object(
  {
    workflowBuildVersionArn: Type.Optional(
      Type.Intersect([
        WorkflowBuildVersionArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the workflow resource build version that ran.',
        }),
      ]),
    ),
    workflowExecutionId: Type.Optional(
      Type.Intersect([
        WorkflowExecutionIdSchema,
        Type.Any({
          description:
            'Unique identifier that Image Builder assigns to keep track of runtime resources each time it runs a workflow.',
        }),
      ]),
    ),
    type: Type.Optional(
      Type.Intersect([
        WorkflowTypeSchema,
        Type.Any({
          description:
            'Indicates what type of workflow that Image Builder ran for this runtime instance of the workflow.',
        }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        WorkflowExecutionStatusSchema,
        Type.Any({ description: 'The current runtime status for this workflow.' }),
      ]),
    ),
    message: Type.Optional(
      Type.Intersect([
        WorkflowExecutionMessageSchema,
        Type.Any({ description: 'The runtime output message from the workflow, if applicable.' }),
      ]),
    ),
    totalStepCount: Type.Optional(
      Type.Intersect([
        WorkflowStepCountSchema,
        Type.Any({
          description:
            'The total number of steps in the workflow. This should equal the sum of the step counts for steps that succeeded, were skipped, and failed.',
        }),
      ]),
    ),
    totalStepsSucceeded: Type.Optional(
      Type.Intersect([
        WorkflowStepCountSchema,
        Type.Any({
          description:
            'A runtime count for the number of steps in the workflow that ran successfully.',
        }),
      ]),
    ),
    totalStepsFailed: Type.Optional(
      Type.Intersect([
        WorkflowStepCountSchema,
        Type.Any({
          description: 'A runtime count for the number of steps in the workflow that failed.',
        }),
      ]),
    ),
    totalStepsSkipped: Type.Optional(
      Type.Intersect([
        WorkflowStepCountSchema,
        Type.Any({
          description: 'A runtime count for the number of steps in the workflow that were skipped.',
        }),
      ]),
    ),
    startTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description: 'The timestamp when the runtime instance of this workflow started.',
        }),
      ]),
    ),
    endTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description: 'The timestamp when this runtime instance of the workflow finished.',
        }),
      ]),
    ),
  },
  {
    ref: 'WorkflowExecutionMetadata',
    description:
      'Metadata that includes details and status from this runtime instance of the workflow.',
  },
)

export type WorkflowExecutionMetadata = Static<typeof WorkflowExecutionMetadataSchema>

export const WorkflowExecutionsListSchema = Type.Array(WorkflowExecutionMetadataSchema, {
  ref: 'WorkflowExecutionsList',
})

export type WorkflowExecutionsList = Static<typeof WorkflowExecutionsListSchema>

export const ImageBuildMessageSchema = Type.String({
  ref: 'ImageBuildMessage',
  minLength: 0,
  maxLength: 500,
})

export type ImageBuildMessage = Static<typeof ImageBuildMessageSchema>

export const ListWorkflowExecutionsResponseSchema = Type.Object(
  {
    requestId: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The request ID that uniquely identifies this request.' }),
      ]),
    ),
    workflowExecutions: Type.Optional(
      Type.Intersect([
        WorkflowExecutionsListSchema,
        Type.Any({
          description:
            'Contains an array of runtime details that represents each time a workflow ran for the requested image build version.',
        }),
      ]),
    ),
    imageBuildVersionArn: Type.Optional(
      Type.Intersect([
        ImageBuildVersionArnSchema,
        Type.Any({
          description:
            'The resource ARN of the image build version for which you requested a list of workflow runtime details.',
        }),
      ]),
    ),
    message: Type.Optional(
      Type.Intersect([
        ImageBuildMessageSchema,
        Type.Any({ description: 'The output message from the list action, if applicable.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            "The next token used for paginated responses. When this field isn't empty, there are additional elements that the service has'ot included in this request. Use this token with the next request to retrieve additional objects.",
        }),
      ]),
    ),
  },
  { ref: 'ListWorkflowExecutionsResponse' },
)

export type ListWorkflowExecutionsResponse = Static<typeof ListWorkflowExecutionsResponseSchema>

export const WorkflowStepMetadataSchema = Type.Object(
  {
    stepExecutionId: Type.Optional(
      Type.Intersect([
        WorkflowStepExecutionIdSchema,
        Type.Any({
          description: 'A unique identifier for the workflow step, assigned at runtime.',
        }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([
        WorkflowStepNameSchema,
        Type.Any({ description: 'The name of the workflow step.' }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        WorkflowStepDescriptionSchema,
        Type.Any({ description: 'Description of the workflow step.' }),
      ]),
    ),
    action: Type.Optional(
      Type.Intersect([
        WorkflowStepActionSchema,
        Type.Any({ description: 'The step action name.' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        WorkflowStepExecutionStatusSchema,
        Type.Any({ description: 'Runtime status for the workflow step.' }),
      ]),
    ),
    rollbackStatus: Type.Optional(
      Type.Intersect([
        WorkflowStepExecutionRollbackStatusSchema,
        Type.Any({ description: 'Reports on the rollback status of the step, if applicable.' }),
      ]),
    ),
    message: Type.Optional(
      Type.Intersect([
        WorkflowStepMessageSchema,
        Type.Any({
          description: 'Detailed output message that the workflow step provides at runtime.',
        }),
      ]),
    ),
    inputs: Type.Optional(
      Type.Intersect([
        WorkflowStepInputsSchema,
        Type.Any({
          description: 'Input parameters that Image Builder provides for the workflow step.',
        }),
      ]),
    ),
    outputs: Type.Optional(
      Type.Intersect([
        WorkflowStepOutputsSchema,
        Type.Any({
          description:
            'The file names that the workflow step created as output for this runtime instance of the workflow.',
        }),
      ]),
    ),
    startTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The timestamp when the workflow step started.' }),
      ]),
    ),
    endTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The timestamp when the workflow step finished.' }),
      ]),
    ),
  },
  { ref: 'WorkflowStepMetadata', description: 'Runtime details and status for the workflow step.' },
)

export type WorkflowStepMetadata = Static<typeof WorkflowStepMetadataSchema>

export const WorkflowStepExecutionsListSchema = Type.Array(WorkflowStepMetadataSchema, {
  ref: 'WorkflowStepExecutionsList',
})

export type WorkflowStepExecutionsList = Static<typeof WorkflowStepExecutionsListSchema>

export const ListWorkflowStepExecutionsResponseSchema = Type.Object(
  {
    requestId: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The request ID that uniquely identifies this request.' }),
      ]),
    ),
    steps: Type.Optional(
      Type.Intersect([
        WorkflowStepExecutionsListSchema,
        Type.Any({
          description:
            'Contains an array of runtime details that represents each step in this runtime instance of the workflow.',
        }),
      ]),
    ),
    workflowBuildVersionArn: Type.Optional(
      Type.Intersect([
        WorkflowBuildVersionArnSchema,
        Type.Any({
          description:
            'The build version ARN for the Image Builder workflow resource that defines the steps for this runtime instance of the workflow.',
        }),
      ]),
    ),
    workflowExecutionId: Type.Optional(
      Type.Intersect([
        WorkflowExecutionIdSchema,
        Type.Any({
          description:
            'The unique identifier that Image Builder assigned to keep track of runtime details when it ran the workflow.',
        }),
      ]),
    ),
    imageBuildVersionArn: Type.Optional(
      Type.Intersect([
        ImageBuildVersionArnSchema,
        Type.Any({
          description:
            "The image build version resource ARN that's associated with the specified runtime instance of the workflow.",
        }),
      ]),
    ),
    message: Type.Optional(
      Type.Intersect([
        ImageBuildMessageSchema,
        Type.Any({ description: 'The output message from the list action, if applicable.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            "The next token used for paginated responses. When this field isn't empty, there are additional elements that the service has'ot included in this request. Use this token with the next request to retrieve additional objects.",
        }),
      ]),
    ),
  },
  { ref: 'ListWorkflowStepExecutionsResponse' },
)

export type ListWorkflowStepExecutionsResponse = Static<
  typeof ListWorkflowStepExecutionsResponseSchema
>

export const PutComponentPolicyResponseSchema = Type.Object(
  {
    requestId: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The request ID that uniquely identifies this request.' }),
      ]),
    ),
    componentArn: Type.Optional(
      Type.Intersect([
        ComponentBuildVersionArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the component that this policy was applied to.',
        }),
      ]),
    ),
  },
  { ref: 'PutComponentPolicyResponse' },
)

export type PutComponentPolicyResponse = Static<typeof PutComponentPolicyResponseSchema>

export const InvalidParameterValueExceptionSchema = Type.Any({
  ref: 'InvalidParameterValueException',
})

export type InvalidParameterValueException = Static<typeof InvalidParameterValueExceptionSchema>

export const PutContainerRecipePolicyResponseSchema = Type.Object(
  {
    requestId: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The request ID that uniquely identifies this request.' }),
      ]),
    ),
    containerRecipeArn: Type.Optional(
      Type.Intersect([
        ContainerRecipeArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the container recipe that this policy was applied to.',
        }),
      ]),
    ),
  },
  { ref: 'PutContainerRecipePolicyResponse' },
)

export type PutContainerRecipePolicyResponse = Static<typeof PutContainerRecipePolicyResponseSchema>

export const PutImagePolicyResponseSchema = Type.Object(
  {
    requestId: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The request ID that uniquely identifies this request.' }),
      ]),
    ),
    imageArn: Type.Optional(
      Type.Intersect([
        ImageBuildVersionArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the image that this policy was applied to.',
        }),
      ]),
    ),
  },
  { ref: 'PutImagePolicyResponse' },
)

export type PutImagePolicyResponse = Static<typeof PutImagePolicyResponseSchema>

export const PutImageRecipePolicyResponseSchema = Type.Object(
  {
    requestId: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The request ID that uniquely identifies this request.' }),
      ]),
    ),
    imageRecipeArn: Type.Optional(
      Type.Intersect([
        ImageRecipeArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the image recipe that this policy was applied to.',
        }),
      ]),
    ),
  },
  { ref: 'PutImageRecipePolicyResponse' },
)

export type PutImageRecipePolicyResponse = Static<typeof PutImageRecipePolicyResponseSchema>

export const StartImagePipelineExecutionResponseSchema = Type.Object(
  {
    requestId: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The request ID that uniquely identifies this request.' }),
      ]),
    ),
    clientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({ description: 'The idempotency token used to make this request idempotent.' }),
      ]),
    ),
    imageBuildVersionArn: Type.Optional(
      Type.Intersect([
        ImageBuildVersionArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the image that was created by this request.',
        }),
      ]),
    ),
  },
  { ref: 'StartImagePipelineExecutionResponse' },
)

export type StartImagePipelineExecutionResponse = Static<
  typeof StartImagePipelineExecutionResponseSchema
>

export const TagResourceResponseSchema = Type.Object({}, { ref: 'TagResourceResponse' })

export type TagResourceResponse = Static<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = Type.Object({}, { ref: 'UntagResourceResponse' })

export type UntagResourceResponse = Static<typeof UntagResourceResponseSchema>

export const TagKeySchema = Type.String({
  ref: 'TagKey',
  pattern: '^(?!aws:)[a-zA-Z+-=._:/]+$',
  minLength: 1,
  maxLength: 128,
})

export type TagKey = Static<typeof TagKeySchema>

export const UpdateDistributionConfigurationResponseSchema = Type.Object(
  {
    requestId: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The request ID that uniquely identifies this request.' }),
      ]),
    ),
    clientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({ description: 'The idempotency token used to make this request idempotent.' }),
      ]),
    ),
    distributionConfigurationArn: Type.Optional(
      Type.Intersect([
        DistributionConfigurationArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the distribution configuration that was updated by this request.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateDistributionConfigurationResponse' },
)

export type UpdateDistributionConfigurationResponse = Static<
  typeof UpdateDistributionConfigurationResponseSchema
>

export const UpdateImagePipelineResponseSchema = Type.Object(
  {
    requestId: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The request ID that uniquely identifies this request.' }),
      ]),
    ),
    clientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({ description: 'The idempotency token used to make this request idempotent.' }),
      ]),
    ),
    imagePipelineArn: Type.Optional(
      Type.Intersect([
        ImagePipelineArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the image pipeline that was updated by this request.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateImagePipelineResponse' },
)

export type UpdateImagePipelineResponse = Static<typeof UpdateImagePipelineResponseSchema>

export const UpdateInfrastructureConfigurationResponseSchema = Type.Object(
  {
    requestId: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The request ID that uniquely identifies this request.' }),
      ]),
    ),
    clientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({ description: 'The idempotency token used to make this request idempotent.' }),
      ]),
    ),
    infrastructureConfigurationArn: Type.Optional(
      Type.Intersect([
        InfrastructureConfigurationArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the infrastructure configuration that was updated by this request.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateInfrastructureConfigurationResponse' },
)

export type UpdateInfrastructureConfigurationResponse = Static<
  typeof UpdateInfrastructureConfigurationResponseSchema
>

export const CancelImageCreationRequestSchema = Type.Object(
  {
    imageBuildVersionArn: Type.Intersect([
      ImageBuildVersionArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the image that you want to cancel creation for.',
      }),
    ]),
    clientToken: Type.Intersect([
      ClientTokenSchema,
      Type.Any({
        description:
          'Unique, case-sensitive identifier you provide to ensure idempotency of the request. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/Run_Instance_Idempotency.html">Ensuring idempotency</a> in the <i>Amazon EC2 API Reference</i>.',
      }),
    ]),
  },
  { ref: 'CancelImageCreationRequest' },
)

export type CancelImageCreationRequest = Static<typeof CancelImageCreationRequestSchema>

export const ComponentFormatSchema = Type.Literal('SHELL', { ref: 'ComponentFormat' })

export type ComponentFormat = Static<typeof ComponentFormatSchema>

export const ComponentVersionArnSchema = Type.String({
  ref: 'ComponentVersionArn',
  pattern:
    '^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):component/[a-z0-9-_]+/[0-9]+\\.[0-9]+\\.[0-9]+$',
})

export type ComponentVersionArn = Static<typeof ComponentVersionArnSchema>

export const InlineComponentDataSchema = Type.String({
  ref: 'InlineComponentData',
  pattern: '[^\\x00]+',
  minLength: 1,
  maxLength: 16000,
})

export type InlineComponentData = Static<typeof InlineComponentDataSchema>

export const UriSchema = Type.String({ ref: 'Uri' })

export type Uri = Static<typeof UriSchema>

export const CreateComponentRequestSchema = Type.Object(
  {
    name: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the component.' }),
    ]),
    semanticVersion: Type.Intersect([
      VersionNumberSchema,
      Type.Any({
        description:
          '<p>The semantic version of the component. This version follows the semantic version syntax.</p> <note> <p>The semantic version has four nodes: &lt;major&gt;.&lt;minor&gt;.&lt;patch&gt;/&lt;build&gt;. You can assign values for the first three, and can filter on all of them.</p> <p> <b>Assignment:</b> For the first three nodes you can assign any positive integer value, including zero, with an upper limit of 2^30-1, or 1073741823 for each node. Image Builder automatically assigns the build number to the fourth node.</p> <p> <b>Patterns:</b> You can use any numeric pattern that adheres to the assignment requirements for the nodes that you can assign. For example, you might choose a software version pattern, such as 1.0.0, or a date, such as 2021.01.01.</p> </note>',
      }),
    ]),
    description: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'Describes the contents of the component.' }),
      ]),
    ),
    changeDescription: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            'The change description of the component. Describes what change has been made in this version, or what makes this version different from other versions of this component.',
        }),
      ]),
    ),
    platform: Type.Intersect([
      PlatformSchema,
      Type.Any({ description: 'The operating system platform of the component.' }),
    ]),
    supportedOsVersions: Type.Optional(
      Type.Intersect([
        OsVersionListSchema,
        Type.Any({
          description:
            'The operating system (OS) version supported by the component. If the OS information is available, a prefix match is performed against the base image OS version during image recipe creation.',
        }),
      ]),
    ),
    data: Type.Optional(
      Type.Intersect([
        InlineComponentDataSchema,
        Type.Any({
          description:
            'Component <code>data</code> contains inline YAML document content for the component. Alternatively, you can specify the <code>uri</code> of a YAML document file stored in Amazon S3. However, you cannot specify both properties.',
        }),
      ]),
    ),
    uri: Type.Optional(
      Type.Intersect([
        UriSchema,
        Type.Any({
          description:
            '<p>The <code>uri</code> of a YAML component document file. This must be an S3 URL (<code>s3://bucket/key</code>), and the requester must have permission to access the S3 bucket it points to. If you use Amazon S3, you can specify component content up to your service quota.</p> <p>Alternatively, you can specify the YAML document inline, using the component <code>data</code> property. You cannot specify both properties.</p>',
        }),
      ]),
    ),
    kmsKeyId: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The ID of the KMS key that is used to encrypt this component.' }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({ description: 'The tags that apply to the component.' }),
      ]),
    ),
    clientToken: Type.Intersect([
      ClientTokenSchema,
      Type.Any({ description: 'The idempotency token of the component.' }),
    ]),
  },
  { ref: 'CreateComponentRequest' },
)

export type CreateComponentRequest = Static<typeof CreateComponentRequestSchema>

export const InlineDockerFileTemplateSchema = Type.String({
  ref: 'InlineDockerFileTemplate',
  pattern: '[^\\x00]+',
  minLength: 1,
  maxLength: 16000,
})

export type InlineDockerFileTemplate = Static<typeof InlineDockerFileTemplateSchema>

export const CreateContainerRecipeRequestSchema = Type.Object(
  {
    containerType: Type.Intersect([
      ContainerTypeSchema,
      Type.Any({ description: 'The type of container to create.' }),
    ]),
    name: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the container recipe.' }),
    ]),
    description: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The description of the container recipe.' }),
      ]),
    ),
    semanticVersion: Type.Intersect([
      VersionNumberSchema,
      Type.Any({
        description:
          '<p>The semantic version of the container recipe. This version follows the semantic version syntax.</p> <note> <p>The semantic version has four nodes: &lt;major&gt;.&lt;minor&gt;.&lt;patch&gt;/&lt;build&gt;. You can assign values for the first three, and can filter on all of them.</p> <p> <b>Assignment:</b> For the first three nodes you can assign any positive integer value, including zero, with an upper limit of 2^30-1, or 1073741823 for each node. Image Builder automatically assigns the build number to the fourth node.</p> <p> <b>Patterns:</b> You can use any numeric pattern that adheres to the assignment requirements for the nodes that you can assign. For example, you might choose a software version pattern, such as 1.0.0, or a date, such as 2021.01.01.</p> </note>',
      }),
    ]),
    components: Type.Intersect([
      ComponentConfigurationListSchema,
      Type.Any({
        description:
          'Components for build and test that are included in the container recipe. Recipes require a minimum of one build component, and can have a maximum of 20 build and test components in any combination.',
      }),
    ]),
    instanceConfiguration: Type.Optional(
      Type.Intersect([
        InstanceConfigurationSchema,
        Type.Any({
          description:
            'A group of options that can be used to configure an instance for building and testing container images.',
        }),
      ]),
    ),
    dockerfileTemplateData: Type.Optional(
      Type.Intersect([
        InlineDockerFileTemplateSchema,
        Type.Any({
          description: 'The Dockerfile template used to build your image as an inline data blob.',
        }),
      ]),
    ),
    dockerfileTemplateUri: Type.Optional(
      Type.Intersect([
        UriSchema,
        Type.Any({
          description:
            'The Amazon S3 URI for the Dockerfile that will be used to build your container image.',
        }),
      ]),
    ),
    platformOverride: Type.Optional(
      Type.Intersect([
        PlatformSchema,
        Type.Any({
          description: 'Specifies the operating system platform when you use a custom base image.',
        }),
      ]),
    ),
    imageOsVersionOverride: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'Specifies the operating system version for the base image.' }),
      ]),
    ),
    parentImage: Type.Intersect([
      NonEmptyStringSchema,
      Type.Any({ description: 'The base image for the container recipe.' }),
    ]),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({ description: 'Tags that are attached to the container recipe.' }),
      ]),
    ),
    workingDirectory: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The working directory for use during build and test workflows.' }),
      ]),
    ),
    targetRepository: Type.Intersect([
      TargetContainerRepositorySchema,
      Type.Any({ description: 'The destination repository for the container image.' }),
    ]),
    kmsKeyId: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description: 'Identifies which KMS key is used to encrypt the container image.',
        }),
      ]),
    ),
    clientToken: Type.Intersect([
      ClientTokenSchema,
      Type.Any({ description: 'The client token used to make this request idempotent.' }),
    ]),
  },
  { ref: 'CreateContainerRecipeRequest' },
)

export type CreateContainerRecipeRequest = Static<typeof CreateContainerRecipeRequestSchema>

export const CreateDistributionConfigurationRequestSchema = Type.Object(
  {
    name: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the distribution configuration.' }),
    ]),
    description: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The description of the distribution configuration.' }),
      ]),
    ),
    distributions: Type.Intersect([
      DistributionListSchema,
      Type.Any({ description: 'The distributions of the distribution configuration.' }),
    ]),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({ description: 'The tags of the distribution configuration.' }),
      ]),
    ),
    clientToken: Type.Intersect([
      ClientTokenSchema,
      Type.Any({ description: 'The idempotency token of the distribution configuration.' }),
    ]),
  },
  { ref: 'CreateDistributionConfigurationRequest' },
)

export type CreateDistributionConfigurationRequest = Static<
  typeof CreateDistributionConfigurationRequestSchema
>

export const CreateImagePipelineRequestSchema = Type.Object(
  {
    name: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the image pipeline.' }),
    ]),
    description: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The description of the image pipeline.' }),
      ]),
    ),
    imageRecipeArn: Type.Optional(
      Type.Intersect([
        ImageRecipeArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the image recipe that will be used to configure images created by this image pipeline.',
        }),
      ]),
    ),
    containerRecipeArn: Type.Optional(
      Type.Intersect([
        ContainerRecipeArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the container recipe that is used to configure images created by this container pipeline.',
        }),
      ]),
    ),
    infrastructureConfigurationArn: Type.Intersect([
      InfrastructureConfigurationArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the infrastructure configuration that will be used to build images created by this image pipeline.',
      }),
    ]),
    distributionConfigurationArn: Type.Optional(
      Type.Intersect([
        DistributionConfigurationArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the distribution configuration that will be used to configure and distribute images created by this image pipeline.',
        }),
      ]),
    ),
    imageTestsConfiguration: Type.Optional(
      Type.Intersect([
        ImageTestsConfigurationSchema,
        Type.Any({ description: 'The image test configuration of the image pipeline.' }),
      ]),
    ),
    enhancedImageMetadataEnabled: Type.Optional(
      Type.Intersect([
        NullableBooleanSchema,
        Type.Any({
          description:
            'Collects additional information about the image being created, including the operating system (OS) version and package list. This information is used to enhance the overall experience of using EC2 Image Builder. Enabled by default.',
        }),
      ]),
    ),
    schedule: Type.Optional(
      Type.Intersect([
        ScheduleSchema,
        Type.Any({ description: 'The schedule of the image pipeline.' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        PipelineStatusSchema,
        Type.Any({ description: 'The status of the image pipeline.' }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([TagMapSchema, Type.Any({ description: 'The tags of the image pipeline.' })]),
    ),
    clientToken: Type.Intersect([
      ClientTokenSchema,
      Type.Any({ description: 'The idempotency token used to make this request idempotent.' }),
    ]),
    imageScanningConfiguration: Type.Optional(
      Type.Intersect([
        ImageScanningConfigurationSchema,
        Type.Any({ description: 'Contains settings for vulnerability scans.' }),
      ]),
    ),
  },
  { ref: 'CreateImagePipelineRequest' },
)

export type CreateImagePipelineRequest = Static<typeof CreateImagePipelineRequestSchema>

export const CreateImageRecipeRequestSchema = Type.Object(
  {
    name: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the image recipe.' }),
    ]),
    description: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The description of the image recipe.' }),
      ]),
    ),
    semanticVersion: Type.Intersect([
      VersionNumberSchema,
      Type.Any({
        description:
          '<p>The semantic version of the image recipe. This version follows the semantic version syntax.</p> <note> <p>The semantic version has four nodes: &lt;major&gt;.&lt;minor&gt;.&lt;patch&gt;/&lt;build&gt;. You can assign values for the first three, and can filter on all of them.</p> <p> <b>Assignment:</b> For the first three nodes you can assign any positive integer value, including zero, with an upper limit of 2^30-1, or 1073741823 for each node. Image Builder automatically assigns the build number to the fourth node.</p> <p> <b>Patterns:</b> You can use any numeric pattern that adheres to the assignment requirements for the nodes that you can assign. For example, you might choose a software version pattern, such as 1.0.0, or a date, such as 2021.01.01.</p> </note>',
      }),
    ]),
    components: Type.Intersect([
      ComponentConfigurationListSchema,
      Type.Any({ description: 'The components included in the image recipe.' }),
    ]),
    parentImage: Type.Intersect([
      NonEmptyStringSchema,
      Type.Any({
        description:
          'The base image of the image recipe. The value of the string can be the ARN of the base image or an AMI ID. The format for the ARN follows this example: <code>arn:aws:imagebuilder:us-west-2:aws:image/windows-server-2016-english-full-base-x86/x.x.x</code>. You can provide the specific version that you want to use, or you can use a wildcard in all of the fields. If you enter an AMI ID for the string value, you must have access to the AMI, and the AMI must be in the same Region in which you are using Image Builder.',
      }),
    ]),
    blockDeviceMappings: Type.Optional(
      Type.Intersect([
        InstanceBlockDeviceMappingsSchema,
        Type.Any({ description: 'The block device mappings of the image recipe.' }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([TagMapSchema, Type.Any({ description: 'The tags of the image recipe.' })]),
    ),
    workingDirectory: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The working directory used during build and test workflows.' }),
      ]),
    ),
    additionalInstanceConfiguration: Type.Optional(
      Type.Intersect([
        AdditionalInstanceConfigurationSchema,
        Type.Any({
          description: 'Specify additional settings and launch scripts for your build instances.',
        }),
      ]),
    ),
    clientToken: Type.Intersect([
      ClientTokenSchema,
      Type.Any({ description: 'The idempotency token used to make this request idempotent.' }),
    ]),
  },
  { ref: 'CreateImageRecipeRequest' },
)

export type CreateImageRecipeRequest = Static<typeof CreateImageRecipeRequestSchema>

export const CreateImageRequestSchema = Type.Object(
  {
    imageRecipeArn: Type.Optional(
      Type.Intersect([
        ImageRecipeArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the image recipe that defines how images are configured, tested, and assessed.',
        }),
      ]),
    ),
    containerRecipeArn: Type.Optional(
      Type.Intersect([
        ContainerRecipeArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the container recipe that defines how images are configured and tested.',
        }),
      ]),
    ),
    distributionConfigurationArn: Type.Optional(
      Type.Intersect([
        DistributionConfigurationArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the distribution configuration that defines and configures the outputs of your pipeline.',
        }),
      ]),
    ),
    infrastructureConfigurationArn: Type.Intersect([
      InfrastructureConfigurationArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the infrastructure configuration that defines the environment in which your image will be built and tested.',
      }),
    ]),
    imageTestsConfiguration: Type.Optional(
      Type.Intersect([
        ImageTestsConfigurationSchema,
        Type.Any({ description: 'The image tests configuration of the image.' }),
      ]),
    ),
    enhancedImageMetadataEnabled: Type.Optional(
      Type.Intersect([
        NullableBooleanSchema,
        Type.Any({
          description:
            'Collects additional information about the image being created, including the operating system (OS) version and package list. This information is used to enhance the overall experience of using EC2 Image Builder. Enabled by default.',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([TagMapSchema, Type.Any({ description: 'The tags of the image.' })]),
    ),
    clientToken: Type.Intersect([
      ClientTokenSchema,
      Type.Any({ description: 'The idempotency token used to make this request idempotent.' }),
    ]),
    imageScanningConfiguration: Type.Optional(
      Type.Intersect([
        ImageScanningConfigurationSchema,
        Type.Any({ description: 'Contains settings for vulnerability scans.' }),
      ]),
    ),
  },
  { ref: 'CreateImageRequest' },
)

export type CreateImageRequest = Static<typeof CreateImageRequestSchema>

export const SnsTopicArnSchema = Type.String({
  ref: 'SnsTopicArn',
  pattern: '^arn:aws[^:]*:sns:[^:]+:[0-9]{12}:[a-zA-Z0-9-_]{1,256}$',
})

export type SnsTopicArn = Static<typeof SnsTopicArnSchema>

export const CreateInfrastructureConfigurationRequestSchema = Type.Object(
  {
    name: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the infrastructure configuration.' }),
    ]),
    description: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The description of the infrastructure configuration.' }),
      ]),
    ),
    instanceTypes: Type.Optional(
      Type.Intersect([
        InstanceTypeListSchema,
        Type.Any({
          description:
            'The instance types of the infrastructure configuration. You can specify one or more instance types to use for this build. The service will pick one of these instance types based on availability.',
        }),
      ]),
    ),
    instanceProfileName: Type.Intersect([
      InstanceProfileNameTypeSchema,
      Type.Any({
        description:
          'The instance profile to associate with the instance used to customize your Amazon EC2 AMI.',
      }),
    ]),
    securityGroupIds: Type.Optional(
      Type.Intersect([
        SecurityGroupIdsSchema,
        Type.Any({
          description:
            'The security group IDs to associate with the instance used to customize your Amazon EC2 AMI.',
        }),
      ]),
    ),
    subnetId: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            'The subnet ID in which to place the instance used to customize your Amazon EC2 AMI.',
        }),
      ]),
    ),
    logging: Type.Optional(
      Type.Intersect([
        LoggingSchema,
        Type.Any({ description: 'The logging configuration of the infrastructure configuration.' }),
      ]),
    ),
    keyPair: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            'The key pair of the infrastructure configuration. You can use this to log on to and debug the instance used to create your image.',
        }),
      ]),
    ),
    terminateInstanceOnFailure: Type.Optional(
      Type.Intersect([
        NullableBooleanSchema,
        Type.Any({
          description:
            'The terminate instance on failure setting of the infrastructure configuration. Set to false if you want Image Builder to retain the instance used to configure your AMI if the build or test phase of your workflow fails.',
        }),
      ]),
    ),
    snsTopicArn: Type.Optional(
      Type.Intersect([
        SnsTopicArnSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) for the SNS topic to which we send image build event notifications.</p> <note> <p>EC2 Image Builder is unable to send notifications to SNS topics that are encrypted using keys from other accounts. The key that is used to encrypt the SNS topic must reside in the account that the Image Builder service runs under.</p> </note>',
        }),
      ]),
    ),
    resourceTags: Type.Optional(
      Type.Intersect([
        ResourceTagMapSchema,
        Type.Any({ description: 'The tags attached to the resource created by Image Builder.' }),
      ]),
    ),
    instanceMetadataOptions: Type.Optional(
      Type.Intersect([
        InstanceMetadataOptionsSchema,
        Type.Any({
          description:
            'The instance metadata options that you can set for the HTTP requests that pipeline builds use to launch EC2 build and test instances.',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({ description: 'The tags of the infrastructure configuration.' }),
      ]),
    ),
    clientToken: Type.Intersect([
      ClientTokenSchema,
      Type.Any({ description: 'The idempotency token used to make this request idempotent.' }),
    ]),
  },
  { ref: 'CreateInfrastructureConfigurationRequest' },
)

export type CreateInfrastructureConfigurationRequest = Static<
  typeof CreateInfrastructureConfigurationRequestSchema
>

export const DeleteComponentRequestSchema = Type.Object({}, { ref: 'DeleteComponentRequest' })

export type DeleteComponentRequest = Static<typeof DeleteComponentRequestSchema>

export const DeleteContainerRecipeRequestSchema = Type.Object(
  {},
  { ref: 'DeleteContainerRecipeRequest' },
)

export type DeleteContainerRecipeRequest = Static<typeof DeleteContainerRecipeRequestSchema>

export const DeleteDistributionConfigurationRequestSchema = Type.Object(
  {},
  { ref: 'DeleteDistributionConfigurationRequest' },
)

export type DeleteDistributionConfigurationRequest = Static<
  typeof DeleteDistributionConfigurationRequestSchema
>

export const DeleteImagePipelineRequestSchema = Type.Object(
  {},
  { ref: 'DeleteImagePipelineRequest' },
)

export type DeleteImagePipelineRequest = Static<typeof DeleteImagePipelineRequestSchema>

export const DeleteImageRecipeRequestSchema = Type.Object({}, { ref: 'DeleteImageRecipeRequest' })

export type DeleteImageRecipeRequest = Static<typeof DeleteImageRecipeRequestSchema>

export const DeleteImageRequestSchema = Type.Object({}, { ref: 'DeleteImageRequest' })

export type DeleteImageRequest = Static<typeof DeleteImageRequestSchema>

export const DeleteInfrastructureConfigurationRequestSchema = Type.Object(
  {},
  { ref: 'DeleteInfrastructureConfigurationRequest' },
)

export type DeleteInfrastructureConfigurationRequest = Static<
  typeof DeleteInfrastructureConfigurationRequestSchema
>

export const FilterListSchema = Type.Array(FilterSchema, {
  ref: 'FilterList',
  minItems: 1,
  maxItems: 10,
})

export type FilterList = Static<typeof FilterListSchema>

export const GetComponentPolicyRequestSchema = Type.Object({}, { ref: 'GetComponentPolicyRequest' })

export type GetComponentPolicyRequest = Static<typeof GetComponentPolicyRequestSchema>

export const GetComponentRequestSchema = Type.Object({}, { ref: 'GetComponentRequest' })

export type GetComponentRequest = Static<typeof GetComponentRequestSchema>

export const GetContainerRecipePolicyRequestSchema = Type.Object(
  {},
  { ref: 'GetContainerRecipePolicyRequest' },
)

export type GetContainerRecipePolicyRequest = Static<typeof GetContainerRecipePolicyRequestSchema>

export const GetContainerRecipeRequestSchema = Type.Object({}, { ref: 'GetContainerRecipeRequest' })

export type GetContainerRecipeRequest = Static<typeof GetContainerRecipeRequestSchema>

export const GetDistributionConfigurationRequestSchema = Type.Object(
  {},
  { ref: 'GetDistributionConfigurationRequest' },
)

export type GetDistributionConfigurationRequest = Static<
  typeof GetDistributionConfigurationRequestSchema
>

export const GetImagePipelineRequestSchema = Type.Object({}, { ref: 'GetImagePipelineRequest' })

export type GetImagePipelineRequest = Static<typeof GetImagePipelineRequestSchema>

export const GetImagePolicyRequestSchema = Type.Object({}, { ref: 'GetImagePolicyRequest' })

export type GetImagePolicyRequest = Static<typeof GetImagePolicyRequestSchema>

export const GetImageRecipePolicyRequestSchema = Type.Object(
  {},
  { ref: 'GetImageRecipePolicyRequest' },
)

export type GetImageRecipePolicyRequest = Static<typeof GetImageRecipePolicyRequestSchema>

export const GetImageRecipeRequestSchema = Type.Object({}, { ref: 'GetImageRecipeRequest' })

export type GetImageRecipeRequest = Static<typeof GetImageRecipeRequestSchema>

export const ImageVersionArnOrBuildVersionArnSchema = Type.String({
  ref: 'ImageVersionArnOrBuildVersionArn',
  pattern:
    '^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image/[a-z0-9-_]+/(?:(?:([0-9]+|x)\\.([0-9]+|x)\\.([0-9]+|x))|(?:[0-9]+\\.[0-9]+\\.[0-9]+/[0-9]+))$',
})

export type ImageVersionArnOrBuildVersionArn = Static<typeof ImageVersionArnOrBuildVersionArnSchema>

export const GetImageRequestSchema = Type.Object({}, { ref: 'GetImageRequest' })

export type GetImageRequest = Static<typeof GetImageRequestSchema>

export const GetInfrastructureConfigurationRequestSchema = Type.Object(
  {},
  {
    ref: 'GetInfrastructureConfigurationRequest',
    description: 'GetInfrastructureConfiguration request object.',
  },
)

export type GetInfrastructureConfigurationRequest = Static<
  typeof GetInfrastructureConfigurationRequestSchema
>

export const GetWorkflowExecutionRequestSchema = Type.Object(
  {},
  { ref: 'GetWorkflowExecutionRequest' },
)

export type GetWorkflowExecutionRequest = Static<typeof GetWorkflowExecutionRequestSchema>

export const GetWorkflowStepExecutionRequestSchema = Type.Object(
  {},
  { ref: 'GetWorkflowStepExecutionRequest' },
)

export type GetWorkflowStepExecutionRequest = Static<typeof GetWorkflowStepExecutionRequestSchema>

export const ImageScanFindingsFilterListSchema = Type.Array(ImageScanFindingsFilterSchema, {
  ref: 'ImageScanFindingsFilterList',
  minItems: 1,
  maxItems: 1,
})

export type ImageScanFindingsFilterList = Static<typeof ImageScanFindingsFilterListSchema>

export const ImageVersionArnSchema = Type.String({
  ref: 'ImageVersionArn',
  pattern:
    '^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image/[a-z0-9-_]+/[0-9]+\\.[0-9]+\\.[0-9]+$',
})

export type ImageVersionArn = Static<typeof ImageVersionArnSchema>

export const ImportComponentRequestSchema = Type.Object(
  {
    name: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the component.' }),
    ]),
    semanticVersion: Type.Intersect([
      VersionNumberSchema,
      Type.Any({
        description:
          '<p>The semantic version of the component. This version follows the semantic version syntax.</p> <note> <p>The semantic version has four nodes: &lt;major&gt;.&lt;minor&gt;.&lt;patch&gt;/&lt;build&gt;. You can assign values for the first three, and can filter on all of them.</p> <p> <b>Filtering:</b> With semantic versioning, you have the flexibility to use wildcards (x) to specify the most recent versions or nodes when selecting the base image or components for your recipe. When you use a wildcard in any node, all nodes to the right of the first wildcard must also be wildcards.</p> </note>',
      }),
    ]),
    description: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description: 'The description of the component. Describes the contents of the component.',
        }),
      ]),
    ),
    changeDescription: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            'The change description of the component. This description indicates the change that has been made in this version, or what makes this version different from other versions of this component.',
        }),
      ]),
    ),
    type: Type.Intersect([
      ComponentTypeSchema,
      Type.Any({
        description:
          'The type of the component denotes whether the component is used to build the image, or only to test it.',
      }),
    ]),
    format: Type.Intersect([
      ComponentFormatSchema,
      Type.Any({
        description: 'The format of the resource that you want to import as a component.',
      }),
    ]),
    platform: Type.Intersect([
      PlatformSchema,
      Type.Any({ description: 'The platform of the component.' }),
    ]),
    data: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            'The data of the component. Used to specify the data inline. Either <code>data</code> or <code>uri</code> can be used to specify the data within the component.',
        }),
      ]),
    ),
    uri: Type.Optional(
      Type.Intersect([
        UriSchema,
        Type.Any({
          description:
            'The uri of the component. Must be an Amazon S3 URL and the requester must have permission to access the Amazon S3 bucket. If you use Amazon S3, you can specify component content up to your service quota. Either <code>data</code> or <code>uri</code> can be used to specify the data within the component.',
        }),
      ]),
    ),
    kmsKeyId: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description: 'The ID of the KMS key that should be used to encrypt this component.',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([TagMapSchema, Type.Any({ description: 'The tags of the component.' })]),
    ),
    clientToken: Type.Intersect([
      ClientTokenSchema,
      Type.Any({ description: 'The idempotency token of the component.' }),
    ]),
  },
  { ref: 'ImportComponentRequest' },
)

export type ImportComponentRequest = Static<typeof ImportComponentRequestSchema>

export const ImportVmImageRequestSchema = Type.Object(
  {
    name: Type.Intersect([
      NonEmptyStringSchema,
      Type.Any({
        description: 'The name of the base image that is created by the import process.',
      }),
    ]),
    semanticVersion: Type.Intersect([
      VersionNumberSchema,
      Type.Any({
        description:
          '<p>The semantic version to attach to the base image that was created during the import process. This version follows the semantic version syntax.</p> <note> <p>The semantic version has four nodes: &lt;major&gt;.&lt;minor&gt;.&lt;patch&gt;/&lt;build&gt;. You can assign values for the first three, and can filter on all of them.</p> <p> <b>Assignment:</b> For the first three nodes you can assign any positive integer value, including zero, with an upper limit of 2^30-1, or 1073741823 for each node. Image Builder automatically assigns the build number to the fourth node.</p> <p> <b>Patterns:</b> You can use any numeric pattern that adheres to the assignment requirements for the nodes that you can assign. For example, you might choose a software version pattern, such as 1.0.0, or a date, such as 2021.01.01.</p> </note>',
      }),
    ]),
    description: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description: 'The description for the base image that is created by the import process.',
        }),
      ]),
    ),
    platform: Type.Intersect([
      PlatformSchema,
      Type.Any({ description: 'The operating system platform for the imported VM.' }),
    ]),
    osVersion: Type.Optional(
      Type.Intersect([
        OsVersionSchema,
        Type.Any({ description: 'The operating system version for the imported VM.' }),
      ]),
    ),
    vmImportTaskId: Type.Intersect([
      NonEmptyStringSchema,
      Type.Any({
        description:
          'The <code>importTaskId</code> (API) or <code>ImportTaskId</code> (CLI) from the Amazon EC2 VM import process. Image Builder retrieves information from the import process to pull in the AMI that is created from the VM source as the base image for your recipe.',
      }),
    ]),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({ description: 'Tags that are attached to the import resources.' }),
      ]),
    ),
    clientToken: Type.Intersect([
      ClientTokenSchema,
      Type.Any({
        description:
          'Unique, case-sensitive identifier you provide to ensure idempotency of the request. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/Run_Instance_Idempotency.html">Ensuring idempotency</a> in the <i>Amazon EC2 API Reference</i>.',
      }),
    ]),
  },
  { ref: 'ImportVmImageRequest' },
)

export type ImportVmImageRequest = Static<typeof ImportVmImageRequestSchema>

export const RestrictedIntegerSchema = Type.Integer({
  ref: 'RestrictedInteger',
  minimum: 1,
  maximum: 25,
})

export type RestrictedInteger = Static<typeof RestrictedIntegerSchema>

export const ListComponentBuildVersionsRequestSchema = Type.Object(
  {
    componentVersionArn: Type.Intersect([
      ComponentVersionArnSchema,
      Type.Any({
        description:
          'The component version Amazon Resource Name (ARN) whose versions you want to list.',
      }),
    ]),
    maxResults: Type.Optional(
      Type.Intersect([
        RestrictedIntegerSchema,
        Type.Any({ description: 'The maximum items to return in a request.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
        }),
      ]),
    ),
  },
  { ref: 'ListComponentBuildVersionsRequest' },
)

export type ListComponentBuildVersionsRequest = Static<
  typeof ListComponentBuildVersionsRequestSchema
>

export const OwnershipSchema = Type.Union(
  [
    Type.Literal('Self'),
    Type.Literal('Shared'),
    Type.Literal('Amazon'),
    Type.Literal('ThirdParty'),
  ],
  { ref: 'Ownership' },
)

export type Ownership = Static<typeof OwnershipSchema>

export const ListComponentsRequestSchema = Type.Object(
  {
    owner: Type.Optional(
      Type.Intersect([
        OwnershipSchema,
        Type.Any({
          description:
            'Filters results based on the type of owner for the component. By default, this request returns a list of components that your account owns. To see results for other types of owners, you can specify components that Amazon manages, third party components, or components that other accounts have shared with you.',
        }),
      ]),
    ),
    filters: Type.Optional(
      Type.Intersect([
        FilterListSchema,
        Type.Any({
          description:
            '<p>Use the following filters to streamline results:</p> <ul> <li> <p> <code>description</code> </p> </li> <li> <p> <code>name</code> </p> </li> <li> <p> <code>platform</code> </p> </li> <li> <p> <code>supportedOsVersion</code> </p> </li> <li> <p> <code>type</code> </p> </li> <li> <p> <code>version</code> </p> </li> </ul>',
        }),
      ]),
    ),
    byName: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Returns the list of components for the specified name.' }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        RestrictedIntegerSchema,
        Type.Any({ description: 'The maximum items to return in a request.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
        }),
      ]),
    ),
  },
  { ref: 'ListComponentsRequest' },
)

export type ListComponentsRequest = Static<typeof ListComponentsRequestSchema>

export const ListContainerRecipesRequestSchema = Type.Object(
  {
    owner: Type.Optional(
      Type.Intersect([
        OwnershipSchema,
        Type.Any({
          description:
            'Returns container recipes belonging to the specified owner, that have been shared with you. You can omit this field to return container recipes belonging to your account.',
        }),
      ]),
    ),
    filters: Type.Optional(
      Type.Intersect([
        FilterListSchema,
        Type.Any({
          description:
            '<p>Use the following filters to streamline results:</p> <ul> <li> <p> <code>containerType</code> </p> </li> <li> <p> <code>name</code> </p> </li> <li> <p> <code>parentImage</code> </p> </li> <li> <p> <code>platform</code> </p> </li> </ul>',
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        RestrictedIntegerSchema,
        Type.Any({ description: 'The maximum items to return in a request.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
        }),
      ]),
    ),
  },
  { ref: 'ListContainerRecipesRequest' },
)

export type ListContainerRecipesRequest = Static<typeof ListContainerRecipesRequestSchema>

export const ListDistributionConfigurationsRequestSchema = Type.Object(
  {
    filters: Type.Optional(
      Type.Intersect([
        FilterListSchema,
        Type.Any({ description: 'You can filter on <code>name</code> to streamline results.' }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        RestrictedIntegerSchema,
        Type.Any({ description: 'The maximum items to return in a request.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
        }),
      ]),
    ),
  },
  { ref: 'ListDistributionConfigurationsRequest' },
)

export type ListDistributionConfigurationsRequest = Static<
  typeof ListDistributionConfigurationsRequestSchema
>

export const ListImageBuildVersionsRequestSchema = Type.Object(
  {
    imageVersionArn: Type.Intersect([
      ImageVersionArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the image whose build versions you want to retrieve.',
      }),
    ]),
    filters: Type.Optional(
      Type.Intersect([
        FilterListSchema,
        Type.Any({
          description:
            '<p>Use the following filters to streamline results:</p> <ul> <li> <p> <code>name</code> </p> </li> <li> <p> <code>osVersion</code> </p> </li> <li> <p> <code>platform</code> </p> </li> <li> <p> <code>type</code> </p> </li> <li> <p> <code>version</code> </p> </li> </ul>',
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        RestrictedIntegerSchema,
        Type.Any({ description: 'The maximum items to return in a request.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
        }),
      ]),
    ),
  },
  { ref: 'ListImageBuildVersionsRequest' },
)

export type ListImageBuildVersionsRequest = Static<typeof ListImageBuildVersionsRequestSchema>

export const ListImagePackagesRequestSchema = Type.Object(
  {
    imageBuildVersionArn: Type.Intersect([
      ImageBuildVersionArnSchema,
      Type.Any({
        description:
          'Filter results for the ListImagePackages request by the Image Build Version ARN',
      }),
    ]),
    maxResults: Type.Optional(
      Type.Intersect([
        RestrictedIntegerSchema,
        Type.Any({ description: 'The maximum items to return in a request.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
        }),
      ]),
    ),
  },
  { ref: 'ListImagePackagesRequest' },
)

export type ListImagePackagesRequest = Static<typeof ListImagePackagesRequestSchema>

export const ListImagePipelineImagesRequestSchema = Type.Object(
  {
    imagePipelineArn: Type.Intersect([
      ImagePipelineArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the image pipeline whose images you want to view.',
      }),
    ]),
    filters: Type.Optional(
      Type.Intersect([
        FilterListSchema,
        Type.Any({
          description:
            '<p>Use the following filters to streamline results:</p> <ul> <li> <p> <code>name</code> </p> </li> <li> <p> <code>version</code> </p> </li> </ul>',
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        RestrictedIntegerSchema,
        Type.Any({ description: 'The maximum items to return in a request.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
        }),
      ]),
    ),
  },
  { ref: 'ListImagePipelineImagesRequest' },
)

export type ListImagePipelineImagesRequest = Static<typeof ListImagePipelineImagesRequestSchema>

export const ListImagePipelinesRequestSchema = Type.Object(
  {
    filters: Type.Optional(
      Type.Intersect([
        FilterListSchema,
        Type.Any({
          description:
            '<p>Use the following filters to streamline results:</p> <ul> <li> <p> <code>description</code> </p> </li> <li> <p> <code>distributionConfigurationArn</code> </p> </li> <li> <p> <code>imageRecipeArn</code> </p> </li> <li> <p> <code>infrastructureConfigurationArn</code> </p> </li> <li> <p> <code>name</code> </p> </li> <li> <p> <code>status</code> </p> </li> </ul>',
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        RestrictedIntegerSchema,
        Type.Any({ description: 'The maximum items to return in a request.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
        }),
      ]),
    ),
  },
  { ref: 'ListImagePipelinesRequest' },
)

export type ListImagePipelinesRequest = Static<typeof ListImagePipelinesRequestSchema>

export const ListImageRecipesRequestSchema = Type.Object(
  {
    owner: Type.Optional(
      Type.Intersect([
        OwnershipSchema,
        Type.Any({
          description:
            'The owner defines which image recipes you want to list. By default, this request will only show image recipes owned by your account. You can use this field to specify if you want to view image recipes owned by yourself, by Amazon, or those image recipes that have been shared with you by other customers.',
        }),
      ]),
    ),
    filters: Type.Optional(
      Type.Intersect([
        FilterListSchema,
        Type.Any({
          description:
            '<p>Use the following filters to streamline results:</p> <ul> <li> <p> <code>name</code> </p> </li> <li> <p> <code>parentImage</code> </p> </li> <li> <p> <code>platform</code> </p> </li> </ul>',
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        RestrictedIntegerSchema,
        Type.Any({ description: 'The maximum items to return in a request.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
        }),
      ]),
    ),
  },
  { ref: 'ListImageRecipesRequest' },
)

export type ListImageRecipesRequest = Static<typeof ListImageRecipesRequestSchema>

export const ListImageScanFindingAggregationsRequestSchema = Type.Object(
  {
    filter: Type.Optional(FilterSchema),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
        }),
      ]),
    ),
  },
  { ref: 'ListImageScanFindingAggregationsRequest' },
)

export type ListImageScanFindingAggregationsRequest = Static<
  typeof ListImageScanFindingAggregationsRequestSchema
>

export const ListImageScanFindingsRequestSchema = Type.Object(
  {
    filters: Type.Optional(
      Type.Intersect([
        ImageScanFindingsFilterListSchema,
        Type.Any({
          description:
            "<p>An array of name value pairs that you can use to filter your results. You can use the following filters to streamline results:</p> <ul> <li> <p> <code>imageBuildVersionArn</code> </p> </li> <li> <p> <code>imagePipelineArn</code> </p> </li> <li> <p> <code>vulnerabilityId</code> </p> </li> <li> <p> <code>severity</code> </p> </li> </ul> <p>If you don't request a filter, then all findings in your account are listed.</p>",
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        RestrictedIntegerSchema,
        Type.Any({ description: 'The maximum items to return in a request.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
        }),
      ]),
    ),
  },
  { ref: 'ListImageScanFindingsRequest' },
)

export type ListImageScanFindingsRequest = Static<typeof ListImageScanFindingsRequestSchema>

export const ListImagesRequestSchema = Type.Object(
  {
    owner: Type.Optional(
      Type.Intersect([
        OwnershipSchema,
        Type.Any({
          description:
            'The owner defines which images you want to list. By default, this request will only show images owned by your account. You can use this field to specify if you want to view images owned by yourself, by Amazon, or those images that have been shared with you by other customers.',
        }),
      ]),
    ),
    filters: Type.Optional(
      Type.Intersect([
        FilterListSchema,
        Type.Any({
          description:
            '<p>Use the following filters to streamline results:</p> <ul> <li> <p> <code>name</code> </p> </li> <li> <p> <code>osVersion</code> </p> </li> <li> <p> <code>platform</code> </p> </li> <li> <p> <code>type</code> </p> </li> <li> <p> <code>version</code> </p> </li> </ul>',
        }),
      ]),
    ),
    byName: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Requests a list of images with a specific recipe name.' }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        RestrictedIntegerSchema,
        Type.Any({ description: 'The maximum items to return in a request.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
        }),
      ]),
    ),
    includeDeprecated: Type.Optional(
      Type.Intersect([
        NullableBooleanSchema,
        Type.Any({ description: 'Includes deprecated images in the response list.' }),
      ]),
    ),
  },
  { ref: 'ListImagesRequest' },
)

export type ListImagesRequest = Static<typeof ListImagesRequestSchema>

export const ListInfrastructureConfigurationsRequestSchema = Type.Object(
  {
    filters: Type.Optional(
      Type.Intersect([
        FilterListSchema,
        Type.Any({ description: 'You can filter on <code>name</code> to streamline results.' }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        RestrictedIntegerSchema,
        Type.Any({ description: 'The maximum items to return in a request.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
        }),
      ]),
    ),
  },
  { ref: 'ListInfrastructureConfigurationsRequest' },
)

export type ListInfrastructureConfigurationsRequest = Static<
  typeof ListInfrastructureConfigurationsRequestSchema
>

export const ListTagsForResourceRequestSchema = Type.Object(
  {},
  { ref: 'ListTagsForResourceRequest' },
)

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const ListWorkflowExecutionsRequestSchema = Type.Object(
  {
    maxResults: Type.Optional(
      Type.Intersect([
        RestrictedIntegerSchema,
        Type.Any({ description: 'The maximum items to return in a request.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
        }),
      ]),
    ),
    imageBuildVersionArn: Type.Intersect([
      ImageBuildVersionArnSchema,
      Type.Any({
        description:
          'List all workflow runtime instances for the specified image build version resource ARN.',
      }),
    ]),
  },
  { ref: 'ListWorkflowExecutionsRequest' },
)

export type ListWorkflowExecutionsRequest = Static<typeof ListWorkflowExecutionsRequestSchema>

export const ListWorkflowStepExecutionsRequestSchema = Type.Object(
  {
    maxResults: Type.Optional(
      Type.Intersect([
        RestrictedIntegerSchema,
        Type.Any({ description: 'The maximum items to return in a request.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
        }),
      ]),
    ),
    workflowExecutionId: Type.Intersect([
      WorkflowExecutionIdSchema,
      Type.Any({
        description:
          'The unique identifier that Image Builder assigned to keep track of runtime details when it ran the workflow.',
      }),
    ]),
  },
  { ref: 'ListWorkflowStepExecutionsRequest' },
)

export type ListWorkflowStepExecutionsRequest = Static<
  typeof ListWorkflowStepExecutionsRequestSchema
>

export const PutComponentPolicyRequestSchema = Type.Object(
  {
    componentArn: Type.Intersect([
      ComponentBuildVersionArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the component that this policy should be applied to.',
      }),
    ]),
    policy: Type.Intersect([
      ResourcePolicyDocumentSchema,
      Type.Any({ description: 'The policy to apply.' }),
    ]),
  },
  { ref: 'PutComponentPolicyRequest' },
)

export type PutComponentPolicyRequest = Static<typeof PutComponentPolicyRequestSchema>

export const PutContainerRecipePolicyRequestSchema = Type.Object(
  {
    containerRecipeArn: Type.Intersect([
      ContainerRecipeArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the container recipe that this policy should be applied to.',
      }),
    ]),
    policy: Type.Intersect([
      ResourcePolicyDocumentSchema,
      Type.Any({ description: 'The policy to apply to the container recipe.' }),
    ]),
  },
  { ref: 'PutContainerRecipePolicyRequest' },
)

export type PutContainerRecipePolicyRequest = Static<typeof PutContainerRecipePolicyRequestSchema>

export const PutImagePolicyRequestSchema = Type.Object(
  {
    imageArn: Type.Intersect([
      ImageBuildVersionArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the image that this policy should be applied to.',
      }),
    ]),
    policy: Type.Intersect([
      ResourcePolicyDocumentSchema,
      Type.Any({ description: 'The policy to apply.' }),
    ]),
  },
  { ref: 'PutImagePolicyRequest' },
)

export type PutImagePolicyRequest = Static<typeof PutImagePolicyRequestSchema>

export const PutImageRecipePolicyRequestSchema = Type.Object(
  {
    imageRecipeArn: Type.Intersect([
      ImageRecipeArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the image recipe that this policy should be applied to.',
      }),
    ]),
    policy: Type.Intersect([
      ResourcePolicyDocumentSchema,
      Type.Any({ description: 'The policy to apply.' }),
    ]),
  },
  { ref: 'PutImageRecipePolicyRequest' },
)

export type PutImageRecipePolicyRequest = Static<typeof PutImageRecipePolicyRequestSchema>

export const StartImagePipelineExecutionRequestSchema = Type.Object(
  {
    imagePipelineArn: Type.Intersect([
      ImagePipelineArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the image pipeline that you want to manually invoke.',
      }),
    ]),
    clientToken: Type.Intersect([
      ClientTokenSchema,
      Type.Any({ description: 'The idempotency token used to make this request idempotent.' }),
    ]),
  },
  { ref: 'StartImagePipelineExecutionRequest' },
)

export type StartImagePipelineExecutionRequest = Static<
  typeof StartImagePipelineExecutionRequestSchema
>

export const TagKeyListSchema = Type.Array(TagKeySchema, {
  ref: 'TagKeyList',
  minItems: 1,
  maxItems: 50,
})

export type TagKeyList = Static<typeof TagKeyListSchema>

export const TagResourceRequestSchema = Type.Object(
  {
    tags: Type.Intersect([
      TagMapSchema,
      Type.Any({ description: 'The tags to apply to the resource.' }),
    ]),
  },
  { ref: 'TagResourceRequest' },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = Type.Object({}, { ref: 'UntagResourceRequest' })

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UpdateDistributionConfigurationRequestSchema = Type.Object(
  {
    distributionConfigurationArn: Type.Intersect([
      DistributionConfigurationArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the distribution configuration that you want to update.',
      }),
    ]),
    description: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The description of the distribution configuration.' }),
      ]),
    ),
    distributions: Type.Intersect([
      DistributionListSchema,
      Type.Any({ description: 'The distributions of the distribution configuration.' }),
    ]),
    clientToken: Type.Intersect([
      ClientTokenSchema,
      Type.Any({ description: 'The idempotency token of the distribution configuration.' }),
    ]),
  },
  { ref: 'UpdateDistributionConfigurationRequest' },
)

export type UpdateDistributionConfigurationRequest = Static<
  typeof UpdateDistributionConfigurationRequestSchema
>

export const UpdateImagePipelineRequestSchema = Type.Object(
  {
    imagePipelineArn: Type.Intersect([
      ImagePipelineArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the image pipeline that you want to update.',
      }),
    ]),
    description: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The description of the image pipeline.' }),
      ]),
    ),
    imageRecipeArn: Type.Optional(
      Type.Intersect([
        ImageRecipeArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the image recipe that will be used to configure images updated by this image pipeline.',
        }),
      ]),
    ),
    containerRecipeArn: Type.Optional(
      Type.Intersect([
        ContainerRecipeArnSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the container pipeline to update.',
        }),
      ]),
    ),
    infrastructureConfigurationArn: Type.Intersect([
      InfrastructureConfigurationArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the infrastructure configuration that Image Builder uses to build images that this image pipeline has updated.',
      }),
    ]),
    distributionConfigurationArn: Type.Optional(
      Type.Intersect([
        DistributionConfigurationArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the distribution configuration that Image Builder uses to configure and distribute images that this image pipeline has updated.',
        }),
      ]),
    ),
    imageTestsConfiguration: Type.Optional(
      Type.Intersect([
        ImageTestsConfigurationSchema,
        Type.Any({ description: 'The image test configuration of the image pipeline.' }),
      ]),
    ),
    enhancedImageMetadataEnabled: Type.Optional(
      Type.Intersect([
        NullableBooleanSchema,
        Type.Any({
          description:
            'Collects additional information about the image being created, including the operating system (OS) version and package list. This information is used to enhance the overall experience of using EC2 Image Builder. Enabled by default.',
        }),
      ]),
    ),
    schedule: Type.Optional(
      Type.Intersect([
        ScheduleSchema,
        Type.Any({ description: 'The schedule of the image pipeline.' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        PipelineStatusSchema,
        Type.Any({ description: 'The status of the image pipeline.' }),
      ]),
    ),
    clientToken: Type.Intersect([
      ClientTokenSchema,
      Type.Any({ description: 'The idempotency token used to make this request idempotent.' }),
    ]),
    imageScanningConfiguration: Type.Optional(
      Type.Intersect([
        ImageScanningConfigurationSchema,
        Type.Any({ description: 'Contains settings for vulnerability scans.' }),
      ]),
    ),
  },
  { ref: 'UpdateImagePipelineRequest' },
)

export type UpdateImagePipelineRequest = Static<typeof UpdateImagePipelineRequestSchema>

export const UpdateInfrastructureConfigurationRequestSchema = Type.Object(
  {
    infrastructureConfigurationArn: Type.Intersect([
      InfrastructureConfigurationArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the infrastructure configuration that you want to update.',
      }),
    ]),
    description: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The description of the infrastructure configuration.' }),
      ]),
    ),
    instanceTypes: Type.Optional(
      Type.Intersect([
        InstanceTypeListSchema,
        Type.Any({
          description:
            'The instance types of the infrastructure configuration. You can specify one or more instance types to use for this build. The service will pick one of these instance types based on availability.',
        }),
      ]),
    ),
    instanceProfileName: Type.Intersect([
      InstanceProfileNameTypeSchema,
      Type.Any({
        description:
          'The instance profile to associate with the instance used to customize your Amazon EC2 AMI.',
      }),
    ]),
    securityGroupIds: Type.Optional(
      Type.Intersect([
        SecurityGroupIdsSchema,
        Type.Any({
          description:
            'The security group IDs to associate with the instance used to customize your Amazon EC2 AMI.',
        }),
      ]),
    ),
    subnetId: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            'The subnet ID to place the instance used to customize your Amazon EC2 AMI in.',
        }),
      ]),
    ),
    logging: Type.Optional(
      Type.Intersect([
        LoggingSchema,
        Type.Any({ description: 'The logging configuration of the infrastructure configuration.' }),
      ]),
    ),
    keyPair: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            'The key pair of the infrastructure configuration. You can use this to log on to and debug the instance used to create your image.',
        }),
      ]),
    ),
    terminateInstanceOnFailure: Type.Optional(
      Type.Intersect([
        NullableBooleanSchema,
        Type.Any({
          description:
            'The terminate instance on failure setting of the infrastructure configuration. Set to false if you want Image Builder to retain the instance used to configure your AMI if the build or test phase of your workflow fails.',
        }),
      ]),
    ),
    snsTopicArn: Type.Optional(
      Type.Intersect([
        SnsTopicArnSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) for the SNS topic to which we send image build event notifications.</p> <note> <p>EC2 Image Builder is unable to send notifications to SNS topics that are encrypted using keys from other accounts. The key that is used to encrypt the SNS topic must reside in the account that the Image Builder service runs under.</p> </note>',
        }),
      ]),
    ),
    clientToken: Type.Intersect([
      ClientTokenSchema,
      Type.Any({ description: 'The idempotency token used to make this request idempotent.' }),
    ]),
    resourceTags: Type.Optional(
      Type.Intersect([
        ResourceTagMapSchema,
        Type.Any({ description: 'The tags attached to the resource created by Image Builder.' }),
      ]),
    ),
    instanceMetadataOptions: Type.Optional(
      Type.Intersect([
        InstanceMetadataOptionsSchema,
        Type.Any({
          description:
            '<p>The instance metadata options that you can set for the HTTP requests that pipeline builds use to launch EC2 build and test instances. For more information about instance metadata options, see one of the following links:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/configuring-instance-metadata-options.html">Configure the instance metadata options</a> in the <i> <i>Amazon EC2 User Guide</i> </i> for Linux instances.</p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/configuring-instance-metadata-options.html">Configure the instance metadata options</a> in the <i> <i>Amazon EC2 Windows Guide</i> </i> for Windows instances.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'UpdateInfrastructureConfigurationRequest' },
)

export type UpdateInfrastructureConfigurationRequest = Static<
  typeof UpdateInfrastructureConfigurationRequestSchema
>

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
