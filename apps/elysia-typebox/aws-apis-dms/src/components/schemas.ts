import { t } from 'elysia'

export const AddTagsToResourceResponseSchema = t.Object({}, { example: {}, description: '<p/>' })

export const StringSchema = t.String()

export const TagSchema = t.Object(
  {
    Key: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ResourceArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      '<p>A user-defined key-value pair that describes metadata added to an DMS resource and that is used by operations such as the following:</p> <ul> <li> <p> <code>AddTagsToResource</code> </p> </li> <li> <p> <code>ListTagsForResource</code> </p> </li> <li> <p> <code>RemoveTagsFromResource</code> </p> </li> </ul>',
  },
)

export const TagListSchema = t.Array(TagSchema)

export const AddTagsToResourceMessageSchema = t.Object(
  {
    ResourceArn: t.Intersect([StringSchema, t.Unknown()]),
    Tags: t.Intersect([TagListSchema, t.Unknown()]),
  },
  {
    title: 'AddTagsToResourceMessage',
    description: 'Associates a set of tags with an DMS resource.',
  },
)

export const ResourceNotFoundFaultSchema = t.Unknown()

export const TStampSchema = t.Date()

export const PendingMaintenanceActionSchema = t.Object(
  {
    Action: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AutoAppliedAfterDate: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    ForcedApplyDate: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    OptInStatus: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CurrentApplyDate: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Describes a maintenance action pending for an DMS resource, including when and how it will be applied. This data type is a response element to the <code>DescribePendingMaintenanceActions</code> operation.',
  },
)

export const PendingMaintenanceActionDetailsSchema = t.Array(PendingMaintenanceActionSchema)

export const ResourcePendingMaintenanceActionsSchema = t.Object(
  {
    ResourceIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PendingMaintenanceActionDetails: t.Optional(
      t.Intersect([PendingMaintenanceActionDetailsSchema, t.Unknown()]),
    ),
  },
  { description: 'Identifies an DMS resource and any pending actions for it.' },
)

export const ApplyPendingMaintenanceActionResponseSchema = t.Object(
  {
    ResourcePendingMaintenanceActions: t.Optional(
      t.Intersect([ResourcePendingMaintenanceActionsSchema, t.Unknown()]),
    ),
  },
  { description: '<p/>' },
)

export const ApplyPendingMaintenanceActionMessageSchema = t.Object(
  {
    ReplicationInstanceArn: t.Intersect([StringSchema, t.Unknown()]),
    ApplyAction: t.Intersect([StringSchema, t.Unknown()]),
    OptInType: t.Intersect([StringSchema, t.Unknown()]),
  },
  { title: 'ApplyPendingMaintenanceActionMessage', description: '<p/>' },
)

export const BatchStartRecommendationsErrorEntrySchema = t.Object(
  {
    DatabaseId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Code: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information about the errors that occurred during the analysis of the source database.',
  },
)

export const BatchStartRecommendationsErrorEntryListSchema = t.Array(
  BatchStartRecommendationsErrorEntrySchema,
)

export const BatchStartRecommendationsResponseSchema = t.Object({
  ErrorEntries: t.Optional(
    t.Intersect([BatchStartRecommendationsErrorEntryListSchema, t.Unknown()]),
  ),
})

export const RecommendationSettingsSchema = t.Object(
  {
    InstanceSizingType: t.Intersect([StringSchema, t.Unknown()]),
    WorkloadType: t.Intersect([StringSchema, t.Unknown()]),
  },
  { description: 'Provides information about the required target engine settings.' },
)

export const StartRecommendationsRequestEntrySchema = t.Object(
  {
    DatabaseId: t.Intersect([StringSchema, t.Unknown()]),
    Settings: t.Intersect([RecommendationSettingsSchema, t.Unknown()]),
  },
  {
    description:
      'Provides information about the source database to analyze and provide target recommendations according to the specified requirements.',
  },
)

export const StartRecommendationsRequestEntryListSchema = t.Array(
  StartRecommendationsRequestEntrySchema,
)

export const BatchStartRecommendationsRequestSchema = t.Object(
  { Data: t.Optional(t.Intersect([StartRecommendationsRequestEntryListSchema, t.Unknown()])) },
  { title: 'BatchStartRecommendationsRequest' },
)

export const InvalidResourceStateFaultSchema = t.Unknown()

export const AccessDeniedFaultSchema = t.Unknown()

export const IntegerSchema = t.Integer({ maximum: 9007199254740991 })

