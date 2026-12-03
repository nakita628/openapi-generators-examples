import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const CancelClusterResultSchema = z.object({})

export type CancelClusterResult = z.infer<typeof CancelClusterResultSchema>

export const ClusterIdSchema = z
  .string()
  .regex(/CID[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/)
  .length(39)

export type ClusterId = z.infer<typeof ClusterIdSchema>

export const CancelClusterRequestSchema = z.object({
  ClusterId: z.intersection(
    ClusterIdSchema,
    z
      .any()
      .meta({
        description:
          'The 39-character ID for the cluster that you want to cancel, for example <code>CID123e4567-e89b-12d3-a456-426655440000</code>.',
      }),
  ),
})

export type CancelClusterRequest = z.infer<typeof CancelClusterRequestSchema>

export const KMSRequestFailedExceptionSchema = z.any()

export type KMSRequestFailedException = z.infer<typeof KMSRequestFailedExceptionSchema>

export const InvalidJobStateExceptionSchema = z.any()

export type InvalidJobStateException = z.infer<typeof InvalidJobStateExceptionSchema>

export const InvalidResourceExceptionSchema = z.any()

export type InvalidResourceException = z.infer<typeof InvalidResourceExceptionSchema>

export const CancelJobResultSchema = z.object({})

export type CancelJobResult = z.infer<typeof CancelJobResultSchema>

export const JobIdSchema = z
  .string()
  .regex(/(M|J)ID[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/)
  .length(39)

export type JobId = z.infer<typeof JobIdSchema>

export const CancelJobRequestSchema = z.object({
  JobId: z.intersection(
    JobIdSchema,
    z
      .any()
      .meta({
        description:
          'The 39-character job ID for the job that you want to cancel, for example <code>JID123e4567-e89b-12d3-a456-426655440000</code>.',
      }),
  ),
})

export type CancelJobRequest = z.infer<typeof CancelJobRequestSchema>

export const StringSchema = z.string().regex(/.*/).min(1).max(1024)

export type String = z.infer<typeof StringSchema>

export const CreateAddressResultSchema = z
  .object({
    AddressId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The automatically generated ID for a specific address. You'll use this ID when you create a job to specify which address you want the Snow device for that job shipped to.",
          }),
      )
      .exactOptional(),
  })
  .meta({ examples: [{ AddressId: 'ADID1234ab12-3eec-4eb3-9be6-9374c10eb51b' }] })

export type CreateAddressResult = z.infer<typeof CreateAddressResultSchema>

export const AddressIdSchema = z
  .string()
  .regex(/ADID[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/)
  .length(40)

export type AddressId = z.infer<typeof AddressIdSchema>

export const BooleanSchema = z.boolean()

export type Boolean = z.infer<typeof BooleanSchema>

export const AddressSchema = z
  .object({
    AddressId: z
      .intersection(AddressIdSchema, z.any().meta({ description: 'The unique ID for an address.' }))
      .exactOptional(),
    Name: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The name of a person to receive a Snow device at an address.' }),
      )
      .exactOptional(),
    Company: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The name of the company to receive a Snow device at an address.' }),
      )
      .exactOptional(),
    Street1: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The first line in a street address that a Snow device is to be delivered to.',
          }),
      )
      .exactOptional(),
    Street2: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The second line in a street address that a Snow device is to be delivered to.',
          }),
      )
      .exactOptional(),
    Street3: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The third line in a street address that a Snow device is to be delivered to.',
          }),
      )
      .exactOptional(),
    City: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The city in an address that a Snow device is to be delivered to.',
          }),
      )
      .exactOptional(),
    StateOrProvince: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The state or province in an address that a Snow device is to be delivered to.',
          }),
      )
      .exactOptional(),
    PrefectureOrDistrict: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'This field is no longer used and the value is ignored.' }),
      )
      .exactOptional(),
    Landmark: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'This field is no longer used and the value is ignored.' }),
      )
      .exactOptional(),
    Country: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The country in an address that a Snow device is to be delivered to.',
          }),
      )
      .exactOptional(),
    PostalCode: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The postal code in an address that a Snow device is to be delivered to.',
          }),
      )
      .exactOptional(),
    PhoneNumber: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The phone number associated with an address that a Snow device is to be delivered to.',
          }),
      )
      .exactOptional(),
    IsRestricted: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'If the address you are creating is a primary address, then set this option to true. This field is not supported in most regions.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The address that you want the Snow device(s) associated with a specific job to be shipped to. Addresses are validated at the time of creation. The address you provide must be located within the serviceable area of your region. Although no individual elements of the <code>Address</code> are required, if the address is invalid or unsupported, then an exception is thrown.',
  })

export type Address = z.infer<typeof AddressSchema>

export const CreateAddressRequestSchema = z.object({
  Address: z.intersection(
    AddressSchema,
    z.any().meta({ description: 'The address that you want the Snow device shipped to.' }),
  ),
})

export type CreateAddressRequest = z.infer<typeof CreateAddressRequestSchema>

export const InvalidAddressExceptionSchema = z.any()

export type InvalidAddressException = z.infer<typeof InvalidAddressExceptionSchema>

export const UnsupportedAddressExceptionSchema = z.any()

export type UnsupportedAddressException = z.infer<typeof UnsupportedAddressExceptionSchema>

export const JobStateSchema = z.enum([
  'New',
  'PreparingAppliance',
  'PreparingShipment',
  'InTransitToCustomer',
  'WithCustomer',
  'InTransitToAWS',
  'WithAWSSortingFacility',
  'WithAWS',
  'InProgress',
  'Complete',
  'Cancelled',
  'Listing',
  'Pending',
])

export type JobState = z.infer<typeof JobStateSchema>

export const JobTypeSchema = z.enum(['IMPORT', 'EXPORT', 'LOCAL_USE'])

export type JobType = z.infer<typeof JobTypeSchema>

export const SnowballTypeSchema = z.enum([
  'STANDARD',
  'EDGE',
  'EDGE_C',
  'EDGE_CG',
  'EDGE_S',
  'SNC1_HDD',
  'SNC1_SSD',
  'V3_5C',
  'V3_5S',
])

export type SnowballType = z.infer<typeof SnowballTypeSchema>

export const TimestampSchema = z.iso.datetime({ offset: true })

export type Timestamp = z.infer<typeof TimestampSchema>

export const JobListEntrySchema = z
  .object({
    JobId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The automatically generated ID for a job, for example <code>JID123e4567-e89b-12d3-a456-426655440000</code>.',
          }),
      )
      .exactOptional(),
    JobState: z
      .intersection(JobStateSchema, z.any().meta({ description: 'The current state of this job.' }))
      .exactOptional(),
    IsMaster: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              "A value that indicates that this job is a main job. A main job represents a successful request to create an export job. Main jobs aren't associated with any Snowballs. Instead, each main job will have at least one job part, and each job part is associated with a Snowball. It might take some time before the job parts associated with a particular main job are listed, because they are created after the main job is created.",
          }),
      )
      .exactOptional(),
    JobType: z
      .intersection(JobTypeSchema, z.any().meta({ description: 'The type of job.' }))
      .exactOptional(),
    SnowballType: z
      .intersection(
        SnowballTypeSchema,
        z.any().meta({ description: 'The type of device used with this job.' }),
      )
      .exactOptional(),
    CreationDate: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The creation date for this job.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The optional description of this specific job, for example <code>Important Photos 2016-08-11</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "Each <code>JobListEntry</code> object contains a job's state, a job's ID, and a value that indicates whether the job is a job part, in the case of an export job.",
  })

export type JobListEntry = z.infer<typeof JobListEntrySchema>

export const JobListEntryListSchema = z.array(JobListEntrySchema)

export type JobListEntryList = z.infer<typeof JobListEntryListSchema>

export const CreateClusterResultSchema = z
  .object({
    ClusterId: z
      .intersection(
        ClusterIdSchema,
        z.any().meta({ description: 'The automatically generated ID for a cluster.' }),
      )
      .exactOptional(),
    JobListEntries: z
      .intersection(
        JobListEntryListSchema,
        z
          .any()
          .meta({
            description:
              'List of jobs created for this cluster. For syntax, see <a href="https://docs.aws.amazon.com/snowball/latest/api-reference/API_ListJobs.html#API_ListJobs_ResponseSyntax">ListJobsResult$JobListEntries</a> in this guide.',
          }),
      )
      .exactOptional(),
  })
  .meta({ examples: [{ ClusterId: 'CID123e4567-e89b-12d3-a456-426655440000' }] })

export type CreateClusterResult = z.infer<typeof CreateClusterResultSchema>

export const ResourceARNSchema = z
  .string()
  .regex(/arn:aws.*:*/)
  .max(255)

export type ResourceARN = z.infer<typeof ResourceARNSchema>

export const KeyRangeSchema = z
  .object({
    BeginMarker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The key that starts an optional key range for an export job. Ranges are inclusive and UTF-8 binary sorted.',
          }),
      )
      .exactOptional(),
    EndMarker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The key that ends an optional key range for an export job. Ranges are inclusive and UTF-8 binary sorted.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains a key range. For export jobs, a <code>S3Resource</code> object can have an optional <code>KeyRange</code> value. The length of the range is defined at job creation, and has either an inclusive <code>BeginMarker</code>, an inclusive <code>EndMarker</code>, or both. Ranges are UTF-8 binary sorted.',
  })

export type KeyRange = z.infer<typeof KeyRangeSchema>

export const DeviceServiceNameSchema = z.enum(['NFS_ON_DEVICE_SERVICE', 'S3_ON_DEVICE_SERVICE'])

export type DeviceServiceName = z.infer<typeof DeviceServiceNameSchema>

export const TransferOptionSchema = z.enum(['IMPORT', 'EXPORT', 'LOCAL_USE'])

export type TransferOption = z.infer<typeof TransferOptionSchema>

export const TargetOnDeviceServiceSchema = z
  .object({
    ServiceName: z
      .intersection(
        DeviceServiceNameSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the name of the service on the Snow Family device that your transferred data will be exported from or imported into.',
          }),
      )
      .exactOptional(),
    TransferOption: z
      .intersection(
        TransferOptionSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether the data is being imported or exported. You can import or export the data, or use it locally on the device.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object that represents the service or services on the Snow Family device that your transferred data will be exported from or imported into. Amazon Web Services Snow Family supports Amazon S3 and NFS (Network File System).',
  })

export type TargetOnDeviceService = z.infer<typeof TargetOnDeviceServiceSchema>

export const TargetOnDeviceServiceListSchema = z.array(TargetOnDeviceServiceSchema)

export type TargetOnDeviceServiceList = z.infer<typeof TargetOnDeviceServiceListSchema>

