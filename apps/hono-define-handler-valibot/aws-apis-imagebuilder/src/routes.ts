import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const NonEmptyStringSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))

export type NonEmptyString = v.InferOutput<typeof NonEmptyStringSchema>

export const ClientTokenSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(36))

export type ClientToken = v.InferOutput<typeof ClientTokenSchema>

export const ImageBuildVersionArnSchema = v.pipe(
  v.string(),
  v.regex(
    /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+\/[0-9]+$/,
  ),
)

export type ImageBuildVersionArn = v.InferOutput<typeof ImageBuildVersionArnSchema>

export const CancelImageCreationResponseSchema = v.partial(
  v.object({
    requestId: v.intersect([
      NonEmptyStringSchema,
      v.pipe(v.any(), v.description('The request ID that uniquely identifies this request.')),
    ]),
    clientToken: v.intersect([
      ClientTokenSchema,
      v.pipe(v.any(), v.description('The idempotency token that was used for this request.')),
    ]),
    imageBuildVersionArn: v.intersect([
      ImageBuildVersionArnSchema,
      v.pipe(v.any(), v.description('The ARN of the image whose creation this request canceled.')),
    ]),
  }),
)

export type CancelImageCreationResponse = v.InferOutput<typeof CancelImageCreationResponseSchema>

export const ServiceExceptionSchema = v.any()

export type ServiceException = v.InferOutput<typeof ServiceExceptionSchema>

export const ClientExceptionSchema = v.any()

export type ClientException = v.InferOutput<typeof ClientExceptionSchema>

export const ServiceUnavailableExceptionSchema = v.any()

export type ServiceUnavailableException = v.InferOutput<typeof ServiceUnavailableExceptionSchema>

export const InvalidRequestExceptionSchema = v.any()

export type InvalidRequestException = v.InferOutput<typeof InvalidRequestExceptionSchema>

export const IdempotentParameterMismatchExceptionSchema = v.any()

export type IdempotentParameterMismatchException = v.InferOutput<
  typeof IdempotentParameterMismatchExceptionSchema
>

export const ForbiddenExceptionSchema = v.any()

export type ForbiddenException = v.InferOutput<typeof ForbiddenExceptionSchema>

export const CallRateLimitExceededExceptionSchema = v.any()

export type CallRateLimitExceededException = v.InferOutput<
  typeof CallRateLimitExceededExceptionSchema
>

export const ResourceInUseExceptionSchema = v.any()

export type ResourceInUseException = v.InferOutput<typeof ResourceInUseExceptionSchema>

export const ComponentBuildVersionArnSchema = v.pipe(
  v.string(),
  v.regex(
    /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):component\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+\/[0-9]+$/,
  ),
)

export type ComponentBuildVersionArn = v.InferOutput<typeof ComponentBuildVersionArnSchema>

export const CreateComponentResponseSchema = v.partial(
  v.object({
    requestId: v.intersect([
      NonEmptyStringSchema,
      v.pipe(v.any(), v.description('The request ID that uniquely identifies this request.')),
    ]),
    clientToken: v.intersect([
      ClientTokenSchema,
      v.pipe(v.any(), v.description('The idempotency token used to make this request idempotent.')),
    ]),
    componentBuildVersionArn: v.intersect([
      ComponentBuildVersionArnSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the component that this request created.'),
      ),
    ]),
  }),
)

export type CreateComponentResponse = v.InferOutput<typeof CreateComponentResponseSchema>

export const OsVersionSchema = v.pipe(v.string(), v.minCodePoints(1))

export type OsVersion = v.InferOutput<typeof OsVersionSchema>

export const TagValueSchema = v.pipe(v.string(), v.maxCodePoints(256))

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const InvalidVersionNumberExceptionSchema = v.any()

export type InvalidVersionNumberException = v.InferOutput<
  typeof InvalidVersionNumberExceptionSchema
>

export const InvalidParameterCombinationExceptionSchema = v.any()

export type InvalidParameterCombinationException = v.InferOutput<
  typeof InvalidParameterCombinationExceptionSchema
>

export const ServiceQuotaExceededExceptionSchema = v.any()

export type ServiceQuotaExceededException = v.InferOutput<
  typeof ServiceQuotaExceededExceptionSchema
>

export const ContainerRecipeArnSchema = v.pipe(
  v.string(),
  v.regex(
    /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):container-recipe\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+$/,
  ),
)

export type ContainerRecipeArn = v.InferOutput<typeof ContainerRecipeArnSchema>

export const CreateContainerRecipeResponseSchema = v.partial(
  v.object({
    requestId: v.intersect([
      NonEmptyStringSchema,
      v.pipe(v.any(), v.description('The request ID that uniquely identifies this request.')),
    ]),
    clientToken: v.intersect([
      ClientTokenSchema,
      v.pipe(v.any(), v.description('The client token used to make this request idempotent.')),
    ]),
    containerRecipeArn: v.intersect([
      ContainerRecipeArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'Returns the Amazon Resource Name (ARN) of the container recipe that the request created.',
        ),
      ),
    ]),
  }),
)

export type CreateContainerRecipeResponse = v.InferOutput<
  typeof CreateContainerRecipeResponseSchema
>

export const ComponentVersionArnOrBuildVersionArnSchema = v.pipe(
  v.string(),
  v.regex(
    /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):component\/[a-z0-9-_]+\/(?:(?:([0-9]+|x)\.([0-9]+|x)\.([0-9]+|x))|(?:[0-9]+\.[0-9]+\.[0-9]+\/[0-9]+))$/,
  ),
)

export type ComponentVersionArnOrBuildVersionArn = v.InferOutput<
  typeof ComponentVersionArnOrBuildVersionArnSchema
>

export const ComponentParameterNameSchema = v.pipe(
  v.string(),
  v.regex(/[^\x00]+/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type ComponentParameterName = v.InferOutput<typeof ComponentParameterNameSchema>

export const ComponentParameterValueSchema = v.pipe(
  v.string(),
  v.regex(/[^\x00]*/),
  v.minCodePoints(0),
)

export type ComponentParameterValue = v.InferOutput<typeof ComponentParameterValueSchema>

export const ComponentParameterValueListSchema = v.array(ComponentParameterValueSchema)

export type ComponentParameterValueList = v.InferOutput<typeof ComponentParameterValueListSchema>

export const ComponentParameterSchema = v.pipe(
  v.object({
    name: v.intersect([
      ComponentParameterNameSchema,
      v.pipe(v.any(), v.description('The name of the component parameter to set.')),
    ]),
    value: v.intersect([
      ComponentParameterValueListSchema,
      v.pipe(v.any(), v.description('Sets the value for the named component parameter.')),
    ]),
  }),
  v.description('Contains a key/value pair that sets the named component parameter.'),
)

export type ComponentParameter = v.InferOutput<typeof ComponentParameterSchema>

export const ComponentParameterListSchema = v.pipe(
  v.array(ComponentParameterSchema),
  v.minLength(1),
)

export type ComponentParameterList = v.InferOutput<typeof ComponentParameterListSchema>

export const ComponentConfigurationSchema = v.pipe(
  v.object({
    componentArn: v.intersect([
      ComponentVersionArnOrBuildVersionArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the component.')),
    ]),
    parameters: v.optional(
      v.intersect([
        ComponentParameterListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A group of parameter settings that Image Builder uses to configure the component for a specific recipe.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Configuration details of the component.'),
)

export type ComponentConfiguration = v.InferOutput<typeof ComponentConfigurationSchema>

export const NullableBooleanSchema = v.boolean()

export type NullableBoolean = v.InferOutput<typeof NullableBooleanSchema>

export const EbsIopsIntegerSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(100),
  v.maxValue(64000),
)

export type EbsIopsInteger = v.InferOutput<typeof EbsIopsIntegerSchema>

export const EbsVolumeSizeIntegerSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(16000),
)

export type EbsVolumeSizeInteger = v.InferOutput<typeof EbsVolumeSizeIntegerSchema>

export const EbsVolumeTypeSchema = v.picklist([
  'standard',
  'io1',
  'io2',
  'gp2',
  'gp3',
  'sc1',
  'st1',
])

export type EbsVolumeType = v.InferOutput<typeof EbsVolumeTypeSchema>

export const EbsVolumeThroughputSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(125),
  v.maxValue(1000),
)

export type EbsVolumeThroughput = v.InferOutput<typeof EbsVolumeThroughputSchema>

export const EbsInstanceBlockDeviceSpecificationSchema = v.pipe(
  v.partial(
    v.object({
      encrypted: v.intersect([
        NullableBooleanSchema,
        v.pipe(v.any(), v.description('Use to configure device encryption.')),
      ]),
      deleteOnTermination: v.intersect([
        NullableBooleanSchema,
        v.pipe(
          v.any(),
          v.description('Use to configure delete on termination of the associated device.'),
        ),
      ]),
      iops: v.intersect([
        EbsIopsIntegerSchema,
        v.pipe(v.any(), v.description('Use to configure device IOPS.')),
      ]),
      kmsKeyId: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description('Use to configure the KMS key to use when encrypting the device.'),
        ),
      ]),
      snapshotId: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The snapshot that defines the device contents.')),
      ]),
      volumeSize: v.intersect([
        EbsVolumeSizeIntegerSchema,
        v.pipe(v.any(), v.description("Use to override the device's volume size.")),
      ]),
      volumeType: v.intersect([
        EbsVolumeTypeSchema,
        v.pipe(v.any(), v.description("Use to override the device's volume type.")),
      ]),
      throughput: v.intersect([
        EbsVolumeThroughputSchema,
        v.pipe(
          v.any(),
          v.description(
            ' <b>For GP3 volumes only</b> – The throughput in MiB/s that the volume supports.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Amazon EBS-specific block device mapping specifications.'),
)

export type EbsInstanceBlockDeviceSpecification = v.InferOutput<
  typeof EbsInstanceBlockDeviceSpecificationSchema
>

export const EmptyStringSchema = v.pipe(v.string(), v.codePoints(0))

export type EmptyString = v.InferOutput<typeof EmptyStringSchema>

export const InstanceBlockDeviceMappingSchema = v.pipe(
  v.partial(
    v.object({
      deviceName: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The device to which these mappings apply.')),
      ]),
      ebs: v.intersect([
        EbsInstanceBlockDeviceSpecificationSchema,
        v.pipe(
          v.any(),
          v.description('Use to manage Amazon EBS-specific configuration for this mapping.'),
        ),
      ]),
      virtualName: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('Use to manage instance ephemeral devices.')),
      ]),
      noDevice: v.intersect([
        EmptyStringSchema,
        v.pipe(v.any(), v.description('Use to remove a mapping from the base image.')),
      ]),
    }),
  ),
  v.description('Defines block device mappings for the instance used to configure your image.'),
)

export type InstanceBlockDeviceMapping = v.InferOutput<typeof InstanceBlockDeviceMappingSchema>

export const InstanceBlockDeviceMappingsSchema = v.array(InstanceBlockDeviceMappingSchema)

export type InstanceBlockDeviceMappings = v.InferOutput<typeof InstanceBlockDeviceMappingsSchema>

export const ContainerRepositoryServiceSchema = v.literal('ECR')

export type ContainerRepositoryService = v.InferOutput<typeof ContainerRepositoryServiceSchema>

export const ResourceAlreadyExistsExceptionSchema = v.any()

export type ResourceAlreadyExistsException = v.InferOutput<
  typeof ResourceAlreadyExistsExceptionSchema
>

export const DistributionConfigurationArnSchema = v.pipe(
  v.string(),
  v.regex(
    /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):distribution-configuration\/[a-z0-9-_]+$/,
  ),
)

export type DistributionConfigurationArn = v.InferOutput<typeof DistributionConfigurationArnSchema>

export const CreateDistributionConfigurationResponseSchema = v.partial(
  v.object({
    requestId: v.intersect([
      NonEmptyStringSchema,
      v.pipe(v.any(), v.description('The request ID that uniquely identifies this request.')),
    ]),
    clientToken: v.intersect([
      ClientTokenSchema,
      v.pipe(v.any(), v.description('The idempotency token used to make this request idempotent.')),
    ]),
    distributionConfigurationArn: v.intersect([
      DistributionConfigurationArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the distribution configuration that was created by this request.',
        ),
      ),
    ]),
  }),
)

export type CreateDistributionConfigurationResponse = v.InferOutput<
  typeof CreateDistributionConfigurationResponseSchema
>

export const AmiNameStringSchema = v.pipe(
  v.string(),
  v.regex(/^[-_A-Za-z0-9{][-_A-Za-z0-9\s:{}\.]+[-_A-Za-z0-9}]$/),
  v.minCodePoints(1),
  v.maxCodePoints(127),
)

export type AmiNameString = v.InferOutput<typeof AmiNameStringSchema>

export const AccountIdSchema = v.pipe(v.string(), v.regex(/^[0-9]{12}$/))

export type AccountId = v.InferOutput<typeof AccountIdSchema>

export const AccountListSchema = v.pipe(v.array(AccountIdSchema), v.minLength(1), v.maxLength(1536))

export type AccountList = v.InferOutput<typeof AccountListSchema>

export const TagMapSchema = v.record(v.string(), TagValueSchema)

export type TagMap = v.InferOutput<typeof TagMapSchema>

export const StringListSchema = v.array(NonEmptyStringSchema)

export type StringList = v.InferOutput<typeof StringListSchema>

export const OrganizationArnSchema = v.pipe(
  v.string(),
  v.regex(/^arn:aws[^:]*:organizations::[0-9]{12}:organization\/o-[a-z0-9]{10,32}$/),
)

export type OrganizationArn = v.InferOutput<typeof OrganizationArnSchema>

export const OrganizationArnListSchema = v.pipe(
  v.array(OrganizationArnSchema),
  v.minLength(1),
  v.maxLength(25),
)

export type OrganizationArnList = v.InferOutput<typeof OrganizationArnListSchema>

export const OrganizationalUnitArnSchema = v.pipe(
  v.string(),
  v.regex(
    /^arn:aws[^:]*:organizations::[0-9]{12}:ou\/o-[a-z0-9]{10,32}\/ou-[0-9a-z]{4,32}-[0-9a-z]{8,32}/,
  ),
)

export type OrganizationalUnitArn = v.InferOutput<typeof OrganizationalUnitArnSchema>

export const OrganizationalUnitArnListSchema = v.pipe(
  v.array(OrganizationalUnitArnSchema),
  v.minLength(1),
  v.maxLength(25),
)

export type OrganizationalUnitArnList = v.InferOutput<typeof OrganizationalUnitArnListSchema>

export const LaunchPermissionConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      userIds: v.intersect([
        AccountListSchema,
        v.pipe(v.any(), v.description('The Amazon Web Services account ID.')),
      ]),
      userGroups: v.intersect([
        StringListSchema,
        v.pipe(v.any(), v.description('The name of the group.')),
      ]),
      organizationArns: v.intersect([
        OrganizationArnListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN for an Amazon Web Services Organization that you want to share your AMI with. For more information, see <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_introduction.html">What is Organizations?</a>.',
          ),
        ),
      ]),
      organizationalUnitArns: v.intersect([
        OrganizationalUnitArnListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN for an Organizations organizational unit (OU) that you want to share your AMI with. For more information about key concepts for Organizations, see <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_getting-started_concepts.html">Organizations terminology and concepts</a>.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Describes the configuration for a launch permission. The launch permission modification request is sent to the <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_ModifyImageAttribute.html">Amazon EC2 ModifyImageAttribute</a> API on behalf of the user for each Region they have selected to distribute the AMI. To make an AMI public, set the launch permission authorized accounts to <code>all</code>. See the examples for making an AMI public at <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_ModifyImageAttribute.html">Amazon EC2 ModifyImageAttribute</a>.',
  ),
)

export type LaunchPermissionConfiguration = v.InferOutput<
  typeof LaunchPermissionConfigurationSchema
>

export const AmiDistributionConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([
        AmiNameStringSchema,
        v.pipe(v.any(), v.description('The name of the output AMI.')),
      ]),
      description: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The description of the AMI distribution configuration. Minimum and maximum length are in characters.',
          ),
        ),
      ]),
      targetAccountIds: v.intersect([
        AccountListSchema,
        v.pipe(
          v.any(),
          v.description('The ID of an account to which you want to distribute an image.'),
        ),
      ]),
      amiTags: v.intersect([
        TagMapSchema,
        v.pipe(v.any(), v.description('The tags to apply to AMIs distributed to this Region.')),
      ]),
      kmsKeyId: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description('The KMS key identifier used to encrypt the distributed image.'),
        ),
      ]),
      launchPermission: v.intersect([
        LaunchPermissionConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Launch permissions can be used to configure which Amazon Web Services accounts can use the AMI to launch instances.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Define and configure the output AMIs of the pipeline.'),
)

export type AmiDistributionConfiguration = v.InferOutput<typeof AmiDistributionConfigurationSchema>

export const TargetContainerRepositorySchema = v.pipe(
  v.object({
    service: v.intersect([
      ContainerRepositoryServiceSchema,
      v.pipe(v.any(), v.description('Specifies the service in which this image was registered.')),
    ]),
    repositoryName: v.intersect([
      NonEmptyStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the container repository where the output container image is stored. This name is prefixed by the repository location.',
        ),
      ),
    ]),
  }),
  v.description('The container repository where the output container image is stored.'),
)

export type TargetContainerRepository = v.InferOutput<typeof TargetContainerRepositorySchema>

export const ContainerDistributionConfigurationSchema = v.pipe(
  v.object({
    description: v.optional(
      v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description('The description of the container distribution configuration.'),
        ),
      ]),
    ),
    containerTags: v.optional(
      v.intersect([
        StringListSchema,
        v.pipe(
          v.any(),
          v.description('Tags that are attached to the container distribution configuration.'),
        ),
      ]),
    ),
    targetRepository: v.intersect([
      TargetContainerRepositorySchema,
      v.pipe(
        v.any(),
        v.description('The destination repository for the container distribution configuration.'),
      ),
    ]),
  }),
  v.description(
    'Container distribution settings for encryption, licensing, and sharing in a specific Region.',
  ),
)

export type ContainerDistributionConfiguration = v.InferOutput<
  typeof ContainerDistributionConfigurationSchema
>

export const LicenseConfigurationArnSchema = v.pipe(
  v.string(),
  v.regex(
    /^arn:aws[^:]*:license-manager:[^:]+:[0-9]{12}:license-configuration:lic-[a-z0-9-_]{32}$/,
  ),
)

export type LicenseConfigurationArn = v.InferOutput<typeof LicenseConfigurationArnSchema>

export const LicenseConfigurationArnListSchema = v.pipe(
  v.array(LicenseConfigurationArnSchema),
  v.minLength(1),
  v.maxLength(50),
)

export type LicenseConfigurationArnList = v.InferOutput<typeof LicenseConfigurationArnListSchema>

export const LaunchTemplateIdSchema = v.pipe(v.string(), v.regex(/^lt-[a-z0-9-_]{17}$/))

export type LaunchTemplateId = v.InferOutput<typeof LaunchTemplateIdSchema>

export const BooleanSchema = v.boolean()

export type Boolean = v.InferOutput<typeof BooleanSchema>

export const LaunchTemplateConfigurationSchema = v.pipe(
  v.object({
    launchTemplateId: v.intersect([
      LaunchTemplateIdSchema,
      v.pipe(v.any(), v.description('Identifies the Amazon EC2 launch template to use.')),
    ]),
    accountId: v.optional(
      v.intersect([
        AccountIdSchema,
        v.pipe(v.any(), v.description('The account ID that this configuration applies to.')),
      ]),
    ),
    setDefaultVersion: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Set the specified Amazon EC2 launch template as the default launch template for the specified account.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Identifies an Amazon EC2 launch template to use for a specific account.'),
)

export type LaunchTemplateConfiguration = v.InferOutput<typeof LaunchTemplateConfigurationSchema>

export const LaunchTemplateConfigurationListSchema = v.pipe(
  v.array(LaunchTemplateConfigurationSchema),
  v.minLength(1),
  v.maxLength(100),
)

export type LaunchTemplateConfigurationList = v.InferOutput<
  typeof LaunchTemplateConfigurationListSchema
>

export const DiskImageFormatSchema = v.picklist(['VMDK', 'RAW', 'VHD'])

export type DiskImageFormat = v.InferOutput<typeof DiskImageFormatSchema>

export const S3ExportConfigurationSchema = v.pipe(
  v.object({
    roleName: v.intersect([
      NonEmptyStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the role that grants VM Import/Export permission to export images to your S3 bucket.',
        ),
      ),
    ]),
    diskImageFormat: v.intersect([
      DiskImageFormatSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Export the updated image to one of the following supported disk image formats:</p> <ul> <li> <p> <b>Virtual Hard Disk (VHD)</b> – Compatible with Citrix Xen and Microsoft Hyper-V virtualization products.</p> </li> <li> <p> <b>Stream-optimized ESX Virtual Machine Disk (VMDK)</b> – Compatible with VMware ESX and VMware vSphere versions 4, 5, and 6.</p> </li> <li> <p> <b>Raw</b> – Raw format.</p> </li> </ul>',
        ),
      ),
    ]),
    s3Bucket: v.intersect([
      NonEmptyStringSchema,
      v.pipe(
        v.any(),
        v.description('The S3 bucket in which to store the output disk images for your VM.'),
      ),
    ]),
    s3Prefix: v.optional(
      v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon S3 path for the bucket where the output disk images for your VM are stored.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Properties that configure export from your build instance to a compatible file format for your VM.',
  ),
)

export type S3ExportConfiguration = v.InferOutput<typeof S3ExportConfigurationSchema>

export const TargetResourceCountSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(10000),
)

export type TargetResourceCount = v.InferOutput<typeof TargetResourceCountSchema>

export const FastLaunchSnapshotConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      targetResourceCount: v.intersect([
        TargetResourceCountSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of pre-provisioned snapshots to keep on hand for a fast-launch enabled Windows AMI.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Configuration settings for creating and managing pre-provisioned snapshots for a fast-launch enabled Windows AMI.',
  ),
)

export type FastLaunchSnapshotConfiguration = v.InferOutput<
  typeof FastLaunchSnapshotConfigurationSchema
>

export const MaxParallelLaunchesSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(10000),
)

export type MaxParallelLaunches = v.InferOutput<typeof MaxParallelLaunchesSchema>

export const FastLaunchLaunchTemplateSpecificationSchema = v.pipe(
  v.partial(
    v.object({
      launchTemplateId: v.intersect([
        LaunchTemplateIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the launch template to use for faster launching for a Windows AMI.',
          ),
        ),
      ]),
      launchTemplateName: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the launch template to use for faster launching for a Windows AMI.',
          ),
        ),
      ]),
      launchTemplateVersion: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The version of the launch template to use for faster launching for a Windows AMI.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Identifies the launch template that the associated Windows AMI uses for launching an instance when faster launching is enabled.</p> <note> <p>You can specify either the <code>launchTemplateName</code> or the <code>launchTemplateId</code>, but not both.</p> </note>',
  ),
)

export type FastLaunchLaunchTemplateSpecification = v.InferOutput<
  typeof FastLaunchLaunchTemplateSpecificationSchema
>

export const FastLaunchConfigurationSchema = v.pipe(
  v.object({
    enabled: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'A Boolean that represents the current state of faster launching for the Windows AMI. Set to <code>true</code> to start using Windows faster launching, or <code>false</code> to stop using it.',
        ),
      ),
    ]),
    snapshotConfiguration: v.optional(
      v.intersect([
        FastLaunchSnapshotConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Configuration settings for managing the number of snapshots that are created from pre-provisioned instances for the Windows AMI when faster launching is enabled.',
          ),
        ),
      ]),
    ),
    maxParallelLaunches: v.optional(
      v.intersect([
        MaxParallelLaunchesSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of parallel instances that are launched for creating resources.',
          ),
        ),
      ]),
    ),
    launchTemplate: v.optional(
      v.intersect([
        FastLaunchLaunchTemplateSpecificationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The launch template that the fast-launch enabled Windows AMI uses when it launches Windows instances to create pre-provisioned snapshots.',
          ),
        ),
      ]),
    ),
    accountId: v.optional(
      v.intersect([
        AccountIdSchema,
        v.pipe(
          v.any(),
          v.description('The owner account ID for the fast-launch enabled Windows AMI.'),
        ),
      ]),
    ),
  }),
  v.description('Define and configure faster launching for output Windows AMIs.'),
)

export type FastLaunchConfiguration = v.InferOutput<typeof FastLaunchConfigurationSchema>

export const FastLaunchConfigurationListSchema = v.pipe(
  v.array(FastLaunchConfigurationSchema),
  v.minLength(1),
  v.maxLength(1000),
)

export type FastLaunchConfigurationList = v.InferOutput<typeof FastLaunchConfigurationListSchema>

export const DistributionSchema = v.pipe(
  v.object({
    region: v.intersect([
      NonEmptyStringSchema,
      v.pipe(v.any(), v.description('The target Region.')),
    ]),
    amiDistributionConfiguration: v.optional(
      v.intersect([
        AmiDistributionConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('The specific AMI settings; for example, launch permissions or AMI tags.'),
        ),
      ]),
    ),
    containerDistributionConfiguration: v.optional(
      v.intersect([
        ContainerDistributionConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Container distribution settings for encryption, licensing, and sharing in a specific Region.',
          ),
        ),
      ]),
    ),
    licenseConfigurationArns: v.optional(
      v.intersect([
        LicenseConfigurationArnListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The License Manager Configuration to associate with the AMI in the specified Region.',
          ),
        ),
      ]),
    ),
    launchTemplateConfigurations: v.optional(
      v.intersect([
        LaunchTemplateConfigurationListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A group of launchTemplateConfiguration settings that apply to image distribution for specified accounts.',
          ),
        ),
      ]),
    ),
    s3ExportConfiguration: v.optional(
      v.intersect([
        S3ExportConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Configure export settings to deliver disk images created from your image build, using a file format that is compatible with your VMs in that Region.',
          ),
        ),
      ]),
    ),
    fastLaunchConfigurations: v.optional(
      v.intersect([
        FastLaunchConfigurationListSchema,
        v.pipe(
          v.any(),
          v.description('The Windows faster-launching configurations to use for AMI distribution.'),
        ),
      ]),
    ),
  }),
  v.description('Defines the settings for a specific Region.'),
)

export type Distribution = v.InferOutput<typeof DistributionSchema>

export const CreateImageResponseSchema = v.partial(
  v.object({
    requestId: v.intersect([
      NonEmptyStringSchema,
      v.pipe(v.any(), v.description('The request ID that uniquely identifies this request.')),
    ]),
    clientToken: v.intersect([
      ClientTokenSchema,
      v.pipe(v.any(), v.description('The idempotency token used to make this request idempotent.')),
    ]),
    imageBuildVersionArn: v.intersect([
      ImageBuildVersionArnSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the image that this request created.'),
      ),
    ]),
  }),
)

export type CreateImageResponse = v.InferOutput<typeof CreateImageResponseSchema>

export const ImageTestsTimeoutMinutesSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(60),
  v.maxValue(1440),
)

export type ImageTestsTimeoutMinutes = v.InferOutput<typeof ImageTestsTimeoutMinutesSchema>

export const EcrConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      repositoryName: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the container repository that Amazon Inspector scans to identify findings for your container images. The name includes the path for the repository location. If you don’t provide this information, Image Builder creates a repository in your account named <code>image-builder-image-scanning-repository</code> for vulnerability scans of your output container images.',
          ),
        ),
      ]),
      containerTags: v.intersect([
        StringListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Tags for Image Builder to apply to the output container image that &amp;INS; scans. Tags can help you identify and manage your scanned images.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Settings that Image Builder uses to configure the ECR repository and the output container images that Amazon Inspector scans.',
  ),
)

export type EcrConfiguration = v.InferOutput<typeof EcrConfigurationSchema>

export const ImagePipelineArnSchema = v.pipe(
  v.string(),
  v.regex(/^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image-pipeline\/[a-z0-9-_]+$/),
)

export type ImagePipelineArn = v.InferOutput<typeof ImagePipelineArnSchema>

export const CreateImagePipelineResponseSchema = v.partial(
  v.object({
    requestId: v.intersect([
      NonEmptyStringSchema,
      v.pipe(v.any(), v.description('The request ID that uniquely identifies this request.')),
    ]),
    clientToken: v.intersect([
      ClientTokenSchema,
      v.pipe(v.any(), v.description('The idempotency token used to make this request idempotent.')),
    ]),
    imagePipelineArn: v.intersect([
      ImagePipelineArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the image pipeline that was created by this request.',
        ),
      ),
    ]),
  }),
)

export type CreateImagePipelineResponse = v.InferOutput<typeof CreateImagePipelineResponseSchema>

export const TimezoneSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9]{2,}(?:\/[a-zA-z0-9-_+]+)*/),
  v.minCodePoints(3),
  v.maxCodePoints(100),
)

export type Timezone = v.InferOutput<typeof TimezoneSchema>

export const PipelineExecutionStartConditionSchema = v.picklist([
  'EXPRESSION_MATCH_ONLY',
  'EXPRESSION_MATCH_AND_DEPENDENCY_UPDATES_AVAILABLE',
])

export type PipelineExecutionStartCondition = v.InferOutput<
  typeof PipelineExecutionStartConditionSchema
>

export const ImageRecipeArnSchema = v.pipe(
  v.string(),
  v.regex(
    /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image-recipe\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+$/,
  ),
)

export type ImageRecipeArn = v.InferOutput<typeof ImageRecipeArnSchema>

export const CreateImageRecipeResponseSchema = v.partial(
  v.object({
    requestId: v.intersect([
      NonEmptyStringSchema,
      v.pipe(v.any(), v.description('The request ID that uniquely identifies this request.')),
    ]),
    clientToken: v.intersect([
      ClientTokenSchema,
      v.pipe(v.any(), v.description('The idempotency token used to make this request idempotent.')),
    ]),
    imageRecipeArn: v.intersect([
      ImageRecipeArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the image recipe that was created by this request.',
        ),
      ),
    ]),
  }),
)

export type CreateImageRecipeResponse = v.InferOutput<typeof CreateImageRecipeResponseSchema>

export const SystemsManagerAgentSchema = v.pipe(
  v.partial(
    v.object({
      uninstallAfterBuild: v.intersect([
        NullableBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            "Controls whether the Systems Manager agent is removed from your final build image, prior to creating the new AMI. If this is set to true, then the agent is removed from the final image. If it's set to false, then the agent is left in, so that it is included in the new AMI. The default value is false.",
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains settings for the Systems Manager agent on your build instance.'),
)

export type SystemsManagerAgent = v.InferOutput<typeof SystemsManagerAgentSchema>

export const UserDataOverrideSchema = v.pipe(
  v.string(),
  v.regex(/^(?:[A-Za-z0-9+\/]{4})*(?:[A-Za-z0-9+\/]{2}==|[A-Za-z0-9+\/]{3}=)?$/),
  v.minCodePoints(1),
  v.maxCodePoints(21847),
)

export type UserDataOverride = v.InferOutput<typeof UserDataOverrideSchema>

export const InfrastructureConfigurationArnSchema = v.pipe(
  v.string(),
  v.regex(
    /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):infrastructure-configuration\/[a-z0-9-_]+$/,
  ),
)

export type InfrastructureConfigurationArn = v.InferOutput<
  typeof InfrastructureConfigurationArnSchema
>

export const CreateInfrastructureConfigurationResponseSchema = v.partial(
  v.object({
    requestId: v.intersect([
      NonEmptyStringSchema,
      v.pipe(v.any(), v.description('The request ID that uniquely identifies this request.')),
    ]),
    clientToken: v.intersect([
      ClientTokenSchema,
      v.pipe(v.any(), v.description('The idempotency token used to make this request idempotent.')),
    ]),
    infrastructureConfigurationArn: v.intersect([
      InfrastructureConfigurationArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the infrastructure configuration that was created by this request.',
        ),
      ),
    ]),
  }),
)

export type CreateInfrastructureConfigurationResponse = v.InferOutput<
  typeof CreateInfrastructureConfigurationResponseSchema
>

export const InstanceTypeSchema = v.string()

export type InstanceType = v.InferOutput<typeof InstanceTypeSchema>

export const S3LogsSchema = v.pipe(
  v.partial(
    v.object({
      s3BucketName: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The S3 bucket in which to store the logs.')),
      ]),
      s3KeyPrefix: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon S3 path to the bucket where the logs are stored.'),
        ),
      ]),
    }),
  ),
  v.description('Amazon S3 logging configuration.'),
)

export type S3Logs = v.InferOutput<typeof S3LogsSchema>

export const HttpTokensSchema = v.pipe(v.string(), v.regex(/optional|required/))

export type HttpTokens = v.InferOutput<typeof HttpTokensSchema>

export const HttpPutResponseHopLimitSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(64),
)

export type HttpPutResponseHopLimit = v.InferOutput<typeof HttpPutResponseHopLimitSchema>

