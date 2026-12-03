import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const NonEmptyStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type NonEmptyString = typeof NonEmptyStringSchema.infer

export const ClientTokenSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))

export type ClientToken = typeof ClientTokenSchema.infer

export const ImageBuildVersionArnSchema = type('string').and(
  /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+\/[0-9]+$/,
)

export type ImageBuildVersionArn = typeof ImageBuildVersionArnSchema.infer

export const CancelImageCreationResponseSchema = type({
  'requestId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The request ID that uniquely identifies this request.'),
  ),
  'clientToken?': type(ClientTokenSchema).and(
    type('unknown').describe('The idempotency token that was used for this request.'),
  ),
  'imageBuildVersionArn?': type(ImageBuildVersionArnSchema).and(
    type('unknown').describe('The ARN of the image whose creation this request canceled.'),
  ),
})

export type CancelImageCreationResponse = typeof CancelImageCreationResponseSchema.infer

export const ServiceExceptionSchema = type('unknown')

export type ServiceException = typeof ServiceExceptionSchema.infer

export const ClientExceptionSchema = type('unknown')

export type ClientException = typeof ClientExceptionSchema.infer

export const ServiceUnavailableExceptionSchema = type('unknown')

export type ServiceUnavailableException = typeof ServiceUnavailableExceptionSchema.infer

export const InvalidRequestExceptionSchema = type('unknown')

export type InvalidRequestException = typeof InvalidRequestExceptionSchema.infer

export const IdempotentParameterMismatchExceptionSchema = type('unknown')

export type IdempotentParameterMismatchException =
  typeof IdempotentParameterMismatchExceptionSchema.infer

export const ForbiddenExceptionSchema = type('unknown')

export type ForbiddenException = typeof ForbiddenExceptionSchema.infer

export const CallRateLimitExceededExceptionSchema = type('unknown')

export type CallRateLimitExceededException = typeof CallRateLimitExceededExceptionSchema.infer

export const ResourceInUseExceptionSchema = type('unknown')

export type ResourceInUseException = typeof ResourceInUseExceptionSchema.infer

export const ComponentBuildVersionArnSchema = type('string').and(
  /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):component\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+\/[0-9]+$/,
)

export type ComponentBuildVersionArn = typeof ComponentBuildVersionArnSchema.infer

export const CreateComponentResponseSchema = type({
  'requestId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The request ID that uniquely identifies this request.'),
  ),
  'clientToken?': type(ClientTokenSchema).and(
    type('unknown').describe('The idempotency token used to make this request idempotent.'),
  ),
  'componentBuildVersionArn?': type(ComponentBuildVersionArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the component that this request created.',
    ),
  ),
})

export type CreateComponentResponse = typeof CreateComponentResponseSchema.infer

export const OsVersionSchema = type('string').narrow(
  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
)

export type OsVersion = typeof OsVersionSchema.infer

export const TagValueSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
)

export type TagValue = typeof TagValueSchema.infer

export const InvalidVersionNumberExceptionSchema = type('unknown')

export type InvalidVersionNumberException = typeof InvalidVersionNumberExceptionSchema.infer

export const InvalidParameterCombinationExceptionSchema = type('unknown')

export type InvalidParameterCombinationException =
  typeof InvalidParameterCombinationExceptionSchema.infer

export const ServiceQuotaExceededExceptionSchema = type('unknown')

export type ServiceQuotaExceededException = typeof ServiceQuotaExceededExceptionSchema.infer

export const ContainerRecipeArnSchema = type('string').and(
  /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):container-recipe\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+$/,
)

export type ContainerRecipeArn = typeof ContainerRecipeArnSchema.infer

export const CreateContainerRecipeResponseSchema = type({
  'requestId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The request ID that uniquely identifies this request.'),
  ),
  'clientToken?': type(ClientTokenSchema).and(
    type('unknown').describe('The client token used to make this request idempotent.'),
  ),
  'containerRecipeArn?': type(ContainerRecipeArnSchema).and(
    type('unknown').describe(
      'Returns the Amazon Resource Name (ARN) of the container recipe that the request created.',
    ),
  ),
})

export type CreateContainerRecipeResponse = typeof CreateContainerRecipeResponseSchema.infer

export const ComponentVersionArnOrBuildVersionArnSchema = type('string').and(
  /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):component\/[a-z0-9-_]+\/(?:(?:([0-9]+|x)\.([0-9]+|x)\.([0-9]+|x))|(?:[0-9]+\.[0-9]+\.[0-9]+\/[0-9]+))$/,
)

export type ComponentVersionArnOrBuildVersionArn =
  typeof ComponentVersionArnOrBuildVersionArnSchema.infer

export const ComponentParameterNameSchema = type('string')
  .and(/[^\x00]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type ComponentParameterName = typeof ComponentParameterNameSchema.infer

export const ComponentParameterValueSchema = type('string')
  .and(/[^\x00]*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))

export type ComponentParameterValue = typeof ComponentParameterValueSchema.infer

export const ComponentParameterValueListSchema = type(ComponentParameterValueSchema).array()

export type ComponentParameterValueList = typeof ComponentParameterValueListSchema.infer

export const ComponentParameterSchema = type({
  name: type(ComponentParameterNameSchema).and(
    type('unknown').describe('The name of the component parameter to set.'),
  ),
  value: type(ComponentParameterValueListSchema).and(
    type('unknown').describe('Sets the value for the named component parameter.'),
  ),
}).describe('Contains a key/value pair that sets the named component parameter.')

export type ComponentParameter = typeof ComponentParameterSchema.infer

export const ComponentParameterListSchema = type(type(ComponentParameterSchema).array()).and(
  type('unknown[] >= 1'),
)

export type ComponentParameterList = typeof ComponentParameterListSchema.infer

export const ComponentConfigurationSchema = type({
  componentArn: type(ComponentVersionArnOrBuildVersionArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the component.'),
  ),
  'parameters?': type(ComponentParameterListSchema).and(
    type('unknown').describe(
      'A group of parameter settings that Image Builder uses to configure the component for a specific recipe.',
    ),
  ),
}).describe('Configuration details of the component.')

export type ComponentConfiguration = typeof ComponentConfigurationSchema.infer

export const NullableBooleanSchema = type('boolean')

export type NullableBoolean = typeof NullableBooleanSchema.infer

export const EbsIopsIntegerSchema = type('number.integer >= 100 & number.integer <= 64000')

export type EbsIopsInteger = typeof EbsIopsIntegerSchema.infer

export const EbsVolumeSizeIntegerSchema = type('number.integer >= 1 & number.integer <= 16000')

export type EbsVolumeSizeInteger = typeof EbsVolumeSizeIntegerSchema.infer

export const EbsVolumeTypeSchema = type(
  "'standard' | 'io1' | 'io2' | 'gp2' | 'gp3' | 'sc1' | 'st1'",
)

export type EbsVolumeType = typeof EbsVolumeTypeSchema.infer

export const EbsVolumeThroughputSchema = type('number.integer >= 125 & number.integer <= 1000')

export type EbsVolumeThroughput = typeof EbsVolumeThroughputSchema.infer

export const EbsInstanceBlockDeviceSpecificationSchema = type({
  'encrypted?': type(NullableBooleanSchema).and(
    type('unknown').describe('Use to configure device encryption.'),
  ),
  'deleteOnTermination?': type(NullableBooleanSchema).and(
    type('unknown').describe('Use to configure delete on termination of the associated device.'),
  ),
  'iops?': type(EbsIopsIntegerSchema).and(
    type('unknown').describe('Use to configure device IOPS.'),
  ),
  'kmsKeyId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('Use to configure the KMS key to use when encrypting the device.'),
  ),
  'snapshotId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The snapshot that defines the device contents.'),
  ),
  'volumeSize?': type(EbsVolumeSizeIntegerSchema).and(
    type('unknown').describe("Use to override the device's volume size."),
  ),
  'volumeType?': type(EbsVolumeTypeSchema).and(
    type('unknown').describe("Use to override the device's volume type."),
  ),
  'throughput?': type(EbsVolumeThroughputSchema).and(
    type('unknown').describe(
      ' <b>For GP3 volumes only</b> – The throughput in MiB/s that the volume supports.',
    ),
  ),
}).describe('Amazon EBS-specific block device mapping specifications.')

export type EbsInstanceBlockDeviceSpecification =
  typeof EbsInstanceBlockDeviceSpecificationSchema.infer

export const EmptyStringSchema = type('string').narrow(
  (data, ctx) => [...data].length === 0 || ctx.mustBe('exactly 0 characters'),
)

export type EmptyString = typeof EmptyStringSchema.infer

export const InstanceBlockDeviceMappingSchema = type({
  'deviceName?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The device to which these mappings apply.'),
  ),
  'ebs?': type(EbsInstanceBlockDeviceSpecificationSchema).and(
    type('unknown').describe('Use to manage Amazon EBS-specific configuration for this mapping.'),
  ),
  'virtualName?': type(NonEmptyStringSchema).and(
    type('unknown').describe('Use to manage instance ephemeral devices.'),
  ),
  'noDevice?': type(EmptyStringSchema).and(
    type('unknown').describe('Use to remove a mapping from the base image.'),
  ),
}).describe('Defines block device mappings for the instance used to configure your image.')

export type InstanceBlockDeviceMapping = typeof InstanceBlockDeviceMappingSchema.infer

export const InstanceBlockDeviceMappingsSchema = type(InstanceBlockDeviceMappingSchema).array()

export type InstanceBlockDeviceMappings = typeof InstanceBlockDeviceMappingsSchema.infer

export const ContainerRepositoryServiceSchema = type("'ECR'")

export type ContainerRepositoryService = typeof ContainerRepositoryServiceSchema.infer

export const ResourceAlreadyExistsExceptionSchema = type('unknown')

export type ResourceAlreadyExistsException = typeof ResourceAlreadyExistsExceptionSchema.infer

export const DistributionConfigurationArnSchema = type('string').and(
  /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):distribution-configuration\/[a-z0-9-_]+$/,
)

export type DistributionConfigurationArn = typeof DistributionConfigurationArnSchema.infer

export const CreateDistributionConfigurationResponseSchema = type({
  'requestId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The request ID that uniquely identifies this request.'),
  ),
  'clientToken?': type(ClientTokenSchema).and(
    type('unknown').describe('The idempotency token used to make this request idempotent.'),
  ),
  'distributionConfigurationArn?': type(DistributionConfigurationArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the distribution configuration that was created by this request.',
    ),
  ),
})

export type CreateDistributionConfigurationResponse =
  typeof CreateDistributionConfigurationResponseSchema.infer

export const AmiNameStringSchema = type('string')
  .and(/^[-_A-Za-z0-9{][-_A-Za-z0-9\s:{}\.]+[-_A-Za-z0-9}]$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 127 || ctx.mustBe('at most 127 characters'))

export type AmiNameString = typeof AmiNameStringSchema.infer

export const AccountIdSchema = type('string').and(/^[0-9]{12}$/)

export type AccountId = typeof AccountIdSchema.infer

export const AccountListSchema = type(type(AccountIdSchema).array()).and(
  type('1 <= unknown[] <= 1536'),
)

export type AccountList = typeof AccountListSchema.infer

export const TagMapSchema = type({ '[string]': TagValueSchema })

export type TagMap = typeof TagMapSchema.infer

export const StringListSchema = type(NonEmptyStringSchema).array()

export type StringList = typeof StringListSchema.infer

export const OrganizationArnSchema = type('string').and(
  /^arn:aws[^:]*:organizations::[0-9]{12}:organization\/o-[a-z0-9]{10,32}$/,
)

export type OrganizationArn = typeof OrganizationArnSchema.infer

export const OrganizationArnListSchema = type(type(OrganizationArnSchema).array()).and(
  type('1 <= unknown[] <= 25'),
)

export type OrganizationArnList = typeof OrganizationArnListSchema.infer

export const OrganizationalUnitArnSchema = type('string').and(
  /^arn:aws[^:]*:organizations::[0-9]{12}:ou\/o-[a-z0-9]{10,32}\/ou-[0-9a-z]{4,32}-[0-9a-z]{8,32}/,
)

export type OrganizationalUnitArn = typeof OrganizationalUnitArnSchema.infer

export const OrganizationalUnitArnListSchema = type(type(OrganizationalUnitArnSchema).array()).and(
  type('1 <= unknown[] <= 25'),
)

export type OrganizationalUnitArnList = typeof OrganizationalUnitArnListSchema.infer

export const LaunchPermissionConfigurationSchema = type({
  'userIds?': type(AccountListSchema).and(
    type('unknown').describe('The Amazon Web Services account ID.'),
  ),
  'userGroups?': type(StringListSchema).and(type('unknown').describe('The name of the group.')),
  'organizationArns?': type(OrganizationArnListSchema).and(
    type('unknown').describe(
      'The ARN for an Amazon Web Services Organization that you want to share your AMI with. For more information, see <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_introduction.html">What is Organizations?</a>.',
    ),
  ),
  'organizationalUnitArns?': type(OrganizationalUnitArnListSchema).and(
    type('unknown').describe(
      'The ARN for an Organizations organizational unit (OU) that you want to share your AMI with. For more information about key concepts for Organizations, see <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_getting-started_concepts.html">Organizations terminology and concepts</a>.',
    ),
  ),
}).describe(
  'Describes the configuration for a launch permission. The launch permission modification request is sent to the <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_ModifyImageAttribute.html">Amazon EC2 ModifyImageAttribute</a> API on behalf of the user for each Region they have selected to distribute the AMI. To make an AMI public, set the launch permission authorized accounts to <code>all</code>. See the examples for making an AMI public at <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_ModifyImageAttribute.html">Amazon EC2 ModifyImageAttribute</a>.',
)

export type LaunchPermissionConfiguration = typeof LaunchPermissionConfigurationSchema.infer

export const AmiDistributionConfigurationSchema = type({
  'name?': type(AmiNameStringSchema).and(type('unknown').describe('The name of the output AMI.')),
  'description?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The description of the AMI distribution configuration. Minimum and maximum length are in characters.',
    ),
  ),
  'targetAccountIds?': type(AccountListSchema).and(
    type('unknown').describe('The ID of an account to which you want to distribute an image.'),
  ),
  'amiTags?': type(TagMapSchema).and(
    type('unknown').describe('The tags to apply to AMIs distributed to this Region.'),
  ),
  'kmsKeyId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The KMS key identifier used to encrypt the distributed image.'),
  ),
  'launchPermission?': type(LaunchPermissionConfigurationSchema).and(
    type('unknown').describe(
      'Launch permissions can be used to configure which Amazon Web Services accounts can use the AMI to launch instances.',
    ),
  ),
}).describe('Define and configure the output AMIs of the pipeline.')

export type AmiDistributionConfiguration = typeof AmiDistributionConfigurationSchema.infer

export const TargetContainerRepositorySchema = type({
  service: type(ContainerRepositoryServiceSchema).and(
    type('unknown').describe('Specifies the service in which this image was registered.'),
  ),
  repositoryName: type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The name of the container repository where the output container image is stored. This name is prefixed by the repository location.',
    ),
  ),
}).describe('The container repository where the output container image is stored.')

export type TargetContainerRepository = typeof TargetContainerRepositorySchema.infer

export const ContainerDistributionConfigurationSchema = type({
  'description?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The description of the container distribution configuration.'),
  ),
  'containerTags?': type(StringListSchema).and(
    type('unknown').describe('Tags that are attached to the container distribution configuration.'),
  ),
  targetRepository: type(TargetContainerRepositorySchema).and(
    type('unknown').describe(
      'The destination repository for the container distribution configuration.',
    ),
  ),
}).describe(
  'Container distribution settings for encryption, licensing, and sharing in a specific Region.',
)

export type ContainerDistributionConfiguration =
  typeof ContainerDistributionConfigurationSchema.infer

export const LicenseConfigurationArnSchema = type('string').and(
  /^arn:aws[^:]*:license-manager:[^:]+:[0-9]{12}:license-configuration:lic-[a-z0-9-_]{32}$/,
)

export type LicenseConfigurationArn = typeof LicenseConfigurationArnSchema.infer

export const LicenseConfigurationArnListSchema = type(
  type(LicenseConfigurationArnSchema).array(),
).and(type('1 <= unknown[] <= 50'))

export type LicenseConfigurationArnList = typeof LicenseConfigurationArnListSchema.infer

export const LaunchTemplateIdSchema = type('string').and(/^lt-[a-z0-9-_]{17}$/)

export type LaunchTemplateId = typeof LaunchTemplateIdSchema.infer

export const BooleanSchema = type('boolean')

export type Boolean = typeof BooleanSchema.infer

export const LaunchTemplateConfigurationSchema = type({
  launchTemplateId: type(LaunchTemplateIdSchema).and(
    type('unknown').describe('Identifies the Amazon EC2 launch template to use.'),
  ),
  'accountId?': type(AccountIdSchema).and(
    type('unknown').describe('The account ID that this configuration applies to.'),
  ),
  'setDefaultVersion?': type(BooleanSchema).and(
    type('unknown').describe(
      'Set the specified Amazon EC2 launch template as the default launch template for the specified account.',
    ),
  ),
}).describe('Identifies an Amazon EC2 launch template to use for a specific account.')

export type LaunchTemplateConfiguration = typeof LaunchTemplateConfigurationSchema.infer

export const LaunchTemplateConfigurationListSchema = type(
  type(LaunchTemplateConfigurationSchema).array(),
).and(type('1 <= unknown[] <= 100'))

export type LaunchTemplateConfigurationList = typeof LaunchTemplateConfigurationListSchema.infer

export const DiskImageFormatSchema = type("'VMDK' | 'RAW' | 'VHD'")

export type DiskImageFormat = typeof DiskImageFormatSchema.infer

export const S3ExportConfigurationSchema = type({
  roleName: type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The name of the role that grants VM Import/Export permission to export images to your S3 bucket.',
    ),
  ),
  diskImageFormat: type(DiskImageFormatSchema).and(
    type('unknown').describe(
      '<p>Export the updated image to one of the following supported disk image formats:</p> <ul> <li> <p> <b>Virtual Hard Disk (VHD)</b> – Compatible with Citrix Xen and Microsoft Hyper-V virtualization products.</p> </li> <li> <p> <b>Stream-optimized ESX Virtual Machine Disk (VMDK)</b> – Compatible with VMware ESX and VMware vSphere versions 4, 5, and 6.</p> </li> <li> <p> <b>Raw</b> – Raw format.</p> </li> </ul>',
    ),
  ),
  s3Bucket: type(NonEmptyStringSchema).and(
    type('unknown').describe('The S3 bucket in which to store the output disk images for your VM.'),
  ),
  's3Prefix?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The Amazon S3 path for the bucket where the output disk images for your VM are stored.',
    ),
  ),
}).describe(
  'Properties that configure export from your build instance to a compatible file format for your VM.',
)

export type S3ExportConfiguration = typeof S3ExportConfigurationSchema.infer

export const TargetResourceCountSchema = type('number.integer >= 1 & number.integer <= 10000')

export type TargetResourceCount = typeof TargetResourceCountSchema.infer

export const FastLaunchSnapshotConfigurationSchema = type({
  'targetResourceCount?': type(TargetResourceCountSchema).and(
    type('unknown').describe(
      'The number of pre-provisioned snapshots to keep on hand for a fast-launch enabled Windows AMI.',
    ),
  ),
}).describe(
  'Configuration settings for creating and managing pre-provisioned snapshots for a fast-launch enabled Windows AMI.',
)

export type FastLaunchSnapshotConfiguration = typeof FastLaunchSnapshotConfigurationSchema.infer

export const MaxParallelLaunchesSchema = type('number.integer >= 1 & number.integer <= 10000')

export type MaxParallelLaunches = typeof MaxParallelLaunchesSchema.infer

export const FastLaunchLaunchTemplateSpecificationSchema = type({
  'launchTemplateId?': type(LaunchTemplateIdSchema).and(
    type('unknown').describe(
      'The ID of the launch template to use for faster launching for a Windows AMI.',
    ),
  ),
  'launchTemplateName?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The name of the launch template to use for faster launching for a Windows AMI.',
    ),
  ),
  'launchTemplateVersion?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The version of the launch template to use for faster launching for a Windows AMI.',
    ),
  ),
}).describe(
  '<p>Identifies the launch template that the associated Windows AMI uses for launching an instance when faster launching is enabled.</p> <note> <p>You can specify either the <code>launchTemplateName</code> or the <code>launchTemplateId</code>, but not both.</p> </note>',
)

export type FastLaunchLaunchTemplateSpecification =
  typeof FastLaunchLaunchTemplateSpecificationSchema.infer

export const FastLaunchConfigurationSchema = type({
  enabled: type(BooleanSchema).and(
    type('unknown').describe(
      'A Boolean that represents the current state of faster launching for the Windows AMI. Set to <code>true</code> to start using Windows faster launching, or <code>false</code> to stop using it.',
    ),
  ),
  'snapshotConfiguration?': type(FastLaunchSnapshotConfigurationSchema).and(
    type('unknown').describe(
      'Configuration settings for managing the number of snapshots that are created from pre-provisioned instances for the Windows AMI when faster launching is enabled.',
    ),
  ),
  'maxParallelLaunches?': type(MaxParallelLaunchesSchema).and(
    type('unknown').describe(
      'The maximum number of parallel instances that are launched for creating resources.',
    ),
  ),
  'launchTemplate?': type(FastLaunchLaunchTemplateSpecificationSchema).and(
    type('unknown').describe(
      'The launch template that the fast-launch enabled Windows AMI uses when it launches Windows instances to create pre-provisioned snapshots.',
    ),
  ),
  'accountId?': type(AccountIdSchema).and(
    type('unknown').describe('The owner account ID for the fast-launch enabled Windows AMI.'),
  ),
}).describe('Define and configure faster launching for output Windows AMIs.')

export type FastLaunchConfiguration = typeof FastLaunchConfigurationSchema.infer

export const FastLaunchConfigurationListSchema = type(
  type(FastLaunchConfigurationSchema).array(),
).and(type('1 <= unknown[] <= 1000'))

export type FastLaunchConfigurationList = typeof FastLaunchConfigurationListSchema.infer

export const DistributionSchema = type({
  region: type(NonEmptyStringSchema).and(type('unknown').describe('The target Region.')),
  'amiDistributionConfiguration?': type(AmiDistributionConfigurationSchema).and(
    type('unknown').describe(
      'The specific AMI settings; for example, launch permissions or AMI tags.',
    ),
  ),
  'containerDistributionConfiguration?': type(ContainerDistributionConfigurationSchema).and(
    type('unknown').describe(
      'Container distribution settings for encryption, licensing, and sharing in a specific Region.',
    ),
  ),
  'licenseConfigurationArns?': type(LicenseConfigurationArnListSchema).and(
    type('unknown').describe(
      'The License Manager Configuration to associate with the AMI in the specified Region.',
    ),
  ),
  'launchTemplateConfigurations?': type(LaunchTemplateConfigurationListSchema).and(
    type('unknown').describe(
      'A group of launchTemplateConfiguration settings that apply to image distribution for specified accounts.',
    ),
  ),
  's3ExportConfiguration?': type(S3ExportConfigurationSchema).and(
    type('unknown').describe(
      'Configure export settings to deliver disk images created from your image build, using a file format that is compatible with your VMs in that Region.',
    ),
  ),
  'fastLaunchConfigurations?': type(FastLaunchConfigurationListSchema).and(
    type('unknown').describe(
      'The Windows faster-launching configurations to use for AMI distribution.',
    ),
  ),
}).describe('Defines the settings for a specific Region.')

export type Distribution = typeof DistributionSchema.infer

export const CreateImageResponseSchema = type({
  'requestId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The request ID that uniquely identifies this request.'),
  ),
  'clientToken?': type(ClientTokenSchema).and(
    type('unknown').describe('The idempotency token used to make this request idempotent.'),
  ),
  'imageBuildVersionArn?': type(ImageBuildVersionArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the image that this request created.',
    ),
  ),
})

export type CreateImageResponse = typeof CreateImageResponseSchema.infer

export const ImageTestsTimeoutMinutesSchema = type('number.integer >= 60 & number.integer <= 1440')

export type ImageTestsTimeoutMinutes = typeof ImageTestsTimeoutMinutesSchema.infer

export const EcrConfigurationSchema = type({
  'repositoryName?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The name of the container repository that Amazon Inspector scans to identify findings for your container images. The name includes the path for the repository location. If you don’t provide this information, Image Builder creates a repository in your account named <code>image-builder-image-scanning-repository</code> for vulnerability scans of your output container images.',
    ),
  ),
  'containerTags?': type(StringListSchema).and(
    type('unknown').describe(
      'Tags for Image Builder to apply to the output container image that &amp;INS; scans. Tags can help you identify and manage your scanned images.',
    ),
  ),
}).describe(
  'Settings that Image Builder uses to configure the ECR repository and the output container images that Amazon Inspector scans.',
)

export type EcrConfiguration = typeof EcrConfigurationSchema.infer

export const ImagePipelineArnSchema = type('string').and(
  /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image-pipeline\/[a-z0-9-_]+$/,
)

export type ImagePipelineArn = typeof ImagePipelineArnSchema.infer

export const CreateImagePipelineResponseSchema = type({
  'requestId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The request ID that uniquely identifies this request.'),
  ),
  'clientToken?': type(ClientTokenSchema).and(
    type('unknown').describe('The idempotency token used to make this request idempotent.'),
  ),
  'imagePipelineArn?': type(ImagePipelineArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the image pipeline that was created by this request.',
    ),
  ),
})

export type CreateImagePipelineResponse = typeof CreateImagePipelineResponseSchema.infer

export const TimezoneSchema = type('string')
  .and(/[a-zA-Z0-9]{2,}(?:\/[a-zA-z0-9-_+]+)*/)
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type Timezone = typeof TimezoneSchema.infer

export const PipelineExecutionStartConditionSchema = type(
  "'EXPRESSION_MATCH_ONLY' | 'EXPRESSION_MATCH_AND_DEPENDENCY_UPDATES_AVAILABLE'",
)

export type PipelineExecutionStartCondition = typeof PipelineExecutionStartConditionSchema.infer

export const ImageRecipeArnSchema = type('string').and(
  /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image-recipe\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+$/,
)

export type ImageRecipeArn = typeof ImageRecipeArnSchema.infer

export const CreateImageRecipeResponseSchema = type({
  'requestId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The request ID that uniquely identifies this request.'),
  ),
  'clientToken?': type(ClientTokenSchema).and(
    type('unknown').describe('The idempotency token used to make this request idempotent.'),
  ),
  'imageRecipeArn?': type(ImageRecipeArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the image recipe that was created by this request.',
    ),
  ),
})

export type CreateImageRecipeResponse = typeof CreateImageRecipeResponseSchema.infer

export const SystemsManagerAgentSchema = type({
  'uninstallAfterBuild?': type(NullableBooleanSchema).and(
    type('unknown').describe(
      "Controls whether the Systems Manager agent is removed from your final build image, prior to creating the new AMI. If this is set to true, then the agent is removed from the final image. If it's set to false, then the agent is left in, so that it is included in the new AMI. The default value is false.",
    ),
  ),
}).describe('Contains settings for the Systems Manager agent on your build instance.')

export type SystemsManagerAgent = typeof SystemsManagerAgentSchema.infer

export const UserDataOverrideSchema = type('string')
  .and(/^(?:[A-Za-z0-9+\/]{4})*(?:[A-Za-z0-9+\/]{2}==|[A-Za-z0-9+\/]{3}=)?$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 21847 || ctx.mustBe('at most 21847 characters'))

export type UserDataOverride = typeof UserDataOverrideSchema.infer

export const InfrastructureConfigurationArnSchema = type('string').and(
  /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):infrastructure-configuration\/[a-z0-9-_]+$/,
)

export type InfrastructureConfigurationArn = typeof InfrastructureConfigurationArnSchema.infer

export const CreateInfrastructureConfigurationResponseSchema = type({
  'requestId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The request ID that uniquely identifies this request.'),
  ),
  'clientToken?': type(ClientTokenSchema).and(
    type('unknown').describe('The idempotency token used to make this request idempotent.'),
  ),
  'infrastructureConfigurationArn?': type(InfrastructureConfigurationArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the infrastructure configuration that was created by this request.',
    ),
  ),
})

export type CreateInfrastructureConfigurationResponse =
  typeof CreateInfrastructureConfigurationResponseSchema.infer

export const InstanceTypeSchema = type('string')

export type InstanceType = typeof InstanceTypeSchema.infer

export const S3LogsSchema = type({
  's3BucketName?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The S3 bucket in which to store the logs.'),
  ),
  's3KeyPrefix?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The Amazon S3 path to the bucket where the logs are stored.'),
  ),
}).describe('Amazon S3 logging configuration.')

export type S3Logs = typeof S3LogsSchema.infer

export const HttpTokensSchema = type('string').and(/optional|required/)

export type HttpTokens = typeof HttpTokensSchema.infer

export const HttpPutResponseHopLimitSchema = type('number.integer >= 1 & number.integer <= 64')

export type HttpPutResponseHopLimit = typeof HttpPutResponseHopLimitSchema.infer

export const DeleteComponentResponseSchema = type({
  'requestId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The request ID that uniquely identifies this request.'),
  ),
  'componentBuildVersionArn?': type(ComponentBuildVersionArnSchema).and(
    type('unknown').describe('The ARN of the component build version that this request deleted.'),
  ),
})