export const S3ResourceSchema = z
  .object({
    BucketArn: z
      .intersection(
        ResourceARNSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of an Amazon S3 bucket.' }),
      )
      .exactOptional(),
    KeyRange: z
      .intersection(
        KeyRangeSchema,
        z
          .any()
          .meta({
            description:
              'For export jobs, you can provide an optional <code>KeyRange</code> within a specific Amazon S3 bucket. The length of the range is defined at job creation, and has either an inclusive <code>BeginMarker</code>, an inclusive <code>EndMarker</code>, or both. Ranges are UTF-8 binary sorted.',
          }),
      )
      .exactOptional(),
    TargetOnDeviceServices: z
      .intersection(
        TargetOnDeviceServiceListSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the service or services on the Snow Family device that your transferred data will be exported from or imported into. Amazon Web Services Snow Family supports Amazon S3 and NFS (Network File System).',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Each <code>S3Resource</code> object represents an Amazon S3 bucket that your transferred data will be exported from or imported into. For export jobs, this object can have an optional <code>KeyRange</code> value. The length of the range is defined at job creation, and has either an inclusive <code>BeginMarker</code>, an inclusive <code>EndMarker</code>, or both. Ranges are UTF-8 binary sorted.',
  })

export type S3Resource = z.infer<typeof S3ResourceSchema>

export const S3ResourceListSchema = z.array(S3ResourceSchema)

export type S3ResourceList = z.infer<typeof S3ResourceListSchema>

export const EventTriggerDefinitionSchema = z
  .object({
    EventResourceARN: z
      .intersection(
        ResourceARNSchema,
        z
          .any()
          .meta({
            description:
              "The Amazon Resource Name (ARN) for any local Amazon S3 resource that is an Lambda function's event trigger associated with this job.",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The container for the <a>EventTriggerDefinition$EventResourceARN</a>.' })

export type EventTriggerDefinition = z.infer<typeof EventTriggerDefinitionSchema>

export const EventTriggerDefinitionListSchema = z.array(EventTriggerDefinitionSchema)

export type EventTriggerDefinitionList = z.infer<typeof EventTriggerDefinitionListSchema>

export const LambdaResourceSchema = z
  .object({
    LambdaArn: z
      .intersection(
        ResourceARNSchema,
        z
          .any()
          .meta({
            description:
              'An Amazon Resource Name (ARN) that represents an Lambda function to be triggered by PUT object actions on the associated local Amazon S3 resource.',
          }),
      )
      .exactOptional(),
    EventTriggers: z
      .intersection(
        EventTriggerDefinitionListSchema,
        z
          .any()
          .meta({
            description:
              'The array of ARNs for <a>S3Resource</a> objects to trigger the <a>LambdaResource</a> objects associated with this job.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Identifies ' })

export type LambdaResource = z.infer<typeof LambdaResourceSchema>

export const LambdaResourceListSchema = z.array(LambdaResourceSchema)

export type LambdaResourceList = z.infer<typeof LambdaResourceListSchema>

export const AmiIdSchema = z
  .string()
  .regex(/(ami-[0-9a-f]{8})|(ami-[0-9a-f]{17})/)
  .min(12)
  .max(21)

export type AmiId = z.infer<typeof AmiIdSchema>

export const Ec2AmiResourceSchema = z
  .object({
    AmiId: z.intersection(
      AmiIdSchema,
      z.any().meta({ description: 'The ID of the AMI in Amazon EC2.' }),
    ),
    SnowballAmiId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The ID of the AMI on the Snow device.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A JSON-formatted object that contains the IDs for an Amazon Machine Image (AMI), including the Amazon EC2 AMI ID and the Snow device AMI ID. Each AMI has these two IDs to simplify identifying the AMI in both the Amazon Web Services Cloud and on the device.',
  })

export type Ec2AmiResource = z.infer<typeof Ec2AmiResourceSchema>

export const Ec2AmiResourceListSchema = z.array(Ec2AmiResourceSchema)

export type Ec2AmiResourceList = z.infer<typeof Ec2AmiResourceListSchema>

export const JobResourceSchema = z
  .object({
    S3Resources: z
      .intersection(
        S3ResourceListSchema,
        z.any().meta({ description: 'An array of <code>S3Resource</code> objects.' }),
      )
      .exactOptional(),
    LambdaResources: z
      .intersection(
        LambdaResourceListSchema,
        z.any().meta({ description: 'The Python-language Lambda functions for this job.' }),
      )
      .exactOptional(),
    Ec2AmiResources: z
      .intersection(
        Ec2AmiResourceListSchema,
        z.any().meta({ description: 'The Amazon Machine Images (AMIs) associated with this job.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains an array of Amazon Web Services resource objects. Each object represents an Amazon S3 bucket, an Lambda function, or an Amazon Machine Image (AMI) based on Amazon EC2 that is associated with a particular job.',
  })

export type JobResource = z.infer<typeof JobResourceSchema>

export const StorageLimitSchema = z.int().min(0)

export type StorageLimit = z.infer<typeof StorageLimitSchema>

export const StorageUnitSchema = z.literal('TB')

export type StorageUnit = z.infer<typeof StorageUnitSchema>

export const NFSOnDeviceServiceConfigurationSchema = z
  .object({
    StorageLimit: z
      .intersection(
        StorageLimitSchema,
        z.any().meta({ description: 'The maximum NFS storage for one Snow Family device.' }),
      )
      .exactOptional(),
    StorageUnit: z
      .intersection(
        StorageUnitSchema,
        z
          .any()
          .meta({
            description:
              '<p>The scale unit of the NFS storage on the device.</p> <p>Valid values: TB.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object that represents the metadata and configuration settings for the NFS (Network File System) service on an Amazon Web Services Snow Family device.',
  })

export type NFSOnDeviceServiceConfiguration = z.infer<typeof NFSOnDeviceServiceConfigurationSchema>

export const TGWOnDeviceServiceConfigurationSchema = z
  .object({
    StorageLimit: z
      .intersection(
        StorageLimitSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of virtual tapes to store on one Snow Family device. Due to physical resource limitations, this value must be set to 80 for Snowball Edge.',
          }),
      )
      .exactOptional(),
    StorageUnit: z
      .intersection(
        StorageUnitSchema,
        z.any().meta({ description: 'The scale unit of the virtual tapes on the device.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object that represents the metadata and configuration settings for the Storage Gateway service Tape Gateway type on an Amazon Web Services Snow Family device.',
  })

export type TGWOnDeviceServiceConfiguration = z.infer<typeof TGWOnDeviceServiceConfigurationSchema>

export const EKSOnDeviceServiceConfigurationSchema = z
  .object({
    KubernetesVersion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The Kubernetes version for EKS Anywhere on the Snow Family device.',
          }),
      )
      .exactOptional(),
    EKSAnywhereVersion: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The version of EKS Anywhere on the Snow Family device.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object representing the metadata and configuration settings of EKS Anywhere on the Snow Family device.',
  })

export type EKSOnDeviceServiceConfiguration = z.infer<typeof EKSOnDeviceServiceConfigurationSchema>

export const S3StorageLimitSchema = z.number().min(0)

export type S3StorageLimit = z.infer<typeof S3StorageLimitSchema>

export const ServiceSizeSchema = z.int().min(3).max(16)

export type ServiceSize = z.infer<typeof ServiceSizeSchema>

export const NodeFaultToleranceSchema = z.int().min(1).max(4)

export type NodeFaultTolerance = z.infer<typeof NodeFaultToleranceSchema>

export const S3OnDeviceServiceConfigurationSchema = z
  .object({
    StorageLimit: z
      .intersection(
        S3StorageLimitSchema,
        z
          .any()
          .meta({
            description:
              'If the specified storage limit value matches storage limit of one of the defined configurations, that configuration will be used. If the specified storage limit value does not match any defined configuration, the request will fail. If more than one configuration has the same storage limit as specified, the other input need to be provided.',
          }),
      )
      .exactOptional(),
    StorageUnit: z
      .intersection(
        StorageUnitSchema,
        z.any().meta({ description: 'Storage unit. Currently the only supported unit is TB.' }),
      )
      .exactOptional(),
    ServiceSize: z
      .intersection(
        ServiceSizeSchema,
        z
          .any()
          .meta({
            description:
              'Applicable when creating a cluster. Specifies how many nodes are needed for Amazon S3 compatible storage on Snow family devices. If specified, the other input can be omitted.',
          }),
      )
      .exactOptional(),
    FaultTolerance: z
      .intersection(
        NodeFaultToleranceSchema,
        z
          .any()
          .meta({
            description:
              '&gt;Fault tolerance level of the cluster. This indicates the number of nodes that can go down without degrading the performance of the cluster. This additional input helps when the specified <code>StorageLimit</code> matches more than one Amazon S3 compatible storage on Snow family devices service configuration.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Amazon S3 compatible storage on Snow family devices configuration items.' })

export type S3OnDeviceServiceConfiguration = z.infer<typeof S3OnDeviceServiceConfigurationSchema>

export const OnDeviceServiceConfigurationSchema = z
  .object({
    NFSOnDeviceService: z
      .intersection(
        NFSOnDeviceServiceConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Represents the NFS (Network File System) service on a Snow Family device.',
          }),
      )
      .exactOptional(),
    TGWOnDeviceService: z
      .intersection(
        TGWOnDeviceServiceConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Represents the Storage Gateway service Tape Gateway type on a Snow Family device.',
          }),
      )
      .exactOptional(),
    EKSOnDeviceService: z
      .intersection(
        EKSOnDeviceServiceConfigurationSchema,
        z
          .any()
          .meta({ description: 'The configuration of EKS Anywhere on the Snow Family device.' }),
      )
      .exactOptional(),
    S3OnDeviceService: z
      .intersection(
        S3OnDeviceServiceConfigurationSchema,
        z
          .any()
          .meta({
            description: 'Configuration for Amazon S3 compatible storage on Snow family devices.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object that represents the metadata and configuration settings for services on an Amazon Web Services Snow Family device.',
  })

export type OnDeviceServiceConfiguration = z.infer<typeof OnDeviceServiceConfigurationSchema>

export const KmsKeyARNSchema = z
  .string()
  .regex(/arn:aws.*:kms:.*:[0-9]{12}:key\/.*/)
  .max(255)

export type KmsKeyARN = z.infer<typeof KmsKeyARNSchema>

export const RoleARNSchema = z
  .string()
  .regex(/arn:aws.*:iam::[0-9]{12}:role\/.*/)
  .max(255)

export type RoleARN = z.infer<typeof RoleARNSchema>

export const ShippingOptionSchema = z.enum(['SECOND_DAY', 'NEXT_DAY', 'EXPRESS', 'STANDARD'])

export type ShippingOption = z.infer<typeof ShippingOptionSchema>

export const SnsTopicARNSchema = z
  .string()
  .regex(/arn:aws.*:sns:.*:[0-9]{12}:.*/)
  .max(255)

export type SnsTopicARN = z.infer<typeof SnsTopicARNSchema>

export const JobStateListSchema = z.array(JobStateSchema)

export type JobStateList = z.infer<typeof JobStateListSchema>

export const NotificationSchema = z
  .object({
    SnsTopicARN: z
      .intersection(
        SnsTopicARNSchema,
        z
          .any()
          .meta({
            description:
              '<p>The new SNS <code>TopicArn</code> that you want to associate with this job. You can create Amazon Resource Names (ARNs) for topics by using the <a href="https://docs.aws.amazon.com/sns/latest/api/API_CreateTopic.html">CreateTopic</a> Amazon SNS API action.</p> <p>You can subscribe email addresses to an Amazon SNS topic through the Amazon Web Services Management Console, or by using the <a href="https://docs.aws.amazon.com/sns/latest/api/API_Subscribe.html">Subscribe</a> Amazon Simple Notification Service (Amazon SNS) API action.</p>',
          }),
      )
      .exactOptional(),
    JobStatesToNotify: z
      .intersection(
        JobStateListSchema,
        z
          .any()
          .meta({
            description: 'The list of job states that will trigger a notification for this job.',
          }),
      )
      .exactOptional(),
    NotifyAll: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: 'Any change in job state will trigger a notification for this job.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The Amazon Simple Notification Service (Amazon SNS) notification settings associated with a specific job. The <code>Notification</code> object is returned as a part of the response syntax of the <code>DescribeJob</code> action in the <code>JobMetadata</code> data type.</p> <p>When the notification settings are defined during job creation, you can choose to notify based on a specific set of job states using the <code>JobStatesToNotify</code> array of strings, or you can specify that you want to have Amazon SNS notifications sent out for all job states with <code>NotifyAll</code> set to true.</p>',
  })

export type Notification = z.infer<typeof NotificationSchema>

export const GSTINSchema = z
  .string()
  .regex(/\d{2}[A-Z]{5}\d{4}[A-Z]{1}[A-Z\d]{1}[Z]{1}[A-Z\d]{1}/)
  .length(15)

export type GSTIN = z.infer<typeof GSTINSchema>

export const INDTaxDocumentsSchema = z
  .object({
    GSTIN: z
      .intersection(
        GSTINSchema,
        z
          .any()
          .meta({
            description:
              'The Goods and Services Tax (GST) documents required in Amazon Web Services Region in India.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The tax documents required in Amazon Web Services Region in India.' })

export type INDTaxDocuments = z.infer<typeof INDTaxDocumentsSchema>

export const TaxDocumentsSchema = z
  .object({ IND: INDTaxDocumentsSchema.exactOptional() })
  .meta({ description: 'The tax documents required in your Amazon Web Services Region.' })

export type TaxDocuments = z.infer<typeof TaxDocumentsSchema>

export const RemoteManagementSchema = z.enum(['INSTALLED_ONLY', 'INSTALLED_AUTOSTART'])

export type RemoteManagement = z.infer<typeof RemoteManagementSchema>

export const InitialClusterSizeSchema = z.int().min(0).max(16)

export type InitialClusterSize = z.infer<typeof InitialClusterSizeSchema>

export const LongTermPricingIdSchema = z
  .string()
  .regex(/LTPID[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/)
  .length(41)

export type LongTermPricingId = z.infer<typeof LongTermPricingIdSchema>

export const LongTermPricingIdListSchema = z.array(LongTermPricingIdSchema)

export type LongTermPricingIdList = z.infer<typeof LongTermPricingIdListSchema>

export const SnowballCapacitySchema = z.enum([
  'T50',
  'T80',
  'T100',
  'T42',
  'T98',
  'T8',
  'T14',
  'T32',
  'NoPreference',
  'T240',
])

export type SnowballCapacity = z.infer<typeof SnowballCapacitySchema>

export const CreateClusterRequestSchema = z.object({
  JobType: z.intersection(
    JobTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The type of job for this cluster. Currently, the only job type supported for clusters is <code>LOCAL_USE</code>.</p> <p>For more information, see "https://docs.aws.amazon.com/snowball/latest/snowcone-guide/snow-device-types.html" (Snow Family Devices and Capacity) in the <i>Snowcone User Guide</i> or "https://docs.aws.amazon.com/snowball/latest/developer-guide/snow-device-types.html" (Snow Family Devices and Capacity) in the <i>Snowcone User Guide</i>.</p>',
      }),
  ),
  Resources: z
    .intersection(
      JobResourceSchema,
      z
        .any()
        .meta({
          description:
            'The resources associated with the cluster job. These resources include Amazon S3 buckets and optional Lambda functions written in the Python language. ',
        }),
    )
    .exactOptional(),
  OnDeviceServiceConfiguration: z
    .intersection(
      OnDeviceServiceConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the service or services on the Snow Family device that your transferred data will be exported from or imported into. Amazon Web Services Snow Family device clusters support Amazon S3 and NFS (Network File System).',
        }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'An optional description of this specific cluster, for example <code>Environmental Data Cluster-01</code>.',
        }),
    )
    .exactOptional(),
  AddressId: z.intersection(
    AddressIdSchema,
    z.any().meta({ description: 'The ID for the address that you want the cluster shipped to.' }),
  ),
  KmsKeyARN: z
    .intersection(
      KmsKeyARNSchema,
      z
        .any()
        .meta({
          description:
            'The <code>KmsKeyARN</code> value that you want to associate with this cluster. <code>KmsKeyARN</code> values are created by using the <a href="https://docs.aws.amazon.com/kms/latest/APIReference/API_CreateKey.html">CreateKey</a> API action in Key Management Service (KMS). ',
        }),
    )
    .exactOptional(),
  RoleARN: z
    .intersection(
      RoleARNSchema,
      z
        .any()
        .meta({
          description:
            'The <code>RoleARN</code> that you want to associate with this cluster. <code>RoleArn</code> values are created by using the <a href="https://docs.aws.amazon.com/IAM/latest/APIReference/API_CreateRole.html">CreateRole</a> API action in Identity and Access Management (IAM).',
        }),
    )
    .exactOptional(),
  SnowballType: z.intersection(
    SnowballTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The type of Snow Family devices to use for this cluster. </p> <note> <p>For cluster jobs, Amazon Web Services Snow Family currently supports only the <code>EDGE</code> device type.</p> </note> <p>For more information, see "https://docs.aws.amazon.com/snowball/latest/snowcone-guide/snow-device-types.html" (Snow Family Devices and Capacity) in the <i>Snowcone User Guide</i> or "https://docs.aws.amazon.com/snowball/latest/developer-guide/snow-device-types.html" (Snow Family Devices and Capacity) in the <i>Snowcone User Guide</i>.</p>',
      }),
  ),
  ShippingOption: z.intersection(
    ShippingOptionSchema,
    z
      .any()
      .meta({
        description:
          "<p>The shipping speed for each node in this cluster. This speed doesn't dictate how soon you'll get each Snowball Edge device, rather it represents how quickly each device moves to its destination while in transit. Regional shipping speeds are as follows: </p> <ul> <li> <p>In Australia, you have access to express shipping. Typically, Snow devices shipped express are delivered in about a day.</p> </li> <li> <p>In the European Union (EU), you have access to express shipping. Typically, Snow devices shipped express are delivered in about a day. In addition, most countries in the EU have access to standard shipping, which typically takes less than a week, one way.</p> </li> <li> <p>In India, Snow devices are delivered in one to seven days.</p> </li> <li> <p>In the United States of America (US), you have access to one-day shipping and two-day shipping.</p> </li> </ul> <ul> <li> <p>In Australia, you have access to express shipping. Typically, devices shipped express are delivered in about a day.</p> </li> <li> <p>In the European Union (EU), you have access to express shipping. Typically, Snow devices shipped express are delivered in about a day. In addition, most countries in the EU have access to standard shipping, which typically takes less than a week, one way.</p> </li> <li> <p>In India, Snow devices are delivered in one to seven days.</p> </li> <li> <p>In the US, you have access to one-day shipping and two-day shipping.</p> </li> </ul>",
      }),
  ),
  Notification: z
    .intersection(
      NotificationSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Simple Notification Service (Amazon SNS) notification settings for this cluster.',
        }),
    )
    .exactOptional(),
  ForwardingAddressId: z
    .intersection(
      AddressIdSchema,
      z
        .any()
        .meta({
          description:
            'The forwarding address ID for a cluster. This field is not supported in most regions.',
        }),
    )
    .exactOptional(),
  TaxDocuments: z
    .intersection(
      TaxDocumentsSchema,
      z
        .any()
        .meta({ description: 'The tax documents required in your Amazon Web Services Region.' }),
    )
    .exactOptional(),
  RemoteManagement: z
    .intersection(
      RemoteManagementSchema,
      z
        .any()
        .meta({
          description:
            'Allows you to securely operate and manage Snow devices in a cluster remotely from outside of your internal network. When set to <code>INSTALLED_AUTOSTART</code>, remote management will automatically be available when the device arrives at your location. Otherwise, you need to use the Snowball Client to manage the device.',
        }),
    )
    .exactOptional(),
  InitialClusterSize: z
    .intersection(
      InitialClusterSizeSchema,
      z
        .any()
        .meta({
          description:
            'If provided, each job will be automatically created and associated with the new cluster. If not provided, will be treated as 0.',
        }),
    )
    .exactOptional(),
  ForceCreateJobs: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'Force to create cluster when user attempts to overprovision or underprovision a cluster. A cluster is overprovisioned or underprovisioned if the initial size of the cluster is more (overprovisioned) or less (underprovisioned) than what needed to meet capacity requirement specified with <code>OnDeviceServiceConfiguration</code>.',
        }),
    )
    .exactOptional(),
  LongTermPricingIds: z
    .intersection(
      LongTermPricingIdListSchema,
      z
        .any()
        .meta({
          description:
            'Lists long-term pricing id that will be used to associate with jobs automatically created for the new cluster.',
        }),
    )
    .exactOptional(),
  SnowballCapacityPreference: z
    .intersection(
      SnowballCapacitySchema,
      z
        .any()
        .meta({
          description:
            '<p>If your job is being created in one of the US regions, you have the option of specifying what size Snow device you\'d like for this job. In all other regions, Snowballs come with 80 TB in storage capacity.</p> <p>For more information, see "https://docs.aws.amazon.com/snowball/latest/snowcone-guide/snow-device-types.html" (Snow Family Devices and Capacity) in the <i>Snowcone User Guide</i> or "https://docs.aws.amazon.com/snowball/latest/developer-guide/snow-device-types.html" (Snow Family Devices and Capacity) in the <i>Snowcone User Guide</i>.</p>',
        }),
    )
    .exactOptional(),
})

export type CreateClusterRequest = z.infer<typeof CreateClusterRequestSchema>

export const InvalidInputCombinationExceptionSchema = z.any()

export type InvalidInputCombinationException = z.infer<
  typeof InvalidInputCombinationExceptionSchema
>

export const Ec2RequestFailedExceptionSchema = z.any()

export type Ec2RequestFailedException = z.infer<typeof Ec2RequestFailedExceptionSchema>

export const CreateJobResultSchema = z
  .object({
    JobId: z
      .intersection(
        JobIdSchema,
        z
          .any()
          .meta({
            description:
              'The automatically generated ID for a job, for example <code>JID123e4567-e89b-12d3-a456-426655440000</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ examples: [{ JobId: 'JID123e4567-e89b-12d3-a456-426655440000' }] })

export type CreateJobResult = z.infer<typeof CreateJobResultSchema>

export const WirelessConnectionSchema = z
  .object({
    IsWifiEnabled: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Enables the Wi-Fi adapter on an Snowcone device.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Configures the wireless connection on an Snowcone device.' })

export type WirelessConnection = z.infer<typeof WirelessConnectionSchema>

export const SnowconeDeviceConfigurationSchema = z
  .object({
    WirelessConnection: z
      .intersection(
        WirelessConnectionSchema,
        z
          .any()
          .meta({ description: 'Configures the wireless connection for the Snowcone device.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies the device configuration for an Snowcone job.' })

export type SnowconeDeviceConfiguration = z.infer<typeof SnowconeDeviceConfigurationSchema>

export const DeviceConfigurationSchema = z
  .object({
    SnowconeDeviceConfiguration: z
      .intersection(
        SnowconeDeviceConfigurationSchema,
        z
          .any()
          .meta({
            description: 'Returns information about the device configuration for an Snowcone job.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The container for <code>SnowconeDeviceConfiguration</code>. ' })

export type DeviceConfiguration = z.infer<typeof DeviceConfigurationSchema>

export const CreateJobRequestSchema = z.object({
  JobType: z
    .intersection(
      JobTypeSchema,
      z.any().meta({ description: "Defines the type of job that you're creating. " }),
    )
    .exactOptional(),
  Resources: z
    .intersection(
      JobResourceSchema,
      z
        .any()
        .meta({
          description:
            '<p>Defines the Amazon S3 buckets associated with this job.</p> <p>With <code>IMPORT</code> jobs, you specify the bucket or buckets that your transferred data will be imported into.</p> <p>With <code>EXPORT</code> jobs, you specify the bucket or buckets that your transferred data will be exported from. Optionally, you can also specify a <code>KeyRange</code> value. If you choose to export a range, you define the length of the range by providing either an inclusive <code>BeginMarker</code> value, an inclusive <code>EndMarker</code> value, or both. Ranges are UTF-8 binary sorted.</p>',
        }),
    )
    .exactOptional(),
  OnDeviceServiceConfiguration: z
    .intersection(
      OnDeviceServiceConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the service or services on the Snow Family device that your transferred data will be exported from or imported into. Amazon Web Services Snow Family supports Amazon S3 and NFS (Network File System) and the Amazon Web Services Storage Gateway service Tape Gateway type.',
        }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'Defines an optional description of this specific job, for example <code>Important Photos 2016-08-11</code>.',
        }),
    )
    .exactOptional(),
  AddressId: z
    .intersection(
      AddressIdSchema,
      z
        .any()
        .meta({ description: 'The ID for the address that you want the Snow device shipped to.' }),
    )
    .exactOptional(),
  KmsKeyARN: z
    .intersection(
      KmsKeyARNSchema,
      z
        .any()
        .meta({
          description:
            'The <code>KmsKeyARN</code> that you want to associate with this job. <code>KmsKeyARN</code>s are created using the <a href="https://docs.aws.amazon.com/kms/latest/APIReference/API_CreateKey.html">CreateKey</a> Key Management Service (KMS) API action.',
        }),
    )
    .exactOptional(),
  RoleARN: z
    .intersection(
      RoleARNSchema,
      z
        .any()
        .meta({
          description:
            'The <code>RoleARN</code> that you want to associate with this job. <code>RoleArn</code>s are created using the <a href="https://docs.aws.amazon.com/IAM/latest/APIReference/API_CreateRole.html">CreateRole</a> Identity and Access Management (IAM) API action.',
        }),
    )
    .exactOptional(),
  SnowballCapacityPreference: z
    .intersection(
      SnowballCapacitySchema,
      z
        .any()
        .meta({
          description:
            '<p>If your job is being created in one of the US regions, you have the option of specifying what size Snow device you\'d like for this job. In all other regions, Snowballs come with 80 TB in storage capacity.</p> <p>For more information, see "https://docs.aws.amazon.com/snowball/latest/snowcone-guide/snow-device-types.html" (Snow Family Devices and Capacity) in the <i>Snowcone User Guide</i> or "https://docs.aws.amazon.com/snowball/latest/developer-guide/snow-device-types.html" (Snow Family Devices and Capacity) in the <i>Snowcone User Guide</i>.</p>',
        }),
    )
    .exactOptional(),
  ShippingOption: z
    .intersection(
      ShippingOptionSchema,
      z
        .any()
        .meta({
          description:
            "<p>The shipping speed for this job. This speed doesn't dictate how soon you'll get the Snow device, rather it represents how quickly the Snow device moves to its destination while in transit. Regional shipping speeds are as follows:</p> <ul> <li> <p>In Australia, you have access to express shipping. Typically, Snow devices shipped express are delivered in about a day.</p> </li> <li> <p>In the European Union (EU), you have access to express shipping. Typically, Snow devices shipped express are delivered in about a day. In addition, most countries in the EU have access to standard shipping, which typically takes less than a week, one way.</p> </li> <li> <p>In India, Snow devices are delivered in one to seven days.</p> </li> <li> <p>In the US, you have access to one-day shipping and two-day shipping.</p> </li> </ul>",
        }),
    )
    .exactOptional(),
  Notification: z
    .intersection(
      NotificationSchema,
      z
        .any()
        .meta({
          description:
            'Defines the Amazon Simple Notification Service (Amazon SNS) notification settings for this job.',
        }),
    )
    .exactOptional(),
  ClusterId: z
    .intersection(
      ClusterIdSchema,
      z
        .any()
        .meta({
          description:
            "The ID of a cluster. If you're creating a job for a node in a cluster, you need to provide only this <code>clusterId</code> value. The other job attributes are inherited from the cluster.",
        }),
    )
    .exactOptional(),
  SnowballType: z
    .intersection(
      SnowballTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The type of Snow Family devices to use for this job. </p> <note> <p>For cluster jobs, Amazon Web Services Snow Family currently supports only the <code>EDGE</code> device type.</p> </note> <p>The type of Amazon Web Services Snow device to use for this job. Currently, the only supported device type for cluster jobs is <code>EDGE</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/snowball/latest/developer-guide/device-differences.html">Snowball Edge Device Options</a> in the Snowball Edge Developer Guide.</p> <p>For more information, see "https://docs.aws.amazon.com/snowball/latest/snowcone-guide/snow-device-types.html" (Snow Family Devices and Capacity) in the <i>Snowcone User Guide</i> or "https://docs.aws.amazon.com/snowball/latest/developer-guide/snow-device-types.html" (Snow Family Devices and Capacity) in the <i>Snowcone User Guide</i>.</p>',
        }),
    )
    .exactOptional(),
  ForwardingAddressId: z
    .intersection(
      AddressIdSchema,
      z
        .any()
        .meta({
          description:
            'The forwarding address ID for a job. This field is not supported in most Regions.',
        }),
    )
    .exactOptional(),
  TaxDocuments: z
    .intersection(
      TaxDocumentsSchema,
      z
        .any()
        .meta({ description: 'The tax documents required in your Amazon Web Services Region.' }),
    )
    .exactOptional(),
  DeviceConfiguration: z
    .intersection(
      DeviceConfigurationSchema,
      z
        .any()
        .meta({
          description:
            '<p>Defines the device configuration for an Snowcone job.</p> <p>For more information, see "https://docs.aws.amazon.com/snowball/latest/snowcone-guide/snow-device-types.html" (Snow Family Devices and Capacity) in the <i>Snowcone User Guide</i> or "https://docs.aws.amazon.com/snowball/latest/developer-guide/snow-device-types.html" (Snow Family Devices and Capacity) in the <i>Snowcone User Guide</i>.</p>',
        }),
    )
    .exactOptional(),
  RemoteManagement: z
    .intersection(
      RemoteManagementSchema,
      z
        .any()
        .meta({
          description:
            'Allows you to securely operate and manage Snowcone devices remotely from outside of your internal network. When set to <code>INSTALLED_AUTOSTART</code>, remote management will automatically be available when the device arrives at your location. Otherwise, you need to use the Snowball Client to manage the device.',
        }),
    )
    .exactOptional(),
  LongTermPricingId: z
    .intersection(
      LongTermPricingIdSchema,
      z.any().meta({ description: 'The ID of the long-term pricing type for the device.' }),
    )
    .exactOptional(),
})

export type CreateJobRequest = z.infer<typeof CreateJobRequestSchema>

export const ClusterLimitExceededExceptionSchema = z.any()

export type ClusterLimitExceededException = z.infer<typeof ClusterLimitExceededExceptionSchema>

export const CreateLongTermPricingResultSchema = z.object({
  LongTermPricingId: z
    .intersection(
      LongTermPricingIdSchema,
      z.any().meta({ description: 'The ID of the long-term pricing type for the device.' }),
    )
    .exactOptional(),
})

export type CreateLongTermPricingResult = z.infer<typeof CreateLongTermPricingResultSchema>

export const LongTermPricingTypeSchema = z.enum(['OneYear', 'ThreeYear', 'OneMonth'])

export type LongTermPricingType = z.infer<typeof LongTermPricingTypeSchema>

export const JavaBooleanSchema = z.boolean()

export type JavaBoolean = z.infer<typeof JavaBooleanSchema>

export const CreateLongTermPricingRequestSchema = z.object({
  LongTermPricingType: z.intersection(
    LongTermPricingTypeSchema,
    z
      .any()
      .meta({
        description:
          'The type of long-term pricing option you want for the device, either 1-year or 3-year long-term pricing.',
      }),
  ),
  IsLongTermPricingAutoRenew: z
    .intersection(
      JavaBooleanSchema,
      z
        .any()
        .meta({
          description:
            'Specifies whether the current long-term pricing type for the device should be renewed.',
        }),
    )
    .exactOptional(),
  SnowballType: z
    .intersection(
      SnowballTypeSchema,
      z
        .any()
        .meta({
          description: 'The type of Snow Family devices to use for the long-term pricing job.',
        }),
    )
    .exactOptional(),
})

export type CreateLongTermPricingRequest = z.infer<typeof CreateLongTermPricingRequestSchema>

export const ShippingLabelStatusSchema = z.enum(['InProgress', 'TimedOut', 'Succeeded', 'Failed'])

export type ShippingLabelStatus = z.infer<typeof ShippingLabelStatusSchema>

export const CreateReturnShippingLabelResultSchema = z.object({
  Status: z
    .intersection(
      ShippingLabelStatusSchema,
      z
        .any()
        .meta({
          description:
            'The status information of the task on a Snow device that is being returned to Amazon Web Services.',
        }),
    )
    .exactOptional(),
})

export type CreateReturnShippingLabelResult = z.infer<typeof CreateReturnShippingLabelResultSchema>

export const CreateReturnShippingLabelRequestSchema = z.object({
  JobId: z.intersection(
    JobIdSchema,
    z
      .any()
      .meta({
        description:
          'The ID for a job that you want to create the return shipping label for; for example, <code>JID123e4567-e89b-12d3-a456-426655440000</code>.',
      }),
  ),
  ShippingOption: z
    .intersection(
      ShippingOptionSchema,
      z
        .any()
        .meta({
          description:
            "The shipping speed for a particular job. This speed doesn't dictate how soon the device is returned to Amazon Web Services. This speed represents how quickly it moves to its destination while in transit. Regional shipping speeds are as follows:",
        }),
    )
    .exactOptional(),
})

export type CreateReturnShippingLabelRequest = z.infer<
  typeof CreateReturnShippingLabelRequestSchema
>

export const ConflictExceptionSchema = z.any()

export type ConflictException = z.infer<typeof ConflictExceptionSchema>

export const ReturnShippingLabelAlreadyExistsExceptionSchema = z.any()

export type ReturnShippingLabelAlreadyExistsException = z.infer<
  typeof ReturnShippingLabelAlreadyExistsExceptionSchema
>

export const DescribeAddressResultSchema = z
  .object({
    Address: z
      .intersection(
        AddressSchema,
        z
          .any()
          .meta({
            description:
              'The address that you want the Snow device(s) associated with a specific job to be shipped to.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        Address: {
          AddressId: 'ADID5643ec50-3eec-4eb3-9be6-9374c10eb51b',
          City: 'Seattle',
          Company: 'My Company',
          Country: 'US',
          Name: 'My Name',
          PhoneNumber: '425-555-5555',
          PostalCode: '98101',
          StateOrProvince: 'WA',
          Street1: '123 Main Street',
        },
      },
    ],
  })

export type DescribeAddressResult = z.infer<typeof DescribeAddressResultSchema>

export const DescribeAddressRequestSchema = z.object({
  AddressId: z.intersection(
    AddressIdSchema,
    z.any().meta({ description: 'The automatically generated ID for a specific address.' }),
  ),
})

export type DescribeAddressRequest = z.infer<typeof DescribeAddressRequestSchema>

export const AddressListSchema = z.array(AddressSchema)

export type AddressList = z.infer<typeof AddressListSchema>

export const DescribeAddressesResultSchema = z
  .object({
    Addresses: z
      .intersection(
        AddressListSchema,
        z
          .any()
          .meta({
            description: 'The Snow device shipping addresses that were created for this account.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'HTTP requests are stateless. If you use the automatically generated <code>NextToken</code> value in your next <code>DescribeAddresses</code> call, your list of returned addresses will start from this point in the array.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        Addresses: [
          {
            AddressId: 'ADID1234ab12-3eec-4eb3-9be6-9374c10eb51b',
            City: 'Seattle',
            Company: 'My Company',
            Country: 'US',
            Name: 'My Name',
            PhoneNumber: '425-555-5555',
            PostalCode: '98101',
            StateOrProvince: 'WA',
            Street1: '123 Main Street',
          },
        ],
      },
    ],
  })

export type DescribeAddressesResult = z.infer<typeof DescribeAddressesResultSchema>

export const ListLimitSchema = z.int().min(0).max(100)

export type ListLimit = z.infer<typeof ListLimitSchema>

export const DescribeAddressesRequestSchema = z.object({
  MaxResults: z
    .intersection(
      ListLimitSchema,
      z.any().meta({ description: 'The number of <code>ADDRESS</code> objects to return.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'HTTP requests are stateless. To identify what object comes "next" in the list of <code>ADDRESS</code> objects, you have the option of specifying a value for <code>NextToken</code> as the starting point for your list of returned addresses.',
        }),
    )
    .exactOptional(),
})

export type DescribeAddressesRequest = z.infer<typeof DescribeAddressesRequestSchema>

export const InvalidNextTokenExceptionSchema = z.any()

export type InvalidNextTokenException = z.infer<typeof InvalidNextTokenExceptionSchema>

export const ClusterStateSchema = z.enum([
  'AwaitingQuorum',
  'Pending',
  'InUse',
  'Complete',
  'Cancelled',
])

export type ClusterState = z.infer<typeof ClusterStateSchema>

export const ClusterMetadataSchema = z
  .object({
    ClusterId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The automatically generated ID for a cluster.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The optional description of the cluster.' }),
      )
      .exactOptional(),
    KmsKeyARN: z
      .intersection(
        KmsKeyARNSchema,
        z
          .any()
          .meta({
            description:
              'The <code>KmsKeyARN</code> Amazon Resource Name (ARN) associated with this cluster. This ARN was created using the <a href="https://docs.aws.amazon.com/kms/latest/APIReference/API_CreateKey.html">CreateKey</a> API action in Key Management Service (KMS.',
          }),
      )
      .exactOptional(),
    RoleARN: z
      .intersection(
        RoleARNSchema,
        z
          .any()
          .meta({
            description:
              'The role ARN associated with this cluster. This ARN was created using the <a href="https://docs.aws.amazon.com/IAM/latest/APIReference/API_CreateRole.html">CreateRole</a> API action in Identity and Access Management (IAM).',
          }),
      )
      .exactOptional(),
    ClusterState: z
      .intersection(
        ClusterStateSchema,
        z.any().meta({ description: 'The current status of the cluster.' }),
      )
      .exactOptional(),
    JobType: z
      .intersection(
        JobTypeSchema,
        z
          .any()
          .meta({
            description:
              'The type of job for this cluster. Currently, the only job type supported for clusters is <code>LOCAL_USE</code>.',
          }),
      )
      .exactOptional(),
    SnowballType: z
      .intersection(
        SnowballTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The type of Snowcone device to use for this cluster. </p> <note> <p>For cluster jobs, Amazon Web Services Snow Family currently supports only the <code>EDGE</code> device type.</p> </note>',
          }),
      )
      .exactOptional(),
    CreationDate: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The creation date for this cluster.' }),
      )
      .exactOptional(),
    Resources: z
      .intersection(
        JobResourceSchema,
        z
          .any()
          .meta({
            description:
              'The arrays of <a>JobResource</a> objects that can include updated <a>S3Resource</a> objects or <a>LambdaResource</a> objects.',
          }),
      )
      .exactOptional(),
    AddressId: z
      .intersection(
        AddressIdSchema,
        z.any().meta({ description: 'The automatically generated ID for a specific address.' }),
      )
      .exactOptional(),
    ShippingOption: z
      .intersection(
        ShippingOptionSchema,
        z
          .any()
          .meta({
            description:
              "<p>The shipping speed for each node in this cluster. This speed doesn't dictate how soon you'll get each device, rather it represents how quickly each device moves to its destination while in transit. Regional shipping speeds are as follows:</p> <ul> <li> <p>In Australia, you have access to express shipping. Typically, devices shipped express are delivered in about a day.</p> </li> <li> <p>In the European Union (EU), you have access to express shipping. Typically, Snow devices shipped express are delivered in about a day. In addition, most countries in the EU have access to standard shipping, which typically takes less than a week, one way.</p> </li> <li> <p>In India, Snow devices are delivered in one to seven days.</p> </li> <li> <p>In the US, you have access to one-day shipping and two-day shipping.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    Notification: z
      .intersection(
        NotificationSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Simple Notification Service (Amazon SNS) notification settings for this cluster.',
          }),
      )
      .exactOptional(),
    ForwardingAddressId: z
      .intersection(
        AddressIdSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the address that you want a cluster shipped to, after it will be shipped to its primary address. This field is not supported in most regions.',
          }),
      )
      .exactOptional(),
    TaxDocuments: z
      .intersection(
        TaxDocumentsSchema,
        z
          .any()
          .meta({ description: 'The tax documents required in your Amazon Web Services Region.' }),
      )
      .exactOptional(),
    OnDeviceServiceConfiguration: z
      .intersection(
        OnDeviceServiceConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Represents metadata and configuration settings for services on an Amazon Web Services Snow Family device.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains metadata about a specific cluster.' })

export type ClusterMetadata = z.infer<typeof ClusterMetadataSchema>

export const DescribeClusterResultSchema = z
  .object({
    ClusterMetadata: z
      .intersection(
        ClusterMetadataSchema,
        z
          .any()
          .meta({
            description:
              'Information about a specific cluster, including shipping information, cluster status, and other important metadata.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        ClusterMetadata: {
          AddressId: 'ADID1234ab12-3eec-4eb3-9be6-9374c10eb51b',
          ClusterId: 'CID123e4567-e89b-12d3-a456-426655440000',
          ClusterState: 'Pending',
          CreationDate: '1480475517.0',
          Description: 'MyCluster',
          JobType: 'LOCAL_USE',
          KmsKeyARN: 'arn:aws:kms:us-east-1:123456789012:key/abcd1234-12ab-34cd-56ef-123456123456',
          Notification: { JobStatesToNotify: [], NotifyAll: false },
          Resources: { S3Resources: [{ BucketArn: 'arn:aws:s3:::MyBucket', KeyRange: {} }] },
          RoleARN: 'arn:aws:iam::123456789012:role/snowball-import-S3-role',
          ShippingOption: 'SECOND_DAY',
        },
      },
    ],
  })

export type DescribeClusterResult = z.infer<typeof DescribeClusterResultSchema>

export const DescribeClusterRequestSchema = z.object({
  ClusterId: z.intersection(
    ClusterIdSchema,
    z.any().meta({ description: 'The automatically generated ID for a cluster.' }),
  ),
})

export type DescribeClusterRequest = z.infer<typeof DescribeClusterRequestSchema>

export const ShipmentSchema = z
  .object({
    Status: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Status information for a shipment.' }),
      )
      .exactOptional(),
    TrackingNumber: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>The tracking number for this job. Using this tracking number with your region's carrier's website, you can track a Snow device as the carrier transports it.</p> <p>For India, the carrier is Amazon Logistics. For all other regions, UPS is the carrier.</p>",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The <code>Status</code> and <code>TrackingNumber</code> information for an inbound or outbound shipment.',
  })

export type Shipment = z.infer<typeof ShipmentSchema>

export const ShippingDetailsSchema = z
  .object({
    ShippingOption: z
      .intersection(
        ShippingOptionSchema,
        z
          .any()
          .meta({
            description:
              "<p>The shipping speed for a particular job. This speed doesn't dictate how soon you'll get the Snow device from the job's creation date. This speed represents how quickly it moves to its destination while in transit. Regional shipping speeds are as follows:</p> <ul> <li> <p>In Australia, you have access to express shipping. Typically, Snow devices shipped express are delivered in about a day.</p> </li> <li> <p>In the European Union (EU), you have access to express shipping. Typically, Snow devices shipped express are delivered in about a day. In addition, most countries in the EU have access to standard shipping, which typically takes less than a week, one way.</p> </li> <li> <p>In India, Snow devices are delivered in one to seven days.</p> </li> <li> <p>In the United States of America (US), you have access to one-day shipping and two-day shipping.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    InboundShipment: z
      .intersection(
        ShipmentSchema,
        z
          .any()
          .meta({
            description:
              'The <code>Status</code> and <code>TrackingNumber</code> values for a Snow device being returned to Amazon Web Services for a particular job.',
          }),
      )
      .exactOptional(),
    OutboundShipment: z
      .intersection(
        ShipmentSchema,
        z
          .any()
          .meta({
            description:
              'The <code>Status</code> and <code>TrackingNumber</code> values for a Snow device being delivered to the address that you specified for a particular job.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "A job's shipping information, including inbound and outbound tracking numbers and shipping speed options.",
  })

export type ShippingDetails = z.infer<typeof ShippingDetailsSchema>

export const LongSchema = z.int()

export type Long = z.infer<typeof LongSchema>

export const DataTransferSchema = z
  .object({
    BytesTransferred: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description: 'The number of bytes transferred between a Snow device and Amazon S3.',
          }),
      )
      .exactOptional(),
    ObjectsTransferred: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description: 'The number of objects transferred between a Snow device and Amazon S3.',
          }),
      )
      .exactOptional(),
    TotalBytes: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              'The total bytes of data for a transfer between a Snow device and Amazon S3. This value is set to 0 (zero) until all the keys that will be transferred have been listed.',
          }),
      )
      .exactOptional(),
    TotalObjects: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              'The total number of objects for a transfer between a Snow device and Amazon S3. This value is set to 0 (zero) until all the keys that will be transferred have been listed.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "Defines the real-time status of a Snow device's data transfer while the device is at Amazon Web Services. This data is only available while a job has a <code>JobState</code> value of <code>InProgress</code>, for both import and export jobs.",
  })

export type DataTransfer = z.infer<typeof DataTransferSchema>

export const JobLogsSchema = z
  .object({
    JobCompletionReportURI: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A link to an Amazon S3 presigned URL where the job completion report is located.',
          }),
      )
      .exactOptional(),
    JobSuccessLogURI: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A link to an Amazon S3 presigned URL where the job success log is located.',
          }),
      )
      .exactOptional(),
    JobFailureLogURI: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A link to an Amazon S3 presigned URL where the job failure log is located.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "<p>Contains job logs. Whenever a Snow device is used to import data into or export data out of Amazon S3, you'll have the option of downloading a PDF job report. Job logs are returned as a part of the response syntax of the <code>DescribeJob</code> action in the <code>JobMetadata</code> data type. The job logs can be accessed for up to 60 minutes after this request has been made. To access any of the job logs after 60 minutes have passed, you'll have to make another call to the <code>DescribeJob</code> action.</p> <p>For import jobs, the PDF job report becomes available at the end of the import process. For export jobs, your job report typically becomes available while the Snow device for your job part is being delivered to you.</p> <p>The job report provides you insight into the state of your Amazon S3 data transfer. The report includes details about your job or job part for your records.</p> <p>For deeper visibility into the status of your transferred objects, you can look at the two associated logs: a success log and a failure log. The logs are saved in comma-separated value (CSV) format, and the name of each log includes the ID of the job or job part that the log describes.</p>",
  })

export type JobLogs = z.infer<typeof JobLogsSchema>

export const JobMetadataSchema = z
  .object({
    JobId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The automatically generated ID for a job, for example <code>JID123e4567-e89b-12d3-a456-426655440000</code>.',
          }),
      )
      .exactOptional(),
    JobState: z
      .intersection(
        JobStateSchema,
        z.any().meta({ description: 'The current status of the jobs.' }),
      )
      .exactOptional(),
    JobType: z
      .intersection(JobTypeSchema, z.any().meta({ description: 'The type of job.' }))
      .exactOptional(),
    SnowballType: z
      .intersection(
        SnowballTypeSchema,
        z.any().meta({ description: 'The type of device used with this job.' }),
      )
      .exactOptional(),
    CreationDate: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The creation date for this job.' }),
      )
      .exactOptional(),
    Resources: z
      .intersection(
        JobResourceSchema,
        z
          .any()
          .meta({
            description:
              'An array of <code>S3Resource</code> objects. Each <code>S3Resource</code> object represents an Amazon S3 bucket that your transferred data will be exported from or imported into.',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The description of the job, provided at job creation.' }),
      )
      .exactOptional(),
    KmsKeyARN: z
      .intersection(
        KmsKeyARNSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) for the Key Management Service (KMS) key associated with this job. This ARN was created using the <a href="https://docs.aws.amazon.com/kms/latest/APIReference/API_CreateKey.html">CreateKey</a> API action in KMS.',
          }),
      )
      .exactOptional(),
    RoleARN: z
      .intersection(
        RoleARNSchema,
        z
          .any()
          .meta({
            description:
              'The role ARN associated with this job. This ARN was created using the <a href="https://docs.aws.amazon.com/IAM/latest/APIReference/API_CreateRole.html">CreateRole</a> API action in Identity and Access Management.',
          }),
      )
      .exactOptional(),
    AddressId: z
      .intersection(
        AddressIdSchema,
        z
          .any()
          .meta({
            description: 'The ID for the address that you want the Snow device shipped to.',
          }),
      )
      .exactOptional(),
    ShippingDetails: z
      .intersection(
        ShippingDetailsSchema,
        z
          .any()
          .meta({
            description:
              "A job's shipping information, including inbound and outbound tracking numbers and shipping speed options.",
          }),
      )
      .exactOptional(),
    SnowballCapacityPreference: z
      .intersection(
        SnowballCapacitySchema,
        z
          .any()
          .meta({
            description:
              '<p>The Snow device capacity preference for this job, specified at job creation. In US regions, you can choose between 50 TB and 80 TB Snowballs. All other regions use 80 TB capacity Snowballs.</p> <p>For more information, see "https://docs.aws.amazon.com/snowball/latest/snowcone-guide/snow-device-types.html" (Snow Family Devices and Capacity) in the <i>Snowcone User Guide</i> or "https://docs.aws.amazon.com/snowball/latest/developer-guide/snow-device-types.html" (Snow Family Devices and Capacity) in the <i>Snowcone User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    Notification: z
      .intersection(
        NotificationSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Simple Notification Service (Amazon SNS) notification settings associated with a specific job. The <code>Notification</code> object is returned as a part of the response syntax of the <code>DescribeJob</code> action in the <code>JobMetadata</code> data type.',
          }),
      )
      .exactOptional(),
    DataTransferProgress: z
      .intersection(
        DataTransferSchema,
        z
          .any()
          .meta({
            description:
              "A value that defines the real-time status of a Snow device's data transfer while the device is at Amazon Web Services. This data is only available while a job has a <code>JobState</code> value of <code>InProgress</code>, for both import and export jobs.",
          }),
      )
      .exactOptional(),
    JobLogInfo: z
      .intersection(
        JobLogsSchema,
        z
          .any()
          .meta({
            description:
              'Links to Amazon S3 presigned URLs for the job report and logs. For import jobs, the PDF job report becomes available at the end of the import process. For export jobs, your job report typically becomes available while the Snow device for your job part is being delivered to you.',
          }),
      )
      .exactOptional(),
    ClusterId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The 39-character ID for the cluster, for example <code>CID123e4567-e89b-12d3-a456-426655440000</code>.',
          }),
      )
      .exactOptional(),
    ForwardingAddressId: z
      .intersection(
        AddressIdSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the address that you want a job shipped to, after it will be shipped to its primary address. This field is not supported in most regions.',
          }),
      )
      .exactOptional(),
    TaxDocuments: z
      .intersection(
        TaxDocumentsSchema,
        z
          .any()
          .meta({
            description:
              'The metadata associated with the tax documents required in your Amazon Web Services Region.',
          }),
      )
      .exactOptional(),
    DeviceConfiguration: DeviceConfigurationSchema.exactOptional(),
    RemoteManagement: z
      .intersection(
        RemoteManagementSchema,
        z
          .any()
          .meta({
            description:
              'Allows you to securely operate and manage Snowcone devices remotely from outside of your internal network. When set to <code>INSTALLED_AUTOSTART</code>, remote management will automatically be available when the device arrives at your location. Otherwise, you need to use the Snowball Client to manage the device.',
          }),
      )
      .exactOptional(),
    LongTermPricingId: z
      .intersection(
        LongTermPricingIdSchema,
        z.any().meta({ description: 'The ID of the long-term pricing type for the device.' }),
      )
      .exactOptional(),
    OnDeviceServiceConfiguration: z
      .intersection(
        OnDeviceServiceConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Represents metadata and configuration settings for services on an Amazon Web Services Snow Family device.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains information about a specific job including shipping information, job status, and other important metadata. This information is returned as a part of the response syntax of the <code>DescribeJob</code> action.',
  })

