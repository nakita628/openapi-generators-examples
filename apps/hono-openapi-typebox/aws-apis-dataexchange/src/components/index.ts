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

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const ThrottlingExceptionSchema = Type.Any({ ref: 'ThrottlingException' })

export type ThrottlingException = Static<typeof ThrottlingExceptionSchema>

export const ConflictExceptionSchema = Type.Any({ ref: 'ConflictException' })

export type ConflictException = Static<typeof ConflictExceptionSchema>

export const ValidationExceptionSchema = Type.Any({ ref: 'ValidationException' })

export type ValidationException = Static<typeof ValidationExceptionSchema>

export const InternalServerExceptionSchema = Type.Any({ ref: 'InternalServerException' })

export type InternalServerException = Static<typeof InternalServerExceptionSchema>

export const ArnSchema = Type.String({ ref: 'Arn' })

export type Arn = Static<typeof ArnSchema>

export const AssetTypeSchema = Type.Union(
  [
    Type.Literal('S3_SNAPSHOT'),
    Type.Literal('REDSHIFT_DATA_SHARE'),
    Type.Literal('API_GATEWAY_API'),
    Type.Literal('S3_DATA_ACCESS'),
    Type.Literal('LAKE_FORMATION_DATA_PERMISSION'),
  ],
  { ref: 'AssetType' },
)

export type AssetType = Static<typeof AssetTypeSchema>

export const TimestampSchema = Type.String({ ref: 'Timestamp', format: 'date-time' })

export type Timestamp = Static<typeof TimestampSchema>

export const DescriptionSchema = Type.String({ ref: 'Description' })

export type Description = Static<typeof DescriptionSchema>

export const IdSchema = Type.String({ ref: 'Id' })

export type Id = Static<typeof IdSchema>

export const NameSchema = Type.String({ ref: 'Name' })

export type Name = Static<typeof NameSchema>

export const OriginSchema = Type.Union([Type.Literal('OWNED'), Type.Literal('ENTITLED')], {
  ref: 'Origin',
})

export type Origin = Static<typeof OriginSchema>

export const StringSchema = Type.String({ ref: '__string' })

export type String = Static<typeof StringSchema>

export const OriginDetailsSchema = Type.Object(
  {
    ProductId: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The product ID of the origin of the data set.' }),
    ]),
  },
  { ref: 'OriginDetails', description: 'Details about the origin of the data set.' },
)

export type OriginDetails = Static<typeof OriginDetailsSchema>

export const MapOfStringSchema = Type.Record(Type.String(), StringSchema, { ref: 'MapOf__string' })

export type MapOfString = Static<typeof MapOfStringSchema>

export const CreateDataSetResponseSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([ArnSchema, Type.Any({ description: 'The ARN for the data set.' })]),
    ),
    AssetType: Type.Optional(
      Type.Intersect([
        AssetTypeSchema,
        Type.Any({ description: 'The type of asset that is added to a data set.' }),
      ]),
    ),
    CreatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The date and time that the data set was created, in ISO 8601 format.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The description for the data set.' }),
      ]),
    ),
    Id: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({ description: 'The unique identifier for the data set.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The name of the data set.' })]),
    ),
    Origin: Type.Optional(
      Type.Intersect([
        OriginSchema,
        Type.Any({
          description:
            'A property that defines the data set as OWNED by the account (for providers) or ENTITLED to the account (for subscribers).',
        }),
      ]),
    ),
    OriginDetails: Type.Optional(
      Type.Intersect([
        OriginDetailsSchema,
        Type.Any({
          description:
            'If the origin of this data set is ENTITLED, includes the details for the product on AWS Marketplace.',
        }),
      ]),
    ),
    SourceId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({
          description:
            'The data set ID of the owned data set corresponding to the entitled data set being viewed. This parameter is returned when a data set owner is viewing the entitled copy of its owned data set.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([MapOfStringSchema, Type.Any({ description: 'The tags for the data set.' })]),
    ),
    UpdatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The date and time that the data set was last updated, in ISO 8601 format.',
        }),
      ]),
    ),
  },
  { ref: 'CreateDataSetResponse' },
)

export type CreateDataSetResponse = Static<typeof CreateDataSetResponseSchema>

export const ServiceLimitExceededExceptionSchema = Type.Any({
  ref: 'ServiceLimitExceededException',
})

export type ServiceLimitExceededException = Static<typeof ServiceLimitExceededExceptionSchema>

export const AccessDeniedExceptionSchema = Type.Any({ ref: 'AccessDeniedException' })

export type AccessDeniedException = Static<typeof AccessDeniedExceptionSchema>

export const ServerSideEncryptionTypesSchema = Type.Union(
  [Type.Literal('aws:kms'), Type.Literal('AES256')],
  { ref: 'ServerSideEncryptionTypes' },
)

export type ServerSideEncryptionTypes = Static<typeof ServerSideEncryptionTypesSchema>

export const ExportServerSideEncryptionSchema = Type.Object(
  {
    KmsKeyArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the AWS KMS key you want to use to encrypt the Amazon S3 objects. This parameter is required if you choose aws:kms as an encryption type.',
        }),
      ]),
    ),
    Type: Type.Intersect([
      ServerSideEncryptionTypesSchema,
      Type.Any({
        description:
          'The type of server side encryption used for encrypting the objects in Amazon S3.',
      }),
    ]),
  },
  {
    ref: 'ExportServerSideEncryption',
    description:
      'Encryption configuration of the export job. Includes the encryption type in addition to the AWS KMS key. The KMS key is only necessary if you chose the KMS encryption type.',
  },
)

export type ExportServerSideEncryption = Static<typeof ExportServerSideEncryptionSchema>

export const AutoExportRevisionDestinationEntrySchema = Type.Object(
  {
    Bucket: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The Amazon S3 bucket that is the destination for the event action.',
      }),
    ]),
    KeyPattern: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A string representing the pattern for generated names of the individual assets in the revision. For more information about key patterns, see <a href="https://docs.aws.amazon.com/data-exchange/latest/userguide/jobs.html#revision-export-keypatterns">Key patterns when exporting revisions</a>.',
        }),
      ]),
    ),
  },
  {
    ref: 'AutoExportRevisionDestinationEntry',
    description:
      'A revision destination is the Amazon S3 bucket folder destination to where the export will be sent.',
  },
)

export type AutoExportRevisionDestinationEntry = Static<
  typeof AutoExportRevisionDestinationEntrySchema
>

export const AutoExportRevisionToS3RequestDetailsSchema = Type.Object(
  {
    Encryption: Type.Optional(
      Type.Intersect([
        ExportServerSideEncryptionSchema,
        Type.Any({ description: 'Encryption configuration for the auto export job.' }),
      ]),
    ),
    RevisionDestination: Type.Intersect([
      AutoExportRevisionDestinationEntrySchema,
      Type.Any({
        description:
          'A revision destination is the Amazon S3 bucket folder destination to where the export will be sent.',
      }),
    ]),
  },
  {
    ref: 'AutoExportRevisionToS3RequestDetails',
    description: 'Details of the operation to be performed by the job.',
  },
)

export type AutoExportRevisionToS3RequestDetails = Static<
  typeof AutoExportRevisionToS3RequestDetailsSchema
>

export const ActionSchema = Type.Object(
  {
    ExportRevisionToS3: Type.Optional(
      Type.Intersect([
        AutoExportRevisionToS3RequestDetailsSchema,
        Type.Any({ description: 'Details for the export revision to Amazon S3 action.' }),
      ]),
    ),
  },
  { ref: 'Action', description: 'What occurs after a certain event.' },
)

export type Action = Static<typeof ActionSchema>

export const RevisionPublishedSchema = Type.Object(
  {
    DataSetId: Type.Intersect([
      IdSchema,
      Type.Any({ description: 'The data set ID of the published revision.' }),
    ]),
  },
  { ref: 'RevisionPublished', description: 'Information about the published revision.' },
)

export type RevisionPublished = Static<typeof RevisionPublishedSchema>

export const EventSchema = Type.Object(
  {
    RevisionPublished: Type.Optional(
      Type.Intersect([
        RevisionPublishedSchema,
        Type.Any({ description: 'What occurs to start the revision publish action.' }),
      ]),
    ),
  },
  { ref: 'Event', description: 'What occurs to start an action.' },
)

export type Event = Static<typeof EventSchema>

export const CreateEventActionResponseSchema = Type.Object(
  {
    Action: Type.Optional(
      Type.Intersect([
        ActionSchema,
        Type.Any({ description: 'What occurs after a certain event.' }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([ArnSchema, Type.Any({ description: 'The ARN for the event action.' })]),
    ),
    CreatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The date and time that the event action was created, in ISO 8601 format.',
        }),
      ]),
    ),
    Event: Type.Optional(
      Type.Intersect([EventSchema, Type.Any({ description: 'What occurs to start an action.' })]),
    ),
    Id: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({ description: 'The unique identifier for the event action.' }),
      ]),
    ),
    UpdatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date and time that the event action was last updated, in ISO 8601 format.',
        }),
      ]),
    ),
  },
  { ref: 'CreateEventActionResponse' },
)

export type CreateEventActionResponse = Static<typeof CreateEventActionResponseSchema>

export const ExportAssetToSignedUrlResponseDetailsSchema = Type.Object(
  {
    AssetId: Type.Intersect([
      IdSchema,
      Type.Any({
        description: 'The unique identifier for the asset associated with this export job.',
      }),
    ]),
    DataSetId: Type.Intersect([
      IdSchema,
      Type.Any({
        description: 'The unique identifier for the data set associated with this export job.',
      }),
    ]),
    RevisionId: Type.Intersect([
      IdSchema,
      Type.Any({
        description: 'The unique identifier for the revision associated with this export response.',
      }),
    ]),
    SignedUrl: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The signed URL for the export request.' }),
      ]),
    ),
    SignedUrlExpiresAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The date and time that the signed URL expires, in ISO 8601 format.',
        }),
      ]),
    ),
  },
  {
    ref: 'ExportAssetToSignedUrlResponseDetails',
    description: 'The details of the export to signed URL response.',
  },
)

export type ExportAssetToSignedUrlResponseDetails = Static<
  typeof ExportAssetToSignedUrlResponseDetailsSchema
>

export const AssetDestinationEntrySchema = Type.Object(
  {
    AssetId: Type.Intersect([
      IdSchema,
      Type.Any({ description: 'The unique identifier for the asset.' }),
    ]),
    Bucket: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The Amazon S3 bucket that is the destination for the asset.' }),
    ]),
    Key: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the object in Amazon S3 for the asset.' }),
      ]),
    ),
  },
  { ref: 'AssetDestinationEntry', description: 'The destination for the asset.' },
)

export type AssetDestinationEntry = Static<typeof AssetDestinationEntrySchema>

export const ListOfAssetDestinationEntrySchema = Type.Array(AssetDestinationEntrySchema, {
  ref: 'ListOfAssetDestinationEntry',
})

export type ListOfAssetDestinationEntry = Static<typeof ListOfAssetDestinationEntrySchema>

export const ExportAssetsToS3ResponseDetailsSchema = Type.Object(
  {
    AssetDestinations: Type.Intersect([
      ListOfAssetDestinationEntrySchema,
      Type.Any({ description: 'The destination in Amazon S3 where the asset is exported.' }),
    ]),
    DataSetId: Type.Intersect([
      IdSchema,
      Type.Any({
        description: 'The unique identifier for the data set associated with this export job.',
      }),
    ]),
    Encryption: Type.Optional(
      Type.Intersect([
        ExportServerSideEncryptionSchema,
        Type.Any({ description: 'Encryption configuration of the export job.' }),
      ]),
    ),
    RevisionId: Type.Intersect([
      IdSchema,
      Type.Any({
        description: 'The unique identifier for the revision associated with this export response.',
      }),
    ]),
  },
  {
    ref: 'ExportAssetsToS3ResponseDetails',
    description: 'Details about the export to Amazon S3 response.',
  },
)

export type ExportAssetsToS3ResponseDetails = Static<typeof ExportAssetsToS3ResponseDetailsSchema>

export const RevisionDestinationEntrySchema = Type.Object(
  {
    Bucket: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The Amazon S3 bucket that is the destination for the assets in the revision.',
      }),
    ]),
    KeyPattern: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A string representing the pattern for generated names of the individual assets in the revision. For more information about key patterns, see <a href="https://docs.aws.amazon.com/data-exchange/latest/userguide/jobs.html#revision-export-keypatterns">Key patterns when exporting revisions</a>.',
        }),
      ]),
    ),
    RevisionId: Type.Intersect([
      IdSchema,
      Type.Any({ description: 'The unique identifier for the revision.' }),
    ]),
  },
  {
    ref: 'RevisionDestinationEntry',
    description: 'The destination where the assets in the revision will be exported.',
  },
)

