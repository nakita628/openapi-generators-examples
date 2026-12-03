import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const StreamArnSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(37), v.maxCodePoints(1024)),
  v.metadata({ ref: 'StreamArn' }),
)

export type StreamArn = v.InferOutput<typeof StreamArnSchema>

export const StringSchema = v.pipe(v.string(), v.metadata({ ref: 'String' }))

export type String = v.InferOutput<typeof StringSchema>

export const StreamStatusSchema = v.pipe(
  v.picklist(['ENABLING', 'ENABLED', 'DISABLING', 'DISABLED']),
  v.metadata({ ref: 'StreamStatus' }),
)

export type StreamStatus = v.InferOutput<typeof StreamStatusSchema>

export const StreamViewTypeSchema = v.pipe(
  v.picklist(['NEW_IMAGE', 'OLD_IMAGE', 'NEW_AND_OLD_IMAGES', 'KEYS_ONLY']),
  v.metadata({ ref: 'StreamViewType' }),
)

export type StreamViewType = v.InferOutput<typeof StreamViewTypeSchema>

export const DateSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'Date' }),
)

export type Date = v.InferOutput<typeof DateSchema>

export const TableNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[a-zA-Z0-9_.-]+/), v.minCodePoints(3), v.maxCodePoints(255)),
  v.metadata({ ref: 'TableName' }),
)

export type TableName = v.InferOutput<typeof TableNameSchema>

export const KeySchemaAttributeNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
  v.metadata({ ref: 'KeySchemaAttributeName' }),
)

export type KeySchemaAttributeName = v.InferOutput<typeof KeySchemaAttributeNameSchema>

export const KeyTypeSchema = v.pipe(v.picklist(['HASH', 'RANGE']), v.metadata({ ref: 'KeyType' }))

export type KeyType = v.InferOutput<typeof KeyTypeSchema>

export const KeySchemaElementSchema = v.pipe(
  v.pipe(
    v.object({
      AttributeName: v.intersect([
        KeySchemaAttributeNameSchema,
        v.pipe(v.any(), v.description('The name of a key attribute.')),
      ]),
      KeyType: v.intersect([
        KeyTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The role that this key attribute will assume:</p> <ul> <li> <p> <code>HASH</code> - partition key</p> </li> <li> <p> <code>RANGE</code> - sort key</p> </li> </ul> <note> <p>The partition key of an item is also known as its <i>hash attribute</i>. The term "hash attribute" derives from DynamoDB\'s usage of an internal hash function to evenly distribute data items across partitions, based on their partition key values.</p> <p>The sort key of an item is also known as its <i>range attribute</i>. The term "range attribute" derives from the way DynamoDB stores items with the same partition key physically close together, in sorted order by the sort key value.</p> </note>',
          ),
        ),
      ]),
    }),
    v.description(
      '<p>Represents <i>a single element</i> of a key schema. A key schema specifies the attributes that make up the primary key of a table, or the key attributes of an index.</p> <p>A <code>KeySchemaElement</code> represents exactly one attribute of the primary key. For example, a simple primary key would be represented by one <code>KeySchemaElement</code> (for the partition key). A composite primary key would require one <code>KeySchemaElement</code> for the partition key, and another <code>KeySchemaElement</code> for the sort key.</p> <p>A <code>KeySchemaElement</code> must be a scalar, top-level attribute (not a nested attribute). The data type must be one of String, Number, or Binary. The attribute cannot be nested within a List or a Map.</p>',
    ),
  ),
  v.metadata({ ref: 'KeySchemaElement' }),
)

export type KeySchemaElement = v.InferOutput<typeof KeySchemaElementSchema>

export const KeySchemaSchema = v.pipe(
  v.pipe(v.array(KeySchemaElementSchema), v.minLength(1), v.maxLength(2)),
  v.metadata({ ref: 'KeySchema' }),
)

export type KeySchema = v.InferOutput<typeof KeySchemaSchema>

export const ShardIdSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(28), v.maxCodePoints(65)),
  v.metadata({ ref: 'ShardId' }),
)

export type ShardId = v.InferOutput<typeof ShardIdSchema>

