import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const StreamArnSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 37 || ctx.mustBe('at least 37 characters'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type StreamArn = typeof StreamArnSchema.infer

export const StringSchema = type('string')

export type String = typeof StringSchema.infer

export const StreamStatusSchema = type("'ENABLING' | 'ENABLED' | 'DISABLING' | 'DISABLED'")

export type StreamStatus = typeof StreamStatusSchema.infer

export const StreamViewTypeSchema = type(
  "'NEW_IMAGE' | 'OLD_IMAGE' | 'NEW_AND_OLD_IMAGES' | 'KEYS_ONLY'",
)

export type StreamViewType = typeof StreamViewTypeSchema.infer

export const DateSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type Date = typeof DateSchema.infer

export const TableNameSchema = type('string')
  .and(/[a-zA-Z0-9_.-]+/)
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type TableName = typeof TableNameSchema.infer

export const KeySchemaAttributeNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type KeySchemaAttributeName = typeof KeySchemaAttributeNameSchema.infer

export const KeyTypeSchema = type("'HASH' | 'RANGE'")

export type KeyType = typeof KeyTypeSchema.infer

export const KeySchemaElementSchema = type({
  AttributeName: type(KeySchemaAttributeNameSchema).and(
    type('unknown').describe('The name of a key attribute.'),
  ),
  KeyType: type(KeyTypeSchema).and(
    type('unknown').describe(
      '<p>The role that this key attribute will assume:</p> <ul> <li> <p> <code>HASH</code> - partition key</p> </li> <li> <p> <code>RANGE</code> - sort key</p> </li> </ul> <note> <p>The partition key of an item is also known as its <i>hash attribute</i>. The term "hash attribute" derives from DynamoDB\'s usage of an internal hash function to evenly distribute data items across partitions, based on their partition key values.</p> <p>The sort key of an item is also known as its <i>range attribute</i>. The term "range attribute" derives from the way DynamoDB stores items with the same partition key physically close together, in sorted order by the sort key value.</p> </note>',
    ),
  ),
}).describe(
  '<p>Represents <i>a single element</i> of a key schema. A key schema specifies the attributes that make up the primary key of a table, or the key attributes of an index.</p> <p>A <code>KeySchemaElement</code> represents exactly one attribute of the primary key. For example, a simple primary key would be represented by one <code>KeySchemaElement</code> (for the partition key). A composite primary key would require one <code>KeySchemaElement</code> for the partition key, and another <code>KeySchemaElement</code> for the sort key.</p> <p>A <code>KeySchemaElement</code> must be a scalar, top-level attribute (not a nested attribute). The data type must be one of String, Number, or Binary. The attribute cannot be nested within a List or a Map.</p>',
)

export type KeySchemaElement = typeof KeySchemaElementSchema.infer

export const KeySchemaSchema = type(type(KeySchemaElementSchema).array()).and(
  type('1 <= unknown[] <= 2'),
)

export type KeySchema = typeof KeySchemaSchema.infer

export const ShardIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 28 || ctx.mustBe('at least 28 characters'))
  .narrow((data, ctx) => [...data].length <= 65 || ctx.mustBe('at most 65 characters'))

export type ShardId = typeof ShardIdSchema.infer

export const SequenceNumberSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 21 || ctx.mustBe('at least 21 characters'))
  .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))

export type SequenceNumber = typeof SequenceNumberSchema.infer

export const SequenceNumberRangeSchema = type({
  'StartingSequenceNumber?': type(SequenceNumberSchema).and(
    type('unknown').describe(
      'The first sequence number for the stream records contained within a shard. String contains numeric characters only.',
    ),
  ),
  'EndingSequenceNumber?': type(SequenceNumberSchema).and(
    type('unknown').describe(
      'The last sequence number for the stream records contained within a shard. String contains numeric characters only.',
    ),
  ),
}).describe(
  'The beginning and ending sequence numbers for the stream records contained within a shard.',
)

export type SequenceNumberRange = typeof SequenceNumberRangeSchema.infer

export const ShardSchema = type({
  'ShardId?': type(ShardIdSchema).and(
    type('unknown').describe('The system-generated identifier for this shard.'),
  ),
  'SequenceNumberRange?': type(SequenceNumberRangeSchema).and(
    type('unknown').describe('The range of possible sequence numbers for the shard.'),
  ),
  'ParentShardId?': type(ShardIdSchema).and(
    type('unknown').describe("The shard ID of the current shard's parent."),
  ),
}).describe('A uniquely identified group of stream records within a stream.')

