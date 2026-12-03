import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const CancelClusterResultSchema = v.partial(v.object({}))

export type CancelClusterResult = v.InferOutput<typeof CancelClusterResultSchema>

export const ClusterIdSchema = v.pipe(
  v.string(),
  v.regex(/CID[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/),
  v.codePoints(39),
)

export type ClusterId = v.InferOutput<typeof ClusterIdSchema>

export const CancelClusterRequestSchema = v.object({
  ClusterId: v.intersect([
    ClusterIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The 39-character ID for the cluster that you want to cancel, for example <code>CID123e4567-e89b-12d3-a456-426655440000</code>.',
      ),
    ),
  ]),
})

export type CancelClusterRequest = v.InferOutput<typeof CancelClusterRequestSchema>

export const KMSRequestFailedExceptionSchema = v.any()

export type KMSRequestFailedException = v.InferOutput<typeof KMSRequestFailedExceptionSchema>

export const InvalidJobStateExceptionSchema = v.any()

export type InvalidJobStateException = v.InferOutput<typeof InvalidJobStateExceptionSchema>

export const InvalidResourceExceptionSchema = v.any()

export type InvalidResourceException = v.InferOutput<typeof InvalidResourceExceptionSchema>

export const CancelJobResultSchema = v.partial(v.object({}))

export type CancelJobResult = v.InferOutput<typeof CancelJobResultSchema>

export const JobIdSchema = v.pipe(
  v.string(),
  v.regex(/(M|J)ID[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/),
  v.codePoints(39),
)

export type JobId = v.InferOutput<typeof JobIdSchema>

export const CancelJobRequestSchema = v.object({
  JobId: v.intersect([
    JobIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The 39-character job ID for the job that you want to cancel, for example <code>JID123e4567-e89b-12d3-a456-426655440000</code>.',
      ),
    ),
  ]),
})

export type CancelJobRequest = v.InferOutput<typeof CancelJobRequestSchema>

export const StringSchema = v.pipe(
  v.string(),
  v.regex(/.*/),
  v.minCodePoints(1),
  v.maxCodePoints(1024),
)

export type String = v.InferOutput<typeof StringSchema>

export const CreateAddressResultSchema = v.pipe(
  v.partial(
    v.object({
      AddressId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The automatically generated ID for a specific address. You'll use this ID when you create a job to specify which address you want the Snow device for that job shipped to.",
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ examples: [{ AddressId: 'ADID1234ab12-3eec-4eb3-9be6-9374c10eb51b' }] }),
)

export type CreateAddressResult = v.InferOutput<typeof CreateAddressResultSchema>

export const AddressIdSchema = v.pipe(
  v.string(),
  v.regex(/ADID[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/),
  v.codePoints(40),
)

export type AddressId = v.InferOutput<typeof AddressIdSchema>

export const BooleanSchema = v.boolean()

export type Boolean = v.InferOutput<typeof BooleanSchema>

export const AddressSchema = v.pipe(
  v.partial(
    v.object({
      AddressId: v.intersect([
        AddressIdSchema,
        v.pipe(v.any(), v.description('The unique ID for an address.')),
      ]),
      Name: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The name of a person to receive a Snow device at an address.'),
        ),
      ]),
      Company: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The name of the company to receive a Snow device at an address.'),
        ),
      ]),
      Street1: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The first line in a street address that a Snow device is to be delivered to.',
          ),
        ),
      ]),
      Street2: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The second line in a street address that a Snow device is to be delivered to.',
          ),
        ),
      ]),
      Street3: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The third line in a street address that a Snow device is to be delivered to.',
          ),
        ),
      ]),
      City: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The city in an address that a Snow device is to be delivered to.'),
        ),
      ]),
      StateOrProvince: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The state or province in an address that a Snow device is to be delivered to.',
          ),
        ),
      ]),
      PrefectureOrDistrict: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('This field is no longer used and the value is ignored.')),
      ]),
      Landmark: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('This field is no longer used and the value is ignored.')),
      ]),
      Country: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The country in an address that a Snow device is to be delivered to.'),
        ),
      ]),
      PostalCode: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The postal code in an address that a Snow device is to be delivered to.'),
        ),
      ]),
      PhoneNumber: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The phone number associated with an address that a Snow device is to be delivered to.',
          ),
        ),
      ]),
      IsRestricted: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the address you are creating is a primary address, then set this option to true. This field is not supported in most regions.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The address that you want the Snow device(s) associated with a specific job to be shipped to. Addresses are validated at the time of creation. The address you provide must be located within the serviceable area of your region. Although no individual elements of the <code>Address</code> are required, if the address is invalid or unsupported, then an exception is thrown.',
  ),
)

export type Address = v.InferOutput<typeof AddressSchema>

export const CreateAddressRequestSchema = v.object({
  Address: v.intersect([
    AddressSchema,
    v.pipe(v.any(), v.description('The address that you want the Snow device shipped to.')),
  ]),
})

export type CreateAddressRequest = v.InferOutput<typeof CreateAddressRequestSchema>

export const InvalidAddressExceptionSchema = v.any()

export type InvalidAddressException = v.InferOutput<typeof InvalidAddressExceptionSchema>

export const UnsupportedAddressExceptionSchema = v.any()

export type UnsupportedAddressException = v.InferOutput<typeof UnsupportedAddressExceptionSchema>

export const JobStateSchema = v.picklist([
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

export type JobState = v.InferOutput<typeof JobStateSchema>

export const JobTypeSchema = v.picklist(['IMPORT', 'EXPORT', 'LOCAL_USE'])

export type JobType = v.InferOutput<typeof JobTypeSchema>

export const SnowballTypeSchema = v.picklist([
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

export type SnowballType = v.InferOutput<typeof SnowballTypeSchema>

export const TimestampSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type Timestamp = v.InferOutput<typeof TimestampSchema>

export const JobListEntrySchema = v.pipe(
  v.partial(
    v.object({
      JobId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The automatically generated ID for a job, for example <code>JID123e4567-e89b-12d3-a456-426655440000</code>.',
          ),
        ),
      ]),
      JobState: v.intersect([
        JobStateSchema,
        v.pipe(v.any(), v.description('The current state of this job.')),
      ]),
      IsMaster: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            "A value that indicates that this job is a main job. A main job represents a successful request to create an export job. Main jobs aren't associated with any Snowballs. Instead, each main job will have at least one job part, and each job part is associated with a Snowball. It might take some time before the job parts associated with a particular main job are listed, because they are created after the main job is created.",
          ),
        ),
      ]),
      JobType: v.intersect([JobTypeSchema, v.pipe(v.any(), v.description('The type of job.'))]),
      SnowballType: v.intersect([
        SnowballTypeSchema,
        v.pipe(v.any(), v.description('The type of device used with this job.')),
      ]),
      CreationDate: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The creation date for this job.')),
      ]),
      Description: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The optional description of this specific job, for example <code>Important Photos 2016-08-11</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "Each <code>JobListEntry</code> object contains a job's state, a job's ID, and a value that indicates whether the job is a job part, in the case of an export job.",
  ),
)

export type JobListEntry = v.InferOutput<typeof JobListEntrySchema>

export const JobListEntryListSchema = v.array(JobListEntrySchema)

export type JobListEntryList = v.InferOutput<typeof JobListEntryListSchema>

