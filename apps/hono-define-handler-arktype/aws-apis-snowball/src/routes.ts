import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const CancelClusterResultSchema = type({})

export type CancelClusterResult = typeof CancelClusterResultSchema.infer

export const ClusterIdSchema = type('string')
  .and(/CID[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/)
  .narrow((data, ctx) => [...data].length === 39 || ctx.mustBe('exactly 39 characters'))

export type ClusterId = typeof ClusterIdSchema.infer

export const CancelClusterRequestSchema = type({
  ClusterId: type(ClusterIdSchema).and(
    type('unknown').describe(
      'The 39-character ID for the cluster that you want to cancel, for example <code>CID123e4567-e89b-12d3-a456-426655440000</code>.',
    ),
  ),
})

export type CancelClusterRequest = typeof CancelClusterRequestSchema.infer

export const KMSRequestFailedExceptionSchema = type('unknown')

export type KMSRequestFailedException = typeof KMSRequestFailedExceptionSchema.infer

export const InvalidJobStateExceptionSchema = type('unknown')

export type InvalidJobStateException = typeof InvalidJobStateExceptionSchema.infer

export const InvalidResourceExceptionSchema = type('unknown')

export type InvalidResourceException = typeof InvalidResourceExceptionSchema.infer

export const CancelJobResultSchema = type({})

export type CancelJobResult = typeof CancelJobResultSchema.infer

export const JobIdSchema = type('string')
  .and(/(M|J)ID[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/)
  .narrow((data, ctx) => [...data].length === 39 || ctx.mustBe('exactly 39 characters'))

export type JobId = typeof JobIdSchema.infer

export const CancelJobRequestSchema = type({
  JobId: type(JobIdSchema).and(
    type('unknown').describe(
      'The 39-character job ID for the job that you want to cancel, for example <code>JID123e4567-e89b-12d3-a456-426655440000</code>.',
    ),
  ),
})

export type CancelJobRequest = typeof CancelJobRequestSchema.infer

export const StringSchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type String = typeof StringSchema.infer

export const CreateAddressResultSchema = type({
  'AddressId?': type(StringSchema).and(
    type('unknown').describe(
      "The automatically generated ID for a specific address. You'll use this ID when you create a job to specify which address you want the Snow device for that job shipped to.",
    ),
  ),
})

export type CreateAddressResult = typeof CreateAddressResultSchema.infer

export const AddressIdSchema = type('string')
  .and(/ADID[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/)
  .narrow((data, ctx) => [...data].length === 40 || ctx.mustBe('exactly 40 characters'))

export type AddressId = typeof AddressIdSchema.infer

export const BooleanSchema = type('boolean')

export type Boolean = typeof BooleanSchema.infer

export const AddressSchema = type({
  'AddressId?': type(AddressIdSchema).and(
    type('unknown').describe('The unique ID for an address.'),
  ),
  'Name?': type(StringSchema).and(
    type('unknown').describe('The name of a person to receive a Snow device at an address.'),
  ),
  'Company?': type(StringSchema).and(
    type('unknown').describe('The name of the company to receive a Snow device at an address.'),
  ),
  'Street1?': type(StringSchema).and(
    type('unknown').describe(
      'The first line in a street address that a Snow device is to be delivered to.',
    ),
  ),
  'Street2?': type(StringSchema).and(
    type('unknown').describe(
      'The second line in a street address that a Snow device is to be delivered to.',
    ),
  ),
  'Street3?': type(StringSchema).and(
    type('unknown').describe(
      'The third line in a street address that a Snow device is to be delivered to.',
    ),
  ),
  'City?': type(StringSchema).and(
    type('unknown').describe('The city in an address that a Snow device is to be delivered to.'),
  ),
  'StateOrProvince?': type(StringSchema).and(
    type('unknown').describe(
      'The state or province in an address that a Snow device is to be delivered to.',
    ),
  ),
  'PrefectureOrDistrict?': type(StringSchema).and(
    type('unknown').describe('This field is no longer used and the value is ignored.'),
  ),
  'Landmark?': type(StringSchema).and(
    type('unknown').describe('This field is no longer used and the value is ignored.'),
  ),
  'Country?': type(StringSchema).and(
    type('unknown').describe('The country in an address that a Snow device is to be delivered to.'),
  ),
  'PostalCode?': type(StringSchema).and(
    type('unknown').describe(
      'The postal code in an address that a Snow device is to be delivered to.',
    ),
  ),
  'PhoneNumber?': type(StringSchema).and(
    type('unknown').describe(
      'The phone number associated with an address that a Snow device is to be delivered to.',
    ),
  ),
  'IsRestricted?': type(BooleanSchema).and(
    type('unknown').describe(
      'If the address you are creating is a primary address, then set this option to true. This field is not supported in most regions.',
    ),
  ),
}).describe(
  'The address that you want the Snow device(s) associated with a specific job to be shipped to. Addresses are validated at the time of creation. The address you provide must be located within the serviceable area of your region. Although no individual elements of the <code>Address</code> are required, if the address is invalid or unsupported, then an exception is thrown.',
)

export type Address = typeof AddressSchema.infer

export const CreateAddressRequestSchema = type({
  Address: type(AddressSchema).and(
    type('unknown').describe('The address that you want the Snow device shipped to.'),
  ),
})

export type CreateAddressRequest = typeof CreateAddressRequestSchema.infer

export const InvalidAddressExceptionSchema = type('unknown')

export type InvalidAddressException = typeof InvalidAddressExceptionSchema.infer

export const UnsupportedAddressExceptionSchema = type('unknown')

export type UnsupportedAddressException = typeof UnsupportedAddressExceptionSchema.infer

export const JobStateSchema = type(
  "'New' | 'PreparingAppliance' | 'PreparingShipment' | 'InTransitToCustomer' | 'WithCustomer' | 'InTransitToAWS' | 'WithAWSSortingFacility' | 'WithAWS' | 'InProgress' | 'Complete' | 'Cancelled' | 'Listing' | 'Pending'",
)

export type JobState = typeof JobStateSchema.infer

export const JobTypeSchema = type("'IMPORT' | 'EXPORT' | 'LOCAL_USE'")

export type JobType = typeof JobTypeSchema.infer

export const SnowballTypeSchema = type(
  "'STANDARD' | 'EDGE' | 'EDGE_C' | 'EDGE_CG' | 'EDGE_S' | 'SNC1_HDD' | 'SNC1_SSD' | 'V3_5C' | 'V3_5S'",
)

export type SnowballType = typeof SnowballTypeSchema.infer

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type Timestamp = typeof TimestampSchema.infer

export const JobListEntrySchema = type({
  'JobId?': type(StringSchema).and(
    type('unknown').describe(
      'The automatically generated ID for a job, for example <code>JID123e4567-e89b-12d3-a456-426655440000</code>.',
    ),
  ),
  'JobState?': type(JobStateSchema).and(type('unknown').describe('The current state of this job.')),
  'IsMaster?': type(BooleanSchema).and(
    type('unknown').describe(
      "A value that indicates that this job is a main job. A main job represents a successful request to create an export job. Main jobs aren't associated with any Snowballs. Instead, each main job will have at least one job part, and each job part is associated with a Snowball. It might take some time before the job parts associated with a particular main job are listed, because they are created after the main job is created.",
    ),
  ),
  'JobType?': type(JobTypeSchema).and(type('unknown').describe('The type of job.')),
  'SnowballType?': type(SnowballTypeSchema).and(
    type('unknown').describe('The type of device used with this job.'),
  ),
  'CreationDate?': type(TimestampSchema).and(
    type('unknown').describe('The creation date for this job.'),
  ),
  'Description?': type(StringSchema).and(
    type('unknown').describe(
      'The optional description of this specific job, for example <code>Important Photos 2016-08-11</code>.',
    ),
  ),
}).describe(
  "Each <code>JobListEntry</code> object contains a job's state, a job's ID, and a value that indicates whether the job is a job part, in the case of an export job.",
)

export type JobListEntry = typeof JobListEntrySchema.infer

export const JobListEntryListSchema = type(JobListEntrySchema).array()

export type JobListEntryList = typeof JobListEntryListSchema.infer

export const CreateClusterResultSchema = type({
  'ClusterId?': type(ClusterIdSchema).and(
    type('unknown').describe('The automatically generated ID for a cluster.'),
  ),
  'JobListEntries?': type(JobListEntryListSchema).and(
    type('unknown').describe(
      'List of jobs created for this cluster. For syntax, see <a href="https://docs.aws.amazon.com/snowball/latest/api-reference/API_ListJobs.html#API_ListJobs_ResponseSyntax">ListJobsResult$JobListEntries</a> in this guide.',
    ),
  ),
})

export type CreateClusterResult = typeof CreateClusterResultSchema.infer

export const ResourceARNSchema = type('string')
  .and(/arn:aws.*:*/)
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type ResourceARN = typeof ResourceARNSchema.infer

export const KeyRangeSchema = type({
  'BeginMarker?': type(StringSchema).and(
    type('unknown').describe(
      'The key that starts an optional key range for an export job. Ranges are inclusive and UTF-8 binary sorted.',
    ),
  ),
  'EndMarker?': type(StringSchema).and(
    type('unknown').describe(
      'The key that ends an optional key range for an export job. Ranges are inclusive and UTF-8 binary sorted.',
    ),
  ),
}).describe(
  'Contains a key range. For export jobs, a <code>S3Resource</code> object can have an optional <code>KeyRange</code> value. The length of the range is defined at job creation, and has either an inclusive <code>BeginMarker</code>, an inclusive <code>EndMarker</code>, or both. Ranges are UTF-8 binary sorted.',
)

export type KeyRange = typeof KeyRangeSchema.infer

export const DeviceServiceNameSchema = type("'NFS_ON_DEVICE_SERVICE' | 'S3_ON_DEVICE_SERVICE'")

export type DeviceServiceName = typeof DeviceServiceNameSchema.infer

export const TransferOptionSchema = type("'IMPORT' | 'EXPORT' | 'LOCAL_USE'")

export type TransferOption = typeof TransferOptionSchema.infer

export const TargetOnDeviceServiceSchema = type({
  'ServiceName?': type(DeviceServiceNameSchema).and(
    type('unknown').describe(
      'Specifies the name of the service on the Snow Family device that your transferred data will be exported from or imported into.',
    ),
  ),
  'TransferOption?': type(TransferOptionSchema).and(
    type('unknown').describe(
      'Specifies whether the data is being imported or exported. You can import or export the data, or use it locally on the device.',
    ),
  ),
}).describe(
  'An object that represents the service or services on the Snow Family device that your transferred data will be exported from or imported into. Amazon Web Services Snow Family supports Amazon S3 and NFS (Network File System).',
)

export type TargetOnDeviceService = typeof TargetOnDeviceServiceSchema.infer

export const TargetOnDeviceServiceListSchema = type(TargetOnDeviceServiceSchema).array()

export type TargetOnDeviceServiceList = typeof TargetOnDeviceServiceListSchema.infer

export const S3ResourceSchema = type({
  'BucketArn?': type(ResourceARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of an Amazon S3 bucket.'),
  ),
  'KeyRange?': type(KeyRangeSchema).and(
    type('unknown').describe(
      'For export jobs, you can provide an optional <code>KeyRange</code> within a specific Amazon S3 bucket. The length of the range is defined at job creation, and has either an inclusive <code>BeginMarker</code>, an inclusive <code>EndMarker</code>, or both. Ranges are UTF-8 binary sorted.',
    ),
  ),
  'TargetOnDeviceServices?': type(TargetOnDeviceServiceListSchema).and(
    type('unknown').describe(
      'Specifies the service or services on the Snow Family device that your transferred data will be exported from or imported into. Amazon Web Services Snow Family supports Amazon S3 and NFS (Network File System).',
    ),
  ),
}).describe(
  'Each <code>S3Resource</code> object represents an Amazon S3 bucket that your transferred data will be exported from or imported into. For export jobs, this object can have an optional <code>KeyRange</code> value. The length of the range is defined at job creation, and has either an inclusive <code>BeginMarker</code>, an inclusive <code>EndMarker</code>, or both. Ranges are UTF-8 binary sorted.',
)

export type S3Resource = typeof S3ResourceSchema.infer

export const S3ResourceListSchema = type(S3ResourceSchema).array()

export type S3ResourceList = typeof S3ResourceListSchema.infer

export const EventTriggerDefinitionSchema = type({
  'EventResourceARN?': type(ResourceARNSchema).and(
    type('unknown').describe(
      "The Amazon Resource Name (ARN) for any local Amazon S3 resource that is an Lambda function's event trigger associated with this job.",
    ),
  ),
}).describe('The container for the <a>EventTriggerDefinition$EventResourceARN</a>.')

export type EventTriggerDefinition = typeof EventTriggerDefinitionSchema.infer

export const EventTriggerDefinitionListSchema = type(EventTriggerDefinitionSchema).array()

export type EventTriggerDefinitionList = typeof EventTriggerDefinitionListSchema.infer

export const LambdaResourceSchema = type({
  'LambdaArn?': type(ResourceARNSchema).and(
    type('unknown').describe(
      'An Amazon Resource Name (ARN) that represents an Lambda function to be triggered by PUT object actions on the associated local Amazon S3 resource.',
    ),
  ),
  'EventTriggers?': type(EventTriggerDefinitionListSchema).and(
    type('unknown').describe(
      'The array of ARNs for <a>S3Resource</a> objects to trigger the <a>LambdaResource</a> objects associated with this job.',
    ),
  ),
}).describe('Identifies ')

export type LambdaResource = typeof LambdaResourceSchema.infer

export const LambdaResourceListSchema = type(LambdaResourceSchema).array()

export type LambdaResourceList = typeof LambdaResourceListSchema.infer

export const AmiIdSchema = type('string')
  .and(/(ami-[0-9a-f]{8})|(ami-[0-9a-f]{17})/)
  .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
  .narrow((data, ctx) => [...data].length <= 21 || ctx.mustBe('at most 21 characters'))

export type AmiId = typeof AmiIdSchema.infer

export const Ec2AmiResourceSchema = type({
  AmiId: type(AmiIdSchema).and(type('unknown').describe('The ID of the AMI in Amazon EC2.')),
  'SnowballAmiId?': type(StringSchema).and(
    type('unknown').describe('The ID of the AMI on the Snow device.'),
  ),
}).describe(
  'A JSON-formatted object that contains the IDs for an Amazon Machine Image (AMI), including the Amazon EC2 AMI ID and the Snow device AMI ID. Each AMI has these two IDs to simplify identifying the AMI in both the Amazon Web Services Cloud and on the device.',
)

export type Ec2AmiResource = typeof Ec2AmiResourceSchema.infer

export const Ec2AmiResourceListSchema = type(Ec2AmiResourceSchema).array()

export type Ec2AmiResourceList = typeof Ec2AmiResourceListSchema.infer

export const JobResourceSchema = type({
  'S3Resources?': type(S3ResourceListSchema).and(
    type('unknown').describe('An array of <code>S3Resource</code> objects.'),
  ),
  'LambdaResources?': type(LambdaResourceListSchema).and(
    type('unknown').describe('The Python-language Lambda functions for this job.'),
  ),
  'Ec2AmiResources?': type(Ec2AmiResourceListSchema).and(
    type('unknown').describe('The Amazon Machine Images (AMIs) associated with this job.'),
  ),
}).describe(
  'Contains an array of Amazon Web Services resource objects. Each object represents an Amazon S3 bucket, an Lambda function, or an Amazon Machine Image (AMI) based on Amazon EC2 that is associated with a particular job.',
)

export type JobResource = typeof JobResourceSchema.infer

export const StorageLimitSchema = type('number.integer >= 0')

export type StorageLimit = typeof StorageLimitSchema.infer

export const StorageUnitSchema = type("'TB'")

export type StorageUnit = typeof StorageUnitSchema.infer

export const NFSOnDeviceServiceConfigurationSchema = type({
  'StorageLimit?': type(StorageLimitSchema).and(
    type('unknown').describe('The maximum NFS storage for one Snow Family device.'),
  ),
  'StorageUnit?': type(StorageUnitSchema).and(
    type('unknown').describe(
      '<p>The scale unit of the NFS storage on the device.</p> <p>Valid values: TB.</p>',
    ),
  ),
}).describe(
  'An object that represents the metadata and configuration settings for the NFS (Network File System) service on an Amazon Web Services Snow Family device.',
)

export type NFSOnDeviceServiceConfiguration = typeof NFSOnDeviceServiceConfigurationSchema.infer

export const TGWOnDeviceServiceConfigurationSchema = type({
  'StorageLimit?': type(StorageLimitSchema).and(
    type('unknown').describe(
      'The maximum number of virtual tapes to store on one Snow Family device. Due to physical resource limitations, this value must be set to 80 for Snowball Edge.',
    ),
  ),
  'StorageUnit?': type(StorageUnitSchema).and(
    type('unknown').describe('The scale unit of the virtual tapes on the device.'),
  ),
}).describe(
  'An object that represents the metadata and configuration settings for the Storage Gateway service Tape Gateway type on an Amazon Web Services Snow Family device.',
)

export type TGWOnDeviceServiceConfiguration = typeof TGWOnDeviceServiceConfigurationSchema.infer

export const EKSOnDeviceServiceConfigurationSchema = type({
  'KubernetesVersion?': type(StringSchema).and(
    type('unknown').describe('The Kubernetes version for EKS Anywhere on the Snow Family device.'),
  ),
  'EKSAnywhereVersion?': type(StringSchema).and(
    type('unknown').describe('The version of EKS Anywhere on the Snow Family device.'),
  ),
}).describe(
  'An object representing the metadata and configuration settings of EKS Anywhere on the Snow Family device.',
)

export type EKSOnDeviceServiceConfiguration = typeof EKSOnDeviceServiceConfigurationSchema.infer

export const S3StorageLimitSchema = type('number >= 0')

export type S3StorageLimit = typeof S3StorageLimitSchema.infer

export const ServiceSizeSchema = type('number.integer >= 3 & number.integer <= 16')

export type ServiceSize = typeof ServiceSizeSchema.infer

export const NodeFaultToleranceSchema = type('number.integer >= 1 & number.integer <= 4')

export type NodeFaultTolerance = typeof NodeFaultToleranceSchema.infer

export const S3OnDeviceServiceConfigurationSchema = type({
  'StorageLimit?': type(S3StorageLimitSchema).and(
    type('unknown').describe(
      'If the specified storage limit value matches storage limit of one of the defined configurations, that configuration will be used. If the specified storage limit value does not match any defined configuration, the request will fail. If more than one configuration has the same storage limit as specified, the other input need to be provided.',
    ),
  ),
  'StorageUnit?': type(StorageUnitSchema).and(
    type('unknown').describe('Storage unit. Currently the only supported unit is TB.'),
  ),
  'ServiceSize?': type(ServiceSizeSchema).and(
    type('unknown').describe(
      'Applicable when creating a cluster. Specifies how many nodes are needed for Amazon S3 compatible storage on Snow family devices. If specified, the other input can be omitted.',
    ),
  ),
  'FaultTolerance?': type(NodeFaultToleranceSchema).and(
    type('unknown').describe(
      '&gt;Fault tolerance level of the cluster. This indicates the number of nodes that can go down without degrading the performance of the cluster. This additional input helps when the specified <code>StorageLimit</code> matches more than one Amazon S3 compatible storage on Snow family devices service configuration.',
    ),
  ),
}).describe('Amazon S3 compatible storage on Snow family devices configuration items.')

export type S3OnDeviceServiceConfiguration = typeof S3OnDeviceServiceConfigurationSchema.infer

export const OnDeviceServiceConfigurationSchema = type({
  'NFSOnDeviceService?': type(NFSOnDeviceServiceConfigurationSchema).and(
    type('unknown').describe(
      'Represents the NFS (Network File System) service on a Snow Family device.',
    ),
  ),
  'TGWOnDeviceService?': type(TGWOnDeviceServiceConfigurationSchema).and(
    type('unknown').describe(
      'Represents the Storage Gateway service Tape Gateway type on a Snow Family device.',
    ),
  ),
  'EKSOnDeviceService?': type(EKSOnDeviceServiceConfigurationSchema).and(
    type('unknown').describe('The configuration of EKS Anywhere on the Snow Family device.'),
  ),
  'S3OnDeviceService?': type(S3OnDeviceServiceConfigurationSchema).and(
    type('unknown').describe(
      'Configuration for Amazon S3 compatible storage on Snow family devices.',
    ),
  ),
}).describe(
  'An object that represents the metadata and configuration settings for services on an Amazon Web Services Snow Family device.',
)

export type OnDeviceServiceConfiguration = typeof OnDeviceServiceConfigurationSchema.infer

export const KmsKeyARNSchema = type('string')
  .and(/arn:aws.*:kms:.*:[0-9]{12}:key\/.*/)
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type KmsKeyARN = typeof KmsKeyARNSchema.infer

export const RoleARNSchema = type('string')
  .and(/arn:aws.*:iam::[0-9]{12}:role\/.*/)
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type RoleARN = typeof RoleARNSchema.infer

export const ShippingOptionSchema = type("'SECOND_DAY' | 'NEXT_DAY' | 'EXPRESS' | 'STANDARD'")

export type ShippingOption = typeof ShippingOptionSchema.infer

export const SnsTopicARNSchema = type('string')
  .and(/arn:aws.*:sns:.*:[0-9]{12}:.*/)
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type SnsTopicARN = typeof SnsTopicARNSchema.infer

export const JobStateListSchema = type(JobStateSchema).array()

export type JobStateList = typeof JobStateListSchema.infer

export const NotificationSchema = type({
  'SnsTopicARN?': type(SnsTopicARNSchema).and(
    type('unknown').describe(
      '<p>The new SNS <code>TopicArn</code> that you want to associate with this job. You can create Amazon Resource Names (ARNs) for topics by using the <a href="https://docs.aws.amazon.com/sns/latest/api/API_CreateTopic.html">CreateTopic</a> Amazon SNS API action.</p> <p>You can subscribe email addresses to an Amazon SNS topic through the Amazon Web Services Management Console, or by using the <a href="https://docs.aws.amazon.com/sns/latest/api/API_Subscribe.html">Subscribe</a> Amazon Simple Notification Service (Amazon SNS) API action.</p>',
    ),
  ),
  'JobStatesToNotify?': type(JobStateListSchema).and(
    type('unknown').describe(
      'The list of job states that will trigger a notification for this job.',
    ),
  ),
  'NotifyAll?': type(BooleanSchema).and(
    type('unknown').describe('Any change in job state will trigger a notification for this job.'),
  ),
}).describe(
  '<p>The Amazon Simple Notification Service (Amazon SNS) notification settings associated with a specific job. The <code>Notification</code> object is returned as a part of the response syntax of the <code>DescribeJob</code> action in the <code>JobMetadata</code> data type.</p> <p>When the notification settings are defined during job creation, you can choose to notify based on a specific set of job states using the <code>JobStatesToNotify</code> array of strings, or you can specify that you want to have Amazon SNS notifications sent out for all job states with <code>NotifyAll</code> set to true.</p>',
)

export type Notification = typeof NotificationSchema.infer

export const GSTINSchema = type('string')
  .and(/\d{2}[A-Z]{5}\d{4}[A-Z]{1}[A-Z\d]{1}[Z]{1}[A-Z\d]{1}/)
  .narrow((data, ctx) => [...data].length === 15 || ctx.mustBe('exactly 15 characters'))

export type GSTIN = typeof GSTINSchema.infer

export const INDTaxDocumentsSchema = type({
  'GSTIN?': type(GSTINSchema).and(
    type('unknown').describe(
      'The Goods and Services Tax (GST) documents required in Amazon Web Services Region in India.',
    ),
  ),
}).describe('The tax documents required in Amazon Web Services Region in India.')

export type INDTaxDocuments = typeof INDTaxDocumentsSchema.infer

export const TaxDocumentsSchema = type({ 'IND?': INDTaxDocumentsSchema }).describe(
  'The tax documents required in your Amazon Web Services Region.',
)

export type TaxDocuments = typeof TaxDocumentsSchema.infer

export const RemoteManagementSchema = type("'INSTALLED_ONLY' | 'INSTALLED_AUTOSTART'")

export type RemoteManagement = typeof RemoteManagementSchema.infer

export const InitialClusterSizeSchema = type('number.integer >= 0 & number.integer <= 16')

export type InitialClusterSize = typeof InitialClusterSizeSchema.infer

export const LongTermPricingIdSchema = type('string')
  .and(/LTPID[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/)
  .narrow((data, ctx) => [...data].length === 41 || ctx.mustBe('exactly 41 characters'))

export type LongTermPricingId = typeof LongTermPricingIdSchema.infer

export const LongTermPricingIdListSchema = type(LongTermPricingIdSchema).array()

export type LongTermPricingIdList = typeof LongTermPricingIdListSchema.infer

export const SnowballCapacitySchema = type(
  "'T50' | 'T80' | 'T100' | 'T42' | 'T98' | 'T8' | 'T14' | 'T32' | 'NoPreference' | 'T240'",
)

export type SnowballCapacity = typeof SnowballCapacitySchema.infer

export const CreateClusterRequestSchema = type({
  JobType: type(JobTypeSchema).and(
    type('unknown').describe(
      '<p>The type of job for this cluster. Currently, the only job type supported for clusters is <code>LOCAL_USE</code>.</p> <p>For more information, see "https://docs.aws.amazon.com/snowball/latest/snowcone-guide/snow-device-types.html" (Snow Family Devices and Capacity) in the <i>Snowcone User Guide</i> or "https://docs.aws.amazon.com/snowball/latest/developer-guide/snow-device-types.html" (Snow Family Devices and Capacity) in the <i>Snowcone User Guide</i>.</p>',
    ),
  ),
  'Resources?': type(JobResourceSchema).and(
    type('unknown').describe(
      'The resources associated with the cluster job. These resources include Amazon S3 buckets and optional Lambda functions written in the Python language. ',
    ),
  ),
  'OnDeviceServiceConfiguration?': type(OnDeviceServiceConfigurationSchema).and(
    type('unknown').describe(
      'Specifies the service or services on the Snow Family device that your transferred data will be exported from or imported into. Amazon Web Services Snow Family device clusters support Amazon S3 and NFS (Network File System).',
    ),
  ),
  'Description?': type(StringSchema).and(
    type('unknown').describe(
      'An optional description of this specific cluster, for example <code>Environmental Data Cluster-01</code>.',
    ),
  ),
  AddressId: type(AddressIdSchema).and(
    type('unknown').describe('The ID for the address that you want the cluster shipped to.'),
  ),
  'KmsKeyARN?': type(KmsKeyARNSchema).and(
    type('unknown').describe(
      'The <code>KmsKeyARN</code> value that you want to associate with this cluster. <code>KmsKeyARN</code> values are created by using the <a href="https://docs.aws.amazon.com/kms/latest/APIReference/API_CreateKey.html">CreateKey</a> API action in Key Management Service (KMS). ',
    ),
  ),
  'RoleARN?': type(RoleARNSchema).and(
    type('unknown').describe(
      'The <code>RoleARN</code> that you want to associate with this cluster. <code>RoleArn</code> values are created by using the <a href="https://docs.aws.amazon.com/IAM/latest/APIReference/API_CreateRole.html">CreateRole</a> API action in Identity and Access Management (IAM).',
    ),
  ),
  SnowballType: type(SnowballTypeSchema).and(
    type('unknown').describe(
      '<p>The type of Snow Family devices to use for this cluster. </p> <note> <p>For cluster jobs, Amazon Web Services Snow Family currently supports only the <code>EDGE</code> device type.</p> </note> <p>For more information, see "https://docs.aws.amazon.com/snowball/latest/snowcone-guide/snow-device-types.html" (Snow Family Devices and Capacity) in the <i>Snowcone User Guide</i> or "https://docs.aws.amazon.com/snowball/latest/developer-guide/snow-device-types.html" (Snow Family Devices and Capacity) in the <i>Snowcone User Guide</i>.</p>',
    ),
  ),
  ShippingOption: type(ShippingOptionSchema).and(
    type('unknown').describe(
      "<p>The shipping speed for each node in this cluster. This speed doesn't dictate how soon you'll get each Snowball Edge device, rather it represents how quickly each device moves to its destination while in transit. Regional shipping speeds are as follows: </p> <ul> <li> <p>In Australia, you have access to express shipping. Typically, Snow devices shipped express are delivered in about a day.</p> </li> <li> <p>In the European Union (EU), you have access to express shipping. Typically, Snow devices shipped express are delivered in about a day. In addition, most countries in the EU have access to standard shipping, which typically takes less than a week, one way.</p> </li> <li> <p>In India, Snow devices are delivered in one to seven days.</p> </li> <li> <p>In the United States of America (US), you have access to one-day shipping and two-day shipping.</p> </li> </ul> <ul> <li> <p>In Australia, you have access to express shipping. Typically, devices shipped express are delivered in about a day.</p> </li> <li> <p>In the European Union (EU), you have access to express shipping. Typically, Snow devices shipped express are delivered in about a day. In addition, most countries in the EU have access to standard shipping, which typically takes less than a week, one way.</p> </li> <li> <p>In India, Snow devices are delivered in one to seven days.</p> </li> <li> <p>In the US, you have access to one-day shipping and two-day shipping.</p> </li> </ul>",
    ),
  ),
  'Notification?': type(NotificationSchema).and(
    type('unknown').describe(
      'The Amazon Simple Notification Service (Amazon SNS) notification settings for this cluster.',
    ),
  ),
  'ForwardingAddressId?': type(AddressIdSchema).and(
    type('unknown').describe(
      'The forwarding address ID for a cluster. This field is not supported in most regions.',
    ),
  ),
  'TaxDocuments?': type(TaxDocumentsSchema).and(
    type('unknown').describe('The tax documents required in your Amazon Web Services Region.'),
  ),
  'RemoteManagement?': type(RemoteManagementSchema).and(
    type('unknown').describe(
      'Allows you to securely operate and manage Snow devices in a cluster remotely from outside of your internal network. When set to <code>INSTALLED_AUTOSTART</code>, remote management will automatically be available when the device arrives at your location. Otherwise, you need to use the Snowball Client to manage the device.',
    ),
  ),
  'InitialClusterSize?': type(InitialClusterSizeSchema).and(
    type('unknown').describe(
      'If provided, each job will be automatically created and associated with the new cluster. If not provided, will be treated as 0.',
    ),
  ),
  'ForceCreateJobs?': type(BooleanSchema).and(
    type('unknown').describe(
      'Force to create cluster when user attempts to overprovision or underprovision a cluster. A cluster is overprovisioned or underprovisioned if the initial size of the cluster is more (overprovisioned) or less (underprovisioned) than what needed to meet capacity requirement specified with <code>OnDeviceServiceConfiguration</code>.',
    ),
  ),
  'LongTermPricingIds?': type(LongTermPricingIdListSchema).and(
    type('unknown').describe(
      'Lists long-term pricing id that will be used to associate with jobs automatically created for the new cluster.',
    ),
  ),
  'SnowballCapacityPreference?': type(SnowballCapacitySchema).and(
    type('unknown').describe(
      '<p>If your job is being created in one of the US regions, you have the option of specifying what size Snow device you\'d like for this job. In all other regions, Snowballs come with 80 TB in storage capacity.</p> <p>For more information, see "https://docs.aws.amazon.com/snowball/latest/snowcone-guide/snow-device-types.html" (Snow Family Devices and Capacity) in the <i>Snowcone User Guide</i> or "https://docs.aws.amazon.com/snowball/latest/developer-guide/snow-device-types.html" (Snow Family Devices and Capacity) in the <i>Snowcone User Guide</i>.</p>',
    ),
  ),
})

export type CreateClusterRequest = typeof CreateClusterRequestSchema.infer

export const InvalidInputCombinationExceptionSchema = type('unknown')

export type InvalidInputCombinationException = typeof InvalidInputCombinationExceptionSchema.infer

export const Ec2RequestFailedExceptionSchema = type('unknown')

export type Ec2RequestFailedException = typeof Ec2RequestFailedExceptionSchema.infer

export const CreateJobResultSchema = type({
  'JobId?': type(JobIdSchema).and(
    type('unknown').describe(
      'The automatically generated ID for a job, for example <code>JID123e4567-e89b-12d3-a456-426655440000</code>.',
    ),
  ),
})

export type CreateJobResult = typeof CreateJobResultSchema.infer

export const WirelessConnectionSchema = type({
  'IsWifiEnabled?': type(BooleanSchema).and(
    type('unknown').describe('Enables the Wi-Fi adapter on an Snowcone device.'),
  ),
}).describe('Configures the wireless connection on an Snowcone device.')

export type WirelessConnection = typeof WirelessConnectionSchema.infer

export const SnowconeDeviceConfigurationSchema = type({
  'WirelessConnection?': type(WirelessConnectionSchema).and(
    type('unknown').describe('Configures the wireless connection for the Snowcone device.'),
  ),
}).describe('Specifies the device configuration for an Snowcone job.')

export type SnowconeDeviceConfiguration = typeof SnowconeDeviceConfigurationSchema.infer

export const DeviceConfigurationSchema = type({
  'SnowconeDeviceConfiguration?': type(SnowconeDeviceConfigurationSchema).and(
    type('unknown').describe(
      'Returns information about the device configuration for an Snowcone job.',
    ),
  ),
}).describe('The container for <code>SnowconeDeviceConfiguration</code>. ')

export type DeviceConfiguration = typeof DeviceConfigurationSchema.infer

export const CreateJobRequestSchema = type({
  'JobType?': type(JobTypeSchema).and(
    type('unknown').describe("Defines the type of job that you're creating. "),
  ),
  'Resources?': type(JobResourceSchema).and(
    type('unknown').describe(
      '<p>Defines the Amazon S3 buckets associated with this job.</p> <p>With <code>IMPORT</code> jobs, you specify the bucket or buckets that your transferred data will be imported into.</p> <p>With <code>EXPORT</code> jobs, you specify the bucket or buckets that your transferred data will be exported from. Optionally, you can also specify a <code>KeyRange</code> value. If you choose to export a range, you define the length of the range by providing either an inclusive <code>BeginMarker</code> value, an inclusive <code>EndMarker</code> value, or both. Ranges are UTF-8 binary sorted.</p>',
    ),
  ),
  'OnDeviceServiceConfiguration?': type(OnDeviceServiceConfigurationSchema).and(
    type('unknown').describe(
      'Specifies the service or services on the Snow Family device that your transferred data will be exported from or imported into. Amazon Web Services Snow Family supports Amazon S3 and NFS (Network File System) and the Amazon Web Services Storage Gateway service Tape Gateway type.',
    ),
  ),
  'Description?': type(StringSchema).and(
    type('unknown').describe(
      'Defines an optional description of this specific job, for example <code>Important Photos 2016-08-11</code>.',
    ),
  ),
  'AddressId?': type(AddressIdSchema).and(
    type('unknown').describe('The ID for the address that you want the Snow device shipped to.'),
  ),
  'KmsKeyARN?': type(KmsKeyARNSchema).and(
    type('unknown').describe(
      'The <code>KmsKeyARN</code> that you want to associate with this job. <code>KmsKeyARN</code>s are created using the <a href="https://docs.aws.amazon.com/kms/latest/APIReference/API_CreateKey.html">CreateKey</a> Key Management Service (KMS) API action.',
    ),
  ),
  'RoleARN?': type(RoleARNSchema).and(
    type('unknown').describe(
      'The <code>RoleARN</code> that you want to associate with this job. <code>RoleArn</code>s are created using the <a href="https://docs.aws.amazon.com/IAM/latest/APIReference/API_CreateRole.html">CreateRole</a> Identity and Access Management (IAM) API action.',
    ),
  ),
  'SnowballCapacityPreference?': type(SnowballCapacitySchema).and(
    type('unknown').describe(
      '<p>If your job is being created in one of the US regions, you have the option of specifying what size Snow device you\'d like for this job. In all other regions, Snowballs come with 80 TB in storage capacity.</p> <p>For more information, see "https://docs.aws.amazon.com/snowball/latest/snowcone-guide/snow-device-types.html" (Snow Family Devices and Capacity) in the <i>Snowcone User Guide</i> or "https://docs.aws.amazon.com/snowball/latest/developer-guide/snow-device-types.html" (Snow Family Devices and Capacity) in the <i>Snowcone User Guide</i>.</p>',
    ),
  ),
  'ShippingOption?': type(ShippingOptionSchema).and(
    type('unknown').describe(
      "<p>The shipping speed for this job. This speed doesn't dictate how soon you'll get the Snow device, rather it represents how quickly the Snow device moves to its destination while in transit. Regional shipping speeds are as follows:</p> <ul> <li> <p>In Australia, you have access to express shipping. Typically, Snow devices shipped express are delivered in about a day.</p> </li> <li> <p>In the European Union (EU), you have access to express shipping. Typically, Snow devices shipped express are delivered in about a day. In addition, most countries in the EU have access to standard shipping, which typically takes less than a week, one way.</p> </li> <li> <p>In India, Snow devices are delivered in one to seven days.</p> </li> <li> <p>In the US, you have access to one-day shipping and two-day shipping.</p> </li> </ul>",
    ),
  ),
  'Notification?': type(NotificationSchema).and(
    type('unknown').describe(
      'Defines the Amazon Simple Notification Service (Amazon SNS) notification settings for this job.',
    ),
  ),
  'ClusterId?': type(ClusterIdSchema).and(
    type('unknown').describe(
      "The ID of a cluster. If you're creating a job for a node in a cluster, you need to provide only this <code>clusterId</code> value. The other job attributes are inherited from the cluster.",
    ),
  ),
  'SnowballType?': type(SnowballTypeSchema).and(
    type('unknown').describe(
      '<p>The type of Snow Family devices to use for this job. </p> <note> <p>For cluster jobs, Amazon Web Services Snow Family currently supports only the <code>EDGE</code> device type.</p> </note> <p>The type of Amazon Web Services Snow device to use for this job. Currently, the only supported device type for cluster jobs is <code>EDGE</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/snowball/latest/developer-guide/device-differences.html">Snowball Edge Device Options</a> in the Snowball Edge Developer Guide.</p> <p>For more information, see "https://docs.aws.amazon.com/snowball/latest/snowcone-guide/snow-device-types.html" (Snow Family Devices and Capacity) in the <i>Snowcone User Guide</i> or "https://docs.aws.amazon.com/snowball/latest/developer-guide/snow-device-types.html" (Snow Family Devices and Capacity) in the <i>Snowcone User Guide</i>.</p>',
    ),
  ),
  'ForwardingAddressId?': type(AddressIdSchema).and(
    type('unknown').describe(
      'The forwarding address ID for a job. This field is not supported in most Regions.',
    ),
  ),
  'TaxDocuments?': type(TaxDocumentsSchema).and(
    type('unknown').describe('The tax documents required in your Amazon Web Services Region.'),
  ),
  'DeviceConfiguration?': type(DeviceConfigurationSchema).and(
    type('unknown').describe(
      '<p>Defines the device configuration for an Snowcone job.</p> <p>For more information, see "https://docs.aws.amazon.com/snowball/latest/snowcone-guide/snow-device-types.html" (Snow Family Devices and Capacity) in the <i>Snowcone User Guide</i> or "https://docs.aws.amazon.com/snowball/latest/developer-guide/snow-device-types.html" (Snow Family Devices and Capacity) in the <i>Snowcone User Guide</i>.</p>',
    ),
  ),
  'RemoteManagement?': type(RemoteManagementSchema).and(
    type('unknown').describe(
      'Allows you to securely operate and manage Snowcone devices remotely from outside of your internal network. When set to <code>INSTALLED_AUTOSTART</code>, remote management will automatically be available when the device arrives at your location. Otherwise, you need to use the Snowball Client to manage the device.',
    ),
  ),
  'LongTermPricingId?': type(LongTermPricingIdSchema).and(
    type('unknown').describe('The ID of the long-term pricing type for the device.'),
  ),
})

export type CreateJobRequest = typeof CreateJobRequestSchema.infer

export const ClusterLimitExceededExceptionSchema = type('unknown')

export type ClusterLimitExceededException = typeof ClusterLimitExceededExceptionSchema.infer

export const CreateLongTermPricingResultSchema = type({
  'LongTermPricingId?': type(LongTermPricingIdSchema).and(
    type('unknown').describe('The ID of the long-term pricing type for the device.'),
  ),
})

export type CreateLongTermPricingResult = typeof CreateLongTermPricingResultSchema.infer

export const LongTermPricingTypeSchema = type("'OneYear' | 'ThreeYear' | 'OneMonth'")

export type LongTermPricingType = typeof LongTermPricingTypeSchema.infer

export const JavaBooleanSchema = type('boolean')

export type JavaBoolean = typeof JavaBooleanSchema.infer

export const CreateLongTermPricingRequestSchema = type({
  LongTermPricingType: type(LongTermPricingTypeSchema).and(
    type('unknown').describe(
      'The type of long-term pricing option you want for the device, either 1-year or 3-year long-term pricing.',
    ),
  ),
  'IsLongTermPricingAutoRenew?': type(JavaBooleanSchema).and(
    type('unknown').describe(
      'Specifies whether the current long-term pricing type for the device should be renewed.',
    ),
  ),
  'SnowballType?': type(SnowballTypeSchema).and(
    type('unknown').describe(
      'The type of Snow Family devices to use for the long-term pricing job.',
    ),
  ),
})

export type CreateLongTermPricingRequest = typeof CreateLongTermPricingRequestSchema.infer

export const ShippingLabelStatusSchema = type("'InProgress' | 'TimedOut' | 'Succeeded' | 'Failed'")

export type ShippingLabelStatus = typeof ShippingLabelStatusSchema.infer

export const CreateReturnShippingLabelResultSchema = type({
  'Status?': type(ShippingLabelStatusSchema).and(
    type('unknown').describe(
      'The status information of the task on a Snow device that is being returned to Amazon Web Services.',
    ),
  ),
})

export type CreateReturnShippingLabelResult = typeof CreateReturnShippingLabelResultSchema.infer

export const CreateReturnShippingLabelRequestSchema = type({
  JobId: type(JobIdSchema).and(
    type('unknown').describe(
      'The ID for a job that you want to create the return shipping label for; for example, <code>JID123e4567-e89b-12d3-a456-426655440000</code>.',
    ),
  ),
  'ShippingOption?': type(ShippingOptionSchema).and(
    type('unknown').describe(
      "The shipping speed for a particular job. This speed doesn't dictate how soon the device is returned to Amazon Web Services. This speed represents how quickly it moves to its destination while in transit. Regional shipping speeds are as follows:",
    ),
  ),
})

export type CreateReturnShippingLabelRequest = typeof CreateReturnShippingLabelRequestSchema.infer

export const ConflictExceptionSchema = type('unknown')

export type ConflictException = typeof ConflictExceptionSchema.infer

export const ReturnShippingLabelAlreadyExistsExceptionSchema = type('unknown')

export type ReturnShippingLabelAlreadyExistsException =
  typeof ReturnShippingLabelAlreadyExistsExceptionSchema.infer

export const DescribeAddressResultSchema = type({
  'Address?': type(AddressSchema).and(
    type('unknown').describe(
      'The address that you want the Snow device(s) associated with a specific job to be shipped to.',
    ),
  ),
})

export type DescribeAddressResult = typeof DescribeAddressResultSchema.infer

export const DescribeAddressRequestSchema = type({
  AddressId: type(AddressIdSchema).and(
    type('unknown').describe('The automatically generated ID for a specific address.'),
  ),
})

export type DescribeAddressRequest = typeof DescribeAddressRequestSchema.infer

export const AddressListSchema = type(AddressSchema).array()

export type AddressList = typeof AddressListSchema.infer

export const DescribeAddressesResultSchema = type({
  'Addresses?': type(AddressListSchema).and(
    type('unknown').describe(
      'The Snow device shipping addresses that were created for this account.',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'HTTP requests are stateless. If you use the automatically generated <code>NextToken</code> value in your next <code>DescribeAddresses</code> call, your list of returned addresses will start from this point in the array.',
    ),
  ),
})

export type DescribeAddressesResult = typeof DescribeAddressesResultSchema.infer

export const ListLimitSchema = type('number.integer >= 0 & number.integer <= 100')

export type ListLimit = typeof ListLimitSchema.infer

export const DescribeAddressesRequestSchema = type({
  'MaxResults?': type(ListLimitSchema).and(
    type('unknown').describe('The number of <code>ADDRESS</code> objects to return.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'HTTP requests are stateless. To identify what object comes "next" in the list of <code>ADDRESS</code> objects, you have the option of specifying a value for <code>NextToken</code> as the starting point for your list of returned addresses.',
    ),
  ),
})

export type DescribeAddressesRequest = typeof DescribeAddressesRequestSchema.infer

export const InvalidNextTokenExceptionSchema = type('unknown')

export type InvalidNextTokenException = typeof InvalidNextTokenExceptionSchema.infer

export const ClusterStateSchema = type(
  "'AwaitingQuorum' | 'Pending' | 'InUse' | 'Complete' | 'Cancelled'",
)

export type ClusterState = typeof ClusterStateSchema.infer

export const ClusterMetadataSchema = type({
  'ClusterId?': type(StringSchema).and(
    type('unknown').describe('The automatically generated ID for a cluster.'),
  ),
  'Description?': type(StringSchema).and(
    type('unknown').describe('The optional description of the cluster.'),
  ),
  'KmsKeyARN?': type(KmsKeyARNSchema).and(
    type('unknown').describe(
      'The <code>KmsKeyARN</code> Amazon Resource Name (ARN) associated with this cluster. This ARN was created using the <a href="https://docs.aws.amazon.com/kms/latest/APIReference/API_CreateKey.html">CreateKey</a> API action in Key Management Service (KMS.',
    ),
  ),
  'RoleARN?': type(RoleARNSchema).and(
    type('unknown').describe(
      'The role ARN associated with this cluster. This ARN was created using the <a href="https://docs.aws.amazon.com/IAM/latest/APIReference/API_CreateRole.html">CreateRole</a> API action in Identity and Access Management (IAM).',
    ),
  ),
  'ClusterState?': type(ClusterStateSchema).and(
    type('unknown').describe('The current status of the cluster.'),
  ),
  'JobType?': type(JobTypeSchema).and(
    type('unknown').describe(
      'The type of job for this cluster. Currently, the only job type supported for clusters is <code>LOCAL_USE</code>.',
    ),
  ),
  'SnowballType?': type(SnowballTypeSchema).and(
    type('unknown').describe(
      '<p>The type of Snowcone device to use for this cluster. </p> <note> <p>For cluster jobs, Amazon Web Services Snow Family currently supports only the <code>EDGE</code> device type.</p> </note>',
    ),
  ),
  'CreationDate?': type(TimestampSchema).and(
    type('unknown').describe('The creation date for this cluster.'),
  ),
  'Resources?': type(JobResourceSchema).and(
    type('unknown').describe(
      'The arrays of <a>JobResource</a> objects that can include updated <a>S3Resource</a> objects or <a>LambdaResource</a> objects.',
    ),
  ),
  'AddressId?': type(AddressIdSchema).and(
    type('unknown').describe('The automatically generated ID for a specific address.'),
  ),
  'ShippingOption?': type(ShippingOptionSchema).and(
    type('unknown').describe(
      "<p>The shipping speed for each node in this cluster. This speed doesn't dictate how soon you'll get each device, rather it represents how quickly each device moves to its destination while in transit. Regional shipping speeds are as follows:</p> <ul> <li> <p>In Australia, you have access to express shipping. Typically, devices shipped express are delivered in about a day.</p> </li> <li> <p>In the European Union (EU), you have access to express shipping. Typically, Snow devices shipped express are delivered in about a day. In addition, most countries in the EU have access to standard shipping, which typically takes less than a week, one way.</p> </li> <li> <p>In India, Snow devices are delivered in one to seven days.</p> </li> <li> <p>In the US, you have access to one-day shipping and two-day shipping.</p> </li> </ul>",
    ),
  ),
  'Notification?': type(NotificationSchema).and(
    type('unknown').describe(
      'The Amazon Simple Notification Service (Amazon SNS) notification settings for this cluster.',
    ),
  ),
  'ForwardingAddressId?': type(AddressIdSchema).and(
    type('unknown').describe(
      'The ID of the address that you want a cluster shipped to, after it will be shipped to its primary address. This field is not supported in most regions.',
    ),
  ),
  'TaxDocuments?': type(TaxDocumentsSchema).and(
    type('unknown').describe('The tax documents required in your Amazon Web Services Region.'),
  ),
  'OnDeviceServiceConfiguration?': type(OnDeviceServiceConfigurationSchema).and(
    type('unknown').describe(
      'Represents metadata and configuration settings for services on an Amazon Web Services Snow Family device.',
    ),
  ),
}).describe('Contains metadata about a specific cluster.')

export type ClusterMetadata = typeof ClusterMetadataSchema.infer

export const DescribeClusterResultSchema = type({
  'ClusterMetadata?': type(ClusterMetadataSchema).and(
    type('unknown').describe(
      'Information about a specific cluster, including shipping information, cluster status, and other important metadata.',
    ),
  ),
})

export type DescribeClusterResult = typeof DescribeClusterResultSchema.infer

export const DescribeClusterRequestSchema = type({
  ClusterId: type(ClusterIdSchema).and(
    type('unknown').describe('The automatically generated ID for a cluster.'),
  ),
})

export type DescribeClusterRequest = typeof DescribeClusterRequestSchema.infer

export const ShipmentSchema = type({
  'Status?': type(StringSchema).and(type('unknown').describe('Status information for a shipment.')),
  'TrackingNumber?': type(StringSchema).and(
    type('unknown').describe(
      "<p>The tracking number for this job. Using this tracking number with your region's carrier's website, you can track a Snow device as the carrier transports it.</p> <p>For India, the carrier is Amazon Logistics. For all other regions, UPS is the carrier.</p>",
    ),
  ),
}).describe(
  'The <code>Status</code> and <code>TrackingNumber</code> information for an inbound or outbound shipment.',
)

export type Shipment = typeof ShipmentSchema.infer

export const ShippingDetailsSchema = type({
  'ShippingOption?': type(ShippingOptionSchema).and(
    type('unknown').describe(
      "<p>The shipping speed for a particular job. This speed doesn't dictate how soon you'll get the Snow device from the job's creation date. This speed represents how quickly it moves to its destination while in transit. Regional shipping speeds are as follows:</p> <ul> <li> <p>In Australia, you have access to express shipping. Typically, Snow devices shipped express are delivered in about a day.</p> </li> <li> <p>In the European Union (EU), you have access to express shipping. Typically, Snow devices shipped express are delivered in about a day. In addition, most countries in the EU have access to standard shipping, which typically takes less than a week, one way.</p> </li> <li> <p>In India, Snow devices are delivered in one to seven days.</p> </li> <li> <p>In the United States of America (US), you have access to one-day shipping and two-day shipping.</p> </li> </ul>",
    ),
  ),
  'InboundShipment?': type(ShipmentSchema).and(
    type('unknown').describe(
      'The <code>Status</code> and <code>TrackingNumber</code> values for a Snow device being returned to Amazon Web Services for a particular job.',
    ),
  ),
  'OutboundShipment?': type(ShipmentSchema).and(
    type('unknown').describe(
      'The <code>Status</code> and <code>TrackingNumber</code> values for a Snow device being delivered to the address that you specified for a particular job.',
    ),
  ),
}).describe(
  "A job's shipping information, including inbound and outbound tracking numbers and shipping speed options.",
)

export type ShippingDetails = typeof ShippingDetailsSchema.infer

export const LongSchema = type('number.integer')

export type Long = typeof LongSchema.infer

export const DataTransferSchema = type({
  'BytesTransferred?': type(LongSchema).and(
    type('unknown').describe(
      'The number of bytes transferred between a Snow device and Amazon S3.',
    ),
  ),
  'ObjectsTransferred?': type(LongSchema).and(
    type('unknown').describe(
      'The number of objects transferred between a Snow device and Amazon S3.',
    ),
  ),
  'TotalBytes?': type(LongSchema).and(
    type('unknown').describe(
      'The total bytes of data for a transfer between a Snow device and Amazon S3. This value is set to 0 (zero) until all the keys that will be transferred have been listed.',
    ),
  ),
  'TotalObjects?': type(LongSchema).and(
    type('unknown').describe(
      'The total number of objects for a transfer between a Snow device and Amazon S3. This value is set to 0 (zero) until all the keys that will be transferred have been listed.',
    ),
  ),
}).describe(
  "Defines the real-time status of a Snow device's data transfer while the device is at Amazon Web Services. This data is only available while a job has a <code>JobState</code> value of <code>InProgress</code>, for both import and export jobs.",
)

export type DataTransfer = typeof DataTransferSchema.infer

export const JobLogsSchema = type({
  'JobCompletionReportURI?': type(StringSchema).and(
    type('unknown').describe(
      'A link to an Amazon S3 presigned URL where the job completion report is located.',
    ),
  ),
  'JobSuccessLogURI?': type(StringSchema).and(
    type('unknown').describe(
      'A link to an Amazon S3 presigned URL where the job success log is located.',
    ),
  ),
  'JobFailureLogURI?': type(StringSchema).and(
    type('unknown').describe(
      'A link to an Amazon S3 presigned URL where the job failure log is located.',
    ),
  ),
}).describe(
  "<p>Contains job logs. Whenever a Snow device is used to import data into or export data out of Amazon S3, you'll have the option of downloading a PDF job report. Job logs are returned as a part of the response syntax of the <code>DescribeJob</code> action in the <code>JobMetadata</code> data type. The job logs can be accessed for up to 60 minutes after this request has been made. To access any of the job logs after 60 minutes have passed, you'll have to make another call to the <code>DescribeJob</code> action.</p> <p>For import jobs, the PDF job report becomes available at the end of the import process. For export jobs, your job report typically becomes available while the Snow device for your job part is being delivered to you.</p> <p>The job report provides you insight into the state of your Amazon S3 data transfer. The report includes details about your job or job part for your records.</p> <p>For deeper visibility into the status of your transferred objects, you can look at the two associated logs: a success log and a failure log. The logs are saved in comma-separated value (CSV) format, and the name of each log includes the ID of the job or job part that the log describes.</p>",
)

export type JobLogs = typeof JobLogsSchema.infer

export const JobMetadataSchema = type({
  'JobId?': type(StringSchema).and(
    type('unknown').describe(
      'The automatically generated ID for a job, for example <code>JID123e4567-e89b-12d3-a456-426655440000</code>.',
    ),
  ),
  'JobState?': type(JobStateSchema).and(
    type('unknown').describe('The current status of the jobs.'),
  ),
  'JobType?': type(JobTypeSchema).and(type('unknown').describe('The type of job.')),
  'SnowballType?': type(SnowballTypeSchema).and(
    type('unknown').describe('The type of device used with this job.'),
  ),
  'CreationDate?': type(TimestampSchema).and(
    type('unknown').describe('The creation date for this job.'),
  ),
  'Resources?': type(JobResourceSchema).and(
    type('unknown').describe(
      'An array of <code>S3Resource</code> objects. Each <code>S3Resource</code> object represents an Amazon S3 bucket that your transferred data will be exported from or imported into.',
    ),
  ),
  'Description?': type(StringSchema).and(
    type('unknown').describe('The description of the job, provided at job creation.'),
  ),
  'KmsKeyARN?': type(KmsKeyARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) for the Key Management Service (KMS) key associated with this job. This ARN was created using the <a href="https://docs.aws.amazon.com/kms/latest/APIReference/API_CreateKey.html">CreateKey</a> API action in KMS.',
    ),
  ),
  'RoleARN?': type(RoleARNSchema).and(
    type('unknown').describe(
      'The role ARN associated with this job. This ARN was created using the <a href="https://docs.aws.amazon.com/IAM/latest/APIReference/API_CreateRole.html">CreateRole</a> API action in Identity and Access Management.',
    ),
  ),
  'AddressId?': type(AddressIdSchema).and(
    type('unknown').describe('The ID for the address that you want the Snow device shipped to.'),
  ),
  'ShippingDetails?': type(ShippingDetailsSchema).and(
    type('unknown').describe(
      "A job's shipping information, including inbound and outbound tracking numbers and shipping speed options.",
    ),
  ),
  'SnowballCapacityPreference?': type(SnowballCapacitySchema).and(
    type('unknown').describe(
      '<p>The Snow device capacity preference for this job, specified at job creation. In US regions, you can choose between 50 TB and 80 TB Snowballs. All other regions use 80 TB capacity Snowballs.</p> <p>For more information, see "https://docs.aws.amazon.com/snowball/latest/snowcone-guide/snow-device-types.html" (Snow Family Devices and Capacity) in the <i>Snowcone User Guide</i> or "https://docs.aws.amazon.com/snowball/latest/developer-guide/snow-device-types.html" (Snow Family Devices and Capacity) in the <i>Snowcone User Guide</i>.</p>',
    ),
  ),
  'Notification?': type(NotificationSchema).and(
    type('unknown').describe(
      'The Amazon Simple Notification Service (Amazon SNS) notification settings associated with a specific job. The <code>Notification</code> object is returned as a part of the response syntax of the <code>DescribeJob</code> action in the <code>JobMetadata</code> data type.',
    ),
  ),
  'DataTransferProgress?': type(DataTransferSchema).and(
    type('unknown').describe(
      "A value that defines the real-time status of a Snow device's data transfer while the device is at Amazon Web Services. This data is only available while a job has a <code>JobState</code> value of <code>InProgress</code>, for both import and export jobs.",
    ),
  ),
  'JobLogInfo?': type(JobLogsSchema).and(
    type('unknown').describe(
      'Links to Amazon S3 presigned URLs for the job report and logs. For import jobs, the PDF job report becomes available at the end of the import process. For export jobs, your job report typically becomes available while the Snow device for your job part is being delivered to you.',
    ),
  ),
  'ClusterId?': type(StringSchema).and(
    type('unknown').describe(
      'The 39-character ID for the cluster, for example <code>CID123e4567-e89b-12d3-a456-426655440000</code>.',
    ),
  ),
  'ForwardingAddressId?': type(AddressIdSchema).and(
    type('unknown').describe(
      'The ID of the address that you want a job shipped to, after it will be shipped to its primary address. This field is not supported in most regions.',
    ),
  ),
  'TaxDocuments?': type(TaxDocumentsSchema).and(
    type('unknown').describe(
      'The metadata associated with the tax documents required in your Amazon Web Services Region.',
    ),
  ),
  'DeviceConfiguration?': DeviceConfigurationSchema,
  'RemoteManagement?': type(RemoteManagementSchema).and(
    type('unknown').describe(
      'Allows you to securely operate and manage Snowcone devices remotely from outside of your internal network. When set to <code>INSTALLED_AUTOSTART</code>, remote management will automatically be available when the device arrives at your location. Otherwise, you need to use the Snowball Client to manage the device.',
    ),
  ),
  'LongTermPricingId?': type(LongTermPricingIdSchema).and(
    type('unknown').describe('The ID of the long-term pricing type for the device.'),
  ),
  'OnDeviceServiceConfiguration?': type(OnDeviceServiceConfigurationSchema).and(
    type('unknown').describe(
      'Represents metadata and configuration settings for services on an Amazon Web Services Snow Family device.',
    ),
  ),
}).describe(
  'Contains information about a specific job including shipping information, job status, and other important metadata. This information is returned as a part of the response syntax of the <code>DescribeJob</code> action.',
)

export type JobMetadata = typeof JobMetadataSchema.infer

export const JobMetadataListSchema = type(JobMetadataSchema).array()

export type JobMetadataList = typeof JobMetadataListSchema.infer

export const DescribeJobResultSchema = type({
  'JobMetadata?': type(JobMetadataSchema).and(
    type('unknown').describe(
      'Information about a specific job, including shipping information, job status, and other important metadata.',
    ),
  ),
  'SubJobMetadata?': type(JobMetadataListSchema).and(
    type('unknown').describe(
      'Information about a specific job part (in the case of an export job), including shipping information, job status, and other important metadata.',
    ),
  ),
})

export type DescribeJobResult = typeof DescribeJobResultSchema.infer

export const DescribeJobRequestSchema = type({
  JobId: type(JobIdSchema).and(
    type('unknown').describe(
      'The automatically generated ID for a job, for example <code>JID123e4567-e89b-12d3-a456-426655440000</code>.',
    ),
  ),
})

export type DescribeJobRequest = typeof DescribeJobRequestSchema.infer

export const DescribeReturnShippingLabelResultSchema = type({
  'Status?': type(ShippingLabelStatusSchema).and(
    type('unknown').describe(
      'The status information of the task on a Snow device that is being returned to Amazon Web Services.',
    ),
  ),
  'ExpirationDate?': type(TimestampSchema).and(
    type('unknown').describe('The expiration date of the current return shipping label.'),
  ),
  'ReturnShippingLabelURI?': type(StringSchema).and(
    type('unknown').describe(
      'The pre-signed Amazon S3 URI used to download the return shipping label.',
    ),
  ),
})

export type DescribeReturnShippingLabelResult = typeof DescribeReturnShippingLabelResultSchema.infer

export const DescribeReturnShippingLabelRequestSchema = type({
  JobId: type(JobIdSchema).and(
    type('unknown').describe(
      'The automatically generated ID for a job, for example <code>JID123e4567-e89b-12d3-a456-426655440000</code>.',
    ),
  ),
})

export type DescribeReturnShippingLabelRequest =
  typeof DescribeReturnShippingLabelRequestSchema.infer

export const GetJobManifestResultSchema = type({
  'ManifestURI?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon S3 presigned URL for the manifest file associated with the specified <code>JobId</code> value.',
    ),
  ),
})

