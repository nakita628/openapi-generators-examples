import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ResourceNotFoundExceptionSchema = v.any()

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const ThrottlingExceptionSchema = v.any()

export type ThrottlingException = v.InferOutput<typeof ThrottlingExceptionSchema>

export const ConflictExceptionSchema = v.any()

export type ConflictException = v.InferOutput<typeof ConflictExceptionSchema>

export const ValidationExceptionSchema = v.any()

export type ValidationException = v.InferOutput<typeof ValidationExceptionSchema>

export const InternalServerExceptionSchema = v.any()

export type InternalServerException = v.InferOutput<typeof InternalServerExceptionSchema>

export const ArnSchema = v.string()

export type Arn = v.InferOutput<typeof ArnSchema>

export const AssetTypeSchema = v.picklist([
  'S3_SNAPSHOT',
  'REDSHIFT_DATA_SHARE',
  'API_GATEWAY_API',
  'S3_DATA_ACCESS',
  'LAKE_FORMATION_DATA_PERMISSION',
])

export type AssetType = v.InferOutput<typeof AssetTypeSchema>

export const TimestampSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type Timestamp = v.InferOutput<typeof TimestampSchema>

export const DescriptionSchema = v.string()

export type Description = v.InferOutput<typeof DescriptionSchema>

export const IdSchema = v.string()

export type Id = v.InferOutput<typeof IdSchema>

export const NameSchema = v.string()

export type Name = v.InferOutput<typeof NameSchema>

export const OriginSchema = v.picklist(['OWNED', 'ENTITLED'])

export type Origin = v.InferOutput<typeof OriginSchema>

export const StringSchema = v.string()

export type String = v.InferOutput<typeof StringSchema>

export const OriginDetailsSchema = v.pipe(
  v.object({
    ProductId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The product ID of the origin of the data set.')),
    ]),
  }),
  v.description('Details about the origin of the data set.'),
)

export type OriginDetails = v.InferOutput<typeof OriginDetailsSchema>

export const MapOfStringSchema = v.record(v.string(), StringSchema)

export type MapOfString = v.InferOutput<typeof MapOfStringSchema>

export const CreateDataSetResponseSchema = v.partial(
  v.object({
    Arn: v.intersect([ArnSchema, v.pipe(v.any(), v.description('The ARN for the data set.'))]),
    AssetType: v.intersect([
      AssetTypeSchema,
      v.pipe(v.any(), v.description('The type of asset that is added to a data set.')),
    ]),
    CreatedAt: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description('The date and time that the data set was created, in ISO 8601 format.'),
      ),
    ]),
    Description: v.intersect([
      DescriptionSchema,
      v.pipe(v.any(), v.description('The description for the data set.')),
    ]),
    Id: v.intersect([
      IdSchema,
      v.pipe(v.any(), v.description('The unique identifier for the data set.')),
    ]),
    Name: v.intersect([NameSchema, v.pipe(v.any(), v.description('The name of the data set.'))]),
    Origin: v.intersect([
      OriginSchema,
      v.pipe(
        v.any(),
        v.description(
          'A property that defines the data set as OWNED by the account (for providers) or ENTITLED to the account (for subscribers).',
        ),
      ),
    ]),
    OriginDetails: v.intersect([
      OriginDetailsSchema,
      v.pipe(
        v.any(),
        v.description(
          'If the origin of this data set is ENTITLED, includes the details for the product on AWS Marketplace.',
        ),
      ),
    ]),
    SourceId: v.intersect([
      IdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The data set ID of the owned data set corresponding to the entitled data set being viewed. This parameter is returned when a data set owner is viewing the entitled copy of its owned data set.',
        ),
      ),
    ]),
    Tags: v.intersect([
      MapOfStringSchema,
      v.pipe(v.any(), v.description('The tags for the data set.')),
    ]),
    UpdatedAt: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description('The date and time that the data set was last updated, in ISO 8601 format.'),
      ),
    ]),
  }),
)

export type CreateDataSetResponse = v.InferOutput<typeof CreateDataSetResponseSchema>

export const ServiceLimitExceededExceptionSchema = v.any()

export type ServiceLimitExceededException = v.InferOutput<
  typeof ServiceLimitExceededExceptionSchema
>

export const AccessDeniedExceptionSchema = v.any()

export type AccessDeniedException = v.InferOutput<typeof AccessDeniedExceptionSchema>

export const ServerSideEncryptionTypesSchema = v.picklist(['aws:kms', 'AES256'])

export type ServerSideEncryptionTypes = v.InferOutput<typeof ServerSideEncryptionTypesSchema>

export const ExportServerSideEncryptionSchema = v.pipe(
  v.object({
    KmsKeyArn: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the AWS KMS key you want to use to encrypt the Amazon S3 objects. This parameter is required if you choose aws:kms as an encryption type.',
          ),
        ),
      ]),
    ),
    Type: v.intersect([
      ServerSideEncryptionTypesSchema,
      v.pipe(
        v.any(),
        v.description(
          'The type of server side encryption used for encrypting the objects in Amazon S3.',
        ),
      ),
    ]),
  }),
  v.description(
    'Encryption configuration of the export job. Includes the encryption type in addition to the AWS KMS key. The KMS key is only necessary if you chose the KMS encryption type.',
  ),
)

export type ExportServerSideEncryption = v.InferOutput<typeof ExportServerSideEncryptionSchema>

export const AutoExportRevisionDestinationEntrySchema = v.pipe(
  v.object({
    Bucket: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon S3 bucket that is the destination for the event action.'),
      ),
    ]),
    KeyPattern: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A string representing the pattern for generated names of the individual assets in the revision. For more information about key patterns, see <a href="https://docs.aws.amazon.com/data-exchange/latest/userguide/jobs.html#revision-export-keypatterns">Key patterns when exporting revisions</a>.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'A revision destination is the Amazon S3 bucket folder destination to where the export will be sent.',
  ),
)

export type AutoExportRevisionDestinationEntry = v.InferOutput<
  typeof AutoExportRevisionDestinationEntrySchema
>

export const AutoExportRevisionToS3RequestDetailsSchema = v.pipe(
  v.object({
    Encryption: v.optional(
      v.intersect([
        ExportServerSideEncryptionSchema,
        v.pipe(v.any(), v.description('Encryption configuration for the auto export job.')),
      ]),
    ),
    RevisionDestination: v.intersect([
      AutoExportRevisionDestinationEntrySchema,
      v.pipe(
        v.any(),
        v.description(
          'A revision destination is the Amazon S3 bucket folder destination to where the export will be sent.',
        ),
      ),
    ]),
  }),
  v.description('Details of the operation to be performed by the job.'),
)

export type AutoExportRevisionToS3RequestDetails = v.InferOutput<
  typeof AutoExportRevisionToS3RequestDetailsSchema
>

export const ActionSchema = v.pipe(
  v.partial(
    v.object({
      ExportRevisionToS3: v.intersect([
        AutoExportRevisionToS3RequestDetailsSchema,
        v.pipe(v.any(), v.description('Details for the export revision to Amazon S3 action.')),
      ]),
    }),
  ),
  v.description('What occurs after a certain event.'),
)

export type Action = v.InferOutput<typeof ActionSchema>

export const RevisionPublishedSchema = v.pipe(
  v.object({
    DataSetId: v.intersect([
      IdSchema,
      v.pipe(v.any(), v.description('The data set ID of the published revision.')),
    ]),
  }),
  v.description('Information about the published revision.'),
)

export type RevisionPublished = v.InferOutput<typeof RevisionPublishedSchema>

export const EventSchema = v.pipe(
  v.partial(
    v.object({
      RevisionPublished: v.intersect([
        RevisionPublishedSchema,
        v.pipe(v.any(), v.description('What occurs to start the revision publish action.')),
      ]),
    }),
  ),
  v.description('What occurs to start an action.'),
)

export type Event = v.InferOutput<typeof EventSchema>

export const CreateEventActionResponseSchema = v.partial(
  v.object({
    Action: v.intersect([
      ActionSchema,
      v.pipe(v.any(), v.description('What occurs after a certain event.')),
    ]),
    Arn: v.intersect([ArnSchema, v.pipe(v.any(), v.description('The ARN for the event action.'))]),
    CreatedAt: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description('The date and time that the event action was created, in ISO 8601 format.'),
      ),
    ]),
    Event: v.intersect([
      EventSchema,
      v.pipe(v.any(), v.description('What occurs to start an action.')),
    ]),
    Id: v.intersect([
      IdSchema,
      v.pipe(v.any(), v.description('The unique identifier for the event action.')),
    ]),
    UpdatedAt: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          'The date and time that the event action was last updated, in ISO 8601 format.',
        ),
      ),
    ]),
  }),
)

export type CreateEventActionResponse = v.InferOutput<typeof CreateEventActionResponseSchema>

export const ExportAssetToSignedUrlResponseDetailsSchema = v.pipe(
  v.object({
    AssetId: v.intersect([
      IdSchema,
      v.pipe(
        v.any(),
        v.description('The unique identifier for the asset associated with this export job.'),
      ),
    ]),
    DataSetId: v.intersect([
      IdSchema,
      v.pipe(
        v.any(),
        v.description('The unique identifier for the data set associated with this export job.'),
      ),
    ]),
    RevisionId: v.intersect([
      IdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The unique identifier for the revision associated with this export response.',
        ),
      ),
    ]),
    SignedUrl: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The signed URL for the export request.')),
      ]),
    ),
    SignedUrlExpiresAt: v.optional(
      v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The date and time that the signed URL expires, in ISO 8601 format.'),
        ),
      ]),
    ),
  }),
  v.description('The details of the export to signed URL response.'),
)

export type ExportAssetToSignedUrlResponseDetails = v.InferOutput<
  typeof ExportAssetToSignedUrlResponseDetailsSchema
>

export const AssetDestinationEntrySchema = v.pipe(
  v.object({
    AssetId: v.intersect([
      IdSchema,
      v.pipe(v.any(), v.description('The unique identifier for the asset.')),
    ]),
    Bucket: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon S3 bucket that is the destination for the asset.')),
    ]),
    Key: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the object in Amazon S3 for the asset.')),
      ]),
    ),
  }),
  v.description('The destination for the asset.'),
)

export type AssetDestinationEntry = v.InferOutput<typeof AssetDestinationEntrySchema>

export const ListOfAssetDestinationEntrySchema = v.array(AssetDestinationEntrySchema)

export type ListOfAssetDestinationEntry = v.InferOutput<typeof ListOfAssetDestinationEntrySchema>

export const ExportAssetsToS3ResponseDetailsSchema = v.pipe(
  v.object({
    AssetDestinations: v.intersect([
      ListOfAssetDestinationEntrySchema,
      v.pipe(v.any(), v.description('The destination in Amazon S3 where the asset is exported.')),
    ]),
    DataSetId: v.intersect([
      IdSchema,
      v.pipe(
        v.any(),
        v.description('The unique identifier for the data set associated with this export job.'),
      ),
    ]),
    Encryption: v.optional(
      v.intersect([
        ExportServerSideEncryptionSchema,
        v.pipe(v.any(), v.description('Encryption configuration of the export job.')),
      ]),
    ),
    RevisionId: v.intersect([
      IdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The unique identifier for the revision associated with this export response.',
        ),
      ),
    ]),
  }),
  v.description('Details about the export to Amazon S3 response.'),
)

export type ExportAssetsToS3ResponseDetails = v.InferOutput<
  typeof ExportAssetsToS3ResponseDetailsSchema
>

export const RevisionDestinationEntrySchema = v.pipe(
  v.object({
    Bucket: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon S3 bucket that is the destination for the assets in the revision.',
        ),
      ),
    ]),
    KeyPattern: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A string representing the pattern for generated names of the individual assets in the revision. For more information about key patterns, see <a href="https://docs.aws.amazon.com/data-exchange/latest/userguide/jobs.html#revision-export-keypatterns">Key patterns when exporting revisions</a>.',
          ),
        ),
      ]),
    ),
    RevisionId: v.intersect([
      IdSchema,
      v.pipe(v.any(), v.description('The unique identifier for the revision.')),
    ]),
  }),
  v.description('The destination where the assets in the revision will be exported.'),
)

export type RevisionDestinationEntry = v.InferOutput<typeof RevisionDestinationEntrySchema>

export const ListOfRevisionDestinationEntrySchema = v.array(RevisionDestinationEntrySchema)

export type ListOfRevisionDestinationEntry = v.InferOutput<
  typeof ListOfRevisionDestinationEntrySchema
>

export const ExportRevisionsToS3ResponseDetailsSchema = v.pipe(
  v.object({
    DataSetId: v.intersect([
      IdSchema,
      v.pipe(
        v.any(),
        v.description('The unique identifier for the data set associated with this export job.'),
      ),
    ]),
    Encryption: v.optional(
      v.intersect([
        ExportServerSideEncryptionSchema,
        v.pipe(v.any(), v.description('Encryption configuration of the export job.')),
      ]),
    ),
    RevisionDestinations: v.intersect([
      ListOfRevisionDestinationEntrySchema,
      v.pipe(
        v.any(),
        v.description('The destination in Amazon S3 where the revision is exported.'),
      ),
    ]),
    EventActionArn: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the event action.')),
      ]),
    ),
  }),
  v.description('Details about the export revisions to Amazon S3 response.'),
)

export type ExportRevisionsToS3ResponseDetails = v.InferOutput<
  typeof ExportRevisionsToS3ResponseDetailsSchema
>

export const AssetNameSchema = v.string()

export type AssetName = v.InferOutput<typeof AssetNameSchema>

export const StringMin24Max24PatternAZaZ094AZaZ092AZaZ093Schema = v.pipe(
  v.string(),
  v.regex(/(?:[A-Za-z0-9+\/]{4})*(?:[A-Za-z0-9+\/]{2}==|[A-Za-z0-9+\/]{3}=)?/),
  v.codePoints(24),
)

export type StringMin24Max24PatternAZaZ094AZaZ092AZaZ093 = v.InferOutput<
  typeof StringMin24Max24PatternAZaZ094AZaZ092AZaZ093Schema
