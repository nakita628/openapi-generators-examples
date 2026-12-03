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

export const CancelClusterResultSchema = Type.Object({}, { ref: 'CancelClusterResult' })

export type CancelClusterResult = Static<typeof CancelClusterResultSchema>

export const ClusterIdSchema = Type.String({
  ref: 'ClusterId',
  pattern: 'CID[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}',
  minLength: 39,
  maxLength: 39,
})

export type ClusterId = Static<typeof ClusterIdSchema>

export const CancelClusterRequestSchema = Type.Object(
  {
    ClusterId: Type.Intersect([
      ClusterIdSchema,
      Type.Any({
        description:
          'The 39-character ID for the cluster that you want to cancel, for example <code>CID123e4567-e89b-12d3-a456-426655440000</code>.',
      }),
    ]),
  },
  { ref: 'CancelClusterRequest' },
)

export type CancelClusterRequest = Static<typeof CancelClusterRequestSchema>

export const KMSRequestFailedExceptionSchema = Type.Any({ ref: 'KMSRequestFailedException' })

export type KMSRequestFailedException = Static<typeof KMSRequestFailedExceptionSchema>

export const InvalidJobStateExceptionSchema = Type.Any({ ref: 'InvalidJobStateException' })

export type InvalidJobStateException = Static<typeof InvalidJobStateExceptionSchema>

export const InvalidResourceExceptionSchema = Type.Any({ ref: 'InvalidResourceException' })

export type InvalidResourceException = Static<typeof InvalidResourceExceptionSchema>

export const CancelJobResultSchema = Type.Object({}, { ref: 'CancelJobResult' })

export type CancelJobResult = Static<typeof CancelJobResultSchema>

export const JobIdSchema = Type.String({
  ref: 'JobId',
  pattern: '(M|J)ID[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}',
  minLength: 39,
  maxLength: 39,
})

export type JobId = Static<typeof JobIdSchema>

export const CancelJobRequestSchema = Type.Object(
  {
    JobId: Type.Intersect([
      JobIdSchema,
      Type.Any({
        description:
          'The 39-character job ID for the job that you want to cancel, for example <code>JID123e4567-e89b-12d3-a456-426655440000</code>.',
      }),
    ]),
  },
  { ref: 'CancelJobRequest' },
)

export type CancelJobRequest = Static<typeof CancelJobRequestSchema>

export const StringSchema = Type.String({
  ref: 'String',
  pattern: '.*',
  minLength: 1,
  maxLength: 1024,
})

export type String = Static<typeof StringSchema>

export const CreateAddressResultSchema = Type.Object(
  {
    AddressId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The automatically generated ID for a specific address. You'll use this ID when you create a job to specify which address you want the Snow device for that job shipped to.",
        }),
      ]),
    ),
  },
  {
    ref: 'CreateAddressResult',
    examples: [{ AddressId: 'ADID1234ab12-3eec-4eb3-9be6-9374c10eb51b' }],
  },
)

export type CreateAddressResult = Static<typeof CreateAddressResultSchema>

export const AddressIdSchema = Type.String({
  ref: 'AddressId',
  pattern: 'ADID[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}',
  minLength: 40,
  maxLength: 40,
})

export type AddressId = Static<typeof AddressIdSchema>

export const BooleanSchema = Type.Boolean({ ref: 'Boolean' })

export type Boolean = Static<typeof BooleanSchema>

export const AddressSchema = Type.Object(
  {
    AddressId: Type.Optional(
      Type.Intersect([AddressIdSchema, Type.Any({ description: 'The unique ID for an address.' })]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of a person to receive a Snow device at an address.' }),
      ]),
    ),
    Company: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The name of the company to receive a Snow device at an address.',
        }),
      ]),
    ),
    Street1: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The first line in a street address that a Snow device is to be delivered to.',
        }),
      ]),
    ),
    Street2: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The second line in a street address that a Snow device is to be delivered to.',
        }),
      ]),
    ),
    Street3: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The third line in a street address that a Snow device is to be delivered to.',
        }),
      ]),
    ),
    City: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The city in an address that a Snow device is to be delivered to.',
        }),
      ]),
    ),
    StateOrProvince: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The state or province in an address that a Snow device is to be delivered to.',
        }),
      ]),
    ),
    PrefectureOrDistrict: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'This field is no longer used and the value is ignored.' }),
      ]),
    ),
    Landmark: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'This field is no longer used and the value is ignored.' }),
      ]),
    ),
    Country: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The country in an address that a Snow device is to be delivered to.',
        }),
      ]),
    ),
    PostalCode: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The postal code in an address that a Snow device is to be delivered to.',
        }),
      ]),
    ),
    PhoneNumber: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The phone number associated with an address that a Snow device is to be delivered to.',
        }),
      ]),
    ),
    IsRestricted: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'If the address you are creating is a primary address, then set this option to true. This field is not supported in most regions.',
        }),
      ]),
    ),
  },
  {
    ref: 'Address',
    description:
      'The address that you want the Snow device(s) associated with a specific job to be shipped to. Addresses are validated at the time of creation. The address you provide must be located within the serviceable area of your region. Although no individual elements of the <code>Address</code> are required, if the address is invalid or unsupported, then an exception is thrown.',
  },
)

export type Address = Static<typeof AddressSchema>

export const CreateAddressRequestSchema = Type.Object(
  {
    Address: Type.Intersect([
      AddressSchema,
      Type.Any({ description: 'The address that you want the Snow device shipped to.' }),
    ]),
  },
  { ref: 'CreateAddressRequest' },
)

export type CreateAddressRequest = Static<typeof CreateAddressRequestSchema>

export const InvalidAddressExceptionSchema = Type.Any({ ref: 'InvalidAddressException' })

export type InvalidAddressException = Static<typeof InvalidAddressExceptionSchema>

export const UnsupportedAddressExceptionSchema = Type.Any({ ref: 'UnsupportedAddressException' })

export type UnsupportedAddressException = Static<typeof UnsupportedAddressExceptionSchema>

export const JobStateSchema = Type.Union(
  [
    Type.Literal('New'),
    Type.Literal('PreparingAppliance'),
    Type.Literal('PreparingShipment'),
    Type.Literal('InTransitToCustomer'),
    Type.Literal('WithCustomer'),
    Type.Literal('InTransitToAWS'),
    Type.Literal('WithAWSSortingFacility'),
    Type.Literal('WithAWS'),
    Type.Literal('InProgress'),
    Type.Literal('Complete'),
    Type.Literal('Cancelled'),
    Type.Literal('Listing'),
    Type.Literal('Pending'),
  ],
  { ref: 'JobState' },
)

export type JobState = Static<typeof JobStateSchema>

export const JobTypeSchema = Type.Union(
  [Type.Literal('IMPORT'), Type.Literal('EXPORT'), Type.Literal('LOCAL_USE')],
  { ref: 'JobType' },
)

export type JobType = Static<typeof JobTypeSchema>

export const SnowballTypeSchema = Type.Union(
  [
    Type.Literal('STANDARD'),
    Type.Literal('EDGE'),
    Type.Literal('EDGE_C'),
    Type.Literal('EDGE_CG'),
    Type.Literal('EDGE_S'),
    Type.Literal('SNC1_HDD'),
    Type.Literal('SNC1_SSD'),
    Type.Literal('V3_5C'),
    Type.Literal('V3_5S'),
  ],
  { ref: 'SnowballType' },
)

export type SnowballType = Static<typeof SnowballTypeSchema>

export const TimestampSchema = Type.String({ ref: 'Timestamp', format: 'date-time' })

export type Timestamp = Static<typeof TimestampSchema>

export const JobListEntrySchema = Type.Object(
  {
    JobId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The automatically generated ID for a job, for example <code>JID123e4567-e89b-12d3-a456-426655440000</code>.',
        }),
      ]),
    ),
    JobState: Type.Optional(
      Type.Intersect([JobStateSchema, Type.Any({ description: 'The current state of this job.' })]),
    ),
    IsMaster: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            "A value that indicates that this job is a main job. A main job represents a successful request to create an export job. Main jobs aren't associated with any Snowballs. Instead, each main job will have at least one job part, and each job part is associated with a Snowball. It might take some time before the job parts associated with a particular main job are listed, because they are created after the main job is created.",
        }),
      ]),
    ),
    JobType: Type.Optional(
      Type.Intersect([JobTypeSchema, Type.Any({ description: 'The type of job.' })]),
    ),
    SnowballType: Type.Optional(
      Type.Intersect([
        SnowballTypeSchema,
        Type.Any({ description: 'The type of device used with this job.' }),
      ]),
    ),
    CreationDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The creation date for this job.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The optional description of this specific job, for example <code>Important Photos 2016-08-11</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'JobListEntry',
    description:
      "Each <code>JobListEntry</code> object contains a job's state, a job's ID, and a value that indicates whether the job is a job part, in the case of an export job.",
  },
)

export type JobListEntry = Static<typeof JobListEntrySchema>

export const JobListEntryListSchema = Type.Array(JobListEntrySchema, { ref: 'JobListEntryList' })

export type JobListEntryList = Static<typeof JobListEntryListSchema>

export const CreateClusterResultSchema = Type.Object(
  {
    ClusterId: Type.Optional(
      Type.Intersect([
        ClusterIdSchema,
        Type.Any({ description: 'The automatically generated ID for a cluster.' }),
      ]),
    ),
    JobListEntries: Type.Optional(
      Type.Intersect([
        JobListEntryListSchema,
        Type.Any({
          description:
            'List of jobs created for this cluster. For syntax, see <a href="https://docs.aws.amazon.com/snowball/latest/api-reference/API_ListJobs.html#API_ListJobs_ResponseSyntax">ListJobsResult$JobListEntries</a> in this guide.',
        }),
      ]),
    ),
  },
  {
    ref: 'CreateClusterResult',
    examples: [{ ClusterId: 'CID123e4567-e89b-12d3-a456-426655440000' }],
  },
)

export type CreateClusterResult = Static<typeof CreateClusterResultSchema>

export const ResourceARNSchema = Type.String({
  ref: 'ResourceARN',
  pattern: 'arn:aws.*:*',
  maxLength: 255,
})

export type ResourceARN = Static<typeof ResourceARNSchema>

export const KeyRangeSchema = Type.Object(
  {
    BeginMarker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The key that starts an optional key range for an export job. Ranges are inclusive and UTF-8 binary sorted.',
        }),
      ]),
    ),
    EndMarker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The key that ends an optional key range for an export job. Ranges are inclusive and UTF-8 binary sorted.',
        }),
      ]),
    ),
  },
  {
    ref: 'KeyRange',
    description:
      'Contains a key range. For export jobs, a <code>S3Resource</code> object can have an optional <code>KeyRange</code> value. The length of the range is defined at job creation, and has either an inclusive <code>BeginMarker</code>, an inclusive <code>EndMarker</code>, or both. Ranges are UTF-8 binary sorted.',
  },
)

export type KeyRange = Static<typeof KeyRangeSchema>

export const DeviceServiceNameSchema = Type.Union(
  [Type.Literal('NFS_ON_DEVICE_SERVICE'), Type.Literal('S3_ON_DEVICE_SERVICE')],
  { ref: 'DeviceServiceName' },
)

export type DeviceServiceName = Static<typeof DeviceServiceNameSchema>

export const TransferOptionSchema = Type.Union(
  [Type.Literal('IMPORT'), Type.Literal('EXPORT'), Type.Literal('LOCAL_USE')],
  { ref: 'TransferOption' },
)

export type TransferOption = Static<typeof TransferOptionSchema>

export const TargetOnDeviceServiceSchema = Type.Object(
  {
    ServiceName: Type.Optional(
      Type.Intersect([
        DeviceServiceNameSchema,
        Type.Any({
          description:
            'Specifies the name of the service on the Snow Family device that your transferred data will be exported from or imported into.',
        }),
      ]),
    ),
    TransferOption: Type.Optional(
      Type.Intersect([
        TransferOptionSchema,
        Type.Any({
          description:
            'Specifies whether the data is being imported or exported. You can import or export the data, or use it locally on the device.',
        }),
      ]),
    ),
  },
  {
    ref: 'TargetOnDeviceService',
    description:
      'An object that represents the service or services on the Snow Family device that your transferred data will be exported from or imported into. Amazon Web Services Snow Family supports Amazon S3 and NFS (Network File System).',
  },
)