export type JobMetadata = z.infer<typeof JobMetadataSchema>

export const JobMetadataListSchema = z.array(JobMetadataSchema)

export type JobMetadataList = z.infer<typeof JobMetadataListSchema>

export const DescribeJobResultSchema = z
  .object({
    JobMetadata: z
      .intersection(
        JobMetadataSchema,
        z
          .any()
          .meta({
            description:
              'Information about a specific job, including shipping information, job status, and other important metadata.',
          }),
      )
      .exactOptional(),
    SubJobMetadata: z
      .intersection(
        JobMetadataListSchema,
        z
          .any()
          .meta({
            description:
              'Information about a specific job part (in the case of an export job), including shipping information, job status, and other important metadata.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        JobMetadata: {
          AddressId: 'ADID1234ab12-3eec-4eb3-9be6-9374c10eb51b',
          CreationDate: '1475626164',
          Description: 'My Job',
          JobId: 'JID123e4567-e89b-12d3-a456-426655440000',
          JobState: 'New',
          JobType: 'IMPORT',
          KmsKeyARN: 'arn:aws:kms:us-east-1:123456789012:key/abcd1234-12ab-34cd-56ef-123456123456',
          Notification: { JobStatesToNotify: [], NotifyAll: false },
          Resources: { S3Resources: [{ BucketArn: 'arn:aws:s3:::MyBucket', KeyRange: {} }] },
          RoleARN: 'arn:aws:iam::123456789012:role/snowball-import-S3-role',
          ShippingDetails: { ShippingOption: 'SECOND_DAY' },
          SnowballCapacityPreference: 'T80',
          SnowballType: 'STANDARD',
        },
      },
    ],
  })