export type Shard = typeof ShardSchema.infer

export const ShardDescriptionListSchema = type(ShardSchema).array()

export type ShardDescriptionList = typeof ShardDescriptionListSchema.infer

export const StreamDescriptionSchema = type({
  'StreamArn?': type(StreamArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the stream.'),
  ),
  'StreamLabel?': type(StringSchema).and(
    type('unknown').describe(
      '<p>A timestamp, in ISO 8601 format, for this stream.</p> <p>Note that <code>LatestStreamLabel</code> is not a unique identifier for the stream, because it is possible that a stream from another table might have the same timestamp. However, the combination of the following three elements is guaranteed to be unique:</p> <ul> <li> <p>the AWS customer ID.</p> </li> <li> <p>the table name</p> </li> <li> <p>the <code>StreamLabel</code> </p> </li> </ul>',
    ),
  ),
  'StreamStatus?': type(StreamStatusSchema).and(
    type('unknown').describe(
      '<p>Indicates the current status of the stream:</p> <ul> <li> <p> <code>ENABLING</code> - Streams is currently being enabled on the DynamoDB table.</p> </li> <li> <p> <code>ENABLED</code> - the stream is enabled.</p> </li> <li> <p> <code>DISABLING</code> - Streams is currently being disabled on the DynamoDB table.</p> </li> <li> <p> <code>DISABLED</code> - the stream is disabled.</p> </li> </ul>',
    ),
  ),
  'StreamViewType?': type(StreamViewTypeSchema).and(
    type('unknown').describe(
      '<p>Indicates the format of the records within this stream:</p> <ul> <li> <p> <code>KEYS_ONLY</code> - only the key attributes of items that were modified in the DynamoDB table.</p> </li> <li> <p> <code>NEW_IMAGE</code> - entire items from the table, as they appeared after they were modified.</p> </li> <li> <p> <code>OLD_IMAGE</code> - entire items from the table, as they appeared before they were modified.</p> </li> <li> <p> <code>NEW_AND_OLD_IMAGES</code> - both the new and the old images of the items from the table.</p> </li> </ul>',
    ),
  ),
  'CreationRequestDateTime?': type(DateSchema).and(
    type('unknown').describe(
      'The date and time when the request to create this stream was issued.',
    ),
  ),
  'TableName?': type(TableNameSchema).and(
    type('unknown').describe('The DynamoDB table with which the stream is associated.'),
  ),
  'KeySchema?': type(KeySchemaSchema).and(
    type('unknown').describe("The key attribute(s) of the stream's DynamoDB table."),
  ),
  'Shards?': type(ShardDescriptionListSchema).and(
    type('unknown').describe('The shards that comprise the stream.'),
  ),
  'LastEvaluatedShardId?': type(ShardIdSchema).and(
    type('unknown').describe(
      '<p>The shard ID of the item where the operation stopped, inclusive of the previous result set. Use this value to start a new operation, excluding this value in the new request.</p> <p>If <code>LastEvaluatedShardId</code> is empty, then the "last page" of results has been processed and there is currently no more data to be retrieved.</p> <p>If <code>LastEvaluatedShardId</code> is not empty, it does not necessarily mean that there is more data in the result set. The only way to know when you have reached the end of the result set is when <code>LastEvaluatedShardId</code> is empty.</p>',
    ),
  ),
}).describe('Represents all of the data describing a particular stream.')

export type StreamDescription = typeof StreamDescriptionSchema.infer

export const DescribeStreamOutputSchema = type({
  'StreamDescription?': type(StreamDescriptionSchema).and(
    type('unknown').describe(
      'A complete description of the stream, including its creation date and time, the DynamoDB table associated with the stream, the shard IDs within the stream, and the beginning and ending sequence numbers of stream records within the shards.',
    ),
  ),
}).describe('Represents the output of a <code>DescribeStream</code> operation.')

export type DescribeStreamOutput = typeof DescribeStreamOutputSchema.infer

export const PositiveIntegerObjectSchema = type('number.integer >= 1')

export type PositiveIntegerObject = typeof PositiveIntegerObjectSchema.infer