export type TargetOnDeviceService = Static<typeof TargetOnDeviceServiceSchema>

export const TargetOnDeviceServiceListSchema = Type.Array(TargetOnDeviceServiceSchema, {
  ref: 'TargetOnDeviceServiceList',
})

export type TargetOnDeviceServiceList = Static<typeof TargetOnDeviceServiceListSchema>

export const S3ResourceSchema = Type.Object(
  {
    BucketArn: Type.Optional(
      Type.Intersect([
        ResourceARNSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of an Amazon S3 bucket.' }),
      ]),
    ),
    KeyRange: Type.Optional(
      Type.Intersect([
        KeyRangeSchema,
        Type.Any({
          description:
            'For export jobs, you can provide an optional <code>KeyRange</code> within a specific Amazon S3 bucket. The length of the range is defined at job creation, and has either an inclusive <code>BeginMarker</code>, an inclusive <code>EndMarker</code>, or both. Ranges are UTF-8 binary sorted.',
        }),
      ]),
    ),
    TargetOnDeviceServices: Type.Optional(
      Type.Intersect([
        TargetOnDeviceServiceListSchema,
        Type.Any({
          description:
            'Specifies the service or services on the Snow Family device that your transferred data will be exported from or imported into. Amazon Web Services Snow Family supports Amazon S3 and NFS (Network File System).',
        }),
      ]),
    ),
  },
  {
    ref: 'S3Resource',
    description:
      'Each <code>S3Resource</code> object represents an Amazon S3 bucket that your transferred data will be exported from or imported into. For export jobs, this object can have an optional <code>KeyRange</code> value. The length of the range is defined at job creation, and has either an inclusive <code>BeginMarker</code>, an inclusive <code>EndMarker</code>, or both. Ranges are UTF-8 binary sorted.',
  },
)

export type S3Resource = Static<typeof S3ResourceSchema>

export const S3ResourceListSchema = Type.Array(S3ResourceSchema, { ref: 'S3ResourceList' })

export type S3ResourceList = Static<typeof S3ResourceListSchema>

export const EventTriggerDefinitionSchema = Type.Object(
  {
    EventResourceARN: Type.Optional(
      Type.Intersect([
        ResourceARNSchema,
        Type.Any({
          description:
            "The Amazon Resource Name (ARN) for any local Amazon S3 resource that is an Lambda function's event trigger associated with this job.",
        }),
      ]),
    ),
  },
  {
    ref: 'EventTriggerDefinition',
    description: 'The container for the <a>EventTriggerDefinition$EventResourceARN</a>.',
  },
)

export type EventTriggerDefinition = Static<typeof EventTriggerDefinitionSchema>

export const EventTriggerDefinitionListSchema = Type.Array(EventTriggerDefinitionSchema, {
  ref: 'EventTriggerDefinitionList',
})

export type EventTriggerDefinitionList = Static<typeof EventTriggerDefinitionListSchema>

export const LambdaResourceSchema = Type.Object(
  {
    LambdaArn: Type.Optional(
      Type.Intersect([
        ResourceARNSchema,
        Type.Any({
          description:
            'An Amazon Resource Name (ARN) that represents an Lambda function to be triggered by PUT object actions on the associated local Amazon S3 resource.',
        }),
      ]),
    ),
    EventTriggers: Type.Optional(
      Type.Intersect([
        EventTriggerDefinitionListSchema,
        Type.Any({
          description:
            'The array of ARNs for <a>S3Resource</a> objects to trigger the <a>LambdaResource</a> objects associated with this job.',
        }),
      ]),
    ),
  },
  { ref: 'LambdaResource', description: 'Identifies ' },
)

export type LambdaResource = Static<typeof LambdaResourceSchema>

export const LambdaResourceListSchema = Type.Array(LambdaResourceSchema, {
  ref: 'LambdaResourceList',
})

export type LambdaResourceList = Static<typeof LambdaResourceListSchema>

export const AmiIdSchema = Type.String({
  ref: 'AmiId',
  pattern: '(ami-[0-9a-f]{8})|(ami-[0-9a-f]{17})',
  minLength: 12,
  maxLength: 21,
})

export type AmiId = Static<typeof AmiIdSchema>

export const Ec2AmiResourceSchema = Type.Object(
  {
    AmiId: Type.Intersect([
      AmiIdSchema,
      Type.Any({ description: 'The ID of the AMI in Amazon EC2.' }),
    ]),
    SnowballAmiId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The ID of the AMI on the Snow device.' }),
      ]),
    ),
  },
  {
    ref: 'Ec2AmiResource',
    description:
      'A JSON-formatted object that contains the IDs for an Amazon Machine Image (AMI), including the Amazon EC2 AMI ID and the Snow device AMI ID. Each AMI has these two IDs to simplify identifying the AMI in both the Amazon Web Services Cloud and on the device.',
  },
)

export type Ec2AmiResource = Static<typeof Ec2AmiResourceSchema>

export const Ec2AmiResourceListSchema = Type.Array(Ec2AmiResourceSchema, {
  ref: 'Ec2AmiResourceList',
})

export type Ec2AmiResourceList = Static<typeof Ec2AmiResourceListSchema>

export const JobResourceSchema = Type.Object(
  {
    S3Resources: Type.Optional(
      Type.Intersect([
        S3ResourceListSchema,
        Type.Any({ description: 'An array of <code>S3Resource</code> objects.' }),
      ]),
    ),
    LambdaResources: Type.Optional(
      Type.Intersect([
        LambdaResourceListSchema,
        Type.Any({ description: 'The Python-language Lambda functions for this job.' }),
      ]),
    ),
    Ec2AmiResources: Type.Optional(
      Type.Intersect([
        Ec2AmiResourceListSchema,
        Type.Any({ description: 'The Amazon Machine Images (AMIs) associated with this job.' }),
      ]),
    ),
  },
  {
    ref: 'JobResource',
    description:
      'Contains an array of Amazon Web Services resource objects. Each object represents an Amazon S3 bucket, an Lambda function, or an Amazon Machine Image (AMI) based on Amazon EC2 that is associated with a particular job.',
  },
)

export type JobResource = Static<typeof JobResourceSchema>

export const StorageLimitSchema = Type.Integer({ ref: 'StorageLimit', minimum: 0 })

export type StorageLimit = Static<typeof StorageLimitSchema>

export const StorageUnitSchema = Type.Literal('TB', { ref: 'StorageUnit' })

export type StorageUnit = Static<typeof StorageUnitSchema>

export const NFSOnDeviceServiceConfigurationSchema = Type.Object(
  {
    StorageLimit: Type.Optional(
      Type.Intersect([
        StorageLimitSchema,
        Type.Any({ description: 'The maximum NFS storage for one Snow Family device.' }),
      ]),
    ),
    StorageUnit: Type.Optional(
      Type.Intersect([
        StorageUnitSchema,
        Type.Any({
          description:
            '<p>The scale unit of the NFS storage on the device.</p> <p>Valid values: TB.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'NFSOnDeviceServiceConfiguration',
    description:
      'An object that represents the metadata and configuration settings for the NFS (Network File System) service on an Amazon Web Services Snow Family device.',
  },
)

export type NFSOnDeviceServiceConfiguration = Static<typeof NFSOnDeviceServiceConfigurationSchema>

export const TGWOnDeviceServiceConfigurationSchema = Type.Object(
  {
    StorageLimit: Type.Optional(
      Type.Intersect([
        StorageLimitSchema,
        Type.Any({
          description:
            'The maximum number of virtual tapes to store on one Snow Family device. Due to physical resource limitations, this value must be set to 80 for Snowball Edge.',
        }),
      ]),
    ),
    StorageUnit: Type.Optional(
      Type.Intersect([
        StorageUnitSchema,
        Type.Any({ description: 'The scale unit of the virtual tapes on the device.' }),
      ]),
    ),
  },
  {
    ref: 'TGWOnDeviceServiceConfiguration',
    description:
      'An object that represents the metadata and configuration settings for the Storage Gateway service Tape Gateway type on an Amazon Web Services Snow Family device.',
  },
)

export type TGWOnDeviceServiceConfiguration = Static<typeof TGWOnDeviceServiceConfigurationSchema>

export const EKSOnDeviceServiceConfigurationSchema = Type.Object(
  {
    KubernetesVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The Kubernetes version for EKS Anywhere on the Snow Family device.',
        }),
      ]),
    ),
    EKSAnywhereVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The version of EKS Anywhere on the Snow Family device.' }),
      ]),
    ),
  },
  {
    ref: 'EKSOnDeviceServiceConfiguration',
    description:
      'An object representing the metadata and configuration settings of EKS Anywhere on the Snow Family device.',
  },
)

export type EKSOnDeviceServiceConfiguration = Static<typeof EKSOnDeviceServiceConfigurationSchema>

export const S3StorageLimitSchema = Type.Number({ ref: 'S3StorageLimit', minimum: 0 })

export type S3StorageLimit = Static<typeof S3StorageLimitSchema>

export const ServiceSizeSchema = Type.Integer({ ref: 'ServiceSize', minimum: 3, maximum: 16 })

export type ServiceSize = Static<typeof ServiceSizeSchema>

export const NodeFaultToleranceSchema = Type.Integer({
  ref: 'NodeFaultTolerance',
  minimum: 1,
  maximum: 4,
})

export type NodeFaultTolerance = Static<typeof NodeFaultToleranceSchema>

export const S3OnDeviceServiceConfigurationSchema = Type.Object(
  {
    StorageLimit: Type.Optional(
      Type.Intersect([
        S3StorageLimitSchema,
        Type.Any({
          description:
            'If the specified storage limit value matches storage limit of one of the defined configurations, that configuration will be used. If the specified storage limit value does not match any defined configuration, the request will fail. If more than one configuration has the same storage limit as specified, the other input need to be provided.',
        }),
      ]),
    ),
    StorageUnit: Type.Optional(
      Type.Intersect([
        StorageUnitSchema,
        Type.Any({ description: 'Storage unit. Currently the only supported unit is TB.' }),
      ]),
    ),
    ServiceSize: Type.Optional(
      Type.Intersect([
        ServiceSizeSchema,
        Type.Any({
          description:
            'Applicable when creating a cluster. Specifies how many nodes are needed for Amazon S3 compatible storage on Snow family devices. If specified, the other input can be omitted.',
        }),
      ]),
    ),
    FaultTolerance: Type.Optional(
      Type.Intersect([
        NodeFaultToleranceSchema,
        Type.Any({
          description:
            '&gt;Fault tolerance level of the cluster. This indicates the number of nodes that can go down without degrading the performance of the cluster. This additional input helps when the specified <code>StorageLimit</code> matches more than one Amazon S3 compatible storage on Snow family devices service configuration.',
        }),
      ]),
    ),
  },
  {
    ref: 'S3OnDeviceServiceConfiguration',
    description: 'Amazon S3 compatible storage on Snow family devices configuration items.',
  },
)

export type S3OnDeviceServiceConfiguration = Static<typeof S3OnDeviceServiceConfigurationSchema>

export const OnDeviceServiceConfigurationSchema = Type.Object(
  {
    NFSOnDeviceService: Type.Optional(
      Type.Intersect([
        NFSOnDeviceServiceConfigurationSchema,
        Type.Any({
          description: 'Represents the NFS (Network File System) service on a Snow Family device.',
        }),
      ]),
    ),
    TGWOnDeviceService: Type.Optional(
      Type.Intersect([
        TGWOnDeviceServiceConfigurationSchema,
        Type.Any({
          description:
            'Represents the Storage Gateway service Tape Gateway type on a Snow Family device.',
        }),
      ]),
    ),
    EKSOnDeviceService: Type.Optional(
      Type.Intersect([
        EKSOnDeviceServiceConfigurationSchema,
        Type.Any({ description: 'The configuration of EKS Anywhere on the Snow Family device.' }),
      ]),
    ),
    S3OnDeviceService: Type.Optional(
      Type.Intersect([
        S3OnDeviceServiceConfigurationSchema,
        Type.Any({
          description: 'Configuration for Amazon S3 compatible storage on Snow family devices.',
        }),
      ]),
    ),
  },
  {
    ref: 'OnDeviceServiceConfiguration',
    description:
      'An object that represents the metadata and configuration settings for services on an Amazon Web Services Snow Family device.',
  },
)

export type OnDeviceServiceConfiguration = Static<typeof OnDeviceServiceConfigurationSchema>

