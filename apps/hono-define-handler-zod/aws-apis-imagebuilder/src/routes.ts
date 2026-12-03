import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const NonEmptyStringSchema = z.string().min(1).max(1024)

export type NonEmptyString = z.infer<typeof NonEmptyStringSchema>

export const ClientTokenSchema = z.string().min(1).max(36)

export type ClientToken = z.infer<typeof ClientTokenSchema>

export const ImageBuildVersionArnSchema = z
  .string()
  .regex(
    /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+\/[0-9]+$/,
  )

export type ImageBuildVersionArn = z.infer<typeof ImageBuildVersionArnSchema>

export const CancelImageCreationResponseSchema = z.object({
  requestId: z
    .intersection(
      NonEmptyStringSchema,
      z.any().meta({ description: 'The request ID that uniquely identifies this request.' }),
    )
    .exactOptional(),
  clientToken: z
    .intersection(
      ClientTokenSchema,
      z.any().meta({ description: 'The idempotency token that was used for this request.' }),
    )
    .exactOptional(),
  imageBuildVersionArn: z
    .intersection(
      ImageBuildVersionArnSchema,
      z.any().meta({ description: 'The ARN of the image whose creation this request canceled.' }),
    )
    .exactOptional(),
})

export type CancelImageCreationResponse = z.infer<typeof CancelImageCreationResponseSchema>

export const ServiceExceptionSchema = z.any()

export type ServiceException = z.infer<typeof ServiceExceptionSchema>

export const ClientExceptionSchema = z.any()

export type ClientException = z.infer<typeof ClientExceptionSchema>

export const ServiceUnavailableExceptionSchema = z.any()

export type ServiceUnavailableException = z.infer<typeof ServiceUnavailableExceptionSchema>

export const InvalidRequestExceptionSchema = z.any()

export type InvalidRequestException = z.infer<typeof InvalidRequestExceptionSchema>

export const IdempotentParameterMismatchExceptionSchema = z.any()

export type IdempotentParameterMismatchException = z.infer<
  typeof IdempotentParameterMismatchExceptionSchema
>

export const ForbiddenExceptionSchema = z.any()

export type ForbiddenException = z.infer<typeof ForbiddenExceptionSchema>

export const CallRateLimitExceededExceptionSchema = z.any()

export type CallRateLimitExceededException = z.infer<typeof CallRateLimitExceededExceptionSchema>

export const ResourceInUseExceptionSchema = z.any()

export type ResourceInUseException = z.infer<typeof ResourceInUseExceptionSchema>

export const ComponentBuildVersionArnSchema = z
  .string()
  .regex(
    /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):component\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+\/[0-9]+$/,
  )

export type ComponentBuildVersionArn = z.infer<typeof ComponentBuildVersionArnSchema>

export const CreateComponentResponseSchema = z.object({
  requestId: z
    .intersection(
      NonEmptyStringSchema,
      z.any().meta({ description: 'The request ID that uniquely identifies this request.' }),
    )
    .exactOptional(),
  clientToken: z
    .intersection(
      ClientTokenSchema,
      z.any().meta({ description: 'The idempotency token used to make this request idempotent.' }),
    )
    .exactOptional(),
  componentBuildVersionArn: z
    .intersection(
      ComponentBuildVersionArnSchema,
      z
        .any()
        .meta({
          description: 'The Amazon Resource Name (ARN) of the component that this request created.',
        }),
    )
    .exactOptional(),
})

export type CreateComponentResponse = z.infer<typeof CreateComponentResponseSchema>

export const OsVersionSchema = z.string().min(1)

export type OsVersion = z.infer<typeof OsVersionSchema>

export const TagValueSchema = z.string().max(256)

export type TagValue = z.infer<typeof TagValueSchema>

export const InvalidVersionNumberExceptionSchema = z.any()

export type InvalidVersionNumberException = z.infer<typeof InvalidVersionNumberExceptionSchema>

export const InvalidParameterCombinationExceptionSchema = z.any()

export type InvalidParameterCombinationException = z.infer<
  typeof InvalidParameterCombinationExceptionSchema
>

export const ServiceQuotaExceededExceptionSchema = z.any()

export type ServiceQuotaExceededException = z.infer<typeof ServiceQuotaExceededExceptionSchema>

export const ContainerRecipeArnSchema = z
  .string()
  .regex(
    /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):container-recipe\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+$/,
  )

export type ContainerRecipeArn = z.infer<typeof ContainerRecipeArnSchema>

export const CreateContainerRecipeResponseSchema = z.object({
  requestId: z
    .intersection(
      NonEmptyStringSchema,
      z.any().meta({ description: 'The request ID that uniquely identifies this request.' }),
    )
    .exactOptional(),
  clientToken: z
    .intersection(
      ClientTokenSchema,
      z.any().meta({ description: 'The client token used to make this request idempotent.' }),
    )
    .exactOptional(),
  containerRecipeArn: z
    .intersection(
      ContainerRecipeArnSchema,
      z
        .any()
        .meta({
          description:
            'Returns the Amazon Resource Name (ARN) of the container recipe that the request created.',
        }),
    )
    .exactOptional(),
})

export type CreateContainerRecipeResponse = z.infer<typeof CreateContainerRecipeResponseSchema>

export const ComponentVersionArnOrBuildVersionArnSchema = z
  .string()
  .regex(
    /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):component\/[a-z0-9-_]+\/(?:(?:([0-9]+|x)\.([0-9]+|x)\.([0-9]+|x))|(?:[0-9]+\.[0-9]+\.[0-9]+\/[0-9]+))$/,
  )

export type ComponentVersionArnOrBuildVersionArn = z.infer<
  typeof ComponentVersionArnOrBuildVersionArnSchema
>

export const ComponentParameterNameSchema = z
  .string()
  .regex(/[^\x00]+/)
  .min(1)
  .max(256)

export type ComponentParameterName = z.infer<typeof ComponentParameterNameSchema>

export const ComponentParameterValueSchema = z
  .string()
  .regex(/[^\x00]*/)
  .min(0)

export type ComponentParameterValue = z.infer<typeof ComponentParameterValueSchema>

export const ComponentParameterValueListSchema = z.array(ComponentParameterValueSchema)

export type ComponentParameterValueList = z.infer<typeof ComponentParameterValueListSchema>

export const ComponentParameterSchema = z
  .object({
    name: z.intersection(
      ComponentParameterNameSchema,
      z.any().meta({ description: 'The name of the component parameter to set.' }),
    ),
    value: z.intersection(
      ComponentParameterValueListSchema,
      z.any().meta({ description: 'Sets the value for the named component parameter.' }),
    ),
  })
  .meta({ description: 'Contains a key/value pair that sets the named component parameter.' })

export type ComponentParameter = z.infer<typeof ComponentParameterSchema>

export const ComponentParameterListSchema = z.array(ComponentParameterSchema).min(1)

export type ComponentParameterList = z.infer<typeof ComponentParameterListSchema>

export const ComponentConfigurationSchema = z
  .object({
    componentArn: z.intersection(
      ComponentVersionArnOrBuildVersionArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the component.' }),
    ),
    parameters: z
      .intersection(
        ComponentParameterListSchema,
        z
          .any()
          .meta({
            description:
              'A group of parameter settings that Image Builder uses to configure the component for a specific recipe.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Configuration details of the component.' })

export type ComponentConfiguration = z.infer<typeof ComponentConfigurationSchema>

export const NullableBooleanSchema = z.boolean()

export type NullableBoolean = z.infer<typeof NullableBooleanSchema>

export const EbsIopsIntegerSchema = z.int().min(100).max(64000)

export type EbsIopsInteger = z.infer<typeof EbsIopsIntegerSchema>

export const EbsVolumeSizeIntegerSchema = z.int().min(1).max(16000)

export type EbsVolumeSizeInteger = z.infer<typeof EbsVolumeSizeIntegerSchema>

export const EbsVolumeTypeSchema = z.enum(['standard', 'io1', 'io2', 'gp2', 'gp3', 'sc1', 'st1'])

export type EbsVolumeType = z.infer<typeof EbsVolumeTypeSchema>

export const EbsVolumeThroughputSchema = z.int().min(125).max(1000)

export type EbsVolumeThroughput = z.infer<typeof EbsVolumeThroughputSchema>

export const EbsInstanceBlockDeviceSpecificationSchema = z
  .object({
    encrypted: z
      .intersection(
        NullableBooleanSchema,
        z.any().meta({ description: 'Use to configure device encryption.' }),
      )
      .exactOptional(),
    deleteOnTermination: z
      .intersection(
        NullableBooleanSchema,
        z
          .any()
          .meta({
            description: 'Use to configure delete on termination of the associated device.',
          }),
      )
      .exactOptional(),
    iops: z
      .intersection(
        EbsIopsIntegerSchema,
        z.any().meta({ description: 'Use to configure device IOPS.' }),
      )
      .exactOptional(),
    kmsKeyId: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({ description: 'Use to configure the KMS key to use when encrypting the device.' }),
      )
      .exactOptional(),
    snapshotId: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The snapshot that defines the device contents.' }),
      )
      .exactOptional(),
    volumeSize: z
      .intersection(
        EbsVolumeSizeIntegerSchema,
        z.any().meta({ description: "Use to override the device's volume size." }),
      )
      .exactOptional(),
    volumeType: z
      .intersection(
        EbsVolumeTypeSchema,
        z.any().meta({ description: "Use to override the device's volume type." }),
      )
      .exactOptional(),
    throughput: z
      .intersection(
        EbsVolumeThroughputSchema,
        z
          .any()
          .meta({
            description:
              ' <b>For GP3 volumes only</b> – The throughput in MiB/s that the volume supports.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Amazon EBS-specific block device mapping specifications.' })

export type EbsInstanceBlockDeviceSpecification = z.infer<
  typeof EbsInstanceBlockDeviceSpecificationSchema
>

export const EmptyStringSchema = z.string().length(0)

export type EmptyString = z.infer<typeof EmptyStringSchema>

export const InstanceBlockDeviceMappingSchema = z
  .object({
    deviceName: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The device to which these mappings apply.' }),
      )
      .exactOptional(),
    ebs: z
      .intersection(
        EbsInstanceBlockDeviceSpecificationSchema,
        z
          .any()
          .meta({
            description: 'Use to manage Amazon EBS-specific configuration for this mapping.',
          }),
      )
      .exactOptional(),
    virtualName: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'Use to manage instance ephemeral devices.' }),
      )
      .exactOptional(),
    noDevice: z
      .intersection(
        EmptyStringSchema,
        z.any().meta({ description: 'Use to remove a mapping from the base image.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Defines block device mappings for the instance used to configure your image.',
  })

export type InstanceBlockDeviceMapping = z.infer<typeof InstanceBlockDeviceMappingSchema>

export const InstanceBlockDeviceMappingsSchema = z.array(InstanceBlockDeviceMappingSchema)

export type InstanceBlockDeviceMappings = z.infer<typeof InstanceBlockDeviceMappingsSchema>

export const ContainerRepositoryServiceSchema = z.literal('ECR')

export type ContainerRepositoryService = z.infer<typeof ContainerRepositoryServiceSchema>

export const ResourceAlreadyExistsExceptionSchema = z.any()

export type ResourceAlreadyExistsException = z.infer<typeof ResourceAlreadyExistsExceptionSchema>

export const DistributionConfigurationArnSchema = z
  .string()
  .regex(
    /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):distribution-configuration\/[a-z0-9-_]+$/,
  )

export type DistributionConfigurationArn = z.infer<typeof DistributionConfigurationArnSchema>

export const CreateDistributionConfigurationResponseSchema = z.object({
  requestId: z
    .intersection(
      NonEmptyStringSchema,
      z.any().meta({ description: 'The request ID that uniquely identifies this request.' }),
    )
    .exactOptional(),
  clientToken: z
    .intersection(
      ClientTokenSchema,
      z.any().meta({ description: 'The idempotency token used to make this request idempotent.' }),
    )
    .exactOptional(),
  distributionConfigurationArn: z
    .intersection(
      DistributionConfigurationArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the distribution configuration that was created by this request.',
        }),
    )
    .exactOptional(),
})

export type CreateDistributionConfigurationResponse = z.infer<
  typeof CreateDistributionConfigurationResponseSchema
>

export const AmiNameStringSchema = z
  .string()
  .regex(/^[-_A-Za-z0-9{][-_A-Za-z0-9\s:{}\.]+[-_A-Za-z0-9}]$/)
  .min(1)
  .max(127)

export type AmiNameString = z.infer<typeof AmiNameStringSchema>

export const AccountIdSchema = z.string().regex(/^[0-9]{12}$/)

export type AccountId = z.infer<typeof AccountIdSchema>

export const AccountListSchema = z.array(AccountIdSchema).min(1).max(1536)

export type AccountList = z.infer<typeof AccountListSchema>

export const TagMapSchema = z.record(z.string(), TagValueSchema)

export type TagMap = z.infer<typeof TagMapSchema>

export const StringListSchema = z.array(NonEmptyStringSchema)

export type StringList = z.infer<typeof StringListSchema>

export const OrganizationArnSchema = z
  .string()
  .regex(/^arn:aws[^:]*:organizations::[0-9]{12}:organization\/o-[a-z0-9]{10,32}$/)

export type OrganizationArn = z.infer<typeof OrganizationArnSchema>

export const OrganizationArnListSchema = z.array(OrganizationArnSchema).min(1).max(25)

export type OrganizationArnList = z.infer<typeof OrganizationArnListSchema>

export const OrganizationalUnitArnSchema = z
  .string()
  .regex(
    /^arn:aws[^:]*:organizations::[0-9]{12}:ou\/o-[a-z0-9]{10,32}\/ou-[0-9a-z]{4,32}-[0-9a-z]{8,32}/,
  )

export type OrganizationalUnitArn = z.infer<typeof OrganizationalUnitArnSchema>

export const OrganizationalUnitArnListSchema = z.array(OrganizationalUnitArnSchema).min(1).max(25)

export type OrganizationalUnitArnList = z.infer<typeof OrganizationalUnitArnListSchema>

export const LaunchPermissionConfigurationSchema = z
  .object({
    userIds: z
      .intersection(
        AccountListSchema,
        z.any().meta({ description: 'The Amazon Web Services account ID.' }),
      )
      .exactOptional(),
    userGroups: z
      .intersection(StringListSchema, z.any().meta({ description: 'The name of the group.' }))
      .exactOptional(),
    organizationArns: z
      .intersection(
        OrganizationArnListSchema,
        z
          .any()
          .meta({
            description:
              'The ARN for an Amazon Web Services Organization that you want to share your AMI with. For more information, see <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_introduction.html">What is Organizations?</a>.',
          }),
      )
      .exactOptional(),
    organizationalUnitArns: z
      .intersection(
        OrganizationalUnitArnListSchema,
        z
          .any()
          .meta({
            description:
              'The ARN for an Organizations organizational unit (OU) that you want to share your AMI with. For more information about key concepts for Organizations, see <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_getting-started_concepts.html">Organizations terminology and concepts</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes the configuration for a launch permission. The launch permission modification request is sent to the <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_ModifyImageAttribute.html">Amazon EC2 ModifyImageAttribute</a> API on behalf of the user for each Region they have selected to distribute the AMI. To make an AMI public, set the launch permission authorized accounts to <code>all</code>. See the examples for making an AMI public at <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_ModifyImageAttribute.html">Amazon EC2 ModifyImageAttribute</a>.',
  })

export type LaunchPermissionConfiguration = z.infer<typeof LaunchPermissionConfigurationSchema>

export const AmiDistributionConfigurationSchema = z
  .object({
    name: z
      .intersection(
        AmiNameStringSchema,
        z.any().meta({ description: 'The name of the output AMI.' }),
      )
      .exactOptional(),
    description: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description:
              'The description of the AMI distribution configuration. Minimum and maximum length are in characters.',
          }),
      )
      .exactOptional(),
    targetAccountIds: z
      .intersection(
        AccountListSchema,
        z
          .any()
          .meta({ description: 'The ID of an account to which you want to distribute an image.' }),
      )
      .exactOptional(),
    amiTags: z
      .intersection(
        TagMapSchema,
        z.any().meta({ description: 'The tags to apply to AMIs distributed to this Region.' }),
      )
      .exactOptional(),
    kmsKeyId: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({ description: 'The KMS key identifier used to encrypt the distributed image.' }),
      )
      .exactOptional(),
    launchPermission: z
      .intersection(
        LaunchPermissionConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Launch permissions can be used to configure which Amazon Web Services accounts can use the AMI to launch instances.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Define and configure the output AMIs of the pipeline.' })

export type AmiDistributionConfiguration = z.infer<typeof AmiDistributionConfigurationSchema>

export const TargetContainerRepositorySchema = z
  .object({
    service: z.intersection(
      ContainerRepositoryServiceSchema,
      z.any().meta({ description: 'Specifies the service in which this image was registered.' }),
    ),
    repositoryName: z.intersection(
      NonEmptyStringSchema,
      z
        .any()
        .meta({
          description:
            'The name of the container repository where the output container image is stored. This name is prefixed by the repository location.',
        }),
    ),
  })
  .meta({ description: 'The container repository where the output container image is stored.' })

export type TargetContainerRepository = z.infer<typeof TargetContainerRepositorySchema>

export const ContainerDistributionConfigurationSchema = z
  .object({
    description: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({ description: 'The description of the container distribution configuration.' }),
      )
      .exactOptional(),
    containerTags: z
      .intersection(
        StringListSchema,
        z
          .any()
          .meta({
            description: 'Tags that are attached to the container distribution configuration.',
          }),
      )
      .exactOptional(),
    targetRepository: z.intersection(
      TargetContainerRepositorySchema,
      z
        .any()
        .meta({
          description: 'The destination repository for the container distribution configuration.',
        }),
    ),
  })
  .meta({
    description:
      'Container distribution settings for encryption, licensing, and sharing in a specific Region.',
  })

export type ContainerDistributionConfiguration = z.infer<
  typeof ContainerDistributionConfigurationSchema
>

export const LicenseConfigurationArnSchema = z
  .string()
  .regex(/^arn:aws[^:]*:license-manager:[^:]+:[0-9]{12}:license-configuration:lic-[a-z0-9-_]{32}$/)

export type LicenseConfigurationArn = z.infer<typeof LicenseConfigurationArnSchema>

export const LicenseConfigurationArnListSchema = z
  .array(LicenseConfigurationArnSchema)
  .min(1)
  .max(50)

export type LicenseConfigurationArnList = z.infer<typeof LicenseConfigurationArnListSchema>

export const LaunchTemplateIdSchema = z.string().regex(/^lt-[a-z0-9-_]{17}$/)

export type LaunchTemplateId = z.infer<typeof LaunchTemplateIdSchema>

export const BooleanSchema = z.boolean()

export type Boolean = z.infer<typeof BooleanSchema>

export const LaunchTemplateConfigurationSchema = z
  .object({
    launchTemplateId: z.intersection(
      LaunchTemplateIdSchema,
      z.any().meta({ description: 'Identifies the Amazon EC2 launch template to use.' }),
    ),
    accountId: z
      .intersection(
        AccountIdSchema,
        z.any().meta({ description: 'The account ID that this configuration applies to.' }),
      )
      .exactOptional(),
    setDefaultVersion: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Set the specified Amazon EC2 launch template as the default launch template for the specified account.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Identifies an Amazon EC2 launch template to use for a specific account.' })

export type LaunchTemplateConfiguration = z.infer<typeof LaunchTemplateConfigurationSchema>

export const LaunchTemplateConfigurationListSchema = z
  .array(LaunchTemplateConfigurationSchema)
  .min(1)
  .max(100)

export type LaunchTemplateConfigurationList = z.infer<typeof LaunchTemplateConfigurationListSchema>

export const DiskImageFormatSchema = z.enum(['VMDK', 'RAW', 'VHD'])

export type DiskImageFormat = z.infer<typeof DiskImageFormatSchema>

export const S3ExportConfigurationSchema = z
  .object({
    roleName: z.intersection(
      NonEmptyStringSchema,
      z
        .any()
        .meta({
          description:
            'The name of the role that grants VM Import/Export permission to export images to your S3 bucket.',
        }),
    ),
    diskImageFormat: z.intersection(
      DiskImageFormatSchema,
      z
        .any()
        .meta({
          description:
            '<p>Export the updated image to one of the following supported disk image formats:</p> <ul> <li> <p> <b>Virtual Hard Disk (VHD)</b> – Compatible with Citrix Xen and Microsoft Hyper-V virtualization products.</p> </li> <li> <p> <b>Stream-optimized ESX Virtual Machine Disk (VMDK)</b> – Compatible with VMware ESX and VMware vSphere versions 4, 5, and 6.</p> </li> <li> <p> <b>Raw</b> – Raw format.</p> </li> </ul>',
        }),
    ),
    s3Bucket: z.intersection(
      NonEmptyStringSchema,
      z
        .any()
        .meta({
          description: 'The S3 bucket in which to store the output disk images for your VM.',
        }),
    ),
    s3Prefix: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon S3 path for the bucket where the output disk images for your VM are stored.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Properties that configure export from your build instance to a compatible file format for your VM.',
  })

export type S3ExportConfiguration = z.infer<typeof S3ExportConfigurationSchema>

export const TargetResourceCountSchema = z.int().min(1).max(10000)

export type TargetResourceCount = z.infer<typeof TargetResourceCountSchema>

export const FastLaunchSnapshotConfigurationSchema = z
  .object({
    targetResourceCount: z
      .intersection(
        TargetResourceCountSchema,
        z
          .any()
          .meta({
            description:
              'The number of pre-provisioned snapshots to keep on hand for a fast-launch enabled Windows AMI.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Configuration settings for creating and managing pre-provisioned snapshots for a fast-launch enabled Windows AMI.',
  })

export type FastLaunchSnapshotConfiguration = z.infer<typeof FastLaunchSnapshotConfigurationSchema>

export const MaxParallelLaunchesSchema = z.int().min(1).max(10000)

export type MaxParallelLaunches = z.infer<typeof MaxParallelLaunchesSchema>

export const FastLaunchLaunchTemplateSpecificationSchema = z
  .object({
    launchTemplateId: z
      .intersection(
        LaunchTemplateIdSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the launch template to use for faster launching for a Windows AMI.',
          }),
      )
      .exactOptional(),
    launchTemplateName: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the launch template to use for faster launching for a Windows AMI.',
          }),
      )
      .exactOptional(),
    launchTemplateVersion: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description:
              'The version of the launch template to use for faster launching for a Windows AMI.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Identifies the launch template that the associated Windows AMI uses for launching an instance when faster launching is enabled.</p> <note> <p>You can specify either the <code>launchTemplateName</code> or the <code>launchTemplateId</code>, but not both.</p> </note>',
  })

export type FastLaunchLaunchTemplateSpecification = z.infer<
  typeof FastLaunchLaunchTemplateSpecificationSchema
>

export const FastLaunchConfigurationSchema = z
  .object({
    enabled: z.intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'A Boolean that represents the current state of faster launching for the Windows AMI. Set to <code>true</code> to start using Windows faster launching, or <code>false</code> to stop using it.',
        }),
    ),
    snapshotConfiguration: z
      .intersection(
        FastLaunchSnapshotConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Configuration settings for managing the number of snapshots that are created from pre-provisioned instances for the Windows AMI when faster launching is enabled.',
          }),
      )
      .exactOptional(),
    maxParallelLaunches: z
      .intersection(
        MaxParallelLaunchesSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of parallel instances that are launched for creating resources.',
          }),
      )
      .exactOptional(),
    launchTemplate: z
      .intersection(
        FastLaunchLaunchTemplateSpecificationSchema,
        z
          .any()
          .meta({
            description:
              'The launch template that the fast-launch enabled Windows AMI uses when it launches Windows instances to create pre-provisioned snapshots.',
          }),
      )
      .exactOptional(),
    accountId: z
      .intersection(
        AccountIdSchema,
        z
          .any()
          .meta({ description: 'The owner account ID for the fast-launch enabled Windows AMI.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Define and configure faster launching for output Windows AMIs.' })

export type FastLaunchConfiguration = z.infer<typeof FastLaunchConfigurationSchema>

export const FastLaunchConfigurationListSchema = z
  .array(FastLaunchConfigurationSchema)
  .min(1)
  .max(1000)

export type FastLaunchConfigurationList = z.infer<typeof FastLaunchConfigurationListSchema>

export const DistributionSchema = z
  .object({
    region: z.intersection(
      NonEmptyStringSchema,
      z.any().meta({ description: 'The target Region.' }),
    ),
    amiDistributionConfiguration: z
      .intersection(
        AmiDistributionConfigurationSchema,
        z
          .any()
          .meta({
            description: 'The specific AMI settings; for example, launch permissions or AMI tags.',
          }),
      )
      .exactOptional(),
    containerDistributionConfiguration: z
      .intersection(
        ContainerDistributionConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Container distribution settings for encryption, licensing, and sharing in a specific Region.',
          }),
      )
      .exactOptional(),
    licenseConfigurationArns: z
      .intersection(
        LicenseConfigurationArnListSchema,
        z
          .any()
          .meta({
            description:
              'The License Manager Configuration to associate with the AMI in the specified Region.',
          }),
      )
      .exactOptional(),
    launchTemplateConfigurations: z
      .intersection(
        LaunchTemplateConfigurationListSchema,
        z
          .any()
          .meta({
            description:
              'A group of launchTemplateConfiguration settings that apply to image distribution for specified accounts.',
          }),
      )
      .exactOptional(),
    s3ExportConfiguration: z
      .intersection(
        S3ExportConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Configure export settings to deliver disk images created from your image build, using a file format that is compatible with your VMs in that Region.',
          }),
      )
      .exactOptional(),
    fastLaunchConfigurations: z
      .intersection(
        FastLaunchConfigurationListSchema,
        z
          .any()
          .meta({
            description: 'The Windows faster-launching configurations to use for AMI distribution.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Defines the settings for a specific Region.' })

export type Distribution = z.infer<typeof DistributionSchema>

export const CreateImageResponseSchema = z.object({
  requestId: z
    .intersection(
      NonEmptyStringSchema,
      z.any().meta({ description: 'The request ID that uniquely identifies this request.' }),
    )
    .exactOptional(),
  clientToken: z
    .intersection(
      ClientTokenSchema,
      z.any().meta({ description: 'The idempotency token used to make this request idempotent.' }),
    )
    .exactOptional(),
  imageBuildVersionArn: z
    .intersection(
      ImageBuildVersionArnSchema,
      z
        .any()
        .meta({
          description: 'The Amazon Resource Name (ARN) of the image that this request created.',
        }),
    )
    .exactOptional(),
})

export type CreateImageResponse = z.infer<typeof CreateImageResponseSchema>

export const ImageTestsTimeoutMinutesSchema = z.int().min(60).max(1440)

export type ImageTestsTimeoutMinutes = z.infer<typeof ImageTestsTimeoutMinutesSchema>

export const EcrConfigurationSchema = z
  .object({
    repositoryName: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the container repository that Amazon Inspector scans to identify findings for your container images. The name includes the path for the repository location. If you don’t provide this information, Image Builder creates a repository in your account named <code>image-builder-image-scanning-repository</code> for vulnerability scans of your output container images.',
          }),
      )
      .exactOptional(),
    containerTags: z
      .intersection(
        StringListSchema,
        z
          .any()
          .meta({
            description:
              'Tags for Image Builder to apply to the output container image that &amp;INS; scans. Tags can help you identify and manage your scanned images.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Settings that Image Builder uses to configure the ECR repository and the output container images that Amazon Inspector scans.',
  })

export type EcrConfiguration = z.infer<typeof EcrConfigurationSchema>

export const ImagePipelineArnSchema = z
  .string()
  .regex(/^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image-pipeline\/[a-z0-9-_]+$/)

export type ImagePipelineArn = z.infer<typeof ImagePipelineArnSchema>

export const CreateImagePipelineResponseSchema = z.object({
  requestId: z
    .intersection(
      NonEmptyStringSchema,
      z.any().meta({ description: 'The request ID that uniquely identifies this request.' }),
    )
    .exactOptional(),
  clientToken: z
    .intersection(
      ClientTokenSchema,
      z.any().meta({ description: 'The idempotency token used to make this request idempotent.' }),
    )
    .exactOptional(),
  imagePipelineArn: z
    .intersection(
      ImagePipelineArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the image pipeline that was created by this request.',
        }),
    )
    .exactOptional(),
})

export type CreateImagePipelineResponse = z.infer<typeof CreateImagePipelineResponseSchema>

export const TimezoneSchema = z
  .string()
  .regex(/[a-zA-Z0-9]{2,}(?:\/[a-zA-z0-9-_+]+)*/)
  .min(3)
  .max(100)

export type Timezone = z.infer<typeof TimezoneSchema>

export const PipelineExecutionStartConditionSchema = z.enum([
  'EXPRESSION_MATCH_ONLY',
  'EXPRESSION_MATCH_AND_DEPENDENCY_UPDATES_AVAILABLE',
])

export type PipelineExecutionStartCondition = z.infer<typeof PipelineExecutionStartConditionSchema>

export const ImageRecipeArnSchema = z
  .string()
  .regex(
    /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image-recipe\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+$/,
  )

export type ImageRecipeArn = z.infer<typeof ImageRecipeArnSchema>

export const CreateImageRecipeResponseSchema = z.object({
  requestId: z
    .intersection(
      NonEmptyStringSchema,
      z.any().meta({ description: 'The request ID that uniquely identifies this request.' }),
    )
    .exactOptional(),
  clientToken: z
    .intersection(
      ClientTokenSchema,
      z.any().meta({ description: 'The idempotency token used to make this request idempotent.' }),
    )
    .exactOptional(),
  imageRecipeArn: z
    .intersection(
      ImageRecipeArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the image recipe that was created by this request.',
        }),
    )
    .exactOptional(),
})

export type CreateImageRecipeResponse = z.infer<typeof CreateImageRecipeResponseSchema>

export const SystemsManagerAgentSchema = z
  .object({
    uninstallAfterBuild: z
      .intersection(
        NullableBooleanSchema,
        z
          .any()
          .meta({
            description:
              "Controls whether the Systems Manager agent is removed from your final build image, prior to creating the new AMI. If this is set to true, then the agent is removed from the final image. If it's set to false, then the agent is left in, so that it is included in the new AMI. The default value is false.",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains settings for the Systems Manager agent on your build instance.' })

export type SystemsManagerAgent = z.infer<typeof SystemsManagerAgentSchema>

export const UserDataOverrideSchema = z
  .string()
  .regex(/^(?:[A-Za-z0-9+\/]{4})*(?:[A-Za-z0-9+\/]{2}==|[A-Za-z0-9+\/]{3}=)?$/)
  .min(1)
  .max(21847)

export type UserDataOverride = z.infer<typeof UserDataOverrideSchema>

export const InfrastructureConfigurationArnSchema = z
  .string()
  .regex(
    /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):infrastructure-configuration\/[a-z0-9-_]+$/,
  )

export type InfrastructureConfigurationArn = z.infer<typeof InfrastructureConfigurationArnSchema>

export const CreateInfrastructureConfigurationResponseSchema = z.object({
  requestId: z
    .intersection(
      NonEmptyStringSchema,
      z.any().meta({ description: 'The request ID that uniquely identifies this request.' }),
    )
    .exactOptional(),
  clientToken: z
    .intersection(
      ClientTokenSchema,
      z.any().meta({ description: 'The idempotency token used to make this request idempotent.' }),
    )
    .exactOptional(),
  infrastructureConfigurationArn: z
    .intersection(
      InfrastructureConfigurationArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the infrastructure configuration that was created by this request.',
        }),
    )
    .exactOptional(),
})

export type CreateInfrastructureConfigurationResponse = z.infer<
  typeof CreateInfrastructureConfigurationResponseSchema
>

export const InstanceTypeSchema = z.string()

export type InstanceType = z.infer<typeof InstanceTypeSchema>

export const S3LogsSchema = z
  .object({
    s3BucketName: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The S3 bucket in which to store the logs.' }),
      )
      .exactOptional(),
    s3KeyPrefix: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({ description: 'The Amazon S3 path to the bucket where the logs are stored.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Amazon S3 logging configuration.' })

export type S3Logs = z.infer<typeof S3LogsSchema>

export const HttpTokensSchema = z.string().regex(/optional|required/)

export type HttpTokens = z.infer<typeof HttpTokensSchema>

export const HttpPutResponseHopLimitSchema = z.int().min(1).max(64)

export type HttpPutResponseHopLimit = z.infer<typeof HttpPutResponseHopLimitSchema>

export const DeleteComponentResponseSchema = z.object({
  requestId: z
    .intersection(
      NonEmptyStringSchema,
      z.any().meta({ description: 'The request ID that uniquely identifies this request.' }),
    )
    .exactOptional(),
  componentBuildVersionArn: z
    .intersection(
      ComponentBuildVersionArnSchema,
      z
        .any()
        .meta({ description: 'The ARN of the component build version that this request deleted.' }),
    )
    .exactOptional(),
})

export type DeleteComponentResponse = z.infer<typeof DeleteComponentResponseSchema>

export const ResourceDependencyExceptionSchema = z.any()

export type ResourceDependencyException = z.infer<typeof ResourceDependencyExceptionSchema>

export const DeleteContainerRecipeResponseSchema = z.object({
  requestId: z
    .intersection(
      NonEmptyStringSchema,
      z.any().meta({ description: 'The request ID that uniquely identifies this request.' }),
    )
    .exactOptional(),
  containerRecipeArn: z
    .intersection(
      ContainerRecipeArnSchema,
      z
        .any()
        .meta({
          description: 'The Amazon Resource Name (ARN) of the container recipe that was deleted.',
        }),
    )
    .exactOptional(),
})

export type DeleteContainerRecipeResponse = z.infer<typeof DeleteContainerRecipeResponseSchema>

export const DeleteDistributionConfigurationResponseSchema = z.object({
  requestId: z
    .intersection(
      NonEmptyStringSchema,
      z.any().meta({ description: 'The request ID that uniquely identifies this request.' }),
    )
    .exactOptional(),
  distributionConfigurationArn: z
    .intersection(
      DistributionConfigurationArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the distribution configuration that was deleted.',
        }),
    )
    .exactOptional(),
})

export type DeleteDistributionConfigurationResponse = z.infer<
  typeof DeleteDistributionConfigurationResponseSchema
>

export const DeleteImageResponseSchema = z.object({
  requestId: z
    .intersection(
      NonEmptyStringSchema,
      z.any().meta({ description: 'The request ID that uniquely identifies this request.' }),
    )
    .exactOptional(),
  imageBuildVersionArn: z
    .intersection(
      ImageBuildVersionArnSchema,
      z
        .any()
        .meta({
          description: 'The ARN of the Image Builder image resource that this request deleted.',
        }),
    )
    .exactOptional(),
})

export type DeleteImageResponse = z.infer<typeof DeleteImageResponseSchema>

export const DeleteImagePipelineResponseSchema = z.object({
  requestId: z
    .intersection(
      NonEmptyStringSchema,
      z.any().meta({ description: 'The request ID that uniquely identifies this request.' }),
    )
    .exactOptional(),
  imagePipelineArn: z
    .intersection(
      ImagePipelineArnSchema,
      z
        .any()
        .meta({
          description: 'The Amazon Resource Name (ARN) of the image pipeline that was deleted.',
        }),
    )
    .exactOptional(),
})

export type DeleteImagePipelineResponse = z.infer<typeof DeleteImagePipelineResponseSchema>

export const DeleteImageRecipeResponseSchema = z.object({
  requestId: z
    .intersection(
      NonEmptyStringSchema,
      z.any().meta({ description: 'The request ID that uniquely identifies this request.' }),
    )
    .exactOptional(),
  imageRecipeArn: z
    .intersection(
      ImageRecipeArnSchema,
      z
        .any()
        .meta({
          description: 'The Amazon Resource Name (ARN) of the image recipe that was deleted.',
        }),
    )
    .exactOptional(),
})

export type DeleteImageRecipeResponse = z.infer<typeof DeleteImageRecipeResponseSchema>

export const DeleteInfrastructureConfigurationResponseSchema = z.object({
  requestId: z
    .intersection(
      NonEmptyStringSchema,
      z.any().meta({ description: 'The request ID that uniquely identifies this request.' }),
    )
    .exactOptional(),
  infrastructureConfigurationArn: z
    .intersection(
      InfrastructureConfigurationArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the infrastructure configuration that was deleted.',
        }),
    )
    .exactOptional(),
})