export const CreateClusterResultSchema = v.pipe(
  v.partial(
    v.object({
      ClusterId: v.intersect([
        ClusterIdSchema,
        v.pipe(v.any(), v.description('The automatically generated ID for a cluster.')),
      ]),
      JobListEntries: v.intersect([
        JobListEntryListSchema,
        v.pipe(
          v.any(),
          v.description(
            'List of jobs created for this cluster. For syntax, see <a href="https://docs.aws.amazon.com/snowball/latest/api-reference/API_ListJobs.html#API_ListJobs_ResponseSyntax">ListJobsResult$JobListEntries</a> in this guide.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ examples: [{ ClusterId: 'CID123e4567-e89b-12d3-a456-426655440000' }] }),
)

export type CreateClusterResult = v.InferOutput<typeof CreateClusterResultSchema>

export const ResourceARNSchema = v.pipe(v.string(), v.regex(/arn:aws.*:*/), v.maxCodePoints(255))

export type ResourceARN = v.InferOutput<typeof ResourceARNSchema>

export const KeyRangeSchema = v.pipe(
  v.partial(
    v.object({
      BeginMarker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The key that starts an optional key range for an export job. Ranges are inclusive and UTF-8 binary sorted.',
          ),
        ),
      ]),
      EndMarker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The key that ends an optional key range for an export job. Ranges are inclusive and UTF-8 binary sorted.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Contains a key range. For export jobs, a <code>S3Resource</code> object can have an optional <code>KeyRange</code> value. The length of the range is defined at job creation, and has either an inclusive <code>BeginMarker</code>, an inclusive <code>EndMarker</code>, or both. Ranges are UTF-8 binary sorted.',
  ),
)

export type KeyRange = v.InferOutput<typeof KeyRangeSchema>

export const DeviceServiceNameSchema = v.picklist(['NFS_ON_DEVICE_SERVICE', 'S3_ON_DEVICE_SERVICE'])

export type DeviceServiceName = v.InferOutput<typeof DeviceServiceNameSchema>

export const TransferOptionSchema = v.picklist(['IMPORT', 'EXPORT', 'LOCAL_USE'])

export type TransferOption = v.InferOutput<typeof TransferOptionSchema>

export const TargetOnDeviceServiceSchema = v.pipe(
  v.partial(
    v.object({
      ServiceName: v.intersect([
        DeviceServiceNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the name of the service on the Snow Family device that your transferred data will be exported from or imported into.',
          ),
        ),
      ]),
      TransferOption: v.intersect([
        TransferOptionSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether the data is being imported or exported. You can import or export the data, or use it locally on the device.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'An object that represents the service or services on the Snow Family device that your transferred data will be exported from or imported into. Amazon Web Services Snow Family supports Amazon S3 and NFS (Network File System).',
  ),
)

export type TargetOnDeviceService = v.InferOutput<typeof TargetOnDeviceServiceSchema>

export const TargetOnDeviceServiceListSchema = v.array(TargetOnDeviceServiceSchema)

export type TargetOnDeviceServiceList = v.InferOutput<typeof TargetOnDeviceServiceListSchema>

export const S3ResourceSchema = v.pipe(
  v.partial(
    v.object({
      BucketArn: v.intersect([
        ResourceARNSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of an Amazon S3 bucket.')),
      ]),
      KeyRange: v.intersect([
        KeyRangeSchema,
        v.pipe(
          v.any(),
          v.description(
            'For export jobs, you can provide an optional <code>KeyRange</code> within a specific Amazon S3 bucket. The length of the range is defined at job creation, and has either an inclusive <code>BeginMarker</code>, an inclusive <code>EndMarker</code>, or both. Ranges are UTF-8 binary sorted.',
          ),
        ),
      ]),
      TargetOnDeviceServices: v.intersect([
        TargetOnDeviceServiceListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the service or services on the Snow Family device that your transferred data will be exported from or imported into. Amazon Web Services Snow Family supports Amazon S3 and NFS (Network File System).',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Each <code>S3Resource</code> object represents an Amazon S3 bucket that your transferred data will be exported from or imported into. For export jobs, this object can have an optional <code>KeyRange</code> value. The length of the range is defined at job creation, and has either an inclusive <code>BeginMarker</code>, an inclusive <code>EndMarker</code>, or both. Ranges are UTF-8 binary sorted.',
  ),
)

export type S3Resource = v.InferOutput<typeof S3ResourceSchema>

export const S3ResourceListSchema = v.array(S3ResourceSchema)

export type S3ResourceList = v.InferOutput<typeof S3ResourceListSchema>

export const EventTriggerDefinitionSchema = v.pipe(
  v.partial(
    v.object({
      EventResourceARN: v.intersect([
        ResourceARNSchema,
        v.pipe(
          v.any(),
          v.description(
            "The Amazon Resource Name (ARN) for any local Amazon S3 resource that is an Lambda function's event trigger associated with this job.",
          ),
        ),
      ]),
    }),
  ),
  v.description('The container for the <a>EventTriggerDefinition$EventResourceARN</a>.'),
)

export type EventTriggerDefinition = v.InferOutput<typeof EventTriggerDefinitionSchema>

export const EventTriggerDefinitionListSchema = v.array(EventTriggerDefinitionSchema)

export type EventTriggerDefinitionList = v.InferOutput<typeof EventTriggerDefinitionListSchema>

export const LambdaResourceSchema = v.pipe(
  v.partial(
    v.object({
      LambdaArn: v.intersect([
        ResourceARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'An Amazon Resource Name (ARN) that represents an Lambda function to be triggered by PUT object actions on the associated local Amazon S3 resource.',
          ),
        ),
      ]),
      EventTriggers: v.intersect([
        EventTriggerDefinitionListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The array of ARNs for <a>S3Resource</a> objects to trigger the <a>LambdaResource</a> objects associated with this job.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Identifies '),
)

export type LambdaResource = v.InferOutput<typeof LambdaResourceSchema>

export const LambdaResourceListSchema = v.array(LambdaResourceSchema)

export type LambdaResourceList = v.InferOutput<typeof LambdaResourceListSchema>

export const AmiIdSchema = v.pipe(
  v.string(),
  v.regex(/(ami-[0-9a-f]{8})|(ami-[0-9a-f]{17})/),
  v.minCodePoints(12),
  v.maxCodePoints(21),
)

export type AmiId = v.InferOutput<typeof AmiIdSchema>

export const Ec2AmiResourceSchema = v.pipe(
  v.object({
    AmiId: v.intersect([
      AmiIdSchema,
      v.pipe(v.any(), v.description('The ID of the AMI in Amazon EC2.')),
    ]),
    SnowballAmiId: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ID of the AMI on the Snow device.')),
      ]),
    ),
  }),
  v.description(
    'A JSON-formatted object that contains the IDs for an Amazon Machine Image (AMI), including the Amazon EC2 AMI ID and the Snow device AMI ID. Each AMI has these two IDs to simplify identifying the AMI in both the Amazon Web Services Cloud and on the device.',
  ),
)

export type Ec2AmiResource = v.InferOutput<typeof Ec2AmiResourceSchema>

export const Ec2AmiResourceListSchema = v.array(Ec2AmiResourceSchema)

export type Ec2AmiResourceList = v.InferOutput<typeof Ec2AmiResourceListSchema>

export const JobResourceSchema = v.pipe(
  v.partial(
    v.object({
      S3Resources: v.intersect([
        S3ResourceListSchema,
        v.pipe(v.any(), v.description('An array of <code>S3Resource</code> objects.')),
      ]),
      LambdaResources: v.intersect([
        LambdaResourceListSchema,
        v.pipe(v.any(), v.description('The Python-language Lambda functions for this job.')),
      ]),
      Ec2AmiResources: v.intersect([
        Ec2AmiResourceListSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Machine Images (AMIs) associated with this job.'),
        ),
      ]),
    }),
  ),
  v.description(
    'Contains an array of Amazon Web Services resource objects. Each object represents an Amazon S3 bucket, an Lambda function, or an Amazon Machine Image (AMI) based on Amazon EC2 that is associated with a particular job.',
  ),
)

export type JobResource = v.InferOutput<typeof JobResourceSchema>

export const StorageLimitSchema = v.pipe(v.number(), v.integer(), v.minValue(0))

export type StorageLimit = v.InferOutput<typeof StorageLimitSchema>

export const StorageUnitSchema = v.literal('TB')

export type StorageUnit = v.InferOutput<typeof StorageUnitSchema>

export const NFSOnDeviceServiceConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      StorageLimit: v.intersect([
        StorageLimitSchema,
        v.pipe(v.any(), v.description('The maximum NFS storage for one Snow Family device.')),
      ]),
      StorageUnit: v.intersect([
        StorageUnitSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The scale unit of the NFS storage on the device.</p> <p>Valid values: TB.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'An object that represents the metadata and configuration settings for the NFS (Network File System) service on an Amazon Web Services Snow Family device.',
  ),
)

export type NFSOnDeviceServiceConfiguration = v.InferOutput<
  typeof NFSOnDeviceServiceConfigurationSchema
>

export const TGWOnDeviceServiceConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      StorageLimit: v.intersect([
        StorageLimitSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of virtual tapes to store on one Snow Family device. Due to physical resource limitations, this value must be set to 80 for Snowball Edge.',
          ),
        ),
      ]),
      StorageUnit: v.intersect([
        StorageUnitSchema,
        v.pipe(v.any(), v.description('The scale unit of the virtual tapes on the device.')),
      ]),
    }),
  ),
  v.description(
    'An object that represents the metadata and configuration settings for the Storage Gateway service Tape Gateway type on an Amazon Web Services Snow Family device.',
  ),
)

export type TGWOnDeviceServiceConfiguration = v.InferOutput<
  typeof TGWOnDeviceServiceConfigurationSchema
>

export const EKSOnDeviceServiceConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      KubernetesVersion: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The Kubernetes version for EKS Anywhere on the Snow Family device.'),
        ),
      ]),
      EKSAnywhereVersion: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The version of EKS Anywhere on the Snow Family device.')),
      ]),
    }),
  ),
  v.description(
    'An object representing the metadata and configuration settings of EKS Anywhere on the Snow Family device.',
  ),
)

export type EKSOnDeviceServiceConfiguration = v.InferOutput<
  typeof EKSOnDeviceServiceConfigurationSchema
>

export const S3StorageLimitSchema = v.pipe(v.number(), v.minValue(0))

export type S3StorageLimit = v.InferOutput<typeof S3StorageLimitSchema>

export const ServiceSizeSchema = v.pipe(v.number(), v.integer(), v.minValue(3), v.maxValue(16))

export type ServiceSize = v.InferOutput<typeof ServiceSizeSchema>

export const NodeFaultToleranceSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(4),
)

export type NodeFaultTolerance = v.InferOutput<typeof NodeFaultToleranceSchema>

export const S3OnDeviceServiceConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      StorageLimit: v.intersect([
        S3StorageLimitSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the specified storage limit value matches storage limit of one of the defined configurations, that configuration will be used. If the specified storage limit value does not match any defined configuration, the request will fail. If more than one configuration has the same storage limit as specified, the other input need to be provided.',
          ),
        ),
      ]),
      StorageUnit: v.intersect([
        StorageUnitSchema,
        v.pipe(v.any(), v.description('Storage unit. Currently the only supported unit is TB.')),
      ]),
      ServiceSize: v.intersect([
        ServiceSizeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Applicable when creating a cluster. Specifies how many nodes are needed for Amazon S3 compatible storage on Snow family devices. If specified, the other input can be omitted.',
          ),
        ),
      ]),
      FaultTolerance: v.intersect([
        NodeFaultToleranceSchema,
        v.pipe(
          v.any(),
          v.description(
            '&gt;Fault tolerance level of the cluster. This indicates the number of nodes that can go down without degrading the performance of the cluster. This additional input helps when the specified <code>StorageLimit</code> matches more than one Amazon S3 compatible storage on Snow family devices service configuration.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Amazon S3 compatible storage on Snow family devices configuration items.'),
)

export type S3OnDeviceServiceConfiguration = v.InferOutput<
  typeof S3OnDeviceServiceConfigurationSchema
>

export const OnDeviceServiceConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      NFSOnDeviceService: v.intersect([
        NFSOnDeviceServiceConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Represents the NFS (Network File System) service on a Snow Family device.',
          ),
        ),
      ]),
      TGWOnDeviceService: v.intersect([
        TGWOnDeviceServiceConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Represents the Storage Gateway service Tape Gateway type on a Snow Family device.',
          ),
        ),
      ]),
      EKSOnDeviceService: v.intersect([
        EKSOnDeviceServiceConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('The configuration of EKS Anywhere on the Snow Family device.'),
        ),
      ]),
      S3OnDeviceService: v.intersect([
        S3OnDeviceServiceConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('Configuration for Amazon S3 compatible storage on Snow family devices.'),
        ),
      ]),
    }),
  ),
  v.description(
    'An object that represents the metadata and configuration settings for services on an Amazon Web Services Snow Family device.',
  ),
)

export type OnDeviceServiceConfiguration = v.InferOutput<typeof OnDeviceServiceConfigurationSchema>

export const KmsKeyARNSchema = v.pipe(
  v.string(),
  v.regex(/arn:aws.*:kms:.*:[0-9]{12}:key\/.*/),
  v.maxCodePoints(255),
)

export type KmsKeyARN = v.InferOutput<typeof KmsKeyARNSchema>

export const RoleARNSchema = v.pipe(
  v.string(),
  v.regex(/arn:aws.*:iam::[0-9]{12}:role\/.*/),
  v.maxCodePoints(255),
)

export type RoleARN = v.InferOutput<typeof RoleARNSchema>

export const ShippingOptionSchema = v.picklist(['SECOND_DAY', 'NEXT_DAY', 'EXPRESS', 'STANDARD'])

export type ShippingOption = v.InferOutput<typeof ShippingOptionSchema>

export const SnsTopicARNSchema = v.pipe(
  v.string(),
  v.regex(/arn:aws.*:sns:.*:[0-9]{12}:.*/),
  v.maxCodePoints(255),
)

export type SnsTopicARN = v.InferOutput<typeof SnsTopicARNSchema>

export const JobStateListSchema = v.array(JobStateSchema)

export type JobStateList = v.InferOutput<typeof JobStateListSchema>

export const NotificationSchema = v.pipe(
  v.partial(
    v.object({
      SnsTopicARN: v.intersect([
        SnsTopicARNSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The new SNS <code>TopicArn</code> that you want to associate with this job. You can create Amazon Resource Names (ARNs) for topics by using the <a href="https://docs.aws.amazon.com/sns/latest/api/API_CreateTopic.html">CreateTopic</a> Amazon SNS API action.</p> <p>You can subscribe email addresses to an Amazon SNS topic through the Amazon Web Services Management Console, or by using the <a href="https://docs.aws.amazon.com/sns/latest/api/API_Subscribe.html">Subscribe</a> Amazon Simple Notification Service (Amazon SNS) API action.</p>',
          ),
        ),
      ]),
      JobStatesToNotify: v.intersect([
        JobStateListSchema,
        v.pipe(
          v.any(),
          v.description('The list of job states that will trigger a notification for this job.'),
        ),
      ]),
      NotifyAll: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('Any change in job state will trigger a notification for this job.'),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>The Amazon Simple Notification Service (Amazon SNS) notification settings associated with a specific job. The <code>Notification</code> object is returned as a part of the response syntax of the <code>DescribeJob</code> action in the <code>JobMetadata</code> data type.</p> <p>When the notification settings are defined during job creation, you can choose to notify based on a specific set of job states using the <code>JobStatesToNotify</code> array of strings, or you can specify that you want to have Amazon SNS notifications sent out for all job states with <code>NotifyAll</code> set to true.</p>',
  ),
)

export type Notification = v.InferOutput<typeof NotificationSchema>

export const GSTINSchema = v.pipe(
  v.string(),
  v.regex(/\d{2}[A-Z]{5}\d{4}[A-Z]{1}[A-Z\d]{1}[Z]{1}[A-Z\d]{1}/),
  v.codePoints(15),
)

