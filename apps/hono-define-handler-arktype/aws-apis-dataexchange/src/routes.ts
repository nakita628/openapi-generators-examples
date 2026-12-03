import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const ThrottlingExceptionSchema = type('unknown')

export type ThrottlingException = typeof ThrottlingExceptionSchema.infer

export const ConflictExceptionSchema = type('unknown')

export type ConflictException = typeof ConflictExceptionSchema.infer

export const ValidationExceptionSchema = type('unknown')

export type ValidationException = typeof ValidationExceptionSchema.infer

export const InternalServerExceptionSchema = type('unknown')

export type InternalServerException = typeof InternalServerExceptionSchema.infer

export const ArnSchema = type('string')

export type Arn = typeof ArnSchema.infer

export const AssetTypeSchema = type(
  "'S3_SNAPSHOT' | 'REDSHIFT_DATA_SHARE' | 'API_GATEWAY_API' | 'S3_DATA_ACCESS' | 'LAKE_FORMATION_DATA_PERMISSION'",
)

export type AssetType = typeof AssetTypeSchema.infer

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type Timestamp = typeof TimestampSchema.infer

export const DescriptionSchema = type('string')

export type Description = typeof DescriptionSchema.infer

export const IdSchema = type('string')

export type Id = typeof IdSchema.infer

export const NameSchema = type('string')

export type Name = typeof NameSchema.infer

export const OriginSchema = type("'OWNED' | 'ENTITLED'")

export type Origin = typeof OriginSchema.infer

export const StringSchema = type('string')

export type String = typeof StringSchema.infer

export const OriginDetailsSchema = type({
  ProductId: type(StringSchema).and(
    type('unknown').describe('The product ID of the origin of the data set.'),
  ),
}).describe('Details about the origin of the data set.')

export type OriginDetails = typeof OriginDetailsSchema.infer

export const MapOfStringSchema = type({ '[string]': StringSchema })

export type MapOfString = typeof MapOfStringSchema.infer

export const CreateDataSetResponseSchema = type({
  'Arn?': type(ArnSchema).and(type('unknown').describe('The ARN for the data set.')),
  'AssetType?': type(AssetTypeSchema).and(
    type('unknown').describe('The type of asset that is added to a data set.'),
  ),
  'CreatedAt?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time that the data set was created, in ISO 8601 format.',
    ),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('The description for the data set.'),
  ),
  'Id?': type(IdSchema).and(type('unknown').describe('The unique identifier for the data set.')),
  'Name?': type(NameSchema).and(type('unknown').describe('The name of the data set.')),
  'Origin?': type(OriginSchema).and(
    type('unknown').describe(
      'A property that defines the data set as OWNED by the account (for providers) or ENTITLED to the account (for subscribers).',
    ),
  ),
  'OriginDetails?': type(OriginDetailsSchema).and(
    type('unknown').describe(
      'If the origin of this data set is ENTITLED, includes the details for the product on AWS Marketplace.',
    ),
  ),
  'SourceId?': type(IdSchema).and(
    type('unknown').describe(
      'The data set ID of the owned data set corresponding to the entitled data set being viewed. This parameter is returned when a data set owner is viewing the entitled copy of its owned data set.',
    ),
  ),
  'Tags?': type(MapOfStringSchema).and(type('unknown').describe('The tags for the data set.')),
  'UpdatedAt?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time that the data set was last updated, in ISO 8601 format.',
    ),
  ),
})

export type CreateDataSetResponse = typeof CreateDataSetResponseSchema.infer

export const ServiceLimitExceededExceptionSchema = type('unknown')

export type ServiceLimitExceededException = typeof ServiceLimitExceededExceptionSchema.infer

export const AccessDeniedExceptionSchema = type('unknown')

export type AccessDeniedException = typeof AccessDeniedExceptionSchema.infer

export const ServerSideEncryptionTypesSchema = type("'aws:kms' | 'AES256'")

export type ServerSideEncryptionTypes = typeof ServerSideEncryptionTypesSchema.infer

export const ExportServerSideEncryptionSchema = type({
  'KmsKeyArn?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the AWS KMS key you want to use to encrypt the Amazon S3 objects. This parameter is required if you choose aws:kms as an encryption type.',
    ),
  ),
  Type: type(ServerSideEncryptionTypesSchema).and(
    type('unknown').describe(
      'The type of server side encryption used for encrypting the objects in Amazon S3.',
    ),
  ),
}).describe(
  'Encryption configuration of the export job. Includes the encryption type in addition to the AWS KMS key. The KMS key is only necessary if you chose the KMS encryption type.',
)

export type ExportServerSideEncryption = typeof ExportServerSideEncryptionSchema.infer

export const AutoExportRevisionDestinationEntrySchema = type({
  Bucket: type(StringSchema).and(
    type('unknown').describe('The Amazon S3 bucket that is the destination for the event action.'),
  ),
  'KeyPattern?': type(StringSchema).and(
    type('unknown').describe(
      'A string representing the pattern for generated names of the individual assets in the revision. For more information about key patterns, see <a href="https://docs.aws.amazon.com/data-exchange/latest/userguide/jobs.html#revision-export-keypatterns">Key patterns when exporting revisions</a>.',
    ),
  ),
}).describe(
  'A revision destination is the Amazon S3 bucket folder destination to where the export will be sent.',
)

export type AutoExportRevisionDestinationEntry =
  typeof AutoExportRevisionDestinationEntrySchema.infer

export const AutoExportRevisionToS3RequestDetailsSchema = type({
  'Encryption?': type(ExportServerSideEncryptionSchema).and(
    type('unknown').describe('Encryption configuration for the auto export job.'),
  ),
  RevisionDestination: type(AutoExportRevisionDestinationEntrySchema).and(
    type('unknown').describe(
      'A revision destination is the Amazon S3 bucket folder destination to where the export will be sent.',
    ),
  ),
}).describe('Details of the operation to be performed by the job.')

export type AutoExportRevisionToS3RequestDetails =
  typeof AutoExportRevisionToS3RequestDetailsSchema.infer

export const ActionSchema = type({
  'ExportRevisionToS3?': type(AutoExportRevisionToS3RequestDetailsSchema).and(
    type('unknown').describe('Details for the export revision to Amazon S3 action.'),
  ),
}).describe('What occurs after a certain event.')

export type Action = typeof ActionSchema.infer

export const RevisionPublishedSchema = type({
  DataSetId: type(IdSchema).and(
    type('unknown').describe('The data set ID of the published revision.'),
  ),
}).describe('Information about the published revision.')

export type RevisionPublished = typeof RevisionPublishedSchema.infer

export const EventSchema = type({
  'RevisionPublished?': type(RevisionPublishedSchema).and(
    type('unknown').describe('What occurs to start the revision publish action.'),
  ),
}).describe('What occurs to start an action.')

export type Event = typeof EventSchema.infer

export const CreateEventActionResponseSchema = type({
  'Action?': type(ActionSchema).and(type('unknown').describe('What occurs after a certain event.')),
  'Arn?': type(ArnSchema).and(type('unknown').describe('The ARN for the event action.')),
  'CreatedAt?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time that the event action was created, in ISO 8601 format.',
    ),
  ),
  'Event?': type(EventSchema).and(type('unknown').describe('What occurs to start an action.')),
  'Id?': type(IdSchema).and(
    type('unknown').describe('The unique identifier for the event action.'),
  ),
  'UpdatedAt?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time that the event action was last updated, in ISO 8601 format.',
    ),
  ),
})

export type CreateEventActionResponse = typeof CreateEventActionResponseSchema.infer

export const ExportAssetToSignedUrlResponseDetailsSchema = type({
  AssetId: type(IdSchema).and(
    type('unknown').describe(
      'The unique identifier for the asset associated with this export job.',
    ),
  ),
  DataSetId: type(IdSchema).and(
    type('unknown').describe(
      'The unique identifier for the data set associated with this export job.',
    ),
  ),
  RevisionId: type(IdSchema).and(
    type('unknown').describe(
      'The unique identifier for the revision associated with this export response.',
    ),
  ),
  'SignedUrl?': type(StringSchema).and(
    type('unknown').describe('The signed URL for the export request.'),
  ),
  'SignedUrlExpiresAt?': type(TimestampSchema).and(
    type('unknown').describe('The date and time that the signed URL expires, in ISO 8601 format.'),
  ),
}).describe('The details of the export to signed URL response.')

export type ExportAssetToSignedUrlResponseDetails =
  typeof ExportAssetToSignedUrlResponseDetailsSchema.infer

export const AssetDestinationEntrySchema = type({
  AssetId: type(IdSchema).and(type('unknown').describe('The unique identifier for the asset.')),
  Bucket: type(StringSchema).and(
    type('unknown').describe('The Amazon S3 bucket that is the destination for the asset.'),
  ),
  'Key?': type(StringSchema).and(
    type('unknown').describe('The name of the object in Amazon S3 for the asset.'),
  ),
}).describe('The destination for the asset.')

export type AssetDestinationEntry = typeof AssetDestinationEntrySchema.infer

export const ListOfAssetDestinationEntrySchema = type(AssetDestinationEntrySchema).array()

export type ListOfAssetDestinationEntry = typeof ListOfAssetDestinationEntrySchema.infer

export const ExportAssetsToS3ResponseDetailsSchema = type({
  AssetDestinations: type(ListOfAssetDestinationEntrySchema).and(
    type('unknown').describe('The destination in Amazon S3 where the asset is exported.'),
  ),
  DataSetId: type(IdSchema).and(
    type('unknown').describe(
      'The unique identifier for the data set associated with this export job.',
    ),
  ),
  'Encryption?': type(ExportServerSideEncryptionSchema).and(
    type('unknown').describe('Encryption configuration of the export job.'),
  ),
  RevisionId: type(IdSchema).and(
    type('unknown').describe(
      'The unique identifier for the revision associated with this export response.',
    ),
  ),
}).describe('Details about the export to Amazon S3 response.')

export type ExportAssetsToS3ResponseDetails = typeof ExportAssetsToS3ResponseDetailsSchema.infer

export const RevisionDestinationEntrySchema = type({
  Bucket: type(StringSchema).and(
    type('unknown').describe(
      'The Amazon S3 bucket that is the destination for the assets in the revision.',
    ),
  ),
  'KeyPattern?': type(StringSchema).and(
    type('unknown').describe(
      'A string representing the pattern for generated names of the individual assets in the revision. For more information about key patterns, see <a href="https://docs.aws.amazon.com/data-exchange/latest/userguide/jobs.html#revision-export-keypatterns">Key patterns when exporting revisions</a>.',
    ),
  ),
  RevisionId: type(IdSchema).and(
    type('unknown').describe('The unique identifier for the revision.'),
  ),
}).describe('The destination where the assets in the revision will be exported.')

export type RevisionDestinationEntry = typeof RevisionDestinationEntrySchema.infer

export const ListOfRevisionDestinationEntrySchema = type(RevisionDestinationEntrySchema).array()

export type ListOfRevisionDestinationEntry = typeof ListOfRevisionDestinationEntrySchema.infer

export const ExportRevisionsToS3ResponseDetailsSchema = type({
  DataSetId: type(IdSchema).and(
    type('unknown').describe(
      'The unique identifier for the data set associated with this export job.',
    ),
  ),
  'Encryption?': type(ExportServerSideEncryptionSchema).and(
    type('unknown').describe('Encryption configuration of the export job.'),
  ),
  RevisionDestinations: type(ListOfRevisionDestinationEntrySchema).and(
    type('unknown').describe('The destination in Amazon S3 where the revision is exported.'),
  ),
  'EventActionArn?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the event action.'),
  ),
}).describe('Details about the export revisions to Amazon S3 response.')

export type ExportRevisionsToS3ResponseDetails =
  typeof ExportRevisionsToS3ResponseDetailsSchema.infer

export const AssetNameSchema = type('string')

export type AssetName = typeof AssetNameSchema.infer