export type DescribeJobResult = z.infer<typeof DescribeJobResultSchema>

export const DescribeJobRequestSchema = z.object({
  JobId: z.intersection(
    JobIdSchema,
    z
      .any()
      .meta({
        description:
          'The automatically generated ID for a job, for example <code>JID123e4567-e89b-12d3-a456-426655440000</code>.',
      }),
  ),
})

export type DescribeJobRequest = z.infer<typeof DescribeJobRequestSchema>

export const DescribeReturnShippingLabelResultSchema = z.object({
  Status: z
    .intersection(
      ShippingLabelStatusSchema,
      z
        .any()
        .meta({
          description:
            'The status information of the task on a Snow device that is being returned to Amazon Web Services.',
        }),
    )
    .exactOptional(),
  ExpirationDate: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'The expiration date of the current return shipping label.' }),
    )
    .exactOptional(),
  ReturnShippingLabelURI: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'The pre-signed Amazon S3 URI used to download the return shipping label.',
        }),
    )
    .exactOptional(),
})

export type DescribeReturnShippingLabelResult = z.infer<
  typeof DescribeReturnShippingLabelResultSchema
>

export const DescribeReturnShippingLabelRequestSchema = z.object({
  JobId: z.intersection(
    JobIdSchema,
    z
      .any()
      .meta({
        description:
          'The automatically generated ID for a job, for example <code>JID123e4567-e89b-12d3-a456-426655440000</code>.',
      }),
  ),
})