>

export const ImportAssetFromSignedUrlResponseDetailsSchema = v.pipe(
  v.object({
    AssetName: v.intersect([
      AssetNameSchema,
      v.pipe(v.any(), v.description('The name for the asset associated with this import job.')),
    ]),
    DataSetId: v.intersect([
      IdSchema,
      v.pipe(
        v.any(),
        v.description('The unique identifier for the data set associated with this import job.'),
      ),
    ]),
    Md5Hash: v.optional(
      v.intersect([
        StringMin24Max24PatternAZaZ094AZaZ092AZaZ093Schema,
        v.pipe(
          v.any(),
          v.description(
            'The Base64-encoded Md5 hash for the asset, used to ensure the integrity of the file at that location.',
          ),
        ),
      ]),
    ),
    RevisionId: v.intersect([
      IdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The unique identifier for the revision associated with this import response.',
        ),
      ),
    ]),
    SignedUrl: v.optional(
      v.intersect([StringSchema, v.pipe(v.any(), v.description('The signed URL.'))]),
    ),
    SignedUrlExpiresAt: v.optional(
      v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The time and date at which the signed URL expires, in ISO 8601 format.'),
        ),
      ]),
    ),
  }),
  v.description(
    'The details in the response for an import request, including the signed URL and other information.',
  ),
)

export type ImportAssetFromSignedUrlResponseDetails = v.InferOutput<
  typeof ImportAssetFromSignedUrlResponseDetailsSchema
>

export const AssetSourceEntrySchema = v.pipe(
  v.object({
    Bucket: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description("The Amazon S3 bucket that's part of the source of the asset."),
      ),
    ]),
    Key: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the object in Amazon S3 for the asset.')),
    ]),
  }),
  v.description('The source of the assets.'),
)

export type AssetSourceEntry = v.InferOutput<typeof AssetSourceEntrySchema>

export const ListOfAssetSourceEntrySchema = v.array(AssetSourceEntrySchema)

export type ListOfAssetSourceEntry = v.InferOutput<typeof ListOfAssetSourceEntrySchema>

export const ImportAssetsFromS3ResponseDetailsSchema = v.pipe(
  v.object({
    AssetSources: v.intersect([
      ListOfAssetSourceEntrySchema,
      v.pipe(v.any(), v.description('Is a list of Amazon S3 bucket and object key pairs.')),
    ]),
    DataSetId: v.intersect([
      IdSchema,
      v.pipe(
        v.any(),
        v.description('The unique identifier for the data set associated with this import job.'),
      ),
    ]),
    RevisionId: v.intersect([
      IdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The unique identifier for the revision associated with this import response.',
        ),
      ),
    ]),
  }),
  v.description('Details from an import from Amazon S3 response.'),
)

export type ImportAssetsFromS3ResponseDetails = v.InferOutput<
  typeof ImportAssetsFromS3ResponseDetailsSchema
>

export const RedshiftDataShareAssetSourceEntrySchema = v.pipe(
  v.object({
    DataShareArn: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the datashare asset.')),
    ]),
  }),
  v.description('The source of the Amazon Redshift datashare asset.'),
)

export type RedshiftDataShareAssetSourceEntry = v.InferOutput<
  typeof RedshiftDataShareAssetSourceEntrySchema
>

export const ListOfRedshiftDataShareAssetSourceEntrySchema = v.array(
  RedshiftDataShareAssetSourceEntrySchema,
)

export type ListOfRedshiftDataShareAssetSourceEntry = v.InferOutput<
  typeof ListOfRedshiftDataShareAssetSourceEntrySchema
>

export const ImportAssetsFromRedshiftDataSharesResponseDetailsSchema = v.pipe(
  v.object({
    AssetSources: v.intersect([
      ListOfRedshiftDataShareAssetSourceEntrySchema,
      v.pipe(v.any(), v.description('A list of Amazon Redshift datashare asset sources.')),
    ]),
    DataSetId: v.intersect([
      IdSchema,
      v.pipe(
        v.any(),
        v.description('The unique identifier for the data set associated with this import job.'),
      ),
    ]),
    RevisionId: v.intersect([
      IdSchema,
      v.pipe(
        v.any(),
        v.description('The unique identifier for the revision associated with this import job.'),
      ),
    ]),
  }),
  v.description('Details from an import from Amazon Redshift datashare response.'),
)

export type ImportAssetsFromRedshiftDataSharesResponseDetails = v.InferOutput<
  typeof ImportAssetsFromRedshiftDataSharesResponseDetailsSchema
>

export const ApiDescriptionSchema = v.string()

export type ApiDescription = v.InferOutput<typeof ApiDescriptionSchema>

export const ProtocolTypeSchema = v.literal('REST')

export type ProtocolType = v.InferOutput<typeof ProtocolTypeSchema>

export const ImportAssetFromApiGatewayApiResponseDetailsSchema = v.pipe(
  v.object({
    ApiDescription: v.optional(
      v.intersect([ApiDescriptionSchema, v.pipe(v.any(), v.description('The API description.'))]),
    ),
    ApiId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The API ID.'))]),
    ApiKey: v.optional(v.intersect([StringSchema, v.pipe(v.any(), v.description('The API key.'))])),
    ApiName: v.intersect([StringSchema, v.pipe(v.any(), v.description('The API name.'))]),
    ApiSpecificationMd5Hash: v.intersect([
      StringMin24Max24PatternAZaZ094AZaZ092AZaZ093Schema,
      v.pipe(
        v.any(),
        v.description(
          'The Base64-encoded Md5 hash for the API asset, used to ensure the integrity of the API at that location.',
        ),
      ),
    ]),
    ApiSpecificationUploadUrl: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The upload URL of the API specification.')),
    ]),
    ApiSpecificationUploadUrlExpiresAt: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description('The date and time that the upload URL expires, in ISO 8601 format.'),
      ),
    ]),
    DataSetId: v.intersect([IdSchema, v.pipe(v.any(), v.description('The data set ID.'))]),
    ProtocolType: v.intersect([
      ProtocolTypeSchema,
      v.pipe(v.any(), v.description('The protocol type.')),
    ]),
    RevisionId: v.intersect([IdSchema, v.pipe(v.any(), v.description('The revision ID.'))]),
    Stage: v.intersect([StringSchema, v.pipe(v.any(), v.description('The API stage.'))]),
  }),
  v.description('The response details.'),
)

export type ImportAssetFromApiGatewayApiResponseDetails = v.InferOutput<
  typeof ImportAssetFromApiGatewayApiResponseDetailsSchema
>

export const ListOfStringSchema = v.array(StringSchema)

export type ListOfString = v.InferOutput<typeof ListOfStringSchema>

export const KmsKeyArnSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048))

export type KmsKeyArn = v.InferOutput<typeof KmsKeyArnSchema>

export const KmsKeyToGrantSchema = v.pipe(
  v.object({
    KmsKeyArn: v.intersect([
      KmsKeyArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The AWS KMS CMK (Key Management System Customer Managed Key) used to encrypt S3 objects in the shared S3 Bucket. AWS Data exchange will create a KMS grant for each subscriber to allow them to access and decrypt their entitled data that is encrypted using this KMS key specified.',
        ),
      ),
    ]),
  }),
  v.description(
    'The Amazon Resource Name (ARN) of the AWS KMS key used to encrypt the shared S3 objects.',
  ),
)

export type KmsKeyToGrant = v.InferOutput<typeof KmsKeyToGrantSchema>

export const ListOfKmsKeysToGrantSchema = v.pipe(
  v.array(KmsKeyToGrantSchema),
  v.minLength(1),
  v.maxLength(10),
)

export type ListOfKmsKeysToGrant = v.InferOutput<typeof ListOfKmsKeysToGrantSchema>