export const DeleteComponentResponseSchema = v.partial(
  v.object({
    requestId: v.intersect([
      NonEmptyStringSchema,
      v.pipe(v.any(), v.description('The request ID that uniquely identifies this request.')),
    ]),
    componentBuildVersionArn: v.intersect([
      ComponentBuildVersionArnSchema,
      v.pipe(
        v.any(),
        v.description('The ARN of the component build version that this request deleted.'),
      ),
    ]),
  }),
)

export type DeleteComponentResponse = v.InferOutput<typeof DeleteComponentResponseSchema>

export const ResourceDependencyExceptionSchema = v.any()

export type ResourceDependencyException = v.InferOutput<typeof ResourceDependencyExceptionSchema>

export const DeleteContainerRecipeResponseSchema = v.partial(
  v.object({
    requestId: v.intersect([
      NonEmptyStringSchema,
      v.pipe(v.any(), v.description('The request ID that uniquely identifies this request.')),
    ]),
    containerRecipeArn: v.intersect([
      ContainerRecipeArnSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the container recipe that was deleted.'),
      ),
    ]),
  }),
)

export type DeleteContainerRecipeResponse = v.InferOutput<
  typeof DeleteContainerRecipeResponseSchema
>

export const DeleteDistributionConfigurationResponseSchema = v.partial(
  v.object({
    requestId: v.intersect([
      NonEmptyStringSchema,
      v.pipe(v.any(), v.description('The request ID that uniquely identifies this request.')),
    ]),
    distributionConfigurationArn: v.intersect([
      DistributionConfigurationArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the distribution configuration that was deleted.',
        ),
      ),
    ]),
  }),
)

export type DeleteDistributionConfigurationResponse = v.InferOutput<
  typeof DeleteDistributionConfigurationResponseSchema
>

export const DeleteImageResponseSchema = v.partial(
  v.object({
    requestId: v.intersect([
      NonEmptyStringSchema,
      v.pipe(v.any(), v.description('The request ID that uniquely identifies this request.')),
    ]),
    imageBuildVersionArn: v.intersect([
      ImageBuildVersionArnSchema,
      v.pipe(
        v.any(),
        v.description('The ARN of the Image Builder image resource that this request deleted.'),
      ),
    ]),
  }),
)

export type DeleteImageResponse = v.InferOutput<typeof DeleteImageResponseSchema>

export const DeleteImagePipelineResponseSchema = v.partial(
  v.object({
    requestId: v.intersect([
      NonEmptyStringSchema,
      v.pipe(v.any(), v.description('The request ID that uniquely identifies this request.')),
    ]),
    imagePipelineArn: v.intersect([
      ImagePipelineArnSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the image pipeline that was deleted.'),
      ),
    ]),
  }),
)

export type DeleteImagePipelineResponse = v.InferOutput<typeof DeleteImagePipelineResponseSchema>

export const DeleteImageRecipeResponseSchema = v.partial(
  v.object({
    requestId: v.intersect([
      NonEmptyStringSchema,
      v.pipe(v.any(), v.description('The request ID that uniquely identifies this request.')),
    ]),
    imageRecipeArn: v.intersect([
      ImageRecipeArnSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the image recipe that was deleted.'),
      ),
    ]),
  }),
)

export type DeleteImageRecipeResponse = v.InferOutput<typeof DeleteImageRecipeResponseSchema>

export const DeleteInfrastructureConfigurationResponseSchema = v.partial(
  v.object({
    requestId: v.intersect([
      NonEmptyStringSchema,
      v.pipe(v.any(), v.description('The request ID that uniquely identifies this request.')),
    ]),
    infrastructureConfigurationArn: v.intersect([
      InfrastructureConfigurationArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the infrastructure configuration that was deleted.',
        ),
      ),
    ]),
  }),
)

export type DeleteInfrastructureConfigurationResponse = v.InferOutput<
  typeof DeleteInfrastructureConfigurationResponseSchema
>

export const ImageBuilderArnSchema = v.pipe(
  v.string(),
  v.regex(
    /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):(?:image-recipe|container-recipe|infrastructure-configuration|distribution-configuration|component|image|image-pipeline|workflow\/(?:build|test|distribution))\/[a-z0-9-_]+(?:\/(?:(?:x|[0-9]+)\.(?:x|[0-9]+)\.(?:x|[0-9]+))(?:\/[0-9]+)?)?$/,
  ),
)

export type ImageBuilderArn = v.InferOutput<typeof ImageBuilderArnSchema>

export const ResourceNameSchema = v.pipe(
  v.string(),
  v.regex(/^[-_A-Za-z-0-9][-_A-Za-z0-9 ]{1,126}[-_A-Za-z-0-9]$/),
)

export type ResourceName = v.InferOutput<typeof ResourceNameSchema>

export const VersionNumberSchema = v.pipe(v.string(), v.regex(/^[0-9]+\.[0-9]+\.[0-9]+$/))

export type VersionNumber = v.InferOutput<typeof VersionNumberSchema>

export const ComponentTypeSchema = v.picklist(['BUILD', 'TEST'])

export type ComponentType = v.InferOutput<typeof ComponentTypeSchema>

export const PlatformSchema = v.picklist(['Windows', 'Linux'])

export type Platform = v.InferOutput<typeof PlatformSchema>

export const OsVersionListSchema = v.pipe(v.array(OsVersionSchema), v.minLength(1), v.maxLength(25))

export type OsVersionList = v.InferOutput<typeof OsVersionListSchema>

export const ComponentStatusSchema = v.literal('DEPRECATED')

export type ComponentStatus = v.InferOutput<typeof ComponentStatusSchema>

export const ComponentStateSchema = v.pipe(
  v.partial(
    v.object({
      status: v.intersect([
        ComponentStatusSchema,
        v.pipe(v.any(), v.description('The current state of the component.')),
      ]),
      reason: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('Describes how or why the component changed state.')),
      ]),
    }),
  ),
  v.description(
    'A group of fields that describe the current status of components that are no longer active.',
  ),
)

export type ComponentState = v.InferOutput<typeof ComponentStateSchema>

export const ComponentParameterTypeSchema = v.pipe(
  v.string(),
  v.regex(/^String|Integer|Boolean|StringList$/),
  v.minCodePoints(1),
  v.maxCodePoints(20),
)

export type ComponentParameterType = v.InferOutput<typeof ComponentParameterTypeSchema>

export const ComponentParameterDescriptionSchema = v.pipe(
  v.string(),
  v.regex(/[^\x00]+/),
  v.minCodePoints(1),
  v.maxCodePoints(1024),
)

export type ComponentParameterDescription = v.InferOutput<
  typeof ComponentParameterDescriptionSchema
>

export const ComponentParameterDetailSchema = v.pipe(
  v.object({
    name: v.intersect([
      ComponentParameterNameSchema,
      v.pipe(v.any(), v.description('The name of this input parameter.')),
    ]),
    type: v.intersect([
      ComponentParameterTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The type of input this parameter provides. The currently supported value is "string".',
        ),
      ),
    ]),
    defaultValue: v.optional(
      v.intersect([
        ComponentParameterValueListSchema,
        v.pipe(
          v.any(),
          v.description('The default value of this parameter if no input is provided.'),
        ),
      ]),
    ),
    description: v.optional(
      v.intersect([
        ComponentParameterDescriptionSchema,
        v.pipe(v.any(), v.description('Describes this parameter.')),
      ]),
    ),
  }),
  v.description(
    'Defines a parameter that is used to provide configuration details for the component.',
  ),
)

export type ComponentParameterDetail = v.InferOutput<typeof ComponentParameterDetailSchema>

export const ComponentParameterDetailListSchema = v.array(ComponentParameterDetailSchema)

export type ComponentParameterDetailList = v.InferOutput<typeof ComponentParameterDetailListSchema>

export const ComponentDataSchema = v.string()

export type ComponentData = v.InferOutput<typeof ComponentDataSchema>

export const DateTimeSchema = v.string()

export type DateTime = v.InferOutput<typeof DateTimeSchema>

export const ComponentSchema = v.pipe(
  v.partial(
    v.object({
      arn: v.intersect([
        ImageBuilderArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the component.')),
      ]),
      name: v.intersect([
        ResourceNameSchema,
        v.pipe(v.any(), v.description('The name of the component.')),
      ]),
      version: v.intersect([
        VersionNumberSchema,
        v.pipe(v.any(), v.description('The version of the component.')),
      ]),
      description: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The description of the component.')),
      ]),
      changeDescription: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The change description of the component.')),
      ]),
      type: v.intersect([
        ComponentTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The component type specifies whether Image Builder uses the component to build the image or only to test it.',
          ),
        ),
      ]),
      platform: v.intersect([
        PlatformSchema,
        v.pipe(v.any(), v.description('The operating system platform of the component.')),
      ]),
      supportedOsVersions: v.intersect([
        OsVersionListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The operating system (OS) version supported by the component. If the OS information is available, Image Builder performs a prefix match against the base image OS version during image recipe creation.',
          ),
        ),
      ]),
      state: v.intersect([
        ComponentStateSchema,
        v.pipe(
          v.any(),
          v.description(
            'Describes the current status of the component. This is used for components that are no longer active.',
          ),
        ),
      ]),
      parameters: v.intersect([
        ComponentParameterDetailListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Contains parameter details for each of the parameters that the component document defined for the component.',
          ),
        ),
      ]),
      owner: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The owner of the component.')),
      ]),
      data: v.intersect([
        ComponentDataSchema,
        v.pipe(
          v.any(),
          v.description('Component data contains the YAML document content for the component.'),
        ),
      ]),
      kmsKeyId: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The KMS key identifier used to encrypt the component.')),
      ]),
      encrypted: v.intersect([
        NullableBooleanSchema,
        v.pipe(v.any(), v.description('The encryption status of the component.')),
      ]),
      dateCreated: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('The date that Image Builder created the component.')),
      ]),
      tags: v.intersect([
        TagMapSchema,
        v.pipe(v.any(), v.description('The tags that apply to the component.')),
      ]),
      publisher: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Contains the name of the publisher if this is a third-party component. Otherwise, this property is empty.',
          ),
        ),
      ]),
      obfuscate: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether component source is hidden from view in the console, and from component detail results for API, CLI, or SDK operations.',
          ),
        ),
      ]),
    }),
  ),
  v.description('A detailed view of a component.'),
)

export type Component = v.InferOutput<typeof ComponentSchema>

export const GetComponentResponseSchema = v.partial(
  v.object({
    requestId: v.intersect([
      NonEmptyStringSchema,
      v.pipe(v.any(), v.description('The request ID that uniquely identifies this request.')),
    ]),
    component: v.intersect([
      ComponentSchema,
      v.pipe(v.any(), v.description('The component object associated with the specified ARN.')),
    ]),
  }),
)

export type GetComponentResponse = v.InferOutput<typeof GetComponentResponseSchema>

export const ResourcePolicyDocumentSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(30000),
)

export type ResourcePolicyDocument = v.InferOutput<typeof ResourcePolicyDocumentSchema>

export const GetComponentPolicyResponseSchema = v.partial(
  v.object({
    requestId: v.intersect([
      NonEmptyStringSchema,
      v.pipe(v.any(), v.description('The request ID that uniquely identifies this request.')),
    ]),
    policy: v.intersect([
      ResourcePolicyDocumentSchema,
      v.pipe(v.any(), v.description('The component policy.')),
    ]),
  }),
)

export type GetComponentPolicyResponse = v.InferOutput<typeof GetComponentPolicyResponseSchema>

export const ResourceNotFoundExceptionSchema = v.any()

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const ContainerTypeSchema = v.literal('DOCKER')

export type ContainerType = v.InferOutput<typeof ContainerTypeSchema>

export const ComponentConfigurationListSchema = v.pipe(
  v.array(ComponentConfigurationSchema),
  v.minLength(1),
)

export type ComponentConfigurationList = v.InferOutput<typeof ComponentConfigurationListSchema>

export const InstanceConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      image: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The AMI ID to use as the base image for a container build and test instance. If not specified, Image Builder will use the appropriate ECS-optimized AMI as a base image.',
          ),
        ),
      ]),
      blockDeviceMappings: v.intersect([
        InstanceBlockDeviceMappingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Defines the block devices to attach for building an instance from this Image Builder AMI.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Defines a custom base AMI and block device mapping configurations of an instance used for building and testing container images.',
  ),
)

export type InstanceConfiguration = v.InferOutput<typeof InstanceConfigurationSchema>

export const DockerFileTemplateSchema = v.string()

export type DockerFileTemplate = v.InferOutput<typeof DockerFileTemplateSchema>

export const ContainerRecipeSchema = v.pipe(
  v.partial(
    v.object({
      arn: v.intersect([
        ImageBuilderArnSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The Amazon Resource Name (ARN) of the container recipe.</p> <note> <p>Semantic versioning is included in each object's Amazon Resource Name (ARN), at the level that applies to that object as follows:</p> <ol> <li> <p>Versionless ARNs and Name ARNs do not include specific values in any of the nodes. The nodes are either left off entirely, or they are specified as wildcards, for example: x.x.x.</p> </li> <li> <p>Version ARNs have only the first three nodes: &lt;major&gt;.&lt;minor&gt;.&lt;patch&gt;</p> </li> <li> <p>Build version ARNs have all four nodes, and point to a specific build for a specific version of an object.</p> </li> </ol> </note>",
          ),
        ),
      ]),
      containerType: v.intersect([
        ContainerTypeSchema,
        v.pipe(v.any(), v.description('Specifies the type of container, such as Docker.')),
      ]),
      name: v.intersect([
        ResourceNameSchema,
        v.pipe(v.any(), v.description('The name of the container recipe.')),
      ]),
      description: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The description of the container recipe.')),
      ]),
      platform: v.intersect([
        PlatformSchema,
        v.pipe(
          v.any(),
          v.description('The system platform for the container, such as Windows or Linux.'),
        ),
      ]),
      owner: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The owner of the container recipe.')),
      ]),
      version: v.intersect([
        VersionNumberSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The semantic version of the container recipe.</p> <note> <p>The semantic version has four nodes: &lt;major&gt;.&lt;minor&gt;.&lt;patch&gt;/&lt;build&gt;. You can assign values for the first three, and can filter on all of them.</p> <p> <b>Assignment:</b> For the first three nodes you can assign any positive integer value, including zero, with an upper limit of 2^30-1, or 1073741823 for each node. Image Builder automatically assigns the build number to the fourth node.</p> <p> <b>Patterns:</b> You can use any numeric pattern that adheres to the assignment requirements for the nodes that you can assign. For example, you might choose a software version pattern, such as 1.0.0, or a date, such as 2021.01.01.</p> <p> <b>Filtering:</b> With semantic versioning, you have the flexibility to use wildcards (x) to specify the most recent versions or nodes when selecting the base image or components for your recipe. When you use a wildcard in any node, all nodes to the right of the first wildcard must also be wildcards.</p> </note>',
          ),
        ),
      ]),
      components: v.intersect([
        ComponentConfigurationListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Build and test components that are included in the container recipe. Recipes require a minimum of one build component, and can have a maximum of 20 build and test components in any combination.',
          ),
        ),
      ]),
      instanceConfiguration: v.intersect([
        InstanceConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'A group of options that can be used to configure an instance for building and testing container images.',
          ),
        ),
      ]),
      dockerfileTemplateData: v.intersect([
        DockerFileTemplateSchema,
        v.pipe(
          v.any(),
          v.description(
            'Dockerfiles are text documents that are used to build Docker containers, and ensure that they contain all of the elements required by the application running inside. The template data consists of contextual variables where Image Builder places build information or scripts, based on your container image recipe.',
          ),
        ),
      ]),
      kmsKeyId: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Identifies which KMS key is used to encrypt the container image for distribution to the target Region.',
          ),
        ),
      ]),
      encrypted: v.intersect([
        NullableBooleanSchema,
        v.pipe(
          v.any(),
          v.description('A flag that indicates if the target container is encrypted.'),
        ),
      ]),
      parentImage: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The base image for the container recipe.')),
      ]),
      dateCreated: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('The date when this container recipe was created.')),
      ]),
      tags: v.intersect([
        TagMapSchema,
        v.pipe(v.any(), v.description('Tags that are attached to the container recipe.')),
      ]),
      workingDirectory: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description('The working directory for use during build and test workflows.'),
        ),
      ]),
      targetRepository: v.intersect([
        TargetContainerRepositorySchema,
        v.pipe(v.any(), v.description('The destination repository for the container image.')),
      ]),
    }),
  ),
  v.description('A container recipe.'),
)

export type ContainerRecipe = v.InferOutput<typeof ContainerRecipeSchema>

export const GetContainerRecipeResponseSchema = v.partial(
  v.object({
    requestId: v.intersect([
      NonEmptyStringSchema,
      v.pipe(v.any(), v.description('The request ID that uniquely identifies this request.')),
    ]),
    containerRecipe: v.intersect([
      ContainerRecipeSchema,
      v.pipe(v.any(), v.description('The container recipe object that is returned.')),
    ]),
  }),
)

export type GetContainerRecipeResponse = v.InferOutput<typeof GetContainerRecipeResponseSchema>

export const GetContainerRecipePolicyResponseSchema = v.partial(
  v.object({
    requestId: v.intersect([
      NonEmptyStringSchema,
      v.pipe(v.any(), v.description('The request ID that uniquely identifies this request.')),
    ]),
    policy: v.intersect([
      ResourcePolicyDocumentSchema,
      v.pipe(v.any(), v.description('The container recipe policy object that is returned.')),
    ]),
  }),
)

export type GetContainerRecipePolicyResponse = v.InferOutput<
  typeof GetContainerRecipePolicyResponseSchema
>

export const DistributionListSchema = v.array(DistributionSchema)

export type DistributionList = v.InferOutput<typeof DistributionListSchema>

export const DistributionTimeoutMinutesSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(30),
  v.maxValue(720),
)

export type DistributionTimeoutMinutes = v.InferOutput<typeof DistributionTimeoutMinutesSchema>

export const DistributionConfigurationSchema = v.pipe(
  v.object({
    arn: v.optional(
      v.intersect([
        ImageBuilderArnSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the distribution configuration.'),
        ),
      ]),
    ),
    name: v.optional(
      v.intersect([
        ResourceNameSchema,
        v.pipe(v.any(), v.description('The name of the distribution configuration.')),
      ]),
    ),
    description: v.optional(
      v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The description of the distribution configuration.')),
      ]),
    ),
    distributions: v.optional(
      v.intersect([
        DistributionListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The distribution objects that apply Region-specific settings for the deployment of the image to targeted Regions.',
          ),
        ),
      ]),
    ),
    timeoutMinutes: v.intersect([
      DistributionTimeoutMinutesSchema,
      v.pipe(
        v.any(),
        v.description('The maximum duration in minutes for this distribution configuration.'),
      ),
    ]),
    dateCreated: v.optional(
      v.intersect([
        DateTimeSchema,
        v.pipe(
          v.any(),
          v.description('The date on which this distribution configuration was created.'),
        ),
      ]),
    ),
    dateUpdated: v.optional(
      v.intersect([
        DateTimeSchema,
        v.pipe(
          v.any(),
          v.description('The date on which this distribution configuration was last updated.'),
        ),
      ]),
    ),
    tags: v.optional(
      v.intersect([
        TagMapSchema,
        v.pipe(v.any(), v.description('The tags of the distribution configuration.')),
      ]),
    ),
  }),
  v.description('A distribution configuration.'),
)

export type DistributionConfiguration = v.InferOutput<typeof DistributionConfigurationSchema>

export const GetDistributionConfigurationResponseSchema = v.partial(
  v.object({
    requestId: v.intersect([
      NonEmptyStringSchema,
      v.pipe(v.any(), v.description('The request ID that uniquely identifies this request.')),
    ]),
    distributionConfiguration: v.intersect([
      DistributionConfigurationSchema,
      v.pipe(v.any(), v.description('The distribution configuration object.')),
    ]),
  }),
)

export type GetDistributionConfigurationResponse = v.InferOutput<
  typeof GetDistributionConfigurationResponseSchema
>

export const ImageTypeSchema = v.picklist(['AMI', 'DOCKER'])

export type ImageType = v.InferOutput<typeof ImageTypeSchema>

export const ImageStatusSchema = v.picklist([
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
])

export type ImageStatus = v.InferOutput<typeof ImageStatusSchema>

export const ImageStateSchema = v.pipe(
  v.partial(
    v.object({
      status: v.intersect([
        ImageStatusSchema,
        v.pipe(v.any(), v.description('The status of the image.')),
      ]),
      reason: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The reason for the status of the image.')),
      ]),
    }),
  ),
  v.description('Image status and the reason for that status.'),
)

export type ImageState = v.InferOutput<typeof ImageStateSchema>

export const AdditionalInstanceConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      systemsManagerAgent: v.intersect([
        SystemsManagerAgentSchema,
        v.pipe(
          v.any(),
          v.description('Contains settings for the Systems Manager agent on your build instance.'),
        ),
      ]),
      userDataOverride: v.intersect([
        UserDataOverrideSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Use this property to provide commands or a command script to run when you launch your build instance.</p> <p>The userDataOverride property replaces any commands that Image Builder might have added to ensure that Systems Manager is installed on your Linux build instance. If you override the user data, make sure that you add commands to install Systems Manager, if it is not pre-installed on your base image.</p> <note> <p>The user data is always base 64 encoded. For example, the following commands are encoded as <code>IyEvYmluL2Jhc2gKbWtkaXIgLXAgL3Zhci9iYi8KdG91Y2ggL3Zhci$</code>:</p> <p> <i>#!/bin/bash</i> </p> <p>mkdir -p /var/bb/</p> <p>touch /var</p> </note>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>In addition to your infrastructure configuration, these settings provide an extra layer of control over your build instances. You can also specify commands to run on launch for all of your build instances.</p> <p>Image Builder does not automatically install the Systems Manager agent on Windows instances. If your base image includes the Systems Manager agent, then the AMI that you create will also include the agent. For Linux instances, if the base image does not already include the Systems Manager agent, Image Builder installs it. For Linux instances where Image Builder installs the Systems Manager agent, you can choose whether to keep it for the AMI that you create.</p>',
  ),
)

export type AdditionalInstanceConfiguration = v.InferOutput<
  typeof AdditionalInstanceConfigurationSchema
>

export const ImageRecipeSchema = v.pipe(
  v.partial(
    v.object({
      arn: v.intersect([
        ImageBuilderArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the image recipe.')),
      ]),
      type: v.intersect([
        ImageTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies which type of image is created by the recipe - an AMI or a container image.',
          ),
        ),
      ]),
      name: v.intersect([
        ResourceNameSchema,
        v.pipe(v.any(), v.description('The name of the image recipe.')),
      ]),
      description: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The description of the image recipe.')),
      ]),
      platform: v.intersect([
        PlatformSchema,
        v.pipe(v.any(), v.description('The platform of the image recipe.')),
      ]),
      owner: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The owner of the image recipe.')),
      ]),
      version: v.intersect([
        VersionNumberSchema,
        v.pipe(v.any(), v.description('The version of the image recipe.')),
      ]),
      components: v.intersect([
        ComponentConfigurationListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The components that are included in the image recipe. Recipes require a minimum of one build component, and can have a maximum of 20 build and test components in any combination.',
          ),
        ),
      ]),
      parentImage: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The base image of the image recipe.')),
      ]),
      blockDeviceMappings: v.intersect([
        InstanceBlockDeviceMappingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The block device mappings to apply when creating images from this recipe.',
          ),
        ),
      ]),
      dateCreated: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('The date on which this image recipe was created.')),
      ]),
      tags: v.intersect([
        TagMapSchema,
        v.pipe(v.any(), v.description('The tags of the image recipe.')),
      ]),
      workingDirectory: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description('The working directory to be used during build and test workflows.'),
        ),
      ]),
      additionalInstanceConfiguration: v.intersect([
        AdditionalInstanceConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Before you create a new AMI, Image Builder launches temporary Amazon EC2 instances to build and test your image configuration. Instance configuration adds a layer of control over those instances. You can define settings and add scripts to run when an instance is launched from your AMI.',
          ),
        ),
      ]),
    }),
  ),
  v.description('An image recipe.'),
)

export type ImageRecipe = v.InferOutput<typeof ImageRecipeSchema>

export const ArnSchema = v.string()

export type Arn = v.InferOutput<typeof ArnSchema>

export const InstanceTypeListSchema = v.array(InstanceTypeSchema)

export type InstanceTypeList = v.InferOutput<typeof InstanceTypeListSchema>

export const InstanceProfileNameTypeSchema = v.pipe(
  v.string(),
  v.regex(/^[\w+=,.@-]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type InstanceProfileNameType = v.InferOutput<typeof InstanceProfileNameTypeSchema>

export const SecurityGroupIdsSchema = v.array(NonEmptyStringSchema)

export type SecurityGroupIds = v.InferOutput<typeof SecurityGroupIdsSchema>

export const LoggingSchema = v.pipe(
  v.partial(
    v.object({
      s3Logs: v.intersect([
        S3LogsSchema,
        v.pipe(v.any(), v.description('The Amazon S3 logging configuration.')),
      ]),
    }),
  ),
  v.description('Logging configuration defines where Image Builder uploads your logs.'),
)

export type Logging = v.InferOutput<typeof LoggingSchema>

export const ResourceTagMapSchema = v.record(v.string(), TagValueSchema)

export type ResourceTagMap = v.InferOutput<typeof ResourceTagMapSchema>

export const InstanceMetadataOptionsSchema = v.pipe(
  v.partial(
    v.object({
      httpTokens: v.intersect([
        HttpTokensSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Indicates whether a signed token header is required for instance metadata retrieval requests. The values affect the response as follows:</p> <ul> <li> <p> <b>required</b> – When you retrieve the IAM role credentials, version 2.0 credentials are returned in all cases.</p> </li> <li> <p> <b>optional</b> – You can include a signed token header in your request to retrieve instance metadata, or you can leave it out. If you include it, version 2.0 credentials are returned for the IAM role. Otherwise, version 1.0 credentials are returned.</p> </li> </ul> <p>The default setting is <b>optional</b>.</p>',
          ),
        ),
      ]),
      httpPutResponseHopLimit: v.intersect([
        HttpPutResponseHopLimitSchema,
        v.pipe(
          v.any(),
          v.description(
            'Limit the number of hops that an instance metadata request can traverse to reach its destination. The default is one hop. However, if HTTP tokens are required, container image builds need a minimum of two hops.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The instance metadata options that apply to the HTTP requests that pipeline builds use to launch EC2 build and test instances. For more information about instance metadata options, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/configuring-instance-metadata-options.html">Configure the instance metadata options</a> in the <i> <i>Amazon EC2 User Guide</i> </i> for Linux instances, or <a href="https://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/configuring-instance-metadata-options.html">Configure the instance metadata options</a> in the <i> <i>Amazon EC2 Windows Guide</i> </i> for Windows instances.',
  ),
)

export type InstanceMetadataOptions = v.InferOutput<typeof InstanceMetadataOptionsSchema>

export const InfrastructureConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      arn: v.intersect([
        ImageBuilderArnSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the infrastructure configuration.'),
        ),
      ]),
      name: v.intersect([
        ResourceNameSchema,
        v.pipe(v.any(), v.description('The name of the infrastructure configuration.')),
      ]),
      description: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The description of the infrastructure configuration.')),
      ]),
      instanceTypes: v.intersect([
        InstanceTypeListSchema,
        v.pipe(v.any(), v.description('The instance types of the infrastructure configuration.')),
      ]),
      instanceProfileName: v.intersect([
        InstanceProfileNameTypeSchema,
        v.pipe(v.any(), v.description('The instance profile of the infrastructure configuration.')),
      ]),
      securityGroupIds: v.intersect([
        SecurityGroupIdsSchema,
        v.pipe(
          v.any(),
          v.description('The security group IDs of the infrastructure configuration.'),
        ),
      ]),
      subnetId: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The subnet ID of the infrastructure configuration.')),
      ]),
      logging: v.intersect([
        LoggingSchema,
        v.pipe(
          v.any(),
          v.description('The logging configuration of the infrastructure configuration.'),
        ),
      ]),
      keyPair: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon EC2 key pair of the infrastructure configuration.'),
        ),
      ]),
      terminateInstanceOnFailure: v.intersect([
        NullableBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'The terminate instance on failure configuration of the infrastructure configuration.',
          ),
        ),
      ]),
      snsTopicArn: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Amazon Resource Name (ARN) for the SNS topic to which we send image build event notifications.</p> <note> <p>EC2 Image Builder is unable to send notifications to SNS topics that are encrypted using keys from other accounts. The key that is used to encrypt the SNS topic must reside in the account that the Image Builder service runs under.</p> </note>',
          ),
        ),
      ]),
      dateCreated: v.intersect([
        DateTimeSchema,
        v.pipe(
          v.any(),
          v.description('The date on which the infrastructure configuration was created.'),
        ),
      ]),
      dateUpdated: v.intersect([
        DateTimeSchema,
        v.pipe(
          v.any(),
          v.description('The date on which the infrastructure configuration was last updated.'),
        ),
      ]),
      resourceTags: v.intersect([
        ResourceTagMapSchema,
        v.pipe(
          v.any(),
          v.description('The tags attached to the resource created by Image Builder.'),
        ),
      ]),
      instanceMetadataOptions: v.intersect([
        InstanceMetadataOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The instance metadata option settings for the infrastructure configuration.',
          ),
        ),
      ]),
      tags: v.intersect([
        TagMapSchema,
        v.pipe(v.any(), v.description('The tags of the infrastructure configuration.')),
      ]),
    }),
  ),
  v.description('Details of the infrastructure configuration.'),
)

export type InfrastructureConfiguration = v.InferOutput<typeof InfrastructureConfigurationSchema>

export const ImageTestsConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      imageTestsEnabled: v.intersect([
        NullableBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Determines if tests should run after building the image. Image Builder defaults to enable tests to run following the image build, before image distribution.',
          ),
        ),
      ]),
      timeoutMinutes: v.intersect([
        ImageTestsTimeoutMinutesSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The maximum time in minutes that tests are permitted to run.</p> <note> <p>The timeoutMinutes attribute is not currently active. This value is ignored.</p> </note>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Configure image tests for your pipeline build. Tests run after building the image, to verify that the AMI or container image is valid before distributing it.',
  ),
)

export type ImageTestsConfiguration = v.InferOutput<typeof ImageTestsConfigurationSchema>

export const AmiSchema = v.pipe(
  v.partial(
    v.object({
      region: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The Amazon Web Services Region of the Amazon EC2 AMI.')),
      ]),
      image: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The AMI ID of the Amazon EC2 AMI.')),
      ]),
      name: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The name of the Amazon EC2 AMI.')),
      ]),
      description: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The description of the Amazon EC2 AMI. Minimum and maximum length are in characters.',
          ),
        ),
      ]),
      state: ImageStateSchema,
      accountId: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The account ID of the owner of the AMI.')),
      ]),
    }),
  ),
  v.description('Details of an Amazon EC2 AMI.'),
)

export type Ami = v.InferOutput<typeof AmiSchema>

export const AmiListSchema = v.array(AmiSchema)

export type AmiList = v.InferOutput<typeof AmiListSchema>

export const ContainerSchema = v.pipe(
  v.partial(
    v.object({
      region: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Containers and container images are Region-specific. This is the Region context for the container.',
          ),
        ),
      ]),
      imageUris: v.intersect([
        StringListSchema,
        v.pipe(
          v.any(),
          v.description('A list of URIs for containers created in the context Region.'),
        ),
      ]),
    }),
  ),
  v.description('A container encapsulates the runtime environment for an application.'),
)

export type Container = v.InferOutput<typeof ContainerSchema>

export const ContainerListSchema = v.array(ContainerSchema)

export type ContainerList = v.InferOutput<typeof ContainerListSchema>

export const OutputResourcesSchema = v.pipe(
  v.partial(
    v.object({
      amis: v.intersect([
        AmiListSchema,
        v.pipe(v.any(), v.description('The Amazon EC2 AMIs created by this image.')),
      ]),
      containers: v.intersect([
        ContainerListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Container images that the pipeline has generated and stored in the output repository.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The resources produced by this image.'),
)

export type OutputResources = v.InferOutput<typeof OutputResourcesSchema>

export const BuildTypeSchema = v.picklist(['USER_INITIATED', 'SCHEDULED', 'IMPORT'])

export type BuildType = v.InferOutput<typeof BuildTypeSchema>

export const ImageSourceSchema = v.picklist([
  'AMAZON_MANAGED',
  'AWS_MARKETPLACE',
  'IMPORTED',
  'CUSTOM',
])

export type ImageSource = v.InferOutput<typeof ImageSourceSchema>

export const ImageScanStatusSchema = v.picklist([
  'PENDING',
  'SCANNING',
  'COLLECTING',
  'COMPLETED',
  'ABANDONED',
  'FAILED',
  'TIMED_OUT',
])

export type ImageScanStatus = v.InferOutput<typeof ImageScanStatusSchema>

export const ImageScanStateSchema = v.pipe(
  v.partial(
    v.object({
      status: v.intersect([
        ImageScanStatusSchema,
        v.pipe(v.any(), v.description('The current state of vulnerability scans for the image.')),
      ]),
      reason: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The reason for the scan status for the image.')),
      ]),
    }),
  ),
  v.description(
    'Shows the vulnerability scan status for a specific image, and the reason for that status.',
  ),
)

export type ImageScanState = v.InferOutput<typeof ImageScanStateSchema>

export const ImageScanningConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      imageScanningEnabled: v.intersect([
        NullableBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'A setting that indicates whether Image Builder keeps a snapshot of the vulnerability scans that Amazon Inspector runs against the build instance when you create a new image.',
          ),
        ),
      ]),
      ecrConfiguration: v.intersect([
        EcrConfigurationSchema,
        v.pipe(v.any(), v.description('Contains Amazon ECR settings for vulnerability scans.')),
      ]),
    }),
  ),
  v.description('Contains settings for Image Builder image resource and container image scans.'),
)