export type DescribeReturnShippingLabelRequest = z.infer<
  typeof DescribeReturnShippingLabelRequestSchema
>

export const GetJobManifestResultSchema = z
  .object({
    ManifestURI: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon S3 presigned URL for the manifest file associated with the specified <code>JobId</code> value.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        ManifestURI:
          'https://awsie-frosty-manifests-prod.s3.amazonaws.com/JID123e4567-e89b-12d3-a456-426655440000_manifest.bin?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Date=20161224T005115Z&X-Amz-SignedHeaders=...',
      },
    ],
  })

export type GetJobManifestResult = z.infer<typeof GetJobManifestResultSchema>

export const GetJobManifestRequestSchema = z.object({
  JobId: z.intersection(
    JobIdSchema,
    z
      .any()
      .meta({
        description:
          'The ID for a job that you want to get the manifest file for, for example <code>JID123e4567-e89b-12d3-a456-426655440000</code>.',
      }),
  ),
})

export type GetJobManifestRequest = z.infer<typeof GetJobManifestRequestSchema>

export const GetJobUnlockCodeResultSchema = z
  .object({
    UnlockCode: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The <code>UnlockCode</code> value for the specified job. The <code>UnlockCode</code> value can be accessed for up to 360 days after the job has been created.',
          }),
      )
      .exactOptional(),
  })
  .meta({ examples: [{ UnlockCode: '12345-abcde-56789-fghij-01234' }] })