export const SequenceNumberSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(21), v.maxCodePoints(40)),
  v.metadata({ ref: 'SequenceNumber' }),
)

export type SequenceNumber = v.InferOutput<typeof SequenceNumberSchema>

export const SequenceNumberRangeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        StartingSequenceNumber: v.intersect([
          SequenceNumberSchema,
          v.pipe(
            v.any(),
            v.description(
              'The first sequence number for the stream records contained within a shard. String contains numeric characters only.',
            ),
          ),
        ]),
        EndingSequenceNumber: v.intersect([
          SequenceNumberSchema,
          v.pipe(
            v.any(),
            v.description(
              'The last sequence number for the stream records contained within a shard. String contains numeric characters only.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'The beginning and ending sequence numbers for the stream records contained within a shard.',
    ),
  ),
  v.metadata({ ref: 'SequenceNumberRange' }),
)

export type SequenceNumberRange = v.InferOutput<typeof SequenceNumberRangeSchema>

export const ShardSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ShardId: v.intersect([
          ShardIdSchema,
          v.pipe(v.any(), v.description('The system-generated identifier for this shard.')),
        ]),
        SequenceNumberRange: v.intersect([
          SequenceNumberRangeSchema,
          v.pipe(v.any(), v.description('The range of possible sequence numbers for the shard.')),
        ]),
        ParentShardId: v.intersect([
          ShardIdSchema,
          v.pipe(v.any(), v.description("The shard ID of the current shard's parent.")),
        ]),
      }),
    ),
    v.description('A uniquely identified group of stream records within a stream.'),
  ),
  v.metadata({ ref: 'Shard' }),
)

export type Shard = v.InferOutput<typeof ShardSchema>

export const ShardDescriptionListSchema = v.pipe(
  v.array(ShardSchema),
  v.metadata({ ref: 'ShardDescriptionList' }),
)

export type ShardDescriptionList = v.InferOutput<typeof ShardDescriptionListSchema>

export const StreamDescriptionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        StreamArn: v.intersect([
          StreamArnSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) for the stream.')),
        ]),
        StreamLabel: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A timestamp, in ISO 8601 format, for this stream.</p> <p>Note that <code>LatestStreamLabel</code> is not a unique identifier for the stream, because it is possible that a stream from another table might have the same timestamp. However, the combination of the following three elements is guaranteed to be unique:</p> <ul> <li> <p>the AWS customer ID.</p> </li> <li> <p>the table name</p> </li> <li> <p>the <code>StreamLabel</code> </p> </li> </ul>',
            ),
          ),
        ]),
        StreamStatus: v.intersect([
          StreamStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Indicates the current status of the stream:</p> <ul> <li> <p> <code>ENABLING</code> - Streams is currently being enabled on the DynamoDB table.</p> </li> <li> <p> <code>ENABLED</code> - the stream is enabled.</p> </li> <li> <p> <code>DISABLING</code> - Streams is currently being disabled on the DynamoDB table.</p> </li> <li> <p> <code>DISABLED</code> - the stream is disabled.</p> </li> </ul>',
            ),
          ),
        ]),
        StreamViewType: v.intersect([
          StreamViewTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Indicates the format of the records within this stream:</p> <ul> <li> <p> <code>KEYS_ONLY</code> - only the key attributes of items that were modified in the DynamoDB table.</p> </li> <li> <p> <code>NEW_IMAGE</code> - entire items from the table, as they appeared after they were modified.</p> </li> <li> <p> <code>OLD_IMAGE</code> - entire items from the table, as they appeared before they were modified.</p> </li> <li> <p> <code>NEW_AND_OLD_IMAGES</code> - both the new and the old images of the items from the table.</p> </li> </ul>',
            ),
          ),
        ]),
        CreationRequestDateTime: v.intersect([
          DateSchema,
          v.pipe(
            v.any(),
            v.description('The date and time when the request to create this stream was issued.'),
          ),
        ]),
        TableName: v.intersect([
          TableNameSchema,
          v.pipe(v.any(), v.description('The DynamoDB table with which the stream is associated.')),
        ]),
        KeySchema: v.intersect([
          KeySchemaSchema,
          v.pipe(v.any(), v.description("The key attribute(s) of the stream's DynamoDB table.")),
        ]),
        Shards: v.intersect([
          ShardDescriptionListSchema,
          v.pipe(v.any(), v.description('The shards that comprise the stream.')),
        ]),
        LastEvaluatedShardId: v.intersect([
          ShardIdSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The shard ID of the item where the operation stopped, inclusive of the previous result set. Use this value to start a new operation, excluding this value in the new request.</p> <p>If <code>LastEvaluatedShardId</code> is empty, then the "last page" of results has been processed and there is currently no more data to be retrieved.</p> <p>If <code>LastEvaluatedShardId</code> is not empty, it does not necessarily mean that there is more data in the result set. The only way to know when you have reached the end of the result set is when <code>LastEvaluatedShardId</code> is empty.</p>',
            ),
          ),
        ]),
      }),
    ),
    v.description('Represents all of the data describing a particular stream.'),
  ),
  v.metadata({ ref: 'StreamDescription' }),
)