export const KmsKeyARNSchema = Type.String({
  ref: 'KmsKeyARN',
  pattern: 'arn:aws.*:kms:.*:[0-9]{12}:key/.*',
  maxLength: 255,
})

export type KmsKeyARN = Static<typeof KmsKeyARNSchema>

export const RoleARNSchema = Type.String({
  ref: 'RoleARN',
  pattern: 'arn:aws.*:iam::[0-9]{12}:role/.*',
  maxLength: 255,
})

export type RoleARN = Static<typeof RoleARNSchema>

export const ShippingOptionSchema = Type.Union(
  [
    Type.Literal('SECOND_DAY'),
    Type.Literal('NEXT_DAY'),
    Type.Literal('EXPRESS'),
    Type.Literal('STANDARD'),
  ],
  { ref: 'ShippingOption' },
)

export type ShippingOption = Static<typeof ShippingOptionSchema>

export const SnsTopicARNSchema = Type.String({
  ref: 'SnsTopicARN',
  pattern: 'arn:aws.*:sns:.*:[0-9]{12}:.*',
  maxLength: 255,
})

export type SnsTopicARN = Static<typeof SnsTopicARNSchema>

export const JobStateListSchema = Type.Array(JobStateSchema, { ref: 'JobStateList' })

export type JobStateList = Static<typeof JobStateListSchema>

export const NotificationSchema = Type.Object(
  {
    SnsTopicARN: Type.Optional(
      Type.Intersect([
        SnsTopicARNSchema,
        Type.Any({
          description:
            '<p>The new SNS <code>TopicArn</code> that you want to associate with this job. You can create Amazon Resource Names (ARNs) for topics by using the <a href="https://docs.aws.amazon.com/sns/latest/api/API_CreateTopic.html">CreateTopic</a> Amazon SNS API action.</p> <p>You can subscribe email addresses to an Amazon SNS topic through the Amazon Web Services Management Console, or by using the <a href="https://docs.aws.amazon.com/sns/latest/api/API_Subscribe.html">Subscribe</a> Amazon Simple Notification Service (Amazon SNS) API action.</p>',
        }),
      ]),
    ),
    JobStatesToNotify: Type.Optional(
      Type.Intersect([
        JobStateListSchema,
        Type.Any({
          description: 'The list of job states that will trigger a notification for this job.',
        }),
      ]),
    ),
    NotifyAll: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'Any change in job state will trigger a notification for this job.',
        }),
      ]),
    ),
  },
  {
    ref: 'Notification',
    description:
      '<p>The Amazon Simple Notification Service (Amazon SNS) notification settings associated with a specific job. The <code>Notification</code> object is returned as a part of the response syntax of the <code>DescribeJob</code> action in the <code>JobMetadata</code> data type.</p> <p>When the notification settings are defined during job creation, you can choose to notify based on a specific set of job states using the <code>JobStatesToNotify</code> array of strings, or you can specify that you want to have Amazon SNS notifications sent out for all job states with <code>NotifyAll</code> set to true.</p>',
  },
)

export type Notification = Static<typeof NotificationSchema>

export const GSTINSchema = Type.String({
  ref: 'GSTIN',
  pattern: '\\d{2}[A-Z]{5}\\d{4}[A-Z]{1}[A-Z\\d]{1}[Z]{1}[A-Z\\d]{1}',
  minLength: 15,
  maxLength: 15,
})

export type GSTIN = Static<typeof GSTINSchema>

export const INDTaxDocumentsSchema = Type.Object(
  {
    GSTIN: Type.Optional(
      Type.Intersect([
        GSTINSchema,
        Type.Any({
          description:
            'The Goods and Services Tax (GST) documents required in Amazon Web Services Region in India.',
        }),
      ]),
    ),
  },
  {
    ref: 'INDTaxDocuments',
    description: 'The tax documents required in Amazon Web Services Region in India.',
  },
)

export type INDTaxDocuments = Static<typeof INDTaxDocumentsSchema>

export const TaxDocumentsSchema = Type.Object(
  { IND: Type.Optional(INDTaxDocumentsSchema) },
  {
    ref: 'TaxDocuments',
    description: 'The tax documents required in your Amazon Web Services Region.',
  },
)

export type TaxDocuments = Static<typeof TaxDocumentsSchema>

export const RemoteManagementSchema = Type.Union(
  [Type.Literal('INSTALLED_ONLY'), Type.Literal('INSTALLED_AUTOSTART')],
  { ref: 'RemoteManagement' },
)

export type RemoteManagement = Static<typeof RemoteManagementSchema>

export const InitialClusterSizeSchema = Type.Integer({
  ref: 'InitialClusterSize',
  minimum: 0,
  maximum: 16,
})

export type InitialClusterSize = Static<typeof InitialClusterSizeSchema>

export const LongTermPricingIdSchema = Type.String({
  ref: 'LongTermPricingId',
  pattern: 'LTPID[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}',
  minLength: 41,
  maxLength: 41,
})

export type LongTermPricingId = Static<typeof LongTermPricingIdSchema>

export const LongTermPricingIdListSchema = Type.Array(LongTermPricingIdSchema, {
  ref: 'LongTermPricingIdList',
})

export type LongTermPricingIdList = Static<typeof LongTermPricingIdListSchema>

export const SnowballCapacitySchema = Type.Union(
  [
    Type.Literal('T50'),
    Type.Literal('T80'),
    Type.Literal('T100'),
    Type.Literal('T42'),
    Type.Literal('T98'),
    Type.Literal('T8'),
    Type.Literal('T14'),
    Type.Literal('T32'),
    Type.Literal('NoPreference'),
    Type.Literal('T240'),
  ],
  { ref: 'SnowballCapacity' },
)

export type SnowballCapacity = Static<typeof SnowballCapacitySchema>