export const ReplicationTaskAssessmentRunProgressSchema = t.Object(
  {
    IndividualAssessmentCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    IndividualAssessmentCompletedCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  {
    description:
      'The progress values reported by the <code>AssessmentProgress</code> response element.',
  },
)

export const ReplicationTaskAssessmentRunSchema = t.Object(
  {
    ReplicationTaskAssessmentRunArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ReplicationTaskArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ReplicationTaskAssessmentRunCreationDate: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    AssessmentProgress: t.Optional(
      t.Intersect([ReplicationTaskAssessmentRunProgressSchema, t.Unknown()]),
    ),
    LastFailureMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ServiceAccessRoleArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ResultLocationBucket: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ResultLocationFolder: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ResultEncryptionMode: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ResultKmsKeyArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AssessmentRunName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Provides information that describes a premigration assessment run that you have started using the <code>StartReplicationTaskAssessmentRun</code> operation.</p> <p>Some of the information appears based on other operations that can return the <code>ReplicationTaskAssessmentRun</code> object.</p>',
  },
)

export const CancelReplicationTaskAssessmentRunResponseSchema = t.Object(
  {
    ReplicationTaskAssessmentRun: t.Optional(
      t.Intersect([ReplicationTaskAssessmentRunSchema, t.Unknown()]),
    ),
  },
  { description: '<p/>' },
)

export const CancelReplicationTaskAssessmentRunMessageSchema = t.Object(
  { ReplicationTaskAssessmentRunArn: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'CancelReplicationTaskAssessmentRunMessage', description: '<p/>' },
)

export const ReplicationEndpointTypeValueSchema = t.UnionEnum(['source', 'target'], {
  default: undefined,
})

export const IntegerOptionalSchema = t.Integer({ maximum: 9007199254740991 })

export const DmsSslModeValueSchema = t.UnionEnum(['none', 'require', 'verify-ca', 'verify-full'], {
  default: undefined,
})

export const DynamoDbSettingsSchema = t.Object(
  { ServiceAccessRoleArn: t.Intersect([StringSchema, t.Unknown()]) },
  {
    description:
      'Provides the Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role used to define an Amazon DynamoDB target endpoint.',
  },
)

export const CompressionTypeValueSchema = t.UnionEnum(['none', 'gzip'], { default: undefined })

export const EncryptionModeValueSchema = t.UnionEnum(['sse-s3', 'sse-kms'], { default: undefined })

export const DataFormatValueSchema = t.UnionEnum(['csv', 'parquet'], { default: undefined })

export const EncodingTypeValueSchema = t.UnionEnum(
  ['plain', 'plain-dictionary', 'rle-dictionary'],
  { default: undefined },
)

export const ParquetVersionValueSchema = t.UnionEnum(['parquet-1-0', 'parquet-2-0'], {
  default: undefined,
})

export const BooleanOptionalSchema = t.Boolean()

export const DatePartitionSequenceValueSchema = t.UnionEnum(
  ['YYYYMMDD', 'YYYYMMDDHH', 'YYYYMM', 'MMYYYYDD', 'DDMMYYYY'],
  { default: undefined },
)

export const DatePartitionDelimiterValueSchema = t.UnionEnum(
  ['SLASH', 'UNDERSCORE', 'DASH', 'NONE'],
  { default: undefined },
)

export const CannedAclForObjectsValueSchema = t.UnionEnum(
  [
    'none',
    'private',
    'public-read',
    'public-read-write',
    'authenticated-read',
    'aws-exec-read',
    'bucket-owner-read',
    'bucket-owner-full-control',
  ],
  { default: undefined },
)

export const S3SettingsSchema = t.Object(
  {
    ServiceAccessRoleArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ExternalTableDefinition: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CsvRowDelimiter: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CsvDelimiter: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    BucketFolder: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    BucketName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CompressionType: t.Optional(t.Intersect([CompressionTypeValueSchema, t.Unknown()])),
    EncryptionMode: t.Optional(t.Intersect([EncryptionModeValueSchema, t.Unknown()])),
    ServerSideEncryptionKmsKeyId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DataFormat: t.Optional(t.Intersect([DataFormatValueSchema, t.Unknown()])),
    EncodingType: t.Optional(t.Intersect([EncodingTypeValueSchema, t.Unknown()])),
    DictPageSizeLimit: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    RowGroupLength: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    DataPageSize: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    ParquetVersion: t.Optional(t.Intersect([ParquetVersionValueSchema, t.Unknown()])),
    EnableStatistics: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    IncludeOpForFullLoad: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    CdcInsertsOnly: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    TimestampColumnName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ParquetTimestampInMillisecond: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    CdcInsertsAndUpdates: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    DatePartitionEnabled: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    DatePartitionSequence: t.Optional(t.Intersect([DatePartitionSequenceValueSchema, t.Unknown()])),
    DatePartitionDelimiter: t.Optional(
      t.Intersect([DatePartitionDelimiterValueSchema, t.Unknown()]),
    ),
    UseCsvNoSupValue: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    CsvNoSupValue: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PreserveTransactions: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    CdcPath: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    UseTaskStartTimeForFullLoadTimestamp: t.Optional(
      t.Intersect([BooleanOptionalSchema, t.Unknown()]),
    ),
    CannedAclForObjects: t.Optional(t.Intersect([CannedAclForObjectsValueSchema, t.Unknown()])),
    AddColumnName: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    CdcMaxBatchInterval: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    CdcMinFileSize: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    CsvNullValue: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    IgnoreHeaderRows: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    MaxFileSize: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Rfc4180: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    DatePartitionTimezone: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AddTrailingPaddingCharacter: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    ExpectedBucketOwner: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    GlueCatalogGeneration: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
  },
  { description: 'Settings for exporting data to Amazon S3. ' },
)

export const DmsTransferSettingsSchema = t.Object(
  {
    ServiceAccessRoleArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    BucketName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: ' The settings in JSON format for the DMS Transfer type source endpoint. ' },
)

export const SecretStringSchema = t.String()

export const AuthTypeValueSchema = t.UnionEnum(['no', 'password'], { default: undefined })

export const AuthMechanismValueSchema = t.UnionEnum(['default', 'mongodb_cr', 'scram_sha_1'], {
  default: undefined,
})

export const NestingLevelValueSchema = t.UnionEnum(['none', 'one'], { default: undefined })

export const MongoDbSettingsSchema = t.Object(
  {
    Username: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Password: t.Optional(t.Intersect([SecretStringSchema, t.Unknown()])),
    ServerName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Port: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    DatabaseName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AuthType: t.Optional(t.Intersect([AuthTypeValueSchema, t.Unknown()])),
    AuthMechanism: t.Optional(t.Intersect([AuthMechanismValueSchema, t.Unknown()])),
    NestingLevel: t.Optional(t.Intersect([NestingLevelValueSchema, t.Unknown()])),
    ExtractDocId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DocsToInvestigate: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AuthSource: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    KmsKeyId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SecretsManagerAccessRoleArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SecretsManagerSecretId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Provides information that defines a MongoDB endpoint.' },
)

export const MessageFormatValueSchema = t.UnionEnum(['json', 'json-unformatted'], {
  default: undefined,
})

export const KinesisSettingsSchema = t.Object(
  {
    StreamArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MessageFormat: t.Optional(t.Intersect([MessageFormatValueSchema, t.Unknown()])),
    ServiceAccessRoleArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    IncludeTransactionDetails: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    IncludePartitionValue: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    PartitionIncludeSchemaTable: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    IncludeTableAlterOperations: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    IncludeControlDetails: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    IncludeNullAndEmpty: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    NoHexPrefix: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information that describes an Amazon Kinesis Data Stream endpoint. This information includes the output format of records applied to the endpoint and details of transaction and control table data information.',
  },
)

export const KafkaSecurityProtocolSchema = t.UnionEnum(
  ['plaintext', 'ssl-authentication', 'ssl-encryption', 'sasl-ssl'],
  { default: undefined },
)

export const KafkaSaslMechanismSchema = t.UnionEnum(['scram-sha-512', 'plain'], {
  default: undefined,
})

export const KafkaSettingsSchema = t.Object(
  {
    Broker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Topic: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MessageFormat: t.Optional(t.Intersect([MessageFormatValueSchema, t.Unknown()])),
    IncludeTransactionDetails: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    IncludePartitionValue: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    PartitionIncludeSchemaTable: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    IncludeTableAlterOperations: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    IncludeControlDetails: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    MessageMaxBytes: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    IncludeNullAndEmpty: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    SecurityProtocol: t.Optional(t.Intersect([KafkaSecurityProtocolSchema, t.Unknown()])),
    SslClientCertificateArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SslClientKeyArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SslClientKeyPassword: t.Optional(t.Intersect([SecretStringSchema, t.Unknown()])),
    SslCaCertificateArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SaslUsername: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SaslPassword: t.Optional(t.Intersect([SecretStringSchema, t.Unknown()])),
    NoHexPrefix: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    SaslMechanism: t.Optional(t.Intersect([KafkaSaslMechanismSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information that describes an Apache Kafka endpoint. This information includes the output format of records applied to the endpoint and details of transaction and control table data information.',
  },
)

export const ElasticsearchSettingsSchema = t.Object(
  {
    ServiceAccessRoleArn: t.Intersect([StringSchema, t.Unknown()]),
    EndpointUri: t.Intersect([StringSchema, t.Unknown()]),
    FullLoadErrorPercentage: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    ErrorRetryDuration: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    UseNewMappingType: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
  },
  { description: 'Provides information that defines an OpenSearch endpoint.' },
)

export const NeptuneSettingsSchema = t.Object(
  {
    ServiceAccessRoleArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    S3BucketName: t.Intersect([StringSchema, t.Unknown()]),
    S3BucketFolder: t.Intersect([StringSchema, t.Unknown()]),
    ErrorRetryDuration: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    MaxFileSize: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    MaxRetryCount: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    IamAuthEnabled: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
  },
  { description: 'Provides information that defines an Amazon Neptune endpoint.' },
)

export const RedshiftSettingsSchema = t.Object(
  {
    AcceptAnyDate: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    AfterConnectScript: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    BucketFolder: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    BucketName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CaseSensitiveNames: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    CompUpdate: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    ConnectionTimeout: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    DatabaseName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DateFormat: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EmptyAsNull: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    EncryptionMode: t.Optional(t.Intersect([EncryptionModeValueSchema, t.Unknown()])),
    ExplicitIds: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    FileTransferUploadStreams: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    LoadTimeout: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    MaxFileSize: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Password: t.Optional(t.Intersect([SecretStringSchema, t.Unknown()])),
    Port: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    RemoveQuotes: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    ReplaceInvalidChars: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ReplaceChars: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ServerName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ServiceAccessRoleArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ServerSideEncryptionKmsKeyId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TimeFormat: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TrimBlanks: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    TruncateColumns: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    Username: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    WriteBufferSize: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    SecretsManagerAccessRoleArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SecretsManagerSecretId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MapBooleanAsBoolean: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
  },
  { description: 'Provides information that defines an Amazon Redshift endpoint.' },
)

export const PluginNameValueSchema = t.UnionEnum(['no-preference', 'test-decoding', 'pglogical'], {
  default: undefined,
})

export const PostgreSQLSettingsSchema = t.Object(
  {
    AfterConnectScript: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CaptureDdls: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    MaxFileSize: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    DatabaseName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DdlArtifactsSchema: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ExecuteTimeout: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    FailTasksOnLobTruncation: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    HeartbeatEnable: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    HeartbeatSchema: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    HeartbeatFrequency: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Password: t.Optional(t.Intersect([SecretStringSchema, t.Unknown()])),
    Port: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    ServerName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Username: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SlotName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PluginName: t.Optional(t.Intersect([PluginNameValueSchema, t.Unknown()])),
    SecretsManagerAccessRoleArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SecretsManagerSecretId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TrimSpaceInChar: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    MapBooleanAsBoolean: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
  },
  { description: 'Provides information that defines a PostgreSQL endpoint.' },
)

export const TargetDbTypeSchema = t.UnionEnum(['specific-database', 'multiple-databases'], {
  default: undefined,
})

export const MySQLSettingsSchema = t.Object(
  {
    AfterConnectScript: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CleanSourceMetadataOnMismatch: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    DatabaseName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EventsPollInterval: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    TargetDbType: t.Optional(t.Intersect([TargetDbTypeSchema, t.Unknown()])),
    MaxFileSize: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    ParallelLoadThreads: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Password: t.Optional(t.Intersect([SecretStringSchema, t.Unknown()])),
    Port: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    ServerName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ServerTimezone: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Username: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SecretsManagerAccessRoleArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SecretsManagerSecretId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Provides information that defines a MySQL endpoint.' },
)

export const IntegerListSchema = t.Array(IntegerSchema)

export const CharLengthSemanticsSchema = t.UnionEnum(['default', 'char', 'byte'], {
  default: undefined,
})

export const OracleSettingsSchema = t.Object(
  {
    AddSupplementalLogging: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    ArchivedLogDestId: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    AdditionalArchivedLogDestId: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    ExtraArchivedLogDestIds: t.Optional(t.Intersect([IntegerListSchema, t.Unknown()])),
    AllowSelectNestedTables: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    ParallelAsmReadThreads: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    ReadAheadBlocks: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    AccessAlternateDirectly: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    UseAlternateFolderForOnline: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    OraclePathPrefix: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    UsePathPrefix: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ReplacePathPrefix: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    EnableHomogenousTablespace: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    DirectPathNoLog: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    ArchivedLogsOnly: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    AsmPassword: t.Optional(t.Intersect([SecretStringSchema, t.Unknown()])),
    AsmServer: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AsmUser: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CharLengthSemantics: t.Optional(t.Intersect([CharLengthSemanticsSchema, t.Unknown()])),
    DatabaseName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DirectPathParallelLoad: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    FailTasksOnLobTruncation: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    NumberDatatypeScale: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Password: t.Optional(t.Intersect([SecretStringSchema, t.Unknown()])),
    Port: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    ReadTableSpaceName: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    RetryInterval: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    SecurityDbEncryption: t.Optional(t.Intersect([SecretStringSchema, t.Unknown()])),
    SecurityDbEncryptionName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ServerName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SpatialDataOptionToGeoJsonFunctionName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    StandbyDelayTime: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Username: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    UseBFile: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    UseDirectPathFullLoad: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    UseLogminerReader: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    SecretsManagerAccessRoleArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SecretsManagerSecretId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SecretsManagerOracleAsmAccessRoleArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SecretsManagerOracleAsmSecretId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TrimSpaceInChar: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    ConvertTimestampWithZoneToUTC: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
  },
  { description: 'Provides information that defines an Oracle endpoint.' },
)

export const SybaseSettingsSchema = t.Object(
  {
    DatabaseName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Password: t.Optional(t.Intersect([SecretStringSchema, t.Unknown()])),
    Port: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    ServerName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Username: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SecretsManagerAccessRoleArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SecretsManagerSecretId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Provides information that defines a SAP ASE endpoint.' },
)

export const SafeguardPolicySchema = t.UnionEnum(
  [
    'rely-on-sql-server-replication-agent',
    'exclusive-automatic-truncation',
    'shared-automatic-truncation',
  ],
  { default: undefined },
)

export const TlogAccessModeSchema = t.UnionEnum(
  ['BackupOnly', 'PreferBackup', 'PreferTlog', 'TlogOnly'],
  { default: undefined },
)

export const MicrosoftSQLServerSettingsSchema = t.Object(
  {
    Port: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    BcpPacketSize: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    DatabaseName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ControlTablesFileGroup: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Password: t.Optional(t.Intersect([SecretStringSchema, t.Unknown()])),
    QuerySingleAlwaysOnNode: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    ReadBackupOnly: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    SafeguardPolicy: t.Optional(t.Intersect([SafeguardPolicySchema, t.Unknown()])),
    ServerName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Username: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    UseBcpFullLoad: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    UseThirdPartyBackupDevice: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    SecretsManagerAccessRoleArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SecretsManagerSecretId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TrimSpaceInChar: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    TlogAccessMode: t.Optional(t.Intersect([TlogAccessModeSchema, t.Unknown()])),
    ForceLobLookup: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
  },
  { description: 'Provides information that defines a Microsoft SQL Server endpoint.' },
)

export const IBMDb2SettingsSchema = t.Object(
  {
    DatabaseName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Password: t.Optional(t.Intersect([SecretStringSchema, t.Unknown()])),
    Port: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    ServerName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SetDataCaptureChanges: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    CurrentLsn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxKBytesPerRead: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Username: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SecretsManagerAccessRoleArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SecretsManagerSecretId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Provides information that defines an IBM Db2 LUW endpoint.' },
)

export const DocDbSettingsSchema = t.Object(
  {
    Username: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Password: t.Optional(t.Intersect([SecretStringSchema, t.Unknown()])),
    ServerName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Port: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    DatabaseName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NestingLevel: t.Optional(t.Intersect([NestingLevelValueSchema, t.Unknown()])),
    ExtractDocId: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    DocsToInvestigate: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    KmsKeyId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SecretsManagerAccessRoleArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SecretsManagerSecretId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Provides information that defines a DocumentDB endpoint.' },
)

export const SslSecurityProtocolValueSchema = t.UnionEnum(['plaintext', 'ssl-encryption'], {
  default: undefined,
})

export const RedisAuthTypeValueSchema = t.UnionEnum(['none', 'auth-role', 'auth-token'], {
  default: undefined,
})

export const RedisSettingsSchema = t.Object(
  {
    ServerName: t.Intersect([StringSchema, t.Unknown()]),
    Port: t.Intersect([IntegerSchema, t.Unknown()]),
    SslSecurityProtocol: t.Optional(t.Intersect([SslSecurityProtocolValueSchema, t.Unknown()])),
    AuthType: t.Optional(t.Intersect([RedisAuthTypeValueSchema, t.Unknown()])),
    AuthUserName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AuthPassword: t.Optional(t.Intersect([SecretStringSchema, t.Unknown()])),
    SslCaCertificateArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Provides information that defines a Redis target endpoint.' },
)

export const GcpMySQLSettingsSchema = t.Object(
  {
    AfterConnectScript: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CleanSourceMetadataOnMismatch: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    DatabaseName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EventsPollInterval: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    TargetDbType: t.Optional(t.Intersect([TargetDbTypeSchema, t.Unknown()])),
    MaxFileSize: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    ParallelLoadThreads: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Password: t.Optional(t.Intersect([SecretStringSchema, t.Unknown()])),
    Port: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    ServerName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ServerTimezone: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Username: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SecretsManagerAccessRoleArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SecretsManagerSecretId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Settings in JSON format for the source GCP MySQL endpoint.' },
)

export const EndpointSchema = t.Object(
  {
    EndpointIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EndpointType: t.Optional(t.Intersect([ReplicationEndpointTypeValueSchema, t.Unknown()])),
    EngineName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EngineDisplayName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Username: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ServerName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Port: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    DatabaseName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ExtraConnectionAttributes: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    KmsKeyId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EndpointArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CertificateArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SslMode: t.Optional(t.Intersect([DmsSslModeValueSchema, t.Unknown()])),
    ServiceAccessRoleArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ExternalTableDefinition: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ExternalId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DynamoDbSettings: t.Optional(t.Intersect([DynamoDbSettingsSchema, t.Unknown()])),
    S3Settings: t.Optional(t.Intersect([S3SettingsSchema, t.Unknown()])),
    DmsTransferSettings: t.Optional(t.Intersect([DmsTransferSettingsSchema, t.Unknown()])),
    MongoDbSettings: t.Optional(t.Intersect([MongoDbSettingsSchema, t.Unknown()])),
    KinesisSettings: t.Optional(t.Intersect([KinesisSettingsSchema, t.Unknown()])),
    KafkaSettings: t.Optional(t.Intersect([KafkaSettingsSchema, t.Unknown()])),
    ElasticsearchSettings: t.Optional(t.Intersect([ElasticsearchSettingsSchema, t.Unknown()])),
    NeptuneSettings: t.Optional(t.Intersect([NeptuneSettingsSchema, t.Unknown()])),
    RedshiftSettings: t.Optional(t.Intersect([RedshiftSettingsSchema, t.Unknown()])),
    PostgreSQLSettings: t.Optional(t.Intersect([PostgreSQLSettingsSchema, t.Unknown()])),
    MySQLSettings: t.Optional(t.Intersect([MySQLSettingsSchema, t.Unknown()])),
    OracleSettings: t.Optional(t.Intersect([OracleSettingsSchema, t.Unknown()])),
    SybaseSettings: t.Optional(t.Intersect([SybaseSettingsSchema, t.Unknown()])),
    MicrosoftSQLServerSettings: t.Optional(
      t.Intersect([MicrosoftSQLServerSettingsSchema, t.Unknown()]),
    ),
    IBMDb2Settings: t.Optional(t.Intersect([IBMDb2SettingsSchema, t.Unknown()])),
    DocDbSettings: t.Optional(DocDbSettingsSchema),
    RedisSettings: t.Optional(t.Intersect([RedisSettingsSchema, t.Unknown()])),
    GcpMySQLSettings: t.Optional(t.Intersect([GcpMySQLSettingsSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Describes an endpoint of a database instance in response to operations such as the following:</p> <ul> <li> <p> <code>CreateEndpoint</code> </p> </li> <li> <p> <code>DescribeEndpoint</code> </p> </li> <li> <p> <code>ModifyEndpoint</code> </p> </li> </ul>',
  },
)

export const CreateEndpointResponseSchema = t.Object(
  { Endpoint: t.Optional(t.Intersect([EndpointSchema, t.Unknown()])) },
  {
    example: {
      Endpoint: {
        EndpointArn: 'arn:aws:dms:us-east-1:123456789012:endpoint:RAAR3R22XSH46S3PWLC3NJAWKM',
        EndpointIdentifier: 'test-endpoint-1',
        EndpointType: 'source',
        EngineName: 'mysql',
        KmsKeyId: 'arn:aws:kms:us-east-1:123456789012:key/4c1731d6-5435-ed4d-be13-d53411a7cfbd',
        Port: 3306,
        ServerName: 'mydb.cx1llnox7iyx.us-west-2.rds.amazonaws.com',
        Status: 'active',
        Username: 'username',
      },
    },
    description: '<p/>',
  },
)

export const CreateEndpointMessageSchema = t.Object(
  {
    EndpointIdentifier: t.Intersect([StringSchema, t.Unknown()]),
    EndpointType: t.Intersect([ReplicationEndpointTypeValueSchema, t.Unknown()]),
    EngineName: t.Intersect([StringSchema, t.Unknown()]),
    Username: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Password: t.Optional(t.Intersect([SecretStringSchema, t.Unknown()])),
    ServerName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Port: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    DatabaseName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ExtraConnectionAttributes: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    KmsKeyId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    CertificateArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SslMode: t.Optional(t.Intersect([DmsSslModeValueSchema, t.Unknown()])),
    ServiceAccessRoleArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ExternalTableDefinition: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DynamoDbSettings: t.Optional(t.Intersect([DynamoDbSettingsSchema, t.Unknown()])),
    S3Settings: t.Optional(t.Intersect([S3SettingsSchema, t.Unknown()])),
    DmsTransferSettings: t.Optional(t.Intersect([DmsTransferSettingsSchema, t.Unknown()])),
    MongoDbSettings: t.Optional(t.Intersect([MongoDbSettingsSchema, t.Unknown()])),
    KinesisSettings: t.Optional(t.Intersect([KinesisSettingsSchema, t.Unknown()])),
    KafkaSettings: t.Optional(t.Intersect([KafkaSettingsSchema, t.Unknown()])),
    ElasticsearchSettings: t.Optional(t.Intersect([ElasticsearchSettingsSchema, t.Unknown()])),
    NeptuneSettings: t.Optional(t.Intersect([NeptuneSettingsSchema, t.Unknown()])),
    RedshiftSettings: t.Optional(RedshiftSettingsSchema),
    PostgreSQLSettings: t.Optional(t.Intersect([PostgreSQLSettingsSchema, t.Unknown()])),
    MySQLSettings: t.Optional(t.Intersect([MySQLSettingsSchema, t.Unknown()])),
    OracleSettings: t.Optional(t.Intersect([OracleSettingsSchema, t.Unknown()])),
    SybaseSettings: t.Optional(t.Intersect([SybaseSettingsSchema, t.Unknown()])),
    MicrosoftSQLServerSettings: t.Optional(
      t.Intersect([MicrosoftSQLServerSettingsSchema, t.Unknown()]),
    ),
    IBMDb2Settings: t.Optional(t.Intersect([IBMDb2SettingsSchema, t.Unknown()])),
    ResourceIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DocDbSettings: t.Optional(DocDbSettingsSchema),
    RedisSettings: t.Optional(t.Intersect([RedisSettingsSchema, t.Unknown()])),
    GcpMySQLSettings: t.Optional(t.Intersect([GcpMySQLSettingsSchema, t.Unknown()])),
  },
  { title: 'CreateEndpointMessage', description: '<p/>' },
)

export const KMSKeyNotAccessibleFaultSchema = t.Unknown()

export const ResourceAlreadyExistsFaultSchema = t.Unknown()

export const ResourceQuotaExceededFaultSchema = t.Unknown()

export const S3AccessDeniedFaultSchema = t.Unknown()

export const SourceIdsListSchema = t.Array(StringSchema)

export const EventCategoriesListSchema = t.Array(StringSchema)

export const BooleanSchema = t.Boolean()

export const EventSubscriptionSchema = t.Object(
  {
    CustomerAwsId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CustSubscriptionId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SnsTopicArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SubscriptionCreationTime: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SourceType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SourceIdsList: t.Optional(t.Intersect([SourceIdsListSchema, t.Unknown()])),
    EventCategoriesList: t.Optional(t.Intersect([EventCategoriesListSchema, t.Unknown()])),
    Enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    description:
      'Describes an event notification subscription created by the <code>CreateEventSubscription</code> operation.',
  },
)

export const CreateEventSubscriptionResponseSchema = t.Object(
  { EventSubscription: t.Optional(t.Intersect([EventSubscriptionSchema, t.Unknown()])) },
  { description: '<p/>' },
)

export const CreateEventSubscriptionMessageSchema = t.Object(
  {
    SubscriptionName: t.Intersect([StringSchema, t.Unknown()]),
    SnsTopicArn: t.Intersect([StringSchema, t.Unknown()]),
    SourceType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EventCategories: t.Optional(t.Intersect([EventCategoriesListSchema, t.Unknown()])),
    SourceIds: t.Optional(t.Intersect([SourceIdsListSchema, t.Unknown()])),
    Enabled: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateEventSubscriptionMessage', description: '<p/>' },
)

export const SNSInvalidTopicFaultSchema = t.Unknown()

export const SNSNoAuthorizationFaultSchema = t.Unknown()

export const KMSAccessDeniedFaultSchema = t.Unknown()

export const KMSDisabledFaultSchema = t.Unknown()

export const KMSInvalidStateFaultSchema = t.Unknown()

export const KMSNotFoundFaultSchema = t.Unknown()

export const KMSThrottlingFaultSchema = t.Unknown()

export const CreateFleetAdvisorCollectorResponseSchema = t.Object({
  CollectorReferencedId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  CollectorName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  ServiceAccessRoleArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  S3BucketName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const CreateFleetAdvisorCollectorRequestSchema = t.Object(
  {
    CollectorName: t.Intersect([StringSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ServiceAccessRoleArn: t.Intersect([StringSchema, t.Unknown()]),
    S3BucketName: t.Intersect([StringSchema, t.Unknown()]),
  },
  { title: 'CreateFleetAdvisorCollectorRequest' },
)

export const S3ResourceNotFoundFaultSchema = t.Unknown()

export const VpcSecurityGroupMembershipSchema = t.Object(
  {
    VpcSecurityGroupId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Describes the status of a security group associated with the virtual private cloud (VPC) hosting your replication and DB instances.',
  },
)

export const VpcSecurityGroupMembershipListSchema = t.Array(VpcSecurityGroupMembershipSchema)

export const AvailabilityZoneSchema = t.Object(
  { Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  {
    description:
      'The name of an Availability Zone for use during database migration. <code>AvailabilityZone</code> is an optional parameter to the <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_CreateReplicationInstance.html"> <code>CreateReplicationInstance</code> </a> operation, and it’s value relates to the Amazon Web Services Region of an endpoint. For example, the availability zone of an endpoint in the us-east-1 region might be us-east-1a, us-east-1b, us-east-1c, or us-east-1d.',
  },
)

export const SubnetSchema = t.Object(
  {
    SubnetIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SubnetAvailabilityZone: t.Optional(t.Intersect([AvailabilityZoneSchema, t.Unknown()])),
    SubnetStatus: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'In response to a request by the <code>DescribeReplicationSubnetGroups</code> operation, this object identifies a subnet by its given Availability Zone, subnet identifier, and status.',
  },
)

export const SubnetListSchema = t.Array(SubnetSchema)

export const StringListSchema = t.Array(StringSchema)

export const ReplicationSubnetGroupSchema = t.Object(
  {
    ReplicationSubnetGroupIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ReplicationSubnetGroupDescription: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    VpcId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SubnetGroupStatus: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Subnets: t.Optional(t.Intersect([SubnetListSchema, t.Unknown()])),
    SupportedNetworkTypes: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
  },
  {
    description:
      'Describes a subnet group in response to a request by the <code>DescribeReplicationSubnetGroups</code> operation.',
  },
)

export const ReplicationPendingModifiedValuesSchema = t.Object(
  {
    ReplicationInstanceClass: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AllocatedStorage: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    MultiAZ: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    EngineVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NetworkType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information about the values of pending modifications to a replication instance. This data type is an object of the <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_ReplicationInstance.html"> <code>ReplicationInstance</code> </a> user-defined data type. ',
  },
)

export const ReplicationInstancePublicIpAddressListSchema = t.Array(StringSchema)

export const ReplicationInstancePrivateIpAddressListSchema = t.Array(StringSchema)

export const ReplicationInstanceIpv6AddressListSchema = t.Array(StringSchema)

export const ReplicationInstanceSchema = t.Object(
  {
    ReplicationInstanceIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ReplicationInstanceClass: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ReplicationInstanceStatus: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AllocatedStorage: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    InstanceCreateTime: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    VpcSecurityGroups: t.Optional(t.Intersect([VpcSecurityGroupMembershipListSchema, t.Unknown()])),
    AvailabilityZone: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ReplicationSubnetGroup: t.Optional(t.Intersect([ReplicationSubnetGroupSchema, t.Unknown()])),
    PreferredMaintenanceWindow: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PendingModifiedValues: t.Optional(
      t.Intersect([ReplicationPendingModifiedValuesSchema, t.Unknown()]),
    ),
    MultiAZ: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    EngineVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AutoMinorVersionUpgrade: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    KmsKeyId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ReplicationInstanceArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ReplicationInstancePublicIpAddress: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ReplicationInstancePrivateIpAddress: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ReplicationInstancePublicIpAddresses: t.Optional(
      t.Intersect([ReplicationInstancePublicIpAddressListSchema, t.Unknown()]),
    ),
    ReplicationInstancePrivateIpAddresses: t.Optional(
      t.Intersect([ReplicationInstancePrivateIpAddressListSchema, t.Unknown()]),
    ),
    ReplicationInstanceIpv6Addresses: t.Optional(
      t.Intersect([ReplicationInstanceIpv6AddressListSchema, t.Unknown()]),
    ),
    PubliclyAccessible: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    SecondaryAvailabilityZone: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    FreeUntil: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    DnsNameServers: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NetworkType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Provides information that defines a replication instance.' },
)

export const CreateReplicationInstanceResponseSchema = t.Object(
  { ReplicationInstance: t.Optional(t.Intersect([ReplicationInstanceSchema, t.Unknown()])) },
  {
    example: {
      ReplicationInstance: {
        AllocatedStorage: 5,
        AutoMinorVersionUpgrade: true,
        EngineVersion: '1.5.0',
        KmsKeyId: 'arn:aws:kms:us-east-1:123456789012:key/4c1731d6-5435-ed4d-be13-d53411a7cfbd',
        PendingModifiedValues: {},
        PreferredMaintenanceWindow: 'sun:06:00-sun:14:00',
        PubliclyAccessible: true,
        ReplicationInstanceArn: 'arn:aws:dms:us-east-1:123456789012:rep:6UTDJGBOUS3VI3SUWA66XFJCJQ',
        ReplicationInstanceClass: 'dms.t2.micro',
        ReplicationInstanceIdentifier: 'test-rep-1',
        ReplicationInstanceStatus: 'creating',
        ReplicationSubnetGroup: {
          ReplicationSubnetGroupDescription: 'default',
          ReplicationSubnetGroupIdentifier: 'default',
          SubnetGroupStatus: 'Complete',
          Subnets: [
            {
              SubnetAvailabilityZone: { Name: 'us-east-1d' },
              SubnetIdentifier: 'subnet-f6dd91af',
              SubnetStatus: 'Active',
            },
            {
              SubnetAvailabilityZone: { Name: 'us-east-1b' },
              SubnetIdentifier: 'subnet-3605751d',
              SubnetStatus: 'Active',
            },
            {
              SubnetAvailabilityZone: { Name: 'us-east-1c' },
              SubnetIdentifier: 'subnet-c2daefb5',
              SubnetStatus: 'Active',
            },
            {
              SubnetAvailabilityZone: { Name: 'us-east-1e' },
              SubnetIdentifier: 'subnet-85e90cb8',
              SubnetStatus: 'Active',
            },
          ],
          VpcId: 'vpc-6741a603',
        },
      },
    },
    description: '<p/>',
  },
)

export const VpcSecurityGroupIdListSchema = t.Array(StringSchema)

export const CreateReplicationInstanceMessageSchema = t.Object(
  {
    ReplicationInstanceIdentifier: t.Intersect([StringSchema, t.Unknown()]),
    AllocatedStorage: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    ReplicationInstanceClass: t.Intersect([StringSchema, t.Unknown()]),
    VpcSecurityGroupIds: t.Optional(t.Intersect([VpcSecurityGroupIdListSchema, t.Unknown()])),
    AvailabilityZone: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ReplicationSubnetGroupIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PreferredMaintenanceWindow: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MultiAZ: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    EngineVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AutoMinorVersionUpgrade: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    KmsKeyId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PubliclyAccessible: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    DnsNameServers: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ResourceIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NetworkType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'CreateReplicationInstanceMessage', description: '<p/>' },
)

export const InsufficientResourceCapacityFaultSchema = t.Unknown()

export const StorageQuotaExceededFaultSchema = t.Unknown()

export const ReplicationSubnetGroupDoesNotCoverEnoughAZsSchema = t.Unknown()

export const InvalidSubnetSchema = t.Unknown()

export const CreateReplicationSubnetGroupResponseSchema = t.Object(
  { ReplicationSubnetGroup: t.Optional(t.Intersect([ReplicationSubnetGroupSchema, t.Unknown()])) },
  { example: { ReplicationSubnetGroup: {} }, description: '<p/>' },
)

export const SubnetIdentifierListSchema = t.Array(StringSchema)

export const CreateReplicationSubnetGroupMessageSchema = t.Object(
  {
    ReplicationSubnetGroupIdentifier: t.Intersect([StringSchema, t.Unknown()]),
    ReplicationSubnetGroupDescription: t.Intersect([StringSchema, t.Unknown()]),
    SubnetIds: t.Intersect([SubnetIdentifierListSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateReplicationSubnetGroupMessage', description: '<p/>' },
)

export const MigrationTypeValueSchema = t.UnionEnum(['full-load', 'cdc', 'full-load-and-cdc'], {
  default: undefined,
})

export const LongSchema = t.Integer({ maximum: 9007199254740991 })

export const ReplicationTaskStatsSchema = t.Object(
  {
    FullLoadProgressPercent: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    ElapsedTimeMillis: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    TablesLoaded: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    TablesLoading: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    TablesQueued: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    TablesErrored: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    FreshStartDate: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    StartDate: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    StopDate: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    FullLoadStartDate: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    FullLoadFinishDate: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
  },
  {
    description:
      'In response to a request by the <code>DescribeReplicationTasks</code> operation, this object provides a collection of statistics about a replication task.',
  },
)

export const ReplicationTaskSchema = t.Object(
  {
    ReplicationTaskIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SourceEndpointArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TargetEndpointArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ReplicationInstanceArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MigrationType: t.Optional(t.Intersect([MigrationTypeValueSchema, t.Unknown()])),
    TableMappings: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ReplicationTaskSettings: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LastFailureMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    StopReason: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ReplicationTaskCreationDate: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    ReplicationTaskStartDate: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    CdcStartPosition: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CdcStopPosition: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RecoveryCheckpoint: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ReplicationTaskArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ReplicationTaskStats: t.Optional(t.Intersect([ReplicationTaskStatsSchema, t.Unknown()])),
    TaskData: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TargetReplicationInstanceArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information that describes a replication task created by the <code>CreateReplicationTask</code> operation.',
  },
)

export const CreateReplicationTaskResponseSchema = t.Object(
  { ReplicationTask: t.Optional(t.Intersect([ReplicationTaskSchema, t.Unknown()])) },
  {
    example: {
      ReplicationTask: {
        MigrationType: 'full-load',
        ReplicationInstanceArn: 'arn:aws:dms:us-east-1:123456789012:rep:6UTDJGBOUS3VI3SUWA66XFJCJQ',
        ReplicationTaskArn: 'arn:aws:dms:us-east-1:123456789012:task:OEAMB3NXSTZ6LFYZFEPPBBXPYM',
        ReplicationTaskCreationDate: '2016-12-14T18:25:43Z',
        ReplicationTaskIdentifier: 'task1',
        ReplicationTaskSettings:
          '{"TargetMetadata":{"TargetSchema":"","SupportLobs":true,"FullLobMode":true,"LobChunkSize":64,"LimitedSizeLobMode":false,"LobMaxSize":0},"FullLoadSettings":{"FullLoadEnabled":true,"ApplyChangesEnabled":false,"TargetTablePrepMode":"DROP_AND_CREATE","CreatePkAfterFullLoad":false,"StopTaskCachedChangesApplied":false,"StopTaskCachedChangesNotApplied":false,"ResumeEnabled":false,"ResumeMinTableSize":100000,"ResumeOnlyClusteredPKTables":true,"MaxFullLoadSubTasks":8,"TransactionConsistencyTimeout":600,"CommitRate":10000},"Logging":{"EnableLogging":false}}',
        SourceEndpointArn: 'arn:aws:dms:us-east-1:123456789012:endpoint:ZW5UAN6P4E77EC7YWHK4RZZ3BE',
        Status: 'creating',
        TableMappings: 'file://mappingfile.json',
        TargetEndpointArn: 'arn:aws:dms:us-east-1:123456789012:endpoint:ASXWXJZLNWNT5HTWCGV2BUJQ7E',
      },
    },
    description: '<p/>',
  },
)

export const CreateReplicationTaskMessageSchema = t.Object(
  {
    ReplicationTaskIdentifier: t.Intersect([StringSchema, t.Unknown()]),
    SourceEndpointArn: t.Intersect([StringSchema, t.Unknown()]),
    TargetEndpointArn: t.Intersect([StringSchema, t.Unknown()]),
    ReplicationInstanceArn: t.Intersect([StringSchema, t.Unknown()]),
    MigrationType: t.Intersect([MigrationTypeValueSchema, t.Unknown()]),
    TableMappings: t.Intersect([StringSchema, t.Unknown()]),
    ReplicationTaskSettings: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CdcStartTime: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    CdcStartPosition: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CdcStopPosition: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    TaskData: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ResourceIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'CreateReplicationTaskMessage', description: '<p/>' },
)

export const CertificateWalletSchema = t.String()

export const CertificateSchema = t.Object(
  {
    CertificateIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CertificateCreationDate: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    CertificatePem: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CertificateWallet: t.Optional(t.Intersect([CertificateWalletSchema, t.Unknown()])),
    CertificateArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CertificateOwner: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ValidFromDate: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    ValidToDate: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    SigningAlgorithm: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    KeyLength: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
  },
  {
    description:
      'The SSL certificate that can be used to encrypt connections between the endpoints and the replication instance.',
  },
)

export const DeleteCertificateResponseSchema = t.Object(
  { Certificate: t.Optional(t.Intersect([CertificateSchema, t.Unknown()])) },
  { example: { Certificate: {} } },
)

export const DeleteCertificateMessageSchema = t.Object(
  { CertificateArn: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'DeleteCertificateMessage' },
)

export const ConnectionSchema = t.Object(
  {
    ReplicationInstanceArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EndpointArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LastFailureMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EndpointIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ReplicationInstanceIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Status of the connection between an endpoint and a replication instance, including Amazon Resource Names (ARNs) and the last error message issued.',
  },
)

export const DeleteConnectionResponseSchema = t.Object(
  { Connection: t.Optional(t.Intersect([ConnectionSchema, t.Unknown()])) },
  { example: { Connection: {} }, description: '<p/>' },
)

export const DeleteConnectionMessageSchema = t.Object(
  {
    EndpointArn: t.Intersect([StringSchema, t.Unknown()]),
    ReplicationInstanceArn: t.Intersect([StringSchema, t.Unknown()]),
  },
  { title: 'DeleteConnectionMessage', description: '<p/>' },
)

export const DeleteEndpointResponseSchema = t.Object(
  { Endpoint: t.Optional(t.Intersect([EndpointSchema, t.Unknown()])) },
  {
    example: {
      Endpoint: {
        EndpointArn: 'arn:aws:dms:us-east-1:123456789012:endpoint:RAAR3R22XSH46S3PWLC3NJAWKM',
        EndpointIdentifier: 'test-endpoint-1',
        EndpointType: 'source',
        EngineName: 'mysql',
        KmsKeyId: 'arn:aws:kms:us-east-1:123456789012:key/4c1731d6-5435-ed4d-be13-d53411a7cfbd',
        Port: 3306,
        ServerName: 'mydb.cx1llnox7iyx.us-west-2.rds.amazonaws.com',
        Status: 'active',
        Username: 'username',
      },
    },
    description: '<p/>',
  },
)

export const DeleteEndpointMessageSchema = t.Object(
  { EndpointArn: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'DeleteEndpointMessage', description: '<p/>' },
)

export const DeleteEventSubscriptionResponseSchema = t.Object(
  { EventSubscription: t.Optional(t.Intersect([EventSubscriptionSchema, t.Unknown()])) },
  { description: '<p/>' },
)

export const DeleteEventSubscriptionMessageSchema = t.Object(
  { SubscriptionName: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'DeleteEventSubscriptionMessage', description: '<p/>' },
)

export const DeleteCollectorRequestSchema = t.Object(
  { CollectorReferencedId: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'DeleteCollectorRequest' },
)

export const CollectorNotFoundFaultSchema = t.Unknown()

export const DeleteFleetAdvisorDatabasesResponseSchema = t.Object({
  DatabaseIds: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
})

export const DeleteFleetAdvisorDatabasesRequestSchema = t.Object(
  { DatabaseIds: t.Intersect([StringListSchema, t.Unknown()]) },
  { title: 'DeleteFleetAdvisorDatabasesRequest' },
)

export const InvalidOperationFaultSchema = t.Unknown()

export const DeleteReplicationInstanceResponseSchema = t.Object(
  { ReplicationInstance: t.Optional(t.Intersect([ReplicationInstanceSchema, t.Unknown()])) },
  {
    example: {
      ReplicationInstance: {
        AllocatedStorage: 5,
        AutoMinorVersionUpgrade: true,
        EngineVersion: '1.5.0',
        KmsKeyId: 'arn:aws:kms:us-east-1:123456789012:key/4c1731d6-5435-ed4d-be13-d53411a7cfbd',
        PendingModifiedValues: {},
        PreferredMaintenanceWindow: 'sun:06:00-sun:14:00',
        PubliclyAccessible: true,
        ReplicationInstanceArn: 'arn:aws:dms:us-east-1:123456789012:rep:6UTDJGBOUS3VI3SUWA66XFJCJQ',
        ReplicationInstanceClass: 'dms.t2.micro',
        ReplicationInstanceIdentifier: 'test-rep-1',
        ReplicationInstanceStatus: 'creating',
        ReplicationSubnetGroup: {
          ReplicationSubnetGroupDescription: 'default',
          ReplicationSubnetGroupIdentifier: 'default',
          SubnetGroupStatus: 'Complete',
          Subnets: [
            {
              SubnetAvailabilityZone: { Name: 'us-east-1d' },
              SubnetIdentifier: 'subnet-f6dd91af',
              SubnetStatus: 'Active',
            },
            {
              SubnetAvailabilityZone: { Name: 'us-east-1b' },
              SubnetIdentifier: 'subnet-3605751d',
              SubnetStatus: 'Active',
            },
            {
              SubnetAvailabilityZone: { Name: 'us-east-1c' },
              SubnetIdentifier: 'subnet-c2daefb5',
              SubnetStatus: 'Active',
            },
            {
              SubnetAvailabilityZone: { Name: 'us-east-1e' },
              SubnetIdentifier: 'subnet-85e90cb8',
              SubnetStatus: 'Active',
            },
          ],
          VpcId: 'vpc-6741a603',
        },
      },
    },
    description: '<p/>',
  },
)

export const DeleteReplicationInstanceMessageSchema = t.Object(
  { ReplicationInstanceArn: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'DeleteReplicationInstanceMessage', description: '<p/>' },
)

export const DeleteReplicationSubnetGroupResponseSchema = t.Object(
  {},
  { example: {}, description: '<p/>' },
)

export const DeleteReplicationSubnetGroupMessageSchema = t.Object(
  { ReplicationSubnetGroupIdentifier: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'DeleteReplicationSubnetGroupMessage', description: '<p/>' },
)

export const DeleteReplicationTaskResponseSchema = t.Object(
  { ReplicationTask: t.Optional(t.Intersect([ReplicationTaskSchema, t.Unknown()])) },
  {
    example: {
      ReplicationTask: {
        MigrationType: 'full-load',
        ReplicationInstanceArn: 'arn:aws:dms:us-east-1:123456789012:rep:6UTDJGBOUS3VI3SUWA66XFJCJQ',
        ReplicationTaskArn: 'arn:aws:dms:us-east-1:123456789012:task:OEAMB3NXSTZ6LFYZFEPPBBXPYM',
        ReplicationTaskCreationDate: '2016-12-14T18:25:43Z',
        ReplicationTaskIdentifier: 'task1',
        ReplicationTaskSettings:
          '{"TargetMetadata":{"TargetSchema":"","SupportLobs":true,"FullLobMode":true,"LobChunkSize":64,"LimitedSizeLobMode":false,"LobMaxSize":0},"FullLoadSettings":{"FullLoadEnabled":true,"ApplyChangesEnabled":false,"TargetTablePrepMode":"DROP_AND_CREATE","CreatePkAfterFullLoad":false,"StopTaskCachedChangesApplied":false,"StopTaskCachedChangesNotApplied":false,"ResumeEnabled":false,"ResumeMinTableSize":100000,"ResumeOnlyClusteredPKTables":true,"MaxFullLoadSubTasks":8,"TransactionConsistencyTimeout":600,"CommitRate":10000},"Logging":{"EnableLogging":false}}',
        SourceEndpointArn: 'arn:aws:dms:us-east-1:123456789012:endpoint:ZW5UAN6P4E77EC7YWHK4RZZ3BE',
        Status: 'creating',
        TableMappings: 'file://mappingfile.json',
        TargetEndpointArn: 'arn:aws:dms:us-east-1:123456789012:endpoint:ASXWXJZLNWNT5HTWCGV2BUJQ7E',
      },
    },
    description: '<p/>',
  },
)

export const DeleteReplicationTaskMessageSchema = t.Object(
  { ReplicationTaskArn: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'DeleteReplicationTaskMessage', description: '<p/>' },
)

export const DeleteReplicationTaskAssessmentRunResponseSchema = t.Object(
  {
    ReplicationTaskAssessmentRun: t.Optional(
      t.Intersect([ReplicationTaskAssessmentRunSchema, t.Unknown()]),
    ),
  },
  { description: '<p/>' },
)

export const DeleteReplicationTaskAssessmentRunMessageSchema = t.Object(
  { ReplicationTaskAssessmentRunArn: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'DeleteReplicationTaskAssessmentRunMessage', description: '<p/>' },
)

export const AccountQuotaSchema = t.Object(
  {
    AccountQuotaName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Used: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    Max: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  },
  {
    description:
      'Describes a quota for an Amazon Web Services account, for example the number of replication instances allowed.',
  },
)

export const AccountQuotaListSchema = t.Array(AccountQuotaSchema)

export const DescribeAccountAttributesResponseSchema = t.Object(
  {
    AccountQuotas: t.Optional(t.Intersect([AccountQuotaListSchema, t.Unknown()])),
    UniqueAccountIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    example: {
      AccountQuotas: [
        { AccountQuotaName: 'ReplicationInstances', Max: 20, Used: 0 },
        { AccountQuotaName: 'AllocatedStorage', Max: 20, Used: 0 },
        { AccountQuotaName: 'Endpoints', Max: 20, Used: 0 },
      ],
    },
    description: '<p/>',
  },
)

export const DescribeAccountAttributesMessageSchema = t.Object(
  {},
  { title: 'DescribeAccountAttributesMessage', description: '<p/>' },
)

export const IndividualAssessmentNameListSchema = t.Array(StringSchema)

export const DescribeApplicableIndividualAssessmentsResponseSchema = t.Object(
  {
    IndividualAssessmentNames: t.Optional(
      t.Intersect([IndividualAssessmentNameListSchema, t.Unknown()]),
    ),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: '<p/>' },
)

export const DescribeApplicableIndividualAssessmentsMessageSchema = t.Object(
  {
    ReplicationTaskArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ReplicationInstanceArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SourceEngineName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TargetEngineName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MigrationType: t.Optional(t.Intersect([MigrationTypeValueSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeApplicableIndividualAssessmentsMessage', description: '<p/>' },
)

export const CertificateListSchema = t.Array(CertificateSchema)

export const DescribeCertificatesResponseSchema = t.Object(
  {
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Certificates: t.Optional(t.Intersect([CertificateListSchema, t.Unknown()])),
  },
  { example: { Certificates: [], Marker: '' } },
)

export const FilterValueListSchema = t.Array(StringSchema)

export const FilterSchema = t.Object(
  {
    Name: t.Intersect([StringSchema, t.Unknown()]),
    Values: t.Intersect([FilterValueListSchema, t.Unknown()]),
  },
  {
    description:
      'Identifies the name and value of a filter object. This filter is used to limit the number and type of DMS objects that are returned for a particular <code>Describe*</code> call or similar operation. Filters are used as an optional parameter for certain API operations. ',
  },
)

export const FilterListSchema = t.Array(FilterSchema)

export const DescribeCertificatesMessageSchema = t.Object(
  {
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeCertificatesMessage' },
)

export const ConnectionListSchema = t.Array(ConnectionSchema)

export const DescribeConnectionsResponseSchema = t.Object(
  {
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Connections: t.Optional(t.Intersect([ConnectionListSchema, t.Unknown()])),
  },
  {
    example: {
      Connections: [
        {
          EndpointArn:
            'arn:aws:dms:us-east-arn:aws:dms:us-east-1:123456789012:endpoint:ZW5UAN6P4E77EC7YWHK4RZZ3BE',
          EndpointIdentifier: 'testsrc1',
          ReplicationInstanceArn:
            'arn:aws:dms:us-east-1:123456789012:rep:6UTDJGBOUS3VI3SUWA66XFJCJQ',
          ReplicationInstanceIdentifier: 'test',
          Status: 'successful',
        },
      ],
      Marker: '',
    },
    description: '<p/>',
  },
)

export const DescribeConnectionsMessageSchema = t.Object(
  {
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeConnectionsMessage', description: '<p/>' },
)

export const EndpointSettingTypeValueSchema = t.UnionEnum(
  ['string', 'boolean', 'integer', 'enum'],
  { default: undefined },
)

export const EndpointSettingEnumValuesSchema = t.Array(StringSchema)

export const EndpointSettingSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([EndpointSettingTypeValueSchema, t.Unknown()])),
    EnumValues: t.Optional(t.Intersect([EndpointSettingEnumValuesSchema, t.Unknown()])),
    Sensitive: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    Units: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Applicability: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    IntValueMin: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    IntValueMax: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    DefaultValue: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Endpoint settings.' },
)

export const EndpointSettingsListSchema = t.Array(EndpointSettingSchema)

export const DescribeEndpointSettingsResponseSchema = t.Object({
  Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  EndpointSettings: t.Optional(t.Intersect([EndpointSettingsListSchema, t.Unknown()])),
})

export const DescribeEndpointSettingsMessageSchema = t.Object(
  {
    EngineName: t.Intersect([StringSchema, t.Unknown()]),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeEndpointSettingsMessage' },
)

export const SupportedEndpointTypeSchema = t.Object(
  {
    EngineName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SupportsCDC: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    EndpointType: t.Optional(t.Intersect([ReplicationEndpointTypeValueSchema, t.Unknown()])),
    ReplicationInstanceEngineMinimumVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EngineDisplayName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information about types of supported endpoints in response to a request by the <code>DescribeEndpointTypes</code> operation. This information includes the type of endpoint, the database engine name, and whether change data capture (CDC) is supported.',
  },
)

export const SupportedEndpointTypeListSchema = t.Array(SupportedEndpointTypeSchema)

export const DescribeEndpointTypesResponseSchema = t.Object(
  {
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SupportedEndpointTypes: t.Optional(t.Intersect([SupportedEndpointTypeListSchema, t.Unknown()])),
  },
  { example: { Marker: '', SupportedEndpointTypes: [] }, description: '<p/>' },
)

export const DescribeEndpointTypesMessageSchema = t.Object(
  {
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeEndpointTypesMessage', description: '<p/>' },
)

export const EndpointListSchema = t.Array(EndpointSchema)

export const DescribeEndpointsResponseSchema = t.Object(
  {
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Endpoints: t.Optional(t.Intersect([EndpointListSchema, t.Unknown()])),
  },
  { example: { Endpoints: [], Marker: '' }, description: '<p/>' },
)

export const DescribeEndpointsMessageSchema = t.Object(
  {
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeEndpointsMessage', description: '<p/>' },
)

export const EventCategoryGroupSchema = t.Object(
  {
    SourceType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EventCategories: t.Optional(t.Intersect([EventCategoriesListSchema, t.Unknown()])),
  },
  {
    description:
      'Lists categories of events subscribed to, and generated by, the applicable DMS resource type. This data type appears in response to the <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_EventCategoryGroup.html"> <code>DescribeEventCategories</code> </a> action.',
  },
)

export const EventCategoryGroupListSchema = t.Array(EventCategoryGroupSchema)

export const DescribeEventCategoriesResponseSchema = t.Object(
  { EventCategoryGroupList: t.Optional(t.Intersect([EventCategoryGroupListSchema, t.Unknown()])) },
  { description: '<p/>' },
)

export const DescribeEventCategoriesMessageSchema = t.Object(
  {
    SourceType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
  },
  { title: 'DescribeEventCategoriesMessage', description: '<p/>' },
)

export const EventSubscriptionsListSchema = t.Array(EventSubscriptionSchema)

export const DescribeEventSubscriptionsResponseSchema = t.Object(
  {
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EventSubscriptionsList: t.Optional(t.Intersect([EventSubscriptionsListSchema, t.Unknown()])),
  },
  { description: '<p/>' },
)

export const DescribeEventSubscriptionsMessageSchema = t.Object(
  {
    SubscriptionName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeEventSubscriptionsMessage', description: '<p/>' },
)

export const SourceTypeSchema = t.Literal('replication-instance')

export const EventSchema = t.Object(
  {
    SourceIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SourceType: t.Optional(t.Intersect([SourceTypeSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EventCategories: t.Optional(t.Intersect([EventCategoriesListSchema, t.Unknown()])),
    Date: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
  },
  {
    description:
      'Describes an identifiable significant activity that affects a replication instance or task. This object can provide the message, the available event categories, the date and source of the event, and the DMS resource type.',
  },
)

export const EventListSchema = t.Array(EventSchema)

export const DescribeEventsResponseSchema = t.Object(
  {
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Events: t.Optional(t.Intersect([EventListSchema, t.Unknown()])),
  },
  { description: '<p/>' },
)

export const DescribeEventsMessageSchema = t.Object(
  {
    SourceIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SourceType: t.Optional(t.Intersect([SourceTypeSchema, t.Unknown()])),
    StartTime: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    EndTime: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    Duration: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    EventCategories: t.Optional(t.Intersect([EventCategoriesListSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeEventsMessage', description: '<p/>' },
)

export const VersionStatusSchema = t.UnionEnum(['UP_TO_DATE', 'OUTDATED', 'UNSUPPORTED'], {
  default: undefined,
})

export const CollectorStatusSchema = t.UnionEnum(['UNREGISTERED', 'ACTIVE'], { default: undefined })

export const CollectorHealthCheckSchema = t.Object(
  {
    CollectorStatus: t.Optional(t.Intersect([CollectorStatusSchema, t.Unknown()])),
    LocalCollectorS3Access: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    WebCollectorS3Access: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    WebCollectorGrantedRoleBasedAccess: t.Optional(
      t.Intersect([BooleanOptionalSchema, t.Unknown()]),
    ),
  },
  { description: 'Describes the last Fleet Advisor collector health check.' },
)

export const InventoryDataSchema = t.Object(
  {
    NumberOfDatabases: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    NumberOfSchemas: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
  },
  { description: 'Describes a Fleet Advisor collector inventory.' },
)

export const CollectorResponseSchema = t.Object(
  {
    CollectorReferencedId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CollectorName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CollectorVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    VersionStatus: t.Optional(t.Intersect([VersionStatusSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    S3BucketName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ServiceAccessRoleArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CollectorHealthCheck: t.Optional(CollectorHealthCheckSchema),
    LastDataReceived: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RegisteredDate: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CreatedDate: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ModifiedDate: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    InventoryData: t.Optional(InventoryDataSchema),
  },
  { description: 'Describes a Fleet Advisor collector.' },
)

export const CollectorResponsesSchema = t.Array(CollectorResponseSchema)

export const DescribeFleetAdvisorCollectorsResponseSchema = t.Object({
  Collectors: t.Optional(t.Intersect([CollectorResponsesSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const DescribeFleetAdvisorCollectorsRequestSchema = t.Object(
  {
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeFleetAdvisorCollectorsRequest' },
)

export const LongOptionalSchema = t.Integer({ maximum: 9007199254740991 })

export const ServerShortInfoResponseSchema = t.Object(
  {
    ServerId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    IpAddress: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ServerName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes a server in a Fleet Advisor collector inventory.' },
)

export const DatabaseInstanceSoftwareDetailsResponseSchema = t.Object(
  {
    Engine: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EngineVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EngineEdition: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ServicePack: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SupportLevel: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OsArchitecture: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Tooltip: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes an inventory database instance for a Fleet Advisor collector.' },
)

export const CollectorShortInfoResponseSchema = t.Object(
  {
    CollectorReferencedId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CollectorName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Briefly describes a Fleet Advisor collector.' },
)

export const CollectorsListSchema = t.Array(CollectorShortInfoResponseSchema)

export const DatabaseResponseSchema = t.Object(
  {
    DatabaseId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DatabaseName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    IpAddress: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NumberOfSchemas: t.Optional(t.Intersect([LongOptionalSchema, t.Unknown()])),
    Server: t.Optional(t.Intersect([ServerShortInfoResponseSchema, t.Unknown()])),
    SoftwareDetails: t.Optional(
      t.Intersect([DatabaseInstanceSoftwareDetailsResponseSchema, t.Unknown()]),
    ),
    Collectors: t.Optional(t.Intersect([CollectorsListSchema, t.Unknown()])),
  },
  { description: 'Describes a database in a Fleet Advisor collector inventory.' },
)

export const DatabaseListSchema = t.Array(DatabaseResponseSchema)

export const DescribeFleetAdvisorDatabasesResponseSchema = t.Object({
  Databases: t.Optional(t.Intersect([DatabaseListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const DescribeFleetAdvisorDatabasesRequestSchema = t.Object(
  {
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeFleetAdvisorDatabasesRequest' },
)

export const FleetAdvisorLsaAnalysisResponseSchema = t.Object(
  {
    LsaAnalysisId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Describes a large-scale assessment (LSA) analysis run by a Fleet Advisor collector.',
  },
)

export const FleetAdvisorLsaAnalysisResponseListSchema = t.Array(
  FleetAdvisorLsaAnalysisResponseSchema,
)

export const DescribeFleetAdvisorLsaAnalysisResponseSchema = t.Object({
  Analysis: t.Optional(t.Intersect([FleetAdvisorLsaAnalysisResponseListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const DescribeFleetAdvisorLsaAnalysisRequestSchema = t.Object(
  {
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeFleetAdvisorLsaAnalysisRequest' },
)

export const FleetAdvisorSchemaObjectResponseSchema = t.Object(
  {
    SchemaId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ObjectType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NumberOfObjects: t.Optional(t.Intersect([LongOptionalSchema, t.Unknown()])),
    CodeLineCount: t.Optional(t.Intersect([LongOptionalSchema, t.Unknown()])),
    CodeSize: t.Optional(t.Intersect([LongOptionalSchema, t.Unknown()])),
  },
  { description: 'Describes a schema object in a Fleet Advisor collector inventory.' },
)

export const FleetAdvisorSchemaObjectListSchema = t.Array(FleetAdvisorSchemaObjectResponseSchema)

export const DescribeFleetAdvisorSchemaObjectSummaryResponseSchema = t.Object({
  FleetAdvisorSchemaObjects: t.Optional(
    t.Intersect([FleetAdvisorSchemaObjectListSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const DescribeFleetAdvisorSchemaObjectSummaryRequestSchema = t.Object(
  {
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeFleetAdvisorSchemaObjectSummaryRequest' },
)

export const DatabaseShortInfoResponseSchema = t.Object(
  {
    DatabaseId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DatabaseName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DatabaseIpAddress: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DatabaseEngine: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes a database in a Fleet Advisor collector inventory.' },
)

export const SchemaShortInfoResponseSchema = t.Object(
  {
    SchemaId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SchemaName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DatabaseId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DatabaseName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DatabaseIpAddress: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes a schema in a Fleet Advisor collector inventory.' },
)

export const DoubleOptionalSchema = t.Number({ format: 'double' })

export const SchemaResponseSchema = t.Object(
  {
    CodeLineCount: t.Optional(t.Intersect([LongOptionalSchema, t.Unknown()])),
    CodeSize: t.Optional(t.Intersect([LongOptionalSchema, t.Unknown()])),
    Complexity: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Server: t.Optional(t.Intersect([ServerShortInfoResponseSchema, t.Unknown()])),
    DatabaseInstance: t.Optional(t.Intersect([DatabaseShortInfoResponseSchema, t.Unknown()])),
    SchemaId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SchemaName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OriginalSchema: t.Optional(SchemaShortInfoResponseSchema),
    Similarity: t.Optional(t.Intersect([DoubleOptionalSchema, t.Unknown()])),
  },
  { description: 'Describes a schema in a Fleet Advisor collector inventory.' },
)

export const FleetAdvisorSchemaListSchema = t.Array(SchemaResponseSchema)

export const DescribeFleetAdvisorSchemasResponseSchema = t.Object({
  FleetAdvisorSchemas: t.Optional(t.Intersect([FleetAdvisorSchemaListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const DescribeFleetAdvisorSchemasRequestSchema = t.Object(
  {
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeFleetAdvisorSchemasRequest' },
)

export const AvailabilityZonesListSchema = t.Array(StringSchema)

export const ReleaseStatusValuesSchema = t.UnionEnum(['beta', 'prod'], { default: undefined })

export const OrderableReplicationInstanceSchema = t.Object(
  {
    EngineVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ReplicationInstanceClass: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    StorageType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MinAllocatedStorage: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    MaxAllocatedStorage: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    DefaultAllocatedStorage: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    IncludedAllocatedStorage: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    AvailabilityZones: t.Optional(t.Intersect([AvailabilityZonesListSchema, t.Unknown()])),
    ReleaseStatus: t.Optional(t.Intersect([ReleaseStatusValuesSchema, t.Unknown()])),
  },
  {
    description:
      "In response to the <code>DescribeOrderableReplicationInstances</code> operation, this object describes an available replication instance. This description includes the replication instance's type, engine version, and allocated storage.",
  },
)

export const OrderableReplicationInstanceListSchema = t.Array(OrderableReplicationInstanceSchema)

export const DescribeOrderableReplicationInstancesResponseSchema = t.Object(
  {
    OrderableReplicationInstances: t.Optional(
      t.Intersect([OrderableReplicationInstanceListSchema, t.Unknown()]),
    ),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { example: { Marker: '', OrderableReplicationInstances: [] }, description: '<p/>' },
)

export const DescribeOrderableReplicationInstancesMessageSchema = t.Object(
  {
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeOrderableReplicationInstancesMessage', description: '<p/>' },
)

export const PendingMaintenanceActionsSchema = t.Array(ResourcePendingMaintenanceActionsSchema)

export const DescribePendingMaintenanceActionsResponseSchema = t.Object(
  {
    PendingMaintenanceActions: t.Optional(
      t.Intersect([PendingMaintenanceActionsSchema, t.Unknown()]),
    ),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: '<p/>' },
)

export const DescribePendingMaintenanceActionsMessageSchema = t.Object(
  {
    ReplicationInstanceArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
  },
  { title: 'DescribePendingMaintenanceActionsMessage', description: '<p/>' },
)

export const LimitationSchema = t.Object(
  {
    DatabaseId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EngineName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Impact: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      "<p>Provides information about the limitations of target Amazon Web Services engines.</p> <p>Your source database might include features that the target Amazon Web Services engine doesn't support. Fleet Advisor lists these features as limitations. You should consider these limitations during database migration. For each limitation, Fleet Advisor recommends an action that you can take to address or avoid this limitation.</p>",
  },
)

export const LimitationListSchema = t.Array(LimitationSchema)

export const DescribeRecommendationLimitationsResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Limitations: t.Optional(t.Intersect([LimitationListSchema, t.Unknown()])),
})

export const DescribeRecommendationLimitationsRequestSchema = t.Object(
  {
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeRecommendationLimitationsRequest' },
)

export const RdsRequirementsSchema = t.Object(
  {
    EngineEdition: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    InstanceVcpu: t.Optional(t.Intersect([DoubleOptionalSchema, t.Unknown()])),
    InstanceMemory: t.Optional(t.Intersect([DoubleOptionalSchema, t.Unknown()])),
    StorageSize: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    StorageIops: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    DeploymentOption: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information that describes the requirements to the target engine on Amazon RDS.',
  },
)

export const RdsConfigurationSchema = t.Object(
  {
    EngineEdition: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    InstanceType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    InstanceVcpu: t.Optional(t.Intersect([DoubleOptionalSchema, t.Unknown()])),
    InstanceMemory: t.Optional(t.Intersect([DoubleOptionalSchema, t.Unknown()])),
    StorageType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    StorageSize: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    StorageIops: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    DeploymentOption: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information that describes the configuration of the recommended target engine on Amazon RDS.',
  },
)

export const RdsRecommendationSchema = t.Object(
  {
    RequirementsToTarget: t.Optional(t.Intersect([RdsRequirementsSchema, t.Unknown()])),
    TargetConfiguration: t.Optional(t.Intersect([RdsConfigurationSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information that describes a recommendation of a target engine on Amazon RDS.',
  },
)

export const RecommendationDataSchema = t.Object(
  { RdsEngine: t.Optional(t.Intersect([RdsRecommendationSchema, t.Unknown()])) },
  {
    description: 'Provides information about the target engine for the specified source database.',
  },
)

export const RecommendationSchema = t.Object(
  {
    DatabaseId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EngineName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CreatedDate: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Preferred: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    Settings: t.Optional(t.Intersect([RecommendationSettingsSchema, t.Unknown()])),
    Data: t.Optional(t.Intersect([RecommendationDataSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Provides information that describes a recommendation of a target engine.</p> <p>A <i>recommendation</i> is a set of possible Amazon Web Services target engines that you can choose to migrate your source on-premises database. In this set, Fleet Advisor suggests a single target engine as the right sized migration destination. To determine this rightsized migration destination, Fleet Advisor uses the inventory metadata and metrics from data collector. You can use recommendations before the start of migration to save costs and reduce risks.</p> <p>With recommendations, you can explore different target options and compare metrics, so you can make an informed decision when you choose the migration target.</p>',
  },
)

export const RecommendationListSchema = t.Array(RecommendationSchema)

export const DescribeRecommendationsResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Recommendations: t.Optional(t.Intersect([RecommendationListSchema, t.Unknown()])),
})

export const DescribeRecommendationsRequestSchema = t.Object(
  {
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeRecommendationsRequest' },
)

export const RefreshSchemasStatusTypeValueSchema = t.UnionEnum(
  ['successful', 'failed', 'refreshing'],
  { default: undefined },
)

export const RefreshSchemasStatusSchema = t.Object(
  {
    EndpointArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ReplicationInstanceArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([RefreshSchemasStatusTypeValueSchema, t.Unknown()])),
    LastRefreshDate: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    LastFailureMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information that describes status of a schema at an endpoint specified by the <code>DescribeRefreshSchemaStatus</code> operation.',
  },
)

export const DescribeRefreshSchemasStatusResponseSchema = t.Object(
  { RefreshSchemasStatus: t.Optional(t.Intersect([RefreshSchemasStatusSchema, t.Unknown()])) },
  { example: { RefreshSchemasStatus: {} }, description: '<p/>' },
)

export const DescribeRefreshSchemasStatusMessageSchema = t.Object(
  { EndpointArn: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'DescribeRefreshSchemasStatusMessage', description: '<p/>' },
)

export const ReplicationInstanceTaskLogSchema = t.Object(
  {
    ReplicationTaskName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ReplicationTaskArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ReplicationInstanceTaskLogSize: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  },
  { description: 'Contains metadata for a replication instance task log.' },
)

export const ReplicationInstanceTaskLogsListSchema = t.Array(ReplicationInstanceTaskLogSchema)

export const DescribeReplicationInstanceTaskLogsResponseSchema = t.Object({
  ReplicationInstanceArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  ReplicationInstanceTaskLogs: t.Optional(
    t.Intersect([ReplicationInstanceTaskLogsListSchema, t.Unknown()]),
  ),
  Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const DescribeReplicationInstanceTaskLogsMessageSchema = t.Object(
  {
    ReplicationInstanceArn: t.Intersect([StringSchema, t.Unknown()]),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeReplicationInstanceTaskLogsMessage' },
)

export const ReplicationInstanceListSchema = t.Array(ReplicationInstanceSchema)

export const DescribeReplicationInstancesResponseSchema = t.Object(
  {
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ReplicationInstances: t.Optional(t.Intersect([ReplicationInstanceListSchema, t.Unknown()])),
  },
  { example: { Marker: '', ReplicationInstances: [] }, description: '<p/>' },
)

export const DescribeReplicationInstancesMessageSchema = t.Object(
  {
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeReplicationInstancesMessage', description: '<p/>' },
)

export const ReplicationSubnetGroupsSchema = t.Array(ReplicationSubnetGroupSchema)

export const DescribeReplicationSubnetGroupsResponseSchema = t.Object(
  {
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ReplicationSubnetGroups: t.Optional(t.Intersect([ReplicationSubnetGroupsSchema, t.Unknown()])),
  },
  { example: { Marker: '', ReplicationSubnetGroups: [] }, description: '<p/>' },
)

export const DescribeReplicationSubnetGroupsMessageSchema = t.Object(
  {
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeReplicationSubnetGroupsMessage', description: '<p/>' },
)

export const ReplicationTaskAssessmentResultSchema = t.Object(
  {
    ReplicationTaskIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ReplicationTaskArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ReplicationTaskLastAssessmentDate: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    AssessmentStatus: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AssessmentResultsFile: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AssessmentResults: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    S3ObjectUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: ' The task assessment report in JSON format. ' },
)

export const ReplicationTaskAssessmentResultListSchema = t.Array(
  ReplicationTaskAssessmentResultSchema,
)

export const DescribeReplicationTaskAssessmentResultsResponseSchema = t.Object(
  {
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    BucketName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ReplicationTaskAssessmentResults: t.Optional(
      t.Intersect([ReplicationTaskAssessmentResultListSchema, t.Unknown()]),
    ),
  },
  { description: '<p/>' },
)

export const DescribeReplicationTaskAssessmentResultsMessageSchema = t.Object(
  {
    ReplicationTaskArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeReplicationTaskAssessmentResultsMessage', description: '<p/>' },
)

export const ReplicationTaskAssessmentRunListSchema = t.Array(ReplicationTaskAssessmentRunSchema)

export const DescribeReplicationTaskAssessmentRunsResponseSchema = t.Object(
  {
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ReplicationTaskAssessmentRuns: t.Optional(
      t.Intersect([ReplicationTaskAssessmentRunListSchema, t.Unknown()]),
    ),
  },
  { description: '<p/>' },
)

export const DescribeReplicationTaskAssessmentRunsMessageSchema = t.Object(
  {
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeReplicationTaskAssessmentRunsMessage', description: '<p/>' },
)

export const ReplicationTaskIndividualAssessmentSchema = t.Object(
  {
    ReplicationTaskIndividualAssessmentArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ReplicationTaskAssessmentRunArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    IndividualAssessmentName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ReplicationTaskIndividualAssessmentStartDate: t.Optional(
      t.Intersect([TStampSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Provides information that describes an individual assessment from a premigration assessment run.',
  },
)

export const ReplicationTaskIndividualAssessmentListSchema = t.Array(
  ReplicationTaskIndividualAssessmentSchema,
)

export const DescribeReplicationTaskIndividualAssessmentsResponseSchema = t.Object(
  {
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ReplicationTaskIndividualAssessments: t.Optional(
      t.Intersect([ReplicationTaskIndividualAssessmentListSchema, t.Unknown()]),
    ),
  },
  { description: '<p/>' },
)

export const DescribeReplicationTaskIndividualAssessmentsMessageSchema = t.Object(
  {
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeReplicationTaskIndividualAssessmentsMessage', description: '<p/>' },
)

export const ReplicationTaskListSchema = t.Array(ReplicationTaskSchema)

export const DescribeReplicationTasksResponseSchema = t.Object(
  {
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ReplicationTasks: t.Optional(t.Intersect([ReplicationTaskListSchema, t.Unknown()])),
  },
  { example: { Marker: '', ReplicationTasks: [] }, description: '<p/>' },
)

export const DescribeReplicationTasksMessageSchema = t.Object(
  {
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    WithoutSettings: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
  },
  { title: 'DescribeReplicationTasksMessage', description: '<p/>' },
)

export const SchemaListSchema = t.Array(StringSchema)

export const DescribeSchemasResponseSchema = t.Object(
  {
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Schemas: t.Optional(t.Intersect([SchemaListSchema, t.Unknown()])),
  },
  { example: { Marker: '', Schemas: [] }, description: '<p/>' },
)

export const DescribeSchemasMessageSchema = t.Object(
  {
    EndpointArn: t.Intersect([StringSchema, t.Unknown()]),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeSchemasMessage', description: '<p/>' },
)

export const TableStatisticsSchema = t.Object(
  {
    SchemaName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TableName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Inserts: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    Deletes: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    Updates: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    Ddls: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    AppliedInserts: t.Optional(t.Intersect([LongOptionalSchema, t.Unknown()])),
    AppliedDeletes: t.Optional(t.Intersect([LongOptionalSchema, t.Unknown()])),
    AppliedUpdates: t.Optional(t.Intersect([LongOptionalSchema, t.Unknown()])),
    AppliedDdls: t.Optional(t.Intersect([LongOptionalSchema, t.Unknown()])),
    FullLoadRows: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    FullLoadCondtnlChkFailedRows: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    FullLoadErrorRows: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    FullLoadStartTime: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    FullLoadEndTime: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    FullLoadReloaded: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    LastUpdateTime: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    TableState: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ValidationPendingRecords: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    ValidationFailedRecords: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    ValidationSuspendedRecords: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    ValidationState: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ValidationStateDetails: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Provides a collection of table statistics in response to a request by the <code>DescribeTableStatistics</code> operation.',
  },
)

export const TableStatisticsListSchema = t.Array(TableStatisticsSchema)

export const DescribeTableStatisticsResponseSchema = t.Object(
  {
    ReplicationTaskArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TableStatistics: t.Optional(t.Intersect([TableStatisticsListSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { example: { Marker: '', ReplicationTaskArn: '', TableStatistics: [] }, description: '<p/>' },
)

export const DescribeTableStatisticsMessageSchema = t.Object(
  {
    ReplicationTaskArn: t.Intersect([StringSchema, t.Unknown()]),
    MaxRecords: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
  },
  { title: 'DescribeTableStatisticsMessage', description: '<p/>' },
)

export const ImportCertificateResponseSchema = t.Object(
  { Certificate: t.Optional(t.Intersect([CertificateSchema, t.Unknown()])) },
  { example: { Certificate: {} } },
)

export const ImportCertificateMessageSchema = t.Object(
  {
    CertificateIdentifier: t.Intersect([StringSchema, t.Unknown()]),
    CertificatePem: t.Optional(t.Intersect([SecretStringSchema, t.Unknown()])),
    CertificateWallet: t.Optional(t.Intersect([CertificateWalletSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'ImportCertificateMessage' },
)

export const InvalidCertificateFaultSchema = t.Unknown()

export const ListTagsForResourceResponseSchema = t.Object(
  { TagList: t.Optional(t.Intersect([TagListSchema, t.Unknown()])) },
  { example: { TagList: [] }, description: '<p/>' },
)

export const ArnListSchema = t.Array(StringSchema)

export const ListTagsForResourceMessageSchema = t.Object(
  {
    ResourceArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ResourceArnList: t.Optional(t.Intersect([ArnListSchema, t.Unknown()])),
  },
  { title: 'ListTagsForResourceMessage', description: '<p/>' },
)

export const ModifyEndpointResponseSchema = t.Object(
  { Endpoint: t.Optional(t.Intersect([EndpointSchema, t.Unknown()])) },
  { example: { Endpoint: {} }, description: '<p/>' },
)

export const ModifyEndpointMessageSchema = t.Object(
  {
    EndpointArn: t.Intersect([StringSchema, t.Unknown()]),
    EndpointIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EndpointType: t.Optional(t.Intersect([ReplicationEndpointTypeValueSchema, t.Unknown()])),
    EngineName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Username: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Password: t.Optional(t.Intersect([SecretStringSchema, t.Unknown()])),
    ServerName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Port: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    DatabaseName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ExtraConnectionAttributes: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CertificateArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SslMode: t.Optional(t.Intersect([DmsSslModeValueSchema, t.Unknown()])),
    ServiceAccessRoleArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ExternalTableDefinition: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DynamoDbSettings: t.Optional(t.Intersect([DynamoDbSettingsSchema, t.Unknown()])),
    S3Settings: t.Optional(t.Intersect([S3SettingsSchema, t.Unknown()])),
    DmsTransferSettings: t.Optional(t.Intersect([DmsTransferSettingsSchema, t.Unknown()])),
    MongoDbSettings: t.Optional(t.Intersect([MongoDbSettingsSchema, t.Unknown()])),
    KinesisSettings: t.Optional(t.Intersect([KinesisSettingsSchema, t.Unknown()])),
    KafkaSettings: t.Optional(t.Intersect([KafkaSettingsSchema, t.Unknown()])),
    ElasticsearchSettings: t.Optional(t.Intersect([ElasticsearchSettingsSchema, t.Unknown()])),
    NeptuneSettings: t.Optional(t.Intersect([NeptuneSettingsSchema, t.Unknown()])),
    RedshiftSettings: t.Optional(RedshiftSettingsSchema),
    PostgreSQLSettings: t.Optional(t.Intersect([PostgreSQLSettingsSchema, t.Unknown()])),
    MySQLSettings: t.Optional(t.Intersect([MySQLSettingsSchema, t.Unknown()])),
    OracleSettings: t.Optional(t.Intersect([OracleSettingsSchema, t.Unknown()])),
    SybaseSettings: t.Optional(t.Intersect([SybaseSettingsSchema, t.Unknown()])),
    MicrosoftSQLServerSettings: t.Optional(
      t.Intersect([MicrosoftSQLServerSettingsSchema, t.Unknown()]),
    ),
    IBMDb2Settings: t.Optional(t.Intersect([IBMDb2SettingsSchema, t.Unknown()])),
    DocDbSettings: t.Optional(t.Intersect([DocDbSettingsSchema, t.Unknown()])),
    RedisSettings: t.Optional(t.Intersect([RedisSettingsSchema, t.Unknown()])),
    ExactSettings: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    GcpMySQLSettings: t.Optional(t.Intersect([GcpMySQLSettingsSchema, t.Unknown()])),
  },
  { title: 'ModifyEndpointMessage', description: '<p/>' },
)

export const ModifyEventSubscriptionResponseSchema = t.Object(
  { EventSubscription: t.Optional(t.Intersect([EventSubscriptionSchema, t.Unknown()])) },
  { description: '<p/>' },
)

export const ModifyEventSubscriptionMessageSchema = t.Object(
  {
    SubscriptionName: t.Intersect([StringSchema, t.Unknown()]),
    SnsTopicArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SourceType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EventCategories: t.Optional(t.Intersect([EventCategoriesListSchema, t.Unknown()])),
    Enabled: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
  },
  { title: 'ModifyEventSubscriptionMessage', description: '<p/>' },
)

export const ModifyReplicationInstanceResponseSchema = t.Object(
  { ReplicationInstance: t.Optional(t.Intersect([ReplicationInstanceSchema, t.Unknown()])) },
  {
    example: {
      ReplicationInstance: {
        AllocatedStorage: 5,
        AutoMinorVersionUpgrade: true,
        EngineVersion: '1.5.0',
        KmsKeyId: 'arn:aws:kms:us-east-1:123456789012:key/4c1731d6-5435-ed4d-be13-d53411a7cfbd',
        PendingModifiedValues: {},
        PreferredMaintenanceWindow: 'sun:06:00-sun:14:00',
        PubliclyAccessible: true,
        ReplicationInstanceArn: 'arn:aws:dms:us-east-1:123456789012:rep:6UTDJGBOUS3VI3SUWA66XFJCJQ',
        ReplicationInstanceClass: 'dms.t2.micro',
        ReplicationInstanceIdentifier: 'test-rep-1',
        ReplicationInstanceStatus: 'available',
        ReplicationSubnetGroup: {
          ReplicationSubnetGroupDescription: 'default',
          ReplicationSubnetGroupIdentifier: 'default',
          SubnetGroupStatus: 'Complete',
          Subnets: [
            {
              SubnetAvailabilityZone: { Name: 'us-east-1d' },
              SubnetIdentifier: 'subnet-f6dd91af',
              SubnetStatus: 'Active',
            },
            {
              SubnetAvailabilityZone: { Name: 'us-east-1b' },
              SubnetIdentifier: 'subnet-3605751d',
              SubnetStatus: 'Active',
            },
            {
              SubnetAvailabilityZone: { Name: 'us-east-1c' },
              SubnetIdentifier: 'subnet-c2daefb5',
              SubnetStatus: 'Active',
            },
            {
              SubnetAvailabilityZone: { Name: 'us-east-1e' },
              SubnetIdentifier: 'subnet-85e90cb8',
              SubnetStatus: 'Active',
            },
          ],
          VpcId: 'vpc-6741a603',
        },
      },
    },
    description: '<p/>',
  },
)

export const ModifyReplicationInstanceMessageSchema = t.Object(
  {
    ReplicationInstanceArn: t.Intersect([StringSchema, t.Unknown()]),
    AllocatedStorage: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    ApplyImmediately: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ReplicationInstanceClass: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    VpcSecurityGroupIds: t.Optional(t.Intersect([VpcSecurityGroupIdListSchema, t.Unknown()])),
    PreferredMaintenanceWindow: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MultiAZ: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    EngineVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AllowMajorVersionUpgrade: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    AutoMinorVersionUpgrade: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    ReplicationInstanceIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NetworkType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'ModifyReplicationInstanceMessage', description: '<p/>' },
)

export const UpgradeDependencyFailureFaultSchema = t.Unknown()

export const ModifyReplicationSubnetGroupResponseSchema = t.Object(
  { ReplicationSubnetGroup: t.Optional(t.Intersect([ReplicationSubnetGroupSchema, t.Unknown()])) },
  { example: { ReplicationSubnetGroup: {} }, description: '<p/>' },
)

export const ModifyReplicationSubnetGroupMessageSchema = t.Object(
  {
    ReplicationSubnetGroupIdentifier: t.Intersect([StringSchema, t.Unknown()]),
    ReplicationSubnetGroupDescription: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SubnetIds: t.Intersect([SubnetIdentifierListSchema, t.Unknown()]),
  },
  { title: 'ModifyReplicationSubnetGroupMessage', description: '<p/>' },
)

export const SubnetAlreadyInUseSchema = t.Unknown()

export const ModifyReplicationTaskResponseSchema = t.Object(
  { ReplicationTask: t.Optional(t.Intersect([ReplicationTaskSchema, t.Unknown()])) },
  { description: '<p/>' },
)

export const ModifyReplicationTaskMessageSchema = t.Object(
  {
    ReplicationTaskArn: t.Intersect([StringSchema, t.Unknown()]),
    ReplicationTaskIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MigrationType: t.Optional(t.Intersect([MigrationTypeValueSchema, t.Unknown()])),
    TableMappings: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ReplicationTaskSettings: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CdcStartTime: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    CdcStartPosition: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CdcStopPosition: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TaskData: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'ModifyReplicationTaskMessage', description: '<p/>' },
)

export const MoveReplicationTaskResponseSchema = t.Object(
  { ReplicationTask: t.Optional(t.Intersect([ReplicationTaskSchema, t.Unknown()])) },
  { description: '<p/>' },
)

export const MoveReplicationTaskMessageSchema = t.Object(
  {
    ReplicationTaskArn: t.Intersect([StringSchema, t.Unknown()]),
    TargetReplicationInstanceArn: t.Intersect([StringSchema, t.Unknown()]),
  },
  { title: 'MoveReplicationTaskMessage', description: '<p/>' },
)

export const RebootReplicationInstanceResponseSchema = t.Object({
  ReplicationInstance: t.Optional(t.Intersect([ReplicationInstanceSchema, t.Unknown()])),
})

export const RebootReplicationInstanceMessageSchema = t.Object(
  {
    ReplicationInstanceArn: t.Intersect([StringSchema, t.Unknown()]),
    ForceFailover: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
    ForcePlannedFailover: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])),
  },
  { title: 'RebootReplicationInstanceMessage' },
)

export const RefreshSchemasResponseSchema = t.Object(
  { RefreshSchemasStatus: t.Optional(t.Intersect([RefreshSchemasStatusSchema, t.Unknown()])) },
  { example: { RefreshSchemasStatus: {} }, description: '<p/>' },
)

export const RefreshSchemasMessageSchema = t.Object(
  {
    EndpointArn: t.Intersect([StringSchema, t.Unknown()]),
    ReplicationInstanceArn: t.Intersect([StringSchema, t.Unknown()]),
  },
  { title: 'RefreshSchemasMessage', description: '<p/>' },
)

export const ReloadTablesResponseSchema = t.Object({
  ReplicationTaskArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const TableToReloadSchema = t.Object(
  {
    SchemaName: t.Intersect([StringSchema, t.Unknown()]),
    TableName: t.Intersect([StringSchema, t.Unknown()]),
  },
  { description: 'Provides the name of the schema and table to be reloaded.' },
)

export const TableListToReloadSchema = t.Array(TableToReloadSchema)

export const ReloadOptionValueSchema = t.UnionEnum(['data-reload', 'validate-only'], {
  default: undefined,
})

export const ReloadTablesMessageSchema = t.Object(
  {
    ReplicationTaskArn: t.Intersect([StringSchema, t.Unknown()]),
    TablesToReload: t.Intersect([TableListToReloadSchema, t.Unknown()]),
    ReloadOption: t.Optional(t.Intersect([ReloadOptionValueSchema, t.Unknown()])),
  },
  { title: 'ReloadTablesMessage' },
)

export const RemoveTagsFromResourceResponseSchema = t.Object(
  {},
  { example: {}, description: '<p/>' },
)

export const KeyListSchema = t.Array(StringSchema)

export const RemoveTagsFromResourceMessageSchema = t.Object(
  {
    ResourceArn: t.Intersect([StringSchema, t.Unknown()]),
    TagKeys: t.Intersect([KeyListSchema, t.Unknown()]),
  },
  {
    title: 'RemoveTagsFromResourceMessage',
    description: 'Removes one or more tags from an DMS resource.',
  },
)

export const RunFleetAdvisorLsaAnalysisResponseSchema = t.Object({
  LsaAnalysisId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const StartRecommendationsRequestSchema = t.Object(
  {
    DatabaseId: t.Intersect([StringSchema, t.Unknown()]),
    Settings: t.Intersect([RecommendationSettingsSchema, t.Unknown()]),
  },
  { title: 'StartRecommendationsRequest' },
)

export const StartReplicationTaskResponseSchema = t.Object(
  { ReplicationTask: t.Optional(t.Intersect([ReplicationTaskSchema, t.Unknown()])) },
  {
    example: {
      ReplicationTask: {
        MigrationType: 'full-load',
        ReplicationInstanceArn: 'arn:aws:dms:us-east-1:123456789012:rep:6UTDJGBOUS3VI3SUWA66XFJCJQ',
        ReplicationTaskArn: 'arn:aws:dms:us-east-1:123456789012:task:OEAMB3NXSTZ6LFYZFEPPBBXPYM',
        ReplicationTaskCreationDate: '2016-12-14T18:25:43Z',
        ReplicationTaskIdentifier: 'task1',
        ReplicationTaskSettings:
          '{"TargetMetadata":{"TargetSchema":"","SupportLobs":true,"FullLobMode":true,"LobChunkSize":64,"LimitedSizeLobMode":false,"LobMaxSize":0},"FullLoadSettings":{"FullLoadEnabled":true,"ApplyChangesEnabled":false,"TargetTablePrepMode":"DROP_AND_CREATE","CreatePkAfterFullLoad":false,"StopTaskCachedChangesApplied":false,"StopTaskCachedChangesNotApplied":false,"ResumeEnabled":false,"ResumeMinTableSize":100000,"ResumeOnlyClusteredPKTables":true,"MaxFullLoadSubTasks":8,"TransactionConsistencyTimeout":600,"CommitRate":10000},"Logging":{"EnableLogging":false}}',
        SourceEndpointArn: 'arn:aws:dms:us-east-1:123456789012:endpoint:ZW5UAN6P4E77EC7YWHK4RZZ3BE',
        Status: 'creating',
        TableMappings: 'file://mappingfile.json',
        TargetEndpointArn: 'arn:aws:dms:us-east-1:123456789012:endpoint:ASXWXJZLNWNT5HTWCGV2BUJQ7E',
      },
    },
    description: '<p/>',
  },
)

export const StartReplicationTaskTypeValueSchema = t.UnionEnum(
  ['start-replication', 'resume-processing', 'reload-target'],
  { default: undefined },
)

export const StartReplicationTaskMessageSchema = t.Object(
  {
    ReplicationTaskArn: t.Intersect([StringSchema, t.Unknown()]),
    StartReplicationTaskType: t.Intersect([StartReplicationTaskTypeValueSchema, t.Unknown()]),
    CdcStartTime: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    CdcStartPosition: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CdcStopPosition: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'StartReplicationTaskMessage', description: '<p/>' },
)

export const StartReplicationTaskAssessmentResponseSchema = t.Object(
  { ReplicationTask: t.Optional(t.Intersect([ReplicationTaskSchema, t.Unknown()])) },
  { description: '<p/>' },
)

export const StartReplicationTaskAssessmentMessageSchema = t.Object(
  { ReplicationTaskArn: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'StartReplicationTaskAssessmentMessage', description: '<p/>' },
)

export const StartReplicationTaskAssessmentRunResponseSchema = t.Object(
  {
    ReplicationTaskAssessmentRun: t.Optional(
      t.Intersect([ReplicationTaskAssessmentRunSchema, t.Unknown()]),
    ),
  },
  { description: '<p/>' },
)

export const IncludeTestListSchema = t.Array(StringSchema)

export const ExcludeTestListSchema = t.Array(StringSchema)

export const StartReplicationTaskAssessmentRunMessageSchema = t.Object(
  {
    ReplicationTaskArn: t.Intersect([StringSchema, t.Unknown()]),
    ServiceAccessRoleArn: t.Intersect([StringSchema, t.Unknown()]),
    ResultLocationBucket: t.Intersect([StringSchema, t.Unknown()]),
    ResultLocationFolder: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ResultEncryptionMode: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ResultKmsKeyArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AssessmentRunName: t.Intersect([StringSchema, t.Unknown()]),
    IncludeOnly: t.Optional(t.Intersect([IncludeTestListSchema, t.Unknown()])),
    Exclude: t.Optional(t.Intersect([ExcludeTestListSchema, t.Unknown()])),
  },
  { title: 'StartReplicationTaskAssessmentRunMessage', description: '<p/>' },
)

export const KMSFaultSchema = t.Unknown()

export const StopReplicationTaskResponseSchema = t.Object(
  { ReplicationTask: t.Optional(t.Intersect([ReplicationTaskSchema, t.Unknown()])) },
  {
    example: {
      ReplicationTask: {
        MigrationType: 'full-load',
        ReplicationInstanceArn: 'arn:aws:dms:us-east-1:123456789012:rep:6UTDJGBOUS3VI3SUWA66XFJCJQ',
        ReplicationTaskArn: 'arn:aws:dms:us-east-1:123456789012:task:OEAMB3NXSTZ6LFYZFEPPBBXPYM',
        ReplicationTaskCreationDate: '2016-12-14T18:25:43Z',
        ReplicationTaskIdentifier: 'task1',
        ReplicationTaskSettings:
          '{"TargetMetadata":{"TargetSchema":"","SupportLobs":true,"FullLobMode":true,"LobChunkSize":64,"LimitedSizeLobMode":false,"LobMaxSize":0},"FullLoadSettings":{"FullLoadEnabled":true,"ApplyChangesEnabled":false,"TargetTablePrepMode":"DROP_AND_CREATE","CreatePkAfterFullLoad":false,"StopTaskCachedChangesApplied":false,"StopTaskCachedChangesNotApplied":false,"ResumeEnabled":false,"ResumeMinTableSize":100000,"ResumeOnlyClusteredPKTables":true,"MaxFullLoadSubTasks":8,"TransactionConsistencyTimeout":600,"CommitRate":10000},"Logging":{"EnableLogging":false}}',
        SourceEndpointArn: 'arn:aws:dms:us-east-1:123456789012:endpoint:ZW5UAN6P4E77EC7YWHK4RZZ3BE',
        Status: 'creating',
        TableMappings: 'file://mappingfile.json',
        TargetEndpointArn: 'arn:aws:dms:us-east-1:123456789012:endpoint:ASXWXJZLNWNT5HTWCGV2BUJQ7E',
      },
    },
    description: '<p/>',
  },
)

export const StopReplicationTaskMessageSchema = t.Object(
  { ReplicationTaskArn: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'StopReplicationTaskMessage', description: '<p/>' },
)

export const TestConnectionResponseSchema = t.Object(
  { Connection: t.Optional(t.Intersect([ConnectionSchema, t.Unknown()])) },
  { example: { Connection: {} }, description: '<p/>' },
)

export const TestConnectionMessageSchema = t.Object(
  {
    ReplicationInstanceArn: t.Intersect([StringSchema, t.Unknown()]),
    EndpointArn: t.Intersect([StringSchema, t.Unknown()]),
  },
  { title: 'TestConnectionMessage', description: '<p/>' },
)

export const UpdateSubscriptionsToEventBridgeResponseSchema = t.Object(
  { Result: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: '<p/>' },
)

export const UpdateSubscriptionsToEventBridgeMessageSchema = t.Object(
  { ForceMove: t.Optional(t.Intersect([BooleanOptionalSchema, t.Unknown()])) },
  { title: 'UpdateSubscriptionsToEventBridgeMessage', description: '<p/>' },
)