export type RevisionDestinationEntry = Static<typeof RevisionDestinationEntrySchema>

export const ListOfRevisionDestinationEntrySchema = Type.Array(RevisionDestinationEntrySchema, {
  ref: 'ListOfRevisionDestinationEntry',
})

export type ListOfRevisionDestinationEntry = Static<typeof ListOfRevisionDestinationEntrySchema>

export const ExportRevisionsToS3ResponseDetailsSchema = Type.Object(
  {
    DataSetId: Type.Intersect([
      IdSchema,
      Type.Any({
        description: 'The unique identifier for the data set associated with this export job.',
      }),
    ]),
    Encryption: Type.Optional(
      Type.Intersect([
        ExportServerSideEncryptionSchema,
        Type.Any({ description: 'Encryption configuration of the export job.' }),
      ]),
    ),
    RevisionDestinations: Type.Intersect([
      ListOfRevisionDestinationEntrySchema,
      Type.Any({ description: 'The destination in Amazon S3 where the revision is exported.' }),
    ]),
    EventActionArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the event action.' }),
      ]),
    ),
  },
  {
    ref: 'ExportRevisionsToS3ResponseDetails',
    description: 'Details about the export revisions to Amazon S3 response.',
  },
)

export type ExportRevisionsToS3ResponseDetails = Static<
  typeof ExportRevisionsToS3ResponseDetailsSchema
>

export const AssetNameSchema = Type.String({ ref: 'AssetName' })

export type AssetName = Static<typeof AssetNameSchema>

export const StringMin24Max24PatternAZaZ094AZaZ092AZaZ093Schema = Type.String({
  ref: '__stringMin24Max24PatternAZaZ094AZaZ092AZaZ093',
  pattern: '(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?',
  minLength: 24,
  maxLength: 24,
})

export type StringMin24Max24PatternAZaZ094AZaZ092AZaZ093 = Static<
  typeof StringMin24Max24PatternAZaZ094AZaZ092AZaZ093Schema
>

export const ImportAssetFromSignedUrlResponseDetailsSchema = Type.Object(
  {
    AssetName: Type.Intersect([
      AssetNameSchema,
      Type.Any({ description: 'The name for the asset associated with this import job.' }),
    ]),
    DataSetId: Type.Intersect([
      IdSchema,
      Type.Any({
        description: 'The unique identifier for the data set associated with this import job.',
      }),
    ]),
    Md5Hash: Type.Optional(
      Type.Intersect([
        StringMin24Max24PatternAZaZ094AZaZ092AZaZ093Schema,
        Type.Any({
          description:
            'The Base64-encoded Md5 hash for the asset, used to ensure the integrity of the file at that location.',
        }),
      ]),
    ),
    RevisionId: Type.Intersect([
      IdSchema,
      Type.Any({
        description: 'The unique identifier for the revision associated with this import response.',
      }),
    ]),
    SignedUrl: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The signed URL.' })]),
    ),
    SignedUrlExpiresAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The time and date at which the signed URL expires, in ISO 8601 format.',
        }),
      ]),
    ),
  },
  {
    ref: 'ImportAssetFromSignedUrlResponseDetails',
    description:
      'The details in the response for an import request, including the signed URL and other information.',
  },
)

export type ImportAssetFromSignedUrlResponseDetails = Static<
  typeof ImportAssetFromSignedUrlResponseDetailsSchema
>

export const AssetSourceEntrySchema = Type.Object(
  {
    Bucket: Type.Intersect([
      StringSchema,
      Type.Any({ description: "The Amazon S3 bucket that's part of the source of the asset." }),
    ]),
    Key: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the object in Amazon S3 for the asset.' }),
    ]),
  },
  { ref: 'AssetSourceEntry', description: 'The source of the assets.' },
)

export type AssetSourceEntry = Static<typeof AssetSourceEntrySchema>

export const ListOfAssetSourceEntrySchema = Type.Array(AssetSourceEntrySchema, {
  ref: 'ListOfAssetSourceEntry',
})

export type ListOfAssetSourceEntry = Static<typeof ListOfAssetSourceEntrySchema>

export const ImportAssetsFromS3ResponseDetailsSchema = Type.Object(
  {
    AssetSources: Type.Intersect([
      ListOfAssetSourceEntrySchema,
      Type.Any({ description: 'Is a list of Amazon S3 bucket and object key pairs.' }),
    ]),
    DataSetId: Type.Intersect([
      IdSchema,
      Type.Any({
        description: 'The unique identifier for the data set associated with this import job.',
      }),
    ]),
    RevisionId: Type.Intersect([
      IdSchema,
      Type.Any({
        description: 'The unique identifier for the revision associated with this import response.',
      }),
    ]),
  },
  {
    ref: 'ImportAssetsFromS3ResponseDetails',
    description: 'Details from an import from Amazon S3 response.',
  },
)

export type ImportAssetsFromS3ResponseDetails = Static<
  typeof ImportAssetsFromS3ResponseDetailsSchema
>

export const RedshiftDataShareAssetSourceEntrySchema = Type.Object(
  {
    DataShareArn: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the datashare asset.' }),
    ]),
  },
  {
    ref: 'RedshiftDataShareAssetSourceEntry',
    description: 'The source of the Amazon Redshift datashare asset.',
  },
)

export type RedshiftDataShareAssetSourceEntry = Static<
  typeof RedshiftDataShareAssetSourceEntrySchema
>

export const ListOfRedshiftDataShareAssetSourceEntrySchema = Type.Array(
  RedshiftDataShareAssetSourceEntrySchema,
  { ref: 'ListOfRedshiftDataShareAssetSourceEntry' },
)

export type ListOfRedshiftDataShareAssetSourceEntry = Static<
  typeof ListOfRedshiftDataShareAssetSourceEntrySchema
>

export const ImportAssetsFromRedshiftDataSharesResponseDetailsSchema = Type.Object(
  {
    AssetSources: Type.Intersect([
      ListOfRedshiftDataShareAssetSourceEntrySchema,
      Type.Any({ description: 'A list of Amazon Redshift datashare asset sources.' }),
    ]),
    DataSetId: Type.Intersect([
      IdSchema,
      Type.Any({
        description: 'The unique identifier for the data set associated with this import job.',
      }),
    ]),
    RevisionId: Type.Intersect([
      IdSchema,
      Type.Any({
        description: 'The unique identifier for the revision associated with this import job.',
      }),
    ]),
  },
  {
    ref: 'ImportAssetsFromRedshiftDataSharesResponseDetails',
    description: 'Details from an import from Amazon Redshift datashare response.',
  },
)

export type ImportAssetsFromRedshiftDataSharesResponseDetails = Static<
  typeof ImportAssetsFromRedshiftDataSharesResponseDetailsSchema
>

export const ApiDescriptionSchema = Type.String({ ref: 'ApiDescription' })

export type ApiDescription = Static<typeof ApiDescriptionSchema>

export const ProtocolTypeSchema = Type.Literal('REST', { ref: 'ProtocolType' })

export type ProtocolType = Static<typeof ProtocolTypeSchema>

export const ImportAssetFromApiGatewayApiResponseDetailsSchema = Type.Object(
  {
    ApiDescription: Type.Optional(
      Type.Intersect([ApiDescriptionSchema, Type.Any({ description: 'The API description.' })]),
    ),
    ApiId: Type.Intersect([StringSchema, Type.Any({ description: 'The API ID.' })]),
    ApiKey: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The API key.' })]),
    ),
    ApiName: Type.Intersect([StringSchema, Type.Any({ description: 'The API name.' })]),
    ApiSpecificationMd5Hash: Type.Intersect([
      StringMin24Max24PatternAZaZ094AZaZ092AZaZ093Schema,
      Type.Any({
        description:
          'The Base64-encoded Md5 hash for the API asset, used to ensure the integrity of the API at that location.',
      }),
    ]),
    ApiSpecificationUploadUrl: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The upload URL of the API specification.' }),
    ]),
    ApiSpecificationUploadUrlExpiresAt: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description: 'The date and time that the upload URL expires, in ISO 8601 format.',
      }),
    ]),
    DataSetId: Type.Intersect([IdSchema, Type.Any({ description: 'The data set ID.' })]),
    ProtocolType: Type.Intersect([
      ProtocolTypeSchema,
      Type.Any({ description: 'The protocol type.' }),
    ]),
    RevisionId: Type.Intersect([IdSchema, Type.Any({ description: 'The revision ID.' })]),
    Stage: Type.Intersect([StringSchema, Type.Any({ description: 'The API stage.' })]),
  },
  { ref: 'ImportAssetFromApiGatewayApiResponseDetails', description: 'The response details.' },
)

export type ImportAssetFromApiGatewayApiResponseDetails = Static<
  typeof ImportAssetFromApiGatewayApiResponseDetailsSchema
>

export const ListOfStringSchema = Type.Array(StringSchema, { ref: 'ListOf__string' })

export type ListOfString = Static<typeof ListOfStringSchema>

export const KmsKeyArnSchema = Type.String({ ref: 'KmsKeyArn', minLength: 1, maxLength: 2048 })

export type KmsKeyArn = Static<typeof KmsKeyArnSchema>

export const KmsKeyToGrantSchema = Type.Object(
  {
    KmsKeyArn: Type.Intersect([
      KmsKeyArnSchema,
      Type.Any({
        description:
          'The AWS KMS CMK (Key Management System Customer Managed Key) used to encrypt S3 objects in the shared S3 Bucket. AWS Data exchange will create a KMS grant for each subscriber to allow them to access and decrypt their entitled data that is encrypted using this KMS key specified.',
      }),
    ]),
  },
  {
    ref: 'KmsKeyToGrant',
    description:
      'The Amazon Resource Name (ARN) of the AWS KMS key used to encrypt the shared S3 objects.',
  },
)

export type KmsKeyToGrant = Static<typeof KmsKeyToGrantSchema>

export const ListOfKmsKeysToGrantSchema = Type.Array(KmsKeyToGrantSchema, {
  ref: 'ListOfKmsKeysToGrant',
  minItems: 1,
  maxItems: 10,
})

export type ListOfKmsKeysToGrant = Static<typeof ListOfKmsKeysToGrantSchema>

export const S3DataAccessAssetSourceEntrySchema = Type.Object(
  {
    Bucket: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The Amazon S3 bucket used for hosting shared data in the Amazon S3 data access.',
      }),
    ]),
    KeyPrefixes: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description: 'Organizes Amazon S3 asset key prefixes stored in an Amazon S3 bucket.',
        }),
      ]),
    ),
    Keys: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({ description: 'The keys used to create the Amazon S3 data access.' }),
      ]),
    ),
    KmsKeysToGrant: Type.Optional(
      Type.Intersect([
        ListOfKmsKeysToGrantSchema,
        Type.Any({
          description:
            'List of AWS KMS CMKs (Key Management System Customer Managed Keys) and ARNs used to encrypt S3 objects being shared in this S3 Data Access asset.',
        }),
      ]),
    ),
  },
  {
    ref: 'S3DataAccessAssetSourceEntry',
    description: 'Source details for an Amazon S3 data access asset.',
  },
)

export type S3DataAccessAssetSourceEntry = Static<typeof S3DataAccessAssetSourceEntrySchema>

export const CreateS3DataAccessFromS3BucketResponseDetailsSchema = Type.Object(
  {
    AssetSource: Type.Intersect([
      S3DataAccessAssetSourceEntrySchema,
      Type.Any({ description: 'Details about the asset source from an Amazon S3 bucket.' }),
    ]),
    DataSetId: Type.Intersect([
      IdSchema,
      Type.Any({ description: 'The unique identifier for this data set.' }),
    ]),
    RevisionId: Type.Intersect([
      IdSchema,
      Type.Any({ description: 'The unique identifier for the revision.' }),
    ]),
  },
  {
    ref: 'CreateS3DataAccessFromS3BucketResponseDetails',
    description:
      'Details about the response of the operation to create an S3 data access from an S3 bucket.',
  },
)

export type CreateS3DataAccessFromS3BucketResponseDetails = Static<
  typeof CreateS3DataAccessFromS3BucketResponseDetailsSchema
>

export const AwsAccountIdSchema = Type.String({
  ref: 'AwsAccountId',
  pattern: '.*/^[\\d]{12}$/.*',
  minLength: 12,
  maxLength: 12,
})

export type AwsAccountId = Static<typeof AwsAccountIdSchema>

export const String2Schema = Type.String({ ref: 'String' })

export type String2 = Static<typeof String2Schema>

export const ListOfLFTagValuesSchema = Type.Array(String2Schema, { ref: 'ListOfLFTagValues' })

export type ListOfLFTagValues = Static<typeof ListOfLFTagValuesSchema>