export type GetJobManifestResult = typeof GetJobManifestResultSchema.infer

export const GetJobManifestRequestSchema = type({
  JobId: type(JobIdSchema).and(
    type('unknown').describe(
      'The ID for a job that you want to get the manifest file for, for example <code>JID123e4567-e89b-12d3-a456-426655440000</code>.',
    ),
  ),
})

export type GetJobManifestRequest = typeof GetJobManifestRequestSchema.infer

export const GetJobUnlockCodeResultSchema = type({
  'UnlockCode?': type(StringSchema).and(
    type('unknown').describe(
      'The <code>UnlockCode</code> value for the specified job. The <code>UnlockCode</code> value can be accessed for up to 360 days after the job has been created.',
    ),
  ),
})

export type GetJobUnlockCodeResult = typeof GetJobUnlockCodeResultSchema.infer

export const GetJobUnlockCodeRequestSchema = type({
  JobId: type(JobIdSchema).and(
    type('unknown').describe(
      'The ID for the job that you want to get the <code>UnlockCode</code> value for, for example <code>JID123e4567-e89b-12d3-a456-426655440000</code>.',
    ),
  ),
})

export type GetJobUnlockCodeRequest = typeof GetJobUnlockCodeRequestSchema.infer

export const IntegerSchema = type('number.integer')