export type GSTIN = v.InferOutput<typeof GSTINSchema>

export const INDTaxDocumentsSchema = v.pipe(
  v.partial(
    v.object({
      GSTIN: v.intersect([
        GSTINSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Goods and Services Tax (GST) documents required in Amazon Web Services Region in India.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The tax documents required in Amazon Web Services Region in India.'),
)

export type INDTaxDocuments = v.InferOutput<typeof INDTaxDocumentsSchema>

export const TaxDocumentsSchema = v.pipe(
  v.partial(v.object({ IND: INDTaxDocumentsSchema })),
  v.description('The tax documents required in your Amazon Web Services Region.'),
)

export type TaxDocuments = v.InferOutput<typeof TaxDocumentsSchema>

export const RemoteManagementSchema = v.picklist(['INSTALLED_ONLY', 'INSTALLED_AUTOSTART'])

export type RemoteManagement = v.InferOutput<typeof RemoteManagementSchema>

export const InitialClusterSizeSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(0),
  v.maxValue(16),
)

export type InitialClusterSize = v.InferOutput<typeof InitialClusterSizeSchema>

export const LongTermPricingIdSchema = v.pipe(
  v.string(),
  v.regex(/LTPID[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/),
  v.codePoints(41),
)

export type LongTermPricingId = v.InferOutput<typeof LongTermPricingIdSchema>

export const LongTermPricingIdListSchema = v.array(LongTermPricingIdSchema)

export type LongTermPricingIdList = v.InferOutput<typeof LongTermPricingIdListSchema>

export const SnowballCapacitySchema = v.picklist([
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

export type SnowballCapacity = v.InferOutput<typeof SnowballCapacitySchema>

export const CreateClusterRequestSchema = v.object({
  JobType: v.intersect([
    JobTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The type of job for this cluster. Currently, the only job type supported for clusters is <code>LOCAL_USE</code>.</p> <p>For more information, see "https://docs.aws.amazon.com/snowball/latest/snowcone-guide/snow-device-types.html" (Snow Family Devices and Capacity) in the <i>Snowcone User Guide</i> or "https://docs.aws.amazon.com/snowball/latest/developer-guide/snow-device-types.html" (Snow Family Devices and Capacity) in the <i>Snowcone User Guide</i>.</p>',
      ),
    ),
  ]),
  Resources: v.optional(
    v.intersect([
      JobResourceSchema,
      v.pipe(
        v.any(),
        v.description(
          'The resources associated with the cluster job. These resources include Amazon S3 buckets and optional Lambda functions written in the Python language. ',
        ),
      ),
    ]),
  ),
  OnDeviceServiceConfiguration: v.optional(
    v.intersect([
      OnDeviceServiceConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the service or services on the Snow Family device that your transferred data will be exported from or imported into. Amazon Web Services Snow Family device clusters support Amazon S3 and NFS (Network File System).',
        ),
      ),
    ]),
  ),
  Description: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'An optional description of this specific cluster, for example <code>Environmental Data Cluster-01</code>.',
        ),
      ),
    ]),
  ),
  AddressId: v.intersect([
    AddressIdSchema,
    v.pipe(v.any(), v.description('The ID for the address that you want the cluster shipped to.')),
  ]),
  KmsKeyARN: v.optional(
    v.intersect([
      KmsKeyARNSchema,
      v.pipe(
        v.any(),
        v.description(
          'The <code>KmsKeyARN</code> value that you want to associate with this cluster. <code>KmsKeyARN</code> values are created by using the <a href="https://docs.aws.amazon.com/kms/latest/APIReference/API_CreateKey.html">CreateKey</a> API action in Key Management Service (KMS). ',
        ),
      ),
    ]),
  ),
  RoleARN: v.optional(
    v.intersect([
      RoleARNSchema,
      v.pipe(
        v.any(),
        v.description(
          'The <code>RoleARN</code> that you want to associate with this cluster. <code>RoleArn</code> values are created by using the <a href="https://docs.aws.amazon.com/IAM/latest/APIReference/API_CreateRole.html">CreateRole</a> API action in Identity and Access Management (IAM).',
        ),
      ),
    ]),
  ),
  SnowballType: v.intersect([
    SnowballTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The type of Snow Family devices to use for this cluster. </p> <note> <p>For cluster jobs, Amazon Web Services Snow Family currently supports only the <code>EDGE</code> device type.</p> </note> <p>For more information, see "https://docs.aws.amazon.com/snowball/latest/snowcone-guide/snow-device-types.html" (Snow Family Devices and Capacity) in the <i>Snowcone User Guide</i> or "https://docs.aws.amazon.com/snowball/latest/developer-guide/snow-device-types.html" (Snow Family Devices and Capacity) in the <i>Snowcone User Guide</i>.</p>',
      ),
    ),
  ]),
  ShippingOption: v.intersect([
    ShippingOptionSchema,
    v.pipe(
      v.any(),
      v.description(
        "<p>The shipping speed for each node in this cluster. This speed doesn't dictate how soon you'll get each Snowball Edge device, rather it represents how quickly each device moves to its destination while in transit. Regional shipping speeds are as follows: </p> <ul> <li> <p>In Australia, you have access to express shipping. Typically, Snow devices shipped express are delivered in about a day.</p> </li> <li> <p>In the European Union (EU), you have access to express shipping. Typically, Snow devices shipped express are delivered in about a day. In addition, most countries in the EU have access to standard shipping, which typically takes less than a week, one way.</p> </li> <li> <p>In India, Snow devices are delivered in one to seven days.</p> </li> <li> <p>In the United States of America (US), you have access to one-day shipping and two-day shipping.</p> </li> </ul> <ul> <li> <p>In Australia, you have access to express shipping. Typically, devices shipped express are delivered in about a day.</p> </li> <li> <p>In the European Union (EU), you have access to express shipping. Typically, Snow devices shipped express are delivered in about a day. In addition, most countries in the EU have access to standard shipping, which typically takes less than a week, one way.</p> </li> <li> <p>In India, Snow devices are delivered in one to seven days.</p> </li> <li> <p>In the US, you have access to one-day shipping and two-day shipping.</p> </li> </ul>",
      ),
    ),
  ]),
  Notification: v.optional(
    v.intersect([
      NotificationSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Simple Notification Service (Amazon SNS) notification settings for this cluster.',
        ),
      ),
    ]),
  ),
  ForwardingAddressId: v.optional(
    v.intersect([
      AddressIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The forwarding address ID for a cluster. This field is not supported in most regions.',
        ),
      ),
    ]),
  ),
  TaxDocuments: v.optional(
    v.intersect([
      TaxDocumentsSchema,
      v.pipe(
        v.any(),
        v.description('The tax documents required in your Amazon Web Services Region.'),
      ),
    ]),
  ),
  RemoteManagement: v.optional(
    v.intersect([
      RemoteManagementSchema,
      v.pipe(
        v.any(),
        v.description(
          'Allows you to securely operate and manage Snow devices in a cluster remotely from outside of your internal network. When set to <code>INSTALLED_AUTOSTART</code>, remote management will automatically be available when the device arrives at your location. Otherwise, you need to use the Snowball Client to manage the device.',
        ),
      ),
    ]),
  ),
  InitialClusterSize: v.optional(
    v.intersect([
      InitialClusterSizeSchema,
      v.pipe(
        v.any(),
        v.description(
          'If provided, each job will be automatically created and associated with the new cluster. If not provided, will be treated as 0.',
        ),
      ),
    ]),
  ),
  ForceCreateJobs: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'Force to create cluster when user attempts to overprovision or underprovision a cluster. A cluster is overprovisioned or underprovisioned if the initial size of the cluster is more (overprovisioned) or less (underprovisioned) than what needed to meet capacity requirement specified with <code>OnDeviceServiceConfiguration</code>.',
        ),
      ),
    ]),
  ),
  LongTermPricingIds: v.optional(
    v.intersect([
      LongTermPricingIdListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Lists long-term pricing id that will be used to associate with jobs automatically created for the new cluster.',
        ),
      ),
    ]),
  ),
  SnowballCapacityPreference: v.optional(
    v.intersect([
      SnowballCapacitySchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>If your job is being created in one of the US regions, you have the option of specifying what size Snow device you\'d like for this job. In all other regions, Snowballs come with 80 TB in storage capacity.</p> <p>For more information, see "https://docs.aws.amazon.com/snowball/latest/snowcone-guide/snow-device-types.html" (Snow Family Devices and Capacity) in the <i>Snowcone User Guide</i> or "https://docs.aws.amazon.com/snowball/latest/developer-guide/snow-device-types.html" (Snow Family Devices and Capacity) in the <i>Snowcone User Guide</i>.</p>',
        ),
      ),
    ]),
  ),
})

export type CreateClusterRequest = v.InferOutput<typeof CreateClusterRequestSchema>

export const InvalidInputCombinationExceptionSchema = v.any()

export type InvalidInputCombinationException = v.InferOutput<
  typeof InvalidInputCombinationExceptionSchema
>

export const Ec2RequestFailedExceptionSchema = v.any()

export type Ec2RequestFailedException = v.InferOutput<typeof Ec2RequestFailedExceptionSchema>

export const CreateJobResultSchema = v.pipe(
  v.partial(
    v.object({
      JobId: v.intersect([
        JobIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The automatically generated ID for a job, for example <code>JID123e4567-e89b-12d3-a456-426655440000</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ examples: [{ JobId: 'JID123e4567-e89b-12d3-a456-426655440000' }] }),
)

export type CreateJobResult = v.InferOutput<typeof CreateJobResultSchema>

export const WirelessConnectionSchema = v.pipe(
  v.partial(
    v.object({
      IsWifiEnabled: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Enables the Wi-Fi adapter on an Snowcone device.')),
      ]),
    }),
  ),
  v.description('Configures the wireless connection on an Snowcone device.'),
)

export type WirelessConnection = v.InferOutput<typeof WirelessConnectionSchema>

export const SnowconeDeviceConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      WirelessConnection: v.intersect([
        WirelessConnectionSchema,
        v.pipe(
          v.any(),
          v.description('Configures the wireless connection for the Snowcone device.'),
        ),
      ]),
    }),
  ),
  v.description('Specifies the device configuration for an Snowcone job.'),
)

export type SnowconeDeviceConfiguration = v.InferOutput<typeof SnowconeDeviceConfigurationSchema>

export const DeviceConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      SnowconeDeviceConfiguration: v.intersect([
        SnowconeDeviceConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('Returns information about the device configuration for an Snowcone job.'),
        ),
      ]),
    }),
  ),
  v.description('The container for <code>SnowconeDeviceConfiguration</code>. '),
)

export type DeviceConfiguration = v.InferOutput<typeof DeviceConfigurationSchema>