export const LFTagSchema = Type.Object(
  {
    TagKey: Type.Intersect([
      String2Schema,
      Type.Any({ description: 'The key name for the LF-tag.' }),
    ]),
    TagValues: Type.Intersect([
      ListOfLFTagValuesSchema,
      Type.Any({ description: 'A list of LF-tag values.' }),
    ]),
  },
  {
    ref: 'LFTag',
    description: 'A structure that allows an LF-admin to grant permissions on certain conditions.',
  },
)

export type LFTag = Static<typeof LFTagSchema>

export const ListOfLFTagsSchema = Type.Array(LFTagSchema, { ref: 'ListOfLFTags' })

export type ListOfLFTags = Static<typeof ListOfLFTagsSchema>

export const DatabaseLFTagPolicyPermissionSchema = Type.Literal('DESCRIBE', {
  ref: 'DatabaseLFTagPolicyPermission',
})

export type DatabaseLFTagPolicyPermission = Static<typeof DatabaseLFTagPolicyPermissionSchema>

export const ListOfDatabaseLFTagPolicyPermissionsSchema = Type.Array(
  DatabaseLFTagPolicyPermissionSchema,
  { ref: 'ListOfDatabaseLFTagPolicyPermissions' },
)

export type ListOfDatabaseLFTagPolicyPermissions = Static<
  typeof ListOfDatabaseLFTagPolicyPermissionsSchema
>

export const DatabaseLFTagPolicyAndPermissionsSchema = Type.Object(
  {
    Expression: Type.Intersect([
      ListOfLFTagsSchema,
      Type.Any({ description: 'A list of LF-tag conditions that apply to database resources.' }),
    ]),
    Permissions: Type.Intersect([
      ListOfDatabaseLFTagPolicyPermissionsSchema,
      Type.Any({ description: 'The permissions granted to subscribers on database resources.' }),
    ]),
  },
  {
    ref: 'DatabaseLFTagPolicyAndPermissions',
    description: 'The LF-tag policy and permissions for database resources.',
  },
)

export type DatabaseLFTagPolicyAndPermissions = Static<
  typeof DatabaseLFTagPolicyAndPermissionsSchema
>

export const TableTagPolicyLFPermissionSchema = Type.Union(
  [Type.Literal('DESCRIBE'), Type.Literal('SELECT')],
  { ref: 'TableTagPolicyLFPermission' },
)

export type TableTagPolicyLFPermission = Static<typeof TableTagPolicyLFPermissionSchema>

export const ListOfTableTagPolicyLFPermissionsSchema = Type.Array(
  TableTagPolicyLFPermissionSchema,
  { ref: 'ListOfTableTagPolicyLFPermissions' },
)

export type ListOfTableTagPolicyLFPermissions = Static<
  typeof ListOfTableTagPolicyLFPermissionsSchema
>

export const TableLFTagPolicyAndPermissionsSchema = Type.Object(
  {
    Expression: Type.Intersect([
      ListOfLFTagsSchema,
      Type.Any({ description: 'A list of LF-tag conditions that apply to table resources.' }),
    ]),
    Permissions: Type.Intersect([
      ListOfTableTagPolicyLFPermissionsSchema,
      Type.Any({ description: 'The permissions granted to subscribers on table resources.' }),
    ]),
  },
  {
    ref: 'TableLFTagPolicyAndPermissions',
    description: 'The LF-tag policy and permissions that apply to table resources.',
  },
)

export type TableLFTagPolicyAndPermissions = Static<typeof TableLFTagPolicyAndPermissionsSchema>

export const RoleArnSchema = Type.String({
  ref: 'RoleArn',
  pattern: 'arn:aws:iam::(\\d{12}):role\\/.+',
})

export type RoleArn = Static<typeof RoleArnSchema>

export const ImportAssetsFromLakeFormationTagPolicyResponseDetailsSchema = Type.Object(
  {
    CatalogId: Type.Intersect([
      AwsAccountIdSchema,
      Type.Any({ description: 'The identifier for the AWS Glue Data Catalog.' }),
    ]),
    Database: Type.Optional(
      Type.Intersect([
        DatabaseLFTagPolicyAndPermissionsSchema,
        Type.Any({ description: 'A structure for the database object.' }),
      ]),
    ),
    Table: Type.Optional(
      Type.Intersect([
        TableLFTagPolicyAndPermissionsSchema,
        Type.Any({ description: 'A structure for the table object.' }),
      ]),
    ),
    RoleArn: Type.Intersect([
      RoleArnSchema,
      Type.Any({
        description:
          "The IAM role's ARN that allows AWS Data Exchange to assume the role and grant and revoke permissions to AWS Lake Formation data permissions.",
      }),
    ]),
    DataSetId: Type.Intersect([
      IdSchema,
      Type.Any({
        description: 'The unique identifier for the data set associated with this import job.',
      }),
    ]),
    RevisionId: Type.Intersect([
      IdSchema,
      Type.Any({
        description: 'The unique identifier for the revision associated with this import job.',
      }),
    ]),
  },
  {
    ref: 'ImportAssetsFromLakeFormationTagPolicyResponseDetails',
    description: 'Details from an import AWS Lake Formation tag policy job response.',
  },
)

export type ImportAssetsFromLakeFormationTagPolicyResponseDetails = Static<
  typeof ImportAssetsFromLakeFormationTagPolicyResponseDetailsSchema
>

export const ResponseDetailsSchema = Type.Object(
  {
    ExportAssetToSignedUrl: Type.Optional(
      Type.Intersect([
        ExportAssetToSignedUrlResponseDetailsSchema,
        Type.Any({ description: 'Details for the export to signed URL response.' }),
      ]),
    ),
    ExportAssetsToS3: Type.Optional(
      Type.Intersect([
        ExportAssetsToS3ResponseDetailsSchema,
        Type.Any({ description: 'Details for the export to Amazon S3 response.' }),
      ]),
    ),
    ExportRevisionsToS3: Type.Optional(
      Type.Intersect([
        ExportRevisionsToS3ResponseDetailsSchema,
        Type.Any({ description: 'Details for the export revisions to Amazon S3 response.' }),
      ]),
    ),
    ImportAssetFromSignedUrl: Type.Optional(
      Type.Intersect([
        ImportAssetFromSignedUrlResponseDetailsSchema,
        Type.Any({ description: 'Details for the import from signed URL response.' }),
      ]),
    ),
    ImportAssetsFromS3: Type.Optional(
      Type.Intersect([
        ImportAssetsFromS3ResponseDetailsSchema,
        Type.Any({ description: 'Details for the import from Amazon S3 response.' }),
      ]),
    ),
    ImportAssetsFromRedshiftDataShares: Type.Optional(
      Type.Intersect([
        ImportAssetsFromRedshiftDataSharesResponseDetailsSchema,
        Type.Any({
          description: 'Details from an import from Amazon Redshift datashare response.',
        }),
      ]),
    ),
    ImportAssetFromApiGatewayApi: Type.Optional(
      Type.Intersect([
        ImportAssetFromApiGatewayApiResponseDetailsSchema,
        Type.Any({ description: 'The response details.' }),
      ]),
    ),
    CreateS3DataAccessFromS3Bucket: Type.Optional(
      Type.Intersect([
        CreateS3DataAccessFromS3BucketResponseDetailsSchema,
        Type.Any({ description: 'Response details from the CreateS3DataAccessFromS3Bucket job.' }),
      ]),
    ),
    ImportAssetsFromLakeFormationTagPolicy: Type.Optional(
      Type.Intersect([
        ImportAssetsFromLakeFormationTagPolicyResponseDetailsSchema,
        Type.Any({
          description: 'Response details from the ImportAssetsFromLakeFormationTagPolicy job.',
        }),
      ]),
    ),
  },
  { ref: 'ResponseDetails', description: 'Details for the response.' },
)

export type ResponseDetails = Static<typeof ResponseDetailsSchema>

export const CodeSchema = Type.Union(
  [
    Type.Literal('ACCESS_DENIED_EXCEPTION'),
    Type.Literal('INTERNAL_SERVER_EXCEPTION'),
    Type.Literal('MALWARE_DETECTED'),
    Type.Literal('RESOURCE_NOT_FOUND_EXCEPTION'),
    Type.Literal('SERVICE_QUOTA_EXCEEDED_EXCEPTION'),
    Type.Literal('VALIDATION_EXCEPTION'),
    Type.Literal('MALWARE_SCAN_ENCRYPTED_FILE'),
  ],
  { ref: 'Code' },
)

export type Code = Static<typeof CodeSchema>

export const ImportAssetFromSignedUrlJobErrorDetailsSchema = Type.Object(
  {
    AssetName: Type.Intersect([
      AssetNameSchema,
      Type.Any({ description: 'Details about the job error.' }),
    ]),
  },
  { ref: 'ImportAssetFromSignedUrlJobErrorDetails', description: 'Details about the job error.' },
)

export type ImportAssetFromSignedUrlJobErrorDetails = Static<
  typeof ImportAssetFromSignedUrlJobErrorDetailsSchema
>

export const DetailsSchema = Type.Object(
  {
    ImportAssetFromSignedUrlJobErrorDetails: Type.Optional(
      Type.Intersect([
        ImportAssetFromSignedUrlJobErrorDetailsSchema,
        Type.Any({ description: 'Information about the job error.' }),
      ]),
    ),
    ImportAssetsFromS3JobErrorDetails: Type.Optional(
      Type.Intersect([
        ListOfAssetSourceEntrySchema,
        Type.Any({ description: 'Details about the job error.' }),
      ]),
    ),
  },
  { ref: 'Details', description: 'Information about the job error.' },
)

export type Details = Static<typeof DetailsSchema>

export const JobErrorLimitNameSchema = Type.Union(
  [
    Type.Literal('Assets per revision'),
    Type.Literal('Asset size in GB'),
    Type.Literal('Amazon Redshift datashare assets per revision'),
    Type.Literal('AWS Lake Formation data permission assets per revision'),
    Type.Literal('Amazon S3 data access assets per revision'),
  ],
  { ref: 'JobErrorLimitName' },
)

export type JobErrorLimitName = Static<typeof JobErrorLimitNameSchema>

export const DoubleSchema = Type.Number({ ref: '__double' })

export type Double = Static<typeof DoubleSchema>

export const JobErrorResourceTypesSchema = Type.Union(
  [Type.Literal('REVISION'), Type.Literal('ASSET'), Type.Literal('DATA_SET')],
  { ref: 'JobErrorResourceTypes' },
)

export type JobErrorResourceTypes = Static<typeof JobErrorResourceTypesSchema>

export const JobErrorSchema = Type.Object(
  {
    Code: Type.Intersect([CodeSchema, Type.Any({ description: 'The code for the job error.' })]),
    Details: Type.Optional(
      Type.Intersect([
        DetailsSchema,
        Type.Any({ description: 'The details about the job error.' }),
      ]),
    ),
    LimitName: Type.Optional(
      Type.Intersect([
        JobErrorLimitNameSchema,
        Type.Any({ description: 'The name of the limit that was reached.' }),
      ]),
    ),
    LimitValue: Type.Optional(
      Type.Intersect([DoubleSchema, Type.Any({ description: 'The value of the exceeded limit.' })]),
    ),
    Message: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The message related to the job error.' }),
    ]),
    ResourceId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The unique identifier for the resource related to the error.' }),
      ]),
    ),
    ResourceType: Type.Optional(
      Type.Intersect([
        JobErrorResourceTypesSchema,
        Type.Any({ description: 'The type of resource related to the error.' }),
      ]),
    ),
  },
  { ref: 'JobError', description: 'An error that occurred with the job request.' },
)

export type JobError = Static<typeof JobErrorSchema>

export const ListOfJobErrorSchema = Type.Array(JobErrorSchema, { ref: 'ListOfJobError' })

export type ListOfJobError = Static<typeof ListOfJobErrorSchema>

export const StateSchema = Type.Union(
  [
    Type.Literal('WAITING'),
    Type.Literal('IN_PROGRESS'),
    Type.Literal('ERROR'),
    Type.Literal('COMPLETED'),
    Type.Literal('CANCELLED'),
    Type.Literal('TIMED_OUT'),
  ],
  { ref: 'State' },
)

export type State = Static<typeof StateSchema>

export const TypeSchema = Type.Union(
  [
    Type.Literal('IMPORT_ASSETS_FROM_S3'),
    Type.Literal('IMPORT_ASSET_FROM_SIGNED_URL'),
    Type.Literal('EXPORT_ASSETS_TO_S3'),
    Type.Literal('EXPORT_ASSET_TO_SIGNED_URL'),
    Type.Literal('EXPORT_REVISIONS_TO_S3'),
    Type.Literal('IMPORT_ASSETS_FROM_REDSHIFT_DATA_SHARES'),
    Type.Literal('IMPORT_ASSET_FROM_API_GATEWAY_API'),
    Type.Literal('CREATE_S3_DATA_ACCESS_FROM_S3_BUCKET'),
    Type.Literal('IMPORT_ASSETS_FROM_LAKE_FORMATION_TAG_POLICY'),
  ],
  { ref: 'Type' },
)