export const S3DataAccessAssetSourceEntrySchema = v.pipe(
  v.object({
    Bucket: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon S3 bucket used for hosting shared data in the Amazon S3 data access.',
        ),
      ),
    ]),
    KeyPrefixes: v.optional(
      v.intersect([
        ListOfStringSchema,
        v.pipe(
          v.any(),
          v.description('Organizes Amazon S3 asset key prefixes stored in an Amazon S3 bucket.'),
        ),
      ]),
    ),
    Keys: v.optional(
      v.intersect([
        ListOfStringSchema,
        v.pipe(v.any(), v.description('The keys used to create the Amazon S3 data access.')),
      ]),
    ),
    KmsKeysToGrant: v.optional(
      v.intersect([
        ListOfKmsKeysToGrantSchema,
        v.pipe(
          v.any(),
          v.description(
            'List of AWS KMS CMKs (Key Management System Customer Managed Keys) and ARNs used to encrypt S3 objects being shared in this S3 Data Access asset.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Source details for an Amazon S3 data access asset.'),
)

export type S3DataAccessAssetSourceEntry = v.InferOutput<typeof S3DataAccessAssetSourceEntrySchema>

export const CreateS3DataAccessFromS3BucketResponseDetailsSchema = v.pipe(
  v.object({
    AssetSource: v.intersect([
      S3DataAccessAssetSourceEntrySchema,
      v.pipe(v.any(), v.description('Details about the asset source from an Amazon S3 bucket.')),
    ]),
    DataSetId: v.intersect([
      IdSchema,
      v.pipe(v.any(), v.description('The unique identifier for this data set.')),
    ]),
    RevisionId: v.intersect([
      IdSchema,
      v.pipe(v.any(), v.description('The unique identifier for the revision.')),
    ]),
  }),
  v.description(
    'Details about the response of the operation to create an S3 data access from an S3 bucket.',
  ),
)

export type CreateS3DataAccessFromS3BucketResponseDetails = v.InferOutput<
  typeof CreateS3DataAccessFromS3BucketResponseDetailsSchema
>

export const AwsAccountIdSchema = v.pipe(
  v.string(),
  v.regex(/.*\/^[\d]{12}$\/.*/),
  v.codePoints(12),
)

export type AwsAccountId = v.InferOutput<typeof AwsAccountIdSchema>

export const String2Schema = v.string()

export type String2 = v.InferOutput<typeof String2Schema>

export const ListOfLFTagValuesSchema = v.array(String2Schema)

export type ListOfLFTagValues = v.InferOutput<typeof ListOfLFTagValuesSchema>

export const LFTagSchema = v.pipe(
  v.object({
    TagKey: v.intersect([
      String2Schema,
      v.pipe(v.any(), v.description('The key name for the LF-tag.')),
    ]),
    TagValues: v.intersect([
      ListOfLFTagValuesSchema,
      v.pipe(v.any(), v.description('A list of LF-tag values.')),
    ]),
  }),
  v.description('A structure that allows an LF-admin to grant permissions on certain conditions.'),
)

export type LFTag = v.InferOutput<typeof LFTagSchema>

export const ListOfLFTagsSchema = v.array(LFTagSchema)

export type ListOfLFTags = v.InferOutput<typeof ListOfLFTagsSchema>

export const DatabaseLFTagPolicyPermissionSchema = v.literal('DESCRIBE')

export type DatabaseLFTagPolicyPermission = v.InferOutput<
  typeof DatabaseLFTagPolicyPermissionSchema
>

export const ListOfDatabaseLFTagPolicyPermissionsSchema = v.array(
  DatabaseLFTagPolicyPermissionSchema,
)

export type ListOfDatabaseLFTagPolicyPermissions = v.InferOutput<
  typeof ListOfDatabaseLFTagPolicyPermissionsSchema
>

export const DatabaseLFTagPolicyAndPermissionsSchema = v.pipe(
  v.object({
    Expression: v.intersect([
      ListOfLFTagsSchema,
      v.pipe(
        v.any(),
        v.description('A list of LF-tag conditions that apply to database resources.'),
      ),
    ]),
    Permissions: v.intersect([
      ListOfDatabaseLFTagPolicyPermissionsSchema,
      v.pipe(
        v.any(),
        v.description('The permissions granted to subscribers on database resources.'),
      ),
    ]),
  }),
  v.description('The LF-tag policy and permissions for database resources.'),
)

export type DatabaseLFTagPolicyAndPermissions = v.InferOutput<
  typeof DatabaseLFTagPolicyAndPermissionsSchema
>

export const TableTagPolicyLFPermissionSchema = v.picklist(['DESCRIBE', 'SELECT'])

export type TableTagPolicyLFPermission = v.InferOutput<typeof TableTagPolicyLFPermissionSchema>

export const ListOfTableTagPolicyLFPermissionsSchema = v.array(TableTagPolicyLFPermissionSchema)

export type ListOfTableTagPolicyLFPermissions = v.InferOutput<
  typeof ListOfTableTagPolicyLFPermissionsSchema
>

export const TableLFTagPolicyAndPermissionsSchema = v.pipe(
  v.object({
    Expression: v.intersect([
      ListOfLFTagsSchema,
      v.pipe(v.any(), v.description('A list of LF-tag conditions that apply to table resources.')),
    ]),
    Permissions: v.intersect([
      ListOfTableTagPolicyLFPermissionsSchema,
      v.pipe(v.any(), v.description('The permissions granted to subscribers on table resources.')),
    ]),
  }),
  v.description('The LF-tag policy and permissions that apply to table resources.'),
)

export type TableLFTagPolicyAndPermissions = v.InferOutput<
  typeof TableLFTagPolicyAndPermissionsSchema
>

export const RoleArnSchema = v.pipe(v.string(), v.regex(/arn:aws:iam::(\d{12}):role\/.+/))

export type RoleArn = v.InferOutput<typeof RoleArnSchema>

export const ImportAssetsFromLakeFormationTagPolicyResponseDetailsSchema = v.pipe(
  v.object({
    CatalogId: v.intersect([
      AwsAccountIdSchema,
      v.pipe(v.any(), v.description('The identifier for the AWS Glue Data Catalog.')),
    ]),
    Database: v.optional(
      v.intersect([
        DatabaseLFTagPolicyAndPermissionsSchema,
        v.pipe(v.any(), v.description('A structure for the database object.')),
      ]),
    ),
    Table: v.optional(
      v.intersect([
        TableLFTagPolicyAndPermissionsSchema,
        v.pipe(v.any(), v.description('A structure for the table object.')),
      ]),
    ),
    RoleArn: v.intersect([
      RoleArnSchema,
      v.pipe(
        v.any(),
        v.description(
          "The IAM role's ARN that allows AWS Data Exchange to assume the role and grant and revoke permissions to AWS Lake Formation data permissions.",
        ),
      ),
    ]),
    DataSetId: v.intersect([
      IdSchema,
      v.pipe(
        v.any(),
        v.description('The unique identifier for the data set associated with this import job.'),
      ),
    ]),
    RevisionId: v.intersect([
      IdSchema,
      v.pipe(
        v.any(),
        v.description('The unique identifier for the revision associated with this import job.'),
      ),
    ]),
  }),
  v.description('Details from an import AWS Lake Formation tag policy job response.'),
)

export type ImportAssetsFromLakeFormationTagPolicyResponseDetails = v.InferOutput<
  typeof ImportAssetsFromLakeFormationTagPolicyResponseDetailsSchema
>

export const ResponseDetailsSchema = v.pipe(
  v.partial(
    v.object({
      ExportAssetToSignedUrl: v.intersect([
        ExportAssetToSignedUrlResponseDetailsSchema,
        v.pipe(v.any(), v.description('Details for the export to signed URL response.')),
      ]),
      ExportAssetsToS3: v.intersect([
        ExportAssetsToS3ResponseDetailsSchema,
        v.pipe(v.any(), v.description('Details for the export to Amazon S3 response.')),
      ]),
      ExportRevisionsToS3: v.intersect([
        ExportRevisionsToS3ResponseDetailsSchema,
        v.pipe(v.any(), v.description('Details for the export revisions to Amazon S3 response.')),
      ]),
      ImportAssetFromSignedUrl: v.intersect([
        ImportAssetFromSignedUrlResponseDetailsSchema,
        v.pipe(v.any(), v.description('Details for the import from signed URL response.')),
      ]),
      ImportAssetsFromS3: v.intersect([
        ImportAssetsFromS3ResponseDetailsSchema,
        v.pipe(v.any(), v.description('Details for the import from Amazon S3 response.')),
      ]),
      ImportAssetsFromRedshiftDataShares: v.intersect([
        ImportAssetsFromRedshiftDataSharesResponseDetailsSchema,
        v.pipe(
          v.any(),
          v.description('Details from an import from Amazon Redshift datashare response.'),
        ),
      ]),
      ImportAssetFromApiGatewayApi: v.intersect([
        ImportAssetFromApiGatewayApiResponseDetailsSchema,
        v.pipe(v.any(), v.description('The response details.')),
      ]),
      CreateS3DataAccessFromS3Bucket: v.intersect([
        CreateS3DataAccessFromS3BucketResponseDetailsSchema,
        v.pipe(
          v.any(),
          v.description('Response details from the CreateS3DataAccessFromS3Bucket job.'),
        ),
      ]),
      ImportAssetsFromLakeFormationTagPolicy: v.intersect([
        ImportAssetsFromLakeFormationTagPolicyResponseDetailsSchema,
        v.pipe(
          v.any(),
          v.description('Response details from the ImportAssetsFromLakeFormationTagPolicy job.'),
        ),
      ]),
    }),
  ),
  v.description('Details for the response.'),
)

export type ResponseDetails = v.InferOutput<typeof ResponseDetailsSchema>

export const CodeSchema = v.picklist([
  'ACCESS_DENIED_EXCEPTION',
  'INTERNAL_SERVER_EXCEPTION',
  'MALWARE_DETECTED',
  'RESOURCE_NOT_FOUND_EXCEPTION',
  'SERVICE_QUOTA_EXCEEDED_EXCEPTION',
  'VALIDATION_EXCEPTION',
  'MALWARE_SCAN_ENCRYPTED_FILE',
])

export type Code = v.InferOutput<typeof CodeSchema>

export const ImportAssetFromSignedUrlJobErrorDetailsSchema = v.pipe(
  v.object({
    AssetName: v.intersect([
      AssetNameSchema,
      v.pipe(v.any(), v.description('Details about the job error.')),
    ]),
  }),
  v.description('Details about the job error.'),
)

export type ImportAssetFromSignedUrlJobErrorDetails = v.InferOutput<
  typeof ImportAssetFromSignedUrlJobErrorDetailsSchema
>

export const DetailsSchema = v.pipe(
  v.partial(
    v.object({
      ImportAssetFromSignedUrlJobErrorDetails: v.intersect([
        ImportAssetFromSignedUrlJobErrorDetailsSchema,
        v.pipe(v.any(), v.description('Information about the job error.')),
      ]),
      ImportAssetsFromS3JobErrorDetails: v.intersect([
        ListOfAssetSourceEntrySchema,
        v.pipe(v.any(), v.description('Details about the job error.')),
      ]),
    }),
  ),
  v.description('Information about the job error.'),
)

export type Details = v.InferOutput<typeof DetailsSchema>

export const JobErrorLimitNameSchema = v.picklist([
  'Assets per revision',
  'Asset size in GB',
  'Amazon Redshift datashare assets per revision',
  'AWS Lake Formation data permission assets per revision',
  'Amazon S3 data access assets per revision',
])

export type JobErrorLimitName = v.InferOutput<typeof JobErrorLimitNameSchema>

export const DoubleSchema = v.number()

export type Double = v.InferOutput<typeof DoubleSchema>

export const JobErrorResourceTypesSchema = v.picklist(['REVISION', 'ASSET', 'DATA_SET'])

export type JobErrorResourceTypes = v.InferOutput<typeof JobErrorResourceTypesSchema>

export const JobErrorSchema = v.pipe(
  v.object({
    Code: v.intersect([CodeSchema, v.pipe(v.any(), v.description('The code for the job error.'))]),
    Details: v.optional(
      v.intersect([
        DetailsSchema,
        v.pipe(v.any(), v.description('The details about the job error.')),
      ]),
    ),
    LimitName: v.optional(
      v.intersect([
        JobErrorLimitNameSchema,
        v.pipe(v.any(), v.description('The name of the limit that was reached.')),
      ]),
    ),
    LimitValue: v.optional(
      v.intersect([
        DoubleSchema,
        v.pipe(v.any(), v.description('The value of the exceeded limit.')),
      ]),
    ),
    Message: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The message related to the job error.')),
    ]),
    ResourceId: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The unique identifier for the resource related to the error.'),
        ),
      ]),
    ),
    ResourceType: v.optional(
      v.intersect([
        JobErrorResourceTypesSchema,
        v.pipe(v.any(), v.description('The type of resource related to the error.')),
      ]),
    ),
  }),
  v.description('An error that occurred with the job request.'),
)

export type JobError = v.InferOutput<typeof JobErrorSchema>

export const ListOfJobErrorSchema = v.array(JobErrorSchema)

export type ListOfJobError = v.InferOutput<typeof ListOfJobErrorSchema>

export const StateSchema = v.picklist([
  'WAITING',
  'IN_PROGRESS',
  'ERROR',
  'COMPLETED',
  'CANCELLED',
  'TIMED_OUT',
])

export type State = v.InferOutput<typeof StateSchema>

export const TypeSchema = v.picklist([
  'IMPORT_ASSETS_FROM_S3',
  'IMPORT_ASSET_FROM_SIGNED_URL',
  'EXPORT_ASSETS_TO_S3',
  'EXPORT_ASSET_TO_SIGNED_URL',
  'EXPORT_REVISIONS_TO_S3',
  'IMPORT_ASSETS_FROM_REDSHIFT_DATA_SHARES',
  'IMPORT_ASSET_FROM_API_GATEWAY_API',
  'CREATE_S3_DATA_ACCESS_FROM_S3_BUCKET',
  'IMPORT_ASSETS_FROM_LAKE_FORMATION_TAG_POLICY',
])

export type Type = v.InferOutput<typeof TypeSchema>

export const CreateJobResponseSchema = v.partial(
  v.object({
    Arn: v.intersect([ArnSchema, v.pipe(v.any(), v.description('The ARN for the job.'))]),
    CreatedAt: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description('The date and time that the job was created, in ISO 8601 format.'),
      ),
    ]),
    Details: v.intersect([
      ResponseDetailsSchema,
      v.pipe(v.any(), v.description('Details about the job.')),
    ]),
    Errors: v.intersect([
      ListOfJobErrorSchema,
      v.pipe(v.any(), v.description('The errors associated with jobs.')),
    ]),
    Id: v.intersect([
      IdSchema,
      v.pipe(v.any(), v.description('The unique identifier for the job.')),
    ]),
    State: v.intersect([StateSchema, v.pipe(v.any(), v.description('The state of the job.'))]),
    Type: v.intersect([TypeSchema, v.pipe(v.any(), v.description('The job type.'))]),
    UpdatedAt: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description('The date and time that the job was last updated, in ISO 8601 format.'),
      ),
    ]),
  }),
)

export type CreateJobResponse = v.InferOutput<typeof CreateJobResponseSchema>

export const ExportAssetToSignedUrlRequestDetailsSchema = v.pipe(
  v.object({
    AssetId: v.intersect([
      IdSchema,
      v.pipe(
        v.any(),
        v.description('The unique identifier for the asset that is exported to a signed URL.'),
      ),
    ]),
    DataSetId: v.intersect([
      IdSchema,
      v.pipe(
        v.any(),
        v.description('The unique identifier for the data set associated with this export job.'),
      ),
    ]),
    RevisionId: v.intersect([
      IdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The unique identifier for the revision associated with this export request.',
        ),
      ),
    ]),
  }),
  v.description('Details of the operation to be performed by the job.'),
)

export type ExportAssetToSignedUrlRequestDetails = v.InferOutput<
  typeof ExportAssetToSignedUrlRequestDetailsSchema
>

export const ExportAssetsToS3RequestDetailsSchema = v.pipe(
  v.object({
    AssetDestinations: v.intersect([
      ListOfAssetDestinationEntrySchema,
      v.pipe(v.any(), v.description('The destination for the asset.')),
    ]),
    DataSetId: v.intersect([
      IdSchema,
      v.pipe(
        v.any(),
        v.description('The unique identifier for the data set associated with this export job.'),
      ),
    ]),
    Encryption: v.optional(
      v.intersect([
        ExportServerSideEncryptionSchema,
        v.pipe(v.any(), v.description('Encryption configuration for the export job.')),
      ]),
    ),
    RevisionId: v.intersect([
      IdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The unique identifier for the revision associated with this export request.',
        ),
      ),
    ]),
  }),
  v.description('Details of the operation to be performed by the job.'),
)

export type ExportAssetsToS3RequestDetails = v.InferOutput<
  typeof ExportAssetsToS3RequestDetailsSchema
>

export const ExportRevisionsToS3RequestDetailsSchema = v.pipe(
  v.object({
    DataSetId: v.intersect([
      IdSchema,
      v.pipe(
        v.any(),
        v.description('The unique identifier for the data set associated with this export job.'),
      ),
    ]),
    Encryption: v.optional(
      v.intersect([
        ExportServerSideEncryptionSchema,
        v.pipe(v.any(), v.description('Encryption configuration for the export job.')),
      ]),
    ),
    RevisionDestinations: v.intersect([
      ListOfRevisionDestinationEntrySchema,
      v.pipe(v.any(), v.description('The destination for the revision.')),
    ]),
  }),
  v.description('Details of the operation to be performed by the job.'),
)

export type ExportRevisionsToS3RequestDetails = v.InferOutput<
  typeof ExportRevisionsToS3RequestDetailsSchema
>

export const ImportAssetFromSignedUrlRequestDetailsSchema = v.pipe(
  v.object({
    AssetName: v.intersect([
      AssetNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the asset. When importing from Amazon S3, the Amazon S3 object key is used as the asset name.',
        ),
      ),
    ]),
    DataSetId: v.intersect([
      IdSchema,
      v.pipe(
        v.any(),
        v.description('The unique identifier for the data set associated with this import job.'),
      ),
    ]),
    Md5Hash: v.intersect([
      StringMin24Max24PatternAZaZ094AZaZ092AZaZ093Schema,
      v.pipe(
        v.any(),
        v.description(
          'The Base64-encoded Md5 hash for the asset, used to ensure the integrity of the file at that location.',
        ),
      ),
    ]),
    RevisionId: v.intersect([
      IdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The unique identifier for the revision associated with this import request.',
        ),
      ),
    ]),
  }),
  v.description('Details of the operation to be performed by the job.'),
)

export type ImportAssetFromSignedUrlRequestDetails = v.InferOutput<
  typeof ImportAssetFromSignedUrlRequestDetailsSchema
>

export const ImportAssetsFromS3RequestDetailsSchema = v.pipe(
  v.object({
    AssetSources: v.intersect([
      ListOfAssetSourceEntrySchema,
      v.pipe(v.any(), v.description('Is a list of Amazon S3 bucket and object key pairs.')),
    ]),
    DataSetId: v.intersect([
      IdSchema,
      v.pipe(
        v.any(),
        v.description('The unique identifier for the data set associated with this import job.'),
      ),
    ]),
    RevisionId: v.intersect([
      IdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The unique identifier for the revision associated with this import request.',
        ),
      ),
    ]),
  }),
  v.description('Details of the operation to be performed by the job.'),
)

export type ImportAssetsFromS3RequestDetails = v.InferOutput<
  typeof ImportAssetsFromS3RequestDetailsSchema
>

export const ImportAssetsFromRedshiftDataSharesRequestDetailsSchema = v.pipe(
  v.object({
    AssetSources: v.intersect([
      ListOfRedshiftDataShareAssetSourceEntrySchema,
      v.pipe(v.any(), v.description('A list of Amazon Redshift datashare assets.')),
    ]),
    DataSetId: v.intersect([
      IdSchema,
      v.pipe(
        v.any(),
        v.description('The unique identifier for the data set associated with this import job.'),
      ),
    ]),
    RevisionId: v.intersect([
      IdSchema,
      v.pipe(
        v.any(),
        v.description('The unique identifier for the revision associated with this import job.'),
      ),
    ]),
  }),
  v.description('Details from an import from Amazon Redshift datashare request.'),
)

