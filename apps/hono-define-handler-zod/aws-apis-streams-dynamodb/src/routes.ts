import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const StreamArnSchema = z.string().min(37).max(1024)

export type StreamArn = z.infer<typeof StreamArnSchema>

export const StringSchema = z.string()

export type String = z.infer<typeof StringSchema>

export const StreamStatusSchema = z.enum(['ENABLING', 'ENABLED', 'DISABLING', 'DISABLED'])

export type StreamStatus = z.infer<typeof StreamStatusSchema>

export const StreamViewTypeSchema = z.enum([
  'NEW_IMAGE',
  'OLD_IMAGE',
  'NEW_AND_OLD_IMAGES',
  'KEYS_ONLY',
])

export type StreamViewType = z.infer<typeof StreamViewTypeSchema>

export const DateSchema = z.iso.datetime({ offset: true })

export type Date = z.infer<typeof DateSchema>

export const TableNameSchema = z
  .string()
  .regex(/[a-zA-Z0-9_.-]+/)
  .min(3)
  .max(255)

export type TableName = z.infer<typeof TableNameSchema>

export const KeySchemaAttributeNameSchema = z.string().min(1).max(255)

export type KeySchemaAttributeName = z.infer<typeof KeySchemaAttributeNameSchema>

export const KeyTypeSchema = z.enum(['HASH', 'RANGE'])

export type KeyType = z.infer<typeof KeyTypeSchema>

export const KeySchemaElementSchema = z
  .object({
    AttributeName: z.intersection(
      KeySchemaAttributeNameSchema,
      z.any().meta({ description: 'The name of a key attribute.' }),
    ),
    KeyType: z.intersection(
      KeyTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The role that this key attribute will assume:</p> <ul> <li> <p> <code>HASH</code> - partition key</p> </li> <li> <p> <code>RANGE</code> - sort key</p> </li> </ul> <note> <p>The partition key of an item is also known as its <i>hash attribute</i>. The term "hash attribute" derives from DynamoDB\'s usage of an internal hash function to evenly distribute data items across partitions, based on their partition key values.</p> <p>The sort key of an item is also known as its <i>range attribute</i>. The term "range attribute" derives from the way DynamoDB stores items with the same partition key physically close together, in sorted order by the sort key value.</p> </note>',
        }),
    ),
  })
  .meta({
    description:
      '<p>Represents <i>a single element</i> of a key schema. A key schema specifies the attributes that make up the primary key of a table, or the key attributes of an index.</p> <p>A <code>KeySchemaElement</code> represents exactly one attribute of the primary key. For example, a simple primary key would be represented by one <code>KeySchemaElement</code> (for the partition key). A composite primary key would require one <code>KeySchemaElement</code> for the partition key, and another <code>KeySchemaElement</code> for the sort key.</p> <p>A <code>KeySchemaElement</code> must be a scalar, top-level attribute (not a nested attribute). The data type must be one of String, Number, or Binary. The attribute cannot be nested within a List or a Map.</p>',
  })

export type KeySchemaElement = z.infer<typeof KeySchemaElementSchema>

export const KeySchemaSchema = z.array(KeySchemaElementSchema).min(1).max(2)

export type KeySchema = z.infer<typeof KeySchemaSchema>

export const ShardIdSchema = z.string().min(28).max(65)

export type ShardId = z.infer<typeof ShardIdSchema>

export const SequenceNumberSchema = z.string().min(21).max(40)

export type SequenceNumber = z.infer<typeof SequenceNumberSchema>