export const CreateJobRequestSchema = v.partial(
  v.object({
    JobType: v.intersect([
      JobTypeSchema,
      v.pipe(v.any(), v.description("Defines the type of job that you're creating. ")),
    ]),
    Resources: v.intersect([
      JobResourceSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Defines the Amazon S3 buckets associated with this job.</p> <p>With <code>IMPORT</code> jobs, you specify the bucket or buckets that your transferred data will be imported into.</p> <p>With <code>EXPORT</code> jobs, you specify the bucket or buckets that your transferred data will be exported from. Optionally, you can also specify a <code>KeyRange</code> value. If you choose to export a range, you define the length of the range by providing either an inclusive <code>BeginMarker</code> value, an inclusive <code>EndMarker</code> value, or both. Ranges are UTF-8 binary sorted.</p>',
        ),
      ),
    ]),
    OnDeviceServiceConfiguration: v.intersect([
      OnDeviceServiceConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the service or services on the Snow Family device that your transferred data will be exported from or imported into. Amazon Web Services Snow Family supports Amazon S3 and NFS (Network File System) and the Amazon Web Services Storage Gateway service Tape Gateway type.',
        ),
      ),
    ]),
    Description: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Defines an optional description of this specific job, for example <code>Important Photos 2016-08-11</code>.',
        ),
      ),
    ]),
    AddressId: v.intersect([
      AddressIdSchema,
      v.pipe(
        v.any(),
        v.description('The ID for the address that you want the Snow device shipped to.'),
      ),
    ]),
    KmsKeyARN: v.intersect([
      KmsKeyARNSchema,
      v.pipe(
        v.any(),
        v.description(
          'The <code>KmsKeyARN</code> that you want to associate with this job. <code>KmsKeyARN</code>s are created using the <a href="https://docs.aws.amazon.com/kms/latest/APIReference/API_CreateKey.html">CreateKey</a> Key Management Service (KMS) API action.',
        ),
      ),
    ]),
    RoleARN: v.intersect([
      RoleARNSchema,
      v.pipe(
        v.any(),
        v.description(
          'The <code>RoleARN</code> that you want to associate with this job. <code>RoleArn</code>s are created using the <a href="https://docs.aws.amazon.com/IAM/latest/APIReference/API_CreateRole.html">CreateRole</a> Identity and Access Management (IAM) API action.',
        ),
      ),
    ]),
    SnowballCapacityPreference: v.intersect([
      SnowballCapacitySchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>If your job is being created in one of the US regions, you have the option of specifying what size Snow device you\'d like for this job. In all other regions, Snowballs come with 80 TB in storage capacity.</p> <p>For more information, see "https://docs.aws.amazon.com/snowball/latest/snowcone-guide/snow-device-types.html" (Snow Family Devices and Capacity) in the <i>Snowcone User Guide</i> or "https://docs.aws.amazon.com/snowball/latest/developer-guide/snow-device-types.html" (Snow Family Devices and Capacity) in the <i>Snowcone User Guide</i>.</p>',
        ),
      ),
    ]),
    ShippingOption: v.intersect([
      ShippingOptionSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The shipping speed for this job. This speed doesn't dictate how soon you'll get the Snow device, rather it represents how quickly the Snow device moves to its destination while in transit. Regional shipping speeds are as follows:</p> <ul> <li> <p>In Australia, you have access to express shipping. Typically, Snow devices shipped express are delivered in about a day.</p> </li> <li> <p>In the European Union (EU), you have access to express shipping. Typically, Snow devices shipped express are delivered in about a day. In addition, most countries in the EU have access to standard shipping, which typically takes less than a week, one way.</p> </li> <li> <p>In India, Snow devices are delivered in one to seven days.</p> </li> <li> <p>In the US, you have access to one-day shipping and two-day shipping.</p> </li> </ul>",
        ),
      ),
    ]),
    Notification: v.intersect([
      NotificationSchema,
      v.pipe(
        v.any(),
        v.description(
          'Defines the Amazon Simple Notification Service (Amazon SNS) notification settings for this job.',
        ),
      ),
    ]),
    ClusterId: v.intersect([
      ClusterIdSchema,
      v.pipe(
        v.any(),
        v.description(
          "The ID of a cluster. If you're creating a job for a node in a cluster, you need to provide only this <code>clusterId</code> value. The other job attributes are inherited from the cluster.",
        ),
      ),
    ]),
    SnowballType: v.intersect([
      SnowballTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The type of Snow Family devices to use for this job. </p> <note> <p>For cluster jobs, Amazon Web Services Snow Family currently supports only the <code>EDGE</code> device type.</p> </note> <p>The type of Amazon Web Services Snow device to use for this job. Currently, the only supported device type for cluster jobs is <code>EDGE</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/snowball/latest/developer-guide/device-differences.html">Snowball Edge Device Options</a> in the Snowball Edge Developer Guide.</p> <p>For more information, see "https://docs.aws.amazon.com/snowball/latest/snowcone-guide/snow-device-types.html" (Snow Family Devices and Capacity) in the <i>Snowcone User Guide</i> or "https://docs.aws.amazon.com/snowball/latest/developer-guide/snow-device-types.html" (Snow Family Devices and Capacity) in the <i>Snowcone User Guide</i>.</p>',
        ),
      ),
    ]),
    ForwardingAddressId: v.intersect([
      AddressIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The forwarding address ID for a job. This field is not supported in most Regions.',
        ),
      ),
    ]),
    TaxDocuments: v.intersect([
      TaxDocumentsSchema,
      v.pipe(
        v.any(),
        v.description('The tax documents required in your Amazon Web Services Region.'),
      ),
    ]),
    DeviceConfiguration: v.intersect([
      DeviceConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Defines the device configuration for an Snowcone job.</p> <p>For more information, see "https://docs.aws.amazon.com/snowball/latest/snowcone-guide/snow-device-types.html" (Snow Family Devices and Capacity) in the <i>Snowcone User Guide</i> or "https://docs.aws.amazon.com/snowball/latest/developer-guide/snow-device-types.html" (Snow Family Devices and Capacity) in the <i>Snowcone User Guide</i>.</p>',
        ),
      ),
    ]),
    RemoteManagement: v.intersect([
      RemoteManagementSchema,
      v.pipe(
        v.any(),
        v.description(
          'Allows you to securely operate and manage Snowcone devices remotely from outside of your internal network. When set to <code>INSTALLED_AUTOSTART</code>, remote management will automatically be available when the device arrives at your location. Otherwise, you need to use the Snowball Client to manage the device.',
        ),
      ),
    ]),
    LongTermPricingId: v.intersect([
      LongTermPricingIdSchema,
      v.pipe(v.any(), v.description('The ID of the long-term pricing type for the device.')),
    ]),
  }),
)

export type CreateJobRequest = v.InferOutput<typeof CreateJobRequestSchema>

export const ClusterLimitExceededExceptionSchema = v.any()

export type ClusterLimitExceededException = v.InferOutput<
  typeof ClusterLimitExceededExceptionSchema
>

export const CreateLongTermPricingResultSchema = v.partial(
  v.object({
    LongTermPricingId: v.intersect([
      LongTermPricingIdSchema,
      v.pipe(v.any(), v.description('The ID of the long-term pricing type for the device.')),
    ]),
  }),
)

export type CreateLongTermPricingResult = v.InferOutput<typeof CreateLongTermPricingResultSchema>

export const LongTermPricingTypeSchema = v.picklist(['OneYear', 'ThreeYear', 'OneMonth'])

export type LongTermPricingType = v.InferOutput<typeof LongTermPricingTypeSchema>

export const JavaBooleanSchema = v.boolean()

export type JavaBoolean = v.InferOutput<typeof JavaBooleanSchema>

export const CreateLongTermPricingRequestSchema = v.object({
  LongTermPricingType: v.intersect([
    LongTermPricingTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        'The type of long-term pricing option you want for the device, either 1-year or 3-year long-term pricing.',
      ),
    ),
  ]),
  IsLongTermPricingAutoRenew: v.optional(
    v.intersect([
      JavaBooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies whether the current long-term pricing type for the device should be renewed.',
        ),
      ),
    ]),
  ),
  SnowballType: v.optional(
    v.intersect([
      SnowballTypeSchema,
      v.pipe(
        v.any(),
        v.description('The type of Snow Family devices to use for the long-term pricing job.'),
      ),
    ]),
  ),
})

export type CreateLongTermPricingRequest = v.InferOutput<typeof CreateLongTermPricingRequestSchema>

export const ShippingLabelStatusSchema = v.picklist([
  'InProgress',
  'TimedOut',
  'Succeeded',
  'Failed',
])

export type ShippingLabelStatus = v.InferOutput<typeof ShippingLabelStatusSchema>

export const CreateReturnShippingLabelResultSchema = v.partial(
  v.object({
    Status: v.intersect([
      ShippingLabelStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          'The status information of the task on a Snow device that is being returned to Amazon Web Services.',
        ),
      ),
    ]),
  }),
)

export type CreateReturnShippingLabelResult = v.InferOutput<
  typeof CreateReturnShippingLabelResultSchema
>

export const CreateReturnShippingLabelRequestSchema = v.object({
  JobId: v.intersect([
    JobIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ID for a job that you want to create the return shipping label for; for example, <code>JID123e4567-e89b-12d3-a456-426655440000</code>.',
      ),
    ),
  ]),
  ShippingOption: v.optional(
    v.intersect([
      ShippingOptionSchema,
      v.pipe(
        v.any(),
        v.description(
          "The shipping speed for a particular job. This speed doesn't dictate how soon the device is returned to Amazon Web Services. This speed represents how quickly it moves to its destination while in transit. Regional shipping speeds are as follows:",
        ),
      ),
    ]),
  ),
})

export type CreateReturnShippingLabelRequest = v.InferOutput<
  typeof CreateReturnShippingLabelRequestSchema
>

export const ConflictExceptionSchema = v.any()

export type ConflictException = v.InferOutput<typeof ConflictExceptionSchema>

export const ReturnShippingLabelAlreadyExistsExceptionSchema = v.any()

export type ReturnShippingLabelAlreadyExistsException = v.InferOutput<
  typeof ReturnShippingLabelAlreadyExistsExceptionSchema
>