export type Integer = typeof IntegerSchema.infer

export const GetSnowballUsageResultSchema = type({
  'SnowballLimit?': type(IntegerSchema).and(
    type('unknown').describe(
      'The service limit for number of Snow devices this account can have at once. The default service limit is 1 (one).',
    ),
  ),
  'SnowballsInUse?': type(IntegerSchema).and(
    type('unknown').describe('The number of Snow devices that this account is currently using.'),
  ),
})

export type GetSnowballUsageResult = typeof GetSnowballUsageResultSchema.infer

export const GetSnowballUsageRequestSchema = type({})

export type GetSnowballUsageRequest = typeof GetSnowballUsageRequestSchema.infer

export const GetSoftwareUpdatesResultSchema = type({
  'UpdatesURI?': type(StringSchema).and(
    type('unknown').describe(
      "The Amazon S3 presigned URL for the update file associated with the specified <code>JobId</code> value. The software update will be available for 2 days after this request is made. To access an update after the 2 days have passed, you'll have to make another call to <code>GetSoftwareUpdates</code>.",
    ),
  ),
})

export type GetSoftwareUpdatesResult = typeof GetSoftwareUpdatesResultSchema.infer

export const GetSoftwareUpdatesRequestSchema = type({
  JobId: type(JobIdSchema).and(
    type('unknown').describe(
      'The ID for a job that you want to get the software update file for, for example <code>JID123e4567-e89b-12d3-a456-426655440000</code>.',
    ),
  ),
})