export type StreamDescription = v.InferOutput<typeof StreamDescriptionSchema>

export const DescribeStreamOutputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        StreamDescription: v.intersect([
          StreamDescriptionSchema,
          v.pipe(
            v.any(),
            v.description(
              'A complete description of the stream, including its creation date and time, the DynamoDB table associated with the stream, the shard IDs within the stream, and the beginning and ending sequence numbers of stream records within the shards.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Represents the output of a <code>DescribeStream</code> operation.'),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'DescribeStreamOutput' }),
)

export type DescribeStreamOutput = v.InferOutput<typeof DescribeStreamOutputSchema>

export const PositiveIntegerObjectSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1)),
  v.metadata({ ref: 'PositiveIntegerObject' }),
)

export type PositiveIntegerObject = v.InferOutput<typeof PositiveIntegerObjectSchema>

export const DescribeStreamInputSchema = v.pipe(
  v.pipe(
    v.object({
      StreamArn: v.intersect([
        StreamArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) for the stream.')),
      ]),
      Limit: v.optional(
        v.intersect([
          PositiveIntegerObjectSchema,
          v.pipe(
            v.any(),
            v.description('The maximum number of shard objects to return. The upper limit is 100.'),
          ),
        ]),
      ),
      ExclusiveStartShardId: v.optional(
        v.intersect([
          ShardIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The shard ID of the first item that this operation will evaluate. Use the value that was returned for <code>LastEvaluatedShardId</code> in the previous operation. ',
            ),
          ),
        ]),
      ),
    }),
    v.description('Represents the input of a <code>DescribeStream</code> operation.'),
  ),
  v.metadata({ ref: 'DescribeStreamInput' }),
)

export type DescribeStreamInput = v.InferOutput<typeof DescribeStreamInputSchema>

export const ResourceNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceNotFoundException' }),
)

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const InternalServerErrorSchema = v.pipe(v.any(), v.metadata({ ref: 'InternalServerError' }))

export type InternalServerError = v.InferOutput<typeof InternalServerErrorSchema>

export const OperationTypeSchema = v.pipe(
  v.picklist(['INSERT', 'MODIFY', 'REMOVE']),
  v.metadata({ ref: 'OperationType' }),
)

export type OperationType = v.InferOutput<typeof OperationTypeSchema>

export const StringAttributeValueSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'StringAttributeValue' }),
)

export type StringAttributeValue = v.InferOutput<typeof StringAttributeValueSchema>

export const NumberAttributeValueSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'NumberAttributeValue' }),
)

export type NumberAttributeValue = v.InferOutput<typeof NumberAttributeValueSchema>

export const BinaryAttributeValueSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'BinaryAttributeValue' }),
)

export type BinaryAttributeValue = v.InferOutput<typeof BinaryAttributeValueSchema>

export const StringSetAttributeValueSchema = v.pipe(
  v.array(StringAttributeValueSchema),
  v.metadata({ ref: 'StringSetAttributeValue' }),
)

export type StringSetAttributeValue = v.InferOutput<typeof StringSetAttributeValueSchema>