export const CreateClusterRequestSchema = Type.Object(
  {
    JobType: Type.Intersect([
      JobTypeSchema,
      Type.Any({
        description:
          '<p>The type of job for this cluster. Currently, the only job type supported for clusters is <code>LOCAL_USE</code>.</p> <p>For more information, see "https://docs.aws.amazon.com/snowball/latest/snowcone-guide/snow-device-types.html" (Snow Family Devices and Capacity) in the <i>Snowcone User Guide</i> or "https://docs.aws.amazon.com/snowball/latest/developer-guide/snow-device-types.html" (Snow Family Devices and Capacity) in the <i>Snowcone User Guide</i>.</p>',
      }),
    ]),
    Resources: Type.Optional(
      Type.Intersect([
        JobResourceSchema,
        Type.Any({
          description:
            'The resources associated with the cluster job. These resources include Amazon S3 buckets and optional Lambda functions written in the Python language. ',
        }),
      ]),
    ),
    OnDeviceServiceConfiguration: Type.Optional(
      Type.Intersect([
        OnDeviceServiceConfigurationSchema,
        Type.Any({
          description:
            'Specifies the service or services on the Snow Family device that your transferred data will be exported from or imported into. Amazon Web Services Snow Family device clusters support Amazon S3 and NFS (Network File System).',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An optional description of this specific cluster, for example <code>Environmental Data Cluster-01</code>.',
        }),
      ]),
    ),
    AddressId: Type.Intersect([
      AddressIdSchema,
      Type.Any({ description: 'The ID for the address that you want the cluster shipped to.' }),
    ]),
    KmsKeyARN: Type.Optional(
      Type.Intersect([
        KmsKeyARNSchema,
        Type.Any({
          description:
            'The <code>KmsKeyARN</code> value that you want to associate with this cluster. <code>KmsKeyARN</code> values are created by using the <a href="https://docs.aws.amazon.com/kms/latest/APIReference/API_CreateKey.html">CreateKey</a> API action in Key Management Service (KMS). ',
        }),
      ]),
    ),
    RoleARN: Type.Optional(
      Type.Intersect([
        RoleARNSchema,
        Type.Any({
          description:
            'The <code>RoleARN</code> that you want to associate with this cluster. <code>RoleArn</code> values are created by using the <a href="https://docs.aws.amazon.com/IAM/latest/APIReference/API_CreateRole.html">CreateRole</a> API action in Identity and Access Management (IAM).',
        }),
      ]),
    ),
    SnowballType: Type.Intersect([
      SnowballTypeSchema,
      Type.Any({
        description:
          '<p>The type of Snow Family devices to use for this cluster. </p> <note> <p>For cluster jobs, Amazon Web Services Snow Family currently supports only the <code>EDGE</code> device type.</p> </note> <p>For more information, see "https://docs.aws.amazon.com/snowball/latest/snowcone-guide/snow-device-types.html" (Snow Family Devices and Capacity) in the <i>Snowcone User Guide</i> or "https://docs.aws.amazon.com/snowball/latest/developer-guide/snow-device-types.html" (Snow Family Devices and Capacity) in the <i>Snowcone User Guide</i>.</p>',
      }),
    ]),
    ShippingOption: Type.Intersect([
      ShippingOptionSchema,
      Type.Any({
        description:
          "<p>The shipping speed for each node in this cluster. This speed doesn't dictate how soon you'll get each Snowball Edge device, rather it represents how quickly each device moves to its destination while in transit. Regional shipping speeds are as follows: </p> <ul> <li> <p>In Australia, you have access to express shipping. Typically, Snow devices shipped express are delivered in about a day.</p> </li> <li> <p>In the European Union (EU), you have access to express shipping. Typically, Snow devices shipped express are delivered in about a day. In addition, most countries in the EU have access to standard shipping, which typically takes less than a week, one way.</p> </li> <li> <p>In India, Snow devices are delivered in one to seven days.</p> </li> <li> <p>In the United States of America (US), you have access to one-day shipping and two-day shipping.</p> </li> </ul> <ul> <li> <p>In Australia, you have access to express shipping. Typically, devices shipped express are delivered in about a day.</p> </li> <li> <p>In the European Union (EU), you have access to express shipping. Typically, Snow devices shipped express are delivered in about a day. In addition, most countries in the EU have access to standard shipping, which typically takes less than a week, one way.</p> </li> <li> <p>In India, Snow devices are delivered in one to seven days.</p> </li> <li> <p>In the US, you have access to one-day shipping and two-day shipping.</p> </li> </ul>",
      }),
    ]),
    Notification: Type.Optional(
      Type.Intersect([
        NotificationSchema,
        Type.Any({
          description:
            'The Amazon Simple Notification Service (Amazon SNS) notification settings for this cluster.',
        }),
      ]),
    ),
    ForwardingAddressId: Type.Optional(
      Type.Intersect([
        AddressIdSchema,
        Type.Any({
          description:
            'The forwarding address ID for a cluster. This field is not supported in most regions.',
        }),
      ]),
    ),
    TaxDocuments: Type.Optional(
      Type.Intersect([
        TaxDocumentsSchema,
        Type.Any({ description: 'The tax documents required in your Amazon Web Services Region.' }),
      ]),
    ),
    RemoteManagement: Type.Optional(
      Type.Intersect([
        RemoteManagementSchema,
        Type.Any({
          description:
            'Allows you to securely operate and manage Snow devices in a cluster remotely from outside of your internal network. When set to <code>INSTALLED_AUTOSTART</code>, remote management will automatically be available when the device arrives at your location. Otherwise, you need to use the Snowball Client to manage the device.',
        }),
      ]),
    ),
    InitialClusterSize: Type.Optional(
      Type.Intersect([
        InitialClusterSizeSchema,
        Type.Any({
          description:
            'If provided, each job will be automatically created and associated with the new cluster. If not provided, will be treated as 0.',
        }),
      ]),
    ),
    ForceCreateJobs: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Force to create cluster when user attempts to overprovision or underprovision a cluster. A cluster is overprovisioned or underprovisioned if the initial size of the cluster is more (overprovisioned) or less (underprovisioned) than what needed to meet capacity requirement specified with <code>OnDeviceServiceConfiguration</code>.',
        }),
      ]),
    ),
    LongTermPricingIds: Type.Optional(
      Type.Intersect([
        LongTermPricingIdListSchema,
        Type.Any({
          description:
            'Lists long-term pricing id that will be used to associate with jobs automatically created for the new cluster.',
        }),
      ]),
    ),
    SnowballCapacityPreference: Type.Optional(
      Type.Intersect([
        SnowballCapacitySchema,
        Type.Any({
          description:
            '<p>If your job is being created in one of the US regions, you have the option of specifying what size Snow device you\'d like for this job. In all other regions, Snowballs come with 80 TB in storage capacity.</p> <p>For more information, see "https://docs.aws.amazon.com/snowball/latest/snowcone-guide/snow-device-types.html" (Snow Family Devices and Capacity) in the <i>Snowcone User Guide</i> or "https://docs.aws.amazon.com/snowball/latest/developer-guide/snow-device-types.html" (Snow Family Devices and Capacity) in the <i>Snowcone User Guide</i>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'CreateClusterRequest' },
)

export type CreateClusterRequest = Static<typeof CreateClusterRequestSchema>

export const InvalidInputCombinationExceptionSchema = Type.Any({
  ref: 'InvalidInputCombinationException',
})

export type InvalidInputCombinationException = Static<typeof InvalidInputCombinationExceptionSchema>

export const Ec2RequestFailedExceptionSchema = Type.Any({ ref: 'Ec2RequestFailedException' })

export type Ec2RequestFailedException = Static<typeof Ec2RequestFailedExceptionSchema>

export const CreateJobResultSchema = Type.Object(
  {
    JobId: Type.Optional(
      Type.Intersect([
        JobIdSchema,
        Type.Any({
          description:
            'The automatically generated ID for a job, for example <code>JID123e4567-e89b-12d3-a456-426655440000</code>.',
        }),
      ]),
    ),
  },
  { ref: 'CreateJobResult', examples: [{ JobId: 'JID123e4567-e89b-12d3-a456-426655440000' }] },
)

export type CreateJobResult = Static<typeof CreateJobResultSchema>

export const WirelessConnectionSchema = Type.Object(
  {
    IsWifiEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Enables the Wi-Fi adapter on an Snowcone device.' }),
      ]),
    ),
  },
  {
    ref: 'WirelessConnection',
    description: 'Configures the wireless connection on an Snowcone device.',
  },
)

export type WirelessConnection = Static<typeof WirelessConnectionSchema>

export const SnowconeDeviceConfigurationSchema = Type.Object(
  {
    WirelessConnection: Type.Optional(
      Type.Intersect([
        WirelessConnectionSchema,
        Type.Any({ description: 'Configures the wireless connection for the Snowcone device.' }),
      ]),
    ),
  },
  {
    ref: 'SnowconeDeviceConfiguration',
    description: 'Specifies the device configuration for an Snowcone job.',
  },
)

export type SnowconeDeviceConfiguration = Static<typeof SnowconeDeviceConfigurationSchema>

export const DeviceConfigurationSchema = Type.Object(
  {
    SnowconeDeviceConfiguration: Type.Optional(
      Type.Intersect([
        SnowconeDeviceConfigurationSchema,
        Type.Any({
          description: 'Returns information about the device configuration for an Snowcone job.',
        }),
      ]),
    ),
  },
  {
    ref: 'DeviceConfiguration',
    description: 'The container for <code>SnowconeDeviceConfiguration</code>. ',
  },
)

export type DeviceConfiguration = Static<typeof DeviceConfigurationSchema>

export const CreateJobRequestSchema = Type.Object(
  {
    JobType: Type.Optional(
      Type.Intersect([
        JobTypeSchema,
        Type.Any({ description: "Defines the type of job that you're creating. " }),
      ]),
    ),
    Resources: Type.Optional(
      Type.Intersect([
        JobResourceSchema,
        Type.Any({
          description:
            '<p>Defines the Amazon S3 buckets associated with this job.</p> <p>With <code>IMPORT</code> jobs, you specify the bucket or buckets that your transferred data will be imported into.</p> <p>With <code>EXPORT</code> jobs, you specify the bucket or buckets that your transferred data will be exported from. Optionally, you can also specify a <code>KeyRange</code> value. If you choose to export a range, you define the length of the range by providing either an inclusive <code>BeginMarker</code> value, an inclusive <code>EndMarker</code> value, or both. Ranges are UTF-8 binary sorted.</p>',
        }),
      ]),
    ),
    OnDeviceServiceConfiguration: Type.Optional(
      Type.Intersect([
        OnDeviceServiceConfigurationSchema,
        Type.Any({
          description:
            'Specifies the service or services on the Snow Family device that your transferred data will be exported from or imported into. Amazon Web Services Snow Family supports Amazon S3 and NFS (Network File System) and the Amazon Web Services Storage Gateway service Tape Gateway type.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Defines an optional description of this specific job, for example <code>Important Photos 2016-08-11</code>.',
        }),
      ]),
    ),
    AddressId: Type.Optional(
      Type.Intersect([
        AddressIdSchema,
        Type.Any({
          description: 'The ID for the address that you want the Snow device shipped to.',
        }),
      ]),
    ),
    KmsKeyARN: Type.Optional(
      Type.Intersect([
        KmsKeyARNSchema,
        Type.Any({
          description:
            'The <code>KmsKeyARN</code> that you want to associate with this job. <code>KmsKeyARN</code>s are created using the <a href="https://docs.aws.amazon.com/kms/latest/APIReference/API_CreateKey.html">CreateKey</a> Key Management Service (KMS) API action.',
        }),
      ]),
    ),
    RoleARN: Type.Optional(
      Type.Intersect([
        RoleARNSchema,
        Type.Any({
          description:
            'The <code>RoleARN</code> that you want to associate with this job. <code>RoleArn</code>s are created using the <a href="https://docs.aws.amazon.com/IAM/latest/APIReference/API_CreateRole.html">CreateRole</a> Identity and Access Management (IAM) API action.',
        }),
      ]),
    ),
    SnowballCapacityPreference: Type.Optional(
      Type.Intersect([
        SnowballCapacitySchema,
        Type.Any({
          description:
            '<p>If your job is being created in one of the US regions, you have the option of specifying what size Snow device you\'d like for this job. In all other regions, Snowballs come with 80 TB in storage capacity.</p> <p>For more information, see "https://docs.aws.amazon.com/snowball/latest/snowcone-guide/snow-device-types.html" (Snow Family Devices and Capacity) in the <i>Snowcone User Guide</i> or "https://docs.aws.amazon.com/snowball/latest/developer-guide/snow-device-types.html" (Snow Family Devices and Capacity) in the <i>Snowcone User Guide</i>.</p>',
        }),
      ]),
    ),
    ShippingOption: Type.Optional(
      Type.Intersect([
        ShippingOptionSchema,
        Type.Any({
          description:
            "<p>The shipping speed for this job. This speed doesn't dictate how soon you'll get the Snow device, rather it represents how quickly the Snow device moves to its destination while in transit. Regional shipping speeds are as follows:</p> <ul> <li> <p>In Australia, you have access to express shipping. Typically, Snow devices shipped express are delivered in about a day.</p> </li> <li> <p>In the European Union (EU), you have access to express shipping. Typically, Snow devices shipped express are delivered in about a day. In addition, most countries in the EU have access to standard shipping, which typically takes less than a week, one way.</p> </li> <li> <p>In India, Snow devices are delivered in one to seven days.</p> </li> <li> <p>In the US, you have access to one-day shipping and two-day shipping.</p> </li> </ul>",
        }),
      ]),
    ),
    Notification: Type.Optional(
      Type.Intersect([
        NotificationSchema,
        Type.Any({
          description:
            'Defines the Amazon Simple Notification Service (Amazon SNS) notification settings for this job.',
        }),
      ]),
    ),
    ClusterId: Type.Optional(
      Type.Intersect([
        ClusterIdSchema,
        Type.Any({
          description:
            "The ID of a cluster. If you're creating a job for a node in a cluster, you need to provide only this <code>clusterId</code> value. The other job attributes are inherited from the cluster.",
        }),
      ]),
    ),
    SnowballType: Type.Optional(
      Type.Intersect([
        SnowballTypeSchema,
        Type.Any({
          description:
            '<p>The type of Snow Family devices to use for this job. </p> <note> <p>For cluster jobs, Amazon Web Services Snow Family currently supports only the <code>EDGE</code> device type.</p> </note> <p>The type of Amazon Web Services Snow device to use for this job. Currently, the only supported device type for cluster jobs is <code>EDGE</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/snowball/latest/developer-guide/device-differences.html">Snowball Edge Device Options</a> in the Snowball Edge Developer Guide.</p> <p>For more information, see "https://docs.aws.amazon.com/snowball/latest/snowcone-guide/snow-device-types.html" (Snow Family Devices and Capacity) in the <i>Snowcone User Guide</i> or "https://docs.aws.amazon.com/snowball/latest/developer-guide/snow-device-types.html" (Snow Family Devices and Capacity) in the <i>Snowcone User Guide</i>.</p>',
        }),
      ]),
    ),
    ForwardingAddressId: Type.Optional(
      Type.Intersect([
        AddressIdSchema,
        Type.Any({
          description:
            'The forwarding address ID for a job. This field is not supported in most Regions.',
        }),
      ]),
    ),
    TaxDocuments: Type.Optional(
      Type.Intersect([
        TaxDocumentsSchema,
        Type.Any({ description: 'The tax documents required in your Amazon Web Services Region.' }),
      ]),
    ),
    DeviceConfiguration: Type.Optional(
      Type.Intersect([
        DeviceConfigurationSchema,
        Type.Any({
          description:
            '<p>Defines the device configuration for an Snowcone job.</p> <p>For more information, see "https://docs.aws.amazon.com/snowball/latest/snowcone-guide/snow-device-types.html" (Snow Family Devices and Capacity) in the <i>Snowcone User Guide</i> or "https://docs.aws.amazon.com/snowball/latest/developer-guide/snow-device-types.html" (Snow Family Devices and Capacity) in the <i>Snowcone User Guide</i>.</p>',
        }),
      ]),
    ),
    RemoteManagement: Type.Optional(
      Type.Intersect([
        RemoteManagementSchema,
        Type.Any({
          description:
            'Allows you to securely operate and manage Snowcone devices remotely from outside of your internal network. When set to <code>INSTALLED_AUTOSTART</code>, remote management will automatically be available when the device arrives at your location. Otherwise, you need to use the Snowball Client to manage the device.',
        }),
      ]),
    ),
    LongTermPricingId: Type.Optional(
      Type.Intersect([
        LongTermPricingIdSchema,
        Type.Any({ description: 'The ID of the long-term pricing type for the device.' }),
      ]),
    ),
  },
  { ref: 'CreateJobRequest' },
)

export type CreateJobRequest = Static<typeof CreateJobRequestSchema>

export const ClusterLimitExceededExceptionSchema = Type.Any({
  ref: 'ClusterLimitExceededException',
})

export type ClusterLimitExceededException = Static<typeof ClusterLimitExceededExceptionSchema>

export const CreateLongTermPricingResultSchema = Type.Object(
  {
    LongTermPricingId: Type.Optional(
      Type.Intersect([
        LongTermPricingIdSchema,
        Type.Any({ description: 'The ID of the long-term pricing type for the device.' }),
      ]),
    ),
  },
  { ref: 'CreateLongTermPricingResult' },
)

export type CreateLongTermPricingResult = Static<typeof CreateLongTermPricingResultSchema>

export const LongTermPricingTypeSchema = Type.Union(
  [Type.Literal('OneYear'), Type.Literal('ThreeYear'), Type.Literal('OneMonth')],
  { ref: 'LongTermPricingType' },
)

export type LongTermPricingType = Static<typeof LongTermPricingTypeSchema>

export const JavaBooleanSchema = Type.Boolean({ ref: 'JavaBoolean' })

export type JavaBoolean = Static<typeof JavaBooleanSchema>

export const CreateLongTermPricingRequestSchema = Type.Object(
  {
    LongTermPricingType: Type.Intersect([
      LongTermPricingTypeSchema,
      Type.Any({
        description:
          'The type of long-term pricing option you want for the device, either 1-year or 3-year long-term pricing.',
      }),
    ]),
    IsLongTermPricingAutoRenew: Type.Optional(
      Type.Intersect([
        JavaBooleanSchema,
        Type.Any({
          description:
            'Specifies whether the current long-term pricing type for the device should be renewed.',
        }),
      ]),
    ),
    SnowballType: Type.Optional(
      Type.Intersect([
        SnowballTypeSchema,
        Type.Any({
          description: 'The type of Snow Family devices to use for the long-term pricing job.',
        }),
      ]),
    ),
  },
  { ref: 'CreateLongTermPricingRequest' },
)

export type CreateLongTermPricingRequest = Static<typeof CreateLongTermPricingRequestSchema>

export const ShippingLabelStatusSchema = Type.Union(
  [
    Type.Literal('InProgress'),
    Type.Literal('TimedOut'),
    Type.Literal('Succeeded'),
    Type.Literal('Failed'),
  ],
  { ref: 'ShippingLabelStatus' },
)

export type ShippingLabelStatus = Static<typeof ShippingLabelStatusSchema>

export const CreateReturnShippingLabelResultSchema = Type.Object(
  {
    Status: Type.Optional(
      Type.Intersect([
        ShippingLabelStatusSchema,
        Type.Any({
          description:
            'The status information of the task on a Snow device that is being returned to Amazon Web Services.',
        }),
      ]),
    ),
  },
  { ref: 'CreateReturnShippingLabelResult' },
)

export type CreateReturnShippingLabelResult = Static<typeof CreateReturnShippingLabelResultSchema>

export const CreateReturnShippingLabelRequestSchema = Type.Object(
  {
    JobId: Type.Intersect([
      JobIdSchema,
      Type.Any({
        description:
          'The ID for a job that you want to create the return shipping label for; for example, <code>JID123e4567-e89b-12d3-a456-426655440000</code>.',
      }),
    ]),
    ShippingOption: Type.Optional(
      Type.Intersect([
        ShippingOptionSchema,
        Type.Any({
          description:
            "The shipping speed for a particular job. This speed doesn't dictate how soon the device is returned to Amazon Web Services. This speed represents how quickly it moves to its destination while in transit. Regional shipping speeds are as follows:",
        }),
      ]),
    ),
  },
  { ref: 'CreateReturnShippingLabelRequest' },
)

export type CreateReturnShippingLabelRequest = Static<typeof CreateReturnShippingLabelRequestSchema>

export const ConflictExceptionSchema = Type.Any({ ref: 'ConflictException' })

export type ConflictException = Static<typeof ConflictExceptionSchema>

export const ReturnShippingLabelAlreadyExistsExceptionSchema = Type.Any({
  ref: 'ReturnShippingLabelAlreadyExistsException',
})

export type ReturnShippingLabelAlreadyExistsException = Static<
  typeof ReturnShippingLabelAlreadyExistsExceptionSchema
>

export const DescribeAddressResultSchema = Type.Object(
  {
    Address: Type.Optional(
      Type.Intersect([
        AddressSchema,
        Type.Any({
          description:
            'The address that you want the Snow device(s) associated with a specific job to be shipped to.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeAddressResult',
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
  },
)

export type DescribeAddressResult = Static<typeof DescribeAddressResultSchema>

export const DescribeAddressRequestSchema = Type.Object(
  {
    AddressId: Type.Intersect([
      AddressIdSchema,
      Type.Any({ description: 'The automatically generated ID for a specific address.' }),
    ]),
  },
  { ref: 'DescribeAddressRequest' },
)

export type DescribeAddressRequest = Static<typeof DescribeAddressRequestSchema>

export const AddressListSchema = Type.Array(AddressSchema, { ref: 'AddressList' })

export type AddressList = Static<typeof AddressListSchema>

export const DescribeAddressesResultSchema = Type.Object(
  {
    Addresses: Type.Optional(
      Type.Intersect([
        AddressListSchema,
        Type.Any({
          description: 'The Snow device shipping addresses that were created for this account.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'HTTP requests are stateless. If you use the automatically generated <code>NextToken</code> value in your next <code>DescribeAddresses</code> call, your list of returned addresses will start from this point in the array.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeAddressesResult',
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
  },
)

export type DescribeAddressesResult = Static<typeof DescribeAddressesResultSchema>

export const ListLimitSchema = Type.Integer({ ref: 'ListLimit', minimum: 0, maximum: 100 })

export type ListLimit = Static<typeof ListLimitSchema>

export const DescribeAddressesRequestSchema = Type.Object(
  {
    MaxResults: Type.Optional(
      Type.Intersect([
        ListLimitSchema,
        Type.Any({ description: 'The number of <code>ADDRESS</code> objects to return.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'HTTP requests are stateless. To identify what object comes "next" in the list of <code>ADDRESS</code> objects, you have the option of specifying a value for <code>NextToken</code> as the starting point for your list of returned addresses.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeAddressesRequest' },
)

export type DescribeAddressesRequest = Static<typeof DescribeAddressesRequestSchema>

export const InvalidNextTokenExceptionSchema = Type.Any({ ref: 'InvalidNextTokenException' })

export type InvalidNextTokenException = Static<typeof InvalidNextTokenExceptionSchema>

export const ClusterStateSchema = Type.Union(
  [
    Type.Literal('AwaitingQuorum'),
    Type.Literal('Pending'),
    Type.Literal('InUse'),
    Type.Literal('Complete'),
    Type.Literal('Cancelled'),
  ],
  { ref: 'ClusterState' },
)

export type ClusterState = Static<typeof ClusterStateSchema>

export const ClusterMetadataSchema = Type.Object(
  {
    ClusterId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The automatically generated ID for a cluster.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The optional description of the cluster.' }),
      ]),
    ),
    KmsKeyARN: Type.Optional(
      Type.Intersect([
        KmsKeyARNSchema,
        Type.Any({
          description:
            'The <code>KmsKeyARN</code> Amazon Resource Name (ARN) associated with this cluster. This ARN was created using the <a href="https://docs.aws.amazon.com/kms/latest/APIReference/API_CreateKey.html">CreateKey</a> API action in Key Management Service (KMS.',
        }),
      ]),
    ),
    RoleARN: Type.Optional(
      Type.Intersect([
        RoleARNSchema,
        Type.Any({
          description:
            'The role ARN associated with this cluster. This ARN was created using the <a href="https://docs.aws.amazon.com/IAM/latest/APIReference/API_CreateRole.html">CreateRole</a> API action in Identity and Access Management (IAM).',
        }),
      ]),
    ),
    ClusterState: Type.Optional(
      Type.Intersect([
        ClusterStateSchema,
        Type.Any({ description: 'The current status of the cluster.' }),
      ]),
    ),
    JobType: Type.Optional(
      Type.Intersect([
        JobTypeSchema,
        Type.Any({
          description:
            'The type of job for this cluster. Currently, the only job type supported for clusters is <code>LOCAL_USE</code>.',
        }),
      ]),
    ),
    SnowballType: Type.Optional(
      Type.Intersect([
        SnowballTypeSchema,
        Type.Any({
          description:
            '<p>The type of Snowcone device to use for this cluster. </p> <note> <p>For cluster jobs, Amazon Web Services Snow Family currently supports only the <code>EDGE</code> device type.</p> </note>',
        }),
      ]),
    ),
    CreationDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The creation date for this cluster.' }),
      ]),
    ),
    Resources: Type.Optional(
      Type.Intersect([
        JobResourceSchema,
        Type.Any({
          description:
            'The arrays of <a>JobResource</a> objects that can include updated <a>S3Resource</a> objects or <a>LambdaResource</a> objects.',
        }),
      ]),
    ),
    AddressId: Type.Optional(
      Type.Intersect([
        AddressIdSchema,
        Type.Any({ description: 'The automatically generated ID for a specific address.' }),
      ]),
    ),
    ShippingOption: Type.Optional(
      Type.Intersect([
        ShippingOptionSchema,
        Type.Any({
          description:
            "<p>The shipping speed for each node in this cluster. This speed doesn't dictate how soon you'll get each device, rather it represents how quickly each device moves to its destination while in transit. Regional shipping speeds are as follows:</p> <ul> <li> <p>In Australia, you have access to express shipping. Typically, devices shipped express are delivered in about a day.</p> </li> <li> <p>In the European Union (EU), you have access to express shipping. Typically, Snow devices shipped express are delivered in about a day. In addition, most countries in the EU have access to standard shipping, which typically takes less than a week, one way.</p> </li> <li> <p>In India, Snow devices are delivered in one to seven days.</p> </li> <li> <p>In the US, you have access to one-day shipping and two-day shipping.</p> </li> </ul>",
        }),
      ]),
    ),
    Notification: Type.Optional(
      Type.Intersect([
        NotificationSchema,
        Type.Any({
          description:
            'The Amazon Simple Notification Service (Amazon SNS) notification settings for this cluster.',
        }),
      ]),
    ),
    ForwardingAddressId: Type.Optional(
      Type.Intersect([
        AddressIdSchema,
        Type.Any({
          description:
            'The ID of the address that you want a cluster shipped to, after it will be shipped to its primary address. This field is not supported in most regions.',
        }),
      ]),
    ),
    TaxDocuments: Type.Optional(
      Type.Intersect([
        TaxDocumentsSchema,
        Type.Any({ description: 'The tax documents required in your Amazon Web Services Region.' }),
      ]),
    ),
    OnDeviceServiceConfiguration: Type.Optional(
      Type.Intersect([
        OnDeviceServiceConfigurationSchema,
        Type.Any({
          description:
            'Represents metadata and configuration settings for services on an Amazon Web Services Snow Family device.',
        }),
      ]),
    ),
  },
  { ref: 'ClusterMetadata', description: 'Contains metadata about a specific cluster.' },
)

export type ClusterMetadata = Static<typeof ClusterMetadataSchema>

export const DescribeClusterResultSchema = Type.Object(
  {
    ClusterMetadata: Type.Optional(
      Type.Intersect([
        ClusterMetadataSchema,
        Type.Any({
          description:
            'Information about a specific cluster, including shipping information, cluster status, and other important metadata.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeClusterResult',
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
  },
)

export type DescribeClusterResult = Static<typeof DescribeClusterResultSchema>

export const DescribeClusterRequestSchema = Type.Object(
  {
    ClusterId: Type.Intersect([
      ClusterIdSchema,
      Type.Any({ description: 'The automatically generated ID for a cluster.' }),
    ]),
  },
  { ref: 'DescribeClusterRequest' },
)

export type DescribeClusterRequest = Static<typeof DescribeClusterRequestSchema>

export const ShipmentSchema = Type.Object(
  {
    Status: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Status information for a shipment.' }),
      ]),
    ),
    TrackingNumber: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>The tracking number for this job. Using this tracking number with your region's carrier's website, you can track a Snow device as the carrier transports it.</p> <p>For India, the carrier is Amazon Logistics. For all other regions, UPS is the carrier.</p>",
        }),
      ]),
    ),
  },
  {
    ref: 'Shipment',
    description:
      'The <code>Status</code> and <code>TrackingNumber</code> information for an inbound or outbound shipment.',
  },
)

export type Shipment = Static<typeof ShipmentSchema>

export const ShippingDetailsSchema = Type.Object(
  {
    ShippingOption: Type.Optional(
      Type.Intersect([
        ShippingOptionSchema,
        Type.Any({
          description:
            "<p>The shipping speed for a particular job. This speed doesn't dictate how soon you'll get the Snow device from the job's creation date. This speed represents how quickly it moves to its destination while in transit. Regional shipping speeds are as follows:</p> <ul> <li> <p>In Australia, you have access to express shipping. Typically, Snow devices shipped express are delivered in about a day.</p> </li> <li> <p>In the European Union (EU), you have access to express shipping. Typically, Snow devices shipped express are delivered in about a day. In addition, most countries in the EU have access to standard shipping, which typically takes less than a week, one way.</p> </li> <li> <p>In India, Snow devices are delivered in one to seven days.</p> </li> <li> <p>In the United States of America (US), you have access to one-day shipping and two-day shipping.</p> </li> </ul>",
        }),
      ]),
    ),
    InboundShipment: Type.Optional(
      Type.Intersect([
        ShipmentSchema,
        Type.Any({
          description:
            'The <code>Status</code> and <code>TrackingNumber</code> values for a Snow device being returned to Amazon Web Services for a particular job.',
        }),
      ]),
    ),
    OutboundShipment: Type.Optional(
      Type.Intersect([
        ShipmentSchema,
        Type.Any({
          description:
            'The <code>Status</code> and <code>TrackingNumber</code> values for a Snow device being delivered to the address that you specified for a particular job.',
        }),
      ]),
    ),
  },
  {
    ref: 'ShippingDetails',
    description:
      "A job's shipping information, including inbound and outbound tracking numbers and shipping speed options.",
  },
)

export type ShippingDetails = Static<typeof ShippingDetailsSchema>

export const LongSchema = Type.Integer({ ref: 'Long' })

export type Long = Static<typeof LongSchema>

export const DataTransferSchema = Type.Object(
  {
    BytesTransferred: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description: 'The number of bytes transferred between a Snow device and Amazon S3.',
        }),
      ]),
    ),
    ObjectsTransferred: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description: 'The number of objects transferred between a Snow device and Amazon S3.',
        }),
      ]),
    ),
    TotalBytes: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'The total bytes of data for a transfer between a Snow device and Amazon S3. This value is set to 0 (zero) until all the keys that will be transferred have been listed.',
        }),
      ]),
    ),
    TotalObjects: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'The total number of objects for a transfer between a Snow device and Amazon S3. This value is set to 0 (zero) until all the keys that will be transferred have been listed.',
        }),
      ]),
    ),
  },
  {
    ref: 'DataTransfer',
    description:
      "Defines the real-time status of a Snow device's data transfer while the device is at Amazon Web Services. This data is only available while a job has a <code>JobState</code> value of <code>InProgress</code>, for both import and export jobs.",
  },
)