export type GetSoftwareUpdatesRequest = typeof GetSoftwareUpdatesRequestSchema.infer

export const ListClusterJobsResultSchema = type({
  'JobListEntries?': type(JobListEntryListSchema).and(
    type('unknown').describe(
      "Each <code>JobListEntry</code> object contains a job's state, a job's ID, and a value that indicates whether the job is a job part, in the case of export jobs. ",
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'HTTP requests are stateless. If you use the automatically generated <code>NextToken</code> value in your next <code>ListClusterJobsResult</code> call, your list of returned jobs will start from this point in the array.',
    ),
  ),
})

export type ListClusterJobsResult = typeof ListClusterJobsResultSchema.infer

export const ListClusterJobsRequestSchema = type({
  ClusterId: type(ClusterIdSchema).and(
    type('unknown').describe(
      'The 39-character ID for the cluster that you want to list, for example <code>CID123e4567-e89b-12d3-a456-426655440000</code>.',
    ),
  ),
  'MaxResults?': type(ListLimitSchema).and(
    type('unknown').describe('The number of <code>JobListEntry</code> objects to return.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'HTTP requests are stateless. To identify what object comes "next" in the list of <code>JobListEntry</code> objects, you have the option of specifying <code>NextToken</code> as the starting point for your returned list.',
    ),
  ),
})