export const SequenceNumberRangeSchema = z
  .object({
    StartingSequenceNumber: z
      .intersection(
        SequenceNumberSchema,
        z
          .any()
          .meta({
            description:
              'The first sequence number for the stream records contained within a shard. String contains numeric characters only.',
          }),
      )
      .exactOptional(),
    EndingSequenceNumber: z
      .intersection(
        SequenceNumberSchema,
        z
          .any()
          .meta({
            description:
              'The last sequence number for the stream records contained within a shard. String contains numeric characters only.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The beginning and ending sequence numbers for the stream records contained within a shard.',
  })

export type SequenceNumberRange = z.infer<typeof SequenceNumberRangeSchema>

export const ShardSchema = z
  .object({
    ShardId: z
      .intersection(
        ShardIdSchema,
        z.any().meta({ description: 'The system-generated identifier for this shard.' }),
      )
      .exactOptional(),
    SequenceNumberRange: z
      .intersection(
        SequenceNumberRangeSchema,
        z.any().meta({ description: 'The range of possible sequence numbers for the shard.' }),
      )
      .exactOptional(),
    ParentShardId: z
      .intersection(
        ShardIdSchema,
        z.any().meta({ description: "The shard ID of the current shard's parent." }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A uniquely identified group of stream records within a stream.' })

export type Shard = z.infer<typeof ShardSchema>

export const ShardDescriptionListSchema = z.array(ShardSchema)

export type ShardDescriptionList = z.infer<typeof ShardDescriptionListSchema>

export const StreamDescriptionSchema = z
  .object({
    StreamArn: z
      .intersection(
        StreamArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) for the stream.' }),
      )
      .exactOptional(),
    StreamLabel: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>A timestamp, in ISO 8601 format, for this stream.</p> <p>Note that <code>LatestStreamLabel</code> is not a unique identifier for the stream, because it is possible that a stream from another table might have the same timestamp. However, the combination of the following three elements is guaranteed to be unique:</p> <ul> <li> <p>the AWS customer ID.</p> </li> <li> <p>the table name</p> </li> <li> <p>the <code>StreamLabel</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    StreamStatus: z
      .intersection(
        StreamStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>Indicates the current status of the stream:</p> <ul> <li> <p> <code>ENABLING</code> - Streams is currently being enabled on the DynamoDB table.</p> </li> <li> <p> <code>ENABLED</code> - the stream is enabled.</p> </li> <li> <p> <code>DISABLING</code> - Streams is currently being disabled on the DynamoDB table.</p> </li> <li> <p> <code>DISABLED</code> - the stream is disabled.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    StreamViewType: z
      .intersection(
        StreamViewTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>Indicates the format of the records within this stream:</p> <ul> <li> <p> <code>KEYS_ONLY</code> - only the key attributes of items that were modified in the DynamoDB table.</p> </li> <li> <p> <code>NEW_IMAGE</code> - entire items from the table, as they appeared after they were modified.</p> </li> <li> <p> <code>OLD_IMAGE</code> - entire items from the table, as they appeared before they were modified.</p> </li> <li> <p> <code>NEW_AND_OLD_IMAGES</code> - both the new and the old images of the items from the table.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    CreationRequestDateTime: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({
            description: 'The date and time when the request to create this stream was issued.',
          }),
      )
      .exactOptional(),
    TableName: z
      .intersection(
        TableNameSchema,
        z.any().meta({ description: 'The DynamoDB table with which the stream is associated.' }),
      )
      .exactOptional(),
    KeySchema: z
      .intersection(
        KeySchemaSchema,
        z.any().meta({ description: "The key attribute(s) of the stream's DynamoDB table." }),
      )
      .exactOptional(),
    Shards: z
      .intersection(
        ShardDescriptionListSchema,
        z.any().meta({ description: 'The shards that comprise the stream.' }),
      )
      .exactOptional(),
    LastEvaluatedShardId: z
      .intersection(
        ShardIdSchema,
        z
          .any()
          .meta({
            description:
              '<p>The shard ID of the item where the operation stopped, inclusive of the previous result set. Use this value to start a new operation, excluding this value in the new request.</p> <p>If <code>LastEvaluatedShardId</code> is empty, then the "last page" of results has been processed and there is currently no more data to be retrieved.</p> <p>If <code>LastEvaluatedShardId</code> is not empty, it does not necessarily mean that there is more data in the result set. The only way to know when you have reached the end of the result set is when <code>LastEvaluatedShardId</code> is empty.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents all of the data describing a particular stream.' })

export type StreamDescription = z.infer<typeof StreamDescriptionSchema>

export const DescribeStreamOutputSchema = z
  .object({
    StreamDescription: z
      .intersection(
        StreamDescriptionSchema,
        z
          .any()
          .meta({
            description:
              'A complete description of the stream, including its creation date and time, the DynamoDB table associated with the stream, the shard IDs within the stream, and the beginning and ending sequence numbers of stream records within the shards.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Represents the output of a <code>DescribeStream</code> operation.',
    examples: [
      {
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
    ],
  })

export type DescribeStreamOutput = z.infer<typeof DescribeStreamOutputSchema>

export const PositiveIntegerObjectSchema = z.int().min(1)

export type PositiveIntegerObject = z.infer<typeof PositiveIntegerObjectSchema>

export const DescribeStreamInputSchema = z
  .object({
    StreamArn: z.intersection(
      StreamArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) for the stream.' }),
    ),
    Limit: z
      .intersection(
        PositiveIntegerObjectSchema,
        z
          .any()
          .meta({
            description: 'The maximum number of shard objects to return. The upper limit is 100.',
          }),
      )
      .exactOptional(),
    ExclusiveStartShardId: z
      .intersection(
        ShardIdSchema,
        z
          .any()
          .meta({
            description:
              'The shard ID of the first item that this operation will evaluate. Use the value that was returned for <code>LastEvaluatedShardId</code> in the previous operation. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the input of a <code>DescribeStream</code> operation.' })

export type DescribeStreamInput = z.infer<typeof DescribeStreamInputSchema>

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const InternalServerErrorSchema = z.any()

export type InternalServerError = z.infer<typeof InternalServerErrorSchema>

export const OperationTypeSchema = z.enum(['INSERT', 'MODIFY', 'REMOVE'])

export type OperationType = z.infer<typeof OperationTypeSchema>

export const StringAttributeValueSchema = z.string()

export type StringAttributeValue = z.infer<typeof StringAttributeValueSchema>

export const NumberAttributeValueSchema = z.string()

export type NumberAttributeValue = z.infer<typeof NumberAttributeValueSchema>

export const BinaryAttributeValueSchema = z.string()

export type BinaryAttributeValue = z.infer<typeof BinaryAttributeValueSchema>

export const StringSetAttributeValueSchema = z.array(StringAttributeValueSchema)

export type StringSetAttributeValue = z.infer<typeof StringSetAttributeValueSchema>

export const NumberSetAttributeValueSchema = z.array(NumberAttributeValueSchema)

export type NumberSetAttributeValue = z.infer<typeof NumberSetAttributeValueSchema>

export const BinarySetAttributeValueSchema = z.array(BinaryAttributeValueSchema)

export type BinarySetAttributeValue = z.infer<typeof BinarySetAttributeValueSchema>

export const NullAttributeValueSchema = z.boolean()

export type NullAttributeValue = z.infer<typeof NullAttributeValueSchema>

export const BooleanAttributeValueSchema = z.boolean()

export type BooleanAttributeValue = z.infer<typeof BooleanAttributeValueSchema>

type AttributeValueType = {
  S?: z.infer<typeof StringAttributeValueSchema> & { [key: string]: unknown }
  N?: z.infer<typeof NumberAttributeValueSchema> & { [key: string]: unknown }
  B?: z.infer<typeof BinaryAttributeValueSchema> & { [key: string]: unknown }
  SS?: z.infer<typeof StringSetAttributeValueSchema> & { [key: string]: unknown }
  NS?: z.infer<typeof NumberSetAttributeValueSchema> & { [key: string]: unknown }
  BS?: z.infer<typeof BinarySetAttributeValueSchema> & { [key: string]: unknown }
  M?: z.infer<typeof MapAttributeValueSchema> & { [key: string]: unknown }
  L?: z.infer<typeof ListAttributeValueSchema> & { [key: string]: unknown }
  NULL?: z.infer<typeof NullAttributeValueSchema> & { [key: string]: unknown }
  BOOL?: z.infer<typeof BooleanAttributeValueSchema> & { [key: string]: unknown }
}

export const AttributeValueSchema: z.ZodType<AttributeValueType> = z
  .object({
    S: z
      .intersection(
        StringAttributeValueSchema,
        z
          .any()
          .meta({
            description:
              '<p>An attribute of type String. For example:</p> <p> <code>"S": "Hello"</code> </p>',
          }),
      )
      .exactOptional(),
    N: z
      .intersection(
        NumberAttributeValueSchema,
        z
          .any()
          .meta({
            description:
              '<p>An attribute of type Number. For example:</p> <p> <code>"N": "123.45"</code> </p> <p>Numbers are sent across the network to DynamoDB as strings, to maximize compatibility across languages and libraries. However, DynamoDB treats them as number type attributes for mathematical operations.</p>',
          }),
      )
      .exactOptional(),
    B: z
      .intersection(
        BinaryAttributeValueSchema,
        z
          .any()
          .meta({
            description:
              '<p>An attribute of type Binary. For example:</p> <p> <code>"B": "dGhpcyB0ZXh0IGlzIGJhc2U2NC1lbmNvZGVk"</code> </p>',
          }),
      )
      .exactOptional(),
    SS: z
      .intersection(
        StringSetAttributeValueSchema,
        z
          .any()
          .meta({
            description:
              '<p>An attribute of type String Set. For example:</p> <p> <code>"SS": ["Giraffe", "Hippo" ,"Zebra"]</code> </p>',
          }),
      )
      .exactOptional(),
    NS: z
      .intersection(
        NumberSetAttributeValueSchema,
        z
          .any()
          .meta({
            description:
              '<p>An attribute of type Number Set. For example:</p> <p> <code>"NS": ["42.2", "-19", "7.5", "3.14"]</code> </p> <p>Numbers are sent across the network to DynamoDB as strings, to maximize compatibility across languages and libraries. However, DynamoDB treats them as number type attributes for mathematical operations.</p>',
          }),
      )
      .exactOptional(),
    BS: z
      .intersection(
        BinarySetAttributeValueSchema,
        z
          .any()
          .meta({
            description:
              '<p>An attribute of type Binary Set. For example:</p> <p> <code>"BS": ["U3Vubnk=", "UmFpbnk=", "U25vd3k="]</code> </p>',
          }),
      )
      .exactOptional(),
    M: z
      .intersection(
        z.lazy(() => MapAttributeValueSchema),
        z
          .any()
          .meta({
            description:
              '<p>An attribute of type Map. For example:</p> <p> <code>"M": {"Name": {"S": "Joe"}, "Age": {"N": "35"}}</code> </p>',
          }),
      )
      .exactOptional(),
    L: z
      .intersection(
        z.lazy(() => ListAttributeValueSchema),
        z
          .any()
          .meta({
            description:
              '<p>An attribute of type List. For example:</p> <p> <code>"L": [ {"S": "Cookies"} , {"S": "Coffee"}, {"N": "3.14159"}]</code> </p>',
          }),
      )
      .exactOptional(),
    NULL: z
      .intersection(
        NullAttributeValueSchema,
        z
          .any()
          .meta({
            description:
              '<p>An attribute of type Null. For example:</p> <p> <code>"NULL": true</code> </p>',
          }),
      )
      .exactOptional(),
    BOOL: z
      .intersection(
        BooleanAttributeValueSchema,
        z
          .any()
          .meta({
            description:
              '<p>An attribute of type Boolean. For example:</p> <p> <code>"BOOL": true</code> </p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Represents the data for an attribute.</p> <p>Each attribute value is described as a name-value pair. The name is the data type, and the value is the data itself.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.NamingRulesDataTypes.html#HowItWorks.DataTypes">Data Types</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
  })

export type AttributeValue = z.infer<typeof AttributeValueSchema>

type MapAttributeValueType = { [key: string]: z.infer<typeof AttributeValueSchema> }

export const MapAttributeValueSchema: z.ZodType<MapAttributeValueType> = z.record(
  z.string(),
  z.lazy(() => AttributeValueSchema),
)

export type MapAttributeValue = z.infer<typeof MapAttributeValueSchema>

type ListAttributeValueType = z.infer<typeof AttributeValueSchema>[]

export const ListAttributeValueSchema: z.ZodType<ListAttributeValueType> = z.array(
  z.lazy(() => AttributeValueSchema),
)

export type ListAttributeValue = z.infer<typeof ListAttributeValueSchema>

export const AttributeMapSchema = z.record(z.string(), AttributeValueSchema)

export type AttributeMap = z.infer<typeof AttributeMapSchema>

export const PositiveLongObjectSchema = z.int().min(1)

export type PositiveLongObject = z.infer<typeof PositiveLongObjectSchema>

export const StreamRecordSchema = z
  .object({
    ApproximateCreationDateTime: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({
            description:
              'The approximate date and time when the stream record was created, in <a href="http://www.epochconverter.com/">UNIX epoch time</a> format.',
          }),
      )
      .exactOptional(),
    Keys: z
      .intersection(
        AttributeMapSchema,
        z
          .any()
          .meta({
            description: 'The primary key attribute(s) for the DynamoDB item that was modified.',
          }),
      )
      .exactOptional(),
    NewImage: z
      .intersection(
        AttributeMapSchema,
        z
          .any()
          .meta({
            description: 'The item in the DynamoDB table as it appeared after it was modified.',
          }),
      )
      .exactOptional(),
    OldImage: z
      .intersection(
        AttributeMapSchema,
        z
          .any()
          .meta({
            description: 'The item in the DynamoDB table as it appeared before it was modified.',
          }),
      )
      .exactOptional(),
    SequenceNumber: z
      .intersection(
        SequenceNumberSchema,
        z.any().meta({ description: 'The sequence number of the stream record.' }),
      )
      .exactOptional(),
    SizeBytes: z
      .intersection(
        PositiveLongObjectSchema,
        z.any().meta({ description: 'The size of the stream record, in bytes.' }),
      )
      .exactOptional(),
    StreamViewType: z
      .intersection(
        StreamViewTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The type of data from the modified DynamoDB item that was captured in this stream record:</p> <ul> <li> <p> <code>KEYS_ONLY</code> - only the key attributes of the modified item.</p> </li> <li> <p> <code>NEW_IMAGE</code> - the entire item, as it appeared after it was modified.</p> </li> <li> <p> <code>OLD_IMAGE</code> - the entire item, as it appeared before it was modified.</p> </li> <li> <p> <code>NEW_AND_OLD_IMAGES</code> - both the new and the old item images of the item.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A description of a single data modification that was performed on an item in a DynamoDB table.',
  })

export type StreamRecord = z.infer<typeof StreamRecordSchema>

export const IdentitySchema = z
  .object({
    PrincipalId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A unique identifier for the entity that made the call. For Time To Live, the principalId is "dynamodb.amazonaws.com".',
          }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The type of the identity. For Time To Live, the type is "Service".',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains details about the type of identity that made the request.' })

export type Identity = z.infer<typeof IdentitySchema>

export const RecordSchema = z
  .object({
    eventID: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A globally unique identifier for the event that was recorded in this stream record.',
          }),
      )
      .exactOptional(),
    eventName: z
      .intersection(
        OperationTypeSchema,
        z
          .any()
          .meta({
            description:
              "<p>The type of data modification that was performed on the DynamoDB table:</p> <ul> <li> <p> <code>INSERT</code> - a new item was added to the table.</p> </li> <li> <p> <code>MODIFY</code> - one or more of an existing item's attributes were modified.</p> </li> <li> <p> <code>REMOVE</code> - the item was deleted from the table</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    eventVersion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The version number of the stream record format. This number is updated whenever the structure of <code>Record</code> is modified.</p> <p>Client applications must not assume that <code>eventVersion</code> will remain at a particular value, as this number is subject to change at any time. In general, <code>eventVersion</code> will only increase as the low-level DynamoDB Streams API evolves.</p>',
          }),
      )
      .exactOptional(),
    eventSource: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The AWS service from which the stream record originated. For DynamoDB Streams, this is <code>aws:dynamodb</code>.',
          }),
      )
      .exactOptional(),
    awsRegion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The region in which the <code>GetRecords</code> request was received.',
          }),
      )
      .exactOptional(),
    dynamodb: z
      .intersection(
        StreamRecordSchema,
        z
          .any()
          .meta({
            description:
              'The main body of the stream record, containing all of the DynamoDB-specific fields.',
          }),
      )
      .exactOptional(),
    userIdentity: z
      .intersection(
        IdentitySchema,
        z
          .any()
          .meta({
            description:
              '<p>Items that are deleted by the Time to Live process after expiration have the following fields: </p> <ul> <li> <p>Records[].userIdentity.type</p> <p>"Service"</p> </li> <li> <p>Records[].userIdentity.principalId</p> <p>"dynamodb.amazonaws.com"</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A description of a unique event within a stream.' })

export type Record = z.infer<typeof RecordSchema>

export const RecordListSchema = z.array(RecordSchema)

export type RecordList = z.infer<typeof RecordListSchema>

export const ShardIteratorSchema = z.string().min(1).max(2048)

export type ShardIterator = z.infer<typeof ShardIteratorSchema>

export const GetRecordsOutputSchema = z
  .object({
    Records: z
      .intersection(
        RecordListSchema,
        z
          .any()
          .meta({
            description:
              'The stream records from the shard, which were retrieved using the shard iterator.',
          }),
      )
      .exactOptional(),
    NextShardIterator: z
      .intersection(
        ShardIteratorSchema,
        z
          .any()
          .meta({
            description:
              'The next position in the shard from which to start sequentially reading stream records. If set to <code>null</code>, the shard has been closed and the requested iterator will not return any more data.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Represents the output of a <code>GetRecords</code> operation.',
    examples: [
      {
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
    ],
  })

export type GetRecordsOutput = z.infer<typeof GetRecordsOutputSchema>

export const GetRecordsInputSchema = z
  .object({
    ShardIterator: z.intersection(
      ShardIteratorSchema,
      z
        .any()
        .meta({
          description:
            'A shard iterator that was retrieved from a previous GetShardIterator operation. This iterator can be used to access the stream records in this shard.',
        }),
    ),
    Limit: z
      .intersection(
        PositiveIntegerObjectSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of records to return from the shard. The upper limit is 1000.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the input of a <code>GetRecords</code> operation.' })

export type GetRecordsInput = z.infer<typeof GetRecordsInputSchema>

export const LimitExceededExceptionSchema = z.any()

export type LimitExceededException = z.infer<typeof LimitExceededExceptionSchema>

export const ExpiredIteratorExceptionSchema = z.any()

export type ExpiredIteratorException = z.infer<typeof ExpiredIteratorExceptionSchema>

export const TrimmedDataAccessExceptionSchema = z.any()

export type TrimmedDataAccessException = z.infer<typeof TrimmedDataAccessExceptionSchema>

export const GetShardIteratorOutputSchema = z
  .object({
    ShardIterator: z
      .intersection(
        ShardIteratorSchema,
        z
          .any()
          .meta({
            description:
              'The position in the shard from which to start reading stream records sequentially. A shard iterator specifies this position using the sequence number of a stream record in a shard.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Represents the output of a <code>GetShardIterator</code> operation.',
    examples: [
      {
        ShardIterator:
          'arn:aws:dynamodb:us-west-2:111122223333:table/Forum/stream/2015-05-20T20:51:10.252|1|AAAAAAAAAAEvJp6D+zaQ...  <remaining characters omitted> ...',
      },
    ],
  })

export type GetShardIteratorOutput = z.infer<typeof GetShardIteratorOutputSchema>

export const ShardIteratorTypeSchema = z.enum([
  'TRIM_HORIZON',
  'LATEST',
  'AT_SEQUENCE_NUMBER',
  'AFTER_SEQUENCE_NUMBER',
])

export type ShardIteratorType = z.infer<typeof ShardIteratorTypeSchema>

export const GetShardIteratorInputSchema = z
  .object({
    StreamArn: z.intersection(
      StreamArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) for the stream.' }),
    ),
    ShardId: z.intersection(
      ShardIdSchema,
      z
        .any()
        .meta({
          description:
            'The identifier of the shard. The iterator will be returned for this shard ID.',
        }),
    ),
    ShardIteratorType: z.intersection(
      ShardIteratorTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>Determines how the shard iterator is used to start reading stream records from the shard:</p> <ul> <li> <p> <code>AT_SEQUENCE_NUMBER</code> - Start reading exactly from the position denoted by a specific sequence number.</p> </li> <li> <p> <code>AFTER_SEQUENCE_NUMBER</code> - Start reading right after the position denoted by a specific sequence number.</p> </li> <li> <p> <code>TRIM_HORIZON</code> - Start reading at the last (untrimmed) stream record, which is the oldest record in the shard. In DynamoDB Streams, there is a 24 hour limit on data retention. Stream records whose age exceeds this limit are subject to removal (trimming) from the stream.</p> </li> <li> <p> <code>LATEST</code> - Start reading just after the most recent stream record in the shard, so that you always read the most recent data in the shard.</p> </li> </ul>',
        }),
    ),
    SequenceNumber: z
      .intersection(
        SequenceNumberSchema,
        z
          .any()
          .meta({
            description:
              'The sequence number of a stream record in the shard from which to start reading.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the input of a <code>GetShardIterator</code> operation.' })

export type GetShardIteratorInput = z.infer<typeof GetShardIteratorInputSchema>

export const StreamSchema = z
  .object({
    StreamArn: z
      .intersection(
        StreamArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) for the stream.' }),
      )
      .exactOptional(),
    TableName: z
      .intersection(
        TableNameSchema,
        z.any().meta({ description: 'The DynamoDB table with which the stream is associated.' }),
      )
      .exactOptional(),
    StreamLabel: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>A timestamp, in ISO 8601 format, for this stream.</p> <p>Note that <code>LatestStreamLabel</code> is not a unique identifier for the stream, because it is possible that a stream from another table might have the same timestamp. However, the combination of the following three elements is guaranteed to be unique:</p> <ul> <li> <p>the AWS customer ID.</p> </li> <li> <p>the table name</p> </li> <li> <p>the <code>StreamLabel</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents all of the data describing a particular stream.' })

export type Stream = z.infer<typeof StreamSchema>

export const StreamListSchema = z.array(StreamSchema)

export type StreamList = z.infer<typeof StreamListSchema>

export const ListStreamsOutputSchema = z
  .object({
    Streams: z
      .intersection(
        StreamListSchema,
        z
          .any()
          .meta({
            description:
              'A list of stream descriptors associated with the current account and endpoint.',
          }),
      )
      .exactOptional(),
    LastEvaluatedStreamArn: z
      .intersection(
        StreamArnSchema,
        z
          .any()
          .meta({
            description:
              '<p>The stream ARN of the item where the operation stopped, inclusive of the previous result set. Use this value to start a new operation, excluding this value in the new request.</p> <p>If <code>LastEvaluatedStreamArn</code> is empty, then the "last page" of results has been processed and there is no more data to be retrieved.</p> <p>If <code>LastEvaluatedStreamArn</code> is not empty, it does not necessarily mean that there is more data in the result set. The only way to know when you have reached the end of the result set is when <code>LastEvaluatedStreamArn</code> is empty.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Represents the output of a <code>ListStreams</code> operation.',
    examples: [
      {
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
    ],
  })

export type ListStreamsOutput = z.infer<typeof ListStreamsOutputSchema>

export const ListStreamsInputSchema = z
  .object({
    TableName: z
      .intersection(
        TableNameSchema,
        z
          .any()
          .meta({
            description:
              'If this parameter is provided, then only the streams associated with this table name are returned.',
          }),
      )
      .exactOptional(),
    Limit: z
      .intersection(
        PositiveIntegerObjectSchema,
        z
          .any()
          .meta({
            description: 'The maximum number of streams to return. The upper limit is 100.',
          }),
      )
      .exactOptional(),
    ExclusiveStartStreamArn: z
      .intersection(
        StreamArnSchema,
        z
          .any()
          .meta({
            description:
              'The ARN (Amazon Resource Name) of the first item that this operation will evaluate. Use the value that was returned for <code>LastEvaluatedStreamArn</code> in the previous operation. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the input of a <code>ListStreams</code> operation.' })

export type ListStreamsInput = z.infer<typeof ListStreamsInputSchema>

export const AttributeNameSchema = z.string().max(65535)

export type AttributeName = z.infer<typeof AttributeNameSchema>

export const XAmzContentSha256ParamsSchema = z.string()
export const XAmzDateParamsSchema = z.string()
export const XAmzAlgorithmParamsSchema = z.string()
export const XAmzCredentialParamsSchema = z.string()
export const XAmzSecurityTokenParamsSchema = z.string()
export const XAmzSignatureParamsSchema = z.string()
export const XAmzSignedHeadersParamsSchema = z.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postXAmzTargetDynamoDBStreams20120810DescribeStreamHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DynamoDBStreams_20120810.DescribeStream'),
  }),
  json: DescribeStreamInputSchema,
  response: DescribeStreamOutputSchema,
})

export const postXAmzTargetDynamoDBStreams20120810GetRecordsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DynamoDBStreams_20120810.GetRecords'),
  }),
  json: GetRecordsInputSchema,
  response: GetRecordsOutputSchema,
})

export const postXAmzTargetDynamoDBStreams20120810GetShardIteratorHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DynamoDBStreams_20120810.GetShardIterator'),
  }),
  json: GetShardIteratorInputSchema,
  response: GetShardIteratorOutputSchema,
})

export const postXAmzTargetDynamoDBStreams20120810ListStreamsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DynamoDBStreams_20120810.ListStreams'),
  }),
  json: ListStreamsInputSchema,
  response: ListStreamsOutputSchema,
})