export type DataTransfer = Static<typeof DataTransferSchema>

export const JobLogsSchema = Type.Object(
  {
    JobCompletionReportURI: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A link to an Amazon S3 presigned URL where the job completion report is located.',
        }),
      ]),
    ),
    JobSuccessLogURI: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'A link to an Amazon S3 presigned URL where the job success log is located.',
        }),
      ]),
    ),
    JobFailureLogURI: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'A link to an Amazon S3 presigned URL where the job failure log is located.',
        }),
      ]),
    ),
  },
  {
    ref: 'JobLogs',
    description:
      "<p>Contains job logs. Whenever a Snow device is used to import data into or export data out of Amazon S3, you'll have the option of downloading a PDF job report. Job logs are returned as a part of the response syntax of the <code>DescribeJob</code> action in the <code>JobMetadata</code> data type. The job logs can be accessed for up to 60 minutes after this request has been made. To access any of the job logs after 60 minutes have passed, you'll have to make another call to the <code>DescribeJob</code> action.</p> <p>For import jobs, the PDF job report becomes available at the end of the import process. For export jobs, your job report typically becomes available while the Snow device for your job part is being delivered to you.</p> <p>The job report provides you insight into the state of your Amazon S3 data transfer. The report includes details about your job or job part for your records.</p> <p>For deeper visibility into the status of your transferred objects, you can look at the two associated logs: a success log and a failure log. The logs are saved in comma-separated value (CSV) format, and the name of each log includes the ID of the job or job part that the log describes.</p>",
  },
)