export type ImageScanningConfiguration = v.InferOutput<typeof ImageScanningConfigurationSchema>

export const ImageSchema = v.pipe(
  v.partial(
    v.object({
      arn: v.intersect([
        ImageBuilderArnSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The Amazon Resource Name (ARN) of the image.</p> <note> <p>Semantic versioning is included in each object's Amazon Resource Name (ARN), at the level that applies to that object as follows:</p> <ol> <li> <p>Versionless ARNs and Name ARNs do not include specific values in any of the nodes. The nodes are either left off entirely, or they are specified as wildcards, for example: x.x.x.</p> </li> <li> <p>Version ARNs have only the first three nodes: &lt;major&gt;.&lt;minor&gt;.&lt;patch&gt;</p> </li> <li> <p>Build version ARNs have all four nodes, and point to a specific build for a specific version of an object.</p> </li> </ol> </note>",
          ),
        ),
      ]),
      type: v.intersect([
        ImageTypeSchema,
        v.pipe(
          v.any(),
          v.description('Specifies whether this image produces an AMI or a container image.'),
        ),
      ]),
      name: v.intersect([
        ResourceNameSchema,
        v.pipe(v.any(), v.description('The name of the image.')),
      ]),
      version: v.intersect([
        VersionNumberSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The semantic version of the image.</p> <note> <p>The semantic version has four nodes: &lt;major&gt;.&lt;minor&gt;.&lt;patch&gt;/&lt;build&gt;. You can assign values for the first three, and can filter on all of them.</p> <p> <b>Assignment:</b> For the first three nodes you can assign any positive integer value, including zero, with an upper limit of 2^30-1, or 1073741823 for each node. Image Builder automatically assigns the build number to the fourth node.</p> <p> <b>Patterns:</b> You can use any numeric pattern that adheres to the assignment requirements for the nodes that you can assign. For example, you might choose a software version pattern, such as 1.0.0, or a date, such as 2021.01.01.</p> <p> <b>Filtering:</b> With semantic versioning, you have the flexibility to use wildcards (x) to specify the most recent versions or nodes when selecting the base image or components for your recipe. When you use a wildcard in any node, all nodes to the right of the first wildcard must also be wildcards.</p> </note>',
          ),
        ),
      ]),
      platform: v.intersect([
        PlatformSchema,
        v.pipe(
          v.any(),
          v.description('The image operating system platform, such as Linux or Windows.'),
        ),
      ]),
      enhancedImageMetadataEnabled: v.intersect([
        NullableBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether Image Builder collects additional information about the image, such as the operating system (OS) version and package list.',
          ),
        ),
      ]),
      osVersion: v.intersect([
        OsVersionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The operating system version for instances that launch from this image. For example, Amazon Linux 2, Ubuntu 18, or Microsoft Windows Server 2019.',
          ),
        ),
      ]),
      state: v.intersect([
        ImageStateSchema,
        v.pipe(v.any(), v.description('The state of the image.')),
      ]),
      imageRecipe: v.intersect([
        ImageRecipeSchema,
        v.pipe(
          v.any(),
          v.description(
            'For images that distribute an AMI, this is the image recipe that Image Builder used to create the image. For container images, this is empty.',
          ),
        ),
      ]),
      containerRecipe: v.intersect([
        ContainerRecipeSchema,
        v.pipe(
          v.any(),
          v.description(
            'For container images, this is the container recipe that Image Builder used to create the image. For images that distribute an AMI, this is empty.',
          ),
        ),
      ]),
      sourcePipelineName: v.intersect([
        ResourceNameSchema,
        v.pipe(v.any(), v.description('The name of the image pipeline that created this image.')),
      ]),
      sourcePipelineArn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the image pipeline that created this image.',
          ),
        ),
      ]),
      infrastructureConfiguration: v.intersect([
        InfrastructureConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('The infrastructure that Image Builder used to create this image.'),
        ),
      ]),
      distributionConfiguration: v.intersect([
        DistributionConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The distribution configuration that Image Builder used to create this image.',
          ),
        ),
      ]),
      imageTestsConfiguration: v.intersect([
        ImageTestsConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('The image tests that ran when that Image Builder created this image.'),
        ),
      ]),
      dateCreated: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('The date on which Image Builder created this image.')),
      ]),
      outputResources: v.intersect([
        OutputResourcesSchema,
        v.pipe(
          v.any(),
          v.description('The output resources that Image Builder produces for this image.'),
        ),
      ]),
      tags: v.intersect([
        TagMapSchema,
        v.pipe(v.any(), v.description('The tags that apply to this image.')),
      ]),
      buildType: v.intersect([
        BuildTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Indicates the type of build that created this image. The build can be initiated in the following ways:</p> <ul> <li> <p> <b>USER_INITIATED</b> – A manual pipeline build request.</p> </li> <li> <p> <b>SCHEDULED</b> – A pipeline build initiated by a cron expression in the Image Builder pipeline, or from EventBridge.</p> </li> <li> <p> <b>IMPORT</b> – A VM import created the image to use as the base image for the recipe.</p> </li> </ul>',
          ),
        ),
      ]),
      imageSource: v.intersect([
        ImageSourceSchema,
        v.pipe(
          v.any(),
          v.description(
            'The origin of the base image that Image Builder used to build this image.',
          ),
        ),
      ]),
      scanState: v.intersect([
        ImageScanStateSchema,
        v.pipe(
          v.any(),
          v.description('Contains information about the current state of scans for this image.'),
        ),
      ]),
      imageScanningConfiguration: v.intersect([
        ImageScanningConfigurationSchema,
        v.pipe(v.any(), v.description('Contains settings for vulnerability scans.')),
      ]),
    }),
  ),
  v.description(
    'An Image Builder image. You must specify exactly one recipe for the image – either a container recipe (<code>containerRecipe</code>), which creates a container image, or an image recipe (<code>imageRecipe</code>), which creates an AMI.',
  ),
)

export type Image = v.InferOutput<typeof ImageSchema>

export const GetImageResponseSchema = v.partial(
  v.object({
    requestId: v.intersect([
      NonEmptyStringSchema,
      v.pipe(v.any(), v.description('The request ID that uniquely identifies this request.')),
    ]),
    image: v.intersect([ImageSchema, v.pipe(v.any(), v.description('The image object.'))]),
  }),
)

export type GetImageResponse = v.InferOutput<typeof GetImageResponseSchema>

export const ScheduleSchema = v.pipe(
  v.partial(
    v.object({
      scheduleExpression: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The cron expression determines how often EC2 Image Builder evaluates your <code>pipelineExecutionStartCondition</code>.</p> <p>For information on how to format a cron expression in Image Builder, see <a href="https://docs.aws.amazon.com/imagebuilder/latest/userguide/image-builder-cron.html">Use cron expressions in EC2 Image Builder</a>.</p>',
          ),
        ),
      ]),
      timezone: v.intersect([
        TimezoneSchema,
        v.pipe(
          v.any(),
          v.description(
            'The timezone that applies to the scheduling expression. For example, "Etc/UTC", "America/Los_Angeles" in the <a href="https://www.joda.org/joda-time/timezones.html">IANA timezone format</a>. If not specified this defaults to UTC.',
          ),
        ),
      ]),
      pipelineExecutionStartCondition: v.intersect([
        PipelineExecutionStartConditionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The condition configures when the pipeline should trigger a new image build. When the <code>pipelineExecutionStartCondition</code> is set to <code>EXPRESSION_MATCH_AND_DEPENDENCY_UPDATES_AVAILABLE</code>, and you use semantic version filters on the base image or components in your image recipe, EC2 Image Builder will build a new image only when there are new versions of the image or components in your recipe that match the semantic version filter. When it is set to <code>EXPRESSION_MATCH_ONLY</code>, it will build a new image every time the CRON expression matches the current time. For semantic version syntax, see <a href="https://docs.aws.amazon.com/imagebuilder/latest/APIReference/API_CreateComponent.html">CreateComponent</a> in the <i> EC2 Image Builder API Reference</i>.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'A schedule configures how often and when a pipeline will automatically create a new image.',
  ),
)

export type Schedule = v.InferOutput<typeof ScheduleSchema>

export const PipelineStatusSchema = v.picklist(['DISABLED', 'ENABLED'])

export type PipelineStatus = v.InferOutput<typeof PipelineStatusSchema>

export const ImagePipelineSchema = v.pipe(
  v.partial(
    v.object({
      arn: v.intersect([
        ImageBuilderArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the image pipeline.')),
      ]),
      name: v.intersect([
        ResourceNameSchema,
        v.pipe(v.any(), v.description('The name of the image pipeline.')),
      ]),
      description: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The description of the image pipeline.')),
      ]),
      platform: v.intersect([
        PlatformSchema,
        v.pipe(v.any(), v.description('The platform of the image pipeline.')),
      ]),
      enhancedImageMetadataEnabled: v.intersect([
        NullableBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Collects additional information about the image being created, including the operating system (OS) version and package list. This information is used to enhance the overall experience of using EC2 Image Builder. Enabled by default.',
          ),
        ),
      ]),
      imageRecipeArn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the image recipe associated with this image pipeline.',
          ),
        ),
      ]),
      containerRecipeArn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the container recipe that is used for this pipeline.',
          ),
        ),
      ]),
      infrastructureConfigurationArn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the infrastructure configuration associated with this image pipeline.',
          ),
        ),
      ]),
      distributionConfigurationArn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the distribution configuration associated with this image pipeline.',
          ),
        ),
      ]),
      imageTestsConfiguration: v.intersect([
        ImageTestsConfigurationSchema,
        v.pipe(v.any(), v.description('The image tests configuration of the image pipeline.')),
      ]),
      schedule: v.intersect([
        ScheduleSchema,
        v.pipe(v.any(), v.description('The schedule of the image pipeline.')),
      ]),
      status: v.intersect([
        PipelineStatusSchema,
        v.pipe(v.any(), v.description('The status of the image pipeline.')),
      ]),
      dateCreated: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('The date on which this image pipeline was created.')),
      ]),
      dateUpdated: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('The date on which this image pipeline was last updated.')),
      ]),
      dateLastRun: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('This is no longer supported, and does not return a value.')),
      ]),
      dateNextRun: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('This is no longer supported, and does not return a value.')),
      ]),
      tags: v.intersect([
        TagMapSchema,
        v.pipe(v.any(), v.description('The tags of this image pipeline.')),
      ]),
      imageScanningConfiguration: v.intersect([
        ImageScanningConfigurationSchema,
        v.pipe(v.any(), v.description('Contains settings for vulnerability scans.')),
      ]),
    }),
  ),
  v.description('Details of an image pipeline.'),
)

export type ImagePipeline = v.InferOutput<typeof ImagePipelineSchema>

export const GetImagePipelineResponseSchema = v.partial(
  v.object({
    requestId: v.intersect([
      NonEmptyStringSchema,
      v.pipe(v.any(), v.description('The request ID that uniquely identifies this request.')),
    ]),
    imagePipeline: v.intersect([
      ImagePipelineSchema,
      v.pipe(v.any(), v.description('The image pipeline object.')),
    ]),
  }),
)

export type GetImagePipelineResponse = v.InferOutput<typeof GetImagePipelineResponseSchema>

export const GetImagePolicyResponseSchema = v.partial(
  v.object({
    requestId: v.intersect([
      NonEmptyStringSchema,
      v.pipe(v.any(), v.description('The request ID that uniquely identifies this request.')),
    ]),
    policy: v.intersect([
      ResourcePolicyDocumentSchema,
      v.pipe(v.any(), v.description('The image policy object.')),
    ]),
  }),
)

export type GetImagePolicyResponse = v.InferOutput<typeof GetImagePolicyResponseSchema>

export const GetImageRecipeResponseSchema = v.partial(
  v.object({
    requestId: v.intersect([
      NonEmptyStringSchema,
      v.pipe(v.any(), v.description('The request ID that uniquely identifies this request.')),
    ]),
    imageRecipe: v.intersect([
      ImageRecipeSchema,
      v.pipe(v.any(), v.description('The image recipe object.')),
    ]),
  }),
)

export type GetImageRecipeResponse = v.InferOutput<typeof GetImageRecipeResponseSchema>

export const GetImageRecipePolicyResponseSchema = v.partial(
  v.object({
    requestId: v.intersect([
      NonEmptyStringSchema,
      v.pipe(v.any(), v.description('The request ID that uniquely identifies this request.')),
    ]),
    policy: v.intersect([
      ResourcePolicyDocumentSchema,
      v.pipe(v.any(), v.description('The image recipe policy object.')),
    ]),
  }),
)

export type GetImageRecipePolicyResponse = v.InferOutput<typeof GetImageRecipePolicyResponseSchema>

export const GetInfrastructureConfigurationResponseSchema = v.pipe(
  v.partial(
    v.object({
      requestId: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The request ID that uniquely identifies this request.')),
      ]),
      infrastructureConfiguration: v.intersect([
        InfrastructureConfigurationSchema,
        v.pipe(v.any(), v.description('The infrastructure configuration object.')),
      ]),
    }),
  ),
  v.description('GetInfrastructureConfiguration response object.'),
)

export type GetInfrastructureConfigurationResponse = v.InferOutput<
  typeof GetInfrastructureConfigurationResponseSchema
>

export const WorkflowBuildVersionArnSchema = v.pipe(
  v.string(),
  v.regex(
    /^arn:aws(?:-[a-z]+)*:imagebuilder:[a-z]{2,}(?:-[a-z]+)+-[0-9]+:(?:[0-9]{12}|aws):workflow\/(build|test|distribution)\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+\/[0-9]+$/,
  ),
  v.maxCodePoints(1024),
)

export type WorkflowBuildVersionArn = v.InferOutput<typeof WorkflowBuildVersionArnSchema>

export const WorkflowExecutionIdSchema = v.pipe(
  v.string(),
  v.regex(/^wf-[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/),
)

export type WorkflowExecutionId = v.InferOutput<typeof WorkflowExecutionIdSchema>

export const WorkflowTypeSchema = v.picklist(['BUILD', 'TEST', 'DISTRIBUTION'])

export type WorkflowType = v.InferOutput<typeof WorkflowTypeSchema>

export const WorkflowExecutionStatusSchema = v.picklist([
  'PENDING',
  'SKIPPED',
  'RUNNING',
  'COMPLETED',
  'FAILED',
  'ROLLBACK_IN_PROGRESS',
  'ROLLBACK_COMPLETED',
])

export type WorkflowExecutionStatus = v.InferOutput<typeof WorkflowExecutionStatusSchema>

export const WorkflowExecutionMessageSchema = v.pipe(
  v.string(),
  v.minCodePoints(0),
  v.maxCodePoints(500),
)

export type WorkflowExecutionMessage = v.InferOutput<typeof WorkflowExecutionMessageSchema>

export const WorkflowStepCountSchema = v.pipe(v.number(), v.integer())

export type WorkflowStepCount = v.InferOutput<typeof WorkflowStepCountSchema>

export const GetWorkflowExecutionResponseSchema = v.partial(
  v.object({
    requestId: v.intersect([
      NonEmptyStringSchema,
      v.pipe(v.any(), v.description('The request ID that uniquely identifies this request.')),
    ]),
    workflowBuildVersionArn: v.intersect([
      WorkflowBuildVersionArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the build version for the Image Builder workflow resource that defines the specified runtime instance of the workflow.',
        ),
      ),
    ]),
    workflowExecutionId: v.intersect([
      WorkflowExecutionIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The unique identifier that Image Builder assigned to keep track of runtime details when it ran the workflow.',
        ),
      ),
    ]),
    imageBuildVersionArn: v.intersect([
      ImageBuildVersionArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the image resource build version that the specified runtime instance of the workflow created.',
        ),
      ),
    ]),
    type: v.intersect([
      WorkflowTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The type of workflow that Image Builder ran for the specified runtime instance of the workflow.',
        ),
      ),
    ]),
    status: v.intersect([
      WorkflowExecutionStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          'The current runtime status for the specified runtime instance of the workflow.',
        ),
      ),
    ]),
    message: v.intersect([
      WorkflowExecutionMessageSchema,
      v.pipe(
        v.any(),
        v.description(
          'The output message from the specified runtime instance of the workflow, if applicable.',
        ),
      ),
    ]),
    totalStepCount: v.intersect([
      WorkflowStepCountSchema,
      v.pipe(
        v.any(),
        v.description(
          'The total number of steps in the specified runtime instance of the workflow that ran. This number should equal the sum of the step counts for steps that succeeded, were skipped, and failed.',
        ),
      ),
    ]),
    totalStepsSucceeded: v.intersect([
      WorkflowStepCountSchema,
      v.pipe(
        v.any(),
        v.description(
          'A runtime count for the number of steps that ran successfully in the specified runtime instance of the workflow.',
        ),
      ),
    ]),
    totalStepsFailed: v.intersect([
      WorkflowStepCountSchema,
      v.pipe(
        v.any(),
        v.description(
          'A runtime count for the number of steps that failed in the specified runtime instance of the workflow.',
        ),
      ),
    ]),
    totalStepsSkipped: v.intersect([
      WorkflowStepCountSchema,
      v.pipe(
        v.any(),
        v.description(
          'A runtime count for the number of steps that were skipped in the specified runtime instance of the workflow.',
        ),
      ),
    ]),
    startTime: v.intersect([
      DateTimeSchema,
      v.pipe(
        v.any(),
        v.description('The timestamp when the specified runtime instance of the workflow started.'),
      ),
    ]),
    endTime: v.intersect([
      DateTimeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The timestamp when the specified runtime instance of the workflow finished.',
        ),
      ),
    ]),
  }),
)

export type GetWorkflowExecutionResponse = v.InferOutput<typeof GetWorkflowExecutionResponseSchema>

export const WorkflowStepExecutionIdSchema = v.pipe(
  v.string(),
  v.regex(/^step-[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/),
)

export type WorkflowStepExecutionId = v.InferOutput<typeof WorkflowStepExecutionIdSchema>

export const WorkflowStepNameSchema = v.pipe(v.string(), v.regex(/^[A-Za-z][A-Za-z0-9-_]{1,99}$/))

export type WorkflowStepName = v.InferOutput<typeof WorkflowStepNameSchema>

export const WorkflowStepDescriptionSchema = v.pipe(
  v.string(),
  v.minCodePoints(0),
  v.maxCodePoints(500),
)

export type WorkflowStepDescription = v.InferOutput<typeof WorkflowStepDescriptionSchema>

export const WorkflowStepActionSchema = v.pipe(v.string(), v.regex(/^[A-Za-z][A-Za-z0-9-_]{1,99}$/))

export type WorkflowStepAction = v.InferOutput<typeof WorkflowStepActionSchema>

export const WorkflowStepExecutionStatusSchema = v.picklist([
  'PENDING',
  'SKIPPED',
  'RUNNING',
  'COMPLETED',
  'FAILED',
])

export type WorkflowStepExecutionStatus = v.InferOutput<typeof WorkflowStepExecutionStatusSchema>

export const WorkflowStepExecutionRollbackStatusSchema = v.picklist([
  'RUNNING',
  'COMPLETED',
  'SKIPPED',
  'FAILED',
])

export type WorkflowStepExecutionRollbackStatus = v.InferOutput<
  typeof WorkflowStepExecutionRollbackStatusSchema
>

export const WorkflowStepMessageSchema = v.pipe(
  v.string(),
  v.minCodePoints(0),
  v.maxCodePoints(500),
)

export type WorkflowStepMessage = v.InferOutput<typeof WorkflowStepMessageSchema>

export const WorkflowStepInputsSchema = v.string()

export type WorkflowStepInputs = v.InferOutput<typeof WorkflowStepInputsSchema>

export const WorkflowStepOutputsSchema = v.string()

export type WorkflowStepOutputs = v.InferOutput<typeof WorkflowStepOutputsSchema>

export const WorkflowStepTimeoutSecondsIntegerSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(0),
  v.maxValue(43200),
)

export type WorkflowStepTimeoutSecondsInteger = v.InferOutput<
  typeof WorkflowStepTimeoutSecondsIntegerSchema
>

export const GetWorkflowStepExecutionResponseSchema = v.partial(
  v.object({
    requestId: v.intersect([
      NonEmptyStringSchema,
      v.pipe(v.any(), v.description('The request ID that uniquely identifies this request.')),
    ]),
    stepExecutionId: v.intersect([
      WorkflowStepExecutionIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The unique identifier for the runtime version of the workflow step that you specified in the request.',
        ),
      ),
    ]),
    workflowBuildVersionArn: v.intersect([
      WorkflowBuildVersionArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the build version for the Image Builder workflow resource that defines this workflow step.',
        ),
      ),
    ]),
    workflowExecutionId: v.intersect([
      WorkflowExecutionIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The unique identifier that Image Builder assigned to keep track of runtime details when it ran the workflow.',
        ),
      ),
    ]),
    imageBuildVersionArn: v.intersect([
      ImageBuildVersionArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the image resource build version that the specified runtime instance of the workflow step creates.',
        ),
      ),
    ]),
    name: v.intersect([
      WorkflowStepNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the specified runtime instance of the workflow step.'),
      ),
    ]),
    description: v.intersect([
      WorkflowStepDescriptionSchema,
      v.pipe(v.any(), v.description('Describes the specified workflow step.')),
    ]),
    action: v.intersect([
      WorkflowStepActionSchema,
      v.pipe(v.any(), v.description('The name of the action that the specified step performs.')),
    ]),
    status: v.intersect([
      WorkflowStepExecutionStatusSchema,
      v.pipe(
        v.any(),
        v.description('The current status for the specified runtime version of the workflow step.'),
      ),
    ]),
    rollbackStatus: v.intersect([
      WorkflowStepExecutionRollbackStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          'Reports on the rollback status of the specified runtime version of the workflow step, if applicable.',
        ),
      ),
    ]),
    message: v.intersect([
      WorkflowStepMessageSchema,
      v.pipe(
        v.any(),
        v.description(
          'The output message from the specified runtime instance of the workflow step, if applicable.',
        ),
      ),
    ]),
    inputs: v.intersect([
      WorkflowStepInputsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Input parameters that Image Builder provided for the specified runtime instance of the workflow step.',
        ),
      ),
    ]),
    outputs: v.intersect([
      WorkflowStepOutputsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The file names that the specified runtime version of the workflow step created as output.',
        ),
      ),
    ]),
    startTime: v.intersect([
      DateTimeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The timestamp when the specified runtime version of the workflow step started.',
        ),
      ),
    ]),
    endTime: v.intersect([
      DateTimeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The timestamp when the specified runtime instance of the workflow step finished.',
        ),
      ),
    ]),
    onFailure: v.intersect([
      NonEmptyStringSchema,
      v.pipe(v.any(), v.description('The action to perform if the workflow step fails.')),
    ]),
    timeoutSeconds: v.intersect([
      WorkflowStepTimeoutSecondsIntegerSchema,
      v.pipe(
        v.any(),
        v.description('The maximum duration in seconds for this step to complete its action.'),
      ),
    ]),
  }),
)

export type GetWorkflowStepExecutionResponse = v.InferOutput<
  typeof GetWorkflowStepExecutionResponseSchema
>

export const ImportComponentResponseSchema = v.partial(
  v.object({
    requestId: v.intersect([
      NonEmptyStringSchema,
      v.pipe(v.any(), v.description('The request ID that uniquely identifies this request.')),
    ]),
    clientToken: v.intersect([
      ClientTokenSchema,
      v.pipe(v.any(), v.description('The idempotency token used to make this request idempotent.')),
    ]),
    componentBuildVersionArn: v.intersect([
      ComponentBuildVersionArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the imported component.')),
    ]),
  }),
)

export type ImportComponentResponse = v.InferOutput<typeof ImportComponentResponseSchema>

export const ImportVmImageResponseSchema = v.partial(
  v.object({
    requestId: v.intersect([
      NonEmptyStringSchema,
      v.pipe(v.any(), v.description('The request ID that uniquely identifies this request.')),
    ]),
    imageArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the AMI that was created during the VM import process. This AMI is used as the base image for the recipe that imported the VM.',
        ),
      ),
    ]),
    clientToken: v.intersect([
      ClientTokenSchema,
      v.pipe(v.any(), v.description('The idempotency token that was used for this request.')),
    ]),
  }),
)

export type ImportVmImageResponse = v.InferOutput<typeof ImportVmImageResponseSchema>

export const ComponentSummarySchema = v.pipe(
  v.partial(
    v.object({
      arn: v.intersect([
        ImageBuilderArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the component.')),
      ]),
      name: v.intersect([
        ResourceNameSchema,
        v.pipe(v.any(), v.description('The name of the component.')),
      ]),
      version: v.intersect([
        VersionNumberSchema,
        v.pipe(v.any(), v.description('The version of the component.')),
      ]),
      platform: v.intersect([
        PlatformSchema,
        v.pipe(v.any(), v.description('The operating system platform of the component.')),
      ]),
      supportedOsVersions: v.intersect([
        OsVersionListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The operating system (OS) version that the component supports. If the OS information is available, Image Builder performs a prefix match against the base image OS version during image recipe creation.',
          ),
        ),
      ]),
      state: v.intersect([
        ComponentStateSchema,
        v.pipe(v.any(), v.description('Describes the current status of the component.')),
      ]),
      type: v.intersect([
        ComponentTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The component type specifies whether Image Builder uses the component to build the image or only to test it.',
          ),
        ),
      ]),
      owner: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The owner of the component.')),
      ]),
      description: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The description of the component.')),
      ]),
      changeDescription: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description('The change description for the current version of the component.'),
        ),
      ]),
      dateCreated: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('The original creation date of the component.')),
      ]),
      tags: v.intersect([
        TagMapSchema,
        v.pipe(v.any(), v.description('The tags that apply to the component.')),
      ]),
      publisher: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Contains the name of the publisher if this is a third-party component. Otherwise, this property is empty.',
          ),
        ),
      ]),
      obfuscate: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether component source is hidden from view in the console, and from component detail results for API, CLI, or SDK operations.',
          ),
        ),
      ]),
    }),
  ),
  v.description('A high-level summary of a component.'),
)

export type ComponentSummary = v.InferOutput<typeof ComponentSummarySchema>

export const ComponentSummaryListSchema = v.array(ComponentSummarySchema)

export type ComponentSummaryList = v.InferOutput<typeof ComponentSummaryListSchema>

export const PaginationTokenSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(65535))

export type PaginationToken = v.InferOutput<typeof PaginationTokenSchema>

export const ListComponentBuildVersionsResponseSchema = v.partial(
  v.object({
    requestId: v.intersect([
      NonEmptyStringSchema,
      v.pipe(v.any(), v.description('The request ID that uniquely identifies this request.')),
    ]),
    componentSummaryList: v.intersect([
      ComponentSummaryListSchema,
      v.pipe(
        v.any(),
        v.description('The list of component summaries for the specified semantic version.'),
      ),
    ]),
    nextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "The next token used for paginated responses. When this field isn't empty, there are additional elements that the service has'ot included in this request. Use this token with the next request to retrieve additional objects.",
        ),
      ),
    ]),
  }),
)

export type ListComponentBuildVersionsResponse = v.InferOutput<
  typeof ListComponentBuildVersionsResponseSchema
>

export const InvalidPaginationTokenExceptionSchema = v.any()

export type InvalidPaginationTokenException = v.InferOutput<
  typeof InvalidPaginationTokenExceptionSchema
>

export const ComponentVersionSchema = v.pipe(
  v.partial(
    v.object({
      arn: v.intersect([
        ImageBuilderArnSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The Amazon Resource Name (ARN) of the component.</p> <note> <p>Semantic versioning is included in each object's Amazon Resource Name (ARN), at the level that applies to that object as follows:</p> <ol> <li> <p>Versionless ARNs and Name ARNs do not include specific values in any of the nodes. The nodes are either left off entirely, or they are specified as wildcards, for example: x.x.x.</p> </li> <li> <p>Version ARNs have only the first three nodes: &lt;major&gt;.&lt;minor&gt;.&lt;patch&gt;</p> </li> <li> <p>Build version ARNs have all four nodes, and point to a specific build for a specific version of an object.</p> </li> </ol> </note>",
          ),
        ),
      ]),
      name: v.intersect([
        ResourceNameSchema,
        v.pipe(v.any(), v.description('The name of the component.')),
      ]),
      version: v.intersect([
        VersionNumberSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The semantic version of the component.</p> <note> <p>The semantic version has four nodes: &lt;major&gt;.&lt;minor&gt;.&lt;patch&gt;/&lt;build&gt;. You can assign values for the first three, and can filter on all of them.</p> <p> <b>Assignment:</b> For the first three nodes you can assign any positive integer value, including zero, with an upper limit of 2^30-1, or 1073741823 for each node. Image Builder automatically assigns the build number to the fourth node.</p> <p> <b>Patterns:</b> You can use any numeric pattern that adheres to the assignment requirements for the nodes that you can assign. For example, you might choose a software version pattern, such as 1.0.0, or a date, such as 2021.01.01.</p> <p> <b>Filtering:</b> With semantic versioning, you have the flexibility to use wildcards (x) to specify the most recent versions or nodes when selecting the base image or components for your recipe. When you use a wildcard in any node, all nodes to the right of the first wildcard must also be wildcards.</p> </note>',
          ),
        ),
      ]),
      description: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The description of the component.')),
      ]),
      platform: v.intersect([
        PlatformSchema,
        v.pipe(v.any(), v.description('The platform of the component.')),
      ]),
      supportedOsVersions: v.intersect([
        OsVersionListSchema,
        v.pipe(
          v.any(),
          v.description(
            'he operating system (OS) version supported by the component. If the OS information is available, a prefix match is performed against the base image OS version during image recipe creation.',
          ),
        ),
      ]),
      type: v.intersect([
        ComponentTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of the component denotes whether the component is used to build the image or only to test it.',
          ),
        ),
      ]),
      owner: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The owner of the component.')),
      ]),
      dateCreated: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('The date that the component was created.')),
      ]),
    }),
  ),
  v.description(
    'The defining characteristics of a specific version of an Amazon Web Services TOE component.',
  ),
)

export type ComponentVersion = v.InferOutput<typeof ComponentVersionSchema>

export const ComponentVersionListSchema = v.array(ComponentVersionSchema)

export type ComponentVersionList = v.InferOutput<typeof ComponentVersionListSchema>

export const ListComponentsResponseSchema = v.partial(
  v.object({
    requestId: v.intersect([
      NonEmptyStringSchema,
      v.pipe(v.any(), v.description('The request ID that uniquely identifies this request.')),
    ]),
    componentVersionList: v.intersect([
      ComponentVersionListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The list of component semantic versions.</p> <note> <p>The semantic version has four nodes: &lt;major&gt;.&lt;minor&gt;.&lt;patch&gt;/&lt;build&gt;. You can assign values for the first three, and can filter on all of them.</p> </note>',
        ),
      ),
    ]),
    nextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "The next token used for paginated responses. When this field isn't empty, there are additional elements that the service has'ot included in this request. Use this token with the next request to retrieve additional objects.",
        ),
      ),
    ]),
  }),
)

export type ListComponentsResponse = v.InferOutput<typeof ListComponentsResponseSchema>

export const FilterNameSchema = v.pipe(v.string(), v.regex(/^[a-zA-Z]{1,1024}$/))

export type FilterName = v.InferOutput<typeof FilterNameSchema>

export const FilterValueSchema = v.pipe(v.string(), v.regex(/^[0-9a-zA-Z.\/_ :-]{1,1024}$/))

export type FilterValue = v.InferOutput<typeof FilterValueSchema>

export const FilterValuesSchema = v.pipe(
  v.array(FilterValueSchema),
  v.minLength(1),
  v.maxLength(10),
)

export type FilterValues = v.InferOutput<typeof FilterValuesSchema>