export type DeleteComponentResponse = typeof DeleteComponentResponseSchema.infer

export const ResourceDependencyExceptionSchema = type('unknown')

export type ResourceDependencyException = typeof ResourceDependencyExceptionSchema.infer

export const DeleteContainerRecipeResponseSchema = type({
  'requestId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The request ID that uniquely identifies this request.'),
  ),
  'containerRecipeArn?': type(ContainerRecipeArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the container recipe that was deleted.',
    ),
  ),
})

export type DeleteContainerRecipeResponse = typeof DeleteContainerRecipeResponseSchema.infer

export const DeleteDistributionConfigurationResponseSchema = type({
  'requestId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The request ID that uniquely identifies this request.'),
  ),
  'distributionConfigurationArn?': type(DistributionConfigurationArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the distribution configuration that was deleted.',
    ),
  ),
})

export type DeleteDistributionConfigurationResponse =
  typeof DeleteDistributionConfigurationResponseSchema.infer

export const DeleteImageResponseSchema = type({
  'requestId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The request ID that uniquely identifies this request.'),
  ),
  'imageBuildVersionArn?': type(ImageBuildVersionArnSchema).and(
    type('unknown').describe(
      'The ARN of the Image Builder image resource that this request deleted.',
    ),
  ),
})

export type DeleteImageResponse = typeof DeleteImageResponseSchema.infer

export const DeleteImagePipelineResponseSchema = type({
  'requestId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The request ID that uniquely identifies this request.'),
  ),
  'imagePipelineArn?': type(ImagePipelineArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the image pipeline that was deleted.',
    ),
  ),
})

export type DeleteImagePipelineResponse = typeof DeleteImagePipelineResponseSchema.infer

export const DeleteImageRecipeResponseSchema = type({
  'requestId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The request ID that uniquely identifies this request.'),
  ),
  'imageRecipeArn?': type(ImageRecipeArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the image recipe that was deleted.',
    ),
  ),
})

export type DeleteImageRecipeResponse = typeof DeleteImageRecipeResponseSchema.infer

export const DeleteInfrastructureConfigurationResponseSchema = type({
  'requestId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The request ID that uniquely identifies this request.'),
  ),
  'infrastructureConfigurationArn?': type(InfrastructureConfigurationArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the infrastructure configuration that was deleted.',
    ),
  ),
})

export type DeleteInfrastructureConfigurationResponse =
  typeof DeleteInfrastructureConfigurationResponseSchema.infer

export const ImageBuilderArnSchema = type('string').and(
  /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):(?:image-recipe|container-recipe|infrastructure-configuration|distribution-configuration|component|image|image-pipeline|workflow\/(?:build|test|distribution))\/[a-z0-9-_]+(?:\/(?:(?:x|[0-9]+)\.(?:x|[0-9]+)\.(?:x|[0-9]+))(?:\/[0-9]+)?)?$/,
)

export type ImageBuilderArn = typeof ImageBuilderArnSchema.infer

export const ResourceNameSchema = type('string').and(
  /^[-_A-Za-z-0-9][-_A-Za-z0-9 ]{1,126}[-_A-Za-z-0-9]$/,
)

export type ResourceName = typeof ResourceNameSchema.infer

export const VersionNumberSchema = type('string').and(/^[0-9]+\.[0-9]+\.[0-9]+$/)

export type VersionNumber = typeof VersionNumberSchema.infer

export const ComponentTypeSchema = type("'BUILD' | 'TEST'")

export type ComponentType = typeof ComponentTypeSchema.infer

export const PlatformSchema = type("'Windows' | 'Linux'")

export type Platform = typeof PlatformSchema.infer

export const OsVersionListSchema = type(type(OsVersionSchema).array()).and(
  type('1 <= unknown[] <= 25'),
)

export type OsVersionList = typeof OsVersionListSchema.infer

export const ComponentStatusSchema = type("'DEPRECATED'")

export type ComponentStatus = typeof ComponentStatusSchema.infer

export const ComponentStateSchema = type({
  'status?': type(ComponentStatusSchema).and(
    type('unknown').describe('The current state of the component.'),
  ),
  'reason?': type(NonEmptyStringSchema).and(
    type('unknown').describe('Describes how or why the component changed state.'),
  ),
}).describe(
  'A group of fields that describe the current status of components that are no longer active.',
)

export type ComponentState = typeof ComponentStateSchema.infer

export const ComponentParameterTypeSchema = type('string')
  .and(/^String|Integer|Boolean|StringList$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))

export type ComponentParameterType = typeof ComponentParameterTypeSchema.infer

export const ComponentParameterDescriptionSchema = type('string')
  .and(/[^\x00]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type ComponentParameterDescription = typeof ComponentParameterDescriptionSchema.infer

export const ComponentParameterDetailSchema = type({
  name: type(ComponentParameterNameSchema).and(
    type('unknown').describe('The name of this input parameter.'),
  ),
  type: type(ComponentParameterTypeSchema).and(
    type('unknown').describe(
      'The type of input this parameter provides. The currently supported value is "string".',
    ),
  ),
  'defaultValue?': type(ComponentParameterValueListSchema).and(
    type('unknown').describe('The default value of this parameter if no input is provided.'),
  ),
  'description?': type(ComponentParameterDescriptionSchema).and(
    type('unknown').describe('Describes this parameter.'),
  ),
}).describe('Defines a parameter that is used to provide configuration details for the component.')

export type ComponentParameterDetail = typeof ComponentParameterDetailSchema.infer

export const ComponentParameterDetailListSchema = type(ComponentParameterDetailSchema).array()

export type ComponentParameterDetailList = typeof ComponentParameterDetailListSchema.infer

export const ComponentDataSchema = type('string')

export type ComponentData = typeof ComponentDataSchema.infer

export const DateTimeSchema = type('string')

export type DateTime = typeof DateTimeSchema.infer

export const ComponentSchema = type({
  'arn?': type(ImageBuilderArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the component.'),
  ),
  'name?': type(ResourceNameSchema).and(type('unknown').describe('The name of the component.')),
  'version?': type(VersionNumberSchema).and(
    type('unknown').describe('The version of the component.'),
  ),
  'description?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The description of the component.'),
  ),
  'changeDescription?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The change description of the component.'),
  ),
  'type?': type(ComponentTypeSchema).and(
    type('unknown').describe(
      'The component type specifies whether Image Builder uses the component to build the image or only to test it.',
    ),
  ),
  'platform?': type(PlatformSchema).and(
    type('unknown').describe('The operating system platform of the component.'),
  ),
  'supportedOsVersions?': type(OsVersionListSchema).and(
    type('unknown').describe(
      'The operating system (OS) version supported by the component. If the OS information is available, Image Builder performs a prefix match against the base image OS version during image recipe creation.',
    ),
  ),
  'state?': type(ComponentStateSchema).and(
    type('unknown').describe(
      'Describes the current status of the component. This is used for components that are no longer active.',
    ),
  ),
  'parameters?': type(ComponentParameterDetailListSchema).and(
    type('unknown').describe(
      'Contains parameter details for each of the parameters that the component document defined for the component.',
    ),
  ),
  'owner?': type(NonEmptyStringSchema).and(type('unknown').describe('The owner of the component.')),
  'data?': type(ComponentDataSchema).and(
    type('unknown').describe(
      'Component data contains the YAML document content for the component.',
    ),
  ),
  'kmsKeyId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The KMS key identifier used to encrypt the component.'),
  ),
  'encrypted?': type(NullableBooleanSchema).and(
    type('unknown').describe('The encryption status of the component.'),
  ),
  'dateCreated?': type(DateTimeSchema).and(
    type('unknown').describe('The date that Image Builder created the component.'),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe('The tags that apply to the component.'),
  ),
  'publisher?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'Contains the name of the publisher if this is a third-party component. Otherwise, this property is empty.',
    ),
  ),
  'obfuscate?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether component source is hidden from view in the console, and from component detail results for API, CLI, or SDK operations.',
    ),
  ),
}).describe('A detailed view of a component.')

export type Component = typeof ComponentSchema.infer

export const GetComponentResponseSchema = type({
  'requestId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The request ID that uniquely identifies this request.'),
  ),
  'component?': type(ComponentSchema).and(
    type('unknown').describe('The component object associated with the specified ARN.'),
  ),
})

export type GetComponentResponse = typeof GetComponentResponseSchema.infer

export const ResourcePolicyDocumentSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 30000 || ctx.mustBe('at most 30000 characters'))

export type ResourcePolicyDocument = typeof ResourcePolicyDocumentSchema.infer

export const GetComponentPolicyResponseSchema = type({
  'requestId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The request ID that uniquely identifies this request.'),
  ),
  'policy?': type(ResourcePolicyDocumentSchema).and(
    type('unknown').describe('The component policy.'),
  ),
})

export type GetComponentPolicyResponse = typeof GetComponentPolicyResponseSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const ContainerTypeSchema = type("'DOCKER'")

export type ContainerType = typeof ContainerTypeSchema.infer

export const ComponentConfigurationListSchema = type(
  type(ComponentConfigurationSchema).array(),
).and(type('unknown[] >= 1'))

export type ComponentConfigurationList = typeof ComponentConfigurationListSchema.infer

export const InstanceConfigurationSchema = type({
  'image?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The AMI ID to use as the base image for a container build and test instance. If not specified, Image Builder will use the appropriate ECS-optimized AMI as a base image.',
    ),
  ),
  'blockDeviceMappings?': type(InstanceBlockDeviceMappingsSchema).and(
    type('unknown').describe(
      'Defines the block devices to attach for building an instance from this Image Builder AMI.',
    ),
  ),
}).describe(
  'Defines a custom base AMI and block device mapping configurations of an instance used for building and testing container images.',
)

export type InstanceConfiguration = typeof InstanceConfigurationSchema.infer

export const DockerFileTemplateSchema = type('string')

export type DockerFileTemplate = typeof DockerFileTemplateSchema.infer

export const ContainerRecipeSchema = type({
  'arn?': type(ImageBuilderArnSchema).and(
    type('unknown').describe(
      "<p>The Amazon Resource Name (ARN) of the container recipe.</p> <note> <p>Semantic versioning is included in each object's Amazon Resource Name (ARN), at the level that applies to that object as follows:</p> <ol> <li> <p>Versionless ARNs and Name ARNs do not include specific values in any of the nodes. The nodes are either left off entirely, or they are specified as wildcards, for example: x.x.x.</p> </li> <li> <p>Version ARNs have only the first three nodes: &lt;major&gt;.&lt;minor&gt;.&lt;patch&gt;</p> </li> <li> <p>Build version ARNs have all four nodes, and point to a specific build for a specific version of an object.</p> </li> </ol> </note>",
    ),
  ),
  'containerType?': type(ContainerTypeSchema).and(
    type('unknown').describe('Specifies the type of container, such as Docker.'),
  ),
  'name?': type(ResourceNameSchema).and(
    type('unknown').describe('The name of the container recipe.'),
  ),
  'description?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The description of the container recipe.'),
  ),
  'platform?': type(PlatformSchema).and(
    type('unknown').describe('The system platform for the container, such as Windows or Linux.'),
  ),
  'owner?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The owner of the container recipe.'),
  ),
  'version?': type(VersionNumberSchema).and(
    type('unknown').describe(
      '<p>The semantic version of the container recipe.</p> <note> <p>The semantic version has four nodes: &lt;major&gt;.&lt;minor&gt;.&lt;patch&gt;/&lt;build&gt;. You can assign values for the first three, and can filter on all of them.</p> <p> <b>Assignment:</b> For the first three nodes you can assign any positive integer value, including zero, with an upper limit of 2^30-1, or 1073741823 for each node. Image Builder automatically assigns the build number to the fourth node.</p> <p> <b>Patterns:</b> You can use any numeric pattern that adheres to the assignment requirements for the nodes that you can assign. For example, you might choose a software version pattern, such as 1.0.0, or a date, such as 2021.01.01.</p> <p> <b>Filtering:</b> With semantic versioning, you have the flexibility to use wildcards (x) to specify the most recent versions or nodes when selecting the base image or components for your recipe. When you use a wildcard in any node, all nodes to the right of the first wildcard must also be wildcards.</p> </note>',
    ),
  ),
  'components?': type(ComponentConfigurationListSchema).and(
    type('unknown').describe(
      'Build and test components that are included in the container recipe. Recipes require a minimum of one build component, and can have a maximum of 20 build and test components in any combination.',
    ),
  ),
  'instanceConfiguration?': type(InstanceConfigurationSchema).and(
    type('unknown').describe(
      'A group of options that can be used to configure an instance for building and testing container images.',
    ),
  ),
  'dockerfileTemplateData?': type(DockerFileTemplateSchema).and(
    type('unknown').describe(
      'Dockerfiles are text documents that are used to build Docker containers, and ensure that they contain all of the elements required by the application running inside. The template data consists of contextual variables where Image Builder places build information or scripts, based on your container image recipe.',
    ),
  ),
  'kmsKeyId?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'Identifies which KMS key is used to encrypt the container image for distribution to the target Region.',
    ),
  ),
  'encrypted?': type(NullableBooleanSchema).and(
    type('unknown').describe('A flag that indicates if the target container is encrypted.'),
  ),
  'parentImage?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The base image for the container recipe.'),
  ),
  'dateCreated?': type(DateTimeSchema).and(
    type('unknown').describe('The date when this container recipe was created.'),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe('Tags that are attached to the container recipe.'),
  ),
  'workingDirectory?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The working directory for use during build and test workflows.'),
  ),
  'targetRepository?': type(TargetContainerRepositorySchema).and(
    type('unknown').describe('The destination repository for the container image.'),
  ),
}).describe('A container recipe.')

export type ContainerRecipe = typeof ContainerRecipeSchema.infer

export const GetContainerRecipeResponseSchema = type({
  'requestId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The request ID that uniquely identifies this request.'),
  ),
  'containerRecipe?': type(ContainerRecipeSchema).and(
    type('unknown').describe('The container recipe object that is returned.'),
  ),
})

export type GetContainerRecipeResponse = typeof GetContainerRecipeResponseSchema.infer

export const GetContainerRecipePolicyResponseSchema = type({
  'requestId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The request ID that uniquely identifies this request.'),
  ),
  'policy?': type(ResourcePolicyDocumentSchema).and(
    type('unknown').describe('The container recipe policy object that is returned.'),
  ),
})

export type GetContainerRecipePolicyResponse = typeof GetContainerRecipePolicyResponseSchema.infer

export const DistributionListSchema = type(DistributionSchema).array()

export type DistributionList = typeof DistributionListSchema.infer

export const DistributionTimeoutMinutesSchema = type('number.integer >= 30 & number.integer <= 720')

export type DistributionTimeoutMinutes = typeof DistributionTimeoutMinutesSchema.infer

export const DistributionConfigurationSchema = type({
  'arn?': type(ImageBuilderArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the distribution configuration.'),
  ),
  'name?': type(ResourceNameSchema).and(
    type('unknown').describe('The name of the distribution configuration.'),
  ),
  'description?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The description of the distribution configuration.'),
  ),
  'distributions?': type(DistributionListSchema).and(
    type('unknown').describe(
      'The distribution objects that apply Region-specific settings for the deployment of the image to targeted Regions.',
    ),
  ),
  timeoutMinutes: type(DistributionTimeoutMinutesSchema).and(
    type('unknown').describe(
      'The maximum duration in minutes for this distribution configuration.',
    ),
  ),
  'dateCreated?': type(DateTimeSchema).and(
    type('unknown').describe('The date on which this distribution configuration was created.'),
  ),
  'dateUpdated?': type(DateTimeSchema).and(
    type('unknown').describe('The date on which this distribution configuration was last updated.'),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe('The tags of the distribution configuration.'),
  ),
}).describe('A distribution configuration.')

export type DistributionConfiguration = typeof DistributionConfigurationSchema.infer

export const GetDistributionConfigurationResponseSchema = type({
  'requestId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The request ID that uniquely identifies this request.'),
  ),
  'distributionConfiguration?': type(DistributionConfigurationSchema).and(
    type('unknown').describe('The distribution configuration object.'),
  ),
})

export type GetDistributionConfigurationResponse =
  typeof GetDistributionConfigurationResponseSchema.infer

export const ImageTypeSchema = type("'AMI' | 'DOCKER'")

export type ImageType = typeof ImageTypeSchema.infer

export const ImageStatusSchema = type(
  "'PENDING' | 'CREATING' | 'BUILDING' | 'TESTING' | 'DISTRIBUTING' | 'INTEGRATING' | 'AVAILABLE' | 'CANCELLED' | 'FAILED' | 'DEPRECATED' | 'DELETED'",
)

export type ImageStatus = typeof ImageStatusSchema.infer

export const ImageStateSchema = type({
  'status?': type(ImageStatusSchema).and(type('unknown').describe('The status of the image.')),
  'reason?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The reason for the status of the image.'),
  ),
}).describe('Image status and the reason for that status.')

export type ImageState = typeof ImageStateSchema.infer

export const AdditionalInstanceConfigurationSchema = type({
  'systemsManagerAgent?': type(SystemsManagerAgentSchema).and(
    type('unknown').describe(
      'Contains settings for the Systems Manager agent on your build instance.',
    ),
  ),
  'userDataOverride?': type(UserDataOverrideSchema).and(
    type('unknown').describe(
      '<p>Use this property to provide commands or a command script to run when you launch your build instance.</p> <p>The userDataOverride property replaces any commands that Image Builder might have added to ensure that Systems Manager is installed on your Linux build instance. If you override the user data, make sure that you add commands to install Systems Manager, if it is not pre-installed on your base image.</p> <note> <p>The user data is always base 64 encoded. For example, the following commands are encoded as <code>IyEvYmluL2Jhc2gKbWtkaXIgLXAgL3Zhci9iYi8KdG91Y2ggL3Zhci$</code>:</p> <p> <i>#!/bin/bash</i> </p> <p>mkdir -p /var/bb/</p> <p>touch /var</p> </note>',
    ),
  ),
}).describe(
  '<p>In addition to your infrastructure configuration, these settings provide an extra layer of control over your build instances. You can also specify commands to run on launch for all of your build instances.</p> <p>Image Builder does not automatically install the Systems Manager agent on Windows instances. If your base image includes the Systems Manager agent, then the AMI that you create will also include the agent. For Linux instances, if the base image does not already include the Systems Manager agent, Image Builder installs it. For Linux instances where Image Builder installs the Systems Manager agent, you can choose whether to keep it for the AMI that you create.</p>',
)

export type AdditionalInstanceConfiguration = typeof AdditionalInstanceConfigurationSchema.infer

export const ImageRecipeSchema = type({
  'arn?': type(ImageBuilderArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the image recipe.'),
  ),
  'type?': type(ImageTypeSchema).and(
    type('unknown').describe(
      'Specifies which type of image is created by the recipe - an AMI or a container image.',
    ),
  ),
  'name?': type(ResourceNameSchema).and(type('unknown').describe('The name of the image recipe.')),
  'description?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The description of the image recipe.'),
  ),
  'platform?': type(PlatformSchema).and(
    type('unknown').describe('The platform of the image recipe.'),
  ),
  'owner?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The owner of the image recipe.'),
  ),
  'version?': type(VersionNumberSchema).and(
    type('unknown').describe('The version of the image recipe.'),
  ),
  'components?': type(ComponentConfigurationListSchema).and(
    type('unknown').describe(
      'The components that are included in the image recipe. Recipes require a minimum of one build component, and can have a maximum of 20 build and test components in any combination.',
    ),
  ),
  'parentImage?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The base image of the image recipe.'),
  ),
  'blockDeviceMappings?': type(InstanceBlockDeviceMappingsSchema).and(
    type('unknown').describe(
      'The block device mappings to apply when creating images from this recipe.',
    ),
  ),
  'dateCreated?': type(DateTimeSchema).and(
    type('unknown').describe('The date on which this image recipe was created.'),
  ),
  'tags?': type(TagMapSchema).and(type('unknown').describe('The tags of the image recipe.')),
  'workingDirectory?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The working directory to be used during build and test workflows.'),
  ),
  'additionalInstanceConfiguration?': type(AdditionalInstanceConfigurationSchema).and(
    type('unknown').describe(
      'Before you create a new AMI, Image Builder launches temporary Amazon EC2 instances to build and test your image configuration. Instance configuration adds a layer of control over those instances. You can define settings and add scripts to run when an instance is launched from your AMI.',
    ),
  ),
}).describe('An image recipe.')

export type ImageRecipe = typeof ImageRecipeSchema.infer

export const ArnSchema = type('string')

export type Arn = typeof ArnSchema.infer

export const InstanceTypeListSchema = type(InstanceTypeSchema).array()

export type InstanceTypeList = typeof InstanceTypeListSchema.infer

export const InstanceProfileNameTypeSchema = type('string')
  .and(/^[\w+=,.@-]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type InstanceProfileNameType = typeof InstanceProfileNameTypeSchema.infer

export const SecurityGroupIdsSchema = type(NonEmptyStringSchema).array()

export type SecurityGroupIds = typeof SecurityGroupIdsSchema.infer

export const LoggingSchema = type({
  's3Logs?': type(S3LogsSchema).and(
    type('unknown').describe('The Amazon S3 logging configuration.'),
  ),
}).describe('Logging configuration defines where Image Builder uploads your logs.')

export type Logging = typeof LoggingSchema.infer

export const ResourceTagMapSchema = type({ '[string]': TagValueSchema })

export type ResourceTagMap = typeof ResourceTagMapSchema.infer

export const InstanceMetadataOptionsSchema = type({
  'httpTokens?': type(HttpTokensSchema).and(
    type('unknown').describe(
      '<p>Indicates whether a signed token header is required for instance metadata retrieval requests. The values affect the response as follows:</p> <ul> <li> <p> <b>required</b> – When you retrieve the IAM role credentials, version 2.0 credentials are returned in all cases.</p> </li> <li> <p> <b>optional</b> – You can include a signed token header in your request to retrieve instance metadata, or you can leave it out. If you include it, version 2.0 credentials are returned for the IAM role. Otherwise, version 1.0 credentials are returned.</p> </li> </ul> <p>The default setting is <b>optional</b>.</p>',
    ),
  ),
  'httpPutResponseHopLimit?': type(HttpPutResponseHopLimitSchema).and(
    type('unknown').describe(
      'Limit the number of hops that an instance metadata request can traverse to reach its destination. The default is one hop. However, if HTTP tokens are required, container image builds need a minimum of two hops.',
    ),
  ),
}).describe(
  'The instance metadata options that apply to the HTTP requests that pipeline builds use to launch EC2 build and test instances. For more information about instance metadata options, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/configuring-instance-metadata-options.html">Configure the instance metadata options</a> in the <i> <i>Amazon EC2 User Guide</i> </i> for Linux instances, or <a href="https://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/configuring-instance-metadata-options.html">Configure the instance metadata options</a> in the <i> <i>Amazon EC2 Windows Guide</i> </i> for Windows instances.',
)

export type InstanceMetadataOptions = typeof InstanceMetadataOptionsSchema.infer

export const InfrastructureConfigurationSchema = type({
  'arn?': type(ImageBuilderArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the infrastructure configuration.'),
  ),
  'name?': type(ResourceNameSchema).and(
    type('unknown').describe('The name of the infrastructure configuration.'),
  ),
  'description?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The description of the infrastructure configuration.'),
  ),
  'instanceTypes?': type(InstanceTypeListSchema).and(
    type('unknown').describe('The instance types of the infrastructure configuration.'),
  ),
  'instanceProfileName?': type(InstanceProfileNameTypeSchema).and(
    type('unknown').describe('The instance profile of the infrastructure configuration.'),
  ),
  'securityGroupIds?': type(SecurityGroupIdsSchema).and(
    type('unknown').describe('The security group IDs of the infrastructure configuration.'),
  ),
  'subnetId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The subnet ID of the infrastructure configuration.'),
  ),
  'logging?': type(LoggingSchema).and(
    type('unknown').describe('The logging configuration of the infrastructure configuration.'),
  ),
  'keyPair?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The Amazon EC2 key pair of the infrastructure configuration.'),
  ),
  'terminateInstanceOnFailure?': type(NullableBooleanSchema).and(
    type('unknown').describe(
      'The terminate instance on failure configuration of the infrastructure configuration.',
    ),
  ),
  'snsTopicArn?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) for the SNS topic to which we send image build event notifications.</p> <note> <p>EC2 Image Builder is unable to send notifications to SNS topics that are encrypted using keys from other accounts. The key that is used to encrypt the SNS topic must reside in the account that the Image Builder service runs under.</p> </note>',
    ),
  ),
  'dateCreated?': type(DateTimeSchema).and(
    type('unknown').describe('The date on which the infrastructure configuration was created.'),
  ),
  'dateUpdated?': type(DateTimeSchema).and(
    type('unknown').describe(
      'The date on which the infrastructure configuration was last updated.',
    ),
  ),
  'resourceTags?': type(ResourceTagMapSchema).and(
    type('unknown').describe('The tags attached to the resource created by Image Builder.'),
  ),
  'instanceMetadataOptions?': type(InstanceMetadataOptionsSchema).and(
    type('unknown').describe(
      'The instance metadata option settings for the infrastructure configuration.',
    ),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe('The tags of the infrastructure configuration.'),
  ),
}).describe('Details of the infrastructure configuration.')

export type InfrastructureConfiguration = typeof InfrastructureConfigurationSchema.infer

export const ImageTestsConfigurationSchema = type({
  'imageTestsEnabled?': type(NullableBooleanSchema).and(
    type('unknown').describe(
      'Determines if tests should run after building the image. Image Builder defaults to enable tests to run following the image build, before image distribution.',
    ),
  ),
  'timeoutMinutes?': type(ImageTestsTimeoutMinutesSchema).and(
    type('unknown').describe(
      '<p>The maximum time in minutes that tests are permitted to run.</p> <note> <p>The timeoutMinutes attribute is not currently active. This value is ignored.</p> </note>',
    ),
  ),
}).describe(
  'Configure image tests for your pipeline build. Tests run after building the image, to verify that the AMI or container image is valid before distributing it.',
)

export type ImageTestsConfiguration = typeof ImageTestsConfigurationSchema.infer

export const AmiSchema = type({
  'region?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The Amazon Web Services Region of the Amazon EC2 AMI.'),
  ),
  'image?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The AMI ID of the Amazon EC2 AMI.'),
  ),
  'name?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The name of the Amazon EC2 AMI.'),
  ),
  'description?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The description of the Amazon EC2 AMI. Minimum and maximum length are in characters.',
    ),
  ),
  'state?': ImageStateSchema,
  'accountId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The account ID of the owner of the AMI.'),
  ),
}).describe('Details of an Amazon EC2 AMI.')

export type Ami = typeof AmiSchema.infer

export const AmiListSchema = type(AmiSchema).array()

export type AmiList = typeof AmiListSchema.infer

export const ContainerSchema = type({
  'region?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'Containers and container images are Region-specific. This is the Region context for the container.',
    ),
  ),
  'imageUris?': type(StringListSchema).and(
    type('unknown').describe('A list of URIs for containers created in the context Region.'),
  ),
}).describe('A container encapsulates the runtime environment for an application.')

export type Container = typeof ContainerSchema.infer

export const ContainerListSchema = type(ContainerSchema).array()

export type ContainerList = typeof ContainerListSchema.infer

export const OutputResourcesSchema = type({
  'amis?': type(AmiListSchema).and(
    type('unknown').describe('The Amazon EC2 AMIs created by this image.'),
  ),
  'containers?': type(ContainerListSchema).and(
    type('unknown').describe(
      'Container images that the pipeline has generated and stored in the output repository.',
    ),
  ),
}).describe('The resources produced by this image.')

export type OutputResources = typeof OutputResourcesSchema.infer

export const BuildTypeSchema = type("'USER_INITIATED' | 'SCHEDULED' | 'IMPORT'")

export type BuildType = typeof BuildTypeSchema.infer

export const ImageSourceSchema = type(
  "'AMAZON_MANAGED' | 'AWS_MARKETPLACE' | 'IMPORTED' | 'CUSTOM'",
)

export type ImageSource = typeof ImageSourceSchema.infer

export const ImageScanStatusSchema = type(
  "'PENDING' | 'SCANNING' | 'COLLECTING' | 'COMPLETED' | 'ABANDONED' | 'FAILED' | 'TIMED_OUT'",
)

export type ImageScanStatus = typeof ImageScanStatusSchema.infer

export const ImageScanStateSchema = type({
  'status?': type(ImageScanStatusSchema).and(
    type('unknown').describe('The current state of vulnerability scans for the image.'),
  ),
  'reason?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The reason for the scan status for the image.'),
  ),
}).describe(
  'Shows the vulnerability scan status for a specific image, and the reason for that status.',
)

export type ImageScanState = typeof ImageScanStateSchema.infer

export const ImageScanningConfigurationSchema = type({
  'imageScanningEnabled?': type(NullableBooleanSchema).and(
    type('unknown').describe(
      'A setting that indicates whether Image Builder keeps a snapshot of the vulnerability scans that Amazon Inspector runs against the build instance when you create a new image.',
    ),
  ),
  'ecrConfiguration?': type(EcrConfigurationSchema).and(
    type('unknown').describe('Contains Amazon ECR settings for vulnerability scans.'),
  ),
}).describe('Contains settings for Image Builder image resource and container image scans.')