export type DeleteInfrastructureConfigurationResponse = z.infer<
  typeof DeleteInfrastructureConfigurationResponseSchema
>

export const ImageBuilderArnSchema = z
  .string()
  .regex(
    /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):(?:image-recipe|container-recipe|infrastructure-configuration|distribution-configuration|component|image|image-pipeline|workflow\/(?:build|test|distribution))\/[a-z0-9-_]+(?:\/(?:(?:x|[0-9]+)\.(?:x|[0-9]+)\.(?:x|[0-9]+))(?:\/[0-9]+)?)?$/,
  )

export type ImageBuilderArn = z.infer<typeof ImageBuilderArnSchema>

export const ResourceNameSchema = z
  .string()
  .regex(/^[-_A-Za-z-0-9][-_A-Za-z0-9 ]{1,126}[-_A-Za-z-0-9]$/)

export type ResourceName = z.infer<typeof ResourceNameSchema>

export const VersionNumberSchema = z.string().regex(/^[0-9]+\.[0-9]+\.[0-9]+$/)

export type VersionNumber = z.infer<typeof VersionNumberSchema>

export const ComponentTypeSchema = z.enum(['BUILD', 'TEST'])

export type ComponentType = z.infer<typeof ComponentTypeSchema>

export const PlatformSchema = z.enum(['Windows', 'Linux'])

export type Platform = z.infer<typeof PlatformSchema>

export const OsVersionListSchema = z.array(OsVersionSchema).min(1).max(25)

export type OsVersionList = z.infer<typeof OsVersionListSchema>

export const ComponentStatusSchema = z.literal('DEPRECATED')

export type ComponentStatus = z.infer<typeof ComponentStatusSchema>

export const ComponentStateSchema = z
  .object({
    status: z
      .intersection(
        ComponentStatusSchema,
        z.any().meta({ description: 'The current state of the component.' }),
      )
      .exactOptional(),
    reason: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'Describes how or why the component changed state.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A group of fields that describe the current status of components that are no longer active.',
  })

export type ComponentState = z.infer<typeof ComponentStateSchema>

export const ComponentParameterTypeSchema = z
  .string()
  .regex(/^String|Integer|Boolean|StringList$/)
  .min(1)
  .max(20)

export type ComponentParameterType = z.infer<typeof ComponentParameterTypeSchema>

export const ComponentParameterDescriptionSchema = z
  .string()
  .regex(/[^\x00]+/)
  .min(1)
  .max(1024)

export type ComponentParameterDescription = z.infer<typeof ComponentParameterDescriptionSchema>

export const ComponentParameterDetailSchema = z
  .object({
    name: z.intersection(
      ComponentParameterNameSchema,
      z.any().meta({ description: 'The name of this input parameter.' }),
    ),
    type: z.intersection(
      ComponentParameterTypeSchema,
      z
        .any()
        .meta({
          description:
            'The type of input this parameter provides. The currently supported value is "string".',
        }),
    ),
    defaultValue: z
      .intersection(
        ComponentParameterValueListSchema,
        z
          .any()
          .meta({ description: 'The default value of this parameter if no input is provided.' }),
      )
      .exactOptional(),
    description: z
      .intersection(
        ComponentParameterDescriptionSchema,
        z.any().meta({ description: 'Describes this parameter.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Defines a parameter that is used to provide configuration details for the component.',
  })

export type ComponentParameterDetail = z.infer<typeof ComponentParameterDetailSchema>

export const ComponentParameterDetailListSchema = z.array(ComponentParameterDetailSchema)

export type ComponentParameterDetailList = z.infer<typeof ComponentParameterDetailListSchema>

export const ComponentDataSchema = z.string()

export type ComponentData = z.infer<typeof ComponentDataSchema>

export const DateTimeSchema = z.string()

export type DateTime = z.infer<typeof DateTimeSchema>

export const ComponentSchema = z
  .object({
    arn: z
      .intersection(
        ImageBuilderArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the component.' }),
      )
      .exactOptional(),
    name: z
      .intersection(ResourceNameSchema, z.any().meta({ description: 'The name of the component.' }))
      .exactOptional(),
    version: z
      .intersection(
        VersionNumberSchema,
        z.any().meta({ description: 'The version of the component.' }),
      )
      .exactOptional(),
    description: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The description of the component.' }),
      )
      .exactOptional(),
    changeDescription: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The change description of the component.' }),
      )
      .exactOptional(),
    type: z
      .intersection(
        ComponentTypeSchema,
        z
          .any()
          .meta({
            description:
              'The component type specifies whether Image Builder uses the component to build the image or only to test it.',
          }),
      )
      .exactOptional(),
    platform: z
      .intersection(
        PlatformSchema,
        z.any().meta({ description: 'The operating system platform of the component.' }),
      )
      .exactOptional(),
    supportedOsVersions: z
      .intersection(
        OsVersionListSchema,
        z
          .any()
          .meta({
            description:
              'The operating system (OS) version supported by the component. If the OS information is available, Image Builder performs a prefix match against the base image OS version during image recipe creation.',
          }),
      )
      .exactOptional(),
    state: z
      .intersection(
        ComponentStateSchema,
        z
          .any()
          .meta({
            description:
              'Describes the current status of the component. This is used for components that are no longer active.',
          }),
      )
      .exactOptional(),
    parameters: z
      .intersection(
        ComponentParameterDetailListSchema,
        z
          .any()
          .meta({
            description:
              'Contains parameter details for each of the parameters that the component document defined for the component.',
          }),
      )
      .exactOptional(),
    owner: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The owner of the component.' }),
      )
      .exactOptional(),
    data: z
      .intersection(
        ComponentDataSchema,
        z
          .any()
          .meta({
            description: 'Component data contains the YAML document content for the component.',
          }),
      )
      .exactOptional(),
    kmsKeyId: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The KMS key identifier used to encrypt the component.' }),
      )
      .exactOptional(),
    encrypted: z
      .intersection(
        NullableBooleanSchema,
        z.any().meta({ description: 'The encryption status of the component.' }),
      )
      .exactOptional(),
    dateCreated: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'The date that Image Builder created the component.' }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        TagMapSchema,
        z.any().meta({ description: 'The tags that apply to the component.' }),
      )
      .exactOptional(),
    publisher: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description:
              'Contains the name of the publisher if this is a third-party component. Otherwise, this property is empty.',
          }),
      )
      .exactOptional(),
    obfuscate: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether component source is hidden from view in the console, and from component detail results for API, CLI, or SDK operations.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A detailed view of a component.' })

export type Component = z.infer<typeof ComponentSchema>

export const GetComponentResponseSchema = z.object({
  requestId: z
    .intersection(
      NonEmptyStringSchema,
      z.any().meta({ description: 'The request ID that uniquely identifies this request.' }),
    )
    .exactOptional(),
  component: z
    .intersection(
      ComponentSchema,
      z.any().meta({ description: 'The component object associated with the specified ARN.' }),
    )
    .exactOptional(),
})

export type GetComponentResponse = z.infer<typeof GetComponentResponseSchema>

export const ResourcePolicyDocumentSchema = z.string().min(1).max(30000)

export type ResourcePolicyDocument = z.infer<typeof ResourcePolicyDocumentSchema>

export const GetComponentPolicyResponseSchema = z.object({
  requestId: z
    .intersection(
      NonEmptyStringSchema,
      z.any().meta({ description: 'The request ID that uniquely identifies this request.' }),
    )
    .exactOptional(),
  policy: z
    .intersection(
      ResourcePolicyDocumentSchema,
      z.any().meta({ description: 'The component policy.' }),
    )
    .exactOptional(),
})

export type GetComponentPolicyResponse = z.infer<typeof GetComponentPolicyResponseSchema>

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const ContainerTypeSchema = z.literal('DOCKER')

export type ContainerType = z.infer<typeof ContainerTypeSchema>

export const ComponentConfigurationListSchema = z.array(ComponentConfigurationSchema).min(1)

export type ComponentConfigurationList = z.infer<typeof ComponentConfigurationListSchema>