export const FilterSchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([
        FilterNameSchema,
        v.pipe(v.any(), v.description('The name of the filter. Filter names are case-sensitive.')),
      ]),
      values: v.intersect([
        FilterValuesSchema,
        v.pipe(v.any(), v.description('The filter values. Filter values are case-sensitive.')),
      ]),
    }),
  ),
  v.description(
    'A filter name and value pair that is used to return a more specific list of results from a list operation. Filters can be used to match a set of resources by specific criteria, such as tags, attributes, or IDs.',
  ),
)

export type Filter = v.InferOutput<typeof FilterSchema>

export const ContainerRecipeSummarySchema = v.pipe(
  v.partial(
    v.object({
      arn: v.intersect([
        ImageBuilderArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the container recipe.')),
      ]),
      containerType: v.intersect([
        ContainerTypeSchema,
        v.pipe(v.any(), v.description('Specifies the type of container, such as "Docker".')),
      ]),
      name: v.intersect([
        ResourceNameSchema,
        v.pipe(v.any(), v.description('The name of the container recipe.')),
      ]),
      platform: v.intersect([
        PlatformSchema,
        v.pipe(
          v.any(),
          v.description('The system platform for the container, such as Windows or Linux.'),
        ),
      ]),
      owner: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The owner of the container recipe.')),
      ]),
      parentImage: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The base image for the container recipe.')),
      ]),
      dateCreated: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('The date when this container recipe was created.')),
      ]),
      tags: v.intersect([
        TagMapSchema,
        v.pipe(v.any(), v.description('Tags that are attached to the container recipe.')),
      ]),
    }),
  ),
  v.description('A summary of a container recipe'),
)

export type ContainerRecipeSummary = v.InferOutput<typeof ContainerRecipeSummarySchema>

export const ContainerRecipeSummaryListSchema = v.array(ContainerRecipeSummarySchema)

export type ContainerRecipeSummaryList = v.InferOutput<typeof ContainerRecipeSummaryListSchema>

export const ListContainerRecipesResponseSchema = v.partial(
  v.object({
    requestId: v.intersect([
      NonEmptyStringSchema,
      v.pipe(v.any(), v.description('The request ID that uniquely identifies this request.')),
    ]),
    containerRecipeSummaryList: v.intersect([
      ContainerRecipeSummaryListSchema,
      v.pipe(v.any(), v.description('The list of container recipes returned for the request.')),
    ]),
    nextToken: v.intersect([
      NonEmptyStringSchema,
      v.pipe(
        v.any(),
        v.description(
          "The next token used for paginated responses. When this field isn't empty, there are additional elements that the service has'ot included in this request. Use this token with the next request to retrieve additional objects.",
        ),
      ),
    ]),
  }),
)

export type ListContainerRecipesResponse = v.InferOutput<typeof ListContainerRecipesResponseSchema>

export const RegionListSchema = v.array(NonEmptyStringSchema)

export type RegionList = v.InferOutput<typeof RegionListSchema>

export const DistributionConfigurationSummarySchema = v.pipe(
  v.partial(
    v.object({
      arn: v.intersect([
        ImageBuilderArnSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the distribution configuration.'),
        ),
      ]),
      name: v.intersect([
        ResourceNameSchema,
        v.pipe(v.any(), v.description('The name of the distribution configuration.')),
      ]),
      description: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The description of the distribution configuration.')),
      ]),
      dateCreated: v.intersect([
        DateTimeSchema,
        v.pipe(
          v.any(),
          v.description('The date on which the distribution configuration was created.'),
        ),
      ]),
      dateUpdated: v.intersect([
        DateTimeSchema,
        v.pipe(
          v.any(),
          v.description('The date on which the distribution configuration was updated.'),
        ),
      ]),
      tags: v.intersect([
        TagMapSchema,
        v.pipe(v.any(), v.description('The tags associated with the distribution configuration.')),
      ]),
      regions: v.intersect([
        RegionListSchema,
        v.pipe(
          v.any(),
          v.description('A list of Regions where the container image is distributed to.'),
        ),
      ]),
    }),
  ),
  v.description('A high-level overview of a distribution configuration.'),
)

export type DistributionConfigurationSummary = v.InferOutput<
  typeof DistributionConfigurationSummarySchema
>

export const DistributionConfigurationSummaryListSchema = v.array(
  DistributionConfigurationSummarySchema,
)

export type DistributionConfigurationSummaryList = v.InferOutput<
  typeof DistributionConfigurationSummaryListSchema
>

export const ListDistributionConfigurationsResponseSchema = v.partial(
  v.object({
    requestId: v.intersect([
      NonEmptyStringSchema,
      v.pipe(v.any(), v.description('The request ID that uniquely identifies this request.')),
    ]),
    distributionConfigurationSummaryList: v.intersect([
      DistributionConfigurationSummaryListSchema,
      v.pipe(v.any(), v.description('The list of distributions.')),
    ]),
    nextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "The next token used for paginated responses. When this field isn't empty, there are additional elements that the service has'ot included in this request. Use this token with the next request to retrieve additional objects.",
        ),
      ),
    ]),
  }),
)

export type ListDistributionConfigurationsResponse = v.InferOutput<
  typeof ListDistributionConfigurationsResponseSchema
>

export const ImageSummarySchema = v.pipe(
  v.partial(
    v.object({
      arn: v.intersect([
        ImageBuilderArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the image.')),
      ]),
      name: v.intersect([
        ResourceNameSchema,
        v.pipe(v.any(), v.description('The name of the image.')),
      ]),
      type: v.intersect([
        ImageTypeSchema,
        v.pipe(
          v.any(),
          v.description('Specifies whether this image produces an AMI or a container image.'),
        ),
      ]),
      version: v.intersect([
        VersionNumberSchema,
        v.pipe(v.any(), v.description('The version of the image.')),
      ]),
      platform: v.intersect([
        PlatformSchema,
        v.pipe(
          v.any(),
          v.description('The image operating system platform, such as Linux or Windows.'),
        ),
      ]),
      osVersion: v.intersect([
        OsVersionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The operating system version of the instances that launch from this image. For example, Amazon Linux 2, Ubuntu 18, or Microsoft Windows Server 2019.',
          ),
        ),
      ]),
      state: v.intersect([
        ImageStateSchema,
        v.pipe(v.any(), v.description('The state of the image.')),
      ]),
      owner: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The owner of the image.')),
      ]),
      dateCreated: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('The date on which Image Builder created this image.')),
      ]),
      outputResources: v.intersect([
        OutputResourcesSchema,
        v.pipe(
          v.any(),
          v.description(
            'The output resources that Image Builder produced when it created this image.',
          ),
        ),
      ]),
      tags: v.intersect([
        TagMapSchema,
        v.pipe(v.any(), v.description('The tags that apply to this image.')),
      ]),
      buildType: v.intersect([
        BuildTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Indicates the type of build that created this image. The build can be initiated in the following ways:</p> <ul> <li> <p> <b>USER_INITIATED</b> – A manual pipeline build request.</p> </li> <li> <p> <b>SCHEDULED</b> – A pipeline build initiated by a cron expression in the Image Builder pipeline, or from EventBridge.</p> </li> <li> <p> <b>IMPORT</b> – A VM import created the image to use as the base image for the recipe.</p> </li> </ul>',
          ),
        ),
      ]),
      imageSource: v.intersect([
        ImageSourceSchema,
        v.pipe(
          v.any(),
          v.description(
            'The origin of the base image that Image Builder used to build this image.',
          ),
        ),
      ]),
    }),
  ),
  v.description('An image summary.'),
)

export type ImageSummary = v.InferOutput<typeof ImageSummarySchema>

export const ImageSummaryListSchema = v.array(ImageSummarySchema)

export type ImageSummaryList = v.InferOutput<typeof ImageSummaryListSchema>

export const ListImageBuildVersionsResponseSchema = v.partial(
  v.object({
    requestId: v.intersect([
      NonEmptyStringSchema,
      v.pipe(v.any(), v.description('The request ID that uniquely identifies this request.')),
    ]),
    imageSummaryList: v.intersect([
      ImageSummaryListSchema,
      v.pipe(v.any(), v.description('The list of image build versions.')),
    ]),
    nextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "The next token used for paginated responses. When this field isn't empty, there are additional elements that the service has'ot included in this request. Use this token with the next request to retrieve additional objects.",
        ),
      ),
    ]),
  }),
)

export type ListImageBuildVersionsResponse = v.InferOutput<
  typeof ListImageBuildVersionsResponseSchema
>

export const ImagePackageSchema = v.pipe(
  v.partial(
    v.object({
      packageName: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the package as reported to the operating system package manager.',
          ),
        ),
      ]),
      packageVersion: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The version of the package as reported to the operating system package manager.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Represents a package installed on an Image Builder image.'),
)

export type ImagePackage = v.InferOutput<typeof ImagePackageSchema>

export const ImagePackageListSchema = v.array(ImagePackageSchema)

export type ImagePackageList = v.InferOutput<typeof ImagePackageListSchema>

export const ListImagePackagesResponseSchema = v.partial(
  v.object({
    requestId: v.intersect([
      NonEmptyStringSchema,
      v.pipe(v.any(), v.description('The request ID that uniquely identifies this request.')),
    ]),
    imagePackageList: v.intersect([
      ImagePackageListSchema,
      v.pipe(v.any(), v.description('The list of Image Packages returned in the response.')),
    ]),
    nextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "The next token used for paginated responses. When this field isn't empty, there are additional elements that the service has'ot included in this request. Use this token with the next request to retrieve additional objects.",
        ),
      ),
    ]),
  }),
)

export type ListImagePackagesResponse = v.InferOutput<typeof ListImagePackagesResponseSchema>

export const ListImagePipelineImagesResponseSchema = v.partial(
  v.object({
    requestId: v.intersect([
      NonEmptyStringSchema,
      v.pipe(v.any(), v.description('The request ID that uniquely identifies this request.')),
    ]),
    imageSummaryList: v.intersect([
      ImageSummaryListSchema,
      v.pipe(v.any(), v.description('The list of images built by this pipeline.')),
    ]),
    nextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "The next token used for paginated responses. When this field isn't empty, there are additional elements that the service has'ot included in this request. Use this token with the next request to retrieve additional objects.",
        ),
      ),
    ]),
  }),
)

export type ListImagePipelineImagesResponse = v.InferOutput<
  typeof ListImagePipelineImagesResponseSchema
>

export const ImagePipelineListSchema = v.array(ImagePipelineSchema)

export type ImagePipelineList = v.InferOutput<typeof ImagePipelineListSchema>

export const ListImagePipelinesResponseSchema = v.partial(
  v.object({
    requestId: v.intersect([
      NonEmptyStringSchema,
      v.pipe(v.any(), v.description('The request ID that uniquely identifies this request.')),
    ]),
    imagePipelineList: v.intersect([
      ImagePipelineListSchema,
      v.pipe(v.any(), v.description('The list of image pipelines.')),
    ]),
    nextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "The next token used for paginated responses. When this field isn't empty, there are additional elements that the service has'ot included in this request. Use this token with the next request to retrieve additional objects.",
        ),
      ),
    ]),
  }),
)

export type ListImagePipelinesResponse = v.InferOutput<typeof ListImagePipelinesResponseSchema>

export const ImageRecipeSummarySchema = v.pipe(
  v.partial(
    v.object({
      arn: v.intersect([
        ImageBuilderArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the image recipe.')),
      ]),
      name: v.intersect([
        ResourceNameSchema,
        v.pipe(v.any(), v.description('The name of the image recipe.')),
      ]),
      platform: v.intersect([
        PlatformSchema,
        v.pipe(v.any(), v.description('The platform of the image recipe.')),
      ]),
      owner: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The owner of the image recipe.')),
      ]),
      parentImage: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The base image of the image recipe.')),
      ]),
      dateCreated: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('The date on which this image recipe was created.')),
      ]),
      tags: v.intersect([
        TagMapSchema,
        v.pipe(v.any(), v.description('The tags of the image recipe.')),
      ]),
    }),
  ),
  v.description('A summary of an image recipe.'),
)

export type ImageRecipeSummary = v.InferOutput<typeof ImageRecipeSummarySchema>

export const ImageRecipeSummaryListSchema = v.array(ImageRecipeSummarySchema)

export type ImageRecipeSummaryList = v.InferOutput<typeof ImageRecipeSummaryListSchema>

export const ListImageRecipesResponseSchema = v.partial(
  v.object({
    requestId: v.intersect([
      NonEmptyStringSchema,
      v.pipe(v.any(), v.description('The request ID that uniquely identifies this request.')),
    ]),
    imageRecipeSummaryList: v.intersect([
      ImageRecipeSummaryListSchema,
      v.pipe(v.any(), v.description('The list of image pipelines.')),
    ]),
    nextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "The next token used for paginated responses. When this field isn't empty, there are additional elements that the service has'ot included in this request. Use this token with the next request to retrieve additional objects.",
        ),
      ),
    ]),
  }),
)

export type ListImageRecipesResponse = v.InferOutput<typeof ListImageRecipesResponseSchema>

export const SeverityCountNumberSchema = v.pipe(v.number(), v.integer())

export type SeverityCountNumber = v.InferOutput<typeof SeverityCountNumberSchema>

export const SeverityCountsSchema = v.pipe(
  v.partial(
    v.object({
      all: v.intersect([
        SeverityCountNumberSchema,
        v.pipe(
          v.any(),
          v.description(
            'The total number of findings across all severity levels for the specified filter.',
          ),
        ),
      ]),
      critical: v.intersect([
        SeverityCountNumberSchema,
        v.pipe(
          v.any(),
          v.description('The number of critical severity findings for the specified filter.'),
        ),
      ]),
      high: v.intersect([
        SeverityCountNumberSchema,
        v.pipe(
          v.any(),
          v.description('The number of high severity findings for the specified filter.'),
        ),
      ]),
      medium: v.intersect([
        SeverityCountNumberSchema,
        v.pipe(
          v.any(),
          v.description('The number of medium severity findings for the specified filter.'),
        ),
      ]),
    }),
  ),
  v.description(
    'Includes counts by severity level for medium severity and higher level findings, plus a total for all of the findings for the specified filter.',
  ),
)

export type SeverityCounts = v.InferOutput<typeof SeverityCountsSchema>

export const AccountAggregationSchema = v.pipe(
  v.partial(
    v.object({
      accountId: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description('Identifies the account that owns the aggregated resource findings.'),
        ),
      ]),
      severityCounts: v.intersect([
        SeverityCountsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Counts by severity level for medium severity and higher level findings, plus a total for all of the findings.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Contains counts of vulnerability findings from image scans that run when you create new Image Builder images, or build new versions of existing images. The vulnerability counts are grouped by severity level. The counts are aggregated across resources to create the final tally for the account that owns them.',
  ),
)

export type AccountAggregation = v.InferOutput<typeof AccountAggregationSchema>

export const ImageAggregationSchema = v.pipe(
  v.partial(
    v.object({
      imageBuildVersionArn: v.intersect([
        ImageBuildVersionArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) that identifies the image for this aggregation.',
          ),
        ),
      ]),
      severityCounts: v.intersect([
        SeverityCountsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Counts by severity level for medium severity and higher level findings, plus a total for all of the findings for the specified image.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains vulnerability counts for a specific image.'),
)

export type ImageAggregation = v.InferOutput<typeof ImageAggregationSchema>

export const ImagePipelineAggregationSchema = v.pipe(
  v.partial(
    v.object({
      imagePipelineArn: v.intersect([
        ImagePipelineArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) that identifies the image pipeline for this aggregation.',
          ),
        ),
      ]),
      severityCounts: v.intersect([
        SeverityCountsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Counts by severity level for medium severity and higher level findings, plus a total for all of the findings for the specified image pipeline.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains vulnerability counts for a specific image pipeline.'),
)

export type ImagePipelineAggregation = v.InferOutput<typeof ImagePipelineAggregationSchema>

export const VulnerabilityIdAggregationSchema = v.pipe(
  v.partial(
    v.object({
      vulnerabilityId: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The vulnerability Id for this set of counts.')),
      ]),
      severityCounts: v.intersect([
        SeverityCountsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Counts by severity level for medium severity and higher level findings, plus a total for all of the findings for the specified vulnerability.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Includes counts of image and pipeline resource findings by vulnerability.'),
)

export type VulnerabilityIdAggregation = v.InferOutput<typeof VulnerabilityIdAggregationSchema>

export const ImageScanFindingAggregationSchema = v.pipe(
  v.partial(
    v.object({
      accountAggregation: v.intersect([
        AccountAggregationSchema,
        v.pipe(
          v.any(),
          v.description('Returns an object that contains severity counts based on an account ID.'),
        ),
      ]),
      imageAggregation: v.intersect([
        ImageAggregationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Returns an object that contains severity counts based on the Amazon Resource Name (ARN) for a specific image.',
          ),
        ),
      ]),
      imagePipelineAggregation: v.intersect([
        ImagePipelineAggregationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Returns an object that contains severity counts based on an image pipeline ARN.',
          ),
        ),
      ]),
      vulnerabilityIdAggregation: v.intersect([
        VulnerabilityIdAggregationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Returns an object that contains severity counts based on vulnerability ID.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'This returns exactly one type of aggregation, based on the filter that Image Builder applies in its API action.',
  ),
)

export type ImageScanFindingAggregation = v.InferOutput<typeof ImageScanFindingAggregationSchema>

export const ImageScanFindingAggregationsListSchema = v.array(ImageScanFindingAggregationSchema)

export type ImageScanFindingAggregationsList = v.InferOutput<
  typeof ImageScanFindingAggregationsListSchema
>

export const ListImageScanFindingAggregationsResponseSchema = v.partial(
  v.object({
    requestId: v.intersect([
      NonEmptyStringSchema,
      v.pipe(v.any(), v.description('The request ID that uniquely identifies this request.')),
    ]),
    aggregationType: v.intersect([
      NonEmptyStringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The aggregation type specifies what type of key is used to group the image scan findings. Image Builder returns results based on the request filter. If you didn\'t specify a filter in the request, the type defaults to <code>accountId</code>.</p> <p class="title"> <b>Aggregation types</b> </p> <ul> <li> <p>accountId</p> </li> <li> <p>imageBuildVersionArn</p> </li> <li> <p>imagePipelineArn</p> </li> <li> <p>vulnerabilityId</p> </li> </ul> <p>Each aggregation includes counts by severity level for medium severity and higher level findings, plus a total for all of the findings for each key value.</p>',
        ),
      ),
    ]),
    responses: v.intersect([
      ImageScanFindingAggregationsListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of image scan finding aggregations that match the filter criteria.',
        ),
      ),
    ]),
    nextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "The next token used for paginated responses. When this field isn't empty, there are additional elements that the service has'ot included in this request. Use this token with the next request to retrieve additional objects.",
        ),
      ),
    ]),
  }),
)

export type ListImageScanFindingAggregationsResponse = v.InferOutput<
  typeof ListImageScanFindingAggregationsResponseSchema
>

export const RemediationRecommendationSchema = v.pipe(
  v.partial(
    v.object({
      text: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description('The recommended course of action to remediate the finding.'),
        ),
      ]),
      url: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A link to more information about the recommended remediation for this vulnerability.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Details about the recommended course of action to remediate the finding.'),
)

export type RemediationRecommendation = v.InferOutput<typeof RemediationRecommendationSchema>

export const RemediationSchema = v.pipe(
  v.partial(
    v.object({
      recommendation: v.intersect([
        RemediationRecommendationSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that contains information about the recommended course of action to remediate the finding.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Information about how to remediate a finding.'),
)

export type Remediation = v.InferOutput<typeof RemediationSchema>

export const DateTimeTimestampSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type DateTimeTimestamp = v.InferOutput<typeof DateTimeTimestampSchema>

export const NonNegativeDoubleSchema = v.pipe(v.number(), v.minValue(0))

export type NonNegativeDouble = v.InferOutput<typeof NonNegativeDoubleSchema>

export const CvssScoreAdjustmentSchema = v.pipe(
  v.partial(
    v.object({
      metric: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description('The metric that Amazon Inspector used to adjust the CVSS score.'),
        ),
      ]),
      reason: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The reason for the CVSS score adjustment.')),
      ]),
    }),
  ),
  v.description(
    'Details about an adjustment that Amazon Inspector made to the CVSS score for a finding.',
  ),
)

export type CvssScoreAdjustment = v.InferOutput<typeof CvssScoreAdjustmentSchema>

export const CvssScoreAdjustmentListSchema = v.array(CvssScoreAdjustmentSchema)

export type CvssScoreAdjustmentList = v.InferOutput<typeof CvssScoreAdjustmentListSchema>

export const CvssScoreDetailsSchema = v.pipe(
  v.partial(
    v.object({
      scoreSource: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The source for the CVSS score.')),
      ]),
      cvssSource: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The source of the finding.')),
      ]),
      version: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The CVSS version that generated the score.')),
      ]),
      score: v.intersect([
        NonNegativeDoubleSchema,
        v.pipe(v.any(), v.description('The CVSS score.')),
      ]),
      scoringVector: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('A vector that measures the severity of the vulnerability.')),
      ]),
      adjustments: v.intersect([
        CvssScoreAdjustmentListSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that contains details about an adjustment that Amazon Inspector made to the CVSS score for the finding.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Details about the source of the score, and the factors that determined the adjustments to create the final score.',
  ),
)

export type CvssScoreDetails = v.InferOutput<typeof CvssScoreDetailsSchema>

export const InspectorScoreDetailsSchema = v.pipe(
  v.partial(
    v.object({
      adjustedCvss: v.intersect([
        CvssScoreDetailsSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that contains details about an adjustment that Amazon Inspector made to the CVSS score for the finding.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Information about the factors that influenced the score that Amazon Inspector assigned for a finding.',
  ),
)

export type InspectorScoreDetails = v.InferOutput<typeof InspectorScoreDetailsSchema>

export const VulnerabilityIdSchema = v.string()

export type VulnerabilityId = v.InferOutput<typeof VulnerabilityIdSchema>

export const SourceLayerHashSchema = v.string()

export type SourceLayerHash = v.InferOutput<typeof SourceLayerHashSchema>

export const PackageEpochSchema = v.pipe(v.number(), v.integer())

export type PackageEpoch = v.InferOutput<typeof PackageEpochSchema>

export const PackageArchitectureSchema = v.string()

export type PackageArchitecture = v.InferOutput<typeof PackageArchitectureSchema>

export const VulnerablePackageSchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The name of the vulnerable package.')),
      ]),
      version: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The version of the vulnerable package.')),
      ]),
      sourceLayerHash: v.intersect([
        SourceLayerHashSchema,
        v.pipe(v.any(), v.description('The source layer hash of the vulnerable package.')),
      ]),
      epoch: v.intersect([
        PackageEpochSchema,
        v.pipe(v.any(), v.description('The epoch of the vulnerable package.')),
      ]),
      release: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The release of the vulnerable package.')),
      ]),
      arch: v.intersect([
        PackageArchitectureSchema,
        v.pipe(v.any(), v.description('The architecture of the vulnerable package.')),
      ]),
      packageManager: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The package manager of the vulnerable package.')),
      ]),
      filePath: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The file path of the vulnerable package.')),
      ]),
      fixedInVersion: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description('The version of the package that contains the vulnerability fix.'),
        ),
      ]),
      remediation: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The code to run in your environment to update packages with a fix available.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Information about a vulnerable package that Amazon Inspector identifies in a finding.',
  ),
)

export type VulnerablePackage = v.InferOutput<typeof VulnerablePackageSchema>

export const VulnerablePackageListSchema = v.array(VulnerablePackageSchema)

export type VulnerablePackageList = v.InferOutput<typeof VulnerablePackageListSchema>

export const CvssScoreSchema = v.pipe(
  v.partial(
    v.object({
      baseScore: v.intersect([
        NonNegativeDoubleSchema,
        v.pipe(v.any(), v.description('The CVSS base score.')),
      ]),
      scoringVector: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The vector string of the CVSS score.')),
      ]),
      version: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The CVSS version that generated the score.')),
      ]),
      source: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The source of the CVSS score.')),
      ]),
    }),
  ),
  v.description(
    'Amazon Inspector generates a risk score for each finding. This score helps you to prioritize findings, to focus on the most critical findings and the most vulnerable resources. The score uses the Common Vulnerability Scoring System (CVSS) format. This format is a modification of the base CVSS score that the National Vulnerability Database (NVD) provides. For more information about severity levels, see <a href="https://docs.aws.amazon.com/inspector/latest/user/findings-understanding-severity.html">Severity levels for Amazon Inspector findings</a> in the <i>Amazon Inspector User Guide</i>.',
  ),
)

export type CvssScore = v.InferOutput<typeof CvssScoreSchema>

export const CvssScoreListSchema = v.array(CvssScoreSchema)

export type CvssScoreList = v.InferOutput<typeof CvssScoreListSchema>

export const VulnerabilityIdListSchema = v.array(VulnerabilityIdSchema)

export type VulnerabilityIdList = v.InferOutput<typeof VulnerabilityIdListSchema>

export const NonEmptyStringListSchema = v.pipe(v.array(NonEmptyStringSchema), v.minLength(1))

export type NonEmptyStringList = v.InferOutput<typeof NonEmptyStringListSchema>

export const PackageVulnerabilityDetailsSchema = v.pipe(
  v.object({
    vulnerabilityId: v.intersect([
      VulnerabilityIdSchema,
      v.pipe(v.any(), v.description('A unique identifier for this vulnerability.')),
    ]),
    vulnerablePackages: v.optional(
      v.intersect([
        VulnerablePackageListSchema,
        v.pipe(v.any(), v.description('The packages that this vulnerability impacts.')),
      ]),
    ),
    source: v.optional(
      v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The source of the vulnerability information.')),
      ]),
    ),
    cvss: v.optional(
      v.intersect([
        CvssScoreListSchema,
        v.pipe(
          v.any(),
          v.description(
            'CVSS scores for one or more vulnerabilities that Amazon Inspector identified for a package.',
          ),
        ),
      ]),
    ),
    relatedVulnerabilities: v.optional(
      v.intersect([
        VulnerabilityIdListSchema,
        v.pipe(
          v.any(),
          v.description('Vulnerabilities that are often related to the findings for the package.'),
        ),
      ]),
    ),
    sourceUrl: v.optional(
      v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('A link to the source of the vulnerability information.')),
      ]),
    ),
    vendorSeverity: v.optional(
      v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description('The severity that the vendor assigned to this vulnerability type.'),
        ),
      ]),
    ),
    vendorCreatedAt: v.optional(
      v.intersect([
        DateTimeTimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            "The date and time when this vulnerability was first added to the vendor's database.",
          ),
        ),
      ]),
    ),
    vendorUpdatedAt: v.optional(
      v.intersect([
        DateTimeTimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time when the vendor last updated this vulnerability in their database.',
          ),
        ),
      ]),
    ),
    referenceUrls: v.optional(
      v.intersect([
        NonEmptyStringListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Links to web pages that contain details about the vulnerabilities that Amazon Inspector identified for the package.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Information about package vulnerability findings.'),
)

export type PackageVulnerabilityDetails = v.InferOutput<typeof PackageVulnerabilityDetailsSchema>

export const ImageScanFindingSchema = v.pipe(
  v.partial(
    v.object({
      awsAccountId: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description("The Amazon Web Services account ID that's associated with the finding."),
        ),
      ]),
      imageBuildVersionArn: v.intersect([
        ImageBuildVersionArnSchema,
        v.pipe(
          v.any(),
          v.description(
            "The Amazon Resource Name (ARN) of the image build version that's associated with the finding.",
          ),
        ),
      ]),
      imagePipelineArn: v.intersect([
        ImagePipelineArnSchema,
        v.pipe(
          v.any(),
          v.description(
            "The Amazon Resource Name (ARN) of the image pipeline that's associated with the finding.",
          ),
        ),
      ]),
      type: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of the finding. Image Builder looks for findings of the type <code>PACKAGE_VULNERABILITY</code> that apply to output images, and excludes other types.',
          ),
        ),
      ]),
      description: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The description of the finding.')),
      ]),
      title: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The title of the finding.')),
      ]),
      remediation: v.intersect([
        RemediationSchema,
        v.pipe(
          v.any(),
          v.description('An object that contains the details about how to remediate the finding.'),
        ),
      ]),
      severity: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The severity of the finding.')),
      ]),
      firstObservedAt: v.intersect([
        DateTimeTimestampSchema,
        v.pipe(v.any(), v.description('The date and time when the finding was first observed.')),
      ]),
      updatedAt: v.intersect([
        DateTimeTimestampSchema,
        v.pipe(v.any(), v.description('The timestamp when the finding was last updated.')),
      ]),
      inspectorScore: v.intersect([
        NonNegativeDoubleSchema,
        v.pipe(v.any(), v.description('The score that Amazon Inspector assigned for the finding.')),
      ]),
      inspectorScoreDetails: v.intersect([
        InspectorScoreDetailsSchema,
        v.pipe(
          v.any(),
          v.description('An object that contains details of the Amazon Inspector score.'),
        ),
      ]),
      packageVulnerabilityDetails: v.intersect([
        PackageVulnerabilityDetailsSchema,
        v.pipe(
          v.any(),
          v.description('An object that contains the details of a package vulnerability finding.'),
        ),
      ]),
      fixAvailable: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Details about whether a fix is available for any of the packages that are identified in the finding through a version update.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains details about a vulnerability scan finding.'),
)

export type ImageScanFinding = v.InferOutput<typeof ImageScanFindingSchema>

export const ImageScanFindingsListSchema = v.pipe(v.array(ImageScanFindingSchema), v.maxLength(25))

export type ImageScanFindingsList = v.InferOutput<typeof ImageScanFindingsListSchema>

export const ListImageScanFindingsResponseSchema = v.partial(
  v.object({
    requestId: v.intersect([
      NonEmptyStringSchema,
      v.pipe(v.any(), v.description('The request ID that uniquely identifies this request.')),
    ]),
    findings: v.intersect([
      ImageScanFindingsListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The image scan findings for your account that meet your request filter criteria.',
        ),
      ),
    ]),
    nextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "The next token used for paginated responses. When this field isn't empty, there are additional elements that the service has'ot included in this request. Use this token with the next request to retrieve additional objects.",
        ),
      ),
    ]),
  }),
)

export type ListImageScanFindingsResponse = v.InferOutput<
  typeof ListImageScanFindingsResponseSchema
>

export const ImageScanFindingsFilterValuesSchema = v.pipe(v.array(FilterValueSchema), v.length(1))

export type ImageScanFindingsFilterValues = v.InferOutput<
  typeof ImageScanFindingsFilterValuesSchema
>

export const ImageScanFindingsFilterSchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([
        FilterNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the image scan finding filter. Filter names are case-sensitive.',
          ),
        ),
      ]),
      values: v.intersect([
        ImageScanFindingsFilterValuesSchema,
        v.pipe(v.any(), v.description('The filter values. Filter values are case-sensitive.')),
      ]),
    }),
  ),
  v.description(
    'A name value pair that Image Builder applies to streamline results from the vulnerability scan findings list action.',
  ),
)

export type ImageScanFindingsFilter = v.InferOutput<typeof ImageScanFindingsFilterSchema>