export type TypeType = Static<typeof TypeSchema>

export const CreateJobResponseSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([ArnSchema, Type.Any({ description: 'The ARN for the job.' })]),
    ),
    CreatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The date and time that the job was created, in ISO 8601 format.',
        }),
      ]),
    ),
    Details: Type.Optional(
      Type.Intersect([ResponseDetailsSchema, Type.Any({ description: 'Details about the job.' })]),
    ),
    Errors: Type.Optional(
      Type.Intersect([
        ListOfJobErrorSchema,
        Type.Any({ description: 'The errors associated with jobs.' }),
      ]),
    ),
    Id: Type.Optional(
      Type.Intersect([IdSchema, Type.Any({ description: 'The unique identifier for the job.' })]),
    ),
    State: Type.Optional(
      Type.Intersect([StateSchema, Type.Any({ description: 'The state of the job.' })]),
    ),
    Type: Type.Optional(Type.Intersect([TypeSchema, Type.Any({ description: 'The job type.' })])),
    UpdatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The date and time that the job was last updated, in ISO 8601 format.',
        }),
      ]),
    ),
  },
  { ref: 'CreateJobResponse' },
)

export type CreateJobResponse = Static<typeof CreateJobResponseSchema>

export const ExportAssetToSignedUrlRequestDetailsSchema = Type.Object(
  {
    AssetId: Type.Intersect([
      IdSchema,
      Type.Any({
        description: 'The unique identifier for the asset that is exported to a signed URL.',
      }),
    ]),
    DataSetId: Type.Intersect([
      IdSchema,
      Type.Any({
        description: 'The unique identifier for the data set associated with this export job.',
      }),
    ]),
    RevisionId: Type.Intersect([
      IdSchema,
      Type.Any({
        description: 'The unique identifier for the revision associated with this export request.',
      }),
    ]),
  },
  {
    ref: 'ExportAssetToSignedUrlRequestDetails',
    description: 'Details of the operation to be performed by the job.',
  },
)

export type ExportAssetToSignedUrlRequestDetails = Static<
  typeof ExportAssetToSignedUrlRequestDetailsSchema
>

export const ExportAssetsToS3RequestDetailsSchema = Type.Object(
  {
    AssetDestinations: Type.Intersect([
      ListOfAssetDestinationEntrySchema,
      Type.Any({ description: 'The destination for the asset.' }),
    ]),
    DataSetId: Type.Intersect([
      IdSchema,
      Type.Any({
        description: 'The unique identifier for the data set associated with this export job.',
      }),
    ]),
    Encryption: Type.Optional(
      Type.Intersect([
        ExportServerSideEncryptionSchema,
        Type.Any({ description: 'Encryption configuration for the export job.' }),
      ]),
    ),
    RevisionId: Type.Intersect([
      IdSchema,
      Type.Any({
        description: 'The unique identifier for the revision associated with this export request.',
      }),
    ]),
  },
  {
    ref: 'ExportAssetsToS3RequestDetails',
    description: 'Details of the operation to be performed by the job.',
  },
)

export type ExportAssetsToS3RequestDetails = Static<typeof ExportAssetsToS3RequestDetailsSchema>

export const ExportRevisionsToS3RequestDetailsSchema = Type.Object(
  {
    DataSetId: Type.Intersect([
      IdSchema,
      Type.Any({
        description: 'The unique identifier for the data set associated with this export job.',
      }),
    ]),
    Encryption: Type.Optional(
      Type.Intersect([
        ExportServerSideEncryptionSchema,
        Type.Any({ description: 'Encryption configuration for the export job.' }),
      ]),
    ),
    RevisionDestinations: Type.Intersect([
      ListOfRevisionDestinationEntrySchema,
      Type.Any({ description: 'The destination for the revision.' }),
    ]),
  },
  {
    ref: 'ExportRevisionsToS3RequestDetails',
    description: 'Details of the operation to be performed by the job.',
  },
)

export type ExportRevisionsToS3RequestDetails = Static<
  typeof ExportRevisionsToS3RequestDetailsSchema
>

export const ImportAssetFromSignedUrlRequestDetailsSchema = Type.Object(
  {
    AssetName: Type.Intersect([
      AssetNameSchema,
      Type.Any({
        description:
          'The name of the asset. When importing from Amazon S3, the Amazon S3 object key is used as the asset name.',
      }),
    ]),
    DataSetId: Type.Intersect([
      IdSchema,
      Type.Any({
        description: 'The unique identifier for the data set associated with this import job.',
      }),
    ]),
    Md5Hash: Type.Intersect([
      StringMin24Max24PatternAZaZ094AZaZ092AZaZ093Schema,
      Type.Any({
        description:
          'The Base64-encoded Md5 hash for the asset, used to ensure the integrity of the file at that location.',
      }),
    ]),
    RevisionId: Type.Intersect([
      IdSchema,
      Type.Any({
        description: 'The unique identifier for the revision associated with this import request.',
      }),
    ]),
  },
  {
    ref: 'ImportAssetFromSignedUrlRequestDetails',
    description: 'Details of the operation to be performed by the job.',
  },
)

export type ImportAssetFromSignedUrlRequestDetails = Static<
  typeof ImportAssetFromSignedUrlRequestDetailsSchema
>

export const ImportAssetsFromS3RequestDetailsSchema = Type.Object(
  {
    AssetSources: Type.Intersect([
      ListOfAssetSourceEntrySchema,
      Type.Any({ description: 'Is a list of Amazon S3 bucket and object key pairs.' }),
    ]),
    DataSetId: Type.Intersect([
      IdSchema,
      Type.Any({
        description: 'The unique identifier for the data set associated with this import job.',
      }),
    ]),
    RevisionId: Type.Intersect([
      IdSchema,
      Type.Any({
        description: 'The unique identifier for the revision associated with this import request.',
      }),
    ]),
  },
  {
    ref: 'ImportAssetsFromS3RequestDetails',
    description: 'Details of the operation to be performed by the job.',
  },
)

export type ImportAssetsFromS3RequestDetails = Static<typeof ImportAssetsFromS3RequestDetailsSchema>

export const ImportAssetsFromRedshiftDataSharesRequestDetailsSchema = Type.Object(
  {
    AssetSources: Type.Intersect([
      ListOfRedshiftDataShareAssetSourceEntrySchema,
      Type.Any({ description: 'A list of Amazon Redshift datashare assets.' }),
    ]),
    DataSetId: Type.Intersect([
      IdSchema,
      Type.Any({
        description: 'The unique identifier for the data set associated with this import job.',
      }),
    ]),
    RevisionId: Type.Intersect([
      IdSchema,
      Type.Any({
        description: 'The unique identifier for the revision associated with this import job.',
      }),
    ]),
  },
  {
    ref: 'ImportAssetsFromRedshiftDataSharesRequestDetails',
    description: 'Details from an import from Amazon Redshift datashare request.',
  },
)

export type ImportAssetsFromRedshiftDataSharesRequestDetails = Static<
  typeof ImportAssetsFromRedshiftDataSharesRequestDetailsSchema
>

export const ImportAssetFromApiGatewayApiRequestDetailsSchema = Type.Object(
  {
    ApiDescription: Type.Optional(
      Type.Intersect([
        ApiDescriptionSchema,
        Type.Any({ description: 'The API description. Markdown supported.' }),
      ]),
    ),
    ApiId: Type.Intersect([StringSchema, Type.Any({ description: 'The API Gateway API ID.' })]),
    ApiKey: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The API Gateway API key.' })]),
    ),
    ApiName: Type.Intersect([StringSchema, Type.Any({ description: 'The API name.' })]),
    ApiSpecificationMd5Hash: Type.Intersect([
      StringMin24Max24PatternAZaZ094AZaZ092AZaZ093Schema,
      Type.Any({
        description:
          'The Base64-encoded MD5 hash of the OpenAPI 3.0 JSON API specification file. It is used to ensure the integrity of the file.',
      }),
    ]),
    DataSetId: Type.Intersect([IdSchema, Type.Any({ description: 'The data set ID.' })]),
    ProtocolType: Type.Intersect([
      ProtocolTypeSchema,
      Type.Any({ description: 'The protocol type.' }),
    ]),
    RevisionId: Type.Intersect([IdSchema, Type.Any({ description: 'The revision ID.' })]),
    Stage: Type.Intersect([StringSchema, Type.Any({ description: 'The API stage.' })]),
  },
  { ref: 'ImportAssetFromApiGatewayApiRequestDetails', description: 'The request details.' },
)

export type ImportAssetFromApiGatewayApiRequestDetails = Static<
  typeof ImportAssetFromApiGatewayApiRequestDetailsSchema
>

export const CreateS3DataAccessFromS3BucketRequestDetailsSchema = Type.Object(
  {
    AssetSource: Type.Intersect([
      S3DataAccessAssetSourceEntrySchema,
      Type.Any({ description: 'Details about the S3 data access source asset.' }),
    ]),
    DataSetId: Type.Intersect([
      IdSchema,
      Type.Any({
        description:
          'The unique identifier for the data set associated with the creation of this Amazon S3 data access.',
      }),
    ]),
    RevisionId: Type.Intersect([
      IdSchema,
      Type.Any({ description: 'The unique identifier for a revision.' }),
    ]),
  },
  {
    ref: 'CreateS3DataAccessFromS3BucketRequestDetails',
    description: 'Details of the operation to create an Amazon S3 data access from an S3 bucket.',
  },
)

export type CreateS3DataAccessFromS3BucketRequestDetails = Static<
  typeof CreateS3DataAccessFromS3BucketRequestDetailsSchema
>

export const ImportAssetsFromLakeFormationTagPolicyRequestDetailsSchema = Type.Object(
  {
    CatalogId: Type.Intersect([
      AwsAccountIdSchema,
      Type.Any({ description: 'The identifier for the AWS Glue Data Catalog.' }),
    ]),
    Database: Type.Optional(
      Type.Intersect([
        DatabaseLFTagPolicyAndPermissionsSchema,
        Type.Any({ description: 'A structure for the database object.' }),
      ]),
    ),
    Table: Type.Optional(
      Type.Intersect([
        TableLFTagPolicyAndPermissionsSchema,
        Type.Any({ description: 'A structure for the table object.' }),
      ]),
    ),
    RoleArn: Type.Intersect([
      RoleArnSchema,
      Type.Any({
        description:
          "The IAM role's ARN that allows AWS Data Exchange to assume the role and grant and revoke permissions of subscribers to AWS Lake Formation data permissions.",
      }),
    ]),
    DataSetId: Type.Intersect([
      IdSchema,
      Type.Any({
        description: 'The unique identifier for the data set associated with this import job.',
      }),
    ]),
    RevisionId: Type.Intersect([
      IdSchema,
      Type.Any({
        description: 'The unique identifier for the revision associated with this import job.',
      }),
    ]),
  },
  {
    ref: 'ImportAssetsFromLakeFormationTagPolicyRequestDetails',
    description: 'Details about the assets imported from an AWS Lake Formation tag policy request.',
  },
)

export type ImportAssetsFromLakeFormationTagPolicyRequestDetails = Static<
  typeof ImportAssetsFromLakeFormationTagPolicyRequestDetailsSchema
>

export const StringMin0Max16384Schema = Type.String({
  ref: '__stringMin0Max16384',
  minLength: 0,
  maxLength: 16384,
})

export type StringMin0Max16384 = Static<typeof StringMin0Max16384Schema>

export const BooleanSchema = Type.Boolean({ ref: '__boolean' })

export type Boolean = Static<typeof BooleanSchema>

export const StringMin10Max512Schema = Type.String({
  ref: '__stringMin10Max512',
  minLength: 10,
  maxLength: 512,
})

export type StringMin10Max512 = Static<typeof StringMin10Max512Schema>

export const CreateRevisionResponseSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([ArnSchema, Type.Any({ description: 'The ARN for the revision.' })]),
    ),
    Comment: Type.Optional(
      Type.Intersect([
        StringMin0Max16384Schema,
        Type.Any({ description: 'An optional comment about the revision.' }),
      ]),
    ),
    CreatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The date and time that the revision was created, in ISO 8601 format.',
        }),
      ]),
    ),
    DataSetId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({
          description:
            'The unique identifier for the data set associated with the data set revision.',
        }),
      ]),
    ),
    Finalized: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            "To publish a revision to a data set in a product, the revision must first be finalized. Finalizing a revision tells AWS Data Exchange that your changes to the assets in the revision are complete. After it's in this read-only state, you can publish the revision to your products. Finalized revisions can be published through the AWS Data Exchange console or the AWS Marketplace Catalog API, using the StartChangeSet AWS Marketplace Catalog API action. When using the API, revisions are uniquely identified by their ARN.",
        }),
      ]),
    ),
    Id: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({ description: 'The unique identifier for the revision.' }),
      ]),
    ),
    SourceId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({
          description:
            'The revision ID of the owned revision corresponding to the entitled revision being viewed. This parameter is returned when a revision owner is viewing the entitled copy of its owned revision.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([MapOfStringSchema, Type.Any({ description: 'The tags for the revision.' })]),
    ),
    UpdatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The date and time that the revision was last updated, in ISO 8601 format.',
        }),
      ]),
    ),
    RevocationComment: Type.Optional(
      Type.Intersect([
        StringMin10Max512Schema,
        Type.Any({
          description:
            'A required comment to inform subscribers of the reason their access to the revision was revoked.',
        }),
      ]),
    ),
    Revoked: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: "A status indicating that subscribers' access to the revision was revoked.",
        }),
      ]),
    ),
    RevokedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The date and time that the revision was revoked, in ISO 8601 format.',
        }),
      ]),
    ),
  },
  { ref: 'CreateRevisionResponse' },
)