export const InstanceConfigurationSchema = z
  .object({
    image: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description:
              'The AMI ID to use as the base image for a container build and test instance. If not specified, Image Builder will use the appropriate ECS-optimized AMI as a base image.',
          }),
      )
      .exactOptional(),
    blockDeviceMappings: z
      .intersection(
        InstanceBlockDeviceMappingsSchema,
        z
          .any()
          .meta({
            description:
              'Defines the block devices to attach for building an instance from this Image Builder AMI.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Defines a custom base AMI and block device mapping configurations of an instance used for building and testing container images.',
  })

export type InstanceConfiguration = z.infer<typeof InstanceConfigurationSchema>

export const DockerFileTemplateSchema = z.string()

export type DockerFileTemplate = z.infer<typeof DockerFileTemplateSchema>

export const ContainerRecipeSchema = z
  .object({
    arn: z
      .intersection(
        ImageBuilderArnSchema,
        z
          .any()
          .meta({
            description:
              "<p>The Amazon Resource Name (ARN) of the container recipe.</p> <note> <p>Semantic versioning is included in each object's Amazon Resource Name (ARN), at the level that applies to that object as follows:</p> <ol> <li> <p>Versionless ARNs and Name ARNs do not include specific values in any of the nodes. The nodes are either left off entirely, or they are specified as wildcards, for example: x.x.x.</p> </li> <li> <p>Version ARNs have only the first three nodes: &lt;major&gt;.&lt;minor&gt;.&lt;patch&gt;</p> </li> <li> <p>Build version ARNs have all four nodes, and point to a specific build for a specific version of an object.</p> </li> </ol> </note>",
          }),
      )
      .exactOptional(),
    containerType: z
      .intersection(
        ContainerTypeSchema,
        z.any().meta({ description: 'Specifies the type of container, such as Docker.' }),
      )
      .exactOptional(),
    name: z
      .intersection(
        ResourceNameSchema,
        z.any().meta({ description: 'The name of the container recipe.' }),
      )
      .exactOptional(),
    description: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The description of the container recipe.' }),
      )
      .exactOptional(),
    platform: z
      .intersection(
        PlatformSchema,
        z
          .any()
          .meta({
            description: 'The system platform for the container, such as Windows or Linux.',
          }),
      )
      .exactOptional(),
    owner: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The owner of the container recipe.' }),
      )
      .exactOptional(),
    version: z
      .intersection(
        VersionNumberSchema,
        z
          .any()
          .meta({
            description:
              '<p>The semantic version of the container recipe.</p> <note> <p>The semantic version has four nodes: &lt;major&gt;.&lt;minor&gt;.&lt;patch&gt;/&lt;build&gt;. You can assign values for the first three, and can filter on all of them.</p> <p> <b>Assignment:</b> For the first three nodes you can assign any positive integer value, including zero, with an upper limit of 2^30-1, or 1073741823 for each node. Image Builder automatically assigns the build number to the fourth node.</p> <p> <b>Patterns:</b> You can use any numeric pattern that adheres to the assignment requirements for the nodes that you can assign. For example, you might choose a software version pattern, such as 1.0.0, or a date, such as 2021.01.01.</p> <p> <b>Filtering:</b> With semantic versioning, you have the flexibility to use wildcards (x) to specify the most recent versions or nodes when selecting the base image or components for your recipe. When you use a wildcard in any node, all nodes to the right of the first wildcard must also be wildcards.</p> </note>',
          }),
      )
      .exactOptional(),
    components: z
      .intersection(
        ComponentConfigurationListSchema,
        z
          .any()
          .meta({
            description:
              'Build and test components that are included in the container recipe. Recipes require a minimum of one build component, and can have a maximum of 20 build and test components in any combination.',
          }),
      )
      .exactOptional(),
    instanceConfiguration: z
      .intersection(
        InstanceConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'A group of options that can be used to configure an instance for building and testing container images.',
          }),
      )
      .exactOptional(),
    dockerfileTemplateData: z
      .intersection(
        DockerFileTemplateSchema,
        z
          .any()
          .meta({
            description:
              'Dockerfiles are text documents that are used to build Docker containers, and ensure that they contain all of the elements required by the application running inside. The template data consists of contextual variables where Image Builder places build information or scripts, based on your container image recipe.',
          }),
      )
      .exactOptional(),
    kmsKeyId: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description:
              'Identifies which KMS key is used to encrypt the container image for distribution to the target Region.',
          }),
      )
      .exactOptional(),
    encrypted: z
      .intersection(
        NullableBooleanSchema,
        z
          .any()
          .meta({ description: 'A flag that indicates if the target container is encrypted.' }),
      )
      .exactOptional(),
    parentImage: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The base image for the container recipe.' }),
      )
      .exactOptional(),
    dateCreated: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'The date when this container recipe was created.' }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        TagMapSchema,
        z.any().meta({ description: 'Tags that are attached to the container recipe.' }),
      )
      .exactOptional(),
    workingDirectory: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({ description: 'The working directory for use during build and test workflows.' }),
      )
      .exactOptional(),
    targetRepository: z
      .intersection(
        TargetContainerRepositorySchema,
        z.any().meta({ description: 'The destination repository for the container image.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A container recipe.' })

export type ContainerRecipe = z.infer<typeof ContainerRecipeSchema>

export const GetContainerRecipeResponseSchema = z.object({
  requestId: z
    .intersection(
      NonEmptyStringSchema,
      z.any().meta({ description: 'The request ID that uniquely identifies this request.' }),
    )
    .exactOptional(),
  containerRecipe: z
    .intersection(
      ContainerRecipeSchema,
      z.any().meta({ description: 'The container recipe object that is returned.' }),
    )
    .exactOptional(),
})

export type GetContainerRecipeResponse = z.infer<typeof GetContainerRecipeResponseSchema>

export const GetContainerRecipePolicyResponseSchema = z.object({
  requestId: z
    .intersection(
      NonEmptyStringSchema,
      z.any().meta({ description: 'The request ID that uniquely identifies this request.' }),
    )
    .exactOptional(),
  policy: z
    .intersection(
      ResourcePolicyDocumentSchema,
      z.any().meta({ description: 'The container recipe policy object that is returned.' }),
    )
    .exactOptional(),
})

export type GetContainerRecipePolicyResponse = z.infer<
  typeof GetContainerRecipePolicyResponseSchema
>

export const DistributionListSchema = z.array(DistributionSchema)

export type DistributionList = z.infer<typeof DistributionListSchema>

export const DistributionTimeoutMinutesSchema = z.int().min(30).max(720)

export type DistributionTimeoutMinutes = z.infer<typeof DistributionTimeoutMinutesSchema>

export const DistributionConfigurationSchema = z
  .object({
    arn: z
      .intersection(
        ImageBuilderArnSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Resource Name (ARN) of the distribution configuration.',
          }),
      )
      .exactOptional(),
    name: z
      .intersection(
        ResourceNameSchema,
        z.any().meta({ description: 'The name of the distribution configuration.' }),
      )
      .exactOptional(),
    description: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The description of the distribution configuration.' }),
      )
      .exactOptional(),
    distributions: z
      .intersection(
        DistributionListSchema,
        z
          .any()
          .meta({
            description:
              'The distribution objects that apply Region-specific settings for the deployment of the image to targeted Regions.',
          }),
      )
      .exactOptional(),
    timeoutMinutes: z.intersection(
      DistributionTimeoutMinutesSchema,
      z
        .any()
        .meta({
          description: 'The maximum duration in minutes for this distribution configuration.',
        }),
    ),
    dateCreated: z
      .intersection(
        DateTimeSchema,
        z
          .any()
          .meta({ description: 'The date on which this distribution configuration was created.' }),
      )
      .exactOptional(),
    dateUpdated: z
      .intersection(
        DateTimeSchema,
        z
          .any()
          .meta({
            description: 'The date on which this distribution configuration was last updated.',
          }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        TagMapSchema,
        z.any().meta({ description: 'The tags of the distribution configuration.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A distribution configuration.' })

export type DistributionConfiguration = z.infer<typeof DistributionConfigurationSchema>

export const GetDistributionConfigurationResponseSchema = z.object({
  requestId: z
    .intersection(
      NonEmptyStringSchema,
      z.any().meta({ description: 'The request ID that uniquely identifies this request.' }),
    )
    .exactOptional(),
  distributionConfiguration: z
    .intersection(
      DistributionConfigurationSchema,
      z.any().meta({ description: 'The distribution configuration object.' }),
    )
    .exactOptional(),
})

export type GetDistributionConfigurationResponse = z.infer<
  typeof GetDistributionConfigurationResponseSchema
>

export const ImageTypeSchema = z.enum(['AMI', 'DOCKER'])

export type ImageType = z.infer<typeof ImageTypeSchema>

export const ImageStatusSchema = z.enum([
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

export type ImageStatus = z.infer<typeof ImageStatusSchema>

export const ImageStateSchema = z
  .object({
    status: z
      .intersection(ImageStatusSchema, z.any().meta({ description: 'The status of the image.' }))
      .exactOptional(),
    reason: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The reason for the status of the image.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Image status and the reason for that status.' })

export type ImageState = z.infer<typeof ImageStateSchema>

export const AdditionalInstanceConfigurationSchema = z
  .object({
    systemsManagerAgent: z
      .intersection(
        SystemsManagerAgentSchema,
        z
          .any()
          .meta({
            description: 'Contains settings for the Systems Manager agent on your build instance.',
          }),
      )
      .exactOptional(),
    userDataOverride: z
      .intersection(
        UserDataOverrideSchema,
        z
          .any()
          .meta({
            description:
              '<p>Use this property to provide commands or a command script to run when you launch your build instance.</p> <p>The userDataOverride property replaces any commands that Image Builder might have added to ensure that Systems Manager is installed on your Linux build instance. If you override the user data, make sure that you add commands to install Systems Manager, if it is not pre-installed on your base image.</p> <note> <p>The user data is always base 64 encoded. For example, the following commands are encoded as <code>IyEvYmluL2Jhc2gKbWtkaXIgLXAgL3Zhci9iYi8KdG91Y2ggL3Zhci$</code>:</p> <p> <i>#!/bin/bash</i> </p> <p>mkdir -p /var/bb/</p> <p>touch /var</p> </note>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>In addition to your infrastructure configuration, these settings provide an extra layer of control over your build instances. You can also specify commands to run on launch for all of your build instances.</p> <p>Image Builder does not automatically install the Systems Manager agent on Windows instances. If your base image includes the Systems Manager agent, then the AMI that you create will also include the agent. For Linux instances, if the base image does not already include the Systems Manager agent, Image Builder installs it. For Linux instances where Image Builder installs the Systems Manager agent, you can choose whether to keep it for the AMI that you create.</p>',
  })

export type AdditionalInstanceConfiguration = z.infer<typeof AdditionalInstanceConfigurationSchema>

export const ImageRecipeSchema = z
  .object({
    arn: z
      .intersection(
        ImageBuilderArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the image recipe.' }),
      )
      .exactOptional(),
    type: z
      .intersection(
        ImageTypeSchema,
        z
          .any()
          .meta({
            description:
              'Specifies which type of image is created by the recipe - an AMI or a container image.',
          }),
      )
      .exactOptional(),
    name: z
      .intersection(
        ResourceNameSchema,
        z.any().meta({ description: 'The name of the image recipe.' }),
      )
      .exactOptional(),
    description: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The description of the image recipe.' }),
      )
      .exactOptional(),
    platform: z
      .intersection(
        PlatformSchema,
        z.any().meta({ description: 'The platform of the image recipe.' }),
      )
      .exactOptional(),
    owner: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The owner of the image recipe.' }),
      )
      .exactOptional(),
    version: z
      .intersection(
        VersionNumberSchema,
        z.any().meta({ description: 'The version of the image recipe.' }),
      )
      .exactOptional(),
    components: z
      .intersection(
        ComponentConfigurationListSchema,
        z
          .any()
          .meta({
            description:
              'The components that are included in the image recipe. Recipes require a minimum of one build component, and can have a maximum of 20 build and test components in any combination.',
          }),
      )
      .exactOptional(),
    parentImage: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The base image of the image recipe.' }),
      )
      .exactOptional(),
    blockDeviceMappings: z
      .intersection(
        InstanceBlockDeviceMappingsSchema,
        z
          .any()
          .meta({
            description:
              'The block device mappings to apply when creating images from this recipe.',
          }),
      )
      .exactOptional(),
    dateCreated: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'The date on which this image recipe was created.' }),
      )
      .exactOptional(),
    tags: z
      .intersection(TagMapSchema, z.any().meta({ description: 'The tags of the image recipe.' }))
      .exactOptional(),
    workingDirectory: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description: 'The working directory to be used during build and test workflows.',
          }),
      )
      .exactOptional(),
    additionalInstanceConfiguration: z
      .intersection(
        AdditionalInstanceConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Before you create a new AMI, Image Builder launches temporary Amazon EC2 instances to build and test your image configuration. Instance configuration adds a layer of control over those instances. You can define settings and add scripts to run when an instance is launched from your AMI.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An image recipe.' })

export type ImageRecipe = z.infer<typeof ImageRecipeSchema>

export const ArnSchema = z.string()

export type Arn = z.infer<typeof ArnSchema>

export const InstanceTypeListSchema = z.array(InstanceTypeSchema)

export type InstanceTypeList = z.infer<typeof InstanceTypeListSchema>

export const InstanceProfileNameTypeSchema = z
  .string()
  .regex(/^[\w+=,.@-]+$/)
  .min(1)
  .max(256)

export type InstanceProfileNameType = z.infer<typeof InstanceProfileNameTypeSchema>

export const SecurityGroupIdsSchema = z.array(NonEmptyStringSchema)

export type SecurityGroupIds = z.infer<typeof SecurityGroupIdsSchema>

export const LoggingSchema = z
  .object({
    s3Logs: z
      .intersection(
        S3LogsSchema,
        z.any().meta({ description: 'The Amazon S3 logging configuration.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Logging configuration defines where Image Builder uploads your logs.' })

export type Logging = z.infer<typeof LoggingSchema>

export const ResourceTagMapSchema = z.record(z.string(), TagValueSchema)

export type ResourceTagMap = z.infer<typeof ResourceTagMapSchema>

export const InstanceMetadataOptionsSchema = z
  .object({
    httpTokens: z
      .intersection(
        HttpTokensSchema,
        z
          .any()
          .meta({
            description:
              '<p>Indicates whether a signed token header is required for instance metadata retrieval requests. The values affect the response as follows:</p> <ul> <li> <p> <b>required</b> – When you retrieve the IAM role credentials, version 2.0 credentials are returned in all cases.</p> </li> <li> <p> <b>optional</b> – You can include a signed token header in your request to retrieve instance metadata, or you can leave it out. If you include it, version 2.0 credentials are returned for the IAM role. Otherwise, version 1.0 credentials are returned.</p> </li> </ul> <p>The default setting is <b>optional</b>.</p>',
          }),
      )
      .exactOptional(),
    httpPutResponseHopLimit: z
      .intersection(
        HttpPutResponseHopLimitSchema,
        z
          .any()
          .meta({
            description:
              'Limit the number of hops that an instance metadata request can traverse to reach its destination. The default is one hop. However, if HTTP tokens are required, container image builds need a minimum of two hops.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The instance metadata options that apply to the HTTP requests that pipeline builds use to launch EC2 build and test instances. For more information about instance metadata options, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/configuring-instance-metadata-options.html">Configure the instance metadata options</a> in the <i> <i>Amazon EC2 User Guide</i> </i> for Linux instances, or <a href="https://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/configuring-instance-metadata-options.html">Configure the instance metadata options</a> in the <i> <i>Amazon EC2 Windows Guide</i> </i> for Windows instances.',
  })

export type InstanceMetadataOptions = z.infer<typeof InstanceMetadataOptionsSchema>

export const InfrastructureConfigurationSchema = z
  .object({
    arn: z
      .intersection(
        ImageBuilderArnSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Resource Name (ARN) of the infrastructure configuration.',
          }),
      )
      .exactOptional(),
    name: z
      .intersection(
        ResourceNameSchema,
        z.any().meta({ description: 'The name of the infrastructure configuration.' }),
      )
      .exactOptional(),
    description: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The description of the infrastructure configuration.' }),
      )
      .exactOptional(),
    instanceTypes: z
      .intersection(
        InstanceTypeListSchema,
        z.any().meta({ description: 'The instance types of the infrastructure configuration.' }),
      )
      .exactOptional(),
    instanceProfileName: z
      .intersection(
        InstanceProfileNameTypeSchema,
        z.any().meta({ description: 'The instance profile of the infrastructure configuration.' }),
      )
      .exactOptional(),
    securityGroupIds: z
      .intersection(
        SecurityGroupIdsSchema,
        z
          .any()
          .meta({ description: 'The security group IDs of the infrastructure configuration.' }),
      )
      .exactOptional(),
    subnetId: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The subnet ID of the infrastructure configuration.' }),
      )
      .exactOptional(),
    logging: z
      .intersection(
        LoggingSchema,
        z
          .any()
          .meta({ description: 'The logging configuration of the infrastructure configuration.' }),
      )
      .exactOptional(),
    keyPair: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({ description: 'The Amazon EC2 key pair of the infrastructure configuration.' }),
      )
      .exactOptional(),
    terminateInstanceOnFailure: z
      .intersection(
        NullableBooleanSchema,
        z
          .any()
          .meta({
            description:
              'The terminate instance on failure configuration of the infrastructure configuration.',
          }),
      )
      .exactOptional(),
    snsTopicArn: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The Amazon Resource Name (ARN) for the SNS topic to which we send image build event notifications.</p> <note> <p>EC2 Image Builder is unable to send notifications to SNS topics that are encrypted using keys from other accounts. The key that is used to encrypt the SNS topic must reside in the account that the Image Builder service runs under.</p> </note>',
          }),
      )
      .exactOptional(),
    dateCreated: z
      .intersection(
        DateTimeSchema,
        z
          .any()
          .meta({ description: 'The date on which the infrastructure configuration was created.' }),
      )
      .exactOptional(),
    dateUpdated: z
      .intersection(
        DateTimeSchema,
        z
          .any()
          .meta({
            description: 'The date on which the infrastructure configuration was last updated.',
          }),
      )
      .exactOptional(),
    resourceTags: z
      .intersection(
        ResourceTagMapSchema,
        z
          .any()
          .meta({ description: 'The tags attached to the resource created by Image Builder.' }),
      )
      .exactOptional(),
    instanceMetadataOptions: z
      .intersection(
        InstanceMetadataOptionsSchema,
        z
          .any()
          .meta({
            description:
              'The instance metadata option settings for the infrastructure configuration.',
          }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        TagMapSchema,
        z.any().meta({ description: 'The tags of the infrastructure configuration.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Details of the infrastructure configuration.' })

export type InfrastructureConfiguration = z.infer<typeof InfrastructureConfigurationSchema>

export const ImageTestsConfigurationSchema = z
  .object({
    imageTestsEnabled: z
      .intersection(
        NullableBooleanSchema,
        z
          .any()
          .meta({
            description:
              'Determines if tests should run after building the image. Image Builder defaults to enable tests to run following the image build, before image distribution.',
          }),
      )
      .exactOptional(),
    timeoutMinutes: z
      .intersection(
        ImageTestsTimeoutMinutesSchema,
        z
          .any()
          .meta({
            description:
              '<p>The maximum time in minutes that tests are permitted to run.</p> <note> <p>The timeoutMinutes attribute is not currently active. This value is ignored.</p> </note>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Configure image tests for your pipeline build. Tests run after building the image, to verify that the AMI or container image is valid before distributing it.',
  })

export type ImageTestsConfiguration = z.infer<typeof ImageTestsConfigurationSchema>

export const AmiSchema = z
  .object({
    region: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The Amazon Web Services Region of the Amazon EC2 AMI.' }),
      )
      .exactOptional(),
    image: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The AMI ID of the Amazon EC2 AMI.' }),
      )
      .exactOptional(),
    name: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The name of the Amazon EC2 AMI.' }),
      )
      .exactOptional(),
    description: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description:
              'The description of the Amazon EC2 AMI. Minimum and maximum length are in characters.',
          }),
      )
      .exactOptional(),
    state: ImageStateSchema.exactOptional(),
    accountId: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The account ID of the owner of the AMI.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Details of an Amazon EC2 AMI.' })

export type Ami = z.infer<typeof AmiSchema>

export const AmiListSchema = z.array(AmiSchema)

export type AmiList = z.infer<typeof AmiListSchema>

export const ContainerSchema = z
  .object({
    region: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description:
              'Containers and container images are Region-specific. This is the Region context for the container.',
          }),
      )
      .exactOptional(),
    imageUris: z
      .intersection(
        StringListSchema,
        z
          .any()
          .meta({ description: 'A list of URIs for containers created in the context Region.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A container encapsulates the runtime environment for an application.' })

export type Container = z.infer<typeof ContainerSchema>

export const ContainerListSchema = z.array(ContainerSchema)

export type ContainerList = z.infer<typeof ContainerListSchema>

export const OutputResourcesSchema = z
  .object({
    amis: z
      .intersection(
        AmiListSchema,
        z.any().meta({ description: 'The Amazon EC2 AMIs created by this image.' }),
      )
      .exactOptional(),
    containers: z
      .intersection(
        ContainerListSchema,
        z
          .any()
          .meta({
            description:
              'Container images that the pipeline has generated and stored in the output repository.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The resources produced by this image.' })

export type OutputResources = z.infer<typeof OutputResourcesSchema>

export const BuildTypeSchema = z.enum(['USER_INITIATED', 'SCHEDULED', 'IMPORT'])

export type BuildType = z.infer<typeof BuildTypeSchema>

export const ImageSourceSchema = z.enum(['AMAZON_MANAGED', 'AWS_MARKETPLACE', 'IMPORTED', 'CUSTOM'])

export type ImageSource = z.infer<typeof ImageSourceSchema>

export const ImageScanStatusSchema = z.enum([
  'PENDING',
  'SCANNING',
  'COLLECTING',
  'COMPLETED',
  'ABANDONED',
  'FAILED',
  'TIMED_OUT',
])

export type ImageScanStatus = z.infer<typeof ImageScanStatusSchema>

export const ImageScanStateSchema = z
  .object({
    status: z
      .intersection(
        ImageScanStatusSchema,
        z.any().meta({ description: 'The current state of vulnerability scans for the image.' }),
      )
      .exactOptional(),
    reason: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The reason for the scan status for the image.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Shows the vulnerability scan status for a specific image, and the reason for that status.',
  })

export type ImageScanState = z.infer<typeof ImageScanStateSchema>

export const ImageScanningConfigurationSchema = z
  .object({
    imageScanningEnabled: z
      .intersection(
        NullableBooleanSchema,
        z
          .any()
          .meta({
            description:
              'A setting that indicates whether Image Builder keeps a snapshot of the vulnerability scans that Amazon Inspector runs against the build instance when you create a new image.',
          }),
      )
      .exactOptional(),
    ecrConfiguration: z
      .intersection(
        EcrConfigurationSchema,
        z.any().meta({ description: 'Contains Amazon ECR settings for vulnerability scans.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Contains settings for Image Builder image resource and container image scans.',
  })

export type ImageScanningConfiguration = z.infer<typeof ImageScanningConfigurationSchema>

export const ImageSchema = z
  .object({
    arn: z
      .intersection(
        ImageBuilderArnSchema,
        z
          .any()
          .meta({
            description:
              "<p>The Amazon Resource Name (ARN) of the image.</p> <note> <p>Semantic versioning is included in each object's Amazon Resource Name (ARN), at the level that applies to that object as follows:</p> <ol> <li> <p>Versionless ARNs and Name ARNs do not include specific values in any of the nodes. The nodes are either left off entirely, or they are specified as wildcards, for example: x.x.x.</p> </li> <li> <p>Version ARNs have only the first three nodes: &lt;major&gt;.&lt;minor&gt;.&lt;patch&gt;</p> </li> <li> <p>Build version ARNs have all four nodes, and point to a specific build for a specific version of an object.</p> </li> </ol> </note>",
          }),
      )
      .exactOptional(),
    type: z
      .intersection(
        ImageTypeSchema,
        z
          .any()
          .meta({
            description: 'Specifies whether this image produces an AMI or a container image.',
          }),
      )
      .exactOptional(),
    name: z
      .intersection(ResourceNameSchema, z.any().meta({ description: 'The name of the image.' }))
      .exactOptional(),
    version: z
      .intersection(
        VersionNumberSchema,
        z
          .any()
          .meta({
            description:
              '<p>The semantic version of the image.</p> <note> <p>The semantic version has four nodes: &lt;major&gt;.&lt;minor&gt;.&lt;patch&gt;/&lt;build&gt;. You can assign values for the first three, and can filter on all of them.</p> <p> <b>Assignment:</b> For the first three nodes you can assign any positive integer value, including zero, with an upper limit of 2^30-1, or 1073741823 for each node. Image Builder automatically assigns the build number to the fourth node.</p> <p> <b>Patterns:</b> You can use any numeric pattern that adheres to the assignment requirements for the nodes that you can assign. For example, you might choose a software version pattern, such as 1.0.0, or a date, such as 2021.01.01.</p> <p> <b>Filtering:</b> With semantic versioning, you have the flexibility to use wildcards (x) to specify the most recent versions or nodes when selecting the base image or components for your recipe. When you use a wildcard in any node, all nodes to the right of the first wildcard must also be wildcards.</p> </note>',
          }),
      )
      .exactOptional(),
    platform: z
      .intersection(
        PlatformSchema,
        z
          .any()
          .meta({ description: 'The image operating system platform, such as Linux or Windows.' }),
      )
      .exactOptional(),
    enhancedImageMetadataEnabled: z
      .intersection(
        NullableBooleanSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether Image Builder collects additional information about the image, such as the operating system (OS) version and package list.',
          }),
      )
      .exactOptional(),
    osVersion: z
      .intersection(
        OsVersionSchema,
        z
          .any()
          .meta({
            description:
              'The operating system version for instances that launch from this image. For example, Amazon Linux 2, Ubuntu 18, or Microsoft Windows Server 2019.',
          }),
      )
      .exactOptional(),
    state: z
      .intersection(ImageStateSchema, z.any().meta({ description: 'The state of the image.' }))
      .exactOptional(),
    imageRecipe: z
      .intersection(
        ImageRecipeSchema,
        z
          .any()
          .meta({
            description:
              'For images that distribute an AMI, this is the image recipe that Image Builder used to create the image. For container images, this is empty.',
          }),
      )
      .exactOptional(),
    containerRecipe: z
      .intersection(
        ContainerRecipeSchema,
        z
          .any()
          .meta({
            description:
              'For container images, this is the container recipe that Image Builder used to create the image. For images that distribute an AMI, this is empty.',
          }),
      )
      .exactOptional(),
    sourcePipelineName: z
      .intersection(
        ResourceNameSchema,
        z.any().meta({ description: 'The name of the image pipeline that created this image.' }),
      )
      .exactOptional(),
    sourcePipelineArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the image pipeline that created this image.',
          }),
      )
      .exactOptional(),
    infrastructureConfiguration: z
      .intersection(
        InfrastructureConfigurationSchema,
        z
          .any()
          .meta({
            description: 'The infrastructure that Image Builder used to create this image.',
          }),
      )
      .exactOptional(),
    distributionConfiguration: z
      .intersection(
        DistributionConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The distribution configuration that Image Builder used to create this image.',
          }),
      )
      .exactOptional(),
    imageTestsConfiguration: z
      .intersection(
        ImageTestsConfigurationSchema,
        z
          .any()
          .meta({
            description: 'The image tests that ran when that Image Builder created this image.',
          }),
      )
      .exactOptional(),
    dateCreated: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'The date on which Image Builder created this image.' }),
      )
      .exactOptional(),
    outputResources: z
      .intersection(
        OutputResourcesSchema,
        z
          .any()
          .meta({
            description: 'The output resources that Image Builder produces for this image.',
          }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        TagMapSchema,
        z.any().meta({ description: 'The tags that apply to this image.' }),
      )
      .exactOptional(),
    buildType: z
      .intersection(
        BuildTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>Indicates the type of build that created this image. The build can be initiated in the following ways:</p> <ul> <li> <p> <b>USER_INITIATED</b> – A manual pipeline build request.</p> </li> <li> <p> <b>SCHEDULED</b> – A pipeline build initiated by a cron expression in the Image Builder pipeline, or from EventBridge.</p> </li> <li> <p> <b>IMPORT</b> – A VM import created the image to use as the base image for the recipe.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    imageSource: z
      .intersection(
        ImageSourceSchema,
        z
          .any()
          .meta({
            description:
              'The origin of the base image that Image Builder used to build this image.',
          }),
      )
      .exactOptional(),
    scanState: z
      .intersection(
        ImageScanStateSchema,
        z
          .any()
          .meta({
            description: 'Contains information about the current state of scans for this image.',
          }),
      )
      .exactOptional(),
    imageScanningConfiguration: z
      .intersection(
        ImageScanningConfigurationSchema,
        z.any().meta({ description: 'Contains settings for vulnerability scans.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An Image Builder image. You must specify exactly one recipe for the image – either a container recipe (<code>containerRecipe</code>), which creates a container image, or an image recipe (<code>imageRecipe</code>), which creates an AMI.',
  })

export type Image = z.infer<typeof ImageSchema>

export const GetImageResponseSchema = z.object({
  requestId: z
    .intersection(
      NonEmptyStringSchema,
      z.any().meta({ description: 'The request ID that uniquely identifies this request.' }),
    )
    .exactOptional(),
  image: z
    .intersection(ImageSchema, z.any().meta({ description: 'The image object.' }))
    .exactOptional(),
})

export type GetImageResponse = z.infer<typeof GetImageResponseSchema>

export const ScheduleSchema = z
  .object({
    scheduleExpression: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The cron expression determines how often EC2 Image Builder evaluates your <code>pipelineExecutionStartCondition</code>.</p> <p>For information on how to format a cron expression in Image Builder, see <a href="https://docs.aws.amazon.com/imagebuilder/latest/userguide/image-builder-cron.html">Use cron expressions in EC2 Image Builder</a>.</p>',
          }),
      )
      .exactOptional(),
    timezone: z
      .intersection(
        TimezoneSchema,
        z
          .any()
          .meta({
            description:
              'The timezone that applies to the scheduling expression. For example, "Etc/UTC", "America/Los_Angeles" in the <a href="https://www.joda.org/joda-time/timezones.html">IANA timezone format</a>. If not specified this defaults to UTC.',
          }),
      )
      .exactOptional(),
    pipelineExecutionStartCondition: z
      .intersection(
        PipelineExecutionStartConditionSchema,
        z
          .any()
          .meta({
            description:
              'The condition configures when the pipeline should trigger a new image build. When the <code>pipelineExecutionStartCondition</code> is set to <code>EXPRESSION_MATCH_AND_DEPENDENCY_UPDATES_AVAILABLE</code>, and you use semantic version filters on the base image or components in your image recipe, EC2 Image Builder will build a new image only when there are new versions of the image or components in your recipe that match the semantic version filter. When it is set to <code>EXPRESSION_MATCH_ONLY</code>, it will build a new image every time the CRON expression matches the current time. For semantic version syntax, see <a href="https://docs.aws.amazon.com/imagebuilder/latest/APIReference/API_CreateComponent.html">CreateComponent</a> in the <i> EC2 Image Builder API Reference</i>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A schedule configures how often and when a pipeline will automatically create a new image.',
  })

export type Schedule = z.infer<typeof ScheduleSchema>

export const PipelineStatusSchema = z.enum(['DISABLED', 'ENABLED'])

export type PipelineStatus = z.infer<typeof PipelineStatusSchema>

export const ImagePipelineSchema = z
  .object({
    arn: z
      .intersection(
        ImageBuilderArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the image pipeline.' }),
      )
      .exactOptional(),
    name: z
      .intersection(
        ResourceNameSchema,
        z.any().meta({ description: 'The name of the image pipeline.' }),
      )
      .exactOptional(),
    description: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The description of the image pipeline.' }),
      )
      .exactOptional(),
    platform: z
      .intersection(
        PlatformSchema,
        z.any().meta({ description: 'The platform of the image pipeline.' }),
      )
      .exactOptional(),
    enhancedImageMetadataEnabled: z
      .intersection(
        NullableBooleanSchema,
        z
          .any()
          .meta({
            description:
              'Collects additional information about the image being created, including the operating system (OS) version and package list. This information is used to enhance the overall experience of using EC2 Image Builder. Enabled by default.',
          }),
      )
      .exactOptional(),
    imageRecipeArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the image recipe associated with this image pipeline.',
          }),
      )
      .exactOptional(),
    containerRecipeArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the container recipe that is used for this pipeline.',
          }),
      )
      .exactOptional(),
    infrastructureConfigurationArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the infrastructure configuration associated with this image pipeline.',
          }),
      )
      .exactOptional(),
    distributionConfigurationArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the distribution configuration associated with this image pipeline.',
          }),
      )
      .exactOptional(),
    imageTestsConfiguration: z
      .intersection(
        ImageTestsConfigurationSchema,
        z.any().meta({ description: 'The image tests configuration of the image pipeline.' }),
      )
      .exactOptional(),
    schedule: z
      .intersection(
        ScheduleSchema,
        z.any().meta({ description: 'The schedule of the image pipeline.' }),
      )
      .exactOptional(),
    status: z
      .intersection(
        PipelineStatusSchema,
        z.any().meta({ description: 'The status of the image pipeline.' }),
      )
      .exactOptional(),
    dateCreated: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'The date on which this image pipeline was created.' }),
      )
      .exactOptional(),
    dateUpdated: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'The date on which this image pipeline was last updated.' }),
      )
      .exactOptional(),
    dateLastRun: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'This is no longer supported, and does not return a value.' }),
      )
      .exactOptional(),
    dateNextRun: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'This is no longer supported, and does not return a value.' }),
      )
      .exactOptional(),
    tags: z
      .intersection(TagMapSchema, z.any().meta({ description: 'The tags of this image pipeline.' }))
      .exactOptional(),
    imageScanningConfiguration: z
      .intersection(
        ImageScanningConfigurationSchema,
        z.any().meta({ description: 'Contains settings for vulnerability scans.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Details of an image pipeline.' })

export type ImagePipeline = z.infer<typeof ImagePipelineSchema>

export const GetImagePipelineResponseSchema = z.object({
  requestId: z
    .intersection(
      NonEmptyStringSchema,
      z.any().meta({ description: 'The request ID that uniquely identifies this request.' }),
    )
    .exactOptional(),
  imagePipeline: z
    .intersection(ImagePipelineSchema, z.any().meta({ description: 'The image pipeline object.' }))
    .exactOptional(),
})

export type GetImagePipelineResponse = z.infer<typeof GetImagePipelineResponseSchema>

export const GetImagePolicyResponseSchema = z.object({
  requestId: z
    .intersection(
      NonEmptyStringSchema,
      z.any().meta({ description: 'The request ID that uniquely identifies this request.' }),
    )
    .exactOptional(),
  policy: z
    .intersection(
      ResourcePolicyDocumentSchema,
      z.any().meta({ description: 'The image policy object.' }),
    )
    .exactOptional(),
})

export type GetImagePolicyResponse = z.infer<typeof GetImagePolicyResponseSchema>

export const GetImageRecipeResponseSchema = z.object({
  requestId: z
    .intersection(
      NonEmptyStringSchema,
      z.any().meta({ description: 'The request ID that uniquely identifies this request.' }),
    )
    .exactOptional(),
  imageRecipe: z
    .intersection(ImageRecipeSchema, z.any().meta({ description: 'The image recipe object.' }))
    .exactOptional(),
})

export type GetImageRecipeResponse = z.infer<typeof GetImageRecipeResponseSchema>

export const GetImageRecipePolicyResponseSchema = z.object({
  requestId: z
    .intersection(
      NonEmptyStringSchema,
      z.any().meta({ description: 'The request ID that uniquely identifies this request.' }),
    )
    .exactOptional(),
  policy: z
    .intersection(
      ResourcePolicyDocumentSchema,
      z.any().meta({ description: 'The image recipe policy object.' }),
    )
    .exactOptional(),
})

export type GetImageRecipePolicyResponse = z.infer<typeof GetImageRecipePolicyResponseSchema>

export const GetInfrastructureConfigurationResponseSchema = z
  .object({
    requestId: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The request ID that uniquely identifies this request.' }),
      )
      .exactOptional(),
    infrastructureConfiguration: z
      .intersection(
        InfrastructureConfigurationSchema,
        z.any().meta({ description: 'The infrastructure configuration object.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'GetInfrastructureConfiguration response object.' })

export type GetInfrastructureConfigurationResponse = z.infer<
  typeof GetInfrastructureConfigurationResponseSchema
>

export const WorkflowBuildVersionArnSchema = z
  .string()
  .regex(
    /^arn:aws(?:-[a-z]+)*:imagebuilder:[a-z]{2,}(?:-[a-z]+)+-[0-9]+:(?:[0-9]{12}|aws):workflow\/(build|test|distribution)\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+\/[0-9]+$/,
  )
  .max(1024)

export type WorkflowBuildVersionArn = z.infer<typeof WorkflowBuildVersionArnSchema>

export const WorkflowExecutionIdSchema = z
  .string()
  .regex(/^wf-[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/)

export type WorkflowExecutionId = z.infer<typeof WorkflowExecutionIdSchema>

export const WorkflowTypeSchema = z.enum(['BUILD', 'TEST', 'DISTRIBUTION'])

export type WorkflowType = z.infer<typeof WorkflowTypeSchema>

export const WorkflowExecutionStatusSchema = z.enum([
  'PENDING',
  'SKIPPED',
  'RUNNING',
  'COMPLETED',
  'FAILED',
  'ROLLBACK_IN_PROGRESS',
  'ROLLBACK_COMPLETED',
])

export type WorkflowExecutionStatus = z.infer<typeof WorkflowExecutionStatusSchema>

export const WorkflowExecutionMessageSchema = z.string().min(0).max(500)

export type WorkflowExecutionMessage = z.infer<typeof WorkflowExecutionMessageSchema>

export const WorkflowStepCountSchema = z.int()

export type WorkflowStepCount = z.infer<typeof WorkflowStepCountSchema>

export const GetWorkflowExecutionResponseSchema = z.object({
  requestId: z
    .intersection(
      NonEmptyStringSchema,
      z.any().meta({ description: 'The request ID that uniquely identifies this request.' }),
    )
    .exactOptional(),
  workflowBuildVersionArn: z
    .intersection(
      WorkflowBuildVersionArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the build version for the Image Builder workflow resource that defines the specified runtime instance of the workflow.',
        }),
    )
    .exactOptional(),
  workflowExecutionId: z
    .intersection(
      WorkflowExecutionIdSchema,
      z
        .any()
        .meta({
          description:
            'The unique identifier that Image Builder assigned to keep track of runtime details when it ran the workflow.',
        }),
    )
    .exactOptional(),
  imageBuildVersionArn: z
    .intersection(
      ImageBuildVersionArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the image resource build version that the specified runtime instance of the workflow created.',
        }),
    )
    .exactOptional(),
  type: z
    .intersection(
      WorkflowTypeSchema,
      z
        .any()
        .meta({
          description:
            'The type of workflow that Image Builder ran for the specified runtime instance of the workflow.',
        }),
    )
    .exactOptional(),
  status: z
    .intersection(
      WorkflowExecutionStatusSchema,
      z
        .any()
        .meta({
          description:
            'The current runtime status for the specified runtime instance of the workflow.',
        }),
    )
    .exactOptional(),
  message: z
    .intersection(
      WorkflowExecutionMessageSchema,
      z
        .any()
        .meta({
          description:
            'The output message from the specified runtime instance of the workflow, if applicable.',
        }),
    )
    .exactOptional(),
  totalStepCount: z
    .intersection(
      WorkflowStepCountSchema,
      z
        .any()
        .meta({
          description:
            'The total number of steps in the specified runtime instance of the workflow that ran. This number should equal the sum of the step counts for steps that succeeded, were skipped, and failed.',
        }),
    )
    .exactOptional(),
  totalStepsSucceeded: z
    .intersection(
      WorkflowStepCountSchema,
      z
        .any()
        .meta({
          description:
            'A runtime count for the number of steps that ran successfully in the specified runtime instance of the workflow.',
        }),
    )
    .exactOptional(),
  totalStepsFailed: z
    .intersection(
      WorkflowStepCountSchema,
      z
        .any()
        .meta({
          description:
            'A runtime count for the number of steps that failed in the specified runtime instance of the workflow.',
        }),
    )
    .exactOptional(),
  totalStepsSkipped: z
    .intersection(
      WorkflowStepCountSchema,
      z
        .any()
        .meta({
          description:
            'A runtime count for the number of steps that were skipped in the specified runtime instance of the workflow.',
        }),
    )
    .exactOptional(),
  startTime: z
    .intersection(
      DateTimeSchema,
      z
        .any()
        .meta({
          description: 'The timestamp when the specified runtime instance of the workflow started.',
        }),
    )
    .exactOptional(),
  endTime: z
    .intersection(
      DateTimeSchema,
      z
        .any()
        .meta({
          description:
            'The timestamp when the specified runtime instance of the workflow finished.',
        }),
    )
    .exactOptional(),
})

export type GetWorkflowExecutionResponse = z.infer<typeof GetWorkflowExecutionResponseSchema>

export const WorkflowStepExecutionIdSchema = z
  .string()
  .regex(/^step-[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/)

export type WorkflowStepExecutionId = z.infer<typeof WorkflowStepExecutionIdSchema>

export const WorkflowStepNameSchema = z.string().regex(/^[A-Za-z][A-Za-z0-9-_]{1,99}$/)

export type WorkflowStepName = z.infer<typeof WorkflowStepNameSchema>

export const WorkflowStepDescriptionSchema = z.string().min(0).max(500)

export type WorkflowStepDescription = z.infer<typeof WorkflowStepDescriptionSchema>

export const WorkflowStepActionSchema = z.string().regex(/^[A-Za-z][A-Za-z0-9-_]{1,99}$/)

export type WorkflowStepAction = z.infer<typeof WorkflowStepActionSchema>

export const WorkflowStepExecutionStatusSchema = z.enum([
  'PENDING',
  'SKIPPED',
  'RUNNING',
  'COMPLETED',
  'FAILED',
])

export type WorkflowStepExecutionStatus = z.infer<typeof WorkflowStepExecutionStatusSchema>

export const WorkflowStepExecutionRollbackStatusSchema = z.enum([
  'RUNNING',
  'COMPLETED',
  'SKIPPED',
  'FAILED',
])

export type WorkflowStepExecutionRollbackStatus = z.infer<
  typeof WorkflowStepExecutionRollbackStatusSchema
>

export const WorkflowStepMessageSchema = z.string().min(0).max(500)

export type WorkflowStepMessage = z.infer<typeof WorkflowStepMessageSchema>

export const WorkflowStepInputsSchema = z.string()

export type WorkflowStepInputs = z.infer<typeof WorkflowStepInputsSchema>

export const WorkflowStepOutputsSchema = z.string()

export type WorkflowStepOutputs = z.infer<typeof WorkflowStepOutputsSchema>

export const WorkflowStepTimeoutSecondsIntegerSchema = z.int().min(0).max(43200)

export type WorkflowStepTimeoutSecondsInteger = z.infer<
  typeof WorkflowStepTimeoutSecondsIntegerSchema
>

export const GetWorkflowStepExecutionResponseSchema = z.object({
  requestId: z
    .intersection(
      NonEmptyStringSchema,
      z.any().meta({ description: 'The request ID that uniquely identifies this request.' }),
    )
    .exactOptional(),
  stepExecutionId: z
    .intersection(
      WorkflowStepExecutionIdSchema,
      z
        .any()
        .meta({
          description:
            'The unique identifier for the runtime version of the workflow step that you specified in the request.',
        }),
    )
    .exactOptional(),
  workflowBuildVersionArn: z
    .intersection(
      WorkflowBuildVersionArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the build version for the Image Builder workflow resource that defines this workflow step.',
        }),
    )
    .exactOptional(),
  workflowExecutionId: z
    .intersection(
      WorkflowExecutionIdSchema,
      z
        .any()
        .meta({
          description:
            'The unique identifier that Image Builder assigned to keep track of runtime details when it ran the workflow.',
        }),
    )
    .exactOptional(),
  imageBuildVersionArn: z
    .intersection(
      ImageBuildVersionArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the image resource build version that the specified runtime instance of the workflow step creates.',
        }),
    )
    .exactOptional(),
  name: z
    .intersection(
      WorkflowStepNameSchema,
      z
        .any()
        .meta({ description: 'The name of the specified runtime instance of the workflow step.' }),
    )
    .exactOptional(),
  description: z
    .intersection(
      WorkflowStepDescriptionSchema,
      z.any().meta({ description: 'Describes the specified workflow step.' }),
    )
    .exactOptional(),
  action: z
    .intersection(
      WorkflowStepActionSchema,
      z.any().meta({ description: 'The name of the action that the specified step performs.' }),
    )
    .exactOptional(),
  status: z
    .intersection(
      WorkflowStepExecutionStatusSchema,
      z
        .any()
        .meta({
          description: 'The current status for the specified runtime version of the workflow step.',
        }),
    )
    .exactOptional(),
  rollbackStatus: z
    .intersection(
      WorkflowStepExecutionRollbackStatusSchema,
      z
        .any()
        .meta({
          description:
            'Reports on the rollback status of the specified runtime version of the workflow step, if applicable.',
        }),
    )
    .exactOptional(),
  message: z
    .intersection(
      WorkflowStepMessageSchema,
      z
        .any()
        .meta({
          description:
            'The output message from the specified runtime instance of the workflow step, if applicable.',
        }),
    )
    .exactOptional(),
  inputs: z
    .intersection(
      WorkflowStepInputsSchema,
      z
        .any()
        .meta({
          description:
            'Input parameters that Image Builder provided for the specified runtime instance of the workflow step.',
        }),
    )
    .exactOptional(),
  outputs: z
    .intersection(
      WorkflowStepOutputsSchema,
      z
        .any()
        .meta({
          description:
            'The file names that the specified runtime version of the workflow step created as output.',
        }),
    )
    .exactOptional(),
  startTime: z
    .intersection(
      DateTimeSchema,
      z
        .any()
        .meta({
          description:
            'The timestamp when the specified runtime version of the workflow step started.',
        }),
    )
    .exactOptional(),
  endTime: z
    .intersection(
      DateTimeSchema,
      z
        .any()
        .meta({
          description:
            'The timestamp when the specified runtime instance of the workflow step finished.',
        }),
    )
    .exactOptional(),
  onFailure: z
    .intersection(
      NonEmptyStringSchema,
      z.any().meta({ description: 'The action to perform if the workflow step fails.' }),
    )
    .exactOptional(),
  timeoutSeconds: z
    .intersection(
      WorkflowStepTimeoutSecondsIntegerSchema,
      z
        .any()
        .meta({
          description: 'The maximum duration in seconds for this step to complete its action.',
        }),
    )
    .exactOptional(),
})

export type GetWorkflowStepExecutionResponse = z.infer<
  typeof GetWorkflowStepExecutionResponseSchema
>

export const ImportComponentResponseSchema = z.object({
  requestId: z
    .intersection(
      NonEmptyStringSchema,
      z.any().meta({ description: 'The request ID that uniquely identifies this request.' }),
    )
    .exactOptional(),
  clientToken: z
    .intersection(
      ClientTokenSchema,
      z.any().meta({ description: 'The idempotency token used to make this request idempotent.' }),
    )
    .exactOptional(),
  componentBuildVersionArn: z
    .intersection(
      ComponentBuildVersionArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the imported component.' }),
    )
    .exactOptional(),
})

export type ImportComponentResponse = z.infer<typeof ImportComponentResponseSchema>

export const ImportVmImageResponseSchema = z.object({
  requestId: z
    .intersection(
      NonEmptyStringSchema,
      z.any().meta({ description: 'The request ID that uniquely identifies this request.' }),
    )
    .exactOptional(),
  imageArn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the AMI that was created during the VM import process. This AMI is used as the base image for the recipe that imported the VM.',
        }),
    )
    .exactOptional(),
  clientToken: z
    .intersection(
      ClientTokenSchema,
      z.any().meta({ description: 'The idempotency token that was used for this request.' }),
    )
    .exactOptional(),
})

export type ImportVmImageResponse = z.infer<typeof ImportVmImageResponseSchema>

export const ComponentSummarySchema = z
  .object({
    arn: z
      .intersection(
        ImageBuilderArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the component.' }),
      )
      .exactOptional(),
    name: z
      .intersection(ResourceNameSchema, z.any().meta({ description: 'The name of the component.' }))
      .exactOptional(),
    version: z
      .intersection(
        VersionNumberSchema,
        z.any().meta({ description: 'The version of the component.' }),
      )
      .exactOptional(),
    platform: z
      .intersection(
        PlatformSchema,
        z.any().meta({ description: 'The operating system platform of the component.' }),
      )
      .exactOptional(),
    supportedOsVersions: z
      .intersection(
        OsVersionListSchema,
        z
          .any()
          .meta({
            description:
              'The operating system (OS) version that the component supports. If the OS information is available, Image Builder performs a prefix match against the base image OS version during image recipe creation.',
          }),
      )
      .exactOptional(),
    state: z
      .intersection(
        ComponentStateSchema,
        z.any().meta({ description: 'Describes the current status of the component.' }),
      )
      .exactOptional(),
    type: z
      .intersection(
        ComponentTypeSchema,
        z
          .any()
          .meta({
            description:
              'The component type specifies whether Image Builder uses the component to build the image or only to test it.',
          }),
      )
      .exactOptional(),
    owner: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The owner of the component.' }),
      )
      .exactOptional(),
    description: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The description of the component.' }),
      )
      .exactOptional(),
    changeDescription: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description: 'The change description for the current version of the component.',
          }),
      )
      .exactOptional(),
    dateCreated: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'The original creation date of the component.' }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        TagMapSchema,
        z.any().meta({ description: 'The tags that apply to the component.' }),
      )
      .exactOptional(),
    publisher: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description:
              'Contains the name of the publisher if this is a third-party component. Otherwise, this property is empty.',
          }),
      )
      .exactOptional(),
    obfuscate: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether component source is hidden from view in the console, and from component detail results for API, CLI, or SDK operations.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A high-level summary of a component.' })

export type ComponentSummary = z.infer<typeof ComponentSummarySchema>

export const ComponentSummaryListSchema = z.array(ComponentSummarySchema)

export type ComponentSummaryList = z.infer<typeof ComponentSummaryListSchema>

export const PaginationTokenSchema = z.string().min(1).max(65535)

export type PaginationToken = z.infer<typeof PaginationTokenSchema>

export const ListComponentBuildVersionsResponseSchema = z.object({
  requestId: z
    .intersection(
      NonEmptyStringSchema,
      z.any().meta({ description: 'The request ID that uniquely identifies this request.' }),
    )
    .exactOptional(),
  componentSummaryList: z
    .intersection(
      ComponentSummaryListSchema,
      z
        .any()
        .meta({
          description: 'The list of component summaries for the specified semantic version.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            "The next token used for paginated responses. When this field isn't empty, there are additional elements that the service has'ot included in this request. Use this token with the next request to retrieve additional objects.",
        }),
    )
    .exactOptional(),
})

export type ListComponentBuildVersionsResponse = z.infer<
  typeof ListComponentBuildVersionsResponseSchema
>

export const InvalidPaginationTokenExceptionSchema = z.any()

export type InvalidPaginationTokenException = z.infer<typeof InvalidPaginationTokenExceptionSchema>

export const ComponentVersionSchema = z
  .object({
    arn: z
      .intersection(
        ImageBuilderArnSchema,
        z
          .any()
          .meta({
            description:
              "<p>The Amazon Resource Name (ARN) of the component.</p> <note> <p>Semantic versioning is included in each object's Amazon Resource Name (ARN), at the level that applies to that object as follows:</p> <ol> <li> <p>Versionless ARNs and Name ARNs do not include specific values in any of the nodes. The nodes are either left off entirely, or they are specified as wildcards, for example: x.x.x.</p> </li> <li> <p>Version ARNs have only the first three nodes: &lt;major&gt;.&lt;minor&gt;.&lt;patch&gt;</p> </li> <li> <p>Build version ARNs have all four nodes, and point to a specific build for a specific version of an object.</p> </li> </ol> </note>",
          }),
      )
      .exactOptional(),
    name: z
      .intersection(ResourceNameSchema, z.any().meta({ description: 'The name of the component.' }))
      .exactOptional(),
    version: z
      .intersection(
        VersionNumberSchema,
        z
          .any()
          .meta({
            description:
              '<p>The semantic version of the component.</p> <note> <p>The semantic version has four nodes: &lt;major&gt;.&lt;minor&gt;.&lt;patch&gt;/&lt;build&gt;. You can assign values for the first three, and can filter on all of them.</p> <p> <b>Assignment:</b> For the first three nodes you can assign any positive integer value, including zero, with an upper limit of 2^30-1, or 1073741823 for each node. Image Builder automatically assigns the build number to the fourth node.</p> <p> <b>Patterns:</b> You can use any numeric pattern that adheres to the assignment requirements for the nodes that you can assign. For example, you might choose a software version pattern, such as 1.0.0, or a date, such as 2021.01.01.</p> <p> <b>Filtering:</b> With semantic versioning, you have the flexibility to use wildcards (x) to specify the most recent versions or nodes when selecting the base image or components for your recipe. When you use a wildcard in any node, all nodes to the right of the first wildcard must also be wildcards.</p> </note>',
          }),
      )
      .exactOptional(),
    description: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The description of the component.' }),
      )
      .exactOptional(),
    platform: z
      .intersection(PlatformSchema, z.any().meta({ description: 'The platform of the component.' }))
      .exactOptional(),
    supportedOsVersions: z
      .intersection(
        OsVersionListSchema,
        z
          .any()
          .meta({
            description:
              'he operating system (OS) version supported by the component. If the OS information is available, a prefix match is performed against the base image OS version during image recipe creation.',
          }),
      )
      .exactOptional(),
    type: z
      .intersection(
        ComponentTypeSchema,
        z
          .any()
          .meta({
            description:
              'The type of the component denotes whether the component is used to build the image or only to test it.',
          }),
      )
      .exactOptional(),
    owner: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The owner of the component.' }),
      )
      .exactOptional(),
    dateCreated: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'The date that the component was created.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The defining characteristics of a specific version of an Amazon Web Services TOE component.',
  })

export type ComponentVersion = z.infer<typeof ComponentVersionSchema>

export const ComponentVersionListSchema = z.array(ComponentVersionSchema)

export type ComponentVersionList = z.infer<typeof ComponentVersionListSchema>

export const ListComponentsResponseSchema = z.object({
  requestId: z
    .intersection(
      NonEmptyStringSchema,
      z.any().meta({ description: 'The request ID that uniquely identifies this request.' }),
    )
    .exactOptional(),
  componentVersionList: z
    .intersection(
      ComponentVersionListSchema,
      z
        .any()
        .meta({
          description:
            '<p>The list of component semantic versions.</p> <note> <p>The semantic version has four nodes: &lt;major&gt;.&lt;minor&gt;.&lt;patch&gt;/&lt;build&gt;. You can assign values for the first three, and can filter on all of them.</p> </note>',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            "The next token used for paginated responses. When this field isn't empty, there are additional elements that the service has'ot included in this request. Use this token with the next request to retrieve additional objects.",
        }),
    )
    .exactOptional(),
})

export type ListComponentsResponse = z.infer<typeof ListComponentsResponseSchema>

export const FilterNameSchema = z.string().regex(/^[a-zA-Z]{1,1024}$/)

export type FilterName = z.infer<typeof FilterNameSchema>

export const FilterValueSchema = z.string().regex(/^[0-9a-zA-Z.\/_ :-]{1,1024}$/)

export type FilterValue = z.infer<typeof FilterValueSchema>