export const ImageVersionSchema = v.pipe(
  v.partial(
    v.object({
      arn: v.intersect([
        ImageBuilderArnSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The Amazon Resource Name (ARN) of a specific version of an Image Builder image.</p> <note> <p>Semantic versioning is included in each object's Amazon Resource Name (ARN), at the level that applies to that object as follows:</p> <ol> <li> <p>Versionless ARNs and Name ARNs do not include specific values in any of the nodes. The nodes are either left off entirely, or they are specified as wildcards, for example: x.x.x.</p> </li> <li> <p>Version ARNs have only the first three nodes: &lt;major&gt;.&lt;minor&gt;.&lt;patch&gt;</p> </li> <li> <p>Build version ARNs have all four nodes, and point to a specific build for a specific version of an object.</p> </li> </ol> </note>",
          ),
        ),
      ]),
      name: v.intersect([
        ResourceNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of this specific version of an Image Builder image.'),
        ),
      ]),
      type: v.intersect([
        ImageTypeSchema,
        v.pipe(
          v.any(),
          v.description('Specifies whether this image produces an AMI or a container image.'),
        ),
      ]),
      version: v.intersect([
        VersionNumberSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Details for a specific version of an Image Builder image. This version follows the semantic version syntax.</p> <note> <p>The semantic version has four nodes: &lt;major&gt;.&lt;minor&gt;.&lt;patch&gt;/&lt;build&gt;. You can assign values for the first three, and can filter on all of them.</p> <p> <b>Assignment:</b> For the first three nodes you can assign any positive integer value, including zero, with an upper limit of 2^30-1, or 1073741823 for each node. Image Builder automatically assigns the build number to the fourth node.</p> <p> <b>Patterns:</b> You can use any numeric pattern that adheres to the assignment requirements for the nodes that you can assign. For example, you might choose a software version pattern, such as 1.0.0, or a date, such as 2021.01.01.</p> <p> <b>Filtering:</b> With semantic versioning, you have the flexibility to use wildcards (x) to specify the most recent versions or nodes when selecting the base image or components for your recipe. When you use a wildcard in any node, all nodes to the right of the first wildcard must also be wildcards.</p> </note>',
          ),
        ),
      ]),
      platform: v.intersect([
        PlatformSchema,
        v.pipe(
          v.any(),
          v.description(
            'The operating system platform of the image version, for example "Windows" or "Linux".',
          ),
        ),
      ]),
      osVersion: v.intersect([
        OsVersionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The operating system version of the Amazon EC2 build instance. For example, Amazon Linux 2, Ubuntu 18, or Microsoft Windows Server 2019.',
          ),
        ),
      ]),
      owner: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The owner of the image version.')),
      ]),
      dateCreated: v.intersect([
        DateTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date on which this specific version of the Image Builder image was created.',
          ),
        ),
      ]),
      buildType: v.intersect([
        BuildTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Indicates the type of build that created this image. The build can be initiated in the following ways:</p> <ul> <li> <p> <b>USER_INITIATED</b> – A manual pipeline build request.</p> </li> <li> <p> <b>SCHEDULED</b> – A pipeline build initiated by a cron expression in the Image Builder pipeline, or from EventBridge.</p> </li> <li> <p> <b>IMPORT</b> – A VM import created the image to use as the base image for the recipe.</p> </li> </ul>',
          ),
        ),
      ]),
      imageSource: v.intersect([
        ImageSourceSchema,
        v.pipe(
          v.any(),
          v.description(
            'The origin of the base image that Image Builder used to build this image.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The defining characteristics of a specific version of an Image Builder image.'),
)

export type ImageVersion = v.InferOutput<typeof ImageVersionSchema>

export const ImageVersionListSchema = v.array(ImageVersionSchema)

export type ImageVersionList = v.InferOutput<typeof ImageVersionListSchema>

export const ListImagesResponseSchema = v.partial(
  v.object({
    requestId: v.intersect([
      NonEmptyStringSchema,
      v.pipe(v.any(), v.description('The request ID that uniquely identifies this request.')),
    ]),
    imageVersionList: v.intersect([
      ImageVersionListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The list of image semantic versions.</p> <note> <p>The semantic version has four nodes: &lt;major&gt;.&lt;minor&gt;.&lt;patch&gt;/&lt;build&gt;. You can assign values for the first three, and can filter on all of them.</p> <p> <b>Filtering:</b> With semantic versioning, you have the flexibility to use wildcards (x) to specify the most recent versions or nodes when selecting the base image or components for your recipe. When you use a wildcard in any node, all nodes to the right of the first wildcard must also be wildcards.</p> </note>',
        ),
      ),
    ]),
    nextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "The next token used for paginated responses. When this field isn't empty, there are additional elements that the service has'ot included in this request. Use this token with the next request to retrieve additional objects.",
        ),
      ),
    ]),
  }),
)

export type ListImagesResponse = v.InferOutput<typeof ListImagesResponseSchema>

export const InfrastructureConfigurationSummarySchema = v.pipe(
  v.partial(
    v.object({
      arn: v.intersect([
        ImageBuilderArnSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the infrastructure configuration.'),
        ),
      ]),
      name: v.intersect([
        ResourceNameSchema,
        v.pipe(v.any(), v.description('The name of the infrastructure configuration.')),
      ]),
      description: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The description of the infrastructure configuration.')),
      ]),
      dateCreated: v.intersect([
        DateTimeSchema,
        v.pipe(
          v.any(),
          v.description('The date on which the infrastructure configuration was created.'),
        ),
      ]),
      dateUpdated: v.intersect([
        DateTimeSchema,
        v.pipe(
          v.any(),
          v.description('The date on which the infrastructure configuration was last updated.'),
        ),
      ]),
      resourceTags: v.intersect([
        ResourceTagMapSchema,
        v.pipe(v.any(), v.description('The tags attached to the image created by Image Builder.')),
      ]),
      tags: v.intersect([
        TagMapSchema,
        v.pipe(v.any(), v.description('The tags of the infrastructure configuration.')),
      ]),
      instanceTypes: v.intersect([
        InstanceTypeListSchema,
        v.pipe(v.any(), v.description('The instance types of the infrastructure configuration.')),
      ]),
      instanceProfileName: v.intersect([
        InstanceProfileNameTypeSchema,
        v.pipe(v.any(), v.description('The instance profile of the infrastructure configuration.')),
      ]),
    }),
  ),
  v.description('The infrastructure used when building Amazon EC2 AMIs.'),
)

export type InfrastructureConfigurationSummary = v.InferOutput<
  typeof InfrastructureConfigurationSummarySchema
>

export const InfrastructureConfigurationSummaryListSchema = v.array(
  InfrastructureConfigurationSummarySchema,
)

export type InfrastructureConfigurationSummaryList = v.InferOutput<
  typeof InfrastructureConfigurationSummaryListSchema
>

export const ListInfrastructureConfigurationsResponseSchema = v.partial(
  v.object({
    requestId: v.intersect([
      NonEmptyStringSchema,
      v.pipe(v.any(), v.description('The request ID that uniquely identifies this request.')),
    ]),
    infrastructureConfigurationSummaryList: v.intersect([
      InfrastructureConfigurationSummaryListSchema,
      v.pipe(v.any(), v.description('The list of infrastructure configurations.')),
    ]),
    nextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "The next token used for paginated responses. When this field isn't empty, there are additional elements that the service has'ot included in this request. Use this token with the next request to retrieve additional objects.",
        ),
      ),
    ]),
  }),
)

export type ListInfrastructureConfigurationsResponse = v.InferOutput<
  typeof ListInfrastructureConfigurationsResponseSchema
>

export const ListTagsForResourceResponseSchema = v.partial(
  v.object({
    tags: v.intersect([
      TagMapSchema,
      v.pipe(v.any(), v.description('The tags for the specified resource.')),
    ]),
  }),
)

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const InvalidParameterExceptionSchema = v.any()

export type InvalidParameterException = v.InferOutput<typeof InvalidParameterExceptionSchema>

export const WorkflowExecutionMetadataSchema = v.pipe(
  v.partial(
    v.object({
      workflowBuildVersionArn: v.intersect([
        WorkflowBuildVersionArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the workflow resource build version that ran.',
          ),
        ),
      ]),
      workflowExecutionId: v.intersect([
        WorkflowExecutionIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'Unique identifier that Image Builder assigns to keep track of runtime resources each time it runs a workflow.',
          ),
        ),
      ]),
      type: v.intersect([
        WorkflowTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates what type of workflow that Image Builder ran for this runtime instance of the workflow.',
          ),
        ),
      ]),
      status: v.intersect([
        WorkflowExecutionStatusSchema,
        v.pipe(v.any(), v.description('The current runtime status for this workflow.')),
      ]),
      message: v.intersect([
        WorkflowExecutionMessageSchema,
        v.pipe(
          v.any(),
          v.description('The runtime output message from the workflow, if applicable.'),
        ),
      ]),
      totalStepCount: v.intersect([
        WorkflowStepCountSchema,
        v.pipe(
          v.any(),
          v.description(
            'The total number of steps in the workflow. This should equal the sum of the step counts for steps that succeeded, were skipped, and failed.',
          ),
        ),
      ]),
      totalStepsSucceeded: v.intersect([
        WorkflowStepCountSchema,
        v.pipe(
          v.any(),
          v.description(
            'A runtime count for the number of steps in the workflow that ran successfully.',
          ),
        ),
      ]),
      totalStepsFailed: v.intersect([
        WorkflowStepCountSchema,
        v.pipe(
          v.any(),
          v.description('A runtime count for the number of steps in the workflow that failed.'),
        ),
      ]),
      totalStepsSkipped: v.intersect([
        WorkflowStepCountSchema,
        v.pipe(
          v.any(),
          v.description(
            'A runtime count for the number of steps in the workflow that were skipped.',
          ),
        ),
      ]),
      startTime: v.intersect([
        DateTimeSchema,
        v.pipe(
          v.any(),
          v.description('The timestamp when the runtime instance of this workflow started.'),
        ),
      ]),
      endTime: v.intersect([
        DateTimeSchema,
        v.pipe(
          v.any(),
          v.description('The timestamp when this runtime instance of the workflow finished.'),
        ),
      ]),
    }),
  ),
  v.description(
    'Metadata that includes details and status from this runtime instance of the workflow.',
  ),
)

export type WorkflowExecutionMetadata = v.InferOutput<typeof WorkflowExecutionMetadataSchema>

export const WorkflowExecutionsListSchema = v.array(WorkflowExecutionMetadataSchema)

export type WorkflowExecutionsList = v.InferOutput<typeof WorkflowExecutionsListSchema>

export const ImageBuildMessageSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(500))

export type ImageBuildMessage = v.InferOutput<typeof ImageBuildMessageSchema>

export const ListWorkflowExecutionsResponseSchema = v.partial(
  v.object({
    requestId: v.intersect([
      NonEmptyStringSchema,
      v.pipe(v.any(), v.description('The request ID that uniquely identifies this request.')),
    ]),
    workflowExecutions: v.intersect([
      WorkflowExecutionsListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Contains an array of runtime details that represents each time a workflow ran for the requested image build version.',
        ),
      ),
    ]),
    imageBuildVersionArn: v.intersect([
      ImageBuildVersionArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The resource ARN of the image build version for which you requested a list of workflow runtime details.',
        ),
      ),
    ]),
    message: v.intersect([
      ImageBuildMessageSchema,
      v.pipe(v.any(), v.description('The output message from the list action, if applicable.')),
    ]),
    nextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "The next token used for paginated responses. When this field isn't empty, there are additional elements that the service has'ot included in this request. Use this token with the next request to retrieve additional objects.",
        ),
      ),
    ]),
  }),
)

export type ListWorkflowExecutionsResponse = v.InferOutput<
  typeof ListWorkflowExecutionsResponseSchema
>

export const WorkflowStepMetadataSchema = v.pipe(
  v.partial(
    v.object({
      stepExecutionId: v.intersect([
        WorkflowStepExecutionIdSchema,
        v.pipe(
          v.any(),
          v.description('A unique identifier for the workflow step, assigned at runtime.'),
        ),
      ]),
      name: v.intersect([
        WorkflowStepNameSchema,
        v.pipe(v.any(), v.description('The name of the workflow step.')),
      ]),
      description: v.intersect([
        WorkflowStepDescriptionSchema,
        v.pipe(v.any(), v.description('Description of the workflow step.')),
      ]),
      action: v.intersect([
        WorkflowStepActionSchema,
        v.pipe(v.any(), v.description('The step action name.')),
      ]),
      status: v.intersect([
        WorkflowStepExecutionStatusSchema,
        v.pipe(v.any(), v.description('Runtime status for the workflow step.')),
      ]),
      rollbackStatus: v.intersect([
        WorkflowStepExecutionRollbackStatusSchema,
        v.pipe(
          v.any(),
          v.description('Reports on the rollback status of the step, if applicable.'),
        ),
      ]),
      message: v.intersect([
        WorkflowStepMessageSchema,
        v.pipe(
          v.any(),
          v.description('Detailed output message that the workflow step provides at runtime.'),
        ),
      ]),
      inputs: v.intersect([
        WorkflowStepInputsSchema,
        v.pipe(
          v.any(),
          v.description('Input parameters that Image Builder provides for the workflow step.'),
        ),
      ]),
      outputs: v.intersect([
        WorkflowStepOutputsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The file names that the workflow step created as output for this runtime instance of the workflow.',
          ),
        ),
      ]),
      startTime: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('The timestamp when the workflow step started.')),
      ]),
      endTime: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('The timestamp when the workflow step finished.')),
      ]),
    }),
  ),
  v.description('Runtime details and status for the workflow step.'),
)

export type WorkflowStepMetadata = v.InferOutput<typeof WorkflowStepMetadataSchema>

export const WorkflowStepExecutionsListSchema = v.array(WorkflowStepMetadataSchema)

export type WorkflowStepExecutionsList = v.InferOutput<typeof WorkflowStepExecutionsListSchema>

export const ListWorkflowStepExecutionsResponseSchema = v.partial(
  v.object({
    requestId: v.intersect([
      NonEmptyStringSchema,
      v.pipe(v.any(), v.description('The request ID that uniquely identifies this request.')),
    ]),
    steps: v.intersect([
      WorkflowStepExecutionsListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Contains an array of runtime details that represents each step in this runtime instance of the workflow.',
        ),
      ),
    ]),
    workflowBuildVersionArn: v.intersect([
      WorkflowBuildVersionArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The build version ARN for the Image Builder workflow resource that defines the steps for this runtime instance of the workflow.',
        ),
      ),
    ]),
    workflowExecutionId: v.intersect([
      WorkflowExecutionIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The unique identifier that Image Builder assigned to keep track of runtime details when it ran the workflow.',
        ),
      ),
    ]),
    imageBuildVersionArn: v.intersect([
      ImageBuildVersionArnSchema,
      v.pipe(
        v.any(),
        v.description(
          "The image build version resource ARN that's associated with the specified runtime instance of the workflow.",
        ),
      ),
    ]),
    message: v.intersect([
      ImageBuildMessageSchema,
      v.pipe(v.any(), v.description('The output message from the list action, if applicable.')),
    ]),
    nextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "The next token used for paginated responses. When this field isn't empty, there are additional elements that the service has'ot included in this request. Use this token with the next request to retrieve additional objects.",
        ),
      ),
    ]),
  }),
)

export type ListWorkflowStepExecutionsResponse = v.InferOutput<
  typeof ListWorkflowStepExecutionsResponseSchema
>

export const PutComponentPolicyResponseSchema = v.partial(
  v.object({
    requestId: v.intersect([
      NonEmptyStringSchema,
      v.pipe(v.any(), v.description('The request ID that uniquely identifies this request.')),
    ]),
    componentArn: v.intersect([
      ComponentBuildVersionArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the component that this policy was applied to.',
        ),
      ),
    ]),
  }),
)

export type PutComponentPolicyResponse = v.InferOutput<typeof PutComponentPolicyResponseSchema>

export const InvalidParameterValueExceptionSchema = v.any()

export type InvalidParameterValueException = v.InferOutput<
  typeof InvalidParameterValueExceptionSchema
>

export const PutContainerRecipePolicyResponseSchema = v.partial(
  v.object({
    requestId: v.intersect([
      NonEmptyStringSchema,
      v.pipe(v.any(), v.description('The request ID that uniquely identifies this request.')),
    ]),
    containerRecipeArn: v.intersect([
      ContainerRecipeArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the container recipe that this policy was applied to.',
        ),
      ),
    ]),
  }),
)

export type PutContainerRecipePolicyResponse = v.InferOutput<
  typeof PutContainerRecipePolicyResponseSchema
>

export const PutImagePolicyResponseSchema = v.partial(
  v.object({
    requestId: v.intersect([
      NonEmptyStringSchema,
      v.pipe(v.any(), v.description('The request ID that uniquely identifies this request.')),
    ]),
    imageArn: v.intersect([
      ImageBuildVersionArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the image that this policy was applied to.',
        ),
      ),
    ]),
  }),
)

export type PutImagePolicyResponse = v.InferOutput<typeof PutImagePolicyResponseSchema>

export const PutImageRecipePolicyResponseSchema = v.partial(
  v.object({
    requestId: v.intersect([
      NonEmptyStringSchema,
      v.pipe(v.any(), v.description('The request ID that uniquely identifies this request.')),
    ]),
    imageRecipeArn: v.intersect([
      ImageRecipeArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the image recipe that this policy was applied to.',
        ),
      ),
    ]),
  }),
)

export type PutImageRecipePolicyResponse = v.InferOutput<typeof PutImageRecipePolicyResponseSchema>

export const StartImagePipelineExecutionResponseSchema = v.partial(
  v.object({
    requestId: v.intersect([
      NonEmptyStringSchema,
      v.pipe(v.any(), v.description('The request ID that uniquely identifies this request.')),
    ]),
    clientToken: v.intersect([
      ClientTokenSchema,
      v.pipe(v.any(), v.description('The idempotency token used to make this request idempotent.')),
    ]),
    imageBuildVersionArn: v.intersect([
      ImageBuildVersionArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the image that was created by this request.',
        ),
      ),
    ]),
  }),
)

export type StartImagePipelineExecutionResponse = v.InferOutput<
  typeof StartImagePipelineExecutionResponseSchema
>

export const TagResourceResponseSchema = v.partial(v.object({}))

export type TagResourceResponse = v.InferOutput<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = v.partial(v.object({}))

export type UntagResourceResponse = v.InferOutput<typeof UntagResourceResponseSchema>

export const TagKeySchema = v.pipe(
  v.string(),
  v.regex(/^(?!aws:)[a-zA-Z+-=._:\/]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const UpdateDistributionConfigurationResponseSchema = v.partial(
  v.object({
    requestId: v.intersect([
      NonEmptyStringSchema,
      v.pipe(v.any(), v.description('The request ID that uniquely identifies this request.')),
    ]),
    clientToken: v.intersect([
      ClientTokenSchema,
      v.pipe(v.any(), v.description('The idempotency token used to make this request idempotent.')),
    ]),
    distributionConfigurationArn: v.intersect([
      DistributionConfigurationArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the distribution configuration that was updated by this request.',
        ),
      ),
    ]),
  }),
)

export type UpdateDistributionConfigurationResponse = v.InferOutput<
  typeof UpdateDistributionConfigurationResponseSchema
>

export const UpdateImagePipelineResponseSchema = v.partial(
  v.object({
    requestId: v.intersect([
      NonEmptyStringSchema,
      v.pipe(v.any(), v.description('The request ID that uniquely identifies this request.')),
    ]),
    clientToken: v.intersect([
      ClientTokenSchema,
      v.pipe(v.any(), v.description('The idempotency token used to make this request idempotent.')),
    ]),
    imagePipelineArn: v.intersect([
      ImagePipelineArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the image pipeline that was updated by this request.',
        ),
      ),
    ]),
  }),
)

export type UpdateImagePipelineResponse = v.InferOutput<typeof UpdateImagePipelineResponseSchema>

export const UpdateInfrastructureConfigurationResponseSchema = v.partial(
  v.object({
    requestId: v.intersect([
      NonEmptyStringSchema,
      v.pipe(v.any(), v.description('The request ID that uniquely identifies this request.')),
    ]),
    clientToken: v.intersect([
      ClientTokenSchema,
      v.pipe(v.any(), v.description('The idempotency token used to make this request idempotent.')),
    ]),
    infrastructureConfigurationArn: v.intersect([
      InfrastructureConfigurationArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the infrastructure configuration that was updated by this request.',
        ),
      ),
    ]),
  }),
)

export type UpdateInfrastructureConfigurationResponse = v.InferOutput<
  typeof UpdateInfrastructureConfigurationResponseSchema
>

export const CancelImageCreationRequestSchema = v.object({
  imageBuildVersionArn: v.intersect([
    ImageBuildVersionArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the image that you want to cancel creation for.',
      ),
    ),
  ]),
  clientToken: v.intersect([
    ClientTokenSchema,
    v.pipe(
      v.any(),
      v.description(
        'Unique, case-sensitive identifier you provide to ensure idempotency of the request. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/Run_Instance_Idempotency.html">Ensuring idempotency</a> in the <i>Amazon EC2 API Reference</i>.',
      ),
    ),
  ]),
})

export type CancelImageCreationRequest = v.InferOutput<typeof CancelImageCreationRequestSchema>

export const ComponentFormatSchema = v.literal('SHELL')

export type ComponentFormat = v.InferOutput<typeof ComponentFormatSchema>

export const ComponentVersionArnSchema = v.pipe(
  v.string(),
  v.regex(
    /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):component\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+$/,
  ),
)

export type ComponentVersionArn = v.InferOutput<typeof ComponentVersionArnSchema>

export const InlineComponentDataSchema = v.pipe(
  v.string(),
  v.regex(/[^\x00]+/),
  v.minCodePoints(1),
  v.maxCodePoints(16000),
)

export type InlineComponentData = v.InferOutput<typeof InlineComponentDataSchema>

export const UriSchema = v.string()

export type Uri = v.InferOutput<typeof UriSchema>

export const CreateComponentRequestSchema = v.object({
  name: v.intersect([
    ResourceNameSchema,
    v.pipe(v.any(), v.description('The name of the component.')),
  ]),
  semanticVersion: v.intersect([
    VersionNumberSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The semantic version of the component. This version follows the semantic version syntax.</p> <note> <p>The semantic version has four nodes: &lt;major&gt;.&lt;minor&gt;.&lt;patch&gt;/&lt;build&gt;. You can assign values for the first three, and can filter on all of them.</p> <p> <b>Assignment:</b> For the first three nodes you can assign any positive integer value, including zero, with an upper limit of 2^30-1, or 1073741823 for each node. Image Builder automatically assigns the build number to the fourth node.</p> <p> <b>Patterns:</b> You can use any numeric pattern that adheres to the assignment requirements for the nodes that you can assign. For example, you might choose a software version pattern, such as 1.0.0, or a date, such as 2021.01.01.</p> </note>',
      ),
    ),
  ]),
  description: v.optional(
    v.intersect([
      NonEmptyStringSchema,
      v.pipe(v.any(), v.description('Describes the contents of the component.')),
    ]),
  ),
  changeDescription: v.optional(
    v.intersect([
      NonEmptyStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The change description of the component. Describes what change has been made in this version, or what makes this version different from other versions of this component.',
        ),
      ),
    ]),
  ),
  platform: v.intersect([
    PlatformSchema,
    v.pipe(v.any(), v.description('The operating system platform of the component.')),
  ]),
  supportedOsVersions: v.optional(
    v.intersect([
      OsVersionListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The operating system (OS) version supported by the component. If the OS information is available, a prefix match is performed against the base image OS version during image recipe creation.',
        ),
      ),
    ]),
  ),
  data: v.optional(
    v.intersect([
      InlineComponentDataSchema,
      v.pipe(
        v.any(),
        v.description(
          'Component <code>data</code> contains inline YAML document content for the component. Alternatively, you can specify the <code>uri</code> of a YAML document file stored in Amazon S3. However, you cannot specify both properties.',
        ),
      ),
    ]),
  ),
  uri: v.optional(
    v.intersect([
      UriSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The <code>uri</code> of a YAML component document file. This must be an S3 URL (<code>s3://bucket/key</code>), and the requester must have permission to access the S3 bucket it points to. If you use Amazon S3, you can specify component content up to your service quota.</p> <p>Alternatively, you can specify the YAML document inline, using the component <code>data</code> property. You cannot specify both properties.</p>',
        ),
      ),
    ]),
  ),
  kmsKeyId: v.optional(
    v.intersect([
      NonEmptyStringSchema,
      v.pipe(
        v.any(),
        v.description('The ID of the KMS key that is used to encrypt this component.'),
      ),
    ]),
  ),
  tags: v.optional(
    v.intersect([
      TagMapSchema,
      v.pipe(v.any(), v.description('The tags that apply to the component.')),
    ]),
  ),
  clientToken: v.intersect([
    ClientTokenSchema,
    v.pipe(v.any(), v.description('The idempotency token of the component.')),
  ]),
})

export type CreateComponentRequest = v.InferOutput<typeof CreateComponentRequestSchema>

export const InlineDockerFileTemplateSchema = v.pipe(
  v.string(),
  v.regex(/[^\x00]+/),
  v.minCodePoints(1),
  v.maxCodePoints(16000),
)

export type InlineDockerFileTemplate = v.InferOutput<typeof InlineDockerFileTemplateSchema>

export const CreateContainerRecipeRequestSchema = v.object({
  containerType: v.intersect([
    ContainerTypeSchema,
    v.pipe(v.any(), v.description('The type of container to create.')),
  ]),
  name: v.intersect([
    ResourceNameSchema,
    v.pipe(v.any(), v.description('The name of the container recipe.')),
  ]),
  description: v.optional(
    v.intersect([
      NonEmptyStringSchema,
      v.pipe(v.any(), v.description('The description of the container recipe.')),
    ]),
  ),
  semanticVersion: v.intersect([
    VersionNumberSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The semantic version of the container recipe. This version follows the semantic version syntax.</p> <note> <p>The semantic version has four nodes: &lt;major&gt;.&lt;minor&gt;.&lt;patch&gt;/&lt;build&gt;. You can assign values for the first three, and can filter on all of them.</p> <p> <b>Assignment:</b> For the first three nodes you can assign any positive integer value, including zero, with an upper limit of 2^30-1, or 1073741823 for each node. Image Builder automatically assigns the build number to the fourth node.</p> <p> <b>Patterns:</b> You can use any numeric pattern that adheres to the assignment requirements for the nodes that you can assign. For example, you might choose a software version pattern, such as 1.0.0, or a date, such as 2021.01.01.</p> </note>',
      ),
    ),
  ]),
  components: v.intersect([
    ComponentConfigurationListSchema,
    v.pipe(
      v.any(),
      v.description(
        'Components for build and test that are included in the container recipe. Recipes require a minimum of one build component, and can have a maximum of 20 build and test components in any combination.',
      ),
    ),
  ]),
  instanceConfiguration: v.optional(
    v.intersect([
      InstanceConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'A group of options that can be used to configure an instance for building and testing container images.',
        ),
      ),
    ]),
  ),
  dockerfileTemplateData: v.optional(
    v.intersect([
      InlineDockerFileTemplateSchema,
      v.pipe(
        v.any(),
        v.description('The Dockerfile template used to build your image as an inline data blob.'),
      ),
    ]),
  ),
  dockerfileTemplateUri: v.optional(
    v.intersect([
      UriSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon S3 URI for the Dockerfile that will be used to build your container image.',
        ),
      ),
    ]),
  ),
  platformOverride: v.optional(
    v.intersect([
      PlatformSchema,
      v.pipe(
        v.any(),
        v.description('Specifies the operating system platform when you use a custom base image.'),
      ),
    ]),
  ),
  imageOsVersionOverride: v.optional(
    v.intersect([
      NonEmptyStringSchema,
      v.pipe(v.any(), v.description('Specifies the operating system version for the base image.')),
    ]),
  ),
  parentImage: v.intersect([
    NonEmptyStringSchema,
    v.pipe(v.any(), v.description('The base image for the container recipe.')),
  ]),
  tags: v.optional(
    v.intersect([
      TagMapSchema,
      v.pipe(v.any(), v.description('Tags that are attached to the container recipe.')),
    ]),
  ),
  workingDirectory: v.optional(
    v.intersect([
      NonEmptyStringSchema,
      v.pipe(
        v.any(),
        v.description('The working directory for use during build and test workflows.'),
      ),
    ]),
  ),
  targetRepository: v.intersect([
    TargetContainerRepositorySchema,
    v.pipe(v.any(), v.description('The destination repository for the container image.')),
  ]),
  kmsKeyId: v.optional(
    v.intersect([
      NonEmptyStringSchema,
      v.pipe(
        v.any(),
        v.description('Identifies which KMS key is used to encrypt the container image.'),
      ),
    ]),
  ),
  clientToken: v.intersect([
    ClientTokenSchema,
    v.pipe(v.any(), v.description('The client token used to make this request idempotent.')),
  ]),
})

export type CreateContainerRecipeRequest = v.InferOutput<typeof CreateContainerRecipeRequestSchema>

export const CreateDistributionConfigurationRequestSchema = v.object({
  name: v.intersect([
    ResourceNameSchema,
    v.pipe(v.any(), v.description('The name of the distribution configuration.')),
  ]),
  description: v.optional(
    v.intersect([
      NonEmptyStringSchema,
      v.pipe(v.any(), v.description('The description of the distribution configuration.')),
    ]),
  ),
  distributions: v.intersect([
    DistributionListSchema,
    v.pipe(v.any(), v.description('The distributions of the distribution configuration.')),
  ]),
  tags: v.optional(
    v.intersect([
      TagMapSchema,
      v.pipe(v.any(), v.description('The tags of the distribution configuration.')),
    ]),
  ),
  clientToken: v.intersect([
    ClientTokenSchema,
    v.pipe(v.any(), v.description('The idempotency token of the distribution configuration.')),
  ]),
})

export type CreateDistributionConfigurationRequest = v.InferOutput<
  typeof CreateDistributionConfigurationRequestSchema
>

export const CreateImagePipelineRequestSchema = v.object({
  name: v.intersect([
    ResourceNameSchema,
    v.pipe(v.any(), v.description('The name of the image pipeline.')),
  ]),
  description: v.optional(
    v.intersect([
      NonEmptyStringSchema,
      v.pipe(v.any(), v.description('The description of the image pipeline.')),
    ]),
  ),
  imageRecipeArn: v.optional(
    v.intersect([
      ImageRecipeArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the image recipe that will be used to configure images created by this image pipeline.',
        ),
      ),
    ]),
  ),
  containerRecipeArn: v.optional(
    v.intersect([
      ContainerRecipeArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the container recipe that is used to configure images created by this container pipeline.',
        ),
      ),
    ]),
  ),
  infrastructureConfigurationArn: v.intersect([
    InfrastructureConfigurationArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the infrastructure configuration that will be used to build images created by this image pipeline.',
      ),
    ),
  ]),
  distributionConfigurationArn: v.optional(
    v.intersect([
      DistributionConfigurationArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the distribution configuration that will be used to configure and distribute images created by this image pipeline.',
        ),
      ),
    ]),
  ),
  imageTestsConfiguration: v.optional(
    v.intersect([
      ImageTestsConfigurationSchema,
      v.pipe(v.any(), v.description('The image test configuration of the image pipeline.')),
    ]),
  ),
  enhancedImageMetadataEnabled: v.optional(
    v.intersect([
      NullableBooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'Collects additional information about the image being created, including the operating system (OS) version and package list. This information is used to enhance the overall experience of using EC2 Image Builder. Enabled by default.',
        ),
      ),
    ]),
  ),
  schedule: v.optional(
    v.intersect([
      ScheduleSchema,
      v.pipe(v.any(), v.description('The schedule of the image pipeline.')),
    ]),
  ),
  status: v.optional(
    v.intersect([
      PipelineStatusSchema,
      v.pipe(v.any(), v.description('The status of the image pipeline.')),
    ]),
  ),
  tags: v.optional(
    v.intersect([TagMapSchema, v.pipe(v.any(), v.description('The tags of the image pipeline.'))]),
  ),
  clientToken: v.intersect([
    ClientTokenSchema,
    v.pipe(v.any(), v.description('The idempotency token used to make this request idempotent.')),
  ]),
  imageScanningConfiguration: v.optional(
    v.intersect([
      ImageScanningConfigurationSchema,
      v.pipe(v.any(), v.description('Contains settings for vulnerability scans.')),
    ]),
  ),
})

export type CreateImagePipelineRequest = v.InferOutput<typeof CreateImagePipelineRequestSchema>

export const CreateImageRecipeRequestSchema = v.object({
  name: v.intersect([
    ResourceNameSchema,
    v.pipe(v.any(), v.description('The name of the image recipe.')),
  ]),
  description: v.optional(
    v.intersect([
      NonEmptyStringSchema,
      v.pipe(v.any(), v.description('The description of the image recipe.')),
    ]),
  ),
  semanticVersion: v.intersect([
    VersionNumberSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The semantic version of the image recipe. This version follows the semantic version syntax.</p> <note> <p>The semantic version has four nodes: &lt;major&gt;.&lt;minor&gt;.&lt;patch&gt;/&lt;build&gt;. You can assign values for the first three, and can filter on all of them.</p> <p> <b>Assignment:</b> For the first three nodes you can assign any positive integer value, including zero, with an upper limit of 2^30-1, or 1073741823 for each node. Image Builder automatically assigns the build number to the fourth node.</p> <p> <b>Patterns:</b> You can use any numeric pattern that adheres to the assignment requirements for the nodes that you can assign. For example, you might choose a software version pattern, such as 1.0.0, or a date, such as 2021.01.01.</p> </note>',
      ),
    ),
  ]),
  components: v.intersect([
    ComponentConfigurationListSchema,
    v.pipe(v.any(), v.description('The components included in the image recipe.')),
  ]),
  parentImage: v.intersect([
    NonEmptyStringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The base image of the image recipe. The value of the string can be the ARN of the base image or an AMI ID. The format for the ARN follows this example: <code>arn:aws:imagebuilder:us-west-2:aws:image/windows-server-2016-english-full-base-x86/x.x.x</code>. You can provide the specific version that you want to use, or you can use a wildcard in all of the fields. If you enter an AMI ID for the string value, you must have access to the AMI, and the AMI must be in the same Region in which you are using Image Builder.',
      ),
    ),
  ]),
  blockDeviceMappings: v.optional(
    v.intersect([
      InstanceBlockDeviceMappingsSchema,
      v.pipe(v.any(), v.description('The block device mappings of the image recipe.')),
    ]),
  ),
  tags: v.optional(
    v.intersect([TagMapSchema, v.pipe(v.any(), v.description('The tags of the image recipe.'))]),
  ),
  workingDirectory: v.optional(
    v.intersect([
      NonEmptyStringSchema,
      v.pipe(v.any(), v.description('The working directory used during build and test workflows.')),
    ]),
  ),
  additionalInstanceConfiguration: v.optional(
    v.intersect([
      AdditionalInstanceConfigurationSchema,
      v.pipe(
        v.any(),
        v.description('Specify additional settings and launch scripts for your build instances.'),
      ),
    ]),
  ),
  clientToken: v.intersect([
    ClientTokenSchema,
    v.pipe(v.any(), v.description('The idempotency token used to make this request idempotent.')),
  ]),
})