export const DescribeAddressResultSchema = v.pipe(
  v.partial(
    v.object({
      Address: v.intersect([
        AddressSchema,
        v.pipe(
          v.any(),
          v.description(
            'The address that you want the Snow device(s) associated with a specific job to be shipped to.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({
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
  }),
)

export type DescribeAddressResult = v.InferOutput<typeof DescribeAddressResultSchema>

export const DescribeAddressRequestSchema = v.object({
  AddressId: v.intersect([
    AddressIdSchema,
    v.pipe(v.any(), v.description('The automatically generated ID for a specific address.')),
  ]),
})

export type DescribeAddressRequest = v.InferOutput<typeof DescribeAddressRequestSchema>

export const AddressListSchema = v.array(AddressSchema)

export type AddressList = v.InferOutput<typeof AddressListSchema>

export const DescribeAddressesResultSchema = v.pipe(
  v.partial(
    v.object({
      Addresses: v.intersect([
        AddressListSchema,
        v.pipe(
          v.any(),
          v.description('The Snow device shipping addresses that were created for this account.'),
        ),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'HTTP requests are stateless. If you use the automatically generated <code>NextToken</code> value in your next <code>DescribeAddresses</code> call, your list of returned addresses will start from this point in the array.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({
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
  }),
)

export type DescribeAddressesResult = v.InferOutput<typeof DescribeAddressesResultSchema>

export const ListLimitSchema = v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100))

export type ListLimit = v.InferOutput<typeof ListLimitSchema>

export const DescribeAddressesRequestSchema = v.partial(
  v.object({
    MaxResults: v.intersect([
      ListLimitSchema,
      v.pipe(v.any(), v.description('The number of <code>ADDRESS</code> objects to return.')),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'HTTP requests are stateless. To identify what object comes "next" in the list of <code>ADDRESS</code> objects, you have the option of specifying a value for <code>NextToken</code> as the starting point for your list of returned addresses.',
        ),
      ),
    ]),
  }),
)

export type DescribeAddressesRequest = v.InferOutput<typeof DescribeAddressesRequestSchema>

export const InvalidNextTokenExceptionSchema = v.any()

export type InvalidNextTokenException = v.InferOutput<typeof InvalidNextTokenExceptionSchema>

export const ClusterStateSchema = v.picklist([
  'AwaitingQuorum',
  'Pending',
  'InUse',
  'Complete',
  'Cancelled',
])

export type ClusterState = v.InferOutput<typeof ClusterStateSchema>

export const ClusterMetadataSchema = v.pipe(
  v.partial(
    v.object({
      ClusterId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The automatically generated ID for a cluster.')),
      ]),
      Description: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The optional description of the cluster.')),
      ]),
      KmsKeyARN: v.intersect([
        KmsKeyARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>KmsKeyARN</code> Amazon Resource Name (ARN) associated with this cluster. This ARN was created using the <a href="https://docs.aws.amazon.com/kms/latest/APIReference/API_CreateKey.html">CreateKey</a> API action in Key Management Service (KMS.',
          ),
        ),
      ]),
      RoleARN: v.intersect([
        RoleARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'The role ARN associated with this cluster. This ARN was created using the <a href="https://docs.aws.amazon.com/IAM/latest/APIReference/API_CreateRole.html">CreateRole</a> API action in Identity and Access Management (IAM).',
          ),
        ),
      ]),
      ClusterState: v.intersect([
        ClusterStateSchema,
        v.pipe(v.any(), v.description('The current status of the cluster.')),
      ]),
      JobType: v.intersect([
        JobTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of job for this cluster. Currently, the only job type supported for clusters is <code>LOCAL_USE</code>.',
          ),
        ),
      ]),
      SnowballType: v.intersect([
        SnowballTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The type of Snowcone device to use for this cluster. </p> <note> <p>For cluster jobs, Amazon Web Services Snow Family currently supports only the <code>EDGE</code> device type.</p> </note>',
          ),
        ),
      ]),
      CreationDate: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The creation date for this cluster.')),
      ]),
      Resources: v.intersect([
        JobResourceSchema,
        v.pipe(
          v.any(),
          v.description(
            'The arrays of <a>JobResource</a> objects that can include updated <a>S3Resource</a> objects or <a>LambdaResource</a> objects.',
          ),
        ),
      ]),
      AddressId: v.intersect([
        AddressIdSchema,
        v.pipe(v.any(), v.description('The automatically generated ID for a specific address.')),
      ]),
      ShippingOption: v.intersect([
        ShippingOptionSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The shipping speed for each node in this cluster. This speed doesn't dictate how soon you'll get each device, rather it represents how quickly each device moves to its destination while in transit. Regional shipping speeds are as follows:</p> <ul> <li> <p>In Australia, you have access to express shipping. Typically, devices shipped express are delivered in about a day.</p> </li> <li> <p>In the European Union (EU), you have access to express shipping. Typically, Snow devices shipped express are delivered in about a day. In addition, most countries in the EU have access to standard shipping, which typically takes less than a week, one way.</p> </li> <li> <p>In India, Snow devices are delivered in one to seven days.</p> </li> <li> <p>In the US, you have access to one-day shipping and two-day shipping.</p> </li> </ul>",
          ),
        ),
      ]),
      Notification: v.intersect([
        NotificationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Simple Notification Service (Amazon SNS) notification settings for this cluster.',
          ),
        ),
      ]),
      ForwardingAddressId: v.intersect([
        AddressIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the address that you want a cluster shipped to, after it will be shipped to its primary address. This field is not supported in most regions.',
          ),
        ),
      ]),
      TaxDocuments: v.intersect([
        TaxDocumentsSchema,
        v.pipe(
          v.any(),
          v.description('The tax documents required in your Amazon Web Services Region.'),
        ),
      ]),
      OnDeviceServiceConfiguration: v.intersect([
        OnDeviceServiceConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Represents metadata and configuration settings for services on an Amazon Web Services Snow Family device.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains metadata about a specific cluster.'),
)

export type ClusterMetadata = v.InferOutput<typeof ClusterMetadataSchema>

export const DescribeClusterResultSchema = v.pipe(
  v.partial(
    v.object({
      ClusterMetadata: v.intersect([
        ClusterMetadataSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information about a specific cluster, including shipping information, cluster status, and other important metadata.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({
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
  }),
)

export type DescribeClusterResult = v.InferOutput<typeof DescribeClusterResultSchema>

export const DescribeClusterRequestSchema = v.object({
  ClusterId: v.intersect([
    ClusterIdSchema,
    v.pipe(v.any(), v.description('The automatically generated ID for a cluster.')),
  ]),
})

export type DescribeClusterRequest = v.InferOutput<typeof DescribeClusterRequestSchema>

export const ShipmentSchema = v.pipe(
  v.partial(
    v.object({
      Status: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Status information for a shipment.')),
      ]),
      TrackingNumber: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The tracking number for this job. Using this tracking number with your region's carrier's website, you can track a Snow device as the carrier transports it.</p> <p>For India, the carrier is Amazon Logistics. For all other regions, UPS is the carrier.</p>",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The <code>Status</code> and <code>TrackingNumber</code> information for an inbound or outbound shipment.',
  ),
)

export type Shipment = v.InferOutput<typeof ShipmentSchema>

export const ShippingDetailsSchema = v.pipe(
  v.partial(
    v.object({
      ShippingOption: v.intersect([
        ShippingOptionSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The shipping speed for a particular job. This speed doesn't dictate how soon you'll get the Snow device from the job's creation date. This speed represents how quickly it moves to its destination while in transit. Regional shipping speeds are as follows:</p> <ul> <li> <p>In Australia, you have access to express shipping. Typically, Snow devices shipped express are delivered in about a day.</p> </li> <li> <p>In the European Union (EU), you have access to express shipping. Typically, Snow devices shipped express are delivered in about a day. In addition, most countries in the EU have access to standard shipping, which typically takes less than a week, one way.</p> </li> <li> <p>In India, Snow devices are delivered in one to seven days.</p> </li> <li> <p>In the United States of America (US), you have access to one-day shipping and two-day shipping.</p> </li> </ul>",
          ),
        ),
      ]),
      InboundShipment: v.intersect([
        ShipmentSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>Status</code> and <code>TrackingNumber</code> values for a Snow device being returned to Amazon Web Services for a particular job.',
          ),
        ),
      ]),
      OutboundShipment: v.intersect([
        ShipmentSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>Status</code> and <code>TrackingNumber</code> values for a Snow device being delivered to the address that you specified for a particular job.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "A job's shipping information, including inbound and outbound tracking numbers and shipping speed options.",
  ),
)

export type ShippingDetails = v.InferOutput<typeof ShippingDetailsSchema>

export const LongSchema = v.pipe(v.number(), v.integer())

export type Long = v.InferOutput<typeof LongSchema>

export const DataTransferSchema = v.pipe(
  v.partial(
    v.object({
      BytesTransferred: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description('The number of bytes transferred between a Snow device and Amazon S3.'),
        ),
      ]),
      ObjectsTransferred: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description('The number of objects transferred between a Snow device and Amazon S3.'),
        ),
      ]),
      TotalBytes: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            'The total bytes of data for a transfer between a Snow device and Amazon S3. This value is set to 0 (zero) until all the keys that will be transferred have been listed.',
          ),
        ),
      ]),
      TotalObjects: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            'The total number of objects for a transfer between a Snow device and Amazon S3. This value is set to 0 (zero) until all the keys that will be transferred have been listed.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "Defines the real-time status of a Snow device's data transfer while the device is at Amazon Web Services. This data is only available while a job has a <code>JobState</code> value of <code>InProgress</code>, for both import and export jobs.",
  ),
)

export type DataTransfer = v.InferOutput<typeof DataTransferSchema>

export const JobLogsSchema = v.pipe(
  v.partial(
    v.object({
      JobCompletionReportURI: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A link to an Amazon S3 presigned URL where the job completion report is located.',
          ),
        ),
      ]),
      JobSuccessLogURI: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A link to an Amazon S3 presigned URL where the job success log is located.',
          ),
        ),
      ]),
      JobFailureLogURI: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A link to an Amazon S3 presigned URL where the job failure log is located.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "<p>Contains job logs. Whenever a Snow device is used to import data into or export data out of Amazon S3, you'll have the option of downloading a PDF job report. Job logs are returned as a part of the response syntax of the <code>DescribeJob</code> action in the <code>JobMetadata</code> data type. The job logs can be accessed for up to 60 minutes after this request has been made. To access any of the job logs after 60 minutes have passed, you'll have to make another call to the <code>DescribeJob</code> action.</p> <p>For import jobs, the PDF job report becomes available at the end of the import process. For export jobs, your job report typically becomes available while the Snow device for your job part is being delivered to you.</p> <p>The job report provides you insight into the state of your Amazon S3 data transfer. The report includes details about your job or job part for your records.</p> <p>For deeper visibility into the status of your transferred objects, you can look at the two associated logs: a success log and a failure log. The logs are saved in comma-separated value (CSV) format, and the name of each log includes the ID of the job or job part that the log describes.</p>",
  ),
)

export type JobLogs = v.InferOutput<typeof JobLogsSchema>

export const JobMetadataSchema = v.pipe(
  v.partial(
    v.object({
      JobId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The automatically generated ID for a job, for example <code>JID123e4567-e89b-12d3-a456-426655440000</code>.',
          ),
        ),
      ]),
      JobState: v.intersect([
        JobStateSchema,
        v.pipe(v.any(), v.description('The current status of the jobs.')),
      ]),
      JobType: v.intersect([JobTypeSchema, v.pipe(v.any(), v.description('The type of job.'))]),
      SnowballType: v.intersect([
        SnowballTypeSchema,
        v.pipe(v.any(), v.description('The type of device used with this job.')),
      ]),
      CreationDate: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The creation date for this job.')),
      ]),
      Resources: v.intersect([
        JobResourceSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of <code>S3Resource</code> objects. Each <code>S3Resource</code> object represents an Amazon S3 bucket that your transferred data will be exported from or imported into.',
          ),
        ),
      ]),
      Description: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The description of the job, provided at job creation.')),
      ]),
      KmsKeyARN: v.intersect([
        KmsKeyARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) for the Key Management Service (KMS) key associated with this job. This ARN was created using the <a href="https://docs.aws.amazon.com/kms/latest/APIReference/API_CreateKey.html">CreateKey</a> API action in KMS.',
          ),
        ),
      ]),
      RoleARN: v.intersect([
        RoleARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'The role ARN associated with this job. This ARN was created using the <a href="https://docs.aws.amazon.com/IAM/latest/APIReference/API_CreateRole.html">CreateRole</a> API action in Identity and Access Management.',
          ),
        ),
      ]),
      AddressId: v.intersect([
        AddressIdSchema,
        v.pipe(
          v.any(),
          v.description('The ID for the address that you want the Snow device shipped to.'),
        ),
      ]),
      ShippingDetails: v.intersect([
        ShippingDetailsSchema,
        v.pipe(
          v.any(),
          v.description(
            "A job's shipping information, including inbound and outbound tracking numbers and shipping speed options.",
          ),
        ),
      ]),
      SnowballCapacityPreference: v.intersect([
        SnowballCapacitySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Snow device capacity preference for this job, specified at job creation. In US regions, you can choose between 50 TB and 80 TB Snowballs. All other regions use 80 TB capacity Snowballs.</p> <p>For more information, see "https://docs.aws.amazon.com/snowball/latest/snowcone-guide/snow-device-types.html" (Snow Family Devices and Capacity) in the <i>Snowcone User Guide</i> or "https://docs.aws.amazon.com/snowball/latest/developer-guide/snow-device-types.html" (Snow Family Devices and Capacity) in the <i>Snowcone User Guide</i>.</p>',
          ),
        ),
      ]),
      Notification: v.intersect([
        NotificationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Simple Notification Service (Amazon SNS) notification settings associated with a specific job. The <code>Notification</code> object is returned as a part of the response syntax of the <code>DescribeJob</code> action in the <code>JobMetadata</code> data type.',
          ),
        ),
      ]),
      DataTransferProgress: v.intersect([
        DataTransferSchema,
        v.pipe(
          v.any(),
          v.description(
            "A value that defines the real-time status of a Snow device's data transfer while the device is at Amazon Web Services. This data is only available while a job has a <code>JobState</code> value of <code>InProgress</code>, for both import and export jobs.",
          ),
        ),
      ]),
      JobLogInfo: v.intersect([
        JobLogsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Links to Amazon S3 presigned URLs for the job report and logs. For import jobs, the PDF job report becomes available at the end of the import process. For export jobs, your job report typically becomes available while the Snow device for your job part is being delivered to you.',
          ),
        ),
      ]),
      ClusterId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The 39-character ID for the cluster, for example <code>CID123e4567-e89b-12d3-a456-426655440000</code>.',
          ),
        ),
      ]),
      ForwardingAddressId: v.intersect([
        AddressIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the address that you want a job shipped to, after it will be shipped to its primary address. This field is not supported in most regions.',
          ),
        ),
      ]),
      TaxDocuments: v.intersect([
        TaxDocumentsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The metadata associated with the tax documents required in your Amazon Web Services Region.',
          ),
        ),
      ]),
      DeviceConfiguration: DeviceConfigurationSchema,
      RemoteManagement: v.intersect([
        RemoteManagementSchema,
        v.pipe(
          v.any(),
          v.description(
            'Allows you to securely operate and manage Snowcone devices remotely from outside of your internal network. When set to <code>INSTALLED_AUTOSTART</code>, remote management will automatically be available when the device arrives at your location. Otherwise, you need to use the Snowball Client to manage the device.',
          ),
        ),
      ]),
      LongTermPricingId: v.intersect([
        LongTermPricingIdSchema,
        v.pipe(v.any(), v.description('The ID of the long-term pricing type for the device.')),
      ]),
      OnDeviceServiceConfiguration: v.intersect([
        OnDeviceServiceConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Represents metadata and configuration settings for services on an Amazon Web Services Snow Family device.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Contains information about a specific job including shipping information, job status, and other important metadata. This information is returned as a part of the response syntax of the <code>DescribeJob</code> action.',
  ),
)