export const FilterValuesSchema = z.array(FilterValueSchema).min(1).max(10)

export type FilterValues = z.infer<typeof FilterValuesSchema>

export const FilterSchema = z
  .object({
    name: z
      .intersection(
        FilterNameSchema,
        z.any().meta({ description: 'The name of the filter. Filter names are case-sensitive.' }),
      )
      .exactOptional(),
    values: z
      .intersection(
        FilterValuesSchema,
        z.any().meta({ description: 'The filter values. Filter values are case-sensitive.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A filter name and value pair that is used to return a more specific list of results from a list operation. Filters can be used to match a set of resources by specific criteria, such as tags, attributes, or IDs.',
  })

export type Filter = z.infer<typeof FilterSchema>

export const ContainerRecipeSummarySchema = z
  .object({
    arn: z
      .intersection(
        ImageBuilderArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the container recipe.' }),
      )
      .exactOptional(),
    containerType: z
      .intersection(
        ContainerTypeSchema,
        z.any().meta({ description: 'Specifies the type of container, such as "Docker".' }),
      )
      .exactOptional(),
    name: z
      .intersection(
        ResourceNameSchema,
        z.any().meta({ description: 'The name of the container recipe.' }),
      )
      .exactOptional(),
    platform: z
      .intersection(
        PlatformSchema,
        z
          .any()
          .meta({
            description: 'The system platform for the container, such as Windows or Linux.',
          }),
      )
      .exactOptional(),
    owner: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The owner of the container recipe.' }),
      )
      .exactOptional(),
    parentImage: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The base image for the container recipe.' }),
      )
      .exactOptional(),
    dateCreated: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'The date when this container recipe was created.' }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        TagMapSchema,
        z.any().meta({ description: 'Tags that are attached to the container recipe.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A summary of a container recipe' })

export type ContainerRecipeSummary = z.infer<typeof ContainerRecipeSummarySchema>

export const ContainerRecipeSummaryListSchema = z.array(ContainerRecipeSummarySchema)

export type ContainerRecipeSummaryList = z.infer<typeof ContainerRecipeSummaryListSchema>

export const ListContainerRecipesResponseSchema = z.object({
  requestId: z
    .intersection(
      NonEmptyStringSchema,
      z.any().meta({ description: 'The request ID that uniquely identifies this request.' }),
    )
    .exactOptional(),
  containerRecipeSummaryList: z
    .intersection(
      ContainerRecipeSummaryListSchema,
      z.any().meta({ description: 'The list of container recipes returned for the request.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NonEmptyStringSchema,
      z
        .any()
        .meta({
          description:
            "The next token used for paginated responses. When this field isn't empty, there are additional elements that the service has'ot included in this request. Use this token with the next request to retrieve additional objects.",
        }),
    )
    .exactOptional(),
})

export type ListContainerRecipesResponse = z.infer<typeof ListContainerRecipesResponseSchema>

export const RegionListSchema = z.array(NonEmptyStringSchema)

export type RegionList = z.infer<typeof RegionListSchema>

export const DistributionConfigurationSummarySchema = z
  .object({
    arn: z
      .intersection(
        ImageBuilderArnSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Resource Name (ARN) of the distribution configuration.',
          }),
      )
      .exactOptional(),
    name: z
      .intersection(
        ResourceNameSchema,
        z.any().meta({ description: 'The name of the distribution configuration.' }),
      )
      .exactOptional(),
    description: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The description of the distribution configuration.' }),
      )
      .exactOptional(),
    dateCreated: z
      .intersection(
        DateTimeSchema,
        z
          .any()
          .meta({ description: 'The date on which the distribution configuration was created.' }),
      )
      .exactOptional(),
    dateUpdated: z
      .intersection(
        DateTimeSchema,
        z
          .any()
          .meta({ description: 'The date on which the distribution configuration was updated.' }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        TagMapSchema,
        z.any().meta({ description: 'The tags associated with the distribution configuration.' }),
      )
      .exactOptional(),
    regions: z
      .intersection(
        RegionListSchema,
        z
          .any()
          .meta({ description: 'A list of Regions where the container image is distributed to.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A high-level overview of a distribution configuration.' })

export type DistributionConfigurationSummary = z.infer<
  typeof DistributionConfigurationSummarySchema
>

export const DistributionConfigurationSummaryListSchema = z.array(
  DistributionConfigurationSummarySchema,
)

export type DistributionConfigurationSummaryList = z.infer<
  typeof DistributionConfigurationSummaryListSchema
>

export const ListDistributionConfigurationsResponseSchema = z.object({
  requestId: z
    .intersection(
      NonEmptyStringSchema,
      z.any().meta({ description: 'The request ID that uniquely identifies this request.' }),
    )
    .exactOptional(),
  distributionConfigurationSummaryList: z
    .intersection(
      DistributionConfigurationSummaryListSchema,
      z.any().meta({ description: 'The list of distributions.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            "The next token used for paginated responses. When this field isn't empty, there are additional elements that the service has'ot included in this request. Use this token with the next request to retrieve additional objects.",
        }),
    )
    .exactOptional(),
})

export type ListDistributionConfigurationsResponse = z.infer<
  typeof ListDistributionConfigurationsResponseSchema
>

export const ImageSummarySchema = z
  .object({
    arn: z
      .intersection(
        ImageBuilderArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the image.' }),
      )
      .exactOptional(),
    name: z
      .intersection(ResourceNameSchema, z.any().meta({ description: 'The name of the image.' }))
      .exactOptional(),
    type: z
      .intersection(
        ImageTypeSchema,
        z
          .any()
          .meta({
            description: 'Specifies whether this image produces an AMI or a container image.',
          }),
      )
      .exactOptional(),
    version: z
      .intersection(VersionNumberSchema, z.any().meta({ description: 'The version of the image.' }))
      .exactOptional(),
    platform: z
      .intersection(
        PlatformSchema,
        z
          .any()
          .meta({ description: 'The image operating system platform, such as Linux or Windows.' }),
      )
      .exactOptional(),
    osVersion: z
      .intersection(
        OsVersionSchema,
        z
          .any()
          .meta({
            description:
              'The operating system version of the instances that launch from this image. For example, Amazon Linux 2, Ubuntu 18, or Microsoft Windows Server 2019.',
          }),
      )
      .exactOptional(),
    state: z
      .intersection(ImageStateSchema, z.any().meta({ description: 'The state of the image.' }))
      .exactOptional(),
    owner: z
      .intersection(NonEmptyStringSchema, z.any().meta({ description: 'The owner of the image.' }))
      .exactOptional(),
    dateCreated: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'The date on which Image Builder created this image.' }),
      )
      .exactOptional(),
    outputResources: z
      .intersection(
        OutputResourcesSchema,
        z
          .any()
          .meta({
            description:
              'The output resources that Image Builder produced when it created this image.',
          }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        TagMapSchema,
        z.any().meta({ description: 'The tags that apply to this image.' }),
      )
      .exactOptional(),
    buildType: z
      .intersection(
        BuildTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>Indicates the type of build that created this image. The build can be initiated in the following ways:</p> <ul> <li> <p> <b>USER_INITIATED</b> – A manual pipeline build request.</p> </li> <li> <p> <b>SCHEDULED</b> – A pipeline build initiated by a cron expression in the Image Builder pipeline, or from EventBridge.</p> </li> <li> <p> <b>IMPORT</b> – A VM import created the image to use as the base image for the recipe.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    imageSource: z
      .intersection(
        ImageSourceSchema,
        z
          .any()
          .meta({
            description:
              'The origin of the base image that Image Builder used to build this image.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An image summary.' })

export type ImageSummary = z.infer<typeof ImageSummarySchema>

export const ImageSummaryListSchema = z.array(ImageSummarySchema)

export type ImageSummaryList = z.infer<typeof ImageSummaryListSchema>

export const ListImageBuildVersionsResponseSchema = z.object({
  requestId: z
    .intersection(
      NonEmptyStringSchema,
      z.any().meta({ description: 'The request ID that uniquely identifies this request.' }),
    )
    .exactOptional(),
  imageSummaryList: z
    .intersection(
      ImageSummaryListSchema,
      z.any().meta({ description: 'The list of image build versions.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            "The next token used for paginated responses. When this field isn't empty, there are additional elements that the service has'ot included in this request. Use this token with the next request to retrieve additional objects.",
        }),
    )
    .exactOptional(),
})

export type ListImageBuildVersionsResponse = z.infer<typeof ListImageBuildVersionsResponseSchema>

export const ImagePackageSchema = z
  .object({
    packageName: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the package as reported to the operating system package manager.',
          }),
      )
      .exactOptional(),
    packageVersion: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description:
              'The version of the package as reported to the operating system package manager.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents a package installed on an Image Builder image.' })

export type ImagePackage = z.infer<typeof ImagePackageSchema>

export const ImagePackageListSchema = z.array(ImagePackageSchema)

export type ImagePackageList = z.infer<typeof ImagePackageListSchema>

export const ListImagePackagesResponseSchema = z.object({
  requestId: z
    .intersection(
      NonEmptyStringSchema,
      z.any().meta({ description: 'The request ID that uniquely identifies this request.' }),
    )
    .exactOptional(),
  imagePackageList: z
    .intersection(
      ImagePackageListSchema,
      z.any().meta({ description: 'The list of Image Packages returned in the response.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            "The next token used for paginated responses. When this field isn't empty, there are additional elements that the service has'ot included in this request. Use this token with the next request to retrieve additional objects.",
        }),
    )
    .exactOptional(),
})

export type ListImagePackagesResponse = z.infer<typeof ListImagePackagesResponseSchema>

export const ListImagePipelineImagesResponseSchema = z.object({
  requestId: z
    .intersection(
      NonEmptyStringSchema,
      z.any().meta({ description: 'The request ID that uniquely identifies this request.' }),
    )
    .exactOptional(),
  imageSummaryList: z
    .intersection(
      ImageSummaryListSchema,
      z.any().meta({ description: 'The list of images built by this pipeline.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            "The next token used for paginated responses. When this field isn't empty, there are additional elements that the service has'ot included in this request. Use this token with the next request to retrieve additional objects.",
        }),
    )
    .exactOptional(),
})

export type ListImagePipelineImagesResponse = z.infer<typeof ListImagePipelineImagesResponseSchema>

export const ImagePipelineListSchema = z.array(ImagePipelineSchema)

export type ImagePipelineList = z.infer<typeof ImagePipelineListSchema>

export const ListImagePipelinesResponseSchema = z.object({
  requestId: z
    .intersection(
      NonEmptyStringSchema,
      z.any().meta({ description: 'The request ID that uniquely identifies this request.' }),
    )
    .exactOptional(),
  imagePipelineList: z
    .intersection(
      ImagePipelineListSchema,
      z.any().meta({ description: 'The list of image pipelines.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            "The next token used for paginated responses. When this field isn't empty, there are additional elements that the service has'ot included in this request. Use this token with the next request to retrieve additional objects.",
        }),
    )
    .exactOptional(),
})

export type ListImagePipelinesResponse = z.infer<typeof ListImagePipelinesResponseSchema>

export const ImageRecipeSummarySchema = z
  .object({
    arn: z
      .intersection(
        ImageBuilderArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the image recipe.' }),
      )
      .exactOptional(),
    name: z
      .intersection(
        ResourceNameSchema,
        z.any().meta({ description: 'The name of the image recipe.' }),
      )
      .exactOptional(),
    platform: z
      .intersection(
        PlatformSchema,
        z.any().meta({ description: 'The platform of the image recipe.' }),
      )
      .exactOptional(),
    owner: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The owner of the image recipe.' }),
      )
      .exactOptional(),
    parentImage: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The base image of the image recipe.' }),
      )
      .exactOptional(),
    dateCreated: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'The date on which this image recipe was created.' }),
      )
      .exactOptional(),
    tags: z
      .intersection(TagMapSchema, z.any().meta({ description: 'The tags of the image recipe.' }))
      .exactOptional(),
  })
  .meta({ description: 'A summary of an image recipe.' })

export type ImageRecipeSummary = z.infer<typeof ImageRecipeSummarySchema>

export const ImageRecipeSummaryListSchema = z.array(ImageRecipeSummarySchema)

export type ImageRecipeSummaryList = z.infer<typeof ImageRecipeSummaryListSchema>

export const ListImageRecipesResponseSchema = z.object({
  requestId: z
    .intersection(
      NonEmptyStringSchema,
      z.any().meta({ description: 'The request ID that uniquely identifies this request.' }),
    )
    .exactOptional(),
  imageRecipeSummaryList: z
    .intersection(
      ImageRecipeSummaryListSchema,
      z.any().meta({ description: 'The list of image pipelines.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            "The next token used for paginated responses. When this field isn't empty, there are additional elements that the service has'ot included in this request. Use this token with the next request to retrieve additional objects.",
        }),
    )
    .exactOptional(),
})

export type ListImageRecipesResponse = z.infer<typeof ListImageRecipesResponseSchema>

export const SeverityCountNumberSchema = z.int()

export type SeverityCountNumber = z.infer<typeof SeverityCountNumberSchema>

export const SeverityCountsSchema = z
  .object({
    all: z
      .intersection(
        SeverityCountNumberSchema,
        z
          .any()
          .meta({
            description:
              'The total number of findings across all severity levels for the specified filter.',
          }),
      )
      .exactOptional(),
    critical: z
      .intersection(
        SeverityCountNumberSchema,
        z
          .any()
          .meta({
            description: 'The number of critical severity findings for the specified filter.',
          }),
      )
      .exactOptional(),
    high: z
      .intersection(
        SeverityCountNumberSchema,
        z
          .any()
          .meta({ description: 'The number of high severity findings for the specified filter.' }),
      )
      .exactOptional(),
    medium: z
      .intersection(
        SeverityCountNumberSchema,
        z
          .any()
          .meta({
            description: 'The number of medium severity findings for the specified filter.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Includes counts by severity level for medium severity and higher level findings, plus a total for all of the findings for the specified filter.',
  })

export type SeverityCounts = z.infer<typeof SeverityCountsSchema>

export const AccountAggregationSchema = z
  .object({
    accountId: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description: 'Identifies the account that owns the aggregated resource findings.',
          }),
      )
      .exactOptional(),
    severityCounts: z
      .intersection(
        SeverityCountsSchema,
        z
          .any()
          .meta({
            description:
              'Counts by severity level for medium severity and higher level findings, plus a total for all of the findings.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains counts of vulnerability findings from image scans that run when you create new Image Builder images, or build new versions of existing images. The vulnerability counts are grouped by severity level. The counts are aggregated across resources to create the final tally for the account that owns them.',
  })

export type AccountAggregation = z.infer<typeof AccountAggregationSchema>

export const ImageAggregationSchema = z
  .object({
    imageBuildVersionArn: z
      .intersection(
        ImageBuildVersionArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) that identifies the image for this aggregation.',
          }),
      )
      .exactOptional(),
    severityCounts: z
      .intersection(
        SeverityCountsSchema,
        z
          .any()
          .meta({
            description:
              'Counts by severity level for medium severity and higher level findings, plus a total for all of the findings for the specified image.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains vulnerability counts for a specific image.' })

export type ImageAggregation = z.infer<typeof ImageAggregationSchema>

export const ImagePipelineAggregationSchema = z
  .object({
    imagePipelineArn: z
      .intersection(
        ImagePipelineArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) that identifies the image pipeline for this aggregation.',
          }),
      )
      .exactOptional(),
    severityCounts: z
      .intersection(
        SeverityCountsSchema,
        z
          .any()
          .meta({
            description:
              'Counts by severity level for medium severity and higher level findings, plus a total for all of the findings for the specified image pipeline.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains vulnerability counts for a specific image pipeline.' })

export type ImagePipelineAggregation = z.infer<typeof ImagePipelineAggregationSchema>

export const VulnerabilityIdAggregationSchema = z
  .object({
    vulnerabilityId: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The vulnerability Id for this set of counts.' }),
      )
      .exactOptional(),
    severityCounts: z
      .intersection(
        SeverityCountsSchema,
        z
          .any()
          .meta({
            description:
              'Counts by severity level for medium severity and higher level findings, plus a total for all of the findings for the specified vulnerability.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Includes counts of image and pipeline resource findings by vulnerability.',
  })

export type VulnerabilityIdAggregation = z.infer<typeof VulnerabilityIdAggregationSchema>

export const ImageScanFindingAggregationSchema = z
  .object({
    accountAggregation: z
      .intersection(
        AccountAggregationSchema,
        z
          .any()
          .meta({
            description: 'Returns an object that contains severity counts based on an account ID.',
          }),
      )
      .exactOptional(),
    imageAggregation: z
      .intersection(
        ImageAggregationSchema,
        z
          .any()
          .meta({
            description:
              'Returns an object that contains severity counts based on the Amazon Resource Name (ARN) for a specific image.',
          }),
      )
      .exactOptional(),
    imagePipelineAggregation: z
      .intersection(
        ImagePipelineAggregationSchema,
        z
          .any()
          .meta({
            description:
              'Returns an object that contains severity counts based on an image pipeline ARN.',
          }),
      )
      .exactOptional(),
    vulnerabilityIdAggregation: z
      .intersection(
        VulnerabilityIdAggregationSchema,
        z
          .any()
          .meta({
            description:
              'Returns an object that contains severity counts based on vulnerability ID.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'This returns exactly one type of aggregation, based on the filter that Image Builder applies in its API action.',
  })

export type ImageScanFindingAggregation = z.infer<typeof ImageScanFindingAggregationSchema>

export const ImageScanFindingAggregationsListSchema = z.array(ImageScanFindingAggregationSchema)

export type ImageScanFindingAggregationsList = z.infer<
  typeof ImageScanFindingAggregationsListSchema
>

export const ListImageScanFindingAggregationsResponseSchema = z.object({
  requestId: z
    .intersection(
      NonEmptyStringSchema,
      z.any().meta({ description: 'The request ID that uniquely identifies this request.' }),
    )
    .exactOptional(),
  aggregationType: z
    .intersection(
      NonEmptyStringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The aggregation type specifies what type of key is used to group the image scan findings. Image Builder returns results based on the request filter. If you didn\'t specify a filter in the request, the type defaults to <code>accountId</code>.</p> <p class="title"> <b>Aggregation types</b> </p> <ul> <li> <p>accountId</p> </li> <li> <p>imageBuildVersionArn</p> </li> <li> <p>imagePipelineArn</p> </li> <li> <p>vulnerabilityId</p> </li> </ul> <p>Each aggregation includes counts by severity level for medium severity and higher level findings, plus a total for all of the findings for each key value.</p>',
        }),
    )
    .exactOptional(),
  responses: z
    .intersection(
      ImageScanFindingAggregationsListSchema,
      z
        .any()
        .meta({
          description:
            'An array of image scan finding aggregations that match the filter criteria.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            "The next token used for paginated responses. When this field isn't empty, there are additional elements that the service has'ot included in this request. Use this token with the next request to retrieve additional objects.",
        }),
    )
    .exactOptional(),
})

export type ListImageScanFindingAggregationsResponse = z.infer<
  typeof ListImageScanFindingAggregationsResponseSchema
>

export const RemediationRecommendationSchema = z
  .object({
    text: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The recommended course of action to remediate the finding.' }),
      )
      .exactOptional(),
    url: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description:
              'A link to more information about the recommended remediation for this vulnerability.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Details about the recommended course of action to remediate the finding.' })

export type RemediationRecommendation = z.infer<typeof RemediationRecommendationSchema>

export const RemediationSchema = z
  .object({
    recommendation: z
      .intersection(
        RemediationRecommendationSchema,
        z
          .any()
          .meta({
            description:
              'An object that contains information about the recommended course of action to remediate the finding.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about how to remediate a finding.' })

export type Remediation = z.infer<typeof RemediationSchema>

export const DateTimeTimestampSchema = z.iso.datetime({ offset: true })

export type DateTimeTimestamp = z.infer<typeof DateTimeTimestampSchema>

export const NonNegativeDoubleSchema = z.number().min(0)

export type NonNegativeDouble = z.infer<typeof NonNegativeDoubleSchema>

export const CvssScoreAdjustmentSchema = z
  .object({
    metric: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({ description: 'The metric that Amazon Inspector used to adjust the CVSS score.' }),
      )
      .exactOptional(),
    reason: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The reason for the CVSS score adjustment.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Details about an adjustment that Amazon Inspector made to the CVSS score for a finding.',
  })

export type CvssScoreAdjustment = z.infer<typeof CvssScoreAdjustmentSchema>

export const CvssScoreAdjustmentListSchema = z.array(CvssScoreAdjustmentSchema)

export type CvssScoreAdjustmentList = z.infer<typeof CvssScoreAdjustmentListSchema>

export const CvssScoreDetailsSchema = z
  .object({
    scoreSource: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The source for the CVSS score.' }),
      )
      .exactOptional(),
    cvssSource: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The source of the finding.' }),
      )
      .exactOptional(),
    version: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The CVSS version that generated the score.' }),
      )
      .exactOptional(),
    score: z
      .intersection(NonNegativeDoubleSchema, z.any().meta({ description: 'The CVSS score.' }))
      .exactOptional(),
    scoringVector: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'A vector that measures the severity of the vulnerability.' }),
      )
      .exactOptional(),
    adjustments: z
      .intersection(
        CvssScoreAdjustmentListSchema,
        z
          .any()
          .meta({
            description:
              'An object that contains details about an adjustment that Amazon Inspector made to the CVSS score for the finding.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Details about the source of the score, and the factors that determined the adjustments to create the final score.',
  })

export type CvssScoreDetails = z.infer<typeof CvssScoreDetailsSchema>

export const InspectorScoreDetailsSchema = z
  .object({
    adjustedCvss: z
      .intersection(
        CvssScoreDetailsSchema,
        z
          .any()
          .meta({
            description:
              'An object that contains details about an adjustment that Amazon Inspector made to the CVSS score for the finding.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information about the factors that influenced the score that Amazon Inspector assigned for a finding.',
  })

export type InspectorScoreDetails = z.infer<typeof InspectorScoreDetailsSchema>

export const VulnerabilityIdSchema = z.string()

export type VulnerabilityId = z.infer<typeof VulnerabilityIdSchema>

export const SourceLayerHashSchema = z.string()

export type SourceLayerHash = z.infer<typeof SourceLayerHashSchema>

export const PackageEpochSchema = z.int()

export type PackageEpoch = z.infer<typeof PackageEpochSchema>

export const PackageArchitectureSchema = z.string()

export type PackageArchitecture = z.infer<typeof PackageArchitectureSchema>

export const VulnerablePackageSchema = z
  .object({
    name: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The name of the vulnerable package.' }),
      )
      .exactOptional(),
    version: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The version of the vulnerable package.' }),
      )
      .exactOptional(),
    sourceLayerHash: z
      .intersection(
        SourceLayerHashSchema,
        z.any().meta({ description: 'The source layer hash of the vulnerable package.' }),
      )
      .exactOptional(),
    epoch: z
      .intersection(
        PackageEpochSchema,
        z.any().meta({ description: 'The epoch of the vulnerable package.' }),
      )
      .exactOptional(),
    release: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The release of the vulnerable package.' }),
      )
      .exactOptional(),
    arch: z
      .intersection(
        PackageArchitectureSchema,
        z.any().meta({ description: 'The architecture of the vulnerable package.' }),
      )
      .exactOptional(),
    packageManager: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The package manager of the vulnerable package.' }),
      )
      .exactOptional(),
    filePath: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The file path of the vulnerable package.' }),
      )
      .exactOptional(),
    fixedInVersion: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({ description: 'The version of the package that contains the vulnerability fix.' }),
      )
      .exactOptional(),
    remediation: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description:
              'The code to run in your environment to update packages with a fix available.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information about a vulnerable package that Amazon Inspector identifies in a finding.',
  })

export type VulnerablePackage = z.infer<typeof VulnerablePackageSchema>

export const VulnerablePackageListSchema = z.array(VulnerablePackageSchema)

export type VulnerablePackageList = z.infer<typeof VulnerablePackageListSchema>

export const CvssScoreSchema = z
  .object({
    baseScore: z
      .intersection(NonNegativeDoubleSchema, z.any().meta({ description: 'The CVSS base score.' }))
      .exactOptional(),
    scoringVector: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The vector string of the CVSS score.' }),
      )
      .exactOptional(),
    version: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The CVSS version that generated the score.' }),
      )
      .exactOptional(),
    source: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The source of the CVSS score.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Amazon Inspector generates a risk score for each finding. This score helps you to prioritize findings, to focus on the most critical findings and the most vulnerable resources. The score uses the Common Vulnerability Scoring System (CVSS) format. This format is a modification of the base CVSS score that the National Vulnerability Database (NVD) provides. For more information about severity levels, see <a href="https://docs.aws.amazon.com/inspector/latest/user/findings-understanding-severity.html">Severity levels for Amazon Inspector findings</a> in the <i>Amazon Inspector User Guide</i>.',
  })

export type CvssScore = z.infer<typeof CvssScoreSchema>

export const CvssScoreListSchema = z.array(CvssScoreSchema)

export type CvssScoreList = z.infer<typeof CvssScoreListSchema>

export const VulnerabilityIdListSchema = z.array(VulnerabilityIdSchema)

export type VulnerabilityIdList = z.infer<typeof VulnerabilityIdListSchema>

export const NonEmptyStringListSchema = z.array(NonEmptyStringSchema).min(1)

export type NonEmptyStringList = z.infer<typeof NonEmptyStringListSchema>

export const PackageVulnerabilityDetailsSchema = z
  .object({
    vulnerabilityId: z.intersection(
      VulnerabilityIdSchema,
      z.any().meta({ description: 'A unique identifier for this vulnerability.' }),
    ),
    vulnerablePackages: z
      .intersection(
        VulnerablePackageListSchema,
        z.any().meta({ description: 'The packages that this vulnerability impacts.' }),
      )
      .exactOptional(),
    source: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The source of the vulnerability information.' }),
      )
      .exactOptional(),
    cvss: z
      .intersection(
        CvssScoreListSchema,
        z
          .any()
          .meta({
            description:
              'CVSS scores for one or more vulnerabilities that Amazon Inspector identified for a package.',
          }),
      )
      .exactOptional(),
    relatedVulnerabilities: z
      .intersection(
        VulnerabilityIdListSchema,
        z
          .any()
          .meta({
            description: 'Vulnerabilities that are often related to the findings for the package.',
          }),
      )
      .exactOptional(),
    sourceUrl: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'A link to the source of the vulnerability information.' }),
      )
      .exactOptional(),
    vendorSeverity: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description: 'The severity that the vendor assigned to this vulnerability type.',
          }),
      )
      .exactOptional(),
    vendorCreatedAt: z
      .intersection(
        DateTimeTimestampSchema,
        z
          .any()
          .meta({
            description:
              "The date and time when this vulnerability was first added to the vendor's database.",
          }),
      )
      .exactOptional(),
    vendorUpdatedAt: z
      .intersection(
        DateTimeTimestampSchema,
        z
          .any()
          .meta({
            description:
              'The date and time when the vendor last updated this vulnerability in their database.',
          }),
      )
      .exactOptional(),
    referenceUrls: z
      .intersection(
        NonEmptyStringListSchema,
        z
          .any()
          .meta({
            description:
              'Links to web pages that contain details about the vulnerabilities that Amazon Inspector identified for the package.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about package vulnerability findings.' })

export type PackageVulnerabilityDetails = z.infer<typeof PackageVulnerabilityDetailsSchema>

export const ImageScanFindingSchema = z
  .object({
    awsAccountId: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description: "The Amazon Web Services account ID that's associated with the finding.",
          }),
      )
      .exactOptional(),
    imageBuildVersionArn: z
      .intersection(
        ImageBuildVersionArnSchema,
        z
          .any()
          .meta({
            description:
              "The Amazon Resource Name (ARN) of the image build version that's associated with the finding.",
          }),
      )
      .exactOptional(),
    imagePipelineArn: z
      .intersection(
        ImagePipelineArnSchema,
        z
          .any()
          .meta({
            description:
              "The Amazon Resource Name (ARN) of the image pipeline that's associated with the finding.",
          }),
      )
      .exactOptional(),
    type: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description:
              'The type of the finding. Image Builder looks for findings of the type <code>PACKAGE_VULNERABILITY</code> that apply to output images, and excludes other types.',
          }),
      )
      .exactOptional(),
    description: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The description of the finding.' }),
      )
      .exactOptional(),
    title: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The title of the finding.' }),
      )
      .exactOptional(),
    remediation: z
      .intersection(
        RemediationSchema,
        z
          .any()
          .meta({
            description: 'An object that contains the details about how to remediate the finding.',
          }),
      )
      .exactOptional(),
    severity: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The severity of the finding.' }),
      )
      .exactOptional(),
    firstObservedAt: z
      .intersection(
        DateTimeTimestampSchema,
        z.any().meta({ description: 'The date and time when the finding was first observed.' }),
      )
      .exactOptional(),
    updatedAt: z
      .intersection(
        DateTimeTimestampSchema,
        z.any().meta({ description: 'The timestamp when the finding was last updated.' }),
      )
      .exactOptional(),
    inspectorScore: z
      .intersection(
        NonNegativeDoubleSchema,
        z.any().meta({ description: 'The score that Amazon Inspector assigned for the finding.' }),
      )
      .exactOptional(),
    inspectorScoreDetails: z
      .intersection(
        InspectorScoreDetailsSchema,
        z
          .any()
          .meta({ description: 'An object that contains details of the Amazon Inspector score.' }),
      )
      .exactOptional(),
    packageVulnerabilityDetails: z
      .intersection(
        PackageVulnerabilityDetailsSchema,
        z
          .any()
          .meta({
            description: 'An object that contains the details of a package vulnerability finding.',
          }),
      )
      .exactOptional(),
    fixAvailable: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description:
              'Details about whether a fix is available for any of the packages that are identified in the finding through a version update.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains details about a vulnerability scan finding.' })

export type ImageScanFinding = z.infer<typeof ImageScanFindingSchema>

export const ImageScanFindingsListSchema = z.array(ImageScanFindingSchema).max(25)

export type ImageScanFindingsList = z.infer<typeof ImageScanFindingsListSchema>

export const ListImageScanFindingsResponseSchema = z.object({
  requestId: z
    .intersection(
      NonEmptyStringSchema,
      z.any().meta({ description: 'The request ID that uniquely identifies this request.' }),
    )
    .exactOptional(),
  findings: z
    .intersection(
      ImageScanFindingsListSchema,
      z
        .any()
        .meta({
          description:
            'The image scan findings for your account that meet your request filter criteria.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            "The next token used for paginated responses. When this field isn't empty, there are additional elements that the service has'ot included in this request. Use this token with the next request to retrieve additional objects.",
        }),
    )
    .exactOptional(),
})

export type ListImageScanFindingsResponse = z.infer<typeof ListImageScanFindingsResponseSchema>

export const ImageScanFindingsFilterValuesSchema = z.array(FilterValueSchema).length(1)

export type ImageScanFindingsFilterValues = z.infer<typeof ImageScanFindingsFilterValuesSchema>