export const NumberSetAttributeValueSchema = v.pipe(
  v.array(NumberAttributeValueSchema),
  v.metadata({ ref: 'NumberSetAttributeValue' }),
)

export type NumberSetAttributeValue = v.InferOutput<typeof NumberSetAttributeValueSchema>

export const BinarySetAttributeValueSchema = v.pipe(
  v.array(BinaryAttributeValueSchema),
  v.metadata({ ref: 'BinarySetAttributeValue' }),
)

export type BinarySetAttributeValue = v.InferOutput<typeof BinarySetAttributeValueSchema>

export const NullAttributeValueSchema = v.pipe(
  v.boolean(),
  v.metadata({ ref: 'NullAttributeValue' }),
)

export type NullAttributeValue = v.InferOutput<typeof NullAttributeValueSchema>

export const BooleanAttributeValueSchema = v.pipe(
  v.boolean(),
  v.metadata({ ref: 'BooleanAttributeValue' }),
)

export type BooleanAttributeValue = v.InferOutput<typeof BooleanAttributeValueSchema>

type AttributeValueType = {
  S?: (v.InferOutput<typeof StringAttributeValueSchema> & { [key: string]: unknown }) | undefined
  N?: (v.InferOutput<typeof NumberAttributeValueSchema> & { [key: string]: unknown }) | undefined
  B?: (v.InferOutput<typeof BinaryAttributeValueSchema> & { [key: string]: unknown }) | undefined
  SS?:
    | (v.InferOutput<typeof StringSetAttributeValueSchema> & { [key: string]: unknown })
    | undefined
  NS?:
    | (v.InferOutput<typeof NumberSetAttributeValueSchema> & { [key: string]: unknown })
    | undefined
  BS?:
    | (v.InferOutput<typeof BinarySetAttributeValueSchema> & { [key: string]: unknown })
    | undefined
  M?: (v.InferOutput<typeof MapAttributeValueSchema> & { [key: string]: unknown }) | undefined
  L?: (v.InferOutput<typeof ListAttributeValueSchema> & { [key: string]: unknown }) | undefined
  NULL?: (v.InferOutput<typeof NullAttributeValueSchema> & { [key: string]: unknown }) | undefined
  BOOL?:
    | (v.InferOutput<typeof BooleanAttributeValueSchema> & { [key: string]: unknown })
    | undefined
}

export const AttributeValueSchema: v.GenericSchema<AttributeValueType> = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        S: v.intersect([
          StringAttributeValueSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>An attribute of type String. For example:</p> <p> <code>"S": "Hello"</code> </p>',
            ),
          ),
        ]),
        N: v.intersect([
          NumberAttributeValueSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>An attribute of type Number. For example:</p> <p> <code>"N": "123.45"</code> </p> <p>Numbers are sent across the network to DynamoDB as strings, to maximize compatibility across languages and libraries. However, DynamoDB treats them as number type attributes for mathematical operations.</p>',
            ),
          ),
        ]),
        B: v.intersect([
          BinaryAttributeValueSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>An attribute of type Binary. For example:</p> <p> <code>"B": "dGhpcyB0ZXh0IGlzIGJhc2U2NC1lbmNvZGVk"</code> </p>',
            ),
          ),
        ]),
        SS: v.intersect([
          StringSetAttributeValueSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>An attribute of type String Set. For example:</p> <p> <code>"SS": ["Giraffe", "Hippo" ,"Zebra"]</code> </p>',
            ),
          ),
        ]),
        NS: v.intersect([
          NumberSetAttributeValueSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>An attribute of type Number Set. For example:</p> <p> <code>"NS": ["42.2", "-19", "7.5", "3.14"]</code> </p> <p>Numbers are sent across the network to DynamoDB as strings, to maximize compatibility across languages and libraries. However, DynamoDB treats them as number type attributes for mathematical operations.</p>',
            ),
          ),
        ]),
        BS: v.intersect([
          BinarySetAttributeValueSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>An attribute of type Binary Set. For example:</p> <p> <code>"BS": ["U3Vubnk=", "UmFpbnk=", "U25vd3k="]</code> </p>',
            ),
          ),
        ]),
        M: v.intersect([
          v.lazy(() => MapAttributeValueSchema),
          v.pipe(
            v.any(),
            v.description(
              '<p>An attribute of type Map. For example:</p> <p> <code>"M": {"Name": {"S": "Joe"}, "Age": {"N": "35"}}</code> </p>',
            ),
          ),
        ]),
        L: v.intersect([
          v.lazy(() => ListAttributeValueSchema),
          v.pipe(
            v.any(),
            v.description(
              '<p>An attribute of type List. For example:</p> <p> <code>"L": [ {"S": "Cookies"} , {"S": "Coffee"}, {"N": "3.14159"}]</code> </p>',
            ),
          ),
        ]),
        NULL: v.intersect([
          NullAttributeValueSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>An attribute of type Null. For example:</p> <p> <code>"NULL": true</code> </p>',
            ),
          ),
        ]),
        BOOL: v.intersect([
          BooleanAttributeValueSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>An attribute of type Boolean. For example:</p> <p> <code>"BOOL": true</code> </p>',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>Represents the data for an attribute.</p> <p>Each attribute value is described as a name-value pair. The name is the data type, and the value is the data itself.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.NamingRulesDataTypes.html#HowItWorks.DataTypes">Data Types</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
    ),
  ),
  v.metadata({ ref: 'AttributeValue' }),
)