export type JobMetadata = v.InferOutput<typeof JobMetadataSchema>

export const JobMetadataListSchema = v.array(JobMetadataSchema)

export type JobMetadataList = v.InferOutput<typeof JobMetadataListSchema>

export const DescribeJobResultSchema = v.pipe(
  v.partial(
    v.object({
      JobMetadata: v.intersect([
        JobMetadataSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information about a specific job, including shipping information, job status, and other important metadata.',
          ),
        ),
      ]),
      SubJobMetadata: v.intersect([
        JobMetadataListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information about a specific job part (in the case of an export job), including shipping information, job status, and other important metadata.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({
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
  }),
)

export type DescribeJobResult = v.InferOutput<typeof DescribeJobResultSchema>

export const DescribeJobRequestSchema = v.object({
  JobId: v.intersect([
    JobIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The automatically generated ID for a job, for example <code>JID123e4567-e89b-12d3-a456-426655440000</code>.',
      ),
    ),
  ]),
})

export type DescribeJobRequest = v.InferOutput<typeof DescribeJobRequestSchema>

export const DescribeReturnShippingLabelResultSchema = v.partial(
  v.object({
    Status: v.intersect([
      ShippingLabelStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          'The status information of the task on a Snow device that is being returned to Amazon Web Services.',
        ),
      ),
    ]),
    ExpirationDate: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The expiration date of the current return shipping label.')),
    ]),
    ReturnShippingLabelURI: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The pre-signed Amazon S3 URI used to download the return shipping label.'),
      ),
    ]),
  }),
)

export type DescribeReturnShippingLabelResult = v.InferOutput<
  typeof DescribeReturnShippingLabelResultSchema
>

export const DescribeReturnShippingLabelRequestSchema = v.object({
  JobId: v.intersect([
    JobIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The automatically generated ID for a job, for example <code>JID123e4567-e89b-12d3-a456-426655440000</code>.',
      ),
    ),
  ]),
})

export type DescribeReturnShippingLabelRequest = v.InferOutput<
  typeof DescribeReturnShippingLabelRequestSchema
>

export const GetJobManifestResultSchema = v.pipe(
  v.partial(
    v.object({
      ManifestURI: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon S3 presigned URL for the manifest file associated with the specified <code>JobId</code> value.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({
    examples: [
      {
        ManifestURI:
          'https://awsie-frosty-manifests-prod.s3.amazonaws.com/JID123e4567-e89b-12d3-a456-426655440000_manifest.bin?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Date=20161224T005115Z&X-Amz-SignedHeaders=...',
      },
    ],
  }),
)

export type GetJobManifestResult = v.InferOutput<typeof GetJobManifestResultSchema>

export const GetJobManifestRequestSchema = v.object({
  JobId: v.intersect([
    JobIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ID for a job that you want to get the manifest file for, for example <code>JID123e4567-e89b-12d3-a456-426655440000</code>.',
      ),
    ),
  ]),
})

export type GetJobManifestRequest = v.InferOutput<typeof GetJobManifestRequestSchema>

export const GetJobUnlockCodeResultSchema = v.pipe(
  v.partial(
    v.object({
      UnlockCode: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>UnlockCode</code> value for the specified job. The <code>UnlockCode</code> value can be accessed for up to 360 days after the job has been created.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ examples: [{ UnlockCode: '12345-abcde-56789-fghij-01234' }] }),
)

export type GetJobUnlockCodeResult = v.InferOutput<typeof GetJobUnlockCodeResultSchema>

export const GetJobUnlockCodeRequestSchema = v.object({
  JobId: v.intersect([
    JobIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ID for the job that you want to get the <code>UnlockCode</code> value for, for example <code>JID123e4567-e89b-12d3-a456-426655440000</code>.',
      ),
    ),
  ]),
})

export type GetJobUnlockCodeRequest = v.InferOutput<typeof GetJobUnlockCodeRequestSchema>

export const IntegerSchema = v.pipe(v.number(), v.integer())

export type Integer = v.InferOutput<typeof IntegerSchema>

export const GetSnowballUsageResultSchema = v.pipe(
  v.partial(
    v.object({
      SnowballLimit: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The service limit for number of Snow devices this account can have at once. The default service limit is 1 (one).',
          ),
        ),
      ]),
      SnowballsInUse: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description('The number of Snow devices that this account is currently using.'),
        ),
      ]),
    }),
  ),
  v.metadata({ examples: [{ SnowballLimit: 1, SnowballsInUse: 0 }] }),
)

export type GetSnowballUsageResult = v.InferOutput<typeof GetSnowballUsageResultSchema>

export const GetSnowballUsageRequestSchema = v.partial(v.object({}))

export type GetSnowballUsageRequest = v.InferOutput<typeof GetSnowballUsageRequestSchema>

export const GetSoftwareUpdatesResultSchema = v.partial(
  v.object({
    UpdatesURI: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "The Amazon S3 presigned URL for the update file associated with the specified <code>JobId</code> value. The software update will be available for 2 days after this request is made. To access an update after the 2 days have passed, you'll have to make another call to <code>GetSoftwareUpdates</code>.",
        ),
      ),
    ]),
  }),
)

export type GetSoftwareUpdatesResult = v.InferOutput<typeof GetSoftwareUpdatesResultSchema>

export const GetSoftwareUpdatesRequestSchema = v.object({
  JobId: v.intersect([
    JobIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ID for a job that you want to get the software update file for, for example <code>JID123e4567-e89b-12d3-a456-426655440000</code>.',
      ),
    ),
  ]),
})

export type GetSoftwareUpdatesRequest = v.InferOutput<typeof GetSoftwareUpdatesRequestSchema>

export const ListClusterJobsResultSchema = v.pipe(
  v.partial(
    v.object({
      JobListEntries: v.intersect([
        JobListEntryListSchema,
        v.pipe(
          v.any(),
          v.description(
            "Each <code>JobListEntry</code> object contains a job's state, a job's ID, and a value that indicates whether the job is a job part, in the case of export jobs. ",
          ),
        ),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'HTTP requests are stateless. If you use the automatically generated <code>NextToken</code> value in your next <code>ListClusterJobsResult</code> call, your list of returned jobs will start from this point in the array.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({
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
  }),
)

export type ListClusterJobsResult = v.InferOutput<typeof ListClusterJobsResultSchema>

export const ListClusterJobsRequestSchema = v.object({
  ClusterId: v.intersect([
    ClusterIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The 39-character ID for the cluster that you want to list, for example <code>CID123e4567-e89b-12d3-a456-426655440000</code>.',
      ),
    ),
  ]),
  MaxResults: v.optional(
    v.intersect([
      ListLimitSchema,
      v.pipe(v.any(), v.description('The number of <code>JobListEntry</code> objects to return.')),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'HTTP requests are stateless. To identify what object comes "next" in the list of <code>JobListEntry</code> objects, you have the option of specifying <code>NextToken</code> as the starting point for your returned list.',
        ),
      ),
    ]),
  ),
})

export type ListClusterJobsRequest = v.InferOutput<typeof ListClusterJobsRequestSchema>

export const ClusterListEntrySchema = v.pipe(
  v.partial(
    v.object({
      ClusterId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The 39-character ID for the cluster that you want to list, for example <code>CID123e4567-e89b-12d3-a456-426655440000</code>.',
          ),
        ),
      ]),
      ClusterState: v.intersect([
        ClusterStateSchema,
        v.pipe(
          v.any(),
          v.description(
            'The current state of this cluster. For information about the state of a specific node, see <a>JobListEntry$JobState</a>.',
          ),
        ),
      ]),
      CreationDate: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The creation date for this cluster.')),
      ]),
      Description: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Defines an optional description of the cluster, for example <code>Environmental Data Cluster-01</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description("Contains a cluster's state, a cluster's ID, and other important information."),
)

export type ClusterListEntry = v.InferOutput<typeof ClusterListEntrySchema>

export const ClusterListEntryListSchema = v.array(ClusterListEntrySchema)

export type ClusterListEntryList = v.InferOutput<typeof ClusterListEntryListSchema>

export const ListClustersResultSchema = v.pipe(
  v.partial(
    v.object({
      ClusterListEntries: v.intersect([
        ClusterListEntryListSchema,
        v.pipe(
          v.any(),
          v.description(
            "Each <code>ClusterListEntry</code> object contains a cluster's state, a cluster's ID, and other important status information.",
          ),
        ),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'HTTP requests are stateless. If you use the automatically generated <code>NextToken</code> value in your next <code>ClusterListEntry</code> call, your list of returned clusters will start from this point in the array.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({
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
  }),
)

export type ListClustersResult = v.InferOutput<typeof ListClustersResultSchema>

export const ListClustersRequestSchema = v.partial(
  v.object({
    MaxResults: v.intersect([
      ListLimitSchema,
      v.pipe(
        v.any(),
        v.description('The number of <code>ClusterListEntry</code> objects to return.'),
      ),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'HTTP requests are stateless. To identify what object comes "next" in the list of <code>ClusterListEntry</code> objects, you have the option of specifying <code>NextToken</code> as the starting point for your returned list.',
        ),
      ),
    ]),
  }),
)

export type ListClustersRequest = v.InferOutput<typeof ListClustersRequestSchema>

export const CompatibleImageSchema = v.pipe(
  v.partial(
    v.object({
      AmiId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The unique identifier for an individual Snow device AMI.')),
      ]),
      Name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The optional name of a compatible image.')),
      ]),
    }),
  ),
  v.description(
    "A JSON-formatted object that describes a compatible Amazon Machine Image (AMI), including the ID and name for a Snow device AMI. This AMI is compatible with the device's physical hardware requirements, and it should be able to be run in an SBE1 instance on the device.",
  ),
)