export type ImportAssetsFromRedshiftDataSharesRequestDetails = v.InferOutput<
  typeof ImportAssetsFromRedshiftDataSharesRequestDetailsSchema
>

export const ImportAssetFromApiGatewayApiRequestDetailsSchema = v.pipe(
  v.object({
    ApiDescription: v.optional(
      v.intersect([
        ApiDescriptionSchema,
        v.pipe(v.any(), v.description('The API description. Markdown supported.')),
      ]),
    ),
    ApiId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The API Gateway API ID.'))]),
    ApiKey: v.optional(
      v.intersect([StringSchema, v.pipe(v.any(), v.description('The API Gateway API key.'))]),
    ),
    ApiName: v.intersect([StringSchema, v.pipe(v.any(), v.description('The API name.'))]),
    ApiSpecificationMd5Hash: v.intersect([
      StringMin24Max24PatternAZaZ094AZaZ092AZaZ093Schema,
      v.pipe(
        v.any(),
        v.description(
          'The Base64-encoded MD5 hash of the OpenAPI 3.0 JSON API specification file. It is used to ensure the integrity of the file.',
        ),
      ),
    ]),
    DataSetId: v.intersect([IdSchema, v.pipe(v.any(), v.description('The data set ID.'))]),
    ProtocolType: v.intersect([
      ProtocolTypeSchema,
      v.pipe(v.any(), v.description('The protocol type.')),
    ]),
    RevisionId: v.intersect([IdSchema, v.pipe(v.any(), v.description('The revision ID.'))]),
    Stage: v.intersect([StringSchema, v.pipe(v.any(), v.description('The API stage.'))]),
  }),
  v.description('The request details.'),
)

export type ImportAssetFromApiGatewayApiRequestDetails = v.InferOutput<
  typeof ImportAssetFromApiGatewayApiRequestDetailsSchema
>

export const CreateS3DataAccessFromS3BucketRequestDetailsSchema = v.pipe(
  v.object({
    AssetSource: v.intersect([
      S3DataAccessAssetSourceEntrySchema,
      v.pipe(v.any(), v.description('Details about the S3 data access source asset.')),
    ]),
    DataSetId: v.intersect([
      IdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The unique identifier for the data set associated with the creation of this Amazon S3 data access.',
        ),
      ),
    ]),
    RevisionId: v.intersect([
      IdSchema,
      v.pipe(v.any(), v.description('The unique identifier for a revision.')),
    ]),
  }),
  v.description('Details of the operation to create an Amazon S3 data access from an S3 bucket.'),
)

export type CreateS3DataAccessFromS3BucketRequestDetails = v.InferOutput<
  typeof CreateS3DataAccessFromS3BucketRequestDetailsSchema
>

export const ImportAssetsFromLakeFormationTagPolicyRequestDetailsSchema = v.pipe(
  v.object({
    CatalogId: v.intersect([
      AwsAccountIdSchema,
      v.pipe(v.any(), v.description('The identifier for the AWS Glue Data Catalog.')),
    ]),
    Database: v.optional(
      v.intersect([
        DatabaseLFTagPolicyAndPermissionsSchema,
        v.pipe(v.any(), v.description('A structure for the database object.')),
      ]),
    ),
    Table: v.optional(
      v.intersect([
        TableLFTagPolicyAndPermissionsSchema,
        v.pipe(v.any(), v.description('A structure for the table object.')),
      ]),
    ),
    RoleArn: v.intersect([
      RoleArnSchema,
      v.pipe(
        v.any(),
        v.description(
          "The IAM role's ARN that allows AWS Data Exchange to assume the role and grant and revoke permissions of subscribers to AWS Lake Formation data permissions.",
        ),
      ),
    ]),
    DataSetId: v.intersect([
      IdSchema,
      v.pipe(
        v.any(),
        v.description('The unique identifier for the data set associated with this import job.'),
      ),
    ]),
    RevisionId: v.intersect([
      IdSchema,
      v.pipe(
        v.any(),
        v.description('The unique identifier for the revision associated with this import job.'),
      ),
    ]),
  }),
  v.description('Details about the assets imported from an AWS Lake Formation tag policy request.'),
)

export type ImportAssetsFromLakeFormationTagPolicyRequestDetails = v.InferOutput<
  typeof ImportAssetsFromLakeFormationTagPolicyRequestDetailsSchema
>

export const StringMin0Max16384Schema = v.pipe(
  v.string(),
  v.minCodePoints(0),
  v.maxCodePoints(16384),
)

export type StringMin0Max16384 = v.InferOutput<typeof StringMin0Max16384Schema>

export const BooleanSchema = v.boolean()

export type Boolean = v.InferOutput<typeof BooleanSchema>

export const StringMin10Max512Schema = v.pipe(v.string(), v.minCodePoints(10), v.maxCodePoints(512))

export type StringMin10Max512 = v.InferOutput<typeof StringMin10Max512Schema>

export const CreateRevisionResponseSchema = v.partial(
  v.object({
    Arn: v.intersect([ArnSchema, v.pipe(v.any(), v.description('The ARN for the revision.'))]),
    Comment: v.intersect([
      StringMin0Max16384Schema,
      v.pipe(v.any(), v.description('An optional comment about the revision.')),
    ]),
    CreatedAt: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description('The date and time that the revision was created, in ISO 8601 format.'),
      ),
    ]),
    DataSetId: v.intersect([
      IdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The unique identifier for the data set associated with the data set revision.',
        ),
      ),
    ]),
    Finalized: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          "To publish a revision to a data set in a product, the revision must first be finalized. Finalizing a revision tells AWS Data Exchange that your changes to the assets in the revision are complete. After it's in this read-only state, you can publish the revision to your products. Finalized revisions can be published through the AWS Data Exchange console or the AWS Marketplace Catalog API, using the StartChangeSet AWS Marketplace Catalog API action. When using the API, revisions are uniquely identified by their ARN.",
        ),
      ),
    ]),
    Id: v.intersect([
      IdSchema,
      v.pipe(v.any(), v.description('The unique identifier for the revision.')),
    ]),
    SourceId: v.intersect([
      IdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The revision ID of the owned revision corresponding to the entitled revision being viewed. This parameter is returned when a revision owner is viewing the entitled copy of its owned revision.',
        ),
      ),
    ]),
    Tags: v.intersect([
      MapOfStringSchema,
      v.pipe(v.any(), v.description('The tags for the revision.')),
    ]),
    UpdatedAt: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description('The date and time that the revision was last updated, in ISO 8601 format.'),
      ),
    ]),
    RevocationComment: v.intersect([
      StringMin10Max512Schema,
      v.pipe(
        v.any(),
        v.description(
          'A required comment to inform subscribers of the reason their access to the revision was revoked.',
        ),
      ),
    ]),
    Revoked: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description("A status indicating that subscribers' access to the revision was revoked."),
      ),
    ]),
    RevokedAt: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description('The date and time that the revision was revoked, in ISO 8601 format.'),
      ),
    ]),
  }),
)

export type CreateRevisionResponse = v.InferOutput<typeof CreateRevisionResponseSchema>

export const DoubleMin0Schema = v.number()

export type DoubleMin0 = v.InferOutput<typeof DoubleMin0Schema>

export const S3SnapshotAssetSchema = v.pipe(
  v.object({
    Size: v.intersect([
      DoubleMin0Schema,
      v.pipe(v.any(), v.description('The size of the Amazon S3 object that is the object.')),
    ]),
  }),
  v.description('The Amazon S3 object that is the asset.'),
)

export type S3SnapshotAsset = v.InferOutput<typeof S3SnapshotAssetSchema>

export const RedshiftDataShareAssetSchema = v.pipe(
  v.object({
    Arn: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the datashare asset.')),
    ]),
  }),
  v.description('The Amazon Redshift datashare asset.'),
)

export type RedshiftDataShareAsset = v.InferOutput<typeof RedshiftDataShareAssetSchema>

export const ApiGatewayApiAssetSchema = v.pipe(
  v.partial(
    v.object({
      ApiDescription: v.intersect([
        ApiDescriptionSchema,
        v.pipe(v.any(), v.description('The API description of the API asset.')),
      ]),
      ApiEndpoint: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The API endpoint of the API asset.')),
      ]),
      ApiId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The unique identifier of the API asset.')),
      ]),
      ApiKey: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The API key of the API asset.')),
      ]),
      ApiName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The API name of the API asset.')),
      ]),
      ApiSpecificationDownloadUrl: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The download URL of the API specification of the API asset.'),
        ),
      ]),
      ApiSpecificationDownloadUrlExpiresAt: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The date and time that the upload URL expires, in ISO 8601 format.'),
        ),
      ]),
      ProtocolType: v.intersect([
        ProtocolTypeSchema,
        v.pipe(v.any(), v.description('The protocol type of the API asset.')),
      ]),
      Stage: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The stage of the API asset.')),
      ]),
    }),
  ),
  v.description('The API Gateway API that is the asset.'),
)

export type ApiGatewayApiAsset = v.InferOutput<typeof ApiGatewayApiAssetSchema>

export const S3DataAccessAssetSchema = v.pipe(
  v.object({
    Bucket: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon S3 bucket hosting data to be shared in the S3 data access.'),
      ),
    ]),
    KeyPrefixes: v.optional(
      v.intersect([
        ListOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon S3 bucket used for hosting shared data in the Amazon S3 data access.',
          ),
        ),
      ]),
    ),
    Keys: v.optional(
      v.intersect([
        ListOfStringSchema,
        v.pipe(v.any(), v.description('S3 keys made available using this asset.')),
      ]),
    ),
    S3AccessPointAlias: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The automatically-generated bucket-style alias for your Amazon S3 Access Point. Customers can access their entitled data using the S3 Access Point alias.',
          ),
        ),
      ]),
    ),
    S3AccessPointArn: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN for your Amazon S3 Access Point. Customers can also access their entitled data using the S3 Access Point ARN.',
          ),
        ),
      ]),
    ),
    KmsKeysToGrant: v.optional(
      v.intersect([
        ListOfKmsKeysToGrantSchema,
        v.pipe(
          v.any(),
          v.description(
            ' List of AWS KMS CMKs (Key Management System Customer Managed Keys) and ARNs used to encrypt S3 objects being shared in this S3 Data Access asset. Providers must include all AWS KMS keys used to encrypt these shared S3 objects.',
          ),
        ),
      ]),
    ),
  }),
  v.description('The Amazon S3 data access that is the asset.'),
)

export type S3DataAccessAsset = v.InferOutput<typeof S3DataAccessAssetSchema>

export const LFResourceTypeSchema = v.picklist(['TABLE', 'DATABASE'])

export type LFResourceType = v.InferOutput<typeof LFResourceTypeSchema>

export const DatabaseLFTagPolicySchema = v.pipe(
  v.object({
    Expression: v.intersect([
      ListOfLFTagsSchema,
      v.pipe(
        v.any(),
        v.description('A list of LF-tag conditions that apply to database resources.'),
      ),
    ]),
  }),
  v.description('The LF-tag policy for database resources.'),
)

export type DatabaseLFTagPolicy = v.InferOutput<typeof DatabaseLFTagPolicySchema>

export const TableLFTagPolicySchema = v.pipe(
  v.object({
    Expression: v.intersect([
      ListOfLFTagsSchema,
      v.pipe(v.any(), v.description('A list of LF-tag conditions that apply to table resources.')),
    ]),
  }),
  v.description('The LF-tag policy for a table resource.'),
)

export type TableLFTagPolicy = v.InferOutput<typeof TableLFTagPolicySchema>

