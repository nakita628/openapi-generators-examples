import { t } from 'elysia'

export const StreamArnSchema = t.String({ minLength: 37, maxLength: 1024 })

export const StringSchema = t.String()

export const StreamStatusSchema = t.UnionEnum(['ENABLING', 'ENABLED', 'DISABLING', 'DISABLED'], {
  default: undefined,
})

export const StreamViewTypeSchema = t.UnionEnum(
  ['NEW_IMAGE', 'OLD_IMAGE', 'NEW_AND_OLD_IMAGES', 'KEYS_ONLY'],
  { default: undefined },
)

export const DateSchema = t.Date()

export const TableNameSchema = t.String({
  pattern: '[a-zA-Z0-9_.-]+',
  minLength: 3,
  maxLength: 255,
})

export const KeySchemaAttributeNameSchema = t.String({ minLength: 1, maxLength: 255 })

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

export const ShardIdSchema = t.String({ minLength: 28, maxLength: 65 })

export const SequenceNumberSchema = t.String({ minLength: 21, maxLength: 40 })

export const SequenceNumberRangeSchema = t.Object(
  {
    StartingSequenceNumber: t.Optional(t.Intersect([SequenceNumberSchema, t.Unknown()])),
    EndingSequenceNumber: t.Optional(t.Intersect([SequenceNumberSchema, t.Unknown()])),
  },
  {
    description:
      'The beginning and ending sequence numbers for the stream records contained within a shard.',
  },
)

export const ShardSchema = t.Object(
  {
    ShardId: t.Optional(t.Intersect([ShardIdSchema, t.Unknown()])),
    SequenceNumberRange: t.Optional(t.Intersect([SequenceNumberRangeSchema, t.Unknown()])),
    ParentShardId: t.Optional(t.Intersect([ShardIdSchema, t.Unknown()])),
  },
  { description: 'A uniquely identified group of stream records within a stream.' },
)

export const ShardDescriptionListSchema = t.Array(ShardSchema)

export const StreamDescriptionSchema = t.Object(
  {
    StreamArn: t.Optional(t.Intersect([StreamArnSchema, t.Unknown()])),
    StreamLabel: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    StreamStatus: t.Optional(t.Intersect([StreamStatusSchema, t.Unknown()])),
    StreamViewType: t.Optional(t.Intersect([StreamViewTypeSchema, t.Unknown()])),
    CreationRequestDateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    TableName: t.Optional(t.Intersect([TableNameSchema, t.Unknown()])),
    KeySchema: t.Optional(t.Intersect([KeySchemaSchema, t.Unknown()])),
    Shards: t.Optional(t.Intersect([ShardDescriptionListSchema, t.Unknown()])),
    LastEvaluatedShardId: t.Optional(t.Intersect([ShardIdSchema, t.Unknown()])),
  },
  { description: 'Represents all of the data describing a particular stream.' },
)

export const DescribeStreamOutputSchema = t.Object(
  { StreamDescription: t.Optional(t.Intersect([StreamDescriptionSchema, t.Unknown()])) },
  {
    example: {
      StreamDescription: {
        CreationRequestDateTime: 'Wed May 20 13:51:10 PDT 2015',
        KeySchema: [
          { AttributeName: 'ForumName', KeyType: 'HASH' },
          { AttributeName: 'Subject', KeyType: 'RANGE' },
        ],
        Shards: [
          {
            SequenceNumberRange: {
              EndingSequenceNumber: '20500000000000000910398',
              StartingSequenceNumber: '20500000000000000910398',
            },
            ShardId: 'shardId-00000001414562045508-2bac9cd2',
          },
          {
            ParentShardId: 'shardId-00000001414562045508-2bac9cd2',
            SequenceNumberRange: {
              EndingSequenceNumber: '820400000000000001192334',
              StartingSequenceNumber: '820400000000000001192334',
            },
            ShardId: 'shardId-00000001414576573621-f55eea83',
          },
          {
            ParentShardId: 'shardId-00000001414576573621-f55eea83',
            SequenceNumberRange: {
              EndingSequenceNumber: '1683700000000000001135967',
              StartingSequenceNumber: '1683700000000000001135967',
            },
            ShardId: 'shardId-00000001414592258131-674fd923',
          },
          {
            ParentShardId: 'shardId-00000001414592258131-674fd923',
            SequenceNumberRange: { StartingSequenceNumber: '2574600000000000000935255' },
            ShardId: 'shardId-00000001414608446368-3a1afbaf',
          },
        ],
        StreamArn:
          'arn:aws:dynamodb:us-west-2:111122223333:table/Forum/stream/2015-05-20T20:51:10.252',
        StreamLabel: '2015-05-20T20:51:10.252',
        StreamStatus: 'ENABLED',
        StreamViewType: 'NEW_AND_OLD_IMAGES',
        TableName: 'Forum',
      },
    },
    description: 'Represents the output of a <code>DescribeStream</code> operation.',
  },
)