export const DescribeStreamInputSchema = type({
  StreamArn: type(StreamArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the stream.'),
  ),
  'Limit?': type(PositiveIntegerObjectSchema).and(
    type('unknown').describe(
      'The maximum number of shard objects to return. The upper limit is 100.',
    ),
  ),
  'ExclusiveStartShardId?': type(ShardIdSchema).and(
    type('unknown').describe(
      'The shard ID of the first item that this operation will evaluate. Use the value that was returned for <code>LastEvaluatedShardId</code> in the previous operation. ',
    ),
  ),
}).describe('Represents the input of a <code>DescribeStream</code> operation.')

export type DescribeStreamInput = typeof DescribeStreamInputSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const InternalServerErrorSchema = type('unknown')

export type InternalServerError = typeof InternalServerErrorSchema.infer

export const OperationTypeSchema = type("'INSERT' | 'MODIFY' | 'REMOVE'")

export type OperationType = typeof OperationTypeSchema.infer

export const StringAttributeValueSchema = type('string')

export type StringAttributeValue = typeof StringAttributeValueSchema.infer

export const NumberAttributeValueSchema = type('string')

export type NumberAttributeValue = typeof NumberAttributeValueSchema.infer

export const BinaryAttributeValueSchema = type('string')

export type BinaryAttributeValue = typeof BinaryAttributeValueSchema.infer

export const StringSetAttributeValueSchema = type(StringAttributeValueSchema).array()

export type StringSetAttributeValue = typeof StringSetAttributeValueSchema.infer

export const NumberSetAttributeValueSchema = type(NumberAttributeValueSchema).array()

export type NumberSetAttributeValue = typeof NumberSetAttributeValueSchema.infer

export const BinarySetAttributeValueSchema = type(BinaryAttributeValueSchema).array()

export type BinarySetAttributeValue = typeof BinarySetAttributeValueSchema.infer

export const NullAttributeValueSchema = type('boolean')

export type NullAttributeValue = typeof NullAttributeValueSchema.infer

export const BooleanAttributeValueSchema = type('boolean')

export type BooleanAttributeValue = typeof BooleanAttributeValueSchema.infer

export const AttributeValueSchema = scope({
  StringAttributeValueSchema: StringAttributeValueSchema,
  NumberAttributeValueSchema: NumberAttributeValueSchema,
  BinaryAttributeValueSchema: BinaryAttributeValueSchema,
  StringSetAttributeValueSchema: StringSetAttributeValueSchema,
  NumberSetAttributeValueSchema: NumberSetAttributeValueSchema,
  BinarySetAttributeValueSchema: BinarySetAttributeValueSchema,
  NullAttributeValueSchema: NullAttributeValueSchema,
  BooleanAttributeValueSchema: BooleanAttributeValueSchema,
  ListAttributeValueSchema: 'AttributeValueSchema[]',
  MapAttributeValueSchema: { '[string]': 'AttributeValueSchema' },
  AttributeValueSchema: [
    {
      'S?': [
        'StringAttributeValueSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>An attribute of type String. For example:</p> <p> <code>"S": "Hello"</code> </p>',
        ],
      ],
      'N?': [
        'NumberAttributeValueSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>An attribute of type Number. For example:</p> <p> <code>"N": "123.45"</code> </p> <p>Numbers are sent across the network to DynamoDB as strings, to maximize compatibility across languages and libraries. However, DynamoDB treats them as number type attributes for mathematical operations.</p>',
        ],
      ],
      'B?': [
        'BinaryAttributeValueSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>An attribute of type Binary. For example:</p> <p> <code>"B": "dGhpcyB0ZXh0IGlzIGJhc2U2NC1lbmNvZGVk"</code> </p>',
        ],
      ],
      'SS?': [
        'StringSetAttributeValueSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>An attribute of type String Set. For example:</p> <p> <code>"SS": ["Giraffe", "Hippo" ,"Zebra"]</code> </p>',
        ],
      ],
      'NS?': [
        'NumberSetAttributeValueSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>An attribute of type Number Set. For example:</p> <p> <code>"NS": ["42.2", "-19", "7.5", "3.14"]</code> </p> <p>Numbers are sent across the network to DynamoDB as strings, to maximize compatibility across languages and libraries. However, DynamoDB treats them as number type attributes for mathematical operations.</p>',
        ],
      ],
      'BS?': [
        'BinarySetAttributeValueSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>An attribute of type Binary Set. For example:</p> <p> <code>"BS": ["U3Vubnk=", "UmFpbnk=", "U25vd3k="]</code> </p>',
        ],
      ],
      'M?': [
        'MapAttributeValueSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>An attribute of type Map. For example:</p> <p> <code>"M": {"Name": {"S": "Joe"}, "Age": {"N": "35"}}</code> </p>',
        ],
      ],
      'L?': [
        'ListAttributeValueSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>An attribute of type List. For example:</p> <p> <code>"L": [ {"S": "Cookies"} , {"S": "Coffee"}, {"N": "3.14159"}]</code> </p>',
        ],
      ],
      'NULL?': [
        'NullAttributeValueSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>An attribute of type Null. For example:</p> <p> <code>"NULL": true</code> </p>',
        ],
      ],
      'BOOL?': [
        'BooleanAttributeValueSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>An attribute of type Boolean. For example:</p> <p> <code>"BOOL": true</code> </p>',
        ],
      ],
    },
    '@',
    '<p>Represents the data for an attribute.</p> <p>Each attribute value is described as a name-value pair. The name is the data type, and the value is the data itself.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.NamingRulesDataTypes.html#HowItWorks.DataTypes">Data Types</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
  ],
}).export().AttributeValueSchema