export type CompatibleImage = v.InferOutput<typeof CompatibleImageSchema>

export const CompatibleImageListSchema = v.array(CompatibleImageSchema)

export type CompatibleImageList = v.InferOutput<typeof CompatibleImageListSchema>

export const ListCompatibleImagesResultSchema = v.partial(
  v.object({
    CompatibleImages: v.intersect([
      CompatibleImageListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A JSON-formatted object that describes a compatible AMI, including the ID and name for a Snow device AMI.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Because HTTP requests are stateless, this is the starting point for your next list of returned images.',
        ),
      ),
    ]),
  }),
)

export type ListCompatibleImagesResult = v.InferOutput<typeof ListCompatibleImagesResultSchema>

export const ListCompatibleImagesRequestSchema = v.partial(
  v.object({
    MaxResults: v.intersect([
      ListLimitSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of results for the list of compatible images. Currently, a Snowball Edge device can store 10 AMIs.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'HTTP requests are stateless. To identify what object comes "next" in the list of compatible images, you can specify a value for <code>NextToken</code> as the starting point for your list of returned images.',
        ),
      ),
    ]),
  }),
)

export type ListCompatibleImagesRequest = v.InferOutput<typeof ListCompatibleImagesRequestSchema>

export const ListJobsResultSchema = v.pipe(
  v.partial(
    v.object({
      JobListEntries: v.intersect([
        JobListEntryListSchema,
        v.pipe(
          v.any(),
          v.description(
            "Each <code>JobListEntry</code> object contains a job's state, a job's ID, and a value that indicates whether the job is a job part, in the case of export jobs. ",
          ),
        ),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'HTTP requests are stateless. If you use this automatically generated <code>NextToken</code> value in your next <code>ListJobs</code> call, your returned <code>JobListEntry</code> objects will start from this point in the array.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({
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
  }),
)

export type ListJobsResult = v.InferOutput<typeof ListJobsResultSchema>

export const ListJobsRequestSchema = v.partial(
  v.object({
    MaxResults: v.intersect([
      ListLimitSchema,
      v.pipe(v.any(), v.description('The number of <code>JobListEntry</code> objects to return.')),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'HTTP requests are stateless. To identify what object comes "next" in the list of <code>JobListEntry</code> objects, you have the option of specifying <code>NextToken</code> as the starting point for your returned list.',
        ),
      ),
    ]),
  }),
)

export type ListJobsRequest = v.InferOutput<typeof ListJobsRequestSchema>

export const LongTermPricingAssociatedJobIdListSchema = v.array(JobIdSchema)

export type LongTermPricingAssociatedJobIdList = v.InferOutput<
  typeof LongTermPricingAssociatedJobIdListSchema
>

export const LongTermPricingListEntrySchema = v.pipe(
  v.partial(
    v.object({
      LongTermPricingId: v.intersect([
        LongTermPricingIdSchema,
        v.pipe(v.any(), v.description('The ID of the long-term pricing type for the device.')),
      ]),
      LongTermPricingEndDate: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The end date the long-term pricing contract.')),
      ]),
      LongTermPricingStartDate: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The start date of the long-term pricing contract.')),
      ]),
      LongTermPricingType: v.intersect([
        LongTermPricingTypeSchema,
        v.pipe(
          v.any(),
          v.description('The type of long-term pricing that was selected for the device.'),
        ),
      ]),
      CurrentActiveJob: v.intersect([
        JobIdSchema,
        v.pipe(
          v.any(),
          v.description('The current active jobs on the device the long-term pricing type.'),
        ),
      ]),
      ReplacementJob: v.intersect([
        JobIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'A new device that replaces a device that is ordered with long-term pricing.',
          ),
        ),
      ]),
      IsLongTermPricingAutoRenew: v.intersect([
        JavaBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'If set to <code>true</code>, specifies that the current long-term pricing type for the device should be automatically renewed before the long-term pricing contract expires.',
          ),
        ),
      ]),
      LongTermPricingStatus: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The status of the long-term pricing type.')),
      ]),
      SnowballType: v.intersect([
        SnowballTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of Snow Family devices associated with this long-term pricing job.',
          ),
        ),
      ]),
      JobIds: v.intersect([
        LongTermPricingAssociatedJobIdListSchema,
        v.pipe(
          v.any(),
          v.description('The IDs of the jobs that are associated with a long-term pricing type.'),
        ),
      ]),
    }),
  ),
  v.description(
    'Each <code>LongTermPricingListEntry</code> object contains information about a long-term pricing type.',
  ),
)

export type LongTermPricingListEntry = v.InferOutput<typeof LongTermPricingListEntrySchema>

export const LongTermPricingEntryListSchema = v.array(LongTermPricingListEntrySchema)

export type LongTermPricingEntryList = v.InferOutput<typeof LongTermPricingEntryListSchema>

export const ListLongTermPricingResultSchema = v.partial(
  v.object({
    LongTermPricingEntries: v.intersect([
      LongTermPricingEntryListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Each <code>LongTermPricingEntry</code> object contains a status, ID, and other information about the <code>LongTermPricing</code> type. ',
        ),
      ),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Because HTTP requests are stateless, this is the starting point for your next list of returned <code>ListLongTermPricing</code> list.',
        ),
      ),
    ]),
  }),
)

export type ListLongTermPricingResult = v.InferOutput<typeof ListLongTermPricingResultSchema>

export const ListLongTermPricingRequestSchema = v.partial(
  v.object({
    MaxResults: v.intersect([
      ListLimitSchema,
      v.pipe(
        v.any(),
        v.description('The maximum number of <code>ListLongTermPricing</code> objects to return.'),
      ),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Because HTTP requests are stateless, this is the starting point for your next list of <code>ListLongTermPricing</code> to return.',
        ),
      ),
    ]),
  }),
)

export type ListLongTermPricingRequest = v.InferOutput<typeof ListLongTermPricingRequestSchema>

export const ServiceVersionSchema = v.pipe(
  v.partial(
    v.object({
      Version: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The version number of the requested service.')),
      ]),
    }),
  ),
  v.description('The version of the requested service.'),
)

export type ServiceVersion = v.InferOutput<typeof ServiceVersionSchema>

export const ServiceVersionListSchema = v.array(ServiceVersionSchema)

export type ServiceVersionList = v.InferOutput<typeof ServiceVersionListSchema>

export const ServiceNameSchema = v.picklist(['KUBERNETES', 'EKS_ANYWHERE'])

export type ServiceName = v.InferOutput<typeof ServiceNameSchema>

export const DependentServiceSchema = v.pipe(
  v.partial(
    v.object({
      ServiceName: v.intersect([
        ServiceNameSchema,
        v.pipe(v.any(), v.description('The name of the dependent service.')),
      ]),
      ServiceVersion: v.intersect([
        ServiceVersionSchema,
        v.pipe(v.any(), v.description('The version of the dependent service.')),
      ]),
    }),
  ),
  v.description('The name and version of the service dependant on the requested service.'),
)

export type DependentService = v.InferOutput<typeof DependentServiceSchema>

export const DependentServiceListSchema = v.array(DependentServiceSchema)

export type DependentServiceList = v.InferOutput<typeof DependentServiceListSchema>

export const ListServiceVersionsResultSchema = v.object({
  ServiceVersions: v.intersect([
    ServiceVersionListSchema,
    v.pipe(v.any(), v.description('A list of supported versions.')),
  ]),
  ServiceName: v.intersect([
    ServiceNameSchema,
    v.pipe(
      v.any(),
      v.description('The name of the service for which the system provided supported versions.'),
    ),
  ]),
  DependentServices: v.optional(
    v.intersect([
      DependentServiceListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of names and versions of dependant services of the service for which the system provided supported versions.',
        ),
      ),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Because HTTP requests are stateless, this is the starting point of the next list of returned <code>ListServiceVersionsResult</code> results.',
        ),
      ),
    ]),
  ),
})

export type ListServiceVersionsResult = v.InferOutput<typeof ListServiceVersionsResultSchema>

export const ListServiceVersionsRequestSchema = v.object({
  ServiceName: v.intersect([
    ServiceNameSchema,
    v.pipe(
      v.any(),
      v.description("The name of the service for which you're requesting supported versions."),
    ),
  ]),
  DependentServices: v.optional(
    v.intersect([
      DependentServiceListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of names and versions of dependant services of the requested service.',
        ),
      ),
    ]),
  ),
  MaxResults: v.optional(
    v.intersect([
      ListLimitSchema,
      v.pipe(
        v.any(),
        v.description('The maximum number of <code>ListServiceVersions</code> objects to return.'),
      ),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Because HTTP requests are stateless, this is the starting point for the next list of returned <code>ListServiceVersionsRequest</code> versions.',
        ),
      ),
    ]),
  ),
})

export type ListServiceVersionsRequest = v.InferOutput<typeof ListServiceVersionsRequestSchema>

export const UpdateClusterResultSchema = v.partial(v.object({}))

export type UpdateClusterResult = v.InferOutput<typeof UpdateClusterResultSchema>

export const UpdateClusterRequestSchema = v.object({
  ClusterId: v.intersect([
    ClusterIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The cluster ID of the cluster that you want to update, for example <code>CID123e4567-e89b-12d3-a456-426655440000</code>.',
      ),
    ),
  ]),
  RoleARN: v.optional(
    v.intersect([
      RoleARNSchema,
      v.pipe(
        v.any(),
        v.description(
          'The new role Amazon Resource Name (ARN) that you want to associate with this cluster. To create a role ARN, use the <a href="https://docs.aws.amazon.com/IAM/latest/APIReference/API_CreateRole.html">CreateRole</a> API action in Identity and Access Management (IAM).',
        ),
      ),
    ]),
  ),
  Description: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The updated description of this cluster.')),
    ]),
  ),
  Resources: v.optional(
    v.intersect([
      JobResourceSchema,
      v.pipe(
        v.any(),
        v.description(
          'The updated arrays of <a>JobResource</a> objects that can include updated <a>S3Resource</a> objects or <a>LambdaResource</a> objects.',
        ),
      ),
    ]),
  ),
  OnDeviceServiceConfiguration: v.optional(
    v.intersect([
      OnDeviceServiceConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the service or services on the Snow Family device that your transferred data will be exported from or imported into. Amazon Web Services Snow Family device clusters support Amazon S3 and NFS (Network File System).',
        ),
      ),
    ]),
  ),
  AddressId: v.optional(
    v.intersect([
      AddressIdSchema,
      v.pipe(v.any(), v.description('The ID of the updated <a>Address</a> object.')),
    ]),
  ),
  ShippingOption: v.optional(
    v.intersect([
      ShippingOptionSchema,
      v.pipe(
        v.any(),
        v.description(
          "The updated shipping option value of this cluster's <a>ShippingDetails</a> object.",
        ),
      ),
    ]),
  ),
  Notification: v.optional(
    v.intersect([
      NotificationSchema,
      v.pipe(v.any(), v.description('The new or updated <a>Notification</a> object.')),
    ]),
  ),
  ForwardingAddressId: v.optional(
    v.intersect([
      AddressIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The updated ID for the forwarding address for a cluster. This field is not supported in most regions.',
        ),
      ),
    ]),
  ),
})

export type UpdateClusterRequest = v.InferOutput<typeof UpdateClusterRequestSchema>

export const UpdateJobResultSchema = v.partial(v.object({}))

export type UpdateJobResult = v.InferOutput<typeof UpdateJobResultSchema>