export type GetJobUnlockCodeResult = z.infer<typeof GetJobUnlockCodeResultSchema>

export const GetJobUnlockCodeRequestSchema = z.object({
  JobId: z.intersection(
    JobIdSchema,
    z
      .any()
      .meta({
        description:
          'The ID for the job that you want to get the <code>UnlockCode</code> value for, for example <code>JID123e4567-e89b-12d3-a456-426655440000</code>.',
      }),
  ),
})

export type GetJobUnlockCodeRequest = z.infer<typeof GetJobUnlockCodeRequestSchema>

export const IntegerSchema = z.int()

export type Integer = z.infer<typeof IntegerSchema>

export const GetSnowballUsageResultSchema = z
  .object({
    SnowballLimit: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The service limit for number of Snow devices this account can have at once. The default service limit is 1 (one).',
          }),
      )
      .exactOptional(),
    SnowballsInUse: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description: 'The number of Snow devices that this account is currently using.',
          }),
      )
      .exactOptional(),
  })
  .meta({ examples: [{ SnowballLimit: 1, SnowballsInUse: 0 }] })

export type GetSnowballUsageResult = z.infer<typeof GetSnowballUsageResultSchema>

export const GetSnowballUsageRequestSchema = z.object({})

export type GetSnowballUsageRequest = z.infer<typeof GetSnowballUsageRequestSchema>

export const GetSoftwareUpdatesResultSchema = z.object({
  UpdatesURI: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "The Amazon S3 presigned URL for the update file associated with the specified <code>JobId</code> value. The software update will be available for 2 days after this request is made. To access an update after the 2 days have passed, you'll have to make another call to <code>GetSoftwareUpdates</code>.",
        }),
    )
    .exactOptional(),
})

export type GetSoftwareUpdatesResult = z.infer<typeof GetSoftwareUpdatesResultSchema>

export const GetSoftwareUpdatesRequestSchema = z.object({
  JobId: z.intersection(
    JobIdSchema,
    z
      .any()
      .meta({
        description:
          'The ID for a job that you want to get the software update file for, for example <code>JID123e4567-e89b-12d3-a456-426655440000</code>.',
      }),
  ),
})

export type GetSoftwareUpdatesRequest = z.infer<typeof GetSoftwareUpdatesRequestSchema>

export const ListClusterJobsResultSchema = z
  .object({
    JobListEntries: z
      .intersection(
        JobListEntryListSchema,
        z
          .any()
          .meta({
            description:
              "Each <code>JobListEntry</code> object contains a job's state, a job's ID, and a value that indicates whether the job is a job part, in the case of export jobs. ",
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'HTTP requests are stateless. If you use the automatically generated <code>NextToken</code> value in your next <code>ListClusterJobsResult</code> call, your list of returned jobs will start from this point in the array.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        JobListEntries: [
          {
            CreationDate: '1480475524.0',
            Description: 'MyClustrer-node-001',
            IsMaster: false,
            JobId: 'JID123e4567-e89b-12d3-a456-426655440000',
            JobState: 'New',
            JobType: 'LOCAL_USE',
            SnowballType: 'EDGE',
          },
          {
            CreationDate: '1480475525.0',
            Description: 'MyClustrer-node-002',
            IsMaster: false,
            JobId: 'JID123e4567-e89b-12d3-a456-426655440001',
            JobState: 'New',
            JobType: 'LOCAL_USE',
            SnowballType: 'EDGE',
          },
          {
            CreationDate: '1480475525.0',
            Description: 'MyClustrer-node-003',
            IsMaster: false,
            JobId: 'JID123e4567-e89b-12d3-a456-426655440002',
            JobState: 'New',
            JobType: 'LOCAL_USE',
            SnowballType: 'EDGE',
          },
          {
            CreationDate: '1480475525.0',
            Description: 'MyClustrer-node-004',
            IsMaster: false,
            JobId: 'JID123e4567-e89b-12d3-a456-426655440003',
            JobState: 'New',
            JobType: 'LOCAL_USE',
            SnowballType: 'EDGE',
          },
          {
            CreationDate: '1480475525.0',
            Description: 'MyClustrer-node-005',
            IsMaster: false,
            JobId: 'JID123e4567-e89b-12d3-a456-426655440004',
            JobState: 'New',
            JobType: 'LOCAL_USE',
            SnowballType: 'EDGE',
          },
        ],
      },
    ],
  })

export type ListClusterJobsResult = z.infer<typeof ListClusterJobsResultSchema>

export const ListClusterJobsRequestSchema = z.object({
  ClusterId: z.intersection(
    ClusterIdSchema,
    z
      .any()
      .meta({
        description:
          'The 39-character ID for the cluster that you want to list, for example <code>CID123e4567-e89b-12d3-a456-426655440000</code>.',
      }),
  ),
  MaxResults: z
    .intersection(
      ListLimitSchema,
      z.any().meta({ description: 'The number of <code>JobListEntry</code> objects to return.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'HTTP requests are stateless. To identify what object comes "next" in the list of <code>JobListEntry</code> objects, you have the option of specifying <code>NextToken</code> as the starting point for your returned list.',
        }),
    )
    .exactOptional(),
})

export type ListClusterJobsRequest = z.infer<typeof ListClusterJobsRequestSchema>

export const ClusterListEntrySchema = z
  .object({
    ClusterId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The 39-character ID for the cluster that you want to list, for example <code>CID123e4567-e89b-12d3-a456-426655440000</code>.',
          }),
      )
      .exactOptional(),
    ClusterState: z
      .intersection(
        ClusterStateSchema,
        z
          .any()
          .meta({
            description:
              'The current state of this cluster. For information about the state of a specific node, see <a>JobListEntry$JobState</a>.',
          }),
      )
      .exactOptional(),
    CreationDate: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The creation date for this cluster.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Defines an optional description of the cluster, for example <code>Environmental Data Cluster-01</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: "Contains a cluster's state, a cluster's ID, and other important information.",
  })

export type ClusterListEntry = z.infer<typeof ClusterListEntrySchema>

export const ClusterListEntryListSchema = z.array(ClusterListEntrySchema)

export type ClusterListEntryList = z.infer<typeof ClusterListEntryListSchema>

export const ListClustersResultSchema = z
  .object({
    ClusterListEntries: z
      .intersection(
        ClusterListEntryListSchema,
        z
          .any()
          .meta({
            description:
              "Each <code>ClusterListEntry</code> object contains a cluster's state, a cluster's ID, and other important status information.",
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'HTTP requests are stateless. If you use the automatically generated <code>NextToken</code> value in your next <code>ClusterListEntry</code> call, your list of returned clusters will start from this point in the array.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        ClusterListEntries: [
          {
            ClusterId: 'CID123e4567-e89b-12d3-a456-426655440000',
            ClusterState: 'Pending',
            CreationDate: '1480475517.0',
            Description: 'MyCluster',
          },
        ],
      },
    ],
  })