export type AttributeValue = typeof AttributeValueSchema.infer

export const MapAttributeValueSchema = scope({
  StringAttributeValueSchema: StringAttributeValueSchema,
  NumberAttributeValueSchema: NumberAttributeValueSchema,
  BinaryAttributeValueSchema: BinaryAttributeValueSchema,
  StringSetAttributeValueSchema: StringSetAttributeValueSchema,
  NumberSetAttributeValueSchema: NumberSetAttributeValueSchema,
  BinarySetAttributeValueSchema: BinarySetAttributeValueSchema,
  NullAttributeValueSchema: NullAttributeValueSchema,
  BooleanAttributeValueSchema: BooleanAttributeValueSchema,
  ListAttributeValueSchema: 'AttributeValueSchema[]',
  MapAttributeValueSchema: { '[string]': 'AttributeValueSchema' },
  AttributeValueSchema: [
    {
      'S?': [
        'StringAttributeValueSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>An attribute of type String. For example:</p> <p> <code>"S": "Hello"</code> </p>',
        ],
      ],
      'N?': [
        'NumberAttributeValueSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>An attribute of type Number. For example:</p> <p> <code>"N": "123.45"</code> </p> <p>Numbers are sent across the network to DynamoDB as strings, to maximize compatibility across languages and libraries. However, DynamoDB treats them as number type attributes for mathematical operations.</p>',
        ],
      ],
      'B?': [
        'BinaryAttributeValueSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>An attribute of type Binary. For example:</p> <p> <code>"B": "dGhpcyB0ZXh0IGlzIGJhc2U2NC1lbmNvZGVk"</code> </p>',
        ],
      ],
      'SS?': [
        'StringSetAttributeValueSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>An attribute of type String Set. For example:</p> <p> <code>"SS": ["Giraffe", "Hippo" ,"Zebra"]</code> </p>',
        ],
      ],
      'NS?': [
        'NumberSetAttributeValueSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>An attribute of type Number Set. For example:</p> <p> <code>"NS": ["42.2", "-19", "7.5", "3.14"]</code> </p> <p>Numbers are sent across the network to DynamoDB as strings, to maximize compatibility across languages and libraries. However, DynamoDB treats them as number type attributes for mathematical operations.</p>',
        ],
      ],
      'BS?': [
        'BinarySetAttributeValueSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>An attribute of type Binary Set. For example:</p> <p> <code>"BS": ["U3Vubnk=", "UmFpbnk=", "U25vd3k="]</code> </p>',
        ],
      ],
      'M?': [
        'MapAttributeValueSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>An attribute of type Map. For example:</p> <p> <code>"M": {"Name": {"S": "Joe"}, "Age": {"N": "35"}}</code> </p>',
        ],
      ],
      'L?': [
        'ListAttributeValueSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>An attribute of type List. For example:</p> <p> <code>"L": [ {"S": "Cookies"} , {"S": "Coffee"}, {"N": "3.14159"}]</code> </p>',
        ],
      ],
      'NULL?': [
        'NullAttributeValueSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>An attribute of type Null. For example:</p> <p> <code>"NULL": true</code> </p>',
        ],
      ],
      'BOOL?': [
        'BooleanAttributeValueSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>An attribute of type Boolean. For example:</p> <p> <code>"BOOL": true</code> </p>',
        ],
      ],
    },
    '@',
    '<p>Represents the data for an attribute.</p> <p>Each attribute value is described as a name-value pair. The name is the data type, and the value is the data itself.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.NamingRulesDataTypes.html#HowItWorks.DataTypes">Data Types</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
  ],
}).export().MapAttributeValueSchema