export const UpdateJobRequestSchema = v.object({
  JobId: v.intersect([
    JobIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The job ID of the job that you want to update, for example <code>JID123e4567-e89b-12d3-a456-426655440000</code>.',
      ),
    ),
  ]),
  RoleARN: v.optional(
    v.intersect([
      RoleARNSchema,
      v.pipe(
        v.any(),
        v.description(
          'The new role Amazon Resource Name (ARN) that you want to associate with this job. To create a role ARN, use the <a href="https://docs.aws.amazon.com/IAM/latest/APIReference/API_CreateRole.html">CreateRole</a>Identity and Access Management (IAM) API action.',
        ),
      ),
    ]),
  ),
  Notification: v.optional(
    v.intersect([
      NotificationSchema,
      v.pipe(v.any(), v.description('The new or updated <a>Notification</a> object.')),
    ]),
  ),
  Resources: v.optional(
    v.intersect([
      JobResourceSchema,
      v.pipe(
        v.any(),
        v.description(
          'The updated <code>JobResource</code> object, or the updated <a>JobResource</a> object. ',
        ),
      ),
    ]),
  ),
  OnDeviceServiceConfiguration: v.optional(
    v.intersect([
      OnDeviceServiceConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the service or services on the Snow Family device that your transferred data will be exported from or imported into. Amazon Web Services Snow Family supports Amazon S3 and NFS (Network File System) and the Amazon Web Services Storage Gateway service Tape Gateway type.',
        ),
      ),
    ]),
  ),
  AddressId: v.optional(
    v.intersect([
      AddressIdSchema,
      v.pipe(v.any(), v.description('The ID of the updated <a>Address</a> object.')),
    ]),
  ),
  ShippingOption: v.optional(
    v.intersect([
      ShippingOptionSchema,
      v.pipe(
        v.any(),
        v.description(
          "The updated shipping option value of this job's <a>ShippingDetails</a> object.",
        ),
      ),
    ]),
  ),
  Description: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description("The updated description of this job's <a>JobMetadata</a> object."),
      ),
    ]),
  ),
  SnowballCapacityPreference: v.optional(
    v.intersect([
      SnowballCapacitySchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The updated <code>SnowballCapacityPreference</code> of this job\'s <a>JobMetadata</a> object. The 50 TB Snowballs are only available in the US regions.</p> <p>For more information, see "https://docs.aws.amazon.com/snowball/latest/snowcone-guide/snow-device-types.html" (Snow Family Devices and Capacity) in the <i>Snowcone User Guide</i> or "https://docs.aws.amazon.com/snowball/latest/developer-guide/snow-device-types.html" (Snow Family Devices and Capacity) in the <i>Snowcone User Guide</i>.</p>',
        ),
      ),
    ]),
  ),
  ForwardingAddressId: v.optional(
    v.intersect([
      AddressIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The updated ID for the forwarding address for a job. This field is not supported in most regions.',
        ),
      ),
    ]),
  ),
})

export type UpdateJobRequest = v.InferOutput<typeof UpdateJobRequestSchema>

export const UpdateJobShipmentStateResultSchema = v.partial(v.object({}))

export type UpdateJobShipmentStateResult = v.InferOutput<typeof UpdateJobShipmentStateResultSchema>

export const ShipmentStateSchema = v.picklist(['RECEIVED', 'RETURNED'])

export type ShipmentState = v.InferOutput<typeof ShipmentStateSchema>

export const UpdateJobShipmentStateRequestSchema = v.object({
  JobId: v.intersect([
    JobIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The job ID of the job whose shipment date you want to update, for example <code>JID123e4567-e89b-12d3-a456-426655440000</code>.',
      ),
    ),
  ]),
  ShipmentState: v.intersect([
    ShipmentStateSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The state of a device when it is being shipped. </p> <p>Set to <code>RECEIVED</code> when the device arrives at your location.</p> <p>Set to <code>RETURNED</code> when you have returned the device to Amazon Web Services.</p>',
      ),
    ),
  ]),
})

export type UpdateJobShipmentStateRequest = v.InferOutput<
  typeof UpdateJobShipmentStateRequestSchema
>

export const UpdateLongTermPricingResultSchema = v.partial(v.object({}))

export type UpdateLongTermPricingResult = v.InferOutput<typeof UpdateLongTermPricingResultSchema>

export const UpdateLongTermPricingRequestSchema = v.object({
  LongTermPricingId: v.intersect([
    LongTermPricingIdSchema,
    v.pipe(v.any(), v.description('The ID of the long-term pricing type for the device.')),
  ]),
  ReplacementJob: v.optional(
    v.intersect([
      JobIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies that a device that is ordered with long-term pricing should be replaced with a new device.',
        ),
      ),
    ]),
  ),
  IsLongTermPricingAutoRenew: v.optional(
    v.intersect([
      JavaBooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'If set to <code>true</code>, specifies that the current long-term pricing type for the device should be automatically renewed before the long-term pricing contract expires.',
        ),
      ),
    ]),
  ),
})

export type UpdateLongTermPricingRequest = v.InferOutput<typeof UpdateLongTermPricingRequestSchema>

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

export const postXAmzTargetAWSIESnowballJobManagementServiceCancelClusterHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSIESnowballJobManagementService.CancelCluster'),
  }),
  json: CancelClusterRequestSchema,
  response: CancelClusterResultSchema,
})

export const postXAmzTargetAWSIESnowballJobManagementServiceCancelJobHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSIESnowballJobManagementService.CancelJob'),
  }),
  json: CancelJobRequestSchema,
  response: CancelJobResultSchema,
})

export const postXAmzTargetAWSIESnowballJobManagementServiceCreateAddressHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSIESnowballJobManagementService.CreateAddress'),
  }),
  json: CreateAddressRequestSchema,
  response: CreateAddressResultSchema,
})

export const postXAmzTargetAWSIESnowballJobManagementServiceCreateClusterHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSIESnowballJobManagementService.CreateCluster'),
  }),
  json: CreateClusterRequestSchema,
  response: CreateClusterResultSchema,
})

export const postXAmzTargetAWSIESnowballJobManagementServiceCreateJobHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSIESnowballJobManagementService.CreateJob'),
  }),
  json: CreateJobRequestSchema,
  response: CreateJobResultSchema,
})

export const postXAmzTargetAWSIESnowballJobManagementServiceCreateLongTermPricingHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSIESnowballJobManagementService.CreateLongTermPricing'),
    }),
    json: CreateLongTermPricingRequestSchema,
    response: CreateLongTermPricingResultSchema,
  })

export const postXAmzTargetAWSIESnowballJobManagementServiceCreateReturnShippingLabelHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSIESnowballJobManagementService.CreateReturnShippingLabel'),
    }),
    json: CreateReturnShippingLabelRequestSchema,
    response: CreateReturnShippingLabelResultSchema,
  })

export const postXAmzTargetAWSIESnowballJobManagementServiceDescribeAddressHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSIESnowballJobManagementService.DescribeAddress'),
  }),
  json: DescribeAddressRequestSchema,
  response: DescribeAddressResultSchema,
})

export const postXAmzTargetAWSIESnowballJobManagementServiceDescribeAddressesHandler =
  defineHandler({
    query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSIESnowballJobManagementService.DescribeAddresses'),
    }),
    json: DescribeAddressesRequestSchema,
    response: DescribeAddressesResultSchema,
  })

export const postXAmzTargetAWSIESnowballJobManagementServiceDescribeClusterHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSIESnowballJobManagementService.DescribeCluster'),
  }),
  json: DescribeClusterRequestSchema,
  response: DescribeClusterResultSchema,
})

export const postXAmzTargetAWSIESnowballJobManagementServiceDescribeJobHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSIESnowballJobManagementService.DescribeJob'),
  }),
  json: DescribeJobRequestSchema,
  response: DescribeJobResultSchema,
})

export const postXAmzTargetAWSIESnowballJobManagementServiceDescribeReturnShippingLabelHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSIESnowballJobManagementService.DescribeReturnShippingLabel'),
    }),
    json: DescribeReturnShippingLabelRequestSchema,
    response: DescribeReturnShippingLabelResultSchema,
  })

export const postXAmzTargetAWSIESnowballJobManagementServiceGetJobManifestHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSIESnowballJobManagementService.GetJobManifest'),
  }),
  json: GetJobManifestRequestSchema,
  response: GetJobManifestResultSchema,
})

export const postXAmzTargetAWSIESnowballJobManagementServiceGetJobUnlockCodeHandler = defineHandler(
  {
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSIESnowballJobManagementService.GetJobUnlockCode'),
    }),
    json: GetJobUnlockCodeRequestSchema,
    response: GetJobUnlockCodeResultSchema,
  },
)

export const postXAmzTargetAWSIESnowballJobManagementServiceGetSnowballUsageHandler = defineHandler(
  {
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSIESnowballJobManagementService.GetSnowballUsage'),
    }),
    json: GetSnowballUsageRequestSchema,
    response: GetSnowballUsageResultSchema,
  },
)

export const postXAmzTargetAWSIESnowballJobManagementServiceGetSoftwareUpdatesHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSIESnowballJobManagementService.GetSoftwareUpdates'),
    }),
    json: GetSoftwareUpdatesRequestSchema,
    response: GetSoftwareUpdatesResultSchema,
  })

export const postXAmzTargetAWSIESnowballJobManagementServiceListClusterJobsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSIESnowballJobManagementService.ListClusterJobs'),
  }),
  json: ListClusterJobsRequestSchema,
  response: ListClusterJobsResultSchema,
})

export const postXAmzTargetAWSIESnowballJobManagementServiceListClustersHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSIESnowballJobManagementService.ListClusters'),
  }),
  json: ListClustersRequestSchema,
  response: ListClustersResultSchema,
})

export const postXAmzTargetAWSIESnowballJobManagementServiceListCompatibleImagesHandler =
  defineHandler({
    query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSIESnowballJobManagementService.ListCompatibleImages'),
    }),
    json: ListCompatibleImagesRequestSchema,
    response: ListCompatibleImagesResultSchema,
  })

export const postXAmzTargetAWSIESnowballJobManagementServiceListJobsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSIESnowballJobManagementService.ListJobs'),
  }),
  json: ListJobsRequestSchema,
  response: ListJobsResultSchema,
})

export const postXAmzTargetAWSIESnowballJobManagementServiceListLongTermPricingHandler =
  defineHandler({
    query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSIESnowballJobManagementService.ListLongTermPricing'),
    }),
    json: ListLongTermPricingRequestSchema,
    response: ListLongTermPricingResultSchema,
  })

export const postXAmzTargetAWSIESnowballJobManagementServiceListServiceVersionsHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSIESnowballJobManagementService.ListServiceVersions'),
    }),
    json: ListServiceVersionsRequestSchema,
    response: ListServiceVersionsResultSchema,
  })

export const postXAmzTargetAWSIESnowballJobManagementServiceUpdateClusterHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSIESnowballJobManagementService.UpdateCluster'),
  }),
  json: UpdateClusterRequestSchema,
  response: UpdateClusterResultSchema,
})

export const postXAmzTargetAWSIESnowballJobManagementServiceUpdateJobHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSIESnowballJobManagementService.UpdateJob'),
  }),
  json: UpdateJobRequestSchema,
  response: UpdateJobResultSchema,
})

export const postXAmzTargetAWSIESnowballJobManagementServiceUpdateJobShipmentStateHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSIESnowballJobManagementService.UpdateJobShipmentState'),
    }),
    json: UpdateJobShipmentStateRequestSchema,
    response: UpdateJobShipmentStateResultSchema,
  })

export const postXAmzTargetAWSIESnowballJobManagementServiceUpdateLongTermPricingHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSIESnowballJobManagementService.UpdateLongTermPricing'),
    }),
    json: UpdateLongTermPricingRequestSchema,
    response: UpdateLongTermPricingResultSchema,
  })