export type ImageScanningConfiguration = typeof ImageScanningConfigurationSchema.infer

export const ImageSchema = type({
  'arn?': type(ImageBuilderArnSchema).and(
    type('unknown').describe(
      "<p>The Amazon Resource Name (ARN) of the image.</p> <note> <p>Semantic versioning is included in each object's Amazon Resource Name (ARN), at the level that applies to that object as follows:</p> <ol> <li> <p>Versionless ARNs and Name ARNs do not include specific values in any of the nodes. The nodes are either left off entirely, or they are specified as wildcards, for example: x.x.x.</p> </li> <li> <p>Version ARNs have only the first three nodes: &lt;major&gt;.&lt;minor&gt;.&lt;patch&gt;</p> </li> <li> <p>Build version ARNs have all four nodes, and point to a specific build for a specific version of an object.</p> </li> </ol> </note>",
    ),
  ),
  'type?': type(ImageTypeSchema).and(
    type('unknown').describe('Specifies whether this image produces an AMI or a container image.'),
  ),
  'name?': type(ResourceNameSchema).and(type('unknown').describe('The name of the image.')),
  'version?': type(VersionNumberSchema).and(
    type('unknown').describe(
      '<p>The semantic version of the image.</p> <note> <p>The semantic version has four nodes: &lt;major&gt;.&lt;minor&gt;.&lt;patch&gt;/&lt;build&gt;. You can assign values for the first three, and can filter on all of them.</p> <p> <b>Assignment:</b> For the first three nodes you can assign any positive integer value, including zero, with an upper limit of 2^30-1, or 1073741823 for each node. Image Builder automatically assigns the build number to the fourth node.</p> <p> <b>Patterns:</b> You can use any numeric pattern that adheres to the assignment requirements for the nodes that you can assign. For example, you might choose a software version pattern, such as 1.0.0, or a date, such as 2021.01.01.</p> <p> <b>Filtering:</b> With semantic versioning, you have the flexibility to use wildcards (x) to specify the most recent versions or nodes when selecting the base image or components for your recipe. When you use a wildcard in any node, all nodes to the right of the first wildcard must also be wildcards.</p> </note>',
    ),
  ),
  'platform?': type(PlatformSchema).and(
    type('unknown').describe('The image operating system platform, such as Linux or Windows.'),
  ),
  'enhancedImageMetadataEnabled?': type(NullableBooleanSchema).and(
    type('unknown').describe(
      'Indicates whether Image Builder collects additional information about the image, such as the operating system (OS) version and package list.',
    ),
  ),
  'osVersion?': type(OsVersionSchema).and(
    type('unknown').describe(
      'The operating system version for instances that launch from this image. For example, Amazon Linux 2, Ubuntu 18, or Microsoft Windows Server 2019.',
    ),
  ),
  'state?': type(ImageStateSchema).and(type('unknown').describe('The state of the image.')),
  'imageRecipe?': type(ImageRecipeSchema).and(
    type('unknown').describe(
      'For images that distribute an AMI, this is the image recipe that Image Builder used to create the image. For container images, this is empty.',
    ),
  ),
  'containerRecipe?': type(ContainerRecipeSchema).and(
    type('unknown').describe(
      'For container images, this is the container recipe that Image Builder used to create the image. For images that distribute an AMI, this is empty.',
    ),
  ),
  'sourcePipelineName?': type(ResourceNameSchema).and(
    type('unknown').describe('The name of the image pipeline that created this image.'),
  ),
  'sourcePipelineArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the image pipeline that created this image.',
    ),
  ),
  'infrastructureConfiguration?': type(InfrastructureConfigurationSchema).and(
    type('unknown').describe('The infrastructure that Image Builder used to create this image.'),
  ),
  'distributionConfiguration?': type(DistributionConfigurationSchema).and(
    type('unknown').describe(
      'The distribution configuration that Image Builder used to create this image.',
    ),
  ),
  'imageTestsConfiguration?': type(ImageTestsConfigurationSchema).and(
    type('unknown').describe(
      'The image tests that ran when that Image Builder created this image.',
    ),
  ),
  'dateCreated?': type(DateTimeSchema).and(
    type('unknown').describe('The date on which Image Builder created this image.'),
  ),
  'outputResources?': type(OutputResourcesSchema).and(
    type('unknown').describe('The output resources that Image Builder produces for this image.'),
  ),
  'tags?': type(TagMapSchema).and(type('unknown').describe('The tags that apply to this image.')),
  'buildType?': type(BuildTypeSchema).and(
    type('unknown').describe(
      '<p>Indicates the type of build that created this image. The build can be initiated in the following ways:</p> <ul> <li> <p> <b>USER_INITIATED</b> – A manual pipeline build request.</p> </li> <li> <p> <b>SCHEDULED</b> – A pipeline build initiated by a cron expression in the Image Builder pipeline, or from EventBridge.</p> </li> <li> <p> <b>IMPORT</b> – A VM import created the image to use as the base image for the recipe.</p> </li> </ul>',
    ),
  ),
  'imageSource?': type(ImageSourceSchema).and(
    type('unknown').describe(
      'The origin of the base image that Image Builder used to build this image.',
    ),
  ),
  'scanState?': type(ImageScanStateSchema).and(
    type('unknown').describe(
      'Contains information about the current state of scans for this image.',
    ),
  ),
  'imageScanningConfiguration?': type(ImageScanningConfigurationSchema).and(
    type('unknown').describe('Contains settings for vulnerability scans.'),
  ),
}).describe(
  'An Image Builder image. You must specify exactly one recipe for the image – either a container recipe (<code>containerRecipe</code>), which creates a container image, or an image recipe (<code>imageRecipe</code>), which creates an AMI.',
)

export type Image = typeof ImageSchema.infer

export const GetImageResponseSchema = type({
  'requestId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The request ID that uniquely identifies this request.'),
  ),
  'image?': type(ImageSchema).and(type('unknown').describe('The image object.')),
})

export type GetImageResponse = typeof GetImageResponseSchema.infer

export const ScheduleSchema = type({
  'scheduleExpression?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The cron expression determines how often EC2 Image Builder evaluates your <code>pipelineExecutionStartCondition</code>.</p> <p>For information on how to format a cron expression in Image Builder, see <a href="https://docs.aws.amazon.com/imagebuilder/latest/userguide/image-builder-cron.html">Use cron expressions in EC2 Image Builder</a>.</p>',
    ),
  ),
  'timezone?': type(TimezoneSchema).and(
    type('unknown').describe(
      'The timezone that applies to the scheduling expression. For example, "Etc/UTC", "America/Los_Angeles" in the <a href="https://www.joda.org/joda-time/timezones.html">IANA timezone format</a>. If not specified this defaults to UTC.',
    ),
  ),
  'pipelineExecutionStartCondition?': type(PipelineExecutionStartConditionSchema).and(
    type('unknown').describe(
      'The condition configures when the pipeline should trigger a new image build. When the <code>pipelineExecutionStartCondition</code> is set to <code>EXPRESSION_MATCH_AND_DEPENDENCY_UPDATES_AVAILABLE</code>, and you use semantic version filters on the base image or components in your image recipe, EC2 Image Builder will build a new image only when there are new versions of the image or components in your recipe that match the semantic version filter. When it is set to <code>EXPRESSION_MATCH_ONLY</code>, it will build a new image every time the CRON expression matches the current time. For semantic version syntax, see <a href="https://docs.aws.amazon.com/imagebuilder/latest/APIReference/API_CreateComponent.html">CreateComponent</a> in the <i> EC2 Image Builder API Reference</i>.',
    ),
  ),
}).describe(
  'A schedule configures how often and when a pipeline will automatically create a new image.',
)

export type Schedule = typeof ScheduleSchema.infer

export const PipelineStatusSchema = type("'DISABLED' | 'ENABLED'")

export type PipelineStatus = typeof PipelineStatusSchema.infer

export const ImagePipelineSchema = type({
  'arn?': type(ImageBuilderArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the image pipeline.'),
  ),
  'name?': type(ResourceNameSchema).and(
    type('unknown').describe('The name of the image pipeline.'),
  ),
  'description?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The description of the image pipeline.'),
  ),
  'platform?': type(PlatformSchema).and(
    type('unknown').describe('The platform of the image pipeline.'),
  ),
  'enhancedImageMetadataEnabled?': type(NullableBooleanSchema).and(
    type('unknown').describe(
      'Collects additional information about the image being created, including the operating system (OS) version and package list. This information is used to enhance the overall experience of using EC2 Image Builder. Enabled by default.',
    ),
  ),
  'imageRecipeArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the image recipe associated with this image pipeline.',
    ),
  ),
  'containerRecipeArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the container recipe that is used for this pipeline.',
    ),
  ),
  'infrastructureConfigurationArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the infrastructure configuration associated with this image pipeline.',
    ),
  ),
  'distributionConfigurationArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the distribution configuration associated with this image pipeline.',
    ),
  ),
  'imageTestsConfiguration?': type(ImageTestsConfigurationSchema).and(
    type('unknown').describe('The image tests configuration of the image pipeline.'),
  ),
  'schedule?': type(ScheduleSchema).and(
    type('unknown').describe('The schedule of the image pipeline.'),
  ),
  'status?': type(PipelineStatusSchema).and(
    type('unknown').describe('The status of the image pipeline.'),
  ),
  'dateCreated?': type(DateTimeSchema).and(
    type('unknown').describe('The date on which this image pipeline was created.'),
  ),
  'dateUpdated?': type(DateTimeSchema).and(
    type('unknown').describe('The date on which this image pipeline was last updated.'),
  ),
  'dateLastRun?': type(DateTimeSchema).and(
    type('unknown').describe('This is no longer supported, and does not return a value.'),
  ),
  'dateNextRun?': type(DateTimeSchema).and(
    type('unknown').describe('This is no longer supported, and does not return a value.'),
  ),
  'tags?': type(TagMapSchema).and(type('unknown').describe('The tags of this image pipeline.')),
  'imageScanningConfiguration?': type(ImageScanningConfigurationSchema).and(
    type('unknown').describe('Contains settings for vulnerability scans.'),
  ),
}).describe('Details of an image pipeline.')

export type ImagePipeline = typeof ImagePipelineSchema.infer

export const GetImagePipelineResponseSchema = type({
  'requestId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The request ID that uniquely identifies this request.'),
  ),
  'imagePipeline?': type(ImagePipelineSchema).and(
    type('unknown').describe('The image pipeline object.'),
  ),
})

export type GetImagePipelineResponse = typeof GetImagePipelineResponseSchema.infer

export const GetImagePolicyResponseSchema = type({
  'requestId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The request ID that uniquely identifies this request.'),
  ),
  'policy?': type(ResourcePolicyDocumentSchema).and(
    type('unknown').describe('The image policy object.'),
  ),
})

export type GetImagePolicyResponse = typeof GetImagePolicyResponseSchema.infer

export const GetImageRecipeResponseSchema = type({
  'requestId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The request ID that uniquely identifies this request.'),
  ),
  'imageRecipe?': type(ImageRecipeSchema).and(type('unknown').describe('The image recipe object.')),
})

export type GetImageRecipeResponse = typeof GetImageRecipeResponseSchema.infer

export const GetImageRecipePolicyResponseSchema = type({
  'requestId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The request ID that uniquely identifies this request.'),
  ),
  'policy?': type(ResourcePolicyDocumentSchema).and(
    type('unknown').describe('The image recipe policy object.'),
  ),
})

export type GetImageRecipePolicyResponse = typeof GetImageRecipePolicyResponseSchema.infer

export const GetInfrastructureConfigurationResponseSchema = type({
  'requestId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The request ID that uniquely identifies this request.'),
  ),
  'infrastructureConfiguration?': type(InfrastructureConfigurationSchema).and(
    type('unknown').describe('The infrastructure configuration object.'),
  ),
}).describe('GetInfrastructureConfiguration response object.')

export type GetInfrastructureConfigurationResponse =
  typeof GetInfrastructureConfigurationResponseSchema.infer

export const WorkflowBuildVersionArnSchema = type('string')
  .and(
    /^arn:aws(?:-[a-z]+)*:imagebuilder:[a-z]{2,}(?:-[a-z]+)+-[0-9]+:(?:[0-9]{12}|aws):workflow\/(build|test|distribution)\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+\/[0-9]+$/,
  )
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type WorkflowBuildVersionArn = typeof WorkflowBuildVersionArnSchema.infer

export const WorkflowExecutionIdSchema = type('string').and(
  /^wf-[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/,
)

export type WorkflowExecutionId = typeof WorkflowExecutionIdSchema.infer

export const WorkflowTypeSchema = type("'BUILD' | 'TEST' | 'DISTRIBUTION'")

export type WorkflowType = typeof WorkflowTypeSchema.infer

export const WorkflowExecutionStatusSchema = type(
  "'PENDING' | 'SKIPPED' | 'RUNNING' | 'COMPLETED' | 'FAILED' | 'ROLLBACK_IN_PROGRESS' | 'ROLLBACK_COMPLETED'",
)

export type WorkflowExecutionStatus = typeof WorkflowExecutionStatusSchema.infer

export const WorkflowExecutionMessageSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))

export type WorkflowExecutionMessage = typeof WorkflowExecutionMessageSchema.infer

export const WorkflowStepCountSchema = type('number.integer')

export type WorkflowStepCount = typeof WorkflowStepCountSchema.infer

export const GetWorkflowExecutionResponseSchema = type({
  'requestId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The request ID that uniquely identifies this request.'),
  ),
  'workflowBuildVersionArn?': type(WorkflowBuildVersionArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the build version for the Image Builder workflow resource that defines the specified runtime instance of the workflow.',
    ),
  ),
  'workflowExecutionId?': type(WorkflowExecutionIdSchema).and(
    type('unknown').describe(
      'The unique identifier that Image Builder assigned to keep track of runtime details when it ran the workflow.',
    ),
  ),
  'imageBuildVersionArn?': type(ImageBuildVersionArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the image resource build version that the specified runtime instance of the workflow created.',
    ),
  ),
  'type?': type(WorkflowTypeSchema).and(
    type('unknown').describe(
      'The type of workflow that Image Builder ran for the specified runtime instance of the workflow.',
    ),
  ),
  'status?': type(WorkflowExecutionStatusSchema).and(
    type('unknown').describe(
      'The current runtime status for the specified runtime instance of the workflow.',
    ),
  ),
  'message?': type(WorkflowExecutionMessageSchema).and(
    type('unknown').describe(
      'The output message from the specified runtime instance of the workflow, if applicable.',
    ),
  ),
  'totalStepCount?': type(WorkflowStepCountSchema).and(
    type('unknown').describe(
      'The total number of steps in the specified runtime instance of the workflow that ran. This number should equal the sum of the step counts for steps that succeeded, were skipped, and failed.',
    ),
  ),
  'totalStepsSucceeded?': type(WorkflowStepCountSchema).and(
    type('unknown').describe(
      'A runtime count for the number of steps that ran successfully in the specified runtime instance of the workflow.',
    ),
  ),
  'totalStepsFailed?': type(WorkflowStepCountSchema).and(
    type('unknown').describe(
      'A runtime count for the number of steps that failed in the specified runtime instance of the workflow.',
    ),
  ),
  'totalStepsSkipped?': type(WorkflowStepCountSchema).and(
    type('unknown').describe(
      'A runtime count for the number of steps that were skipped in the specified runtime instance of the workflow.',
    ),
  ),
  'startTime?': type(DateTimeSchema).and(
    type('unknown').describe(
      'The timestamp when the specified runtime instance of the workflow started.',
    ),
  ),
  'endTime?': type(DateTimeSchema).and(
    type('unknown').describe(
      'The timestamp when the specified runtime instance of the workflow finished.',
    ),
  ),
})

export type GetWorkflowExecutionResponse = typeof GetWorkflowExecutionResponseSchema.infer

export const WorkflowStepExecutionIdSchema = type('string').and(
  /^step-[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/,
)

export type WorkflowStepExecutionId = typeof WorkflowStepExecutionIdSchema.infer

export const WorkflowStepNameSchema = type('string').and(/^[A-Za-z][A-Za-z0-9-_]{1,99}$/)

export type WorkflowStepName = typeof WorkflowStepNameSchema.infer

export const WorkflowStepDescriptionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))

export type WorkflowStepDescription = typeof WorkflowStepDescriptionSchema.infer

export const WorkflowStepActionSchema = type('string').and(/^[A-Za-z][A-Za-z0-9-_]{1,99}$/)

export type WorkflowStepAction = typeof WorkflowStepActionSchema.infer

export const WorkflowStepExecutionStatusSchema = type(
  "'PENDING' | 'SKIPPED' | 'RUNNING' | 'COMPLETED' | 'FAILED'",
)

export type WorkflowStepExecutionStatus = typeof WorkflowStepExecutionStatusSchema.infer

export const WorkflowStepExecutionRollbackStatusSchema = type(
  "'RUNNING' | 'COMPLETED' | 'SKIPPED' | 'FAILED'",
)

export type WorkflowStepExecutionRollbackStatus =
  typeof WorkflowStepExecutionRollbackStatusSchema.infer

export const WorkflowStepMessageSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))

export type WorkflowStepMessage = typeof WorkflowStepMessageSchema.infer

export const WorkflowStepInputsSchema = type('string')

export type WorkflowStepInputs = typeof WorkflowStepInputsSchema.infer

export const WorkflowStepOutputsSchema = type('string')

export type WorkflowStepOutputs = typeof WorkflowStepOutputsSchema.infer

export const WorkflowStepTimeoutSecondsIntegerSchema = type(
  'number.integer >= 0 & number.integer <= 43200',
)

export type WorkflowStepTimeoutSecondsInteger = typeof WorkflowStepTimeoutSecondsIntegerSchema.infer

export const GetWorkflowStepExecutionResponseSchema = type({
  'requestId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The request ID that uniquely identifies this request.'),
  ),
  'stepExecutionId?': type(WorkflowStepExecutionIdSchema).and(
    type('unknown').describe(
      'The unique identifier for the runtime version of the workflow step that you specified in the request.',
    ),
  ),
  'workflowBuildVersionArn?': type(WorkflowBuildVersionArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the build version for the Image Builder workflow resource that defines this workflow step.',
    ),
  ),
  'workflowExecutionId?': type(WorkflowExecutionIdSchema).and(
    type('unknown').describe(
      'The unique identifier that Image Builder assigned to keep track of runtime details when it ran the workflow.',
    ),
  ),
  'imageBuildVersionArn?': type(ImageBuildVersionArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the image resource build version that the specified runtime instance of the workflow step creates.',
    ),
  ),
  'name?': type(WorkflowStepNameSchema).and(
    type('unknown').describe('The name of the specified runtime instance of the workflow step.'),
  ),
  'description?': type(WorkflowStepDescriptionSchema).and(
    type('unknown').describe('Describes the specified workflow step.'),
  ),
  'action?': type(WorkflowStepActionSchema).and(
    type('unknown').describe('The name of the action that the specified step performs.'),
  ),
  'status?': type(WorkflowStepExecutionStatusSchema).and(
    type('unknown').describe(
      'The current status for the specified runtime version of the workflow step.',
    ),
  ),
  'rollbackStatus?': type(WorkflowStepExecutionRollbackStatusSchema).and(
    type('unknown').describe(
      'Reports on the rollback status of the specified runtime version of the workflow step, if applicable.',
    ),
  ),
  'message?': type(WorkflowStepMessageSchema).and(
    type('unknown').describe(
      'The output message from the specified runtime instance of the workflow step, if applicable.',
    ),
  ),
  'inputs?': type(WorkflowStepInputsSchema).and(
    type('unknown').describe(
      'Input parameters that Image Builder provided for the specified runtime instance of the workflow step.',
    ),
  ),
  'outputs?': type(WorkflowStepOutputsSchema).and(
    type('unknown').describe(
      'The file names that the specified runtime version of the workflow step created as output.',
    ),
  ),
  'startTime?': type(DateTimeSchema).and(
    type('unknown').describe(
      'The timestamp when the specified runtime version of the workflow step started.',
    ),
  ),
  'endTime?': type(DateTimeSchema).and(
    type('unknown').describe(
      'The timestamp when the specified runtime instance of the workflow step finished.',
    ),
  ),
  'onFailure?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The action to perform if the workflow step fails.'),
  ),
  'timeoutSeconds?': type(WorkflowStepTimeoutSecondsIntegerSchema).and(
    type('unknown').describe(
      'The maximum duration in seconds for this step to complete its action.',
    ),
  ),
})

export type GetWorkflowStepExecutionResponse = typeof GetWorkflowStepExecutionResponseSchema.infer

export const ImportComponentResponseSchema = type({
  'requestId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The request ID that uniquely identifies this request.'),
  ),
  'clientToken?': type(ClientTokenSchema).and(
    type('unknown').describe('The idempotency token used to make this request idempotent.'),
  ),
  'componentBuildVersionArn?': type(ComponentBuildVersionArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the imported component.'),
  ),
})

export type ImportComponentResponse = typeof ImportComponentResponseSchema.infer

export const ImportVmImageResponseSchema = type({
  'requestId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The request ID that uniquely identifies this request.'),
  ),
  'imageArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the AMI that was created during the VM import process. This AMI is used as the base image for the recipe that imported the VM.',
    ),
  ),
  'clientToken?': type(ClientTokenSchema).and(
    type('unknown').describe('The idempotency token that was used for this request.'),
  ),
})

export type ImportVmImageResponse = typeof ImportVmImageResponseSchema.infer

export const ComponentSummarySchema = type({
  'arn?': type(ImageBuilderArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the component.'),
  ),
  'name?': type(ResourceNameSchema).and(type('unknown').describe('The name of the component.')),
  'version?': type(VersionNumberSchema).and(
    type('unknown').describe('The version of the component.'),
  ),
  'platform?': type(PlatformSchema).and(
    type('unknown').describe('The operating system platform of the component.'),
  ),
  'supportedOsVersions?': type(OsVersionListSchema).and(
    type('unknown').describe(
      'The operating system (OS) version that the component supports. If the OS information is available, Image Builder performs a prefix match against the base image OS version during image recipe creation.',
    ),
  ),
  'state?': type(ComponentStateSchema).and(
    type('unknown').describe('Describes the current status of the component.'),
  ),
  'type?': type(ComponentTypeSchema).and(
    type('unknown').describe(
      'The component type specifies whether Image Builder uses the component to build the image or only to test it.',
    ),
  ),
  'owner?': type(NonEmptyStringSchema).and(type('unknown').describe('The owner of the component.')),
  'description?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The description of the component.'),
  ),
  'changeDescription?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The change description for the current version of the component.'),
  ),
  'dateCreated?': type(DateTimeSchema).and(
    type('unknown').describe('The original creation date of the component.'),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe('The tags that apply to the component.'),
  ),
  'publisher?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'Contains the name of the publisher if this is a third-party component. Otherwise, this property is empty.',
    ),
  ),
  'obfuscate?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether component source is hidden from view in the console, and from component detail results for API, CLI, or SDK operations.',
    ),
  ),
}).describe('A high-level summary of a component.')

export type ComponentSummary = typeof ComponentSummarySchema.infer

export const ComponentSummaryListSchema = type(ComponentSummarySchema).array()

export type ComponentSummaryList = typeof ComponentSummaryListSchema.infer

export const PaginationTokenSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 65535 || ctx.mustBe('at most 65535 characters'))

export type PaginationToken = typeof PaginationTokenSchema.infer

export const ListComponentBuildVersionsResponseSchema = type({
  'requestId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The request ID that uniquely identifies this request.'),
  ),
  'componentSummaryList?': type(ComponentSummaryListSchema).and(
    type('unknown').describe('The list of component summaries for the specified semantic version.'),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      "The next token used for paginated responses. When this field isn't empty, there are additional elements that the service has'ot included in this request. Use this token with the next request to retrieve additional objects.",
    ),
  ),
})

export type ListComponentBuildVersionsResponse =
  typeof ListComponentBuildVersionsResponseSchema.infer

export const InvalidPaginationTokenExceptionSchema = type('unknown')

export type InvalidPaginationTokenException = typeof InvalidPaginationTokenExceptionSchema.infer

export const ComponentVersionSchema = type({
  'arn?': type(ImageBuilderArnSchema).and(
    type('unknown').describe(
      "<p>The Amazon Resource Name (ARN) of the component.</p> <note> <p>Semantic versioning is included in each object's Amazon Resource Name (ARN), at the level that applies to that object as follows:</p> <ol> <li> <p>Versionless ARNs and Name ARNs do not include specific values in any of the nodes. The nodes are either left off entirely, or they are specified as wildcards, for example: x.x.x.</p> </li> <li> <p>Version ARNs have only the first three nodes: &lt;major&gt;.&lt;minor&gt;.&lt;patch&gt;</p> </li> <li> <p>Build version ARNs have all four nodes, and point to a specific build for a specific version of an object.</p> </li> </ol> </note>",
    ),
  ),
  'name?': type(ResourceNameSchema).and(type('unknown').describe('The name of the component.')),
  'version?': type(VersionNumberSchema).and(
    type('unknown').describe(
      '<p>The semantic version of the component.</p> <note> <p>The semantic version has four nodes: &lt;major&gt;.&lt;minor&gt;.&lt;patch&gt;/&lt;build&gt;. You can assign values for the first three, and can filter on all of them.</p> <p> <b>Assignment:</b> For the first three nodes you can assign any positive integer value, including zero, with an upper limit of 2^30-1, or 1073741823 for each node. Image Builder automatically assigns the build number to the fourth node.</p> <p> <b>Patterns:</b> You can use any numeric pattern that adheres to the assignment requirements for the nodes that you can assign. For example, you might choose a software version pattern, such as 1.0.0, or a date, such as 2021.01.01.</p> <p> <b>Filtering:</b> With semantic versioning, you have the flexibility to use wildcards (x) to specify the most recent versions or nodes when selecting the base image or components for your recipe. When you use a wildcard in any node, all nodes to the right of the first wildcard must also be wildcards.</p> </note>',
    ),
  ),
  'description?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The description of the component.'),
  ),
  'platform?': type(PlatformSchema).and(type('unknown').describe('The platform of the component.')),
  'supportedOsVersions?': type(OsVersionListSchema).and(
    type('unknown').describe(
      'he operating system (OS) version supported by the component. If the OS information is available, a prefix match is performed against the base image OS version during image recipe creation.',
    ),
  ),
  'type?': type(ComponentTypeSchema).and(
    type('unknown').describe(
      'The type of the component denotes whether the component is used to build the image or only to test it.',
    ),
  ),
  'owner?': type(NonEmptyStringSchema).and(type('unknown').describe('The owner of the component.')),
  'dateCreated?': type(DateTimeSchema).and(
    type('unknown').describe('The date that the component was created.'),
  ),
}).describe(
  'The defining characteristics of a specific version of an Amazon Web Services TOE component.',
)

export type ComponentVersion = typeof ComponentVersionSchema.infer

export const ComponentVersionListSchema = type(ComponentVersionSchema).array()

export type ComponentVersionList = typeof ComponentVersionListSchema.infer

export const ListComponentsResponseSchema = type({
  'requestId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The request ID that uniquely identifies this request.'),
  ),
  'componentVersionList?': type(ComponentVersionListSchema).and(
    type('unknown').describe(
      '<p>The list of component semantic versions.</p> <note> <p>The semantic version has four nodes: &lt;major&gt;.&lt;minor&gt;.&lt;patch&gt;/&lt;build&gt;. You can assign values for the first three, and can filter on all of them.</p> </note>',
    ),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      "The next token used for paginated responses. When this field isn't empty, there are additional elements that the service has'ot included in this request. Use this token with the next request to retrieve additional objects.",
    ),
  ),
})

export type ListComponentsResponse = typeof ListComponentsResponseSchema.infer

export const FilterNameSchema = type('string').and(/^[a-zA-Z]{1,1024}$/)

export type FilterName = typeof FilterNameSchema.infer

export const FilterValueSchema = type('string').and(/^[0-9a-zA-Z.\/_ :-]{1,1024}$/)

export type FilterValue = typeof FilterValueSchema.infer

export const FilterValuesSchema = type(type(FilterValueSchema).array()).and(
  type('1 <= unknown[] <= 10'),
)

export type FilterValues = typeof FilterValuesSchema.infer

export const FilterSchema = type({
  'name?': type(FilterNameSchema).and(
    type('unknown').describe('The name of the filter. Filter names are case-sensitive.'),
  ),
  'values?': type(FilterValuesSchema).and(
    type('unknown').describe('The filter values. Filter values are case-sensitive.'),
  ),
}).describe(
  'A filter name and value pair that is used to return a more specific list of results from a list operation. Filters can be used to match a set of resources by specific criteria, such as tags, attributes, or IDs.',
)

export type Filter = typeof FilterSchema.infer