export type MapAttributeValue = typeof MapAttributeValueSchema.infer

export const ListAttributeValueSchema = scope({
  StringAttributeValueSchema: StringAttributeValueSchema,
  NumberAttributeValueSchema: NumberAttributeValueSchema,
  BinaryAttributeValueSchema: BinaryAttributeValueSchema,
  StringSetAttributeValueSchema: StringSetAttributeValueSchema,
  NumberSetAttributeValueSchema: NumberSetAttributeValueSchema,
  BinarySetAttributeValueSchema: BinarySetAttributeValueSchema,
  NullAttributeValueSchema: NullAttributeValueSchema,
  BooleanAttributeValueSchema: BooleanAttributeValueSchema,
  ListAttributeValueSchema: 'AttributeValueSchema[]',
  MapAttributeValueSchema: { '[string]': 'AttributeValueSchema' },
  AttributeValueSchema: [
    {
      'S?': [
        'StringAttributeValueSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>An attribute of type String. For example:</p> <p> <code>"S": "Hello"</code> </p>',
        ],
      ],
      'N?': [
        'NumberAttributeValueSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>An attribute of type Number. For example:</p> <p> <code>"N": "123.45"</code> </p> <p>Numbers are sent across the network to DynamoDB as strings, to maximize compatibility across languages and libraries. However, DynamoDB treats them as number type attributes for mathematical operations.</p>',
        ],
      ],
      'B?': [
        'BinaryAttributeValueSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>An attribute of type Binary. For example:</p> <p> <code>"B": "dGhpcyB0ZXh0IGlzIGJhc2U2NC1lbmNvZGVk"</code> </p>',
        ],
      ],
      'SS?': [
        'StringSetAttributeValueSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>An attribute of type String Set. For example:</p> <p> <code>"SS": ["Giraffe", "Hippo" ,"Zebra"]</code> </p>',
        ],
      ],
      'NS?': [
        'NumberSetAttributeValueSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>An attribute of type Number Set. For example:</p> <p> <code>"NS": ["42.2", "-19", "7.5", "3.14"]</code> </p> <p>Numbers are sent across the network to DynamoDB as strings, to maximize compatibility across languages and libraries. However, DynamoDB treats them as number type attributes for mathematical operations.</p>',
        ],
      ],
      'BS?': [
        'BinarySetAttributeValueSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>An attribute of type Binary Set. For example:</p> <p> <code>"BS": ["U3Vubnk=", "UmFpbnk=", "U25vd3k="]</code> </p>',
        ],
      ],
      'M?': [
        'MapAttributeValueSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>An attribute of type Map. For example:</p> <p> <code>"M": {"Name": {"S": "Joe"}, "Age": {"N": "35"}}</code> </p>',
        ],
      ],
      'L?': [
        'ListAttributeValueSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>An attribute of type List. For example:</p> <p> <code>"L": [ {"S": "Cookies"} , {"S": "Coffee"}, {"N": "3.14159"}]</code> </p>',
        ],
      ],
      'NULL?': [
        'NullAttributeValueSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>An attribute of type Null. For example:</p> <p> <code>"NULL": true</code> </p>',
        ],
      ],
      'BOOL?': [
        'BooleanAttributeValueSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>An attribute of type Boolean. For example:</p> <p> <code>"BOOL": true</code> </p>',
        ],
      ],
    },
    '@',
    '<p>Represents the data for an attribute.</p> <p>Each attribute value is described as a name-value pair. The name is the data type, and the value is the data itself.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.NamingRulesDataTypes.html#HowItWorks.DataTypes">Data Types</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
  ],
}).export().ListAttributeValueSchema

export type ListAttributeValue = typeof ListAttributeValueSchema.infer

export const AttributeMapSchema = type({ '[string]': AttributeValueSchema })

export type AttributeMap = typeof AttributeMapSchema.infer