export type ListClustersResult = z.infer<typeof ListClustersResultSchema>

export const ListClustersRequestSchema = z.object({
  MaxResults: z
    .intersection(
      ListLimitSchema,
      z
        .any()
        .meta({ description: 'The number of <code>ClusterListEntry</code> objects to return.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'HTTP requests are stateless. To identify what object comes "next" in the list of <code>ClusterListEntry</code> objects, you have the option of specifying <code>NextToken</code> as the starting point for your returned list.',
        }),
    )
    .exactOptional(),
})

export type ListClustersRequest = z.infer<typeof ListClustersRequestSchema>

export const CompatibleImageSchema = z
  .object({
    AmiId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The unique identifier for an individual Snow device AMI.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The optional name of a compatible image.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "A JSON-formatted object that describes a compatible Amazon Machine Image (AMI), including the ID and name for a Snow device AMI. This AMI is compatible with the device's physical hardware requirements, and it should be able to be run in an SBE1 instance on the device.",
  })

export type CompatibleImage = z.infer<typeof CompatibleImageSchema>

export const CompatibleImageListSchema = z.array(CompatibleImageSchema)

export type CompatibleImageList = z.infer<typeof CompatibleImageListSchema>

export const ListCompatibleImagesResultSchema = z.object({
  CompatibleImages: z
    .intersection(
      CompatibleImageListSchema,
      z
        .any()
        .meta({
          description:
            'A JSON-formatted object that describes a compatible AMI, including the ID and name for a Snow device AMI.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'Because HTTP requests are stateless, this is the starting point for your next list of returned images.',
        }),
    )
    .exactOptional(),
})

export type ListCompatibleImagesResult = z.infer<typeof ListCompatibleImagesResultSchema>

export const ListCompatibleImagesRequestSchema = z.object({
  MaxResults: z
    .intersection(
      ListLimitSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of results for the list of compatible images. Currently, a Snowball Edge device can store 10 AMIs.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'HTTP requests are stateless. To identify what object comes "next" in the list of compatible images, you can specify a value for <code>NextToken</code> as the starting point for your list of returned images.',
        }),
    )
    .exactOptional(),
})

export type ListCompatibleImagesRequest = z.infer<typeof ListCompatibleImagesRequestSchema>

export const ListJobsResultSchema = z
  .object({
    JobListEntries: z
      .intersection(
        JobListEntryListSchema,
        z
          .any()
          .meta({
            description:
              "Each <code>JobListEntry</code> object contains a job's state, a job's ID, and a value that indicates whether the job is a job part, in the case of export jobs. ",
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'HTTP requests are stateless. If you use this automatically generated <code>NextToken</code> value in your next <code>ListJobs</code> call, your returned <code>JobListEntry</code> objects will start from this point in the array.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        JobListEntries: [
          {
            CreationDate: '1460678186.0',
            Description: 'MyJob',
            IsMaster: false,
            JobId: 'JID123e4567-e89b-12d3-a456-426655440000',
            JobState: 'New',
            JobType: 'IMPORT',
            SnowballType: 'STANDARD',
          },
        ],
      },
    ],
  })

export type ListJobsResult = z.infer<typeof ListJobsResultSchema>

export const ListJobsRequestSchema = z.object({
  MaxResults: z
    .intersection(
      ListLimitSchema,
      z.any().meta({ description: 'The number of <code>JobListEntry</code> objects to return.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'HTTP requests are stateless. To identify what object comes "next" in the list of <code>JobListEntry</code> objects, you have the option of specifying <code>NextToken</code> as the starting point for your returned list.',
        }),
    )
    .exactOptional(),
})

export type ListJobsRequest = z.infer<typeof ListJobsRequestSchema>

export const LongTermPricingAssociatedJobIdListSchema = z.array(JobIdSchema)

export type LongTermPricingAssociatedJobIdList = z.infer<
  typeof LongTermPricingAssociatedJobIdListSchema
>

export const LongTermPricingListEntrySchema = z
  .object({
    LongTermPricingId: z
      .intersection(
        LongTermPricingIdSchema,
        z.any().meta({ description: 'The ID of the long-term pricing type for the device.' }),
      )
      .exactOptional(),
    LongTermPricingEndDate: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The end date the long-term pricing contract.' }),
      )
      .exactOptional(),
    LongTermPricingStartDate: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The start date of the long-term pricing contract.' }),
      )
      .exactOptional(),
    LongTermPricingType: z
      .intersection(
        LongTermPricingTypeSchema,
        z
          .any()
          .meta({ description: 'The type of long-term pricing that was selected for the device.' }),
      )
      .exactOptional(),
    CurrentActiveJob: z
      .intersection(
        JobIdSchema,
        z
          .any()
          .meta({
            description: 'The current active jobs on the device the long-term pricing type.',
          }),
      )
      .exactOptional(),
    ReplacementJob: z
      .intersection(
        JobIdSchema,
        z
          .any()
          .meta({
            description:
              'A new device that replaces a device that is ordered with long-term pricing.',
          }),
      )
      .exactOptional(),
    IsLongTermPricingAutoRenew: z
      .intersection(
        JavaBooleanSchema,
        z
          .any()
          .meta({
            description:
              'If set to <code>true</code>, specifies that the current long-term pricing type for the device should be automatically renewed before the long-term pricing contract expires.',
          }),
      )
      .exactOptional(),
    LongTermPricingStatus: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The status of the long-term pricing type.' }),
      )
      .exactOptional(),
    SnowballType: z
      .intersection(
        SnowballTypeSchema,
        z
          .any()
          .meta({
            description:
              'The type of Snow Family devices associated with this long-term pricing job.',
          }),
      )
      .exactOptional(),
    JobIds: z
      .intersection(
        LongTermPricingAssociatedJobIdListSchema,
        z
          .any()
          .meta({
            description: 'The IDs of the jobs that are associated with a long-term pricing type.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Each <code>LongTermPricingListEntry</code> object contains information about a long-term pricing type.',
  })

export type LongTermPricingListEntry = z.infer<typeof LongTermPricingListEntrySchema>

export const LongTermPricingEntryListSchema = z.array(LongTermPricingListEntrySchema)

export type LongTermPricingEntryList = z.infer<typeof LongTermPricingEntryListSchema>

export const ListLongTermPricingResultSchema = z.object({
  LongTermPricingEntries: z
    .intersection(
      LongTermPricingEntryListSchema,
      z
        .any()
        .meta({
          description:
            'Each <code>LongTermPricingEntry</code> object contains a status, ID, and other information about the <code>LongTermPricing</code> type. ',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'Because HTTP requests are stateless, this is the starting point for your next list of returned <code>ListLongTermPricing</code> list.',
        }),
    )
    .exactOptional(),
})

export type ListLongTermPricingResult = z.infer<typeof ListLongTermPricingResultSchema>

export const ListLongTermPricingRequestSchema = z.object({
  MaxResults: z
    .intersection(
      ListLimitSchema,
      z
        .any()
        .meta({
          description: 'The maximum number of <code>ListLongTermPricing</code> objects to return.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'Because HTTP requests are stateless, this is the starting point for your next list of <code>ListLongTermPricing</code> to return.',
        }),
    )
    .exactOptional(),
})

export type ListLongTermPricingRequest = z.infer<typeof ListLongTermPricingRequestSchema>

export const ServiceVersionSchema = z
  .object({
    Version: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The version number of the requested service.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The version of the requested service.' })

export type ServiceVersion = z.infer<typeof ServiceVersionSchema>

export const ServiceVersionListSchema = z.array(ServiceVersionSchema)

export type ServiceVersionList = z.infer<typeof ServiceVersionListSchema>

export const ServiceNameSchema = z.enum(['KUBERNETES', 'EKS_ANYWHERE'])

export type ServiceName = z.infer<typeof ServiceNameSchema>

export const DependentServiceSchema = z
  .object({
    ServiceName: z
      .intersection(
        ServiceNameSchema,
        z.any().meta({ description: 'The name of the dependent service.' }),
      )
      .exactOptional(),
    ServiceVersion: z
      .intersection(
        ServiceVersionSchema,
        z.any().meta({ description: 'The version of the dependent service.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The name and version of the service dependant on the requested service.' })

export type DependentService = z.infer<typeof DependentServiceSchema>

export const DependentServiceListSchema = z.array(DependentServiceSchema)

export type DependentServiceList = z.infer<typeof DependentServiceListSchema>

export const ListServiceVersionsResultSchema = z.object({
  ServiceVersions: z.intersection(
    ServiceVersionListSchema,
    z.any().meta({ description: 'A list of supported versions.' }),
  ),
  ServiceName: z.intersection(
    ServiceNameSchema,
    z
      .any()
      .meta({
        description: 'The name of the service for which the system provided supported versions.',
      }),
  ),
  DependentServices: z
    .intersection(
      DependentServiceListSchema,
      z
        .any()
        .meta({
          description:
            'A list of names and versions of dependant services of the service for which the system provided supported versions.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'Because HTTP requests are stateless, this is the starting point of the next list of returned <code>ListServiceVersionsResult</code> results.',
        }),
    )
    .exactOptional(),
})

export type ListServiceVersionsResult = z.infer<typeof ListServiceVersionsResultSchema>

export const ListServiceVersionsRequestSchema = z.object({
  ServiceName: z.intersection(
    ServiceNameSchema,
    z
      .any()
      .meta({
        description: "The name of the service for which you're requesting supported versions.",
      }),
  ),
  DependentServices: z
    .intersection(
      DependentServiceListSchema,
      z
        .any()
        .meta({
          description:
            'A list of names and versions of dependant services of the requested service.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      ListLimitSchema,
      z
        .any()
        .meta({
          description: 'The maximum number of <code>ListServiceVersions</code> objects to return.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'Because HTTP requests are stateless, this is the starting point for the next list of returned <code>ListServiceVersionsRequest</code> versions.',
        }),
    )
    .exactOptional(),
})

export type ListServiceVersionsRequest = z.infer<typeof ListServiceVersionsRequestSchema>

export const UpdateClusterResultSchema = z.object({})

export type UpdateClusterResult = z.infer<typeof UpdateClusterResultSchema>

export const UpdateClusterRequestSchema = z.object({
  ClusterId: z.intersection(
    ClusterIdSchema,
    z
      .any()
      .meta({
        description:
          'The cluster ID of the cluster that you want to update, for example <code>CID123e4567-e89b-12d3-a456-426655440000</code>.',
      }),
  ),
  RoleARN: z
    .intersection(
      RoleARNSchema,
      z
        .any()
        .meta({
          description:
            'The new role Amazon Resource Name (ARN) that you want to associate with this cluster. To create a role ARN, use the <a href="https://docs.aws.amazon.com/IAM/latest/APIReference/API_CreateRole.html">CreateRole</a> API action in Identity and Access Management (IAM).',
        }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The updated description of this cluster.' }),
    )
    .exactOptional(),
  Resources: z
    .intersection(
      JobResourceSchema,
      z
        .any()
        .meta({
          description:
            'The updated arrays of <a>JobResource</a> objects that can include updated <a>S3Resource</a> objects or <a>LambdaResource</a> objects.',
        }),
    )
    .exactOptional(),
  OnDeviceServiceConfiguration: z
    .intersection(
      OnDeviceServiceConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the service or services on the Snow Family device that your transferred data will be exported from or imported into. Amazon Web Services Snow Family device clusters support Amazon S3 and NFS (Network File System).',
        }),
    )
    .exactOptional(),
  AddressId: z
    .intersection(
      AddressIdSchema,
      z.any().meta({ description: 'The ID of the updated <a>Address</a> object.' }),
    )
    .exactOptional(),
  ShippingOption: z
    .intersection(
      ShippingOptionSchema,
      z
        .any()
        .meta({
          description:
            "The updated shipping option value of this cluster's <a>ShippingDetails</a> object.",
        }),
    )
    .exactOptional(),
  Notification: z
    .intersection(
      NotificationSchema,
      z.any().meta({ description: 'The new or updated <a>Notification</a> object.' }),
    )
    .exactOptional(),
  ForwardingAddressId: z
    .intersection(
      AddressIdSchema,
      z
        .any()
        .meta({
          description:
            'The updated ID for the forwarding address for a cluster. This field is not supported in most regions.',
        }),
    )
    .exactOptional(),
})

export type UpdateClusterRequest = z.infer<typeof UpdateClusterRequestSchema>

export const UpdateJobResultSchema = z.object({})

export type UpdateJobResult = z.infer<typeof UpdateJobResultSchema>

export const UpdateJobRequestSchema = z.object({
  JobId: z.intersection(
    JobIdSchema,
    z
      .any()
      .meta({
        description:
          'The job ID of the job that you want to update, for example <code>JID123e4567-e89b-12d3-a456-426655440000</code>.',
      }),
  ),
  RoleARN: z
    .intersection(
      RoleARNSchema,
      z
        .any()
        .meta({
          description:
            'The new role Amazon Resource Name (ARN) that you want to associate with this job. To create a role ARN, use the <a href="https://docs.aws.amazon.com/IAM/latest/APIReference/API_CreateRole.html">CreateRole</a>Identity and Access Management (IAM) API action.',
        }),
    )
    .exactOptional(),
  Notification: z
    .intersection(
      NotificationSchema,
      z.any().meta({ description: 'The new or updated <a>Notification</a> object.' }),
    )
    .exactOptional(),
  Resources: z
    .intersection(
      JobResourceSchema,
      z
        .any()
        .meta({
          description:
            'The updated <code>JobResource</code> object, or the updated <a>JobResource</a> object. ',
        }),
    )
    .exactOptional(),
  OnDeviceServiceConfiguration: z
    .intersection(
      OnDeviceServiceConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the service or services on the Snow Family device that your transferred data will be exported from or imported into. Amazon Web Services Snow Family supports Amazon S3 and NFS (Network File System) and the Amazon Web Services Storage Gateway service Tape Gateway type.',
        }),
    )
    .exactOptional(),
  AddressId: z
    .intersection(
      AddressIdSchema,
      z.any().meta({ description: 'The ID of the updated <a>Address</a> object.' }),
    )
    .exactOptional(),
  ShippingOption: z
    .intersection(
      ShippingOptionSchema,
      z
        .any()
        .meta({
          description:
            "The updated shipping option value of this job's <a>ShippingDetails</a> object.",
        }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({ description: "The updated description of this job's <a>JobMetadata</a> object." }),
    )
    .exactOptional(),
  SnowballCapacityPreference: z
    .intersection(
      SnowballCapacitySchema,
      z
        .any()
        .meta({
          description:
            '<p>The updated <code>SnowballCapacityPreference</code> of this job\'s <a>JobMetadata</a> object. The 50 TB Snowballs are only available in the US regions.</p> <p>For more information, see "https://docs.aws.amazon.com/snowball/latest/snowcone-guide/snow-device-types.html" (Snow Family Devices and Capacity) in the <i>Snowcone User Guide</i> or "https://docs.aws.amazon.com/snowball/latest/developer-guide/snow-device-types.html" (Snow Family Devices and Capacity) in the <i>Snowcone User Guide</i>.</p>',
        }),
    )
    .exactOptional(),
  ForwardingAddressId: z
    .intersection(
      AddressIdSchema,
      z
        .any()
        .meta({
          description:
            'The updated ID for the forwarding address for a job. This field is not supported in most regions.',
        }),
    )
    .exactOptional(),
})

export type UpdateJobRequest = z.infer<typeof UpdateJobRequestSchema>

export const UpdateJobShipmentStateResultSchema = z.object({})

export type UpdateJobShipmentStateResult = z.infer<typeof UpdateJobShipmentStateResultSchema>

export const ShipmentStateSchema = z.enum(['RECEIVED', 'RETURNED'])

export type ShipmentState = z.infer<typeof ShipmentStateSchema>

export const UpdateJobShipmentStateRequestSchema = z.object({
  JobId: z.intersection(
    JobIdSchema,
    z
      .any()
      .meta({
        description:
          'The job ID of the job whose shipment date you want to update, for example <code>JID123e4567-e89b-12d3-a456-426655440000</code>.',
      }),
  ),
  ShipmentState: z.intersection(
    ShipmentStateSchema,
    z
      .any()
      .meta({
        description:
          '<p>The state of a device when it is being shipped. </p> <p>Set to <code>RECEIVED</code> when the device arrives at your location.</p> <p>Set to <code>RETURNED</code> when you have returned the device to Amazon Web Services.</p>',
      }),
  ),
})

export type UpdateJobShipmentStateRequest = z.infer<typeof UpdateJobShipmentStateRequestSchema>

export const UpdateLongTermPricingResultSchema = z.object({})

export type UpdateLongTermPricingResult = z.infer<typeof UpdateLongTermPricingResultSchema>

export const UpdateLongTermPricingRequestSchema = z.object({
  LongTermPricingId: z.intersection(
    LongTermPricingIdSchema,
    z.any().meta({ description: 'The ID of the long-term pricing type for the device.' }),
  ),
  ReplacementJob: z
    .intersection(
      JobIdSchema,
      z
        .any()
        .meta({
          description:
            'Specifies that a device that is ordered with long-term pricing should be replaced with a new device.',
        }),
    )
    .exactOptional(),
  IsLongTermPricingAutoRenew: z
    .intersection(
      JavaBooleanSchema,
      z
        .any()
        .meta({
          description:
            'If set to <code>true</code>, specifies that the current long-term pricing type for the device should be automatically renewed before the long-term pricing contract expires.',
        }),
    )
    .exactOptional(),
})

export type UpdateLongTermPricingRequest = z.infer<typeof UpdateLongTermPricingRequestSchema>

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

export const postXAmzTargetAWSIESnowballJobManagementServiceCancelClusterHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSIESnowballJobManagementService.CancelCluster'),
  }),
  json: CancelClusterRequestSchema,
  response: CancelClusterResultSchema,
})

export const postXAmzTargetAWSIESnowballJobManagementServiceCancelJobHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSIESnowballJobManagementService.CancelJob'),
  }),
  json: CancelJobRequestSchema,
  response: CancelJobResultSchema,
})