export const ContainerRecipeSummarySchema = type({
  'arn?': type(ImageBuilderArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the container recipe.'),
  ),
  'containerType?': type(ContainerTypeSchema).and(
    type('unknown').describe('Specifies the type of container, such as "Docker".'),
  ),
  'name?': type(ResourceNameSchema).and(
    type('unknown').describe('The name of the container recipe.'),
  ),
  'platform?': type(PlatformSchema).and(
    type('unknown').describe('The system platform for the container, such as Windows or Linux.'),
  ),
  'owner?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The owner of the container recipe.'),
  ),
  'parentImage?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The base image for the container recipe.'),
  ),
  'dateCreated?': type(DateTimeSchema).and(
    type('unknown').describe('The date when this container recipe was created.'),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe('Tags that are attached to the container recipe.'),
  ),
}).describe('A summary of a container recipe')

export type ContainerRecipeSummary = typeof ContainerRecipeSummarySchema.infer

export const ContainerRecipeSummaryListSchema = type(ContainerRecipeSummarySchema).array()

export type ContainerRecipeSummaryList = typeof ContainerRecipeSummaryListSchema.infer

export const ListContainerRecipesResponseSchema = type({
  'requestId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The request ID that uniquely identifies this request.'),
  ),
  'containerRecipeSummaryList?': type(ContainerRecipeSummaryListSchema).and(
    type('unknown').describe('The list of container recipes returned for the request.'),
  ),
  'nextToken?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      "The next token used for paginated responses. When this field isn't empty, there are additional elements that the service has'ot included in this request. Use this token with the next request to retrieve additional objects.",
    ),
  ),
})

export type ListContainerRecipesResponse = typeof ListContainerRecipesResponseSchema.infer

export const RegionListSchema = type(NonEmptyStringSchema).array()

export type RegionList = typeof RegionListSchema.infer

export const DistributionConfigurationSummarySchema = type({
  'arn?': type(ImageBuilderArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the distribution configuration.'),
  ),
  'name?': type(ResourceNameSchema).and(
    type('unknown').describe('The name of the distribution configuration.'),
  ),
  'description?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The description of the distribution configuration.'),
  ),
  'dateCreated?': type(DateTimeSchema).and(
    type('unknown').describe('The date on which the distribution configuration was created.'),
  ),
  'dateUpdated?': type(DateTimeSchema).and(
    type('unknown').describe('The date on which the distribution configuration was updated.'),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe('The tags associated with the distribution configuration.'),
  ),
  'regions?': type(RegionListSchema).and(
    type('unknown').describe('A list of Regions where the container image is distributed to.'),
  ),
}).describe('A high-level overview of a distribution configuration.')

export type DistributionConfigurationSummary = typeof DistributionConfigurationSummarySchema.infer

export const DistributionConfigurationSummaryListSchema = type(
  DistributionConfigurationSummarySchema,
).array()

export type DistributionConfigurationSummaryList =
  typeof DistributionConfigurationSummaryListSchema.infer

export const ListDistributionConfigurationsResponseSchema = type({
  'requestId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The request ID that uniquely identifies this request.'),
  ),
  'distributionConfigurationSummaryList?': type(DistributionConfigurationSummaryListSchema).and(
    type('unknown').describe('The list of distributions.'),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      "The next token used for paginated responses. When this field isn't empty, there are additional elements that the service has'ot included in this request. Use this token with the next request to retrieve additional objects.",
    ),
  ),
})

export type ListDistributionConfigurationsResponse =
  typeof ListDistributionConfigurationsResponseSchema.infer

export const ImageSummarySchema = type({
  'arn?': type(ImageBuilderArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the image.'),
  ),
  'name?': type(ResourceNameSchema).and(type('unknown').describe('The name of the image.')),
  'type?': type(ImageTypeSchema).and(
    type('unknown').describe('Specifies whether this image produces an AMI or a container image.'),
  ),
  'version?': type(VersionNumberSchema).and(type('unknown').describe('The version of the image.')),
  'platform?': type(PlatformSchema).and(
    type('unknown').describe('The image operating system platform, such as Linux or Windows.'),
  ),
  'osVersion?': type(OsVersionSchema).and(
    type('unknown').describe(
      'The operating system version of the instances that launch from this image. For example, Amazon Linux 2, Ubuntu 18, or Microsoft Windows Server 2019.',
    ),
  ),
  'state?': type(ImageStateSchema).and(type('unknown').describe('The state of the image.')),
  'owner?': type(NonEmptyStringSchema).and(type('unknown').describe('The owner of the image.')),
  'dateCreated?': type(DateTimeSchema).and(
    type('unknown').describe('The date on which Image Builder created this image.'),
  ),
  'outputResources?': type(OutputResourcesSchema).and(
    type('unknown').describe(
      'The output resources that Image Builder produced when it created this image.',
    ),
  ),
  'tags?': type(TagMapSchema).and(type('unknown').describe('The tags that apply to this image.')),
  'buildType?': type(BuildTypeSchema).and(
    type('unknown').describe(
      '<p>Indicates the type of build that created this image. The build can be initiated in the following ways:</p> <ul> <li> <p> <b>USER_INITIATED</b> – A manual pipeline build request.</p> </li> <li> <p> <b>SCHEDULED</b> – A pipeline build initiated by a cron expression in the Image Builder pipeline, or from EventBridge.</p> </li> <li> <p> <b>IMPORT</b> – A VM import created the image to use as the base image for the recipe.</p> </li> </ul>',
    ),
  ),
  'imageSource?': type(ImageSourceSchema).and(
    type('unknown').describe(
      'The origin of the base image that Image Builder used to build this image.',
    ),
  ),
}).describe('An image summary.')

export type ImageSummary = typeof ImageSummarySchema.infer

export const ImageSummaryListSchema = type(ImageSummarySchema).array()

export type ImageSummaryList = typeof ImageSummaryListSchema.infer

export const ListImageBuildVersionsResponseSchema = type({
  'requestId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The request ID that uniquely identifies this request.'),
  ),
  'imageSummaryList?': type(ImageSummaryListSchema).and(
    type('unknown').describe('The list of image build versions.'),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      "The next token used for paginated responses. When this field isn't empty, there are additional elements that the service has'ot included in this request. Use this token with the next request to retrieve additional objects.",
    ),
  ),
})

export type ListImageBuildVersionsResponse = typeof ListImageBuildVersionsResponseSchema.infer

export const ImagePackageSchema = type({
  'packageName?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The name of the package as reported to the operating system package manager.',
    ),
  ),
  'packageVersion?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The version of the package as reported to the operating system package manager.',
    ),
  ),
}).describe('Represents a package installed on an Image Builder image.')

export type ImagePackage = typeof ImagePackageSchema.infer

export const ImagePackageListSchema = type(ImagePackageSchema).array()

export type ImagePackageList = typeof ImagePackageListSchema.infer

export const ListImagePackagesResponseSchema = type({
  'requestId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The request ID that uniquely identifies this request.'),
  ),
  'imagePackageList?': type(ImagePackageListSchema).and(
    type('unknown').describe('The list of Image Packages returned in the response.'),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      "The next token used for paginated responses. When this field isn't empty, there are additional elements that the service has'ot included in this request. Use this token with the next request to retrieve additional objects.",
    ),
  ),
})

export type ListImagePackagesResponse = typeof ListImagePackagesResponseSchema.infer

export const ListImagePipelineImagesResponseSchema = type({
  'requestId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The request ID that uniquely identifies this request.'),
  ),
  'imageSummaryList?': type(ImageSummaryListSchema).and(
    type('unknown').describe('The list of images built by this pipeline.'),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      "The next token used for paginated responses. When this field isn't empty, there are additional elements that the service has'ot included in this request. Use this token with the next request to retrieve additional objects.",
    ),
  ),
})

export type ListImagePipelineImagesResponse = typeof ListImagePipelineImagesResponseSchema.infer

export const ImagePipelineListSchema = type(ImagePipelineSchema).array()

export type ImagePipelineList = typeof ImagePipelineListSchema.infer

export const ListImagePipelinesResponseSchema = type({
  'requestId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The request ID that uniquely identifies this request.'),
  ),
  'imagePipelineList?': type(ImagePipelineListSchema).and(
    type('unknown').describe('The list of image pipelines.'),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      "The next token used for paginated responses. When this field isn't empty, there are additional elements that the service has'ot included in this request. Use this token with the next request to retrieve additional objects.",
    ),
  ),
})

export type ListImagePipelinesResponse = typeof ListImagePipelinesResponseSchema.infer

export const ImageRecipeSummarySchema = type({
  'arn?': type(ImageBuilderArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the image recipe.'),
  ),
  'name?': type(ResourceNameSchema).and(type('unknown').describe('The name of the image recipe.')),
  'platform?': type(PlatformSchema).and(
    type('unknown').describe('The platform of the image recipe.'),
  ),
  'owner?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The owner of the image recipe.'),
  ),
  'parentImage?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The base image of the image recipe.'),
  ),
  'dateCreated?': type(DateTimeSchema).and(
    type('unknown').describe('The date on which this image recipe was created.'),
  ),
  'tags?': type(TagMapSchema).and(type('unknown').describe('The tags of the image recipe.')),
}).describe('A summary of an image recipe.')

export type ImageRecipeSummary = typeof ImageRecipeSummarySchema.infer

export const ImageRecipeSummaryListSchema = type(ImageRecipeSummarySchema).array()

export type ImageRecipeSummaryList = typeof ImageRecipeSummaryListSchema.infer

export const ListImageRecipesResponseSchema = type({
  'requestId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The request ID that uniquely identifies this request.'),
  ),
  'imageRecipeSummaryList?': type(ImageRecipeSummaryListSchema).and(
    type('unknown').describe('The list of image pipelines.'),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      "The next token used for paginated responses. When this field isn't empty, there are additional elements that the service has'ot included in this request. Use this token with the next request to retrieve additional objects.",
    ),
  ),
})

export type ListImageRecipesResponse = typeof ListImageRecipesResponseSchema.infer

export const SeverityCountNumberSchema = type('number.integer')

export type SeverityCountNumber = typeof SeverityCountNumberSchema.infer

export const SeverityCountsSchema = type({
  'all?': type(SeverityCountNumberSchema).and(
    type('unknown').describe(
      'The total number of findings across all severity levels for the specified filter.',
    ),
  ),
  'critical?': type(SeverityCountNumberSchema).and(
    type('unknown').describe('The number of critical severity findings for the specified filter.'),
  ),
  'high?': type(SeverityCountNumberSchema).and(
    type('unknown').describe('The number of high severity findings for the specified filter.'),
  ),
  'medium?': type(SeverityCountNumberSchema).and(
    type('unknown').describe('The number of medium severity findings for the specified filter.'),
  ),
}).describe(
  'Includes counts by severity level for medium severity and higher level findings, plus a total for all of the findings for the specified filter.',
)

export type SeverityCounts = typeof SeverityCountsSchema.infer

export const AccountAggregationSchema = type({
  'accountId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('Identifies the account that owns the aggregated resource findings.'),
  ),
  'severityCounts?': type(SeverityCountsSchema).and(
    type('unknown').describe(
      'Counts by severity level for medium severity and higher level findings, plus a total for all of the findings.',
    ),
  ),
}).describe(
  'Contains counts of vulnerability findings from image scans that run when you create new Image Builder images, or build new versions of existing images. The vulnerability counts are grouped by severity level. The counts are aggregated across resources to create the final tally for the account that owns them.',
)

export type AccountAggregation = typeof AccountAggregationSchema.infer

export const ImageAggregationSchema = type({
  'imageBuildVersionArn?': type(ImageBuildVersionArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) that identifies the image for this aggregation.',
    ),
  ),
  'severityCounts?': type(SeverityCountsSchema).and(
    type('unknown').describe(
      'Counts by severity level for medium severity and higher level findings, plus a total for all of the findings for the specified image.',
    ),
  ),
}).describe('Contains vulnerability counts for a specific image.')

export type ImageAggregation = typeof ImageAggregationSchema.infer

export const ImagePipelineAggregationSchema = type({
  'imagePipelineArn?': type(ImagePipelineArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) that identifies the image pipeline for this aggregation.',
    ),
  ),
  'severityCounts?': type(SeverityCountsSchema).and(
    type('unknown').describe(
      'Counts by severity level for medium severity and higher level findings, plus a total for all of the findings for the specified image pipeline.',
    ),
  ),
}).describe('Contains vulnerability counts for a specific image pipeline.')

export type ImagePipelineAggregation = typeof ImagePipelineAggregationSchema.infer

export const VulnerabilityIdAggregationSchema = type({
  'vulnerabilityId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The vulnerability Id for this set of counts.'),
  ),
  'severityCounts?': type(SeverityCountsSchema).and(
    type('unknown').describe(
      'Counts by severity level for medium severity and higher level findings, plus a total for all of the findings for the specified vulnerability.',
    ),
  ),
}).describe('Includes counts of image and pipeline resource findings by vulnerability.')

export type VulnerabilityIdAggregation = typeof VulnerabilityIdAggregationSchema.infer

export const ImageScanFindingAggregationSchema = type({
  'accountAggregation?': type(AccountAggregationSchema).and(
    type('unknown').describe(
      'Returns an object that contains severity counts based on an account ID.',
    ),
  ),
  'imageAggregation?': type(ImageAggregationSchema).and(
    type('unknown').describe(
      'Returns an object that contains severity counts based on the Amazon Resource Name (ARN) for a specific image.',
    ),
  ),
  'imagePipelineAggregation?': type(ImagePipelineAggregationSchema).and(
    type('unknown').describe(
      'Returns an object that contains severity counts based on an image pipeline ARN.',
    ),
  ),
  'vulnerabilityIdAggregation?': type(VulnerabilityIdAggregationSchema).and(
    type('unknown').describe(
      'Returns an object that contains severity counts based on vulnerability ID.',
    ),
  ),
}).describe(
  'This returns exactly one type of aggregation, based on the filter that Image Builder applies in its API action.',
)

export type ImageScanFindingAggregation = typeof ImageScanFindingAggregationSchema.infer

export const ImageScanFindingAggregationsListSchema = type(
  ImageScanFindingAggregationSchema,
).array()

export type ImageScanFindingAggregationsList = typeof ImageScanFindingAggregationsListSchema.infer

export const ListImageScanFindingAggregationsResponseSchema = type({
  'requestId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The request ID that uniquely identifies this request.'),
  ),
  'aggregationType?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The aggregation type specifies what type of key is used to group the image scan findings. Image Builder returns results based on the request filter. If you didn\'t specify a filter in the request, the type defaults to <code>accountId</code>.</p> <p class="title"> <b>Aggregation types</b> </p> <ul> <li> <p>accountId</p> </li> <li> <p>imageBuildVersionArn</p> </li> <li> <p>imagePipelineArn</p> </li> <li> <p>vulnerabilityId</p> </li> </ul> <p>Each aggregation includes counts by severity level for medium severity and higher level findings, plus a total for all of the findings for each key value.</p>',
    ),
  ),
  'responses?': type(ImageScanFindingAggregationsListSchema).and(
    type('unknown').describe(
      'An array of image scan finding aggregations that match the filter criteria.',
    ),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      "The next token used for paginated responses. When this field isn't empty, there are additional elements that the service has'ot included in this request. Use this token with the next request to retrieve additional objects.",
    ),
  ),
})

export type ListImageScanFindingAggregationsResponse =
  typeof ListImageScanFindingAggregationsResponseSchema.infer

export const RemediationRecommendationSchema = type({
  'text?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The recommended course of action to remediate the finding.'),
  ),
  'url?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'A link to more information about the recommended remediation for this vulnerability.',
    ),
  ),
}).describe('Details about the recommended course of action to remediate the finding.')

export type RemediationRecommendation = typeof RemediationRecommendationSchema.infer

export const RemediationSchema = type({
  'recommendation?': type(RemediationRecommendationSchema).and(
    type('unknown').describe(
      'An object that contains information about the recommended course of action to remediate the finding.',
    ),
  ),
}).describe('Information about how to remediate a finding.')

export type Remediation = typeof RemediationSchema.infer

export const DateTimeTimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type DateTimeTimestamp = typeof DateTimeTimestampSchema.infer

export const NonNegativeDoubleSchema = type('number >= 0')

export type NonNegativeDouble = typeof NonNegativeDoubleSchema.infer

export const CvssScoreAdjustmentSchema = type({
  'metric?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The metric that Amazon Inspector used to adjust the CVSS score.'),
  ),
  'reason?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The reason for the CVSS score adjustment.'),
  ),
}).describe(
  'Details about an adjustment that Amazon Inspector made to the CVSS score for a finding.',
)

export type CvssScoreAdjustment = typeof CvssScoreAdjustmentSchema.infer

export const CvssScoreAdjustmentListSchema = type(CvssScoreAdjustmentSchema).array()

export type CvssScoreAdjustmentList = typeof CvssScoreAdjustmentListSchema.infer

export const CvssScoreDetailsSchema = type({
  'scoreSource?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The source for the CVSS score.'),
  ),
  'cvssSource?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The source of the finding.'),
  ),
  'version?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The CVSS version that generated the score.'),
  ),
  'score?': type(NonNegativeDoubleSchema).and(type('unknown').describe('The CVSS score.')),
  'scoringVector?': type(NonEmptyStringSchema).and(
    type('unknown').describe('A vector that measures the severity of the vulnerability.'),
  ),
  'adjustments?': type(CvssScoreAdjustmentListSchema).and(
    type('unknown').describe(
      'An object that contains details about an adjustment that Amazon Inspector made to the CVSS score for the finding.',
    ),
  ),
}).describe(
  'Details about the source of the score, and the factors that determined the adjustments to create the final score.',
)

export type CvssScoreDetails = typeof CvssScoreDetailsSchema.infer

export const InspectorScoreDetailsSchema = type({
  'adjustedCvss?': type(CvssScoreDetailsSchema).and(
    type('unknown').describe(
      'An object that contains details about an adjustment that Amazon Inspector made to the CVSS score for the finding.',
    ),
  ),
}).describe(
  'Information about the factors that influenced the score that Amazon Inspector assigned for a finding.',
)

export type InspectorScoreDetails = typeof InspectorScoreDetailsSchema.infer

export const VulnerabilityIdSchema = type('string')

export type VulnerabilityId = typeof VulnerabilityIdSchema.infer

export const SourceLayerHashSchema = type('string')

export type SourceLayerHash = typeof SourceLayerHashSchema.infer

export const PackageEpochSchema = type('number.integer')

export type PackageEpoch = typeof PackageEpochSchema.infer

export const PackageArchitectureSchema = type('string')

export type PackageArchitecture = typeof PackageArchitectureSchema.infer

export const VulnerablePackageSchema = type({
  'name?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The name of the vulnerable package.'),
  ),
  'version?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The version of the vulnerable package.'),
  ),
  'sourceLayerHash?': type(SourceLayerHashSchema).and(
    type('unknown').describe('The source layer hash of the vulnerable package.'),
  ),
  'epoch?': type(PackageEpochSchema).and(
    type('unknown').describe('The epoch of the vulnerable package.'),
  ),
  'release?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The release of the vulnerable package.'),
  ),
  'arch?': type(PackageArchitectureSchema).and(
    type('unknown').describe('The architecture of the vulnerable package.'),
  ),
  'packageManager?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The package manager of the vulnerable package.'),
  ),
  'filePath?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The file path of the vulnerable package.'),
  ),
  'fixedInVersion?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The version of the package that contains the vulnerability fix.'),
  ),
  'remediation?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The code to run in your environment to update packages with a fix available.',
    ),
  ),
}).describe('Information about a vulnerable package that Amazon Inspector identifies in a finding.')

export type VulnerablePackage = typeof VulnerablePackageSchema.infer

export const VulnerablePackageListSchema = type(VulnerablePackageSchema).array()

export type VulnerablePackageList = typeof VulnerablePackageListSchema.infer

export const CvssScoreSchema = type({
  'baseScore?': type(NonNegativeDoubleSchema).and(type('unknown').describe('The CVSS base score.')),
  'scoringVector?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The vector string of the CVSS score.'),
  ),
  'version?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The CVSS version that generated the score.'),
  ),
  'source?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The source of the CVSS score.'),
  ),
}).describe(
  'Amazon Inspector generates a risk score for each finding. This score helps you to prioritize findings, to focus on the most critical findings and the most vulnerable resources. The score uses the Common Vulnerability Scoring System (CVSS) format. This format is a modification of the base CVSS score that the National Vulnerability Database (NVD) provides. For more information about severity levels, see <a href="https://docs.aws.amazon.com/inspector/latest/user/findings-understanding-severity.html">Severity levels for Amazon Inspector findings</a> in the <i>Amazon Inspector User Guide</i>.',
)

export type CvssScore = typeof CvssScoreSchema.infer

export const CvssScoreListSchema = type(CvssScoreSchema).array()

export type CvssScoreList = typeof CvssScoreListSchema.infer

export const VulnerabilityIdListSchema = type(VulnerabilityIdSchema).array()

export type VulnerabilityIdList = typeof VulnerabilityIdListSchema.infer

export const NonEmptyStringListSchema = type(type(NonEmptyStringSchema).array()).and(
  type('unknown[] >= 1'),
)

export type NonEmptyStringList = typeof NonEmptyStringListSchema.infer

export const PackageVulnerabilityDetailsSchema = type({
  vulnerabilityId: type(VulnerabilityIdSchema).and(
    type('unknown').describe('A unique identifier for this vulnerability.'),
  ),
  'vulnerablePackages?': type(VulnerablePackageListSchema).and(
    type('unknown').describe('The packages that this vulnerability impacts.'),
  ),
  'source?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The source of the vulnerability information.'),
  ),
  'cvss?': type(CvssScoreListSchema).and(
    type('unknown').describe(
      'CVSS scores for one or more vulnerabilities that Amazon Inspector identified for a package.',
    ),
  ),
  'relatedVulnerabilities?': type(VulnerabilityIdListSchema).and(
    type('unknown').describe(
      'Vulnerabilities that are often related to the findings for the package.',
    ),
  ),
  'sourceUrl?': type(NonEmptyStringSchema).and(
    type('unknown').describe('A link to the source of the vulnerability information.'),
  ),
  'vendorSeverity?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The severity that the vendor assigned to this vulnerability type.'),
  ),
  'vendorCreatedAt?': type(DateTimeTimestampSchema).and(
    type('unknown').describe(
      "The date and time when this vulnerability was first added to the vendor's database.",
    ),
  ),
  'vendorUpdatedAt?': type(DateTimeTimestampSchema).and(
    type('unknown').describe(
      'The date and time when the vendor last updated this vulnerability in their database.',
    ),
  ),
  'referenceUrls?': type(NonEmptyStringListSchema).and(
    type('unknown').describe(
      'Links to web pages that contain details about the vulnerabilities that Amazon Inspector identified for the package.',
    ),
  ),
}).describe('Information about package vulnerability findings.')

export type PackageVulnerabilityDetails = typeof PackageVulnerabilityDetailsSchema.infer

export const ImageScanFindingSchema = type({
  'awsAccountId?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      "The Amazon Web Services account ID that's associated with the finding.",
    ),
  ),
  'imageBuildVersionArn?': type(ImageBuildVersionArnSchema).and(
    type('unknown').describe(
      "The Amazon Resource Name (ARN) of the image build version that's associated with the finding.",
    ),
  ),
  'imagePipelineArn?': type(ImagePipelineArnSchema).and(
    type('unknown').describe(
      "The Amazon Resource Name (ARN) of the image pipeline that's associated with the finding.",
    ),
  ),
  'type?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The type of the finding. Image Builder looks for findings of the type <code>PACKAGE_VULNERABILITY</code> that apply to output images, and excludes other types.',
    ),
  ),
  'description?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The description of the finding.'),
  ),
  'title?': type(NonEmptyStringSchema).and(type('unknown').describe('The title of the finding.')),
  'remediation?': type(RemediationSchema).and(
    type('unknown').describe(
      'An object that contains the details about how to remediate the finding.',
    ),
  ),
  'severity?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The severity of the finding.'),
  ),
  'firstObservedAt?': type(DateTimeTimestampSchema).and(
    type('unknown').describe('The date and time when the finding was first observed.'),
  ),
  'updatedAt?': type(DateTimeTimestampSchema).and(
    type('unknown').describe('The timestamp when the finding was last updated.'),
  ),
  'inspectorScore?': type(NonNegativeDoubleSchema).and(
    type('unknown').describe('The score that Amazon Inspector assigned for the finding.'),
  ),
  'inspectorScoreDetails?': type(InspectorScoreDetailsSchema).and(
    type('unknown').describe('An object that contains details of the Amazon Inspector score.'),
  ),
  'packageVulnerabilityDetails?': type(PackageVulnerabilityDetailsSchema).and(
    type('unknown').describe(
      'An object that contains the details of a package vulnerability finding.',
    ),
  ),
  'fixAvailable?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'Details about whether a fix is available for any of the packages that are identified in the finding through a version update.',
    ),
  ),
}).describe('Contains details about a vulnerability scan finding.')

export type ImageScanFinding = typeof ImageScanFindingSchema.infer

export const ImageScanFindingsListSchema = type(type(ImageScanFindingSchema).array()).and(
  type('unknown[] <= 25'),
)

export type ImageScanFindingsList = typeof ImageScanFindingsListSchema.infer

export const ListImageScanFindingsResponseSchema = type({
  'requestId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The request ID that uniquely identifies this request.'),
  ),
  'findings?': type(ImageScanFindingsListSchema).and(
    type('unknown').describe(
      'The image scan findings for your account that meet your request filter criteria.',
    ),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      "The next token used for paginated responses. When this field isn't empty, there are additional elements that the service has'ot included in this request. Use this token with the next request to retrieve additional objects.",
    ),
  ),
})

export type ListImageScanFindingsResponse = typeof ListImageScanFindingsResponseSchema.infer

export const ImageScanFindingsFilterValuesSchema = type(type(FilterValueSchema).array()).and(
  type('unknown[] == 1'),
)

export type ImageScanFindingsFilterValues = typeof ImageScanFindingsFilterValuesSchema.infer

export const ImageScanFindingsFilterSchema = type({
  'name?': type(FilterNameSchema).and(
    type('unknown').describe(
      'The name of the image scan finding filter. Filter names are case-sensitive.',
    ),
  ),
  'values?': type(ImageScanFindingsFilterValuesSchema).and(
    type('unknown').describe('The filter values. Filter values are case-sensitive.'),
  ),
}).describe(
  'A name value pair that Image Builder applies to streamline results from the vulnerability scan findings list action.',
)

export type ImageScanFindingsFilter = typeof ImageScanFindingsFilterSchema.infer

export const ImageVersionSchema = type({
  'arn?': type(ImageBuilderArnSchema).and(
    type('unknown').describe(
      "<p>The Amazon Resource Name (ARN) of a specific version of an Image Builder image.</p> <note> <p>Semantic versioning is included in each object's Amazon Resource Name (ARN), at the level that applies to that object as follows:</p> <ol> <li> <p>Versionless ARNs and Name ARNs do not include specific values in any of the nodes. The nodes are either left off entirely, or they are specified as wildcards, for example: x.x.x.</p> </li> <li> <p>Version ARNs have only the first three nodes: &lt;major&gt;.&lt;minor&gt;.&lt;patch&gt;</p> </li> <li> <p>Build version ARNs have all four nodes, and point to a specific build for a specific version of an object.</p> </li> </ol> </note>",
    ),
  ),
  'name?': type(ResourceNameSchema).and(
    type('unknown').describe('The name of this specific version of an Image Builder image.'),
  ),
  'type?': type(ImageTypeSchema).and(
    type('unknown').describe('Specifies whether this image produces an AMI or a container image.'),
  ),
  'version?': type(VersionNumberSchema).and(
    type('unknown').describe(
      '<p>Details for a specific version of an Image Builder image. This version follows the semantic version syntax.</p> <note> <p>The semantic version has four nodes: &lt;major&gt;.&lt;minor&gt;.&lt;patch&gt;/&lt;build&gt;. You can assign values for the first three, and can filter on all of them.</p> <p> <b>Assignment:</b> For the first three nodes you can assign any positive integer value, including zero, with an upper limit of 2^30-1, or 1073741823 for each node. Image Builder automatically assigns the build number to the fourth node.</p> <p> <b>Patterns:</b> You can use any numeric pattern that adheres to the assignment requirements for the nodes that you can assign. For example, you might choose a software version pattern, such as 1.0.0, or a date, such as 2021.01.01.</p> <p> <b>Filtering:</b> With semantic versioning, you have the flexibility to use wildcards (x) to specify the most recent versions or nodes when selecting the base image or components for your recipe. When you use a wildcard in any node, all nodes to the right of the first wildcard must also be wildcards.</p> </note>',
    ),
  ),
  'platform?': type(PlatformSchema).and(
    type('unknown').describe(
      'The operating system platform of the image version, for example "Windows" or "Linux".',
    ),
  ),
  'osVersion?': type(OsVersionSchema).and(
    type('unknown').describe(
      'The operating system version of the Amazon EC2 build instance. For example, Amazon Linux 2, Ubuntu 18, or Microsoft Windows Server 2019.',
    ),
  ),
  'owner?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The owner of the image version.'),
  ),
  'dateCreated?': type(DateTimeSchema).and(
    type('unknown').describe(
      'The date on which this specific version of the Image Builder image was created.',
    ),
  ),
  'buildType?': type(BuildTypeSchema).and(
    type('unknown').describe(
      '<p>Indicates the type of build that created this image. The build can be initiated in the following ways:</p> <ul> <li> <p> <b>USER_INITIATED</b> – A manual pipeline build request.</p> </li> <li> <p> <b>SCHEDULED</b> – A pipeline build initiated by a cron expression in the Image Builder pipeline, or from EventBridge.</p> </li> <li> <p> <b>IMPORT</b> – A VM import created the image to use as the base image for the recipe.</p> </li> </ul>',
    ),
  ),
  'imageSource?': type(ImageSourceSchema).and(
    type('unknown').describe(
      'The origin of the base image that Image Builder used to build this image.',
    ),
  ),
}).describe('The defining characteristics of a specific version of an Image Builder image.')