export const StringMin24Max24PatternAZaZ094AZaZ092AZaZ093Schema = type('string')
  .and(/(?:[A-Za-z0-9+\/]{4})*(?:[A-Za-z0-9+\/]{2}==|[A-Za-z0-9+\/]{3}=)?/)
  .narrow((data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters'))

export type StringMin24Max24PatternAZaZ094AZaZ092AZaZ093 =
  typeof StringMin24Max24PatternAZaZ094AZaZ092AZaZ093Schema.infer

export const ImportAssetFromSignedUrlResponseDetailsSchema = type({
  AssetName: type(AssetNameSchema).and(
    type('unknown').describe('The name for the asset associated with this import job.'),
  ),
  DataSetId: type(IdSchema).and(
    type('unknown').describe(
      'The unique identifier for the data set associated with this import job.',
    ),
  ),
  'Md5Hash?': type(StringMin24Max24PatternAZaZ094AZaZ092AZaZ093Schema).and(
    type('unknown').describe(
      'The Base64-encoded Md5 hash for the asset, used to ensure the integrity of the file at that location.',
    ),
  ),
  RevisionId: type(IdSchema).and(
    type('unknown').describe(
      'The unique identifier for the revision associated with this import response.',
    ),
  ),
  'SignedUrl?': type(StringSchema).and(type('unknown').describe('The signed URL.')),
  'SignedUrlExpiresAt?': type(TimestampSchema).and(
    type('unknown').describe(
      'The time and date at which the signed URL expires, in ISO 8601 format.',
    ),
  ),
}).describe(
  'The details in the response for an import request, including the signed URL and other information.',
)

export type ImportAssetFromSignedUrlResponseDetails =
  typeof ImportAssetFromSignedUrlResponseDetailsSchema.infer

export const AssetSourceEntrySchema = type({
  Bucket: type(StringSchema).and(
    type('unknown').describe("The Amazon S3 bucket that's part of the source of the asset."),
  ),
  Key: type(StringSchema).and(
    type('unknown').describe('The name of the object in Amazon S3 for the asset.'),
  ),
}).describe('The source of the assets.')

export type AssetSourceEntry = typeof AssetSourceEntrySchema.infer

export const ListOfAssetSourceEntrySchema = type(AssetSourceEntrySchema).array()

export type ListOfAssetSourceEntry = typeof ListOfAssetSourceEntrySchema.infer

export const ImportAssetsFromS3ResponseDetailsSchema = type({
  AssetSources: type(ListOfAssetSourceEntrySchema).and(
    type('unknown').describe('Is a list of Amazon S3 bucket and object key pairs.'),
  ),
  DataSetId: type(IdSchema).and(
    type('unknown').describe(
      'The unique identifier for the data set associated with this import job.',
    ),
  ),
  RevisionId: type(IdSchema).and(
    type('unknown').describe(
      'The unique identifier for the revision associated with this import response.',
    ),
  ),
}).describe('Details from an import from Amazon S3 response.')

export type ImportAssetsFromS3ResponseDetails = typeof ImportAssetsFromS3ResponseDetailsSchema.infer

export const RedshiftDataShareAssetSourceEntrySchema = type({
  DataShareArn: type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the datashare asset.'),
  ),
}).describe('The source of the Amazon Redshift datashare asset.')

export type RedshiftDataShareAssetSourceEntry = typeof RedshiftDataShareAssetSourceEntrySchema.infer

export const ListOfRedshiftDataShareAssetSourceEntrySchema = type(
  RedshiftDataShareAssetSourceEntrySchema,
).array()

export type ListOfRedshiftDataShareAssetSourceEntry =
  typeof ListOfRedshiftDataShareAssetSourceEntrySchema.infer

export const ImportAssetsFromRedshiftDataSharesResponseDetailsSchema = type({
  AssetSources: type(ListOfRedshiftDataShareAssetSourceEntrySchema).and(
    type('unknown').describe('A list of Amazon Redshift datashare asset sources.'),
  ),
  DataSetId: type(IdSchema).and(
    type('unknown').describe(
      'The unique identifier for the data set associated with this import job.',
    ),
  ),
  RevisionId: type(IdSchema).and(
    type('unknown').describe(
      'The unique identifier for the revision associated with this import job.',
    ),
  ),
}).describe('Details from an import from Amazon Redshift datashare response.')

export type ImportAssetsFromRedshiftDataSharesResponseDetails =
  typeof ImportAssetsFromRedshiftDataSharesResponseDetailsSchema.infer

export const ApiDescriptionSchema = type('string')

export type ApiDescription = typeof ApiDescriptionSchema.infer

export const ProtocolTypeSchema = type("'REST'")

export type ProtocolType = typeof ProtocolTypeSchema.infer

export const ImportAssetFromApiGatewayApiResponseDetailsSchema = type({
  'ApiDescription?': type(ApiDescriptionSchema).and(
    type('unknown').describe('The API description.'),
  ),
  ApiId: type(StringSchema).and(type('unknown').describe('The API ID.')),
  'ApiKey?': type(StringSchema).and(type('unknown').describe('The API key.')),
  ApiName: type(StringSchema).and(type('unknown').describe('The API name.')),
  ApiSpecificationMd5Hash: type(StringMin24Max24PatternAZaZ094AZaZ092AZaZ093Schema).and(
    type('unknown').describe(
      'The Base64-encoded Md5 hash for the API asset, used to ensure the integrity of the API at that location.',
    ),
  ),
  ApiSpecificationUploadUrl: type(StringSchema).and(
    type('unknown').describe('The upload URL of the API specification.'),
  ),
  ApiSpecificationUploadUrlExpiresAt: type(TimestampSchema).and(
    type('unknown').describe('The date and time that the upload URL expires, in ISO 8601 format.'),
  ),
  DataSetId: type(IdSchema).and(type('unknown').describe('The data set ID.')),
  ProtocolType: type(ProtocolTypeSchema).and(type('unknown').describe('The protocol type.')),
  RevisionId: type(IdSchema).and(type('unknown').describe('The revision ID.')),
  Stage: type(StringSchema).and(type('unknown').describe('The API stage.')),
}).describe('The response details.')

export type ImportAssetFromApiGatewayApiResponseDetails =
  typeof ImportAssetFromApiGatewayApiResponseDetailsSchema.infer

export const ListOfStringSchema = type(StringSchema).array()

export type ListOfString = typeof ListOfStringSchema.infer

export const KmsKeyArnSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type KmsKeyArn = typeof KmsKeyArnSchema.infer

export const KmsKeyToGrantSchema = type({
  KmsKeyArn: type(KmsKeyArnSchema).and(
    type('unknown').describe(
      'The AWS KMS CMK (Key Management System Customer Managed Key) used to encrypt S3 objects in the shared S3 Bucket. AWS Data exchange will create a KMS grant for each subscriber to allow them to access and decrypt their entitled data that is encrypted using this KMS key specified.',
    ),
  ),
}).describe(
  'The Amazon Resource Name (ARN) of the AWS KMS key used to encrypt the shared S3 objects.',
)

export type KmsKeyToGrant = typeof KmsKeyToGrantSchema.infer

export const ListOfKmsKeysToGrantSchema = type(type(KmsKeyToGrantSchema).array()).and(
  type('1 <= unknown[] <= 10'),
)

export type ListOfKmsKeysToGrant = typeof ListOfKmsKeysToGrantSchema.infer

export const S3DataAccessAssetSourceEntrySchema = type({
  Bucket: type(StringSchema).and(
    type('unknown').describe(
      'The Amazon S3 bucket used for hosting shared data in the Amazon S3 data access.',
    ),
  ),
  'KeyPrefixes?': type(ListOfStringSchema).and(
    type('unknown').describe(
      'Organizes Amazon S3 asset key prefixes stored in an Amazon S3 bucket.',
    ),
  ),
  'Keys?': type(ListOfStringSchema).and(
    type('unknown').describe('The keys used to create the Amazon S3 data access.'),
  ),
  'KmsKeysToGrant?': type(ListOfKmsKeysToGrantSchema).and(
    type('unknown').describe(
      'List of AWS KMS CMKs (Key Management System Customer Managed Keys) and ARNs used to encrypt S3 objects being shared in this S3 Data Access asset.',
    ),
  ),
}).describe('Source details for an Amazon S3 data access asset.')

export type S3DataAccessAssetSourceEntry = typeof S3DataAccessAssetSourceEntrySchema.infer

export const CreateS3DataAccessFromS3BucketResponseDetailsSchema = type({
  AssetSource: type(S3DataAccessAssetSourceEntrySchema).and(
    type('unknown').describe('Details about the asset source from an Amazon S3 bucket.'),
  ),
  DataSetId: type(IdSchema).and(
    type('unknown').describe('The unique identifier for this data set.'),
  ),
  RevisionId: type(IdSchema).and(
    type('unknown').describe('The unique identifier for the revision.'),
  ),
}).describe(
  'Details about the response of the operation to create an S3 data access from an S3 bucket.',
)

export type CreateS3DataAccessFromS3BucketResponseDetails =
  typeof CreateS3DataAccessFromS3BucketResponseDetailsSchema.infer

export const AwsAccountIdSchema = type('string')
  .and(/.*\/^[\d]{12}$\/.*/)
  .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'))

export type AwsAccountId = typeof AwsAccountIdSchema.infer

export const String2Schema = type('string')

export type String2 = typeof String2Schema.infer

export const ListOfLFTagValuesSchema = type(String2Schema).array()

export type ListOfLFTagValues = typeof ListOfLFTagValuesSchema.infer

export const LFTagSchema = type({
  TagKey: type(String2Schema).and(type('unknown').describe('The key name for the LF-tag.')),
  TagValues: type(ListOfLFTagValuesSchema).and(
    type('unknown').describe('A list of LF-tag values.'),
  ),
}).describe('A structure that allows an LF-admin to grant permissions on certain conditions.')

export type LFTag = typeof LFTagSchema.infer

export const ListOfLFTagsSchema = type(LFTagSchema).array()

export type ListOfLFTags = typeof ListOfLFTagsSchema.infer

export const DatabaseLFTagPolicyPermissionSchema = type("'DESCRIBE'")

export type DatabaseLFTagPolicyPermission = typeof DatabaseLFTagPolicyPermissionSchema.infer

export const ListOfDatabaseLFTagPolicyPermissionsSchema = type(
  DatabaseLFTagPolicyPermissionSchema,
).array()

export type ListOfDatabaseLFTagPolicyPermissions =
  typeof ListOfDatabaseLFTagPolicyPermissionsSchema.infer

export const DatabaseLFTagPolicyAndPermissionsSchema = type({
  Expression: type(ListOfLFTagsSchema).and(
    type('unknown').describe('A list of LF-tag conditions that apply to database resources.'),
  ),
  Permissions: type(ListOfDatabaseLFTagPolicyPermissionsSchema).and(
    type('unknown').describe('The permissions granted to subscribers on database resources.'),
  ),
}).describe('The LF-tag policy and permissions for database resources.')

export type DatabaseLFTagPolicyAndPermissions = typeof DatabaseLFTagPolicyAndPermissionsSchema.infer

export const TableTagPolicyLFPermissionSchema = type("'DESCRIBE' | 'SELECT'")

export type TableTagPolicyLFPermission = typeof TableTagPolicyLFPermissionSchema.infer

export const ListOfTableTagPolicyLFPermissionsSchema = type(
  TableTagPolicyLFPermissionSchema,
).array()

export type ListOfTableTagPolicyLFPermissions = typeof ListOfTableTagPolicyLFPermissionsSchema.infer

export const TableLFTagPolicyAndPermissionsSchema = type({
  Expression: type(ListOfLFTagsSchema).and(
    type('unknown').describe('A list of LF-tag conditions that apply to table resources.'),
  ),
  Permissions: type(ListOfTableTagPolicyLFPermissionsSchema).and(
    type('unknown').describe('The permissions granted to subscribers on table resources.'),
  ),
}).describe('The LF-tag policy and permissions that apply to table resources.')

export type TableLFTagPolicyAndPermissions = typeof TableLFTagPolicyAndPermissionsSchema.infer

export const RoleArnSchema = type('string').and(/arn:aws:iam::(\d{12}):role\/.+/)

export type RoleArn = typeof RoleArnSchema.infer

export const ImportAssetsFromLakeFormationTagPolicyResponseDetailsSchema = type({
  CatalogId: type(AwsAccountIdSchema).and(
    type('unknown').describe('The identifier for the AWS Glue Data Catalog.'),
  ),
  'Database?': type(DatabaseLFTagPolicyAndPermissionsSchema).and(
    type('unknown').describe('A structure for the database object.'),
  ),
  'Table?': type(TableLFTagPolicyAndPermissionsSchema).and(
    type('unknown').describe('A structure for the table object.'),
  ),
  RoleArn: type(RoleArnSchema).and(
    type('unknown').describe(
      "The IAM role's ARN that allows AWS Data Exchange to assume the role and grant and revoke permissions to AWS Lake Formation data permissions.",
    ),
  ),
  DataSetId: type(IdSchema).and(
    type('unknown').describe(
      'The unique identifier for the data set associated with this import job.',
    ),
  ),
  RevisionId: type(IdSchema).and(
    type('unknown').describe(
      'The unique identifier for the revision associated with this import job.',
    ),
  ),
}).describe('Details from an import AWS Lake Formation tag policy job response.')

export type ImportAssetsFromLakeFormationTagPolicyResponseDetails =
  typeof ImportAssetsFromLakeFormationTagPolicyResponseDetailsSchema.infer

export const ResponseDetailsSchema = type({
  'ExportAssetToSignedUrl?': type(ExportAssetToSignedUrlResponseDetailsSchema).and(
    type('unknown').describe('Details for the export to signed URL response.'),
  ),
  'ExportAssetsToS3?': type(ExportAssetsToS3ResponseDetailsSchema).and(
    type('unknown').describe('Details for the export to Amazon S3 response.'),
  ),
  'ExportRevisionsToS3?': type(ExportRevisionsToS3ResponseDetailsSchema).and(
    type('unknown').describe('Details for the export revisions to Amazon S3 response.'),
  ),
  'ImportAssetFromSignedUrl?': type(ImportAssetFromSignedUrlResponseDetailsSchema).and(
    type('unknown').describe('Details for the import from signed URL response.'),
  ),
  'ImportAssetsFromS3?': type(ImportAssetsFromS3ResponseDetailsSchema).and(
    type('unknown').describe('Details for the import from Amazon S3 response.'),
  ),
  'ImportAssetsFromRedshiftDataShares?': type(
    ImportAssetsFromRedshiftDataSharesResponseDetailsSchema,
  ).and(
    type('unknown').describe('Details from an import from Amazon Redshift datashare response.'),
  ),
  'ImportAssetFromApiGatewayApi?': type(ImportAssetFromApiGatewayApiResponseDetailsSchema).and(
    type('unknown').describe('The response details.'),
  ),
  'CreateS3DataAccessFromS3Bucket?': type(CreateS3DataAccessFromS3BucketResponseDetailsSchema).and(
    type('unknown').describe('Response details from the CreateS3DataAccessFromS3Bucket job.'),
  ),
  'ImportAssetsFromLakeFormationTagPolicy?': type(
    ImportAssetsFromLakeFormationTagPolicyResponseDetailsSchema,
  ).and(
    type('unknown').describe(
      'Response details from the ImportAssetsFromLakeFormationTagPolicy job.',
    ),
  ),
}).describe('Details for the response.')

export type ResponseDetails = typeof ResponseDetailsSchema.infer

export const CodeSchema = type(
  "'ACCESS_DENIED_EXCEPTION' | 'INTERNAL_SERVER_EXCEPTION' | 'MALWARE_DETECTED' | 'RESOURCE_NOT_FOUND_EXCEPTION' | 'SERVICE_QUOTA_EXCEEDED_EXCEPTION' | 'VALIDATION_EXCEPTION' | 'MALWARE_SCAN_ENCRYPTED_FILE'",
)

export type Code = typeof CodeSchema.infer

export const ImportAssetFromSignedUrlJobErrorDetailsSchema = type({
  AssetName: type(AssetNameSchema).and(type('unknown').describe('Details about the job error.')),
}).describe('Details about the job error.')

export type ImportAssetFromSignedUrlJobErrorDetails =
  typeof ImportAssetFromSignedUrlJobErrorDetailsSchema.infer

export const DetailsSchema = type({
  'ImportAssetFromSignedUrlJobErrorDetails?': type(
    ImportAssetFromSignedUrlJobErrorDetailsSchema,
  ).and(type('unknown').describe('Information about the job error.')),
  'ImportAssetsFromS3JobErrorDetails?': type(ListOfAssetSourceEntrySchema).and(
    type('unknown').describe('Details about the job error.'),
  ),
}).describe('Information about the job error.')

export type Details = typeof DetailsSchema.infer

export const JobErrorLimitNameSchema = type(
  "'Assets per revision' | 'Asset size in GB' | 'Amazon Redshift datashare assets per revision' | 'AWS Lake Formation data permission assets per revision' | 'Amazon S3 data access assets per revision'",
)

export type JobErrorLimitName = typeof JobErrorLimitNameSchema.infer

export const DoubleSchema = type('number')

export type Double = typeof DoubleSchema.infer

export const JobErrorResourceTypesSchema = type("'REVISION' | 'ASSET' | 'DATA_SET'")

export type JobErrorResourceTypes = typeof JobErrorResourceTypesSchema.infer

export const JobErrorSchema = type({
  Code: type(CodeSchema).and(type('unknown').describe('The code for the job error.')),
  'Details?': type(DetailsSchema).and(type('unknown').describe('The details about the job error.')),
  'LimitName?': type(JobErrorLimitNameSchema).and(
    type('unknown').describe('The name of the limit that was reached.'),
  ),
  'LimitValue?': type(DoubleSchema).and(
    type('unknown').describe('The value of the exceeded limit.'),
  ),
  Message: type(StringSchema).and(
    type('unknown').describe('The message related to the job error.'),
  ),
  'ResourceId?': type(StringSchema).and(
    type('unknown').describe('The unique identifier for the resource related to the error.'),
  ),
  'ResourceType?': type(JobErrorResourceTypesSchema).and(
    type('unknown').describe('The type of resource related to the error.'),
  ),
}).describe('An error that occurred with the job request.')

export type JobError = typeof JobErrorSchema.infer

export const ListOfJobErrorSchema = type(JobErrorSchema).array()

export type ListOfJobError = typeof ListOfJobErrorSchema.infer

export const StateSchema = type(
  "'WAITING' | 'IN_PROGRESS' | 'ERROR' | 'COMPLETED' | 'CANCELLED' | 'TIMED_OUT'",
)

export type State = typeof StateSchema.infer

export const TypeSchema = type(
  "'IMPORT_ASSETS_FROM_S3' | 'IMPORT_ASSET_FROM_SIGNED_URL' | 'EXPORT_ASSETS_TO_S3' | 'EXPORT_ASSET_TO_SIGNED_URL' | 'EXPORT_REVISIONS_TO_S3' | 'IMPORT_ASSETS_FROM_REDSHIFT_DATA_SHARES' | 'IMPORT_ASSET_FROM_API_GATEWAY_API' | 'CREATE_S3_DATA_ACCESS_FROM_S3_BUCKET' | 'IMPORT_ASSETS_FROM_LAKE_FORMATION_TAG_POLICY'",
)

export type Type = typeof TypeSchema.infer

export const CreateJobResponseSchema = type({
  'Arn?': type(ArnSchema).and(type('unknown').describe('The ARN for the job.')),
  'CreatedAt?': type(TimestampSchema).and(
    type('unknown').describe('The date and time that the job was created, in ISO 8601 format.'),
  ),
  'Details?': type(ResponseDetailsSchema).and(type('unknown').describe('Details about the job.')),
  'Errors?': type(ListOfJobErrorSchema).and(
    type('unknown').describe('The errors associated with jobs.'),
  ),
  'Id?': type(IdSchema).and(type('unknown').describe('The unique identifier for the job.')),
  'State?': type(StateSchema).and(type('unknown').describe('The state of the job.')),
  'Type?': type(TypeSchema).and(type('unknown').describe('The job type.')),
  'UpdatedAt?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time that the job was last updated, in ISO 8601 format.',
    ),
  ),
})