export type CreateImageRecipeRequest = v.InferOutput<typeof CreateImageRecipeRequestSchema>

export const CreateImageRequestSchema = v.object({
  imageRecipeArn: v.optional(
    v.intersect([
      ImageRecipeArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the image recipe that defines how images are configured, tested, and assessed.',
        ),
      ),
    ]),
  ),
  containerRecipeArn: v.optional(
    v.intersect([
      ContainerRecipeArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the container recipe that defines how images are configured and tested.',
        ),
      ),
    ]),
  ),
  distributionConfigurationArn: v.optional(
    v.intersect([
      DistributionConfigurationArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the distribution configuration that defines and configures the outputs of your pipeline.',
        ),
      ),
    ]),
  ),
  infrastructureConfigurationArn: v.intersect([
    InfrastructureConfigurationArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the infrastructure configuration that defines the environment in which your image will be built and tested.',
      ),
    ),
  ]),
  imageTestsConfiguration: v.optional(
    v.intersect([
      ImageTestsConfigurationSchema,
      v.pipe(v.any(), v.description('The image tests configuration of the image.')),
    ]),
  ),
  enhancedImageMetadataEnabled: v.optional(
    v.intersect([
      NullableBooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'Collects additional information about the image being created, including the operating system (OS) version and package list. This information is used to enhance the overall experience of using EC2 Image Builder. Enabled by default.',
        ),
      ),
    ]),
  ),
  tags: v.optional(
    v.intersect([TagMapSchema, v.pipe(v.any(), v.description('The tags of the image.'))]),
  ),
  clientToken: v.intersect([
    ClientTokenSchema,
    v.pipe(v.any(), v.description('The idempotency token used to make this request idempotent.')),
  ]),
  imageScanningConfiguration: v.optional(
    v.intersect([
      ImageScanningConfigurationSchema,
      v.pipe(v.any(), v.description('Contains settings for vulnerability scans.')),
    ]),
  ),
})

export type CreateImageRequest = v.InferOutput<typeof CreateImageRequestSchema>

export const SnsTopicArnSchema = v.pipe(
  v.string(),
  v.regex(/^arn:aws[^:]*:sns:[^:]+:[0-9]{12}:[a-zA-Z0-9-_]{1,256}$/),
)

export type SnsTopicArn = v.InferOutput<typeof SnsTopicArnSchema>

export const CreateInfrastructureConfigurationRequestSchema = v.object({
  name: v.intersect([
    ResourceNameSchema,
    v.pipe(v.any(), v.description('The name of the infrastructure configuration.')),
  ]),
  description: v.optional(
    v.intersect([
      NonEmptyStringSchema,
      v.pipe(v.any(), v.description('The description of the infrastructure configuration.')),
    ]),
  ),
  instanceTypes: v.optional(
    v.intersect([
      InstanceTypeListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The instance types of the infrastructure configuration. You can specify one or more instance types to use for this build. The service will pick one of these instance types based on availability.',
        ),
      ),
    ]),
  ),
  instanceProfileName: v.intersect([
    InstanceProfileNameTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        'The instance profile to associate with the instance used to customize your Amazon EC2 AMI.',
      ),
    ),
  ]),
  securityGroupIds: v.optional(
    v.intersect([
      SecurityGroupIdsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The security group IDs to associate with the instance used to customize your Amazon EC2 AMI.',
        ),
      ),
    ]),
  ),
  subnetId: v.optional(
    v.intersect([
      NonEmptyStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The subnet ID in which to place the instance used to customize your Amazon EC2 AMI.',
        ),
      ),
    ]),
  ),
  logging: v.optional(
    v.intersect([
      LoggingSchema,
      v.pipe(
        v.any(),
        v.description('The logging configuration of the infrastructure configuration.'),
      ),
    ]),
  ),
  keyPair: v.optional(
    v.intersect([
      NonEmptyStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The key pair of the infrastructure configuration. You can use this to log on to and debug the instance used to create your image.',
        ),
      ),
    ]),
  ),
  terminateInstanceOnFailure: v.optional(
    v.intersect([
      NullableBooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'The terminate instance on failure setting of the infrastructure configuration. Set to false if you want Image Builder to retain the instance used to configure your AMI if the build or test phase of your workflow fails.',
        ),
      ),
    ]),
  ),
  snsTopicArn: v.optional(
    v.intersect([
      SnsTopicArnSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Amazon Resource Name (ARN) for the SNS topic to which we send image build event notifications.</p> <note> <p>EC2 Image Builder is unable to send notifications to SNS topics that are encrypted using keys from other accounts. The key that is used to encrypt the SNS topic must reside in the account that the Image Builder service runs under.</p> </note>',
        ),
      ),
    ]),
  ),
  resourceTags: v.optional(
    v.intersect([
      ResourceTagMapSchema,
      v.pipe(v.any(), v.description('The tags attached to the resource created by Image Builder.')),
    ]),
  ),
  instanceMetadataOptions: v.optional(
    v.intersect([
      InstanceMetadataOptionsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The instance metadata options that you can set for the HTTP requests that pipeline builds use to launch EC2 build and test instances.',
        ),
      ),
    ]),
  ),
  tags: v.optional(
    v.intersect([
      TagMapSchema,
      v.pipe(v.any(), v.description('The tags of the infrastructure configuration.')),
    ]),
  ),
  clientToken: v.intersect([
    ClientTokenSchema,
    v.pipe(v.any(), v.description('The idempotency token used to make this request idempotent.')),
  ]),
})

export type CreateInfrastructureConfigurationRequest = v.InferOutput<
  typeof CreateInfrastructureConfigurationRequestSchema
>

export const DeleteComponentRequestSchema = v.partial(v.object({}))

export type DeleteComponentRequest = v.InferOutput<typeof DeleteComponentRequestSchema>

export const DeleteContainerRecipeRequestSchema = v.partial(v.object({}))

export type DeleteContainerRecipeRequest = v.InferOutput<typeof DeleteContainerRecipeRequestSchema>

export const DeleteDistributionConfigurationRequestSchema = v.partial(v.object({}))

export type DeleteDistributionConfigurationRequest = v.InferOutput<
  typeof DeleteDistributionConfigurationRequestSchema
>

export const DeleteImagePipelineRequestSchema = v.partial(v.object({}))

export type DeleteImagePipelineRequest = v.InferOutput<typeof DeleteImagePipelineRequestSchema>

export const DeleteImageRecipeRequestSchema = v.partial(v.object({}))

export type DeleteImageRecipeRequest = v.InferOutput<typeof DeleteImageRecipeRequestSchema>

export const DeleteImageRequestSchema = v.partial(v.object({}))

export type DeleteImageRequest = v.InferOutput<typeof DeleteImageRequestSchema>

export const DeleteInfrastructureConfigurationRequestSchema = v.partial(v.object({}))

export type DeleteInfrastructureConfigurationRequest = v.InferOutput<
  typeof DeleteInfrastructureConfigurationRequestSchema
>

export const FilterListSchema = v.pipe(v.array(FilterSchema), v.minLength(1), v.maxLength(10))

export type FilterList = v.InferOutput<typeof FilterListSchema>

export const GetComponentPolicyRequestSchema = v.partial(v.object({}))

export type GetComponentPolicyRequest = v.InferOutput<typeof GetComponentPolicyRequestSchema>

export const GetComponentRequestSchema = v.partial(v.object({}))

export type GetComponentRequest = v.InferOutput<typeof GetComponentRequestSchema>

export const GetContainerRecipePolicyRequestSchema = v.partial(v.object({}))

export type GetContainerRecipePolicyRequest = v.InferOutput<
  typeof GetContainerRecipePolicyRequestSchema
>

export const GetContainerRecipeRequestSchema = v.partial(v.object({}))

export type GetContainerRecipeRequest = v.InferOutput<typeof GetContainerRecipeRequestSchema>

export const GetDistributionConfigurationRequestSchema = v.partial(v.object({}))

export type GetDistributionConfigurationRequest = v.InferOutput<
  typeof GetDistributionConfigurationRequestSchema
>

export const GetImagePipelineRequestSchema = v.partial(v.object({}))

export type GetImagePipelineRequest = v.InferOutput<typeof GetImagePipelineRequestSchema>

export const GetImagePolicyRequestSchema = v.partial(v.object({}))

export type GetImagePolicyRequest = v.InferOutput<typeof GetImagePolicyRequestSchema>

export const GetImageRecipePolicyRequestSchema = v.partial(v.object({}))

export type GetImageRecipePolicyRequest = v.InferOutput<typeof GetImageRecipePolicyRequestSchema>

export const GetImageRecipeRequestSchema = v.partial(v.object({}))

export type GetImageRecipeRequest = v.InferOutput<typeof GetImageRecipeRequestSchema>

export const ImageVersionArnOrBuildVersionArnSchema = v.pipe(
  v.string(),
  v.regex(
    /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image\/[a-z0-9-_]+\/(?:(?:([0-9]+|x)\.([0-9]+|x)\.([0-9]+|x))|(?:[0-9]+\.[0-9]+\.[0-9]+\/[0-9]+))$/,
  ),
)

export type ImageVersionArnOrBuildVersionArn = v.InferOutput<
  typeof ImageVersionArnOrBuildVersionArnSchema
>

export const GetImageRequestSchema = v.partial(v.object({}))

export type GetImageRequest = v.InferOutput<typeof GetImageRequestSchema>

export const GetInfrastructureConfigurationRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('GetInfrastructureConfiguration request object.'),
)

export type GetInfrastructureConfigurationRequest = v.InferOutput<
  typeof GetInfrastructureConfigurationRequestSchema
>

export const GetWorkflowExecutionRequestSchema = v.partial(v.object({}))

export type GetWorkflowExecutionRequest = v.InferOutput<typeof GetWorkflowExecutionRequestSchema>

export const GetWorkflowStepExecutionRequestSchema = v.partial(v.object({}))

export type GetWorkflowStepExecutionRequest = v.InferOutput<
  typeof GetWorkflowStepExecutionRequestSchema
>

export const ImageScanFindingsFilterListSchema = v.pipe(
  v.array(ImageScanFindingsFilterSchema),
  v.length(1),
)

export type ImageScanFindingsFilterList = v.InferOutput<typeof ImageScanFindingsFilterListSchema>

export const ImageVersionArnSchema = v.pipe(
  v.string(),
  v.regex(
    /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+$/,
  ),
)

export type ImageVersionArn = v.InferOutput<typeof ImageVersionArnSchema>

export const ImportComponentRequestSchema = v.object({
  name: v.intersect([
    ResourceNameSchema,
    v.pipe(v.any(), v.description('The name of the component.')),
  ]),
  semanticVersion: v.intersect([
    VersionNumberSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The semantic version of the component. This version follows the semantic version syntax.</p> <note> <p>The semantic version has four nodes: &lt;major&gt;.&lt;minor&gt;.&lt;patch&gt;/&lt;build&gt;. You can assign values for the first three, and can filter on all of them.</p> <p> <b>Filtering:</b> With semantic versioning, you have the flexibility to use wildcards (x) to specify the most recent versions or nodes when selecting the base image or components for your recipe. When you use a wildcard in any node, all nodes to the right of the first wildcard must also be wildcards.</p> </note>',
      ),
    ),
  ]),
  description: v.optional(
    v.intersect([
      NonEmptyStringSchema,
      v.pipe(
        v.any(),
        v.description('The description of the component. Describes the contents of the component.'),
      ),
    ]),
  ),
  changeDescription: v.optional(
    v.intersect([
      NonEmptyStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The change description of the component. This description indicates the change that has been made in this version, or what makes this version different from other versions of this component.',
        ),
      ),
    ]),
  ),
  type: v.intersect([
    ComponentTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        'The type of the component denotes whether the component is used to build the image, or only to test it.',
      ),
    ),
  ]),
  format: v.intersect([
    ComponentFormatSchema,
    v.pipe(
      v.any(),
      v.description('The format of the resource that you want to import as a component.'),
    ),
  ]),
  platform: v.intersect([
    PlatformSchema,
    v.pipe(v.any(), v.description('The platform of the component.')),
  ]),
  data: v.optional(
    v.intersect([
      NonEmptyStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The data of the component. Used to specify the data inline. Either <code>data</code> or <code>uri</code> can be used to specify the data within the component.',
        ),
      ),
    ]),
  ),
  uri: v.optional(
    v.intersect([
      UriSchema,
      v.pipe(
        v.any(),
        v.description(
          'The uri of the component. Must be an Amazon S3 URL and the requester must have permission to access the Amazon S3 bucket. If you use Amazon S3, you can specify component content up to your service quota. Either <code>data</code> or <code>uri</code> can be used to specify the data within the component.',
        ),
      ),
    ]),
  ),
  kmsKeyId: v.optional(
    v.intersect([
      NonEmptyStringSchema,
      v.pipe(
        v.any(),
        v.description('The ID of the KMS key that should be used to encrypt this component.'),
      ),
    ]),
  ),
  tags: v.optional(
    v.intersect([TagMapSchema, v.pipe(v.any(), v.description('The tags of the component.'))]),
  ),
  clientToken: v.intersect([
    ClientTokenSchema,
    v.pipe(v.any(), v.description('The idempotency token of the component.')),
  ]),
})

export type ImportComponentRequest = v.InferOutput<typeof ImportComponentRequestSchema>

export const ImportVmImageRequestSchema = v.object({
  name: v.intersect([
    NonEmptyStringSchema,
    v.pipe(
      v.any(),
      v.description('The name of the base image that is created by the import process.'),
    ),
  ]),
  semanticVersion: v.intersect([
    VersionNumberSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The semantic version to attach to the base image that was created during the import process. This version follows the semantic version syntax.</p> <note> <p>The semantic version has four nodes: &lt;major&gt;.&lt;minor&gt;.&lt;patch&gt;/&lt;build&gt;. You can assign values for the first three, and can filter on all of them.</p> <p> <b>Assignment:</b> For the first three nodes you can assign any positive integer value, including zero, with an upper limit of 2^30-1, or 1073741823 for each node. Image Builder automatically assigns the build number to the fourth node.</p> <p> <b>Patterns:</b> You can use any numeric pattern that adheres to the assignment requirements for the nodes that you can assign. For example, you might choose a software version pattern, such as 1.0.0, or a date, such as 2021.01.01.</p> </note>',
      ),
    ),
  ]),
  description: v.optional(
    v.intersect([
      NonEmptyStringSchema,
      v.pipe(
        v.any(),
        v.description('The description for the base image that is created by the import process.'),
      ),
    ]),
  ),
  platform: v.intersect([
    PlatformSchema,
    v.pipe(v.any(), v.description('The operating system platform for the imported VM.')),
  ]),
  osVersion: v.optional(
    v.intersect([
      OsVersionSchema,
      v.pipe(v.any(), v.description('The operating system version for the imported VM.')),
    ]),
  ),
  vmImportTaskId: v.intersect([
    NonEmptyStringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The <code>importTaskId</code> (API) or <code>ImportTaskId</code> (CLI) from the Amazon EC2 VM import process. Image Builder retrieves information from the import process to pull in the AMI that is created from the VM source as the base image for your recipe.',
      ),
    ),
  ]),
  tags: v.optional(
    v.intersect([
      TagMapSchema,
      v.pipe(v.any(), v.description('Tags that are attached to the import resources.')),
    ]),
  ),
  clientToken: v.intersect([
    ClientTokenSchema,
    v.pipe(
      v.any(),
      v.description(
        'Unique, case-sensitive identifier you provide to ensure idempotency of the request. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/Run_Instance_Idempotency.html">Ensuring idempotency</a> in the <i>Amazon EC2 API Reference</i>.',
      ),
    ),
  ]),
})

export type ImportVmImageRequest = v.InferOutput<typeof ImportVmImageRequestSchema>

export const RestrictedIntegerSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(25),
)

export type RestrictedInteger = v.InferOutput<typeof RestrictedIntegerSchema>

export const ListComponentBuildVersionsRequestSchema = v.object({
  componentVersionArn: v.intersect([
    ComponentVersionArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The component version Amazon Resource Name (ARN) whose versions you want to list.',
      ),
    ),
  ]),
  maxResults: v.optional(
    v.intersect([
      RestrictedIntegerSchema,
      v.pipe(v.any(), v.description('The maximum items to return in a request.')),
    ]),
  ),
  nextToken: v.optional(
    v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
        ),
      ),
    ]),
  ),
})

export type ListComponentBuildVersionsRequest = v.InferOutput<
  typeof ListComponentBuildVersionsRequestSchema
>

export const OwnershipSchema = v.picklist(['Self', 'Shared', 'Amazon', 'ThirdParty'])

export type Ownership = v.InferOutput<typeof OwnershipSchema>

export const ListComponentsRequestSchema = v.partial(
  v.object({
    owner: v.intersect([
      OwnershipSchema,
      v.pipe(
        v.any(),
        v.description(
          'Filters results based on the type of owner for the component. By default, this request returns a list of components that your account owns. To see results for other types of owners, you can specify components that Amazon manages, third party components, or components that other accounts have shared with you.',
        ),
      ),
    ]),
    filters: v.intersect([
      FilterListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Use the following filters to streamline results:</p> <ul> <li> <p> <code>description</code> </p> </li> <li> <p> <code>name</code> </p> </li> <li> <p> <code>platform</code> </p> </li> <li> <p> <code>supportedOsVersion</code> </p> </li> <li> <p> <code>type</code> </p> </li> <li> <p> <code>version</code> </p> </li> </ul>',
        ),
      ),
    ]),
    byName: v.intersect([
      BooleanSchema,
      v.pipe(v.any(), v.description('Returns the list of components for the specified name.')),
    ]),
    maxResults: v.intersect([
      RestrictedIntegerSchema,
      v.pipe(v.any(), v.description('The maximum items to return in a request.')),
    ]),
    nextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
        ),
      ),
    ]),
  }),
)

export type ListComponentsRequest = v.InferOutput<typeof ListComponentsRequestSchema>

export const ListContainerRecipesRequestSchema = v.partial(
  v.object({
    owner: v.intersect([
      OwnershipSchema,
      v.pipe(
        v.any(),
        v.description(
          'Returns container recipes belonging to the specified owner, that have been shared with you. You can omit this field to return container recipes belonging to your account.',
        ),
      ),
    ]),
    filters: v.intersect([
      FilterListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Use the following filters to streamline results:</p> <ul> <li> <p> <code>containerType</code> </p> </li> <li> <p> <code>name</code> </p> </li> <li> <p> <code>parentImage</code> </p> </li> <li> <p> <code>platform</code> </p> </li> </ul>',
        ),
      ),
    ]),
    maxResults: v.intersect([
      RestrictedIntegerSchema,
      v.pipe(v.any(), v.description('The maximum items to return in a request.')),
    ]),
    nextToken: v.intersect([
      NonEmptyStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
        ),
      ),
    ]),
  }),
)

export type ListContainerRecipesRequest = v.InferOutput<typeof ListContainerRecipesRequestSchema>

export const ListDistributionConfigurationsRequestSchema = v.partial(
  v.object({
    filters: v.intersect([
      FilterListSchema,
      v.pipe(v.any(), v.description('You can filter on <code>name</code> to streamline results.')),
    ]),
    maxResults: v.intersect([
      RestrictedIntegerSchema,
      v.pipe(v.any(), v.description('The maximum items to return in a request.')),
    ]),
    nextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
        ),
      ),
    ]),
  }),
)

export type ListDistributionConfigurationsRequest = v.InferOutput<
  typeof ListDistributionConfigurationsRequestSchema
>

export const ListImageBuildVersionsRequestSchema = v.object({
  imageVersionArn: v.intersect([
    ImageVersionArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the image whose build versions you want to retrieve.',
      ),
    ),
  ]),
  filters: v.optional(
    v.intersect([
      FilterListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Use the following filters to streamline results:</p> <ul> <li> <p> <code>name</code> </p> </li> <li> <p> <code>osVersion</code> </p> </li> <li> <p> <code>platform</code> </p> </li> <li> <p> <code>type</code> </p> </li> <li> <p> <code>version</code> </p> </li> </ul>',
        ),
      ),
    ]),
  ),
  maxResults: v.optional(
    v.intersect([
      RestrictedIntegerSchema,
      v.pipe(v.any(), v.description('The maximum items to return in a request.')),
    ]),
  ),
  nextToken: v.optional(
    v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
        ),
      ),
    ]),
  ),
})

export type ListImageBuildVersionsRequest = v.InferOutput<
  typeof ListImageBuildVersionsRequestSchema
>

export const ListImagePackagesRequestSchema = v.object({
  imageBuildVersionArn: v.intersect([
    ImageBuildVersionArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'Filter results for the ListImagePackages request by the Image Build Version ARN',
      ),
    ),
  ]),
  maxResults: v.optional(
    v.intersect([
      RestrictedIntegerSchema,
      v.pipe(v.any(), v.description('The maximum items to return in a request.')),
    ]),
  ),
  nextToken: v.optional(
    v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
        ),
      ),
    ]),
  ),
})

export type ListImagePackagesRequest = v.InferOutput<typeof ListImagePackagesRequestSchema>

export const ListImagePipelineImagesRequestSchema = v.object({
  imagePipelineArn: v.intersect([
    ImagePipelineArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the image pipeline whose images you want to view.',
      ),
    ),
  ]),
  filters: v.optional(
    v.intersect([
      FilterListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Use the following filters to streamline results:</p> <ul> <li> <p> <code>name</code> </p> </li> <li> <p> <code>version</code> </p> </li> </ul>',
        ),
      ),
    ]),
  ),
  maxResults: v.optional(
    v.intersect([
      RestrictedIntegerSchema,
      v.pipe(v.any(), v.description('The maximum items to return in a request.')),
    ]),
  ),
  nextToken: v.optional(
    v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
        ),
      ),
    ]),
  ),
})

export type ListImagePipelineImagesRequest = v.InferOutput<
  typeof ListImagePipelineImagesRequestSchema
>

export const ListImagePipelinesRequestSchema = v.partial(
  v.object({
    filters: v.intersect([
      FilterListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Use the following filters to streamline results:</p> <ul> <li> <p> <code>description</code> </p> </li> <li> <p> <code>distributionConfigurationArn</code> </p> </li> <li> <p> <code>imageRecipeArn</code> </p> </li> <li> <p> <code>infrastructureConfigurationArn</code> </p> </li> <li> <p> <code>name</code> </p> </li> <li> <p> <code>status</code> </p> </li> </ul>',
        ),
      ),
    ]),
    maxResults: v.intersect([
      RestrictedIntegerSchema,
      v.pipe(v.any(), v.description('The maximum items to return in a request.')),
    ]),
    nextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
        ),
      ),
    ]),
  }),
)

export type ListImagePipelinesRequest = v.InferOutput<typeof ListImagePipelinesRequestSchema>

export const ListImageRecipesRequestSchema = v.partial(
  v.object({
    owner: v.intersect([
      OwnershipSchema,
      v.pipe(
        v.any(),
        v.description(
          'The owner defines which image recipes you want to list. By default, this request will only show image recipes owned by your account. You can use this field to specify if you want to view image recipes owned by yourself, by Amazon, or those image recipes that have been shared with you by other customers.',
        ),
      ),
    ]),
    filters: v.intersect([
      FilterListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Use the following filters to streamline results:</p> <ul> <li> <p> <code>name</code> </p> </li> <li> <p> <code>parentImage</code> </p> </li> <li> <p> <code>platform</code> </p> </li> </ul>',
        ),
      ),
    ]),
    maxResults: v.intersect([
      RestrictedIntegerSchema,
      v.pipe(v.any(), v.description('The maximum items to return in a request.')),
    ]),
    nextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
        ),
      ),
    ]),
  }),
)

export type ListImageRecipesRequest = v.InferOutput<typeof ListImageRecipesRequestSchema>

export const ListImageScanFindingAggregationsRequestSchema = v.partial(
  v.object({
    filter: FilterSchema,
    nextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
        ),
      ),
    ]),
  }),
)

export type ListImageScanFindingAggregationsRequest = v.InferOutput<
  typeof ListImageScanFindingAggregationsRequestSchema
>

export const ListImageScanFindingsRequestSchema = v.partial(
  v.object({
    filters: v.intersect([
      ImageScanFindingsFilterListSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>An array of name value pairs that you can use to filter your results. You can use the following filters to streamline results:</p> <ul> <li> <p> <code>imageBuildVersionArn</code> </p> </li> <li> <p> <code>imagePipelineArn</code> </p> </li> <li> <p> <code>vulnerabilityId</code> </p> </li> <li> <p> <code>severity</code> </p> </li> </ul> <p>If you don't request a filter, then all findings in your account are listed.</p>",
        ),
      ),
    ]),
    maxResults: v.intersect([
      RestrictedIntegerSchema,
      v.pipe(v.any(), v.description('The maximum items to return in a request.')),
    ]),
    nextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
        ),
      ),
    ]),
  }),
)

export type ListImageScanFindingsRequest = v.InferOutput<typeof ListImageScanFindingsRequestSchema>

export const ListImagesRequestSchema = v.partial(
  v.object({
    owner: v.intersect([
      OwnershipSchema,
      v.pipe(
        v.any(),
        v.description(
          'The owner defines which images you want to list. By default, this request will only show images owned by your account. You can use this field to specify if you want to view images owned by yourself, by Amazon, or those images that have been shared with you by other customers.',
        ),
      ),
    ]),
    filters: v.intersect([
      FilterListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Use the following filters to streamline results:</p> <ul> <li> <p> <code>name</code> </p> </li> <li> <p> <code>osVersion</code> </p> </li> <li> <p> <code>platform</code> </p> </li> <li> <p> <code>type</code> </p> </li> <li> <p> <code>version</code> </p> </li> </ul>',
        ),
      ),
    ]),
    byName: v.intersect([
      BooleanSchema,
      v.pipe(v.any(), v.description('Requests a list of images with a specific recipe name.')),
    ]),
    maxResults: v.intersect([
      RestrictedIntegerSchema,
      v.pipe(v.any(), v.description('The maximum items to return in a request.')),
    ]),
    nextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
        ),
      ),
    ]),
    includeDeprecated: v.intersect([
      NullableBooleanSchema,
      v.pipe(v.any(), v.description('Includes deprecated images in the response list.')),
    ]),
  }),
)

export type ListImagesRequest = v.InferOutput<typeof ListImagesRequestSchema>

export const ListInfrastructureConfigurationsRequestSchema = v.partial(
  v.object({
    filters: v.intersect([
      FilterListSchema,
      v.pipe(v.any(), v.description('You can filter on <code>name</code> to streamline results.')),
    ]),
    maxResults: v.intersect([
      RestrictedIntegerSchema,
      v.pipe(v.any(), v.description('The maximum items to return in a request.')),
    ]),
    nextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
        ),
      ),
    ]),
  }),
)

export type ListInfrastructureConfigurationsRequest = v.InferOutput<
  typeof ListInfrastructureConfigurationsRequestSchema
>

export const ListTagsForResourceRequestSchema = v.partial(v.object({}))

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const ListWorkflowExecutionsRequestSchema = v.object({
  maxResults: v.optional(
    v.intersect([
      RestrictedIntegerSchema,
      v.pipe(v.any(), v.description('The maximum items to return in a request.')),
    ]),
  ),
  nextToken: v.optional(
    v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
        ),
      ),
    ]),
  ),
  imageBuildVersionArn: v.intersect([
    ImageBuildVersionArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'List all workflow runtime instances for the specified image build version resource ARN.',
      ),
    ),
  ]),
})

export type ListWorkflowExecutionsRequest = v.InferOutput<
  typeof ListWorkflowExecutionsRequestSchema
>

export const ListWorkflowStepExecutionsRequestSchema = v.object({
  maxResults: v.optional(
    v.intersect([
      RestrictedIntegerSchema,
      v.pipe(v.any(), v.description('The maximum items to return in a request.')),
    ]),
  ),
  nextToken: v.optional(
    v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
        ),
      ),
    ]),
  ),
  workflowExecutionId: v.intersect([
    WorkflowExecutionIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The unique identifier that Image Builder assigned to keep track of runtime details when it ran the workflow.',
      ),
    ),
  ]),
})

export type ListWorkflowStepExecutionsRequest = v.InferOutput<
  typeof ListWorkflowStepExecutionsRequestSchema
>

export const PutComponentPolicyRequestSchema = v.object({
  componentArn: v.intersect([
    ComponentBuildVersionArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the component that this policy should be applied to.',
      ),
    ),
  ]),
  policy: v.intersect([
    ResourcePolicyDocumentSchema,
    v.pipe(v.any(), v.description('The policy to apply.')),
  ]),
})

export type PutComponentPolicyRequest = v.InferOutput<typeof PutComponentPolicyRequestSchema>

export const PutContainerRecipePolicyRequestSchema = v.object({
  containerRecipeArn: v.intersect([
    ContainerRecipeArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the container recipe that this policy should be applied to.',
      ),
    ),
  ]),
  policy: v.intersect([
    ResourcePolicyDocumentSchema,
    v.pipe(v.any(), v.description('The policy to apply to the container recipe.')),
  ]),
})

export type PutContainerRecipePolicyRequest = v.InferOutput<
  typeof PutContainerRecipePolicyRequestSchema
>

export const PutImagePolicyRequestSchema = v.object({
  imageArn: v.intersect([
    ImageBuildVersionArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the image that this policy should be applied to.',
      ),
    ),
  ]),
  policy: v.intersect([
    ResourcePolicyDocumentSchema,
    v.pipe(v.any(), v.description('The policy to apply.')),
  ]),
})

export type PutImagePolicyRequest = v.InferOutput<typeof PutImagePolicyRequestSchema>

export const PutImageRecipePolicyRequestSchema = v.object({
  imageRecipeArn: v.intersect([
    ImageRecipeArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the image recipe that this policy should be applied to.',
      ),
    ),
  ]),
  policy: v.intersect([
    ResourcePolicyDocumentSchema,
    v.pipe(v.any(), v.description('The policy to apply.')),
  ]),
})

export type PutImageRecipePolicyRequest = v.InferOutput<typeof PutImageRecipePolicyRequestSchema>

export const StartImagePipelineExecutionRequestSchema = v.object({
  imagePipelineArn: v.intersect([
    ImagePipelineArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the image pipeline that you want to manually invoke.',
      ),
    ),
  ]),
  clientToken: v.intersect([
    ClientTokenSchema,
    v.pipe(v.any(), v.description('The idempotency token used to make this request idempotent.')),
  ]),
})

export type StartImagePipelineExecutionRequest = v.InferOutput<
  typeof StartImagePipelineExecutionRequestSchema
>

export const TagKeyListSchema = v.pipe(v.array(TagKeySchema), v.minLength(1), v.maxLength(50))

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const TagResourceRequestSchema = v.object({
  tags: v.intersect([
    TagMapSchema,
    v.pipe(v.any(), v.description('The tags to apply to the resource.')),
  ]),
})

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = v.partial(v.object({}))

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateDistributionConfigurationRequestSchema = v.object({
  distributionConfigurationArn: v.intersect([
    DistributionConfigurationArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the distribution configuration that you want to update.',
      ),
    ),
  ]),
  description: v.optional(
    v.intersect([
      NonEmptyStringSchema,
      v.pipe(v.any(), v.description('The description of the distribution configuration.')),
    ]),
  ),
  distributions: v.intersect([
    DistributionListSchema,
    v.pipe(v.any(), v.description('The distributions of the distribution configuration.')),
  ]),
  clientToken: v.intersect([
    ClientTokenSchema,
    v.pipe(v.any(), v.description('The idempotency token of the distribution configuration.')),
  ]),
})

export type UpdateDistributionConfigurationRequest = v.InferOutput<
  typeof UpdateDistributionConfigurationRequestSchema
>