export type ImageVersion = typeof ImageVersionSchema.infer

export const ImageVersionListSchema = type(ImageVersionSchema).array()

export type ImageVersionList = typeof ImageVersionListSchema.infer

export const ListImagesResponseSchema = type({
  'requestId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The request ID that uniquely identifies this request.'),
  ),
  'imageVersionList?': type(ImageVersionListSchema).and(
    type('unknown').describe(
      '<p>The list of image semantic versions.</p> <note> <p>The semantic version has four nodes: &lt;major&gt;.&lt;minor&gt;.&lt;patch&gt;/&lt;build&gt;. You can assign values for the first three, and can filter on all of them.</p> <p> <b>Filtering:</b> With semantic versioning, you have the flexibility to use wildcards (x) to specify the most recent versions or nodes when selecting the base image or components for your recipe. When you use a wildcard in any node, all nodes to the right of the first wildcard must also be wildcards.</p> </note>',
    ),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      "The next token used for paginated responses. When this field isn't empty, there are additional elements that the service has'ot included in this request. Use this token with the next request to retrieve additional objects.",
    ),
  ),
})

export type ListImagesResponse = typeof ListImagesResponseSchema.infer

export const InfrastructureConfigurationSummarySchema = type({
  'arn?': type(ImageBuilderArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the infrastructure configuration.'),
  ),
  'name?': type(ResourceNameSchema).and(
    type('unknown').describe('The name of the infrastructure configuration.'),
  ),
  'description?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The description of the infrastructure configuration.'),
  ),
  'dateCreated?': type(DateTimeSchema).and(
    type('unknown').describe('The date on which the infrastructure configuration was created.'),
  ),
  'dateUpdated?': type(DateTimeSchema).and(
    type('unknown').describe(
      'The date on which the infrastructure configuration was last updated.',
    ),
  ),
  'resourceTags?': type(ResourceTagMapSchema).and(
    type('unknown').describe('The tags attached to the image created by Image Builder.'),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe('The tags of the infrastructure configuration.'),
  ),
  'instanceTypes?': type(InstanceTypeListSchema).and(
    type('unknown').describe('The instance types of the infrastructure configuration.'),
  ),
  'instanceProfileName?': type(InstanceProfileNameTypeSchema).and(
    type('unknown').describe('The instance profile of the infrastructure configuration.'),
  ),
}).describe('The infrastructure used when building Amazon EC2 AMIs.')

export type InfrastructureConfigurationSummary =
  typeof InfrastructureConfigurationSummarySchema.infer

export const InfrastructureConfigurationSummaryListSchema = type(
  InfrastructureConfigurationSummarySchema,
).array()

export type InfrastructureConfigurationSummaryList =
  typeof InfrastructureConfigurationSummaryListSchema.infer

export const ListInfrastructureConfigurationsResponseSchema = type({
  'requestId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The request ID that uniquely identifies this request.'),
  ),
  'infrastructureConfigurationSummaryList?': type(InfrastructureConfigurationSummaryListSchema).and(
    type('unknown').describe('The list of infrastructure configurations.'),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      "The next token used for paginated responses. When this field isn't empty, there are additional elements that the service has'ot included in this request. Use this token with the next request to retrieve additional objects.",
    ),
  ),
})

export type ListInfrastructureConfigurationsResponse =
  typeof ListInfrastructureConfigurationsResponseSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'tags?': type(TagMapSchema).and(type('unknown').describe('The tags for the specified resource.')),
})

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const InvalidParameterExceptionSchema = type('unknown')

export type InvalidParameterException = typeof InvalidParameterExceptionSchema.infer

export const WorkflowExecutionMetadataSchema = type({
  'workflowBuildVersionArn?': type(WorkflowBuildVersionArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the workflow resource build version that ran.',
    ),
  ),
  'workflowExecutionId?': type(WorkflowExecutionIdSchema).and(
    type('unknown').describe(
      'Unique identifier that Image Builder assigns to keep track of runtime resources each time it runs a workflow.',
    ),
  ),
  'type?': type(WorkflowTypeSchema).and(
    type('unknown').describe(
      'Indicates what type of workflow that Image Builder ran for this runtime instance of the workflow.',
    ),
  ),
  'status?': type(WorkflowExecutionStatusSchema).and(
    type('unknown').describe('The current runtime status for this workflow.'),
  ),
  'message?': type(WorkflowExecutionMessageSchema).and(
    type('unknown').describe('The runtime output message from the workflow, if applicable.'),
  ),
  'totalStepCount?': type(WorkflowStepCountSchema).and(
    type('unknown').describe(
      'The total number of steps in the workflow. This should equal the sum of the step counts for steps that succeeded, were skipped, and failed.',
    ),
  ),
  'totalStepsSucceeded?': type(WorkflowStepCountSchema).and(
    type('unknown').describe(
      'A runtime count for the number of steps in the workflow that ran successfully.',
    ),
  ),
  'totalStepsFailed?': type(WorkflowStepCountSchema).and(
    type('unknown').describe(
      'A runtime count for the number of steps in the workflow that failed.',
    ),
  ),
  'totalStepsSkipped?': type(WorkflowStepCountSchema).and(
    type('unknown').describe(
      'A runtime count for the number of steps in the workflow that were skipped.',
    ),
  ),
  'startTime?': type(DateTimeSchema).and(
    type('unknown').describe('The timestamp when the runtime instance of this workflow started.'),
  ),
  'endTime?': type(DateTimeSchema).and(
    type('unknown').describe('The timestamp when this runtime instance of the workflow finished.'),
  ),
}).describe('Metadata that includes details and status from this runtime instance of the workflow.')

export type WorkflowExecutionMetadata = typeof WorkflowExecutionMetadataSchema.infer

export const WorkflowExecutionsListSchema = type(WorkflowExecutionMetadataSchema).array()

export type WorkflowExecutionsList = typeof WorkflowExecutionsListSchema.infer

export const ImageBuildMessageSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))

export type ImageBuildMessage = typeof ImageBuildMessageSchema.infer

export const ListWorkflowExecutionsResponseSchema = type({
  'requestId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The request ID that uniquely identifies this request.'),
  ),
  'workflowExecutions?': type(WorkflowExecutionsListSchema).and(
    type('unknown').describe(
      'Contains an array of runtime details that represents each time a workflow ran for the requested image build version.',
    ),
  ),
  'imageBuildVersionArn?': type(ImageBuildVersionArnSchema).and(
    type('unknown').describe(
      'The resource ARN of the image build version for which you requested a list of workflow runtime details.',
    ),
  ),
  'message?': type(ImageBuildMessageSchema).and(
    type('unknown').describe('The output message from the list action, if applicable.'),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      "The next token used for paginated responses. When this field isn't empty, there are additional elements that the service has'ot included in this request. Use this token with the next request to retrieve additional objects.",
    ),
  ),
})

export type ListWorkflowExecutionsResponse = typeof ListWorkflowExecutionsResponseSchema.infer

export const WorkflowStepMetadataSchema = type({
  'stepExecutionId?': type(WorkflowStepExecutionIdSchema).and(
    type('unknown').describe('A unique identifier for the workflow step, assigned at runtime.'),
  ),
  'name?': type(WorkflowStepNameSchema).and(
    type('unknown').describe('The name of the workflow step.'),
  ),
  'description?': type(WorkflowStepDescriptionSchema).and(
    type('unknown').describe('Description of the workflow step.'),
  ),
  'action?': type(WorkflowStepActionSchema).and(type('unknown').describe('The step action name.')),
  'status?': type(WorkflowStepExecutionStatusSchema).and(
    type('unknown').describe('Runtime status for the workflow step.'),
  ),
  'rollbackStatus?': type(WorkflowStepExecutionRollbackStatusSchema).and(
    type('unknown').describe('Reports on the rollback status of the step, if applicable.'),
  ),
  'message?': type(WorkflowStepMessageSchema).and(
    type('unknown').describe('Detailed output message that the workflow step provides at runtime.'),
  ),
  'inputs?': type(WorkflowStepInputsSchema).and(
    type('unknown').describe('Input parameters that Image Builder provides for the workflow step.'),
  ),
  'outputs?': type(WorkflowStepOutputsSchema).and(
    type('unknown').describe(
      'The file names that the workflow step created as output for this runtime instance of the workflow.',
    ),
  ),
  'startTime?': type(DateTimeSchema).and(
    type('unknown').describe('The timestamp when the workflow step started.'),
  ),
  'endTime?': type(DateTimeSchema).and(
    type('unknown').describe('The timestamp when the workflow step finished.'),
  ),
}).describe('Runtime details and status for the workflow step.')

export type WorkflowStepMetadata = typeof WorkflowStepMetadataSchema.infer

export const WorkflowStepExecutionsListSchema = type(WorkflowStepMetadataSchema).array()

export type WorkflowStepExecutionsList = typeof WorkflowStepExecutionsListSchema.infer

export const ListWorkflowStepExecutionsResponseSchema = type({
  'requestId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The request ID that uniquely identifies this request.'),
  ),
  'steps?': type(WorkflowStepExecutionsListSchema).and(
    type('unknown').describe(
      'Contains an array of runtime details that represents each step in this runtime instance of the workflow.',
    ),
  ),
  'workflowBuildVersionArn?': type(WorkflowBuildVersionArnSchema).and(
    type('unknown').describe(
      'The build version ARN for the Image Builder workflow resource that defines the steps for this runtime instance of the workflow.',
    ),
  ),
  'workflowExecutionId?': type(WorkflowExecutionIdSchema).and(
    type('unknown').describe(
      'The unique identifier that Image Builder assigned to keep track of runtime details when it ran the workflow.',
    ),
  ),
  'imageBuildVersionArn?': type(ImageBuildVersionArnSchema).and(
    type('unknown').describe(
      "The image build version resource ARN that's associated with the specified runtime instance of the workflow.",
    ),
  ),
  'message?': type(ImageBuildMessageSchema).and(
    type('unknown').describe('The output message from the list action, if applicable.'),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      "The next token used for paginated responses. When this field isn't empty, there are additional elements that the service has'ot included in this request. Use this token with the next request to retrieve additional objects.",
    ),
  ),
})

export type ListWorkflowStepExecutionsResponse =
  typeof ListWorkflowStepExecutionsResponseSchema.infer

export const PutComponentPolicyResponseSchema = type({
  'requestId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The request ID that uniquely identifies this request.'),
  ),
  'componentArn?': type(ComponentBuildVersionArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the component that this policy was applied to.',
    ),
  ),
})

export type PutComponentPolicyResponse = typeof PutComponentPolicyResponseSchema.infer

export const InvalidParameterValueExceptionSchema = type('unknown')

export type InvalidParameterValueException = typeof InvalidParameterValueExceptionSchema.infer

export const PutContainerRecipePolicyResponseSchema = type({
  'requestId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The request ID that uniquely identifies this request.'),
  ),
  'containerRecipeArn?': type(ContainerRecipeArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the container recipe that this policy was applied to.',
    ),
  ),
})

export type PutContainerRecipePolicyResponse = typeof PutContainerRecipePolicyResponseSchema.infer

export const PutImagePolicyResponseSchema = type({
  'requestId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The request ID that uniquely identifies this request.'),
  ),
  'imageArn?': type(ImageBuildVersionArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the image that this policy was applied to.',
    ),
  ),
})

export type PutImagePolicyResponse = typeof PutImagePolicyResponseSchema.infer

export const PutImageRecipePolicyResponseSchema = type({
  'requestId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The request ID that uniquely identifies this request.'),
  ),
  'imageRecipeArn?': type(ImageRecipeArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the image recipe that this policy was applied to.',
    ),
  ),
})

export type PutImageRecipePolicyResponse = typeof PutImageRecipePolicyResponseSchema.infer

export const StartImagePipelineExecutionResponseSchema = type({
  'requestId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The request ID that uniquely identifies this request.'),
  ),
  'clientToken?': type(ClientTokenSchema).and(
    type('unknown').describe('The idempotency token used to make this request idempotent.'),
  ),
  'imageBuildVersionArn?': type(ImageBuildVersionArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the image that was created by this request.',
    ),
  ),
})

export type StartImagePipelineExecutionResponse =
  typeof StartImagePipelineExecutionResponseSchema.infer

export const TagResourceResponseSchema = type({})

export type TagResourceResponse = typeof TagResourceResponseSchema.infer

export const UntagResourceResponseSchema = type({})

export type UntagResourceResponse = typeof UntagResourceResponseSchema.infer

export const TagKeySchema = type('string')
  .and(/^(?!aws:)[a-zA-Z+-=._:\/]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TagKey = typeof TagKeySchema.infer

export const UpdateDistributionConfigurationResponseSchema = type({
  'requestId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The request ID that uniquely identifies this request.'),
  ),
  'clientToken?': type(ClientTokenSchema).and(
    type('unknown').describe('The idempotency token used to make this request idempotent.'),
  ),
  'distributionConfigurationArn?': type(DistributionConfigurationArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the distribution configuration that was updated by this request.',
    ),
  ),
})

export type UpdateDistributionConfigurationResponse =
  typeof UpdateDistributionConfigurationResponseSchema.infer

export const UpdateImagePipelineResponseSchema = type({
  'requestId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The request ID that uniquely identifies this request.'),
  ),
  'clientToken?': type(ClientTokenSchema).and(
    type('unknown').describe('The idempotency token used to make this request idempotent.'),
  ),
  'imagePipelineArn?': type(ImagePipelineArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the image pipeline that was updated by this request.',
    ),
  ),
})

export type UpdateImagePipelineResponse = typeof UpdateImagePipelineResponseSchema.infer

export const UpdateInfrastructureConfigurationResponseSchema = type({
  'requestId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The request ID that uniquely identifies this request.'),
  ),
  'clientToken?': type(ClientTokenSchema).and(
    type('unknown').describe('The idempotency token used to make this request idempotent.'),
  ),
  'infrastructureConfigurationArn?': type(InfrastructureConfigurationArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the infrastructure configuration that was updated by this request.',
    ),
  ),
})

export type UpdateInfrastructureConfigurationResponse =
  typeof UpdateInfrastructureConfigurationResponseSchema.infer

export const CancelImageCreationRequestSchema = type({
  imageBuildVersionArn: type(ImageBuildVersionArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the image that you want to cancel creation for.',
    ),
  ),
  clientToken: type(ClientTokenSchema).and(
    type('unknown').describe(
      'Unique, case-sensitive identifier you provide to ensure idempotency of the request. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/Run_Instance_Idempotency.html">Ensuring idempotency</a> in the <i>Amazon EC2 API Reference</i>.',
    ),
  ),
})

export type CancelImageCreationRequest = typeof CancelImageCreationRequestSchema.infer

export const ComponentFormatSchema = type("'SHELL'")

export type ComponentFormat = typeof ComponentFormatSchema.infer

export const ComponentVersionArnSchema = type('string').and(
  /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):component\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+$/,
)

export type ComponentVersionArn = typeof ComponentVersionArnSchema.infer

export const InlineComponentDataSchema = type('string')
  .and(/[^\x00]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 16000 || ctx.mustBe('at most 16000 characters'))

export type InlineComponentData = typeof InlineComponentDataSchema.infer

export const UriSchema = type('string')

export type Uri = typeof UriSchema.infer

export const CreateComponentRequestSchema = type({
  name: type(ResourceNameSchema).and(type('unknown').describe('The name of the component.')),
  semanticVersion: type(VersionNumberSchema).and(
    type('unknown').describe(
      '<p>The semantic version of the component. This version follows the semantic version syntax.</p> <note> <p>The semantic version has four nodes: &lt;major&gt;.&lt;minor&gt;.&lt;patch&gt;/&lt;build&gt;. You can assign values for the first three, and can filter on all of them.</p> <p> <b>Assignment:</b> For the first three nodes you can assign any positive integer value, including zero, with an upper limit of 2^30-1, or 1073741823 for each node. Image Builder automatically assigns the build number to the fourth node.</p> <p> <b>Patterns:</b> You can use any numeric pattern that adheres to the assignment requirements for the nodes that you can assign. For example, you might choose a software version pattern, such as 1.0.0, or a date, such as 2021.01.01.</p> </note>',
    ),
  ),
  'description?': type(NonEmptyStringSchema).and(
    type('unknown').describe('Describes the contents of the component.'),
  ),
  'changeDescription?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The change description of the component. Describes what change has been made in this version, or what makes this version different from other versions of this component.',
    ),
  ),
  platform: type(PlatformSchema).and(
    type('unknown').describe('The operating system platform of the component.'),
  ),
  'supportedOsVersions?': type(OsVersionListSchema).and(
    type('unknown').describe(
      'The operating system (OS) version supported by the component. If the OS information is available, a prefix match is performed against the base image OS version during image recipe creation.',
    ),
  ),
  'data?': type(InlineComponentDataSchema).and(
    type('unknown').describe(
      'Component <code>data</code> contains inline YAML document content for the component. Alternatively, you can specify the <code>uri</code> of a YAML document file stored in Amazon S3. However, you cannot specify both properties.',
    ),
  ),
  'uri?': type(UriSchema).and(
    type('unknown').describe(
      '<p>The <code>uri</code> of a YAML component document file. This must be an S3 URL (<code>s3://bucket/key</code>), and the requester must have permission to access the S3 bucket it points to. If you use Amazon S3, you can specify component content up to your service quota.</p> <p>Alternatively, you can specify the YAML document inline, using the component <code>data</code> property. You cannot specify both properties.</p>',
    ),
  ),
  'kmsKeyId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The ID of the KMS key that is used to encrypt this component.'),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe('The tags that apply to the component.'),
  ),
  clientToken: type(ClientTokenSchema).and(
    type('unknown').describe('The idempotency token of the component.'),
  ),
})

export type CreateComponentRequest = typeof CreateComponentRequestSchema.infer

export const InlineDockerFileTemplateSchema = type('string')
  .and(/[^\x00]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 16000 || ctx.mustBe('at most 16000 characters'))

export type InlineDockerFileTemplate = typeof InlineDockerFileTemplateSchema.infer

export const CreateContainerRecipeRequestSchema = type({
  containerType: type(ContainerTypeSchema).and(
    type('unknown').describe('The type of container to create.'),
  ),
  name: type(ResourceNameSchema).and(type('unknown').describe('The name of the container recipe.')),
  'description?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The description of the container recipe.'),
  ),
  semanticVersion: type(VersionNumberSchema).and(
    type('unknown').describe(
      '<p>The semantic version of the container recipe. This version follows the semantic version syntax.</p> <note> <p>The semantic version has four nodes: &lt;major&gt;.&lt;minor&gt;.&lt;patch&gt;/&lt;build&gt;. You can assign values for the first three, and can filter on all of them.</p> <p> <b>Assignment:</b> For the first three nodes you can assign any positive integer value, including zero, with an upper limit of 2^30-1, or 1073741823 for each node. Image Builder automatically assigns the build number to the fourth node.</p> <p> <b>Patterns:</b> You can use any numeric pattern that adheres to the assignment requirements for the nodes that you can assign. For example, you might choose a software version pattern, such as 1.0.0, or a date, such as 2021.01.01.</p> </note>',
    ),
  ),
  components: type(ComponentConfigurationListSchema).and(
    type('unknown').describe(
      'Components for build and test that are included in the container recipe. Recipes require a minimum of one build component, and can have a maximum of 20 build and test components in any combination.',
    ),
  ),
  'instanceConfiguration?': type(InstanceConfigurationSchema).and(
    type('unknown').describe(
      'A group of options that can be used to configure an instance for building and testing container images.',
    ),
  ),
  'dockerfileTemplateData?': type(InlineDockerFileTemplateSchema).and(
    type('unknown').describe(
      'The Dockerfile template used to build your image as an inline data blob.',
    ),
  ),
  'dockerfileTemplateUri?': type(UriSchema).and(
    type('unknown').describe(
      'The Amazon S3 URI for the Dockerfile that will be used to build your container image.',
    ),
  ),
  'platformOverride?': type(PlatformSchema).and(
    type('unknown').describe(
      'Specifies the operating system platform when you use a custom base image.',
    ),
  ),
  'imageOsVersionOverride?': type(NonEmptyStringSchema).and(
    type('unknown').describe('Specifies the operating system version for the base image.'),
  ),
  parentImage: type(NonEmptyStringSchema).and(
    type('unknown').describe('The base image for the container recipe.'),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe('Tags that are attached to the container recipe.'),
  ),
  'workingDirectory?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The working directory for use during build and test workflows.'),
  ),
  targetRepository: type(TargetContainerRepositorySchema).and(
    type('unknown').describe('The destination repository for the container image.'),
  ),
  'kmsKeyId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('Identifies which KMS key is used to encrypt the container image.'),
  ),
  clientToken: type(ClientTokenSchema).and(
    type('unknown').describe('The client token used to make this request idempotent.'),
  ),
})

export type CreateContainerRecipeRequest = typeof CreateContainerRecipeRequestSchema.infer

export const CreateDistributionConfigurationRequestSchema = type({
  name: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the distribution configuration.'),
  ),
  'description?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The description of the distribution configuration.'),
  ),
  distributions: type(DistributionListSchema).and(
    type('unknown').describe('The distributions of the distribution configuration.'),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe('The tags of the distribution configuration.'),
  ),
  clientToken: type(ClientTokenSchema).and(
    type('unknown').describe('The idempotency token of the distribution configuration.'),
  ),
})

export type CreateDistributionConfigurationRequest =
  typeof CreateDistributionConfigurationRequestSchema.infer

export const CreateImagePipelineRequestSchema = type({
  name: type(ResourceNameSchema).and(type('unknown').describe('The name of the image pipeline.')),
  'description?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The description of the image pipeline.'),
  ),
  'imageRecipeArn?': type(ImageRecipeArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the image recipe that will be used to configure images created by this image pipeline.',
    ),
  ),
  'containerRecipeArn?': type(ContainerRecipeArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the container recipe that is used to configure images created by this container pipeline.',
    ),
  ),
  infrastructureConfigurationArn: type(InfrastructureConfigurationArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the infrastructure configuration that will be used to build images created by this image pipeline.',
    ),
  ),
  'distributionConfigurationArn?': type(DistributionConfigurationArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the distribution configuration that will be used to configure and distribute images created by this image pipeline.',
    ),
  ),
  'imageTestsConfiguration?': type(ImageTestsConfigurationSchema).and(
    type('unknown').describe('The image test configuration of the image pipeline.'),
  ),
  'enhancedImageMetadataEnabled?': type(NullableBooleanSchema).and(
    type('unknown').describe(
      'Collects additional information about the image being created, including the operating system (OS) version and package list. This information is used to enhance the overall experience of using EC2 Image Builder. Enabled by default.',
    ),
  ),
  'schedule?': type(ScheduleSchema).and(
    type('unknown').describe('The schedule of the image pipeline.'),
  ),
  'status?': type(PipelineStatusSchema).and(
    type('unknown').describe('The status of the image pipeline.'),
  ),
  'tags?': type(TagMapSchema).and(type('unknown').describe('The tags of the image pipeline.')),
  clientToken: type(ClientTokenSchema).and(
    type('unknown').describe('The idempotency token used to make this request idempotent.'),
  ),
  'imageScanningConfiguration?': type(ImageScanningConfigurationSchema).and(
    type('unknown').describe('Contains settings for vulnerability scans.'),
  ),
})

export type CreateImagePipelineRequest = typeof CreateImagePipelineRequestSchema.infer

export const CreateImageRecipeRequestSchema = type({
  name: type(ResourceNameSchema).and(type('unknown').describe('The name of the image recipe.')),
  'description?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The description of the image recipe.'),
  ),
  semanticVersion: type(VersionNumberSchema).and(
    type('unknown').describe(
      '<p>The semantic version of the image recipe. This version follows the semantic version syntax.</p> <note> <p>The semantic version has four nodes: &lt;major&gt;.&lt;minor&gt;.&lt;patch&gt;/&lt;build&gt;. You can assign values for the first three, and can filter on all of them.</p> <p> <b>Assignment:</b> For the first three nodes you can assign any positive integer value, including zero, with an upper limit of 2^30-1, or 1073741823 for each node. Image Builder automatically assigns the build number to the fourth node.</p> <p> <b>Patterns:</b> You can use any numeric pattern that adheres to the assignment requirements for the nodes that you can assign. For example, you might choose a software version pattern, such as 1.0.0, or a date, such as 2021.01.01.</p> </note>',
    ),
  ),
  components: type(ComponentConfigurationListSchema).and(
    type('unknown').describe('The components included in the image recipe.'),
  ),
  parentImage: type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The base image of the image recipe. The value of the string can be the ARN of the base image or an AMI ID. The format for the ARN follows this example: <code>arn:aws:imagebuilder:us-west-2:aws:image/windows-server-2016-english-full-base-x86/x.x.x</code>. You can provide the specific version that you want to use, or you can use a wildcard in all of the fields. If you enter an AMI ID for the string value, you must have access to the AMI, and the AMI must be in the same Region in which you are using Image Builder.',
    ),
  ),
  'blockDeviceMappings?': type(InstanceBlockDeviceMappingsSchema).and(
    type('unknown').describe('The block device mappings of the image recipe.'),
  ),
  'tags?': type(TagMapSchema).and(type('unknown').describe('The tags of the image recipe.')),
  'workingDirectory?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The working directory used during build and test workflows.'),
  ),
  'additionalInstanceConfiguration?': type(AdditionalInstanceConfigurationSchema).and(
    type('unknown').describe(
      'Specify additional settings and launch scripts for your build instances.',
    ),
  ),
  clientToken: type(ClientTokenSchema).and(
    type('unknown').describe('The idempotency token used to make this request idempotent.'),
  ),
})

export type CreateImageRecipeRequest = typeof CreateImageRecipeRequestSchema.infer

export const CreateImageRequestSchema = type({
  'imageRecipeArn?': type(ImageRecipeArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the image recipe that defines how images are configured, tested, and assessed.',
    ),
  ),
  'containerRecipeArn?': type(ContainerRecipeArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the container recipe that defines how images are configured and tested.',
    ),
  ),
  'distributionConfigurationArn?': type(DistributionConfigurationArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the distribution configuration that defines and configures the outputs of your pipeline.',
    ),
  ),
  infrastructureConfigurationArn: type(InfrastructureConfigurationArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the infrastructure configuration that defines the environment in which your image will be built and tested.',
    ),
  ),
  'imageTestsConfiguration?': type(ImageTestsConfigurationSchema).and(
    type('unknown').describe('The image tests configuration of the image.'),
  ),
  'enhancedImageMetadataEnabled?': type(NullableBooleanSchema).and(
    type('unknown').describe(
      'Collects additional information about the image being created, including the operating system (OS) version and package list. This information is used to enhance the overall experience of using EC2 Image Builder. Enabled by default.',
    ),
  ),
  'tags?': type(TagMapSchema).and(type('unknown').describe('The tags of the image.')),
  clientToken: type(ClientTokenSchema).and(
    type('unknown').describe('The idempotency token used to make this request idempotent.'),
  ),
  'imageScanningConfiguration?': type(ImageScanningConfigurationSchema).and(
    type('unknown').describe('Contains settings for vulnerability scans.'),
  ),
})

export type CreateImageRequest = typeof CreateImageRequestSchema.infer

export const SnsTopicArnSchema = type('string').and(
  /^arn:aws[^:]*:sns:[^:]+:[0-9]{12}:[a-zA-Z0-9-_]{1,256}$/,
)

export type SnsTopicArn = typeof SnsTopicArnSchema.infer

export const CreateInfrastructureConfigurationRequestSchema = type({
  name: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the infrastructure configuration.'),
  ),
  'description?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The description of the infrastructure configuration.'),
  ),
  'instanceTypes?': type(InstanceTypeListSchema).and(
    type('unknown').describe(
      'The instance types of the infrastructure configuration. You can specify one or more instance types to use for this build. The service will pick one of these instance types based on availability.',
    ),
  ),
  instanceProfileName: type(InstanceProfileNameTypeSchema).and(
    type('unknown').describe(
      'The instance profile to associate with the instance used to customize your Amazon EC2 AMI.',
    ),
  ),
  'securityGroupIds?': type(SecurityGroupIdsSchema).and(
    type('unknown').describe(
      'The security group IDs to associate with the instance used to customize your Amazon EC2 AMI.',
    ),
  ),
  'subnetId?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The subnet ID in which to place the instance used to customize your Amazon EC2 AMI.',
    ),
  ),
  'logging?': type(LoggingSchema).and(
    type('unknown').describe('The logging configuration of the infrastructure configuration.'),
  ),
  'keyPair?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The key pair of the infrastructure configuration. You can use this to log on to and debug the instance used to create your image.',
    ),
  ),
  'terminateInstanceOnFailure?': type(NullableBooleanSchema).and(
    type('unknown').describe(
      'The terminate instance on failure setting of the infrastructure configuration. Set to false if you want Image Builder to retain the instance used to configure your AMI if the build or test phase of your workflow fails.',
    ),
  ),
  'snsTopicArn?': type(SnsTopicArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) for the SNS topic to which we send image build event notifications.</p> <note> <p>EC2 Image Builder is unable to send notifications to SNS topics that are encrypted using keys from other accounts. The key that is used to encrypt the SNS topic must reside in the account that the Image Builder service runs under.</p> </note>',
    ),
  ),
  'resourceTags?': type(ResourceTagMapSchema).and(
    type('unknown').describe('The tags attached to the resource created by Image Builder.'),
  ),
  'instanceMetadataOptions?': type(InstanceMetadataOptionsSchema).and(
    type('unknown').describe(
      'The instance metadata options that you can set for the HTTP requests that pipeline builds use to launch EC2 build and test instances.',
    ),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe('The tags of the infrastructure configuration.'),
  ),
  clientToken: type(ClientTokenSchema).and(
    type('unknown').describe('The idempotency token used to make this request idempotent.'),
  ),
})