export type CreateJobResponse = typeof CreateJobResponseSchema.infer

export const ExportAssetToSignedUrlRequestDetailsSchema = type({
  AssetId: type(IdSchema).and(
    type('unknown').describe(
      'The unique identifier for the asset that is exported to a signed URL.',
    ),
  ),
  DataSetId: type(IdSchema).and(
    type('unknown').describe(
      'The unique identifier for the data set associated with this export job.',
    ),
  ),
  RevisionId: type(IdSchema).and(
    type('unknown').describe(
      'The unique identifier for the revision associated with this export request.',
    ),
  ),
}).describe('Details of the operation to be performed by the job.')

export type ExportAssetToSignedUrlRequestDetails =
  typeof ExportAssetToSignedUrlRequestDetailsSchema.infer

export const ExportAssetsToS3RequestDetailsSchema = type({
  AssetDestinations: type(ListOfAssetDestinationEntrySchema).and(
    type('unknown').describe('The destination for the asset.'),
  ),
  DataSetId: type(IdSchema).and(
    type('unknown').describe(
      'The unique identifier for the data set associated with this export job.',
    ),
  ),
  'Encryption?': type(ExportServerSideEncryptionSchema).and(
    type('unknown').describe('Encryption configuration for the export job.'),
  ),
  RevisionId: type(IdSchema).and(
    type('unknown').describe(
      'The unique identifier for the revision associated with this export request.',
    ),
  ),
}).describe('Details of the operation to be performed by the job.')

export type ExportAssetsToS3RequestDetails = typeof ExportAssetsToS3RequestDetailsSchema.infer

export const ExportRevisionsToS3RequestDetailsSchema = type({
  DataSetId: type(IdSchema).and(
    type('unknown').describe(
      'The unique identifier for the data set associated with this export job.',
    ),
  ),
  'Encryption?': type(ExportServerSideEncryptionSchema).and(
    type('unknown').describe('Encryption configuration for the export job.'),
  ),
  RevisionDestinations: type(ListOfRevisionDestinationEntrySchema).and(
    type('unknown').describe('The destination for the revision.'),
  ),
}).describe('Details of the operation to be performed by the job.')

export type ExportRevisionsToS3RequestDetails = typeof ExportRevisionsToS3RequestDetailsSchema.infer

export const ImportAssetFromSignedUrlRequestDetailsSchema = type({
  AssetName: type(AssetNameSchema).and(
    type('unknown').describe(
      'The name of the asset. When importing from Amazon S3, the Amazon S3 object key is used as the asset name.',
    ),
  ),
  DataSetId: type(IdSchema).and(
    type('unknown').describe(
      'The unique identifier for the data set associated with this import job.',
    ),
  ),
  Md5Hash: type(StringMin24Max24PatternAZaZ094AZaZ092AZaZ093Schema).and(
    type('unknown').describe(
      'The Base64-encoded Md5 hash for the asset, used to ensure the integrity of the file at that location.',
    ),
  ),
  RevisionId: type(IdSchema).and(
    type('unknown').describe(
      'The unique identifier for the revision associated with this import request.',
    ),
  ),
}).describe('Details of the operation to be performed by the job.')

export type ImportAssetFromSignedUrlRequestDetails =
  typeof ImportAssetFromSignedUrlRequestDetailsSchema.infer

export const ImportAssetsFromS3RequestDetailsSchema = type({
  AssetSources: type(ListOfAssetSourceEntrySchema).and(
    type('unknown').describe('Is a list of Amazon S3 bucket and object key pairs.'),
  ),
  DataSetId: type(IdSchema).and(
    type('unknown').describe(
      'The unique identifier for the data set associated with this import job.',
    ),
  ),
  RevisionId: type(IdSchema).and(
    type('unknown').describe(
      'The unique identifier for the revision associated with this import request.',
    ),
  ),
}).describe('Details of the operation to be performed by the job.')

export type ImportAssetsFromS3RequestDetails = typeof ImportAssetsFromS3RequestDetailsSchema.infer

export const ImportAssetsFromRedshiftDataSharesRequestDetailsSchema = type({
  AssetSources: type(ListOfRedshiftDataShareAssetSourceEntrySchema).and(
    type('unknown').describe('A list of Amazon Redshift datashare assets.'),
  ),
  DataSetId: type(IdSchema).and(
    type('unknown').describe(
      'The unique identifier for the data set associated with this import job.',
    ),
  ),
  RevisionId: type(IdSchema).and(
    type('unknown').describe(
      'The unique identifier for the revision associated with this import job.',
    ),
  ),
}).describe('Details from an import from Amazon Redshift datashare request.')

export type ImportAssetsFromRedshiftDataSharesRequestDetails =
  typeof ImportAssetsFromRedshiftDataSharesRequestDetailsSchema.infer

export const ImportAssetFromApiGatewayApiRequestDetailsSchema = type({
  'ApiDescription?': type(ApiDescriptionSchema).and(
    type('unknown').describe('The API description. Markdown supported.'),
  ),
  ApiId: type(StringSchema).and(type('unknown').describe('The API Gateway API ID.')),
  'ApiKey?': type(StringSchema).and(type('unknown').describe('The API Gateway API key.')),
  ApiName: type(StringSchema).and(type('unknown').describe('The API name.')),
  ApiSpecificationMd5Hash: type(StringMin24Max24PatternAZaZ094AZaZ092AZaZ093Schema).and(
    type('unknown').describe(
      'The Base64-encoded MD5 hash of the OpenAPI 3.0 JSON API specification file. It is used to ensure the integrity of the file.',
    ),
  ),
  DataSetId: type(IdSchema).and(type('unknown').describe('The data set ID.')),
  ProtocolType: type(ProtocolTypeSchema).and(type('unknown').describe('The protocol type.')),
  RevisionId: type(IdSchema).and(type('unknown').describe('The revision ID.')),
  Stage: type(StringSchema).and(type('unknown').describe('The API stage.')),
}).describe('The request details.')