export type AttributeValue = v.InferOutput<typeof AttributeValueSchema>

type MapAttributeValueType = { [key: string]: v.InferOutput<typeof AttributeValueSchema> }

export const MapAttributeValueSchema: v.GenericSchema<MapAttributeValueType> = v.pipe(
  v.record(
    v.string(),
    v.lazy(() => AttributeValueSchema),
  ),
  v.metadata({ ref: 'MapAttributeValue' }),
)

export type MapAttributeValue = v.InferOutput<typeof MapAttributeValueSchema>

type ListAttributeValueType = v.InferOutput<typeof AttributeValueSchema>[]

export const ListAttributeValueSchema: v.GenericSchema<ListAttributeValueType> = v.pipe(
  v.array(v.lazy(() => AttributeValueSchema)),
  v.metadata({ ref: 'ListAttributeValue' }),
)

export type ListAttributeValue = v.InferOutput<typeof ListAttributeValueSchema>

export const AttributeMapSchema = v.pipe(
  v.record(v.string(), AttributeValueSchema),
  v.metadata({ ref: 'AttributeMap' }),
)

export type AttributeMap = v.InferOutput<typeof AttributeMapSchema>

export const PositiveLongObjectSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1)),
  v.metadata({ ref: 'PositiveLongObject' }),
)

export type PositiveLongObject = v.InferOutput<typeof PositiveLongObjectSchema>

export const StreamRecordSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ApproximateCreationDateTime: v.intersect([
          DateSchema,
          v.pipe(
            v.any(),
            v.description(
              'The approximate date and time when the stream record was created, in <a href="http://www.epochconverter.com/">UNIX epoch time</a> format.',
            ),
          ),
        ]),
        Keys: v.intersect([
          AttributeMapSchema,
          v.pipe(
            v.any(),
            v.description('The primary key attribute(s) for the DynamoDB item that was modified.'),
          ),
        ]),
        NewImage: v.intersect([
          AttributeMapSchema,
          v.pipe(
            v.any(),
            v.description('The item in the DynamoDB table as it appeared after it was modified.'),
          ),
        ]),
        OldImage: v.intersect([
          AttributeMapSchema,
          v.pipe(
            v.any(),
            v.description('The item in the DynamoDB table as it appeared before it was modified.'),
          ),
        ]),
        SequenceNumber: v.intersect([
          SequenceNumberSchema,
          v.pipe(v.any(), v.description('The sequence number of the stream record.')),
        ]),
        SizeBytes: v.intersect([
          PositiveLongObjectSchema,
          v.pipe(v.any(), v.description('The size of the stream record, in bytes.')),
        ]),
        StreamViewType: v.intersect([
          StreamViewTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The type of data from the modified DynamoDB item that was captured in this stream record:</p> <ul> <li> <p> <code>KEYS_ONLY</code> - only the key attributes of the modified item.</p> </li> <li> <p> <code>NEW_IMAGE</code> - the entire item, as it appeared after it was modified.</p> </li> <li> <p> <code>OLD_IMAGE</code> - the entire item, as it appeared before it was modified.</p> </li> <li> <p> <code>NEW_AND_OLD_IMAGES</code> - both the new and the old item images of the item.</p> </li> </ul>',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'A description of a single data modification that was performed on an item in a DynamoDB table.',
    ),
  ),
  v.metadata({ ref: 'StreamRecord' }),
)