export const UpdateImagePipelineRequestSchema = v.object({
  imagePipelineArn: v.intersect([
    ImagePipelineArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the image pipeline that you want to update.',
      ),
    ),
  ]),
  description: v.optional(
    v.intersect([
      NonEmptyStringSchema,
      v.pipe(v.any(), v.description('The description of the image pipeline.')),
    ]),
  ),
  imageRecipeArn: v.optional(
    v.intersect([
      ImageRecipeArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the image recipe that will be used to configure images updated by this image pipeline.',
        ),
      ),
    ]),
  ),
  containerRecipeArn: v.optional(
    v.intersect([
      ContainerRecipeArnSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the container pipeline to update.'),
      ),
    ]),
  ),
  infrastructureConfigurationArn: v.intersect([
    InfrastructureConfigurationArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the infrastructure configuration that Image Builder uses to build images that this image pipeline has updated.',
      ),
    ),
  ]),
  distributionConfigurationArn: v.optional(
    v.intersect([
      DistributionConfigurationArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the distribution configuration that Image Builder uses to configure and distribute images that this image pipeline has updated.',
        ),
      ),
    ]),
  ),
  imageTestsConfiguration: v.optional(
    v.intersect([
      ImageTestsConfigurationSchema,
      v.pipe(v.any(), v.description('The image test configuration of the image pipeline.')),
    ]),
  ),
  enhancedImageMetadataEnabled: v.optional(
    v.intersect([
      NullableBooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'Collects additional information about the image being created, including the operating system (OS) version and package list. This information is used to enhance the overall experience of using EC2 Image Builder. Enabled by default.',
        ),
      ),
    ]),
  ),
  schedule: v.optional(
    v.intersect([
      ScheduleSchema,
      v.pipe(v.any(), v.description('The schedule of the image pipeline.')),
    ]),
  ),
  status: v.optional(
    v.intersect([
      PipelineStatusSchema,
      v.pipe(v.any(), v.description('The status of the image pipeline.')),
    ]),
  ),
  clientToken: v.intersect([
    ClientTokenSchema,
    v.pipe(v.any(), v.description('The idempotency token used to make this request idempotent.')),
  ]),
  imageScanningConfiguration: v.optional(
    v.intersect([
      ImageScanningConfigurationSchema,
      v.pipe(v.any(), v.description('Contains settings for vulnerability scans.')),
    ]),
  ),
})

export type UpdateImagePipelineRequest = v.InferOutput<typeof UpdateImagePipelineRequestSchema>

export const UpdateInfrastructureConfigurationRequestSchema = v.object({
  infrastructureConfigurationArn: v.intersect([
    InfrastructureConfigurationArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the infrastructure configuration that you want to update.',
      ),
    ),
  ]),
  description: v.optional(
    v.intersect([
      NonEmptyStringSchema,
      v.pipe(v.any(), v.description('The description of the infrastructure configuration.')),
    ]),
  ),
  instanceTypes: v.optional(
    v.intersect([
      InstanceTypeListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The instance types of the infrastructure configuration. You can specify one or more instance types to use for this build. The service will pick one of these instance types based on availability.',
        ),
      ),
    ]),
  ),
  instanceProfileName: v.intersect([
    InstanceProfileNameTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        'The instance profile to associate with the instance used to customize your Amazon EC2 AMI.',
      ),
    ),
  ]),
  securityGroupIds: v.optional(
    v.intersect([
      SecurityGroupIdsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The security group IDs to associate with the instance used to customize your Amazon EC2 AMI.',
        ),
      ),
    ]),
  ),
  subnetId: v.optional(
    v.intersect([
      NonEmptyStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The subnet ID to place the instance used to customize your Amazon EC2 AMI in.',
        ),
      ),
    ]),
  ),
  logging: v.optional(
    v.intersect([
      LoggingSchema,
      v.pipe(
        v.any(),
        v.description('The logging configuration of the infrastructure configuration.'),
      ),
    ]),
  ),
  keyPair: v.optional(
    v.intersect([
      NonEmptyStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The key pair of the infrastructure configuration. You can use this to log on to and debug the instance used to create your image.',
        ),
      ),
    ]),
  ),
  terminateInstanceOnFailure: v.optional(
    v.intersect([
      NullableBooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'The terminate instance on failure setting of the infrastructure configuration. Set to false if you want Image Builder to retain the instance used to configure your AMI if the build or test phase of your workflow fails.',
        ),
      ),
    ]),
  ),
  snsTopicArn: v.optional(
    v.intersect([
      SnsTopicArnSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Amazon Resource Name (ARN) for the SNS topic to which we send image build event notifications.</p> <note> <p>EC2 Image Builder is unable to send notifications to SNS topics that are encrypted using keys from other accounts. The key that is used to encrypt the SNS topic must reside in the account that the Image Builder service runs under.</p> </note>',
        ),
      ),
    ]),
  ),
  clientToken: v.intersect([
    ClientTokenSchema,
    v.pipe(v.any(), v.description('The idempotency token used to make this request idempotent.')),
  ]),
  resourceTags: v.optional(
    v.intersect([
      ResourceTagMapSchema,
      v.pipe(v.any(), v.description('The tags attached to the resource created by Image Builder.')),
    ]),
  ),
  instanceMetadataOptions: v.optional(
    v.intersect([
      InstanceMetadataOptionsSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The instance metadata options that you can set for the HTTP requests that pipeline builds use to launch EC2 build and test instances. For more information about instance metadata options, see one of the following links:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/configuring-instance-metadata-options.html">Configure the instance metadata options</a> in the <i> <i>Amazon EC2 User Guide</i> </i> for Linux instances.</p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/configuring-instance-metadata-options.html">Configure the instance metadata options</a> in the <i> <i>Amazon EC2 Windows Guide</i> </i> for Windows instances.</p> </li> </ul>',
        ),
      ),
    ]),
  ),
})

export type UpdateInfrastructureConfigurationRequest = v.InferOutput<
  typeof UpdateInfrastructureConfigurationRequestSchema
>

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

export const putCancelImageCreationHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    imageBuildVersionArn: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+\/[0-9]+$/,
        ),
      ),
      v.description(
        'The Amazon Resource Name (ARN) of the image that you want to cancel creation for.',
      ),
    ),
    clientToken: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(36)),
      v.description(
        'Unique, case-sensitive identifier you provide to ensure idempotency of the request. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/Run_Instance_Idempotency.html">Ensuring idempotency</a> in the <i>Amazon EC2 API Reference</i>.',
      ),
    ),
  }),
  response: CancelImageCreationResponseSchema,
})

export const putCreateComponentHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    name: v.pipe(
      v.pipe(v.string(), v.regex(/^[-_A-Za-z-0-9][-_A-Za-z0-9 ]{1,126}[-_A-Za-z-0-9]$/)),
      v.description('The name of the component.'),
    ),
    semanticVersion: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]+\.[0-9]+\.[0-9]+$/)),
      v.description(
        '<p>The semantic version of the component. This version follows the semantic version syntax.</p> <note> <p>The semantic version has four nodes: &lt;major&gt;.&lt;minor&gt;.&lt;patch&gt;/&lt;build&gt;. You can assign values for the first three, and can filter on all of them.</p> <p> <b>Assignment:</b> For the first three nodes you can assign any positive integer value, including zero, with an upper limit of 2^30-1, or 1073741823 for each node. Image Builder automatically assigns the build number to the fourth node.</p> <p> <b>Patterns:</b> You can use any numeric pattern that adheres to the assignment requirements for the nodes that you can assign. For example, you might choose a software version pattern, such as 1.0.0, or a date, such as 2021.01.01.</p> </note>',
      ),
    ),
    description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
        v.description('Describes the contents of the component.'),
      ),
    ),
    changeDescription: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
        v.description(
          'The change description of the component. Describes what change has been made in this version, or what makes this version different from other versions of this component.',
        ),
      ),
    ),
    platform: v.pipe(
      v.picklist(['Windows', 'Linux']),
      v.description('The operating system platform of the component.'),
    ),
    supportedOsVersions: v.optional(
      v.pipe(
        v.pipe(v.array(OsVersionSchema), v.minLength(1), v.maxLength(25)),
        v.description(
          'The operating system (OS) version supported by the component. If the OS information is available, a prefix match is performed against the base image OS version during image recipe creation.',
        ),
      ),
    ),
    data: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/[^\x00]+/), v.minCodePoints(1), v.maxCodePoints(16000)),
        v.description(
          'Component <code>data</code> contains inline YAML document content for the component. Alternatively, you can specify the <code>uri</code> of a YAML document file stored in Amazon S3. However, you cannot specify both properties.',
        ),
      ),
    ),
    uri: v.optional(
      v.pipe(
        v.string(),
        v.description(
          '<p>The <code>uri</code> of a YAML component document file. This must be an S3 URL (<code>s3://bucket/key</code>), and the requester must have permission to access the S3 bucket it points to. If you use Amazon S3, you can specify component content up to your service quota.</p> <p>Alternatively, you can specify the YAML document inline, using the component <code>data</code> property. You cannot specify both properties.</p>',
        ),
      ),
    ),
    kmsKeyId: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
        v.description('The ID of the KMS key that is used to encrypt this component.'),
      ),
    ),
    tags: v.optional(
      v.pipe(
        v.record(v.string(), TagValueSchema),
        v.description('The tags that apply to the component.'),
      ),
    ),
    clientToken: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(36)),
      v.description('The idempotency token of the component.'),
    ),
  }),
  response: CreateComponentResponseSchema,
})

export const putCreateContainerRecipeHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    containerType: v.pipe(v.literal('DOCKER'), v.description('The type of container to create.')),
    name: v.pipe(
      v.pipe(v.string(), v.regex(/^[-_A-Za-z-0-9][-_A-Za-z0-9 ]{1,126}[-_A-Za-z-0-9]$/)),
      v.description('The name of the container recipe.'),
    ),
    description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
        v.description('The description of the container recipe.'),
      ),
    ),
    semanticVersion: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]+\.[0-9]+\.[0-9]+$/)),
      v.description(
        '<p>The semantic version of the container recipe. This version follows the semantic version syntax.</p> <note> <p>The semantic version has four nodes: &lt;major&gt;.&lt;minor&gt;.&lt;patch&gt;/&lt;build&gt;. You can assign values for the first three, and can filter on all of them.</p> <p> <b>Assignment:</b> For the first three nodes you can assign any positive integer value, including zero, with an upper limit of 2^30-1, or 1073741823 for each node. Image Builder automatically assigns the build number to the fourth node.</p> <p> <b>Patterns:</b> You can use any numeric pattern that adheres to the assignment requirements for the nodes that you can assign. For example, you might choose a software version pattern, such as 1.0.0, or a date, such as 2021.01.01.</p> </note>',
      ),
    ),
    components: v.pipe(
      v.pipe(v.array(ComponentConfigurationSchema), v.minLength(1)),
      v.description(
        'Components for build and test that are included in the container recipe. Recipes require a minimum of one build component, and can have a maximum of 20 build and test components in any combination.',
      ),
    ),
    instanceConfiguration: v.optional(
      v.pipe(
        v.partial(
          v.object({
            image: v.intersect([
              NonEmptyStringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The AMI ID to use as the base image for a container build and test instance. If not specified, Image Builder will use the appropriate ECS-optimized AMI as a base image.',
                ),
              ),
            ]),
            blockDeviceMappings: v.intersect([
              InstanceBlockDeviceMappingsSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Defines the block devices to attach for building an instance from this Image Builder AMI.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'Defines a custom base AMI and block device mapping configurations of an instance used for building and testing container images.',
        ),
      ),
    ),
    dockerfileTemplateData: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/[^\x00]+/), v.minCodePoints(1), v.maxCodePoints(16000)),
        v.description('The Dockerfile template used to build your image as an inline data blob.'),
      ),
    ),
    dockerfileTemplateUri: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The Amazon S3 URI for the Dockerfile that will be used to build your container image.',
        ),
      ),
    ),
    platformOverride: v.optional(
      v.pipe(
        v.picklist(['Windows', 'Linux']),
        v.description('Specifies the operating system platform when you use a custom base image.'),
      ),
    ),
    imageOsVersionOverride: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
        v.description('Specifies the operating system version for the base image.'),
      ),
    ),
    parentImage: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
      v.description('The base image for the container recipe.'),
    ),
    tags: v.optional(
      v.pipe(
        v.record(v.string(), TagValueSchema),
        v.description('Tags that are attached to the container recipe.'),
      ),
    ),
    workingDirectory: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
        v.description('The working directory for use during build and test workflows.'),
      ),
    ),
    targetRepository: v.pipe(
      v.partial(
        v.object({
          service: v.intersect([
            ContainerRepositoryServiceSchema,
            v.pipe(
              v.any(),
              v.description('Specifies the service in which this image was registered.'),
            ),
          ]),
          repositoryName: v.intersect([
            NonEmptyStringSchema,
            v.pipe(
              v.any(),
              v.description(
                'The name of the container repository where the output container image is stored. This name is prefixed by the repository location.',
              ),
            ),
          ]),
        }),
      ),
      v.description('The container repository where the output container image is stored.'),
    ),
    kmsKeyId: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
        v.description('Identifies which KMS key is used to encrypt the container image.'),
      ),
    ),
    clientToken: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(36)),
      v.description('The client token used to make this request idempotent.'),
    ),
  }),
  response: CreateContainerRecipeResponseSchema,
})

export const putCreateDistributionConfigurationHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    name: v.pipe(
      v.pipe(v.string(), v.regex(/^[-_A-Za-z-0-9][-_A-Za-z0-9 ]{1,126}[-_A-Za-z-0-9]$/)),
      v.description('The name of the distribution configuration.'),
    ),
    description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
        v.description('The description of the distribution configuration.'),
      ),
    ),
    distributions: v.pipe(
      v.array(DistributionSchema),
      v.description('The distributions of the distribution configuration.'),
    ),
    tags: v.optional(
      v.pipe(
        v.record(v.string(), TagValueSchema),
        v.description('The tags of the distribution configuration.'),
      ),
    ),
    clientToken: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(36)),
      v.description('The idempotency token of the distribution configuration.'),
    ),
  }),
  response: CreateDistributionConfigurationResponseSchema,
})

export const putCreateImageHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    imageRecipeArn: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image-recipe\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+$/,
          ),
        ),
        v.description(
          'The Amazon Resource Name (ARN) of the image recipe that defines how images are configured, tested, and assessed.',
        ),
      ),
    ),
    containerRecipeArn: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):container-recipe\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+$/,
          ),
        ),
        v.description(
          'The Amazon Resource Name (ARN) of the container recipe that defines how images are configured and tested.',
        ),
      ),
    ),
    distributionConfigurationArn: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):distribution-configuration\/[a-z0-9-_]+$/,
          ),
        ),
        v.description(
          'The Amazon Resource Name (ARN) of the distribution configuration that defines and configures the outputs of your pipeline.',
        ),
      ),
    ),
    infrastructureConfigurationArn: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):infrastructure-configuration\/[a-z0-9-_]+$/,
        ),
      ),
      v.description(
        'The Amazon Resource Name (ARN) of the infrastructure configuration that defines the environment in which your image will be built and tested.',
      ),
    ),
    imageTestsConfiguration: v.optional(
      v.pipe(
        v.partial(
          v.object({
            imageTestsEnabled: v.intersect([
              NullableBooleanSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Determines if tests should run after building the image. Image Builder defaults to enable tests to run following the image build, before image distribution.',
                ),
              ),
            ]),
            timeoutMinutes: v.intersect([
              ImageTestsTimeoutMinutesSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>The maximum time in minutes that tests are permitted to run.</p> <note> <p>The timeoutMinutes attribute is not currently active. This value is ignored.</p> </note>',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'Configure image tests for your pipeline build. Tests run after building the image, to verify that the AMI or container image is valid before distributing it.',
        ),
      ),
    ),
    enhancedImageMetadataEnabled: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Collects additional information about the image being created, including the operating system (OS) version and package list. This information is used to enhance the overall experience of using EC2 Image Builder. Enabled by default.',
        ),
      ),
    ),
    tags: v.optional(
      v.pipe(v.record(v.string(), TagValueSchema), v.description('The tags of the image.')),
    ),
    clientToken: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(36)),
      v.description('The idempotency token used to make this request idempotent.'),
    ),
    imageScanningConfiguration: v.optional(
      v.pipe(
        v.partial(
          v.object({
            imageScanningEnabled: v.intersect([
              NullableBooleanSchema,
              v.pipe(
                v.any(),
                v.description(
                  'A setting that indicates whether Image Builder keeps a snapshot of the vulnerability scans that Amazon Inspector runs against the build instance when you create a new image.',
                ),
              ),
            ]),
            ecrConfiguration: v.intersect([
              EcrConfigurationSchema,
              v.pipe(
                v.any(),
                v.description('Contains Amazon ECR settings for vulnerability scans.'),
              ),
            ]),
          }),
        ),
        v.description(
          'Contains settings for Image Builder image resource and container image scans.',
        ),
      ),
    ),
  }),
  response: CreateImageResponseSchema,
})

export const putCreateImagePipelineHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    name: v.pipe(
      v.pipe(v.string(), v.regex(/^[-_A-Za-z-0-9][-_A-Za-z0-9 ]{1,126}[-_A-Za-z-0-9]$/)),
      v.description('The name of the image pipeline.'),
    ),
    description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
        v.description('The description of the image pipeline.'),
      ),
    ),
    imageRecipeArn: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image-recipe\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+$/,
          ),
        ),
        v.description(
          'The Amazon Resource Name (ARN) of the image recipe that will be used to configure images created by this image pipeline.',
        ),
      ),
    ),
    containerRecipeArn: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):container-recipe\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+$/,
          ),
        ),
        v.description(
          'The Amazon Resource Name (ARN) of the container recipe that is used to configure images created by this container pipeline.',
        ),
      ),
    ),
    infrastructureConfigurationArn: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):infrastructure-configuration\/[a-z0-9-_]+$/,
        ),
      ),
      v.description(
        'The Amazon Resource Name (ARN) of the infrastructure configuration that will be used to build images created by this image pipeline.',
      ),
    ),
    distributionConfigurationArn: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):distribution-configuration\/[a-z0-9-_]+$/,
          ),
        ),
        v.description(
          'The Amazon Resource Name (ARN) of the distribution configuration that will be used to configure and distribute images created by this image pipeline.',
        ),
      ),
    ),
    imageTestsConfiguration: v.optional(
      v.pipe(
        v.partial(
          v.object({
            imageTestsEnabled: v.intersect([
              NullableBooleanSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Determines if tests should run after building the image. Image Builder defaults to enable tests to run following the image build, before image distribution.',
                ),
              ),
            ]),
            timeoutMinutes: v.intersect([
              ImageTestsTimeoutMinutesSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>The maximum time in minutes that tests are permitted to run.</p> <note> <p>The timeoutMinutes attribute is not currently active. This value is ignored.</p> </note>',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'Configure image tests for your pipeline build. Tests run after building the image, to verify that the AMI or container image is valid before distributing it.',
        ),
      ),
    ),
    enhancedImageMetadataEnabled: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Collects additional information about the image being created, including the operating system (OS) version and package list. This information is used to enhance the overall experience of using EC2 Image Builder. Enabled by default.',
        ),
      ),
    ),
    schedule: v.optional(
      v.pipe(
        v.partial(
          v.object({
            scheduleExpression: v.intersect([
              NonEmptyStringSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>The cron expression determines how often EC2 Image Builder evaluates your <code>pipelineExecutionStartCondition</code>.</p> <p>For information on how to format a cron expression in Image Builder, see <a href="https://docs.aws.amazon.com/imagebuilder/latest/userguide/image-builder-cron.html">Use cron expressions in EC2 Image Builder</a>.</p>',
                ),
              ),
            ]),
            timezone: v.intersect([
              TimezoneSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The timezone that applies to the scheduling expression. For example, "Etc/UTC", "America/Los_Angeles" in the <a href="https://www.joda.org/joda-time/timezones.html">IANA timezone format</a>. If not specified this defaults to UTC.',
                ),
              ),
            ]),
            pipelineExecutionStartCondition: v.intersect([
              PipelineExecutionStartConditionSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The condition configures when the pipeline should trigger a new image build. When the <code>pipelineExecutionStartCondition</code> is set to <code>EXPRESSION_MATCH_AND_DEPENDENCY_UPDATES_AVAILABLE</code>, and you use semantic version filters on the base image or components in your image recipe, EC2 Image Builder will build a new image only when there are new versions of the image or components in your recipe that match the semantic version filter. When it is set to <code>EXPRESSION_MATCH_ONLY</code>, it will build a new image every time the CRON expression matches the current time. For semantic version syntax, see <a href="https://docs.aws.amazon.com/imagebuilder/latest/APIReference/API_CreateComponent.html">CreateComponent</a> in the <i> EC2 Image Builder API Reference</i>.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'A schedule configures how often and when a pipeline will automatically create a new image.',
        ),
      ),
    ),
    status: v.optional(
      v.pipe(
        v.picklist(['DISABLED', 'ENABLED']),
        v.description('The status of the image pipeline.'),
      ),
    ),
    tags: v.optional(
      v.pipe(
        v.record(v.string(), TagValueSchema),
        v.description('The tags of the image pipeline.'),
      ),
    ),
    clientToken: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(36)),
      v.description('The idempotency token used to make this request idempotent.'),
    ),
    imageScanningConfiguration: v.optional(
      v.pipe(
        v.partial(
          v.object({
            imageScanningEnabled: v.intersect([
              NullableBooleanSchema,
              v.pipe(
                v.any(),
                v.description(
                  'A setting that indicates whether Image Builder keeps a snapshot of the vulnerability scans that Amazon Inspector runs against the build instance when you create a new image.',
                ),
              ),
            ]),
            ecrConfiguration: v.intersect([
              EcrConfigurationSchema,
              v.pipe(
                v.any(),
                v.description('Contains Amazon ECR settings for vulnerability scans.'),
              ),
            ]),
          }),
        ),
        v.description(
          'Contains settings for Image Builder image resource and container image scans.',
        ),
      ),
    ),
  }),
  response: CreateImagePipelineResponseSchema,
})

export const putCreateImageRecipeHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    name: v.pipe(
      v.pipe(v.string(), v.regex(/^[-_A-Za-z-0-9][-_A-Za-z0-9 ]{1,126}[-_A-Za-z-0-9]$/)),
      v.description('The name of the image recipe.'),
    ),
    description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
        v.description('The description of the image recipe.'),
      ),
    ),
    semanticVersion: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]+\.[0-9]+\.[0-9]+$/)),
      v.description(
        '<p>The semantic version of the image recipe. This version follows the semantic version syntax.</p> <note> <p>The semantic version has four nodes: &lt;major&gt;.&lt;minor&gt;.&lt;patch&gt;/&lt;build&gt;. You can assign values for the first three, and can filter on all of them.</p> <p> <b>Assignment:</b> For the first three nodes you can assign any positive integer value, including zero, with an upper limit of 2^30-1, or 1073741823 for each node. Image Builder automatically assigns the build number to the fourth node.</p> <p> <b>Patterns:</b> You can use any numeric pattern that adheres to the assignment requirements for the nodes that you can assign. For example, you might choose a software version pattern, such as 1.0.0, or a date, such as 2021.01.01.</p> </note>',
      ),
    ),
    components: v.pipe(
      v.pipe(v.array(ComponentConfigurationSchema), v.minLength(1)),
      v.description('The components included in the image recipe.'),
    ),
    parentImage: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
      v.description(
        'The base image of the image recipe. The value of the string can be the ARN of the base image or an AMI ID. The format for the ARN follows this example: <code>arn:aws:imagebuilder:us-west-2:aws:image/windows-server-2016-english-full-base-x86/x.x.x</code>. You can provide the specific version that you want to use, or you can use a wildcard in all of the fields. If you enter an AMI ID for the string value, you must have access to the AMI, and the AMI must be in the same Region in which you are using Image Builder.',
      ),
    ),
    blockDeviceMappings: v.optional(
      v.pipe(
        v.array(InstanceBlockDeviceMappingSchema),
        v.description('The block device mappings of the image recipe.'),
      ),
    ),
    tags: v.optional(
      v.pipe(v.record(v.string(), TagValueSchema), v.description('The tags of the image recipe.')),
    ),
    workingDirectory: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
        v.description('The working directory used during build and test workflows.'),
      ),
    ),
    additionalInstanceConfiguration: v.optional(
      v.pipe(
        v.partial(
          v.object({
            systemsManagerAgent: v.intersect([
              SystemsManagerAgentSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Contains settings for the Systems Manager agent on your build instance.',
                ),
              ),
            ]),
            userDataOverride: v.intersect([
              UserDataOverrideSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>Use this property to provide commands or a command script to run when you launch your build instance.</p> <p>The userDataOverride property replaces any commands that Image Builder might have added to ensure that Systems Manager is installed on your Linux build instance. If you override the user data, make sure that you add commands to install Systems Manager, if it is not pre-installed on your base image.</p> <note> <p>The user data is always base 64 encoded. For example, the following commands are encoded as <code>IyEvYmluL2Jhc2gKbWtkaXIgLXAgL3Zhci9iYi8KdG91Y2ggL3Zhci$</code>:</p> <p> <i>#!/bin/bash</i> </p> <p>mkdir -p /var/bb/</p> <p>touch /var</p> </note>',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          '<p>In addition to your infrastructure configuration, these settings provide an extra layer of control over your build instances. You can also specify commands to run on launch for all of your build instances.</p> <p>Image Builder does not automatically install the Systems Manager agent on Windows instances. If your base image includes the Systems Manager agent, then the AMI that you create will also include the agent. For Linux instances, if the base image does not already include the Systems Manager agent, Image Builder installs it. For Linux instances where Image Builder installs the Systems Manager agent, you can choose whether to keep it for the AMI that you create.</p>',
        ),
      ),
    ),
    clientToken: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(36)),
      v.description('The idempotency token used to make this request idempotent.'),
    ),
  }),
  response: CreateImageRecipeResponseSchema,
})

export const putCreateInfrastructureConfigurationHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    name: v.pipe(
      v.pipe(v.string(), v.regex(/^[-_A-Za-z-0-9][-_A-Za-z0-9 ]{1,126}[-_A-Za-z-0-9]$/)),
      v.description('The name of the infrastructure configuration.'),
    ),
    description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
        v.description('The description of the infrastructure configuration.'),
      ),
    ),
    instanceTypes: v.optional(
      v.pipe(
        v.array(InstanceTypeSchema),
        v.description(
          'The instance types of the infrastructure configuration. You can specify one or more instance types to use for this build. The service will pick one of these instance types based on availability.',
        ),
      ),
    ),
    instanceProfileName: v.pipe(
      v.pipe(v.string(), v.regex(/^[\w+=,.@-]+$/), v.minCodePoints(1), v.maxCodePoints(256)),
      v.description(
        'The instance profile to associate with the instance used to customize your Amazon EC2 AMI.',
      ),
    ),
    securityGroupIds: v.optional(
      v.pipe(
        v.array(NonEmptyStringSchema),
        v.description(
          'The security group IDs to associate with the instance used to customize your Amazon EC2 AMI.',
        ),
      ),
    ),
    subnetId: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
        v.description(
          'The subnet ID in which to place the instance used to customize your Amazon EC2 AMI.',
        ),
      ),
    ),
    logging: v.optional(
      v.pipe(
        v.partial(
          v.object({
            s3Logs: v.intersect([
              S3LogsSchema,
              v.pipe(v.any(), v.description('The Amazon S3 logging configuration.')),
            ]),
          }),
        ),
        v.description('Logging configuration defines where Image Builder uploads your logs.'),
      ),
    ),
    keyPair: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
        v.description(
          'The key pair of the infrastructure configuration. You can use this to log on to and debug the instance used to create your image.',
        ),
      ),
    ),
    terminateInstanceOnFailure: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'The terminate instance on failure setting of the infrastructure configuration. Set to false if you want Image Builder to retain the instance used to configure your AMI if the build or test phase of your workflow fails.',
        ),
      ),
    ),
    snsTopicArn: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^arn:aws[^:]*:sns:[^:]+:[0-9]{12}:[a-zA-Z0-9-_]{1,256}$/)),
        v.description(
          '<p>The Amazon Resource Name (ARN) for the SNS topic to which we send image build event notifications.</p> <note> <p>EC2 Image Builder is unable to send notifications to SNS topics that are encrypted using keys from other accounts. The key that is used to encrypt the SNS topic must reside in the account that the Image Builder service runs under.</p> </note>',
        ),
      ),
    ),
    resourceTags: v.optional(
      v.pipe(
        v.record(v.string(), TagValueSchema),
        v.description('The tags attached to the resource created by Image Builder.'),
      ),
    ),
    instanceMetadataOptions: v.optional(
      v.pipe(
        v.partial(
          v.object({
            httpTokens: v.intersect([
              HttpTokensSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>Indicates whether a signed token header is required for instance metadata retrieval requests. The values affect the response as follows:</p> <ul> <li> <p> <b>required</b> – When you retrieve the IAM role credentials, version 2.0 credentials are returned in all cases.</p> </li> <li> <p> <b>optional</b> – You can include a signed token header in your request to retrieve instance metadata, or you can leave it out. If you include it, version 2.0 credentials are returned for the IAM role. Otherwise, version 1.0 credentials are returned.</p> </li> </ul> <p>The default setting is <b>optional</b>.</p>',
                ),
              ),
            ]),
            httpPutResponseHopLimit: v.intersect([
              HttpPutResponseHopLimitSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Limit the number of hops that an instance metadata request can traverse to reach its destination. The default is one hop. However, if HTTP tokens are required, container image builds need a minimum of two hops.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'The instance metadata options that apply to the HTTP requests that pipeline builds use to launch EC2 build and test instances. For more information about instance metadata options, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/configuring-instance-metadata-options.html">Configure the instance metadata options</a> in the <i> <i>Amazon EC2 User Guide</i> </i> for Linux instances, or <a href="https://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/configuring-instance-metadata-options.html">Configure the instance metadata options</a> in the <i> <i>Amazon EC2 Windows Guide</i> </i> for Windows instances.',
        ),
      ),
    ),
    tags: v.optional(
      v.pipe(
        v.record(v.string(), TagValueSchema),
        v.description('The tags of the infrastructure configuration.'),
      ),
    ),
    clientToken: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(36)),
      v.description('The idempotency token used to make this request idempotent.'),
    ),
  }),
  response: CreateInfrastructureConfigurationResponseSchema,
})