export const PositiveLongObjectSchema = type('number.integer >= 1')

export type PositiveLongObject = typeof PositiveLongObjectSchema.infer

export const StreamRecordSchema = type({
  'ApproximateCreationDateTime?': type(DateSchema).and(
    type('unknown').describe(
      'The approximate date and time when the stream record was created, in <a href="http://www.epochconverter.com/">UNIX epoch time</a> format.',
    ),
  ),
  'Keys?': type(AttributeMapSchema).and(
    type('unknown').describe(
      'The primary key attribute(s) for the DynamoDB item that was modified.',
    ),
  ),
  'NewImage?': type(AttributeMapSchema).and(
    type('unknown').describe(
      'The item in the DynamoDB table as it appeared after it was modified.',
    ),
  ),
  'OldImage?': type(AttributeMapSchema).and(
    type('unknown').describe(
      'The item in the DynamoDB table as it appeared before it was modified.',
    ),
  ),
  'SequenceNumber?': type(SequenceNumberSchema).and(
    type('unknown').describe('The sequence number of the stream record.'),
  ),
  'SizeBytes?': type(PositiveLongObjectSchema).and(
    type('unknown').describe('The size of the stream record, in bytes.'),
  ),
  'StreamViewType?': type(StreamViewTypeSchema).and(
    type('unknown').describe(
      '<p>The type of data from the modified DynamoDB item that was captured in this stream record:</p> <ul> <li> <p> <code>KEYS_ONLY</code> - only the key attributes of the modified item.</p> </li> <li> <p> <code>NEW_IMAGE</code> - the entire item, as it appeared after it was modified.</p> </li> <li> <p> <code>OLD_IMAGE</code> - the entire item, as it appeared before it was modified.</p> </li> <li> <p> <code>NEW_AND_OLD_IMAGES</code> - both the new and the old item images of the item.</p> </li> </ul>',
    ),
  ),
}).describe(
  'A description of a single data modification that was performed on an item in a DynamoDB table.',
)

export type StreamRecord = typeof StreamRecordSchema.infer

export const IdentitySchema = type({
  'PrincipalId?': type(StringSchema).and(
    type('unknown').describe(
      'A unique identifier for the entity that made the call. For Time To Live, the principalId is "dynamodb.amazonaws.com".',
    ),
  ),
  'Type?': type(StringSchema).and(
    type('unknown').describe('The type of the identity. For Time To Live, the type is "Service".'),
  ),
}).describe('Contains details about the type of identity that made the request.')

export type Identity = typeof IdentitySchema.infer

export const RecordSchema = type({
  'eventID?': type(StringSchema).and(
    type('unknown').describe(
      'A globally unique identifier for the event that was recorded in this stream record.',
    ),
  ),
  'eventName?': type(OperationTypeSchema).and(
    type('unknown').describe(
      "<p>The type of data modification that was performed on the DynamoDB table:</p> <ul> <li> <p> <code>INSERT</code> - a new item was added to the table.</p> </li> <li> <p> <code>MODIFY</code> - one or more of an existing item's attributes were modified.</p> </li> <li> <p> <code>REMOVE</code> - the item was deleted from the table</p> </li> </ul>",
    ),
  ),
  'eventVersion?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The version number of the stream record format. This number is updated whenever the structure of <code>Record</code> is modified.</p> <p>Client applications must not assume that <code>eventVersion</code> will remain at a particular value, as this number is subject to change at any time. In general, <code>eventVersion</code> will only increase as the low-level DynamoDB Streams API evolves.</p>',
    ),
  ),
  'eventSource?': type(StringSchema).and(
    type('unknown').describe(
      'The AWS service from which the stream record originated. For DynamoDB Streams, this is <code>aws:dynamodb</code>.',
    ),
  ),
  'awsRegion?': type(StringSchema).and(
    type('unknown').describe(
      'The region in which the <code>GetRecords</code> request was received.',
    ),
  ),
  'dynamodb?': type(StreamRecordSchema).and(
    type('unknown').describe(
      'The main body of the stream record, containing all of the DynamoDB-specific fields.',
    ),
  ),
  'userIdentity?': type(IdentitySchema).and(
    type('unknown').describe(
      '<p>Items that are deleted by the Time to Live process after expiration have the following fields: </p> <ul> <li> <p>Records[].userIdentity.type</p> <p>"Service"</p> </li> <li> <p>Records[].userIdentity.principalId</p> <p>"dynamodb.amazonaws.com"</p> </li> </ul>',
    ),
  ),
}).describe('A description of a unique event within a stream.')