export const ImageScanFindingsFilterSchema = z
  .object({
    name: z
      .intersection(
        FilterNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the image scan finding filter. Filter names are case-sensitive.',
          }),
      )
      .exactOptional(),
    values: z
      .intersection(
        ImageScanFindingsFilterValuesSchema,
        z.any().meta({ description: 'The filter values. Filter values are case-sensitive.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A name value pair that Image Builder applies to streamline results from the vulnerability scan findings list action.',
  })

export type ImageScanFindingsFilter = z.infer<typeof ImageScanFindingsFilterSchema>

export const ImageVersionSchema = z
  .object({
    arn: z
      .intersection(
        ImageBuilderArnSchema,
        z
          .any()
          .meta({
            description:
              "<p>The Amazon Resource Name (ARN) of a specific version of an Image Builder image.</p> <note> <p>Semantic versioning is included in each object's Amazon Resource Name (ARN), at the level that applies to that object as follows:</p> <ol> <li> <p>Versionless ARNs and Name ARNs do not include specific values in any of the nodes. The nodes are either left off entirely, or they are specified as wildcards, for example: x.x.x.</p> </li> <li> <p>Version ARNs have only the first three nodes: &lt;major&gt;.&lt;minor&gt;.&lt;patch&gt;</p> </li> <li> <p>Build version ARNs have all four nodes, and point to a specific build for a specific version of an object.</p> </li> </ol> </note>",
          }),
      )
      .exactOptional(),
    name: z
      .intersection(
        ResourceNameSchema,
        z
          .any()
          .meta({ description: 'The name of this specific version of an Image Builder image.' }),
      )
      .exactOptional(),
    type: z
      .intersection(
        ImageTypeSchema,
        z
          .any()
          .meta({
            description: 'Specifies whether this image produces an AMI or a container image.',
          }),
      )
      .exactOptional(),
    version: z
      .intersection(
        VersionNumberSchema,
        z
          .any()
          .meta({
            description:
              '<p>Details for a specific version of an Image Builder image. This version follows the semantic version syntax.</p> <note> <p>The semantic version has four nodes: &lt;major&gt;.&lt;minor&gt;.&lt;patch&gt;/&lt;build&gt;. You can assign values for the first three, and can filter on all of them.</p> <p> <b>Assignment:</b> For the first three nodes you can assign any positive integer value, including zero, with an upper limit of 2^30-1, or 1073741823 for each node. Image Builder automatically assigns the build number to the fourth node.</p> <p> <b>Patterns:</b> You can use any numeric pattern that adheres to the assignment requirements for the nodes that you can assign. For example, you might choose a software version pattern, such as 1.0.0, or a date, such as 2021.01.01.</p> <p> <b>Filtering:</b> With semantic versioning, you have the flexibility to use wildcards (x) to specify the most recent versions or nodes when selecting the base image or components for your recipe. When you use a wildcard in any node, all nodes to the right of the first wildcard must also be wildcards.</p> </note>',
          }),
      )
      .exactOptional(),
    platform: z
      .intersection(
        PlatformSchema,
        z
          .any()
          .meta({
            description:
              'The operating system platform of the image version, for example "Windows" or "Linux".',
          }),
      )
      .exactOptional(),
    osVersion: z
      .intersection(
        OsVersionSchema,
        z
          .any()
          .meta({
            description:
              'The operating system version of the Amazon EC2 build instance. For example, Amazon Linux 2, Ubuntu 18, or Microsoft Windows Server 2019.',
          }),
      )
      .exactOptional(),
    owner: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The owner of the image version.' }),
      )
      .exactOptional(),
    dateCreated: z
      .intersection(
        DateTimeSchema,
        z
          .any()
          .meta({
            description:
              'The date on which this specific version of the Image Builder image was created.',
          }),
      )
      .exactOptional(),
    buildType: z
      .intersection(
        BuildTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>Indicates the type of build that created this image. The build can be initiated in the following ways:</p> <ul> <li> <p> <b>USER_INITIATED</b> – A manual pipeline build request.</p> </li> <li> <p> <b>SCHEDULED</b> – A pipeline build initiated by a cron expression in the Image Builder pipeline, or from EventBridge.</p> </li> <li> <p> <b>IMPORT</b> – A VM import created the image to use as the base image for the recipe.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    imageSource: z
      .intersection(
        ImageSourceSchema,
        z
          .any()
          .meta({
            description:
              'The origin of the base image that Image Builder used to build this image.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'The defining characteristics of a specific version of an Image Builder image.',
  })

export type ImageVersion = z.infer<typeof ImageVersionSchema>

export const ImageVersionListSchema = z.array(ImageVersionSchema)

export type ImageVersionList = z.infer<typeof ImageVersionListSchema>

export const ListImagesResponseSchema = z.object({
  requestId: z
    .intersection(
      NonEmptyStringSchema,
      z.any().meta({ description: 'The request ID that uniquely identifies this request.' }),
    )
    .exactOptional(),
  imageVersionList: z
    .intersection(
      ImageVersionListSchema,
      z
        .any()
        .meta({
          description:
            '<p>The list of image semantic versions.</p> <note> <p>The semantic version has four nodes: &lt;major&gt;.&lt;minor&gt;.&lt;patch&gt;/&lt;build&gt;. You can assign values for the first three, and can filter on all of them.</p> <p> <b>Filtering:</b> With semantic versioning, you have the flexibility to use wildcards (x) to specify the most recent versions or nodes when selecting the base image or components for your recipe. When you use a wildcard in any node, all nodes to the right of the first wildcard must also be wildcards.</p> </note>',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            "The next token used for paginated responses. When this field isn't empty, there are additional elements that the service has'ot included in this request. Use this token with the next request to retrieve additional objects.",
        }),
    )
    .exactOptional(),
})

export type ListImagesResponse = z.infer<typeof ListImagesResponseSchema>

export const InfrastructureConfigurationSummarySchema = z
  .object({
    arn: z
      .intersection(
        ImageBuilderArnSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Resource Name (ARN) of the infrastructure configuration.',
          }),
      )
      .exactOptional(),
    name: z
      .intersection(
        ResourceNameSchema,
        z.any().meta({ description: 'The name of the infrastructure configuration.' }),
      )
      .exactOptional(),
    description: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The description of the infrastructure configuration.' }),
      )
      .exactOptional(),
    dateCreated: z
      .intersection(
        DateTimeSchema,
        z
          .any()
          .meta({ description: 'The date on which the infrastructure configuration was created.' }),
      )
      .exactOptional(),
    dateUpdated: z
      .intersection(
        DateTimeSchema,
        z
          .any()
          .meta({
            description: 'The date on which the infrastructure configuration was last updated.',
          }),
      )
      .exactOptional(),
    resourceTags: z
      .intersection(
        ResourceTagMapSchema,
        z.any().meta({ description: 'The tags attached to the image created by Image Builder.' }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        TagMapSchema,
        z.any().meta({ description: 'The tags of the infrastructure configuration.' }),
      )
      .exactOptional(),
    instanceTypes: z
      .intersection(
        InstanceTypeListSchema,
        z.any().meta({ description: 'The instance types of the infrastructure configuration.' }),
      )
      .exactOptional(),
    instanceProfileName: z
      .intersection(
        InstanceProfileNameTypeSchema,
        z.any().meta({ description: 'The instance profile of the infrastructure configuration.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The infrastructure used when building Amazon EC2 AMIs.' })

export type InfrastructureConfigurationSummary = z.infer<
  typeof InfrastructureConfigurationSummarySchema
>

export const InfrastructureConfigurationSummaryListSchema = z.array(
  InfrastructureConfigurationSummarySchema,
)

export type InfrastructureConfigurationSummaryList = z.infer<
  typeof InfrastructureConfigurationSummaryListSchema
>

export const ListInfrastructureConfigurationsResponseSchema = z.object({
  requestId: z
    .intersection(
      NonEmptyStringSchema,
      z.any().meta({ description: 'The request ID that uniquely identifies this request.' }),
    )
    .exactOptional(),
  infrastructureConfigurationSummaryList: z
    .intersection(
      InfrastructureConfigurationSummaryListSchema,
      z.any().meta({ description: 'The list of infrastructure configurations.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            "The next token used for paginated responses. When this field isn't empty, there are additional elements that the service has'ot included in this request. Use this token with the next request to retrieve additional objects.",
        }),
    )
    .exactOptional(),
})

export type ListInfrastructureConfigurationsResponse = z.infer<
  typeof ListInfrastructureConfigurationsResponseSchema
>

export const ListTagsForResourceResponseSchema = z.object({
  tags: z
    .intersection(
      TagMapSchema,
      z.any().meta({ description: 'The tags for the specified resource.' }),
    )
    .exactOptional(),
})

export type ListTagsForResourceResponse = z.infer<typeof ListTagsForResourceResponseSchema>

export const InvalidParameterExceptionSchema = z.any()

export type InvalidParameterException = z.infer<typeof InvalidParameterExceptionSchema>

export const WorkflowExecutionMetadataSchema = z
  .object({
    workflowBuildVersionArn: z
      .intersection(
        WorkflowBuildVersionArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the workflow resource build version that ran.',
          }),
      )
      .exactOptional(),
    workflowExecutionId: z
      .intersection(
        WorkflowExecutionIdSchema,
        z
          .any()
          .meta({
            description:
              'Unique identifier that Image Builder assigns to keep track of runtime resources each time it runs a workflow.',
          }),
      )
      .exactOptional(),
    type: z
      .intersection(
        WorkflowTypeSchema,
        z
          .any()
          .meta({
            description:
              'Indicates what type of workflow that Image Builder ran for this runtime instance of the workflow.',
          }),
      )
      .exactOptional(),
    status: z
      .intersection(
        WorkflowExecutionStatusSchema,
        z.any().meta({ description: 'The current runtime status for this workflow.' }),
      )
      .exactOptional(),
    message: z
      .intersection(
        WorkflowExecutionMessageSchema,
        z
          .any()
          .meta({ description: 'The runtime output message from the workflow, if applicable.' }),
      )
      .exactOptional(),
    totalStepCount: z
      .intersection(
        WorkflowStepCountSchema,
        z
          .any()
          .meta({
            description:
              'The total number of steps in the workflow. This should equal the sum of the step counts for steps that succeeded, were skipped, and failed.',
          }),
      )
      .exactOptional(),
    totalStepsSucceeded: z
      .intersection(
        WorkflowStepCountSchema,
        z
          .any()
          .meta({
            description:
              'A runtime count for the number of steps in the workflow that ran successfully.',
          }),
      )
      .exactOptional(),
    totalStepsFailed: z
      .intersection(
        WorkflowStepCountSchema,
        z
          .any()
          .meta({
            description: 'A runtime count for the number of steps in the workflow that failed.',
          }),
      )
      .exactOptional(),
    totalStepsSkipped: z
      .intersection(
        WorkflowStepCountSchema,
        z
          .any()
          .meta({
            description:
              'A runtime count for the number of steps in the workflow that were skipped.',
          }),
      )
      .exactOptional(),
    startTime: z
      .intersection(
        DateTimeSchema,
        z
          .any()
          .meta({
            description: 'The timestamp when the runtime instance of this workflow started.',
          }),
      )
      .exactOptional(),
    endTime: z
      .intersection(
        DateTimeSchema,
        z
          .any()
          .meta({
            description: 'The timestamp when this runtime instance of the workflow finished.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Metadata that includes details and status from this runtime instance of the workflow.',
  })

export type WorkflowExecutionMetadata = z.infer<typeof WorkflowExecutionMetadataSchema>

export const WorkflowExecutionsListSchema = z.array(WorkflowExecutionMetadataSchema)

export type WorkflowExecutionsList = z.infer<typeof WorkflowExecutionsListSchema>

export const ImageBuildMessageSchema = z.string().min(0).max(500)

export type ImageBuildMessage = z.infer<typeof ImageBuildMessageSchema>

export const ListWorkflowExecutionsResponseSchema = z.object({
  requestId: z
    .intersection(
      NonEmptyStringSchema,
      z.any().meta({ description: 'The request ID that uniquely identifies this request.' }),
    )
    .exactOptional(),
  workflowExecutions: z
    .intersection(
      WorkflowExecutionsListSchema,
      z
        .any()
        .meta({
          description:
            'Contains an array of runtime details that represents each time a workflow ran for the requested image build version.',
        }),
    )
    .exactOptional(),
  imageBuildVersionArn: z
    .intersection(
      ImageBuildVersionArnSchema,
      z
        .any()
        .meta({
          description:
            'The resource ARN of the image build version for which you requested a list of workflow runtime details.',
        }),
    )
    .exactOptional(),
  message: z
    .intersection(
      ImageBuildMessageSchema,
      z.any().meta({ description: 'The output message from the list action, if applicable.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            "The next token used for paginated responses. When this field isn't empty, there are additional elements that the service has'ot included in this request. Use this token with the next request to retrieve additional objects.",
        }),
    )
    .exactOptional(),
})

export type ListWorkflowExecutionsResponse = z.infer<typeof ListWorkflowExecutionsResponseSchema>

export const WorkflowStepMetadataSchema = z
  .object({
    stepExecutionId: z
      .intersection(
        WorkflowStepExecutionIdSchema,
        z
          .any()
          .meta({ description: 'A unique identifier for the workflow step, assigned at runtime.' }),
      )
      .exactOptional(),
    name: z
      .intersection(
        WorkflowStepNameSchema,
        z.any().meta({ description: 'The name of the workflow step.' }),
      )
      .exactOptional(),
    description: z
      .intersection(
        WorkflowStepDescriptionSchema,
        z.any().meta({ description: 'Description of the workflow step.' }),
      )
      .exactOptional(),
    action: z
      .intersection(
        WorkflowStepActionSchema,
        z.any().meta({ description: 'The step action name.' }),
      )
      .exactOptional(),
    status: z
      .intersection(
        WorkflowStepExecutionStatusSchema,
        z.any().meta({ description: 'Runtime status for the workflow step.' }),
      )
      .exactOptional(),
    rollbackStatus: z
      .intersection(
        WorkflowStepExecutionRollbackStatusSchema,
        z.any().meta({ description: 'Reports on the rollback status of the step, if applicable.' }),
      )
      .exactOptional(),
    message: z
      .intersection(
        WorkflowStepMessageSchema,
        z
          .any()
          .meta({
            description: 'Detailed output message that the workflow step provides at runtime.',
          }),
      )
      .exactOptional(),
    inputs: z
      .intersection(
        WorkflowStepInputsSchema,
        z
          .any()
          .meta({
            description: 'Input parameters that Image Builder provides for the workflow step.',
          }),
      )
      .exactOptional(),
    outputs: z
      .intersection(
        WorkflowStepOutputsSchema,
        z
          .any()
          .meta({
            description:
              'The file names that the workflow step created as output for this runtime instance of the workflow.',
          }),
      )
      .exactOptional(),
    startTime: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'The timestamp when the workflow step started.' }),
      )
      .exactOptional(),
    endTime: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'The timestamp when the workflow step finished.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Runtime details and status for the workflow step.' })

export type WorkflowStepMetadata = z.infer<typeof WorkflowStepMetadataSchema>

export const WorkflowStepExecutionsListSchema = z.array(WorkflowStepMetadataSchema)

export type WorkflowStepExecutionsList = z.infer<typeof WorkflowStepExecutionsListSchema>

export const ListWorkflowStepExecutionsResponseSchema = z.object({
  requestId: z
    .intersection(
      NonEmptyStringSchema,
      z.any().meta({ description: 'The request ID that uniquely identifies this request.' }),
    )
    .exactOptional(),
  steps: z
    .intersection(
      WorkflowStepExecutionsListSchema,
      z
        .any()
        .meta({
          description:
            'Contains an array of runtime details that represents each step in this runtime instance of the workflow.',
        }),
    )
    .exactOptional(),
  workflowBuildVersionArn: z
    .intersection(
      WorkflowBuildVersionArnSchema,
      z
        .any()
        .meta({
          description:
            'The build version ARN for the Image Builder workflow resource that defines the steps for this runtime instance of the workflow.',
        }),
    )
    .exactOptional(),
  workflowExecutionId: z
    .intersection(
      WorkflowExecutionIdSchema,
      z
        .any()
        .meta({
          description:
            'The unique identifier that Image Builder assigned to keep track of runtime details when it ran the workflow.',
        }),
    )
    .exactOptional(),
  imageBuildVersionArn: z
    .intersection(
      ImageBuildVersionArnSchema,
      z
        .any()
        .meta({
          description:
            "The image build version resource ARN that's associated with the specified runtime instance of the workflow.",
        }),
    )
    .exactOptional(),
  message: z
    .intersection(
      ImageBuildMessageSchema,
      z.any().meta({ description: 'The output message from the list action, if applicable.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            "The next token used for paginated responses. When this field isn't empty, there are additional elements that the service has'ot included in this request. Use this token with the next request to retrieve additional objects.",
        }),
    )
    .exactOptional(),
})

export type ListWorkflowStepExecutionsResponse = z.infer<
  typeof ListWorkflowStepExecutionsResponseSchema
>

export const PutComponentPolicyResponseSchema = z.object({
  requestId: z
    .intersection(
      NonEmptyStringSchema,
      z.any().meta({ description: 'The request ID that uniquely identifies this request.' }),
    )
    .exactOptional(),
  componentArn: z
    .intersection(
      ComponentBuildVersionArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the component that this policy was applied to.',
        }),
    )
    .exactOptional(),
})

export type PutComponentPolicyResponse = z.infer<typeof PutComponentPolicyResponseSchema>

export const InvalidParameterValueExceptionSchema = z.any()

export type InvalidParameterValueException = z.infer<typeof InvalidParameterValueExceptionSchema>

export const PutContainerRecipePolicyResponseSchema = z.object({
  requestId: z
    .intersection(
      NonEmptyStringSchema,
      z.any().meta({ description: 'The request ID that uniquely identifies this request.' }),
    )
    .exactOptional(),
  containerRecipeArn: z
    .intersection(
      ContainerRecipeArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the container recipe that this policy was applied to.',
        }),
    )
    .exactOptional(),
})

export type PutContainerRecipePolicyResponse = z.infer<
  typeof PutContainerRecipePolicyResponseSchema
>

export const PutImagePolicyResponseSchema = z.object({
  requestId: z
    .intersection(
      NonEmptyStringSchema,
      z.any().meta({ description: 'The request ID that uniquely identifies this request.' }),
    )
    .exactOptional(),
  imageArn: z
    .intersection(
      ImageBuildVersionArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the image that this policy was applied to.',
        }),
    )
    .exactOptional(),
})

export type PutImagePolicyResponse = z.infer<typeof PutImagePolicyResponseSchema>

export const PutImageRecipePolicyResponseSchema = z.object({
  requestId: z
    .intersection(
      NonEmptyStringSchema,
      z.any().meta({ description: 'The request ID that uniquely identifies this request.' }),
    )
    .exactOptional(),
  imageRecipeArn: z
    .intersection(
      ImageRecipeArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the image recipe that this policy was applied to.',
        }),
    )
    .exactOptional(),
})

export type PutImageRecipePolicyResponse = z.infer<typeof PutImageRecipePolicyResponseSchema>

export const StartImagePipelineExecutionResponseSchema = z.object({
  requestId: z
    .intersection(
      NonEmptyStringSchema,
      z.any().meta({ description: 'The request ID that uniquely identifies this request.' }),
    )
    .exactOptional(),
  clientToken: z
    .intersection(
      ClientTokenSchema,
      z.any().meta({ description: 'The idempotency token used to make this request idempotent.' }),
    )
    .exactOptional(),
  imageBuildVersionArn: z
    .intersection(
      ImageBuildVersionArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the image that was created by this request.',
        }),
    )
    .exactOptional(),
})

export type StartImagePipelineExecutionResponse = z.infer<
  typeof StartImagePipelineExecutionResponseSchema
>

export const TagResourceResponseSchema = z.object({})

export type TagResourceResponse = z.infer<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = z.object({})

export type UntagResourceResponse = z.infer<typeof UntagResourceResponseSchema>

export const TagKeySchema = z
  .string()
  .regex(/^(?!aws:)[a-zA-Z+-=._:\/]+$/)
  .min(1)
  .max(128)

export type TagKey = z.infer<typeof TagKeySchema>

export const UpdateDistributionConfigurationResponseSchema = z.object({
  requestId: z
    .intersection(
      NonEmptyStringSchema,
      z.any().meta({ description: 'The request ID that uniquely identifies this request.' }),
    )
    .exactOptional(),
  clientToken: z
    .intersection(
      ClientTokenSchema,
      z.any().meta({ description: 'The idempotency token used to make this request idempotent.' }),
    )
    .exactOptional(),
  distributionConfigurationArn: z
    .intersection(
      DistributionConfigurationArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the distribution configuration that was updated by this request.',
        }),
    )
    .exactOptional(),
})

export type UpdateDistributionConfigurationResponse = z.infer<
  typeof UpdateDistributionConfigurationResponseSchema
>

export const UpdateImagePipelineResponseSchema = z.object({
  requestId: z
    .intersection(
      NonEmptyStringSchema,
      z.any().meta({ description: 'The request ID that uniquely identifies this request.' }),
    )
    .exactOptional(),
  clientToken: z
    .intersection(
      ClientTokenSchema,
      z.any().meta({ description: 'The idempotency token used to make this request idempotent.' }),
    )
    .exactOptional(),
  imagePipelineArn: z
    .intersection(
      ImagePipelineArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the image pipeline that was updated by this request.',
        }),
    )
    .exactOptional(),
})

export type UpdateImagePipelineResponse = z.infer<typeof UpdateImagePipelineResponseSchema>

export const UpdateInfrastructureConfigurationResponseSchema = z.object({
  requestId: z
    .intersection(
      NonEmptyStringSchema,
      z.any().meta({ description: 'The request ID that uniquely identifies this request.' }),
    )
    .exactOptional(),
  clientToken: z
    .intersection(
      ClientTokenSchema,
      z.any().meta({ description: 'The idempotency token used to make this request idempotent.' }),
    )
    .exactOptional(),
  infrastructureConfigurationArn: z
    .intersection(
      InfrastructureConfigurationArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the infrastructure configuration that was updated by this request.',
        }),
    )
    .exactOptional(),
})

export type UpdateInfrastructureConfigurationResponse = z.infer<
  typeof UpdateInfrastructureConfigurationResponseSchema
>

export const CancelImageCreationRequestSchema = z.object({
  imageBuildVersionArn: z.intersection(
    ImageBuildVersionArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the image that you want to cancel creation for.',
      }),
  ),
  clientToken: z.intersection(
    ClientTokenSchema,
    z
      .any()
      .meta({
        description:
          'Unique, case-sensitive identifier you provide to ensure idempotency of the request. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/Run_Instance_Idempotency.html">Ensuring idempotency</a> in the <i>Amazon EC2 API Reference</i>.',
      }),
  ),
})

export type CancelImageCreationRequest = z.infer<typeof CancelImageCreationRequestSchema>

export const ComponentFormatSchema = z.literal('SHELL')

export type ComponentFormat = z.infer<typeof ComponentFormatSchema>

export const ComponentVersionArnSchema = z
  .string()
  .regex(
    /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):component\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+$/,
  )

export type ComponentVersionArn = z.infer<typeof ComponentVersionArnSchema>

export const InlineComponentDataSchema = z
  .string()
  .regex(/[^\x00]+/)
  .min(1)
  .max(16000)

export type InlineComponentData = z.infer<typeof InlineComponentDataSchema>

export const UriSchema = z.string()

export type Uri = z.infer<typeof UriSchema>

export const CreateComponentRequestSchema = z.object({
  name: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The name of the component.' }),
  ),
  semanticVersion: z.intersection(
    VersionNumberSchema,
    z
      .any()
      .meta({
        description:
          '<p>The semantic version of the component. This version follows the semantic version syntax.</p> <note> <p>The semantic version has four nodes: &lt;major&gt;.&lt;minor&gt;.&lt;patch&gt;/&lt;build&gt;. You can assign values for the first three, and can filter on all of them.</p> <p> <b>Assignment:</b> For the first three nodes you can assign any positive integer value, including zero, with an upper limit of 2^30-1, or 1073741823 for each node. Image Builder automatically assigns the build number to the fourth node.</p> <p> <b>Patterns:</b> You can use any numeric pattern that adheres to the assignment requirements for the nodes that you can assign. For example, you might choose a software version pattern, such as 1.0.0, or a date, such as 2021.01.01.</p> </note>',
      }),
  ),
  description: z
    .intersection(
      NonEmptyStringSchema,
      z.any().meta({ description: 'Describes the contents of the component.' }),
    )
    .exactOptional(),
  changeDescription: z
    .intersection(
      NonEmptyStringSchema,
      z
        .any()
        .meta({
          description:
            'The change description of the component. Describes what change has been made in this version, or what makes this version different from other versions of this component.',
        }),
    )
    .exactOptional(),
  platform: z.intersection(
    PlatformSchema,
    z.any().meta({ description: 'The operating system platform of the component.' }),
  ),
  supportedOsVersions: z
    .intersection(
      OsVersionListSchema,
      z
        .any()
        .meta({
          description:
            'The operating system (OS) version supported by the component. If the OS information is available, a prefix match is performed against the base image OS version during image recipe creation.',
        }),
    )
    .exactOptional(),
  data: z
    .intersection(
      InlineComponentDataSchema,
      z
        .any()
        .meta({
          description:
            'Component <code>data</code> contains inline YAML document content for the component. Alternatively, you can specify the <code>uri</code> of a YAML document file stored in Amazon S3. However, you cannot specify both properties.',
        }),
    )
    .exactOptional(),
  uri: z
    .intersection(
      UriSchema,
      z
        .any()
        .meta({
          description:
            '<p>The <code>uri</code> of a YAML component document file. This must be an S3 URL (<code>s3://bucket/key</code>), and the requester must have permission to access the S3 bucket it points to. If you use Amazon S3, you can specify component content up to your service quota.</p> <p>Alternatively, you can specify the YAML document inline, using the component <code>data</code> property. You cannot specify both properties.</p>',
        }),
    )
    .exactOptional(),
  kmsKeyId: z
    .intersection(
      NonEmptyStringSchema,
      z
        .any()
        .meta({ description: 'The ID of the KMS key that is used to encrypt this component.' }),
    )
    .exactOptional(),
  tags: z
    .intersection(
      TagMapSchema,
      z.any().meta({ description: 'The tags that apply to the component.' }),
    )
    .exactOptional(),
  clientToken: z.intersection(
    ClientTokenSchema,
    z.any().meta({ description: 'The idempotency token of the component.' }),
  ),
})

export type CreateComponentRequest = z.infer<typeof CreateComponentRequestSchema>

export const InlineDockerFileTemplateSchema = z
  .string()
  .regex(/[^\x00]+/)
  .min(1)
  .max(16000)

export type InlineDockerFileTemplate = z.infer<typeof InlineDockerFileTemplateSchema>

export const CreateContainerRecipeRequestSchema = z.object({
  containerType: z.intersection(
    ContainerTypeSchema,
    z.any().meta({ description: 'The type of container to create.' }),
  ),
  name: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The name of the container recipe.' }),
  ),
  description: z
    .intersection(
      NonEmptyStringSchema,
      z.any().meta({ description: 'The description of the container recipe.' }),
    )
    .exactOptional(),
  semanticVersion: z.intersection(
    VersionNumberSchema,
    z
      .any()
      .meta({
        description:
          '<p>The semantic version of the container recipe. This version follows the semantic version syntax.</p> <note> <p>The semantic version has four nodes: &lt;major&gt;.&lt;minor&gt;.&lt;patch&gt;/&lt;build&gt;. You can assign values for the first three, and can filter on all of them.</p> <p> <b>Assignment:</b> For the first three nodes you can assign any positive integer value, including zero, with an upper limit of 2^30-1, or 1073741823 for each node. Image Builder automatically assigns the build number to the fourth node.</p> <p> <b>Patterns:</b> You can use any numeric pattern that adheres to the assignment requirements for the nodes that you can assign. For example, you might choose a software version pattern, such as 1.0.0, or a date, such as 2021.01.01.</p> </note>',
      }),
  ),
  components: z.intersection(
    ComponentConfigurationListSchema,
    z
      .any()
      .meta({
        description:
          'Components for build and test that are included in the container recipe. Recipes require a minimum of one build component, and can have a maximum of 20 build and test components in any combination.',
      }),
  ),
  instanceConfiguration: z
    .intersection(
      InstanceConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'A group of options that can be used to configure an instance for building and testing container images.',
        }),
    )
    .exactOptional(),
  dockerfileTemplateData: z
    .intersection(
      InlineDockerFileTemplateSchema,
      z
        .any()
        .meta({
          description: 'The Dockerfile template used to build your image as an inline data blob.',
        }),
    )
    .exactOptional(),
  dockerfileTemplateUri: z
    .intersection(
      UriSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon S3 URI for the Dockerfile that will be used to build your container image.',
        }),
    )
    .exactOptional(),
  platformOverride: z
    .intersection(
      PlatformSchema,
      z
        .any()
        .meta({
          description: 'Specifies the operating system platform when you use a custom base image.',
        }),
    )
    .exactOptional(),
  imageOsVersionOverride: z
    .intersection(
      NonEmptyStringSchema,
      z.any().meta({ description: 'Specifies the operating system version for the base image.' }),
    )
    .exactOptional(),
  parentImage: z.intersection(
    NonEmptyStringSchema,
    z.any().meta({ description: 'The base image for the container recipe.' }),
  ),
  tags: z
    .intersection(
      TagMapSchema,
      z.any().meta({ description: 'Tags that are attached to the container recipe.' }),
    )
    .exactOptional(),
  workingDirectory: z
    .intersection(
      NonEmptyStringSchema,
      z
        .any()
        .meta({ description: 'The working directory for use during build and test workflows.' }),
    )
    .exactOptional(),
  targetRepository: z.intersection(
    TargetContainerRepositorySchema,
    z.any().meta({ description: 'The destination repository for the container image.' }),
  ),
  kmsKeyId: z
    .intersection(
      NonEmptyStringSchema,
      z
        .any()
        .meta({ description: 'Identifies which KMS key is used to encrypt the container image.' }),
    )
    .exactOptional(),
  clientToken: z.intersection(
    ClientTokenSchema,
    z.any().meta({ description: 'The client token used to make this request idempotent.' }),
  ),
})

export type CreateContainerRecipeRequest = z.infer<typeof CreateContainerRecipeRequestSchema>

export const CreateDistributionConfigurationRequestSchema = z.object({
  name: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The name of the distribution configuration.' }),
  ),
  description: z
    .intersection(
      NonEmptyStringSchema,
      z.any().meta({ description: 'The description of the distribution configuration.' }),
    )
    .exactOptional(),
  distributions: z.intersection(
    DistributionListSchema,
    z.any().meta({ description: 'The distributions of the distribution configuration.' }),
  ),
  tags: z
    .intersection(
      TagMapSchema,
      z.any().meta({ description: 'The tags of the distribution configuration.' }),
    )
    .exactOptional(),
  clientToken: z.intersection(
    ClientTokenSchema,
    z.any().meta({ description: 'The idempotency token of the distribution configuration.' }),
  ),
})

export type CreateDistributionConfigurationRequest = z.infer<
  typeof CreateDistributionConfigurationRequestSchema
>

export const CreateImagePipelineRequestSchema = z.object({
  name: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The name of the image pipeline.' }),
  ),
  description: z
    .intersection(
      NonEmptyStringSchema,
      z.any().meta({ description: 'The description of the image pipeline.' }),
    )
    .exactOptional(),
  imageRecipeArn: z
    .intersection(
      ImageRecipeArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the image recipe that will be used to configure images created by this image pipeline.',
        }),
    )
    .exactOptional(),
  containerRecipeArn: z
    .intersection(
      ContainerRecipeArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the container recipe that is used to configure images created by this container pipeline.',
        }),
    )
    .exactOptional(),
  infrastructureConfigurationArn: z.intersection(
    InfrastructureConfigurationArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the infrastructure configuration that will be used to build images created by this image pipeline.',
      }),
  ),
  distributionConfigurationArn: z
    .intersection(
      DistributionConfigurationArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the distribution configuration that will be used to configure and distribute images created by this image pipeline.',
        }),
    )
    .exactOptional(),
  imageTestsConfiguration: z
    .intersection(
      ImageTestsConfigurationSchema,
      z.any().meta({ description: 'The image test configuration of the image pipeline.' }),
    )
    .exactOptional(),
  enhancedImageMetadataEnabled: z
    .intersection(
      NullableBooleanSchema,
      z
        .any()
        .meta({
          description:
            'Collects additional information about the image being created, including the operating system (OS) version and package list. This information is used to enhance the overall experience of using EC2 Image Builder. Enabled by default.',
        }),
    )
    .exactOptional(),
  schedule: z
    .intersection(
      ScheduleSchema,
      z.any().meta({ description: 'The schedule of the image pipeline.' }),
    )
    .exactOptional(),
  status: z
    .intersection(
      PipelineStatusSchema,
      z.any().meta({ description: 'The status of the image pipeline.' }),
    )
    .exactOptional(),
  tags: z
    .intersection(TagMapSchema, z.any().meta({ description: 'The tags of the image pipeline.' }))
    .exactOptional(),
  clientToken: z.intersection(
    ClientTokenSchema,
    z.any().meta({ description: 'The idempotency token used to make this request idempotent.' }),
  ),
  imageScanningConfiguration: z
    .intersection(
      ImageScanningConfigurationSchema,
      z.any().meta({ description: 'Contains settings for vulnerability scans.' }),
    )
    .exactOptional(),
})

export type CreateImagePipelineRequest = z.infer<typeof CreateImagePipelineRequestSchema>

export const CreateImageRecipeRequestSchema = z.object({
  name: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The name of the image recipe.' }),
  ),
  description: z
    .intersection(
      NonEmptyStringSchema,
      z.any().meta({ description: 'The description of the image recipe.' }),
    )
    .exactOptional(),
  semanticVersion: z.intersection(
    VersionNumberSchema,
    z
      .any()
      .meta({
        description:
          '<p>The semantic version of the image recipe. This version follows the semantic version syntax.</p> <note> <p>The semantic version has four nodes: &lt;major&gt;.&lt;minor&gt;.&lt;patch&gt;/&lt;build&gt;. You can assign values for the first three, and can filter on all of them.</p> <p> <b>Assignment:</b> For the first three nodes you can assign any positive integer value, including zero, with an upper limit of 2^30-1, or 1073741823 for each node. Image Builder automatically assigns the build number to the fourth node.</p> <p> <b>Patterns:</b> You can use any numeric pattern that adheres to the assignment requirements for the nodes that you can assign. For example, you might choose a software version pattern, such as 1.0.0, or a date, such as 2021.01.01.</p> </note>',
      }),
  ),
  components: z.intersection(
    ComponentConfigurationListSchema,
    z.any().meta({ description: 'The components included in the image recipe.' }),
  ),
  parentImage: z.intersection(
    NonEmptyStringSchema,
    z
      .any()
      .meta({
        description:
          'The base image of the image recipe. The value of the string can be the ARN of the base image or an AMI ID. The format for the ARN follows this example: <code>arn:aws:imagebuilder:us-west-2:aws:image/windows-server-2016-english-full-base-x86/x.x.x</code>. You can provide the specific version that you want to use, or you can use a wildcard in all of the fields. If you enter an AMI ID for the string value, you must have access to the AMI, and the AMI must be in the same Region in which you are using Image Builder.',
      }),
  ),
  blockDeviceMappings: z
    .intersection(
      InstanceBlockDeviceMappingsSchema,
      z.any().meta({ description: 'The block device mappings of the image recipe.' }),
    )
    .exactOptional(),
  tags: z
    .intersection(TagMapSchema, z.any().meta({ description: 'The tags of the image recipe.' }))
    .exactOptional(),
  workingDirectory: z
    .intersection(
      NonEmptyStringSchema,
      z.any().meta({ description: 'The working directory used during build and test workflows.' }),
    )
    .exactOptional(),
  additionalInstanceConfiguration: z
    .intersection(
      AdditionalInstanceConfigurationSchema,
      z
        .any()
        .meta({
          description: 'Specify additional settings and launch scripts for your build instances.',
        }),
    )
    .exactOptional(),
  clientToken: z.intersection(
    ClientTokenSchema,
    z.any().meta({ description: 'The idempotency token used to make this request idempotent.' }),
  ),
})