export const LFResourceDetailsSchema = v.pipe(
  v.partial(
    v.object({
      Database: v.intersect([
        DatabaseLFTagPolicySchema,
        v.pipe(
          v.any(),
          v.description(
            'Details about the database resource included in the AWS Lake Formation data permission.',
          ),
        ),
      ]),
      Table: v.intersect([
        TableLFTagPolicySchema,
        v.pipe(
          v.any(),
          v.description(
            'Details about the table resource included in the AWS Lake Formation data permission.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Details about the AWS Lake Formation resource (Table or Database) included in the AWS Lake Formation data permission.',
  ),
)

export type LFResourceDetails = v.InferOutput<typeof LFResourceDetailsSchema>

export const LFTagPolicyDetailsSchema = v.pipe(
  v.object({
    CatalogId: v.intersect([
      AwsAccountIdSchema,
      v.pipe(v.any(), v.description('The identifier for the AWS Glue Data Catalog.')),
    ]),
    ResourceType: v.intersect([
      LFResourceTypeSchema,
      v.pipe(v.any(), v.description('The resource type for which the LF-tag policy applies.')),
    ]),
    ResourceDetails: v.intersect([
      LFResourceDetailsSchema,
      v.pipe(
        v.any(),
        v.description('Details for the Lake Formation Resources included in the LF-tag policy.'),
      ),
    ]),
  }),
  v.description('Details about the LF-tag policy.'),
)

export type LFTagPolicyDetails = v.InferOutput<typeof LFTagPolicyDetailsSchema>

export const LakeFormationDataPermissionDetailsSchema = v.pipe(
  v.partial(
    v.object({
      LFTagPolicy: v.intersect([
        LFTagPolicyDetailsSchema,
        v.pipe(v.any(), v.description('Details about the LF-tag policy.')),
      ]),
    }),
  ),
  v.description('Details about the AWS Lake Formation data permission.'),
)

export type LakeFormationDataPermissionDetails = v.InferOutput<
  typeof LakeFormationDataPermissionDetailsSchema
>

export const LakeFormationDataPermissionTypeSchema = v.literal('LFTagPolicy')

export type LakeFormationDataPermissionType = v.InferOutput<
  typeof LakeFormationDataPermissionTypeSchema
>

export const LFPermissionSchema = v.picklist(['DESCRIBE', 'SELECT'])

export type LFPermission = v.InferOutput<typeof LFPermissionSchema>

export const ListOfLFPermissionsSchema = v.array(LFPermissionSchema)

export type ListOfLFPermissions = v.InferOutput<typeof ListOfLFPermissionsSchema>

export const LakeFormationDataPermissionAssetSchema = v.pipe(
  v.object({
    LakeFormationDataPermissionDetails: v.intersect([
      LakeFormationDataPermissionDetailsSchema,
      v.pipe(v.any(), v.description('Details about the AWS Lake Formation data permission.')),
    ]),
    LakeFormationDataPermissionType: v.intersect([
      LakeFormationDataPermissionTypeSchema,
      v.pipe(v.any(), v.description('The data permission type.')),
    ]),
    Permissions: v.intersect([
      ListOfLFPermissionsSchema,
      v.pipe(v.any(), v.description('The permissions granted to the subscribers on the resource.')),
    ]),
    RoleArn: v.optional(
      v.intersect([
        RoleArnSchema,
        v.pipe(
          v.any(),
          v.description(
            "The IAM role's ARN that allows AWS Data Exchange to assume the role and grant and revoke permissions to AWS Lake Formation data permissions.",
          ),
        ),
      ]),
    ),
  }),
  v.description('The AWS Lake Formation data permission asset.'),
)

export type LakeFormationDataPermissionAsset = v.InferOutput<
  typeof LakeFormationDataPermissionAssetSchema
>

export const AssetDetailsSchema = v.pipe(
  v.partial(
    v.object({
      S3SnapshotAsset: v.intersect([
        S3SnapshotAssetSchema,
        v.pipe(v.any(), v.description('The Amazon S3 object that is the asset.')),
      ]),
      RedshiftDataShareAsset: v.intersect([
        RedshiftDataShareAssetSchema,
        v.pipe(v.any(), v.description('The Amazon Redshift datashare that is the asset.')),
      ]),
      ApiGatewayApiAsset: v.intersect([
        ApiGatewayApiAssetSchema,
        v.pipe(v.any(), v.description('Information about the API Gateway API asset.')),
      ]),
      S3DataAccessAsset: v.intersect([
        S3DataAccessAssetSchema,
        v.pipe(v.any(), v.description('The Amazon S3 data access that is the asset.')),
      ]),
      LakeFormationDataPermissionAsset: v.intersect([
        LakeFormationDataPermissionAssetSchema,
        v.pipe(v.any(), v.description('The AWS Lake Formation data permission that is the asset.')),
      ]),
    }),
  ),
  v.description('Details about the asset.'),
)

export type AssetDetails = v.InferOutput<typeof AssetDetailsSchema>

export const GetAssetResponseSchema = v.partial(
  v.object({
    Arn: v.intersect([ArnSchema, v.pipe(v.any(), v.description('The ARN for the asset.'))]),
    AssetDetails: v.intersect([
      AssetDetailsSchema,
      v.pipe(v.any(), v.description('Details about the asset.')),
    ]),
    AssetType: v.intersect([
      AssetTypeSchema,
      v.pipe(v.any(), v.description('The type of asset that is added to a data set.')),
    ]),
    CreatedAt: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description('The date and time that the asset was created, in ISO 8601 format.'),
      ),
    ]),
    DataSetId: v.intersect([
      IdSchema,
      v.pipe(
        v.any(),
        v.description('The unique identifier for the data set associated with this asset.'),
      ),
    ]),
    Id: v.intersect([
      IdSchema,
      v.pipe(v.any(), v.description('The unique identifier for the asset.')),
    ]),
    Name: v.intersect([
      AssetNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the asset. When importing from Amazon S3, the Amazon S3 object key is used as the asset name. When exporting to Amazon S3, the asset name is used as default target Amazon S3 object key. When importing from Amazon API Gateway API, the API name is used as the asset name. When importing from Amazon Redshift, the datashare name is used as the asset name. When importing from AWS Lake Formation, the static values of "Database(s) included in the LF-tag policy" or "Table(s) included in the LF-tag policy" are used as the asset name.',
        ),
      ),
    ]),
    RevisionId: v.intersect([
      IdSchema,
      v.pipe(
        v.any(),
        v.description('The unique identifier for the revision associated with this asset.'),
      ),
    ]),
    SourceId: v.intersect([
      IdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The asset ID of the owned asset corresponding to the entitled asset being viewed. This parameter is returned when an asset owner is viewing the entitled copy of its owned asset.',
        ),
      ),
    ]),
    UpdatedAt: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description('The date and time that the asset was last updated, in ISO 8601 format.'),
      ),
    ]),
  }),
)

export type GetAssetResponse = v.InferOutput<typeof GetAssetResponseSchema>

export const GetDataSetResponseSchema = v.partial(
  v.object({
    Arn: v.intersect([ArnSchema, v.pipe(v.any(), v.description('The ARN for the data set.'))]),
    AssetType: v.intersect([
      AssetTypeSchema,
      v.pipe(v.any(), v.description('The type of asset that is added to a data set.')),
    ]),
    CreatedAt: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description('The date and time that the data set was created, in ISO 8601 format.'),
      ),
    ]),
    Description: v.intersect([
      DescriptionSchema,
      v.pipe(v.any(), v.description('The description for the data set.')),
    ]),
    Id: v.intersect([
      IdSchema,
      v.pipe(v.any(), v.description('The unique identifier for the data set.')),
    ]),
    Name: v.intersect([NameSchema, v.pipe(v.any(), v.description('The name of the data set.'))]),
    Origin: v.intersect([
      OriginSchema,
      v.pipe(
        v.any(),
        v.description(
          'A property that defines the data set as OWNED by the account (for providers) or ENTITLED to the account (for subscribers).',
        ),
      ),
    ]),
    OriginDetails: v.intersect([
      OriginDetailsSchema,
      v.pipe(
        v.any(),
        v.description(
          'If the origin of this data set is ENTITLED, includes the details for the product on AWS Marketplace.',
        ),
      ),
    ]),
    SourceId: v.intersect([
      IdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The data set ID of the owned data set corresponding to the entitled data set being viewed. This parameter is returned when a data set owner is viewing the entitled copy of its owned data set.',
        ),
      ),
    ]),
    Tags: v.intersect([
      MapOfStringSchema,
      v.pipe(v.any(), v.description('The tags for the data set.')),
    ]),
    UpdatedAt: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description('The date and time that the data set was last updated, in ISO 8601 format.'),
      ),
    ]),
  }),
)

export type GetDataSetResponse = v.InferOutput<typeof GetDataSetResponseSchema>

export const GetEventActionResponseSchema = v.partial(
  v.object({
    Action: v.intersect([
      ActionSchema,
      v.pipe(v.any(), v.description('What occurs after a certain event.')),
    ]),
    Arn: v.intersect([ArnSchema, v.pipe(v.any(), v.description('The ARN for the event action.'))]),
    CreatedAt: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description('The date and time that the event action was created, in ISO 8601 format.'),
      ),
    ]),
    Event: v.intersect([
      EventSchema,
      v.pipe(v.any(), v.description('What occurs to start an action.')),
    ]),
    Id: v.intersect([
      IdSchema,
      v.pipe(v.any(), v.description('The unique identifier for the event action.')),
    ]),
    UpdatedAt: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          'The date and time that the event action was last updated, in ISO 8601 format.',
        ),
      ),
    ]),
  }),
)

export type GetEventActionResponse = v.InferOutput<typeof GetEventActionResponseSchema>

export const GetJobResponseSchema = v.partial(
  v.object({
    Arn: v.intersect([ArnSchema, v.pipe(v.any(), v.description('The ARN for the job.'))]),
    CreatedAt: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description('The date and time that the job was created, in ISO 8601 format.'),
      ),
    ]),
    Details: v.intersect([
      ResponseDetailsSchema,
      v.pipe(v.any(), v.description('Details about the job.')),
    ]),
    Errors: v.intersect([
      ListOfJobErrorSchema,
      v.pipe(v.any(), v.description('The errors associated with jobs.')),
    ]),
    Id: v.intersect([
      IdSchema,
      v.pipe(v.any(), v.description('The unique identifier for the job.')),
    ]),
    State: v.intersect([StateSchema, v.pipe(v.any(), v.description('The state of the job.'))]),
    Type: v.intersect([TypeSchema, v.pipe(v.any(), v.description('The job type.'))]),
    UpdatedAt: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description('The date and time that the job was last updated, in ISO 8601 format.'),
      ),
    ]),
  }),
)

export type GetJobResponse = v.InferOutput<typeof GetJobResponseSchema>

export const GetRevisionResponseSchema = v.partial(
  v.object({
    Arn: v.intersect([ArnSchema, v.pipe(v.any(), v.description('The ARN for the revision.'))]),
    Comment: v.intersect([
      StringMin0Max16384Schema,
      v.pipe(v.any(), v.description('An optional comment about the revision.')),
    ]),
    CreatedAt: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description('The date and time that the revision was created, in ISO 8601 format.'),
      ),
    ]),
    DataSetId: v.intersect([
      IdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The unique identifier for the data set associated with the data set revision.',
        ),
      ),
    ]),
    Finalized: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          "To publish a revision to a data set in a product, the revision must first be finalized. Finalizing a revision tells AWS Data Exchange that your changes to the assets in the revision are complete. After it's in this read-only state, you can publish the revision to your products. Finalized revisions can be published through the AWS Data Exchange console or the AWS Marketplace Catalog API, using the StartChangeSet AWS Marketplace Catalog API action. When using the API, revisions are uniquely identified by their ARN.",
        ),
      ),
    ]),
    Id: v.intersect([
      IdSchema,
      v.pipe(v.any(), v.description('The unique identifier for the revision.')),
    ]),
    SourceId: v.intersect([
      IdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The revision ID of the owned revision corresponding to the entitled revision being viewed. This parameter is returned when a revision owner is viewing the entitled copy of its owned revision.',
        ),
      ),
    ]),
    Tags: v.intersect([
      MapOfStringSchema,
      v.pipe(v.any(), v.description('The tags for the revision.')),
    ]),
    UpdatedAt: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description('The date and time that the revision was last updated, in ISO 8601 format.'),
      ),
    ]),
    RevocationComment: v.intersect([
      StringMin10Max512Schema,
      v.pipe(
        v.any(),
        v.description(
          'A required comment to inform subscribers of the reason their access to the revision was revoked.',
        ),
      ),
    ]),
    Revoked: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description("A status indicating that subscribers' access to the revision was revoked."),
      ),
    ]),
    RevokedAt: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description('The date and time that the revision was revoked, in ISO 8601 format.'),
      ),
    ]),
  }),
)

export type GetRevisionResponse = v.InferOutput<typeof GetRevisionResponseSchema>

export const NextTokenSchema = v.string()

export type NextToken = v.InferOutput<typeof NextTokenSchema>

export const RevisionEntrySchema = v.pipe(
  v.object({
    Arn: v.intersect([ArnSchema, v.pipe(v.any(), v.description('The ARN for the revision.'))]),
    Comment: v.optional(
      v.intersect([
        StringMin0Max16384Schema,
        v.pipe(v.any(), v.description('An optional comment about the revision.')),
      ]),
    ),
    CreatedAt: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description('The date and time that the revision was created, in ISO 8601 format.'),
      ),
    ]),
    DataSetId: v.intersect([
      IdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The unique identifier for the data set associated with the data set revision.',
        ),
      ),
    ]),
    Finalized: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            "To publish a revision to a data set in a product, the revision must first be finalized. Finalizing a revision tells AWS Data Exchange that your changes to the assets in the revision are complete. After it's in this read-only state, you can publish the revision to your products. Finalized revisions can be published through the AWS Data Exchange console or the AWS Marketplace Catalog API, using the StartChangeSet AWS Marketplace Catalog API action. When using the API, revisions are uniquely identified by their ARN.",
          ),
        ),
      ]),
    ),
    Id: v.intersect([
      IdSchema,
      v.pipe(v.any(), v.description('The unique identifier for the revision.')),
    ]),
    SourceId: v.optional(
      v.intersect([
        IdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The revision ID of the owned revision corresponding to the entitled revision being viewed. This parameter is returned when a revision owner is viewing the entitled copy of its owned revision.',
          ),
        ),
      ]),
    ),
    UpdatedAt: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description('The date and time that the revision was last updated, in ISO 8601 format.'),
      ),
    ]),
    RevocationComment: v.optional(
      v.intersect([
        StringMin10Max512Schema,
        v.pipe(
          v.any(),
          v.description(
            'A required comment to inform subscribers of the reason their access to the revision was revoked.',
          ),
        ),
      ]),
    ),
    Revoked: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            "A status indicating that subscribers' access to the revision was revoked.",
          ),
        ),
      ]),
    ),
    RevokedAt: v.optional(
      v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The date and time that the revision was revoked, in ISO 8601 format.'),
        ),
      ]),
    ),
  }),
  v.description('A revision is a container for one or more assets.'),
)

export type RevisionEntry = v.InferOutput<typeof RevisionEntrySchema>

export const ListOfRevisionEntrySchema = v.array(RevisionEntrySchema)

export type ListOfRevisionEntry = v.InferOutput<typeof ListOfRevisionEntrySchema>

export const ListDataSetRevisionsResponseSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token value retrieved from a previous call to access the next page of results.',
        ),
      ),
    ]),
    Revisions: v.intersect([
      ListOfRevisionEntrySchema,
      v.pipe(v.any(), v.description('The asset objects listed by the request.')),
    ]),
  }),
)

export type ListDataSetRevisionsResponse = v.InferOutput<typeof ListDataSetRevisionsResponseSchema>