export type ImportAssetFromApiGatewayApiRequestDetails =
  typeof ImportAssetFromApiGatewayApiRequestDetailsSchema.infer

export const CreateS3DataAccessFromS3BucketRequestDetailsSchema = type({
  AssetSource: type(S3DataAccessAssetSourceEntrySchema).and(
    type('unknown').describe('Details about the S3 data access source asset.'),
  ),
  DataSetId: type(IdSchema).and(
    type('unknown').describe(
      'The unique identifier for the data set associated with the creation of this Amazon S3 data access.',
    ),
  ),
  RevisionId: type(IdSchema).and(type('unknown').describe('The unique identifier for a revision.')),
}).describe('Details of the operation to create an Amazon S3 data access from an S3 bucket.')

export type CreateS3DataAccessFromS3BucketRequestDetails =
  typeof CreateS3DataAccessFromS3BucketRequestDetailsSchema.infer

export const ImportAssetsFromLakeFormationTagPolicyRequestDetailsSchema = type({
  CatalogId: type(AwsAccountIdSchema).and(
    type('unknown').describe('The identifier for the AWS Glue Data Catalog.'),
  ),
  'Database?': type(DatabaseLFTagPolicyAndPermissionsSchema).and(
    type('unknown').describe('A structure for the database object.'),
  ),
  'Table?': type(TableLFTagPolicyAndPermissionsSchema).and(
    type('unknown').describe('A structure for the table object.'),
  ),
  RoleArn: type(RoleArnSchema).and(
    type('unknown').describe(
      "The IAM role's ARN that allows AWS Data Exchange to assume the role and grant and revoke permissions of subscribers to AWS Lake Formation data permissions.",
    ),
  ),
  DataSetId: type(IdSchema).and(
    type('unknown').describe(
      'The unique identifier for the data set associated with this import job.',
    ),
  ),
  RevisionId: type(IdSchema).and(
    type('unknown').describe(
      'The unique identifier for the revision associated with this import job.',
    ),
  ),
}).describe('Details about the assets imported from an AWS Lake Formation tag policy request.')

export type ImportAssetsFromLakeFormationTagPolicyRequestDetails =
  typeof ImportAssetsFromLakeFormationTagPolicyRequestDetailsSchema.infer

export const StringMin0Max16384Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters'))

export type StringMin0Max16384 = typeof StringMin0Max16384Schema.infer

export const BooleanSchema = type('boolean')

export type Boolean = typeof BooleanSchema.infer

export const StringMin10Max512Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 10 || ctx.mustBe('at least 10 characters'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type StringMin10Max512 = typeof StringMin10Max512Schema.infer

export const CreateRevisionResponseSchema = type({
  'Arn?': type(ArnSchema).and(type('unknown').describe('The ARN for the revision.')),
  'Comment?': type(StringMin0Max16384Schema).and(
    type('unknown').describe('An optional comment about the revision.'),
  ),
  'CreatedAt?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time that the revision was created, in ISO 8601 format.',
    ),
  ),
  'DataSetId?': type(IdSchema).and(
    type('unknown').describe(
      'The unique identifier for the data set associated with the data set revision.',
    ),
  ),
  'Finalized?': type(BooleanSchema).and(
    type('unknown').describe(
      "To publish a revision to a data set in a product, the revision must first be finalized. Finalizing a revision tells AWS Data Exchange that your changes to the assets in the revision are complete. After it's in this read-only state, you can publish the revision to your products. Finalized revisions can be published through the AWS Data Exchange console or the AWS Marketplace Catalog API, using the StartChangeSet AWS Marketplace Catalog API action. When using the API, revisions are uniquely identified by their ARN.",
    ),
  ),
  'Id?': type(IdSchema).and(type('unknown').describe('The unique identifier for the revision.')),
  'SourceId?': type(IdSchema).and(
    type('unknown').describe(
      'The revision ID of the owned revision corresponding to the entitled revision being viewed. This parameter is returned when a revision owner is viewing the entitled copy of its owned revision.',
    ),
  ),
  'Tags?': type(MapOfStringSchema).and(type('unknown').describe('The tags for the revision.')),
  'UpdatedAt?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time that the revision was last updated, in ISO 8601 format.',
    ),
  ),
  'RevocationComment?': type(StringMin10Max512Schema).and(
    type('unknown').describe(
      'A required comment to inform subscribers of the reason their access to the revision was revoked.',
    ),
  ),
  'Revoked?': type(BooleanSchema).and(
    type('unknown').describe(
      "A status indicating that subscribers' access to the revision was revoked.",
    ),
  ),
  'RevokedAt?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time that the revision was revoked, in ISO 8601 format.',
    ),
  ),
})

export type CreateRevisionResponse = typeof CreateRevisionResponseSchema.infer

export const DoubleMin0Schema = type('number')

export type DoubleMin0 = typeof DoubleMin0Schema.infer

export const S3SnapshotAssetSchema = type({
  Size: type(DoubleMin0Schema).and(
    type('unknown').describe('The size of the Amazon S3 object that is the object.'),
  ),
}).describe('The Amazon S3 object that is the asset.')

export type S3SnapshotAsset = typeof S3SnapshotAssetSchema.infer

export const RedshiftDataShareAssetSchema = type({
  Arn: type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the datashare asset.'),
  ),
}).describe('The Amazon Redshift datashare asset.')

export type RedshiftDataShareAsset = typeof RedshiftDataShareAssetSchema.infer

export const ApiGatewayApiAssetSchema = type({
  'ApiDescription?': type(ApiDescriptionSchema).and(
    type('unknown').describe('The API description of the API asset.'),
  ),
  'ApiEndpoint?': type(StringSchema).and(
    type('unknown').describe('The API endpoint of the API asset.'),
  ),
  'ApiId?': type(StringSchema).and(
    type('unknown').describe('The unique identifier of the API asset.'),
  ),
  'ApiKey?': type(StringSchema).and(type('unknown').describe('The API key of the API asset.')),
  'ApiName?': type(StringSchema).and(type('unknown').describe('The API name of the API asset.')),
  'ApiSpecificationDownloadUrl?': type(StringSchema).and(
    type('unknown').describe('The download URL of the API specification of the API asset.'),
  ),
  'ApiSpecificationDownloadUrlExpiresAt?': type(TimestampSchema).and(
    type('unknown').describe('The date and time that the upload URL expires, in ISO 8601 format.'),
  ),
  'ProtocolType?': type(ProtocolTypeSchema).and(
    type('unknown').describe('The protocol type of the API asset.'),
  ),
  'Stage?': type(StringSchema).and(type('unknown').describe('The stage of the API asset.')),
}).describe('The API Gateway API that is the asset.')

export type ApiGatewayApiAsset = typeof ApiGatewayApiAssetSchema.infer

export const S3DataAccessAssetSchema = type({
  Bucket: type(StringSchema).and(
    type('unknown').describe(
      'The Amazon S3 bucket hosting data to be shared in the S3 data access.',
    ),
  ),
  'KeyPrefixes?': type(ListOfStringSchema).and(
    type('unknown').describe(
      'The Amazon S3 bucket used for hosting shared data in the Amazon S3 data access.',
    ),
  ),
  'Keys?': type(ListOfStringSchema).and(
    type('unknown').describe('S3 keys made available using this asset.'),
  ),
  'S3AccessPointAlias?': type(StringSchema).and(
    type('unknown').describe(
      'The automatically-generated bucket-style alias for your Amazon S3 Access Point. Customers can access their entitled data using the S3 Access Point alias.',
    ),
  ),
  'S3AccessPointArn?': type(StringSchema).and(
    type('unknown').describe(
      'The ARN for your Amazon S3 Access Point. Customers can also access their entitled data using the S3 Access Point ARN.',
    ),
  ),
  'KmsKeysToGrant?': type(ListOfKmsKeysToGrantSchema).and(
    type('unknown').describe(
      ' List of AWS KMS CMKs (Key Management System Customer Managed Keys) and ARNs used to encrypt S3 objects being shared in this S3 Data Access asset. Providers must include all AWS KMS keys used to encrypt these shared S3 objects.',
    ),
  ),
}).describe('The Amazon S3 data access that is the asset.')

export type S3DataAccessAsset = typeof S3DataAccessAssetSchema.infer

export const LFResourceTypeSchema = type("'TABLE' | 'DATABASE'")

export type LFResourceType = typeof LFResourceTypeSchema.infer

export const DatabaseLFTagPolicySchema = type({
  Expression: type(ListOfLFTagsSchema).and(
    type('unknown').describe('A list of LF-tag conditions that apply to database resources.'),
  ),
}).describe('The LF-tag policy for database resources.')

export type DatabaseLFTagPolicy = typeof DatabaseLFTagPolicySchema.infer

export const TableLFTagPolicySchema = type({
  Expression: type(ListOfLFTagsSchema).and(
    type('unknown').describe('A list of LF-tag conditions that apply to table resources.'),
  ),
}).describe('The LF-tag policy for a table resource.')

export type TableLFTagPolicy = typeof TableLFTagPolicySchema.infer

export const LFResourceDetailsSchema = type({
  'Database?': type(DatabaseLFTagPolicySchema).and(
    type('unknown').describe(
      'Details about the database resource included in the AWS Lake Formation data permission.',
    ),
  ),
  'Table?': type(TableLFTagPolicySchema).and(
    type('unknown').describe(
      'Details about the table resource included in the AWS Lake Formation data permission.',
    ),
  ),
}).describe(
  'Details about the AWS Lake Formation resource (Table or Database) included in the AWS Lake Formation data permission.',
)

export type LFResourceDetails = typeof LFResourceDetailsSchema.infer

export const LFTagPolicyDetailsSchema = type({
  CatalogId: type(AwsAccountIdSchema).and(
    type('unknown').describe('The identifier for the AWS Glue Data Catalog.'),
  ),
  ResourceType: type(LFResourceTypeSchema).and(
    type('unknown').describe('The resource type for which the LF-tag policy applies.'),
  ),
  ResourceDetails: type(LFResourceDetailsSchema).and(
    type('unknown').describe(
      'Details for the Lake Formation Resources included in the LF-tag policy.',
    ),
  ),
}).describe('Details about the LF-tag policy.')

export type LFTagPolicyDetails = typeof LFTagPolicyDetailsSchema.infer

export const LakeFormationDataPermissionDetailsSchema = type({
  'LFTagPolicy?': type(LFTagPolicyDetailsSchema).and(
    type('unknown').describe('Details about the LF-tag policy.'),
  ),
}).describe('Details about the AWS Lake Formation data permission.')

export type LakeFormationDataPermissionDetails =
  typeof LakeFormationDataPermissionDetailsSchema.infer

export const LakeFormationDataPermissionTypeSchema = type("'LFTagPolicy'")

export type LakeFormationDataPermissionType = typeof LakeFormationDataPermissionTypeSchema.infer

export const LFPermissionSchema = type("'DESCRIBE' | 'SELECT'")

export type LFPermission = typeof LFPermissionSchema.infer

export const ListOfLFPermissionsSchema = type(LFPermissionSchema).array()

export type ListOfLFPermissions = typeof ListOfLFPermissionsSchema.infer

export const LakeFormationDataPermissionAssetSchema = type({
  LakeFormationDataPermissionDetails: type(LakeFormationDataPermissionDetailsSchema).and(
    type('unknown').describe('Details about the AWS Lake Formation data permission.'),
  ),
  LakeFormationDataPermissionType: type(LakeFormationDataPermissionTypeSchema).and(
    type('unknown').describe('The data permission type.'),
  ),
  Permissions: type(ListOfLFPermissionsSchema).and(
    type('unknown').describe('The permissions granted to the subscribers on the resource.'),
  ),
  'RoleArn?': type(RoleArnSchema).and(
    type('unknown').describe(
      "The IAM role's ARN that allows AWS Data Exchange to assume the role and grant and revoke permissions to AWS Lake Formation data permissions.",
    ),
  ),
}).describe('The AWS Lake Formation data permission asset.')