export const deleteDeleteComponentComponentBuildVersionArnHandler = defineHandler({
  query: v.object({
    componentBuildVersionArn: v.pipe(
      v.string(),
      v.regex(
        /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):component\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+\/[0-9]+$/,
      ),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DeleteComponentResponseSchema,
})

export const deleteDeleteContainerRecipeContainerRecipeArnHandler = defineHandler({
  query: v.object({
    containerRecipeArn: v.pipe(
      v.string(),
      v.regex(
        /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):container-recipe\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+$/,
      ),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DeleteContainerRecipeResponseSchema,
})

export const deleteDeleteDistributionConfigurationDistributionConfigurationArnHandler =
  defineHandler({
    query: v.object({
      distributionConfigurationArn: v.pipe(
        v.string(),
        v.regex(
          /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):distribution-configuration\/[a-z0-9-_]+$/,
        ),
      ),
    }),
    header: v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
    response: DeleteDistributionConfigurationResponseSchema,
  })

export const deleteDeleteImageImageBuildVersionArnHandler = defineHandler({
  query: v.object({
    imageBuildVersionArn: v.pipe(
      v.string(),
      v.regex(
        /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+\/[0-9]+$/,
      ),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DeleteImageResponseSchema,
})

export const deleteDeleteImagePipelineImagePipelineArnHandler = defineHandler({
  query: v.object({
    imagePipelineArn: v.pipe(
      v.string(),
      v.regex(/^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image-pipeline\/[a-z0-9-_]+$/),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DeleteImagePipelineResponseSchema,
})

export const deleteDeleteImageRecipeImageRecipeArnHandler = defineHandler({
  query: v.object({
    imageRecipeArn: v.pipe(
      v.string(),
      v.regex(
        /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image-recipe\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+$/,
      ),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DeleteImageRecipeResponseSchema,
})

export const deleteDeleteInfrastructureConfigurationInfrastructureConfigurationArnHandler =
  defineHandler({
    query: v.object({
      infrastructureConfigurationArn: v.pipe(
        v.string(),
        v.regex(
          /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):infrastructure-configuration\/[a-z0-9-_]+$/,
        ),
      ),
    }),
    header: v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
    response: DeleteInfrastructureConfigurationResponseSchema,
  })

export const getGetComponentComponentBuildVersionArnHandler = defineHandler({
  query: v.object({
    componentBuildVersionArn: v.pipe(
      v.string(),
      v.regex(
        /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):component\/[a-z0-9-_]+\/(?:(?:([0-9]+|x)\.([0-9]+|x)\.([0-9]+|x))|(?:[0-9]+\.[0-9]+\.[0-9]+\/[0-9]+))$/,
      ),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetComponentResponseSchema,
})

export const getGetComponentPolicyComponentArnHandler = defineHandler({
  query: v.object({
    componentArn: v.pipe(
      v.string(),
      v.regex(
        /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):component\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+\/[0-9]+$/,
      ),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetComponentPolicyResponseSchema,
})

export const getGetContainerRecipeContainerRecipeArnHandler = defineHandler({
  query: v.object({
    containerRecipeArn: v.pipe(
      v.string(),
      v.regex(
        /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):container-recipe\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+$/,
      ),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetContainerRecipeResponseSchema,
})

export const getGetContainerRecipePolicyContainerRecipeArnHandler = defineHandler({
  query: v.object({
    containerRecipeArn: v.pipe(
      v.string(),
      v.regex(
        /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):container-recipe\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+$/,
      ),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetContainerRecipePolicyResponseSchema,
})

export const getGetDistributionConfigurationDistributionConfigurationArnHandler = defineHandler({
  query: v.object({
    distributionConfigurationArn: v.pipe(
      v.string(),
      v.regex(
        /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):distribution-configuration\/[a-z0-9-_]+$/,
      ),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetDistributionConfigurationResponseSchema,
})

export const getGetImageImageBuildVersionArnHandler = defineHandler({
  query: v.object({
    imageBuildVersionArn: v.pipe(
      v.string(),
      v.regex(
        /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image\/[a-z0-9-_]+\/(?:(?:([0-9]+|x)\.([0-9]+|x)\.([0-9]+|x))|(?:[0-9]+\.[0-9]+\.[0-9]+\/[0-9]+))$/,
      ),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetImageResponseSchema,
})

export const getGetImagePipelineImagePipelineArnHandler = defineHandler({
  query: v.object({
    imagePipelineArn: v.pipe(
      v.string(),
      v.regex(/^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image-pipeline\/[a-z0-9-_]+$/),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetImagePipelineResponseSchema,
})

export const getGetImagePolicyImageArnHandler = defineHandler({
  query: v.object({
    imageArn: v.pipe(
      v.string(),
      v.regex(
        /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+\/[0-9]+$/,
      ),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetImagePolicyResponseSchema,
})

export const getGetImageRecipeImageRecipeArnHandler = defineHandler({
  query: v.object({
    imageRecipeArn: v.pipe(
      v.string(),
      v.regex(
        /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image-recipe\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+$/,
      ),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetImageRecipeResponseSchema,
})

export const getGetImageRecipePolicyImageRecipeArnHandler = defineHandler({
  query: v.object({
    imageRecipeArn: v.pipe(
      v.string(),
      v.regex(
        /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image-recipe\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+$/,
      ),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetImageRecipePolicyResponseSchema,
})

export const getGetInfrastructureConfigurationInfrastructureConfigurationArnHandler = defineHandler(
  {
    query: v.object({
      infrastructureConfigurationArn: v.pipe(
        v.string(),
        v.regex(
          /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):infrastructure-configuration\/[a-z0-9-_]+$/,
        ),
      ),
    }),
    header: v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
    response: GetInfrastructureConfigurationResponseSchema,
  },
)

export const getGetWorkflowExecutionWorkflowExecutionIdHandler = defineHandler({
  query: v.object({
    workflowExecutionId: v.pipe(
      v.string(),
      v.regex(/^wf-[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetWorkflowExecutionResponseSchema,
})

export const getGetWorkflowStepExecutionStepExecutionIdHandler = defineHandler({
  query: v.object({
    stepExecutionId: v.pipe(
      v.string(),
      v.regex(/^step-[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetWorkflowStepExecutionResponseSchema,
})

export const putImportComponentHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    name: v.pipe(
      v.pipe(v.string(), v.regex(/^[-_A-Za-z-0-9][-_A-Za-z0-9 ]{1,126}[-_A-Za-z-0-9]$/)),
      v.description('The name of the component.'),
    ),
    semanticVersion: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]+\.[0-9]+\.[0-9]+$/)),
      v.description(
        '<p>The semantic version of the component. This version follows the semantic version syntax.</p> <note> <p>The semantic version has four nodes: &lt;major&gt;.&lt;minor&gt;.&lt;patch&gt;/&lt;build&gt;. You can assign values for the first three, and can filter on all of them.</p> <p> <b>Filtering:</b> With semantic versioning, you have the flexibility to use wildcards (x) to specify the most recent versions or nodes when selecting the base image or components for your recipe. When you use a wildcard in any node, all nodes to the right of the first wildcard must also be wildcards.</p> </note>',
      ),
    ),
    description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
        v.description('The description of the component. Describes the contents of the component.'),
      ),
    ),
    changeDescription: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
        v.description(
          'The change description of the component. This description indicates the change that has been made in this version, or what makes this version different from other versions of this component.',
        ),
      ),
    ),
    type: v.pipe(
      v.picklist(['BUILD', 'TEST']),
      v.description(
        'The type of the component denotes whether the component is used to build the image, or only to test it.',
      ),
    ),
    format: v.pipe(
      v.literal('SHELL'),
      v.description('The format of the resource that you want to import as a component.'),
    ),
    platform: v.pipe(
      v.picklist(['Windows', 'Linux']),
      v.description('The platform of the component.'),
    ),
    data: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
        v.description(
          'The data of the component. Used to specify the data inline. Either <code>data</code> or <code>uri</code> can be used to specify the data within the component.',
        ),
      ),
    ),
    uri: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The uri of the component. Must be an Amazon S3 URL and the requester must have permission to access the Amazon S3 bucket. If you use Amazon S3, you can specify component content up to your service quota. Either <code>data</code> or <code>uri</code> can be used to specify the data within the component.',
        ),
      ),
    ),
    kmsKeyId: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
        v.description('The ID of the KMS key that should be used to encrypt this component.'),
      ),
    ),
    tags: v.optional(
      v.pipe(v.record(v.string(), TagValueSchema), v.description('The tags of the component.')),
    ),
    clientToken: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(36)),
      v.description('The idempotency token of the component.'),
    ),
  }),
  response: ImportComponentResponseSchema,
})

export const putImportVmImageHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
      v.description('The name of the base image that is created by the import process.'),
    ),
    semanticVersion: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]+\.[0-9]+\.[0-9]+$/)),
      v.description(
        '<p>The semantic version to attach to the base image that was created during the import process. This version follows the semantic version syntax.</p> <note> <p>The semantic version has four nodes: &lt;major&gt;.&lt;minor&gt;.&lt;patch&gt;/&lt;build&gt;. You can assign values for the first three, and can filter on all of them.</p> <p> <b>Assignment:</b> For the first three nodes you can assign any positive integer value, including zero, with an upper limit of 2^30-1, or 1073741823 for each node. Image Builder automatically assigns the build number to the fourth node.</p> <p> <b>Patterns:</b> You can use any numeric pattern that adheres to the assignment requirements for the nodes that you can assign. For example, you might choose a software version pattern, such as 1.0.0, or a date, such as 2021.01.01.</p> </note>',
      ),
    ),
    description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
        v.description('The description for the base image that is created by the import process.'),
      ),
    ),
    platform: v.pipe(
      v.picklist(['Windows', 'Linux']),
      v.description('The operating system platform for the imported VM.'),
    ),
    osVersion: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('The operating system version for the imported VM.'),
      ),
    ),
    vmImportTaskId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
      v.description(
        'The <code>importTaskId</code> (API) or <code>ImportTaskId</code> (CLI) from the Amazon EC2 VM import process. Image Builder retrieves information from the import process to pull in the AMI that is created from the VM source as the base image for your recipe.',
      ),
    ),
    tags: v.optional(
      v.pipe(
        v.record(v.string(), TagValueSchema),
        v.description('Tags that are attached to the import resources.'),
      ),
    ),
    clientToken: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(36)),
      v.description(
        'Unique, case-sensitive identifier you provide to ensure idempotency of the request. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/Run_Instance_Idempotency.html">Ensuring idempotency</a> in the <i>Amazon EC2 API Reference</i>.',
      ),
    ),
  }),
  response: ImportVmImageResponseSchema,
})

export const postListComponentBuildVersionsHandler = defineHandler({
  query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    componentVersionArn: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):component\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+$/,
        ),
      ),
      v.description(
        'The component version Amazon Resource Name (ARN) whose versions you want to list.',
      ),
    ),
    maxResults: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(25)),
        v.description('The maximum items to return in a request.'),
      ),
    ),
    nextToken: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(65535)),
        v.description(
          'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
        ),
      ),
    ),
  }),
  response: ListComponentBuildVersionsResponseSchema,
})

export const postListComponentsHandler = defineHandler({
  query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      owner: v.pipe(
        v.picklist(['Self', 'Shared', 'Amazon', 'ThirdParty']),
        v.description(
          'Filters results based on the type of owner for the component. By default, this request returns a list of components that your account owns. To see results for other types of owners, you can specify components that Amazon manages, third party components, or components that other accounts have shared with you.',
        ),
      ),
      filters: v.pipe(
        v.pipe(v.array(FilterSchema), v.minLength(1), v.maxLength(10)),
        v.description(
          '<p>Use the following filters to streamline results:</p> <ul> <li> <p> <code>description</code> </p> </li> <li> <p> <code>name</code> </p> </li> <li> <p> <code>platform</code> </p> </li> <li> <p> <code>supportedOsVersion</code> </p> </li> <li> <p> <code>type</code> </p> </li> <li> <p> <code>version</code> </p> </li> </ul>',
        ),
      ),
      byName: v.pipe(
        v.boolean(),
        v.description('Returns the list of components for the specified name.'),
      ),
      maxResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(25)),
        v.description('The maximum items to return in a request.'),
      ),
      nextToken: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(65535)),
        v.description(
          'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
        ),
      ),
    }),
  ),
  response: ListComponentsResponseSchema,
})

export const postListContainerRecipesHandler = defineHandler({
  query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      owner: v.pipe(
        v.picklist(['Self', 'Shared', 'Amazon', 'ThirdParty']),
        v.description(
          'Returns container recipes belonging to the specified owner, that have been shared with you. You can omit this field to return container recipes belonging to your account.',
        ),
      ),
      filters: v.pipe(
        v.pipe(v.array(FilterSchema), v.minLength(1), v.maxLength(10)),
        v.description(
          '<p>Use the following filters to streamline results:</p> <ul> <li> <p> <code>containerType</code> </p> </li> <li> <p> <code>name</code> </p> </li> <li> <p> <code>parentImage</code> </p> </li> <li> <p> <code>platform</code> </p> </li> </ul>',
        ),
      ),
      maxResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(25)),
        v.description('The maximum items to return in a request.'),
      ),
      nextToken: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
        v.description(
          'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
        ),
      ),
    }),
  ),
  response: ListContainerRecipesResponseSchema,
})

export const postListDistributionConfigurationsHandler = defineHandler({
  query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      filters: v.pipe(
        v.pipe(v.array(FilterSchema), v.minLength(1), v.maxLength(10)),
        v.description('You can filter on <code>name</code> to streamline results.'),
      ),
      maxResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(25)),
        v.description('The maximum items to return in a request.'),
      ),
      nextToken: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(65535)),
        v.description(
          'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
        ),
      ),
    }),
  ),
  response: ListDistributionConfigurationsResponseSchema,
})

export const postListImageBuildVersionsHandler = defineHandler({
  query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    imageVersionArn: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+$/,
        ),
      ),
      v.description(
        'The Amazon Resource Name (ARN) of the image whose build versions you want to retrieve.',
      ),
    ),
    filters: v.optional(
      v.pipe(
        v.pipe(v.array(FilterSchema), v.minLength(1), v.maxLength(10)),
        v.description(
          '<p>Use the following filters to streamline results:</p> <ul> <li> <p> <code>name</code> </p> </li> <li> <p> <code>osVersion</code> </p> </li> <li> <p> <code>platform</code> </p> </li> <li> <p> <code>type</code> </p> </li> <li> <p> <code>version</code> </p> </li> </ul>',
        ),
      ),
    ),
    maxResults: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(25)),
        v.description('The maximum items to return in a request.'),
      ),
    ),
    nextToken: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(65535)),
        v.description(
          'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
        ),
      ),
    ),
  }),
  response: ListImageBuildVersionsResponseSchema,
})

export const postListImagePackagesHandler = defineHandler({
  query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    imageBuildVersionArn: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+\/[0-9]+$/,
        ),
      ),
      v.description(
        'Filter results for the ListImagePackages request by the Image Build Version ARN',
      ),
    ),
    maxResults: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(25)),
        v.description('The maximum items to return in a request.'),
      ),
    ),
    nextToken: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(65535)),
        v.description(
          'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
        ),
      ),
    ),
  }),
  response: ListImagePackagesResponseSchema,
})

export const postListImagePipelineImagesHandler = defineHandler({
  query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    imagePipelineArn: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image-pipeline\/[a-z0-9-_]+$/),
      ),
      v.description(
        'The Amazon Resource Name (ARN) of the image pipeline whose images you want to view.',
      ),
    ),
    filters: v.optional(
      v.pipe(
        v.pipe(v.array(FilterSchema), v.minLength(1), v.maxLength(10)),
        v.description(
          '<p>Use the following filters to streamline results:</p> <ul> <li> <p> <code>name</code> </p> </li> <li> <p> <code>version</code> </p> </li> </ul>',
        ),
      ),
    ),
    maxResults: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(25)),
        v.description('The maximum items to return in a request.'),
      ),
    ),
    nextToken: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(65535)),
        v.description(
          'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
        ),
      ),
    ),
  }),
  response: ListImagePipelineImagesResponseSchema,
})

export const postListImagePipelinesHandler = defineHandler({
  query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      filters: v.pipe(
        v.pipe(v.array(FilterSchema), v.minLength(1), v.maxLength(10)),
        v.description(
          '<p>Use the following filters to streamline results:</p> <ul> <li> <p> <code>description</code> </p> </li> <li> <p> <code>distributionConfigurationArn</code> </p> </li> <li> <p> <code>imageRecipeArn</code> </p> </li> <li> <p> <code>infrastructureConfigurationArn</code> </p> </li> <li> <p> <code>name</code> </p> </li> <li> <p> <code>status</code> </p> </li> </ul>',
        ),
      ),
      maxResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(25)),
        v.description('The maximum items to return in a request.'),
      ),
      nextToken: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(65535)),
        v.description(
          'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
        ),
      ),
    }),
  ),
  response: ListImagePipelinesResponseSchema,
})

export const postListImageRecipesHandler = defineHandler({
  query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      owner: v.pipe(
        v.picklist(['Self', 'Shared', 'Amazon', 'ThirdParty']),
        v.description(
          'The owner defines which image recipes you want to list. By default, this request will only show image recipes owned by your account. You can use this field to specify if you want to view image recipes owned by yourself, by Amazon, or those image recipes that have been shared with you by other customers.',
        ),
      ),
      filters: v.pipe(
        v.pipe(v.array(FilterSchema), v.minLength(1), v.maxLength(10)),
        v.description(
          '<p>Use the following filters to streamline results:</p> <ul> <li> <p> <code>name</code> </p> </li> <li> <p> <code>parentImage</code> </p> </li> <li> <p> <code>platform</code> </p> </li> </ul>',
        ),
      ),
      maxResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(25)),
        v.description('The maximum items to return in a request.'),
      ),
      nextToken: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(65535)),
        v.description(
          'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
        ),
      ),
    }),
  ),
  response: ListImageRecipesResponseSchema,
})

export const postListImageScanFindingAggregationsHandler = defineHandler({
  query: v.partial(v.object({ nextToken: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      filter: v.pipe(
        v.partial(
          v.object({
            name: v.intersect([
              FilterNameSchema,
              v.pipe(
                v.any(),
                v.description('The name of the filter. Filter names are case-sensitive.'),
              ),
            ]),
            values: v.intersect([
              FilterValuesSchema,
              v.pipe(
                v.any(),
                v.description('The filter values. Filter values are case-sensitive.'),
              ),
            ]),
          }),
        ),
        v.description(
          'A filter name and value pair that is used to return a more specific list of results from a list operation. Filters can be used to match a set of resources by specific criteria, such as tags, attributes, or IDs.',
        ),
      ),
      nextToken: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(65535)),
        v.description(
          'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
        ),
      ),
    }),
  ),
  response: ListImageScanFindingAggregationsResponseSchema,
})

export const postListImageScanFindingsHandler = defineHandler({
  query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      filters: v.pipe(
        v.pipe(v.array(ImageScanFindingsFilterSchema), v.length(1)),
        v.description(
          "<p>An array of name value pairs that you can use to filter your results. You can use the following filters to streamline results:</p> <ul> <li> <p> <code>imageBuildVersionArn</code> </p> </li> <li> <p> <code>imagePipelineArn</code> </p> </li> <li> <p> <code>vulnerabilityId</code> </p> </li> <li> <p> <code>severity</code> </p> </li> </ul> <p>If you don't request a filter, then all findings in your account are listed.</p>",
        ),
      ),
      maxResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(25)),
        v.description('The maximum items to return in a request.'),
      ),
      nextToken: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(65535)),
        v.description(
          'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
        ),
      ),
    }),
  ),
  response: ListImageScanFindingsResponseSchema,
})

export const postListImagesHandler = defineHandler({
  query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      owner: v.pipe(
        v.picklist(['Self', 'Shared', 'Amazon', 'ThirdParty']),
        v.description(
          'The owner defines which images you want to list. By default, this request will only show images owned by your account. You can use this field to specify if you want to view images owned by yourself, by Amazon, or those images that have been shared with you by other customers.',
        ),
      ),
      filters: v.pipe(
        v.pipe(v.array(FilterSchema), v.minLength(1), v.maxLength(10)),
        v.description(
          '<p>Use the following filters to streamline results:</p> <ul> <li> <p> <code>name</code> </p> </li> <li> <p> <code>osVersion</code> </p> </li> <li> <p> <code>platform</code> </p> </li> <li> <p> <code>type</code> </p> </li> <li> <p> <code>version</code> </p> </li> </ul>',
        ),
      ),
      byName: v.pipe(
        v.boolean(),
        v.description('Requests a list of images with a specific recipe name.'),
      ),
      maxResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(25)),
        v.description('The maximum items to return in a request.'),
      ),
      nextToken: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(65535)),
        v.description(
          'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
        ),
      ),
      includeDeprecated: v.pipe(
        v.boolean(),
        v.description('Includes deprecated images in the response list.'),
      ),
    }),
  ),
  response: ListImagesResponseSchema,
})

export const postListInfrastructureConfigurationsHandler = defineHandler({
  query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      filters: v.pipe(
        v.pipe(v.array(FilterSchema), v.minLength(1), v.maxLength(10)),
        v.description('You can filter on <code>name</code> to streamline results.'),
      ),
      maxResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(25)),
        v.description('The maximum items to return in a request.'),
      ),
      nextToken: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(65535)),
        v.description(
          'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
        ),
      ),
    }),
  ),
  response: ListInfrastructureConfigurationsResponseSchema,
})

export const getTagsResourceArnHandler = defineHandler({
  param: v.object({
    resourceArn: v.pipe(
      v.string(),
      v.regex(
        /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):(?:image-recipe|container-recipe|infrastructure-configuration|distribution-configuration|component|image|image-pipeline|workflow\/(?:build|test|distribution))\/[a-z0-9-_]+(?:\/(?:(?:x|[0-9]+)\.(?:x|[0-9]+)\.(?:x|[0-9]+))(?:\/[0-9]+)?)?$/,
      ),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: ListTagsForResourceResponseSchema,
})

export const postTagsResourceArnHandler = defineHandler({
  param: v.object({
    resourceArn: v.pipe(
      v.string(),
      v.regex(
        /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):(?:image-recipe|container-recipe|infrastructure-configuration|distribution-configuration|component|image|image-pipeline|workflow\/(?:build|test|distribution))\/[a-z0-9-_]+(?:\/(?:(?:x|[0-9]+)\.(?:x|[0-9]+)\.(?:x|[0-9]+))(?:\/[0-9]+)?)?$/,
      ),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    tags: v.pipe(
      v.record(v.string(), TagValueSchema),
      v.description('The tags to apply to the resource.'),
    ),
  }),
  response: TagResourceResponseSchema,
})

export const deleteTagsResourceArnTagKeysHandler = defineHandler({
  param: v.object({
    resourceArn: v.pipe(
      v.string(),
      v.regex(
        /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):(?:image-recipe|container-recipe|infrastructure-configuration|distribution-configuration|component|image|image-pipeline|workflow\/(?:build|test|distribution))\/[a-z0-9-_]+(?:\/(?:(?:x|[0-9]+)\.(?:x|[0-9]+)\.(?:x|[0-9]+))(?:\/[0-9]+)?)?$/,
      ),
    ),
  }),
  query: v.object({
    tagKeys: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(TagKeySchema),
      v.minLength(1),
      v.maxLength(50),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: UntagResourceResponseSchema,
})

export const postListWorkflowExecutionsHandler = defineHandler({
  query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    maxResults: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(25)),
        v.description('The maximum items to return in a request.'),
      ),
    ),
    nextToken: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(65535)),
        v.description(
          'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
        ),
      ),
    ),
    imageBuildVersionArn: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+\/[0-9]+$/,
        ),
      ),
      v.description(
        'List all workflow runtime instances for the specified image build version resource ARN.',
      ),
    ),
  }),
  response: ListWorkflowExecutionsResponseSchema,
})

export const postListWorkflowStepExecutionsHandler = defineHandler({
  query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    maxResults: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(25)),
        v.description('The maximum items to return in a request.'),
      ),
    ),
    nextToken: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(65535)),
        v.description(
          'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
        ),
      ),
    ),
    workflowExecutionId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^wf-[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/),
      ),
      v.description(
        'The unique identifier that Image Builder assigned to keep track of runtime details when it ran the workflow.',
      ),
    ),
  }),
  response: ListWorkflowStepExecutionsResponseSchema,
})

export const putPutComponentPolicyHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    componentArn: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):component\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+\/[0-9]+$/,
        ),
      ),
      v.description(
        'The Amazon Resource Name (ARN) of the component that this policy should be applied to.',
      ),
    ),
    policy: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(30000)),
      v.description('The policy to apply.'),
    ),
  }),
  response: PutComponentPolicyResponseSchema,
})

export const putPutContainerRecipePolicyHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    containerRecipeArn: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):container-recipe\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+$/,
        ),
      ),
      v.description(
        'The Amazon Resource Name (ARN) of the container recipe that this policy should be applied to.',
      ),
    ),
    policy: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(30000)),
      v.description('The policy to apply to the container recipe.'),
    ),
  }),
  response: PutContainerRecipePolicyResponseSchema,
})

export const putPutImagePolicyHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    imageArn: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+\/[0-9]+$/,
        ),
      ),
      v.description(
        'The Amazon Resource Name (ARN) of the image that this policy should be applied to.',
      ),
    ),
    policy: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(30000)),
      v.description('The policy to apply.'),
    ),
  }),
  response: PutImagePolicyResponseSchema,
})

export const putPutImageRecipePolicyHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    imageRecipeArn: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image-recipe\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+$/,
        ),
      ),
      v.description(
        'The Amazon Resource Name (ARN) of the image recipe that this policy should be applied to.',
      ),
    ),
    policy: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(30000)),
      v.description('The policy to apply.'),
    ),
  }),
  response: PutImageRecipePolicyResponseSchema,
})

export const putStartImagePipelineExecutionHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    imagePipelineArn: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image-pipeline\/[a-z0-9-_]+$/),
      ),
      v.description(
        'The Amazon Resource Name (ARN) of the image pipeline that you want to manually invoke.',
      ),
    ),
    clientToken: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(36)),
      v.description('The idempotency token used to make this request idempotent.'),
    ),
  }),
  response: StartImagePipelineExecutionResponseSchema,
})

export const putUpdateDistributionConfigurationHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    distributionConfigurationArn: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):distribution-configuration\/[a-z0-9-_]+$/,
        ),
      ),
      v.description(
        'The Amazon Resource Name (ARN) of the distribution configuration that you want to update.',
      ),
    ),
    description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
        v.description('The description of the distribution configuration.'),
      ),
    ),
    distributions: v.pipe(
      v.array(DistributionSchema),
      v.description('The distributions of the distribution configuration.'),
    ),
    clientToken: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(36)),
      v.description('The idempotency token of the distribution configuration.'),
    ),
  }),
  response: UpdateDistributionConfigurationResponseSchema,
})

export const putUpdateImagePipelineHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    imagePipelineArn: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image-pipeline\/[a-z0-9-_]+$/),
      ),
      v.description(
        'The Amazon Resource Name (ARN) of the image pipeline that you want to update.',
      ),
    ),
    description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
        v.description('The description of the image pipeline.'),
      ),
    ),
    imageRecipeArn: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image-recipe\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+$/,
          ),
        ),
        v.description(
          'The Amazon Resource Name (ARN) of the image recipe that will be used to configure images updated by this image pipeline.',
        ),
      ),
    ),
    containerRecipeArn: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):container-recipe\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+$/,
          ),
        ),
        v.description('The Amazon Resource Name (ARN) of the container pipeline to update.'),
      ),
    ),
    infrastructureConfigurationArn: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):infrastructure-configuration\/[a-z0-9-_]+$/,
        ),
      ),
      v.description(
        'The Amazon Resource Name (ARN) of the infrastructure configuration that Image Builder uses to build images that this image pipeline has updated.',
      ),
    ),
    distributionConfigurationArn: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):distribution-configuration\/[a-z0-9-_]+$/,
          ),
        ),
        v.description(
          'The Amazon Resource Name (ARN) of the distribution configuration that Image Builder uses to configure and distribute images that this image pipeline has updated.',
        ),
      ),
    ),
    imageTestsConfiguration: v.optional(
      v.pipe(
        v.partial(
          v.object({
            imageTestsEnabled: v.intersect([
              NullableBooleanSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Determines if tests should run after building the image. Image Builder defaults to enable tests to run following the image build, before image distribution.',
                ),
              ),
            ]),
            timeoutMinutes: v.intersect([
              ImageTestsTimeoutMinutesSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>The maximum time in minutes that tests are permitted to run.</p> <note> <p>The timeoutMinutes attribute is not currently active. This value is ignored.</p> </note>',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'Configure image tests for your pipeline build. Tests run after building the image, to verify that the AMI or container image is valid before distributing it.',
        ),
      ),
    ),
    enhancedImageMetadataEnabled: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Collects additional information about the image being created, including the operating system (OS) version and package list. This information is used to enhance the overall experience of using EC2 Image Builder. Enabled by default.',
        ),
      ),
    ),
    schedule: v.optional(
      v.pipe(
        v.partial(
          v.object({
            scheduleExpression: v.intersect([
              NonEmptyStringSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>The cron expression determines how often EC2 Image Builder evaluates your <code>pipelineExecutionStartCondition</code>.</p> <p>For information on how to format a cron expression in Image Builder, see <a href="https://docs.aws.amazon.com/imagebuilder/latest/userguide/image-builder-cron.html">Use cron expressions in EC2 Image Builder</a>.</p>',
                ),
              ),
            ]),
            timezone: v.intersect([
              TimezoneSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The timezone that applies to the scheduling expression. For example, "Etc/UTC", "America/Los_Angeles" in the <a href="https://www.joda.org/joda-time/timezones.html">IANA timezone format</a>. If not specified this defaults to UTC.',
                ),
              ),
            ]),
            pipelineExecutionStartCondition: v.intersect([
              PipelineExecutionStartConditionSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The condition configures when the pipeline should trigger a new image build. When the <code>pipelineExecutionStartCondition</code> is set to <code>EXPRESSION_MATCH_AND_DEPENDENCY_UPDATES_AVAILABLE</code>, and you use semantic version filters on the base image or components in your image recipe, EC2 Image Builder will build a new image only when there are new versions of the image or components in your recipe that match the semantic version filter. When it is set to <code>EXPRESSION_MATCH_ONLY</code>, it will build a new image every time the CRON expression matches the current time. For semantic version syntax, see <a href="https://docs.aws.amazon.com/imagebuilder/latest/APIReference/API_CreateComponent.html">CreateComponent</a> in the <i> EC2 Image Builder API Reference</i>.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'A schedule configures how often and when a pipeline will automatically create a new image.',
        ),
      ),
    ),
    status: v.optional(
      v.pipe(
        v.picklist(['DISABLED', 'ENABLED']),
        v.description('The status of the image pipeline.'),
      ),
    ),
    clientToken: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(36)),
      v.description('The idempotency token used to make this request idempotent.'),
    ),
    imageScanningConfiguration: v.optional(
      v.pipe(
        v.partial(
          v.object({
            imageScanningEnabled: v.intersect([
              NullableBooleanSchema,
              v.pipe(
                v.any(),
                v.description(
                  'A setting that indicates whether Image Builder keeps a snapshot of the vulnerability scans that Amazon Inspector runs against the build instance when you create a new image.',
                ),
              ),
            ]),
            ecrConfiguration: v.intersect([
              EcrConfigurationSchema,
              v.pipe(
                v.any(),
                v.description('Contains Amazon ECR settings for vulnerability scans.'),
              ),
            ]),
          }),
        ),
        v.description(
          'Contains settings for Image Builder image resource and container image scans.',
        ),
      ),
    ),
  }),
  response: UpdateImagePipelineResponseSchema,
})

export const putUpdateInfrastructureConfigurationHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    infrastructureConfigurationArn: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):infrastructure-configuration\/[a-z0-9-_]+$/,
        ),
      ),
      v.description(
        'The Amazon Resource Name (ARN) of the infrastructure configuration that you want to update.',
      ),
    ),
    description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
        v.description('The description of the infrastructure configuration.'),
      ),
    ),
    instanceTypes: v.optional(
      v.pipe(
        v.array(InstanceTypeSchema),
        v.description(
          'The instance types of the infrastructure configuration. You can specify one or more instance types to use for this build. The service will pick one of these instance types based on availability.',
        ),
      ),
    ),
    instanceProfileName: v.pipe(
      v.pipe(v.string(), v.regex(/^[\w+=,.@-]+$/), v.minCodePoints(1), v.maxCodePoints(256)),
      v.description(
        'The instance profile to associate with the instance used to customize your Amazon EC2 AMI.',
      ),
    ),
    securityGroupIds: v.optional(
      v.pipe(
        v.array(NonEmptyStringSchema),
        v.description(
          'The security group IDs to associate with the instance used to customize your Amazon EC2 AMI.',
        ),
      ),
    ),
    subnetId: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
        v.description(
          'The subnet ID to place the instance used to customize your Amazon EC2 AMI in.',
        ),
      ),
    ),
    logging: v.optional(
      v.pipe(
        v.partial(
          v.object({
            s3Logs: v.intersect([
              S3LogsSchema,
              v.pipe(v.any(), v.description('The Amazon S3 logging configuration.')),
            ]),
          }),
        ),
        v.description('Logging configuration defines where Image Builder uploads your logs.'),
      ),
    ),
    keyPair: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
        v.description(
          'The key pair of the infrastructure configuration. You can use this to log on to and debug the instance used to create your image.',
        ),
      ),
    ),
    terminateInstanceOnFailure: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'The terminate instance on failure setting of the infrastructure configuration. Set to false if you want Image Builder to retain the instance used to configure your AMI if the build or test phase of your workflow fails.',
        ),
      ),
    ),
    snsTopicArn: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^arn:aws[^:]*:sns:[^:]+:[0-9]{12}:[a-zA-Z0-9-_]{1,256}$/)),
        v.description(
          '<p>The Amazon Resource Name (ARN) for the SNS topic to which we send image build event notifications.</p> <note> <p>EC2 Image Builder is unable to send notifications to SNS topics that are encrypted using keys from other accounts. The key that is used to encrypt the SNS topic must reside in the account that the Image Builder service runs under.</p> </note>',
        ),
      ),
    ),
    clientToken: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(36)),
      v.description('The idempotency token used to make this request idempotent.'),
    ),
    resourceTags: v.optional(
      v.pipe(
        v.record(v.string(), TagValueSchema),
        v.description('The tags attached to the resource created by Image Builder.'),
      ),
    ),
    instanceMetadataOptions: v.optional(
      v.pipe(
        v.partial(
          v.object({
            httpTokens: v.intersect([
              HttpTokensSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>Indicates whether a signed token header is required for instance metadata retrieval requests. The values affect the response as follows:</p> <ul> <li> <p> <b>required</b> – When you retrieve the IAM role credentials, version 2.0 credentials are returned in all cases.</p> </li> <li> <p> <b>optional</b> – You can include a signed token header in your request to retrieve instance metadata, or you can leave it out. If you include it, version 2.0 credentials are returned for the IAM role. Otherwise, version 1.0 credentials are returned.</p> </li> </ul> <p>The default setting is <b>optional</b>.</p>',
                ),
              ),
            ]),
            httpPutResponseHopLimit: v.intersect([
              HttpPutResponseHopLimitSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Limit the number of hops that an instance metadata request can traverse to reach its destination. The default is one hop. However, if HTTP tokens are required, container image builds need a minimum of two hops.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'The instance metadata options that apply to the HTTP requests that pipeline builds use to launch EC2 build and test instances. For more information about instance metadata options, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/configuring-instance-metadata-options.html">Configure the instance metadata options</a> in the <i> <i>Amazon EC2 User Guide</i> </i> for Linux instances, or <a href="https://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/configuring-instance-metadata-options.html">Configure the instance metadata options</a> in the <i> <i>Amazon EC2 Windows Guide</i> </i> for Windows instances.',
        ),
      ),
    ),
  }),
  response: UpdateInfrastructureConfigurationResponseSchema,
})