export const postXAmzTargetAWSIESnowballJobManagementServiceCreateAddressHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSIESnowballJobManagementService.CreateAddress'),
  }),
  json: CreateAddressRequestSchema,
  response: CreateAddressResultSchema,
})

export const postXAmzTargetAWSIESnowballJobManagementServiceCreateClusterHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSIESnowballJobManagementService.CreateCluster'),
  }),
  json: CreateClusterRequestSchema,
  response: CreateClusterResultSchema,
})

export const postXAmzTargetAWSIESnowballJobManagementServiceCreateJobHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSIESnowballJobManagementService.CreateJob'),
  }),
  json: CreateJobRequestSchema,
  response: CreateJobResultSchema,
})

export const postXAmzTargetAWSIESnowballJobManagementServiceCreateLongTermPricingHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSIESnowballJobManagementService.CreateLongTermPricing'),
    }),
    json: CreateLongTermPricingRequestSchema,
    response: CreateLongTermPricingResultSchema,
  })

export const postXAmzTargetAWSIESnowballJobManagementServiceCreateReturnShippingLabelHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSIESnowballJobManagementService.CreateReturnShippingLabel'),
    }),
    json: CreateReturnShippingLabelRequestSchema,
    response: CreateReturnShippingLabelResultSchema,
  })

export const postXAmzTargetAWSIESnowballJobManagementServiceDescribeAddressHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSIESnowballJobManagementService.DescribeAddress'),
  }),
  json: DescribeAddressRequestSchema,
  response: DescribeAddressResultSchema,
})

export const postXAmzTargetAWSIESnowballJobManagementServiceDescribeAddressesHandler =
  defineHandler({
    query: z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSIESnowballJobManagementService.DescribeAddresses'),
    }),
    json: DescribeAddressesRequestSchema,
    response: DescribeAddressesResultSchema,
  })

export const postXAmzTargetAWSIESnowballJobManagementServiceDescribeClusterHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSIESnowballJobManagementService.DescribeCluster'),
  }),
  json: DescribeClusterRequestSchema,
  response: DescribeClusterResultSchema,
})

export const postXAmzTargetAWSIESnowballJobManagementServiceDescribeJobHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSIESnowballJobManagementService.DescribeJob'),
  }),
  json: DescribeJobRequestSchema,
  response: DescribeJobResultSchema,
})

export const postXAmzTargetAWSIESnowballJobManagementServiceDescribeReturnShippingLabelHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSIESnowballJobManagementService.DescribeReturnShippingLabel'),
    }),
    json: DescribeReturnShippingLabelRequestSchema,
    response: DescribeReturnShippingLabelResultSchema,
  })

export const postXAmzTargetAWSIESnowballJobManagementServiceGetJobManifestHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSIESnowballJobManagementService.GetJobManifest'),
  }),
  json: GetJobManifestRequestSchema,
  response: GetJobManifestResultSchema,
})

export const postXAmzTargetAWSIESnowballJobManagementServiceGetJobUnlockCodeHandler = defineHandler(
  {
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSIESnowballJobManagementService.GetJobUnlockCode'),
    }),
    json: GetJobUnlockCodeRequestSchema,
    response: GetJobUnlockCodeResultSchema,
  },
)

export const postXAmzTargetAWSIESnowballJobManagementServiceGetSnowballUsageHandler = defineHandler(
  {
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSIESnowballJobManagementService.GetSnowballUsage'),
    }),
    json: GetSnowballUsageRequestSchema,
    response: GetSnowballUsageResultSchema,
  },
)

export const postXAmzTargetAWSIESnowballJobManagementServiceGetSoftwareUpdatesHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSIESnowballJobManagementService.GetSoftwareUpdates'),
    }),
    json: GetSoftwareUpdatesRequestSchema,
    response: GetSoftwareUpdatesResultSchema,
  })

export const postXAmzTargetAWSIESnowballJobManagementServiceListClusterJobsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSIESnowballJobManagementService.ListClusterJobs'),
  }),
  json: ListClusterJobsRequestSchema,
  response: ListClusterJobsResultSchema,
})

export const postXAmzTargetAWSIESnowballJobManagementServiceListClustersHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSIESnowballJobManagementService.ListClusters'),
  }),
  json: ListClustersRequestSchema,
  response: ListClustersResultSchema,
})

export const postXAmzTargetAWSIESnowballJobManagementServiceListCompatibleImagesHandler =
  defineHandler({
    query: z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSIESnowballJobManagementService.ListCompatibleImages'),
    }),
    json: ListCompatibleImagesRequestSchema,
    response: ListCompatibleImagesResultSchema,
  })

export const postXAmzTargetAWSIESnowballJobManagementServiceListJobsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSIESnowballJobManagementService.ListJobs'),
  }),
  json: ListJobsRequestSchema,
  response: ListJobsResultSchema,
})

export const postXAmzTargetAWSIESnowballJobManagementServiceListLongTermPricingHandler =
  defineHandler({
    query: z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSIESnowballJobManagementService.ListLongTermPricing'),
    }),
    json: ListLongTermPricingRequestSchema,
    response: ListLongTermPricingResultSchema,
  })

export const postXAmzTargetAWSIESnowballJobManagementServiceListServiceVersionsHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSIESnowballJobManagementService.ListServiceVersions'),
    }),
    json: ListServiceVersionsRequestSchema,
    response: ListServiceVersionsResultSchema,
  })

export const postXAmzTargetAWSIESnowballJobManagementServiceUpdateClusterHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSIESnowballJobManagementService.UpdateCluster'),
  }),
  json: UpdateClusterRequestSchema,
  response: UpdateClusterResultSchema,
})

export const postXAmzTargetAWSIESnowballJobManagementServiceUpdateJobHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSIESnowballJobManagementService.UpdateJob'),
  }),
  json: UpdateJobRequestSchema,
  response: UpdateJobResultSchema,
})

export const postXAmzTargetAWSIESnowballJobManagementServiceUpdateJobShipmentStateHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSIESnowballJobManagementService.UpdateJobShipmentState'),
    }),
    json: UpdateJobShipmentStateRequestSchema,
    response: UpdateJobShipmentStateResultSchema,
  })

export const postXAmzTargetAWSIESnowballJobManagementServiceUpdateLongTermPricingHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSIESnowballJobManagementService.UpdateLongTermPricing'),
    }),
    json: UpdateLongTermPricingRequestSchema,
    response: UpdateLongTermPricingResultSchema,
  })