export type Record = typeof RecordSchema.infer

export const RecordListSchema = type(RecordSchema).array()

export type RecordList = typeof RecordListSchema.infer

export const ShardIteratorSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type ShardIterator = typeof ShardIteratorSchema.infer

export const GetRecordsOutputSchema = type({
  'Records?': type(RecordListSchema).and(
    type('unknown').describe(
      'The stream records from the shard, which were retrieved using the shard iterator.',
    ),
  ),
  'NextShardIterator?': type(ShardIteratorSchema).and(
    type('unknown').describe(
      'The next position in the shard from which to start sequentially reading stream records. If set to <code>null</code>, the shard has been closed and the requested iterator will not return any more data.',
    ),
  ),
}).describe('Represents the output of a <code>GetRecords</code> operation.')

export type GetRecordsOutput = typeof GetRecordsOutputSchema.infer

export const GetRecordsInputSchema = type({
  ShardIterator: type(ShardIteratorSchema).and(
    type('unknown').describe(
      'A shard iterator that was retrieved from a previous GetShardIterator operation. This iterator can be used to access the stream records in this shard.',
    ),
  ),
  'Limit?': type(PositiveIntegerObjectSchema).and(
    type('unknown').describe(
      'The maximum number of records to return from the shard. The upper limit is 1000.',
    ),
  ),
}).describe('Represents the input of a <code>GetRecords</code> operation.')

export type GetRecordsInput = typeof GetRecordsInputSchema.infer

export const LimitExceededExceptionSchema = type('unknown')

export type LimitExceededException = typeof LimitExceededExceptionSchema.infer

export const ExpiredIteratorExceptionSchema = type('unknown')

export type ExpiredIteratorException = typeof ExpiredIteratorExceptionSchema.infer

export const TrimmedDataAccessExceptionSchema = type('unknown')

export type TrimmedDataAccessException = typeof TrimmedDataAccessExceptionSchema.infer

export const GetShardIteratorOutputSchema = type({
  'ShardIterator?': type(ShardIteratorSchema).and(
    type('unknown').describe(
      'The position in the shard from which to start reading stream records sequentially. A shard iterator specifies this position using the sequence number of a stream record in a shard.',
    ),
  ),
}).describe('Represents the output of a <code>GetShardIterator</code> operation.')

export type GetShardIteratorOutput = typeof GetShardIteratorOutputSchema.infer

export const ShardIteratorTypeSchema = type(
  "'TRIM_HORIZON' | 'LATEST' | 'AT_SEQUENCE_NUMBER' | 'AFTER_SEQUENCE_NUMBER'",
)

export type ShardIteratorType = typeof ShardIteratorTypeSchema.infer

export const GetShardIteratorInputSchema = type({
  StreamArn: type(StreamArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the stream.'),
  ),
  ShardId: type(ShardIdSchema).and(
    type('unknown').describe(
      'The identifier of the shard. The iterator will be returned for this shard ID.',
    ),
  ),
  ShardIteratorType: type(ShardIteratorTypeSchema).and(
    type('unknown').describe(
      '<p>Determines how the shard iterator is used to start reading stream records from the shard:</p> <ul> <li> <p> <code>AT_SEQUENCE_NUMBER</code> - Start reading exactly from the position denoted by a specific sequence number.</p> </li> <li> <p> <code>AFTER_SEQUENCE_NUMBER</code> - Start reading right after the position denoted by a specific sequence number.</p> </li> <li> <p> <code>TRIM_HORIZON</code> - Start reading at the last (untrimmed) stream record, which is the oldest record in the shard. In DynamoDB Streams, there is a 24 hour limit on data retention. Stream records whose age exceeds this limit are subject to removal (trimming) from the stream.</p> </li> <li> <p> <code>LATEST</code> - Start reading just after the most recent stream record in the shard, so that you always read the most recent data in the shard.</p> </li> </ul>',
    ),
  ),
  'SequenceNumber?': type(SequenceNumberSchema).and(
    type('unknown').describe(
      'The sequence number of a stream record in the shard from which to start reading.',
    ),
  ),
}).describe('Represents the input of a <code>GetShardIterator</code> operation.')