export type LakeFormationDataPermissionAsset = typeof LakeFormationDataPermissionAssetSchema.infer

export const AssetDetailsSchema = type({
  'S3SnapshotAsset?': type(S3SnapshotAssetSchema).and(
    type('unknown').describe('The Amazon S3 object that is the asset.'),
  ),
  'RedshiftDataShareAsset?': type(RedshiftDataShareAssetSchema).and(
    type('unknown').describe('The Amazon Redshift datashare that is the asset.'),
  ),
  'ApiGatewayApiAsset?': type(ApiGatewayApiAssetSchema).and(
    type('unknown').describe('Information about the API Gateway API asset.'),
  ),
  'S3DataAccessAsset?': type(S3DataAccessAssetSchema).and(
    type('unknown').describe('The Amazon S3 data access that is the asset.'),
  ),
  'LakeFormationDataPermissionAsset?': type(LakeFormationDataPermissionAssetSchema).and(
    type('unknown').describe('The AWS Lake Formation data permission that is the asset.'),
  ),
}).describe('Details about the asset.')

export type AssetDetails = typeof AssetDetailsSchema.infer

export const GetAssetResponseSchema = type({
  'Arn?': type(ArnSchema).and(type('unknown').describe('The ARN for the asset.')),
  'AssetDetails?': type(AssetDetailsSchema).and(
    type('unknown').describe('Details about the asset.'),
  ),
  'AssetType?': type(AssetTypeSchema).and(
    type('unknown').describe('The type of asset that is added to a data set.'),
  ),
  'CreatedAt?': type(TimestampSchema).and(
    type('unknown').describe('The date and time that the asset was created, in ISO 8601 format.'),
  ),
  'DataSetId?': type(IdSchema).and(
    type('unknown').describe('The unique identifier for the data set associated with this asset.'),
  ),
  'Id?': type(IdSchema).and(type('unknown').describe('The unique identifier for the asset.')),
  'Name?': type(AssetNameSchema).and(
    type('unknown').describe(
      'The name of the asset. When importing from Amazon S3, the Amazon S3 object key is used as the asset name. When exporting to Amazon S3, the asset name is used as default target Amazon S3 object key. When importing from Amazon API Gateway API, the API name is used as the asset name. When importing from Amazon Redshift, the datashare name is used as the asset name. When importing from AWS Lake Formation, the static values of "Database(s) included in the LF-tag policy" or "Table(s) included in the LF-tag policy" are used as the asset name.',
    ),
  ),
  'RevisionId?': type(IdSchema).and(
    type('unknown').describe('The unique identifier for the revision associated with this asset.'),
  ),
  'SourceId?': type(IdSchema).and(
    type('unknown').describe(
      'The asset ID of the owned asset corresponding to the entitled asset being viewed. This parameter is returned when an asset owner is viewing the entitled copy of its owned asset.',
    ),
  ),
  'UpdatedAt?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time that the asset was last updated, in ISO 8601 format.',
    ),
  ),
})

export type GetAssetResponse = typeof GetAssetResponseSchema.infer

export const GetDataSetResponseSchema = type({
  'Arn?': type(ArnSchema).and(type('unknown').describe('The ARN for the data set.')),
  'AssetType?': type(AssetTypeSchema).and(
    type('unknown').describe('The type of asset that is added to a data set.'),
  ),
  'CreatedAt?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time that the data set was created, in ISO 8601 format.',
    ),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('The description for the data set.'),
  ),
  'Id?': type(IdSchema).and(type('unknown').describe('The unique identifier for the data set.')),
  'Name?': type(NameSchema).and(type('unknown').describe('The name of the data set.')),
  'Origin?': type(OriginSchema).and(
    type('unknown').describe(
      'A property that defines the data set as OWNED by the account (for providers) or ENTITLED to the account (for subscribers).',
    ),
  ),
  'OriginDetails?': type(OriginDetailsSchema).and(
    type('unknown').describe(
      'If the origin of this data set is ENTITLED, includes the details for the product on AWS Marketplace.',
    ),
  ),
  'SourceId?': type(IdSchema).and(
    type('unknown').describe(
      'The data set ID of the owned data set corresponding to the entitled data set being viewed. This parameter is returned when a data set owner is viewing the entitled copy of its owned data set.',
    ),
  ),
  'Tags?': type(MapOfStringSchema).and(type('unknown').describe('The tags for the data set.')),
  'UpdatedAt?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time that the data set was last updated, in ISO 8601 format.',
    ),
  ),
})

export type GetDataSetResponse = typeof GetDataSetResponseSchema.infer

export const GetEventActionResponseSchema = type({
  'Action?': type(ActionSchema).and(type('unknown').describe('What occurs after a certain event.')),
  'Arn?': type(ArnSchema).and(type('unknown').describe('The ARN for the event action.')),
  'CreatedAt?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time that the event action was created, in ISO 8601 format.',
    ),
  ),
  'Event?': type(EventSchema).and(type('unknown').describe('What occurs to start an action.')),
  'Id?': type(IdSchema).and(
    type('unknown').describe('The unique identifier for the event action.'),
  ),
  'UpdatedAt?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time that the event action was last updated, in ISO 8601 format.',
    ),
  ),
})

export type GetEventActionResponse = typeof GetEventActionResponseSchema.infer

export const GetJobResponseSchema = type({
  'Arn?': type(ArnSchema).and(type('unknown').describe('The ARN for the job.')),
  'CreatedAt?': type(TimestampSchema).and(
    type('unknown').describe('The date and time that the job was created, in ISO 8601 format.'),
  ),
  'Details?': type(ResponseDetailsSchema).and(type('unknown').describe('Details about the job.')),
  'Errors?': type(ListOfJobErrorSchema).and(
    type('unknown').describe('The errors associated with jobs.'),
  ),
  'Id?': type(IdSchema).and(type('unknown').describe('The unique identifier for the job.')),
  'State?': type(StateSchema).and(type('unknown').describe('The state of the job.')),
  'Type?': type(TypeSchema).and(type('unknown').describe('The job type.')),
  'UpdatedAt?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time that the job was last updated, in ISO 8601 format.',
    ),
  ),
})

export type GetJobResponse = typeof GetJobResponseSchema.infer

export const GetRevisionResponseSchema = type({
  'Arn?': type(ArnSchema).and(type('unknown').describe('The ARN for the revision.')),
  'Comment?': type(StringMin0Max16384Schema).and(
    type('unknown').describe('An optional comment about the revision.'),
  ),
  'CreatedAt?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time that the revision was created, in ISO 8601 format.',
    ),
  ),
  'DataSetId?': type(IdSchema).and(
    type('unknown').describe(
      'The unique identifier for the data set associated with the data set revision.',
    ),
  ),
  'Finalized?': type(BooleanSchema).and(
    type('unknown').describe(
      "To publish a revision to a data set in a product, the revision must first be finalized. Finalizing a revision tells AWS Data Exchange that your changes to the assets in the revision are complete. After it's in this read-only state, you can publish the revision to your products. Finalized revisions can be published through the AWS Data Exchange console or the AWS Marketplace Catalog API, using the StartChangeSet AWS Marketplace Catalog API action. When using the API, revisions are uniquely identified by their ARN.",
    ),
  ),
  'Id?': type(IdSchema).and(type('unknown').describe('The unique identifier for the revision.')),
  'SourceId?': type(IdSchema).and(
    type('unknown').describe(
      'The revision ID of the owned revision corresponding to the entitled revision being viewed. This parameter is returned when a revision owner is viewing the entitled copy of its owned revision.',
    ),
  ),
  'Tags?': type(MapOfStringSchema).and(type('unknown').describe('The tags for the revision.')),
  'UpdatedAt?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time that the revision was last updated, in ISO 8601 format.',
    ),
  ),
  'RevocationComment?': type(StringMin10Max512Schema).and(
    type('unknown').describe(
      'A required comment to inform subscribers of the reason their access to the revision was revoked.',
    ),
  ),
  'Revoked?': type(BooleanSchema).and(
    type('unknown').describe(
      "A status indicating that subscribers' access to the revision was revoked.",
    ),
  ),
  'RevokedAt?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time that the revision was revoked, in ISO 8601 format.',
    ),
  ),
})

export type GetRevisionResponse = typeof GetRevisionResponseSchema.infer

export const NextTokenSchema = type('string')

export type NextToken = typeof NextTokenSchema.infer

export const RevisionEntrySchema = type({
  Arn: type(ArnSchema).and(type('unknown').describe('The ARN for the revision.')),
  'Comment?': type(StringMin0Max16384Schema).and(
    type('unknown').describe('An optional comment about the revision.'),
  ),
  CreatedAt: type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time that the revision was created, in ISO 8601 format.',
    ),
  ),
  DataSetId: type(IdSchema).and(
    type('unknown').describe(
      'The unique identifier for the data set associated with the data set revision.',
    ),
  ),
  'Finalized?': type(BooleanSchema).and(
    type('unknown').describe(
      "To publish a revision to a data set in a product, the revision must first be finalized. Finalizing a revision tells AWS Data Exchange that your changes to the assets in the revision are complete. After it's in this read-only state, you can publish the revision to your products. Finalized revisions can be published through the AWS Data Exchange console or the AWS Marketplace Catalog API, using the StartChangeSet AWS Marketplace Catalog API action. When using the API, revisions are uniquely identified by their ARN.",
    ),
  ),
  Id: type(IdSchema).and(type('unknown').describe('The unique identifier for the revision.')),
  'SourceId?': type(IdSchema).and(
    type('unknown').describe(
      'The revision ID of the owned revision corresponding to the entitled revision being viewed. This parameter is returned when a revision owner is viewing the entitled copy of its owned revision.',
    ),
  ),
  UpdatedAt: type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time that the revision was last updated, in ISO 8601 format.',
    ),
  ),
  'RevocationComment?': type(StringMin10Max512Schema).and(
    type('unknown').describe(
      'A required comment to inform subscribers of the reason their access to the revision was revoked.',
    ),
  ),
  'Revoked?': type(BooleanSchema).and(
    type('unknown').describe(
      "A status indicating that subscribers' access to the revision was revoked.",
    ),
  ),
  'RevokedAt?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time that the revision was revoked, in ISO 8601 format.',
    ),
  ),
}).describe('A revision is a container for one or more assets.')

export type RevisionEntry = typeof RevisionEntrySchema.infer

export const ListOfRevisionEntrySchema = type(RevisionEntrySchema).array()

export type ListOfRevisionEntry = typeof ListOfRevisionEntrySchema.infer

export const ListDataSetRevisionsResponseSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token value retrieved from a previous call to access the next page of results.',
    ),
  ),
  'Revisions?': type(ListOfRevisionEntrySchema).and(
    type('unknown').describe('The asset objects listed by the request.'),
  ),
})

export type ListDataSetRevisionsResponse = typeof ListDataSetRevisionsResponseSchema.infer

export const DataSetEntrySchema = type({
  Arn: type(ArnSchema).and(type('unknown').describe('The ARN for the data set.')),
  AssetType: type(AssetTypeSchema).and(
    type('unknown').describe('The type of asset that is added to a data set.'),
  ),
  CreatedAt: type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time that the data set was created, in ISO 8601 format.',
    ),
  ),
  Description: type(DescriptionSchema).and(
    type('unknown').describe('The description for the data set.'),
  ),
  Id: type(IdSchema).and(type('unknown').describe('The unique identifier for the data set.')),
  Name: type(NameSchema).and(type('unknown').describe('The name of the data set.')),
  Origin: type(OriginSchema).and(
    type('unknown').describe(
      'A property that defines the data set as OWNED by the account (for providers) or ENTITLED to the account (for subscribers).',
    ),
  ),
  'OriginDetails?': type(OriginDetailsSchema).and(
    type('unknown').describe(
      'If the origin of this data set is ENTITLED, includes the details for the product on AWS Marketplace.',
    ),
  ),
  'SourceId?': type(IdSchema).and(
    type('unknown').describe(
      'The data set ID of the owned data set corresponding to the entitled data set being viewed. This parameter is returned when a data set owner is viewing the entitled copy of its owned data set.',
    ),
  ),
  UpdatedAt: type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time that the data set was last updated, in ISO 8601 format.',
    ),
  ),
}).describe('A data set is an AWS resource with one or more revisions.')

export type DataSetEntry = typeof DataSetEntrySchema.infer

export const ListOfDataSetEntrySchema = type(DataSetEntrySchema).array()

export type ListOfDataSetEntry = typeof ListOfDataSetEntrySchema.infer

