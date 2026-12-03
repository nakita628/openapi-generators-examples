import { t } from 'elysia'

export const BatchStatementErrorCodeEnumSchema = t.UnionEnum(
  [
    'ConditionalCheckFailed',
    'ItemCollectionSizeLimitExceeded',
    'RequestLimitExceeded',
    'ValidationError',
    'ProvisionedThroughputExceeded',
    'TransactionConflict',
    'ThrottlingError',
    'InternalServerError',
    'ResourceNotFound',
    'AccessDenied',
    'DuplicateItem',
  ],
  { default: undefined },
)

export const StringSchema = t.String()

export const StringAttributeValueSchema = t.String()

export const NumberAttributeValueSchema = t.String()

export const BinaryAttributeValueSchema = t.String()

export const StringSetAttributeValueSchema = t.Array(StringAttributeValueSchema)

export const NumberSetAttributeValueSchema = t.Array(NumberAttributeValueSchema)

export const BinarySetAttributeValueSchema = t.Array(BinaryAttributeValueSchema)

export const NullAttributeValueSchema = t.Boolean()

export const BooleanAttributeValueSchema = t.Boolean()

export const AttributeValueSchema = t.Recursive((Self) =>
  t.Object(
    {
      S: t.Optional(t.Intersect([StringAttributeValueSchema, t.Unknown()])),
      N: t.Optional(t.Intersect([NumberAttributeValueSchema, t.Unknown()])),
      B: t.Optional(t.Intersect([BinaryAttributeValueSchema, t.Unknown()])),
      SS: t.Optional(t.Intersect([StringSetAttributeValueSchema, t.Unknown()])),
      NS: t.Optional(t.Intersect([NumberSetAttributeValueSchema, t.Unknown()])),
      BS: t.Optional(t.Intersect([BinarySetAttributeValueSchema, t.Unknown()])),
      M: t.Optional(t.Intersect([t.Record(t.String(), Self), t.Unknown()])),
      L: t.Optional(t.Intersect([t.Array(Self), t.Unknown()])),
      NULL: t.Optional(t.Intersect([NullAttributeValueSchema, t.Unknown()])),
      BOOL: t.Optional(t.Intersect([BooleanAttributeValueSchema, t.Unknown()])),
    },
    {
      description:
        '<p>Represents the data for an attribute.</p> <p>Each attribute value is described as a name-value pair. The name is the data type, and the value is the data itself.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.NamingRulesDataTypes.html#HowItWorks.DataTypes">Data Types</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
    },
  ),
)

export const ListAttributeValueSchema = t.Array(AttributeValueSchema)

export const MapAttributeValueSchema = t.Record(t.String(), AttributeValueSchema)

export const AttributeMapSchema = t.Record(t.String(), AttributeValueSchema)