export const PositiveIntegerObjectSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const DescribeStreamInputSchema = t.Object(
  {
    StreamArn: t.Intersect([StreamArnSchema, t.Unknown()]),
    Limit: t.Optional(t.Intersect([PositiveIntegerObjectSchema, t.Unknown()])),
    ExclusiveStartShardId: t.Optional(t.Intersect([ShardIdSchema, t.Unknown()])),
  },
  {
    title: 'DescribeStreamInput',
    description: 'Represents the input of a <code>DescribeStream</code> operation.',
  },
)

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const InternalServerErrorSchema = t.Unknown()

export const OperationTypeSchema = t.UnionEnum(['INSERT', 'MODIFY', 'REMOVE'], {
  default: undefined,
})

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

export const PositiveLongObjectSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const StreamRecordSchema = t.Object(
  {
    ApproximateCreationDateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    Keys: t.Optional(t.Intersect([AttributeMapSchema, t.Unknown()])),
    NewImage: t.Optional(t.Intersect([AttributeMapSchema, t.Unknown()])),
    OldImage: t.Optional(t.Intersect([AttributeMapSchema, t.Unknown()])),
    SequenceNumber: t.Optional(t.Intersect([SequenceNumberSchema, t.Unknown()])),
    SizeBytes: t.Optional(t.Intersect([PositiveLongObjectSchema, t.Unknown()])),
    StreamViewType: t.Optional(t.Intersect([StreamViewTypeSchema, t.Unknown()])),
  },
  {
    description:
      'A description of a single data modification that was performed on an item in a DynamoDB table.',
  },
)