export type GetShardIteratorInput = typeof GetShardIteratorInputSchema.infer

export const StreamSchema = type({
  'StreamArn?': type(StreamArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the stream.'),
  ),
  'TableName?': type(TableNameSchema).and(
    type('unknown').describe('The DynamoDB table with which the stream is associated.'),
  ),
  'StreamLabel?': type(StringSchema).and(
    type('unknown').describe(
      '<p>A timestamp, in ISO 8601 format, for this stream.</p> <p>Note that <code>LatestStreamLabel</code> is not a unique identifier for the stream, because it is possible that a stream from another table might have the same timestamp. However, the combination of the following three elements is guaranteed to be unique:</p> <ul> <li> <p>the AWS customer ID.</p> </li> <li> <p>the table name</p> </li> <li> <p>the <code>StreamLabel</code> </p> </li> </ul>',
    ),
  ),
}).describe('Represents all of the data describing a particular stream.')

export type Stream = typeof StreamSchema.infer

export const StreamListSchema = type(StreamSchema).array()

export type StreamList = typeof StreamListSchema.infer

export const ListStreamsOutputSchema = type({
  'Streams?': type(StreamListSchema).and(
    type('unknown').describe(
      'A list of stream descriptors associated with the current account and endpoint.',
    ),
  ),
  'LastEvaluatedStreamArn?': type(StreamArnSchema).and(
    type('unknown').describe(
      '<p>The stream ARN of the item where the operation stopped, inclusive of the previous result set. Use this value to start a new operation, excluding this value in the new request.</p> <p>If <code>LastEvaluatedStreamArn</code> is empty, then the "last page" of results has been processed and there is no more data to be retrieved.</p> <p>If <code>LastEvaluatedStreamArn</code> is not empty, it does not necessarily mean that there is more data in the result set. The only way to know when you have reached the end of the result set is when <code>LastEvaluatedStreamArn</code> is empty.</p>',
    ),
  ),
}).describe('Represents the output of a <code>ListStreams</code> operation.')

export type ListStreamsOutput = typeof ListStreamsOutputSchema.infer

export const ListStreamsInputSchema = type({
  'TableName?': type(TableNameSchema).and(
    type('unknown').describe(
      'If this parameter is provided, then only the streams associated with this table name are returned.',
    ),
  ),
  'Limit?': type(PositiveIntegerObjectSchema).and(
    type('unknown').describe('The maximum number of streams to return. The upper limit is 100.'),
  ),
  'ExclusiveStartStreamArn?': type(StreamArnSchema).and(
    type('unknown').describe(
      'The ARN (Amazon Resource Name) of the first item that this operation will evaluate. Use the value that was returned for <code>LastEvaluatedStreamArn</code> in the previous operation. ',
    ),
  ),
}).describe('Represents the input of a <code>ListStreams</code> operation.')

export type ListStreamsInput = typeof ListStreamsInputSchema.infer

export const AttributeNameSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 65535 || ctx.mustBe('at most 65535 characters'),
)

export type AttributeName = typeof AttributeNameSchema.infer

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

export const postXAmzTargetDynamoDBStreams20120810DescribeStreamHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DynamoDBStreams_20120810.DescribeStream'",
    })['~standard'],
  },
  json: { '~standard': DescribeStreamInputSchema['~standard'] },
  response: { '~standard': DescribeStreamOutputSchema['~standard'] },
})

export const postXAmzTargetDynamoDBStreams20120810GetRecordsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DynamoDBStreams_20120810.GetRecords'",
    })['~standard'],
  },
  json: { '~standard': GetRecordsInputSchema['~standard'] },
  response: { '~standard': GetRecordsOutputSchema['~standard'] },
})

export const postXAmzTargetDynamoDBStreams20120810GetShardIteratorHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DynamoDBStreams_20120810.GetShardIterator'",
    })['~standard'],
  },
  json: { '~standard': GetShardIteratorInputSchema['~standard'] },
  response: { '~standard': GetShardIteratorOutputSchema['~standard'] },
})

export const postXAmzTargetDynamoDBStreams20120810ListStreamsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DynamoDBStreams_20120810.ListStreams'",
    })['~standard'],
  },
  json: { '~standard': ListStreamsInputSchema['~standard'] },
  response: { '~standard': ListStreamsOutputSchema['~standard'] },
})