export type CreateImageRecipeRequest = z.infer<typeof CreateImageRecipeRequestSchema>

export const CreateImageRequestSchema = z.object({
  imageRecipeArn: z
    .intersection(
      ImageRecipeArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the image recipe that defines how images are configured, tested, and assessed.',
        }),
    )
    .exactOptional(),
  containerRecipeArn: z
    .intersection(
      ContainerRecipeArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the container recipe that defines how images are configured and tested.',
        }),
    )
    .exactOptional(),
  distributionConfigurationArn: z
    .intersection(
      DistributionConfigurationArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the distribution configuration that defines and configures the outputs of your pipeline.',
        }),
    )
    .exactOptional(),
  infrastructureConfigurationArn: z.intersection(
    InfrastructureConfigurationArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the infrastructure configuration that defines the environment in which your image will be built and tested.',
      }),
  ),
  imageTestsConfiguration: z
    .intersection(
      ImageTestsConfigurationSchema,
      z.any().meta({ description: 'The image tests configuration of the image.' }),
    )
    .exactOptional(),
  enhancedImageMetadataEnabled: z
    .intersection(
      NullableBooleanSchema,
      z
        .any()
        .meta({
          description:
            'Collects additional information about the image being created, including the operating system (OS) version and package list. This information is used to enhance the overall experience of using EC2 Image Builder. Enabled by default.',
        }),
    )
    .exactOptional(),
  tags: z
    .intersection(TagMapSchema, z.any().meta({ description: 'The tags of the image.' }))
    .exactOptional(),
  clientToken: z.intersection(
    ClientTokenSchema,
    z.any().meta({ description: 'The idempotency token used to make this request idempotent.' }),
  ),
  imageScanningConfiguration: z
    .intersection(
      ImageScanningConfigurationSchema,
      z.any().meta({ description: 'Contains settings for vulnerability scans.' }),
    )
    .exactOptional(),
})

export type CreateImageRequest = z.infer<typeof CreateImageRequestSchema>

export const SnsTopicArnSchema = z
  .string()
  .regex(/^arn:aws[^:]*:sns:[^:]+:[0-9]{12}:[a-zA-Z0-9-_]{1,256}$/)

export type SnsTopicArn = z.infer<typeof SnsTopicArnSchema>

export const CreateInfrastructureConfigurationRequestSchema = z.object({
  name: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The name of the infrastructure configuration.' }),
  ),
  description: z
    .intersection(
      NonEmptyStringSchema,
      z.any().meta({ description: 'The description of the infrastructure configuration.' }),
    )
    .exactOptional(),
  instanceTypes: z
    .intersection(
      InstanceTypeListSchema,
      z
        .any()
        .meta({
          description:
            'The instance types of the infrastructure configuration. You can specify one or more instance types to use for this build. The service will pick one of these instance types based on availability.',
        }),
    )
    .exactOptional(),
  instanceProfileName: z.intersection(
    InstanceProfileNameTypeSchema,
    z
      .any()
      .meta({
        description:
          'The instance profile to associate with the instance used to customize your Amazon EC2 AMI.',
      }),
  ),
  securityGroupIds: z
    .intersection(
      SecurityGroupIdsSchema,
      z
        .any()
        .meta({
          description:
            'The security group IDs to associate with the instance used to customize your Amazon EC2 AMI.',
        }),
    )
    .exactOptional(),
  subnetId: z
    .intersection(
      NonEmptyStringSchema,
      z
        .any()
        .meta({
          description:
            'The subnet ID in which to place the instance used to customize your Amazon EC2 AMI.',
        }),
    )
    .exactOptional(),
  logging: z
    .intersection(
      LoggingSchema,
      z
        .any()
        .meta({ description: 'The logging configuration of the infrastructure configuration.' }),
    )
    .exactOptional(),
  keyPair: z
    .intersection(
      NonEmptyStringSchema,
      z
        .any()
        .meta({
          description:
            'The key pair of the infrastructure configuration. You can use this to log on to and debug the instance used to create your image.',
        }),
    )
    .exactOptional(),
  terminateInstanceOnFailure: z
    .intersection(
      NullableBooleanSchema,
      z
        .any()
        .meta({
          description:
            'The terminate instance on failure setting of the infrastructure configuration. Set to false if you want Image Builder to retain the instance used to configure your AMI if the build or test phase of your workflow fails.',
        }),
    )
    .exactOptional(),
  snsTopicArn: z
    .intersection(
      SnsTopicArnSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) for the SNS topic to which we send image build event notifications.</p> <note> <p>EC2 Image Builder is unable to send notifications to SNS topics that are encrypted using keys from other accounts. The key that is used to encrypt the SNS topic must reside in the account that the Image Builder service runs under.</p> </note>',
        }),
    )
    .exactOptional(),
  resourceTags: z
    .intersection(
      ResourceTagMapSchema,
      z.any().meta({ description: 'The tags attached to the resource created by Image Builder.' }),
    )
    .exactOptional(),
  instanceMetadataOptions: z
    .intersection(
      InstanceMetadataOptionsSchema,
      z
        .any()
        .meta({
          description:
            'The instance metadata options that you can set for the HTTP requests that pipeline builds use to launch EC2 build and test instances.',
        }),
    )
    .exactOptional(),
  tags: z
    .intersection(
      TagMapSchema,
      z.any().meta({ description: 'The tags of the infrastructure configuration.' }),
    )
    .exactOptional(),
  clientToken: z.intersection(
    ClientTokenSchema,
    z.any().meta({ description: 'The idempotency token used to make this request idempotent.' }),
  ),
})

export type CreateInfrastructureConfigurationRequest = z.infer<
  typeof CreateInfrastructureConfigurationRequestSchema
>

export const DeleteComponentRequestSchema = z.object({})

export type DeleteComponentRequest = z.infer<typeof DeleteComponentRequestSchema>

export const DeleteContainerRecipeRequestSchema = z.object({})

export type DeleteContainerRecipeRequest = z.infer<typeof DeleteContainerRecipeRequestSchema>

export const DeleteDistributionConfigurationRequestSchema = z.object({})

export type DeleteDistributionConfigurationRequest = z.infer<
  typeof DeleteDistributionConfigurationRequestSchema
>

export const DeleteImagePipelineRequestSchema = z.object({})

export type DeleteImagePipelineRequest = z.infer<typeof DeleteImagePipelineRequestSchema>

export const DeleteImageRecipeRequestSchema = z.object({})

export type DeleteImageRecipeRequest = z.infer<typeof DeleteImageRecipeRequestSchema>

export const DeleteImageRequestSchema = z.object({})

export type DeleteImageRequest = z.infer<typeof DeleteImageRequestSchema>

export const DeleteInfrastructureConfigurationRequestSchema = z.object({})

export type DeleteInfrastructureConfigurationRequest = z.infer<
  typeof DeleteInfrastructureConfigurationRequestSchema
>

export const FilterListSchema = z.array(FilterSchema).min(1).max(10)

export type FilterList = z.infer<typeof FilterListSchema>

export const GetComponentPolicyRequestSchema = z.object({})

export type GetComponentPolicyRequest = z.infer<typeof GetComponentPolicyRequestSchema>

export const GetComponentRequestSchema = z.object({})

export type GetComponentRequest = z.infer<typeof GetComponentRequestSchema>

export const GetContainerRecipePolicyRequestSchema = z.object({})

export type GetContainerRecipePolicyRequest = z.infer<typeof GetContainerRecipePolicyRequestSchema>

export const GetContainerRecipeRequestSchema = z.object({})

export type GetContainerRecipeRequest = z.infer<typeof GetContainerRecipeRequestSchema>

export const GetDistributionConfigurationRequestSchema = z.object({})

export type GetDistributionConfigurationRequest = z.infer<
  typeof GetDistributionConfigurationRequestSchema
>

export const GetImagePipelineRequestSchema = z.object({})

export type GetImagePipelineRequest = z.infer<typeof GetImagePipelineRequestSchema>

export const GetImagePolicyRequestSchema = z.object({})

export type GetImagePolicyRequest = z.infer<typeof GetImagePolicyRequestSchema>

export const GetImageRecipePolicyRequestSchema = z.object({})

export type GetImageRecipePolicyRequest = z.infer<typeof GetImageRecipePolicyRequestSchema>

export const GetImageRecipeRequestSchema = z.object({})

export type GetImageRecipeRequest = z.infer<typeof GetImageRecipeRequestSchema>

export const ImageVersionArnOrBuildVersionArnSchema = z
  .string()
  .regex(
    /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image\/[a-z0-9-_]+\/(?:(?:([0-9]+|x)\.([0-9]+|x)\.([0-9]+|x))|(?:[0-9]+\.[0-9]+\.[0-9]+\/[0-9]+))$/,
  )

export type ImageVersionArnOrBuildVersionArn = z.infer<
  typeof ImageVersionArnOrBuildVersionArnSchema
>

export const GetImageRequestSchema = z.object({})

export type GetImageRequest = z.infer<typeof GetImageRequestSchema>

export const GetInfrastructureConfigurationRequestSchema = z
  .object({})
  .meta({ description: 'GetInfrastructureConfiguration request object.' })

export type GetInfrastructureConfigurationRequest = z.infer<
  typeof GetInfrastructureConfigurationRequestSchema
>

export const GetWorkflowExecutionRequestSchema = z.object({})

export type GetWorkflowExecutionRequest = z.infer<typeof GetWorkflowExecutionRequestSchema>

export const GetWorkflowStepExecutionRequestSchema = z.object({})

export type GetWorkflowStepExecutionRequest = z.infer<typeof GetWorkflowStepExecutionRequestSchema>

export const ImageScanFindingsFilterListSchema = z.array(ImageScanFindingsFilterSchema).length(1)

export type ImageScanFindingsFilterList = z.infer<typeof ImageScanFindingsFilterListSchema>

export const ImageVersionArnSchema = z
  .string()
  .regex(
    /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+$/,
  )

export type ImageVersionArn = z.infer<typeof ImageVersionArnSchema>

export const ImportComponentRequestSchema = z.object({
  name: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The name of the component.' }),
  ),
  semanticVersion: z.intersection(
    VersionNumberSchema,
    z
      .any()
      .meta({
        description:
          '<p>The semantic version of the component. This version follows the semantic version syntax.</p> <note> <p>The semantic version has four nodes: &lt;major&gt;.&lt;minor&gt;.&lt;patch&gt;/&lt;build&gt;. You can assign values for the first three, and can filter on all of them.</p> <p> <b>Filtering:</b> With semantic versioning, you have the flexibility to use wildcards (x) to specify the most recent versions or nodes when selecting the base image or components for your recipe. When you use a wildcard in any node, all nodes to the right of the first wildcard must also be wildcards.</p> </note>',
      }),
  ),
  description: z
    .intersection(
      NonEmptyStringSchema,
      z
        .any()
        .meta({
          description: 'The description of the component. Describes the contents of the component.',
        }),
    )
    .exactOptional(),
  changeDescription: z
    .intersection(
      NonEmptyStringSchema,
      z
        .any()
        .meta({
          description:
            'The change description of the component. This description indicates the change that has been made in this version, or what makes this version different from other versions of this component.',
        }),
    )
    .exactOptional(),
  type: z.intersection(
    ComponentTypeSchema,
    z
      .any()
      .meta({
        description:
          'The type of the component denotes whether the component is used to build the image, or only to test it.',
      }),
  ),
  format: z.intersection(
    ComponentFormatSchema,
    z
      .any()
      .meta({ description: 'The format of the resource that you want to import as a component.' }),
  ),
  platform: z.intersection(
    PlatformSchema,
    z.any().meta({ description: 'The platform of the component.' }),
  ),
  data: z
    .intersection(
      NonEmptyStringSchema,
      z
        .any()
        .meta({
          description:
            'The data of the component. Used to specify the data inline. Either <code>data</code> or <code>uri</code> can be used to specify the data within the component.',
        }),
    )
    .exactOptional(),
  uri: z
    .intersection(
      UriSchema,
      z
        .any()
        .meta({
          description:
            'The uri of the component. Must be an Amazon S3 URL and the requester must have permission to access the Amazon S3 bucket. If you use Amazon S3, you can specify component content up to your service quota. Either <code>data</code> or <code>uri</code> can be used to specify the data within the component.',
        }),
    )
    .exactOptional(),
  kmsKeyId: z
    .intersection(
      NonEmptyStringSchema,
      z
        .any()
        .meta({
          description: 'The ID of the KMS key that should be used to encrypt this component.',
        }),
    )
    .exactOptional(),
  tags: z
    .intersection(TagMapSchema, z.any().meta({ description: 'The tags of the component.' }))
    .exactOptional(),
  clientToken: z.intersection(
    ClientTokenSchema,
    z.any().meta({ description: 'The idempotency token of the component.' }),
  ),
})

export type ImportComponentRequest = z.infer<typeof ImportComponentRequestSchema>

export const ImportVmImageRequestSchema = z.object({
  name: z.intersection(
    NonEmptyStringSchema,
    z
      .any()
      .meta({ description: 'The name of the base image that is created by the import process.' }),
  ),
  semanticVersion: z.intersection(
    VersionNumberSchema,
    z
      .any()
      .meta({
        description:
          '<p>The semantic version to attach to the base image that was created during the import process. This version follows the semantic version syntax.</p> <note> <p>The semantic version has four nodes: &lt;major&gt;.&lt;minor&gt;.&lt;patch&gt;/&lt;build&gt;. You can assign values for the first three, and can filter on all of them.</p> <p> <b>Assignment:</b> For the first three nodes you can assign any positive integer value, including zero, with an upper limit of 2^30-1, or 1073741823 for each node. Image Builder automatically assigns the build number to the fourth node.</p> <p> <b>Patterns:</b> You can use any numeric pattern that adheres to the assignment requirements for the nodes that you can assign. For example, you might choose a software version pattern, such as 1.0.0, or a date, such as 2021.01.01.</p> </note>',
      }),
  ),
  description: z
    .intersection(
      NonEmptyStringSchema,
      z
        .any()
        .meta({
          description: 'The description for the base image that is created by the import process.',
        }),
    )
    .exactOptional(),
  platform: z.intersection(
    PlatformSchema,
    z.any().meta({ description: 'The operating system platform for the imported VM.' }),
  ),
  osVersion: z
    .intersection(
      OsVersionSchema,
      z.any().meta({ description: 'The operating system version for the imported VM.' }),
    )
    .exactOptional(),
  vmImportTaskId: z.intersection(
    NonEmptyStringSchema,
    z
      .any()
      .meta({
        description:
          'The <code>importTaskId</code> (API) or <code>ImportTaskId</code> (CLI) from the Amazon EC2 VM import process. Image Builder retrieves information from the import process to pull in the AMI that is created from the VM source as the base image for your recipe.',
      }),
  ),
  tags: z
    .intersection(
      TagMapSchema,
      z.any().meta({ description: 'Tags that are attached to the import resources.' }),
    )
    .exactOptional(),
  clientToken: z.intersection(
    ClientTokenSchema,
    z
      .any()
      .meta({
        description:
          'Unique, case-sensitive identifier you provide to ensure idempotency of the request. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/Run_Instance_Idempotency.html">Ensuring idempotency</a> in the <i>Amazon EC2 API Reference</i>.',
      }),
  ),
})

export type ImportVmImageRequest = z.infer<typeof ImportVmImageRequestSchema>

export const RestrictedIntegerSchema = z.int().min(1).max(25)

export type RestrictedInteger = z.infer<typeof RestrictedIntegerSchema>

export const ListComponentBuildVersionsRequestSchema = z.object({
  componentVersionArn: z.intersection(
    ComponentVersionArnSchema,
    z
      .any()
      .meta({
        description:
          'The component version Amazon Resource Name (ARN) whose versions you want to list.',
      }),
  ),
  maxResults: z
    .intersection(
      RestrictedIntegerSchema,
      z.any().meta({ description: 'The maximum items to return in a request.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
        }),
    )
    .exactOptional(),
})

export type ListComponentBuildVersionsRequest = z.infer<
  typeof ListComponentBuildVersionsRequestSchema
>

export const OwnershipSchema = z.enum(['Self', 'Shared', 'Amazon', 'ThirdParty'])

export type Ownership = z.infer<typeof OwnershipSchema>

export const ListComponentsRequestSchema = z.object({
  owner: z
    .intersection(
      OwnershipSchema,
      z
        .any()
        .meta({
          description:
            'Filters results based on the type of owner for the component. By default, this request returns a list of components that your account owns. To see results for other types of owners, you can specify components that Amazon manages, third party components, or components that other accounts have shared with you.',
        }),
    )
    .exactOptional(),
  filters: z
    .intersection(
      FilterListSchema,
      z
        .any()
        .meta({
          description:
            '<p>Use the following filters to streamline results:</p> <ul> <li> <p> <code>description</code> </p> </li> <li> <p> <code>name</code> </p> </li> <li> <p> <code>platform</code> </p> </li> <li> <p> <code>supportedOsVersion</code> </p> </li> <li> <p> <code>type</code> </p> </li> <li> <p> <code>version</code> </p> </li> </ul>',
        }),
    )
    .exactOptional(),
  byName: z
    .intersection(
      BooleanSchema,
      z.any().meta({ description: 'Returns the list of components for the specified name.' }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      RestrictedIntegerSchema,
      z.any().meta({ description: 'The maximum items to return in a request.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
        }),
    )
    .exactOptional(),
})

export type ListComponentsRequest = z.infer<typeof ListComponentsRequestSchema>

export const ListContainerRecipesRequestSchema = z.object({
  owner: z
    .intersection(
      OwnershipSchema,
      z
        .any()
        .meta({
          description:
            'Returns container recipes belonging to the specified owner, that have been shared with you. You can omit this field to return container recipes belonging to your account.',
        }),
    )
    .exactOptional(),
  filters: z
    .intersection(
      FilterListSchema,
      z
        .any()
        .meta({
          description:
            '<p>Use the following filters to streamline results:</p> <ul> <li> <p> <code>containerType</code> </p> </li> <li> <p> <code>name</code> </p> </li> <li> <p> <code>parentImage</code> </p> </li> <li> <p> <code>platform</code> </p> </li> </ul>',
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      RestrictedIntegerSchema,
      z.any().meta({ description: 'The maximum items to return in a request.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NonEmptyStringSchema,
      z
        .any()
        .meta({
          description:
            'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
        }),
    )
    .exactOptional(),
})

export type ListContainerRecipesRequest = z.infer<typeof ListContainerRecipesRequestSchema>

export const ListDistributionConfigurationsRequestSchema = z.object({
  filters: z
    .intersection(
      FilterListSchema,
      z.any().meta({ description: 'You can filter on <code>name</code> to streamline results.' }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      RestrictedIntegerSchema,
      z.any().meta({ description: 'The maximum items to return in a request.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
        }),
    )
    .exactOptional(),
})

export type ListDistributionConfigurationsRequest = z.infer<
  typeof ListDistributionConfigurationsRequestSchema
>

export const ListImageBuildVersionsRequestSchema = z.object({
  imageVersionArn: z.intersection(
    ImageVersionArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the image whose build versions you want to retrieve.',
      }),
  ),
  filters: z
    .intersection(
      FilterListSchema,
      z
        .any()
        .meta({
          description:
            '<p>Use the following filters to streamline results:</p> <ul> <li> <p> <code>name</code> </p> </li> <li> <p> <code>osVersion</code> </p> </li> <li> <p> <code>platform</code> </p> </li> <li> <p> <code>type</code> </p> </li> <li> <p> <code>version</code> </p> </li> </ul>',
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      RestrictedIntegerSchema,
      z.any().meta({ description: 'The maximum items to return in a request.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
        }),
    )
    .exactOptional(),
})

export type ListImageBuildVersionsRequest = z.infer<typeof ListImageBuildVersionsRequestSchema>

export const ListImagePackagesRequestSchema = z.object({
  imageBuildVersionArn: z.intersection(
    ImageBuildVersionArnSchema,
    z
      .any()
      .meta({
        description:
          'Filter results for the ListImagePackages request by the Image Build Version ARN',
      }),
  ),
  maxResults: z
    .intersection(
      RestrictedIntegerSchema,
      z.any().meta({ description: 'The maximum items to return in a request.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
        }),
    )
    .exactOptional(),
})

export type ListImagePackagesRequest = z.infer<typeof ListImagePackagesRequestSchema>

export const ListImagePipelineImagesRequestSchema = z.object({
  imagePipelineArn: z.intersection(
    ImagePipelineArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the image pipeline whose images you want to view.',
      }),
  ),
  filters: z
    .intersection(
      FilterListSchema,
      z
        .any()
        .meta({
          description:
            '<p>Use the following filters to streamline results:</p> <ul> <li> <p> <code>name</code> </p> </li> <li> <p> <code>version</code> </p> </li> </ul>',
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      RestrictedIntegerSchema,
      z.any().meta({ description: 'The maximum items to return in a request.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
        }),
    )
    .exactOptional(),
})

export type ListImagePipelineImagesRequest = z.infer<typeof ListImagePipelineImagesRequestSchema>

export const ListImagePipelinesRequestSchema = z.object({
  filters: z
    .intersection(
      FilterListSchema,
      z
        .any()
        .meta({
          description:
            '<p>Use the following filters to streamline results:</p> <ul> <li> <p> <code>description</code> </p> </li> <li> <p> <code>distributionConfigurationArn</code> </p> </li> <li> <p> <code>imageRecipeArn</code> </p> </li> <li> <p> <code>infrastructureConfigurationArn</code> </p> </li> <li> <p> <code>name</code> </p> </li> <li> <p> <code>status</code> </p> </li> </ul>',
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      RestrictedIntegerSchema,
      z.any().meta({ description: 'The maximum items to return in a request.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
        }),
    )
    .exactOptional(),
})

export type ListImagePipelinesRequest = z.infer<typeof ListImagePipelinesRequestSchema>

export const ListImageRecipesRequestSchema = z.object({
  owner: z
    .intersection(
      OwnershipSchema,
      z
        .any()
        .meta({
          description:
            'The owner defines which image recipes you want to list. By default, this request will only show image recipes owned by your account. You can use this field to specify if you want to view image recipes owned by yourself, by Amazon, or those image recipes that have been shared with you by other customers.',
        }),
    )
    .exactOptional(),
  filters: z
    .intersection(
      FilterListSchema,
      z
        .any()
        .meta({
          description:
            '<p>Use the following filters to streamline results:</p> <ul> <li> <p> <code>name</code> </p> </li> <li> <p> <code>parentImage</code> </p> </li> <li> <p> <code>platform</code> </p> </li> </ul>',
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      RestrictedIntegerSchema,
      z.any().meta({ description: 'The maximum items to return in a request.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
        }),
    )
    .exactOptional(),
})

export type ListImageRecipesRequest = z.infer<typeof ListImageRecipesRequestSchema>

export const ListImageScanFindingAggregationsRequestSchema = z.object({
  filter: FilterSchema.exactOptional(),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
        }),
    )
    .exactOptional(),
})

export type ListImageScanFindingAggregationsRequest = z.infer<
  typeof ListImageScanFindingAggregationsRequestSchema
>

export const ListImageScanFindingsRequestSchema = z.object({
  filters: z
    .intersection(
      ImageScanFindingsFilterListSchema,
      z
        .any()
        .meta({
          description:
            "<p>An array of name value pairs that you can use to filter your results. You can use the following filters to streamline results:</p> <ul> <li> <p> <code>imageBuildVersionArn</code> </p> </li> <li> <p> <code>imagePipelineArn</code> </p> </li> <li> <p> <code>vulnerabilityId</code> </p> </li> <li> <p> <code>severity</code> </p> </li> </ul> <p>If you don't request a filter, then all findings in your account are listed.</p>",
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      RestrictedIntegerSchema,
      z.any().meta({ description: 'The maximum items to return in a request.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
        }),
    )
    .exactOptional(),
})

export type ListImageScanFindingsRequest = z.infer<typeof ListImageScanFindingsRequestSchema>

export const ListImagesRequestSchema = z.object({
  owner: z
    .intersection(
      OwnershipSchema,
      z
        .any()
        .meta({
          description:
            'The owner defines which images you want to list. By default, this request will only show images owned by your account. You can use this field to specify if you want to view images owned by yourself, by Amazon, or those images that have been shared with you by other customers.',
        }),
    )
    .exactOptional(),
  filters: z
    .intersection(
      FilterListSchema,
      z
        .any()
        .meta({
          description:
            '<p>Use the following filters to streamline results:</p> <ul> <li> <p> <code>name</code> </p> </li> <li> <p> <code>osVersion</code> </p> </li> <li> <p> <code>platform</code> </p> </li> <li> <p> <code>type</code> </p> </li> <li> <p> <code>version</code> </p> </li> </ul>',
        }),
    )
    .exactOptional(),
  byName: z
    .intersection(
      BooleanSchema,
      z.any().meta({ description: 'Requests a list of images with a specific recipe name.' }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      RestrictedIntegerSchema,
      z.any().meta({ description: 'The maximum items to return in a request.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
        }),
    )
    .exactOptional(),
  includeDeprecated: z
    .intersection(
      NullableBooleanSchema,
      z.any().meta({ description: 'Includes deprecated images in the response list.' }),
    )
    .exactOptional(),
})

export type ListImagesRequest = z.infer<typeof ListImagesRequestSchema>

export const ListInfrastructureConfigurationsRequestSchema = z.object({
  filters: z
    .intersection(
      FilterListSchema,
      z.any().meta({ description: 'You can filter on <code>name</code> to streamline results.' }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      RestrictedIntegerSchema,
      z.any().meta({ description: 'The maximum items to return in a request.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
        }),
    )
    .exactOptional(),
})

export type ListInfrastructureConfigurationsRequest = z.infer<
  typeof ListInfrastructureConfigurationsRequestSchema
>

export const ListTagsForResourceRequestSchema = z.object({})

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const ListWorkflowExecutionsRequestSchema = z.object({
  maxResults: z
    .intersection(
      RestrictedIntegerSchema,
      z.any().meta({ description: 'The maximum items to return in a request.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
        }),
    )
    .exactOptional(),
  imageBuildVersionArn: z.intersection(
    ImageBuildVersionArnSchema,
    z
      .any()
      .meta({
        description:
          'List all workflow runtime instances for the specified image build version resource ARN.',
      }),
  ),
})

export type ListWorkflowExecutionsRequest = z.infer<typeof ListWorkflowExecutionsRequestSchema>

export const ListWorkflowStepExecutionsRequestSchema = z.object({
  maxResults: z
    .intersection(
      RestrictedIntegerSchema,
      z.any().meta({ description: 'The maximum items to return in a request.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
        }),
    )
    .exactOptional(),
  workflowExecutionId: z.intersection(
    WorkflowExecutionIdSchema,
    z
      .any()
      .meta({
        description:
          'The unique identifier that Image Builder assigned to keep track of runtime details when it ran the workflow.',
      }),
  ),
})

export type ListWorkflowStepExecutionsRequest = z.infer<
  typeof ListWorkflowStepExecutionsRequestSchema
>

export const PutComponentPolicyRequestSchema = z.object({
  componentArn: z.intersection(
    ComponentBuildVersionArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the component that this policy should be applied to.',
      }),
  ),
  policy: z.intersection(
    ResourcePolicyDocumentSchema,
    z.any().meta({ description: 'The policy to apply.' }),
  ),
})

export type PutComponentPolicyRequest = z.infer<typeof PutComponentPolicyRequestSchema>

export const PutContainerRecipePolicyRequestSchema = z.object({
  containerRecipeArn: z.intersection(
    ContainerRecipeArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the container recipe that this policy should be applied to.',
      }),
  ),
  policy: z.intersection(
    ResourcePolicyDocumentSchema,
    z.any().meta({ description: 'The policy to apply to the container recipe.' }),
  ),
})

export type PutContainerRecipePolicyRequest = z.infer<typeof PutContainerRecipePolicyRequestSchema>

export const PutImagePolicyRequestSchema = z.object({
  imageArn: z.intersection(
    ImageBuildVersionArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the image that this policy should be applied to.',
      }),
  ),
  policy: z.intersection(
    ResourcePolicyDocumentSchema,
    z.any().meta({ description: 'The policy to apply.' }),
  ),
})

export type PutImagePolicyRequest = z.infer<typeof PutImagePolicyRequestSchema>

export const PutImageRecipePolicyRequestSchema = z.object({
  imageRecipeArn: z.intersection(
    ImageRecipeArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the image recipe that this policy should be applied to.',
      }),
  ),
  policy: z.intersection(
    ResourcePolicyDocumentSchema,
    z.any().meta({ description: 'The policy to apply.' }),
  ),
})

export type PutImageRecipePolicyRequest = z.infer<typeof PutImageRecipePolicyRequestSchema>

export const StartImagePipelineExecutionRequestSchema = z.object({
  imagePipelineArn: z.intersection(
    ImagePipelineArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the image pipeline that you want to manually invoke.',
      }),
  ),
  clientToken: z.intersection(
    ClientTokenSchema,
    z.any().meta({ description: 'The idempotency token used to make this request idempotent.' }),
  ),
})

export type StartImagePipelineExecutionRequest = z.infer<
  typeof StartImagePipelineExecutionRequestSchema
>

export const TagKeyListSchema = z.array(TagKeySchema).min(1).max(50)

export type TagKeyList = z.infer<typeof TagKeyListSchema>

export const TagResourceRequestSchema = z.object({
  tags: z.intersection(
    TagMapSchema,
    z.any().meta({ description: 'The tags to apply to the resource.' }),
  ),
})

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = z.object({})

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const UpdateDistributionConfigurationRequestSchema = z.object({
  distributionConfigurationArn: z.intersection(
    DistributionConfigurationArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the distribution configuration that you want to update.',
      }),
  ),
  description: z
    .intersection(
      NonEmptyStringSchema,
      z.any().meta({ description: 'The description of the distribution configuration.' }),
    )
    .exactOptional(),
  distributions: z.intersection(
    DistributionListSchema,
    z.any().meta({ description: 'The distributions of the distribution configuration.' }),
  ),
  clientToken: z.intersection(
    ClientTokenSchema,
    z.any().meta({ description: 'The idempotency token of the distribution configuration.' }),
  ),
})

export type UpdateDistributionConfigurationRequest = z.infer<
  typeof UpdateDistributionConfigurationRequestSchema
>

export const UpdateImagePipelineRequestSchema = z.object({
  imagePipelineArn: z.intersection(
    ImagePipelineArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the image pipeline that you want to update.',
      }),
  ),
  description: z
    .intersection(
      NonEmptyStringSchema,
      z.any().meta({ description: 'The description of the image pipeline.' }),
    )
    .exactOptional(),
  imageRecipeArn: z
    .intersection(
      ImageRecipeArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the image recipe that will be used to configure images updated by this image pipeline.',
        }),
    )
    .exactOptional(),
  containerRecipeArn: z
    .intersection(
      ContainerRecipeArnSchema,
      z
        .any()
        .meta({
          description: 'The Amazon Resource Name (ARN) of the container pipeline to update.',
        }),
    )
    .exactOptional(),
  infrastructureConfigurationArn: z.intersection(
    InfrastructureConfigurationArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the infrastructure configuration that Image Builder uses to build images that this image pipeline has updated.',
      }),
  ),
  distributionConfigurationArn: z
    .intersection(
      DistributionConfigurationArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the distribution configuration that Image Builder uses to configure and distribute images that this image pipeline has updated.',
        }),
    )
    .exactOptional(),
  imageTestsConfiguration: z
    .intersection(
      ImageTestsConfigurationSchema,
      z.any().meta({ description: 'The image test configuration of the image pipeline.' }),
    )
    .exactOptional(),
  enhancedImageMetadataEnabled: z
    .intersection(
      NullableBooleanSchema,
      z
        .any()
        .meta({
          description:
            'Collects additional information about the image being created, including the operating system (OS) version and package list. This information is used to enhance the overall experience of using EC2 Image Builder. Enabled by default.',
        }),
    )
    .exactOptional(),
  schedule: z
    .intersection(
      ScheduleSchema,
      z.any().meta({ description: 'The schedule of the image pipeline.' }),
    )
    .exactOptional(),
  status: z
    .intersection(
      PipelineStatusSchema,
      z.any().meta({ description: 'The status of the image pipeline.' }),
    )
    .exactOptional(),
  clientToken: z.intersection(
    ClientTokenSchema,
    z.any().meta({ description: 'The idempotency token used to make this request idempotent.' }),
  ),
  imageScanningConfiguration: z
    .intersection(
      ImageScanningConfigurationSchema,
      z.any().meta({ description: 'Contains settings for vulnerability scans.' }),
    )
    .exactOptional(),
})

export type UpdateImagePipelineRequest = z.infer<typeof UpdateImagePipelineRequestSchema>