export const IdentitySchema = t.Object(
  {
    PrincipalId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Contains details about the type of identity that made the request.' },
)

export const RecordSchema = t.Object(
  {
    eventID: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    eventName: t.Optional(t.Intersect([OperationTypeSchema, t.Unknown()])),
    eventVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    eventSource: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    awsRegion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    dynamodb: t.Optional(t.Intersect([StreamRecordSchema, t.Unknown()])),
    userIdentity: t.Optional(t.Intersect([IdentitySchema, t.Unknown()])),
  },
  { description: 'A description of a unique event within a stream.' },
)

export const RecordListSchema = t.Array(RecordSchema)

export const ShardIteratorSchema = t.String({ minLength: 1, maxLength: 2048 })

export const GetRecordsOutputSchema = t.Object(
  {
    Records: t.Optional(t.Intersect([RecordListSchema, t.Unknown()])),
    NextShardIterator: t.Optional(t.Intersect([ShardIteratorSchema, t.Unknown()])),
  },
  {
    example: {
      NextShardIterator:
        'arn:aws:dynamodb:us-west-2:111122223333:table/Forum/stream/2015-05-20T20:51:10.252|1|AAAAAAAAAAGQBYshYDEe ... <remaining characters omitted> ...',
      Records: [
        {
          awsRegion: 'us-west-2',
          dynamodb: {
            ApproximateCreationDateTime: '1.46480646E9',
            Keys: { ForumName: { S: 'DynamoDB' }, Subject: { S: 'DynamoDB Thread 3' } },
            SequenceNumber: '300000000000000499659',
            SizeBytes: 41,
            StreamViewType: 'KEYS_ONLY',
          },
          eventID: 'e2fd9c34eff2d779b297b26f5fef4206',
          eventName: 'INSERT',
          eventSource: 'aws:dynamodb',
          eventVersion: '1.0',
        },
        {
          awsRegion: 'us-west-2',
          dynamodb: {
            ApproximateCreationDateTime: '1.46480527E9',
            Keys: { ForumName: { S: 'DynamoDB' }, Subject: { S: 'DynamoDB Thread 1' } },
            SequenceNumber: '400000000000000499660',
            SizeBytes: 41,
            StreamViewType: 'KEYS_ONLY',
          },
          eventID: '4b25bd0da9a181a155114127e4837252',
          eventName: 'MODIFY',
          eventSource: 'aws:dynamodb',
          eventVersion: '1.0',
        },
        {
          awsRegion: 'us-west-2',
          dynamodb: {
            ApproximateCreationDateTime: '1.46480646E9',
            Keys: { ForumName: { S: 'DynamoDB' }, Subject: { S: 'DynamoDB Thread 2' } },
            SequenceNumber: '500000000000000499661',
            SizeBytes: 41,
            StreamViewType: 'KEYS_ONLY',
          },
          eventID: '740280c73a3df7842edab3548a1b08ad',
          eventName: 'REMOVE',
          eventSource: 'aws:dynamodb',
          eventVersion: '1.0',
        },
      ],
    },
    description: 'Represents the output of a <code>GetRecords</code> operation.',
  },
)

export const GetRecordsInputSchema = t.Object(
  {
    ShardIterator: t.Intersect([ShardIteratorSchema, t.Unknown()]),
    Limit: t.Optional(t.Intersect([PositiveIntegerObjectSchema, t.Unknown()])),
  },
  {
    title: 'GetRecordsInput',
    description: 'Represents the input of a <code>GetRecords</code> operation.',
  },
)

export const LimitExceededExceptionSchema = t.Unknown()

export const ExpiredIteratorExceptionSchema = t.Unknown()

export const TrimmedDataAccessExceptionSchema = t.Unknown()

export const GetShardIteratorOutputSchema = t.Object(
  { ShardIterator: t.Optional(t.Intersect([ShardIteratorSchema, t.Unknown()])) },
  {
    example: {
      ShardIterator:
        'arn:aws:dynamodb:us-west-2:111122223333:table/Forum/stream/2015-05-20T20:51:10.252|1|AAAAAAAAAAEvJp6D+zaQ...  <remaining characters omitted> ...',
    },
    description: 'Represents the output of a <code>GetShardIterator</code> operation.',
  },
)

export const ShardIteratorTypeSchema = t.UnionEnum(
  ['TRIM_HORIZON', 'LATEST', 'AT_SEQUENCE_NUMBER', 'AFTER_SEQUENCE_NUMBER'],
  { default: undefined },
)

export const GetShardIteratorInputSchema = t.Object(
  {
    StreamArn: t.Intersect([StreamArnSchema, t.Unknown()]),
    ShardId: t.Intersect([ShardIdSchema, t.Unknown()]),
    ShardIteratorType: t.Intersect([ShardIteratorTypeSchema, t.Unknown()]),
    SequenceNumber: t.Optional(t.Intersect([SequenceNumberSchema, t.Unknown()])),
  },
  {
    title: 'GetShardIteratorInput',
    description: 'Represents the input of a <code>GetShardIterator</code> operation.',
  },
)

export const StreamSchema = t.Object(
  {
    StreamArn: t.Optional(t.Intersect([StreamArnSchema, t.Unknown()])),
    TableName: t.Optional(t.Intersect([TableNameSchema, t.Unknown()])),
    StreamLabel: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Represents all of the data describing a particular stream.' },
)

export const StreamListSchema = t.Array(StreamSchema)

export const ListStreamsOutputSchema = t.Object(
  {
    Streams: t.Optional(t.Intersect([StreamListSchema, t.Unknown()])),
    LastEvaluatedStreamArn: t.Optional(t.Intersect([StreamArnSchema, t.Unknown()])),
  },
  {
    example: {
      Streams: [
        {
          StreamArn:
            'arn:aws:dynamodb:us-wesst-2:111122223333:table/Forum/stream/2015-05-20T20:51:10.252',
          StreamLabel: '2015-05-20T20:51:10.252',
          TableName: 'Forum',
        },
        {
          StreamArn:
            'arn:aws:dynamodb:us-west-2:111122223333:table/Forum/stream/2015-05-20T20:50:02.714',
          StreamLabel: '2015-05-20T20:50:02.714',
          TableName: 'Forum',
        },
        {
          StreamArn:
            'arn:aws:dynamodb:us-west-2:111122223333:table/Forum/stream/2015-05-19T23:03:50.641',
          StreamLabel: '2015-05-19T23:03:50.641',
          TableName: 'Forum',
        },
      ],
    },
    description: 'Represents the output of a <code>ListStreams</code> operation.',
  },
)

export const ListStreamsInputSchema = t.Object(
  {
    TableName: t.Optional(t.Intersect([TableNameSchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([PositiveIntegerObjectSchema, t.Unknown()])),
    ExclusiveStartStreamArn: t.Optional(t.Intersect([StreamArnSchema, t.Unknown()])),
  },
  {
    title: 'ListStreamsInput',
    description: 'Represents the input of a <code>ListStreams</code> operation.',
  },
)

export const AttributeNameSchema = t.String({ maxLength: 65535 })