export type CreateRevisionResponse = Static<typeof CreateRevisionResponseSchema>

export const DoubleMin0Schema = Type.Number({ ref: '__doubleMin0' })

export type DoubleMin0 = Static<typeof DoubleMin0Schema>

export const S3SnapshotAssetSchema = Type.Object(
  {
    Size: Type.Intersect([
      DoubleMin0Schema,
      Type.Any({ description: 'The size of the Amazon S3 object that is the object.' }),
    ]),
  },
  { ref: 'S3SnapshotAsset', description: 'The Amazon S3 object that is the asset.' },
)

export type S3SnapshotAsset = Static<typeof S3SnapshotAssetSchema>

export const RedshiftDataShareAssetSchema = Type.Object(
  {
    Arn: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the datashare asset.' }),
    ]),
  },
  { ref: 'RedshiftDataShareAsset', description: 'The Amazon Redshift datashare asset.' },
)

export type RedshiftDataShareAsset = Static<typeof RedshiftDataShareAssetSchema>

export const ApiGatewayApiAssetSchema = Type.Object(
  {
    ApiDescription: Type.Optional(
      Type.Intersect([
        ApiDescriptionSchema,
        Type.Any({ description: 'The API description of the API asset.' }),
      ]),
    ),
    ApiEndpoint: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The API endpoint of the API asset.' }),
      ]),
    ),
    ApiId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The unique identifier of the API asset.' }),
      ]),
    ),
    ApiKey: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The API key of the API asset.' })]),
    ),
    ApiName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The API name of the API asset.' })]),
    ),
    ApiSpecificationDownloadUrl: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The download URL of the API specification of the API asset.' }),
      ]),
    ),
    ApiSpecificationDownloadUrlExpiresAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The date and time that the upload URL expires, in ISO 8601 format.',
        }),
      ]),
    ),
    ProtocolType: Type.Optional(
      Type.Intersect([
        ProtocolTypeSchema,
        Type.Any({ description: 'The protocol type of the API asset.' }),
      ]),
    ),
    Stage: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The stage of the API asset.' })]),
    ),
  },
  { ref: 'ApiGatewayApiAsset', description: 'The API Gateway API that is the asset.' },
)

export type ApiGatewayApiAsset = Static<typeof ApiGatewayApiAssetSchema>

export const S3DataAccessAssetSchema = Type.Object(
  {
    Bucket: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The Amazon S3 bucket hosting data to be shared in the S3 data access.',
      }),
    ]),
    KeyPrefixes: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description:
            'The Amazon S3 bucket used for hosting shared data in the Amazon S3 data access.',
        }),
      ]),
    ),
    Keys: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({ description: 'S3 keys made available using this asset.' }),
      ]),
    ),
    S3AccessPointAlias: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The automatically-generated bucket-style alias for your Amazon S3 Access Point. Customers can access their entitled data using the S3 Access Point alias.',
        }),
      ]),
    ),
    S3AccessPointArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The ARN for your Amazon S3 Access Point. Customers can also access their entitled data using the S3 Access Point ARN.',
        }),
      ]),
    ),
    KmsKeysToGrant: Type.Optional(
      Type.Intersect([
        ListOfKmsKeysToGrantSchema,
        Type.Any({
          description:
            ' List of AWS KMS CMKs (Key Management System Customer Managed Keys) and ARNs used to encrypt S3 objects being shared in this S3 Data Access asset. Providers must include all AWS KMS keys used to encrypt these shared S3 objects.',
        }),
      ]),
    ),
  },
  { ref: 'S3DataAccessAsset', description: 'The Amazon S3 data access that is the asset.' },
)

export type S3DataAccessAsset = Static<typeof S3DataAccessAssetSchema>

export const LFResourceTypeSchema = Type.Union([Type.Literal('TABLE'), Type.Literal('DATABASE')], {
  ref: 'LFResourceType',
})

export type LFResourceType = Static<typeof LFResourceTypeSchema>

export const DatabaseLFTagPolicySchema = Type.Object(
  {
    Expression: Type.Intersect([
      ListOfLFTagsSchema,
      Type.Any({ description: 'A list of LF-tag conditions that apply to database resources.' }),
    ]),
  },
  { ref: 'DatabaseLFTagPolicy', description: 'The LF-tag policy for database resources.' },
)

export type DatabaseLFTagPolicy = Static<typeof DatabaseLFTagPolicySchema>

export const TableLFTagPolicySchema = Type.Object(
  {
    Expression: Type.Intersect([
      ListOfLFTagsSchema,
      Type.Any({ description: 'A list of LF-tag conditions that apply to table resources.' }),
    ]),
  },
  { ref: 'TableLFTagPolicy', description: 'The LF-tag policy for a table resource.' },
)

export type TableLFTagPolicy = Static<typeof TableLFTagPolicySchema>

export const LFResourceDetailsSchema = Type.Object(
  {
    Database: Type.Optional(
      Type.Intersect([
        DatabaseLFTagPolicySchema,
        Type.Any({
          description:
            'Details about the database resource included in the AWS Lake Formation data permission.',
        }),
      ]),
    ),
    Table: Type.Optional(
      Type.Intersect([
        TableLFTagPolicySchema,
        Type.Any({
          description:
            'Details about the table resource included in the AWS Lake Formation data permission.',
        }),
      ]),
    ),
  },
  {
    ref: 'LFResourceDetails',
    description:
      'Details about the AWS Lake Formation resource (Table or Database) included in the AWS Lake Formation data permission.',
  },
)

export type LFResourceDetails = Static<typeof LFResourceDetailsSchema>

export const LFTagPolicyDetailsSchema = Type.Object(
  {
    CatalogId: Type.Intersect([
      AwsAccountIdSchema,
      Type.Any({ description: 'The identifier for the AWS Glue Data Catalog.' }),
    ]),
    ResourceType: Type.Intersect([
      LFResourceTypeSchema,
      Type.Any({ description: 'The resource type for which the LF-tag policy applies.' }),
    ]),
    ResourceDetails: Type.Intersect([
      LFResourceDetailsSchema,
      Type.Any({
        description: 'Details for the Lake Formation Resources included in the LF-tag policy.',
      }),
    ]),
  },
  { ref: 'LFTagPolicyDetails', description: 'Details about the LF-tag policy.' },
)

export type LFTagPolicyDetails = Static<typeof LFTagPolicyDetailsSchema>

export const LakeFormationDataPermissionDetailsSchema = Type.Object(
  {
    LFTagPolicy: Type.Optional(
      Type.Intersect([
        LFTagPolicyDetailsSchema,
        Type.Any({ description: 'Details about the LF-tag policy.' }),
      ]),
    ),
  },
  {
    ref: 'LakeFormationDataPermissionDetails',
    description: 'Details about the AWS Lake Formation data permission.',
  },
)

export type LakeFormationDataPermissionDetails = Static<
  typeof LakeFormationDataPermissionDetailsSchema
>

export const LakeFormationDataPermissionTypeSchema = Type.Literal('LFTagPolicy', {
  ref: 'LakeFormationDataPermissionType',
})

export type LakeFormationDataPermissionType = Static<typeof LakeFormationDataPermissionTypeSchema>

export const LFPermissionSchema = Type.Union([Type.Literal('DESCRIBE'), Type.Literal('SELECT')], {
  ref: 'LFPermission',
})

export type LFPermission = Static<typeof LFPermissionSchema>

export const ListOfLFPermissionsSchema = Type.Array(LFPermissionSchema, {
  ref: 'ListOfLFPermissions',
})

export type ListOfLFPermissions = Static<typeof ListOfLFPermissionsSchema>

export const LakeFormationDataPermissionAssetSchema = Type.Object(
  {
    LakeFormationDataPermissionDetails: Type.Intersect([
      LakeFormationDataPermissionDetailsSchema,
      Type.Any({ description: 'Details about the AWS Lake Formation data permission.' }),
    ]),
    LakeFormationDataPermissionType: Type.Intersect([
      LakeFormationDataPermissionTypeSchema,
      Type.Any({ description: 'The data permission type.' }),
    ]),
    Permissions: Type.Intersect([
      ListOfLFPermissionsSchema,
      Type.Any({ description: 'The permissions granted to the subscribers on the resource.' }),
    ]),
    RoleArn: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({
          description:
            "The IAM role's ARN that allows AWS Data Exchange to assume the role and grant and revoke permissions to AWS Lake Formation data permissions.",
        }),
      ]),
    ),
  },
  {
    ref: 'LakeFormationDataPermissionAsset',
    description: 'The AWS Lake Formation data permission asset.',
  },
)

export type LakeFormationDataPermissionAsset = Static<typeof LakeFormationDataPermissionAssetSchema>

export const AssetDetailsSchema = Type.Object(
  {
    S3SnapshotAsset: Type.Optional(
      Type.Intersect([
        S3SnapshotAssetSchema,
        Type.Any({ description: 'The Amazon S3 object that is the asset.' }),
      ]),
    ),
    RedshiftDataShareAsset: Type.Optional(
      Type.Intersect([
        RedshiftDataShareAssetSchema,
        Type.Any({ description: 'The Amazon Redshift datashare that is the asset.' }),
      ]),
    ),
    ApiGatewayApiAsset: Type.Optional(
      Type.Intersect([
        ApiGatewayApiAssetSchema,
        Type.Any({ description: 'Information about the API Gateway API asset.' }),
      ]),
    ),
    S3DataAccessAsset: Type.Optional(
      Type.Intersect([
        S3DataAccessAssetSchema,
        Type.Any({ description: 'The Amazon S3 data access that is the asset.' }),
      ]),
    ),
    LakeFormationDataPermissionAsset: Type.Optional(
      Type.Intersect([
        LakeFormationDataPermissionAssetSchema,
        Type.Any({ description: 'The AWS Lake Formation data permission that is the asset.' }),
      ]),
    ),
  },
  { ref: 'AssetDetails', description: 'Details about the asset.' },
)

export type AssetDetails = Static<typeof AssetDetailsSchema>

export const GetAssetResponseSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([ArnSchema, Type.Any({ description: 'The ARN for the asset.' })]),
    ),
    AssetDetails: Type.Optional(
      Type.Intersect([AssetDetailsSchema, Type.Any({ description: 'Details about the asset.' })]),
    ),
    AssetType: Type.Optional(
      Type.Intersect([
        AssetTypeSchema,
        Type.Any({ description: 'The type of asset that is added to a data set.' }),
      ]),
    ),
    CreatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The date and time that the asset was created, in ISO 8601 format.',
        }),
      ]),
    ),
    DataSetId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({
          description: 'The unique identifier for the data set associated with this asset.',
        }),
      ]),
    ),
    Id: Type.Optional(
      Type.Intersect([IdSchema, Type.Any({ description: 'The unique identifier for the asset.' })]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        AssetNameSchema,
        Type.Any({
          description:
            'The name of the asset. When importing from Amazon S3, the Amazon S3 object key is used as the asset name. When exporting to Amazon S3, the asset name is used as default target Amazon S3 object key. When importing from Amazon API Gateway API, the API name is used as the asset name. When importing from Amazon Redshift, the datashare name is used as the asset name. When importing from AWS Lake Formation, the static values of "Database(s) included in the LF-tag policy" or "Table(s) included in the LF-tag policy" are used as the asset name.',
        }),
      ]),
    ),
    RevisionId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({
          description: 'The unique identifier for the revision associated with this asset.',
        }),
      ]),
    ),
    SourceId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({
          description:
            'The asset ID of the owned asset corresponding to the entitled asset being viewed. This parameter is returned when an asset owner is viewing the entitled copy of its owned asset.',
        }),
      ]),
    ),
    UpdatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The date and time that the asset was last updated, in ISO 8601 format.',
        }),
      ]),
    ),
  },
  { ref: 'GetAssetResponse' },
)

export type GetAssetResponse = Static<typeof GetAssetResponseSchema>