export const UpdateInfrastructureConfigurationRequestSchema = z.object({
  infrastructureConfigurationArn: z.intersection(
    InfrastructureConfigurationArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the infrastructure configuration that you want to update.',
      }),
  ),
  description: z
    .intersection(
      NonEmptyStringSchema,
      z.any().meta({ description: 'The description of the infrastructure configuration.' }),
    )
    .exactOptional(),
  instanceTypes: z
    .intersection(
      InstanceTypeListSchema,
      z
        .any()
        .meta({
          description:
            'The instance types of the infrastructure configuration. You can specify one or more instance types to use for this build. The service will pick one of these instance types based on availability.',
        }),
    )
    .exactOptional(),
  instanceProfileName: z.intersection(
    InstanceProfileNameTypeSchema,
    z
      .any()
      .meta({
        description:
          'The instance profile to associate with the instance used to customize your Amazon EC2 AMI.',
      }),
  ),
  securityGroupIds: z
    .intersection(
      SecurityGroupIdsSchema,
      z
        .any()
        .meta({
          description:
            'The security group IDs to associate with the instance used to customize your Amazon EC2 AMI.',
        }),
    )
    .exactOptional(),
  subnetId: z
    .intersection(
      NonEmptyStringSchema,
      z
        .any()
        .meta({
          description:
            'The subnet ID to place the instance used to customize your Amazon EC2 AMI in.',
        }),
    )
    .exactOptional(),
  logging: z
    .intersection(
      LoggingSchema,
      z
        .any()
        .meta({ description: 'The logging configuration of the infrastructure configuration.' }),
    )
    .exactOptional(),
  keyPair: z
    .intersection(
      NonEmptyStringSchema,
      z
        .any()
        .meta({
          description:
            'The key pair of the infrastructure configuration. You can use this to log on to and debug the instance used to create your image.',
        }),
    )
    .exactOptional(),
  terminateInstanceOnFailure: z
    .intersection(
      NullableBooleanSchema,
      z
        .any()
        .meta({
          description:
            'The terminate instance on failure setting of the infrastructure configuration. Set to false if you want Image Builder to retain the instance used to configure your AMI if the build or test phase of your workflow fails.',
        }),
    )
    .exactOptional(),
  snsTopicArn: z
    .intersection(
      SnsTopicArnSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) for the SNS topic to which we send image build event notifications.</p> <note> <p>EC2 Image Builder is unable to send notifications to SNS topics that are encrypted using keys from other accounts. The key that is used to encrypt the SNS topic must reside in the account that the Image Builder service runs under.</p> </note>',
        }),
    )
    .exactOptional(),
  clientToken: z.intersection(
    ClientTokenSchema,
    z.any().meta({ description: 'The idempotency token used to make this request idempotent.' }),
  ),
  resourceTags: z
    .intersection(
      ResourceTagMapSchema,
      z.any().meta({ description: 'The tags attached to the resource created by Image Builder.' }),
    )
    .exactOptional(),
  instanceMetadataOptions: z
    .intersection(
      InstanceMetadataOptionsSchema,
      z
        .any()
        .meta({
          description:
            '<p>The instance metadata options that you can set for the HTTP requests that pipeline builds use to launch EC2 build and test instances. For more information about instance metadata options, see one of the following links:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/configuring-instance-metadata-options.html">Configure the instance metadata options</a> in the <i> <i>Amazon EC2 User Guide</i> </i> for Linux instances.</p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/configuring-instance-metadata-options.html">Configure the instance metadata options</a> in the <i> <i>Amazon EC2 Windows Guide</i> </i> for Windows instances.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type UpdateInfrastructureConfigurationRequest = z.infer<
  typeof UpdateInfrastructureConfigurationRequestSchema
>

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

export const putCancelImageCreationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    imageBuildVersionArn: z
      .string()
      .regex(
        /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+\/[0-9]+$/,
      )
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the image that you want to cancel creation for.',
      }),
    clientToken: z
      .string()
      .min(1)
      .max(36)
      .meta({
        description:
          'Unique, case-sensitive identifier you provide to ensure idempotency of the request. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/Run_Instance_Idempotency.html">Ensuring idempotency</a> in the <i>Amazon EC2 API Reference</i>.',
      }),
  }),
  response: CancelImageCreationResponseSchema,
})

export const putCreateComponentHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    name: z
      .string()
      .regex(/^[-_A-Za-z-0-9][-_A-Za-z0-9 ]{1,126}[-_A-Za-z-0-9]$/)
      .meta({ description: 'The name of the component.' }),
    semanticVersion: z
      .string()
      .regex(/^[0-9]+\.[0-9]+\.[0-9]+$/)
      .meta({
        description:
          '<p>The semantic version of the component. This version follows the semantic version syntax.</p> <note> <p>The semantic version has four nodes: &lt;major&gt;.&lt;minor&gt;.&lt;patch&gt;/&lt;build&gt;. You can assign values for the first three, and can filter on all of them.</p> <p> <b>Assignment:</b> For the first three nodes you can assign any positive integer value, including zero, with an upper limit of 2^30-1, or 1073741823 for each node. Image Builder automatically assigns the build number to the fourth node.</p> <p> <b>Patterns:</b> You can use any numeric pattern that adheres to the assignment requirements for the nodes that you can assign. For example, you might choose a software version pattern, such as 1.0.0, or a date, such as 2021.01.01.</p> </note>',
      }),
    description: z
      .string()
      .min(1)
      .max(1024)
      .meta({ description: 'Describes the contents of the component.' })
      .exactOptional(),
    changeDescription: z
      .string()
      .min(1)
      .max(1024)
      .meta({
        description:
          'The change description of the component. Describes what change has been made in this version, or what makes this version different from other versions of this component.',
      })
      .exactOptional(),
    platform: z
      .enum(['Windows', 'Linux'])
      .meta({ description: 'The operating system platform of the component.' }),
    supportedOsVersions: z
      .array(OsVersionSchema)
      .min(1)
      .max(25)
      .meta({
        description:
          'The operating system (OS) version supported by the component. If the OS information is available, a prefix match is performed against the base image OS version during image recipe creation.',
      })
      .exactOptional(),
    data: z
      .string()
      .regex(/[^\x00]+/)
      .min(1)
      .max(16000)
      .meta({
        description:
          'Component <code>data</code> contains inline YAML document content for the component. Alternatively, you can specify the <code>uri</code> of a YAML document file stored in Amazon S3. However, you cannot specify both properties.',
      })
      .exactOptional(),
    uri: z
      .string()
      .meta({
        description:
          '<p>The <code>uri</code> of a YAML component document file. This must be an S3 URL (<code>s3://bucket/key</code>), and the requester must have permission to access the S3 bucket it points to. If you use Amazon S3, you can specify component content up to your service quota.</p> <p>Alternatively, you can specify the YAML document inline, using the component <code>data</code> property. You cannot specify both properties.</p>',
      })
      .exactOptional(),
    kmsKeyId: z
      .string()
      .min(1)
      .max(1024)
      .meta({ description: 'The ID of the KMS key that is used to encrypt this component.' })
      .exactOptional(),
    tags: z
      .record(z.string(), TagValueSchema)
      .meta({ description: 'The tags that apply to the component.' })
      .exactOptional(),
    clientToken: z
      .string()
      .min(1)
      .max(36)
      .meta({ description: 'The idempotency token of the component.' }),
  }),
  response: CreateComponentResponseSchema,
})

export const putCreateContainerRecipeHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    containerType: z.literal('DOCKER').meta({ description: 'The type of container to create.' }),
    name: z
      .string()
      .regex(/^[-_A-Za-z-0-9][-_A-Za-z0-9 ]{1,126}[-_A-Za-z-0-9]$/)
      .meta({ description: 'The name of the container recipe.' }),
    description: z
      .string()
      .min(1)
      .max(1024)
      .meta({ description: 'The description of the container recipe.' })
      .exactOptional(),
    semanticVersion: z
      .string()
      .regex(/^[0-9]+\.[0-9]+\.[0-9]+$/)
      .meta({
        description:
          '<p>The semantic version of the container recipe. This version follows the semantic version syntax.</p> <note> <p>The semantic version has four nodes: &lt;major&gt;.&lt;minor&gt;.&lt;patch&gt;/&lt;build&gt;. You can assign values for the first three, and can filter on all of them.</p> <p> <b>Assignment:</b> For the first three nodes you can assign any positive integer value, including zero, with an upper limit of 2^30-1, or 1073741823 for each node. Image Builder automatically assigns the build number to the fourth node.</p> <p> <b>Patterns:</b> You can use any numeric pattern that adheres to the assignment requirements for the nodes that you can assign. For example, you might choose a software version pattern, such as 1.0.0, or a date, such as 2021.01.01.</p> </note>',
      }),
    components: z
      .array(ComponentConfigurationSchema)
      .min(1)
      .meta({
        description:
          'Components for build and test that are included in the container recipe. Recipes require a minimum of one build component, and can have a maximum of 20 build and test components in any combination.',
      }),
    instanceConfiguration: z
      .object({
        image: z
          .intersection(
            NonEmptyStringSchema,
            z
              .any()
              .meta({
                description:
                  'The AMI ID to use as the base image for a container build and test instance. If not specified, Image Builder will use the appropriate ECS-optimized AMI as a base image.',
              }),
          )
          .exactOptional(),
        blockDeviceMappings: z
          .intersection(
            InstanceBlockDeviceMappingsSchema,
            z
              .any()
              .meta({
                description:
                  'Defines the block devices to attach for building an instance from this Image Builder AMI.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Defines a custom base AMI and block device mapping configurations of an instance used for building and testing container images.',
      })
      .exactOptional(),
    dockerfileTemplateData: z
      .string()
      .regex(/[^\x00]+/)
      .min(1)
      .max(16000)
      .meta({
        description: 'The Dockerfile template used to build your image as an inline data blob.',
      })
      .exactOptional(),
    dockerfileTemplateUri: z
      .string()
      .meta({
        description:
          'The Amazon S3 URI for the Dockerfile that will be used to build your container image.',
      })
      .exactOptional(),
    platformOverride: z
      .enum(['Windows', 'Linux'])
      .meta({
        description: 'Specifies the operating system platform when you use a custom base image.',
      })
      .exactOptional(),
    imageOsVersionOverride: z
      .string()
      .min(1)
      .max(1024)
      .meta({ description: 'Specifies the operating system version for the base image.' })
      .exactOptional(),
    parentImage: z
      .string()
      .min(1)
      .max(1024)
      .meta({ description: 'The base image for the container recipe.' }),
    tags: z
      .record(z.string(), TagValueSchema)
      .meta({ description: 'Tags that are attached to the container recipe.' })
      .exactOptional(),
    workingDirectory: z
      .string()
      .min(1)
      .max(1024)
      .meta({ description: 'The working directory for use during build and test workflows.' })
      .exactOptional(),
    targetRepository: z
      .object({
        service: z
          .intersection(
            ContainerRepositoryServiceSchema,
            z
              .any()
              .meta({ description: 'Specifies the service in which this image was registered.' }),
          )
          .exactOptional(),
        repositoryName: z
          .intersection(
            NonEmptyStringSchema,
            z
              .any()
              .meta({
                description:
                  'The name of the container repository where the output container image is stored. This name is prefixed by the repository location.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description: 'The container repository where the output container image is stored.',
      }),
    kmsKeyId: z
      .string()
      .min(1)
      .max(1024)
      .meta({ description: 'Identifies which KMS key is used to encrypt the container image.' })
      .exactOptional(),
    clientToken: z
      .string()
      .min(1)
      .max(36)
      .meta({ description: 'The client token used to make this request idempotent.' }),
  }),
  response: CreateContainerRecipeResponseSchema,
})

export const putCreateDistributionConfigurationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    name: z
      .string()
      .regex(/^[-_A-Za-z-0-9][-_A-Za-z0-9 ]{1,126}[-_A-Za-z-0-9]$/)
      .meta({ description: 'The name of the distribution configuration.' }),
    description: z
      .string()
      .min(1)
      .max(1024)
      .meta({ description: 'The description of the distribution configuration.' })
      .exactOptional(),
    distributions: z
      .array(DistributionSchema)
      .meta({ description: 'The distributions of the distribution configuration.' }),
    tags: z
      .record(z.string(), TagValueSchema)
      .meta({ description: 'The tags of the distribution configuration.' })
      .exactOptional(),
    clientToken: z
      .string()
      .min(1)
      .max(36)
      .meta({ description: 'The idempotency token of the distribution configuration.' }),
  }),
  response: CreateDistributionConfigurationResponseSchema,
})

export const putCreateImageHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    imageRecipeArn: z
      .string()
      .regex(
        /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image-recipe\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+$/,
      )
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the image recipe that defines how images are configured, tested, and assessed.',
      })
      .exactOptional(),
    containerRecipeArn: z
      .string()
      .regex(
        /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):container-recipe\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+$/,
      )
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the container recipe that defines how images are configured and tested.',
      })
      .exactOptional(),
    distributionConfigurationArn: z
      .string()
      .regex(
        /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):distribution-configuration\/[a-z0-9-_]+$/,
      )
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the distribution configuration that defines and configures the outputs of your pipeline.',
      })
      .exactOptional(),
    infrastructureConfigurationArn: z
      .string()
      .regex(
        /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):infrastructure-configuration\/[a-z0-9-_]+$/,
      )
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the infrastructure configuration that defines the environment in which your image will be built and tested.',
      }),
    imageTestsConfiguration: z
      .object({
        imageTestsEnabled: z
          .intersection(
            NullableBooleanSchema,
            z
              .any()
              .meta({
                description:
                  'Determines if tests should run after building the image. Image Builder defaults to enable tests to run following the image build, before image distribution.',
              }),
          )
          .exactOptional(),
        timeoutMinutes: z
          .intersection(
            ImageTestsTimeoutMinutesSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The maximum time in minutes that tests are permitted to run.</p> <note> <p>The timeoutMinutes attribute is not currently active. This value is ignored.</p> </note>',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Configure image tests for your pipeline build. Tests run after building the image, to verify that the AMI or container image is valid before distributing it.',
      })
      .exactOptional(),
    enhancedImageMetadataEnabled: z
      .boolean()
      .meta({
        description:
          'Collects additional information about the image being created, including the operating system (OS) version and package list. This information is used to enhance the overall experience of using EC2 Image Builder. Enabled by default.',
      })
      .exactOptional(),
    tags: z
      .record(z.string(), TagValueSchema)
      .meta({ description: 'The tags of the image.' })
      .exactOptional(),
    clientToken: z
      .string()
      .min(1)
      .max(36)
      .meta({ description: 'The idempotency token used to make this request idempotent.' }),
    imageScanningConfiguration: z
      .object({
        imageScanningEnabled: z
          .intersection(
            NullableBooleanSchema,
            z
              .any()
              .meta({
                description:
                  'A setting that indicates whether Image Builder keeps a snapshot of the vulnerability scans that Amazon Inspector runs against the build instance when you create a new image.',
              }),
          )
          .exactOptional(),
        ecrConfiguration: z
          .intersection(
            EcrConfigurationSchema,
            z.any().meta({ description: 'Contains Amazon ECR settings for vulnerability scans.' }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Contains settings for Image Builder image resource and container image scans.',
      })
      .exactOptional(),
  }),
  response: CreateImageResponseSchema,
})

export const putCreateImagePipelineHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    name: z
      .string()
      .regex(/^[-_A-Za-z-0-9][-_A-Za-z0-9 ]{1,126}[-_A-Za-z-0-9]$/)
      .meta({ description: 'The name of the image pipeline.' }),
    description: z
      .string()
      .min(1)
      .max(1024)
      .meta({ description: 'The description of the image pipeline.' })
      .exactOptional(),
    imageRecipeArn: z
      .string()
      .regex(
        /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image-recipe\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+$/,
      )
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the image recipe that will be used to configure images created by this image pipeline.',
      })
      .exactOptional(),
    containerRecipeArn: z
      .string()
      .regex(
        /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):container-recipe\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+$/,
      )
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the container recipe that is used to configure images created by this container pipeline.',
      })
      .exactOptional(),
    infrastructureConfigurationArn: z
      .string()
      .regex(
        /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):infrastructure-configuration\/[a-z0-9-_]+$/,
      )
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the infrastructure configuration that will be used to build images created by this image pipeline.',
      }),
    distributionConfigurationArn: z
      .string()
      .regex(
        /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):distribution-configuration\/[a-z0-9-_]+$/,
      )
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the distribution configuration that will be used to configure and distribute images created by this image pipeline.',
      })
      .exactOptional(),
    imageTestsConfiguration: z
      .object({
        imageTestsEnabled: z
          .intersection(
            NullableBooleanSchema,
            z
              .any()
              .meta({
                description:
                  'Determines if tests should run after building the image. Image Builder defaults to enable tests to run following the image build, before image distribution.',
              }),
          )
          .exactOptional(),
        timeoutMinutes: z
          .intersection(
            ImageTestsTimeoutMinutesSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The maximum time in minutes that tests are permitted to run.</p> <note> <p>The timeoutMinutes attribute is not currently active. This value is ignored.</p> </note>',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Configure image tests for your pipeline build. Tests run after building the image, to verify that the AMI or container image is valid before distributing it.',
      })
      .exactOptional(),
    enhancedImageMetadataEnabled: z
      .boolean()
      .meta({
        description:
          'Collects additional information about the image being created, including the operating system (OS) version and package list. This information is used to enhance the overall experience of using EC2 Image Builder. Enabled by default.',
      })
      .exactOptional(),
    schedule: z
      .object({
        scheduleExpression: z
          .intersection(
            NonEmptyStringSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The cron expression determines how often EC2 Image Builder evaluates your <code>pipelineExecutionStartCondition</code>.</p> <p>For information on how to format a cron expression in Image Builder, see <a href="https://docs.aws.amazon.com/imagebuilder/latest/userguide/image-builder-cron.html">Use cron expressions in EC2 Image Builder</a>.</p>',
              }),
          )
          .exactOptional(),
        timezone: z
          .intersection(
            TimezoneSchema,
            z
              .any()
              .meta({
                description:
                  'The timezone that applies to the scheduling expression. For example, "Etc/UTC", "America/Los_Angeles" in the <a href="https://www.joda.org/joda-time/timezones.html">IANA timezone format</a>. If not specified this defaults to UTC.',
              }),
          )
          .exactOptional(),
        pipelineExecutionStartCondition: z
          .intersection(
            PipelineExecutionStartConditionSchema,
            z
              .any()
              .meta({
                description:
                  'The condition configures when the pipeline should trigger a new image build. When the <code>pipelineExecutionStartCondition</code> is set to <code>EXPRESSION_MATCH_AND_DEPENDENCY_UPDATES_AVAILABLE</code>, and you use semantic version filters on the base image or components in your image recipe, EC2 Image Builder will build a new image only when there are new versions of the image or components in your recipe that match the semantic version filter. When it is set to <code>EXPRESSION_MATCH_ONLY</code>, it will build a new image every time the CRON expression matches the current time. For semantic version syntax, see <a href="https://docs.aws.amazon.com/imagebuilder/latest/APIReference/API_CreateComponent.html">CreateComponent</a> in the <i> EC2 Image Builder API Reference</i>.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'A schedule configures how often and when a pipeline will automatically create a new image.',
      })
      .exactOptional(),
    status: z
      .enum(['DISABLED', 'ENABLED'])
      .meta({ description: 'The status of the image pipeline.' })
      .exactOptional(),
    tags: z
      .record(z.string(), TagValueSchema)
      .meta({ description: 'The tags of the image pipeline.' })
      .exactOptional(),
    clientToken: z
      .string()
      .min(1)
      .max(36)
      .meta({ description: 'The idempotency token used to make this request idempotent.' }),
    imageScanningConfiguration: z
      .object({
        imageScanningEnabled: z
          .intersection(
            NullableBooleanSchema,
            z
              .any()
              .meta({
                description:
                  'A setting that indicates whether Image Builder keeps a snapshot of the vulnerability scans that Amazon Inspector runs against the build instance when you create a new image.',
              }),
          )
          .exactOptional(),
        ecrConfiguration: z
          .intersection(
            EcrConfigurationSchema,
            z.any().meta({ description: 'Contains Amazon ECR settings for vulnerability scans.' }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Contains settings for Image Builder image resource and container image scans.',
      })
      .exactOptional(),
  }),
  response: CreateImagePipelineResponseSchema,
})

export const putCreateImageRecipeHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    name: z
      .string()
      .regex(/^[-_A-Za-z-0-9][-_A-Za-z0-9 ]{1,126}[-_A-Za-z-0-9]$/)
      .meta({ description: 'The name of the image recipe.' }),
    description: z
      .string()
      .min(1)
      .max(1024)
      .meta({ description: 'The description of the image recipe.' })
      .exactOptional(),
    semanticVersion: z
      .string()
      .regex(/^[0-9]+\.[0-9]+\.[0-9]+$/)
      .meta({
        description:
          '<p>The semantic version of the image recipe. This version follows the semantic version syntax.</p> <note> <p>The semantic version has four nodes: &lt;major&gt;.&lt;minor&gt;.&lt;patch&gt;/&lt;build&gt;. You can assign values for the first three, and can filter on all of them.</p> <p> <b>Assignment:</b> For the first three nodes you can assign any positive integer value, including zero, with an upper limit of 2^30-1, or 1073741823 for each node. Image Builder automatically assigns the build number to the fourth node.</p> <p> <b>Patterns:</b> You can use any numeric pattern that adheres to the assignment requirements for the nodes that you can assign. For example, you might choose a software version pattern, such as 1.0.0, or a date, such as 2021.01.01.</p> </note>',
      }),
    components: z
      .array(ComponentConfigurationSchema)
      .min(1)
      .meta({ description: 'The components included in the image recipe.' }),
    parentImage: z
      .string()
      .min(1)
      .max(1024)
      .meta({
        description:
          'The base image of the image recipe. The value of the string can be the ARN of the base image or an AMI ID. The format for the ARN follows this example: <code>arn:aws:imagebuilder:us-west-2:aws:image/windows-server-2016-english-full-base-x86/x.x.x</code>. You can provide the specific version that you want to use, or you can use a wildcard in all of the fields. If you enter an AMI ID for the string value, you must have access to the AMI, and the AMI must be in the same Region in which you are using Image Builder.',
      }),
    blockDeviceMappings: z
      .array(InstanceBlockDeviceMappingSchema)
      .meta({ description: 'The block device mappings of the image recipe.' })
      .exactOptional(),
    tags: z
      .record(z.string(), TagValueSchema)
      .meta({ description: 'The tags of the image recipe.' })
      .exactOptional(),
    workingDirectory: z
      .string()
      .min(1)
      .max(1024)
      .meta({ description: 'The working directory used during build and test workflows.' })
      .exactOptional(),
    additionalInstanceConfiguration: z
      .object({
        systemsManagerAgent: z
          .intersection(
            SystemsManagerAgentSchema,
            z
              .any()
              .meta({
                description:
                  'Contains settings for the Systems Manager agent on your build instance.',
              }),
          )
          .exactOptional(),
        userDataOverride: z
          .intersection(
            UserDataOverrideSchema,
            z
              .any()
              .meta({
                description:
                  '<p>Use this property to provide commands or a command script to run when you launch your build instance.</p> <p>The userDataOverride property replaces any commands that Image Builder might have added to ensure that Systems Manager is installed on your Linux build instance. If you override the user data, make sure that you add commands to install Systems Manager, if it is not pre-installed on your base image.</p> <note> <p>The user data is always base 64 encoded. For example, the following commands are encoded as <code>IyEvYmluL2Jhc2gKbWtkaXIgLXAgL3Zhci9iYi8KdG91Y2ggL3Zhci$</code>:</p> <p> <i>#!/bin/bash</i> </p> <p>mkdir -p /var/bb/</p> <p>touch /var</p> </note>',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          '<p>In addition to your infrastructure configuration, these settings provide an extra layer of control over your build instances. You can also specify commands to run on launch for all of your build instances.</p> <p>Image Builder does not automatically install the Systems Manager agent on Windows instances. If your base image includes the Systems Manager agent, then the AMI that you create will also include the agent. For Linux instances, if the base image does not already include the Systems Manager agent, Image Builder installs it. For Linux instances where Image Builder installs the Systems Manager agent, you can choose whether to keep it for the AMI that you create.</p>',
      })
      .exactOptional(),
    clientToken: z
      .string()
      .min(1)
      .max(36)
      .meta({ description: 'The idempotency token used to make this request idempotent.' }),
  }),
  response: CreateImageRecipeResponseSchema,
})

export const putCreateInfrastructureConfigurationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    name: z
      .string()
      .regex(/^[-_A-Za-z-0-9][-_A-Za-z0-9 ]{1,126}[-_A-Za-z-0-9]$/)
      .meta({ description: 'The name of the infrastructure configuration.' }),
    description: z
      .string()
      .min(1)
      .max(1024)
      .meta({ description: 'The description of the infrastructure configuration.' })
      .exactOptional(),
    instanceTypes: z
      .array(InstanceTypeSchema)
      .meta({
        description:
          'The instance types of the infrastructure configuration. You can specify one or more instance types to use for this build. The service will pick one of these instance types based on availability.',
      })
      .exactOptional(),
    instanceProfileName: z
      .string()
      .regex(/^[\w+=,.@-]+$/)
      .min(1)
      .max(256)
      .meta({
        description:
          'The instance profile to associate with the instance used to customize your Amazon EC2 AMI.',
      }),
    securityGroupIds: z
      .array(NonEmptyStringSchema)
      .meta({
        description:
          'The security group IDs to associate with the instance used to customize your Amazon EC2 AMI.',
      })
      .exactOptional(),
    subnetId: z
      .string()
      .min(1)
      .max(1024)
      .meta({
        description:
          'The subnet ID in which to place the instance used to customize your Amazon EC2 AMI.',
      })
      .exactOptional(),
    logging: z
      .object({
        s3Logs: z
          .intersection(
            S3LogsSchema,
            z.any().meta({ description: 'The Amazon S3 logging configuration.' }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Logging configuration defines where Image Builder uploads your logs.' })
      .exactOptional(),
    keyPair: z
      .string()
      .min(1)
      .max(1024)
      .meta({
        description:
          'The key pair of the infrastructure configuration. You can use this to log on to and debug the instance used to create your image.',
      })
      .exactOptional(),
    terminateInstanceOnFailure: z
      .boolean()
      .meta({
        description:
          'The terminate instance on failure setting of the infrastructure configuration. Set to false if you want Image Builder to retain the instance used to configure your AMI if the build or test phase of your workflow fails.',
      })
      .exactOptional(),
    snsTopicArn: z
      .string()
      .regex(/^arn:aws[^:]*:sns:[^:]+:[0-9]{12}:[a-zA-Z0-9-_]{1,256}$/)
      .meta({
        description:
          '<p>The Amazon Resource Name (ARN) for the SNS topic to which we send image build event notifications.</p> <note> <p>EC2 Image Builder is unable to send notifications to SNS topics that are encrypted using keys from other accounts. The key that is used to encrypt the SNS topic must reside in the account that the Image Builder service runs under.</p> </note>',
      })
      .exactOptional(),
    resourceTags: z
      .record(z.string(), TagValueSchema)
      .meta({ description: 'The tags attached to the resource created by Image Builder.' })
      .exactOptional(),
    instanceMetadataOptions: z
      .object({
        httpTokens: z
          .intersection(
            HttpTokensSchema,
            z
              .any()
              .meta({
                description:
                  '<p>Indicates whether a signed token header is required for instance metadata retrieval requests. The values affect the response as follows:</p> <ul> <li> <p> <b>required</b> – When you retrieve the IAM role credentials, version 2.0 credentials are returned in all cases.</p> </li> <li> <p> <b>optional</b> – You can include a signed token header in your request to retrieve instance metadata, or you can leave it out. If you include it, version 2.0 credentials are returned for the IAM role. Otherwise, version 1.0 credentials are returned.</p> </li> </ul> <p>The default setting is <b>optional</b>.</p>',
              }),
          )
          .exactOptional(),
        httpPutResponseHopLimit: z
          .intersection(
            HttpPutResponseHopLimitSchema,
            z
              .any()
              .meta({
                description:
                  'Limit the number of hops that an instance metadata request can traverse to reach its destination. The default is one hop. However, if HTTP tokens are required, container image builds need a minimum of two hops.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'The instance metadata options that apply to the HTTP requests that pipeline builds use to launch EC2 build and test instances. For more information about instance metadata options, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/configuring-instance-metadata-options.html">Configure the instance metadata options</a> in the <i> <i>Amazon EC2 User Guide</i> </i> for Linux instances, or <a href="https://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/configuring-instance-metadata-options.html">Configure the instance metadata options</a> in the <i> <i>Amazon EC2 Windows Guide</i> </i> for Windows instances.',
      })
      .exactOptional(),
    tags: z
      .record(z.string(), TagValueSchema)
      .meta({ description: 'The tags of the infrastructure configuration.' })
      .exactOptional(),
    clientToken: z
      .string()
      .min(1)
      .max(36)
      .meta({ description: 'The idempotency token used to make this request idempotent.' }),
  }),
  response: CreateInfrastructureConfigurationResponseSchema,
})

export const deleteDeleteComponentComponentBuildVersionArnHandler = defineHandler({
  query: z.object({
    componentBuildVersionArn: z
      .string()
      .regex(
        /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):component\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+\/[0-9]+$/,
      ),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteComponentResponseSchema,
})

export const deleteDeleteContainerRecipeContainerRecipeArnHandler = defineHandler({
  query: z.object({
    containerRecipeArn: z
      .string()
      .regex(
        /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):container-recipe\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+$/,
      ),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteContainerRecipeResponseSchema,
})

export const deleteDeleteDistributionConfigurationDistributionConfigurationArnHandler =
  defineHandler({
    query: z.object({
      distributionConfigurationArn: z
        .string()
        .regex(
          /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):distribution-configuration\/[a-z0-9-_]+$/,
        ),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
    response: DeleteDistributionConfigurationResponseSchema,
  })

export const deleteDeleteImageImageBuildVersionArnHandler = defineHandler({
  query: z.object({
    imageBuildVersionArn: z
      .string()
      .regex(
        /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+\/[0-9]+$/,
      ),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteImageResponseSchema,
})

export const deleteDeleteImagePipelineImagePipelineArnHandler = defineHandler({
  query: z.object({
    imagePipelineArn: z
      .string()
      .regex(/^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image-pipeline\/[a-z0-9-_]+$/),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteImagePipelineResponseSchema,
})

export const deleteDeleteImageRecipeImageRecipeArnHandler = defineHandler({
  query: z.object({
    imageRecipeArn: z
      .string()
      .regex(
        /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image-recipe\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+$/,
      ),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteImageRecipeResponseSchema,
})

export const deleteDeleteInfrastructureConfigurationInfrastructureConfigurationArnHandler =
  defineHandler({
    query: z.object({
      infrastructureConfigurationArn: z
        .string()
        .regex(
          /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):infrastructure-configuration\/[a-z0-9-_]+$/,
        ),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
    response: DeleteInfrastructureConfigurationResponseSchema,
  })

export const getGetComponentComponentBuildVersionArnHandler = defineHandler({
  query: z.object({
    componentBuildVersionArn: z
      .string()
      .regex(
        /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):component\/[a-z0-9-_]+\/(?:(?:([0-9]+|x)\.([0-9]+|x)\.([0-9]+|x))|(?:[0-9]+\.[0-9]+\.[0-9]+\/[0-9]+))$/,
      ),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetComponentResponseSchema,
})

export const getGetComponentPolicyComponentArnHandler = defineHandler({
  query: z.object({
    componentArn: z
      .string()
      .regex(
        /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):component\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+\/[0-9]+$/,
      ),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetComponentPolicyResponseSchema,
})

export const getGetContainerRecipeContainerRecipeArnHandler = defineHandler({
  query: z.object({
    containerRecipeArn: z
      .string()
      .regex(
        /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):container-recipe\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+$/,
      ),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetContainerRecipeResponseSchema,
})

export const getGetContainerRecipePolicyContainerRecipeArnHandler = defineHandler({
  query: z.object({
    containerRecipeArn: z
      .string()
      .regex(
        /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):container-recipe\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+$/,
      ),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetContainerRecipePolicyResponseSchema,
})

export const getGetDistributionConfigurationDistributionConfigurationArnHandler = defineHandler({
  query: z.object({
    distributionConfigurationArn: z
      .string()
      .regex(
        /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):distribution-configuration\/[a-z0-9-_]+$/,
      ),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetDistributionConfigurationResponseSchema,
})

export const getGetImageImageBuildVersionArnHandler = defineHandler({
  query: z.object({
    imageBuildVersionArn: z
      .string()
      .regex(
        /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image\/[a-z0-9-_]+\/(?:(?:([0-9]+|x)\.([0-9]+|x)\.([0-9]+|x))|(?:[0-9]+\.[0-9]+\.[0-9]+\/[0-9]+))$/,
      ),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetImageResponseSchema,
})

export const getGetImagePipelineImagePipelineArnHandler = defineHandler({
  query: z.object({
    imagePipelineArn: z
      .string()
      .regex(/^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image-pipeline\/[a-z0-9-_]+$/),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetImagePipelineResponseSchema,
})

export const getGetImagePolicyImageArnHandler = defineHandler({
  query: z.object({
    imageArn: z
      .string()
      .regex(
        /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+\/[0-9]+$/,
      ),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetImagePolicyResponseSchema,
})

export const getGetImageRecipeImageRecipeArnHandler = defineHandler({
  query: z.object({
    imageRecipeArn: z
      .string()
      .regex(
        /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image-recipe\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+$/,
      ),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetImageRecipeResponseSchema,
})

export const getGetImageRecipePolicyImageRecipeArnHandler = defineHandler({
  query: z.object({
    imageRecipeArn: z
      .string()
      .regex(
        /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image-recipe\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+$/,
      ),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetImageRecipePolicyResponseSchema,
})

export const getGetInfrastructureConfigurationInfrastructureConfigurationArnHandler = defineHandler(
  {
    query: z.object({
      infrastructureConfigurationArn: z
        .string()
        .regex(
          /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):infrastructure-configuration\/[a-z0-9-_]+$/,
        ),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
    response: GetInfrastructureConfigurationResponseSchema,
  },
)

export const getGetWorkflowExecutionWorkflowExecutionIdHandler = defineHandler({
  query: z.object({
    workflowExecutionId: z
      .string()
      .regex(/^wf-[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetWorkflowExecutionResponseSchema,
})

export const getGetWorkflowStepExecutionStepExecutionIdHandler = defineHandler({
  query: z.object({
    stepExecutionId: z
      .string()
      .regex(/^step-[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetWorkflowStepExecutionResponseSchema,
})

export const putImportComponentHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    name: z
      .string()
      .regex(/^[-_A-Za-z-0-9][-_A-Za-z0-9 ]{1,126}[-_A-Za-z-0-9]$/)
      .meta({ description: 'The name of the component.' }),
    semanticVersion: z
      .string()
      .regex(/^[0-9]+\.[0-9]+\.[0-9]+$/)
      .meta({
        description:
          '<p>The semantic version of the component. This version follows the semantic version syntax.</p> <note> <p>The semantic version has four nodes: &lt;major&gt;.&lt;minor&gt;.&lt;patch&gt;/&lt;build&gt;. You can assign values for the first three, and can filter on all of them.</p> <p> <b>Filtering:</b> With semantic versioning, you have the flexibility to use wildcards (x) to specify the most recent versions or nodes when selecting the base image or components for your recipe. When you use a wildcard in any node, all nodes to the right of the first wildcard must also be wildcards.</p> </note>',
      }),
    description: z
      .string()
      .min(1)
      .max(1024)
      .meta({
        description: 'The description of the component. Describes the contents of the component.',
      })
      .exactOptional(),
    changeDescription: z
      .string()
      .min(1)
      .max(1024)
      .meta({
        description:
          'The change description of the component. This description indicates the change that has been made in this version, or what makes this version different from other versions of this component.',
      })
      .exactOptional(),
    type: z
      .enum(['BUILD', 'TEST'])
      .meta({
        description:
          'The type of the component denotes whether the component is used to build the image, or only to test it.',
      }),
    format: z
      .literal('SHELL')
      .meta({ description: 'The format of the resource that you want to import as a component.' }),
    platform: z.enum(['Windows', 'Linux']).meta({ description: 'The platform of the component.' }),
    data: z
      .string()
      .min(1)
      .max(1024)
      .meta({
        description:
          'The data of the component. Used to specify the data inline. Either <code>data</code> or <code>uri</code> can be used to specify the data within the component.',
      })
      .exactOptional(),
    uri: z
      .string()
      .meta({
        description:
          'The uri of the component. Must be an Amazon S3 URL and the requester must have permission to access the Amazon S3 bucket. If you use Amazon S3, you can specify component content up to your service quota. Either <code>data</code> or <code>uri</code> can be used to specify the data within the component.',
      })
      .exactOptional(),
    kmsKeyId: z
      .string()
      .min(1)
      .max(1024)
      .meta({ description: 'The ID of the KMS key that should be used to encrypt this component.' })
      .exactOptional(),
    tags: z
      .record(z.string(), TagValueSchema)
      .meta({ description: 'The tags of the component.' })
      .exactOptional(),
    clientToken: z
      .string()
      .min(1)
      .max(36)
      .meta({ description: 'The idempotency token of the component.' }),
  }),
  response: ImportComponentResponseSchema,
})

export const putImportVmImageHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    name: z
      .string()
      .min(1)
      .max(1024)
      .meta({ description: 'The name of the base image that is created by the import process.' }),
    semanticVersion: z
      .string()
      .regex(/^[0-9]+\.[0-9]+\.[0-9]+$/)
      .meta({
        description:
          '<p>The semantic version to attach to the base image that was created during the import process. This version follows the semantic version syntax.</p> <note> <p>The semantic version has four nodes: &lt;major&gt;.&lt;minor&gt;.&lt;patch&gt;/&lt;build&gt;. You can assign values for the first three, and can filter on all of them.</p> <p> <b>Assignment:</b> For the first three nodes you can assign any positive integer value, including zero, with an upper limit of 2^30-1, or 1073741823 for each node. Image Builder automatically assigns the build number to the fourth node.</p> <p> <b>Patterns:</b> You can use any numeric pattern that adheres to the assignment requirements for the nodes that you can assign. For example, you might choose a software version pattern, such as 1.0.0, or a date, such as 2021.01.01.</p> </note>',
      }),
    description: z
      .string()
      .min(1)
      .max(1024)
      .meta({
        description: 'The description for the base image that is created by the import process.',
      })
      .exactOptional(),
    platform: z
      .enum(['Windows', 'Linux'])
      .meta({ description: 'The operating system platform for the imported VM.' }),
    osVersion: z
      .string()
      .min(1)
      .meta({ description: 'The operating system version for the imported VM.' })
      .exactOptional(),
    vmImportTaskId: z
      .string()
      .min(1)
      .max(1024)
      .meta({
        description:
          'The <code>importTaskId</code> (API) or <code>ImportTaskId</code> (CLI) from the Amazon EC2 VM import process. Image Builder retrieves information from the import process to pull in the AMI that is created from the VM source as the base image for your recipe.',
      }),
    tags: z
      .record(z.string(), TagValueSchema)
      .meta({ description: 'Tags that are attached to the import resources.' })
      .exactOptional(),
    clientToken: z
      .string()
      .min(1)
      .max(36)
      .meta({
        description:
          'Unique, case-sensitive identifier you provide to ensure idempotency of the request. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/Run_Instance_Idempotency.html">Ensuring idempotency</a> in the <i>Amazon EC2 API Reference</i>.',
      }),
  }),
  response: ImportVmImageResponseSchema,
})

export const postListComponentBuildVersionsHandler = defineHandler({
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
  }),
  json: z.object({
    componentVersionArn: z
      .string()
      .regex(
        /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):component\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+$/,
      )
      .meta({
        description:
          'The component version Amazon Resource Name (ARN) whose versions you want to list.',
      }),
    maxResults: z
      .int()
      .min(1)
      .max(25)
      .meta({ description: 'The maximum items to return in a request.' })
      .exactOptional(),
    nextToken: z
      .string()
      .min(1)
      .max(65535)
      .meta({
        description:
          'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
      })
      .exactOptional(),
  }),
  response: ListComponentBuildVersionsResponseSchema,
})

export const postListComponentsHandler = defineHandler({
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
  }),
  json: z.object({
    owner: z
      .enum(['Self', 'Shared', 'Amazon', 'ThirdParty'])
      .meta({
        description:
          'Filters results based on the type of owner for the component. By default, this request returns a list of components that your account owns. To see results for other types of owners, you can specify components that Amazon manages, third party components, or components that other accounts have shared with you.',
      })
      .exactOptional(),
    filters: z
      .array(FilterSchema)
      .min(1)
      .max(10)
      .meta({
        description:
          '<p>Use the following filters to streamline results:</p> <ul> <li> <p> <code>description</code> </p> </li> <li> <p> <code>name</code> </p> </li> <li> <p> <code>platform</code> </p> </li> <li> <p> <code>supportedOsVersion</code> </p> </li> <li> <p> <code>type</code> </p> </li> <li> <p> <code>version</code> </p> </li> </ul>',
      })
      .exactOptional(),
    byName: z
      .boolean()
      .meta({ description: 'Returns the list of components for the specified name.' })
      .exactOptional(),
    maxResults: z
      .int()
      .min(1)
      .max(25)
      .meta({ description: 'The maximum items to return in a request.' })
      .exactOptional(),
    nextToken: z
      .string()
      .min(1)
      .max(65535)
      .meta({
        description:
          'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
      })
      .exactOptional(),
  }),
  response: ListComponentsResponseSchema,
})

export const postListContainerRecipesHandler = defineHandler({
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
  }),
  json: z.object({
    owner: z
      .enum(['Self', 'Shared', 'Amazon', 'ThirdParty'])
      .meta({
        description:
          'Returns container recipes belonging to the specified owner, that have been shared with you. You can omit this field to return container recipes belonging to your account.',
      })
      .exactOptional(),
    filters: z
      .array(FilterSchema)
      .min(1)
      .max(10)
      .meta({
        description:
          '<p>Use the following filters to streamline results:</p> <ul> <li> <p> <code>containerType</code> </p> </li> <li> <p> <code>name</code> </p> </li> <li> <p> <code>parentImage</code> </p> </li> <li> <p> <code>platform</code> </p> </li> </ul>',
      })
      .exactOptional(),
    maxResults: z
      .int()
      .min(1)
      .max(25)
      .meta({ description: 'The maximum items to return in a request.' })
      .exactOptional(),
    nextToken: z
      .string()
      .min(1)
      .max(1024)
      .meta({
        description:
          'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
      })
      .exactOptional(),
  }),
  response: ListContainerRecipesResponseSchema,
})

export const postListDistributionConfigurationsHandler = defineHandler({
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
  }),
  json: z.object({
    filters: z
      .array(FilterSchema)
      .min(1)
      .max(10)
      .meta({ description: 'You can filter on <code>name</code> to streamline results.' })
      .exactOptional(),
    maxResults: z
      .int()
      .min(1)
      .max(25)
      .meta({ description: 'The maximum items to return in a request.' })
      .exactOptional(),
    nextToken: z
      .string()
      .min(1)
      .max(65535)
      .meta({
        description:
          'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
      })
      .exactOptional(),
  }),
  response: ListDistributionConfigurationsResponseSchema,
})

export const postListImageBuildVersionsHandler = defineHandler({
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
  }),
  json: z.object({
    imageVersionArn: z
      .string()
      .regex(
        /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+$/,
      )
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the image whose build versions you want to retrieve.',
      }),
    filters: z
      .array(FilterSchema)
      .min(1)
      .max(10)
      .meta({
        description:
          '<p>Use the following filters to streamline results:</p> <ul> <li> <p> <code>name</code> </p> </li> <li> <p> <code>osVersion</code> </p> </li> <li> <p> <code>platform</code> </p> </li> <li> <p> <code>type</code> </p> </li> <li> <p> <code>version</code> </p> </li> </ul>',
      })
      .exactOptional(),
    maxResults: z
      .int()
      .min(1)
      .max(25)
      .meta({ description: 'The maximum items to return in a request.' })
      .exactOptional(),
    nextToken: z
      .string()
      .min(1)
      .max(65535)
      .meta({
        description:
          'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
      })
      .exactOptional(),
  }),
  response: ListImageBuildVersionsResponseSchema,
})

export const postListImagePackagesHandler = defineHandler({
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
  }),
  json: z.object({
    imageBuildVersionArn: z
      .string()
      .regex(
        /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+\/[0-9]+$/,
      )
      .meta({
        description:
          'Filter results for the ListImagePackages request by the Image Build Version ARN',
      }),
    maxResults: z
      .int()
      .min(1)
      .max(25)
      .meta({ description: 'The maximum items to return in a request.' })
      .exactOptional(),
    nextToken: z
      .string()
      .min(1)
      .max(65535)
      .meta({
        description:
          'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
      })
      .exactOptional(),
  }),
  response: ListImagePackagesResponseSchema,
})

export const postListImagePipelineImagesHandler = defineHandler({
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
  }),
  json: z.object({
    imagePipelineArn: z
      .string()
      .regex(/^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image-pipeline\/[a-z0-9-_]+$/)
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the image pipeline whose images you want to view.',
      }),
    filters: z
      .array(FilterSchema)
      .min(1)
      .max(10)
      .meta({
        description:
          '<p>Use the following filters to streamline results:</p> <ul> <li> <p> <code>name</code> </p> </li> <li> <p> <code>version</code> </p> </li> </ul>',
      })
      .exactOptional(),
    maxResults: z
      .int()
      .min(1)
      .max(25)
      .meta({ description: 'The maximum items to return in a request.' })
      .exactOptional(),
    nextToken: z
      .string()
      .min(1)
      .max(65535)
      .meta({
        description:
          'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
      })
      .exactOptional(),
  }),
  response: ListImagePipelineImagesResponseSchema,
})

export const postListImagePipelinesHandler = defineHandler({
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
  }),
  json: z.object({
    filters: z
      .array(FilterSchema)
      .min(1)
      .max(10)
      .meta({
        description:
          '<p>Use the following filters to streamline results:</p> <ul> <li> <p> <code>description</code> </p> </li> <li> <p> <code>distributionConfigurationArn</code> </p> </li> <li> <p> <code>imageRecipeArn</code> </p> </li> <li> <p> <code>infrastructureConfigurationArn</code> </p> </li> <li> <p> <code>name</code> </p> </li> <li> <p> <code>status</code> </p> </li> </ul>',
      })
      .exactOptional(),
    maxResults: z
      .int()
      .min(1)
      .max(25)
      .meta({ description: 'The maximum items to return in a request.' })
      .exactOptional(),
    nextToken: z
      .string()
      .min(1)
      .max(65535)
      .meta({
        description:
          'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
      })
      .exactOptional(),
  }),
  response: ListImagePipelinesResponseSchema,
})

export const postListImageRecipesHandler = defineHandler({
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
  }),
  json: z.object({
    owner: z
      .enum(['Self', 'Shared', 'Amazon', 'ThirdParty'])
      .meta({
        description:
          'The owner defines which image recipes you want to list. By default, this request will only show image recipes owned by your account. You can use this field to specify if you want to view image recipes owned by yourself, by Amazon, or those image recipes that have been shared with you by other customers.',
      })
      .exactOptional(),
    filters: z
      .array(FilterSchema)
      .min(1)
      .max(10)
      .meta({
        description:
          '<p>Use the following filters to streamline results:</p> <ul> <li> <p> <code>name</code> </p> </li> <li> <p> <code>parentImage</code> </p> </li> <li> <p> <code>platform</code> </p> </li> </ul>',
      })
      .exactOptional(),
    maxResults: z
      .int()
      .min(1)
      .max(25)
      .meta({ description: 'The maximum items to return in a request.' })
      .exactOptional(),
    nextToken: z
      .string()
      .min(1)
      .max(65535)
      .meta({
        description:
          'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
      })
      .exactOptional(),
  }),
  response: ListImageRecipesResponseSchema,
})

export const postListImageScanFindingAggregationsHandler = defineHandler({
  query: z.object({ nextToken: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    filter: z
      .object({
        name: z
          .intersection(
            FilterNameSchema,
            z
              .any()
              .meta({ description: 'The name of the filter. Filter names are case-sensitive.' }),
          )
          .exactOptional(),
        values: z
          .intersection(
            FilterValuesSchema,
            z.any().meta({ description: 'The filter values. Filter values are case-sensitive.' }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'A filter name and value pair that is used to return a more specific list of results from a list operation. Filters can be used to match a set of resources by specific criteria, such as tags, attributes, or IDs.',
      })
      .exactOptional(),
    nextToken: z
      .string()
      .min(1)
      .max(65535)
      .meta({
        description:
          'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
      })
      .exactOptional(),
  }),
  response: ListImageScanFindingAggregationsResponseSchema,
})

export const postListImageScanFindingsHandler = defineHandler({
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
  }),
  json: z.object({
    filters: z
      .array(ImageScanFindingsFilterSchema)
      .length(1)
      .meta({
        description:
          "<p>An array of name value pairs that you can use to filter your results. You can use the following filters to streamline results:</p> <ul> <li> <p> <code>imageBuildVersionArn</code> </p> </li> <li> <p> <code>imagePipelineArn</code> </p> </li> <li> <p> <code>vulnerabilityId</code> </p> </li> <li> <p> <code>severity</code> </p> </li> </ul> <p>If you don't request a filter, then all findings in your account are listed.</p>",
      })
      .exactOptional(),
    maxResults: z
      .int()
      .min(1)
      .max(25)
      .meta({ description: 'The maximum items to return in a request.' })
      .exactOptional(),
    nextToken: z
      .string()
      .min(1)
      .max(65535)
      .meta({
        description:
          'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
      })
      .exactOptional(),
  }),
  response: ListImageScanFindingsResponseSchema,
})

export const postListImagesHandler = defineHandler({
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
  }),
  json: z.object({
    owner: z
      .enum(['Self', 'Shared', 'Amazon', 'ThirdParty'])
      .meta({
        description:
          'The owner defines which images you want to list. By default, this request will only show images owned by your account. You can use this field to specify if you want to view images owned by yourself, by Amazon, or those images that have been shared with you by other customers.',
      })
      .exactOptional(),
    filters: z
      .array(FilterSchema)
      .min(1)
      .max(10)
      .meta({
        description:
          '<p>Use the following filters to streamline results:</p> <ul> <li> <p> <code>name</code> </p> </li> <li> <p> <code>osVersion</code> </p> </li> <li> <p> <code>platform</code> </p> </li> <li> <p> <code>type</code> </p> </li> <li> <p> <code>version</code> </p> </li> </ul>',
      })
      .exactOptional(),
    byName: z
      .boolean()
      .meta({ description: 'Requests a list of images with a specific recipe name.' })
      .exactOptional(),
    maxResults: z
      .int()
      .min(1)
      .max(25)
      .meta({ description: 'The maximum items to return in a request.' })
      .exactOptional(),
    nextToken: z
      .string()
      .min(1)
      .max(65535)
      .meta({
        description:
          'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
      })
      .exactOptional(),
    includeDeprecated: z
      .boolean()
      .meta({ description: 'Includes deprecated images in the response list.' })
      .exactOptional(),
  }),
  response: ListImagesResponseSchema,
})

export const postListInfrastructureConfigurationsHandler = defineHandler({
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
  }),
  json: z.object({
    filters: z
      .array(FilterSchema)
      .min(1)
      .max(10)
      .meta({ description: 'You can filter on <code>name</code> to streamline results.' })
      .exactOptional(),
    maxResults: z
      .int()
      .min(1)
      .max(25)
      .meta({ description: 'The maximum items to return in a request.' })
      .exactOptional(),
    nextToken: z
      .string()
      .min(1)
      .max(65535)
      .meta({
        description:
          'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
      })
      .exactOptional(),
  }),
  response: ListInfrastructureConfigurationsResponseSchema,
})

export const getTagsResourceArnHandler = defineHandler({
  param: z.object({
    resourceArn: z
      .string()
      .regex(
        /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):(?:image-recipe|container-recipe|infrastructure-configuration|distribution-configuration|component|image|image-pipeline|workflow\/(?:build|test|distribution))\/[a-z0-9-_]+(?:\/(?:(?:x|[0-9]+)\.(?:x|[0-9]+)\.(?:x|[0-9]+))(?:\/[0-9]+)?)?$/,
      ),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListTagsForResourceResponseSchema,
})

export const postTagsResourceArnHandler = defineHandler({
  param: z.object({
    resourceArn: z
      .string()
      .regex(
        /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):(?:image-recipe|container-recipe|infrastructure-configuration|distribution-configuration|component|image|image-pipeline|workflow\/(?:build|test|distribution))\/[a-z0-9-_]+(?:\/(?:(?:x|[0-9]+)\.(?:x|[0-9]+)\.(?:x|[0-9]+))(?:\/[0-9]+)?)?$/,
      ),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    tags: z
      .record(z.string(), TagValueSchema)
      .meta({ description: 'The tags to apply to the resource.' }),
  }),
  response: TagResourceResponseSchema,
})

export const deleteTagsResourceArnTagKeysHandler = defineHandler({
  param: z.object({
    resourceArn: z
      .string()
      .regex(
        /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):(?:image-recipe|container-recipe|infrastructure-configuration|distribution-configuration|component|image|image-pipeline|workflow\/(?:build|test|distribution))\/[a-z0-9-_]+(?:\/(?:(?:x|[0-9]+)\.(?:x|[0-9]+)\.(?:x|[0-9]+))(?:\/[0-9]+)?)?$/,
      ),
  }),
  query: z.object({
    tagKeys: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(TagKeySchema).min(1).max(50),
    ),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: UntagResourceResponseSchema,
})

export const postListWorkflowExecutionsHandler = defineHandler({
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
  }),
  json: z.object({
    maxResults: z
      .int()
      .min(1)
      .max(25)
      .meta({ description: 'The maximum items to return in a request.' })
      .exactOptional(),
    nextToken: z
      .string()
      .min(1)
      .max(65535)
      .meta({
        description:
          'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
      })
      .exactOptional(),
    imageBuildVersionArn: z
      .string()
      .regex(
        /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+\/[0-9]+$/,
      )
      .meta({
        description:
          'List all workflow runtime instances for the specified image build version resource ARN.',
      }),
  }),
  response: ListWorkflowExecutionsResponseSchema,
})

export const postListWorkflowStepExecutionsHandler = defineHandler({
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
  }),
  json: z.object({
    maxResults: z
      .int()
      .min(1)
      .max(25)
      .meta({ description: 'The maximum items to return in a request.' })
      .exactOptional(),
    nextToken: z
      .string()
      .min(1)
      .max(65535)
      .meta({
        description:
          'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
      })
      .exactOptional(),
    workflowExecutionId: z
      .string()
      .regex(/^wf-[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/)
      .meta({
        description:
          'The unique identifier that Image Builder assigned to keep track of runtime details when it ran the workflow.',
      }),
  }),
  response: ListWorkflowStepExecutionsResponseSchema,
})

export const putPutComponentPolicyHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    componentArn: z
      .string()
      .regex(
        /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):component\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+\/[0-9]+$/,
      )
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the component that this policy should be applied to.',
      }),
    policy: z.string().min(1).max(30000).meta({ description: 'The policy to apply.' }),
  }),
  response: PutComponentPolicyResponseSchema,
})

export const putPutContainerRecipePolicyHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    containerRecipeArn: z
      .string()
      .regex(
        /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):container-recipe\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+$/,
      )
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the container recipe that this policy should be applied to.',
      }),
    policy: z
      .string()
      .min(1)
      .max(30000)
      .meta({ description: 'The policy to apply to the container recipe.' }),
  }),
  response: PutContainerRecipePolicyResponseSchema,
})

export const putPutImagePolicyHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    imageArn: z
      .string()
      .regex(
        /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+\/[0-9]+$/,
      )
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the image that this policy should be applied to.',
      }),
    policy: z.string().min(1).max(30000).meta({ description: 'The policy to apply.' }),
  }),
  response: PutImagePolicyResponseSchema,
})

export const putPutImageRecipePolicyHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    imageRecipeArn: z
      .string()
      .regex(
        /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image-recipe\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+$/,
      )
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the image recipe that this policy should be applied to.',
      }),
    policy: z.string().min(1).max(30000).meta({ description: 'The policy to apply.' }),
  }),
  response: PutImageRecipePolicyResponseSchema,
})

export const putStartImagePipelineExecutionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    imagePipelineArn: z
      .string()
      .regex(/^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image-pipeline\/[a-z0-9-_]+$/)
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the image pipeline that you want to manually invoke.',
      }),
    clientToken: z
      .string()
      .min(1)
      .max(36)
      .meta({ description: 'The idempotency token used to make this request idempotent.' }),
  }),
  response: StartImagePipelineExecutionResponseSchema,
})

export const putUpdateDistributionConfigurationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    distributionConfigurationArn: z
      .string()
      .regex(
        /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):distribution-configuration\/[a-z0-9-_]+$/,
      )
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the distribution configuration that you want to update.',
      }),
    description: z
      .string()
      .min(1)
      .max(1024)
      .meta({ description: 'The description of the distribution configuration.' })
      .exactOptional(),
    distributions: z
      .array(DistributionSchema)
      .meta({ description: 'The distributions of the distribution configuration.' }),
    clientToken: z
      .string()
      .min(1)
      .max(36)
      .meta({ description: 'The idempotency token of the distribution configuration.' }),
  }),
  response: UpdateDistributionConfigurationResponseSchema,
})

export const putUpdateImagePipelineHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    imagePipelineArn: z
      .string()
      .regex(/^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image-pipeline\/[a-z0-9-_]+$/)
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the image pipeline that you want to update.',
      }),
    description: z
      .string()
      .min(1)
      .max(1024)
      .meta({ description: 'The description of the image pipeline.' })
      .exactOptional(),
    imageRecipeArn: z
      .string()
      .regex(
        /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image-recipe\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+$/,
      )
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the image recipe that will be used to configure images updated by this image pipeline.',
      })
      .exactOptional(),
    containerRecipeArn: z
      .string()
      .regex(
        /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):container-recipe\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+$/,
      )
      .meta({ description: 'The Amazon Resource Name (ARN) of the container pipeline to update.' })
      .exactOptional(),
    infrastructureConfigurationArn: z
      .string()
      .regex(
        /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):infrastructure-configuration\/[a-z0-9-_]+$/,
      )
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the infrastructure configuration that Image Builder uses to build images that this image pipeline has updated.',
      }),
    distributionConfigurationArn: z
      .string()
      .regex(
        /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):distribution-configuration\/[a-z0-9-_]+$/,
      )
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the distribution configuration that Image Builder uses to configure and distribute images that this image pipeline has updated.',
      })
      .exactOptional(),
    imageTestsConfiguration: z
      .object({
        imageTestsEnabled: z
          .intersection(
            NullableBooleanSchema,
            z
              .any()
              .meta({
                description:
                  'Determines if tests should run after building the image. Image Builder defaults to enable tests to run following the image build, before image distribution.',
              }),
          )
          .exactOptional(),
        timeoutMinutes: z
          .intersection(
            ImageTestsTimeoutMinutesSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The maximum time in minutes that tests are permitted to run.</p> <note> <p>The timeoutMinutes attribute is not currently active. This value is ignored.</p> </note>',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Configure image tests for your pipeline build. Tests run after building the image, to verify that the AMI or container image is valid before distributing it.',
      })
      .exactOptional(),
    enhancedImageMetadataEnabled: z
      .boolean()
      .meta({
        description:
          'Collects additional information about the image being created, including the operating system (OS) version and package list. This information is used to enhance the overall experience of using EC2 Image Builder. Enabled by default.',
      })
      .exactOptional(),
    schedule: z
      .object({
        scheduleExpression: z
          .intersection(
            NonEmptyStringSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The cron expression determines how often EC2 Image Builder evaluates your <code>pipelineExecutionStartCondition</code>.</p> <p>For information on how to format a cron expression in Image Builder, see <a href="https://docs.aws.amazon.com/imagebuilder/latest/userguide/image-builder-cron.html">Use cron expressions in EC2 Image Builder</a>.</p>',
              }),
          )
          .exactOptional(),
        timezone: z
          .intersection(
            TimezoneSchema,
            z
              .any()
              .meta({
                description:
                  'The timezone that applies to the scheduling expression. For example, "Etc/UTC", "America/Los_Angeles" in the <a href="https://www.joda.org/joda-time/timezones.html">IANA timezone format</a>. If not specified this defaults to UTC.',
              }),
          )
          .exactOptional(),
        pipelineExecutionStartCondition: z
          .intersection(
            PipelineExecutionStartConditionSchema,
            z
              .any()
              .meta({
                description:
                  'The condition configures when the pipeline should trigger a new image build. When the <code>pipelineExecutionStartCondition</code> is set to <code>EXPRESSION_MATCH_AND_DEPENDENCY_UPDATES_AVAILABLE</code>, and you use semantic version filters on the base image or components in your image recipe, EC2 Image Builder will build a new image only when there are new versions of the image or components in your recipe that match the semantic version filter. When it is set to <code>EXPRESSION_MATCH_ONLY</code>, it will build a new image every time the CRON expression matches the current time. For semantic version syntax, see <a href="https://docs.aws.amazon.com/imagebuilder/latest/APIReference/API_CreateComponent.html">CreateComponent</a> in the <i> EC2 Image Builder API Reference</i>.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'A schedule configures how often and when a pipeline will automatically create a new image.',
      })
      .exactOptional(),
    status: z
      .enum(['DISABLED', 'ENABLED'])
      .meta({ description: 'The status of the image pipeline.' })
      .exactOptional(),
    clientToken: z
      .string()
      .min(1)
      .max(36)
      .meta({ description: 'The idempotency token used to make this request idempotent.' }),
    imageScanningConfiguration: z
      .object({
        imageScanningEnabled: z
          .intersection(
            NullableBooleanSchema,
            z
              .any()
              .meta({
                description:
                  'A setting that indicates whether Image Builder keeps a snapshot of the vulnerability scans that Amazon Inspector runs against the build instance when you create a new image.',
              }),
          )
          .exactOptional(),
        ecrConfiguration: z
          .intersection(
            EcrConfigurationSchema,
            z.any().meta({ description: 'Contains Amazon ECR settings for vulnerability scans.' }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Contains settings for Image Builder image resource and container image scans.',
      })
      .exactOptional(),
  }),
  response: UpdateImagePipelineResponseSchema,
})

export const putUpdateInfrastructureConfigurationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    infrastructureConfigurationArn: z
      .string()
      .regex(
        /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):infrastructure-configuration\/[a-z0-9-_]+$/,
      )
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the infrastructure configuration that you want to update.',
      }),
    description: z
      .string()
      .min(1)
      .max(1024)
      .meta({ description: 'The description of the infrastructure configuration.' })
      .exactOptional(),
    instanceTypes: z
      .array(InstanceTypeSchema)
      .meta({
        description:
          'The instance types of the infrastructure configuration. You can specify one or more instance types to use for this build. The service will pick one of these instance types based on availability.',
      })
      .exactOptional(),
    instanceProfileName: z
      .string()
      .regex(/^[\w+=,.@-]+$/)
      .min(1)
      .max(256)
      .meta({
        description:
          'The instance profile to associate with the instance used to customize your Amazon EC2 AMI.',
      }),
    securityGroupIds: z
      .array(NonEmptyStringSchema)
      .meta({
        description:
          'The security group IDs to associate with the instance used to customize your Amazon EC2 AMI.',
      })
      .exactOptional(),
    subnetId: z
      .string()
      .min(1)
      .max(1024)
      .meta({
        description:
          'The subnet ID to place the instance used to customize your Amazon EC2 AMI in.',
      })
      .exactOptional(),
    logging: z
      .object({
        s3Logs: z
          .intersection(
            S3LogsSchema,
            z.any().meta({ description: 'The Amazon S3 logging configuration.' }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Logging configuration defines where Image Builder uploads your logs.' })
      .exactOptional(),
    keyPair: z
      .string()
      .min(1)
      .max(1024)
      .meta({
        description:
          'The key pair of the infrastructure configuration. You can use this to log on to and debug the instance used to create your image.',
      })
      .exactOptional(),
    terminateInstanceOnFailure: z
      .boolean()
      .meta({
        description:
          'The terminate instance on failure setting of the infrastructure configuration. Set to false if you want Image Builder to retain the instance used to configure your AMI if the build or test phase of your workflow fails.',
      })
      .exactOptional(),
    snsTopicArn: z
      .string()
      .regex(/^arn:aws[^:]*:sns:[^:]+:[0-9]{12}:[a-zA-Z0-9-_]{1,256}$/)
      .meta({
        description:
          '<p>The Amazon Resource Name (ARN) for the SNS topic to which we send image build event notifications.</p> <note> <p>EC2 Image Builder is unable to send notifications to SNS topics that are encrypted using keys from other accounts. The key that is used to encrypt the SNS topic must reside in the account that the Image Builder service runs under.</p> </note>',
      })
      .exactOptional(),
    clientToken: z
      .string()
      .min(1)
      .max(36)
      .meta({ description: 'The idempotency token used to make this request idempotent.' }),
    resourceTags: z
      .record(z.string(), TagValueSchema)
      .meta({ description: 'The tags attached to the resource created by Image Builder.' })
      .exactOptional(),
    instanceMetadataOptions: z
      .object({
        httpTokens: z
          .intersection(
            HttpTokensSchema,
            z
              .any()
              .meta({
                description:
                  '<p>Indicates whether a signed token header is required for instance metadata retrieval requests. The values affect the response as follows:</p> <ul> <li> <p> <b>required</b> – When you retrieve the IAM role credentials, version 2.0 credentials are returned in all cases.</p> </li> <li> <p> <b>optional</b> – You can include a signed token header in your request to retrieve instance metadata, or you can leave it out. If you include it, version 2.0 credentials are returned for the IAM role. Otherwise, version 1.0 credentials are returned.</p> </li> </ul> <p>The default setting is <b>optional</b>.</p>',
              }),
          )
          .exactOptional(),
        httpPutResponseHopLimit: z
          .intersection(
            HttpPutResponseHopLimitSchema,
            z
              .any()
              .meta({
                description:
                  'Limit the number of hops that an instance metadata request can traverse to reach its destination. The default is one hop. However, if HTTP tokens are required, container image builds need a minimum of two hops.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'The instance metadata options that apply to the HTTP requests that pipeline builds use to launch EC2 build and test instances. For more information about instance metadata options, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/configuring-instance-metadata-options.html">Configure the instance metadata options</a> in the <i> <i>Amazon EC2 User Guide</i> </i> for Linux instances, or <a href="https://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/configuring-instance-metadata-options.html">Configure the instance metadata options</a> in the <i> <i>Amazon EC2 Windows Guide</i> </i> for Windows instances.',
      })
      .exactOptional(),
  }),
  response: UpdateInfrastructureConfigurationResponseSchema,
})