export type ListClusterJobsRequest = typeof ListClusterJobsRequestSchema.infer

export const ClusterListEntrySchema = type({
  'ClusterId?': type(StringSchema).and(
    type('unknown').describe(
      'The 39-character ID for the cluster that you want to list, for example <code>CID123e4567-e89b-12d3-a456-426655440000</code>.',
    ),
  ),
  'ClusterState?': type(ClusterStateSchema).and(
    type('unknown').describe(
      'The current state of this cluster. For information about the state of a specific node, see <a>JobListEntry$JobState</a>.',
    ),
  ),
  'CreationDate?': type(TimestampSchema).and(
    type('unknown').describe('The creation date for this cluster.'),
  ),
  'Description?': type(StringSchema).and(
    type('unknown').describe(
      'Defines an optional description of the cluster, for example <code>Environmental Data Cluster-01</code>.',
    ),
  ),
}).describe("Contains a cluster's state, a cluster's ID, and other important information.")

export type ClusterListEntry = typeof ClusterListEntrySchema.infer

export const ClusterListEntryListSchema = type(ClusterListEntrySchema).array()

export type ClusterListEntryList = typeof ClusterListEntryListSchema.infer

export const ListClustersResultSchema = type({
  'ClusterListEntries?': type(ClusterListEntryListSchema).and(
    type('unknown').describe(
      "Each <code>ClusterListEntry</code> object contains a cluster's state, a cluster's ID, and other important status information.",
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'HTTP requests are stateless. If you use the automatically generated <code>NextToken</code> value in your next <code>ClusterListEntry</code> call, your list of returned clusters will start from this point in the array.',
    ),
  ),
})