export const DataSetEntrySchema = v.pipe(
  v.object({
    Arn: v.intersect([ArnSchema, v.pipe(v.any(), v.description('The ARN for the data set.'))]),
    AssetType: v.intersect([
      AssetTypeSchema,
      v.pipe(v.any(), v.description('The type of asset that is added to a data set.')),
    ]),
    CreatedAt: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description('The date and time that the data set was created, in ISO 8601 format.'),
      ),
    ]),
    Description: v.intersect([
      DescriptionSchema,
      v.pipe(v.any(), v.description('The description for the data set.')),
    ]),
    Id: v.intersect([
      IdSchema,
      v.pipe(v.any(), v.description('The unique identifier for the data set.')),
    ]),
    Name: v.intersect([NameSchema, v.pipe(v.any(), v.description('The name of the data set.'))]),
    Origin: v.intersect([
      OriginSchema,
      v.pipe(
        v.any(),
        v.description(
          'A property that defines the data set as OWNED by the account (for providers) or ENTITLED to the account (for subscribers).',
        ),
      ),
    ]),
    OriginDetails: v.optional(
      v.intersect([
        OriginDetailsSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the origin of this data set is ENTITLED, includes the details for the product on AWS Marketplace.',
          ),
        ),
      ]),
    ),
    SourceId: v.optional(
      v.intersect([
        IdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The data set ID of the owned data set corresponding to the entitled data set being viewed. This parameter is returned when a data set owner is viewing the entitled copy of its owned data set.',
          ),
        ),
      ]),
    ),
    UpdatedAt: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description('The date and time that the data set was last updated, in ISO 8601 format.'),
      ),
    ]),
  }),
  v.description('A data set is an AWS resource with one or more revisions.'),
)

export type DataSetEntry = v.InferOutput<typeof DataSetEntrySchema>

export const ListOfDataSetEntrySchema = v.array(DataSetEntrySchema)

export type ListOfDataSetEntry = v.InferOutput<typeof ListOfDataSetEntrySchema>

export const ListDataSetsResponseSchema = v.partial(
  v.object({
    DataSets: v.intersect([
      ListOfDataSetEntrySchema,
      v.pipe(v.any(), v.description('The data set objects listed by the request.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token value retrieved from a previous call to access the next page of results.',
        ),
      ),
    ]),
  }),
)

export type ListDataSetsResponse = v.InferOutput<typeof ListDataSetsResponseSchema>

export const EventActionEntrySchema = v.pipe(
  v.object({
    Action: v.intersect([
      ActionSchema,
      v.pipe(v.any(), v.description('What occurs after a certain event.')),
    ]),
    Arn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) for the event action.')),
    ]),
    CreatedAt: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description('The date and time that the event action was created, in ISO 8601 format.'),
      ),
    ]),
    Event: v.intersect([
      EventSchema,
      v.pipe(v.any(), v.description('What occurs to start an action.')),
    ]),
    Id: v.intersect([
      IdSchema,
      v.pipe(v.any(), v.description('The unique identifier for the event action.')),
    ]),
    UpdatedAt: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          'The date and time that the event action was last updated, in ISO 8601 format.',
        ),
      ),
    ]),
  }),
  v.description(
    'An event action is an object that defines the relationship between a specific event and an automated action that will be taken on behalf of the customer.',
  ),
)

export type EventActionEntry = v.InferOutput<typeof EventActionEntrySchema>

export const ListOfEventActionEntrySchema = v.array(EventActionEntrySchema)

export type ListOfEventActionEntry = v.InferOutput<typeof ListOfEventActionEntrySchema>

export const ListEventActionsResponseSchema = v.partial(
  v.object({
    EventActions: v.intersect([
      ListOfEventActionEntrySchema,
      v.pipe(v.any(), v.description('The event action objects listed by the request.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token value retrieved from a previous call to access the next page of results.',
        ),
      ),
    ]),
  }),
)

export type ListEventActionsResponse = v.InferOutput<typeof ListEventActionsResponseSchema>

export const JobEntrySchema = v.pipe(
  v.object({
    Arn: v.intersect([ArnSchema, v.pipe(v.any(), v.description('The ARN for the job.'))]),
    CreatedAt: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description('The date and time that the job was created, in ISO 8601 format.'),
      ),
    ]),
    Details: v.intersect([
      ResponseDetailsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Details of the operation to be performed by the job, such as export destination details or import source details.',
        ),
      ),
    ]),
    Errors: v.optional(
      v.intersect([ListOfJobErrorSchema, v.pipe(v.any(), v.description('Errors for jobs.'))]),
    ),
    Id: v.intersect([
      IdSchema,
      v.pipe(v.any(), v.description('The unique identifier for the job.')),
    ]),
    State: v.intersect([StateSchema, v.pipe(v.any(), v.description('The state of the job.'))]),
    Type: v.intersect([TypeSchema, v.pipe(v.any(), v.description('The job type.'))]),
    UpdatedAt: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description('The date and time that the job was last updated, in ISO 8601 format.'),
      ),
    ]),
  }),
  v.description(
    'AWS Data Exchange Jobs are asynchronous import or export operations used to create or copy assets. A data set owner can both import and export as they see fit. Someone with an entitlement to a data set can only export. Jobs are deleted 90 days after they are created.',
  ),
)

export type JobEntry = v.InferOutput<typeof JobEntrySchema>

export const ListOfJobEntrySchema = v.array(JobEntrySchema)

export type ListOfJobEntry = v.InferOutput<typeof ListOfJobEntrySchema>

export const ListJobsResponseSchema = v.partial(
  v.object({
    Jobs: v.intersect([
      ListOfJobEntrySchema,
      v.pipe(v.any(), v.description('The jobs listed by the request.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token value retrieved from a previous call to access the next page of results.',
        ),
      ),
    ]),
  }),
)

export type ListJobsResponse = v.InferOutput<typeof ListJobsResponseSchema>

export const AssetEntrySchema = v.pipe(
  v.object({
    Arn: v.intersect([ArnSchema, v.pipe(v.any(), v.description('The ARN for the asset.'))]),
    AssetDetails: v.intersect([
      AssetDetailsSchema,
      v.pipe(v.any(), v.description('Details about the asset.')),
    ]),
    AssetType: v.intersect([
      AssetTypeSchema,
      v.pipe(v.any(), v.description('The type of asset that is added to a data set.')),
    ]),
    CreatedAt: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description('The date and time that the asset was created, in ISO 8601 format.'),
      ),
    ]),
    DataSetId: v.intersect([
      IdSchema,
      v.pipe(
        v.any(),
        v.description('The unique identifier for the data set associated with this asset.'),
      ),
    ]),
    Id: v.intersect([
      IdSchema,
      v.pipe(v.any(), v.description('The unique identifier for the asset.')),
    ]),
    Name: v.intersect([
      AssetNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the asset. When importing from Amazon S3, the Amazon S3 object key is used as the asset name. When exporting to Amazon S3, the asset name is used as default target Amazon S3 object key. When importing from Amazon API Gateway API, the API name is used as the asset name. When importing from Amazon Redshift, the datashare name is used as the asset name. When importing from AWS Lake Formation, the static values of "Database(s) included in LF-tag policy" or "Table(s) included in LF-tag policy" are used as the asset name.',
        ),
      ),
    ]),
    RevisionId: v.intersect([
      IdSchema,
      v.pipe(
        v.any(),
        v.description('The unique identifier for the revision associated with this asset.'),
      ),
    ]),
    SourceId: v.optional(
      v.intersect([
        IdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The asset ID of the owned asset corresponding to the entitled asset being viewed. This parameter is returned when an asset owner is viewing the entitled copy of its owned asset.',
          ),
        ),
      ]),
    ),
    UpdatedAt: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description('The date and time that the asset was last updated, in ISO 8601 format.'),
      ),
    ]),
  }),
  v.description(
    'An asset in AWS Data Exchange is a piece of data (Amazon S3 object) or a means of fulfilling data (Amazon Redshift datashare or Amazon API Gateway API, AWS Lake Formation data permission, or Amazon S3 data access). The asset can be a structured data file, an image file, or some other data file that can be stored as an Amazon S3 object, an Amazon API Gateway API, or an Amazon Redshift datashare, an AWS Lake Formation data permission, or an Amazon S3 data access. When you create an import job for your files, API Gateway APIs, Amazon Redshift datashares, AWS Lake Formation data permission, or Amazon S3 data access, you create an asset in AWS Data Exchange.',
  ),
)

export type AssetEntry = v.InferOutput<typeof AssetEntrySchema>

export const ListOfAssetEntrySchema = v.array(AssetEntrySchema)

export type ListOfAssetEntry = v.InferOutput<typeof ListOfAssetEntrySchema>

export const ListRevisionAssetsResponseSchema = v.partial(
  v.object({
    Assets: v.intersect([
      ListOfAssetEntrySchema,
      v.pipe(v.any(), v.description('The asset objects listed by the request.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token value retrieved from a previous call to access the next page of results.',
        ),
      ),
    ]),
  }),
)

export type ListRevisionAssetsResponse = v.InferOutput<typeof ListRevisionAssetsResponseSchema>

export const ListTagsForResourceResponseSchema = v.partial(
  v.object({
    Tags: v.intersect([
      MapOfStringSchema,
      v.pipe(
        v.any(),
        v.description('A label that consists of a customer-defined key and an optional value.'),
      ),
    ]),
  }),
)

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const RevokeRevisionResponseSchema = v.partial(
  v.object({
    Arn: v.intersect([ArnSchema, v.pipe(v.any(), v.description('The ARN for the revision.'))]),
    Comment: v.intersect([
      StringMin0Max16384Schema,
      v.pipe(v.any(), v.description('An optional comment about the revision.')),
    ]),
    CreatedAt: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description('The date and time that the revision was created, in ISO 8601 format.'),
      ),
    ]),
    DataSetId: v.intersect([
      IdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The unique identifier for the data set associated with the data set revision.',
        ),
      ),
    ]),
    Finalized: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          "To publish a revision to a data set in a product, the revision must first be finalized. Finalizing a revision tells AWS Data Exchange that changes to the assets in the revision are complete. After it's in this read-only state, you can publish the revision to your products. Finalized revisions can be published through the AWS Data Exchange console or the AWS Marketplace Catalog API, using the StartChangeSet AWS Marketplace Catalog API action. When using the API, revisions are uniquely identified by their ARN.",
        ),
      ),
    ]),
    Id: v.intersect([
      IdSchema,
      v.pipe(v.any(), v.description('The unique identifier for the revision.')),
    ]),
    SourceId: v.intersect([
      IdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The revision ID of the owned revision corresponding to the entitled revision being viewed. This parameter is returned when a revision owner is viewing the entitled copy of its owned revision.',
        ),
      ),
    ]),
    UpdatedAt: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description('The date and time that the revision was last updated, in ISO 8601 format.'),
      ),
    ]),
    RevocationComment: v.intersect([
      StringMin10Max512Schema,
      v.pipe(
        v.any(),
        v.description(
          'A required comment to inform subscribers of the reason their access to the revision was revoked.',
        ),
      ),
    ]),
    Revoked: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description("A status indicating that subscribers' access to the revision was revoked."),
      ),
    ]),
    RevokedAt: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description('The date and time that the revision was revoked, in ISO 8601 format.'),
      ),
    ]),
  }),
)

export type RevokeRevisionResponse = v.InferOutput<typeof RevokeRevisionResponseSchema>

export const SendApiAssetResponseSchema = v.partial(
  v.object({
    Body: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The response body from the underlying API tracked by the API asset.'),
      ),
    ]),
    ResponseHeaders: v.intersect([
      MapOfStringSchema,
      v.pipe(
        v.any(),
        v.description('The response headers from the underlying API tracked by the API asset.'),
      ),
    ]),
  }),
)

export type SendApiAssetResponse = v.InferOutput<typeof SendApiAssetResponseSchema>

export const StartJobResponseSchema = v.partial(v.object({}))

export type StartJobResponse = v.InferOutput<typeof StartJobResponseSchema>

export const UpdateAssetResponseSchema = v.partial(
  v.object({
    Arn: v.intersect([ArnSchema, v.pipe(v.any(), v.description('The ARN for the asset.'))]),
    AssetDetails: v.intersect([
      AssetDetailsSchema,
      v.pipe(v.any(), v.description('Details about the asset.')),
    ]),
    AssetType: v.intersect([
      AssetTypeSchema,
      v.pipe(v.any(), v.description('The type of asset that is added to a data set.')),
    ]),
    CreatedAt: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description('The date and time that the asset was created, in ISO 8601 format.'),
      ),
    ]),
    DataSetId: v.intersect([
      IdSchema,
      v.pipe(
        v.any(),
        v.description('The unique identifier for the data set associated with this asset.'),
      ),
    ]),
    Id: v.intersect([
      IdSchema,
      v.pipe(v.any(), v.description('The unique identifier for the asset.')),
    ]),
    Name: v.intersect([
      AssetNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the asset. When importing from Amazon S3, the Amazon S3 object key is used as the asset name. When exporting to Amazon S3, the asset name is used as default target Amazon S3 object key. When importing from Amazon API Gateway API, the API name is used as the asset name. When importing from Amazon Redshift, the datashare name is used as the asset name. When importing from AWS Lake Formation, the static values of "Database(s) included in the LF-tag policy"- or "Table(s) included in LF-tag policy" are used as the asset name.',
        ),
      ),
    ]),
    RevisionId: v.intersect([
      IdSchema,
      v.pipe(
        v.any(),
        v.description('The unique identifier for the revision associated with this asset.'),
      ),
    ]),
    SourceId: v.intersect([
      IdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The asset ID of the owned asset corresponding to the entitled asset being viewed. This parameter is returned when an asset owner is viewing the entitled copy of its owned asset.',
        ),
      ),
    ]),
    UpdatedAt: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description('The date and time that the asset was last updated, in ISO 8601 format.'),
      ),
    ]),
  }),
)

export type UpdateAssetResponse = v.InferOutput<typeof UpdateAssetResponseSchema>