export type CreateInfrastructureConfigurationRequest =
  typeof CreateInfrastructureConfigurationRequestSchema.infer

export const DeleteComponentRequestSchema = type({})

export type DeleteComponentRequest = typeof DeleteComponentRequestSchema.infer

export const DeleteContainerRecipeRequestSchema = type({})

export type DeleteContainerRecipeRequest = typeof DeleteContainerRecipeRequestSchema.infer

export const DeleteDistributionConfigurationRequestSchema = type({})

export type DeleteDistributionConfigurationRequest =
  typeof DeleteDistributionConfigurationRequestSchema.infer

export const DeleteImagePipelineRequestSchema = type({})

export type DeleteImagePipelineRequest = typeof DeleteImagePipelineRequestSchema.infer

export const DeleteImageRecipeRequestSchema = type({})

export type DeleteImageRecipeRequest = typeof DeleteImageRecipeRequestSchema.infer

export const DeleteImageRequestSchema = type({})

export type DeleteImageRequest = typeof DeleteImageRequestSchema.infer

export const DeleteInfrastructureConfigurationRequestSchema = type({})

export type DeleteInfrastructureConfigurationRequest =
  typeof DeleteInfrastructureConfigurationRequestSchema.infer

export const FilterListSchema = type(type(FilterSchema).array()).and(type('1 <= unknown[] <= 10'))

export type FilterList = typeof FilterListSchema.infer

export const GetComponentPolicyRequestSchema = type({})

export type GetComponentPolicyRequest = typeof GetComponentPolicyRequestSchema.infer

export const GetComponentRequestSchema = type({})

export type GetComponentRequest = typeof GetComponentRequestSchema.infer

export const GetContainerRecipePolicyRequestSchema = type({})

export type GetContainerRecipePolicyRequest = typeof GetContainerRecipePolicyRequestSchema.infer

export const GetContainerRecipeRequestSchema = type({})

export type GetContainerRecipeRequest = typeof GetContainerRecipeRequestSchema.infer

export const GetDistributionConfigurationRequestSchema = type({})

export type GetDistributionConfigurationRequest =
  typeof GetDistributionConfigurationRequestSchema.infer

export const GetImagePipelineRequestSchema = type({})

export type GetImagePipelineRequest = typeof GetImagePipelineRequestSchema.infer

export const GetImagePolicyRequestSchema = type({})

export type GetImagePolicyRequest = typeof GetImagePolicyRequestSchema.infer

export const GetImageRecipePolicyRequestSchema = type({})

export type GetImageRecipePolicyRequest = typeof GetImageRecipePolicyRequestSchema.infer

export const GetImageRecipeRequestSchema = type({})

export type GetImageRecipeRequest = typeof GetImageRecipeRequestSchema.infer

export const ImageVersionArnOrBuildVersionArnSchema = type('string').and(
  /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image\/[a-z0-9-_]+\/(?:(?:([0-9]+|x)\.([0-9]+|x)\.([0-9]+|x))|(?:[0-9]+\.[0-9]+\.[0-9]+\/[0-9]+))$/,
)

export type ImageVersionArnOrBuildVersionArn = typeof ImageVersionArnOrBuildVersionArnSchema.infer

export const GetImageRequestSchema = type({})

export type GetImageRequest = typeof GetImageRequestSchema.infer

export const GetInfrastructureConfigurationRequestSchema = type({}).describe(
  'GetInfrastructureConfiguration request object.',
)

export type GetInfrastructureConfigurationRequest =
  typeof GetInfrastructureConfigurationRequestSchema.infer

export const GetWorkflowExecutionRequestSchema = type({})

export type GetWorkflowExecutionRequest = typeof GetWorkflowExecutionRequestSchema.infer

export const GetWorkflowStepExecutionRequestSchema = type({})

export type GetWorkflowStepExecutionRequest = typeof GetWorkflowStepExecutionRequestSchema.infer

export const ImageScanFindingsFilterListSchema = type(
  type(ImageScanFindingsFilterSchema).array(),
).and(type('unknown[] == 1'))

export type ImageScanFindingsFilterList = typeof ImageScanFindingsFilterListSchema.infer

export const ImageVersionArnSchema = type('string').and(
  /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+$/,
)

export type ImageVersionArn = typeof ImageVersionArnSchema.infer

export const ImportComponentRequestSchema = type({
  name: type(ResourceNameSchema).and(type('unknown').describe('The name of the component.')),
  semanticVersion: type(VersionNumberSchema).and(
    type('unknown').describe(
      '<p>The semantic version of the component. This version follows the semantic version syntax.</p> <note> <p>The semantic version has four nodes: &lt;major&gt;.&lt;minor&gt;.&lt;patch&gt;/&lt;build&gt;. You can assign values for the first three, and can filter on all of them.</p> <p> <b>Filtering:</b> With semantic versioning, you have the flexibility to use wildcards (x) to specify the most recent versions or nodes when selecting the base image or components for your recipe. When you use a wildcard in any node, all nodes to the right of the first wildcard must also be wildcards.</p> </note>',
    ),
  ),
  'description?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The description of the component. Describes the contents of the component.',
    ),
  ),
  'changeDescription?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The change description of the component. This description indicates the change that has been made in this version, or what makes this version different from other versions of this component.',
    ),
  ),
  type: type(ComponentTypeSchema).and(
    type('unknown').describe(
      'The type of the component denotes whether the component is used to build the image, or only to test it.',
    ),
  ),
  format: type(ComponentFormatSchema).and(
    type('unknown').describe('The format of the resource that you want to import as a component.'),
  ),
  platform: type(PlatformSchema).and(type('unknown').describe('The platform of the component.')),
  'data?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The data of the component. Used to specify the data inline. Either <code>data</code> or <code>uri</code> can be used to specify the data within the component.',
    ),
  ),
  'uri?': type(UriSchema).and(
    type('unknown').describe(
      'The uri of the component. Must be an Amazon S3 URL and the requester must have permission to access the Amazon S3 bucket. If you use Amazon S3, you can specify component content up to your service quota. Either <code>data</code> or <code>uri</code> can be used to specify the data within the component.',
    ),
  ),
  'kmsKeyId?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The ID of the KMS key that should be used to encrypt this component.',
    ),
  ),
  'tags?': type(TagMapSchema).and(type('unknown').describe('The tags of the component.')),
  clientToken: type(ClientTokenSchema).and(
    type('unknown').describe('The idempotency token of the component.'),
  ),
})

export type ImportComponentRequest = typeof ImportComponentRequestSchema.infer

export const ImportVmImageRequestSchema = type({
  name: type(NonEmptyStringSchema).and(
    type('unknown').describe('The name of the base image that is created by the import process.'),
  ),
  semanticVersion: type(VersionNumberSchema).and(
    type('unknown').describe(
      '<p>The semantic version to attach to the base image that was created during the import process. This version follows the semantic version syntax.</p> <note> <p>The semantic version has four nodes: &lt;major&gt;.&lt;minor&gt;.&lt;patch&gt;/&lt;build&gt;. You can assign values for the first three, and can filter on all of them.</p> <p> <b>Assignment:</b> For the first three nodes you can assign any positive integer value, including zero, with an upper limit of 2^30-1, or 1073741823 for each node. Image Builder automatically assigns the build number to the fourth node.</p> <p> <b>Patterns:</b> You can use any numeric pattern that adheres to the assignment requirements for the nodes that you can assign. For example, you might choose a software version pattern, such as 1.0.0, or a date, such as 2021.01.01.</p> </note>',
    ),
  ),
  'description?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The description for the base image that is created by the import process.',
    ),
  ),
  platform: type(PlatformSchema).and(
    type('unknown').describe('The operating system platform for the imported VM.'),
  ),
  'osVersion?': type(OsVersionSchema).and(
    type('unknown').describe('The operating system version for the imported VM.'),
  ),
  vmImportTaskId: type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The <code>importTaskId</code> (API) or <code>ImportTaskId</code> (CLI) from the Amazon EC2 VM import process. Image Builder retrieves information from the import process to pull in the AMI that is created from the VM source as the base image for your recipe.',
    ),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe('Tags that are attached to the import resources.'),
  ),
  clientToken: type(ClientTokenSchema).and(
    type('unknown').describe(
      'Unique, case-sensitive identifier you provide to ensure idempotency of the request. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/Run_Instance_Idempotency.html">Ensuring idempotency</a> in the <i>Amazon EC2 API Reference</i>.',
    ),
  ),
})

export type ImportVmImageRequest = typeof ImportVmImageRequestSchema.infer

export const RestrictedIntegerSchema = type('number.integer >= 1 & number.integer <= 25')

export type RestrictedInteger = typeof RestrictedIntegerSchema.infer

export const ListComponentBuildVersionsRequestSchema = type({
  componentVersionArn: type(ComponentVersionArnSchema).and(
    type('unknown').describe(
      'The component version Amazon Resource Name (ARN) whose versions you want to list.',
    ),
  ),
  'maxResults?': type(RestrictedIntegerSchema).and(
    type('unknown').describe('The maximum items to return in a request.'),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
    ),
  ),
})

export type ListComponentBuildVersionsRequest = typeof ListComponentBuildVersionsRequestSchema.infer

export const OwnershipSchema = type("'Self' | 'Shared' | 'Amazon' | 'ThirdParty'")

export type Ownership = typeof OwnershipSchema.infer

export const ListComponentsRequestSchema = type({
  'owner?': type(OwnershipSchema).and(
    type('unknown').describe(
      'Filters results based on the type of owner for the component. By default, this request returns a list of components that your account owns. To see results for other types of owners, you can specify components that Amazon manages, third party components, or components that other accounts have shared with you.',
    ),
  ),
  'filters?': type(FilterListSchema).and(
    type('unknown').describe(
      '<p>Use the following filters to streamline results:</p> <ul> <li> <p> <code>description</code> </p> </li> <li> <p> <code>name</code> </p> </li> <li> <p> <code>platform</code> </p> </li> <li> <p> <code>supportedOsVersion</code> </p> </li> <li> <p> <code>type</code> </p> </li> <li> <p> <code>version</code> </p> </li> </ul>',
    ),
  ),
  'byName?': type(BooleanSchema).and(
    type('unknown').describe('Returns the list of components for the specified name.'),
  ),
  'maxResults?': type(RestrictedIntegerSchema).and(
    type('unknown').describe('The maximum items to return in a request.'),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
    ),
  ),
})

export type ListComponentsRequest = typeof ListComponentsRequestSchema.infer

export const ListContainerRecipesRequestSchema = type({
  'owner?': type(OwnershipSchema).and(
    type('unknown').describe(
      'Returns container recipes belonging to the specified owner, that have been shared with you. You can omit this field to return container recipes belonging to your account.',
    ),
  ),
  'filters?': type(FilterListSchema).and(
    type('unknown').describe(
      '<p>Use the following filters to streamline results:</p> <ul> <li> <p> <code>containerType</code> </p> </li> <li> <p> <code>name</code> </p> </li> <li> <p> <code>parentImage</code> </p> </li> <li> <p> <code>platform</code> </p> </li> </ul>',
    ),
  ),
  'maxResults?': type(RestrictedIntegerSchema).and(
    type('unknown').describe('The maximum items to return in a request.'),
  ),
  'nextToken?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
    ),
  ),
})

export type ListContainerRecipesRequest = typeof ListContainerRecipesRequestSchema.infer

export const ListDistributionConfigurationsRequestSchema = type({
  'filters?': type(FilterListSchema).and(
    type('unknown').describe('You can filter on <code>name</code> to streamline results.'),
  ),
  'maxResults?': type(RestrictedIntegerSchema).and(
    type('unknown').describe('The maximum items to return in a request.'),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
    ),
  ),
})

export type ListDistributionConfigurationsRequest =
  typeof ListDistributionConfigurationsRequestSchema.infer

export const ListImageBuildVersionsRequestSchema = type({
  imageVersionArn: type(ImageVersionArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the image whose build versions you want to retrieve.',
    ),
  ),
  'filters?': type(FilterListSchema).and(
    type('unknown').describe(
      '<p>Use the following filters to streamline results:</p> <ul> <li> <p> <code>name</code> </p> </li> <li> <p> <code>osVersion</code> </p> </li> <li> <p> <code>platform</code> </p> </li> <li> <p> <code>type</code> </p> </li> <li> <p> <code>version</code> </p> </li> </ul>',
    ),
  ),
  'maxResults?': type(RestrictedIntegerSchema).and(
    type('unknown').describe('The maximum items to return in a request.'),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
    ),
  ),
})

export type ListImageBuildVersionsRequest = typeof ListImageBuildVersionsRequestSchema.infer

export const ListImagePackagesRequestSchema = type({
  imageBuildVersionArn: type(ImageBuildVersionArnSchema).and(
    type('unknown').describe(
      'Filter results for the ListImagePackages request by the Image Build Version ARN',
    ),
  ),
  'maxResults?': type(RestrictedIntegerSchema).and(
    type('unknown').describe('The maximum items to return in a request.'),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
    ),
  ),
})

export type ListImagePackagesRequest = typeof ListImagePackagesRequestSchema.infer

export const ListImagePipelineImagesRequestSchema = type({
  imagePipelineArn: type(ImagePipelineArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the image pipeline whose images you want to view.',
    ),
  ),
  'filters?': type(FilterListSchema).and(
    type('unknown').describe(
      '<p>Use the following filters to streamline results:</p> <ul> <li> <p> <code>name</code> </p> </li> <li> <p> <code>version</code> </p> </li> </ul>',
    ),
  ),
  'maxResults?': type(RestrictedIntegerSchema).and(
    type('unknown').describe('The maximum items to return in a request.'),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
    ),
  ),
})

export type ListImagePipelineImagesRequest = typeof ListImagePipelineImagesRequestSchema.infer

export const ListImagePipelinesRequestSchema = type({
  'filters?': type(FilterListSchema).and(
    type('unknown').describe(
      '<p>Use the following filters to streamline results:</p> <ul> <li> <p> <code>description</code> </p> </li> <li> <p> <code>distributionConfigurationArn</code> </p> </li> <li> <p> <code>imageRecipeArn</code> </p> </li> <li> <p> <code>infrastructureConfigurationArn</code> </p> </li> <li> <p> <code>name</code> </p> </li> <li> <p> <code>status</code> </p> </li> </ul>',
    ),
  ),
  'maxResults?': type(RestrictedIntegerSchema).and(
    type('unknown').describe('The maximum items to return in a request.'),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
    ),
  ),
})

export type ListImagePipelinesRequest = typeof ListImagePipelinesRequestSchema.infer

export const ListImageRecipesRequestSchema = type({
  'owner?': type(OwnershipSchema).and(
    type('unknown').describe(
      'The owner defines which image recipes you want to list. By default, this request will only show image recipes owned by your account. You can use this field to specify if you want to view image recipes owned by yourself, by Amazon, or those image recipes that have been shared with you by other customers.',
    ),
  ),
  'filters?': type(FilterListSchema).and(
    type('unknown').describe(
      '<p>Use the following filters to streamline results:</p> <ul> <li> <p> <code>name</code> </p> </li> <li> <p> <code>parentImage</code> </p> </li> <li> <p> <code>platform</code> </p> </li> </ul>',
    ),
  ),
  'maxResults?': type(RestrictedIntegerSchema).and(
    type('unknown').describe('The maximum items to return in a request.'),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
    ),
  ),
})

export type ListImageRecipesRequest = typeof ListImageRecipesRequestSchema.infer

export const ListImageScanFindingAggregationsRequestSchema = type({
  'filter?': FilterSchema,
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
    ),
  ),
})

export type ListImageScanFindingAggregationsRequest =
  typeof ListImageScanFindingAggregationsRequestSchema.infer

export const ListImageScanFindingsRequestSchema = type({
  'filters?': type(ImageScanFindingsFilterListSchema).and(
    type('unknown').describe(
      "<p>An array of name value pairs that you can use to filter your results. You can use the following filters to streamline results:</p> <ul> <li> <p> <code>imageBuildVersionArn</code> </p> </li> <li> <p> <code>imagePipelineArn</code> </p> </li> <li> <p> <code>vulnerabilityId</code> </p> </li> <li> <p> <code>severity</code> </p> </li> </ul> <p>If you don't request a filter, then all findings in your account are listed.</p>",
    ),
  ),
  'maxResults?': type(RestrictedIntegerSchema).and(
    type('unknown').describe('The maximum items to return in a request.'),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
    ),
  ),
})

export type ListImageScanFindingsRequest = typeof ListImageScanFindingsRequestSchema.infer

export const ListImagesRequestSchema = type({
  'owner?': type(OwnershipSchema).and(
    type('unknown').describe(
      'The owner defines which images you want to list. By default, this request will only show images owned by your account. You can use this field to specify if you want to view images owned by yourself, by Amazon, or those images that have been shared with you by other customers.',
    ),
  ),
  'filters?': type(FilterListSchema).and(
    type('unknown').describe(
      '<p>Use the following filters to streamline results:</p> <ul> <li> <p> <code>name</code> </p> </li> <li> <p> <code>osVersion</code> </p> </li> <li> <p> <code>platform</code> </p> </li> <li> <p> <code>type</code> </p> </li> <li> <p> <code>version</code> </p> </li> </ul>',
    ),
  ),
  'byName?': type(BooleanSchema).and(
    type('unknown').describe('Requests a list of images with a specific recipe name.'),
  ),
  'maxResults?': type(RestrictedIntegerSchema).and(
    type('unknown').describe('The maximum items to return in a request.'),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
    ),
  ),
  'includeDeprecated?': type(NullableBooleanSchema).and(
    type('unknown').describe('Includes deprecated images in the response list.'),
  ),
})

export type ListImagesRequest = typeof ListImagesRequestSchema.infer

export const ListInfrastructureConfigurationsRequestSchema = type({
  'filters?': type(FilterListSchema).and(
    type('unknown').describe('You can filter on <code>name</code> to streamline results.'),
  ),
  'maxResults?': type(RestrictedIntegerSchema).and(
    type('unknown').describe('The maximum items to return in a request.'),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
    ),
  ),
})

export type ListInfrastructureConfigurationsRequest =
  typeof ListInfrastructureConfigurationsRequestSchema.infer

export const ListTagsForResourceRequestSchema = type({})

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const ListWorkflowExecutionsRequestSchema = type({
  'maxResults?': type(RestrictedIntegerSchema).and(
    type('unknown').describe('The maximum items to return in a request.'),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
    ),
  ),
  imageBuildVersionArn: type(ImageBuildVersionArnSchema).and(
    type('unknown').describe(
      'List all workflow runtime instances for the specified image build version resource ARN.',
    ),
  ),
})

export type ListWorkflowExecutionsRequest = typeof ListWorkflowExecutionsRequestSchema.infer

export const ListWorkflowStepExecutionsRequestSchema = type({
  'maxResults?': type(RestrictedIntegerSchema).and(
    type('unknown').describe('The maximum items to return in a request.'),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
    ),
  ),
  workflowExecutionId: type(WorkflowExecutionIdSchema).and(
    type('unknown').describe(
      'The unique identifier that Image Builder assigned to keep track of runtime details when it ran the workflow.',
    ),
  ),
})

export type ListWorkflowStepExecutionsRequest = typeof ListWorkflowStepExecutionsRequestSchema.infer

export const PutComponentPolicyRequestSchema = type({
  componentArn: type(ComponentBuildVersionArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the component that this policy should be applied to.',
    ),
  ),
  policy: type(ResourcePolicyDocumentSchema).and(type('unknown').describe('The policy to apply.')),
})

export type PutComponentPolicyRequest = typeof PutComponentPolicyRequestSchema.infer

export const PutContainerRecipePolicyRequestSchema = type({
  containerRecipeArn: type(ContainerRecipeArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the container recipe that this policy should be applied to.',
    ),
  ),
  policy: type(ResourcePolicyDocumentSchema).and(
    type('unknown').describe('The policy to apply to the container recipe.'),
  ),
})

export type PutContainerRecipePolicyRequest = typeof PutContainerRecipePolicyRequestSchema.infer

export const PutImagePolicyRequestSchema = type({
  imageArn: type(ImageBuildVersionArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the image that this policy should be applied to.',
    ),
  ),
  policy: type(ResourcePolicyDocumentSchema).and(type('unknown').describe('The policy to apply.')),
})

export type PutImagePolicyRequest = typeof PutImagePolicyRequestSchema.infer

export const PutImageRecipePolicyRequestSchema = type({
  imageRecipeArn: type(ImageRecipeArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the image recipe that this policy should be applied to.',
    ),
  ),
  policy: type(ResourcePolicyDocumentSchema).and(type('unknown').describe('The policy to apply.')),
})

export type PutImageRecipePolicyRequest = typeof PutImageRecipePolicyRequestSchema.infer

export const StartImagePipelineExecutionRequestSchema = type({
  imagePipelineArn: type(ImagePipelineArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the image pipeline that you want to manually invoke.',
    ),
  ),
  clientToken: type(ClientTokenSchema).and(
    type('unknown').describe('The idempotency token used to make this request idempotent.'),
  ),
})

export type StartImagePipelineExecutionRequest =
  typeof StartImagePipelineExecutionRequestSchema.infer

export const TagKeyListSchema = type(type(TagKeySchema).array()).and(type('1 <= unknown[] <= 50'))

export type TagKeyList = typeof TagKeyListSchema.infer

export const TagResourceRequestSchema = type({
  tags: type(TagMapSchema).and(type('unknown').describe('The tags to apply to the resource.')),
})

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const UntagResourceRequestSchema = type({})

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const UpdateDistributionConfigurationRequestSchema = type({
  distributionConfigurationArn: type(DistributionConfigurationArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the distribution configuration that you want to update.',
    ),
  ),
  'description?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The description of the distribution configuration.'),
  ),
  distributions: type(DistributionListSchema).and(
    type('unknown').describe('The distributions of the distribution configuration.'),
  ),
  clientToken: type(ClientTokenSchema).and(
    type('unknown').describe('The idempotency token of the distribution configuration.'),
  ),
})

export type UpdateDistributionConfigurationRequest =
  typeof UpdateDistributionConfigurationRequestSchema.infer

export const UpdateImagePipelineRequestSchema = type({
  imagePipelineArn: type(ImagePipelineArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the image pipeline that you want to update.',
    ),
  ),
  'description?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The description of the image pipeline.'),
  ),
  'imageRecipeArn?': type(ImageRecipeArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the image recipe that will be used to configure images updated by this image pipeline.',
    ),
  ),
  'containerRecipeArn?': type(ContainerRecipeArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the container pipeline to update.'),
  ),
  infrastructureConfigurationArn: type(InfrastructureConfigurationArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the infrastructure configuration that Image Builder uses to build images that this image pipeline has updated.',
    ),
  ),
  'distributionConfigurationArn?': type(DistributionConfigurationArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the distribution configuration that Image Builder uses to configure and distribute images that this image pipeline has updated.',
    ),
  ),
  'imageTestsConfiguration?': type(ImageTestsConfigurationSchema).and(
    type('unknown').describe('The image test configuration of the image pipeline.'),
  ),
  'enhancedImageMetadataEnabled?': type(NullableBooleanSchema).and(
    type('unknown').describe(
      'Collects additional information about the image being created, including the operating system (OS) version and package list. This information is used to enhance the overall experience of using EC2 Image Builder. Enabled by default.',
    ),
  ),
  'schedule?': type(ScheduleSchema).and(
    type('unknown').describe('The schedule of the image pipeline.'),
  ),
  'status?': type(PipelineStatusSchema).and(
    type('unknown').describe('The status of the image pipeline.'),
  ),
  clientToken: type(ClientTokenSchema).and(
    type('unknown').describe('The idempotency token used to make this request idempotent.'),
  ),
  'imageScanningConfiguration?': type(ImageScanningConfigurationSchema).and(
    type('unknown').describe('Contains settings for vulnerability scans.'),
  ),
})

export type UpdateImagePipelineRequest = typeof UpdateImagePipelineRequestSchema.infer

export const UpdateInfrastructureConfigurationRequestSchema = type({
  infrastructureConfigurationArn: type(InfrastructureConfigurationArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the infrastructure configuration that you want to update.',
    ),
  ),
  'description?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The description of the infrastructure configuration.'),
  ),
  'instanceTypes?': type(InstanceTypeListSchema).and(
    type('unknown').describe(
      'The instance types of the infrastructure configuration. You can specify one or more instance types to use for this build. The service will pick one of these instance types based on availability.',
    ),
  ),
  instanceProfileName: type(InstanceProfileNameTypeSchema).and(
    type('unknown').describe(
      'The instance profile to associate with the instance used to customize your Amazon EC2 AMI.',
    ),
  ),
  'securityGroupIds?': type(SecurityGroupIdsSchema).and(
    type('unknown').describe(
      'The security group IDs to associate with the instance used to customize your Amazon EC2 AMI.',
    ),
  ),
  'subnetId?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The subnet ID to place the instance used to customize your Amazon EC2 AMI in.',
    ),
  ),
  'logging?': type(LoggingSchema).and(
    type('unknown').describe('The logging configuration of the infrastructure configuration.'),
  ),
  'keyPair?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The key pair of the infrastructure configuration. You can use this to log on to and debug the instance used to create your image.',
    ),
  ),
  'terminateInstanceOnFailure?': type(NullableBooleanSchema).and(
    type('unknown').describe(
      'The terminate instance on failure setting of the infrastructure configuration. Set to false if you want Image Builder to retain the instance used to configure your AMI if the build or test phase of your workflow fails.',
    ),
  ),
  'snsTopicArn?': type(SnsTopicArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) for the SNS topic to which we send image build event notifications.</p> <note> <p>EC2 Image Builder is unable to send notifications to SNS topics that are encrypted using keys from other accounts. The key that is used to encrypt the SNS topic must reside in the account that the Image Builder service runs under.</p> </note>',
    ),
  ),
  clientToken: type(ClientTokenSchema).and(
    type('unknown').describe('The idempotency token used to make this request idempotent.'),
  ),
  'resourceTags?': type(ResourceTagMapSchema).and(
    type('unknown').describe('The tags attached to the resource created by Image Builder.'),
  ),
  'instanceMetadataOptions?': type(InstanceMetadataOptionsSchema).and(
    type('unknown').describe(
      '<p>The instance metadata options that you can set for the HTTP requests that pipeline builds use to launch EC2 build and test instances. For more information about instance metadata options, see one of the following links:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/configuring-instance-metadata-options.html">Configure the instance metadata options</a> in the <i> <i>Amazon EC2 User Guide</i> </i> for Linux instances.</p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/configuring-instance-metadata-options.html">Configure the instance metadata options</a> in the <i> <i>Amazon EC2 Windows Guide</i> </i> for Windows instances.</p> </li> </ul>',
    ),
  ),
})

export type UpdateInfrastructureConfigurationRequest =
  typeof UpdateInfrastructureConfigurationRequestSchema.infer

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

export const putCancelImageCreationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      imageBuildVersionArn: type('string')
        .and(
          /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+\/[0-9]+$/,
        )
        .describe(
          'The Amazon Resource Name (ARN) of the image that you want to cancel creation for.',
        ),
      clientToken: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
        .describe(
          'Unique, case-sensitive identifier you provide to ensure idempotency of the request. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/Run_Instance_Idempotency.html">Ensuring idempotency</a> in the <i>Amazon EC2 API Reference</i>.',
        ),
    })['~standard'],
  },
  response: { '~standard': CancelImageCreationResponseSchema['~standard'] },
})