export type ListClustersResult = typeof ListClustersResultSchema.infer

export const ListClustersRequestSchema = type({
  'MaxResults?': type(ListLimitSchema).and(
    type('unknown').describe('The number of <code>ClusterListEntry</code> objects to return.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'HTTP requests are stateless. To identify what object comes "next" in the list of <code>ClusterListEntry</code> objects, you have the option of specifying <code>NextToken</code> as the starting point for your returned list.',
    ),
  ),
})

export type ListClustersRequest = typeof ListClustersRequestSchema.infer

export const CompatibleImageSchema = type({
  'AmiId?': type(StringSchema).and(
    type('unknown').describe('The unique identifier for an individual Snow device AMI.'),
  ),
  'Name?': type(StringSchema).and(
    type('unknown').describe('The optional name of a compatible image.'),
  ),
}).describe(
  "A JSON-formatted object that describes a compatible Amazon Machine Image (AMI), including the ID and name for a Snow device AMI. This AMI is compatible with the device's physical hardware requirements, and it should be able to be run in an SBE1 instance on the device.",
)

export type CompatibleImage = typeof CompatibleImageSchema.infer

export const CompatibleImageListSchema = type(CompatibleImageSchema).array()

export type CompatibleImageList = typeof CompatibleImageListSchema.infer

export const ListCompatibleImagesResultSchema = type({
  'CompatibleImages?': type(CompatibleImageListSchema).and(
    type('unknown').describe(
      'A JSON-formatted object that describes a compatible AMI, including the ID and name for a Snow device AMI.',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'Because HTTP requests are stateless, this is the starting point for your next list of returned images.',
    ),
  ),
})