export type StreamRecord = v.InferOutput<typeof StreamRecordSchema>

export const IdentitySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        PrincipalId: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'A unique identifier for the entity that made the call. For Time To Live, the principalId is "dynamodb.amazonaws.com".',
            ),
          ),
        ]),
        Type: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The type of the identity. For Time To Live, the type is "Service".'),
          ),
        ]),
      }),
    ),
    v.description('Contains details about the type of identity that made the request.'),
  ),
  v.metadata({ ref: 'Identity' }),
)

export type Identity = v.InferOutput<typeof IdentitySchema>

export const RecordSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        eventID: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'A globally unique identifier for the event that was recorded in this stream record.',
            ),
          ),
        ]),
        eventName: v.intersect([
          OperationTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The type of data modification that was performed on the DynamoDB table:</p> <ul> <li> <p> <code>INSERT</code> - a new item was added to the table.</p> </li> <li> <p> <code>MODIFY</code> - one or more of an existing item's attributes were modified.</p> </li> <li> <p> <code>REMOVE</code> - the item was deleted from the table</p> </li> </ul>",
            ),
          ),
        ]),
        eventVersion: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The version number of the stream record format. This number is updated whenever the structure of <code>Record</code> is modified.</p> <p>Client applications must not assume that <code>eventVersion</code> will remain at a particular value, as this number is subject to change at any time. In general, <code>eventVersion</code> will only increase as the low-level DynamoDB Streams API evolves.</p>',
            ),
          ),
        ]),
        eventSource: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The AWS service from which the stream record originated. For DynamoDB Streams, this is <code>aws:dynamodb</code>.',
            ),
          ),
        ]),
        awsRegion: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The region in which the <code>GetRecords</code> request was received.'),
          ),
        ]),
        dynamodb: v.intersect([
          StreamRecordSchema,
          v.pipe(
            v.any(),
            v.description(
              'The main body of the stream record, containing all of the DynamoDB-specific fields.',
            ),
          ),
        ]),
        userIdentity: v.intersect([
          IdentitySchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Items that are deleted by the Time to Live process after expiration have the following fields: </p> <ul> <li> <p>Records[].userIdentity.type</p> <p>"Service"</p> </li> <li> <p>Records[].userIdentity.principalId</p> <p>"dynamodb.amazonaws.com"</p> </li> </ul>',
            ),
          ),
        ]),
      }),
    ),
    v.description('A description of a unique event within a stream.'),
  ),
  v.metadata({ ref: 'Record' }),
)

export type Record = v.InferOutput<typeof RecordSchema>

export const RecordListSchema = v.pipe(v.array(RecordSchema), v.metadata({ ref: 'RecordList' }))

export type RecordList = v.InferOutput<typeof RecordListSchema>

export const ShardIteratorSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
  v.metadata({ ref: 'ShardIterator' }),
)

export type ShardIterator = v.InferOutput<typeof ShardIteratorSchema>

export const GetRecordsOutputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Records: v.intersect([
          RecordListSchema,
          v.pipe(
            v.any(),
            v.description(
              'The stream records from the shard, which were retrieved using the shard iterator.',
            ),
          ),
        ]),
        NextShardIterator: v.intersect([
          ShardIteratorSchema,
          v.pipe(
            v.any(),
            v.description(
              'The next position in the shard from which to start sequentially reading stream records. If set to <code>null</code>, the shard has been closed and the requested iterator will not return any more data.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Represents the output of a <code>GetRecords</code> operation.'),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'GetRecordsOutput' }),
)