export const putCreateComponentHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      name: type('string')
        .and(/^[-_A-Za-z-0-9][-_A-Za-z0-9 ]{1,126}[-_A-Za-z-0-9]$/)
        .describe('The name of the component.'),
      semanticVersion: type('string')
        .and(/^[0-9]+\.[0-9]+\.[0-9]+$/)
        .describe(
          '<p>The semantic version of the component. This version follows the semantic version syntax.</p> <note> <p>The semantic version has four nodes: &lt;major&gt;.&lt;minor&gt;.&lt;patch&gt;/&lt;build&gt;. You can assign values for the first three, and can filter on all of them.</p> <p> <b>Assignment:</b> For the first three nodes you can assign any positive integer value, including zero, with an upper limit of 2^30-1, or 1073741823 for each node. Image Builder automatically assigns the build number to the fourth node.</p> <p> <b>Patterns:</b> You can use any numeric pattern that adheres to the assignment requirements for the nodes that you can assign. For example, you might choose a software version pattern, such as 1.0.0, or a date, such as 2021.01.01.</p> </note>',
        ),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe('Describes the contents of the component.'),
      'changeDescription?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe(
          'The change description of the component. Describes what change has been made in this version, or what makes this version different from other versions of this component.',
        ),
      platform: type("'Windows' | 'Linux'").describe(
        'The operating system platform of the component.',
      ),
      'supportedOsVersions?': type(type(OsVersionSchema).array())
        .and(type('1 <= unknown[] <= 25'))
        .describe(
          'The operating system (OS) version supported by the component. If the OS information is available, a prefix match is performed against the base image OS version during image recipe creation.',
        ),
      'data?': type('string')
        .and(/[^\x00]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 16000 || ctx.mustBe('at most 16000 characters'))
        .describe(
          'Component <code>data</code> contains inline YAML document content for the component. Alternatively, you can specify the <code>uri</code> of a YAML document file stored in Amazon S3. However, you cannot specify both properties.',
        ),
      'uri?': type('string').describe(
        '<p>The <code>uri</code> of a YAML component document file. This must be an S3 URL (<code>s3://bucket/key</code>), and the requester must have permission to access the S3 bucket it points to. If you use Amazon S3, you can specify component content up to your service quota.</p> <p>Alternatively, you can specify the YAML document inline, using the component <code>data</code> property. You cannot specify both properties.</p>',
      ),
      'kmsKeyId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe('The ID of the KMS key that is used to encrypt this component.'),
      'tags?': type({ '[string]': TagValueSchema }).describe(
        'The tags that apply to the component.',
      ),
      clientToken: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
        .describe('The idempotency token of the component.'),
    })['~standard'],
  },
  response: { '~standard': CreateComponentResponseSchema['~standard'] },
})

export const putCreateContainerRecipeHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      containerType: type("'DOCKER'").describe('The type of container to create.'),
      name: type('string')
        .and(/^[-_A-Za-z-0-9][-_A-Za-z0-9 ]{1,126}[-_A-Za-z-0-9]$/)
        .describe('The name of the container recipe.'),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe('The description of the container recipe.'),
      semanticVersion: type('string')
        .and(/^[0-9]+\.[0-9]+\.[0-9]+$/)
        .describe(
          '<p>The semantic version of the container recipe. This version follows the semantic version syntax.</p> <note> <p>The semantic version has four nodes: &lt;major&gt;.&lt;minor&gt;.&lt;patch&gt;/&lt;build&gt;. You can assign values for the first three, and can filter on all of them.</p> <p> <b>Assignment:</b> For the first three nodes you can assign any positive integer value, including zero, with an upper limit of 2^30-1, or 1073741823 for each node. Image Builder automatically assigns the build number to the fourth node.</p> <p> <b>Patterns:</b> You can use any numeric pattern that adheres to the assignment requirements for the nodes that you can assign. For example, you might choose a software version pattern, such as 1.0.0, or a date, such as 2021.01.01.</p> </note>',
        ),
      components: type(type(ComponentConfigurationSchema).array())
        .and(type('unknown[] >= 1'))
        .describe(
          'Components for build and test that are included in the container recipe. Recipes require a minimum of one build component, and can have a maximum of 20 build and test components in any combination.',
        ),
      'instanceConfiguration?': type({
        'image?': type(NonEmptyStringSchema).and(
          type('unknown').describe(
            'The AMI ID to use as the base image for a container build and test instance. If not specified, Image Builder will use the appropriate ECS-optimized AMI as a base image.',
          ),
        ),
        'blockDeviceMappings?': type(InstanceBlockDeviceMappingsSchema).and(
          type('unknown').describe(
            'Defines the block devices to attach for building an instance from this Image Builder AMI.',
          ),
        ),
      }).describe(
        'Defines a custom base AMI and block device mapping configurations of an instance used for building and testing container images.',
      ),
      'dockerfileTemplateData?': type('string')
        .and(/[^\x00]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 16000 || ctx.mustBe('at most 16000 characters'))
        .describe('The Dockerfile template used to build your image as an inline data blob.'),
      'dockerfileTemplateUri?': type('string').describe(
        'The Amazon S3 URI for the Dockerfile that will be used to build your container image.',
      ),
      'platformOverride?': type("'Windows' | 'Linux'").describe(
        'Specifies the operating system platform when you use a custom base image.',
      ),
      'imageOsVersionOverride?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe('Specifies the operating system version for the base image.'),
      parentImage: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe('The base image for the container recipe.'),
      'tags?': type({ '[string]': TagValueSchema }).describe(
        'Tags that are attached to the container recipe.',
      ),
      'workingDirectory?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe('The working directory for use during build and test workflows.'),
      targetRepository: type({
        'service?': type(ContainerRepositoryServiceSchema).and(
          type('unknown').describe('Specifies the service in which this image was registered.'),
        ),
        'repositoryName?': type(NonEmptyStringSchema).and(
          type('unknown').describe(
            'The name of the container repository where the output container image is stored. This name is prefixed by the repository location.',
          ),
        ),
      }).describe('The container repository where the output container image is stored.'),
      'kmsKeyId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe('Identifies which KMS key is used to encrypt the container image.'),
      clientToken: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
        .describe('The client token used to make this request idempotent.'),
    })['~standard'],
  },
  response: { '~standard': CreateContainerRecipeResponseSchema['~standard'] },
})

export const putCreateDistributionConfigurationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      name: type('string')
        .and(/^[-_A-Za-z-0-9][-_A-Za-z0-9 ]{1,126}[-_A-Za-z-0-9]$/)
        .describe('The name of the distribution configuration.'),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe('The description of the distribution configuration.'),
      distributions: type(DistributionSchema)
        .array()
        .describe('The distributions of the distribution configuration.'),
      'tags?': type({ '[string]': TagValueSchema }).describe(
        'The tags of the distribution configuration.',
      ),
      clientToken: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
        .describe('The idempotency token of the distribution configuration.'),
    })['~standard'],
  },
  response: { '~standard': CreateDistributionConfigurationResponseSchema['~standard'] },
})

export const putCreateImageHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'imageRecipeArn?': type('string')
        .and(
          /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image-recipe\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+$/,
        )
        .describe(
          'The Amazon Resource Name (ARN) of the image recipe that defines how images are configured, tested, and assessed.',
        ),
      'containerRecipeArn?': type('string')
        .and(
          /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):container-recipe\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+$/,
        )
        .describe(
          'The Amazon Resource Name (ARN) of the container recipe that defines how images are configured and tested.',
        ),
      'distributionConfigurationArn?': type('string')
        .and(
          /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):distribution-configuration\/[a-z0-9-_]+$/,
        )
        .describe(
          'The Amazon Resource Name (ARN) of the distribution configuration that defines and configures the outputs of your pipeline.',
        ),
      infrastructureConfigurationArn: type('string')
        .and(
          /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):infrastructure-configuration\/[a-z0-9-_]+$/,
        )
        .describe(
          'The Amazon Resource Name (ARN) of the infrastructure configuration that defines the environment in which your image will be built and tested.',
        ),
      'imageTestsConfiguration?': type({
        'imageTestsEnabled?': type(NullableBooleanSchema).and(
          type('unknown').describe(
            'Determines if tests should run after building the image. Image Builder defaults to enable tests to run following the image build, before image distribution.',
          ),
        ),
        'timeoutMinutes?': type(ImageTestsTimeoutMinutesSchema).and(
          type('unknown').describe(
            '<p>The maximum time in minutes that tests are permitted to run.</p> <note> <p>The timeoutMinutes attribute is not currently active. This value is ignored.</p> </note>',
          ),
        ),
      }).describe(
        'Configure image tests for your pipeline build. Tests run after building the image, to verify that the AMI or container image is valid before distributing it.',
      ),
      'enhancedImageMetadataEnabled?': type('boolean').describe(
        'Collects additional information about the image being created, including the operating system (OS) version and package list. This information is used to enhance the overall experience of using EC2 Image Builder. Enabled by default.',
      ),
      'tags?': type({ '[string]': TagValueSchema }).describe('The tags of the image.'),
      clientToken: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
        .describe('The idempotency token used to make this request idempotent.'),
      'imageScanningConfiguration?': type({
        'imageScanningEnabled?': type(NullableBooleanSchema).and(
          type('unknown').describe(
            'A setting that indicates whether Image Builder keeps a snapshot of the vulnerability scans that Amazon Inspector runs against the build instance when you create a new image.',
          ),
        ),
        'ecrConfiguration?': type(EcrConfigurationSchema).and(
          type('unknown').describe('Contains Amazon ECR settings for vulnerability scans.'),
        ),
      }).describe('Contains settings for Image Builder image resource and container image scans.'),
    })['~standard'],
  },
  response: { '~standard': CreateImageResponseSchema['~standard'] },
})

export const putCreateImagePipelineHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      name: type('string')
        .and(/^[-_A-Za-z-0-9][-_A-Za-z0-9 ]{1,126}[-_A-Za-z-0-9]$/)
        .describe('The name of the image pipeline.'),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe('The description of the image pipeline.'),
      'imageRecipeArn?': type('string')
        .and(
          /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image-recipe\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+$/,
        )
        .describe(
          'The Amazon Resource Name (ARN) of the image recipe that will be used to configure images created by this image pipeline.',
        ),
      'containerRecipeArn?': type('string')
        .and(
          /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):container-recipe\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+$/,
        )
        .describe(
          'The Amazon Resource Name (ARN) of the container recipe that is used to configure images created by this container pipeline.',
        ),
      infrastructureConfigurationArn: type('string')
        .and(
          /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):infrastructure-configuration\/[a-z0-9-_]+$/,
        )
        .describe(
          'The Amazon Resource Name (ARN) of the infrastructure configuration that will be used to build images created by this image pipeline.',
        ),
      'distributionConfigurationArn?': type('string')
        .and(
          /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):distribution-configuration\/[a-z0-9-_]+$/,
        )
        .describe(
          'The Amazon Resource Name (ARN) of the distribution configuration that will be used to configure and distribute images created by this image pipeline.',
        ),
      'imageTestsConfiguration?': type({
        'imageTestsEnabled?': type(NullableBooleanSchema).and(
          type('unknown').describe(
            'Determines if tests should run after building the image. Image Builder defaults to enable tests to run following the image build, before image distribution.',
          ),
        ),
        'timeoutMinutes?': type(ImageTestsTimeoutMinutesSchema).and(
          type('unknown').describe(
            '<p>The maximum time in minutes that tests are permitted to run.</p> <note> <p>The timeoutMinutes attribute is not currently active. This value is ignored.</p> </note>',
          ),
        ),
      }).describe(
        'Configure image tests for your pipeline build. Tests run after building the image, to verify that the AMI or container image is valid before distributing it.',
      ),
      'enhancedImageMetadataEnabled?': type('boolean').describe(
        'Collects additional information about the image being created, including the operating system (OS) version and package list. This information is used to enhance the overall experience of using EC2 Image Builder. Enabled by default.',
      ),
      'schedule?': type({
        'scheduleExpression?': type(NonEmptyStringSchema).and(
          type('unknown').describe(
            '<p>The cron expression determines how often EC2 Image Builder evaluates your <code>pipelineExecutionStartCondition</code>.</p> <p>For information on how to format a cron expression in Image Builder, see <a href="https://docs.aws.amazon.com/imagebuilder/latest/userguide/image-builder-cron.html">Use cron expressions in EC2 Image Builder</a>.</p>',
          ),
        ),
        'timezone?': type(TimezoneSchema).and(
          type('unknown').describe(
            'The timezone that applies to the scheduling expression. For example, "Etc/UTC", "America/Los_Angeles" in the <a href="https://www.joda.org/joda-time/timezones.html">IANA timezone format</a>. If not specified this defaults to UTC.',
          ),
        ),
        'pipelineExecutionStartCondition?': type(PipelineExecutionStartConditionSchema).and(
          type('unknown').describe(
            'The condition configures when the pipeline should trigger a new image build. When the <code>pipelineExecutionStartCondition</code> is set to <code>EXPRESSION_MATCH_AND_DEPENDENCY_UPDATES_AVAILABLE</code>, and you use semantic version filters on the base image or components in your image recipe, EC2 Image Builder will build a new image only when there are new versions of the image or components in your recipe that match the semantic version filter. When it is set to <code>EXPRESSION_MATCH_ONLY</code>, it will build a new image every time the CRON expression matches the current time. For semantic version syntax, see <a href="https://docs.aws.amazon.com/imagebuilder/latest/APIReference/API_CreateComponent.html">CreateComponent</a> in the <i> EC2 Image Builder API Reference</i>.',
          ),
        ),
      }).describe(
        'A schedule configures how often and when a pipeline will automatically create a new image.',
      ),
      'status?': type("'DISABLED' | 'ENABLED'").describe('The status of the image pipeline.'),
      'tags?': type({ '[string]': TagValueSchema }).describe('The tags of the image pipeline.'),
      clientToken: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
        .describe('The idempotency token used to make this request idempotent.'),
      'imageScanningConfiguration?': type({
        'imageScanningEnabled?': type(NullableBooleanSchema).and(
          type('unknown').describe(
            'A setting that indicates whether Image Builder keeps a snapshot of the vulnerability scans that Amazon Inspector runs against the build instance when you create a new image.',
          ),
        ),
        'ecrConfiguration?': type(EcrConfigurationSchema).and(
          type('unknown').describe('Contains Amazon ECR settings for vulnerability scans.'),
        ),
      }).describe('Contains settings for Image Builder image resource and container image scans.'),
    })['~standard'],
  },
  response: { '~standard': CreateImagePipelineResponseSchema['~standard'] },
})

export const putCreateImageRecipeHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      name: type('string')
        .and(/^[-_A-Za-z-0-9][-_A-Za-z0-9 ]{1,126}[-_A-Za-z-0-9]$/)
        .describe('The name of the image recipe.'),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe('The description of the image recipe.'),
      semanticVersion: type('string')
        .and(/^[0-9]+\.[0-9]+\.[0-9]+$/)
        .describe(
          '<p>The semantic version of the image recipe. This version follows the semantic version syntax.</p> <note> <p>The semantic version has four nodes: &lt;major&gt;.&lt;minor&gt;.&lt;patch&gt;/&lt;build&gt;. You can assign values for the first three, and can filter on all of them.</p> <p> <b>Assignment:</b> For the first three nodes you can assign any positive integer value, including zero, with an upper limit of 2^30-1, or 1073741823 for each node. Image Builder automatically assigns the build number to the fourth node.</p> <p> <b>Patterns:</b> You can use any numeric pattern that adheres to the assignment requirements for the nodes that you can assign. For example, you might choose a software version pattern, such as 1.0.0, or a date, such as 2021.01.01.</p> </note>',
        ),
      components: type(type(ComponentConfigurationSchema).array())
        .and(type('unknown[] >= 1'))
        .describe('The components included in the image recipe.'),
      parentImage: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe(
          'The base image of the image recipe. The value of the string can be the ARN of the base image or an AMI ID. The format for the ARN follows this example: <code>arn:aws:imagebuilder:us-west-2:aws:image/windows-server-2016-english-full-base-x86/x.x.x</code>. You can provide the specific version that you want to use, or you can use a wildcard in all of the fields. If you enter an AMI ID for the string value, you must have access to the AMI, and the AMI must be in the same Region in which you are using Image Builder.',
        ),
      'blockDeviceMappings?': type(InstanceBlockDeviceMappingSchema)
        .array()
        .describe('The block device mappings of the image recipe.'),
      'tags?': type({ '[string]': TagValueSchema }).describe('The tags of the image recipe.'),
      'workingDirectory?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe('The working directory used during build and test workflows.'),
      'additionalInstanceConfiguration?': type({
        'systemsManagerAgent?': type(SystemsManagerAgentSchema).and(
          type('unknown').describe(
            'Contains settings for the Systems Manager agent on your build instance.',
          ),
        ),
        'userDataOverride?': type(UserDataOverrideSchema).and(
          type('unknown').describe(
            '<p>Use this property to provide commands or a command script to run when you launch your build instance.</p> <p>The userDataOverride property replaces any commands that Image Builder might have added to ensure that Systems Manager is installed on your Linux build instance. If you override the user data, make sure that you add commands to install Systems Manager, if it is not pre-installed on your base image.</p> <note> <p>The user data is always base 64 encoded. For example, the following commands are encoded as <code>IyEvYmluL2Jhc2gKbWtkaXIgLXAgL3Zhci9iYi8KdG91Y2ggL3Zhci$</code>:</p> <p> <i>#!/bin/bash</i> </p> <p>mkdir -p /var/bb/</p> <p>touch /var</p> </note>',
          ),
        ),
      }).describe(
        '<p>In addition to your infrastructure configuration, these settings provide an extra layer of control over your build instances. You can also specify commands to run on launch for all of your build instances.</p> <p>Image Builder does not automatically install the Systems Manager agent on Windows instances. If your base image includes the Systems Manager agent, then the AMI that you create will also include the agent. For Linux instances, if the base image does not already include the Systems Manager agent, Image Builder installs it. For Linux instances where Image Builder installs the Systems Manager agent, you can choose whether to keep it for the AMI that you create.</p>',
      ),
      clientToken: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
        .describe('The idempotency token used to make this request idempotent.'),
    })['~standard'],
  },
  response: { '~standard': CreateImageRecipeResponseSchema['~standard'] },
})

export const putCreateInfrastructureConfigurationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      name: type('string')
        .and(/^[-_A-Za-z-0-9][-_A-Za-z0-9 ]{1,126}[-_A-Za-z-0-9]$/)
        .describe('The name of the infrastructure configuration.'),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe('The description of the infrastructure configuration.'),
      'instanceTypes?': type(InstanceTypeSchema)
        .array()
        .describe(
          'The instance types of the infrastructure configuration. You can specify one or more instance types to use for this build. The service will pick one of these instance types based on availability.',
        ),
      instanceProfileName: type('string')
        .and(/^[\w+=,.@-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe(
          'The instance profile to associate with the instance used to customize your Amazon EC2 AMI.',
        ),
      'securityGroupIds?': type(NonEmptyStringSchema)
        .array()
        .describe(
          'The security group IDs to associate with the instance used to customize your Amazon EC2 AMI.',
        ),
      'subnetId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe(
          'The subnet ID in which to place the instance used to customize your Amazon EC2 AMI.',
        ),
      'logging?': type({
        's3Logs?': type(S3LogsSchema).and(
          type('unknown').describe('The Amazon S3 logging configuration.'),
        ),
      }).describe('Logging configuration defines where Image Builder uploads your logs.'),
      'keyPair?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe(
          'The key pair of the infrastructure configuration. You can use this to log on to and debug the instance used to create your image.',
        ),
      'terminateInstanceOnFailure?': type('boolean').describe(
        'The terminate instance on failure setting of the infrastructure configuration. Set to false if you want Image Builder to retain the instance used to configure your AMI if the build or test phase of your workflow fails.',
      ),
      'snsTopicArn?': type('string')
        .and(/^arn:aws[^:]*:sns:[^:]+:[0-9]{12}:[a-zA-Z0-9-_]{1,256}$/)
        .describe(
          '<p>The Amazon Resource Name (ARN) for the SNS topic to which we send image build event notifications.</p> <note> <p>EC2 Image Builder is unable to send notifications to SNS topics that are encrypted using keys from other accounts. The key that is used to encrypt the SNS topic must reside in the account that the Image Builder service runs under.</p> </note>',
        ),
      'resourceTags?': type({ '[string]': TagValueSchema }).describe(
        'The tags attached to the resource created by Image Builder.',
      ),
      'instanceMetadataOptions?': type({
        'httpTokens?': type(HttpTokensSchema).and(
          type('unknown').describe(
            '<p>Indicates whether a signed token header is required for instance metadata retrieval requests. The values affect the response as follows:</p> <ul> <li> <p> <b>required</b> – When you retrieve the IAM role credentials, version 2.0 credentials are returned in all cases.</p> </li> <li> <p> <b>optional</b> – You can include a signed token header in your request to retrieve instance metadata, or you can leave it out. If you include it, version 2.0 credentials are returned for the IAM role. Otherwise, version 1.0 credentials are returned.</p> </li> </ul> <p>The default setting is <b>optional</b>.</p>',
          ),
        ),
        'httpPutResponseHopLimit?': type(HttpPutResponseHopLimitSchema).and(
          type('unknown').describe(
            'Limit the number of hops that an instance metadata request can traverse to reach its destination. The default is one hop. However, if HTTP tokens are required, container image builds need a minimum of two hops.',
          ),
        ),
      }).describe(
        'The instance metadata options that apply to the HTTP requests that pipeline builds use to launch EC2 build and test instances. For more information about instance metadata options, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/configuring-instance-metadata-options.html">Configure the instance metadata options</a> in the <i> <i>Amazon EC2 User Guide</i> </i> for Linux instances, or <a href="https://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/configuring-instance-metadata-options.html">Configure the instance metadata options</a> in the <i> <i>Amazon EC2 Windows Guide</i> </i> for Windows instances.',
      ),
      'tags?': type({ '[string]': TagValueSchema }).describe(
        'The tags of the infrastructure configuration.',
      ),
      clientToken: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
        .describe('The idempotency token used to make this request idempotent.'),
    })['~standard'],
  },
  response: { '~standard': CreateInfrastructureConfigurationResponseSchema['~standard'] },
})