export type ListCompatibleImagesResult = typeof ListCompatibleImagesResultSchema.infer

export const ListCompatibleImagesRequestSchema = type({
  'MaxResults?': type(ListLimitSchema).and(
    type('unknown').describe(
      'The maximum number of results for the list of compatible images. Currently, a Snowball Edge device can store 10 AMIs.',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'HTTP requests are stateless. To identify what object comes "next" in the list of compatible images, you can specify a value for <code>NextToken</code> as the starting point for your list of returned images.',
    ),
  ),
})

export type ListCompatibleImagesRequest = typeof ListCompatibleImagesRequestSchema.infer

export const ListJobsResultSchema = type({
  'JobListEntries?': type(JobListEntryListSchema).and(
    type('unknown').describe(
      "Each <code>JobListEntry</code> object contains a job's state, a job's ID, and a value that indicates whether the job is a job part, in the case of export jobs. ",
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'HTTP requests are stateless. If you use this automatically generated <code>NextToken</code> value in your next <code>ListJobs</code> call, your returned <code>JobListEntry</code> objects will start from this point in the array.',
    ),
  ),
})

export type ListJobsResult = typeof ListJobsResultSchema.infer

export const ListJobsRequestSchema = type({
  'MaxResults?': type(ListLimitSchema).and(
    type('unknown').describe('The number of <code>JobListEntry</code> objects to return.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'HTTP requests are stateless. To identify what object comes "next" in the list of <code>JobListEntry</code> objects, you have the option of specifying <code>NextToken</code> as the starting point for your returned list.',
    ),
  ),
})

export type ListJobsRequest = typeof ListJobsRequestSchema.infer

export const LongTermPricingAssociatedJobIdListSchema = type(JobIdSchema).array()

export type LongTermPricingAssociatedJobIdList =
  typeof LongTermPricingAssociatedJobIdListSchema.infer

export const LongTermPricingListEntrySchema = type({
  'LongTermPricingId?': type(LongTermPricingIdSchema).and(
    type('unknown').describe('The ID of the long-term pricing type for the device.'),
  ),
  'LongTermPricingEndDate?': type(TimestampSchema).and(
    type('unknown').describe('The end date the long-term pricing contract.'),
  ),
  'LongTermPricingStartDate?': type(TimestampSchema).and(
    type('unknown').describe('The start date of the long-term pricing contract.'),
  ),
  'LongTermPricingType?': type(LongTermPricingTypeSchema).and(
    type('unknown').describe('The type of long-term pricing that was selected for the device.'),
  ),
  'CurrentActiveJob?': type(JobIdSchema).and(
    type('unknown').describe('The current active jobs on the device the long-term pricing type.'),
  ),
  'ReplacementJob?': type(JobIdSchema).and(
    type('unknown').describe(
      'A new device that replaces a device that is ordered with long-term pricing.',
    ),
  ),
  'IsLongTermPricingAutoRenew?': type(JavaBooleanSchema).and(
    type('unknown').describe(
      'If set to <code>true</code>, specifies that the current long-term pricing type for the device should be automatically renewed before the long-term pricing contract expires.',
    ),
  ),
  'LongTermPricingStatus?': type(StringSchema).and(
    type('unknown').describe('The status of the long-term pricing type.'),
  ),
  'SnowballType?': type(SnowballTypeSchema).and(
    type('unknown').describe(
      'The type of Snow Family devices associated with this long-term pricing job.',
    ),
  ),
  'JobIds?': type(LongTermPricingAssociatedJobIdListSchema).and(
    type('unknown').describe(
      'The IDs of the jobs that are associated with a long-term pricing type.',
    ),
  ),
}).describe(
  'Each <code>LongTermPricingListEntry</code> object contains information about a long-term pricing type.',
)

export type LongTermPricingListEntry = typeof LongTermPricingListEntrySchema.infer

export const LongTermPricingEntryListSchema = type(LongTermPricingListEntrySchema).array()

export type LongTermPricingEntryList = typeof LongTermPricingEntryListSchema.infer

export const ListLongTermPricingResultSchema = type({
  'LongTermPricingEntries?': type(LongTermPricingEntryListSchema).and(
    type('unknown').describe(
      'Each <code>LongTermPricingEntry</code> object contains a status, ID, and other information about the <code>LongTermPricing</code> type. ',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'Because HTTP requests are stateless, this is the starting point for your next list of returned <code>ListLongTermPricing</code> list.',
    ),
  ),
})

export type ListLongTermPricingResult = typeof ListLongTermPricingResultSchema.infer

export const ListLongTermPricingRequestSchema = type({
  'MaxResults?': type(ListLimitSchema).and(
    type('unknown').describe(
      'The maximum number of <code>ListLongTermPricing</code> objects to return.',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'Because HTTP requests are stateless, this is the starting point for your next list of <code>ListLongTermPricing</code> to return.',
    ),
  ),
})

export type ListLongTermPricingRequest = typeof ListLongTermPricingRequestSchema.infer

export const ServiceVersionSchema = type({
  'Version?': type(StringSchema).and(
    type('unknown').describe('The version number of the requested service.'),
  ),
}).describe('The version of the requested service.')

export type ServiceVersion = typeof ServiceVersionSchema.infer

export const ServiceVersionListSchema = type(ServiceVersionSchema).array()

export type ServiceVersionList = typeof ServiceVersionListSchema.infer

export const ServiceNameSchema = type("'KUBERNETES' | 'EKS_ANYWHERE'")

export type ServiceName = typeof ServiceNameSchema.infer

export const DependentServiceSchema = type({
  'ServiceName?': type(ServiceNameSchema).and(
    type('unknown').describe('The name of the dependent service.'),
  ),
  'ServiceVersion?': type(ServiceVersionSchema).and(
    type('unknown').describe('The version of the dependent service.'),
  ),
}).describe('The name and version of the service dependant on the requested service.')

export type DependentService = typeof DependentServiceSchema.infer

export const DependentServiceListSchema = type(DependentServiceSchema).array()

export type DependentServiceList = typeof DependentServiceListSchema.infer

export const ListServiceVersionsResultSchema = type({
  ServiceVersions: type(ServiceVersionListSchema).and(
    type('unknown').describe('A list of supported versions.'),
  ),
  ServiceName: type(ServiceNameSchema).and(
    type('unknown').describe(
      'The name of the service for which the system provided supported versions.',
    ),
  ),
  'DependentServices?': type(DependentServiceListSchema).and(
    type('unknown').describe(
      'A list of names and versions of dependant services of the service for which the system provided supported versions.',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'Because HTTP requests are stateless, this is the starting point of the next list of returned <code>ListServiceVersionsResult</code> results.',
    ),
  ),
})

export type ListServiceVersionsResult = typeof ListServiceVersionsResultSchema.infer

export const ListServiceVersionsRequestSchema = type({
  ServiceName: type(ServiceNameSchema).and(
    type('unknown').describe(
      "The name of the service for which you're requesting supported versions.",
    ),
  ),
  'DependentServices?': type(DependentServiceListSchema).and(
    type('unknown').describe(
      'A list of names and versions of dependant services of the requested service.',
    ),
  ),
  'MaxResults?': type(ListLimitSchema).and(
    type('unknown').describe(
      'The maximum number of <code>ListServiceVersions</code> objects to return.',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'Because HTTP requests are stateless, this is the starting point for the next list of returned <code>ListServiceVersionsRequest</code> versions.',
    ),
  ),
})

export type ListServiceVersionsRequest = typeof ListServiceVersionsRequestSchema.infer

export const UpdateClusterResultSchema = type({})

export type UpdateClusterResult = typeof UpdateClusterResultSchema.infer

export const UpdateClusterRequestSchema = type({
  ClusterId: type(ClusterIdSchema).and(
    type('unknown').describe(
      'The cluster ID of the cluster that you want to update, for example <code>CID123e4567-e89b-12d3-a456-426655440000</code>.',
    ),
  ),
  'RoleARN?': type(RoleARNSchema).and(
    type('unknown').describe(
      'The new role Amazon Resource Name (ARN) that you want to associate with this cluster. To create a role ARN, use the <a href="https://docs.aws.amazon.com/IAM/latest/APIReference/API_CreateRole.html">CreateRole</a> API action in Identity and Access Management (IAM).',
    ),
  ),
  'Description?': type(StringSchema).and(
    type('unknown').describe('The updated description of this cluster.'),
  ),
  'Resources?': type(JobResourceSchema).and(
    type('unknown').describe(
      'The updated arrays of <a>JobResource</a> objects that can include updated <a>S3Resource</a> objects or <a>LambdaResource</a> objects.',
    ),
  ),
  'OnDeviceServiceConfiguration?': type(OnDeviceServiceConfigurationSchema).and(
    type('unknown').describe(
      'Specifies the service or services on the Snow Family device that your transferred data will be exported from or imported into. Amazon Web Services Snow Family device clusters support Amazon S3 and NFS (Network File System).',
    ),
  ),
  'AddressId?': type(AddressIdSchema).and(
    type('unknown').describe('The ID of the updated <a>Address</a> object.'),
  ),
  'ShippingOption?': type(ShippingOptionSchema).and(
    type('unknown').describe(
      "The updated shipping option value of this cluster's <a>ShippingDetails</a> object.",
    ),
  ),
  'Notification?': type(NotificationSchema).and(
    type('unknown').describe('The new or updated <a>Notification</a> object.'),
  ),
  'ForwardingAddressId?': type(AddressIdSchema).and(
    type('unknown').describe(
      'The updated ID for the forwarding address for a cluster. This field is not supported in most regions.',
    ),
  ),
})

export type UpdateClusterRequest = typeof UpdateClusterRequestSchema.infer

export const UpdateJobResultSchema = type({})

export type UpdateJobResult = typeof UpdateJobResultSchema.infer

export const UpdateJobRequestSchema = type({
  JobId: type(JobIdSchema).and(
    type('unknown').describe(
      'The job ID of the job that you want to update, for example <code>JID123e4567-e89b-12d3-a456-426655440000</code>.',
    ),
  ),
  'RoleARN?': type(RoleARNSchema).and(
    type('unknown').describe(
      'The new role Amazon Resource Name (ARN) that you want to associate with this job. To create a role ARN, use the <a href="https://docs.aws.amazon.com/IAM/latest/APIReference/API_CreateRole.html">CreateRole</a>Identity and Access Management (IAM) API action.',
    ),
  ),
  'Notification?': type(NotificationSchema).and(
    type('unknown').describe('The new or updated <a>Notification</a> object.'),
  ),
  'Resources?': type(JobResourceSchema).and(
    type('unknown').describe(
      'The updated <code>JobResource</code> object, or the updated <a>JobResource</a> object. ',
    ),
  ),
  'OnDeviceServiceConfiguration?': type(OnDeviceServiceConfigurationSchema).and(
    type('unknown').describe(
      'Specifies the service or services on the Snow Family device that your transferred data will be exported from or imported into. Amazon Web Services Snow Family supports Amazon S3 and NFS (Network File System) and the Amazon Web Services Storage Gateway service Tape Gateway type.',
    ),
  ),
  'AddressId?': type(AddressIdSchema).and(
    type('unknown').describe('The ID of the updated <a>Address</a> object.'),
  ),
  'ShippingOption?': type(ShippingOptionSchema).and(
    type('unknown').describe(
      "The updated shipping option value of this job's <a>ShippingDetails</a> object.",
    ),
  ),
  'Description?': type(StringSchema).and(
    type('unknown').describe("The updated description of this job's <a>JobMetadata</a> object."),
  ),
  'SnowballCapacityPreference?': type(SnowballCapacitySchema).and(
    type('unknown').describe(
      '<p>The updated <code>SnowballCapacityPreference</code> of this job\'s <a>JobMetadata</a> object. The 50 TB Snowballs are only available in the US regions.</p> <p>For more information, see "https://docs.aws.amazon.com/snowball/latest/snowcone-guide/snow-device-types.html" (Snow Family Devices and Capacity) in the <i>Snowcone User Guide</i> or "https://docs.aws.amazon.com/snowball/latest/developer-guide/snow-device-types.html" (Snow Family Devices and Capacity) in the <i>Snowcone User Guide</i>.</p>',
    ),
  ),
  'ForwardingAddressId?': type(AddressIdSchema).and(
    type('unknown').describe(
      'The updated ID for the forwarding address for a job. This field is not supported in most regions.',
    ),
  ),
})