export const ListDataSetsResponseSchema = type({
  'DataSets?': type(ListOfDataSetEntrySchema).and(
    type('unknown').describe('The data set objects listed by the request.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token value retrieved from a previous call to access the next page of results.',
    ),
  ),
})

export type ListDataSetsResponse = typeof ListDataSetsResponseSchema.infer

export const EventActionEntrySchema = type({
  Action: type(ActionSchema).and(type('unknown').describe('What occurs after a certain event.')),
  Arn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the event action.'),
  ),
  CreatedAt: type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time that the event action was created, in ISO 8601 format.',
    ),
  ),
  Event: type(EventSchema).and(type('unknown').describe('What occurs to start an action.')),
  Id: type(IdSchema).and(type('unknown').describe('The unique identifier for the event action.')),
  UpdatedAt: type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time that the event action was last updated, in ISO 8601 format.',
    ),
  ),
}).describe(
  'An event action is an object that defines the relationship between a specific event and an automated action that will be taken on behalf of the customer.',
)

export type EventActionEntry = typeof EventActionEntrySchema.infer

export const ListOfEventActionEntrySchema = type(EventActionEntrySchema).array()

export type ListOfEventActionEntry = typeof ListOfEventActionEntrySchema.infer

export const ListEventActionsResponseSchema = type({
  'EventActions?': type(ListOfEventActionEntrySchema).and(
    type('unknown').describe('The event action objects listed by the request.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token value retrieved from a previous call to access the next page of results.',
    ),
  ),
})

export type ListEventActionsResponse = typeof ListEventActionsResponseSchema.infer

export const JobEntrySchema = type({
  Arn: type(ArnSchema).and(type('unknown').describe('The ARN for the job.')),
  CreatedAt: type(TimestampSchema).and(
    type('unknown').describe('The date and time that the job was created, in ISO 8601 format.'),
  ),
  Details: type(ResponseDetailsSchema).and(
    type('unknown').describe(
      'Details of the operation to be performed by the job, such as export destination details or import source details.',
    ),
  ),
  'Errors?': type(ListOfJobErrorSchema).and(type('unknown').describe('Errors for jobs.')),
  Id: type(IdSchema).and(type('unknown').describe('The unique identifier for the job.')),
  State: type(StateSchema).and(type('unknown').describe('The state of the job.')),
  Type: type(TypeSchema).and(type('unknown').describe('The job type.')),
  UpdatedAt: type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time that the job was last updated, in ISO 8601 format.',
    ),
  ),
}).describe(
  'AWS Data Exchange Jobs are asynchronous import or export operations used to create or copy assets. A data set owner can both import and export as they see fit. Someone with an entitlement to a data set can only export. Jobs are deleted 90 days after they are created.',
)

export type JobEntry = typeof JobEntrySchema.infer

export const ListOfJobEntrySchema = type(JobEntrySchema).array()

export type ListOfJobEntry = typeof ListOfJobEntrySchema.infer

export const ListJobsResponseSchema = type({
  'Jobs?': type(ListOfJobEntrySchema).and(
    type('unknown').describe('The jobs listed by the request.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token value retrieved from a previous call to access the next page of results.',
    ),
  ),
})

export type ListJobsResponse = typeof ListJobsResponseSchema.infer

export const AssetEntrySchema = type({
  Arn: type(ArnSchema).and(type('unknown').describe('The ARN for the asset.')),
  AssetDetails: type(AssetDetailsSchema).and(type('unknown').describe('Details about the asset.')),
  AssetType: type(AssetTypeSchema).and(
    type('unknown').describe('The type of asset that is added to a data set.'),
  ),
  CreatedAt: type(TimestampSchema).and(
    type('unknown').describe('The date and time that the asset was created, in ISO 8601 format.'),
  ),
  DataSetId: type(IdSchema).and(
    type('unknown').describe('The unique identifier for the data set associated with this asset.'),
  ),
  Id: type(IdSchema).and(type('unknown').describe('The unique identifier for the asset.')),
  Name: type(AssetNameSchema).and(
    type('unknown').describe(
      'The name of the asset. When importing from Amazon S3, the Amazon S3 object key is used as the asset name. When exporting to Amazon S3, the asset name is used as default target Amazon S3 object key. When importing from Amazon API Gateway API, the API name is used as the asset name. When importing from Amazon Redshift, the datashare name is used as the asset name. When importing from AWS Lake Formation, the static values of "Database(s) included in LF-tag policy" or "Table(s) included in LF-tag policy" are used as the asset name.',
    ),
  ),
  RevisionId: type(IdSchema).and(
    type('unknown').describe('The unique identifier for the revision associated with this asset.'),
  ),
  'SourceId?': type(IdSchema).and(
    type('unknown').describe(
      'The asset ID of the owned asset corresponding to the entitled asset being viewed. This parameter is returned when an asset owner is viewing the entitled copy of its owned asset.',
    ),
  ),
  UpdatedAt: type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time that the asset was last updated, in ISO 8601 format.',
    ),
  ),
}).describe(
  'An asset in AWS Data Exchange is a piece of data (Amazon S3 object) or a means of fulfilling data (Amazon Redshift datashare or Amazon API Gateway API, AWS Lake Formation data permission, or Amazon S3 data access). The asset can be a structured data file, an image file, or some other data file that can be stored as an Amazon S3 object, an Amazon API Gateway API, or an Amazon Redshift datashare, an AWS Lake Formation data permission, or an Amazon S3 data access. When you create an import job for your files, API Gateway APIs, Amazon Redshift datashares, AWS Lake Formation data permission, or Amazon S3 data access, you create an asset in AWS Data Exchange.',
)

export type AssetEntry = typeof AssetEntrySchema.infer

export const ListOfAssetEntrySchema = type(AssetEntrySchema).array()

export type ListOfAssetEntry = typeof ListOfAssetEntrySchema.infer

export const ListRevisionAssetsResponseSchema = type({
  'Assets?': type(ListOfAssetEntrySchema).and(
    type('unknown').describe('The asset objects listed by the request.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token value retrieved from a previous call to access the next page of results.',
    ),
  ),
})

export type ListRevisionAssetsResponse = typeof ListRevisionAssetsResponseSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'Tags?': type(MapOfStringSchema).and(
    type('unknown').describe(
      'A label that consists of a customer-defined key and an optional value.',
    ),
  ),
})

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const RevokeRevisionResponseSchema = type({
  'Arn?': type(ArnSchema).and(type('unknown').describe('The ARN for the revision.')),
  'Comment?': type(StringMin0Max16384Schema).and(
    type('unknown').describe('An optional comment about the revision.'),
  ),
  'CreatedAt?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time that the revision was created, in ISO 8601 format.',
    ),
  ),
  'DataSetId?': type(IdSchema).and(
    type('unknown').describe(
      'The unique identifier for the data set associated with the data set revision.',
    ),
  ),
  'Finalized?': type(BooleanSchema).and(
    type('unknown').describe(
      "To publish a revision to a data set in a product, the revision must first be finalized. Finalizing a revision tells AWS Data Exchange that changes to the assets in the revision are complete. After it's in this read-only state, you can publish the revision to your products. Finalized revisions can be published through the AWS Data Exchange console or the AWS Marketplace Catalog API, using the StartChangeSet AWS Marketplace Catalog API action. When using the API, revisions are uniquely identified by their ARN.",
    ),
  ),
  'Id?': type(IdSchema).and(type('unknown').describe('The unique identifier for the revision.')),
  'SourceId?': type(IdSchema).and(
    type('unknown').describe(
      'The revision ID of the owned revision corresponding to the entitled revision being viewed. This parameter is returned when a revision owner is viewing the entitled copy of its owned revision.',
    ),
  ),
  'UpdatedAt?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time that the revision was last updated, in ISO 8601 format.',
    ),
  ),
  'RevocationComment?': type(StringMin10Max512Schema).and(
    type('unknown').describe(
      'A required comment to inform subscribers of the reason their access to the revision was revoked.',
    ),
  ),
  'Revoked?': type(BooleanSchema).and(
    type('unknown').describe(
      "A status indicating that subscribers' access to the revision was revoked.",
    ),
  ),
  'RevokedAt?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time that the revision was revoked, in ISO 8601 format.',
    ),
  ),
})

export type RevokeRevisionResponse = typeof RevokeRevisionResponseSchema.infer

export const SendApiAssetResponseSchema = type({
  'Body?': type(StringSchema).and(
    type('unknown').describe('The response body from the underlying API tracked by the API asset.'),
  ),
  'ResponseHeaders?': type(MapOfStringSchema).and(
    type('unknown').describe(
      'The response headers from the underlying API tracked by the API asset.',
    ),
  ),
})

export type SendApiAssetResponse = typeof SendApiAssetResponseSchema.infer

export const StartJobResponseSchema = type({})

export type StartJobResponse = typeof StartJobResponseSchema.infer

export const UpdateAssetResponseSchema = type({
  'Arn?': type(ArnSchema).and(type('unknown').describe('The ARN for the asset.')),
  'AssetDetails?': type(AssetDetailsSchema).and(
    type('unknown').describe('Details about the asset.'),
  ),
  'AssetType?': type(AssetTypeSchema).and(
    type('unknown').describe('The type of asset that is added to a data set.'),
  ),
  'CreatedAt?': type(TimestampSchema).and(
    type('unknown').describe('The date and time that the asset was created, in ISO 8601 format.'),
  ),
  'DataSetId?': type(IdSchema).and(
    type('unknown').describe('The unique identifier for the data set associated with this asset.'),
  ),
  'Id?': type(IdSchema).and(type('unknown').describe('The unique identifier for the asset.')),
  'Name?': type(AssetNameSchema).and(
    type('unknown').describe(
      'The name of the asset. When importing from Amazon S3, the Amazon S3 object key is used as the asset name. When exporting to Amazon S3, the asset name is used as default target Amazon S3 object key. When importing from Amazon API Gateway API, the API name is used as the asset name. When importing from Amazon Redshift, the datashare name is used as the asset name. When importing from AWS Lake Formation, the static values of "Database(s) included in the LF-tag policy"- or "Table(s) included in LF-tag policy" are used as the asset name.',
    ),
  ),
  'RevisionId?': type(IdSchema).and(
    type('unknown').describe('The unique identifier for the revision associated with this asset.'),
  ),
  'SourceId?': type(IdSchema).and(
    type('unknown').describe(
      'The asset ID of the owned asset corresponding to the entitled asset being viewed. This parameter is returned when an asset owner is viewing the entitled copy of its owned asset.',
    ),
  ),
  'UpdatedAt?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time that the asset was last updated, in ISO 8601 format.',
    ),
  ),
})

export type UpdateAssetResponse = typeof UpdateAssetResponseSchema.infer

export const UpdateDataSetResponseSchema = type({
  'Arn?': type(ArnSchema).and(type('unknown').describe('The ARN for the data set.')),
  'AssetType?': type(AssetTypeSchema).and(
    type('unknown').describe('The type of asset that is added to a data set.'),
  ),
  'CreatedAt?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time that the data set was created, in ISO 8601 format.',
    ),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('The description for the data set.'),
  ),
  'Id?': type(IdSchema).and(type('unknown').describe('The unique identifier for the data set.')),
  'Name?': type(NameSchema).and(type('unknown').describe('The name of the data set.')),
  'Origin?': type(OriginSchema).and(
    type('unknown').describe(
      'A property that defines the data set as OWNED by the account (for providers) or ENTITLED to the account (for subscribers).',
    ),
  ),
  'OriginDetails?': type(OriginDetailsSchema).and(
    type('unknown').describe(
      'If the origin of this data set is ENTITLED, includes the details for the product on AWS Marketplace.',
    ),
  ),
  'SourceId?': type(IdSchema).and(
    type('unknown').describe(
      'The data set ID of the owned data set corresponding to the entitled data set being viewed. This parameter is returned when a data set owner is viewing the entitled copy of its owned data set.',
    ),
  ),
  'UpdatedAt?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time that the data set was last updated, in ISO 8601 format.',
    ),
  ),
})

export type UpdateDataSetResponse = typeof UpdateDataSetResponseSchema.infer

export const UpdateEventActionResponseSchema = type({
  'Action?': type(ActionSchema).and(type('unknown').describe('What occurs after a certain event.')),
  'Arn?': type(ArnSchema).and(type('unknown').describe('The ARN for the event action.')),
  'CreatedAt?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time that the event action was created, in ISO 8601 format.',
    ),
  ),
  'Event?': type(EventSchema).and(type('unknown').describe('What occurs to start an action.')),
  'Id?': type(IdSchema).and(
    type('unknown').describe('The unique identifier for the event action.'),
  ),
  'UpdatedAt?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time that the event action was last updated, in ISO 8601 format.',
    ),
  ),
})