export const BatchStatementErrorSchema = t.Object(
  {
    Code: t.Optional(t.Intersect([BatchStatementErrorCodeEnumSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Item: t.Optional(t.Intersect([AttributeMapSchema, t.Unknown()])),
  },
  { description: ' An error associated with a statement in a PartiQL batch that was run. ' },
)

export const TableNameSchema = t.String({
  pattern: '[a-zA-Z0-9_.-]+',
  minLength: 3,
  maxLength: 255,
})

export const BatchStatementResponseSchema = t.Object(
  {
    Error: t.Optional(t.Intersect([BatchStatementErrorSchema, t.Unknown()])),
    TableName: t.Optional(t.Intersect([TableNameSchema, t.Unknown()])),
    Item: t.Optional(t.Intersect([AttributeMapSchema, t.Unknown()])),
  },
  { description: ' A PartiQL batch statement response.. ' },
)

export const PartiQLBatchResponseSchema = t.Array(BatchStatementResponseSchema)

export const ConsumedCapacityUnitsSchema = t.Number({ format: 'double' })

export const CapacitySchema = t.Object(
  {
    ReadCapacityUnits: t.Optional(t.Intersect([ConsumedCapacityUnitsSchema, t.Unknown()])),
    WriteCapacityUnits: t.Optional(t.Intersect([ConsumedCapacityUnitsSchema, t.Unknown()])),
    CapacityUnits: t.Optional(t.Intersect([ConsumedCapacityUnitsSchema, t.Unknown()])),
  },
  {
    description:
      'Represents the amount of provisioned throughput capacity consumed on a table or an index.',
  },
)

export const SecondaryIndexesCapacityMapSchema = t.Record(t.String(), CapacitySchema)

export const ConsumedCapacitySchema = t.Object(
  {
    TableName: t.Optional(t.Intersect([TableNameSchema, t.Unknown()])),
    CapacityUnits: t.Optional(t.Intersect([ConsumedCapacityUnitsSchema, t.Unknown()])),
    ReadCapacityUnits: t.Optional(t.Intersect([ConsumedCapacityUnitsSchema, t.Unknown()])),
    WriteCapacityUnits: t.Optional(t.Intersect([ConsumedCapacityUnitsSchema, t.Unknown()])),
    Table: t.Optional(t.Intersect([CapacitySchema, t.Unknown()])),
    LocalSecondaryIndexes: t.Optional(
      t.Intersect([SecondaryIndexesCapacityMapSchema, t.Unknown()]),
    ),
    GlobalSecondaryIndexes: t.Optional(
      t.Intersect([SecondaryIndexesCapacityMapSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'The capacity units consumed by an operation. The data returned includes the total provisioned throughput consumed, along with statistics for the table and any indexes involved in the operation. <code>ConsumedCapacity</code> is only returned if the request asked for it. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/ProvisionedThroughputIntro.html">Provisioned Throughput</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
  },
)

export const ConsumedCapacityMultipleSchema = t.Array(ConsumedCapacitySchema)

export const BatchExecuteStatementOutputSchema = t.Object({
  Responses: t.Optional(t.Intersect([PartiQLBatchResponseSchema, t.Unknown()])),
  ConsumedCapacity: t.Optional(t.Intersect([ConsumedCapacityMultipleSchema, t.Unknown()])),
})

export const PartiQLStatementSchema = t.String({ minLength: 1, maxLength: 8192 })

export const PreparedStatementParametersSchema = t.Array(AttributeValueSchema, { minItems: 1 })

export const ConsistentReadSchema = t.Boolean()

export const ReturnValuesOnConditionCheckFailureSchema = t.UnionEnum(['ALL_OLD', 'NONE'], {
  default: undefined,
})

export const BatchStatementRequestSchema = t.Object(
  {
    Statement: t.Intersect([PartiQLStatementSchema, t.Unknown()]),
    Parameters: t.Optional(t.Intersect([PreparedStatementParametersSchema, t.Unknown()])),
    ConsistentRead: t.Optional(t.Intersect([ConsistentReadSchema, t.Unknown()])),
    ReturnValuesOnConditionCheckFailure: t.Optional(
      t.Intersect([ReturnValuesOnConditionCheckFailureSchema, t.Unknown()]),
    ),
  },
  { description: ' A PartiQL batch statement request. ' },
)

export const PartiQLBatchRequestSchema = t.Array(BatchStatementRequestSchema, {
  minItems: 1,
  maxItems: 25,
})

export const ReturnConsumedCapacitySchema = t.UnionEnum(['INDEXES', 'TOTAL', 'NONE'], {
  description:
    '<p>Determines the level of detail about either provisioned or on-demand throughput consumption that is returned in the response:</p> <ul> <li> <p> <code>INDEXES</code> - The response includes the aggregate <code>ConsumedCapacity</code> for the operation, together with <code>ConsumedCapacity</code> for each table and secondary index that was accessed.</p> <p>Note that some operations, such as <code>GetItem</code> and <code>BatchGetItem</code>, do not access any indexes at all. In these cases, specifying <code>INDEXES</code> will only return <code>ConsumedCapacity</code> information for table(s).</p> </li> <li> <p> <code>TOTAL</code> - The response includes only the aggregate <code>ConsumedCapacity</code> for the operation.</p> </li> <li> <p> <code>NONE</code> - No <code>ConsumedCapacity</code> details are included in the response.</p> </li> </ul>',
  default: undefined,
})

export const BatchExecuteStatementInputSchema = t.Object(
  {
    Statements: t.Intersect([PartiQLBatchRequestSchema, t.Unknown()]),
    ReturnConsumedCapacity: t.Optional(ReturnConsumedCapacitySchema),
  },
  { title: 'BatchExecuteStatementInput' },
)

export const RequestLimitExceededSchema = t.Unknown()

export const InternalServerErrorSchema = t.Unknown()

export const ItemListSchema = t.Array(AttributeMapSchema)

export const BatchGetResponseMapSchema = t.Record(t.String(), ItemListSchema)

export const KeySchema = t.Record(t.String(), AttributeValueSchema)

export const KeyListSchema = t.Array(KeySchema, { minItems: 1, maxItems: 100 })

export const AttributeNameSchema = t.String({ maxLength: 65535 })

export const AttributeNameListSchema = t.Array(AttributeNameSchema, { minItems: 1 })

export const ProjectionExpressionSchema = t.String()

export const ExpressionAttributeNameMapSchema = t.Record(t.String(), AttributeNameSchema)

export const KeysAndAttributesSchema = t.Object(
  {
    Keys: t.Intersect([KeyListSchema, t.Unknown()]),
    AttributesToGet: t.Optional(t.Intersect([AttributeNameListSchema, t.Unknown()])),
    ConsistentRead: t.Optional(t.Intersect([ConsistentReadSchema, t.Unknown()])),
    ProjectionExpression: t.Optional(t.Intersect([ProjectionExpressionSchema, t.Unknown()])),
    ExpressionAttributeNames: t.Optional(
      t.Intersect([ExpressionAttributeNameMapSchema, t.Unknown()]),
    ),
  },
  {
    description:
      '<p>Represents a set of primary keys and, for each key, the attributes to retrieve from the table.</p> <p>For each primary key, you must provide <i>all</i> of the key attributes. For example, with a simple primary key, you only need to provide the partition key. For a composite primary key, you must provide <i>both</i> the partition key and the sort key.</p>',
  },
)

export const BatchGetRequestMapSchema = t.Record(t.String(), KeysAndAttributesSchema, {
  minProperties: 1,
  maxProperties: 100,
})

export const BatchGetItemOutputSchema = t.Object(
  {
    Responses: t.Optional(t.Intersect([BatchGetResponseMapSchema, t.Unknown()])),
    UnprocessedKeys: t.Optional(t.Intersect([BatchGetRequestMapSchema, t.Unknown()])),
    ConsumedCapacity: t.Optional(t.Intersect([ConsumedCapacityMultipleSchema, t.Unknown()])),
  },
  {
    example: {
      Responses: {
        Music: [
          { AlbumTitle: { S: 'Somewhat Famous' } },
          { AlbumTitle: { S: 'Blue Sky Blues' } },
          { AlbumTitle: { S: 'Louder Than Ever' } },
        ],
      },
    },
    description: 'Represents the output of a <code>BatchGetItem</code> operation.',
  },
)

export const BatchGetItemInputSchema = t.Object(
  {
    RequestItems: t.Intersect([BatchGetRequestMapSchema, t.Unknown()]),
    ReturnConsumedCapacity: t.Optional(ReturnConsumedCapacitySchema),
  },
  {
    title: 'BatchGetItemInput',
    description: 'Represents the input of a <code>BatchGetItem</code> operation.',
  },
)

export const ProvisionedThroughputExceededExceptionSchema = t.Unknown()

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const PutItemInputAttributeMapSchema = t.Record(t.String(), AttributeValueSchema)

export const PutRequestSchema = t.Object(
  { Item: t.Intersect([PutItemInputAttributeMapSchema, t.Unknown()]) },
  { description: 'Represents a request to perform a <code>PutItem</code> operation on an item.' },
)

export const DeleteRequestSchema = t.Object(
  { Key: t.Intersect([KeySchema, t.Unknown()]) },
  {
    description: 'Represents a request to perform a <code>DeleteItem</code> operation on an item.',
  },
)

export const WriteRequestSchema = t.Object(
  {
    PutRequest: t.Optional(t.Intersect([PutRequestSchema, t.Unknown()])),
    DeleteRequest: t.Optional(t.Intersect([DeleteRequestSchema, t.Unknown()])),
  },
  {
    description:
      'Represents an operation to perform - either <code>DeleteItem</code> or <code>PutItem</code>. You can only request one of these operations, not both, in a single <code>WriteRequest</code>. If you do need to perform both of these operations, you need to provide two separate <code>WriteRequest</code> objects.',
  },
)

export const WriteRequestsSchema = t.Array(WriteRequestSchema, { minItems: 1, maxItems: 25 })

export const BatchWriteItemRequestMapSchema = t.Record(t.String(), WriteRequestsSchema, {
  minProperties: 1,
  maxProperties: 25,
})

export const ItemCollectionKeyAttributeMapSchema = t.Record(t.String(), AttributeValueSchema)

export const ItemCollectionSizeEstimateBoundSchema = t.Number({ format: 'double' })

export const ItemCollectionSizeEstimateRangeSchema = t.Array(ItemCollectionSizeEstimateBoundSchema)

export const ItemCollectionMetricsSchema = t.Object(
  {
    ItemCollectionKey: t.Optional(t.Intersect([ItemCollectionKeyAttributeMapSchema, t.Unknown()])),
    SizeEstimateRangeGB: t.Optional(
      t.Intersect([ItemCollectionSizeEstimateRangeSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Information about item collections, if any, that were affected by the operation. <code>ItemCollectionMetrics</code> is only returned if the request asked for it. If the table does not have any local secondary indexes, this information is not returned in the response.',
  },
)

export const ItemCollectionMetricsMultipleSchema = t.Array(ItemCollectionMetricsSchema)

export const ItemCollectionMetricsPerTableSchema = t.Record(
  t.String(),
  ItemCollectionMetricsMultipleSchema,
)

export const BatchWriteItemOutputSchema = t.Object(
  {
    UnprocessedItems: t.Optional(t.Intersect([BatchWriteItemRequestMapSchema, t.Unknown()])),
    ItemCollectionMetrics: t.Optional(
      t.Intersect([ItemCollectionMetricsPerTableSchema, t.Unknown()]),
    ),
    ConsumedCapacity: t.Optional(t.Intersect([ConsumedCapacityMultipleSchema, t.Unknown()])),
  },
  { example: {}, description: 'Represents the output of a <code>BatchWriteItem</code> operation.' },
)

export const ReturnItemCollectionMetricsSchema = t.UnionEnum(['SIZE', 'NONE'], {
  default: undefined,
})

export const BatchWriteItemInputSchema = t.Object(
  {
    RequestItems: t.Intersect([BatchWriteItemRequestMapSchema, t.Unknown()]),
    ReturnConsumedCapacity: t.Optional(ReturnConsumedCapacitySchema),
    ReturnItemCollectionMetrics: t.Optional(
      t.Intersect([ReturnItemCollectionMetricsSchema, t.Unknown()]),
    ),
  },
  {
    title: 'BatchWriteItemInput',
    description: 'Represents the input of a <code>BatchWriteItem</code> operation.',
  },
)

export const ItemCollectionSizeLimitExceededExceptionSchema = t.Unknown()

export const BackupArnSchema = t.String({ minLength: 37, maxLength: 1024 })

export const BackupNameSchema = t.String({
  pattern: '[a-zA-Z0-9_.-]+',
  minLength: 3,
  maxLength: 255,
})

export const BackupSizeBytesSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const BackupStatusSchema = t.UnionEnum(['CREATING', 'DELETED', 'AVAILABLE'], {
  default: undefined,
})

export const BackupTypeSchema = t.UnionEnum(['USER', 'SYSTEM', 'AWS_BACKUP'], {
  default: undefined,
})

export const BackupCreationDateTimeSchema = t.Date()

export const DateSchema = t.Date()

export const BackupDetailsSchema = t.Object(
  {
    BackupArn: t.Intersect([BackupArnSchema, t.Unknown()]),
    BackupName: t.Intersect([BackupNameSchema, t.Unknown()]),
    BackupSizeBytes: t.Optional(t.Intersect([BackupSizeBytesSchema, t.Unknown()])),
    BackupStatus: t.Intersect([BackupStatusSchema, t.Unknown()]),
    BackupType: t.Intersect([BackupTypeSchema, t.Unknown()]),
    BackupCreationDateTime: t.Intersect([BackupCreationDateTimeSchema, t.Unknown()]),
    BackupExpiryDateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
  },
  { description: 'Contains the details of the backup created for the table.' },
)

export const CreateBackupOutputSchema = t.Object({
  BackupDetails: t.Optional(t.Intersect([BackupDetailsSchema, t.Unknown()])),
})

export const CreateBackupInputSchema = t.Object(
  {
    TableName: t.Intersect([TableNameSchema, t.Unknown()]),
    BackupName: t.Intersect([BackupNameSchema, t.Unknown()]),
  },
  { title: 'CreateBackupInput' },
)

export const TableNotFoundExceptionSchema = t.Unknown()

export const TableInUseExceptionSchema = t.Unknown()

export const ContinuousBackupsUnavailableExceptionSchema = t.Unknown()

export const BackupInUseExceptionSchema = t.Unknown()

export const LimitExceededExceptionSchema = t.Unknown()

export const RegionNameSchema = t.String()

export const ReplicaStatusSchema = t.UnionEnum(
  [
    'CREATING',
    'CREATION_FAILED',
    'UPDATING',
    'DELETING',
    'ACTIVE',
    'REGION_DISABLED',
    'INACCESSIBLE_ENCRYPTION_CREDENTIALS',
  ],
  { default: undefined },
)

export const ReplicaStatusDescriptionSchema = t.String()

export const ReplicaStatusPercentProgressSchema = t.String()

export const KMSMasterKeyIdSchema = t.String()

export const PositiveLongObjectSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const ProvisionedThroughputOverrideSchema = t.Object(
  { ReadCapacityUnits: t.Optional(t.Intersect([PositiveLongObjectSchema, t.Unknown()])) },
  {
    description:
      "Replica-specific provisioned throughput settings. If not specified, uses the source table's provisioned throughput settings.",
  },
)

export const IndexNameSchema = t.String({
  pattern: '[a-zA-Z0-9_.-]+',
  minLength: 3,
  maxLength: 255,
})

export const ReplicaGlobalSecondaryIndexDescriptionSchema = t.Object(
  {
    IndexName: t.Optional(t.Intersect([IndexNameSchema, t.Unknown()])),
    ProvisionedThroughputOverride: t.Optional(
      t.Intersect([ProvisionedThroughputOverrideSchema, t.Unknown()]),
    ),
  },
  { description: 'Represents the properties of a replica global secondary index.' },
)

export const ReplicaGlobalSecondaryIndexDescriptionListSchema = t.Array(
  ReplicaGlobalSecondaryIndexDescriptionSchema,
)

export const TableClassSchema = t.UnionEnum(['STANDARD', 'STANDARD_INFREQUENT_ACCESS'], {
  default: undefined,
})

export const TableClassSummarySchema = t.Object(
  {
    TableClass: t.Optional(t.Intersect([TableClassSchema, t.Unknown()])),
    LastUpdateDateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
  },
  { description: 'Contains details of the table class.' },
)

export const ReplicaDescriptionSchema = t.Object(
  {
    RegionName: t.Optional(t.Intersect([RegionNameSchema, t.Unknown()])),
    ReplicaStatus: t.Optional(t.Intersect([ReplicaStatusSchema, t.Unknown()])),
    ReplicaStatusDescription: t.Optional(
      t.Intersect([ReplicaStatusDescriptionSchema, t.Unknown()]),
    ),
    ReplicaStatusPercentProgress: t.Optional(
      t.Intersect([ReplicaStatusPercentProgressSchema, t.Unknown()]),
    ),
    KMSMasterKeyId: t.Optional(t.Intersect([KMSMasterKeyIdSchema, t.Unknown()])),
    ProvisionedThroughputOverride: t.Optional(
      t.Intersect([ProvisionedThroughputOverrideSchema, t.Unknown()]),
    ),
    GlobalSecondaryIndexes: t.Optional(
      t.Intersect([ReplicaGlobalSecondaryIndexDescriptionListSchema, t.Unknown()]),
    ),
    ReplicaInaccessibleDateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    ReplicaTableClassSummary: t.Optional(TableClassSummarySchema),
  },
  { description: 'Contains the details of the replica.' },
)

export const ReplicaDescriptionListSchema = t.Array(ReplicaDescriptionSchema)

export const GlobalTableArnStringSchema = t.String()

export const GlobalTableStatusSchema = t.UnionEnum(['CREATING', 'ACTIVE', 'DELETING', 'UPDATING'], {
  default: undefined,
})

export const GlobalTableDescriptionSchema = t.Object(
  {
    ReplicationGroup: t.Optional(t.Intersect([ReplicaDescriptionListSchema, t.Unknown()])),
    GlobalTableArn: t.Optional(t.Intersect([GlobalTableArnStringSchema, t.Unknown()])),
    CreationDateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    GlobalTableStatus: t.Optional(t.Intersect([GlobalTableStatusSchema, t.Unknown()])),
    GlobalTableName: t.Optional(t.Intersect([TableNameSchema, t.Unknown()])),
  },
  { description: 'Contains details about the global table.' },
)

export const CreateGlobalTableOutputSchema = t.Object({
  GlobalTableDescription: t.Optional(t.Intersect([GlobalTableDescriptionSchema, t.Unknown()])),
})

export const ReplicaSchema = t.Object(
  { RegionName: t.Optional(t.Intersect([RegionNameSchema, t.Unknown()])) },
  { description: 'Represents the properties of a replica.' },
)

export const ReplicaListSchema = t.Array(ReplicaSchema)

export const CreateGlobalTableInputSchema = t.Object(
  {
    GlobalTableName: t.Intersect([TableNameSchema, t.Unknown()]),
    ReplicationGroup: t.Intersect([ReplicaListSchema, t.Unknown()]),
  },
  { title: 'CreateGlobalTableInput' },
)

export const GlobalTableAlreadyExistsExceptionSchema = t.Unknown()

export const KeySchemaAttributeNameSchema = t.String({ minLength: 1, maxLength: 255 })

export const ScalarAttributeTypeSchema = t.UnionEnum(['S', 'N', 'B'], { default: undefined })

export const AttributeDefinitionSchema = t.Object(
  {
    AttributeName: t.Intersect([KeySchemaAttributeNameSchema, t.Unknown()]),
    AttributeType: t.Intersect([ScalarAttributeTypeSchema, t.Unknown()]),
  },
  {
    description: 'Represents an attribute for describing the key schema for the table and indexes.',
  },
)

export const AttributeDefinitionsSchema = t.Array(AttributeDefinitionSchema)

export const KeyTypeSchema = t.UnionEnum(['HASH', 'RANGE'], { default: undefined })

export const KeySchemaElementSchema = t.Object(
  {
    AttributeName: t.Intersect([KeySchemaAttributeNameSchema, t.Unknown()]),
    KeyType: t.Intersect([KeyTypeSchema, t.Unknown()]),
  },
  {
    description:
      '<p>Represents <i>a single element</i> of a key schema. A key schema specifies the attributes that make up the primary key of a table, or the key attributes of an index.</p> <p>A <code>KeySchemaElement</code> represents exactly one attribute of the primary key. For example, a simple primary key would be represented by one <code>KeySchemaElement</code> (for the partition key). A composite primary key would require one <code>KeySchemaElement</code> for the partition key, and another <code>KeySchemaElement</code> for the sort key.</p> <p>A <code>KeySchemaElement</code> must be a scalar, top-level attribute (not a nested attribute). The data type must be one of String, Number, or Binary. The attribute cannot be nested within a List or a Map.</p>',
  },
)

export const KeySchemaSchema = t.Array(KeySchemaElementSchema, { minItems: 1, maxItems: 2 })

export const TableStatusSchema = t.UnionEnum(
  [
    'CREATING',
    'UPDATING',
    'DELETING',
    'ACTIVE',
    'INACCESSIBLE_ENCRYPTION_CREDENTIALS',
    'ARCHIVING',
    'ARCHIVED',
  ],
  { default: undefined },
)

export const NonNegativeLongObjectSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const ProvisionedThroughputDescriptionSchema = t.Object(
  {
    LastIncreaseDateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    LastDecreaseDateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    NumberOfDecreasesToday: t.Optional(t.Intersect([PositiveLongObjectSchema, t.Unknown()])),
    ReadCapacityUnits: t.Optional(t.Intersect([NonNegativeLongObjectSchema, t.Unknown()])),
    WriteCapacityUnits: t.Optional(t.Intersect([NonNegativeLongObjectSchema, t.Unknown()])),
  },
  {
    description:
      'Represents the provisioned throughput settings for the table, consisting of read and write capacity units, along with data about increases and decreases.',
  },
)

export const LongObjectSchema = t.Integer({ maximum: 9007199254740991 })

export const TableIdSchema = t.String({
  pattern: '[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}',
})

export const BillingModeSchema = t.UnionEnum(['PROVISIONED', 'PAY_PER_REQUEST'], {
  default: undefined,
})

export const BillingModeSummarySchema = t.Object(
  {
    BillingMode: t.Optional(t.Intersect([BillingModeSchema, t.Unknown()])),
    LastUpdateToPayPerRequestDateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Contains the details for the read/write capacity mode. This page talks about <code>PROVISIONED</code> and <code>PAY_PER_REQUEST</code> billing modes. For more information about these modes, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.ReadWriteCapacityMode.html">Read/write capacity mode</a>.</p> <note> <p>You may need to switch to on-demand mode at least once in order to return a <code>BillingModeSummary</code> response.</p> </note>',
  },
)

export const ProjectionTypeSchema = t.UnionEnum(['ALL', 'KEYS_ONLY', 'INCLUDE'], {
  default: undefined,
})

export const NonKeyAttributeNameSchema = t.String({ minLength: 1, maxLength: 255 })

export const NonKeyAttributeNameListSchema = t.Array(NonKeyAttributeNameSchema, {
  minItems: 1,
  maxItems: 20,
})

export const ProjectionSchema = t.Object(
  {
    ProjectionType: t.Optional(t.Intersect([ProjectionTypeSchema, t.Unknown()])),
    NonKeyAttributes: t.Optional(t.Intersect([NonKeyAttributeNameListSchema, t.Unknown()])),
  },
  {
    description:
      'Represents attributes that are copied (projected) from the table into an index. These are in addition to the primary key attributes and index key attributes, which are automatically projected.',
  },
)

export const LocalSecondaryIndexDescriptionSchema = t.Object(
  {
    IndexName: t.Optional(t.Intersect([IndexNameSchema, t.Unknown()])),
    KeySchema: t.Optional(t.Intersect([KeySchemaSchema, t.Unknown()])),
    Projection: t.Optional(t.Intersect([ProjectionSchema, t.Unknown()])),
    IndexSizeBytes: t.Optional(t.Intersect([LongObjectSchema, t.Unknown()])),
    ItemCount: t.Optional(t.Intersect([LongObjectSchema, t.Unknown()])),
    IndexArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Represents the properties of a local secondary index.' },
)

export const LocalSecondaryIndexDescriptionListSchema = t.Array(
  LocalSecondaryIndexDescriptionSchema,
)

export const IndexStatusSchema = t.UnionEnum(['CREATING', 'UPDATING', 'DELETING', 'ACTIVE'], {
  default: undefined,
})

export const BackfillingSchema = t.Boolean()

export const GlobalSecondaryIndexDescriptionSchema = t.Object(
  {
    IndexName: t.Optional(t.Intersect([IndexNameSchema, t.Unknown()])),
    KeySchema: t.Optional(t.Intersect([KeySchemaSchema, t.Unknown()])),
    Projection: t.Optional(t.Intersect([ProjectionSchema, t.Unknown()])),
    IndexStatus: t.Optional(t.Intersect([IndexStatusSchema, t.Unknown()])),
    Backfilling: t.Optional(t.Intersect([BackfillingSchema, t.Unknown()])),
    ProvisionedThroughput: t.Optional(
      t.Intersect([ProvisionedThroughputDescriptionSchema, t.Unknown()]),
    ),
    IndexSizeBytes: t.Optional(t.Intersect([LongObjectSchema, t.Unknown()])),
    ItemCount: t.Optional(t.Intersect([LongObjectSchema, t.Unknown()])),
    IndexArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Represents the properties of a global secondary index.' },
)

export const GlobalSecondaryIndexDescriptionListSchema = t.Array(
  GlobalSecondaryIndexDescriptionSchema,
)

export const StreamEnabledSchema = t.Boolean()

export const StreamViewTypeSchema = t.UnionEnum(
  ['NEW_IMAGE', 'OLD_IMAGE', 'NEW_AND_OLD_IMAGES', 'KEYS_ONLY'],
  { default: undefined },
)

export const StreamSpecificationSchema = t.Object(
  {
    StreamEnabled: t.Intersect([StreamEnabledSchema, t.Unknown()]),
    StreamViewType: t.Optional(t.Intersect([StreamViewTypeSchema, t.Unknown()])),
  },
  { description: 'Represents the DynamoDB Streams configuration for a table in DynamoDB.' },
)

export const StreamArnSchema = t.String({ minLength: 37, maxLength: 1024 })

export const TableArnSchema = t.String()

export const RestoreInProgressSchema = t.Boolean()

export const RestoreSummarySchema = t.Object(
  {
    SourceBackupArn: t.Optional(t.Intersect([BackupArnSchema, t.Unknown()])),
    SourceTableArn: t.Optional(t.Intersect([TableArnSchema, t.Unknown()])),
    RestoreDateTime: t.Intersect([DateSchema, t.Unknown()]),
    RestoreInProgress: t.Intersect([RestoreInProgressSchema, t.Unknown()]),
  },
  { description: 'Contains details for the restore.' },
)

export const SSEStatusSchema = t.UnionEnum(
  ['ENABLING', 'ENABLED', 'DISABLING', 'DISABLED', 'UPDATING'],
  { default: undefined },
)

export const SSETypeSchema = t.UnionEnum(['AES256', 'KMS'], { default: undefined })

export const KMSMasterKeyArnSchema = t.String()

export const SSEDescriptionSchema = t.Object(
  {
    Status: t.Optional(t.Intersect([SSEStatusSchema, t.Unknown()])),
    SSEType: t.Optional(t.Intersect([SSETypeSchema, t.Unknown()])),
    KMSMasterKeyArn: t.Optional(t.Intersect([KMSMasterKeyArnSchema, t.Unknown()])),
    InaccessibleEncryptionDateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
  },
  { description: 'The description of the server-side encryption status on the specified table.' },
)

export const ArchivalReasonSchema = t.String()

export const ArchivalSummarySchema = t.Object(
  {
    ArchivalDateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    ArchivalReason: t.Optional(t.Intersect([ArchivalReasonSchema, t.Unknown()])),
    ArchivalBackupArn: t.Optional(t.Intersect([BackupArnSchema, t.Unknown()])),
  },
  { description: 'Contains details of a table archival operation.' },
)

export const DeletionProtectionEnabledSchema = t.Boolean()

export const TableDescriptionSchema = t.Object(
  {
    AttributeDefinitions: t.Optional(t.Intersect([AttributeDefinitionsSchema, t.Unknown()])),
    TableName: t.Optional(t.Intersect([TableNameSchema, t.Unknown()])),
    KeySchema: t.Optional(t.Intersect([KeySchemaSchema, t.Unknown()])),
    TableStatus: t.Optional(t.Intersect([TableStatusSchema, t.Unknown()])),
    CreationDateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    ProvisionedThroughput: t.Optional(
      t.Intersect([ProvisionedThroughputDescriptionSchema, t.Unknown()]),
    ),
    TableSizeBytes: t.Optional(t.Intersect([LongObjectSchema, t.Unknown()])),
    ItemCount: t.Optional(t.Intersect([LongObjectSchema, t.Unknown()])),
    TableArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TableId: t.Optional(t.Intersect([TableIdSchema, t.Unknown()])),
    BillingModeSummary: t.Optional(t.Intersect([BillingModeSummarySchema, t.Unknown()])),
    LocalSecondaryIndexes: t.Optional(
      t.Intersect([LocalSecondaryIndexDescriptionListSchema, t.Unknown()]),
    ),
    GlobalSecondaryIndexes: t.Optional(
      t.Intersect([GlobalSecondaryIndexDescriptionListSchema, t.Unknown()]),
    ),
    StreamSpecification: t.Optional(t.Intersect([StreamSpecificationSchema, t.Unknown()])),
    LatestStreamLabel: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LatestStreamArn: t.Optional(t.Intersect([StreamArnSchema, t.Unknown()])),
    GlobalTableVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Replicas: t.Optional(t.Intersect([ReplicaDescriptionListSchema, t.Unknown()])),
    RestoreSummary: t.Optional(t.Intersect([RestoreSummarySchema, t.Unknown()])),
    SSEDescription: t.Optional(t.Intersect([SSEDescriptionSchema, t.Unknown()])),
    ArchivalSummary: t.Optional(t.Intersect([ArchivalSummarySchema, t.Unknown()])),
    TableClassSummary: t.Optional(t.Intersect([TableClassSummarySchema, t.Unknown()])),
    DeletionProtectionEnabled: t.Optional(
      t.Intersect([DeletionProtectionEnabledSchema, t.Unknown()]),
    ),
  },
  { description: 'Represents the properties of a table.' },
)

export const CreateTableOutputSchema = t.Object(
  { TableDescription: t.Optional(t.Intersect([TableDescriptionSchema, t.Unknown()])) },
  {
    example: {
      TableDescription: {
        AttributeDefinitions: [
          { AttributeName: 'Artist', AttributeType: 'S' },
          { AttributeName: 'SongTitle', AttributeType: 'S' },
        ],
        CreationDateTime: '1421866952.062',
        ItemCount: 0,
        KeySchema: [
          { AttributeName: 'Artist', KeyType: 'HASH' },
          { AttributeName: 'SongTitle', KeyType: 'RANGE' },
        ],
        ProvisionedThroughput: { ReadCapacityUnits: 5, WriteCapacityUnits: 5 },
        TableName: 'Music',
        TableSizeBytes: 0,
        TableStatus: 'CREATING',
      },
    },
    description: 'Represents the output of a <code>CreateTable</code> operation.',
  },
)

export const LocalSecondaryIndexSchema = t.Object(
  {
    IndexName: t.Intersect([IndexNameSchema, t.Unknown()]),
    KeySchema: t.Intersect([KeySchemaSchema, t.Unknown()]),
    Projection: t.Intersect([ProjectionSchema, t.Unknown()]),
  },
  { description: 'Represents the properties of a local secondary index.' },
)

export const LocalSecondaryIndexListSchema = t.Array(LocalSecondaryIndexSchema)

export const ProvisionedThroughputSchema = t.Object(
  {
    ReadCapacityUnits: t.Intersect([PositiveLongObjectSchema, t.Unknown()]),
    WriteCapacityUnits: t.Intersect([PositiveLongObjectSchema, t.Unknown()]),
  },
  {
    description:
      '<p>Represents the provisioned throughput settings for a specified table or index. The settings can be modified using the <code>UpdateTable</code> operation.</p> <p>For current minimum and maximum provisioned throughput values, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Limits.html">Service, Account, and Table Quotas</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
  },
)

export const GlobalSecondaryIndexSchema = t.Object(
  {
    IndexName: t.Intersect([IndexNameSchema, t.Unknown()]),
    KeySchema: t.Intersect([KeySchemaSchema, t.Unknown()]),
    Projection: t.Intersect([ProjectionSchema, t.Unknown()]),
    ProvisionedThroughput: t.Optional(t.Intersect([ProvisionedThroughputSchema, t.Unknown()])),
  },
  { description: 'Represents the properties of a global secondary index.' },
)

export const GlobalSecondaryIndexListSchema = t.Array(GlobalSecondaryIndexSchema)

export const SSEEnabledSchema = t.Boolean()

export const SSESpecificationSchema = t.Object(
  {
    Enabled: t.Optional(t.Intersect([SSEEnabledSchema, t.Unknown()])),
    SSEType: t.Optional(t.Intersect([SSETypeSchema, t.Unknown()])),
    KMSMasterKeyId: t.Optional(t.Intersect([KMSMasterKeyIdSchema, t.Unknown()])),
  },
  { description: 'Represents the settings used to enable server-side encryption.' },
)

export const TagKeyStringSchema = t.String({ minLength: 1, maxLength: 128 })

export const TagValueStringSchema = t.String({ minLength: 0, maxLength: 256 })

export const TagSchema = t.Object(
  {
    Key: t.Intersect([TagKeyStringSchema, t.Unknown()]),
    Value: t.Intersect([TagValueStringSchema, t.Unknown()]),
  },
  {
    description:
      '<p>Describes a tag. A tag is a key-value pair. You can add up to 50 tags to a single DynamoDB table. </p> <p>Amazon Web Services-assigned tag names and values are automatically assigned the <code>aws:</code> prefix, which the user cannot assign. Amazon Web Services-assigned tag names do not count towards the tag limit of 50. User-assigned tag names have the prefix <code>user:</code> in the Cost Allocation Report. You cannot backdate the application of a tag.</p> <p>For an overview on tagging DynamoDB resources, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Tagging.html">Tagging for DynamoDB</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
  },
)

export const TagListSchema = t.Array(TagSchema)

export const CreateTableInputSchema = t.Object(
  {
    AttributeDefinitions: t.Intersect([AttributeDefinitionsSchema, t.Unknown()]),
    TableName: t.Intersect([TableNameSchema, t.Unknown()]),
    KeySchema: t.Intersect([KeySchemaSchema, t.Unknown()]),
    LocalSecondaryIndexes: t.Optional(t.Intersect([LocalSecondaryIndexListSchema, t.Unknown()])),
    GlobalSecondaryIndexes: t.Optional(t.Intersect([GlobalSecondaryIndexListSchema, t.Unknown()])),
    BillingMode: t.Optional(t.Intersect([BillingModeSchema, t.Unknown()])),
    ProvisionedThroughput: t.Optional(t.Intersect([ProvisionedThroughputSchema, t.Unknown()])),
    StreamSpecification: t.Optional(t.Intersect([StreamSpecificationSchema, t.Unknown()])),
    SSESpecification: t.Optional(t.Intersect([SSESpecificationSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    TableClass: t.Optional(t.Intersect([TableClassSchema, t.Unknown()])),
    DeletionProtectionEnabled: t.Optional(
      t.Intersect([DeletionProtectionEnabledSchema, t.Unknown()]),
    ),
  },
  {
    title: 'CreateTableInput',
    description: 'Represents the input of a <code>CreateTable</code> operation.',
  },
)

export const ResourceInUseExceptionSchema = t.Unknown()

export const TableCreationDateTimeSchema = t.Date()

export const ItemCountSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const SourceTableDetailsSchema = t.Object(
  {
    TableName: t.Intersect([TableNameSchema, t.Unknown()]),
    TableId: t.Intersect([TableIdSchema, t.Unknown()]),
    TableArn: t.Optional(t.Intersect([TableArnSchema, t.Unknown()])),
    TableSizeBytes: t.Optional(t.Intersect([LongObjectSchema, t.Unknown()])),
    KeySchema: t.Intersect([KeySchemaSchema, t.Unknown()]),
    TableCreationDateTime: t.Intersect([TableCreationDateTimeSchema, t.Unknown()]),
    ProvisionedThroughput: t.Intersect([ProvisionedThroughputSchema, t.Unknown()]),
    ItemCount: t.Optional(t.Intersect([ItemCountSchema, t.Unknown()])),
    BillingMode: t.Optional(t.Intersect([BillingModeSchema, t.Unknown()])),
  },
  { description: 'Contains the details of the table when the backup was created. ' },
)

export const LocalSecondaryIndexInfoSchema = t.Object(
  {
    IndexName: t.Optional(t.Intersect([IndexNameSchema, t.Unknown()])),
    KeySchema: t.Optional(t.Intersect([KeySchemaSchema, t.Unknown()])),
    Projection: t.Optional(t.Intersect([ProjectionSchema, t.Unknown()])),
  },
  {
    description:
      'Represents the properties of a local secondary index for the table when the backup was created.',
  },
)

export const LocalSecondaryIndexesSchema = t.Array(LocalSecondaryIndexInfoSchema)

export const GlobalSecondaryIndexInfoSchema = t.Object(
  {
    IndexName: t.Optional(t.Intersect([IndexNameSchema, t.Unknown()])),
    KeySchema: t.Optional(t.Intersect([KeySchemaSchema, t.Unknown()])),
    Projection: t.Optional(t.Intersect([ProjectionSchema, t.Unknown()])),
    ProvisionedThroughput: t.Optional(t.Intersect([ProvisionedThroughputSchema, t.Unknown()])),
  },
  {
    description:
      'Represents the properties of a global secondary index for the table when the backup was created.',
  },
)

export const GlobalSecondaryIndexesSchema = t.Array(GlobalSecondaryIndexInfoSchema)

export const TimeToLiveStatusSchema = t.UnionEnum(
  ['ENABLING', 'DISABLING', 'ENABLED', 'DISABLED'],
  { default: undefined },
)

export const TimeToLiveAttributeNameSchema = t.String({ minLength: 1, maxLength: 255 })

export const TimeToLiveDescriptionSchema = t.Object(
  {
    TimeToLiveStatus: t.Optional(t.Intersect([TimeToLiveStatusSchema, t.Unknown()])),
    AttributeName: t.Optional(t.Intersect([TimeToLiveAttributeNameSchema, t.Unknown()])),
  },
  { description: 'The description of the Time to Live (TTL) status on the specified table. ' },
)

export const SourceTableFeatureDetailsSchema = t.Object(
  {
    LocalSecondaryIndexes: t.Optional(t.Intersect([LocalSecondaryIndexesSchema, t.Unknown()])),
    GlobalSecondaryIndexes: t.Optional(t.Intersect([GlobalSecondaryIndexesSchema, t.Unknown()])),
    StreamDescription: t.Optional(t.Intersect([StreamSpecificationSchema, t.Unknown()])),
    TimeToLiveDescription: t.Optional(t.Intersect([TimeToLiveDescriptionSchema, t.Unknown()])),
    SSEDescription: t.Optional(t.Intersect([SSEDescriptionSchema, t.Unknown()])),
  },
  {
    description:
      'Contains the details of the features enabled on the table when the backup was created. For example, LSIs, GSIs, streams, TTL. ',
  },
)

export const BackupDescriptionSchema = t.Object(
  {
    BackupDetails: t.Optional(t.Intersect([BackupDetailsSchema, t.Unknown()])),
    SourceTableDetails: t.Optional(t.Intersect([SourceTableDetailsSchema, t.Unknown()])),
    SourceTableFeatureDetails: t.Optional(
      t.Intersect([SourceTableFeatureDetailsSchema, t.Unknown()]),
    ),
  },
  { description: 'Contains the description of the backup created for the table.' },
)

export const DeleteBackupOutputSchema = t.Object({
  BackupDescription: t.Optional(t.Intersect([BackupDescriptionSchema, t.Unknown()])),
})

export const DeleteBackupInputSchema = t.Object(
  { BackupArn: t.Intersect([BackupArnSchema, t.Unknown()]) },
  { title: 'DeleteBackupInput' },
)

export const BackupNotFoundExceptionSchema = t.Unknown()

export const DeleteItemOutputSchema = t.Object(
  {
    Attributes: t.Optional(t.Intersect([AttributeMapSchema, t.Unknown()])),
    ConsumedCapacity: t.Optional(t.Intersect([ConsumedCapacitySchema, t.Unknown()])),
    ItemCollectionMetrics: t.Optional(t.Intersect([ItemCollectionMetricsSchema, t.Unknown()])),
  },
  {
    example: { ConsumedCapacity: { CapacityUnits: 1, TableName: 'Music' } },
    description: 'Represents the output of a <code>DeleteItem</code> operation.',
  },
)

export const BooleanObjectSchema = t.Boolean()

export const ComparisonOperatorSchema = t.UnionEnum(
  [
    'EQ',
    'NE',
    'IN',
    'LE',
    'LT',
    'GE',
    'GT',
    'BETWEEN',
    'NOT_NULL',
    'NULL',
    'CONTAINS',
    'NOT_CONTAINS',
    'BEGINS_WITH',
  ],
  { default: undefined },
)

export const AttributeValueListSchema = t.Array(AttributeValueSchema)

export const ExpectedAttributeValueSchema = t.Object(
  {
    Value: t.Optional(t.Intersect([AttributeValueSchema, t.Unknown()])),
    Exists: t.Optional(t.Intersect([BooleanObjectSchema, t.Unknown()])),
    ComparisonOperator: t.Optional(t.Intersect([ComparisonOperatorSchema, t.Unknown()])),
    AttributeValueList: t.Optional(t.Intersect([AttributeValueListSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Represents a condition to be compared with an attribute value. This condition can be used with <code>DeleteItem</code>, <code>PutItem</code>, or <code>UpdateItem</code> operations; if the comparison evaluates to true, the operation succeeds; if not, the operation fails. You can use <code>ExpectedAttributeValue</code> in one of two different ways:</p> <ul> <li> <p>Use <code>AttributeValueList</code> to specify one or more values to compare against an attribute. Use <code>ComparisonOperator</code> to specify how you want to perform the comparison. If the comparison evaluates to true, then the conditional operation succeeds.</p> </li> <li> <p>Use <code>Value</code> to specify a value that DynamoDB will compare against an attribute. If the values match, then <code>ExpectedAttributeValue</code> evaluates to true and the conditional operation succeeds. Optionally, you can also set <code>Exists</code> to false, indicating that you <i>do not</i> expect to find the attribute value in the table. In this case, the conditional operation succeeds only if the comparison evaluates to false.</p> </li> </ul> <p> <code>Value</code> and <code>Exists</code> are incompatible with <code>AttributeValueList</code> and <code>ComparisonOperator</code>. Note that if you use both sets of parameters at once, DynamoDB will return a <code>ValidationException</code> exception.</p>',
  },
)

export const ExpectedAttributeMapSchema = t.Record(t.String(), ExpectedAttributeValueSchema)

export const ConditionalOperatorSchema = t.UnionEnum(['AND', 'OR'], { default: undefined })

export const ReturnValueSchema = t.UnionEnum(
  ['NONE', 'ALL_OLD', 'UPDATED_OLD', 'ALL_NEW', 'UPDATED_NEW'],
  { default: undefined },
)

export const ConditionExpressionSchema = t.String()

export const ExpressionAttributeValueMapSchema = t.Record(t.String(), AttributeValueSchema)

export const DeleteItemInputSchema = t.Object(
  {
    TableName: t.Intersect([TableNameSchema, t.Unknown()]),
    Key: t.Intersect([KeySchema, t.Unknown()]),
    Expected: t.Optional(t.Intersect([ExpectedAttributeMapSchema, t.Unknown()])),
    ConditionalOperator: t.Optional(t.Intersect([ConditionalOperatorSchema, t.Unknown()])),
    ReturnValues: t.Optional(t.Intersect([ReturnValueSchema, t.Unknown()])),
    ReturnConsumedCapacity: t.Optional(ReturnConsumedCapacitySchema),
    ReturnItemCollectionMetrics: t.Optional(
      t.Intersect([ReturnItemCollectionMetricsSchema, t.Unknown()]),
    ),
    ConditionExpression: t.Optional(t.Intersect([ConditionExpressionSchema, t.Unknown()])),
    ExpressionAttributeNames: t.Optional(
      t.Intersect([ExpressionAttributeNameMapSchema, t.Unknown()]),
    ),
    ExpressionAttributeValues: t.Optional(
      t.Intersect([ExpressionAttributeValueMapSchema, t.Unknown()]),
    ),
    ReturnValuesOnConditionCheckFailure: t.Optional(
      t.Intersect([ReturnValuesOnConditionCheckFailureSchema, t.Unknown()]),
    ),
  },
  {
    title: 'DeleteItemInput',
    description: 'Represents the input of a <code>DeleteItem</code> operation.',
  },
)

export const ConditionalCheckFailedExceptionSchema = t.Unknown()

export const TransactionConflictExceptionSchema = t.Unknown()

export const DeleteTableOutputSchema = t.Object(
  { TableDescription: t.Optional(t.Intersect([TableDescriptionSchema, t.Unknown()])) },
  {
    example: {
      TableDescription: {
        ItemCount: 0,
        ProvisionedThroughput: {
          NumberOfDecreasesToday: 1,
          ReadCapacityUnits: 5,
          WriteCapacityUnits: 5,
        },
        TableName: 'Music',
        TableSizeBytes: 0,
        TableStatus: 'DELETING',
      },
    },
    description: 'Represents the output of a <code>DeleteTable</code> operation.',
  },
)

export const DeleteTableInputSchema = t.Object(
  { TableName: t.Intersect([TableNameSchema, t.Unknown()]) },
  {
    title: 'DeleteTableInput',
    description: 'Represents the input of a <code>DeleteTable</code> operation.',
  },
)

export const DescribeBackupOutputSchema = t.Object({
  BackupDescription: t.Optional(t.Intersect([BackupDescriptionSchema, t.Unknown()])),
})

export const DescribeBackupInputSchema = t.Object(
  { BackupArn: t.Intersect([BackupArnSchema, t.Unknown()]) },
  { title: 'DescribeBackupInput' },
)

export const ContinuousBackupsStatusSchema = t.UnionEnum(['ENABLED', 'DISABLED'], {
  default: undefined,
})

export const PointInTimeRecoveryStatusSchema = t.UnionEnum(['ENABLED', 'DISABLED'], {
  default: undefined,
})

export const PointInTimeRecoveryDescriptionSchema = t.Object(
  {
    PointInTimeRecoveryStatus: t.Optional(
      t.Intersect([PointInTimeRecoveryStatusSchema, t.Unknown()]),
    ),
    EarliestRestorableDateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    LatestRestorableDateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
  },
  { description: 'The description of the point in time settings applied to the table.' },
)

export const ContinuousBackupsDescriptionSchema = t.Object(
  {
    ContinuousBackupsStatus: t.Intersect([ContinuousBackupsStatusSchema, t.Unknown()]),
    PointInTimeRecoveryDescription: t.Optional(
      t.Intersect([PointInTimeRecoveryDescriptionSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Represents the continuous backups and point in time recovery settings on the table.',
  },
)

export const DescribeContinuousBackupsOutputSchema = t.Object({
  ContinuousBackupsDescription: t.Optional(
    t.Intersect([ContinuousBackupsDescriptionSchema, t.Unknown()]),
  ),
})

export const DescribeContinuousBackupsInputSchema = t.Object(
  { TableName: t.Intersect([TableNameSchema, t.Unknown()]) },
  { title: 'DescribeContinuousBackupsInput' },
)

export const ContributorInsightsRuleSchema = t.String({
  pattern: '[A-Za-z0-9][A-Za-z0-9\\-\\_\\.]{0,126}[A-Za-z0-9]',
})

export const ContributorInsightsRuleListSchema = t.Array(ContributorInsightsRuleSchema)

export const ContributorInsightsStatusSchema = t.UnionEnum(
  ['ENABLING', 'ENABLED', 'DISABLING', 'DISABLED', 'FAILED'],
  { default: undefined },
)

export const LastUpdateDateTimeSchema = t.Date()

export const ExceptionNameSchema = t.String()

export const ExceptionDescriptionSchema = t.String()

export const FailureExceptionSchema = t.Object(
  {
    ExceptionName: t.Optional(t.Intersect([ExceptionNameSchema, t.Unknown()])),
    ExceptionDescription: t.Optional(t.Intersect([ExceptionDescriptionSchema, t.Unknown()])),
  },
  { description: 'Represents a failure a contributor insights operation.' },
)

export const DescribeContributorInsightsOutputSchema = t.Object({
  TableName: t.Optional(t.Intersect([TableNameSchema, t.Unknown()])),
  IndexName: t.Optional(t.Intersect([IndexNameSchema, t.Unknown()])),
  ContributorInsightsRuleList: t.Optional(
    t.Intersect([ContributorInsightsRuleListSchema, t.Unknown()]),
  ),
  ContributorInsightsStatus: t.Optional(
    t.Intersect([ContributorInsightsStatusSchema, t.Unknown()]),
  ),
  LastUpdateDateTime: t.Optional(t.Intersect([LastUpdateDateTimeSchema, t.Unknown()])),
  FailureException: t.Optional(t.Intersect([FailureExceptionSchema, t.Unknown()])),
})

export const DescribeContributorInsightsInputSchema = t.Object(
  {
    TableName: t.Intersect([TableNameSchema, t.Unknown()]),
    IndexName: t.Optional(t.Intersect([IndexNameSchema, t.Unknown()])),
  },
  { title: 'DescribeContributorInsightsInput' },
)

export const LongSchema = t.Integer({ maximum: 9007199254740991 })

export const EndpointSchema = t.Object(
  {
    Address: t.Intersect([StringSchema, t.Unknown()]),
    CachePeriodInMinutes: t.Intersect([LongSchema, t.Unknown()]),
  },
  { description: 'An endpoint information details.' },
)

export const EndpointsSchema = t.Array(EndpointSchema)

export const DescribeEndpointsResponseSchema = t.Object({
  Endpoints: t.Intersect([EndpointsSchema, t.Unknown()]),
})

export const DescribeEndpointsRequestSchema = t.Object({}, { title: 'DescribeEndpointsRequest' })

export const ExportArnSchema = t.String({ minLength: 37, maxLength: 1024 })

export const ExportStatusSchema = t.UnionEnum(['IN_PROGRESS', 'COMPLETED', 'FAILED'], {
  default: undefined,
})

export const ExportStartTimeSchema = t.Date()

export const ExportEndTimeSchema = t.Date()

export const ExportManifestSchema = t.String()

export const ExportTimeSchema = t.Date()

export const ClientTokenSchema = t.String({ pattern: '^[^\\$]+$' })

export const S3BucketSchema = t.String({
  pattern: '^[a-z0-9A-Z]+[\\.\\-\\w]*[a-z0-9A-Z]+$',
  maxLength: 255,
})

export const S3BucketOwnerSchema = t.String({ pattern: '[0-9]{12}' })

export const S3PrefixSchema = t.String({ maxLength: 1024 })

export const S3SseAlgorithmSchema = t.UnionEnum(['AES256', 'KMS'], { default: undefined })

export const S3SseKmsKeyIdSchema = t.String({ minLength: 1, maxLength: 2048 })

export const FailureCodeSchema = t.String()

export const FailureMessageSchema = t.String()

export const ExportFormatSchema = t.UnionEnum(['DYNAMODB_JSON', 'ION'], { default: undefined })

export const BilledSizeBytesSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const ExportDescriptionSchema = t.Object(
  {
    ExportArn: t.Optional(t.Intersect([ExportArnSchema, t.Unknown()])),
    ExportStatus: t.Optional(t.Intersect([ExportStatusSchema, t.Unknown()])),
    StartTime: t.Optional(t.Intersect([ExportStartTimeSchema, t.Unknown()])),
    EndTime: t.Optional(t.Intersect([ExportEndTimeSchema, t.Unknown()])),
    ExportManifest: t.Optional(t.Intersect([ExportManifestSchema, t.Unknown()])),
    TableArn: t.Optional(t.Intersect([TableArnSchema, t.Unknown()])),
    TableId: t.Optional(t.Intersect([TableIdSchema, t.Unknown()])),
    ExportTime: t.Optional(t.Intersect([ExportTimeSchema, t.Unknown()])),
    ClientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])),
    S3Bucket: t.Optional(t.Intersect([S3BucketSchema, t.Unknown()])),
    S3BucketOwner: t.Optional(t.Intersect([S3BucketOwnerSchema, t.Unknown()])),
    S3Prefix: t.Optional(t.Intersect([S3PrefixSchema, t.Unknown()])),
    S3SseAlgorithm: t.Optional(t.Intersect([S3SseAlgorithmSchema, t.Unknown()])),
    S3SseKmsKeyId: t.Optional(t.Intersect([S3SseKmsKeyIdSchema, t.Unknown()])),
    FailureCode: t.Optional(t.Intersect([FailureCodeSchema, t.Unknown()])),
    FailureMessage: t.Optional(t.Intersect([FailureMessageSchema, t.Unknown()])),
    ExportFormat: t.Optional(t.Intersect([ExportFormatSchema, t.Unknown()])),
    BilledSizeBytes: t.Optional(t.Intersect([BilledSizeBytesSchema, t.Unknown()])),
    ItemCount: t.Optional(t.Intersect([ItemCountSchema, t.Unknown()])),
  },
  { description: 'Represents the properties of the exported table.' },
)

export const DescribeExportOutputSchema = t.Object({
  ExportDescription: t.Optional(t.Intersect([ExportDescriptionSchema, t.Unknown()])),
})

export const DescribeExportInputSchema = t.Object(
  { ExportArn: t.Intersect([ExportArnSchema, t.Unknown()]) },
  { title: 'DescribeExportInput' },
)

export const ExportNotFoundExceptionSchema = t.Unknown()

export const DescribeGlobalTableOutputSchema = t.Object({
  GlobalTableDescription: t.Optional(t.Intersect([GlobalTableDescriptionSchema, t.Unknown()])),
})

export const DescribeGlobalTableInputSchema = t.Object(
  { GlobalTableName: t.Intersect([TableNameSchema, t.Unknown()]) },
  { title: 'DescribeGlobalTableInput' },
)

export const GlobalTableNotFoundExceptionSchema = t.Unknown()

export const AutoScalingPolicyNameSchema = t.String({
  pattern: '\\p{Print}+',
  minLength: 1,
  maxLength: 256,
})

export const IntegerObjectSchema = t.Integer({ maximum: 9007199254740991 })

export const DoubleObjectSchema = t.Number({ format: 'double' })

export const AutoScalingTargetTrackingScalingPolicyConfigurationDescriptionSchema = t.Object(
  {
    DisableScaleIn: t.Optional(t.Intersect([BooleanObjectSchema, t.Unknown()])),
    ScaleInCooldown: t.Optional(t.Intersect([IntegerObjectSchema, t.Unknown()])),
    ScaleOutCooldown: t.Optional(t.Intersect([IntegerObjectSchema, t.Unknown()])),
    TargetValue: t.Intersect([DoubleObjectSchema, t.Unknown()]),
  },
  { description: 'Represents the properties of a target tracking scaling policy.' },
)

export const AutoScalingPolicyDescriptionSchema = t.Object(
  {
    PolicyName: t.Optional(t.Intersect([AutoScalingPolicyNameSchema, t.Unknown()])),
    TargetTrackingScalingPolicyConfiguration: t.Optional(
      t.Intersect([
        AutoScalingTargetTrackingScalingPolicyConfigurationDescriptionSchema,
        t.Unknown(),
      ]),
    ),
  },
  { description: 'Represents the properties of the scaling policy.' },
)

export const AutoScalingPolicyDescriptionListSchema = t.Array(AutoScalingPolicyDescriptionSchema)

export const AutoScalingSettingsDescriptionSchema = t.Object(
  {
    MinimumUnits: t.Optional(t.Intersect([PositiveLongObjectSchema, t.Unknown()])),
    MaximumUnits: t.Optional(t.Intersect([PositiveLongObjectSchema, t.Unknown()])),
    AutoScalingDisabled: t.Optional(t.Intersect([BooleanObjectSchema, t.Unknown()])),
    AutoScalingRoleArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ScalingPolicies: t.Optional(t.Intersect([AutoScalingPolicyDescriptionListSchema, t.Unknown()])),
  },
  {
    description:
      'Represents the auto scaling settings for a global table or global secondary index.',
  },
)

export const ReplicaGlobalSecondaryIndexSettingsDescriptionSchema = t.Object(
  {
    IndexName: t.Intersect([IndexNameSchema, t.Unknown()]),
    IndexStatus: t.Optional(t.Intersect([IndexStatusSchema, t.Unknown()])),
    ProvisionedReadCapacityUnits: t.Optional(t.Intersect([PositiveLongObjectSchema, t.Unknown()])),
    ProvisionedReadCapacityAutoScalingSettings: t.Optional(
      t.Intersect([AutoScalingSettingsDescriptionSchema, t.Unknown()]),
    ),
    ProvisionedWriteCapacityUnits: t.Optional(t.Intersect([PositiveLongObjectSchema, t.Unknown()])),
    ProvisionedWriteCapacityAutoScalingSettings: t.Optional(
      t.Intersect([AutoScalingSettingsDescriptionSchema, t.Unknown()]),
    ),
  },
  { description: 'Represents the properties of a global secondary index.' },
)

export const ReplicaGlobalSecondaryIndexSettingsDescriptionListSchema = t.Array(
  ReplicaGlobalSecondaryIndexSettingsDescriptionSchema,
)

export const ReplicaSettingsDescriptionSchema = t.Object(
  {
    RegionName: t.Intersect([RegionNameSchema, t.Unknown()]),
    ReplicaStatus: t.Optional(t.Intersect([ReplicaStatusSchema, t.Unknown()])),
    ReplicaBillingModeSummary: t.Optional(t.Intersect([BillingModeSummarySchema, t.Unknown()])),
    ReplicaProvisionedReadCapacityUnits: t.Optional(
      t.Intersect([NonNegativeLongObjectSchema, t.Unknown()]),
    ),
    ReplicaProvisionedReadCapacityAutoScalingSettings: t.Optional(
      t.Intersect([AutoScalingSettingsDescriptionSchema, t.Unknown()]),
    ),
    ReplicaProvisionedWriteCapacityUnits: t.Optional(
      t.Intersect([NonNegativeLongObjectSchema, t.Unknown()]),
    ),
    ReplicaProvisionedWriteCapacityAutoScalingSettings: t.Optional(
      t.Intersect([AutoScalingSettingsDescriptionSchema, t.Unknown()]),
    ),
    ReplicaGlobalSecondaryIndexSettings: t.Optional(
      t.Intersect([ReplicaGlobalSecondaryIndexSettingsDescriptionListSchema, t.Unknown()]),
    ),
    ReplicaTableClassSummary: t.Optional(TableClassSummarySchema),
  },
  { description: 'Represents the properties of a replica.' },
)

export const ReplicaSettingsDescriptionListSchema = t.Array(ReplicaSettingsDescriptionSchema)

export const DescribeGlobalTableSettingsOutputSchema = t.Object({
  GlobalTableName: t.Optional(t.Intersect([TableNameSchema, t.Unknown()])),
  ReplicaSettings: t.Optional(t.Intersect([ReplicaSettingsDescriptionListSchema, t.Unknown()])),
})

export const DescribeGlobalTableSettingsInputSchema = t.Object(
  { GlobalTableName: t.Intersect([TableNameSchema, t.Unknown()]) },
  { title: 'DescribeGlobalTableSettingsInput' },
)

export const ImportArnSchema = t.String({ minLength: 37, maxLength: 1024 })

export const ImportStatusSchema = t.UnionEnum(
  ['IN_PROGRESS', 'COMPLETED', 'CANCELLING', 'CANCELLED', 'FAILED'],
  { default: undefined },
)

export const S3BucketSourceSchema = t.Object(
  {
    S3BucketOwner: t.Optional(t.Intersect([S3BucketOwnerSchema, t.Unknown()])),
    S3Bucket: t.Intersect([S3BucketSchema, t.Unknown()]),
    S3KeyPrefix: t.Optional(t.Intersect([S3PrefixSchema, t.Unknown()])),
  },
  { description: ' The S3 bucket that is being imported from. ' },
)

export const ErrorCountSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const CloudWatchLogGroupArnSchema = t.String({ minLength: 1, maxLength: 1024 })

export const InputFormatSchema = t.UnionEnum(['DYNAMODB_JSON', 'ION', 'CSV'], {
  default: undefined,
})

export const CsvDelimiterSchema = t.String({ pattern: '[,;:|\\t ]', minLength: 1, maxLength: 1 })

export const CsvHeaderSchema = t.String({
  pattern: '[\\x20-\\x21\\x23-\\x2B\\x2D-\\x7E]*',
  minLength: 1,
  maxLength: 65536,
})

export const CsvHeaderListSchema = t.Array(CsvHeaderSchema, { minItems: 1, maxItems: 255 })

export const CsvOptionsSchema = t.Object(
  {
    Delimiter: t.Optional(t.Intersect([CsvDelimiterSchema, t.Unknown()])),
    HeaderList: t.Optional(t.Intersect([CsvHeaderListSchema, t.Unknown()])),
  },
  { description: ' Processing options for the CSV file being imported. ' },
)

export const InputFormatOptionsSchema = t.Object(
  { Csv: t.Optional(t.Intersect([CsvOptionsSchema, t.Unknown()])) },
  {
    description:
      ' The format options for the data that was imported into the target table. There is one value, CsvOption.',
  },
)

export const InputCompressionTypeSchema = t.UnionEnum(['GZIP', 'ZSTD', 'NONE'], {
  default: undefined,
})

export const TableCreationParametersSchema = t.Object(
  {
    TableName: t.Intersect([TableNameSchema, t.Unknown()]),
    AttributeDefinitions: t.Intersect([AttributeDefinitionsSchema, t.Unknown()]),
    KeySchema: t.Intersect([KeySchemaSchema, t.Unknown()]),
    BillingMode: t.Optional(t.Intersect([BillingModeSchema, t.Unknown()])),
    ProvisionedThroughput: t.Optional(ProvisionedThroughputSchema),
    SSESpecification: t.Optional(SSESpecificationSchema),
    GlobalSecondaryIndexes: t.Optional(t.Intersect([GlobalSecondaryIndexListSchema, t.Unknown()])),
  },
  { description: ' The parameters for the table created as part of the import operation. ' },
)

export const ImportStartTimeSchema = t.Date()

export const ImportEndTimeSchema = t.Date()

export const ProcessedItemCountSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const ImportedItemCountSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const ImportTableDescriptionSchema = t.Object(
  {
    ImportArn: t.Optional(t.Intersect([ImportArnSchema, t.Unknown()])),
    ImportStatus: t.Optional(t.Intersect([ImportStatusSchema, t.Unknown()])),
    TableArn: t.Optional(t.Intersect([TableArnSchema, t.Unknown()])),
    TableId: t.Optional(t.Intersect([TableIdSchema, t.Unknown()])),
    ClientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])),
    S3BucketSource: t.Optional(t.Intersect([S3BucketSourceSchema, t.Unknown()])),
    ErrorCount: t.Optional(t.Intersect([ErrorCountSchema, t.Unknown()])),
    CloudWatchLogGroupArn: t.Optional(t.Intersect([CloudWatchLogGroupArnSchema, t.Unknown()])),
    InputFormat: t.Optional(t.Intersect([InputFormatSchema, t.Unknown()])),
    InputFormatOptions: t.Optional(t.Intersect([InputFormatOptionsSchema, t.Unknown()])),
    InputCompressionType: t.Optional(t.Intersect([InputCompressionTypeSchema, t.Unknown()])),
    TableCreationParameters: t.Optional(t.Intersect([TableCreationParametersSchema, t.Unknown()])),
    StartTime: t.Optional(t.Intersect([ImportStartTimeSchema, t.Unknown()])),
    EndTime: t.Optional(t.Intersect([ImportEndTimeSchema, t.Unknown()])),
    ProcessedSizeBytes: t.Optional(t.Intersect([LongObjectSchema, t.Unknown()])),
    ProcessedItemCount: t.Optional(t.Intersect([ProcessedItemCountSchema, t.Unknown()])),
    ImportedItemCount: t.Optional(t.Intersect([ImportedItemCountSchema, t.Unknown()])),
    FailureCode: t.Optional(t.Intersect([FailureCodeSchema, t.Unknown()])),
    FailureMessage: t.Optional(t.Intersect([FailureMessageSchema, t.Unknown()])),
  },
  { description: ' Represents the properties of the table being imported into. ' },
)

export const DescribeImportOutputSchema = t.Object({
  ImportTableDescription: t.Intersect([ImportTableDescriptionSchema, t.Unknown()]),
})

export const DescribeImportInputSchema = t.Object(
  { ImportArn: t.Intersect([ImportArnSchema, t.Unknown()]) },
  { title: 'DescribeImportInput' },
)

export const ImportNotFoundExceptionSchema = t.Unknown()

export const DestinationStatusSchema = t.UnionEnum(
  ['ENABLING', 'ACTIVE', 'DISABLING', 'DISABLED', 'ENABLE_FAILED'],
  { default: undefined },
)

export const KinesisDataStreamDestinationSchema = t.Object(
  {
    StreamArn: t.Optional(t.Intersect([StreamArnSchema, t.Unknown()])),
    DestinationStatus: t.Optional(t.Intersect([DestinationStatusSchema, t.Unknown()])),
    DestinationStatusDescription: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes a Kinesis data stream destination.' },
)

export const KinesisDataStreamDestinationsSchema = t.Array(KinesisDataStreamDestinationSchema)

export const DescribeKinesisStreamingDestinationOutputSchema = t.Object({
  TableName: t.Optional(t.Intersect([TableNameSchema, t.Unknown()])),
  KinesisDataStreamDestinations: t.Optional(
    t.Intersect([KinesisDataStreamDestinationsSchema, t.Unknown()]),
  ),
})

export const DescribeKinesisStreamingDestinationInputSchema = t.Object(
  { TableName: t.Intersect([TableNameSchema, t.Unknown()]) },
  { title: 'DescribeKinesisStreamingDestinationInput' },
)

export const DescribeLimitsOutputSchema = t.Object(
  {
    AccountMaxReadCapacityUnits: t.Optional(t.Intersect([PositiveLongObjectSchema, t.Unknown()])),
    AccountMaxWriteCapacityUnits: t.Optional(t.Intersect([PositiveLongObjectSchema, t.Unknown()])),
    TableMaxReadCapacityUnits: t.Optional(t.Intersect([PositiveLongObjectSchema, t.Unknown()])),
    TableMaxWriteCapacityUnits: t.Optional(t.Intersect([PositiveLongObjectSchema, t.Unknown()])),
  },
  {
    example: {
      AccountMaxReadCapacityUnits: 20000,
      AccountMaxWriteCapacityUnits: 20000,
      TableMaxReadCapacityUnits: 10000,
      TableMaxWriteCapacityUnits: 10000,
    },
    description: 'Represents the output of a <code>DescribeLimits</code> operation.',
  },
)

export const DescribeLimitsInputSchema = t.Object(
  {},
  {
    title: 'DescribeLimitsInput',
    description: 'Represents the input of a <code>DescribeLimits</code> operation. Has no content.',
  },
)

export const DescribeTableOutputSchema = t.Object(
  { Table: t.Optional(t.Intersect([TableDescriptionSchema, t.Unknown()])) },
  {
    example: {
      Table: {
        AttributeDefinitions: [
          { AttributeName: 'Artist', AttributeType: 'S' },
          { AttributeName: 'SongTitle', AttributeType: 'S' },
        ],
        CreationDateTime: '1421866952.062',
        ItemCount: 0,
        KeySchema: [
          { AttributeName: 'Artist', KeyType: 'HASH' },
          { AttributeName: 'SongTitle', KeyType: 'RANGE' },
        ],
        ProvisionedThroughput: {
          NumberOfDecreasesToday: 1,
          ReadCapacityUnits: 5,
          WriteCapacityUnits: 5,
        },
        TableName: 'Music',
        TableSizeBytes: 0,
        TableStatus: 'ACTIVE',
      },
    },
    description: 'Represents the output of a <code>DescribeTable</code> operation.',
  },
)

export const DescribeTableInputSchema = t.Object(
  { TableName: t.Intersect([TableNameSchema, t.Unknown()]) },
  {
    title: 'DescribeTableInput',
    description: 'Represents the input of a <code>DescribeTable</code> operation.',
  },
)

export const ReplicaGlobalSecondaryIndexAutoScalingDescriptionSchema = t.Object(
  {
    IndexName: t.Optional(t.Intersect([IndexNameSchema, t.Unknown()])),
    IndexStatus: t.Optional(t.Intersect([IndexStatusSchema, t.Unknown()])),
    ProvisionedReadCapacityAutoScalingSettings: t.Optional(AutoScalingSettingsDescriptionSchema),
    ProvisionedWriteCapacityAutoScalingSettings: t.Optional(AutoScalingSettingsDescriptionSchema),
  },
  {
    description: 'Represents the auto scaling configuration for a replica global secondary index.',
  },
)

export const ReplicaGlobalSecondaryIndexAutoScalingDescriptionListSchema = t.Array(
  ReplicaGlobalSecondaryIndexAutoScalingDescriptionSchema,
)

export const ReplicaAutoScalingDescriptionSchema = t.Object(
  {
    RegionName: t.Optional(t.Intersect([RegionNameSchema, t.Unknown()])),
    GlobalSecondaryIndexes: t.Optional(
      t.Intersect([ReplicaGlobalSecondaryIndexAutoScalingDescriptionListSchema, t.Unknown()]),
    ),
    ReplicaProvisionedReadCapacityAutoScalingSettings: t.Optional(
      AutoScalingSettingsDescriptionSchema,
    ),
    ReplicaProvisionedWriteCapacityAutoScalingSettings: t.Optional(
      AutoScalingSettingsDescriptionSchema,
    ),
    ReplicaStatus: t.Optional(t.Intersect([ReplicaStatusSchema, t.Unknown()])),
  },
  { description: 'Represents the auto scaling settings of the replica.' },
)

export const ReplicaAutoScalingDescriptionListSchema = t.Array(ReplicaAutoScalingDescriptionSchema)

export const TableAutoScalingDescriptionSchema = t.Object(
  {
    TableName: t.Optional(t.Intersect([TableNameSchema, t.Unknown()])),
    TableStatus: t.Optional(t.Intersect([TableStatusSchema, t.Unknown()])),
    Replicas: t.Optional(t.Intersect([ReplicaAutoScalingDescriptionListSchema, t.Unknown()])),
  },
  { description: 'Represents the auto scaling configuration for a global table.' },
)

export const DescribeTableReplicaAutoScalingOutputSchema = t.Object({
  TableAutoScalingDescription: t.Optional(
    t.Intersect([TableAutoScalingDescriptionSchema, t.Unknown()]),
  ),
})

export const DescribeTableReplicaAutoScalingInputSchema = t.Object(
  { TableName: t.Intersect([TableNameSchema, t.Unknown()]) },
  { title: 'DescribeTableReplicaAutoScalingInput' },
)

export const DescribeTimeToLiveOutputSchema = t.Object({
  TimeToLiveDescription: t.Optional(t.Intersect([TimeToLiveDescriptionSchema, t.Unknown()])),
})

export const DescribeTimeToLiveInputSchema = t.Object(
  { TableName: t.Intersect([TableNameSchema, t.Unknown()]) },
  { title: 'DescribeTimeToLiveInput' },
)

export const KinesisStreamingDestinationOutputSchema = t.Object({
  TableName: t.Optional(t.Intersect([TableNameSchema, t.Unknown()])),
  StreamArn: t.Optional(t.Intersect([StreamArnSchema, t.Unknown()])),
  DestinationStatus: t.Optional(t.Intersect([DestinationStatusSchema, t.Unknown()])),
})

export const KinesisStreamingDestinationInputSchema = t.Object(
  {
    TableName: t.Intersect([TableNameSchema, t.Unknown()]),
    StreamArn: t.Intersect([StreamArnSchema, t.Unknown()]),
  },
  { title: 'KinesisStreamingDestinationInput' },
)

export const PartiQLNextTokenSchema = t.String({ minLength: 1, maxLength: 32768 })

export const ExecuteStatementOutputSchema = t.Object({
  Items: t.Optional(t.Intersect([ItemListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([PartiQLNextTokenSchema, t.Unknown()])),
  ConsumedCapacity: t.Optional(ConsumedCapacitySchema),
  LastEvaluatedKey: t.Optional(t.Intersect([KeySchema, t.Unknown()])),
})

export const PositiveIntegerObjectSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const ExecuteStatementInputSchema = t.Object(
  {
    Statement: t.Intersect([PartiQLStatementSchema, t.Unknown()]),
    Parameters: t.Optional(t.Intersect([PreparedStatementParametersSchema, t.Unknown()])),
    ConsistentRead: t.Optional(t.Intersect([ConsistentReadSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([PartiQLNextTokenSchema, t.Unknown()])),
    ReturnConsumedCapacity: t.Optional(ReturnConsumedCapacitySchema),
    Limit: t.Optional(t.Intersect([PositiveIntegerObjectSchema, t.Unknown()])),
    ReturnValuesOnConditionCheckFailure: t.Optional(
      t.Intersect([ReturnValuesOnConditionCheckFailureSchema, t.Unknown()]),
    ),
  },
  { title: 'ExecuteStatementInput' },
)

export const DuplicateItemExceptionSchema = t.Unknown()

export const ItemResponseSchema = t.Object(
  { Item: t.Optional(t.Intersect([AttributeMapSchema, t.Unknown()])) },
  { description: 'Details for the requested item.' },
)

export const ItemResponseListSchema = t.Array(ItemResponseSchema, { minItems: 1, maxItems: 100 })

export const ExecuteTransactionOutputSchema = t.Object({
  Responses: t.Optional(t.Intersect([ItemResponseListSchema, t.Unknown()])),
  ConsumedCapacity: t.Optional(t.Intersect([ConsumedCapacityMultipleSchema, t.Unknown()])),
})

export const ParameterizedStatementSchema = t.Object(
  {
    Statement: t.Intersect([PartiQLStatementSchema, t.Unknown()]),
    Parameters: t.Optional(t.Intersect([PreparedStatementParametersSchema, t.Unknown()])),
    ReturnValuesOnConditionCheckFailure: t.Optional(
      t.Intersect([ReturnValuesOnConditionCheckFailureSchema, t.Unknown()]),
    ),
  },
  { description: ' Represents a PartiQL statment that uses parameters. ' },
)

export const ParameterizedStatementsSchema = t.Array(ParameterizedStatementSchema, {
  minItems: 1,
  maxItems: 100,
})

export const ClientRequestTokenSchema = t.String({ minLength: 1, maxLength: 36 })

export const ExecuteTransactionInputSchema = t.Object(
  {
    TransactStatements: t.Intersect([ParameterizedStatementsSchema, t.Unknown()]),
    ClientRequestToken: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
    ReturnConsumedCapacity: t.Optional(t.Intersect([ReturnConsumedCapacitySchema, t.Unknown()])),
  },
  { title: 'ExecuteTransactionInput' },
)

export const TransactionCanceledExceptionSchema = t.Unknown()

export const TransactionInProgressExceptionSchema = t.Unknown()

export const IdempotentParameterMismatchExceptionSchema = t.Unknown()

export const ExportTableToPointInTimeOutputSchema = t.Object({
  ExportDescription: t.Optional(t.Intersect([ExportDescriptionSchema, t.Unknown()])),
})

export const ExportTableToPointInTimeInputSchema = t.Object(
  {
    TableArn: t.Intersect([TableArnSchema, t.Unknown()]),
    ExportTime: t.Optional(t.Intersect([ExportTimeSchema, t.Unknown()])),
    ClientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])),
    S3Bucket: t.Intersect([S3BucketSchema, t.Unknown()]),
    S3BucketOwner: t.Optional(t.Intersect([S3BucketOwnerSchema, t.Unknown()])),
    S3Prefix: t.Optional(t.Intersect([S3PrefixSchema, t.Unknown()])),
    S3SseAlgorithm: t.Optional(t.Intersect([S3SseAlgorithmSchema, t.Unknown()])),
    S3SseKmsKeyId: t.Optional(t.Intersect([S3SseKmsKeyIdSchema, t.Unknown()])),
    ExportFormat: t.Optional(t.Intersect([ExportFormatSchema, t.Unknown()])),
  },
  { title: 'ExportTableToPointInTimeInput' },
)

export const PointInTimeRecoveryUnavailableExceptionSchema = t.Unknown()

export const InvalidExportTimeExceptionSchema = t.Unknown()

export const ExportConflictExceptionSchema = t.Unknown()

export const GetItemOutputSchema = t.Object(
  {
    Item: t.Optional(t.Intersect([AttributeMapSchema, t.Unknown()])),
    ConsumedCapacity: t.Optional(t.Intersect([ConsumedCapacitySchema, t.Unknown()])),
  },
  {
    example: {
      Item: {
        AlbumTitle: { S: 'Songs About Life' },
        Artist: { S: 'Acme Band' },
        SongTitle: { S: 'Happy Day' },
      },
    },
    description: 'Represents the output of a <code>GetItem</code> operation.',
  },
)

export const GetItemInputSchema = t.Object(
  {
    TableName: t.Intersect([TableNameSchema, t.Unknown()]),
    Key: t.Intersect([KeySchema, t.Unknown()]),
    AttributesToGet: t.Optional(t.Intersect([AttributeNameListSchema, t.Unknown()])),
    ConsistentRead: t.Optional(t.Intersect([ConsistentReadSchema, t.Unknown()])),
    ReturnConsumedCapacity: t.Optional(ReturnConsumedCapacitySchema),
    ProjectionExpression: t.Optional(t.Intersect([ProjectionExpressionSchema, t.Unknown()])),
    ExpressionAttributeNames: t.Optional(
      t.Intersect([ExpressionAttributeNameMapSchema, t.Unknown()]),
    ),
  },
  {
    title: 'GetItemInput',
    description: 'Represents the input of a <code>GetItem</code> operation.',
  },
)

export const ImportTableOutputSchema = t.Object({
  ImportTableDescription: t.Intersect([ImportTableDescriptionSchema, t.Unknown()]),
})

export const ImportTableInputSchema = t.Object(
  {
    ClientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])),
    S3BucketSource: t.Intersect([S3BucketSourceSchema, t.Unknown()]),
    InputFormat: t.Intersect([InputFormatSchema, t.Unknown()]),
    InputFormatOptions: t.Optional(t.Intersect([InputFormatOptionsSchema, t.Unknown()])),
    InputCompressionType: t.Optional(t.Intersect([InputCompressionTypeSchema, t.Unknown()])),
    TableCreationParameters: t.Intersect([TableCreationParametersSchema, t.Unknown()]),
  },
  { title: 'ImportTableInput' },
)

export const ImportConflictExceptionSchema = t.Unknown()

export const BackupSummarySchema = t.Object(
  {
    TableName: t.Optional(t.Intersect([TableNameSchema, t.Unknown()])),
    TableId: t.Optional(t.Intersect([TableIdSchema, t.Unknown()])),
    TableArn: t.Optional(t.Intersect([TableArnSchema, t.Unknown()])),
    BackupArn: t.Optional(t.Intersect([BackupArnSchema, t.Unknown()])),
    BackupName: t.Optional(t.Intersect([BackupNameSchema, t.Unknown()])),
    BackupCreationDateTime: t.Optional(t.Intersect([BackupCreationDateTimeSchema, t.Unknown()])),
    BackupExpiryDateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    BackupStatus: t.Optional(t.Intersect([BackupStatusSchema, t.Unknown()])),
    BackupType: t.Optional(t.Intersect([BackupTypeSchema, t.Unknown()])),
    BackupSizeBytes: t.Optional(t.Intersect([BackupSizeBytesSchema, t.Unknown()])),
  },
  { description: 'Contains details for the backup.' },
)

export const BackupSummariesSchema = t.Array(BackupSummarySchema)

export const ListBackupsOutputSchema = t.Object({
  BackupSummaries: t.Optional(t.Intersect([BackupSummariesSchema, t.Unknown()])),
  LastEvaluatedBackupArn: t.Optional(t.Intersect([BackupArnSchema, t.Unknown()])),
})

export const BackupsInputLimitSchema = t.Integer({ minimum: 1, maximum: 100 })

export const TimeRangeLowerBoundSchema = t.Date()

export const TimeRangeUpperBoundSchema = t.Date()

export const BackupTypeFilterSchema = t.UnionEnum(['USER', 'SYSTEM', 'AWS_BACKUP', 'ALL'], {
  default: undefined,
})

export const ListBackupsInputSchema = t.Object(
  {
    TableName: t.Optional(t.Intersect([TableNameSchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([BackupsInputLimitSchema, t.Unknown()])),
    TimeRangeLowerBound: t.Optional(t.Intersect([TimeRangeLowerBoundSchema, t.Unknown()])),
    TimeRangeUpperBound: t.Optional(t.Intersect([TimeRangeUpperBoundSchema, t.Unknown()])),
    ExclusiveStartBackupArn: t.Optional(t.Intersect([BackupArnSchema, t.Unknown()])),
    BackupType: t.Optional(t.Intersect([BackupTypeFilterSchema, t.Unknown()])),
  },
  { title: 'ListBackupsInput' },
)

export const ContributorInsightsSummarySchema = t.Object(
  {
    TableName: t.Optional(t.Intersect([TableNameSchema, t.Unknown()])),
    IndexName: t.Optional(t.Intersect([IndexNameSchema, t.Unknown()])),
    ContributorInsightsStatus: t.Optional(
      t.Intersect([ContributorInsightsStatusSchema, t.Unknown()]),
    ),
  },
  { description: 'Represents a Contributor Insights summary entry.' },
)

export const ContributorInsightsSummariesSchema = t.Array(ContributorInsightsSummarySchema)

export const NextTokenStringSchema = t.String()

export const ListContributorInsightsOutputSchema = t.Object({
  ContributorInsightsSummaries: t.Optional(
    t.Intersect([ContributorInsightsSummariesSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([NextTokenStringSchema, t.Unknown()])),
})

export const ListContributorInsightsLimitSchema = t.Integer({ maximum: 100 })

export const ListContributorInsightsInputSchema = t.Object(
  {
    TableName: t.Optional(t.Intersect([TableNameSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenStringSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([ListContributorInsightsLimitSchema, t.Unknown()])),
  },
  { title: 'ListContributorInsightsInput' },
)

export const ExportSummarySchema = t.Object(
  {
    ExportArn: t.Optional(t.Intersect([ExportArnSchema, t.Unknown()])),
    ExportStatus: t.Optional(t.Intersect([ExportStatusSchema, t.Unknown()])),
  },
  { description: 'Summary information about an export task.' },
)

export const ExportSummariesSchema = t.Array(ExportSummarySchema)

export const ExportNextTokenSchema = t.String()

export const ListExportsOutputSchema = t.Object({
  ExportSummaries: t.Optional(t.Intersect([ExportSummariesSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([ExportNextTokenSchema, t.Unknown()])),
})

export const ListExportsMaxLimitSchema = t.Integer({ minimum: 1, maximum: 25 })

export const ListExportsInputSchema = t.Object(
  {
    TableArn: t.Optional(t.Intersect([TableArnSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([ListExportsMaxLimitSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([ExportNextTokenSchema, t.Unknown()])),
  },
  { title: 'ListExportsInput' },
)

export const GlobalTableSchema = t.Object(
  {
    GlobalTableName: t.Optional(t.Intersect([TableNameSchema, t.Unknown()])),
    ReplicationGroup: t.Optional(t.Intersect([ReplicaListSchema, t.Unknown()])),
  },
  { description: 'Represents the properties of a global table.' },
)

export const GlobalTableListSchema = t.Array(GlobalTableSchema)

export const ListGlobalTablesOutputSchema = t.Object({
  GlobalTables: t.Optional(t.Intersect([GlobalTableListSchema, t.Unknown()])),
  LastEvaluatedGlobalTableName: t.Optional(t.Intersect([TableNameSchema, t.Unknown()])),
})

export const ListGlobalTablesInputSchema = t.Object(
  {
    ExclusiveStartGlobalTableName: t.Optional(t.Intersect([TableNameSchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([PositiveIntegerObjectSchema, t.Unknown()])),
    RegionName: t.Optional(t.Intersect([RegionNameSchema, t.Unknown()])),
  },
  { title: 'ListGlobalTablesInput' },
)

export const ImportSummarySchema = t.Object(
  {
    ImportArn: t.Optional(t.Intersect([ImportArnSchema, t.Unknown()])),
    ImportStatus: t.Optional(t.Intersect([ImportStatusSchema, t.Unknown()])),
    TableArn: t.Optional(t.Intersect([TableArnSchema, t.Unknown()])),
    S3BucketSource: t.Optional(t.Intersect([S3BucketSourceSchema, t.Unknown()])),
    CloudWatchLogGroupArn: t.Optional(t.Intersect([CloudWatchLogGroupArnSchema, t.Unknown()])),
    InputFormat: t.Optional(t.Intersect([InputFormatSchema, t.Unknown()])),
    StartTime: t.Optional(t.Intersect([ImportStartTimeSchema, t.Unknown()])),
    EndTime: t.Optional(t.Intersect([ImportEndTimeSchema, t.Unknown()])),
  },
  { description: ' Summary information about the source file for the import. ' },
)

export const ImportSummaryListSchema = t.Array(ImportSummarySchema)

export const ImportNextTokenSchema = t.String({
  pattern: '([0-9a-f]{16})+',
  minLength: 112,
  maxLength: 1024,
})

export const ListImportsOutputSchema = t.Object({
  ImportSummaryList: t.Optional(t.Intersect([ImportSummaryListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([ImportNextTokenSchema, t.Unknown()])),
})

export const ListImportsMaxLimitSchema = t.Integer({ minimum: 1, maximum: 25 })

export const ListImportsInputSchema = t.Object(
  {
    TableArn: t.Optional(t.Intersect([TableArnSchema, t.Unknown()])),
    PageSize: t.Optional(t.Intersect([ListImportsMaxLimitSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([ImportNextTokenSchema, t.Unknown()])),
  },
  { title: 'ListImportsInput' },
)

export const TableNameListSchema = t.Array(TableNameSchema)

export const ListTablesOutputSchema = t.Object(
  {
    TableNames: t.Optional(t.Intersect([TableNameListSchema, t.Unknown()])),
    LastEvaluatedTableName: t.Optional(t.Intersect([TableNameSchema, t.Unknown()])),
  },
  {
    example: { TableNames: ['Forum', 'ProductCatalog', 'Reply', 'Thread'] },
    description: 'Represents the output of a <code>ListTables</code> operation.',
  },
)

export const ListTablesInputLimitSchema = t.Integer({ minimum: 1, maximum: 100 })

export const ListTablesInputSchema = t.Object(
  {
    ExclusiveStartTableName: t.Optional(t.Intersect([TableNameSchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([ListTablesInputLimitSchema, t.Unknown()])),
  },
  {
    title: 'ListTablesInput',
    description: 'Represents the input of a <code>ListTables</code> operation.',
  },
)

export const ListTagsOfResourceOutputSchema = t.Object({
  Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenStringSchema, t.Unknown()])),
})

export const ResourceArnStringSchema = t.String({ minLength: 1, maxLength: 1283 })

export const ListTagsOfResourceInputSchema = t.Object(
  {
    ResourceArn: t.Intersect([ResourceArnStringSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([NextTokenStringSchema, t.Unknown()])),
  },
  { title: 'ListTagsOfResourceInput' },
)

export const PutItemOutputSchema = t.Object(
  {
    Attributes: t.Optional(t.Intersect([AttributeMapSchema, t.Unknown()])),
    ConsumedCapacity: t.Optional(t.Intersect([ConsumedCapacitySchema, t.Unknown()])),
    ItemCollectionMetrics: t.Optional(t.Intersect([ItemCollectionMetricsSchema, t.Unknown()])),
  },
  {
    example: { ConsumedCapacity: { CapacityUnits: 1, TableName: 'Music' } },
    description: 'Represents the output of a <code>PutItem</code> operation.',
  },
)

export const PutItemInputSchema = t.Object(
  {
    TableName: t.Intersect([TableNameSchema, t.Unknown()]),
    Item: t.Intersect([PutItemInputAttributeMapSchema, t.Unknown()]),
    Expected: t.Optional(t.Intersect([ExpectedAttributeMapSchema, t.Unknown()])),
    ReturnValues: t.Optional(t.Intersect([ReturnValueSchema, t.Unknown()])),
    ReturnConsumedCapacity: t.Optional(ReturnConsumedCapacitySchema),
    ReturnItemCollectionMetrics: t.Optional(
      t.Intersect([ReturnItemCollectionMetricsSchema, t.Unknown()]),
    ),
    ConditionalOperator: t.Optional(t.Intersect([ConditionalOperatorSchema, t.Unknown()])),
    ConditionExpression: t.Optional(t.Intersect([ConditionExpressionSchema, t.Unknown()])),
    ExpressionAttributeNames: t.Optional(
      t.Intersect([ExpressionAttributeNameMapSchema, t.Unknown()]),
    ),
    ExpressionAttributeValues: t.Optional(
      t.Intersect([ExpressionAttributeValueMapSchema, t.Unknown()]),
    ),
    ReturnValuesOnConditionCheckFailure: t.Optional(
      t.Intersect([ReturnValuesOnConditionCheckFailureSchema, t.Unknown()]),
    ),
  },
  {
    title: 'PutItemInput',
    description: 'Represents the input of a <code>PutItem</code> operation.',
  },
)

export const IntegerSchema = t.Integer({ maximum: 9007199254740991 })

export const QueryOutputSchema = t.Object(
  {
    Items: t.Optional(t.Intersect([ItemListSchema, t.Unknown()])),
    Count: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    ScannedCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    LastEvaluatedKey: t.Optional(t.Intersect([KeySchema, t.Unknown()])),
    ConsumedCapacity: t.Optional(t.Intersect([ConsumedCapacitySchema, t.Unknown()])),
  },
  {
    example: {
      ConsumedCapacity: {},
      Count: 2,
      Items: [{ SongTitle: { S: 'Call Me Today' } }],
      ScannedCount: 2,
    },
    description: 'Represents the output of a <code>Query</code> operation.',
  },
)

export const SelectSchema = t.UnionEnum(
  ['ALL_ATTRIBUTES', 'ALL_PROJECTED_ATTRIBUTES', 'SPECIFIC_ATTRIBUTES', 'COUNT'],
  { default: undefined },
)

export const ConditionSchema = t.Object(
  {
    AttributeValueList: t.Optional(t.Intersect([AttributeValueListSchema, t.Unknown()])),
    ComparisonOperator: t.Intersect([ComparisonOperatorSchema, t.Unknown()]),
  },
  {
    description:
      '<p>Represents the selection criteria for a <code>Query</code> or <code>Scan</code> operation:</p> <ul> <li> <p>For a <code>Query</code> operation, <code>Condition</code> is used for specifying the <code>KeyConditions</code> to use when querying a table or an index. For <code>KeyConditions</code>, only the following comparison operators are supported:</p> <p> <code>EQ | LE | LT | GE | GT | BEGINS_WITH | BETWEEN</code> </p> <p> <code>Condition</code> is also used in a <code>QueryFilter</code>, which evaluates the query results and returns only the desired values.</p> </li> <li> <p>For a <code>Scan</code> operation, <code>Condition</code> is used in a <code>ScanFilter</code>, which evaluates the scan results and returns only the desired values.</p> </li> </ul>',
  },
)

export const KeyConditionsSchema = t.Record(t.String(), ConditionSchema)

export const FilterConditionMapSchema = t.Record(t.String(), ConditionSchema)

export const KeyExpressionSchema = t.String()

export const QueryInputSchema = t.Object(
  {
    TableName: t.Intersect([TableNameSchema, t.Unknown()]),
    IndexName: t.Optional(t.Intersect([IndexNameSchema, t.Unknown()])),
    Select: t.Optional(t.Intersect([SelectSchema, t.Unknown()])),
    AttributesToGet: t.Optional(t.Intersect([AttributeNameListSchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([PositiveIntegerObjectSchema, t.Unknown()])),
    ConsistentRead: t.Optional(t.Intersect([ConsistentReadSchema, t.Unknown()])),
    KeyConditions: t.Optional(t.Intersect([KeyConditionsSchema, t.Unknown()])),
    QueryFilter: t.Optional(t.Intersect([FilterConditionMapSchema, t.Unknown()])),
    ConditionalOperator: t.Optional(t.Intersect([ConditionalOperatorSchema, t.Unknown()])),
    ScanIndexForward: t.Optional(t.Intersect([BooleanObjectSchema, t.Unknown()])),
    ExclusiveStartKey: t.Optional(t.Intersect([KeySchema, t.Unknown()])),
    ReturnConsumedCapacity: t.Optional(ReturnConsumedCapacitySchema),
    ProjectionExpression: t.Optional(t.Intersect([ProjectionExpressionSchema, t.Unknown()])),
    FilterExpression: t.Optional(t.Intersect([ConditionExpressionSchema, t.Unknown()])),
    KeyConditionExpression: t.Optional(t.Intersect([KeyExpressionSchema, t.Unknown()])),
    ExpressionAttributeNames: t.Optional(
      t.Intersect([ExpressionAttributeNameMapSchema, t.Unknown()]),
    ),
    ExpressionAttributeValues: t.Optional(
      t.Intersect([ExpressionAttributeValueMapSchema, t.Unknown()]),
    ),
  },
  { title: 'QueryInput', description: 'Represents the input of a <code>Query</code> operation.' },
)

export const RestoreTableFromBackupOutputSchema = t.Object({
  TableDescription: t.Optional(t.Intersect([TableDescriptionSchema, t.Unknown()])),
})

export const RestoreTableFromBackupInputSchema = t.Object(
  {
    TargetTableName: t.Intersect([TableNameSchema, t.Unknown()]),
    BackupArn: t.Intersect([BackupArnSchema, t.Unknown()]),
    BillingModeOverride: t.Optional(t.Intersect([BillingModeSchema, t.Unknown()])),
    GlobalSecondaryIndexOverride: t.Optional(
      t.Intersect([GlobalSecondaryIndexListSchema, t.Unknown()]),
    ),
    LocalSecondaryIndexOverride: t.Optional(
      t.Intersect([LocalSecondaryIndexListSchema, t.Unknown()]),
    ),
    ProvisionedThroughputOverride: t.Optional(
      t.Intersect([ProvisionedThroughputSchema, t.Unknown()]),
    ),
    SSESpecificationOverride: t.Optional(t.Intersect([SSESpecificationSchema, t.Unknown()])),
  },
  { title: 'RestoreTableFromBackupInput' },
)

export const TableAlreadyExistsExceptionSchema = t.Unknown()

export const RestoreTableToPointInTimeOutputSchema = t.Object({
  TableDescription: t.Optional(t.Intersect([TableDescriptionSchema, t.Unknown()])),
})

export const RestoreTableToPointInTimeInputSchema = t.Object(
  {
    SourceTableArn: t.Optional(t.Intersect([TableArnSchema, t.Unknown()])),
    SourceTableName: t.Optional(t.Intersect([TableNameSchema, t.Unknown()])),
    TargetTableName: t.Intersect([TableNameSchema, t.Unknown()]),
    UseLatestRestorableTime: t.Optional(t.Intersect([BooleanObjectSchema, t.Unknown()])),
    RestoreDateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    BillingModeOverride: t.Optional(t.Intersect([BillingModeSchema, t.Unknown()])),
    GlobalSecondaryIndexOverride: t.Optional(
      t.Intersect([GlobalSecondaryIndexListSchema, t.Unknown()]),
    ),
    LocalSecondaryIndexOverride: t.Optional(
      t.Intersect([LocalSecondaryIndexListSchema, t.Unknown()]),
    ),
    ProvisionedThroughputOverride: t.Optional(
      t.Intersect([ProvisionedThroughputSchema, t.Unknown()]),
    ),
    SSESpecificationOverride: t.Optional(t.Intersect([SSESpecificationSchema, t.Unknown()])),
  },
  { title: 'RestoreTableToPointInTimeInput' },
)

export const InvalidRestoreTimeExceptionSchema = t.Unknown()

export const ScanOutputSchema = t.Object(
  {
    Items: t.Optional(t.Intersect([ItemListSchema, t.Unknown()])),
    Count: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    ScannedCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    LastEvaluatedKey: t.Optional(t.Intersect([KeySchema, t.Unknown()])),
    ConsumedCapacity: t.Optional(t.Intersect([ConsumedCapacitySchema, t.Unknown()])),
  },
  {
    example: {
      ConsumedCapacity: {},
      Count: 2,
      Items: [
        { AlbumTitle: { S: 'Somewhat Famous' }, SongTitle: { S: 'Call Me Today' } },
        { AlbumTitle: { S: 'Blue Sky Blues' }, SongTitle: { S: 'Scared of My Shadow' } },
      ],
      ScannedCount: 3,
    },
    description: 'Represents the output of a <code>Scan</code> operation.',
  },
)

export const ScanTotalSegmentsSchema = t.Integer({ minimum: 1, maximum: 1000000 })

export const ScanSegmentSchema = t.Integer({ minimum: 0, maximum: 999999 })

export const ScanInputSchema = t.Object(
  {
    TableName: t.Intersect([TableNameSchema, t.Unknown()]),
    IndexName: t.Optional(t.Intersect([IndexNameSchema, t.Unknown()])),
    AttributesToGet: t.Optional(t.Intersect([AttributeNameListSchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([PositiveIntegerObjectSchema, t.Unknown()])),
    Select: t.Optional(t.Intersect([SelectSchema, t.Unknown()])),
    ScanFilter: t.Optional(t.Intersect([FilterConditionMapSchema, t.Unknown()])),
    ConditionalOperator: t.Optional(t.Intersect([ConditionalOperatorSchema, t.Unknown()])),
    ExclusiveStartKey: t.Optional(t.Intersect([KeySchema, t.Unknown()])),
    ReturnConsumedCapacity: t.Optional(ReturnConsumedCapacitySchema),
    TotalSegments: t.Optional(t.Intersect([ScanTotalSegmentsSchema, t.Unknown()])),
    Segment: t.Optional(t.Intersect([ScanSegmentSchema, t.Unknown()])),
    ProjectionExpression: t.Optional(t.Intersect([ProjectionExpressionSchema, t.Unknown()])),
    FilterExpression: t.Optional(t.Intersect([ConditionExpressionSchema, t.Unknown()])),
    ExpressionAttributeNames: t.Optional(
      t.Intersect([ExpressionAttributeNameMapSchema, t.Unknown()]),
    ),
    ExpressionAttributeValues: t.Optional(
      t.Intersect([ExpressionAttributeValueMapSchema, t.Unknown()]),
    ),
    ConsistentRead: t.Optional(t.Intersect([ConsistentReadSchema, t.Unknown()])),
  },
  { title: 'ScanInput', description: 'Represents the input of a <code>Scan</code> operation.' },
)

export const TagResourceInputSchema = t.Object(
  {
    ResourceArn: t.Intersect([ResourceArnStringSchema, t.Unknown()]),
    Tags: t.Intersect([TagListSchema, t.Unknown()]),
  },
  { title: 'TagResourceInput' },
)

export const TransactGetItemsOutputSchema = t.Object({
  ConsumedCapacity: t.Optional(t.Intersect([ConsumedCapacityMultipleSchema, t.Unknown()])),
  Responses: t.Optional(t.Intersect([ItemResponseListSchema, t.Unknown()])),
})

export const GetSchema = t.Object(
  {
    Key: t.Intersect([KeySchema, t.Unknown()]),
    TableName: t.Intersect([TableNameSchema, t.Unknown()]),
    ProjectionExpression: t.Optional(t.Intersect([ProjectionExpressionSchema, t.Unknown()])),
    ExpressionAttributeNames: t.Optional(
      t.Intersect([ExpressionAttributeNameMapSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Specifies an item and related attribute values to retrieve in a <code>TransactGetItem</code> object.',
  },
)

export const TransactGetItemSchema = t.Object(
  { Get: t.Intersect([GetSchema, t.Unknown()]) },
  { description: 'Specifies an item to be retrieved as part of the transaction.' },
)

export const TransactGetItemListSchema = t.Array(TransactGetItemSchema, {
  minItems: 1,
  maxItems: 100,
})

export const TransactGetItemsInputSchema = t.Object(
  {
    TransactItems: t.Intersect([TransactGetItemListSchema, t.Unknown()]),
    ReturnConsumedCapacity: t.Optional(t.Intersect([ReturnConsumedCapacitySchema, t.Unknown()])),
  },
  { title: 'TransactGetItemsInput' },
)

export const TransactWriteItemsOutputSchema = t.Object({
  ConsumedCapacity: t.Optional(t.Intersect([ConsumedCapacityMultipleSchema, t.Unknown()])),
  ItemCollectionMetrics: t.Optional(
    t.Intersect([ItemCollectionMetricsPerTableSchema, t.Unknown()]),
  ),
})

export const ConditionCheckSchema = t.Object(
  {
    Key: t.Intersect([KeySchema, t.Unknown()]),
    TableName: t.Intersect([TableNameSchema, t.Unknown()]),
    ConditionExpression: t.Intersect([ConditionExpressionSchema, t.Unknown()]),
    ExpressionAttributeNames: t.Optional(
      t.Intersect([ExpressionAttributeNameMapSchema, t.Unknown()]),
    ),
    ExpressionAttributeValues: t.Optional(
      t.Intersect([ExpressionAttributeValueMapSchema, t.Unknown()]),
    ),
    ReturnValuesOnConditionCheckFailure: t.Optional(
      t.Intersect([ReturnValuesOnConditionCheckFailureSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Represents a request to perform a check that an item exists or to check the condition of specific attributes of the item.',
  },
)

export const PutSchema = t.Object(
  {
    Item: t.Intersect([PutItemInputAttributeMapSchema, t.Unknown()]),
    TableName: t.Intersect([TableNameSchema, t.Unknown()]),
    ConditionExpression: t.Optional(t.Intersect([ConditionExpressionSchema, t.Unknown()])),
    ExpressionAttributeNames: t.Optional(
      t.Intersect([ExpressionAttributeNameMapSchema, t.Unknown()]),
    ),
    ExpressionAttributeValues: t.Optional(
      t.Intersect([ExpressionAttributeValueMapSchema, t.Unknown()]),
    ),
    ReturnValuesOnConditionCheckFailure: t.Optional(
      t.Intersect([ReturnValuesOnConditionCheckFailureSchema, t.Unknown()]),
    ),
  },
  { description: 'Represents a request to perform a <code>PutItem</code> operation.' },
)

export const DeleteSchema = t.Object(
  {
    Key: t.Intersect([KeySchema, t.Unknown()]),
    TableName: t.Intersect([TableNameSchema, t.Unknown()]),
    ConditionExpression: t.Optional(t.Intersect([ConditionExpressionSchema, t.Unknown()])),
    ExpressionAttributeNames: t.Optional(
      t.Intersect([ExpressionAttributeNameMapSchema, t.Unknown()]),
    ),
    ExpressionAttributeValues: t.Optional(
      t.Intersect([ExpressionAttributeValueMapSchema, t.Unknown()]),
    ),
    ReturnValuesOnConditionCheckFailure: t.Optional(
      t.Intersect([ReturnValuesOnConditionCheckFailureSchema, t.Unknown()]),
    ),
  },
  { description: 'Represents a request to perform a <code>DeleteItem</code> operation.' },
)

export const UpdateExpressionSchema = t.String()

export const UpdateSchema = t.Object(
  {
    Key: t.Intersect([KeySchema, t.Unknown()]),
    UpdateExpression: t.Intersect([UpdateExpressionSchema, t.Unknown()]),
    TableName: t.Intersect([TableNameSchema, t.Unknown()]),
    ConditionExpression: t.Optional(t.Intersect([ConditionExpressionSchema, t.Unknown()])),
    ExpressionAttributeNames: t.Optional(
      t.Intersect([ExpressionAttributeNameMapSchema, t.Unknown()]),
    ),
    ExpressionAttributeValues: t.Optional(
      t.Intersect([ExpressionAttributeValueMapSchema, t.Unknown()]),
    ),
    ReturnValuesOnConditionCheckFailure: t.Optional(
      t.Intersect([ReturnValuesOnConditionCheckFailureSchema, t.Unknown()]),
    ),
  },
  { description: 'Represents a request to perform an <code>UpdateItem</code> operation.' },
)

export const TransactWriteItemSchema = t.Object(
  {
    ConditionCheck: t.Optional(t.Intersect([ConditionCheckSchema, t.Unknown()])),
    Put: t.Optional(t.Intersect([PutSchema, t.Unknown()])),
    Delete: t.Optional(t.Intersect([DeleteSchema, t.Unknown()])),
    Update: t.Optional(t.Intersect([UpdateSchema, t.Unknown()])),
  },
  {
    description:
      'A list of requests that can perform update, put, delete, or check operations on multiple items in one or more tables atomically.',
  },
)

export const TransactWriteItemListSchema = t.Array(TransactWriteItemSchema, {
  minItems: 1,
  maxItems: 100,
})

export const TransactWriteItemsInputSchema = t.Object(
  {
    TransactItems: t.Intersect([TransactWriteItemListSchema, t.Unknown()]),
    ReturnConsumedCapacity: t.Optional(ReturnConsumedCapacitySchema),
    ReturnItemCollectionMetrics: t.Optional(
      t.Intersect([ReturnItemCollectionMetricsSchema, t.Unknown()]),
    ),
    ClientRequestToken: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
  },
  { title: 'TransactWriteItemsInput' },
)

export const TagKeyListSchema = t.Array(TagKeyStringSchema)

export const UntagResourceInputSchema = t.Object(
  {
    ResourceArn: t.Intersect([ResourceArnStringSchema, t.Unknown()]),
    TagKeys: t.Intersect([TagKeyListSchema, t.Unknown()]),
  },
  { title: 'UntagResourceInput' },
)

export const UpdateContinuousBackupsOutputSchema = t.Object({
  ContinuousBackupsDescription: t.Optional(
    t.Intersect([ContinuousBackupsDescriptionSchema, t.Unknown()]),
  ),
})

export const PointInTimeRecoverySpecificationSchema = t.Object(
  { PointInTimeRecoveryEnabled: t.Intersect([BooleanObjectSchema, t.Unknown()]) },
  { description: 'Represents the settings used to enable point in time recovery.' },
)

export const UpdateContinuousBackupsInputSchema = t.Object(
  {
    TableName: t.Intersect([TableNameSchema, t.Unknown()]),
    PointInTimeRecoverySpecification: t.Intersect([
      PointInTimeRecoverySpecificationSchema,
      t.Unknown(),
    ]),
  },
  { title: 'UpdateContinuousBackupsInput' },
)

export const UpdateContributorInsightsOutputSchema = t.Object({
  TableName: t.Optional(t.Intersect([TableNameSchema, t.Unknown()])),
  IndexName: t.Optional(t.Intersect([IndexNameSchema, t.Unknown()])),
  ContributorInsightsStatus: t.Optional(
    t.Intersect([ContributorInsightsStatusSchema, t.Unknown()]),
  ),
})

export const ContributorInsightsActionSchema = t.UnionEnum(['ENABLE', 'DISABLE'], {
  default: undefined,
})

export const UpdateContributorInsightsInputSchema = t.Object(
  {
    TableName: t.Intersect([TableNameSchema, t.Unknown()]),
    IndexName: t.Optional(t.Intersect([IndexNameSchema, t.Unknown()])),
    ContributorInsightsAction: t.Intersect([ContributorInsightsActionSchema, t.Unknown()]),
  },
  { title: 'UpdateContributorInsightsInput' },
)

export const UpdateGlobalTableOutputSchema = t.Object({
  GlobalTableDescription: t.Optional(t.Intersect([GlobalTableDescriptionSchema, t.Unknown()])),
})

export const CreateReplicaActionSchema = t.Object(
  { RegionName: t.Intersect([RegionNameSchema, t.Unknown()]) },
  { description: 'Represents a replica to be added.' },
)

export const DeleteReplicaActionSchema = t.Object(
  { RegionName: t.Intersect([RegionNameSchema, t.Unknown()]) },
  { description: 'Represents a replica to be removed.' },
)

export const ReplicaUpdateSchema = t.Object(
  {
    Create: t.Optional(t.Intersect([CreateReplicaActionSchema, t.Unknown()])),
    Delete: t.Optional(t.Intersect([DeleteReplicaActionSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Represents one of the following:</p> <ul> <li> <p>A new replica to be added to an existing global table.</p> </li> <li> <p>New parameters for an existing replica.</p> </li> <li> <p>An existing replica to be removed from an existing global table.</p> </li> </ul>',
  },
)

export const ReplicaUpdateListSchema = t.Array(ReplicaUpdateSchema)

export const UpdateGlobalTableInputSchema = t.Object(
  {
    GlobalTableName: t.Intersect([TableNameSchema, t.Unknown()]),
    ReplicaUpdates: t.Intersect([ReplicaUpdateListSchema, t.Unknown()]),
  },
  { title: 'UpdateGlobalTableInput' },
)

export const ReplicaAlreadyExistsExceptionSchema = t.Unknown()

export const ReplicaNotFoundExceptionSchema = t.Unknown()

export const UpdateGlobalTableSettingsOutputSchema = t.Object({
  GlobalTableName: t.Optional(t.Intersect([TableNameSchema, t.Unknown()])),
  ReplicaSettings: t.Optional(t.Intersect([ReplicaSettingsDescriptionListSchema, t.Unknown()])),
})

export const AutoScalingRoleArnSchema = t.String({ minLength: 1, maxLength: 1600 })

export const AutoScalingTargetTrackingScalingPolicyConfigurationUpdateSchema = t.Object(
  {
    DisableScaleIn: t.Optional(t.Intersect([BooleanObjectSchema, t.Unknown()])),
    ScaleInCooldown: t.Optional(t.Intersect([IntegerObjectSchema, t.Unknown()])),
    ScaleOutCooldown: t.Optional(t.Intersect([IntegerObjectSchema, t.Unknown()])),
    TargetValue: t.Intersect([DoubleObjectSchema, t.Unknown()]),
  },
  {
    description:
      'Represents the settings of a target tracking scaling policy that will be modified.',
  },
)

export const AutoScalingPolicyUpdateSchema = t.Object(
  {
    PolicyName: t.Optional(t.Intersect([AutoScalingPolicyNameSchema, t.Unknown()])),
    TargetTrackingScalingPolicyConfiguration: t.Intersect([
      AutoScalingTargetTrackingScalingPolicyConfigurationUpdateSchema,
      t.Unknown(),
    ]),
  },
  { description: 'Represents the auto scaling policy to be modified.' },
)

export const AutoScalingSettingsUpdateSchema = t.Object(
  {
    MinimumUnits: t.Optional(t.Intersect([PositiveLongObjectSchema, t.Unknown()])),
    MaximumUnits: t.Optional(t.Intersect([PositiveLongObjectSchema, t.Unknown()])),
    AutoScalingDisabled: t.Optional(t.Intersect([BooleanObjectSchema, t.Unknown()])),
    AutoScalingRoleArn: t.Optional(t.Intersect([AutoScalingRoleArnSchema, t.Unknown()])),
    ScalingPolicyUpdate: t.Optional(t.Intersect([AutoScalingPolicyUpdateSchema, t.Unknown()])),
  },
  {
    description:
      'Represents the auto scaling settings to be modified for a global table or global secondary index.',
  },
)

export const GlobalTableGlobalSecondaryIndexSettingsUpdateSchema = t.Object(
  {
    IndexName: t.Intersect([IndexNameSchema, t.Unknown()]),
    ProvisionedWriteCapacityUnits: t.Optional(t.Intersect([PositiveLongObjectSchema, t.Unknown()])),
    ProvisionedWriteCapacityAutoScalingSettingsUpdate: t.Optional(
      t.Intersect([AutoScalingSettingsUpdateSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Represents the settings of a global secondary index for a global table that will be modified.',
  },
)

export const GlobalTableGlobalSecondaryIndexSettingsUpdateListSchema = t.Array(
  GlobalTableGlobalSecondaryIndexSettingsUpdateSchema,
  { minItems: 1, maxItems: 20 },
)

export const ReplicaGlobalSecondaryIndexSettingsUpdateSchema = t.Object(
  {
    IndexName: t.Intersect([IndexNameSchema, t.Unknown()]),
    ProvisionedReadCapacityUnits: t.Optional(t.Intersect([PositiveLongObjectSchema, t.Unknown()])),
    ProvisionedReadCapacityAutoScalingSettingsUpdate: t.Optional(
      t.Intersect([AutoScalingSettingsUpdateSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Represents the settings of a global secondary index for a global table that will be modified.',
  },
)

export const ReplicaGlobalSecondaryIndexSettingsUpdateListSchema = t.Array(
  ReplicaGlobalSecondaryIndexSettingsUpdateSchema,
  { minItems: 1, maxItems: 20 },
)

export const ReplicaSettingsUpdateSchema = t.Object(
  {
    RegionName: t.Intersect([RegionNameSchema, t.Unknown()]),
    ReplicaProvisionedReadCapacityUnits: t.Optional(
      t.Intersect([PositiveLongObjectSchema, t.Unknown()]),
    ),
    ReplicaProvisionedReadCapacityAutoScalingSettingsUpdate: t.Optional(
      t.Intersect([AutoScalingSettingsUpdateSchema, t.Unknown()]),
    ),
    ReplicaGlobalSecondaryIndexSettingsUpdate: t.Optional(
      t.Intersect([ReplicaGlobalSecondaryIndexSettingsUpdateListSchema, t.Unknown()]),
    ),
    ReplicaTableClass: t.Optional(t.Intersect([TableClassSchema, t.Unknown()])),
  },
  { description: 'Represents the settings for a global table in a Region that will be modified.' },
)

export const ReplicaSettingsUpdateListSchema = t.Array(ReplicaSettingsUpdateSchema, {
  minItems: 1,
  maxItems: 50,
})

export const UpdateGlobalTableSettingsInputSchema = t.Object(
  {
    GlobalTableName: t.Intersect([TableNameSchema, t.Unknown()]),
    GlobalTableBillingMode: t.Optional(t.Intersect([BillingModeSchema, t.Unknown()])),
    GlobalTableProvisionedWriteCapacityUnits: t.Optional(
      t.Intersect([PositiveLongObjectSchema, t.Unknown()]),
    ),
    GlobalTableProvisionedWriteCapacityAutoScalingSettingsUpdate: t.Optional(
      t.Intersect([AutoScalingSettingsUpdateSchema, t.Unknown()]),
    ),
    GlobalTableGlobalSecondaryIndexSettingsUpdate: t.Optional(
      t.Intersect([GlobalTableGlobalSecondaryIndexSettingsUpdateListSchema, t.Unknown()]),
    ),
    ReplicaSettingsUpdate: t.Optional(t.Intersect([ReplicaSettingsUpdateListSchema, t.Unknown()])),
  },
  { title: 'UpdateGlobalTableSettingsInput' },
)

export const IndexNotFoundExceptionSchema = t.Unknown()

export const UpdateItemOutputSchema = t.Object(
  {
    Attributes: t.Optional(t.Intersect([AttributeMapSchema, t.Unknown()])),
    ConsumedCapacity: t.Optional(t.Intersect([ConsumedCapacitySchema, t.Unknown()])),
    ItemCollectionMetrics: t.Optional(t.Intersect([ItemCollectionMetricsSchema, t.Unknown()])),
  },
  {
    example: {
      Attributes: {
        AlbumTitle: { S: 'Louder Than Ever' },
        Artist: { S: 'Acme Band' },
        SongTitle: { S: 'Happy Day' },
        Year: { N: '2015' },
      },
    },
    description: 'Represents the output of an <code>UpdateItem</code> operation.',
  },
)

export const AttributeActionSchema = t.UnionEnum(['ADD', 'PUT', 'DELETE'], { default: undefined })

export const AttributeValueUpdateSchema = t.Object(
  {
    Value: t.Optional(t.Intersect([AttributeValueSchema, t.Unknown()])),
    Action: t.Optional(t.Intersect([AttributeActionSchema, t.Unknown()])),
  },
  {
    description:
      '<p>For the <code>UpdateItem</code> operation, represents the attributes to be modified, the action to perform on each, and the new value for each.</p> <note> <p>You cannot use <code>UpdateItem</code> to update any primary key attributes. Instead, you will need to delete the item, and then use <code>PutItem</code> to create a new item with new attributes.</p> </note> <p>Attribute values cannot be null; string and binary type attributes must have lengths greater than zero; and set type attributes must not be empty. Requests with empty values will be rejected with a <code>ValidationException</code> exception.</p>',
  },
)

export const AttributeUpdatesSchema = t.Record(t.String(), AttributeValueUpdateSchema)

export const UpdateItemInputSchema = t.Object(
  {
    TableName: t.Intersect([TableNameSchema, t.Unknown()]),
    Key: t.Intersect([KeySchema, t.Unknown()]),
    AttributeUpdates: t.Optional(t.Intersect([AttributeUpdatesSchema, t.Unknown()])),
    Expected: t.Optional(t.Intersect([ExpectedAttributeMapSchema, t.Unknown()])),
    ConditionalOperator: t.Optional(t.Intersect([ConditionalOperatorSchema, t.Unknown()])),
    ReturnValues: t.Optional(t.Intersect([ReturnValueSchema, t.Unknown()])),
    ReturnConsumedCapacity: t.Optional(ReturnConsumedCapacitySchema),
    ReturnItemCollectionMetrics: t.Optional(
      t.Intersect([ReturnItemCollectionMetricsSchema, t.Unknown()]),
    ),
    UpdateExpression: t.Optional(t.Intersect([UpdateExpressionSchema, t.Unknown()])),
    ConditionExpression: t.Optional(t.Intersect([ConditionExpressionSchema, t.Unknown()])),
    ExpressionAttributeNames: t.Optional(
      t.Intersect([ExpressionAttributeNameMapSchema, t.Unknown()]),
    ),
    ExpressionAttributeValues: t.Optional(
      t.Intersect([ExpressionAttributeValueMapSchema, t.Unknown()]),
    ),
    ReturnValuesOnConditionCheckFailure: t.Optional(
      t.Intersect([ReturnValuesOnConditionCheckFailureSchema, t.Unknown()]),
    ),
  },
  {
    title: 'UpdateItemInput',
    description: 'Represents the input of an <code>UpdateItem</code> operation.',
  },
)

export const UpdateTableOutputSchema = t.Object(
  { TableDescription: t.Optional(t.Intersect([TableDescriptionSchema, t.Unknown()])) },
  {
    example: {
      TableDescription: {
        AttributeDefinitions: [
          { AttributeName: 'Artist', AttributeType: 'S' },
          { AttributeName: 'SongTitle', AttributeType: 'S' },
        ],
        CreationDateTime: '1421866952.062',
        ItemCount: 0,
        KeySchema: [
          { AttributeName: 'Artist', KeyType: 'HASH' },
          { AttributeName: 'SongTitle', KeyType: 'RANGE' },
        ],
        ProvisionedThroughput: {
          LastIncreaseDateTime: '1421874759.194',
          NumberOfDecreasesToday: 1,
          ReadCapacityUnits: 1,
          WriteCapacityUnits: 1,
        },
        TableName: 'MusicCollection',
        TableSizeBytes: 0,
        TableStatus: 'UPDATING',
      },
    },
    description: 'Represents the output of an <code>UpdateTable</code> operation.',
  },
)

export const UpdateGlobalSecondaryIndexActionSchema = t.Object(
  {
    IndexName: t.Intersect([IndexNameSchema, t.Unknown()]),
    ProvisionedThroughput: t.Intersect([ProvisionedThroughputSchema, t.Unknown()]),
  },
  {
    description:
      'Represents the new provisioned throughput settings to be applied to a global secondary index.',
  },
)

export const CreateGlobalSecondaryIndexActionSchema = t.Object(
  {
    IndexName: t.Intersect([IndexNameSchema, t.Unknown()]),
    KeySchema: t.Intersect([KeySchemaSchema, t.Unknown()]),
    Projection: t.Intersect([ProjectionSchema, t.Unknown()]),
    ProvisionedThroughput: t.Optional(t.Intersect([ProvisionedThroughputSchema, t.Unknown()])),
  },
  { description: 'Represents a new global secondary index to be added to an existing table.' },
)

export const DeleteGlobalSecondaryIndexActionSchema = t.Object(
  { IndexName: t.Intersect([IndexNameSchema, t.Unknown()]) },
  { description: 'Represents a global secondary index to be deleted from an existing table.' },
)

export const GlobalSecondaryIndexUpdateSchema = t.Object(
  {
    Update: t.Optional(t.Intersect([UpdateGlobalSecondaryIndexActionSchema, t.Unknown()])),
    Create: t.Optional(t.Intersect([CreateGlobalSecondaryIndexActionSchema, t.Unknown()])),
    Delete: t.Optional(t.Intersect([DeleteGlobalSecondaryIndexActionSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Represents one of the following:</p> <ul> <li> <p>A new global secondary index to be added to an existing table.</p> </li> <li> <p>New provisioned throughput parameters for an existing global secondary index.</p> </li> <li> <p>An existing global secondary index to be removed from an existing table.</p> </li> </ul>',
  },
)

export const GlobalSecondaryIndexUpdateListSchema = t.Array(GlobalSecondaryIndexUpdateSchema)

export const ReplicaGlobalSecondaryIndexSchema = t.Object(
  {
    IndexName: t.Intersect([IndexNameSchema, t.Unknown()]),
    ProvisionedThroughputOverride: t.Optional(
      t.Intersect([ProvisionedThroughputOverrideSchema, t.Unknown()]),
    ),
  },
  { description: 'Represents the properties of a replica global secondary index.' },
)

export const ReplicaGlobalSecondaryIndexListSchema = t.Array(ReplicaGlobalSecondaryIndexSchema, {
  minItems: 1,
})

export const CreateReplicationGroupMemberActionSchema = t.Object(
  {
    RegionName: t.Intersect([RegionNameSchema, t.Unknown()]),
    KMSMasterKeyId: t.Optional(t.Intersect([KMSMasterKeyIdSchema, t.Unknown()])),
    ProvisionedThroughputOverride: t.Optional(
      t.Intersect([ProvisionedThroughputOverrideSchema, t.Unknown()]),
    ),
    GlobalSecondaryIndexes: t.Optional(
      t.Intersect([ReplicaGlobalSecondaryIndexListSchema, t.Unknown()]),
    ),
    TableClassOverride: t.Optional(t.Intersect([TableClassSchema, t.Unknown()])),
  },
  { description: 'Represents a replica to be created.' },
)

export const UpdateReplicationGroupMemberActionSchema = t.Object(
  {
    RegionName: t.Intersect([RegionNameSchema, t.Unknown()]),
    KMSMasterKeyId: t.Optional(t.Intersect([KMSMasterKeyIdSchema, t.Unknown()])),
    ProvisionedThroughputOverride: t.Optional(
      t.Intersect([ProvisionedThroughputOverrideSchema, t.Unknown()]),
    ),
    GlobalSecondaryIndexes: t.Optional(
      t.Intersect([ReplicaGlobalSecondaryIndexListSchema, t.Unknown()]),
    ),
    TableClassOverride: t.Optional(t.Intersect([TableClassSchema, t.Unknown()])),
  },
  { description: 'Represents a replica to be modified.' },
)

export const DeleteReplicationGroupMemberActionSchema = t.Object(
  { RegionName: t.Intersect([RegionNameSchema, t.Unknown()]) },
  { description: 'Represents a replica to be deleted.' },
)

export const ReplicationGroupUpdateSchema = t.Object(
  {
    Create: t.Optional(t.Intersect([CreateReplicationGroupMemberActionSchema, t.Unknown()])),
    Update: t.Optional(t.Intersect([UpdateReplicationGroupMemberActionSchema, t.Unknown()])),
    Delete: t.Optional(t.Intersect([DeleteReplicationGroupMemberActionSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Represents one of the following:</p> <ul> <li> <p>A new replica to be added to an existing regional table or global table. This request invokes the <code>CreateTableReplica</code> action in the destination Region.</p> </li> <li> <p>New parameters for an existing replica. This request invokes the <code>UpdateTable</code> action in the destination Region.</p> </li> <li> <p>An existing replica to be deleted. The request invokes the <code>DeleteTableReplica</code> action in the destination Region, deleting the replica and all if its items in the destination Region.</p> </li> </ul> <note> <p>When you manually remove a table or global table replica, you do not automatically remove any associated scalable targets, scaling policies, or CloudWatch alarms.</p> </note>',
  },
)

export const ReplicationGroupUpdateListSchema = t.Array(ReplicationGroupUpdateSchema, {
  minItems: 1,
})

export const UpdateTableInputSchema = t.Object(
  {
    AttributeDefinitions: t.Optional(t.Intersect([AttributeDefinitionsSchema, t.Unknown()])),
    TableName: t.Intersect([TableNameSchema, t.Unknown()]),
    BillingMode: t.Optional(t.Intersect([BillingModeSchema, t.Unknown()])),
    ProvisionedThroughput: t.Optional(t.Intersect([ProvisionedThroughputSchema, t.Unknown()])),
    GlobalSecondaryIndexUpdates: t.Optional(
      t.Intersect([GlobalSecondaryIndexUpdateListSchema, t.Unknown()]),
    ),
    StreamSpecification: t.Optional(t.Intersect([StreamSpecificationSchema, t.Unknown()])),
    SSESpecification: t.Optional(t.Intersect([SSESpecificationSchema, t.Unknown()])),
    ReplicaUpdates: t.Optional(t.Intersect([ReplicationGroupUpdateListSchema, t.Unknown()])),
    TableClass: t.Optional(t.Intersect([TableClassSchema, t.Unknown()])),
    DeletionProtectionEnabled: t.Optional(
      t.Intersect([DeletionProtectionEnabledSchema, t.Unknown()]),
    ),
  },
  {
    title: 'UpdateTableInput',
    description: 'Represents the input of an <code>UpdateTable</code> operation.',
  },
)

export const UpdateTableReplicaAutoScalingOutputSchema = t.Object({
  TableAutoScalingDescription: t.Optional(
    t.Intersect([TableAutoScalingDescriptionSchema, t.Unknown()]),
  ),
})

export const GlobalSecondaryIndexAutoScalingUpdateSchema = t.Object(
  {
    IndexName: t.Optional(t.Intersect([IndexNameSchema, t.Unknown()])),
    ProvisionedWriteCapacityAutoScalingUpdate: t.Optional(AutoScalingSettingsUpdateSchema),
  },
  {
    description:
      'Represents the auto scaling settings of a global secondary index for a global table that will be modified.',
  },
)

export const GlobalSecondaryIndexAutoScalingUpdateListSchema = t.Array(
  GlobalSecondaryIndexAutoScalingUpdateSchema,
  { minItems: 1 },
)

export const ReplicaGlobalSecondaryIndexAutoScalingUpdateSchema = t.Object(
  {
    IndexName: t.Optional(t.Intersect([IndexNameSchema, t.Unknown()])),
    ProvisionedReadCapacityAutoScalingUpdate: t.Optional(AutoScalingSettingsUpdateSchema),
  },
  {
    description:
      'Represents the auto scaling settings of a global secondary index for a replica that will be modified.',
  },
)

export const ReplicaGlobalSecondaryIndexAutoScalingUpdateListSchema = t.Array(
  ReplicaGlobalSecondaryIndexAutoScalingUpdateSchema,
)

export const ReplicaAutoScalingUpdateSchema = t.Object(
  {
    RegionName: t.Intersect([RegionNameSchema, t.Unknown()]),
    ReplicaGlobalSecondaryIndexUpdates: t.Optional(
      t.Intersect([ReplicaGlobalSecondaryIndexAutoScalingUpdateListSchema, t.Unknown()]),
    ),
    ReplicaProvisionedReadCapacityAutoScalingUpdate: t.Optional(AutoScalingSettingsUpdateSchema),
  },
  { description: 'Represents the auto scaling settings of a replica that will be modified.' },
)

export const ReplicaAutoScalingUpdateListSchema = t.Array(ReplicaAutoScalingUpdateSchema, {
  minItems: 1,
})

export const UpdateTableReplicaAutoScalingInputSchema = t.Object(
  {
    GlobalSecondaryIndexUpdates: t.Optional(
      t.Intersect([GlobalSecondaryIndexAutoScalingUpdateListSchema, t.Unknown()]),
    ),
    TableName: t.Intersect([TableNameSchema, t.Unknown()]),
    ProvisionedWriteCapacityAutoScalingUpdate: t.Optional(AutoScalingSettingsUpdateSchema),
    ReplicaUpdates: t.Optional(t.Intersect([ReplicaAutoScalingUpdateListSchema, t.Unknown()])),
  },
  { title: 'UpdateTableReplicaAutoScalingInput' },
)

export const TimeToLiveEnabledSchema = t.Boolean()

export const TimeToLiveSpecificationSchema = t.Object(
  {
    Enabled: t.Intersect([TimeToLiveEnabledSchema, t.Unknown()]),
    AttributeName: t.Intersect([TimeToLiveAttributeNameSchema, t.Unknown()]),
  },
  {
    description:
      'Represents the settings used to enable or disable Time to Live (TTL) for the specified table.',
  },
)

export const UpdateTimeToLiveOutputSchema = t.Object({
  TimeToLiveSpecification: t.Optional(t.Intersect([TimeToLiveSpecificationSchema, t.Unknown()])),
})

export const UpdateTimeToLiveInputSchema = t.Object(
  {
    TableName: t.Intersect([TableNameSchema, t.Unknown()]),
    TimeToLiveSpecification: t.Intersect([TimeToLiveSpecificationSchema, t.Unknown()]),
  },
  {
    title: 'UpdateTimeToLiveInput',
    description: 'Represents the input of an <code>UpdateTimeToLive</code> operation.',
  },
)

export const ExpressionAttributeNameVariableSchema = t.String()

export const ExpressionAttributeValueVariableSchema = t.String()