export type GetRecordsOutput = v.InferOutput<typeof GetRecordsOutputSchema>

export const GetRecordsInputSchema = v.pipe(
  v.pipe(
    v.object({
      ShardIterator: v.intersect([
        ShardIteratorSchema,
        v.pipe(
          v.any(),
          v.description(
            'A shard iterator that was retrieved from a previous GetShardIterator operation. This iterator can be used to access the stream records in this shard.',
          ),
        ),
      ]),
      Limit: v.optional(
        v.intersect([
          PositiveIntegerObjectSchema,
          v.pipe(
            v.any(),
            v.description(
              'The maximum number of records to return from the shard. The upper limit is 1000.',
            ),
          ),
        ]),
      ),
    }),
    v.description('Represents the input of a <code>GetRecords</code> operation.'),
  ),
  v.metadata({ ref: 'GetRecordsInput' }),
)

export type GetRecordsInput = v.InferOutput<typeof GetRecordsInputSchema>

export const LimitExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'LimitExceededException' }),
)

export type LimitExceededException = v.InferOutput<typeof LimitExceededExceptionSchema>

export const ExpiredIteratorExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ExpiredIteratorException' }),
)

export type ExpiredIteratorException = v.InferOutput<typeof ExpiredIteratorExceptionSchema>

export const TrimmedDataAccessExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'TrimmedDataAccessException' }),
)

export type TrimmedDataAccessException = v.InferOutput<typeof TrimmedDataAccessExceptionSchema>

export const GetShardIteratorOutputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ShardIterator: v.intersect([
          ShardIteratorSchema,
          v.pipe(
            v.any(),
            v.description(
              'The position in the shard from which to start reading stream records sequentially. A shard iterator specifies this position using the sequence number of a stream record in a shard.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Represents the output of a <code>GetShardIterator</code> operation.'),
    v.metadata({
      examples: [
        {
          ShardIterator:
            'arn:aws:dynamodb:us-west-2:111122223333:table/Forum/stream/2015-05-20T20:51:10.252|1|AAAAAAAAAAEvJp6D+zaQ...  <remaining characters omitted> ...',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'GetShardIteratorOutput' }),
)

export type GetShardIteratorOutput = v.InferOutput<typeof GetShardIteratorOutputSchema>

export const ShardIteratorTypeSchema = v.pipe(
  v.picklist(['TRIM_HORIZON', 'LATEST', 'AT_SEQUENCE_NUMBER', 'AFTER_SEQUENCE_NUMBER']),
  v.metadata({ ref: 'ShardIteratorType' }),
)

export type ShardIteratorType = v.InferOutput<typeof ShardIteratorTypeSchema>

export const GetShardIteratorInputSchema = v.pipe(
  v.pipe(
    v.object({
      StreamArn: v.intersect([
        StreamArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) for the stream.')),
      ]),
      ShardId: v.intersect([
        ShardIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier of the shard. The iterator will be returned for this shard ID.',
          ),
        ),
      ]),
      ShardIteratorType: v.intersect([
        ShardIteratorTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Determines how the shard iterator is used to start reading stream records from the shard:</p> <ul> <li> <p> <code>AT_SEQUENCE_NUMBER</code> - Start reading exactly from the position denoted by a specific sequence number.</p> </li> <li> <p> <code>AFTER_SEQUENCE_NUMBER</code> - Start reading right after the position denoted by a specific sequence number.</p> </li> <li> <p> <code>TRIM_HORIZON</code> - Start reading at the last (untrimmed) stream record, which is the oldest record in the shard. In DynamoDB Streams, there is a 24 hour limit on data retention. Stream records whose age exceeds this limit are subject to removal (trimming) from the stream.</p> </li> <li> <p> <code>LATEST</code> - Start reading just after the most recent stream record in the shard, so that you always read the most recent data in the shard.</p> </li> </ul>',
          ),
        ),
      ]),
      SequenceNumber: v.optional(
        v.intersect([
          SequenceNumberSchema,
          v.pipe(
            v.any(),
            v.description(
              'The sequence number of a stream record in the shard from which to start reading.',
            ),
          ),
        ]),
      ),
    }),
    v.description('Represents the input of a <code>GetShardIterator</code> operation.'),
  ),
  v.metadata({ ref: 'GetShardIteratorInput' }),
)

