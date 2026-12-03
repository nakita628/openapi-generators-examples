import { t } from 'elysia'

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const ThrottlingExceptionSchema = t.Unknown()

export const ConflictExceptionSchema = t.Unknown()

export const ValidationExceptionSchema = t.Unknown()

export const InternalServerExceptionSchema = t.Unknown()

export const ArnSchema = t.String()

export const AssetTypeSchema = t.UnionEnum(
  [
    'S3_SNAPSHOT',
    'REDSHIFT_DATA_SHARE',
    'API_GATEWAY_API',
    'S3_DATA_ACCESS',
    'LAKE_FORMATION_DATA_PERMISSION',
  ],
  { default: undefined },
)

export const TimestampSchema = t.Date()

export const DescriptionSchema = t.String()

export const IdSchema = t.String()

export const NameSchema = t.String()

export const OriginSchema = t.UnionEnum(['OWNED', 'ENTITLED'], { default: undefined })

export const StringSchema = t.String()

export const OriginDetailsSchema = t.Object(
  { ProductId: t.Intersect([StringSchema, t.Unknown()]) },
  { description: 'Details about the origin of the data set.' },
)

export const MapOfStringSchema = t.Record(t.String(), StringSchema)

export const CreateDataSetResponseSchema = t.Object({
  Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  AssetType: t.Optional(t.Intersect([AssetTypeSchema, t.Unknown()])),
  CreatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
  Id: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  Name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
  Origin: t.Optional(t.Intersect([OriginSchema, t.Unknown()])),
  OriginDetails: t.Optional(t.Intersect([OriginDetailsSchema, t.Unknown()])),
  SourceId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  Tags: t.Optional(t.Intersect([MapOfStringSchema, t.Unknown()])),
  UpdatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
})

export const ServiceLimitExceededExceptionSchema = t.Unknown()

export const AccessDeniedExceptionSchema = t.Unknown()

export const ServerSideEncryptionTypesSchema = t.UnionEnum(['aws:kms', 'AES256'], {
  default: undefined,
})

export const ExportServerSideEncryptionSchema = t.Object(
  {
    KmsKeyArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Type: t.Intersect([ServerSideEncryptionTypesSchema, t.Unknown()]),
  },
  {
    description:
      'Encryption configuration of the export job. Includes the encryption type in addition to the AWS KMS key. The KMS key is only necessary if you chose the KMS encryption type.',
  },
)

export const AutoExportRevisionDestinationEntrySchema = t.Object(
  {
    Bucket: t.Intersect([StringSchema, t.Unknown()]),
    KeyPattern: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'A revision destination is the Amazon S3 bucket folder destination to where the export will be sent.',
  },
)

export const AutoExportRevisionToS3RequestDetailsSchema = t.Object(
  {
    Encryption: t.Optional(t.Intersect([ExportServerSideEncryptionSchema, t.Unknown()])),
    RevisionDestination: t.Intersect([AutoExportRevisionDestinationEntrySchema, t.Unknown()]),
  },
  { description: 'Details of the operation to be performed by the job.' },
)

export const ActionSchema = t.Object(
  {
    ExportRevisionToS3: t.Optional(
      t.Intersect([AutoExportRevisionToS3RequestDetailsSchema, t.Unknown()]),
    ),
  },
  { description: 'What occurs after a certain event.' },
)

export const RevisionPublishedSchema = t.Object(
  { DataSetId: t.Intersect([IdSchema, t.Unknown()]) },
  { description: 'Information about the published revision.' },
)

export const EventSchema = t.Object(
  { RevisionPublished: t.Optional(t.Intersect([RevisionPublishedSchema, t.Unknown()])) },
  { description: 'What occurs to start an action.' },
)

export const CreateEventActionResponseSchema = t.Object({
  Action: t.Optional(t.Intersect([ActionSchema, t.Unknown()])),
  Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  CreatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  Event: t.Optional(t.Intersect([EventSchema, t.Unknown()])),
  Id: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  UpdatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
})

export const ExportAssetToSignedUrlResponseDetailsSchema = t.Object(
  {
    AssetId: t.Intersect([IdSchema, t.Unknown()]),
    DataSetId: t.Intersect([IdSchema, t.Unknown()]),
    RevisionId: t.Intersect([IdSchema, t.Unknown()]),
    SignedUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SignedUrlExpiresAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'The details of the export to signed URL response.' },
)

export const AssetDestinationEntrySchema = t.Object(
  {
    AssetId: t.Intersect([IdSchema, t.Unknown()]),
    Bucket: t.Intersect([StringSchema, t.Unknown()]),
    Key: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'The destination for the asset.' },
)

export const ListOfAssetDestinationEntrySchema = t.Array(AssetDestinationEntrySchema)

export const ExportAssetsToS3ResponseDetailsSchema = t.Object(
  {
    AssetDestinations: t.Intersect([ListOfAssetDestinationEntrySchema, t.Unknown()]),
    DataSetId: t.Intersect([IdSchema, t.Unknown()]),
    Encryption: t.Optional(t.Intersect([ExportServerSideEncryptionSchema, t.Unknown()])),
    RevisionId: t.Intersect([IdSchema, t.Unknown()]),
  },
  { description: 'Details about the export to Amazon S3 response.' },
)

export const RevisionDestinationEntrySchema = t.Object(
  {
    Bucket: t.Intersect([StringSchema, t.Unknown()]),
    KeyPattern: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RevisionId: t.Intersect([IdSchema, t.Unknown()]),
  },
  { description: 'The destination where the assets in the revision will be exported.' },
)

export const ListOfRevisionDestinationEntrySchema = t.Array(RevisionDestinationEntrySchema)