export const GetDataSetResponseSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([ArnSchema, Type.Any({ description: 'The ARN for the data set.' })]),
    ),
    AssetType: Type.Optional(
      Type.Intersect([
        AssetTypeSchema,
        Type.Any({ description: 'The type of asset that is added to a data set.' }),
      ]),
    ),
    CreatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The date and time that the data set was created, in ISO 8601 format.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The description for the data set.' }),
      ]),
    ),
    Id: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({ description: 'The unique identifier for the data set.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The name of the data set.' })]),
    ),
    Origin: Type.Optional(
      Type.Intersect([
        OriginSchema,
        Type.Any({
          description:
            'A property that defines the data set as OWNED by the account (for providers) or ENTITLED to the account (for subscribers).',
        }),
      ]),
    ),
    OriginDetails: Type.Optional(
      Type.Intersect([
        OriginDetailsSchema,
        Type.Any({
          description:
            'If the origin of this data set is ENTITLED, includes the details for the product on AWS Marketplace.',
        }),
      ]),
    ),
    SourceId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({
          description:
            'The data set ID of the owned data set corresponding to the entitled data set being viewed. This parameter is returned when a data set owner is viewing the entitled copy of its owned data set.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([MapOfStringSchema, Type.Any({ description: 'The tags for the data set.' })]),
    ),
    UpdatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The date and time that the data set was last updated, in ISO 8601 format.',
        }),
      ]),
    ),
  },
  { ref: 'GetDataSetResponse' },
)

export type GetDataSetResponse = Static<typeof GetDataSetResponseSchema>

export const GetEventActionResponseSchema = Type.Object(
  {
    Action: Type.Optional(
      Type.Intersect([
        ActionSchema,
        Type.Any({ description: 'What occurs after a certain event.' }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([ArnSchema, Type.Any({ description: 'The ARN for the event action.' })]),
    ),
    CreatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The date and time that the event action was created, in ISO 8601 format.',
        }),
      ]),
    ),
    Event: Type.Optional(
      Type.Intersect([EventSchema, Type.Any({ description: 'What occurs to start an action.' })]),
    ),
    Id: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({ description: 'The unique identifier for the event action.' }),
      ]),
    ),
    UpdatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date and time that the event action was last updated, in ISO 8601 format.',
        }),
      ]),
    ),
  },
  { ref: 'GetEventActionResponse' },
)

export type GetEventActionResponse = Static<typeof GetEventActionResponseSchema>

export const GetJobResponseSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([ArnSchema, Type.Any({ description: 'The ARN for the job.' })]),
    ),
    CreatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The date and time that the job was created, in ISO 8601 format.',
        }),
      ]),
    ),
    Details: Type.Optional(
      Type.Intersect([ResponseDetailsSchema, Type.Any({ description: 'Details about the job.' })]),
    ),
    Errors: Type.Optional(
      Type.Intersect([
        ListOfJobErrorSchema,
        Type.Any({ description: 'The errors associated with jobs.' }),
      ]),
    ),
    Id: Type.Optional(
      Type.Intersect([IdSchema, Type.Any({ description: 'The unique identifier for the job.' })]),
    ),
    State: Type.Optional(
      Type.Intersect([StateSchema, Type.Any({ description: 'The state of the job.' })]),
    ),
    Type: Type.Optional(Type.Intersect([TypeSchema, Type.Any({ description: 'The job type.' })])),
    UpdatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The date and time that the job was last updated, in ISO 8601 format.',
        }),
      ]),
    ),
  },
  { ref: 'GetJobResponse' },
)

export type GetJobResponse = Static<typeof GetJobResponseSchema>

export const GetRevisionResponseSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([ArnSchema, Type.Any({ description: 'The ARN for the revision.' })]),
    ),
    Comment: Type.Optional(
      Type.Intersect([
        StringMin0Max16384Schema,
        Type.Any({ description: 'An optional comment about the revision.' }),
      ]),
    ),
    CreatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The date and time that the revision was created, in ISO 8601 format.',
        }),
      ]),
    ),
    DataSetId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({
          description:
            'The unique identifier for the data set associated with the data set revision.',
        }),
      ]),
    ),
    Finalized: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            "To publish a revision to a data set in a product, the revision must first be finalized. Finalizing a revision tells AWS Data Exchange that your changes to the assets in the revision are complete. After it's in this read-only state, you can publish the revision to your products. Finalized revisions can be published through the AWS Data Exchange console or the AWS Marketplace Catalog API, using the StartChangeSet AWS Marketplace Catalog API action. When using the API, revisions are uniquely identified by their ARN.",
        }),
      ]),
    ),
    Id: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({ description: 'The unique identifier for the revision.' }),
      ]),
    ),
    SourceId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({
          description:
            'The revision ID of the owned revision corresponding to the entitled revision being viewed. This parameter is returned when a revision owner is viewing the entitled copy of its owned revision.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([MapOfStringSchema, Type.Any({ description: 'The tags for the revision.' })]),
    ),
    UpdatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The date and time that the revision was last updated, in ISO 8601 format.',
        }),
      ]),
    ),
    RevocationComment: Type.Optional(
      Type.Intersect([
        StringMin10Max512Schema,
        Type.Any({
          description:
            'A required comment to inform subscribers of the reason their access to the revision was revoked.',
        }),
      ]),
    ),
    Revoked: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: "A status indicating that subscribers' access to the revision was revoked.",
        }),
      ]),
    ),
    RevokedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The date and time that the revision was revoked, in ISO 8601 format.',
        }),
      ]),
    ),
  },
  { ref: 'GetRevisionResponse' },
)

export type GetRevisionResponse = Static<typeof GetRevisionResponseSchema>

export const NextTokenSchema = Type.String({ ref: 'NextToken' })

export type NextToken = Static<typeof NextTokenSchema>

export const RevisionEntrySchema = Type.Object(
  {
    Arn: Type.Intersect([ArnSchema, Type.Any({ description: 'The ARN for the revision.' })]),
    Comment: Type.Optional(
      Type.Intersect([
        StringMin0Max16384Schema,
        Type.Any({ description: 'An optional comment about the revision.' }),
      ]),
    ),
    CreatedAt: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description: 'The date and time that the revision was created, in ISO 8601 format.',
      }),
    ]),
    DataSetId: Type.Intersect([
      IdSchema,
      Type.Any({
        description:
          'The unique identifier for the data set associated with the data set revision.',
      }),
    ]),
    Finalized: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            "To publish a revision to a data set in a product, the revision must first be finalized. Finalizing a revision tells AWS Data Exchange that your changes to the assets in the revision are complete. After it's in this read-only state, you can publish the revision to your products. Finalized revisions can be published through the AWS Data Exchange console or the AWS Marketplace Catalog API, using the StartChangeSet AWS Marketplace Catalog API action. When using the API, revisions are uniquely identified by their ARN.",
        }),
      ]),
    ),
    Id: Type.Intersect([
      IdSchema,
      Type.Any({ description: 'The unique identifier for the revision.' }),
    ]),
    SourceId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({
          description:
            'The revision ID of the owned revision corresponding to the entitled revision being viewed. This parameter is returned when a revision owner is viewing the entitled copy of its owned revision.',
        }),
      ]),
    ),
    UpdatedAt: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description: 'The date and time that the revision was last updated, in ISO 8601 format.',
      }),
    ]),
    RevocationComment: Type.Optional(
      Type.Intersect([
        StringMin10Max512Schema,
        Type.Any({
          description:
            'A required comment to inform subscribers of the reason their access to the revision was revoked.',
        }),
      ]),
    ),
    Revoked: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: "A status indicating that subscribers' access to the revision was revoked.",
        }),
      ]),
    ),
    RevokedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The date and time that the revision was revoked, in ISO 8601 format.',
        }),
      ]),
    ),
  },
  { ref: 'RevisionEntry', description: 'A revision is a container for one or more assets.' },
)

export type RevisionEntry = Static<typeof RevisionEntrySchema>

export const ListOfRevisionEntrySchema = Type.Array(RevisionEntrySchema, {
  ref: 'ListOfRevisionEntry',
})

export type ListOfRevisionEntry = Static<typeof ListOfRevisionEntrySchema>

export const ListDataSetRevisionsResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token value retrieved from a previous call to access the next page of results.',
        }),
      ]),
    ),
    Revisions: Type.Optional(
      Type.Intersect([
        ListOfRevisionEntrySchema,
        Type.Any({ description: 'The asset objects listed by the request.' }),
      ]),
    ),
  },
  { ref: 'ListDataSetRevisionsResponse' },
)

export type ListDataSetRevisionsResponse = Static<typeof ListDataSetRevisionsResponseSchema>

export const DataSetEntrySchema = Type.Object(
  {
    Arn: Type.Intersect([ArnSchema, Type.Any({ description: 'The ARN for the data set.' })]),
    AssetType: Type.Intersect([
      AssetTypeSchema,
      Type.Any({ description: 'The type of asset that is added to a data set.' }),
    ]),
    CreatedAt: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description: 'The date and time that the data set was created, in ISO 8601 format.',
      }),
    ]),
    Description: Type.Intersect([
      DescriptionSchema,
      Type.Any({ description: 'The description for the data set.' }),
    ]),
    Id: Type.Intersect([
      IdSchema,
      Type.Any({ description: 'The unique identifier for the data set.' }),
    ]),
    Name: Type.Intersect([NameSchema, Type.Any({ description: 'The name of the data set.' })]),
    Origin: Type.Intersect([
      OriginSchema,
      Type.Any({
        description:
          'A property that defines the data set as OWNED by the account (for providers) or ENTITLED to the account (for subscribers).',
      }),
    ]),
    OriginDetails: Type.Optional(
      Type.Intersect([
        OriginDetailsSchema,
        Type.Any({
          description:
            'If the origin of this data set is ENTITLED, includes the details for the product on AWS Marketplace.',
        }),
      ]),
    ),
    SourceId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({
          description:
            'The data set ID of the owned data set corresponding to the entitled data set being viewed. This parameter is returned when a data set owner is viewing the entitled copy of its owned data set.',
        }),
      ]),
    ),
    UpdatedAt: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description: 'The date and time that the data set was last updated, in ISO 8601 format.',
      }),
    ]),
  },
  { ref: 'DataSetEntry', description: 'A data set is an AWS resource with one or more revisions.' },
)

export type DataSetEntry = Static<typeof DataSetEntrySchema>

export const ListOfDataSetEntrySchema = Type.Array(DataSetEntrySchema, {
  ref: 'ListOfDataSetEntry',
})

export type ListOfDataSetEntry = Static<typeof ListOfDataSetEntrySchema>

export const ListDataSetsResponseSchema = Type.Object(
  {
    DataSets: Type.Optional(
      Type.Intersect([
        ListOfDataSetEntrySchema,
        Type.Any({ description: 'The data set objects listed by the request.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token value retrieved from a previous call to access the next page of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListDataSetsResponse' },
)

export type ListDataSetsResponse = Static<typeof ListDataSetsResponseSchema>

export const EventActionEntrySchema = Type.Object(
  {
    Action: Type.Intersect([
      ActionSchema,
      Type.Any({ description: 'What occurs after a certain event.' }),
    ]),
    Arn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) for the event action.' }),
    ]),
    CreatedAt: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description: 'The date and time that the event action was created, in ISO 8601 format.',
      }),
    ]),
    Event: Type.Intersect([
      EventSchema,
      Type.Any({ description: 'What occurs to start an action.' }),
    ]),
    Id: Type.Intersect([
      IdSchema,
      Type.Any({ description: 'The unique identifier for the event action.' }),
    ]),
    UpdatedAt: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          'The date and time that the event action was last updated, in ISO 8601 format.',
      }),
    ]),
  },
  {
    ref: 'EventActionEntry',
    description:
      'An event action is an object that defines the relationship between a specific event and an automated action that will be taken on behalf of the customer.',
  },
)

export type EventActionEntry = Static<typeof EventActionEntrySchema>

export const ListOfEventActionEntrySchema = Type.Array(EventActionEntrySchema, {
  ref: 'ListOfEventActionEntry',
})

export type ListOfEventActionEntry = Static<typeof ListOfEventActionEntrySchema>