export const UpdateDataSetResponseSchema = v.partial(
  v.object({
    Arn: v.intersect([ArnSchema, v.pipe(v.any(), v.description('The ARN for the data set.'))]),
    AssetType: v.intersect([
      AssetTypeSchema,
      v.pipe(v.any(), v.description('The type of asset that is added to a data set.')),
    ]),
    CreatedAt: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description('The date and time that the data set was created, in ISO 8601 format.'),
      ),
    ]),
    Description: v.intersect([
      DescriptionSchema,
      v.pipe(v.any(), v.description('The description for the data set.')),
    ]),
    Id: v.intersect([
      IdSchema,
      v.pipe(v.any(), v.description('The unique identifier for the data set.')),
    ]),
    Name: v.intersect([NameSchema, v.pipe(v.any(), v.description('The name of the data set.'))]),
    Origin: v.intersect([
      OriginSchema,
      v.pipe(
        v.any(),
        v.description(
          'A property that defines the data set as OWNED by the account (for providers) or ENTITLED to the account (for subscribers).',
        ),
      ),
    ]),
    OriginDetails: v.intersect([
      OriginDetailsSchema,
      v.pipe(
        v.any(),
        v.description(
          'If the origin of this data set is ENTITLED, includes the details for the product on AWS Marketplace.',
        ),
      ),
    ]),
    SourceId: v.intersect([
      IdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The data set ID of the owned data set corresponding to the entitled data set being viewed. This parameter is returned when a data set owner is viewing the entitled copy of its owned data set.',
        ),
      ),
    ]),
    UpdatedAt: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description('The date and time that the data set was last updated, in ISO 8601 format.'),
      ),
    ]),
  }),
)

export type UpdateDataSetResponse = v.InferOutput<typeof UpdateDataSetResponseSchema>

export const UpdateEventActionResponseSchema = v.partial(
  v.object({
    Action: v.intersect([
      ActionSchema,
      v.pipe(v.any(), v.description('What occurs after a certain event.')),
    ]),
    Arn: v.intersect([ArnSchema, v.pipe(v.any(), v.description('The ARN for the event action.'))]),
    CreatedAt: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description('The date and time that the event action was created, in ISO 8601 format.'),
      ),
    ]),
    Event: v.intersect([
      EventSchema,
      v.pipe(v.any(), v.description('What occurs to start an action.')),
    ]),
    Id: v.intersect([
      IdSchema,
      v.pipe(v.any(), v.description('The unique identifier for the event action.')),
    ]),
    UpdatedAt: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          'The date and time that the event action was last updated, in ISO 8601 format.',
        ),
      ),
    ]),
  }),
)

export type UpdateEventActionResponse = v.InferOutput<typeof UpdateEventActionResponseSchema>

export const UpdateRevisionResponseSchema = v.partial(
  v.object({
    Arn: v.intersect([ArnSchema, v.pipe(v.any(), v.description('The ARN for the revision.'))]),
    Comment: v.intersect([
      StringMin0Max16384Schema,
      v.pipe(v.any(), v.description('An optional comment about the revision.')),
    ]),
    CreatedAt: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description('The date and time that the revision was created, in ISO 8601 format.'),
      ),
    ]),
    DataSetId: v.intersect([
      IdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The unique identifier for the data set associated with the data set revision.',
        ),
      ),
    ]),
    Finalized: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          "To publish a revision to a data set in a product, the revision must first be finalized. Finalizing a revision tells AWS Data Exchange that changes to the assets in the revision are complete. After it's in this read-only state, you can publish the revision to your products. Finalized revisions can be published through the AWS Data Exchange console or the AWS Marketplace Catalog API, using the StartChangeSet AWS Marketplace Catalog API action. When using the API, revisions are uniquely identified by their ARN.",
        ),
      ),
    ]),
    Id: v.intersect([
      IdSchema,
      v.pipe(v.any(), v.description('The unique identifier for the revision.')),
    ]),
    SourceId: v.intersect([
      IdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The revision ID of the owned revision corresponding to the entitled revision being viewed. This parameter is returned when a revision owner is viewing the entitled copy of its owned revision.',
        ),
      ),
    ]),
    UpdatedAt: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description('The date and time that the revision was last updated, in ISO 8601 format.'),
      ),
    ]),
    RevocationComment: v.intersect([
      StringMin10Max512Schema,
      v.pipe(
        v.any(),
        v.description(
          'A required comment to inform subscribers of the reason their access to the revision was revoked.',
        ),
      ),
    ]),
    Revoked: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description("A status indicating that subscribers' access to the revision was revoked."),
      ),
    ]),
    RevokedAt: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description('The date and time that the revision was revoked, in ISO 8601 format.'),
      ),
    ]),
  }),
)

export type UpdateRevisionResponse = v.InferOutput<typeof UpdateRevisionResponseSchema>

export const CancelJobRequestSchema = v.partial(v.object({}))

export type CancelJobRequest = v.InferOutput<typeof CancelJobRequestSchema>

export const CreateDataSetRequestSchema = v.object({
  AssetType: v.intersect([
    AssetTypeSchema,
    v.pipe(v.any(), v.description('The type of asset that is added to a data set.')),
  ]),
  Description: v.intersect([
    DescriptionSchema,
    v.pipe(
      v.any(),
      v.description(
        'A description for the data set. This value can be up to 16,348 characters long.',
      ),
    ),
  ]),
  Name: v.intersect([NameSchema, v.pipe(v.any(), v.description('The name of the data set.'))]),
  Tags: v.optional(
    v.intersect([
      MapOfStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A data set tag is an optional label that you can assign to a data set when you create it. Each tag consists of a key and an optional value, both of which you define. When you use tagging, you can also use tag-based access control in IAM policies to control access to these data sets and revisions.',
        ),
      ),
    ]),
  ),
})

export type CreateDataSetRequest = v.InferOutput<typeof CreateDataSetRequestSchema>

export const CreateEventActionRequestSchema = v.object({
  Action: v.intersect([
    ActionSchema,
    v.pipe(v.any(), v.description('What occurs after a certain event.')),
  ]),
  Event: v.intersect([
    EventSchema,
    v.pipe(v.any(), v.description('What occurs to start an action.')),
  ]),
})

export type CreateEventActionRequest = v.InferOutput<typeof CreateEventActionRequestSchema>

export const RequestDetailsSchema = v.pipe(
  v.partial(
    v.object({
      ExportAssetToSignedUrl: v.intersect([
        ExportAssetToSignedUrlRequestDetailsSchema,
        v.pipe(v.any(), v.description('Details about the export to signed URL request.')),
      ]),
      ExportAssetsToS3: v.intersect([
        ExportAssetsToS3RequestDetailsSchema,
        v.pipe(v.any(), v.description('Details about the export to Amazon S3 request.')),
      ]),
      ExportRevisionsToS3: v.intersect([
        ExportRevisionsToS3RequestDetailsSchema,
        v.pipe(v.any(), v.description('Details about the export to Amazon S3 request.')),
      ]),
      ImportAssetFromSignedUrl: v.intersect([
        ImportAssetFromSignedUrlRequestDetailsSchema,
        v.pipe(v.any(), v.description('Details about the import from Amazon S3 request.')),
      ]),
      ImportAssetsFromS3: v.intersect([
        ImportAssetsFromS3RequestDetailsSchema,
        v.pipe(
          v.any(),
          v.description('Details about the import asset from API Gateway API request.'),
        ),
      ]),
      ImportAssetsFromRedshiftDataShares: v.intersect([
        ImportAssetsFromRedshiftDataSharesRequestDetailsSchema,
        v.pipe(
          v.any(),
          v.description('Details from an import from Amazon Redshift datashare request.'),
        ),
      ]),
      ImportAssetFromApiGatewayApi: v.intersect([
        ImportAssetFromApiGatewayApiRequestDetailsSchema,
        v.pipe(v.any(), v.description('Details about the import from signed URL request.')),
      ]),
      CreateS3DataAccessFromS3Bucket: v.intersect([
        CreateS3DataAccessFromS3BucketRequestDetailsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Details of the request to create S3 data access from the Amazon S3 bucket.',
          ),
        ),
      ]),
      ImportAssetsFromLakeFormationTagPolicy: v.intersect([
        ImportAssetsFromLakeFormationTagPolicyRequestDetailsSchema,
        v.pipe(
          v.any(),
          v.description('Request details for the ImportAssetsFromLakeFormationTagPolicy job.'),
        ),
      ]),
    }),
  ),
  v.description('The details for the request.'),
)

export type RequestDetails = v.InferOutput<typeof RequestDetailsSchema>

export const CreateJobRequestSchema = v.object({
  Details: v.intersect([
    RequestDetailsSchema,
    v.pipe(v.any(), v.description('The details for the CreateJob request.')),
  ]),
  Type: v.intersect([TypeSchema, v.pipe(v.any(), v.description('The type of job to be created.'))]),
})

export type CreateJobRequest = v.InferOutput<typeof CreateJobRequestSchema>

export const CreateRevisionRequestSchema = v.partial(
  v.object({
    Comment: v.intersect([
      StringMin0Max16384Schema,
      v.pipe(v.any(), v.description('An optional comment about the revision.')),
    ]),
    Tags: v.intersect([
      MapOfStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A revision tag is an optional label that you can assign to a revision when you create it. Each tag consists of a key and an optional value, both of which you define. When you use tagging, you can also use tag-based access control in IAM policies to control access to these data sets and revisions.',
        ),
      ),
    ]),
  }),
)

export type CreateRevisionRequest = v.InferOutput<typeof CreateRevisionRequestSchema>

export const DeleteAssetRequestSchema = v.partial(v.object({}))

export type DeleteAssetRequest = v.InferOutput<typeof DeleteAssetRequestSchema>

export const DeleteDataSetRequestSchema = v.partial(v.object({}))

export type DeleteDataSetRequest = v.InferOutput<typeof DeleteDataSetRequestSchema>

export const DeleteEventActionRequestSchema = v.partial(v.object({}))

export type DeleteEventActionRequest = v.InferOutput<typeof DeleteEventActionRequestSchema>

export const DeleteRevisionRequestSchema = v.partial(v.object({}))

export type DeleteRevisionRequest = v.InferOutput<typeof DeleteRevisionRequestSchema>

export const GetAssetRequestSchema = v.partial(v.object({}))

export type GetAssetRequest = v.InferOutput<typeof GetAssetRequestSchema>

export const GetDataSetRequestSchema = v.partial(v.object({}))

export type GetDataSetRequest = v.InferOutput<typeof GetDataSetRequestSchema>

export const GetEventActionRequestSchema = v.partial(v.object({}))

export type GetEventActionRequest = v.InferOutput<typeof GetEventActionRequestSchema>

export const GetJobRequestSchema = v.partial(v.object({}))

export type GetJobRequest = v.InferOutput<typeof GetJobRequestSchema>

export const GetRevisionRequestSchema = v.partial(v.object({}))

export type GetRevisionRequest = v.InferOutput<typeof GetRevisionRequestSchema>

export const MaxResultsSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(200))

export type MaxResults = v.InferOutput<typeof MaxResultsSchema>

export const ListDataSetRevisionsRequestSchema = v.partial(v.object({}))

export type ListDataSetRevisionsRequest = v.InferOutput<typeof ListDataSetRevisionsRequestSchema>

export const ListDataSetsRequestSchema = v.partial(v.object({}))

export type ListDataSetsRequest = v.InferOutput<typeof ListDataSetsRequestSchema>

export const ListEventActionsRequestSchema = v.partial(v.object({}))

export type ListEventActionsRequest = v.InferOutput<typeof ListEventActionsRequestSchema>

export const ListJobsRequestSchema = v.partial(v.object({}))

export type ListJobsRequest = v.InferOutput<typeof ListJobsRequestSchema>

export const ListRevisionAssetsRequestSchema = v.partial(v.object({}))

export type ListRevisionAssetsRequest = v.InferOutput<typeof ListRevisionAssetsRequestSchema>

export const ListTagsForResourceRequestSchema = v.partial(v.object({}))

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const RevokeRevisionRequestSchema = v.object({
  RevocationComment: v.intersect([
    StringMin10Max512Schema,
    v.pipe(
      v.any(),
      v.description(
        'A required comment to inform subscribers of the reason their access to the revision was revoked.',
      ),
    ),
  ]),
})

export type RevokeRevisionRequest = v.InferOutput<typeof RevokeRevisionRequestSchema>

export const SendApiAssetRequestSchema = v.partial(
  v.object({
    Body: v.intersect([StringSchema, v.pipe(v.any(), v.description('The request body.'))]),
    RequestHeaders: v.intersect([
      MapOfStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Any header value prefixed with x-amzn-dataexchange-header- will have that stripped before sending the Asset API request. Use this when you want to override a header that AWS Data Exchange uses. Alternatively, you can use the header without a prefix to the HTTP request.',
        ),
      ),
    ]),
  }),
)

export type SendApiAssetRequest = v.InferOutput<typeof SendApiAssetRequestSchema>

export const StartJobRequestSchema = v.partial(v.object({}))

export type StartJobRequest = v.InferOutput<typeof StartJobRequestSchema>

export const TagResourceRequestSchema = v.object({
  Tags: v.intersect([
    MapOfStringSchema,
    v.pipe(
      v.any(),
      v.description('A label that consists of a customer-defined key and an optional value.'),
    ),
  ]),
})

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = v.partial(v.object({}))

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateAssetRequestSchema = v.object({
  Name: v.intersect([
    AssetNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name of the asset. When importing from Amazon S3, the Amazon S3 object key is used as the asset name. When exporting to Amazon S3, the asset name is used as default target Amazon S3 object key. When importing from Amazon API Gateway API, the API name is used as the asset name. When importing from Amazon Redshift, the datashare name is used as the asset name. When importing from AWS Lake Formation, the static values of "Database(s) included in the LF-tag policy" or "Table(s) included in LF-tag policy" are used as the name.',
      ),
    ),
  ]),
})

export type UpdateAssetRequest = v.InferOutput<typeof UpdateAssetRequestSchema>

export const UpdateDataSetRequestSchema = v.partial(
  v.object({
    Description: v.intersect([
      DescriptionSchema,
      v.pipe(v.any(), v.description('The description for the data set.')),
    ]),
    Name: v.intersect([NameSchema, v.pipe(v.any(), v.description('The name of the data set.'))]),
  }),
)

export type UpdateDataSetRequest = v.InferOutput<typeof UpdateDataSetRequestSchema>

export const UpdateEventActionRequestSchema = v.partial(
  v.object({
    Action: v.intersect([
      ActionSchema,
      v.pipe(v.any(), v.description('What occurs after a certain event.')),
    ]),
  }),
)

export type UpdateEventActionRequest = v.InferOutput<typeof UpdateEventActionRequestSchema>