export const ExportRevisionsToS3ResponseDetailsSchema = t.Object(
  {
    DataSetId: t.Intersect([IdSchema, t.Unknown()]),
    Encryption: t.Optional(t.Intersect([ExportServerSideEncryptionSchema, t.Unknown()])),
    RevisionDestinations: t.Intersect([ListOfRevisionDestinationEntrySchema, t.Unknown()]),
    EventActionArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Details about the export revisions to Amazon S3 response.' },
)

export const AssetNameSchema = t.String()

export const StringMin24Max24PatternAZaZ094AZaZ092AZaZ093Schema = t.String({
  pattern: '(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?',
  minLength: 24,
  maxLength: 24,
})

export const ImportAssetFromSignedUrlResponseDetailsSchema = t.Object(
  {
    AssetName: t.Intersect([AssetNameSchema, t.Unknown()]),
    DataSetId: t.Intersect([IdSchema, t.Unknown()]),
    Md5Hash: t.Optional(
      t.Intersect([StringMin24Max24PatternAZaZ094AZaZ092AZaZ093Schema, t.Unknown()]),
    ),
    RevisionId: t.Intersect([IdSchema, t.Unknown()]),
    SignedUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SignedUrlExpiresAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      'The details in the response for an import request, including the signed URL and other information.',
  },
)

export const AssetSourceEntrySchema = t.Object(
  {
    Bucket: t.Intersect([StringSchema, t.Unknown()]),
    Key: t.Intersect([StringSchema, t.Unknown()]),
  },
  { description: 'The source of the assets.' },
)

export const ListOfAssetSourceEntrySchema = t.Array(AssetSourceEntrySchema)

export const ImportAssetsFromS3ResponseDetailsSchema = t.Object(
  {
    AssetSources: t.Intersect([ListOfAssetSourceEntrySchema, t.Unknown()]),
    DataSetId: t.Intersect([IdSchema, t.Unknown()]),
    RevisionId: t.Intersect([IdSchema, t.Unknown()]),
  },
  { description: 'Details from an import from Amazon S3 response.' },
)

export const RedshiftDataShareAssetSourceEntrySchema = t.Object(
  { DataShareArn: t.Intersect([StringSchema, t.Unknown()]) },
  { description: 'The source of the Amazon Redshift datashare asset.' },
)

export const ListOfRedshiftDataShareAssetSourceEntrySchema = t.Array(
  RedshiftDataShareAssetSourceEntrySchema,
)

export const ImportAssetsFromRedshiftDataSharesResponseDetailsSchema = t.Object(
  {
    AssetSources: t.Intersect([ListOfRedshiftDataShareAssetSourceEntrySchema, t.Unknown()]),
    DataSetId: t.Intersect([IdSchema, t.Unknown()]),
    RevisionId: t.Intersect([IdSchema, t.Unknown()]),
  },
  { description: 'Details from an import from Amazon Redshift datashare response.' },
)

export const ApiDescriptionSchema = t.String()

export const ProtocolTypeSchema = t.Literal('REST')

export const ImportAssetFromApiGatewayApiResponseDetailsSchema = t.Object(
  {
    ApiDescription: t.Optional(t.Intersect([ApiDescriptionSchema, t.Unknown()])),
    ApiId: t.Intersect([StringSchema, t.Unknown()]),
    ApiKey: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ApiName: t.Intersect([StringSchema, t.Unknown()]),
    ApiSpecificationMd5Hash: t.Intersect([
      StringMin24Max24PatternAZaZ094AZaZ092AZaZ093Schema,
      t.Unknown(),
    ]),
    ApiSpecificationUploadUrl: t.Intersect([StringSchema, t.Unknown()]),
    ApiSpecificationUploadUrlExpiresAt: t.Intersect([TimestampSchema, t.Unknown()]),
    DataSetId: t.Intersect([IdSchema, t.Unknown()]),
    ProtocolType: t.Intersect([ProtocolTypeSchema, t.Unknown()]),
    RevisionId: t.Intersect([IdSchema, t.Unknown()]),
    Stage: t.Intersect([StringSchema, t.Unknown()]),
  },
  { description: 'The response details.' },
)

export const ListOfStringSchema = t.Array(StringSchema)

export const KmsKeyArnSchema = t.String({ minLength: 1, maxLength: 2048 })

export const KmsKeyToGrantSchema = t.Object(
  { KmsKeyArn: t.Intersect([KmsKeyArnSchema, t.Unknown()]) },
  {
    description:
      'The Amazon Resource Name (ARN) of the AWS KMS key used to encrypt the shared S3 objects.',
  },
)

export const ListOfKmsKeysToGrantSchema = t.Array(KmsKeyToGrantSchema, {
  minItems: 1,
  maxItems: 10,
})

export const S3DataAccessAssetSourceEntrySchema = t.Object(
  {
    Bucket: t.Intersect([StringSchema, t.Unknown()]),
    KeyPrefixes: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
    Keys: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
    KmsKeysToGrant: t.Optional(t.Intersect([ListOfKmsKeysToGrantSchema, t.Unknown()])),
  },
  { description: 'Source details for an Amazon S3 data access asset.' },
)

export const CreateS3DataAccessFromS3BucketResponseDetailsSchema = t.Object(
  {
    AssetSource: t.Intersect([S3DataAccessAssetSourceEntrySchema, t.Unknown()]),
    DataSetId: t.Intersect([IdSchema, t.Unknown()]),
    RevisionId: t.Intersect([IdSchema, t.Unknown()]),
  },
  {
    description:
      'Details about the response of the operation to create an S3 data access from an S3 bucket.',
  },
)

export const AwsAccountIdSchema = t.String({
  pattern: '.*/^[\\d]{12}$/.*',
  minLength: 12,
  maxLength: 12,
})

export const String2Schema = t.String()

export const ListOfLFTagValuesSchema = t.Array(String2Schema)

export const LFTagSchema = t.Object(
  {
    TagKey: t.Intersect([String2Schema, t.Unknown()]),
    TagValues: t.Intersect([ListOfLFTagValuesSchema, t.Unknown()]),
  },
  {
    description: 'A structure that allows an LF-admin to grant permissions on certain conditions.',
  },
)

export const ListOfLFTagsSchema = t.Array(LFTagSchema)

export const DatabaseLFTagPolicyPermissionSchema = t.Literal('DESCRIBE')

export const ListOfDatabaseLFTagPolicyPermissionsSchema = t.Array(
  DatabaseLFTagPolicyPermissionSchema,
)

export const DatabaseLFTagPolicyAndPermissionsSchema = t.Object(
  {
    Expression: t.Intersect([ListOfLFTagsSchema, t.Unknown()]),
    Permissions: t.Intersect([ListOfDatabaseLFTagPolicyPermissionsSchema, t.Unknown()]),
  },
  { description: 'The LF-tag policy and permissions for database resources.' },
)

export const TableTagPolicyLFPermissionSchema = t.UnionEnum(['DESCRIBE', 'SELECT'], {
  default: undefined,
})

export const ListOfTableTagPolicyLFPermissionsSchema = t.Array(TableTagPolicyLFPermissionSchema)

export const TableLFTagPolicyAndPermissionsSchema = t.Object(
  {
    Expression: t.Intersect([ListOfLFTagsSchema, t.Unknown()]),
    Permissions: t.Intersect([ListOfTableTagPolicyLFPermissionsSchema, t.Unknown()]),
  },
  { description: 'The LF-tag policy and permissions that apply to table resources.' },
)

export const RoleArnSchema = t.String({ pattern: 'arn:aws:iam::(\\d{12}):role\\/.+' })

export const ImportAssetsFromLakeFormationTagPolicyResponseDetailsSchema = t.Object(
  {
    CatalogId: t.Intersect([AwsAccountIdSchema, t.Unknown()]),
    Database: t.Optional(t.Intersect([DatabaseLFTagPolicyAndPermissionsSchema, t.Unknown()])),
    Table: t.Optional(t.Intersect([TableLFTagPolicyAndPermissionsSchema, t.Unknown()])),
    RoleArn: t.Intersect([RoleArnSchema, t.Unknown()]),
    DataSetId: t.Intersect([IdSchema, t.Unknown()]),
    RevisionId: t.Intersect([IdSchema, t.Unknown()]),
  },
  { description: 'Details from an import AWS Lake Formation tag policy job response.' },
)

export const ResponseDetailsSchema = t.Object(
  {
    ExportAssetToSignedUrl: t.Optional(
      t.Intersect([ExportAssetToSignedUrlResponseDetailsSchema, t.Unknown()]),
    ),
    ExportAssetsToS3: t.Optional(t.Intersect([ExportAssetsToS3ResponseDetailsSchema, t.Unknown()])),
    ExportRevisionsToS3: t.Optional(
      t.Intersect([ExportRevisionsToS3ResponseDetailsSchema, t.Unknown()]),
    ),
    ImportAssetFromSignedUrl: t.Optional(
      t.Intersect([ImportAssetFromSignedUrlResponseDetailsSchema, t.Unknown()]),
    ),
    ImportAssetsFromS3: t.Optional(
      t.Intersect([ImportAssetsFromS3ResponseDetailsSchema, t.Unknown()]),
    ),
    ImportAssetsFromRedshiftDataShares: t.Optional(
      t.Intersect([ImportAssetsFromRedshiftDataSharesResponseDetailsSchema, t.Unknown()]),
    ),
    ImportAssetFromApiGatewayApi: t.Optional(
      t.Intersect([ImportAssetFromApiGatewayApiResponseDetailsSchema, t.Unknown()]),
    ),
    CreateS3DataAccessFromS3Bucket: t.Optional(
      t.Intersect([CreateS3DataAccessFromS3BucketResponseDetailsSchema, t.Unknown()]),
    ),
    ImportAssetsFromLakeFormationTagPolicy: t.Optional(
      t.Intersect([ImportAssetsFromLakeFormationTagPolicyResponseDetailsSchema, t.Unknown()]),
    ),
  },
  { description: 'Details for the response.' },
)

export const CodeSchema = t.UnionEnum(
  [
    'ACCESS_DENIED_EXCEPTION',
    'INTERNAL_SERVER_EXCEPTION',
    'MALWARE_DETECTED',
    'RESOURCE_NOT_FOUND_EXCEPTION',
    'SERVICE_QUOTA_EXCEEDED_EXCEPTION',
    'VALIDATION_EXCEPTION',
    'MALWARE_SCAN_ENCRYPTED_FILE',
  ],
  { default: undefined },
)

export const ImportAssetFromSignedUrlJobErrorDetailsSchema = t.Object(
  { AssetName: t.Intersect([AssetNameSchema, t.Unknown()]) },
  { description: 'Details about the job error.' },
)

export const DetailsSchema = t.Object(
  {
    ImportAssetFromSignedUrlJobErrorDetails: t.Optional(
      t.Intersect([ImportAssetFromSignedUrlJobErrorDetailsSchema, t.Unknown()]),
    ),
    ImportAssetsFromS3JobErrorDetails: t.Optional(
      t.Intersect([ListOfAssetSourceEntrySchema, t.Unknown()]),
    ),
  },
  { description: 'Information about the job error.' },
)

export const JobErrorLimitNameSchema = t.UnionEnum(
  [
    'Assets per revision',
    'Asset size in GB',
    'Amazon Redshift datashare assets per revision',
    'AWS Lake Formation data permission assets per revision',
    'Amazon S3 data access assets per revision',
  ],
  { default: undefined },
)

export const DoubleSchema = t.Number({ format: 'double' })

export const JobErrorResourceTypesSchema = t.UnionEnum(['REVISION', 'ASSET', 'DATA_SET'], {
  default: undefined,
})

export const JobErrorSchema = t.Object(
  {
    Code: t.Intersect([CodeSchema, t.Unknown()]),
    Details: t.Optional(t.Intersect([DetailsSchema, t.Unknown()])),
    LimitName: t.Optional(t.Intersect([JobErrorLimitNameSchema, t.Unknown()])),
    LimitValue: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    Message: t.Intersect([StringSchema, t.Unknown()]),
    ResourceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ResourceType: t.Optional(t.Intersect([JobErrorResourceTypesSchema, t.Unknown()])),
  },
  { description: 'An error that occurred with the job request.' },
)

export const ListOfJobErrorSchema = t.Array(JobErrorSchema)

export const StateSchema = t.UnionEnum(
  ['WAITING', 'IN_PROGRESS', 'ERROR', 'COMPLETED', 'CANCELLED', 'TIMED_OUT'],
  { default: undefined },
)

export const TypeSchema = t.UnionEnum(
  [
    'IMPORT_ASSETS_FROM_S3',
    'IMPORT_ASSET_FROM_SIGNED_URL',
    'EXPORT_ASSETS_TO_S3',
    'EXPORT_ASSET_TO_SIGNED_URL',
    'EXPORT_REVISIONS_TO_S3',
    'IMPORT_ASSETS_FROM_REDSHIFT_DATA_SHARES',
    'IMPORT_ASSET_FROM_API_GATEWAY_API',
    'CREATE_S3_DATA_ACCESS_FROM_S3_BUCKET',
    'IMPORT_ASSETS_FROM_LAKE_FORMATION_TAG_POLICY',
  ],
  { default: undefined },
)

export const CreateJobResponseSchema = t.Object({
  Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  CreatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  Details: t.Optional(t.Intersect([ResponseDetailsSchema, t.Unknown()])),
  Errors: t.Optional(t.Intersect([ListOfJobErrorSchema, t.Unknown()])),
  Id: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  State: t.Optional(t.Intersect([StateSchema, t.Unknown()])),
  Type: t.Optional(t.Intersect([TypeSchema, t.Unknown()])),
  UpdatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
})

export const ExportAssetToSignedUrlRequestDetailsSchema = t.Object(
  {
    AssetId: t.Intersect([IdSchema, t.Unknown()]),
    DataSetId: t.Intersect([IdSchema, t.Unknown()]),
    RevisionId: t.Intersect([IdSchema, t.Unknown()]),
  },
  { description: 'Details of the operation to be performed by the job.' },
)

export const ExportAssetsToS3RequestDetailsSchema = t.Object(
  {
    AssetDestinations: t.Intersect([ListOfAssetDestinationEntrySchema, t.Unknown()]),
    DataSetId: t.Intersect([IdSchema, t.Unknown()]),
    Encryption: t.Optional(t.Intersect([ExportServerSideEncryptionSchema, t.Unknown()])),
    RevisionId: t.Intersect([IdSchema, t.Unknown()]),
  },
  { description: 'Details of the operation to be performed by the job.' },
)

export const ExportRevisionsToS3RequestDetailsSchema = t.Object(
  {
    DataSetId: t.Intersect([IdSchema, t.Unknown()]),
    Encryption: t.Optional(t.Intersect([ExportServerSideEncryptionSchema, t.Unknown()])),
    RevisionDestinations: t.Intersect([ListOfRevisionDestinationEntrySchema, t.Unknown()]),
  },
  { description: 'Details of the operation to be performed by the job.' },
)

export const ImportAssetFromSignedUrlRequestDetailsSchema = t.Object(
  {
    AssetName: t.Intersect([AssetNameSchema, t.Unknown()]),
    DataSetId: t.Intersect([IdSchema, t.Unknown()]),
    Md5Hash: t.Intersect([StringMin24Max24PatternAZaZ094AZaZ092AZaZ093Schema, t.Unknown()]),
    RevisionId: t.Intersect([IdSchema, t.Unknown()]),
  },
  { description: 'Details of the operation to be performed by the job.' },
)

export const ImportAssetsFromS3RequestDetailsSchema = t.Object(
  {
    AssetSources: t.Intersect([ListOfAssetSourceEntrySchema, t.Unknown()]),
    DataSetId: t.Intersect([IdSchema, t.Unknown()]),
    RevisionId: t.Intersect([IdSchema, t.Unknown()]),
  },
  { description: 'Details of the operation to be performed by the job.' },
)

export const ImportAssetsFromRedshiftDataSharesRequestDetailsSchema = t.Object(
  {
    AssetSources: t.Intersect([ListOfRedshiftDataShareAssetSourceEntrySchema, t.Unknown()]),
    DataSetId: t.Intersect([IdSchema, t.Unknown()]),
    RevisionId: t.Intersect([IdSchema, t.Unknown()]),
  },
  { description: 'Details from an import from Amazon Redshift datashare request.' },
)

export const ImportAssetFromApiGatewayApiRequestDetailsSchema = t.Object(
  {
    ApiDescription: t.Optional(t.Intersect([ApiDescriptionSchema, t.Unknown()])),
    ApiId: t.Intersect([StringSchema, t.Unknown()]),
    ApiKey: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ApiName: t.Intersect([StringSchema, t.Unknown()]),
    ApiSpecificationMd5Hash: t.Intersect([
      StringMin24Max24PatternAZaZ094AZaZ092AZaZ093Schema,
      t.Unknown(),
    ]),
    DataSetId: t.Intersect([IdSchema, t.Unknown()]),
    ProtocolType: t.Intersect([ProtocolTypeSchema, t.Unknown()]),
    RevisionId: t.Intersect([IdSchema, t.Unknown()]),
    Stage: t.Intersect([StringSchema, t.Unknown()]),
  },
  { description: 'The request details.' },
)

export const CreateS3DataAccessFromS3BucketRequestDetailsSchema = t.Object(
  {
    AssetSource: t.Intersect([S3DataAccessAssetSourceEntrySchema, t.Unknown()]),
    DataSetId: t.Intersect([IdSchema, t.Unknown()]),
    RevisionId: t.Intersect([IdSchema, t.Unknown()]),
  },
  { description: 'Details of the operation to create an Amazon S3 data access from an S3 bucket.' },
)

export const ImportAssetsFromLakeFormationTagPolicyRequestDetailsSchema = t.Object(
  {
    CatalogId: t.Intersect([AwsAccountIdSchema, t.Unknown()]),
    Database: t.Optional(t.Intersect([DatabaseLFTagPolicyAndPermissionsSchema, t.Unknown()])),
    Table: t.Optional(t.Intersect([TableLFTagPolicyAndPermissionsSchema, t.Unknown()])),
    RoleArn: t.Intersect([RoleArnSchema, t.Unknown()]),
    DataSetId: t.Intersect([IdSchema, t.Unknown()]),
    RevisionId: t.Intersect([IdSchema, t.Unknown()]),
  },
  {
    description: 'Details about the assets imported from an AWS Lake Formation tag policy request.',
  },
)

export const StringMin0Max16384Schema = t.String({ minLength: 0, maxLength: 16384 })

export const BooleanSchema = t.Boolean()

export const StringMin10Max512Schema = t.String({ minLength: 10, maxLength: 512 })

export const CreateRevisionResponseSchema = t.Object({
  Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  Comment: t.Optional(t.Intersect([StringMin0Max16384Schema, t.Unknown()])),
  CreatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  DataSetId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  Finalized: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  Id: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  SourceId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  Tags: t.Optional(t.Intersect([MapOfStringSchema, t.Unknown()])),
  UpdatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  RevocationComment: t.Optional(t.Intersect([StringMin10Max512Schema, t.Unknown()])),
  Revoked: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  RevokedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
})

export const DoubleMin0Schema = t.Number({ format: 'double' })

export const S3SnapshotAssetSchema = t.Object(
  { Size: t.Intersect([DoubleMin0Schema, t.Unknown()]) },
  { description: 'The Amazon S3 object that is the asset.' },
)

export const RedshiftDataShareAssetSchema = t.Object(
  { Arn: t.Intersect([StringSchema, t.Unknown()]) },
  { description: 'The Amazon Redshift datashare asset.' },
)

export const ApiGatewayApiAssetSchema = t.Object(
  {
    ApiDescription: t.Optional(t.Intersect([ApiDescriptionSchema, t.Unknown()])),
    ApiEndpoint: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ApiId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ApiKey: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ApiName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ApiSpecificationDownloadUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ApiSpecificationDownloadUrlExpiresAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    ProtocolType: t.Optional(t.Intersect([ProtocolTypeSchema, t.Unknown()])),
    Stage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'The API Gateway API that is the asset.' },
)

export const S3DataAccessAssetSchema = t.Object(
  {
    Bucket: t.Intersect([StringSchema, t.Unknown()]),
    KeyPrefixes: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
    Keys: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
    S3AccessPointAlias: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    S3AccessPointArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    KmsKeysToGrant: t.Optional(t.Intersect([ListOfKmsKeysToGrantSchema, t.Unknown()])),
  },
  { description: 'The Amazon S3 data access that is the asset.' },
)

export const LFResourceTypeSchema = t.UnionEnum(['TABLE', 'DATABASE'], { default: undefined })

export const DatabaseLFTagPolicySchema = t.Object(
  { Expression: t.Intersect([ListOfLFTagsSchema, t.Unknown()]) },
  { description: 'The LF-tag policy for database resources.' },
)

export const TableLFTagPolicySchema = t.Object(
  { Expression: t.Intersect([ListOfLFTagsSchema, t.Unknown()]) },
  { description: 'The LF-tag policy for a table resource.' },
)

export const LFResourceDetailsSchema = t.Object(
  {
    Database: t.Optional(t.Intersect([DatabaseLFTagPolicySchema, t.Unknown()])),
    Table: t.Optional(t.Intersect([TableLFTagPolicySchema, t.Unknown()])),
  },
  {
    description:
      'Details about the AWS Lake Formation resource (Table or Database) included in the AWS Lake Formation data permission.',
  },
)

export const LFTagPolicyDetailsSchema = t.Object(
  {
    CatalogId: t.Intersect([AwsAccountIdSchema, t.Unknown()]),
    ResourceType: t.Intersect([LFResourceTypeSchema, t.Unknown()]),
    ResourceDetails: t.Intersect([LFResourceDetailsSchema, t.Unknown()]),
  },
  { description: 'Details about the LF-tag policy.' },
)

export const LakeFormationDataPermissionDetailsSchema = t.Object(
  { LFTagPolicy: t.Optional(t.Intersect([LFTagPolicyDetailsSchema, t.Unknown()])) },
  { description: 'Details about the AWS Lake Formation data permission.' },
)

export const LakeFormationDataPermissionTypeSchema = t.Literal('LFTagPolicy')

export const LFPermissionSchema = t.UnionEnum(['DESCRIBE', 'SELECT'], { default: undefined })

export const ListOfLFPermissionsSchema = t.Array(LFPermissionSchema)

export const LakeFormationDataPermissionAssetSchema = t.Object(
  {
    LakeFormationDataPermissionDetails: t.Intersect([
      LakeFormationDataPermissionDetailsSchema,
      t.Unknown(),
    ]),
    LakeFormationDataPermissionType: t.Intersect([
      LakeFormationDataPermissionTypeSchema,
      t.Unknown(),
    ]),
    Permissions: t.Intersect([ListOfLFPermissionsSchema, t.Unknown()]),
    RoleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
  },
  { description: 'The AWS Lake Formation data permission asset.' },
)

export const AssetDetailsSchema = t.Object(
  {
    S3SnapshotAsset: t.Optional(t.Intersect([S3SnapshotAssetSchema, t.Unknown()])),
    RedshiftDataShareAsset: t.Optional(t.Intersect([RedshiftDataShareAssetSchema, t.Unknown()])),
    ApiGatewayApiAsset: t.Optional(t.Intersect([ApiGatewayApiAssetSchema, t.Unknown()])),
    S3DataAccessAsset: t.Optional(t.Intersect([S3DataAccessAssetSchema, t.Unknown()])),
    LakeFormationDataPermissionAsset: t.Optional(
      t.Intersect([LakeFormationDataPermissionAssetSchema, t.Unknown()]),
    ),
  },
  { description: 'Details about the asset.' },
)

export const GetAssetResponseSchema = t.Object({
  Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  AssetDetails: t.Optional(t.Intersect([AssetDetailsSchema, t.Unknown()])),
  AssetType: t.Optional(t.Intersect([AssetTypeSchema, t.Unknown()])),
  CreatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  DataSetId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  Id: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  Name: t.Optional(t.Intersect([AssetNameSchema, t.Unknown()])),
  RevisionId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  SourceId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  UpdatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
})

export const GetDataSetResponseSchema = t.Object({
  Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  AssetType: t.Optional(t.Intersect([AssetTypeSchema, t.Unknown()])),
  CreatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
  Id: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  Name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
  Origin: t.Optional(t.Intersect([OriginSchema, t.Unknown()])),
  OriginDetails: t.Optional(t.Intersect([OriginDetailsSchema, t.Unknown()])),
  SourceId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  Tags: t.Optional(t.Intersect([MapOfStringSchema, t.Unknown()])),
  UpdatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
})

export const GetEventActionResponseSchema = t.Object({
  Action: t.Optional(t.Intersect([ActionSchema, t.Unknown()])),
  Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  CreatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  Event: t.Optional(t.Intersect([EventSchema, t.Unknown()])),
  Id: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  UpdatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
})

export const GetJobResponseSchema = t.Object({
  Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  CreatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  Details: t.Optional(t.Intersect([ResponseDetailsSchema, t.Unknown()])),
  Errors: t.Optional(t.Intersect([ListOfJobErrorSchema, t.Unknown()])),
  Id: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  State: t.Optional(t.Intersect([StateSchema, t.Unknown()])),
  Type: t.Optional(t.Intersect([TypeSchema, t.Unknown()])),
  UpdatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
})

export const GetRevisionResponseSchema = t.Object({
  Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  Comment: t.Optional(t.Intersect([StringMin0Max16384Schema, t.Unknown()])),
  CreatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  DataSetId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  Finalized: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  Id: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  SourceId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  Tags: t.Optional(t.Intersect([MapOfStringSchema, t.Unknown()])),
  UpdatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  RevocationComment: t.Optional(t.Intersect([StringMin10Max512Schema, t.Unknown()])),
  Revoked: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  RevokedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
})

export const NextTokenSchema = t.String()

export const RevisionEntrySchema = t.Object(
  {
    Arn: t.Intersect([ArnSchema, t.Unknown()]),
    Comment: t.Optional(t.Intersect([StringMin0Max16384Schema, t.Unknown()])),
    CreatedAt: t.Intersect([TimestampSchema, t.Unknown()]),
    DataSetId: t.Intersect([IdSchema, t.Unknown()]),
    Finalized: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Id: t.Intersect([IdSchema, t.Unknown()]),
    SourceId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    UpdatedAt: t.Intersect([TimestampSchema, t.Unknown()]),
    RevocationComment: t.Optional(t.Intersect([StringMin10Max512Schema, t.Unknown()])),
    Revoked: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    RevokedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'A revision is a container for one or more assets.' },
)

export const ListOfRevisionEntrySchema = t.Array(RevisionEntrySchema)

export const ListDataSetRevisionsResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  Revisions: t.Optional(t.Intersect([ListOfRevisionEntrySchema, t.Unknown()])),
})