export const ListEventActionsResponseSchema = Type.Object(
  {
    EventActions: Type.Optional(
      Type.Intersect([
        ListOfEventActionEntrySchema,
        Type.Any({ description: 'The event action objects listed by the request.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token value retrieved from a previous call to access the next page of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListEventActionsResponse' },
)

export type ListEventActionsResponse = Static<typeof ListEventActionsResponseSchema>

export const JobEntrySchema = Type.Object(
  {
    Arn: Type.Intersect([ArnSchema, Type.Any({ description: 'The ARN for the job.' })]),
    CreatedAt: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The date and time that the job was created, in ISO 8601 format.' }),
    ]),
    Details: Type.Intersect([
      ResponseDetailsSchema,
      Type.Any({
        description:
          'Details of the operation to be performed by the job, such as export destination details or import source details.',
      }),
    ]),
    Errors: Type.Optional(
      Type.Intersect([ListOfJobErrorSchema, Type.Any({ description: 'Errors for jobs.' })]),
    ),
    Id: Type.Intersect([IdSchema, Type.Any({ description: 'The unique identifier for the job.' })]),
    State: Type.Intersect([StateSchema, Type.Any({ description: 'The state of the job.' })]),
    Type: Type.Intersect([TypeSchema, Type.Any({ description: 'The job type.' })]),
    UpdatedAt: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description: 'The date and time that the job was last updated, in ISO 8601 format.',
      }),
    ]),
  },
  {
    ref: 'JobEntry',
    description:
      'AWS Data Exchange Jobs are asynchronous import or export operations used to create or copy assets. A data set owner can both import and export as they see fit. Someone with an entitlement to a data set can only export. Jobs are deleted 90 days after they are created.',
  },
)

export type JobEntry = Static<typeof JobEntrySchema>

export const ListOfJobEntrySchema = Type.Array(JobEntrySchema, { ref: 'ListOfJobEntry' })

export type ListOfJobEntry = Static<typeof ListOfJobEntrySchema>

export const ListJobsResponseSchema = Type.Object(
  {
    Jobs: Type.Optional(
      Type.Intersect([
        ListOfJobEntrySchema,
        Type.Any({ description: 'The jobs listed by the request.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token value retrieved from a previous call to access the next page of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListJobsResponse' },
)

export type ListJobsResponse = Static<typeof ListJobsResponseSchema>

export const AssetEntrySchema = Type.Object(
  {
    Arn: Type.Intersect([ArnSchema, Type.Any({ description: 'The ARN for the asset.' })]),
    AssetDetails: Type.Intersect([
      AssetDetailsSchema,
      Type.Any({ description: 'Details about the asset.' }),
    ]),
    AssetType: Type.Intersect([
      AssetTypeSchema,
      Type.Any({ description: 'The type of asset that is added to a data set.' }),
    ]),
    CreatedAt: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description: 'The date and time that the asset was created, in ISO 8601 format.',
      }),
    ]),
    DataSetId: Type.Intersect([
      IdSchema,
      Type.Any({
        description: 'The unique identifier for the data set associated with this asset.',
      }),
    ]),
    Id: Type.Intersect([
      IdSchema,
      Type.Any({ description: 'The unique identifier for the asset.' }),
    ]),
    Name: Type.Intersect([
      AssetNameSchema,
      Type.Any({
        description:
          'The name of the asset. When importing from Amazon S3, the Amazon S3 object key is used as the asset name. When exporting to Amazon S3, the asset name is used as default target Amazon S3 object key. When importing from Amazon API Gateway API, the API name is used as the asset name. When importing from Amazon Redshift, the datashare name is used as the asset name. When importing from AWS Lake Formation, the static values of "Database(s) included in LF-tag policy" or "Table(s) included in LF-tag policy" are used as the asset name.',
      }),
    ]),
    RevisionId: Type.Intersect([
      IdSchema,
      Type.Any({
        description: 'The unique identifier for the revision associated with this asset.',
      }),
    ]),
    SourceId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({
          description:
            'The asset ID of the owned asset corresponding to the entitled asset being viewed. This parameter is returned when an asset owner is viewing the entitled copy of its owned asset.',
        }),
      ]),
    ),
    UpdatedAt: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description: 'The date and time that the asset was last updated, in ISO 8601 format.',
      }),
    ]),
  },
  {
    ref: 'AssetEntry',
    description:
      'An asset in AWS Data Exchange is a piece of data (Amazon S3 object) or a means of fulfilling data (Amazon Redshift datashare or Amazon API Gateway API, AWS Lake Formation data permission, or Amazon S3 data access). The asset can be a structured data file, an image file, or some other data file that can be stored as an Amazon S3 object, an Amazon API Gateway API, or an Amazon Redshift datashare, an AWS Lake Formation data permission, or an Amazon S3 data access. When you create an import job for your files, API Gateway APIs, Amazon Redshift datashares, AWS Lake Formation data permission, or Amazon S3 data access, you create an asset in AWS Data Exchange.',
  },
)

export type AssetEntry = Static<typeof AssetEntrySchema>

export const ListOfAssetEntrySchema = Type.Array(AssetEntrySchema, { ref: 'ListOfAssetEntry' })

export type ListOfAssetEntry = Static<typeof ListOfAssetEntrySchema>

export const ListRevisionAssetsResponseSchema = Type.Object(
  {
    Assets: Type.Optional(
      Type.Intersect([
        ListOfAssetEntrySchema,
        Type.Any({ description: 'The asset objects listed by the request.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token value retrieved from a previous call to access the next page of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListRevisionAssetsResponse' },
)

export type ListRevisionAssetsResponse = Static<typeof ListRevisionAssetsResponseSchema>

export const ListTagsForResourceResponseSchema = Type.Object(
  {
    Tags: Type.Optional(
      Type.Intersect([
        MapOfStringSchema,
        Type.Any({
          description: 'A label that consists of a customer-defined key and an optional value.',
        }),
      ]),
    ),
  },
  { ref: 'ListTagsForResourceResponse' },
)

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const RevokeRevisionResponseSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([ArnSchema, Type.Any({ description: 'The ARN for the revision.' })]),
    ),
    Comment: Type.Optional(
      Type.Intersect([
        StringMin0Max16384Schema,
        Type.Any({ description: 'An optional comment about the revision.' }),
      ]),
    ),
    CreatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The date and time that the revision was created, in ISO 8601 format.',
        }),
      ]),
    ),
    DataSetId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({
          description:
            'The unique identifier for the data set associated with the data set revision.',
        }),
      ]),
    ),
    Finalized: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            "To publish a revision to a data set in a product, the revision must first be finalized. Finalizing a revision tells AWS Data Exchange that changes to the assets in the revision are complete. After it's in this read-only state, you can publish the revision to your products. Finalized revisions can be published through the AWS Data Exchange console or the AWS Marketplace Catalog API, using the StartChangeSet AWS Marketplace Catalog API action. When using the API, revisions are uniquely identified by their ARN.",
        }),
      ]),
    ),
    Id: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({ description: 'The unique identifier for the revision.' }),
      ]),
    ),
    SourceId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({
          description:
            'The revision ID of the owned revision corresponding to the entitled revision being viewed. This parameter is returned when a revision owner is viewing the entitled copy of its owned revision.',
        }),
      ]),
    ),
    UpdatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The date and time that the revision was last updated, in ISO 8601 format.',
        }),
      ]),
    ),
    RevocationComment: Type.Optional(
      Type.Intersect([
        StringMin10Max512Schema,
        Type.Any({
          description:
            'A required comment to inform subscribers of the reason their access to the revision was revoked.',
        }),
      ]),
    ),
    Revoked: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: "A status indicating that subscribers' access to the revision was revoked.",
        }),
      ]),
    ),
    RevokedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The date and time that the revision was revoked, in ISO 8601 format.',
        }),
      ]),
    ),
  },
  { ref: 'RevokeRevisionResponse' },
)

export type RevokeRevisionResponse = Static<typeof RevokeRevisionResponseSchema>

export const SendApiAssetResponseSchema = Type.Object(
  {
    Body: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The response body from the underlying API tracked by the API asset.',
        }),
      ]),
    ),
    ResponseHeaders: Type.Optional(
      Type.Intersect([
        MapOfStringSchema,
        Type.Any({
          description: 'The response headers from the underlying API tracked by the API asset.',
        }),
      ]),
    ),
  },
  { ref: 'SendApiAssetResponse' },
)

export type SendApiAssetResponse = Static<typeof SendApiAssetResponseSchema>

export const StartJobResponseSchema = Type.Object({}, { ref: 'StartJobResponse' })

export type StartJobResponse = Static<typeof StartJobResponseSchema>

export const UpdateAssetResponseSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([ArnSchema, Type.Any({ description: 'The ARN for the asset.' })]),
    ),
    AssetDetails: Type.Optional(
      Type.Intersect([AssetDetailsSchema, Type.Any({ description: 'Details about the asset.' })]),
    ),
    AssetType: Type.Optional(
      Type.Intersect([
        AssetTypeSchema,
        Type.Any({ description: 'The type of asset that is added to a data set.' }),
      ]),
    ),
    CreatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The date and time that the asset was created, in ISO 8601 format.',
        }),
      ]),
    ),
    DataSetId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({
          description: 'The unique identifier for the data set associated with this asset.',
        }),
      ]),
    ),
    Id: Type.Optional(
      Type.Intersect([IdSchema, Type.Any({ description: 'The unique identifier for the asset.' })]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        AssetNameSchema,
        Type.Any({
          description:
            'The name of the asset. When importing from Amazon S3, the Amazon S3 object key is used as the asset name. When exporting to Amazon S3, the asset name is used as default target Amazon S3 object key. When importing from Amazon API Gateway API, the API name is used as the asset name. When importing from Amazon Redshift, the datashare name is used as the asset name. When importing from AWS Lake Formation, the static values of "Database(s) included in the LF-tag policy"- or "Table(s) included in LF-tag policy" are used as the asset name.',
        }),
      ]),
    ),
    RevisionId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({
          description: 'The unique identifier for the revision associated with this asset.',
        }),
      ]),
    ),
    SourceId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({
          description:
            'The asset ID of the owned asset corresponding to the entitled asset being viewed. This parameter is returned when an asset owner is viewing the entitled copy of its owned asset.',
        }),
      ]),
    ),
    UpdatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The date and time that the asset was last updated, in ISO 8601 format.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateAssetResponse' },
)

export type UpdateAssetResponse = Static<typeof UpdateAssetResponseSchema>

export const UpdateDataSetResponseSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([ArnSchema, Type.Any({ description: 'The ARN for the data set.' })]),
    ),
    AssetType: Type.Optional(
      Type.Intersect([
        AssetTypeSchema,
        Type.Any({ description: 'The type of asset that is added to a data set.' }),
      ]),
    ),
    CreatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The date and time that the data set was created, in ISO 8601 format.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The description for the data set.' }),
      ]),
    ),
    Id: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({ description: 'The unique identifier for the data set.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The name of the data set.' })]),
    ),
    Origin: Type.Optional(
      Type.Intersect([
        OriginSchema,
        Type.Any({
          description:
            'A property that defines the data set as OWNED by the account (for providers) or ENTITLED to the account (for subscribers).',
        }),
      ]),
    ),
    OriginDetails: Type.Optional(
      Type.Intersect([
        OriginDetailsSchema,
        Type.Any({
          description:
            'If the origin of this data set is ENTITLED, includes the details for the product on AWS Marketplace.',
        }),
      ]),
    ),
    SourceId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({
          description:
            'The data set ID of the owned data set corresponding to the entitled data set being viewed. This parameter is returned when a data set owner is viewing the entitled copy of its owned data set.',
        }),
      ]),
    ),
    UpdatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The date and time that the data set was last updated, in ISO 8601 format.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateDataSetResponse' },
)

export type UpdateDataSetResponse = Static<typeof UpdateDataSetResponseSchema>

export const UpdateEventActionResponseSchema = Type.Object(
  {
    Action: Type.Optional(
      Type.Intersect([
        ActionSchema,
        Type.Any({ description: 'What occurs after a certain event.' }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([ArnSchema, Type.Any({ description: 'The ARN for the event action.' })]),
    ),
    CreatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The date and time that the event action was created, in ISO 8601 format.',
        }),
      ]),
    ),
    Event: Type.Optional(
      Type.Intersect([EventSchema, Type.Any({ description: 'What occurs to start an action.' })]),
    ),
    Id: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({ description: 'The unique identifier for the event action.' }),
      ]),
    ),
    UpdatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date and time that the event action was last updated, in ISO 8601 format.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateEventActionResponse' },
)

export type UpdateEventActionResponse = Static<typeof UpdateEventActionResponseSchema>

