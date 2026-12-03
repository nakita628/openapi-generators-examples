import { t } from 'elysia'

export const CancelClusterResultSchema = t.Object({})

export const ClusterIdSchema = t.String({
  pattern: 'CID[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}',
  minLength: 39,
  maxLength: 39,
})

export const CancelClusterRequestSchema = t.Object(
  { ClusterId: t.Intersect([ClusterIdSchema, t.Unknown()]) },
  { title: 'CancelClusterRequest' },
)

export const KMSRequestFailedExceptionSchema = t.Unknown()

export const InvalidJobStateExceptionSchema = t.Unknown()

export const InvalidResourceExceptionSchema = t.Unknown()

export const CancelJobResultSchema = t.Object({})

export const JobIdSchema = t.String({
  pattern: '(M|J)ID[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}',
  minLength: 39,
  maxLength: 39,
})

export const CancelJobRequestSchema = t.Object(
  { JobId: t.Intersect([JobIdSchema, t.Unknown()]) },
  { title: 'CancelJobRequest' },
)

export const StringSchema = t.String({ pattern: '.*', minLength: 1, maxLength: 1024 })

export const CreateAddressResultSchema = t.Object(
  { AddressId: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { example: { AddressId: 'ADID1234ab12-3eec-4eb3-9be6-9374c10eb51b' } },
)

export const AddressIdSchema = t.String({
  pattern: 'ADID[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}',
  minLength: 40,
  maxLength: 40,
})

export const BooleanSchema = t.Boolean()

export const AddressSchema = t.Object(
  {
    AddressId: t.Optional(t.Intersect([AddressIdSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Company: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Street1: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Street2: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Street3: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    City: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    StateOrProvince: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PrefectureOrDistrict: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Landmark: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Country: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PostalCode: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PhoneNumber: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    IsRestricted: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    description:
      'The address that you want the Snow device(s) associated with a specific job to be shipped to. Addresses are validated at the time of creation. The address you provide must be located within the serviceable area of your region. Although no individual elements of the <code>Address</code> are required, if the address is invalid or unsupported, then an exception is thrown.',
  },
)

export const CreateAddressRequestSchema = t.Object(
  { Address: t.Intersect([AddressSchema, t.Unknown()]) },
  { title: 'CreateAddressRequest' },
)

export const InvalidAddressExceptionSchema = t.Unknown()

export const UnsupportedAddressExceptionSchema = t.Unknown()

export const JobStateSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const JobTypeSchema = t.UnionEnum(['IMPORT', 'EXPORT', 'LOCAL_USE'], { default: undefined })

export const SnowballTypeSchema = t.UnionEnum(
  ['STANDARD', 'EDGE', 'EDGE_C', 'EDGE_CG', 'EDGE_S', 'SNC1_HDD', 'SNC1_SSD', 'V3_5C', 'V3_5S'],
  { default: undefined },
)

export const TimestampSchema = t.Date()

export const JobListEntrySchema = t.Object(
  {
    JobId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    JobState: t.Optional(t.Intersect([JobStateSchema, t.Unknown()])),
    IsMaster: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    JobType: t.Optional(t.Intersect([JobTypeSchema, t.Unknown()])),
    SnowballType: t.Optional(t.Intersect([SnowballTypeSchema, t.Unknown()])),
    CreationDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      "Each <code>JobListEntry</code> object contains a job's state, a job's ID, and a value that indicates whether the job is a job part, in the case of an export job.",
  },
)

export const JobListEntryListSchema = t.Array(JobListEntrySchema)

export const CreateClusterResultSchema = t.Object(
  {
    ClusterId: t.Optional(t.Intersect([ClusterIdSchema, t.Unknown()])),
    JobListEntries: t.Optional(t.Intersect([JobListEntryListSchema, t.Unknown()])),
  },
  { example: { ClusterId: 'CID123e4567-e89b-12d3-a456-426655440000' } },
)

export const ResourceARNSchema = t.String({ pattern: 'arn:aws.*:*', maxLength: 255 })

export const KeyRangeSchema = t.Object(
  {
    BeginMarker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EndMarker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Contains a key range. For export jobs, a <code>S3Resource</code> object can have an optional <code>KeyRange</code> value. The length of the range is defined at job creation, and has either an inclusive <code>BeginMarker</code>, an inclusive <code>EndMarker</code>, or both. Ranges are UTF-8 binary sorted.',
  },
)

export const DeviceServiceNameSchema = t.UnionEnum(
  ['NFS_ON_DEVICE_SERVICE', 'S3_ON_DEVICE_SERVICE'],
  { default: undefined },
)

export const TransferOptionSchema = t.UnionEnum(['IMPORT', 'EXPORT', 'LOCAL_USE'], {
  default: undefined,
})

export const TargetOnDeviceServiceSchema = t.Object(
  {
    ServiceName: t.Optional(t.Intersect([DeviceServiceNameSchema, t.Unknown()])),
    TransferOption: t.Optional(t.Intersect([TransferOptionSchema, t.Unknown()])),
  },
  {
    description:
      'An object that represents the service or services on the Snow Family device that your transferred data will be exported from or imported into. Amazon Web Services Snow Family supports Amazon S3 and NFS (Network File System).',
  },
)

export const TargetOnDeviceServiceListSchema = t.Array(TargetOnDeviceServiceSchema)

export const S3ResourceSchema = t.Object(
  {
    BucketArn: t.Optional(t.Intersect([ResourceARNSchema, t.Unknown()])),
    KeyRange: t.Optional(t.Intersect([KeyRangeSchema, t.Unknown()])),
    TargetOnDeviceServices: t.Optional(t.Intersect([TargetOnDeviceServiceListSchema, t.Unknown()])),
  },
  {
    description:
      'Each <code>S3Resource</code> object represents an Amazon S3 bucket that your transferred data will be exported from or imported into. For export jobs, this object can have an optional <code>KeyRange</code> value. The length of the range is defined at job creation, and has either an inclusive <code>BeginMarker</code>, an inclusive <code>EndMarker</code>, or both. Ranges are UTF-8 binary sorted.',
  },
)

export const S3ResourceListSchema = t.Array(S3ResourceSchema)

export const EventTriggerDefinitionSchema = t.Object(
  { EventResourceARN: t.Optional(t.Intersect([ResourceARNSchema, t.Unknown()])) },
  { description: 'The container for the <a>EventTriggerDefinition$EventResourceARN</a>.' },
)

export const EventTriggerDefinitionListSchema = t.Array(EventTriggerDefinitionSchema)

export const LambdaResourceSchema = t.Object(
  {
    LambdaArn: t.Optional(t.Intersect([ResourceARNSchema, t.Unknown()])),
    EventTriggers: t.Optional(t.Intersect([EventTriggerDefinitionListSchema, t.Unknown()])),
  },
  { description: 'Identifies ' },
)

export const LambdaResourceListSchema = t.Array(LambdaResourceSchema)

export const AmiIdSchema = t.String({
  pattern: '(ami-[0-9a-f]{8})|(ami-[0-9a-f]{17})',
  minLength: 12,
  maxLength: 21,
})

export const Ec2AmiResourceSchema = t.Object(
  {
    AmiId: t.Intersect([AmiIdSchema, t.Unknown()]),
    SnowballAmiId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'A JSON-formatted object that contains the IDs for an Amazon Machine Image (AMI), including the Amazon EC2 AMI ID and the Snow device AMI ID. Each AMI has these two IDs to simplify identifying the AMI in both the Amazon Web Services Cloud and on the device.',
  },
)

export const Ec2AmiResourceListSchema = t.Array(Ec2AmiResourceSchema)

export const JobResourceSchema = t.Object(
  {
    S3Resources: t.Optional(t.Intersect([S3ResourceListSchema, t.Unknown()])),
    LambdaResources: t.Optional(t.Intersect([LambdaResourceListSchema, t.Unknown()])),
    Ec2AmiResources: t.Optional(t.Intersect([Ec2AmiResourceListSchema, t.Unknown()])),
  },
  {
    description:
      'Contains an array of Amazon Web Services resource objects. Each object represents an Amazon S3 bucket, an Lambda function, or an Amazon Machine Image (AMI) based on Amazon EC2 that is associated with a particular job.',
  },
)

export const StorageLimitSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const StorageUnitSchema = t.Literal('TB')

export const NFSOnDeviceServiceConfigurationSchema = t.Object(
  {
    StorageLimit: t.Optional(t.Intersect([StorageLimitSchema, t.Unknown()])),
    StorageUnit: t.Optional(t.Intersect([StorageUnitSchema, t.Unknown()])),
  },
  {
    description:
      'An object that represents the metadata and configuration settings for the NFS (Network File System) service on an Amazon Web Services Snow Family device.',
  },
)

export const TGWOnDeviceServiceConfigurationSchema = t.Object(
  {
    StorageLimit: t.Optional(t.Intersect([StorageLimitSchema, t.Unknown()])),
    StorageUnit: t.Optional(t.Intersect([StorageUnitSchema, t.Unknown()])),
  },
  {
    description:
      'An object that represents the metadata and configuration settings for the Storage Gateway service Tape Gateway type on an Amazon Web Services Snow Family device.',
  },
)

export const EKSOnDeviceServiceConfigurationSchema = t.Object(
  {
    KubernetesVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EKSAnywhereVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'An object representing the metadata and configuration settings of EKS Anywhere on the Snow Family device.',
  },
)

export const S3StorageLimitSchema = t.Number({ format: 'double', minimum: 0 })

export const ServiceSizeSchema = t.Integer({ minimum: 3, maximum: 16 })

export const NodeFaultToleranceSchema = t.Integer({ minimum: 1, maximum: 4 })

export const S3OnDeviceServiceConfigurationSchema = t.Object(
  {
    StorageLimit: t.Optional(t.Intersect([S3StorageLimitSchema, t.Unknown()])),
    StorageUnit: t.Optional(t.Intersect([StorageUnitSchema, t.Unknown()])),
    ServiceSize: t.Optional(t.Intersect([ServiceSizeSchema, t.Unknown()])),
    FaultTolerance: t.Optional(t.Intersect([NodeFaultToleranceSchema, t.Unknown()])),
  },
  { description: 'Amazon S3 compatible storage on Snow family devices configuration items.' },
)

export const OnDeviceServiceConfigurationSchema = t.Object(
  {
    NFSOnDeviceService: t.Optional(
      t.Intersect([NFSOnDeviceServiceConfigurationSchema, t.Unknown()]),
    ),
    TGWOnDeviceService: t.Optional(
      t.Intersect([TGWOnDeviceServiceConfigurationSchema, t.Unknown()]),
    ),
    EKSOnDeviceService: t.Optional(
      t.Intersect([EKSOnDeviceServiceConfigurationSchema, t.Unknown()]),
    ),
    S3OnDeviceService: t.Optional(t.Intersect([S3OnDeviceServiceConfigurationSchema, t.Unknown()])),
  },
  {
    description:
      'An object that represents the metadata and configuration settings for services on an Amazon Web Services Snow Family device.',
  },
)

export const KmsKeyARNSchema = t.String({
  pattern: 'arn:aws.*:kms:.*:[0-9]{12}:key/.*',
  maxLength: 255,
})

export const RoleARNSchema = t.String({
  pattern: 'arn:aws.*:iam::[0-9]{12}:role/.*',
  maxLength: 255,
})

export const ShippingOptionSchema = t.UnionEnum(['SECOND_DAY', 'NEXT_DAY', 'EXPRESS', 'STANDARD'], {
  default: undefined,
})

export const SnsTopicARNSchema = t.String({
  pattern: 'arn:aws.*:sns:.*:[0-9]{12}:.*',
  maxLength: 255,
})

export const JobStateListSchema = t.Array(JobStateSchema)

export const NotificationSchema = t.Object(
  {
    SnsTopicARN: t.Optional(t.Intersect([SnsTopicARNSchema, t.Unknown()])),
    JobStatesToNotify: t.Optional(t.Intersect([JobStateListSchema, t.Unknown()])),
    NotifyAll: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    description:
      '<p>The Amazon Simple Notification Service (Amazon SNS) notification settings associated with a specific job. The <code>Notification</code> object is returned as a part of the response syntax of the <code>DescribeJob</code> action in the <code>JobMetadata</code> data type.</p> <p>When the notification settings are defined during job creation, you can choose to notify based on a specific set of job states using the <code>JobStatesToNotify</code> array of strings, or you can specify that you want to have Amazon SNS notifications sent out for all job states with <code>NotifyAll</code> set to true.</p>',
  },
)

export const GSTINSchema = t.String({
  pattern: '\\d{2}[A-Z]{5}\\d{4}[A-Z]{1}[A-Z\\d]{1}[Z]{1}[A-Z\\d]{1}',
  minLength: 15,
  maxLength: 15,
})

export const INDTaxDocumentsSchema = t.Object(
  { GSTIN: t.Optional(t.Intersect([GSTINSchema, t.Unknown()])) },
  { description: 'The tax documents required in Amazon Web Services Region in India.' },
)

export const TaxDocumentsSchema = t.Object(
  { IND: t.Optional(INDTaxDocumentsSchema) },
  { description: 'The tax documents required in your Amazon Web Services Region.' },
)

export const RemoteManagementSchema = t.UnionEnum(['INSTALLED_ONLY', 'INSTALLED_AUTOSTART'], {
  default: undefined,
})

export const InitialClusterSizeSchema = t.Integer({ minimum: 0, maximum: 16 })

export const LongTermPricingIdSchema = t.String({
  pattern: 'LTPID[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}',
  minLength: 41,
  maxLength: 41,
})

export const LongTermPricingIdListSchema = t.Array(LongTermPricingIdSchema)

export const SnowballCapacitySchema = t.UnionEnum(
  ['T50', 'T80', 'T100', 'T42', 'T98', 'T8', 'T14', 'T32', 'NoPreference', 'T240'],
  { default: undefined },
)

export const CreateClusterRequestSchema = t.Object(
  {
    JobType: t.Intersect([JobTypeSchema, t.Unknown()]),
    Resources: t.Optional(t.Intersect([JobResourceSchema, t.Unknown()])),
    OnDeviceServiceConfiguration: t.Optional(
      t.Intersect([OnDeviceServiceConfigurationSchema, t.Unknown()]),
    ),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AddressId: t.Intersect([AddressIdSchema, t.Unknown()]),
    KmsKeyARN: t.Optional(t.Intersect([KmsKeyARNSchema, t.Unknown()])),
    RoleARN: t.Optional(t.Intersect([RoleARNSchema, t.Unknown()])),
    SnowballType: t.Intersect([SnowballTypeSchema, t.Unknown()]),
    ShippingOption: t.Intersect([ShippingOptionSchema, t.Unknown()]),
    Notification: t.Optional(t.Intersect([NotificationSchema, t.Unknown()])),
    ForwardingAddressId: t.Optional(t.Intersect([AddressIdSchema, t.Unknown()])),
    TaxDocuments: t.Optional(t.Intersect([TaxDocumentsSchema, t.Unknown()])),
    RemoteManagement: t.Optional(t.Intersect([RemoteManagementSchema, t.Unknown()])),
    InitialClusterSize: t.Optional(t.Intersect([InitialClusterSizeSchema, t.Unknown()])),
    ForceCreateJobs: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    LongTermPricingIds: t.Optional(t.Intersect([LongTermPricingIdListSchema, t.Unknown()])),
    SnowballCapacityPreference: t.Optional(t.Intersect([SnowballCapacitySchema, t.Unknown()])),
  },
  { title: 'CreateClusterRequest' },
)

export const InvalidInputCombinationExceptionSchema = t.Unknown()

export const Ec2RequestFailedExceptionSchema = t.Unknown()

export const CreateJobResultSchema = t.Object(
  { JobId: t.Optional(t.Intersect([JobIdSchema, t.Unknown()])) },
  { example: { JobId: 'JID123e4567-e89b-12d3-a456-426655440000' } },
)

export const WirelessConnectionSchema = t.Object(
  { IsWifiEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])) },
  { description: 'Configures the wireless connection on an Snowcone device.' },
)

export const SnowconeDeviceConfigurationSchema = t.Object(
  { WirelessConnection: t.Optional(t.Intersect([WirelessConnectionSchema, t.Unknown()])) },
  { description: 'Specifies the device configuration for an Snowcone job.' },
)

export const DeviceConfigurationSchema = t.Object(
  {
    SnowconeDeviceConfiguration: t.Optional(
      t.Intersect([SnowconeDeviceConfigurationSchema, t.Unknown()]),
    ),
  },
  { description: 'The container for <code>SnowconeDeviceConfiguration</code>. ' },
)

export const CreateJobRequestSchema = t.Object(
  {
    JobType: t.Optional(t.Intersect([JobTypeSchema, t.Unknown()])),
    Resources: t.Optional(t.Intersect([JobResourceSchema, t.Unknown()])),
    OnDeviceServiceConfiguration: t.Optional(
      t.Intersect([OnDeviceServiceConfigurationSchema, t.Unknown()]),
    ),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AddressId: t.Optional(t.Intersect([AddressIdSchema, t.Unknown()])),
    KmsKeyARN: t.Optional(t.Intersect([KmsKeyARNSchema, t.Unknown()])),
    RoleARN: t.Optional(t.Intersect([RoleARNSchema, t.Unknown()])),
    SnowballCapacityPreference: t.Optional(t.Intersect([SnowballCapacitySchema, t.Unknown()])),
    ShippingOption: t.Optional(t.Intersect([ShippingOptionSchema, t.Unknown()])),
    Notification: t.Optional(t.Intersect([NotificationSchema, t.Unknown()])),
    ClusterId: t.Optional(t.Intersect([ClusterIdSchema, t.Unknown()])),
    SnowballType: t.Optional(t.Intersect([SnowballTypeSchema, t.Unknown()])),
    ForwardingAddressId: t.Optional(t.Intersect([AddressIdSchema, t.Unknown()])),
    TaxDocuments: t.Optional(t.Intersect([TaxDocumentsSchema, t.Unknown()])),
    DeviceConfiguration: t.Optional(t.Intersect([DeviceConfigurationSchema, t.Unknown()])),
    RemoteManagement: t.Optional(t.Intersect([RemoteManagementSchema, t.Unknown()])),
    LongTermPricingId: t.Optional(t.Intersect([LongTermPricingIdSchema, t.Unknown()])),
  },
  { title: 'CreateJobRequest' },
)

export const ClusterLimitExceededExceptionSchema = t.Unknown()

export const CreateLongTermPricingResultSchema = t.Object({
  LongTermPricingId: t.Optional(t.Intersect([LongTermPricingIdSchema, t.Unknown()])),
})

export const LongTermPricingTypeSchema = t.UnionEnum(['OneYear', 'ThreeYear', 'OneMonth'], {
  default: undefined,
})

export const JavaBooleanSchema = t.Boolean()

export const CreateLongTermPricingRequestSchema = t.Object(
  {
    LongTermPricingType: t.Intersect([LongTermPricingTypeSchema, t.Unknown()]),
    IsLongTermPricingAutoRenew: t.Optional(t.Intersect([JavaBooleanSchema, t.Unknown()])),
    SnowballType: t.Optional(t.Intersect([SnowballTypeSchema, t.Unknown()])),
  },
  { title: 'CreateLongTermPricingRequest' },
)

export const ShippingLabelStatusSchema = t.UnionEnum(
  ['InProgress', 'TimedOut', 'Succeeded', 'Failed'],
  { default: undefined },
)

export const CreateReturnShippingLabelResultSchema = t.Object({
  Status: t.Optional(t.Intersect([ShippingLabelStatusSchema, t.Unknown()])),
})

export const CreateReturnShippingLabelRequestSchema = t.Object(
  {
    JobId: t.Intersect([JobIdSchema, t.Unknown()]),
    ShippingOption: t.Optional(t.Intersect([ShippingOptionSchema, t.Unknown()])),
  },
  { title: 'CreateReturnShippingLabelRequest' },
)

export const ConflictExceptionSchema = t.Unknown()

export const ReturnShippingLabelAlreadyExistsExceptionSchema = t.Unknown()

export const DescribeAddressResultSchema = t.Object(
  { Address: t.Optional(t.Intersect([AddressSchema, t.Unknown()])) },
  {
    example: {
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
  },
)

export const DescribeAddressRequestSchema = t.Object(
  { AddressId: t.Intersect([AddressIdSchema, t.Unknown()]) },
  { title: 'DescribeAddressRequest' },
)

export const AddressListSchema = t.Array(AddressSchema)

export const DescribeAddressesResultSchema = t.Object(
  {
    Addresses: t.Optional(t.Intersect([AddressListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    example: {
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
  },
)

export const ListLimitSchema = t.Integer({ minimum: 0, maximum: 100 })

export const DescribeAddressesRequestSchema = t.Object(
  {
    MaxResults: t.Optional(t.Intersect([ListLimitSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeAddressesRequest' },
)

export const InvalidNextTokenExceptionSchema = t.Unknown()

export const ClusterStateSchema = t.UnionEnum(
  ['AwaitingQuorum', 'Pending', 'InUse', 'Complete', 'Cancelled'],
  { default: undefined },
)

export const ClusterMetadataSchema = t.Object(
  {
    ClusterId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    KmsKeyARN: t.Optional(t.Intersect([KmsKeyARNSchema, t.Unknown()])),
    RoleARN: t.Optional(t.Intersect([RoleARNSchema, t.Unknown()])),
    ClusterState: t.Optional(t.Intersect([ClusterStateSchema, t.Unknown()])),
    JobType: t.Optional(t.Intersect([JobTypeSchema, t.Unknown()])),
    SnowballType: t.Optional(t.Intersect([SnowballTypeSchema, t.Unknown()])),
    CreationDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    Resources: t.Optional(t.Intersect([JobResourceSchema, t.Unknown()])),
    AddressId: t.Optional(t.Intersect([AddressIdSchema, t.Unknown()])),
    ShippingOption: t.Optional(t.Intersect([ShippingOptionSchema, t.Unknown()])),
    Notification: t.Optional(t.Intersect([NotificationSchema, t.Unknown()])),
    ForwardingAddressId: t.Optional(t.Intersect([AddressIdSchema, t.Unknown()])),
    TaxDocuments: t.Optional(t.Intersect([TaxDocumentsSchema, t.Unknown()])),
    OnDeviceServiceConfiguration: t.Optional(
      t.Intersect([OnDeviceServiceConfigurationSchema, t.Unknown()]),
    ),
  },
  { description: 'Contains metadata about a specific cluster.' },
)

export const DescribeClusterResultSchema = t.Object(
  { ClusterMetadata: t.Optional(t.Intersect([ClusterMetadataSchema, t.Unknown()])) },
  {
    example: {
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
  },
)

export const DescribeClusterRequestSchema = t.Object(
  { ClusterId: t.Intersect([ClusterIdSchema, t.Unknown()]) },
  { title: 'DescribeClusterRequest' },
)

export const ShipmentSchema = t.Object(
  {
    Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TrackingNumber: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'The <code>Status</code> and <code>TrackingNumber</code> information for an inbound or outbound shipment.',
  },
)

export const ShippingDetailsSchema = t.Object(
  {
    ShippingOption: t.Optional(t.Intersect([ShippingOptionSchema, t.Unknown()])),
    InboundShipment: t.Optional(t.Intersect([ShipmentSchema, t.Unknown()])),
    OutboundShipment: t.Optional(t.Intersect([ShipmentSchema, t.Unknown()])),
  },
  {
    description:
      "A job's shipping information, including inbound and outbound tracking numbers and shipping speed options.",
  },
)

export const LongSchema = t.Integer({ maximum: 9007199254740991 })

export const DataTransferSchema = t.Object(
  {
    BytesTransferred: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    ObjectsTransferred: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    TotalBytes: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    TotalObjects: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  },
  {
    description:
      "Defines the real-time status of a Snow device's data transfer while the device is at Amazon Web Services. This data is only available while a job has a <code>JobState</code> value of <code>InProgress</code>, for both import and export jobs.",
  },
)

export const JobLogsSchema = t.Object(
  {
    JobCompletionReportURI: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    JobSuccessLogURI: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    JobFailureLogURI: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      "<p>Contains job logs. Whenever a Snow device is used to import data into or export data out of Amazon S3, you'll have the option of downloading a PDF job report. Job logs are returned as a part of the response syntax of the <code>DescribeJob</code> action in the <code>JobMetadata</code> data type. The job logs can be accessed for up to 60 minutes after this request has been made. To access any of the job logs after 60 minutes have passed, you'll have to make another call to the <code>DescribeJob</code> action.</p> <p>For import jobs, the PDF job report becomes available at the end of the import process. For export jobs, your job report typically becomes available while the Snow device for your job part is being delivered to you.</p> <p>The job report provides you insight into the state of your Amazon S3 data transfer. The report includes details about your job or job part for your records.</p> <p>For deeper visibility into the status of your transferred objects, you can look at the two associated logs: a success log and a failure log. The logs are saved in comma-separated value (CSV) format, and the name of each log includes the ID of the job or job part that the log describes.</p>",
  },
)

export const JobMetadataSchema = t.Object(
  {
    JobId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    JobState: t.Optional(t.Intersect([JobStateSchema, t.Unknown()])),
    JobType: t.Optional(t.Intersect([JobTypeSchema, t.Unknown()])),
    SnowballType: t.Optional(t.Intersect([SnowballTypeSchema, t.Unknown()])),
    CreationDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    Resources: t.Optional(t.Intersect([JobResourceSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    KmsKeyARN: t.Optional(t.Intersect([KmsKeyARNSchema, t.Unknown()])),
    RoleARN: t.Optional(t.Intersect([RoleARNSchema, t.Unknown()])),
    AddressId: t.Optional(t.Intersect([AddressIdSchema, t.Unknown()])),
    ShippingDetails: t.Optional(t.Intersect([ShippingDetailsSchema, t.Unknown()])),
    SnowballCapacityPreference: t.Optional(t.Intersect([SnowballCapacitySchema, t.Unknown()])),
    Notification: t.Optional(t.Intersect([NotificationSchema, t.Unknown()])),
    DataTransferProgress: t.Optional(t.Intersect([DataTransferSchema, t.Unknown()])),
    JobLogInfo: t.Optional(t.Intersect([JobLogsSchema, t.Unknown()])),
    ClusterId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ForwardingAddressId: t.Optional(t.Intersect([AddressIdSchema, t.Unknown()])),
    TaxDocuments: t.Optional(t.Intersect([TaxDocumentsSchema, t.Unknown()])),
    DeviceConfiguration: t.Optional(DeviceConfigurationSchema),
    RemoteManagement: t.Optional(t.Intersect([RemoteManagementSchema, t.Unknown()])),
    LongTermPricingId: t.Optional(t.Intersect([LongTermPricingIdSchema, t.Unknown()])),
    OnDeviceServiceConfiguration: t.Optional(
      t.Intersect([OnDeviceServiceConfigurationSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Contains information about a specific job including shipping information, job status, and other important metadata. This information is returned as a part of the response syntax of the <code>DescribeJob</code> action.',
  },
)

export const JobMetadataListSchema = t.Array(JobMetadataSchema)

export const DescribeJobResultSchema = t.Object(
  {
    JobMetadata: t.Optional(t.Intersect([JobMetadataSchema, t.Unknown()])),
    SubJobMetadata: t.Optional(t.Intersect([JobMetadataListSchema, t.Unknown()])),
  },
  {
    example: {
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
  },
)

export const DescribeJobRequestSchema = t.Object(
  { JobId: t.Intersect([JobIdSchema, t.Unknown()]) },
  { title: 'DescribeJobRequest' },
)

export const DescribeReturnShippingLabelResultSchema = t.Object({
  Status: t.Optional(t.Intersect([ShippingLabelStatusSchema, t.Unknown()])),
  ExpirationDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  ReturnShippingLabelURI: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const DescribeReturnShippingLabelRequestSchema = t.Object(
  { JobId: t.Intersect([JobIdSchema, t.Unknown()]) },
  { title: 'DescribeReturnShippingLabelRequest' },
)

export const GetJobManifestResultSchema = t.Object(
  { ManifestURI: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  {
    example: {
      ManifestURI:
        'https://awsie-frosty-manifests-prod.s3.amazonaws.com/JID123e4567-e89b-12d3-a456-426655440000_manifest.bin?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Date=20161224T005115Z&X-Amz-SignedHeaders=...',
    },
  },
)

export const GetJobManifestRequestSchema = t.Object(
  { JobId: t.Intersect([JobIdSchema, t.Unknown()]) },
  { title: 'GetJobManifestRequest' },
)

export const GetJobUnlockCodeResultSchema = t.Object(
  { UnlockCode: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { example: { UnlockCode: '12345-abcde-56789-fghij-01234' } },
)

export const GetJobUnlockCodeRequestSchema = t.Object(
  { JobId: t.Intersect([JobIdSchema, t.Unknown()]) },
  { title: 'GetJobUnlockCodeRequest' },
)

export const IntegerSchema = t.Integer({ maximum: 9007199254740991 })

export const GetSnowballUsageResultSchema = t.Object(
  {
    SnowballLimit: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    SnowballsInUse: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { example: { SnowballLimit: 1, SnowballsInUse: 0 } },
)

export const GetSnowballUsageRequestSchema = t.Object({}, { title: 'GetSnowballUsageRequest' })

export const GetSoftwareUpdatesResultSchema = t.Object({
  UpdatesURI: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const GetSoftwareUpdatesRequestSchema = t.Object(
  { JobId: t.Intersect([JobIdSchema, t.Unknown()]) },
  { title: 'GetSoftwareUpdatesRequest' },
)

export const ListClusterJobsResultSchema = t.Object(
  {
    JobListEntries: t.Optional(t.Intersect([JobListEntryListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    example: {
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
  },
)

export const ListClusterJobsRequestSchema = t.Object(
  {
    ClusterId: t.Intersect([ClusterIdSchema, t.Unknown()]),
    MaxResults: t.Optional(t.Intersect([ListLimitSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'ListClusterJobsRequest' },
)

export const ClusterListEntrySchema = t.Object(
  {
    ClusterId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ClusterState: t.Optional(t.Intersect([ClusterStateSchema, t.Unknown()])),
    CreationDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: "Contains a cluster's state, a cluster's ID, and other important information." },
)

export const ClusterListEntryListSchema = t.Array(ClusterListEntrySchema)

export const ListClustersResultSchema = t.Object(
  {
    ClusterListEntries: t.Optional(t.Intersect([ClusterListEntryListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    example: {
      ClusterListEntries: [
        {
          ClusterId: 'CID123e4567-e89b-12d3-a456-426655440000',
          ClusterState: 'Pending',
          CreationDate: '1480475517.0',
          Description: 'MyCluster',
        },
      ],
    },
  },
)

export const ListClustersRequestSchema = t.Object(
  {
    MaxResults: t.Optional(t.Intersect([ListLimitSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'ListClustersRequest' },
)

export const CompatibleImageSchema = t.Object(
  {
    AmiId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      "A JSON-formatted object that describes a compatible Amazon Machine Image (AMI), including the ID and name for a Snow device AMI. This AMI is compatible with the device's physical hardware requirements, and it should be able to be run in an SBE1 instance on the device.",
  },
)

export const CompatibleImageListSchema = t.Array(CompatibleImageSchema)

export const ListCompatibleImagesResultSchema = t.Object({
  CompatibleImages: t.Optional(t.Intersect([CompatibleImageListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ListCompatibleImagesRequestSchema = t.Object(
  {
    MaxResults: t.Optional(t.Intersect([ListLimitSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'ListCompatibleImagesRequest' },
)

export const ListJobsResultSchema = t.Object(
  {
    JobListEntries: t.Optional(t.Intersect([JobListEntryListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    example: {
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
  },
)

export const ListJobsRequestSchema = t.Object(
  {
    MaxResults: t.Optional(t.Intersect([ListLimitSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'ListJobsRequest' },
)

export const LongTermPricingAssociatedJobIdListSchema = t.Array(JobIdSchema)

export const LongTermPricingListEntrySchema = t.Object(
  {
    LongTermPricingId: t.Optional(t.Intersect([LongTermPricingIdSchema, t.Unknown()])),
    LongTermPricingEndDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LongTermPricingStartDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LongTermPricingType: t.Optional(t.Intersect([LongTermPricingTypeSchema, t.Unknown()])),
    CurrentActiveJob: t.Optional(t.Intersect([JobIdSchema, t.Unknown()])),
    ReplacementJob: t.Optional(t.Intersect([JobIdSchema, t.Unknown()])),
    IsLongTermPricingAutoRenew: t.Optional(t.Intersect([JavaBooleanSchema, t.Unknown()])),
    LongTermPricingStatus: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SnowballType: t.Optional(t.Intersect([SnowballTypeSchema, t.Unknown()])),
    JobIds: t.Optional(t.Intersect([LongTermPricingAssociatedJobIdListSchema, t.Unknown()])),
  },
  {
    description:
      'Each <code>LongTermPricingListEntry</code> object contains information about a long-term pricing type.',
  },
)

export const LongTermPricingEntryListSchema = t.Array(LongTermPricingListEntrySchema)

export const ListLongTermPricingResultSchema = t.Object({
  LongTermPricingEntries: t.Optional(t.Intersect([LongTermPricingEntryListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ListLongTermPricingRequestSchema = t.Object(
  {
    MaxResults: t.Optional(t.Intersect([ListLimitSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'ListLongTermPricingRequest' },
)

export const ServiceVersionSchema = t.Object(
  { Version: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'The version of the requested service.' },
)

export const ServiceVersionListSchema = t.Array(ServiceVersionSchema)

export const ServiceNameSchema = t.UnionEnum(['KUBERNETES', 'EKS_ANYWHERE'], { default: undefined })

export const DependentServiceSchema = t.Object(
  {
    ServiceName: t.Optional(t.Intersect([ServiceNameSchema, t.Unknown()])),
    ServiceVersion: t.Optional(t.Intersect([ServiceVersionSchema, t.Unknown()])),
  },
  { description: 'The name and version of the service dependant on the requested service.' },
)

export const DependentServiceListSchema = t.Array(DependentServiceSchema)

export const ListServiceVersionsResultSchema = t.Object({
  ServiceVersions: t.Intersect([ServiceVersionListSchema, t.Unknown()]),
  ServiceName: t.Intersect([ServiceNameSchema, t.Unknown()]),
  DependentServices: t.Optional(t.Intersect([DependentServiceListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ListServiceVersionsRequestSchema = t.Object(
  {
    ServiceName: t.Intersect([ServiceNameSchema, t.Unknown()]),
    DependentServices: t.Optional(t.Intersect([DependentServiceListSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([ListLimitSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'ListServiceVersionsRequest' },
)

export const UpdateClusterResultSchema = t.Object({})

export const UpdateClusterRequestSchema = t.Object(
  {
    ClusterId: t.Intersect([ClusterIdSchema, t.Unknown()]),
    RoleARN: t.Optional(t.Intersect([RoleARNSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Resources: t.Optional(t.Intersect([JobResourceSchema, t.Unknown()])),
    OnDeviceServiceConfiguration: t.Optional(
      t.Intersect([OnDeviceServiceConfigurationSchema, t.Unknown()]),
    ),
    AddressId: t.Optional(t.Intersect([AddressIdSchema, t.Unknown()])),
    ShippingOption: t.Optional(t.Intersect([ShippingOptionSchema, t.Unknown()])),
    Notification: t.Optional(t.Intersect([NotificationSchema, t.Unknown()])),
    ForwardingAddressId: t.Optional(t.Intersect([AddressIdSchema, t.Unknown()])),
  },
  { title: 'UpdateClusterRequest' },
)

export const UpdateJobResultSchema = t.Object({})

export const UpdateJobRequestSchema = t.Object(
  {
    JobId: t.Intersect([JobIdSchema, t.Unknown()]),
    RoleARN: t.Optional(t.Intersect([RoleARNSchema, t.Unknown()])),
    Notification: t.Optional(t.Intersect([NotificationSchema, t.Unknown()])),
    Resources: t.Optional(t.Intersect([JobResourceSchema, t.Unknown()])),
    OnDeviceServiceConfiguration: t.Optional(
      t.Intersect([OnDeviceServiceConfigurationSchema, t.Unknown()]),
    ),
    AddressId: t.Optional(t.Intersect([AddressIdSchema, t.Unknown()])),
    ShippingOption: t.Optional(t.Intersect([ShippingOptionSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SnowballCapacityPreference: t.Optional(t.Intersect([SnowballCapacitySchema, t.Unknown()])),
    ForwardingAddressId: t.Optional(t.Intersect([AddressIdSchema, t.Unknown()])),
  },
  { title: 'UpdateJobRequest' },
)

export const UpdateJobShipmentStateResultSchema = t.Object({})

export const ShipmentStateSchema = t.UnionEnum(['RECEIVED', 'RETURNED'], { default: undefined })

export const UpdateJobShipmentStateRequestSchema = t.Object(
  {
    JobId: t.Intersect([JobIdSchema, t.Unknown()]),
    ShipmentState: t.Intersect([ShipmentStateSchema, t.Unknown()]),
  },
  { title: 'UpdateJobShipmentStateRequest' },
)

export const UpdateLongTermPricingResultSchema = t.Object({})

export const UpdateLongTermPricingRequestSchema = t.Object(
  {
    LongTermPricingId: t.Intersect([LongTermPricingIdSchema, t.Unknown()]),
    ReplacementJob: t.Optional(t.Intersect([JobIdSchema, t.Unknown()])),
    IsLongTermPricingAutoRenew: t.Optional(t.Intersect([JavaBooleanSchema, t.Unknown()])),
  },
  { title: 'UpdateLongTermPricingRequest' },
)