export type GetShardIteratorInput = v.InferOutput<typeof GetShardIteratorInputSchema>

export const StreamSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        StreamArn: v.intersect([
          StreamArnSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) for the stream.')),
        ]),
        TableName: v.intersect([
          TableNameSchema,
          v.pipe(v.any(), v.description('The DynamoDB table with which the stream is associated.')),
        ]),
        StreamLabel: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A timestamp, in ISO 8601 format, for this stream.</p> <p>Note that <code>LatestStreamLabel</code> is not a unique identifier for the stream, because it is possible that a stream from another table might have the same timestamp. However, the combination of the following three elements is guaranteed to be unique:</p> <ul> <li> <p>the AWS customer ID.</p> </li> <li> <p>the table name</p> </li> <li> <p>the <code>StreamLabel</code> </p> </li> </ul>',
            ),
          ),
        ]),
      }),
    ),
    v.description('Represents all of the data describing a particular stream.'),
  ),
  v.metadata({ ref: 'Stream' }),
)

export type Stream = v.InferOutput<typeof StreamSchema>

export const StreamListSchema = v.pipe(v.array(StreamSchema), v.metadata({ ref: 'StreamList' }))

export type StreamList = v.InferOutput<typeof StreamListSchema>

export const ListStreamsOutputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Streams: v.intersect([
          StreamListSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of stream descriptors associated with the current account and endpoint.',
            ),
          ),
        ]),
        LastEvaluatedStreamArn: v.intersect([
          StreamArnSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The stream ARN of the item where the operation stopped, inclusive of the previous result set. Use this value to start a new operation, excluding this value in the new request.</p> <p>If <code>LastEvaluatedStreamArn</code> is empty, then the "last page" of results has been processed and there is no more data to be retrieved.</p> <p>If <code>LastEvaluatedStreamArn</code> is not empty, it does not necessarily mean that there is more data in the result set. The only way to know when you have reached the end of the result set is when <code>LastEvaluatedStreamArn</code> is empty.</p>',
            ),
          ),
        ]),
      }),
    ),
    v.description('Represents the output of a <code>ListStreams</code> operation.'),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'ListStreamsOutput' }),
)

export type ListStreamsOutput = v.InferOutput<typeof ListStreamsOutputSchema>

export const ListStreamsInputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        TableName: v.intersect([
          TableNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'If this parameter is provided, then only the streams associated with this table name are returned.',
            ),
          ),
        ]),
        Limit: v.intersect([
          PositiveIntegerObjectSchema,
          v.pipe(
            v.any(),
            v.description('The maximum number of streams to return. The upper limit is 100.'),
          ),
        ]),
        ExclusiveStartStreamArn: v.intersect([
          StreamArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The ARN (Amazon Resource Name) of the first item that this operation will evaluate. Use the value that was returned for <code>LastEvaluatedStreamArn</code> in the previous operation. ',
            ),
          ),
        ]),
      }),
    ),
    v.description('Represents the input of a <code>ListStreams</code> operation.'),
  ),
  v.metadata({ ref: 'ListStreamsInput' }),
)

export type ListStreamsInput = v.InferOutput<typeof ListStreamsInputSchema>

export const AttributeNameSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(65535)),
  v.metadata({ ref: 'AttributeName' }),
)

export type AttributeName = v.InferOutput<typeof AttributeNameSchema>

export const XAmzContentSha256ParamsSchema = resolver(v.string())
export const XAmzDateParamsSchema = resolver(v.string())
export const XAmzAlgorithmParamsSchema = resolver(v.string())
export const XAmzCredentialParamsSchema = resolver(v.string())
export const XAmzSecurityTokenParamsSchema = resolver(v.string())
export const XAmzSignatureParamsSchema = resolver(v.string())
export const XAmzSignedHeadersParamsSchema = resolver(v.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