export type JobLogs = Static<typeof JobLogsSchema>

export const JobMetadataSchema = Type.Object(
  {
    JobId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The automatically generated ID for a job, for example <code>JID123e4567-e89b-12d3-a456-426655440000</code>.',
        }),
      ]),
    ),
    JobState: Type.Optional(
      Type.Intersect([
        JobStateSchema,
        Type.Any({ description: 'The current status of the jobs.' }),
      ]),
    ),
    JobType: Type.Optional(
      Type.Intersect([JobTypeSchema, Type.Any({ description: 'The type of job.' })]),
    ),
    SnowballType: Type.Optional(
      Type.Intersect([
        SnowballTypeSchema,
        Type.Any({ description: 'The type of device used with this job.' }),
      ]),
    ),
    CreationDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The creation date for this job.' }),
      ]),
    ),
    Resources: Type.Optional(
      Type.Intersect([
        JobResourceSchema,
        Type.Any({
          description:
            'An array of <code>S3Resource</code> objects. Each <code>S3Resource</code> object represents an Amazon S3 bucket that your transferred data will be exported from or imported into.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The description of the job, provided at job creation.' }),
      ]),
    ),
    KmsKeyARN: Type.Optional(
      Type.Intersect([
        KmsKeyARNSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) for the Key Management Service (KMS) key associated with this job. This ARN was created using the <a href="https://docs.aws.amazon.com/kms/latest/APIReference/API_CreateKey.html">CreateKey</a> API action in KMS.',
        }),
      ]),
    ),
    RoleARN: Type.Optional(
      Type.Intersect([
        RoleARNSchema,
        Type.Any({
          description:
            'The role ARN associated with this job. This ARN was created using the <a href="https://docs.aws.amazon.com/IAM/latest/APIReference/API_CreateRole.html">CreateRole</a> API action in Identity and Access Management.',
        }),
      ]),
    ),
    AddressId: Type.Optional(
      Type.Intersect([
        AddressIdSchema,
        Type.Any({
          description: 'The ID for the address that you want the Snow device shipped to.',
        }),
      ]),
    ),
    ShippingDetails: Type.Optional(
      Type.Intersect([
        ShippingDetailsSchema,
        Type.Any({
          description:
            "A job's shipping information, including inbound and outbound tracking numbers and shipping speed options.",
        }),
      ]),
    ),
    SnowballCapacityPreference: Type.Optional(
      Type.Intersect([
        SnowballCapacitySchema,
        Type.Any({
          description:
            '<p>The Snow device capacity preference for this job, specified at job creation. In US regions, you can choose between 50 TB and 80 TB Snowballs. All other regions use 80 TB capacity Snowballs.</p> <p>For more information, see "https://docs.aws.amazon.com/snowball/latest/snowcone-guide/snow-device-types.html" (Snow Family Devices and Capacity) in the <i>Snowcone User Guide</i> or "https://docs.aws.amazon.com/snowball/latest/developer-guide/snow-device-types.html" (Snow Family Devices and Capacity) in the <i>Snowcone User Guide</i>.</p>',
        }),
      ]),
    ),
    Notification: Type.Optional(
      Type.Intersect([
        NotificationSchema,
        Type.Any({
          description:
            'The Amazon Simple Notification Service (Amazon SNS) notification settings associated with a specific job. The <code>Notification</code> object is returned as a part of the response syntax of the <code>DescribeJob</code> action in the <code>JobMetadata</code> data type.',
        }),
      ]),
    ),
    DataTransferProgress: Type.Optional(
      Type.Intersect([
        DataTransferSchema,
        Type.Any({
          description:
            "A value that defines the real-time status of a Snow device's data transfer while the device is at Amazon Web Services. This data is only available while a job has a <code>JobState</code> value of <code>InProgress</code>, for both import and export jobs.",
        }),
      ]),
    ),
    JobLogInfo: Type.Optional(
      Type.Intersect([
        JobLogsSchema,
        Type.Any({
          description:
            'Links to Amazon S3 presigned URLs for the job report and logs. For import jobs, the PDF job report becomes available at the end of the import process. For export jobs, your job report typically becomes available while the Snow device for your job part is being delivered to you.',
        }),
      ]),
    ),
    ClusterId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The 39-character ID for the cluster, for example <code>CID123e4567-e89b-12d3-a456-426655440000</code>.',
        }),
      ]),
    ),
    ForwardingAddressId: Type.Optional(
      Type.Intersect([
        AddressIdSchema,
        Type.Any({
          description:
            'The ID of the address that you want a job shipped to, after it will be shipped to its primary address. This field is not supported in most regions.',
        }),
      ]),
    ),
    TaxDocuments: Type.Optional(
      Type.Intersect([
        TaxDocumentsSchema,
        Type.Any({
          description:
            'The metadata associated with the tax documents required in your Amazon Web Services Region.',
        }),
      ]),
    ),
    DeviceConfiguration: Type.Optional(DeviceConfigurationSchema),
    RemoteManagement: Type.Optional(
      Type.Intersect([
        RemoteManagementSchema,
        Type.Any({
          description:
            'Allows you to securely operate and manage Snowcone devices remotely from outside of your internal network. When set to <code>INSTALLED_AUTOSTART</code>, remote management will automatically be available when the device arrives at your location. Otherwise, you need to use the Snowball Client to manage the device.',
        }),
      ]),
    ),
    LongTermPricingId: Type.Optional(
      Type.Intersect([
        LongTermPricingIdSchema,
        Type.Any({ description: 'The ID of the long-term pricing type for the device.' }),
      ]),
    ),
    OnDeviceServiceConfiguration: Type.Optional(
      Type.Intersect([
        OnDeviceServiceConfigurationSchema,
        Type.Any({
          description:
            'Represents metadata and configuration settings for services on an Amazon Web Services Snow Family device.',
        }),
      ]),
    ),
  },
  {
    ref: 'JobMetadata',
    description:
      'Contains information about a specific job including shipping information, job status, and other important metadata. This information is returned as a part of the response syntax of the <code>DescribeJob</code> action.',
  },
)

export type JobMetadata = Static<typeof JobMetadataSchema>

export const JobMetadataListSchema = Type.Array(JobMetadataSchema, { ref: 'JobMetadataList' })

export type JobMetadataList = Static<typeof JobMetadataListSchema>

export const DescribeJobResultSchema = Type.Object(
  {
    JobMetadata: Type.Optional(
      Type.Intersect([
        JobMetadataSchema,
        Type.Any({
          description:
            'Information about a specific job, including shipping information, job status, and other important metadata.',
        }),
      ]),
    ),
    SubJobMetadata: Type.Optional(
      Type.Intersect([
        JobMetadataListSchema,
        Type.Any({
          description:
            'Information about a specific job part (in the case of an export job), including shipping information, job status, and other important metadata.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeJobResult',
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
  },
)

export type DescribeJobResult = Static<typeof DescribeJobResultSchema>

export const DescribeJobRequestSchema = Type.Object(
  {
    JobId: Type.Intersect([
      JobIdSchema,
      Type.Any({
        description:
          'The automatically generated ID for a job, for example <code>JID123e4567-e89b-12d3-a456-426655440000</code>.',
      }),
    ]),
  },
  { ref: 'DescribeJobRequest' },
)

export type DescribeJobRequest = Static<typeof DescribeJobRequestSchema>

export const DescribeReturnShippingLabelResultSchema = Type.Object(
  {
    Status: Type.Optional(
      Type.Intersect([
        ShippingLabelStatusSchema,
        Type.Any({
          description:
            'The status information of the task on a Snow device that is being returned to Amazon Web Services.',
        }),
      ]),
    ),
    ExpirationDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The expiration date of the current return shipping label.' }),
      ]),
    ),
    ReturnShippingLabelURI: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The pre-signed Amazon S3 URI used to download the return shipping label.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeReturnShippingLabelResult' },
)

export type DescribeReturnShippingLabelResult = Static<
  typeof DescribeReturnShippingLabelResultSchema
>

export const DescribeReturnShippingLabelRequestSchema = Type.Object(
  {
    JobId: Type.Intersect([
      JobIdSchema,
      Type.Any({
        description:
          'The automatically generated ID for a job, for example <code>JID123e4567-e89b-12d3-a456-426655440000</code>.',
      }),
    ]),
  },
  { ref: 'DescribeReturnShippingLabelRequest' },
)

export type DescribeReturnShippingLabelRequest = Static<
  typeof DescribeReturnShippingLabelRequestSchema
>

export const GetJobManifestResultSchema = Type.Object(
  {
    ManifestURI: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon S3 presigned URL for the manifest file associated with the specified <code>JobId</code> value.',
        }),
      ]),
    ),
  },
  {
    ref: 'GetJobManifestResult',
    examples: [
      {
        ManifestURI:
          'https://awsie-frosty-manifests-prod.s3.amazonaws.com/JID123e4567-e89b-12d3-a456-426655440000_manifest.bin?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Date=20161224T005115Z&X-Amz-SignedHeaders=...',
      },
    ],
  },
)

export type GetJobManifestResult = Static<typeof GetJobManifestResultSchema>

export const GetJobManifestRequestSchema = Type.Object(
  {
    JobId: Type.Intersect([
      JobIdSchema,
      Type.Any({
        description:
          'The ID for a job that you want to get the manifest file for, for example <code>JID123e4567-e89b-12d3-a456-426655440000</code>.',
      }),
    ]),
  },
  { ref: 'GetJobManifestRequest' },
)

export type GetJobManifestRequest = Static<typeof GetJobManifestRequestSchema>

export const GetJobUnlockCodeResultSchema = Type.Object(
  {
    UnlockCode: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The <code>UnlockCode</code> value for the specified job. The <code>UnlockCode</code> value can be accessed for up to 360 days after the job has been created.',
        }),
      ]),
    ),
  },
  { ref: 'GetJobUnlockCodeResult', examples: [{ UnlockCode: '12345-abcde-56789-fghij-01234' }] },
)