export type UpdateEventActionResponse = typeof UpdateEventActionResponseSchema.infer

export const UpdateRevisionResponseSchema = type({
  'Arn?': type(ArnSchema).and(type('unknown').describe('The ARN for the revision.')),
  'Comment?': type(StringMin0Max16384Schema).and(
    type('unknown').describe('An optional comment about the revision.'),
  ),
  'CreatedAt?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time that the revision was created, in ISO 8601 format.',
    ),
  ),
  'DataSetId?': type(IdSchema).and(
    type('unknown').describe(
      'The unique identifier for the data set associated with the data set revision.',
    ),
  ),
  'Finalized?': type(BooleanSchema).and(
    type('unknown').describe(
      "To publish a revision to a data set in a product, the revision must first be finalized. Finalizing a revision tells AWS Data Exchange that changes to the assets in the revision are complete. After it's in this read-only state, you can publish the revision to your products. Finalized revisions can be published through the AWS Data Exchange console or the AWS Marketplace Catalog API, using the StartChangeSet AWS Marketplace Catalog API action. When using the API, revisions are uniquely identified by their ARN.",
    ),
  ),
  'Id?': type(IdSchema).and(type('unknown').describe('The unique identifier for the revision.')),
  'SourceId?': type(IdSchema).and(
    type('unknown').describe(
      'The revision ID of the owned revision corresponding to the entitled revision being viewed. This parameter is returned when a revision owner is viewing the entitled copy of its owned revision.',
    ),
  ),
  'UpdatedAt?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time that the revision was last updated, in ISO 8601 format.',
    ),
  ),
  'RevocationComment?': type(StringMin10Max512Schema).and(
    type('unknown').describe(
      'A required comment to inform subscribers of the reason their access to the revision was revoked.',
    ),
  ),
  'Revoked?': type(BooleanSchema).and(
    type('unknown').describe(
      "A status indicating that subscribers' access to the revision was revoked.",
    ),
  ),
  'RevokedAt?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time that the revision was revoked, in ISO 8601 format.',
    ),
  ),
})

export type UpdateRevisionResponse = typeof UpdateRevisionResponseSchema.infer

export const CancelJobRequestSchema = type({})

export type CancelJobRequest = typeof CancelJobRequestSchema.infer

export const CreateDataSetRequestSchema = type({
  AssetType: type(AssetTypeSchema).and(
    type('unknown').describe('The type of asset that is added to a data set.'),
  ),
  Description: type(DescriptionSchema).and(
    type('unknown').describe(
      'A description for the data set. This value can be up to 16,348 characters long.',
    ),
  ),
  Name: type(NameSchema).and(type('unknown').describe('The name of the data set.')),
  'Tags?': type(MapOfStringSchema).and(
    type('unknown').describe(
      'A data set tag is an optional label that you can assign to a data set when you create it. Each tag consists of a key and an optional value, both of which you define. When you use tagging, you can also use tag-based access control in IAM policies to control access to these data sets and revisions.',
    ),
  ),
})

export type CreateDataSetRequest = typeof CreateDataSetRequestSchema.infer

export const CreateEventActionRequestSchema = type({
  Action: type(ActionSchema).and(type('unknown').describe('What occurs after a certain event.')),
  Event: type(EventSchema).and(type('unknown').describe('What occurs to start an action.')),
})

export type CreateEventActionRequest = typeof CreateEventActionRequestSchema.infer

export const RequestDetailsSchema = type({
  'ExportAssetToSignedUrl?': type(ExportAssetToSignedUrlRequestDetailsSchema).and(
    type('unknown').describe('Details about the export to signed URL request.'),
  ),
  'ExportAssetsToS3?': type(ExportAssetsToS3RequestDetailsSchema).and(
    type('unknown').describe('Details about the export to Amazon S3 request.'),
  ),
  'ExportRevisionsToS3?': type(ExportRevisionsToS3RequestDetailsSchema).and(
    type('unknown').describe('Details about the export to Amazon S3 request.'),
  ),
  'ImportAssetFromSignedUrl?': type(ImportAssetFromSignedUrlRequestDetailsSchema).and(
    type('unknown').describe('Details about the import from Amazon S3 request.'),
  ),
  'ImportAssetsFromS3?': type(ImportAssetsFromS3RequestDetailsSchema).and(
    type('unknown').describe('Details about the import asset from API Gateway API request.'),
  ),
  'ImportAssetsFromRedshiftDataShares?': type(
    ImportAssetsFromRedshiftDataSharesRequestDetailsSchema,
  ).and(type('unknown').describe('Details from an import from Amazon Redshift datashare request.')),
  'ImportAssetFromApiGatewayApi?': type(ImportAssetFromApiGatewayApiRequestDetailsSchema).and(
    type('unknown').describe('Details about the import from signed URL request.'),
  ),
  'CreateS3DataAccessFromS3Bucket?': type(CreateS3DataAccessFromS3BucketRequestDetailsSchema).and(
    type('unknown').describe(
      'Details of the request to create S3 data access from the Amazon S3 bucket.',
    ),
  ),
  'ImportAssetsFromLakeFormationTagPolicy?': type(
    ImportAssetsFromLakeFormationTagPolicyRequestDetailsSchema,
  ).and(
    type('unknown').describe('Request details for the ImportAssetsFromLakeFormationTagPolicy job.'),
  ),
}).describe('The details for the request.')

export type RequestDetails = typeof RequestDetailsSchema.infer

export const CreateJobRequestSchema = type({
  Details: type(RequestDetailsSchema).and(
    type('unknown').describe('The details for the CreateJob request.'),
  ),
  Type: type(TypeSchema).and(type('unknown').describe('The type of job to be created.')),
})

export type CreateJobRequest = typeof CreateJobRequestSchema.infer

export const CreateRevisionRequestSchema = type({
  'Comment?': type(StringMin0Max16384Schema).and(
    type('unknown').describe('An optional comment about the revision.'),
  ),
  'Tags?': type(MapOfStringSchema).and(
    type('unknown').describe(
      'A revision tag is an optional label that you can assign to a revision when you create it. Each tag consists of a key and an optional value, both of which you define. When you use tagging, you can also use tag-based access control in IAM policies to control access to these data sets and revisions.',
    ),
  ),
})

export type CreateRevisionRequest = typeof CreateRevisionRequestSchema.infer

export const DeleteAssetRequestSchema = type({})

export type DeleteAssetRequest = typeof DeleteAssetRequestSchema.infer

export const DeleteDataSetRequestSchema = type({})

export type DeleteDataSetRequest = typeof DeleteDataSetRequestSchema.infer

export const DeleteEventActionRequestSchema = type({})

export type DeleteEventActionRequest = typeof DeleteEventActionRequestSchema.infer

export const DeleteRevisionRequestSchema = type({})

export type DeleteRevisionRequest = typeof DeleteRevisionRequestSchema.infer

export const GetAssetRequestSchema = type({})

export type GetAssetRequest = typeof GetAssetRequestSchema.infer

export const GetDataSetRequestSchema = type({})

export type GetDataSetRequest = typeof GetDataSetRequestSchema.infer

export const GetEventActionRequestSchema = type({})

export type GetEventActionRequest = typeof GetEventActionRequestSchema.infer

export const GetJobRequestSchema = type({})

export type GetJobRequest = typeof GetJobRequestSchema.infer

export const GetRevisionRequestSchema = type({})

export type GetRevisionRequest = typeof GetRevisionRequestSchema.infer

export const MaxResultsSchema = type('number.integer >= 1 & number.integer <= 200')

export type MaxResults = typeof MaxResultsSchema.infer

export const ListDataSetRevisionsRequestSchema = type({})

export type ListDataSetRevisionsRequest = typeof ListDataSetRevisionsRequestSchema.infer

export const ListDataSetsRequestSchema = type({})

export type ListDataSetsRequest = typeof ListDataSetsRequestSchema.infer

export const ListEventActionsRequestSchema = type({})

export type ListEventActionsRequest = typeof ListEventActionsRequestSchema.infer

export const ListJobsRequestSchema = type({})

export type ListJobsRequest = typeof ListJobsRequestSchema.infer

export const ListRevisionAssetsRequestSchema = type({})

export type ListRevisionAssetsRequest = typeof ListRevisionAssetsRequestSchema.infer

export const ListTagsForResourceRequestSchema = type({})

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const RevokeRevisionRequestSchema = type({
  RevocationComment: type(StringMin10Max512Schema).and(
    type('unknown').describe(
      'A required comment to inform subscribers of the reason their access to the revision was revoked.',
    ),
  ),
})

export type RevokeRevisionRequest = typeof RevokeRevisionRequestSchema.infer

export const SendApiAssetRequestSchema = type({
  'Body?': type(StringSchema).and(type('unknown').describe('The request body.')),
  'RequestHeaders?': type(MapOfStringSchema).and(
    type('unknown').describe(
      'Any header value prefixed with x-amzn-dataexchange-header- will have that stripped before sending the Asset API request. Use this when you want to override a header that AWS Data Exchange uses. Alternatively, you can use the header without a prefix to the HTTP request.',
    ),
  ),
})

export type SendApiAssetRequest = typeof SendApiAssetRequestSchema.infer

export const StartJobRequestSchema = type({})

export type StartJobRequest = typeof StartJobRequestSchema.infer

export const TagResourceRequestSchema = type({
  Tags: type(MapOfStringSchema).and(
    type('unknown').describe(
      'A label that consists of a customer-defined key and an optional value.',
    ),
  ),
})

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const UntagResourceRequestSchema = type({})

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const UpdateAssetRequestSchema = type({
  Name: type(AssetNameSchema).and(
    type('unknown').describe(
      'The name of the asset. When importing from Amazon S3, the Amazon S3 object key is used as the asset name. When exporting to Amazon S3, the asset name is used as default target Amazon S3 object key. When importing from Amazon API Gateway API, the API name is used as the asset name. When importing from Amazon Redshift, the datashare name is used as the asset name. When importing from AWS Lake Formation, the static values of "Database(s) included in the LF-tag policy" or "Table(s) included in LF-tag policy" are used as the name.',
    ),
  ),
})

export type UpdateAssetRequest = typeof UpdateAssetRequestSchema.infer

export const UpdateDataSetRequestSchema = type({
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('The description for the data set.'),
  ),
  'Name?': type(NameSchema).and(type('unknown').describe('The name of the data set.')),
})

export type UpdateDataSetRequest = typeof UpdateDataSetRequestSchema.infer

export const UpdateEventActionRequestSchema = type({
  'Action?': type(ActionSchema).and(type('unknown').describe('What occurs after a certain event.')),
})

export type UpdateEventActionRequest = typeof UpdateEventActionRequestSchema.infer

export const UpdateRevisionRequestSchema = type({
  'Comment?': type(StringMin0Max16384Schema).and(
    type('unknown').describe('An optional comment about the revision.'),
  ),
  'Finalized?': type(BooleanSchema).and(
    type('unknown').describe(
      "Finalizing a revision tells AWS Data Exchange that your changes to the assets in the revision are complete. After it's in this read-only state, you can publish the revision to your products.",
    ),
  ),
})

export type UpdateRevisionRequest = typeof UpdateRevisionRequestSchema.infer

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

export const getV1JobsJobIdHandler = defineHandler({
  param: { '~standard': type({ JobId: 'string' })['~standard'] },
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
  response: { '~standard': GetJobResponseSchema['~standard'] },
})

export const deleteV1JobsJobIdHandler = defineHandler({
  param: { '~standard': type({ JobId: 'string' })['~standard'] },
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
})

export const patchV1JobsJobIdHandler = defineHandler({
  param: { '~standard': type({ JobId: 'string' })['~standard'] },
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
  response: { '~standard': StartJobResponseSchema['~standard'] },
})

export const getV1DataSetsHandler = defineHandler({
  query: {
    '~standard': type({
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
      'nextToken?': 'string',
      'origin?': 'string',
      'MaxResults?': 'string',
      'NextToken?': 'string',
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
  response: { '~standard': ListDataSetsResponseSchema['~standard'] },
})

export const postV1DataSetsHandler = defineHandler({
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
      AssetType: type(
        "'S3_SNAPSHOT' | 'REDSHIFT_DATA_SHARE' | 'API_GATEWAY_API' | 'S3_DATA_ACCESS' | 'LAKE_FORMATION_DATA_PERMISSION'",
      ).describe('The type of asset that is added to a data set.'),
      Description: type('string').describe(
        'A description for the data set. This value can be up to 16,348 characters long.',
      ),
      Name: type('string').describe('The name of the data set.'),
      'Tags?': type({ '[string]': StringSchema }).describe(
        'A data set tag is an optional label that you can assign to a data set when you create it. Each tag consists of a key and an optional value, both of which you define. When you use tagging, you can also use tag-based access control in IAM policies to control access to these data sets and revisions.',
      ),
    })['~standard'],
  },
  response: { '~standard': CreateDataSetResponseSchema['~standard'] },
})