export const UpdateRevisionRequestSchema = v.partial(
  v.object({
    Comment: v.intersect([
      StringMin0Max16384Schema,
      v.pipe(v.any(), v.description('An optional comment about the revision.')),
    ]),
    Finalized: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          "Finalizing a revision tells AWS Data Exchange that your changes to the assets in the revision are complete. After it's in this read-only state, you can publish the revision to your products.",
        ),
      ),
    ]),
  }),
)

export type UpdateRevisionRequest = v.InferOutput<typeof UpdateRevisionRequestSchema>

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

export const getV1JobsJobIdHandler = defineHandler({
  param: v.object({ JobId: v.string() }),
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
  response: GetJobResponseSchema,
})

export const deleteV1JobsJobIdHandler = defineHandler({
  param: v.object({ JobId: v.string() }),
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
})

export const patchV1JobsJobIdHandler = defineHandler({
  param: v.object({ JobId: v.string() }),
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
  response: StartJobResponseSchema,
})

export const getV1DataSetsHandler = defineHandler({
  query: v.partial(
    v.object({
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(200),
      ),
      nextToken: v.string(),
      origin: v.string(),
      MaxResults: v.string(),
      NextToken: v.string(),
    }),
  ),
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
  response: ListDataSetsResponseSchema,
})

export const postV1DataSetsHandler = defineHandler({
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
    AssetType: v.pipe(
      v.picklist([
        'S3_SNAPSHOT',
        'REDSHIFT_DATA_SHARE',
        'API_GATEWAY_API',
        'S3_DATA_ACCESS',
        'LAKE_FORMATION_DATA_PERMISSION',
      ]),
      v.description('The type of asset that is added to a data set.'),
    ),
    Description: v.pipe(
      v.string(),
      v.description(
        'A description for the data set. This value can be up to 16,348 characters long.',
      ),
    ),
    Name: v.pipe(v.string(), v.description('The name of the data set.')),
    Tags: v.optional(
      v.pipe(
        v.record(v.string(), StringSchema),
        v.description(
          'A data set tag is an optional label that you can assign to a data set when you create it. Each tag consists of a key and an optional value, both of which you define. When you use tagging, you can also use tag-based access control in IAM policies to control access to these data sets and revisions.',
        ),
      ),
    ),
  }),
  response: CreateDataSetResponseSchema,
})

export const getV1EventActionsHandler = defineHandler({
  query: v.partial(
    v.object({
      eventSourceId: v.string(),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(200),
      ),
      nextToken: v.string(),
      MaxResults: v.string(),
      NextToken: v.string(),
    }),
  ),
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
  response: ListEventActionsResponseSchema,
})

export const postV1EventActionsHandler = defineHandler({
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
    Action: v.pipe(
      v.partial(
        v.object({
          ExportRevisionToS3: v.intersect([
            AutoExportRevisionToS3RequestDetailsSchema,
            v.pipe(v.any(), v.description('Details for the export revision to Amazon S3 action.')),
          ]),
        }),
      ),
      v.description('What occurs after a certain event.'),
    ),
    Event: v.pipe(
      v.partial(
        v.object({
          RevisionPublished: v.intersect([
            RevisionPublishedSchema,
            v.pipe(v.any(), v.description('What occurs to start the revision publish action.')),
          ]),
        }),
      ),
      v.description('What occurs to start an action.'),
    ),
  }),
  response: CreateEventActionResponseSchema,
})

export const getV1JobsHandler = defineHandler({
  query: v.partial(
    v.object({
      dataSetId: v.string(),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(200),
      ),
      nextToken: v.string(),
      revisionId: v.string(),
      MaxResults: v.string(),
      NextToken: v.string(),
    }),
  ),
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
  response: ListJobsResponseSchema,
})

export const postV1JobsHandler = defineHandler({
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
    Details: v.pipe(
      v.partial(
        v.object({
          ExportAssetToSignedUrl: v.intersect([
            ExportAssetToSignedUrlRequestDetailsSchema,
            v.pipe(v.any(), v.description('Details about the export to signed URL request.')),
          ]),
          ExportAssetsToS3: v.intersect([
            ExportAssetsToS3RequestDetailsSchema,
            v.pipe(v.any(), v.description('Details about the export to Amazon S3 request.')),
          ]),
          ExportRevisionsToS3: v.intersect([
            ExportRevisionsToS3RequestDetailsSchema,
            v.pipe(v.any(), v.description('Details about the export to Amazon S3 request.')),
          ]),
          ImportAssetFromSignedUrl: v.intersect([
            ImportAssetFromSignedUrlRequestDetailsSchema,
            v.pipe(v.any(), v.description('Details about the import from Amazon S3 request.')),
          ]),
          ImportAssetsFromS3: v.intersect([
            ImportAssetsFromS3RequestDetailsSchema,
            v.pipe(
              v.any(),
              v.description('Details about the import asset from API Gateway API request.'),
            ),
          ]),
          ImportAssetsFromRedshiftDataShares: v.intersect([
            ImportAssetsFromRedshiftDataSharesRequestDetailsSchema,
            v.pipe(
              v.any(),
              v.description('Details from an import from Amazon Redshift datashare request.'),
            ),
          ]),
          ImportAssetFromApiGatewayApi: v.intersect([
            ImportAssetFromApiGatewayApiRequestDetailsSchema,
            v.pipe(v.any(), v.description('Details about the import from signed URL request.')),
          ]),
          CreateS3DataAccessFromS3Bucket: v.intersect([
            CreateS3DataAccessFromS3BucketRequestDetailsSchema,
            v.pipe(
              v.any(),
              v.description(
                'Details of the request to create S3 data access from the Amazon S3 bucket.',
              ),
            ),
          ]),
          ImportAssetsFromLakeFormationTagPolicy: v.intersect([
            ImportAssetsFromLakeFormationTagPolicyRequestDetailsSchema,
            v.pipe(
              v.any(),
              v.description('Request details for the ImportAssetsFromLakeFormationTagPolicy job.'),
            ),
          ]),
        }),
      ),
      v.description('The details for the request.'),
    ),
    Type: v.pipe(
      v.picklist([
        'IMPORT_ASSETS_FROM_S3',
        'IMPORT_ASSET_FROM_SIGNED_URL',
        'EXPORT_ASSETS_TO_S3',
        'EXPORT_ASSET_TO_SIGNED_URL',
        'EXPORT_REVISIONS_TO_S3',
        'IMPORT_ASSETS_FROM_REDSHIFT_DATA_SHARES',
        'IMPORT_ASSET_FROM_API_GATEWAY_API',
        'CREATE_S3_DATA_ACCESS_FROM_S3_BUCKET',
        'IMPORT_ASSETS_FROM_LAKE_FORMATION_TAG_POLICY',
      ]),
      v.description('The type of job to be created.'),
    ),
  }),
  response: CreateJobResponseSchema,
})

export const getV1DataSetsDataSetIdRevisionsHandler = defineHandler({
  param: v.object({ DataSetId: v.string() }),
  query: v.partial(
    v.object({
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(200),
      ),
      nextToken: v.string(),
      MaxResults: v.string(),
      NextToken: v.string(),
    }),
  ),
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
  response: ListDataSetRevisionsResponseSchema,
})

export const postV1DataSetsDataSetIdRevisionsHandler = defineHandler({
  param: v.object({ DataSetId: v.string() }),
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
      Comment: v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(16384)),
        v.description('An optional comment about the revision.'),
      ),
      Tags: v.pipe(
        v.record(v.string(), StringSchema),
        v.description(
          'A revision tag is an optional label that you can assign to a revision when you create it. Each tag consists of a key and an optional value, both of which you define. When you use tagging, you can also use tag-based access control in IAM policies to control access to these data sets and revisions.',
        ),
      ),
    }),
  ),
  response: CreateRevisionResponseSchema,
})

export const getV1DataSetsDataSetIdRevisionsRevisionIdAssetsAssetIdHandler = defineHandler({
  param: v.object({ AssetId: v.string(), DataSetId: v.string(), RevisionId: v.string() }),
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
  response: GetAssetResponseSchema,
})

export const deleteV1DataSetsDataSetIdRevisionsRevisionIdAssetsAssetIdHandler = defineHandler({
  param: v.object({ AssetId: v.string(), DataSetId: v.string(), RevisionId: v.string() }),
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
})

export const patchV1DataSetsDataSetIdRevisionsRevisionIdAssetsAssetIdHandler = defineHandler({
  param: v.object({ AssetId: v.string(), DataSetId: v.string(), RevisionId: v.string() }),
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
    Name: v.pipe(
      v.string(),
      v.description(
        'The name of the asset. When importing from Amazon S3, the Amazon S3 object key is used as the asset name. When exporting to Amazon S3, the asset name is used as default target Amazon S3 object key. When importing from Amazon API Gateway API, the API name is used as the asset name. When importing from Amazon Redshift, the datashare name is used as the asset name. When importing from AWS Lake Formation, the static values of "Database(s) included in the LF-tag policy" or "Table(s) included in LF-tag policy" are used as the name.',
      ),
    ),
  }),
  response: UpdateAssetResponseSchema,
})

export const getV1DataSetsDataSetIdHandler = defineHandler({
  param: v.object({ DataSetId: v.string() }),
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
  response: GetDataSetResponseSchema,
})

export const deleteV1DataSetsDataSetIdHandler = defineHandler({
  param: v.object({ DataSetId: v.string() }),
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
})

export const patchV1DataSetsDataSetIdHandler = defineHandler({
  param: v.object({ DataSetId: v.string() }),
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
      Description: v.pipe(v.string(), v.description('The description for the data set.')),
      Name: v.pipe(v.string(), v.description('The name of the data set.')),
    }),
  ),
  response: UpdateDataSetResponseSchema,
})

export const getV1EventActionsEventActionIdHandler = defineHandler({
  param: v.object({ EventActionId: v.string() }),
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
  response: GetEventActionResponseSchema,
})

export const deleteV1EventActionsEventActionIdHandler = defineHandler({
  param: v.object({ EventActionId: v.string() }),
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
})

export const patchV1EventActionsEventActionIdHandler = defineHandler({
  param: v.object({ EventActionId: v.string() }),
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
      Action: v.pipe(
        v.partial(
          v.object({
            ExportRevisionToS3: v.intersect([
              AutoExportRevisionToS3RequestDetailsSchema,
              v.pipe(
                v.any(),
                v.description('Details for the export revision to Amazon S3 action.'),
              ),
            ]),
          }),
        ),
        v.description('What occurs after a certain event.'),
      ),
    }),
  ),
  response: UpdateEventActionResponseSchema,
})

export const getV1DataSetsDataSetIdRevisionsRevisionIdHandler = defineHandler({
  param: v.object({ DataSetId: v.string(), RevisionId: v.string() }),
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
  response: GetRevisionResponseSchema,
})

export const deleteV1DataSetsDataSetIdRevisionsRevisionIdHandler = defineHandler({
  param: v.object({ DataSetId: v.string(), RevisionId: v.string() }),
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
})

export const patchV1DataSetsDataSetIdRevisionsRevisionIdHandler = defineHandler({
  param: v.object({ DataSetId: v.string(), RevisionId: v.string() }),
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
      Comment: v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(16384)),
        v.description('An optional comment about the revision.'),
      ),
      Finalized: v.pipe(
        v.boolean(),
        v.description(
          "Finalizing a revision tells AWS Data Exchange that your changes to the assets in the revision are complete. After it's in this read-only state, you can publish the revision to your products.",
        ),
      ),
    }),
  ),
  response: UpdateRevisionResponseSchema,
})

export const getV1DataSetsDataSetIdRevisionsRevisionIdAssetsHandler = defineHandler({
  param: v.object({ DataSetId: v.string(), RevisionId: v.string() }),
  query: v.partial(
    v.object({
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(200),
      ),
      nextToken: v.string(),
      MaxResults: v.string(),
      NextToken: v.string(),
    }),
  ),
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
  response: ListRevisionAssetsResponseSchema,
})

export const postV1DataSetsDataSetIdRevisionsRevisionIdRevokeHandler = defineHandler({
  param: v.object({ DataSetId: v.string(), RevisionId: v.string() }),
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
    RevocationComment: v.pipe(
      v.pipe(v.string(), v.minCodePoints(10), v.maxCodePoints(512)),
      v.description(
        'A required comment to inform subscribers of the reason their access to the revision was revoked.',
      ),
    ),
  }),
  response: RevokeRevisionResponseSchema,
})

export const getTagsResourceArnHandler = defineHandler({
  param: v.object({ ResourceArn: v.string() }),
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
  param: v.object({ ResourceArn: v.string() }),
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
      v.record(v.string(), StringSchema),
      v.description('A label that consists of a customer-defined key and an optional value.'),
    ),
  }),
})

export const deleteTagsResourceArnTagKeysHandler = defineHandler({
  param: v.object({ ResourceArn: v.string() }),
  query: v.object({
    tagKeys: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(StringSchema),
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
})

export const postV1XAmznDataexchangeAssetIdXAmznDataexchangeDataSetIdXAmznDataexchangeRevisionIdHandler =
  defineHandler({
    query: v.partial(v.object({ QueryStringParameters: v.record(v.string(), StringSchema) })),
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amzn-dataexchange-asset-id': v.string(),
      'x-amzn-dataexchange-data-set-id': v.string(),
      'x-amzn-dataexchange-http-method': v.optional(v.string()),
      'x-amzn-dataexchange-path': v.optional(v.string()),
      'x-amzn-dataexchange-revision-id': v.string(),
    }),
    json: v.partial(
      v.object({
        Body: v.pipe(v.string(), v.description('The request body.')),
        'x-amzn-dataexchange-header-': v.pipe(
          v.record(v.string(), StringSchema),
          v.description(
            'Any header value prefixed with x-amzn-dataexchange-header- will have that stripped before sending the Asset API request. Use this when you want to override a header that AWS Data Exchange uses. Alternatively, you can use the header without a prefix to the HTTP request.',
          ),
        ),
      }),
    ),
    response: SendApiAssetResponseSchema,
  })