export type GetJobUnlockCodeResult = Static<typeof GetJobUnlockCodeResultSchema>

export const GetJobUnlockCodeRequestSchema = Type.Object(
  {
    JobId: Type.Intersect([
      JobIdSchema,
      Type.Any({
        description:
          'The ID for the job that you want to get the <code>UnlockCode</code> value for, for example <code>JID123e4567-e89b-12d3-a456-426655440000</code>.',
      }),
    ]),
  },
  { ref: 'GetJobUnlockCodeRequest' },
)

export type GetJobUnlockCodeRequest = Static<typeof GetJobUnlockCodeRequestSchema>

export const IntegerSchema = Type.Integer({ ref: 'Integer' })

export type Integer = Static<typeof IntegerSchema>

export const GetSnowballUsageResultSchema = Type.Object(
  {
    SnowballLimit: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The service limit for number of Snow devices this account can have at once. The default service limit is 1 (one).',
        }),
      ]),
    ),
    SnowballsInUse: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description: 'The number of Snow devices that this account is currently using.',
        }),
      ]),
    ),
  },
  { ref: 'GetSnowballUsageResult', examples: [{ SnowballLimit: 1, SnowballsInUse: 0 }] },
)

export type GetSnowballUsageResult = Static<typeof GetSnowballUsageResultSchema>

export const GetSnowballUsageRequestSchema = Type.Object({}, { ref: 'GetSnowballUsageRequest' })

export type GetSnowballUsageRequest = Static<typeof GetSnowballUsageRequestSchema>

export const GetSoftwareUpdatesResultSchema = Type.Object(
  {
    UpdatesURI: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The Amazon S3 presigned URL for the update file associated with the specified <code>JobId</code> value. The software update will be available for 2 days after this request is made. To access an update after the 2 days have passed, you'll have to make another call to <code>GetSoftwareUpdates</code>.",
        }),
      ]),
    ),
  },
  { ref: 'GetSoftwareUpdatesResult' },
)

export type GetSoftwareUpdatesResult = Static<typeof GetSoftwareUpdatesResultSchema>

export const GetSoftwareUpdatesRequestSchema = Type.Object(
  {
    JobId: Type.Intersect([
      JobIdSchema,
      Type.Any({
        description:
          'The ID for a job that you want to get the software update file for, for example <code>JID123e4567-e89b-12d3-a456-426655440000</code>.',
      }),
    ]),
  },
  { ref: 'GetSoftwareUpdatesRequest' },
)

export type GetSoftwareUpdatesRequest = Static<typeof GetSoftwareUpdatesRequestSchema>

export const ListClusterJobsResultSchema = Type.Object(
  {
    JobListEntries: Type.Optional(
      Type.Intersect([
        JobListEntryListSchema,
        Type.Any({
          description:
            "Each <code>JobListEntry</code> object contains a job's state, a job's ID, and a value that indicates whether the job is a job part, in the case of export jobs. ",
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'HTTP requests are stateless. If you use the automatically generated <code>NextToken</code> value in your next <code>ListClusterJobsResult</code> call, your list of returned jobs will start from this point in the array.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListClusterJobsResult',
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
  },
)

export type ListClusterJobsResult = Static<typeof ListClusterJobsResultSchema>

export const ListClusterJobsRequestSchema = Type.Object(
  {
    ClusterId: Type.Intersect([
      ClusterIdSchema,
      Type.Any({
        description:
          'The 39-character ID for the cluster that you want to list, for example <code>CID123e4567-e89b-12d3-a456-426655440000</code>.',
      }),
    ]),
    MaxResults: Type.Optional(
      Type.Intersect([
        ListLimitSchema,
        Type.Any({ description: 'The number of <code>JobListEntry</code> objects to return.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'HTTP requests are stateless. To identify what object comes "next" in the list of <code>JobListEntry</code> objects, you have the option of specifying <code>NextToken</code> as the starting point for your returned list.',
        }),
      ]),
    ),
  },
  { ref: 'ListClusterJobsRequest' },
)

export type ListClusterJobsRequest = Static<typeof ListClusterJobsRequestSchema>

export const ClusterListEntrySchema = Type.Object(
  {
    ClusterId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The 39-character ID for the cluster that you want to list, for example <code>CID123e4567-e89b-12d3-a456-426655440000</code>.',
        }),
      ]),
    ),
    ClusterState: Type.Optional(
      Type.Intersect([
        ClusterStateSchema,
        Type.Any({
          description:
            'The current state of this cluster. For information about the state of a specific node, see <a>JobListEntry$JobState</a>.',
        }),
      ]),
    ),
    CreationDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The creation date for this cluster.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Defines an optional description of the cluster, for example <code>Environmental Data Cluster-01</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'ClusterListEntry',
    description: "Contains a cluster's state, a cluster's ID, and other important information.",
  },
)

export type ClusterListEntry = Static<typeof ClusterListEntrySchema>

export const ClusterListEntryListSchema = Type.Array(ClusterListEntrySchema, {
  ref: 'ClusterListEntryList',
})

export type ClusterListEntryList = Static<typeof ClusterListEntryListSchema>

export const ListClustersResultSchema = Type.Object(
  {
    ClusterListEntries: Type.Optional(
      Type.Intersect([
        ClusterListEntryListSchema,
        Type.Any({
          description:
            "Each <code>ClusterListEntry</code> object contains a cluster's state, a cluster's ID, and other important status information.",
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'HTTP requests are stateless. If you use the automatically generated <code>NextToken</code> value in your next <code>ClusterListEntry</code> call, your list of returned clusters will start from this point in the array.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListClustersResult',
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
  },
)

export type ListClustersResult = Static<typeof ListClustersResultSchema>

export const ListClustersRequestSchema = Type.Object(
  {
    MaxResults: Type.Optional(
      Type.Intersect([
        ListLimitSchema,
        Type.Any({ description: 'The number of <code>ClusterListEntry</code> objects to return.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'HTTP requests are stateless. To identify what object comes "next" in the list of <code>ClusterListEntry</code> objects, you have the option of specifying <code>NextToken</code> as the starting point for your returned list.',
        }),
      ]),
    ),
  },
  { ref: 'ListClustersRequest' },
)

export type ListClustersRequest = Static<typeof ListClustersRequestSchema>

export const CompatibleImageSchema = Type.Object(
  {
    AmiId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The unique identifier for an individual Snow device AMI.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The optional name of a compatible image.' }),
      ]),
    ),
  },
  {
    ref: 'CompatibleImage',
    description:
      "A JSON-formatted object that describes a compatible Amazon Machine Image (AMI), including the ID and name for a Snow device AMI. This AMI is compatible with the device's physical hardware requirements, and it should be able to be run in an SBE1 instance on the device.",
  },
)

export type CompatibleImage = Static<typeof CompatibleImageSchema>

export const CompatibleImageListSchema = Type.Array(CompatibleImageSchema, {
  ref: 'CompatibleImageList',
})

export type CompatibleImageList = Static<typeof CompatibleImageListSchema>

export const ListCompatibleImagesResultSchema = Type.Object(
  {
    CompatibleImages: Type.Optional(
      Type.Intersect([
        CompatibleImageListSchema,
        Type.Any({
          description:
            'A JSON-formatted object that describes a compatible AMI, including the ID and name for a Snow device AMI.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Because HTTP requests are stateless, this is the starting point for your next list of returned images.',
        }),
      ]),
    ),
  },
  { ref: 'ListCompatibleImagesResult' },
)

export type ListCompatibleImagesResult = Static<typeof ListCompatibleImagesResultSchema>

export const ListCompatibleImagesRequestSchema = Type.Object(
  {
    MaxResults: Type.Optional(
      Type.Intersect([
        ListLimitSchema,
        Type.Any({
          description:
            'The maximum number of results for the list of compatible images. Currently, a Snowball Edge device can store 10 AMIs.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'HTTP requests are stateless. To identify what object comes "next" in the list of compatible images, you can specify a value for <code>NextToken</code> as the starting point for your list of returned images.',
        }),
      ]),
    ),
  },
  { ref: 'ListCompatibleImagesRequest' },
)

export type ListCompatibleImagesRequest = Static<typeof ListCompatibleImagesRequestSchema>

export const ListJobsResultSchema = Type.Object(
  {
    JobListEntries: Type.Optional(
      Type.Intersect([
        JobListEntryListSchema,
        Type.Any({
          description:
            "Each <code>JobListEntry</code> object contains a job's state, a job's ID, and a value that indicates whether the job is a job part, in the case of export jobs. ",
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'HTTP requests are stateless. If you use this automatically generated <code>NextToken</code> value in your next <code>ListJobs</code> call, your returned <code>JobListEntry</code> objects will start from this point in the array.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListJobsResult',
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
  },
)

export type ListJobsResult = Static<typeof ListJobsResultSchema>

export const ListJobsRequestSchema = Type.Object(
  {
    MaxResults: Type.Optional(
      Type.Intersect([
        ListLimitSchema,
        Type.Any({ description: 'The number of <code>JobListEntry</code> objects to return.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'HTTP requests are stateless. To identify what object comes "next" in the list of <code>JobListEntry</code> objects, you have the option of specifying <code>NextToken</code> as the starting point for your returned list.',
        }),
      ]),
    ),
  },
  { ref: 'ListJobsRequest' },
)

export type ListJobsRequest = Static<typeof ListJobsRequestSchema>

export const LongTermPricingAssociatedJobIdListSchema = Type.Array(JobIdSchema, {
  ref: 'LongTermPricingAssociatedJobIdList',
})

export type LongTermPricingAssociatedJobIdList = Static<
  typeof LongTermPricingAssociatedJobIdListSchema
>

export const LongTermPricingListEntrySchema = Type.Object(
  {
    LongTermPricingId: Type.Optional(
      Type.Intersect([
        LongTermPricingIdSchema,
        Type.Any({ description: 'The ID of the long-term pricing type for the device.' }),
      ]),
    ),
    LongTermPricingEndDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The end date the long-term pricing contract.' }),
      ]),
    ),
    LongTermPricingStartDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The start date of the long-term pricing contract.' }),
      ]),
    ),
    LongTermPricingType: Type.Optional(
      Type.Intersect([
        LongTermPricingTypeSchema,
        Type.Any({
          description: 'The type of long-term pricing that was selected for the device.',
        }),
      ]),
    ),
    CurrentActiveJob: Type.Optional(
      Type.Intersect([
        JobIdSchema,
        Type.Any({
          description: 'The current active jobs on the device the long-term pricing type.',
        }),
      ]),
    ),
    ReplacementJob: Type.Optional(
      Type.Intersect([
        JobIdSchema,
        Type.Any({
          description:
            'A new device that replaces a device that is ordered with long-term pricing.',
        }),
      ]),
    ),
    IsLongTermPricingAutoRenew: Type.Optional(
      Type.Intersect([
        JavaBooleanSchema,
        Type.Any({
          description:
            'If set to <code>true</code>, specifies that the current long-term pricing type for the device should be automatically renewed before the long-term pricing contract expires.',
        }),
      ]),
    ),
    LongTermPricingStatus: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The status of the long-term pricing type.' }),
      ]),
    ),
    SnowballType: Type.Optional(
      Type.Intersect([
        SnowballTypeSchema,
        Type.Any({
          description:
            'The type of Snow Family devices associated with this long-term pricing job.',
        }),
      ]),
    ),
    JobIds: Type.Optional(
      Type.Intersect([
        LongTermPricingAssociatedJobIdListSchema,
        Type.Any({
          description: 'The IDs of the jobs that are associated with a long-term pricing type.',
        }),
      ]),
    ),
  },
  {
    ref: 'LongTermPricingListEntry',
    description:
      'Each <code>LongTermPricingListEntry</code> object contains information about a long-term pricing type.',
  },
)

export type LongTermPricingListEntry = Static<typeof LongTermPricingListEntrySchema>

export const LongTermPricingEntryListSchema = Type.Array(LongTermPricingListEntrySchema, {
  ref: 'LongTermPricingEntryList',
})

export type LongTermPricingEntryList = Static<typeof LongTermPricingEntryListSchema>

export const ListLongTermPricingResultSchema = Type.Object(
  {
    LongTermPricingEntries: Type.Optional(
      Type.Intersect([
        LongTermPricingEntryListSchema,
        Type.Any({
          description:
            'Each <code>LongTermPricingEntry</code> object contains a status, ID, and other information about the <code>LongTermPricing</code> type. ',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Because HTTP requests are stateless, this is the starting point for your next list of returned <code>ListLongTermPricing</code> list.',
        }),
      ]),
    ),
  },
  { ref: 'ListLongTermPricingResult' },
)