export const DataSetEntrySchema = t.Object(
  {
    Arn: t.Intersect([ArnSchema, t.Unknown()]),
    AssetType: t.Intersect([AssetTypeSchema, t.Unknown()]),
    CreatedAt: t.Intersect([TimestampSchema, t.Unknown()]),
    Description: t.Intersect([DescriptionSchema, t.Unknown()]),
    Id: t.Intersect([IdSchema, t.Unknown()]),
    Name: t.Intersect([NameSchema, t.Unknown()]),
    Origin: t.Intersect([OriginSchema, t.Unknown()]),
    OriginDetails: t.Optional(t.Intersect([OriginDetailsSchema, t.Unknown()])),
    SourceId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    UpdatedAt: t.Intersect([TimestampSchema, t.Unknown()]),
  },
  { description: 'A data set is an AWS resource with one or more revisions.' },
)

export const ListOfDataSetEntrySchema = t.Array(DataSetEntrySchema)

export const ListDataSetsResponseSchema = t.Object({
  DataSets: t.Optional(t.Intersect([ListOfDataSetEntrySchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const EventActionEntrySchema = t.Object(
  {
    Action: t.Intersect([ActionSchema, t.Unknown()]),
    Arn: t.Intersect([ArnSchema, t.Unknown()]),
    CreatedAt: t.Intersect([TimestampSchema, t.Unknown()]),
    Event: t.Intersect([EventSchema, t.Unknown()]),
    Id: t.Intersect([IdSchema, t.Unknown()]),
    UpdatedAt: t.Intersect([TimestampSchema, t.Unknown()]),
  },
  {
    description:
      'An event action is an object that defines the relationship between a specific event and an automated action that will be taken on behalf of the customer.',
  },
)

export const ListOfEventActionEntrySchema = t.Array(EventActionEntrySchema)

export const ListEventActionsResponseSchema = t.Object({
  EventActions: t.Optional(t.Intersect([ListOfEventActionEntrySchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const JobEntrySchema = t.Object(
  {
    Arn: t.Intersect([ArnSchema, t.Unknown()]),
    CreatedAt: t.Intersect([TimestampSchema, t.Unknown()]),
    Details: t.Intersect([ResponseDetailsSchema, t.Unknown()]),
    Errors: t.Optional(t.Intersect([ListOfJobErrorSchema, t.Unknown()])),
    Id: t.Intersect([IdSchema, t.Unknown()]),
    State: t.Intersect([StateSchema, t.Unknown()]),
    Type: t.Intersect([TypeSchema, t.Unknown()]),
    UpdatedAt: t.Intersect([TimestampSchema, t.Unknown()]),
  },
  {
    description:
      'AWS Data Exchange Jobs are asynchronous import or export operations used to create or copy assets. A data set owner can both import and export as they see fit. Someone with an entitlement to a data set can only export. Jobs are deleted 90 days after they are created.',
  },
)

export const ListOfJobEntrySchema = t.Array(JobEntrySchema)

export const ListJobsResponseSchema = t.Object({
  Jobs: t.Optional(t.Intersect([ListOfJobEntrySchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const AssetEntrySchema = t.Object(
  {
    Arn: t.Intersect([ArnSchema, t.Unknown()]),
    AssetDetails: t.Intersect([AssetDetailsSchema, t.Unknown()]),
    AssetType: t.Intersect([AssetTypeSchema, t.Unknown()]),
    CreatedAt: t.Intersect([TimestampSchema, t.Unknown()]),
    DataSetId: t.Intersect([IdSchema, t.Unknown()]),
    Id: t.Intersect([IdSchema, t.Unknown()]),
    Name: t.Intersect([AssetNameSchema, t.Unknown()]),
    RevisionId: t.Intersect([IdSchema, t.Unknown()]),
    SourceId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    UpdatedAt: t.Intersect([TimestampSchema, t.Unknown()]),
  },
  {
    description:
      'An asset in AWS Data Exchange is a piece of data (Amazon S3 object) or a means of fulfilling data (Amazon Redshift datashare or Amazon API Gateway API, AWS Lake Formation data permission, or Amazon S3 data access). The asset can be a structured data file, an image file, or some other data file that can be stored as an Amazon S3 object, an Amazon API Gateway API, or an Amazon Redshift datashare, an AWS Lake Formation data permission, or an Amazon S3 data access. When you create an import job for your files, API Gateway APIs, Amazon Redshift datashares, AWS Lake Formation data permission, or Amazon S3 data access, you create an asset in AWS Data Exchange.',
  },
)

export const ListOfAssetEntrySchema = t.Array(AssetEntrySchema)

export const ListRevisionAssetsResponseSchema = t.Object({
  Assets: t.Optional(t.Intersect([ListOfAssetEntrySchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListTagsForResourceResponseSchema = t.Object({
  Tags: t.Optional(t.Intersect([MapOfStringSchema, t.Unknown()])),
})

export const RevokeRevisionResponseSchema = t.Object({
  Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  Comment: t.Optional(t.Intersect([StringMin0Max16384Schema, t.Unknown()])),
  CreatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  DataSetId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  Finalized: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  Id: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  SourceId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  UpdatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  RevocationComment: t.Optional(t.Intersect([StringMin10Max512Schema, t.Unknown()])),
  Revoked: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  RevokedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
})

export const SendApiAssetResponseSchema = t.Object({
  Body: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  ResponseHeaders: t.Optional(t.Intersect([MapOfStringSchema, t.Unknown()])),
})

export const StartJobResponseSchema = t.Object({})

export const UpdateAssetResponseSchema = t.Object({
  Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  AssetDetails: t.Optional(t.Intersect([AssetDetailsSchema, t.Unknown()])),
  AssetType: t.Optional(t.Intersect([AssetTypeSchema, t.Unknown()])),
  CreatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  DataSetId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  Id: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  Name: t.Optional(t.Intersect([AssetNameSchema, t.Unknown()])),
  RevisionId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  SourceId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  UpdatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
})

export const UpdateDataSetResponseSchema = t.Object({
  Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  AssetType: t.Optional(t.Intersect([AssetTypeSchema, t.Unknown()])),
  CreatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
  Id: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  Name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
  Origin: t.Optional(t.Intersect([OriginSchema, t.Unknown()])),
  OriginDetails: t.Optional(t.Intersect([OriginDetailsSchema, t.Unknown()])),
  SourceId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  UpdatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
})

export const UpdateEventActionResponseSchema = t.Object({
  Action: t.Optional(t.Intersect([ActionSchema, t.Unknown()])),
  Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  CreatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  Event: t.Optional(t.Intersect([EventSchema, t.Unknown()])),
  Id: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  UpdatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
})

export const UpdateRevisionResponseSchema = t.Object({
  Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  Comment: t.Optional(t.Intersect([StringMin0Max16384Schema, t.Unknown()])),
  CreatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  DataSetId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  Finalized: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  Id: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  SourceId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  UpdatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  RevocationComment: t.Optional(t.Intersect([StringMin10Max512Schema, t.Unknown()])),
  Revoked: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  RevokedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
})

export const CancelJobRequestSchema = t.Object({}, { title: 'CancelJobRequest' })

export const CreateDataSetRequestSchema = t.Object(
  {
    AssetType: t.Intersect([AssetTypeSchema, t.Unknown()]),
    Description: t.Intersect([DescriptionSchema, t.Unknown()]),
    Name: t.Intersect([NameSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([MapOfStringSchema, t.Unknown()])),
  },
  { title: 'CreateDataSetRequest' },
)

export const CreateEventActionRequestSchema = t.Object(
  {
    Action: t.Intersect([ActionSchema, t.Unknown()]),
    Event: t.Intersect([EventSchema, t.Unknown()]),
  },
  { title: 'CreateEventActionRequest' },
)

export const RequestDetailsSchema = t.Object(
  {
    ExportAssetToSignedUrl: t.Optional(
      t.Intersect([ExportAssetToSignedUrlRequestDetailsSchema, t.Unknown()]),
    ),
    ExportAssetsToS3: t.Optional(t.Intersect([ExportAssetsToS3RequestDetailsSchema, t.Unknown()])),
    ExportRevisionsToS3: t.Optional(
      t.Intersect([ExportRevisionsToS3RequestDetailsSchema, t.Unknown()]),
    ),
    ImportAssetFromSignedUrl: t.Optional(
      t.Intersect([ImportAssetFromSignedUrlRequestDetailsSchema, t.Unknown()]),
    ),
    ImportAssetsFromS3: t.Optional(
      t.Intersect([ImportAssetsFromS3RequestDetailsSchema, t.Unknown()]),
    ),
    ImportAssetsFromRedshiftDataShares: t.Optional(
      t.Intersect([ImportAssetsFromRedshiftDataSharesRequestDetailsSchema, t.Unknown()]),
    ),
    ImportAssetFromApiGatewayApi: t.Optional(
      t.Intersect([ImportAssetFromApiGatewayApiRequestDetailsSchema, t.Unknown()]),
    ),
    CreateS3DataAccessFromS3Bucket: t.Optional(
      t.Intersect([CreateS3DataAccessFromS3BucketRequestDetailsSchema, t.Unknown()]),
    ),
    ImportAssetsFromLakeFormationTagPolicy: t.Optional(
      t.Intersect([ImportAssetsFromLakeFormationTagPolicyRequestDetailsSchema, t.Unknown()]),
    ),
  },
  { description: 'The details for the request.' },
)

export const CreateJobRequestSchema = t.Object(
  {
    Details: t.Intersect([RequestDetailsSchema, t.Unknown()]),
    Type: t.Intersect([TypeSchema, t.Unknown()]),
  },
  { title: 'CreateJobRequest' },
)

export const CreateRevisionRequestSchema = t.Object(
  {
    Comment: t.Optional(t.Intersect([StringMin0Max16384Schema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([MapOfStringSchema, t.Unknown()])),
  },
  { title: 'CreateRevisionRequest' },
)

export const DeleteAssetRequestSchema = t.Object({}, { title: 'DeleteAssetRequest' })

export const DeleteDataSetRequestSchema = t.Object({}, { title: 'DeleteDataSetRequest' })

export const DeleteEventActionRequestSchema = t.Object({}, { title: 'DeleteEventActionRequest' })

export const DeleteRevisionRequestSchema = t.Object({}, { title: 'DeleteRevisionRequest' })

export const GetAssetRequestSchema = t.Object({}, { title: 'GetAssetRequest' })

export const GetDataSetRequestSchema = t.Object({}, { title: 'GetDataSetRequest' })

export const GetEventActionRequestSchema = t.Object({}, { title: 'GetEventActionRequest' })

export const GetJobRequestSchema = t.Object({}, { title: 'GetJobRequest' })

export const GetRevisionRequestSchema = t.Object({}, { title: 'GetRevisionRequest' })

export const MaxResultsSchema = t.Integer({ minimum: 1, maximum: 200 })

export const ListDataSetRevisionsRequestSchema = t.Object(
  {},
  { title: 'ListDataSetRevisionsRequest' },
)

export const ListDataSetsRequestSchema = t.Object({}, { title: 'ListDataSetsRequest' })

export const ListEventActionsRequestSchema = t.Object({}, { title: 'ListEventActionsRequest' })

export const ListJobsRequestSchema = t.Object({}, { title: 'ListJobsRequest' })

export const ListRevisionAssetsRequestSchema = t.Object({}, { title: 'ListRevisionAssetsRequest' })

export const ListTagsForResourceRequestSchema = t.Object(
  {},
  { title: 'ListTagsForResourceRequest' },
)

export const RevokeRevisionRequestSchema = t.Object(
  { RevocationComment: t.Intersect([StringMin10Max512Schema, t.Unknown()]) },
  { title: 'RevokeRevisionRequest' },
)

export const SendApiAssetRequestSchema = t.Object(
  {
    Body: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RequestHeaders: t.Optional(t.Intersect([MapOfStringSchema, t.Unknown()])),
  },
  { title: 'SendApiAssetRequest' },
)

export const StartJobRequestSchema = t.Object({}, { title: 'StartJobRequest' })

export const TagResourceRequestSchema = t.Object(
  { Tags: t.Intersect([MapOfStringSchema, t.Unknown()]) },
  { title: 'TagResourceRequest' },
)

export const UntagResourceRequestSchema = t.Object({}, { title: 'UntagResourceRequest' })

export const UpdateAssetRequestSchema = t.Object(
  { Name: t.Intersect([AssetNameSchema, t.Unknown()]) },
  { title: 'UpdateAssetRequest' },
)

export const UpdateDataSetRequestSchema = t.Object(
  {
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
  },
  { title: 'UpdateDataSetRequest' },
)

export const UpdateEventActionRequestSchema = t.Object(
  { Action: t.Optional(t.Intersect([ActionSchema, t.Unknown()])) },
  { title: 'UpdateEventActionRequest' },
)

export const UpdateRevisionRequestSchema = t.Object(
  {
    Comment: t.Optional(t.Intersect([StringMin0Max16384Schema, t.Unknown()])),
    Finalized: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'UpdateRevisionRequest' },
)