export const UpdateRevisionResponseSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([ArnSchema, Type.Any({ description: 'The ARN for the revision.' })]),
    ),
    Comment: Type.Optional(
      Type.Intersect([
        StringMin0Max16384Schema,
        Type.Any({ description: 'An optional comment about the revision.' }),
      ]),
    ),
    CreatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The date and time that the revision was created, in ISO 8601 format.',
        }),
      ]),
    ),
    DataSetId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({
          description:
            'The unique identifier for the data set associated with the data set revision.',
        }),
      ]),
    ),
    Finalized: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            "To publish a revision to a data set in a product, the revision must first be finalized. Finalizing a revision tells AWS Data Exchange that changes to the assets in the revision are complete. After it's in this read-only state, you can publish the revision to your products. Finalized revisions can be published through the AWS Data Exchange console or the AWS Marketplace Catalog API, using the StartChangeSet AWS Marketplace Catalog API action. When using the API, revisions are uniquely identified by their ARN.",
        }),
      ]),
    ),
    Id: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({ description: 'The unique identifier for the revision.' }),
      ]),
    ),
    SourceId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({
          description:
            'The revision ID of the owned revision corresponding to the entitled revision being viewed. This parameter is returned when a revision owner is viewing the entitled copy of its owned revision.',
        }),
      ]),
    ),
    UpdatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The date and time that the revision was last updated, in ISO 8601 format.',
        }),
      ]),
    ),
    RevocationComment: Type.Optional(
      Type.Intersect([
        StringMin10Max512Schema,
        Type.Any({
          description:
            'A required comment to inform subscribers of the reason their access to the revision was revoked.',
        }),
      ]),
    ),
    Revoked: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: "A status indicating that subscribers' access to the revision was revoked.",
        }),
      ]),
    ),
    RevokedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The date and time that the revision was revoked, in ISO 8601 format.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateRevisionResponse' },
)

export type UpdateRevisionResponse = Static<typeof UpdateRevisionResponseSchema>

export const CancelJobRequestSchema = Type.Object({}, { ref: 'CancelJobRequest' })

export type CancelJobRequest = Static<typeof CancelJobRequestSchema>

export const CreateDataSetRequestSchema = Type.Object(
  {
    AssetType: Type.Intersect([
      AssetTypeSchema,
      Type.Any({ description: 'The type of asset that is added to a data set.' }),
    ]),
    Description: Type.Intersect([
      DescriptionSchema,
      Type.Any({
        description:
          'A description for the data set. This value can be up to 16,348 characters long.',
      }),
    ]),
    Name: Type.Intersect([NameSchema, Type.Any({ description: 'The name of the data set.' })]),
    Tags: Type.Optional(
      Type.Intersect([
        MapOfStringSchema,
        Type.Any({
          description:
            'A data set tag is an optional label that you can assign to a data set when you create it. Each tag consists of a key and an optional value, both of which you define. When you use tagging, you can also use tag-based access control in IAM policies to control access to these data sets and revisions.',
        }),
      ]),
    ),
  },
  { ref: 'CreateDataSetRequest' },
)

export type CreateDataSetRequest = Static<typeof CreateDataSetRequestSchema>

export const CreateEventActionRequestSchema = Type.Object(
  {
    Action: Type.Intersect([
      ActionSchema,
      Type.Any({ description: 'What occurs after a certain event.' }),
    ]),
    Event: Type.Intersect([
      EventSchema,
      Type.Any({ description: 'What occurs to start an action.' }),
    ]),
  },
  { ref: 'CreateEventActionRequest' },
)

export type CreateEventActionRequest = Static<typeof CreateEventActionRequestSchema>

export const RequestDetailsSchema = Type.Object(
  {
    ExportAssetToSignedUrl: Type.Optional(
      Type.Intersect([
        ExportAssetToSignedUrlRequestDetailsSchema,
        Type.Any({ description: 'Details about the export to signed URL request.' }),
      ]),
    ),
    ExportAssetsToS3: Type.Optional(
      Type.Intersect([
        ExportAssetsToS3RequestDetailsSchema,
        Type.Any({ description: 'Details about the export to Amazon S3 request.' }),
      ]),
    ),
    ExportRevisionsToS3: Type.Optional(
      Type.Intersect([
        ExportRevisionsToS3RequestDetailsSchema,
        Type.Any({ description: 'Details about the export to Amazon S3 request.' }),
      ]),
    ),
    ImportAssetFromSignedUrl: Type.Optional(
      Type.Intersect([
        ImportAssetFromSignedUrlRequestDetailsSchema,
        Type.Any({ description: 'Details about the import from Amazon S3 request.' }),
      ]),
    ),
    ImportAssetsFromS3: Type.Optional(
      Type.Intersect([
        ImportAssetsFromS3RequestDetailsSchema,
        Type.Any({ description: 'Details about the import asset from API Gateway API request.' }),
      ]),
    ),
    ImportAssetsFromRedshiftDataShares: Type.Optional(
      Type.Intersect([
        ImportAssetsFromRedshiftDataSharesRequestDetailsSchema,
        Type.Any({ description: 'Details from an import from Amazon Redshift datashare request.' }),
      ]),
    ),
    ImportAssetFromApiGatewayApi: Type.Optional(
      Type.Intersect([
        ImportAssetFromApiGatewayApiRequestDetailsSchema,
        Type.Any({ description: 'Details about the import from signed URL request.' }),
      ]),
    ),
    CreateS3DataAccessFromS3Bucket: Type.Optional(
      Type.Intersect([
        CreateS3DataAccessFromS3BucketRequestDetailsSchema,
        Type.Any({
          description: 'Details of the request to create S3 data access from the Amazon S3 bucket.',
        }),
      ]),
    ),
    ImportAssetsFromLakeFormationTagPolicy: Type.Optional(
      Type.Intersect([
        ImportAssetsFromLakeFormationTagPolicyRequestDetailsSchema,
        Type.Any({
          description: 'Request details for the ImportAssetsFromLakeFormationTagPolicy job.',
        }),
      ]),
    ),
  },
  { ref: 'RequestDetails', description: 'The details for the request.' },
)

export type RequestDetails = Static<typeof RequestDetailsSchema>

export const CreateJobRequestSchema = Type.Object(
  {
    Details: Type.Intersect([
      RequestDetailsSchema,
      Type.Any({ description: 'The details for the CreateJob request.' }),
    ]),
    Type: Type.Intersect([TypeSchema, Type.Any({ description: 'The type of job to be created.' })]),
  },
  { ref: 'CreateJobRequest' },
)

export type CreateJobRequest = Static<typeof CreateJobRequestSchema>

export const CreateRevisionRequestSchema = Type.Object(
  {
    Comment: Type.Optional(
      Type.Intersect([
        StringMin0Max16384Schema,
        Type.Any({ description: 'An optional comment about the revision.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        MapOfStringSchema,
        Type.Any({
          description:
            'A revision tag is an optional label that you can assign to a revision when you create it. Each tag consists of a key and an optional value, both of which you define. When you use tagging, you can also use tag-based access control in IAM policies to control access to these data sets and revisions.',
        }),
      ]),
    ),
  },
  { ref: 'CreateRevisionRequest' },
)

export type CreateRevisionRequest = Static<typeof CreateRevisionRequestSchema>

export const DeleteAssetRequestSchema = Type.Object({}, { ref: 'DeleteAssetRequest' })

export type DeleteAssetRequest = Static<typeof DeleteAssetRequestSchema>

export const DeleteDataSetRequestSchema = Type.Object({}, { ref: 'DeleteDataSetRequest' })

export type DeleteDataSetRequest = Static<typeof DeleteDataSetRequestSchema>

export const DeleteEventActionRequestSchema = Type.Object({}, { ref: 'DeleteEventActionRequest' })

export type DeleteEventActionRequest = Static<typeof DeleteEventActionRequestSchema>

export const DeleteRevisionRequestSchema = Type.Object({}, { ref: 'DeleteRevisionRequest' })

export type DeleteRevisionRequest = Static<typeof DeleteRevisionRequestSchema>

export const GetAssetRequestSchema = Type.Object({}, { ref: 'GetAssetRequest' })

export type GetAssetRequest = Static<typeof GetAssetRequestSchema>

export const GetDataSetRequestSchema = Type.Object({}, { ref: 'GetDataSetRequest' })

export type GetDataSetRequest = Static<typeof GetDataSetRequestSchema>

export const GetEventActionRequestSchema = Type.Object({}, { ref: 'GetEventActionRequest' })

export type GetEventActionRequest = Static<typeof GetEventActionRequestSchema>

export const GetJobRequestSchema = Type.Object({}, { ref: 'GetJobRequest' })

export type GetJobRequest = Static<typeof GetJobRequestSchema>

export const GetRevisionRequestSchema = Type.Object({}, { ref: 'GetRevisionRequest' })

export type GetRevisionRequest = Static<typeof GetRevisionRequestSchema>

export const MaxResultsSchema = Type.Integer({ ref: 'MaxResults', minimum: 1, maximum: 200 })

export type MaxResults = Static<typeof MaxResultsSchema>

export const ListDataSetRevisionsRequestSchema = Type.Object(
  {},
  { ref: 'ListDataSetRevisionsRequest' },
)

export type ListDataSetRevisionsRequest = Static<typeof ListDataSetRevisionsRequestSchema>

export const ListDataSetsRequestSchema = Type.Object({}, { ref: 'ListDataSetsRequest' })

export type ListDataSetsRequest = Static<typeof ListDataSetsRequestSchema>

export const ListEventActionsRequestSchema = Type.Object({}, { ref: 'ListEventActionsRequest' })

export type ListEventActionsRequest = Static<typeof ListEventActionsRequestSchema>

export const ListJobsRequestSchema = Type.Object({}, { ref: 'ListJobsRequest' })

export type ListJobsRequest = Static<typeof ListJobsRequestSchema>

export const ListRevisionAssetsRequestSchema = Type.Object({}, { ref: 'ListRevisionAssetsRequest' })

export type ListRevisionAssetsRequest = Static<typeof ListRevisionAssetsRequestSchema>

export const ListTagsForResourceRequestSchema = Type.Object(
  {},
  { ref: 'ListTagsForResourceRequest' },
)

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const RevokeRevisionRequestSchema = Type.Object(
  {
    RevocationComment: Type.Intersect([
      StringMin10Max512Schema,
      Type.Any({
        description:
          'A required comment to inform subscribers of the reason their access to the revision was revoked.',
      }),
    ]),
  },
  { ref: 'RevokeRevisionRequest' },
)

export type RevokeRevisionRequest = Static<typeof RevokeRevisionRequestSchema>

export const SendApiAssetRequestSchema = Type.Object(
  {
    Body: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The request body.' })]),
    ),
    RequestHeaders: Type.Optional(
      Type.Intersect([
        MapOfStringSchema,
        Type.Any({
          description:
            'Any header value prefixed with x-amzn-dataexchange-header- will have that stripped before sending the Asset API request. Use this when you want to override a header that AWS Data Exchange uses. Alternatively, you can use the header without a prefix to the HTTP request.',
        }),
      ]),
    ),
  },
  { ref: 'SendApiAssetRequest' },
)

export type SendApiAssetRequest = Static<typeof SendApiAssetRequestSchema>

export const StartJobRequestSchema = Type.Object({}, { ref: 'StartJobRequest' })

export type StartJobRequest = Static<typeof StartJobRequestSchema>

export const TagResourceRequestSchema = Type.Object(
  {
    Tags: Type.Intersect([
      MapOfStringSchema,
      Type.Any({
        description: 'A label that consists of a customer-defined key and an optional value.',
      }),
    ]),
  },
  { ref: 'TagResourceRequest' },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = Type.Object({}, { ref: 'UntagResourceRequest' })

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UpdateAssetRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      AssetNameSchema,
      Type.Any({
        description:
          'The name of the asset. When importing from Amazon S3, the Amazon S3 object key is used as the asset name. When exporting to Amazon S3, the asset name is used as default target Amazon S3 object key. When importing from Amazon API Gateway API, the API name is used as the asset name. When importing from Amazon Redshift, the datashare name is used as the asset name. When importing from AWS Lake Formation, the static values of "Database(s) included in the LF-tag policy" or "Table(s) included in LF-tag policy" are used as the name.',
      }),
    ]),
  },
  { ref: 'UpdateAssetRequest' },
)

export type UpdateAssetRequest = Static<typeof UpdateAssetRequestSchema>

export const UpdateDataSetRequestSchema = Type.Object(
  {
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The description for the data set.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The name of the data set.' })]),
    ),
  },
  { ref: 'UpdateDataSetRequest' },
)

export type UpdateDataSetRequest = Static<typeof UpdateDataSetRequestSchema>

export const UpdateEventActionRequestSchema = Type.Object(
  {
    Action: Type.Optional(
      Type.Intersect([
        ActionSchema,
        Type.Any({ description: 'What occurs after a certain event.' }),
      ]),
    ),
  },
  { ref: 'UpdateEventActionRequest' },
)

export type UpdateEventActionRequest = Static<typeof UpdateEventActionRequestSchema>

export const UpdateRevisionRequestSchema = Type.Object(
  {
    Comment: Type.Optional(
      Type.Intersect([
        StringMin0Max16384Schema,
        Type.Any({ description: 'An optional comment about the revision.' }),
      ]),
    ),
    Finalized: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            "Finalizing a revision tells AWS Data Exchange that your changes to the assets in the revision are complete. After it's in this read-only state, you can publish the revision to your products.",
        }),
      ]),
    ),
  },
  { ref: 'UpdateRevisionRequest' },
)

export type UpdateRevisionRequest = Static<typeof UpdateRevisionRequestSchema>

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