export type ListLongTermPricingResult = Static<typeof ListLongTermPricingResultSchema>

export const ListLongTermPricingRequestSchema = Type.Object(
  {
    MaxResults: Type.Optional(
      Type.Intersect([
        ListLimitSchema,
        Type.Any({
          description: 'The maximum number of <code>ListLongTermPricing</code> objects to return.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Because HTTP requests are stateless, this is the starting point for your next list of <code>ListLongTermPricing</code> to return.',
        }),
      ]),
    ),
  },
  { ref: 'ListLongTermPricingRequest' },
)

export type ListLongTermPricingRequest = Static<typeof ListLongTermPricingRequestSchema>

export const ServiceVersionSchema = Type.Object(
  {
    Version: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The version number of the requested service.' }),
      ]),
    ),
  },
  { ref: 'ServiceVersion', description: 'The version of the requested service.' },
)

export type ServiceVersion = Static<typeof ServiceVersionSchema>

export const ServiceVersionListSchema = Type.Array(ServiceVersionSchema, {
  ref: 'ServiceVersionList',
})

export type ServiceVersionList = Static<typeof ServiceVersionListSchema>

export const ServiceNameSchema = Type.Union(
  [Type.Literal('KUBERNETES'), Type.Literal('EKS_ANYWHERE')],
  { ref: 'ServiceName' },
)

export type ServiceName = Static<typeof ServiceNameSchema>

export const DependentServiceSchema = Type.Object(
  {
    ServiceName: Type.Optional(
      Type.Intersect([
        ServiceNameSchema,
        Type.Any({ description: 'The name of the dependent service.' }),
      ]),
    ),
    ServiceVersion: Type.Optional(
      Type.Intersect([
        ServiceVersionSchema,
        Type.Any({ description: 'The version of the dependent service.' }),
      ]),
    ),
  },
  {
    ref: 'DependentService',
    description: 'The name and version of the service dependant on the requested service.',
  },
)

export type DependentService = Static<typeof DependentServiceSchema>

export const DependentServiceListSchema = Type.Array(DependentServiceSchema, {
  ref: 'DependentServiceList',
})

export type DependentServiceList = Static<typeof DependentServiceListSchema>

export const ListServiceVersionsResultSchema = Type.Object(
  {
    ServiceVersions: Type.Intersect([
      ServiceVersionListSchema,
      Type.Any({ description: 'A list of supported versions.' }),
    ]),
    ServiceName: Type.Intersect([
      ServiceNameSchema,
      Type.Any({
        description: 'The name of the service for which the system provided supported versions.',
      }),
    ]),
    DependentServices: Type.Optional(
      Type.Intersect([
        DependentServiceListSchema,
        Type.Any({
          description:
            'A list of names and versions of dependant services of the service for which the system provided supported versions.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Because HTTP requests are stateless, this is the starting point of the next list of returned <code>ListServiceVersionsResult</code> results.',
        }),
      ]),
    ),
  },
  { ref: 'ListServiceVersionsResult' },
)

export type ListServiceVersionsResult = Static<typeof ListServiceVersionsResultSchema>

export const ListServiceVersionsRequestSchema = Type.Object(
  {
    ServiceName: Type.Intersect([
      ServiceNameSchema,
      Type.Any({
        description: "The name of the service for which you're requesting supported versions.",
      }),
    ]),
    DependentServices: Type.Optional(
      Type.Intersect([
        DependentServiceListSchema,
        Type.Any({
          description:
            'A list of names and versions of dependant services of the requested service.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        ListLimitSchema,
        Type.Any({
          description: 'The maximum number of <code>ListServiceVersions</code> objects to return.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Because HTTP requests are stateless, this is the starting point for the next list of returned <code>ListServiceVersionsRequest</code> versions.',
        }),
      ]),
    ),
  },
  { ref: 'ListServiceVersionsRequest' },
)

export type ListServiceVersionsRequest = Static<typeof ListServiceVersionsRequestSchema>

export const UpdateClusterResultSchema = Type.Object({}, { ref: 'UpdateClusterResult' })

export type UpdateClusterResult = Static<typeof UpdateClusterResultSchema>

export const UpdateClusterRequestSchema = Type.Object(
  {
    ClusterId: Type.Intersect([
      ClusterIdSchema,
      Type.Any({
        description:
          'The cluster ID of the cluster that you want to update, for example <code>CID123e4567-e89b-12d3-a456-426655440000</code>.',
      }),
    ]),
    RoleARN: Type.Optional(
      Type.Intersect([
        RoleARNSchema,
        Type.Any({
          description:
            'The new role Amazon Resource Name (ARN) that you want to associate with this cluster. To create a role ARN, use the <a href="https://docs.aws.amazon.com/IAM/latest/APIReference/API_CreateRole.html">CreateRole</a> API action in Identity and Access Management (IAM).',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The updated description of this cluster.' }),
      ]),
    ),
    Resources: Type.Optional(
      Type.Intersect([
        JobResourceSchema,
        Type.Any({
          description:
            'The updated arrays of <a>JobResource</a> objects that can include updated <a>S3Resource</a> objects or <a>LambdaResource</a> objects.',
        }),
      ]),
    ),
    OnDeviceServiceConfiguration: Type.Optional(
      Type.Intersect([
        OnDeviceServiceConfigurationSchema,
        Type.Any({
          description:
            'Specifies the service or services on the Snow Family device that your transferred data will be exported from or imported into. Amazon Web Services Snow Family device clusters support Amazon S3 and NFS (Network File System).',
        }),
      ]),
    ),
    AddressId: Type.Optional(
      Type.Intersect([
        AddressIdSchema,
        Type.Any({ description: 'The ID of the updated <a>Address</a> object.' }),
      ]),
    ),
    ShippingOption: Type.Optional(
      Type.Intersect([
        ShippingOptionSchema,
        Type.Any({
          description:
            "The updated shipping option value of this cluster's <a>ShippingDetails</a> object.",
        }),
      ]),
    ),
    Notification: Type.Optional(
      Type.Intersect([
        NotificationSchema,
        Type.Any({ description: 'The new or updated <a>Notification</a> object.' }),
      ]),
    ),
    ForwardingAddressId: Type.Optional(
      Type.Intersect([
        AddressIdSchema,
        Type.Any({
          description:
            'The updated ID for the forwarding address for a cluster. This field is not supported in most regions.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateClusterRequest' },
)

export type UpdateClusterRequest = Static<typeof UpdateClusterRequestSchema>

export const UpdateJobResultSchema = Type.Object({}, { ref: 'UpdateJobResult' })

export type UpdateJobResult = Static<typeof UpdateJobResultSchema>

export const UpdateJobRequestSchema = Type.Object(
  {
    JobId: Type.Intersect([
      JobIdSchema,
      Type.Any({
        description:
          'The job ID of the job that you want to update, for example <code>JID123e4567-e89b-12d3-a456-426655440000</code>.',
      }),
    ]),
    RoleARN: Type.Optional(
      Type.Intersect([
        RoleARNSchema,
        Type.Any({
          description:
            'The new role Amazon Resource Name (ARN) that you want to associate with this job. To create a role ARN, use the <a href="https://docs.aws.amazon.com/IAM/latest/APIReference/API_CreateRole.html">CreateRole</a>Identity and Access Management (IAM) API action.',
        }),
      ]),
    ),
    Notification: Type.Optional(
      Type.Intersect([
        NotificationSchema,
        Type.Any({ description: 'The new or updated <a>Notification</a> object.' }),
      ]),
    ),
    Resources: Type.Optional(
      Type.Intersect([
        JobResourceSchema,
        Type.Any({
          description:
            'The updated <code>JobResource</code> object, or the updated <a>JobResource</a> object. ',
        }),
      ]),
    ),
    OnDeviceServiceConfiguration: Type.Optional(
      Type.Intersect([
        OnDeviceServiceConfigurationSchema,
        Type.Any({
          description:
            'Specifies the service or services on the Snow Family device that your transferred data will be exported from or imported into. Amazon Web Services Snow Family supports Amazon S3 and NFS (Network File System) and the Amazon Web Services Storage Gateway service Tape Gateway type.',
        }),
      ]),
    ),
    AddressId: Type.Optional(
      Type.Intersect([
        AddressIdSchema,
        Type.Any({ description: 'The ID of the updated <a>Address</a> object.' }),
      ]),
    ),
    ShippingOption: Type.Optional(
      Type.Intersect([
        ShippingOptionSchema,
        Type.Any({
          description:
            "The updated shipping option value of this job's <a>ShippingDetails</a> object.",
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: "The updated description of this job's <a>JobMetadata</a> object.",
        }),
      ]),
    ),
    SnowballCapacityPreference: Type.Optional(
      Type.Intersect([
        SnowballCapacitySchema,
        Type.Any({
          description:
            '<p>The updated <code>SnowballCapacityPreference</code> of this job\'s <a>JobMetadata</a> object. The 50 TB Snowballs are only available in the US regions.</p> <p>For more information, see "https://docs.aws.amazon.com/snowball/latest/snowcone-guide/snow-device-types.html" (Snow Family Devices and Capacity) in the <i>Snowcone User Guide</i> or "https://docs.aws.amazon.com/snowball/latest/developer-guide/snow-device-types.html" (Snow Family Devices and Capacity) in the <i>Snowcone User Guide</i>.</p>',
        }),
      ]),
    ),
    ForwardingAddressId: Type.Optional(
      Type.Intersect([
        AddressIdSchema,
        Type.Any({
          description:
            'The updated ID for the forwarding address for a job. This field is not supported in most regions.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateJobRequest' },
)

export type UpdateJobRequest = Static<typeof UpdateJobRequestSchema>

export const UpdateJobShipmentStateResultSchema = Type.Object(
  {},
  { ref: 'UpdateJobShipmentStateResult' },
)

export type UpdateJobShipmentStateResult = Static<typeof UpdateJobShipmentStateResultSchema>

export const ShipmentStateSchema = Type.Union(
  [Type.Literal('RECEIVED'), Type.Literal('RETURNED')],
  { ref: 'ShipmentState' },
)

export type ShipmentState = Static<typeof ShipmentStateSchema>

export const UpdateJobShipmentStateRequestSchema = Type.Object(
  {
    JobId: Type.Intersect([
      JobIdSchema,
      Type.Any({
        description:
          'The job ID of the job whose shipment date you want to update, for example <code>JID123e4567-e89b-12d3-a456-426655440000</code>.',
      }),
    ]),
    ShipmentState: Type.Intersect([
      ShipmentStateSchema,
      Type.Any({
        description:
          '<p>The state of a device when it is being shipped. </p> <p>Set to <code>RECEIVED</code> when the device arrives at your location.</p> <p>Set to <code>RETURNED</code> when you have returned the device to Amazon Web Services.</p>',
      }),
    ]),
  },
  { ref: 'UpdateJobShipmentStateRequest' },
)

export type UpdateJobShipmentStateRequest = Static<typeof UpdateJobShipmentStateRequestSchema>

export const UpdateLongTermPricingResultSchema = Type.Object(
  {},
  { ref: 'UpdateLongTermPricingResult' },
)

export type UpdateLongTermPricingResult = Static<typeof UpdateLongTermPricingResultSchema>

export const UpdateLongTermPricingRequestSchema = Type.Object(
  {
    LongTermPricingId: Type.Intersect([
      LongTermPricingIdSchema,
      Type.Any({ description: 'The ID of the long-term pricing type for the device.' }),
    ]),
    ReplacementJob: Type.Optional(
      Type.Intersect([
        JobIdSchema,
        Type.Any({
          description:
            'Specifies that a device that is ordered with long-term pricing should be replaced with a new device.',
        }),
      ]),
    ),
    IsLongTermPricingAutoRenew: Type.Optional(
      Type.Intersect([
        JavaBooleanSchema,
        Type.Any({
          description:
            'If set to <code>true</code>, specifies that the current long-term pricing type for the device should be automatically renewed before the long-term pricing contract expires.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateLongTermPricingRequest' },
)

export type UpdateLongTermPricingRequest = Static<typeof UpdateLongTermPricingRequestSchema>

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