export type UpdateJobRequest = typeof UpdateJobRequestSchema.infer

export const UpdateJobShipmentStateResultSchema = type({})

export type UpdateJobShipmentStateResult = typeof UpdateJobShipmentStateResultSchema.infer

export const ShipmentStateSchema = type("'RECEIVED' | 'RETURNED'")

export type ShipmentState = typeof ShipmentStateSchema.infer

export const UpdateJobShipmentStateRequestSchema = type({
  JobId: type(JobIdSchema).and(
    type('unknown').describe(
      'The job ID of the job whose shipment date you want to update, for example <code>JID123e4567-e89b-12d3-a456-426655440000</code>.',
    ),
  ),
  ShipmentState: type(ShipmentStateSchema).and(
    type('unknown').describe(
      '<p>The state of a device when it is being shipped. </p> <p>Set to <code>RECEIVED</code> when the device arrives at your location.</p> <p>Set to <code>RETURNED</code> when you have returned the device to Amazon Web Services.</p>',
    ),
  ),
})

export type UpdateJobShipmentStateRequest = typeof UpdateJobShipmentStateRequestSchema.infer

export const UpdateLongTermPricingResultSchema = type({})

export type UpdateLongTermPricingResult = typeof UpdateLongTermPricingResultSchema.infer

export const UpdateLongTermPricingRequestSchema = type({
  LongTermPricingId: type(LongTermPricingIdSchema).and(
    type('unknown').describe('The ID of the long-term pricing type for the device.'),
  ),
  'ReplacementJob?': type(JobIdSchema).and(
    type('unknown').describe(
      'Specifies that a device that is ordered with long-term pricing should be replaced with a new device.',
    ),
  ),
  'IsLongTermPricingAutoRenew?': type(JavaBooleanSchema).and(
    type('unknown').describe(
      'If set to <code>true</code>, specifies that the current long-term pricing type for the device should be automatically renewed before the long-term pricing contract expires.',
    ),
  ),
})

export type UpdateLongTermPricingRequest = typeof UpdateLongTermPricingRequestSchema.infer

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

export const postXAmzTargetAWSIESnowballJobManagementServiceCancelClusterHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSIESnowballJobManagementService.CancelCluster'",
    })['~standard'],
  },
  json: { '~standard': CancelClusterRequestSchema['~standard'] },
  response: { '~standard': CancelClusterResultSchema['~standard'] },
})

export const postXAmzTargetAWSIESnowballJobManagementServiceCancelJobHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSIESnowballJobManagementService.CancelJob'",
    })['~standard'],
  },
  json: { '~standard': CancelJobRequestSchema['~standard'] },
  response: { '~standard': CancelJobResultSchema['~standard'] },
})

export const postXAmzTargetAWSIESnowballJobManagementServiceCreateAddressHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSIESnowballJobManagementService.CreateAddress'",
    })['~standard'],
  },
  json: { '~standard': CreateAddressRequestSchema['~standard'] },
  response: { '~standard': CreateAddressResultSchema['~standard'] },
})

export const postXAmzTargetAWSIESnowballJobManagementServiceCreateClusterHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSIESnowballJobManagementService.CreateCluster'",
    })['~standard'],
  },
  json: { '~standard': CreateClusterRequestSchema['~standard'] },
  response: { '~standard': CreateClusterResultSchema['~standard'] },
})

export const postXAmzTargetAWSIESnowballJobManagementServiceCreateJobHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSIESnowballJobManagementService.CreateJob'",
    })['~standard'],
  },
  json: { '~standard': CreateJobRequestSchema['~standard'] },
  response: { '~standard': CreateJobResultSchema['~standard'] },
})

export const postXAmzTargetAWSIESnowballJobManagementServiceCreateLongTermPricingHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSIESnowballJobManagementService.CreateLongTermPricing'",
      })['~standard'],
    },
    json: { '~standard': CreateLongTermPricingRequestSchema['~standard'] },
    response: { '~standard': CreateLongTermPricingResultSchema['~standard'] },
  })

export const postXAmzTargetAWSIESnowballJobManagementServiceCreateReturnShippingLabelHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSIESnowballJobManagementService.CreateReturnShippingLabel'",
      })['~standard'],
    },
    json: { '~standard': CreateReturnShippingLabelRequestSchema['~standard'] },
    response: { '~standard': CreateReturnShippingLabelResultSchema['~standard'] },
  })

export const postXAmzTargetAWSIESnowballJobManagementServiceDescribeAddressHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSIESnowballJobManagementService.DescribeAddress'",
    })['~standard'],
  },
  json: { '~standard': DescribeAddressRequestSchema['~standard'] },
  response: { '~standard': DescribeAddressResultSchema['~standard'] },
})

export const postXAmzTargetAWSIESnowballJobManagementServiceDescribeAddressesHandler =
  defineHandler({
    query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSIESnowballJobManagementService.DescribeAddresses'",
      })['~standard'],
    },
    json: { '~standard': DescribeAddressesRequestSchema['~standard'] },
    response: { '~standard': DescribeAddressesResultSchema['~standard'] },
  })

export const postXAmzTargetAWSIESnowballJobManagementServiceDescribeClusterHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSIESnowballJobManagementService.DescribeCluster'",
    })['~standard'],
  },
  json: { '~standard': DescribeClusterRequestSchema['~standard'] },
  response: { '~standard': DescribeClusterResultSchema['~standard'] },
})

export const postXAmzTargetAWSIESnowballJobManagementServiceDescribeJobHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSIESnowballJobManagementService.DescribeJob'",
    })['~standard'],
  },
  json: { '~standard': DescribeJobRequestSchema['~standard'] },
  response: { '~standard': DescribeJobResultSchema['~standard'] },
})

export const postXAmzTargetAWSIESnowballJobManagementServiceDescribeReturnShippingLabelHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSIESnowballJobManagementService.DescribeReturnShippingLabel'",
      })['~standard'],
    },
    json: { '~standard': DescribeReturnShippingLabelRequestSchema['~standard'] },
    response: { '~standard': DescribeReturnShippingLabelResultSchema['~standard'] },
  })

export const postXAmzTargetAWSIESnowballJobManagementServiceGetJobManifestHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSIESnowballJobManagementService.GetJobManifest'",
    })['~standard'],
  },
  json: { '~standard': GetJobManifestRequestSchema['~standard'] },
  response: { '~standard': GetJobManifestResultSchema['~standard'] },
})

export const postXAmzTargetAWSIESnowballJobManagementServiceGetJobUnlockCodeHandler = defineHandler(
  {
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSIESnowballJobManagementService.GetJobUnlockCode'",
      })['~standard'],
    },
    json: { '~standard': GetJobUnlockCodeRequestSchema['~standard'] },
    response: { '~standard': GetJobUnlockCodeResultSchema['~standard'] },
  },
)

export const postXAmzTargetAWSIESnowballJobManagementServiceGetSnowballUsageHandler = defineHandler(
  {
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSIESnowballJobManagementService.GetSnowballUsage'",
      })['~standard'],
    },
    json: { '~standard': GetSnowballUsageRequestSchema['~standard'] },
    response: { '~standard': GetSnowballUsageResultSchema['~standard'] },
  },
)

export const postXAmzTargetAWSIESnowballJobManagementServiceGetSoftwareUpdatesHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSIESnowballJobManagementService.GetSoftwareUpdates'",
      })['~standard'],
    },
    json: { '~standard': GetSoftwareUpdatesRequestSchema['~standard'] },
    response: { '~standard': GetSoftwareUpdatesResultSchema['~standard'] },
  })

export const postXAmzTargetAWSIESnowballJobManagementServiceListClusterJobsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSIESnowballJobManagementService.ListClusterJobs'",
    })['~standard'],
  },
  json: { '~standard': ListClusterJobsRequestSchema['~standard'] },
  response: { '~standard': ListClusterJobsResultSchema['~standard'] },
})

export const postXAmzTargetAWSIESnowballJobManagementServiceListClustersHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSIESnowballJobManagementService.ListClusters'",
    })['~standard'],
  },
  json: { '~standard': ListClustersRequestSchema['~standard'] },
  response: { '~standard': ListClustersResultSchema['~standard'] },
})

export const postXAmzTargetAWSIESnowballJobManagementServiceListCompatibleImagesHandler =
  defineHandler({
    query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSIESnowballJobManagementService.ListCompatibleImages'",
      })['~standard'],
    },
    json: { '~standard': ListCompatibleImagesRequestSchema['~standard'] },
    response: { '~standard': ListCompatibleImagesResultSchema['~standard'] },
  })

export const postXAmzTargetAWSIESnowballJobManagementServiceListJobsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSIESnowballJobManagementService.ListJobs'",
    })['~standard'],
  },
  json: { '~standard': ListJobsRequestSchema['~standard'] },
  response: { '~standard': ListJobsResultSchema['~standard'] },
})

export const postXAmzTargetAWSIESnowballJobManagementServiceListLongTermPricingHandler =
  defineHandler({
    query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSIESnowballJobManagementService.ListLongTermPricing'",
      })['~standard'],
    },
    json: { '~standard': ListLongTermPricingRequestSchema['~standard'] },
    response: { '~standard': ListLongTermPricingResultSchema['~standard'] },
  })

export const postXAmzTargetAWSIESnowballJobManagementServiceListServiceVersionsHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSIESnowballJobManagementService.ListServiceVersions'",
      })['~standard'],
    },
    json: { '~standard': ListServiceVersionsRequestSchema['~standard'] },
    response: { '~standard': ListServiceVersionsResultSchema['~standard'] },
  })

export const postXAmzTargetAWSIESnowballJobManagementServiceUpdateClusterHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSIESnowballJobManagementService.UpdateCluster'",
    })['~standard'],
  },
  json: { '~standard': UpdateClusterRequestSchema['~standard'] },
  response: { '~standard': UpdateClusterResultSchema['~standard'] },
})

export const postXAmzTargetAWSIESnowballJobManagementServiceUpdateJobHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSIESnowballJobManagementService.UpdateJob'",
    })['~standard'],
  },
  json: { '~standard': UpdateJobRequestSchema['~standard'] },
  response: { '~standard': UpdateJobResultSchema['~standard'] },
})

export const postXAmzTargetAWSIESnowballJobManagementServiceUpdateJobShipmentStateHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSIESnowballJobManagementService.UpdateJobShipmentState'",
      })['~standard'],
    },
    json: { '~standard': UpdateJobShipmentStateRequestSchema['~standard'] },
    response: { '~standard': UpdateJobShipmentStateResultSchema['~standard'] },
  })

export const postXAmzTargetAWSIESnowballJobManagementServiceUpdateLongTermPricingHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSIESnowballJobManagementService.UpdateLongTermPricing'",
      })['~standard'],
    },
    json: { '~standard': UpdateLongTermPricingRequestSchema['~standard'] },
    response: { '~standard': UpdateLongTermPricingResultSchema['~standard'] },
  })