export const deleteDeleteComponentComponentBuildVersionArnHandler = defineHandler({
  query: {
    '~standard': type({
      componentBuildVersionArn: type('string').and(
        /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):component\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+\/[0-9]+$/,
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeleteComponentResponseSchema['~standard'] },
})

export const deleteDeleteContainerRecipeContainerRecipeArnHandler = defineHandler({
  query: {
    '~standard': type({
      containerRecipeArn: type('string').and(
        /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):container-recipe\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+$/,
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeleteContainerRecipeResponseSchema['~standard'] },
})

export const deleteDeleteDistributionConfigurationDistributionConfigurationArnHandler =
  defineHandler({
    query: {
      '~standard': type({
        distributionConfigurationArn: type('string').and(
          /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):distribution-configuration\/[a-z0-9-_]+$/,
        ),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      })['~standard'],
    },
    response: { '~standard': DeleteDistributionConfigurationResponseSchema['~standard'] },
  })

export const deleteDeleteImageImageBuildVersionArnHandler = defineHandler({
  query: {
    '~standard': type({
      imageBuildVersionArn: type('string').and(
        /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+\/[0-9]+$/,
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeleteImageResponseSchema['~standard'] },
})

export const deleteDeleteImagePipelineImagePipelineArnHandler = defineHandler({
  query: {
    '~standard': type({
      imagePipelineArn: type('string').and(
        /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image-pipeline\/[a-z0-9-_]+$/,
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeleteImagePipelineResponseSchema['~standard'] },
})

export const deleteDeleteImageRecipeImageRecipeArnHandler = defineHandler({
  query: {
    '~standard': type({
      imageRecipeArn: type('string').and(
        /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image-recipe\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+$/,
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeleteImageRecipeResponseSchema['~standard'] },
})

export const deleteDeleteInfrastructureConfigurationInfrastructureConfigurationArnHandler =
  defineHandler({
    query: {
      '~standard': type({
        infrastructureConfigurationArn: type('string').and(
          /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):infrastructure-configuration\/[a-z0-9-_]+$/,
        ),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      })['~standard'],
    },
    response: { '~standard': DeleteInfrastructureConfigurationResponseSchema['~standard'] },
  })

export const getGetComponentComponentBuildVersionArnHandler = defineHandler({
  query: {
    '~standard': type({
      componentBuildVersionArn: type('string').and(
        /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):component\/[a-z0-9-_]+\/(?:(?:([0-9]+|x)\.([0-9]+|x)\.([0-9]+|x))|(?:[0-9]+\.[0-9]+\.[0-9]+\/[0-9]+))$/,
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetComponentResponseSchema['~standard'] },
})

export const getGetComponentPolicyComponentArnHandler = defineHandler({
  query: {
    '~standard': type({
      componentArn: type('string').and(
        /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):component\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+\/[0-9]+$/,
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetComponentPolicyResponseSchema['~standard'] },
})

export const getGetContainerRecipeContainerRecipeArnHandler = defineHandler({
  query: {
    '~standard': type({
      containerRecipeArn: type('string').and(
        /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):container-recipe\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+$/,
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetContainerRecipeResponseSchema['~standard'] },
})

export const getGetContainerRecipePolicyContainerRecipeArnHandler = defineHandler({
  query: {
    '~standard': type({
      containerRecipeArn: type('string').and(
        /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):container-recipe\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+$/,
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetContainerRecipePolicyResponseSchema['~standard'] },
})

export const getGetDistributionConfigurationDistributionConfigurationArnHandler = defineHandler({
  query: {
    '~standard': type({
      distributionConfigurationArn: type('string').and(
        /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):distribution-configuration\/[a-z0-9-_]+$/,
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetDistributionConfigurationResponseSchema['~standard'] },
})

export const getGetImageImageBuildVersionArnHandler = defineHandler({
  query: {
    '~standard': type({
      imageBuildVersionArn: type('string').and(
        /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image\/[a-z0-9-_]+\/(?:(?:([0-9]+|x)\.([0-9]+|x)\.([0-9]+|x))|(?:[0-9]+\.[0-9]+\.[0-9]+\/[0-9]+))$/,
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetImageResponseSchema['~standard'] },
})

export const getGetImagePipelineImagePipelineArnHandler = defineHandler({
  query: {
    '~standard': type({
      imagePipelineArn: type('string').and(
        /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image-pipeline\/[a-z0-9-_]+$/,
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetImagePipelineResponseSchema['~standard'] },
})

export const getGetImagePolicyImageArnHandler = defineHandler({
  query: {
    '~standard': type({
      imageArn: type('string').and(
        /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+\/[0-9]+$/,
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetImagePolicyResponseSchema['~standard'] },
})

export const getGetImageRecipeImageRecipeArnHandler = defineHandler({
  query: {
    '~standard': type({
      imageRecipeArn: type('string').and(
        /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image-recipe\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+$/,
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetImageRecipeResponseSchema['~standard'] },
})

export const getGetImageRecipePolicyImageRecipeArnHandler = defineHandler({
  query: {
    '~standard': type({
      imageRecipeArn: type('string').and(
        /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image-recipe\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+$/,
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetImageRecipePolicyResponseSchema['~standard'] },
})

export const getGetInfrastructureConfigurationInfrastructureConfigurationArnHandler = defineHandler(
  {
    query: {
      '~standard': type({
        infrastructureConfigurationArn: type('string').and(
          /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):infrastructure-configuration\/[a-z0-9-_]+$/,
        ),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      })['~standard'],
    },
    response: { '~standard': GetInfrastructureConfigurationResponseSchema['~standard'] },
  },
)

export const getGetWorkflowExecutionWorkflowExecutionIdHandler = defineHandler({
  query: {
    '~standard': type({
      workflowExecutionId: type('string').and(
        /^wf-[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/,
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetWorkflowExecutionResponseSchema['~standard'] },
})

export const getGetWorkflowStepExecutionStepExecutionIdHandler = defineHandler({
  query: {
    '~standard': type({
      stepExecutionId: type('string').and(
        /^step-[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/,
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetWorkflowStepExecutionResponseSchema['~standard'] },
})

export const putImportComponentHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      name: type('string')
        .and(/^[-_A-Za-z-0-9][-_A-Za-z0-9 ]{1,126}[-_A-Za-z-0-9]$/)
        .describe('The name of the component.'),
      semanticVersion: type('string')
        .and(/^[0-9]+\.[0-9]+\.[0-9]+$/)
        .describe(
          '<p>The semantic version of the component. This version follows the semantic version syntax.</p> <note> <p>The semantic version has four nodes: &lt;major&gt;.&lt;minor&gt;.&lt;patch&gt;/&lt;build&gt;. You can assign values for the first three, and can filter on all of them.</p> <p> <b>Filtering:</b> With semantic versioning, you have the flexibility to use wildcards (x) to specify the most recent versions or nodes when selecting the base image or components for your recipe. When you use a wildcard in any node, all nodes to the right of the first wildcard must also be wildcards.</p> </note>',
        ),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe('The description of the component. Describes the contents of the component.'),
      'changeDescription?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe(
          'The change description of the component. This description indicates the change that has been made in this version, or what makes this version different from other versions of this component.',
        ),
      type: type("'BUILD' | 'TEST'").describe(
        'The type of the component denotes whether the component is used to build the image, or only to test it.',
      ),
      format: type("'SHELL'").describe(
        'The format of the resource that you want to import as a component.',
      ),
      platform: type("'Windows' | 'Linux'").describe('The platform of the component.'),
      'data?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe(
          'The data of the component. Used to specify the data inline. Either <code>data</code> or <code>uri</code> can be used to specify the data within the component.',
        ),
      'uri?': type('string').describe(
        'The uri of the component. Must be an Amazon S3 URL and the requester must have permission to access the Amazon S3 bucket. If you use Amazon S3, you can specify component content up to your service quota. Either <code>data</code> or <code>uri</code> can be used to specify the data within the component.',
      ),
      'kmsKeyId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe('The ID of the KMS key that should be used to encrypt this component.'),
      'tags?': type({ '[string]': TagValueSchema }).describe('The tags of the component.'),
      clientToken: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
        .describe('The idempotency token of the component.'),
    })['~standard'],
  },
  response: { '~standard': ImportComponentResponseSchema['~standard'] },
})

export const putImportVmImageHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe('The name of the base image that is created by the import process.'),
      semanticVersion: type('string')
        .and(/^[0-9]+\.[0-9]+\.[0-9]+$/)
        .describe(
          '<p>The semantic version to attach to the base image that was created during the import process. This version follows the semantic version syntax.</p> <note> <p>The semantic version has four nodes: &lt;major&gt;.&lt;minor&gt;.&lt;patch&gt;/&lt;build&gt;. You can assign values for the first three, and can filter on all of them.</p> <p> <b>Assignment:</b> For the first three nodes you can assign any positive integer value, including zero, with an upper limit of 2^30-1, or 1073741823 for each node. Image Builder automatically assigns the build number to the fourth node.</p> <p> <b>Patterns:</b> You can use any numeric pattern that adheres to the assignment requirements for the nodes that you can assign. For example, you might choose a software version pattern, such as 1.0.0, or a date, such as 2021.01.01.</p> </note>',
        ),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe('The description for the base image that is created by the import process.'),
      platform: type("'Windows' | 'Linux'").describe(
        'The operating system platform for the imported VM.',
      ),
      'osVersion?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('The operating system version for the imported VM.'),
      vmImportTaskId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe(
          'The <code>importTaskId</code> (API) or <code>ImportTaskId</code> (CLI) from the Amazon EC2 VM import process. Image Builder retrieves information from the import process to pull in the AMI that is created from the VM source as the base image for your recipe.',
        ),
      'tags?': type({ '[string]': TagValueSchema }).describe(
        'Tags that are attached to the import resources.',
      ),
      clientToken: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
        .describe(
          'Unique, case-sensitive identifier you provide to ensure idempotency of the request. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/Run_Instance_Idempotency.html">Ensuring idempotency</a> in the <i>Amazon EC2 API Reference</i>.',
        ),
    })['~standard'],
  },
  response: { '~standard': ImportVmImageResponseSchema['~standard'] },
})

export const postListComponentBuildVersionsHandler = defineHandler({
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
    })['~standard'],
  },
  json: {
    '~standard': type({
      componentVersionArn: type('string')
        .and(
          /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):component\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+$/,
        )
        .describe(
          'The component version Amazon Resource Name (ARN) whose versions you want to list.',
        ),
      'maxResults?': type('number.integer >= 1 & number.integer <= 25').describe(
        'The maximum items to return in a request.',
      ),
      'nextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 65535 || ctx.mustBe('at most 65535 characters'))
        .describe(
          'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
        ),
    })['~standard'],
  },
  response: { '~standard': ListComponentBuildVersionsResponseSchema['~standard'] },
})

export const postListComponentsHandler = defineHandler({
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
    })['~standard'],
  },
  json: {
    '~standard': type({
      'owner?': type("'Self' | 'Shared' | 'Amazon' | 'ThirdParty'").describe(
        'Filters results based on the type of owner for the component. By default, this request returns a list of components that your account owns. To see results for other types of owners, you can specify components that Amazon manages, third party components, or components that other accounts have shared with you.',
      ),
      'filters?': type(type(FilterSchema).array())
        .and(type('1 <= unknown[] <= 10'))
        .describe(
          '<p>Use the following filters to streamline results:</p> <ul> <li> <p> <code>description</code> </p> </li> <li> <p> <code>name</code> </p> </li> <li> <p> <code>platform</code> </p> </li> <li> <p> <code>supportedOsVersion</code> </p> </li> <li> <p> <code>type</code> </p> </li> <li> <p> <code>version</code> </p> </li> </ul>',
        ),
      'byName?': type('boolean').describe('Returns the list of components for the specified name.'),
      'maxResults?': type('number.integer >= 1 & number.integer <= 25').describe(
        'The maximum items to return in a request.',
      ),
      'nextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 65535 || ctx.mustBe('at most 65535 characters'))
        .describe(
          'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
        ),
    })['~standard'],
  },
  response: { '~standard': ListComponentsResponseSchema['~standard'] },
})

export const postListContainerRecipesHandler = defineHandler({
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
    })['~standard'],
  },
  json: {
    '~standard': type({
      'owner?': type("'Self' | 'Shared' | 'Amazon' | 'ThirdParty'").describe(
        'Returns container recipes belonging to the specified owner, that have been shared with you. You can omit this field to return container recipes belonging to your account.',
      ),
      'filters?': type(type(FilterSchema).array())
        .and(type('1 <= unknown[] <= 10'))
        .describe(
          '<p>Use the following filters to streamline results:</p> <ul> <li> <p> <code>containerType</code> </p> </li> <li> <p> <code>name</code> </p> </li> <li> <p> <code>parentImage</code> </p> </li> <li> <p> <code>platform</code> </p> </li> </ul>',
        ),
      'maxResults?': type('number.integer >= 1 & number.integer <= 25').describe(
        'The maximum items to return in a request.',
      ),
      'nextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe(
          'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
        ),
    })['~standard'],
  },
  response: { '~standard': ListContainerRecipesResponseSchema['~standard'] },
})

export const postListDistributionConfigurationsHandler = defineHandler({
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
    })['~standard'],
  },
  json: {
    '~standard': type({
      'filters?': type(type(FilterSchema).array())
        .and(type('1 <= unknown[] <= 10'))
        .describe('You can filter on <code>name</code> to streamline results.'),
      'maxResults?': type('number.integer >= 1 & number.integer <= 25').describe(
        'The maximum items to return in a request.',
      ),
      'nextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 65535 || ctx.mustBe('at most 65535 characters'))
        .describe(
          'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
        ),
    })['~standard'],
  },
  response: { '~standard': ListDistributionConfigurationsResponseSchema['~standard'] },
})

export const postListImageBuildVersionsHandler = defineHandler({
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
    })['~standard'],
  },
  json: {
    '~standard': type({
      imageVersionArn: type('string')
        .and(
          /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+$/,
        )
        .describe(
          'The Amazon Resource Name (ARN) of the image whose build versions you want to retrieve.',
        ),
      'filters?': type(type(FilterSchema).array())
        .and(type('1 <= unknown[] <= 10'))
        .describe(
          '<p>Use the following filters to streamline results:</p> <ul> <li> <p> <code>name</code> </p> </li> <li> <p> <code>osVersion</code> </p> </li> <li> <p> <code>platform</code> </p> </li> <li> <p> <code>type</code> </p> </li> <li> <p> <code>version</code> </p> </li> </ul>',
        ),
      'maxResults?': type('number.integer >= 1 & number.integer <= 25').describe(
        'The maximum items to return in a request.',
      ),
      'nextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 65535 || ctx.mustBe('at most 65535 characters'))
        .describe(
          'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
        ),
    })['~standard'],
  },
  response: { '~standard': ListImageBuildVersionsResponseSchema['~standard'] },
})

export const postListImagePackagesHandler = defineHandler({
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
    })['~standard'],
  },
  json: {
    '~standard': type({
      imageBuildVersionArn: type('string')
        .and(
          /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+\/[0-9]+$/,
        )
        .describe(
          'Filter results for the ListImagePackages request by the Image Build Version ARN',
        ),
      'maxResults?': type('number.integer >= 1 & number.integer <= 25').describe(
        'The maximum items to return in a request.',
      ),
      'nextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 65535 || ctx.mustBe('at most 65535 characters'))
        .describe(
          'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
        ),
    })['~standard'],
  },
  response: { '~standard': ListImagePackagesResponseSchema['~standard'] },
})

export const postListImagePipelineImagesHandler = defineHandler({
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
    })['~standard'],
  },
  json: {
    '~standard': type({
      imagePipelineArn: type('string')
        .and(/^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image-pipeline\/[a-z0-9-_]+$/)
        .describe(
          'The Amazon Resource Name (ARN) of the image pipeline whose images you want to view.',
        ),
      'filters?': type(type(FilterSchema).array())
        .and(type('1 <= unknown[] <= 10'))
        .describe(
          '<p>Use the following filters to streamline results:</p> <ul> <li> <p> <code>name</code> </p> </li> <li> <p> <code>version</code> </p> </li> </ul>',
        ),
      'maxResults?': type('number.integer >= 1 & number.integer <= 25').describe(
        'The maximum items to return in a request.',
      ),
      'nextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 65535 || ctx.mustBe('at most 65535 characters'))
        .describe(
          'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
        ),
    })['~standard'],
  },
  response: { '~standard': ListImagePipelineImagesResponseSchema['~standard'] },
})

export const postListImagePipelinesHandler = defineHandler({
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
    })['~standard'],
  },
  json: {
    '~standard': type({
      'filters?': type(type(FilterSchema).array())
        .and(type('1 <= unknown[] <= 10'))
        .describe(
          '<p>Use the following filters to streamline results:</p> <ul> <li> <p> <code>description</code> </p> </li> <li> <p> <code>distributionConfigurationArn</code> </p> </li> <li> <p> <code>imageRecipeArn</code> </p> </li> <li> <p> <code>infrastructureConfigurationArn</code> </p> </li> <li> <p> <code>name</code> </p> </li> <li> <p> <code>status</code> </p> </li> </ul>',
        ),
      'maxResults?': type('number.integer >= 1 & number.integer <= 25').describe(
        'The maximum items to return in a request.',
      ),
      'nextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 65535 || ctx.mustBe('at most 65535 characters'))
        .describe(
          'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
        ),
    })['~standard'],
  },
  response: { '~standard': ListImagePipelinesResponseSchema['~standard'] },
})

export const postListImageRecipesHandler = defineHandler({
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
    })['~standard'],
  },
  json: {
    '~standard': type({
      'owner?': type("'Self' | 'Shared' | 'Amazon' | 'ThirdParty'").describe(
        'The owner defines which image recipes you want to list. By default, this request will only show image recipes owned by your account. You can use this field to specify if you want to view image recipes owned by yourself, by Amazon, or those image recipes that have been shared with you by other customers.',
      ),
      'filters?': type(type(FilterSchema).array())
        .and(type('1 <= unknown[] <= 10'))
        .describe(
          '<p>Use the following filters to streamline results:</p> <ul> <li> <p> <code>name</code> </p> </li> <li> <p> <code>parentImage</code> </p> </li> <li> <p> <code>platform</code> </p> </li> </ul>',
        ),
      'maxResults?': type('number.integer >= 1 & number.integer <= 25').describe(
        'The maximum items to return in a request.',
      ),
      'nextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 65535 || ctx.mustBe('at most 65535 characters'))
        .describe(
          'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
        ),
    })['~standard'],
  },
  response: { '~standard': ListImageRecipesResponseSchema['~standard'] },
})

export const postListImageScanFindingAggregationsHandler = defineHandler({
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
    })['~standard'],
  },
  json: {
    '~standard': type({
      'filter?': type({
        'name?': type(FilterNameSchema).and(
          type('unknown').describe('The name of the filter. Filter names are case-sensitive.'),
        ),
        'values?': type(FilterValuesSchema).and(
          type('unknown').describe('The filter values. Filter values are case-sensitive.'),
        ),
      }).describe(
        'A filter name and value pair that is used to return a more specific list of results from a list operation. Filters can be used to match a set of resources by specific criteria, such as tags, attributes, or IDs.',
      ),
      'nextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 65535 || ctx.mustBe('at most 65535 characters'))
        .describe(
          'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
        ),
    })['~standard'],
  },
  response: { '~standard': ListImageScanFindingAggregationsResponseSchema['~standard'] },
})

export const postListImageScanFindingsHandler = defineHandler({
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
    })['~standard'],
  },
  json: {
    '~standard': type({
      'filters?': type(type(ImageScanFindingsFilterSchema).array())
        .and(type('unknown[] == 1'))
        .describe(
          "<p>An array of name value pairs that you can use to filter your results. You can use the following filters to streamline results:</p> <ul> <li> <p> <code>imageBuildVersionArn</code> </p> </li> <li> <p> <code>imagePipelineArn</code> </p> </li> <li> <p> <code>vulnerabilityId</code> </p> </li> <li> <p> <code>severity</code> </p> </li> </ul> <p>If you don't request a filter, then all findings in your account are listed.</p>",
        ),
      'maxResults?': type('number.integer >= 1 & number.integer <= 25').describe(
        'The maximum items to return in a request.',
      ),
      'nextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 65535 || ctx.mustBe('at most 65535 characters'))
        .describe(
          'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
        ),
    })['~standard'],
  },
  response: { '~standard': ListImageScanFindingsResponseSchema['~standard'] },
})

export const postListImagesHandler = defineHandler({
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
    })['~standard'],
  },
  json: {
    '~standard': type({
      'owner?': type("'Self' | 'Shared' | 'Amazon' | 'ThirdParty'").describe(
        'The owner defines which images you want to list. By default, this request will only show images owned by your account. You can use this field to specify if you want to view images owned by yourself, by Amazon, or those images that have been shared with you by other customers.',
      ),
      'filters?': type(type(FilterSchema).array())
        .and(type('1 <= unknown[] <= 10'))
        .describe(
          '<p>Use the following filters to streamline results:</p> <ul> <li> <p> <code>name</code> </p> </li> <li> <p> <code>osVersion</code> </p> </li> <li> <p> <code>platform</code> </p> </li> <li> <p> <code>type</code> </p> </li> <li> <p> <code>version</code> </p> </li> </ul>',
        ),
      'byName?': type('boolean').describe('Requests a list of images with a specific recipe name.'),
      'maxResults?': type('number.integer >= 1 & number.integer <= 25').describe(
        'The maximum items to return in a request.',
      ),
      'nextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 65535 || ctx.mustBe('at most 65535 characters'))
        .describe(
          'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
        ),
      'includeDeprecated?': type('boolean').describe(
        'Includes deprecated images in the response list.',
      ),
    })['~standard'],
  },
  response: { '~standard': ListImagesResponseSchema['~standard'] },
})

export const postListInfrastructureConfigurationsHandler = defineHandler({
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
    })['~standard'],
  },
  json: {
    '~standard': type({
      'filters?': type(type(FilterSchema).array())
        .and(type('1 <= unknown[] <= 10'))
        .describe('You can filter on <code>name</code> to streamline results.'),
      'maxResults?': type('number.integer >= 1 & number.integer <= 25').describe(
        'The maximum items to return in a request.',
      ),
      'nextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 65535 || ctx.mustBe('at most 65535 characters'))
        .describe(
          'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
        ),
    })['~standard'],
  },
  response: { '~standard': ListInfrastructureConfigurationsResponseSchema['~standard'] },
})

export const getTagsResourceArnHandler = defineHandler({
  param: {
    '~standard': type({
      resourceArn: type('string').and(
        /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):(?:image-recipe|container-recipe|infrastructure-configuration|distribution-configuration|component|image|image-pipeline|workflow\/(?:build|test|distribution))\/[a-z0-9-_]+(?:\/(?:(?:x|[0-9]+)\.(?:x|[0-9]+)\.(?:x|[0-9]+))(?:\/[0-9]+)?)?$/,
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListTagsForResourceResponseSchema['~standard'] },
})

export const postTagsResourceArnHandler = defineHandler({
  param: {
    '~standard': type({
      resourceArn: type('string').and(
        /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):(?:image-recipe|container-recipe|infrastructure-configuration|distribution-configuration|component|image|image-pipeline|workflow\/(?:build|test|distribution))\/[a-z0-9-_]+(?:\/(?:(?:x|[0-9]+)\.(?:x|[0-9]+)\.(?:x|[0-9]+))(?:\/[0-9]+)?)?$/,
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      tags: type({ '[string]': TagValueSchema }).describe('The tags to apply to the resource.'),
    })['~standard'],
  },
  response: { '~standard': TagResourceResponseSchema['~standard'] },
})

export const deleteTagsResourceArnTagKeysHandler = defineHandler({
  param: {
    '~standard': type({
      resourceArn: type('string').and(
        /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):(?:image-recipe|container-recipe|infrastructure-configuration|distribution-configuration|component|image|image-pipeline|workflow\/(?:build|test|distribution))\/[a-z0-9-_]+(?:\/(?:(?:x|[0-9]+)\.(?:x|[0-9]+)\.(?:x|[0-9]+))(?:\/[0-9]+)?)?$/,
      ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      tagKeys: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagKeySchema).array()).and(type('1 <= unknown[] <= 50')),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': UntagResourceResponseSchema['~standard'] },
})

export const postListWorkflowExecutionsHandler = defineHandler({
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
    })['~standard'],
  },
  json: {
    '~standard': type({
      'maxResults?': type('number.integer >= 1 & number.integer <= 25').describe(
        'The maximum items to return in a request.',
      ),
      'nextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 65535 || ctx.mustBe('at most 65535 characters'))
        .describe(
          'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
        ),
      imageBuildVersionArn: type('string')
        .and(
          /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+\/[0-9]+$/,
        )
        .describe(
          'List all workflow runtime instances for the specified image build version resource ARN.',
        ),
    })['~standard'],
  },
  response: { '~standard': ListWorkflowExecutionsResponseSchema['~standard'] },
})

export const postListWorkflowStepExecutionsHandler = defineHandler({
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
    })['~standard'],
  },
  json: {
    '~standard': type({
      'maxResults?': type('number.integer >= 1 & number.integer <= 25').describe(
        'The maximum items to return in a request.',
      ),
      'nextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 65535 || ctx.mustBe('at most 65535 characters'))
        .describe(
          'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
        ),
      workflowExecutionId: type('string')
        .and(/^wf-[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/)
        .describe(
          'The unique identifier that Image Builder assigned to keep track of runtime details when it ran the workflow.',
        ),
    })['~standard'],
  },
  response: { '~standard': ListWorkflowStepExecutionsResponseSchema['~standard'] },
})

export const putPutComponentPolicyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      componentArn: type('string')
        .and(
          /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):component\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+\/[0-9]+$/,
        )
        .describe(
          'The Amazon Resource Name (ARN) of the component that this policy should be applied to.',
        ),
      policy: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 30000 || ctx.mustBe('at most 30000 characters'))
        .describe('The policy to apply.'),
    })['~standard'],
  },
  response: { '~standard': PutComponentPolicyResponseSchema['~standard'] },
})

export const putPutContainerRecipePolicyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      containerRecipeArn: type('string')
        .and(
          /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):container-recipe\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+$/,
        )
        .describe(
          'The Amazon Resource Name (ARN) of the container recipe that this policy should be applied to.',
        ),
      policy: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 30000 || ctx.mustBe('at most 30000 characters'))
        .describe('The policy to apply to the container recipe.'),
    })['~standard'],
  },
  response: { '~standard': PutContainerRecipePolicyResponseSchema['~standard'] },
})

export const putPutImagePolicyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      imageArn: type('string')
        .and(
          /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+\/[0-9]+$/,
        )
        .describe(
          'The Amazon Resource Name (ARN) of the image that this policy should be applied to.',
        ),
      policy: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 30000 || ctx.mustBe('at most 30000 characters'))
        .describe('The policy to apply.'),
    })['~standard'],
  },
  response: { '~standard': PutImagePolicyResponseSchema['~standard'] },
})

export const putPutImageRecipePolicyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      imageRecipeArn: type('string')
        .and(
          /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image-recipe\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+$/,
        )
        .describe(
          'The Amazon Resource Name (ARN) of the image recipe that this policy should be applied to.',
        ),
      policy: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 30000 || ctx.mustBe('at most 30000 characters'))
        .describe('The policy to apply.'),
    })['~standard'],
  },
  response: { '~standard': PutImageRecipePolicyResponseSchema['~standard'] },
})

export const putStartImagePipelineExecutionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      imagePipelineArn: type('string')
        .and(/^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image-pipeline\/[a-z0-9-_]+$/)
        .describe(
          'The Amazon Resource Name (ARN) of the image pipeline that you want to manually invoke.',
        ),
      clientToken: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
        .describe('The idempotency token used to make this request idempotent.'),
    })['~standard'],
  },
  response: { '~standard': StartImagePipelineExecutionResponseSchema['~standard'] },
})

export const putUpdateDistributionConfigurationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      distributionConfigurationArn: type('string')
        .and(
          /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):distribution-configuration\/[a-z0-9-_]+$/,
        )
        .describe(
          'The Amazon Resource Name (ARN) of the distribution configuration that you want to update.',
        ),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe('The description of the distribution configuration.'),
      distributions: type(DistributionSchema)
        .array()
        .describe('The distributions of the distribution configuration.'),
      clientToken: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
        .describe('The idempotency token of the distribution configuration.'),
    })['~standard'],
  },
  response: { '~standard': UpdateDistributionConfigurationResponseSchema['~standard'] },
})

export const putUpdateImagePipelineHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      imagePipelineArn: type('string')
        .and(/^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image-pipeline\/[a-z0-9-_]+$/)
        .describe('The Amazon Resource Name (ARN) of the image pipeline that you want to update.'),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe('The description of the image pipeline.'),
      'imageRecipeArn?': type('string')
        .and(
          /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image-recipe\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+$/,
        )
        .describe(
          'The Amazon Resource Name (ARN) of the image recipe that will be used to configure images updated by this image pipeline.',
        ),
      'containerRecipeArn?': type('string')
        .and(
          /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):container-recipe\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+$/,
        )
        .describe('The Amazon Resource Name (ARN) of the container pipeline to update.'),
      infrastructureConfigurationArn: type('string')
        .and(
          /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):infrastructure-configuration\/[a-z0-9-_]+$/,
        )
        .describe(
          'The Amazon Resource Name (ARN) of the infrastructure configuration that Image Builder uses to build images that this image pipeline has updated.',
        ),
      'distributionConfigurationArn?': type('string')
        .and(
          /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):distribution-configuration\/[a-z0-9-_]+$/,
        )
        .describe(
          'The Amazon Resource Name (ARN) of the distribution configuration that Image Builder uses to configure and distribute images that this image pipeline has updated.',
        ),
      'imageTestsConfiguration?': type({
        'imageTestsEnabled?': type(NullableBooleanSchema).and(
          type('unknown').describe(
            'Determines if tests should run after building the image. Image Builder defaults to enable tests to run following the image build, before image distribution.',
          ),
        ),
        'timeoutMinutes?': type(ImageTestsTimeoutMinutesSchema).and(
          type('unknown').describe(
            '<p>The maximum time in minutes that tests are permitted to run.</p> <note> <p>The timeoutMinutes attribute is not currently active. This value is ignored.</p> </note>',
          ),
        ),
      }).describe(
        'Configure image tests for your pipeline build. Tests run after building the image, to verify that the AMI or container image is valid before distributing it.',
      ),
      'enhancedImageMetadataEnabled?': type('boolean').describe(
        'Collects additional information about the image being created, including the operating system (OS) version and package list. This information is used to enhance the overall experience of using EC2 Image Builder. Enabled by default.',
      ),
      'schedule?': type({
        'scheduleExpression?': type(NonEmptyStringSchema).and(
          type('unknown').describe(
            '<p>The cron expression determines how often EC2 Image Builder evaluates your <code>pipelineExecutionStartCondition</code>.</p> <p>For information on how to format a cron expression in Image Builder, see <a href="https://docs.aws.amazon.com/imagebuilder/latest/userguide/image-builder-cron.html">Use cron expressions in EC2 Image Builder</a>.</p>',
          ),
        ),
        'timezone?': type(TimezoneSchema).and(
          type('unknown').describe(
            'The timezone that applies to the scheduling expression. For example, "Etc/UTC", "America/Los_Angeles" in the <a href="https://www.joda.org/joda-time/timezones.html">IANA timezone format</a>. If not specified this defaults to UTC.',
          ),
        ),
        'pipelineExecutionStartCondition?': type(PipelineExecutionStartConditionSchema).and(
          type('unknown').describe(
            'The condition configures when the pipeline should trigger a new image build. When the <code>pipelineExecutionStartCondition</code> is set to <code>EXPRESSION_MATCH_AND_DEPENDENCY_UPDATES_AVAILABLE</code>, and you use semantic version filters on the base image or components in your image recipe, EC2 Image Builder will build a new image only when there are new versions of the image or components in your recipe that match the semantic version filter. When it is set to <code>EXPRESSION_MATCH_ONLY</code>, it will build a new image every time the CRON expression matches the current time. For semantic version syntax, see <a href="https://docs.aws.amazon.com/imagebuilder/latest/APIReference/API_CreateComponent.html">CreateComponent</a> in the <i> EC2 Image Builder API Reference</i>.',
          ),
        ),
      }).describe(
        'A schedule configures how often and when a pipeline will automatically create a new image.',
      ),
      'status?': type("'DISABLED' | 'ENABLED'").describe('The status of the image pipeline.'),
      clientToken: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
        .describe('The idempotency token used to make this request idempotent.'),
      'imageScanningConfiguration?': type({
        'imageScanningEnabled?': type(NullableBooleanSchema).and(
          type('unknown').describe(
            'A setting that indicates whether Image Builder keeps a snapshot of the vulnerability scans that Amazon Inspector runs against the build instance when you create a new image.',
          ),
        ),
        'ecrConfiguration?': type(EcrConfigurationSchema).and(
          type('unknown').describe('Contains Amazon ECR settings for vulnerability scans.'),
        ),
      }).describe('Contains settings for Image Builder image resource and container image scans.'),
    })['~standard'],
  },
  response: { '~standard': UpdateImagePipelineResponseSchema['~standard'] },
})

export const putUpdateInfrastructureConfigurationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      infrastructureConfigurationArn: type('string')
        .and(
          /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):infrastructure-configuration\/[a-z0-9-_]+$/,
        )
        .describe(
          'The Amazon Resource Name (ARN) of the infrastructure configuration that you want to update.',
        ),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe('The description of the infrastructure configuration.'),
      'instanceTypes?': type(InstanceTypeSchema)
        .array()
        .describe(
          'The instance types of the infrastructure configuration. You can specify one or more instance types to use for this build. The service will pick one of these instance types based on availability.',
        ),
      instanceProfileName: type('string')
        .and(/^[\w+=,.@-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe(
          'The instance profile to associate with the instance used to customize your Amazon EC2 AMI.',
        ),
      'securityGroupIds?': type(NonEmptyStringSchema)
        .array()
        .describe(
          'The security group IDs to associate with the instance used to customize your Amazon EC2 AMI.',
        ),
      'subnetId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe('The subnet ID to place the instance used to customize your Amazon EC2 AMI in.'),
      'logging?': type({
        's3Logs?': type(S3LogsSchema).and(
          type('unknown').describe('The Amazon S3 logging configuration.'),
        ),
      }).describe('Logging configuration defines where Image Builder uploads your logs.'),
      'keyPair?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe(
          'The key pair of the infrastructure configuration. You can use this to log on to and debug the instance used to create your image.',
        ),
      'terminateInstanceOnFailure?': type('boolean').describe(
        'The terminate instance on failure setting of the infrastructure configuration. Set to false if you want Image Builder to retain the instance used to configure your AMI if the build or test phase of your workflow fails.',
      ),
      'snsTopicArn?': type('string')
        .and(/^arn:aws[^:]*:sns:[^:]+:[0-9]{12}:[a-zA-Z0-9-_]{1,256}$/)
        .describe(
          '<p>The Amazon Resource Name (ARN) for the SNS topic to which we send image build event notifications.</p> <note> <p>EC2 Image Builder is unable to send notifications to SNS topics that are encrypted using keys from other accounts. The key that is used to encrypt the SNS topic must reside in the account that the Image Builder service runs under.</p> </note>',
        ),
      clientToken: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
        .describe('The idempotency token used to make this request idempotent.'),
      'resourceTags?': type({ '[string]': TagValueSchema }).describe(
        'The tags attached to the resource created by Image Builder.',
      ),
      'instanceMetadataOptions?': type({
        'httpTokens?': type(HttpTokensSchema).and(
          type('unknown').describe(
            '<p>Indicates whether a signed token header is required for instance metadata retrieval requests. The values affect the response as follows:</p> <ul> <li> <p> <b>required</b> – When you retrieve the IAM role credentials, version 2.0 credentials are returned in all cases.</p> </li> <li> <p> <b>optional</b> – You can include a signed token header in your request to retrieve instance metadata, or you can leave it out. If you include it, version 2.0 credentials are returned for the IAM role. Otherwise, version 1.0 credentials are returned.</p> </li> </ul> <p>The default setting is <b>optional</b>.</p>',
          ),
        ),
        'httpPutResponseHopLimit?': type(HttpPutResponseHopLimitSchema).and(
          type('unknown').describe(
            'Limit the number of hops that an instance metadata request can traverse to reach its destination. The default is one hop. However, if HTTP tokens are required, container image builds need a minimum of two hops.',
          ),
        ),
      }).describe(
        'The instance metadata options that apply to the HTTP requests that pipeline builds use to launch EC2 build and test instances. For more information about instance metadata options, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/configuring-instance-metadata-options.html">Configure the instance metadata options</a> in the <i> <i>Amazon EC2 User Guide</i> </i> for Linux instances, or <a href="https://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/configuring-instance-metadata-options.html">Configure the instance metadata options</a> in the <i> <i>Amazon EC2 Windows Guide</i> </i> for Windows instances.',
      ),
    })['~standard'],
  },
  response: { '~standard': UpdateInfrastructureConfigurationResponseSchema['~standard'] },
})