export const getV1EventActionsHandler = defineHandler({
  query: {
    '~standard': type({
      'eventSourceId?': 'string',
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
      'nextToken?': 'string',
      'MaxResults?': 'string',
      'NextToken?': 'string',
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
  response: { '~standard': ListEventActionsResponseSchema['~standard'] },
})

export const postV1EventActionsHandler = defineHandler({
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
      Action: type({
        'ExportRevisionToS3?': type(AutoExportRevisionToS3RequestDetailsSchema).and(
          type('unknown').describe('Details for the export revision to Amazon S3 action.'),
        ),
      }).describe('What occurs after a certain event.'),
      Event: type({
        'RevisionPublished?': type(RevisionPublishedSchema).and(
          type('unknown').describe('What occurs to start the revision publish action.'),
        ),
      }).describe('What occurs to start an action.'),
    })['~standard'],
  },
  response: { '~standard': CreateEventActionResponseSchema['~standard'] },
})

export const getV1JobsHandler = defineHandler({
  query: {
    '~standard': type({
      'dataSetId?': 'string',
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
      'nextToken?': 'string',
      'revisionId?': 'string',
      'MaxResults?': 'string',
      'NextToken?': 'string',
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
  response: { '~standard': ListJobsResponseSchema['~standard'] },
})

export const postV1JobsHandler = defineHandler({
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
      Details: type({
        'ExportAssetToSignedUrl?': type(ExportAssetToSignedUrlRequestDetailsSchema).and(
          type('unknown').describe('Details about the export to signed URL request.'),
        ),
        'ExportAssetsToS3?': type(ExportAssetsToS3RequestDetailsSchema).and(
          type('unknown').describe('Details about the export to Amazon S3 request.'),
        ),
        'ExportRevisionsToS3?': type(ExportRevisionsToS3RequestDetailsSchema).and(
          type('unknown').describe('Details about the export to Amazon S3 request.'),
        ),
        'ImportAssetFromSignedUrl?': type(ImportAssetFromSignedUrlRequestDetailsSchema).and(
          type('unknown').describe('Details about the import from Amazon S3 request.'),
        ),
        'ImportAssetsFromS3?': type(ImportAssetsFromS3RequestDetailsSchema).and(
          type('unknown').describe('Details about the import asset from API Gateway API request.'),
        ),
        'ImportAssetsFromRedshiftDataShares?': type(
          ImportAssetsFromRedshiftDataSharesRequestDetailsSchema,
        ).and(
          type('unknown').describe(
            'Details from an import from Amazon Redshift datashare request.',
          ),
        ),
        'ImportAssetFromApiGatewayApi?': type(ImportAssetFromApiGatewayApiRequestDetailsSchema).and(
          type('unknown').describe('Details about the import from signed URL request.'),
        ),
        'CreateS3DataAccessFromS3Bucket?': type(
          CreateS3DataAccessFromS3BucketRequestDetailsSchema,
        ).and(
          type('unknown').describe(
            'Details of the request to create S3 data access from the Amazon S3 bucket.',
          ),
        ),
        'ImportAssetsFromLakeFormationTagPolicy?': type(
          ImportAssetsFromLakeFormationTagPolicyRequestDetailsSchema,
        ).and(
          type('unknown').describe(
            'Request details for the ImportAssetsFromLakeFormationTagPolicy job.',
          ),
        ),
      }).describe('The details for the request.'),
      Type: type(
        "'IMPORT_ASSETS_FROM_S3' | 'IMPORT_ASSET_FROM_SIGNED_URL' | 'EXPORT_ASSETS_TO_S3' | 'EXPORT_ASSET_TO_SIGNED_URL' | 'EXPORT_REVISIONS_TO_S3' | 'IMPORT_ASSETS_FROM_REDSHIFT_DATA_SHARES' | 'IMPORT_ASSET_FROM_API_GATEWAY_API' | 'CREATE_S3_DATA_ACCESS_FROM_S3_BUCKET' | 'IMPORT_ASSETS_FROM_LAKE_FORMATION_TAG_POLICY'",
      ).describe('The type of job to be created.'),
    })['~standard'],
  },
  response: { '~standard': CreateJobResponseSchema['~standard'] },
})

export const getV1DataSetsDataSetIdRevisionsHandler = defineHandler({
  param: { '~standard': type({ DataSetId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
      'nextToken?': 'string',
      'MaxResults?': 'string',
      'NextToken?': 'string',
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
  response: { '~standard': ListDataSetRevisionsResponseSchema['~standard'] },
})

export const postV1DataSetsDataSetIdRevisionsHandler = defineHandler({
  param: { '~standard': type({ DataSetId: 'string' })['~standard'] },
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
      'Comment?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters'))
        .describe('An optional comment about the revision.'),
      'Tags?': type({ '[string]': StringSchema }).describe(
        'A revision tag is an optional label that you can assign to a revision when you create it. Each tag consists of a key and an optional value, both of which you define. When you use tagging, you can also use tag-based access control in IAM policies to control access to these data sets and revisions.',
      ),
    })['~standard'],
  },
  response: { '~standard': CreateRevisionResponseSchema['~standard'] },
})

export const getV1DataSetsDataSetIdRevisionsRevisionIdAssetsAssetIdHandler = defineHandler({
  param: {
    '~standard': type({ AssetId: 'string', DataSetId: 'string', RevisionId: 'string' })[
      '~standard'
    ],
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
  response: { '~standard': GetAssetResponseSchema['~standard'] },
})

export const deleteV1DataSetsDataSetIdRevisionsRevisionIdAssetsAssetIdHandler = defineHandler({
  param: {
    '~standard': type({ AssetId: 'string', DataSetId: 'string', RevisionId: 'string' })[
      '~standard'
    ],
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
})

export const patchV1DataSetsDataSetIdRevisionsRevisionIdAssetsAssetIdHandler = defineHandler({
  param: {
    '~standard': type({ AssetId: 'string', DataSetId: 'string', RevisionId: 'string' })[
      '~standard'
    ],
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
      Name: type('string').describe(
        'The name of the asset. When importing from Amazon S3, the Amazon S3 object key is used as the asset name. When exporting to Amazon S3, the asset name is used as default target Amazon S3 object key. When importing from Amazon API Gateway API, the API name is used as the asset name. When importing from Amazon Redshift, the datashare name is used as the asset name. When importing from AWS Lake Formation, the static values of "Database(s) included in the LF-tag policy" or "Table(s) included in LF-tag policy" are used as the name.',
      ),
    })['~standard'],
  },
  response: { '~standard': UpdateAssetResponseSchema['~standard'] },
})

export const getV1DataSetsDataSetIdHandler = defineHandler({
  param: { '~standard': type({ DataSetId: 'string' })['~standard'] },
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
  response: { '~standard': GetDataSetResponseSchema['~standard'] },
})

export const deleteV1DataSetsDataSetIdHandler = defineHandler({
  param: { '~standard': type({ DataSetId: 'string' })['~standard'] },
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
})

export const patchV1DataSetsDataSetIdHandler = defineHandler({
  param: { '~standard': type({ DataSetId: 'string' })['~standard'] },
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
      'Description?': type('string').describe('The description for the data set.'),
      'Name?': type('string').describe('The name of the data set.'),
    })['~standard'],
  },
  response: { '~standard': UpdateDataSetResponseSchema['~standard'] },
})

export const getV1EventActionsEventActionIdHandler = defineHandler({
  param: { '~standard': type({ EventActionId: 'string' })['~standard'] },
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
  response: { '~standard': GetEventActionResponseSchema['~standard'] },
})

export const deleteV1EventActionsEventActionIdHandler = defineHandler({
  param: { '~standard': type({ EventActionId: 'string' })['~standard'] },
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
})

export const patchV1EventActionsEventActionIdHandler = defineHandler({
  param: { '~standard': type({ EventActionId: 'string' })['~standard'] },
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
      'Action?': type({
        'ExportRevisionToS3?': type(AutoExportRevisionToS3RequestDetailsSchema).and(
          type('unknown').describe('Details for the export revision to Amazon S3 action.'),
        ),
      }).describe('What occurs after a certain event.'),
    })['~standard'],
  },
  response: { '~standard': UpdateEventActionResponseSchema['~standard'] },
})

export const getV1DataSetsDataSetIdRevisionsRevisionIdHandler = defineHandler({
  param: { '~standard': type({ DataSetId: 'string', RevisionId: 'string' })['~standard'] },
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
  response: { '~standard': GetRevisionResponseSchema['~standard'] },
})

export const deleteV1DataSetsDataSetIdRevisionsRevisionIdHandler = defineHandler({
  param: { '~standard': type({ DataSetId: 'string', RevisionId: 'string' })['~standard'] },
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
})

export const patchV1DataSetsDataSetIdRevisionsRevisionIdHandler = defineHandler({
  param: { '~standard': type({ DataSetId: 'string', RevisionId: 'string' })['~standard'] },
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
      'Comment?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters'))
        .describe('An optional comment about the revision.'),
      'Finalized?': type('boolean').describe(
        "Finalizing a revision tells AWS Data Exchange that your changes to the assets in the revision are complete. After it's in this read-only state, you can publish the revision to your products.",
      ),
    })['~standard'],
  },
  response: { '~standard': UpdateRevisionResponseSchema['~standard'] },
})

export const getV1DataSetsDataSetIdRevisionsRevisionIdAssetsHandler = defineHandler({
  param: { '~standard': type({ DataSetId: 'string', RevisionId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
      'nextToken?': 'string',
      'MaxResults?': 'string',
      'NextToken?': 'string',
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
  response: { '~standard': ListRevisionAssetsResponseSchema['~standard'] },
})

export const postV1DataSetsDataSetIdRevisionsRevisionIdRevokeHandler = defineHandler({
  param: { '~standard': type({ DataSetId: 'string', RevisionId: 'string' })['~standard'] },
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
      RevocationComment: type('string')
        .narrow((data, ctx) => [...data].length >= 10 || ctx.mustBe('at least 10 characters'))
        .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
        .describe(
          'A required comment to inform subscribers of the reason their access to the revision was revoked.',
        ),
    })['~standard'],
  },
  response: { '~standard': RevokeRevisionResponseSchema['~standard'] },
})

export const getTagsResourceArnHandler = defineHandler({
  param: { '~standard': type({ ResourceArn: 'string' })['~standard'] },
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
  param: { '~standard': type({ ResourceArn: 'string' })['~standard'] },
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
      tags: type({ '[string]': StringSchema }).describe(
        'A label that consists of a customer-defined key and an optional value.',
      ),
    })['~standard'],
  },
})

export const deleteTagsResourceArnTagKeysHandler = defineHandler({
  param: { '~standard': type({ ResourceArn: 'string' })['~standard'] },
  query: {
    '~standard': type({
      tagKeys: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(StringSchema).array(),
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
})

export const postV1XAmznDataexchangeAssetIdXAmznDataexchangeDataSetIdXAmznDataexchangeRevisionIdHandler =
  defineHandler({
    query: {
      '~standard': type({ 'QueryStringParameters?': type({ '[string]': StringSchema }) })[
        '~standard'
      ],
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
        'x-amzn-dataexchange-asset-id': 'string',
        'x-amzn-dataexchange-data-set-id': 'string',
        'x-amzn-dataexchange-http-method?': 'string',
        'x-amzn-dataexchange-path?': 'string',
        'x-amzn-dataexchange-revision-id': 'string',
      })['~standard'],
    },
    json: {
      '~standard': type({
        'Body?': type('string').describe('The request body.'),
        'x-amzn-dataexchange-header-?': type({ '[string]': StringSchema }).describe(
          'Any header value prefixed with x-amzn-dataexchange-header- will have that stripped before sending the Asset API request. Use this when you want to override a header that AWS Data Exchange uses. Alternatively, you can use the header without a prefix to the HTTP request.',
        ),
      })['~standard'],
    },
    response: { '~standard': SendApiAssetResponseSchema['~standard'] },
  })
