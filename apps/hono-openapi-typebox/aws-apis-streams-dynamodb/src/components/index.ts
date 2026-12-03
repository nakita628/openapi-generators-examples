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

export const StreamArnSchema = Type.String({ ref: 'StreamArn', minLength: 37, maxLength: 1024 })

export type StreamArn = Static<typeof StreamArnSchema>

export const StringSchema = Type.String({ ref: 'String' })

export type String = Static<typeof StringSchema>

export const StreamStatusSchema = Type.Union(
  [
    Type.Literal('ENABLING'),
    Type.Literal('ENABLED'),
    Type.Literal('DISABLING'),
    Type.Literal('DISABLED'),
  ],
  { ref: 'StreamStatus' },
)

export type StreamStatus = Static<typeof StreamStatusSchema>

export const StreamViewTypeSchema = Type.Union(
  [
    Type.Literal('NEW_IMAGE'),
    Type.Literal('OLD_IMAGE'),
    Type.Literal('NEW_AND_OLD_IMAGES'),
    Type.Literal('KEYS_ONLY'),
  ],
  { ref: 'StreamViewType' },
)

export type StreamViewType = Static<typeof StreamViewTypeSchema>

export const DateSchema = Type.String({ ref: 'Date', format: 'date-time' })

export type Date = Static<typeof DateSchema>

export const TableNameSchema = Type.String({
  ref: 'TableName',
  pattern: '[a-zA-Z0-9_.-]+',
  minLength: 3,
  maxLength: 255,
})

export type TableName = Static<typeof TableNameSchema>

export const KeySchemaAttributeNameSchema = Type.String({
  ref: 'KeySchemaAttributeName',
  minLength: 1,
  maxLength: 255,
})

export type KeySchemaAttributeName = Static<typeof KeySchemaAttributeNameSchema>

export const KeyTypeSchema = Type.Union([Type.Literal('HASH'), Type.Literal('RANGE')], {
  ref: 'KeyType',
})

export type KeyType = Static<typeof KeyTypeSchema>

export const KeySchemaElementSchema = Type.Object(
  {
    AttributeName: Type.Intersect([
      KeySchemaAttributeNameSchema,
      Type.Any({ description: 'The name of a key attribute.' }),
    ]),
    KeyType: Type.Intersect([
      KeyTypeSchema,
      Type.Any({
        description:
          '<p>The role that this key attribute will assume:</p> <ul> <li> <p> <code>HASH</code> - partition key</p> </li> <li> <p> <code>RANGE</code> - sort key</p> </li> </ul> <note> <p>The partition key of an item is also known as its <i>hash attribute</i>. The term "hash attribute" derives from DynamoDB\'s usage of an internal hash function to evenly distribute data items across partitions, based on their partition key values.</p> <p>The sort key of an item is also known as its <i>range attribute</i>. The term "range attribute" derives from the way DynamoDB stores items with the same partition key physically close together, in sorted order by the sort key value.</p> </note>',
      }),
    ]),
  },
  {
    ref: 'KeySchemaElement',
    description:
      '<p>Represents <i>a single element</i> of a key schema. A key schema specifies the attributes that make up the primary key of a table, or the key attributes of an index.</p> <p>A <code>KeySchemaElement</code> represents exactly one attribute of the primary key. For example, a simple primary key would be represented by one <code>KeySchemaElement</code> (for the partition key). A composite primary key would require one <code>KeySchemaElement</code> for the partition key, and another <code>KeySchemaElement</code> for the sort key.</p> <p>A <code>KeySchemaElement</code> must be a scalar, top-level attribute (not a nested attribute). The data type must be one of String, Number, or Binary. The attribute cannot be nested within a List or a Map.</p>',
  },
)

export type KeySchemaElement = Static<typeof KeySchemaElementSchema>

export const KeySchemaSchema = Type.Array(KeySchemaElementSchema, {
  ref: 'KeySchema',
  minItems: 1,
  maxItems: 2,
})

export type KeySchema = Static<typeof KeySchemaSchema>

export const ShardIdSchema = Type.String({ ref: 'ShardId', minLength: 28, maxLength: 65 })

export type ShardId = Static<typeof ShardIdSchema>

export const SequenceNumberSchema = Type.String({
  ref: 'SequenceNumber',
  minLength: 21,
  maxLength: 40,
})

export type SequenceNumber = Static<typeof SequenceNumberSchema>

export const SequenceNumberRangeSchema = Type.Object(
  {
    StartingSequenceNumber: Type.Optional(
      Type.Intersect([
        SequenceNumberSchema,
        Type.Any({
          description:
            'The first sequence number for the stream records contained within a shard. String contains numeric characters only.',
        }),
      ]),
    ),
    EndingSequenceNumber: Type.Optional(
      Type.Intersect([
        SequenceNumberSchema,
        Type.Any({
          description:
            'The last sequence number for the stream records contained within a shard. String contains numeric characters only.',
        }),
      ]),
    ),
  },
  {
    ref: 'SequenceNumberRange',
    description:
      'The beginning and ending sequence numbers for the stream records contained within a shard.',
  },
)

export type SequenceNumberRange = Static<typeof SequenceNumberRangeSchema>

export const ShardSchema = Type.Object(
  {
    ShardId: Type.Optional(
      Type.Intersect([
        ShardIdSchema,
        Type.Any({ description: 'The system-generated identifier for this shard.' }),
      ]),
    ),
    SequenceNumberRange: Type.Optional(
      Type.Intersect([
        SequenceNumberRangeSchema,
        Type.Any({ description: 'The range of possible sequence numbers for the shard.' }),
      ]),
    ),
    ParentShardId: Type.Optional(
      Type.Intersect([
        ShardIdSchema,
        Type.Any({ description: "The shard ID of the current shard's parent." }),
      ]),
    ),
  },
  { ref: 'Shard', description: 'A uniquely identified group of stream records within a stream.' },
)

export type Shard = Static<typeof ShardSchema>

export const ShardDescriptionListSchema = Type.Array(ShardSchema, { ref: 'ShardDescriptionList' })

export type ShardDescriptionList = Static<typeof ShardDescriptionListSchema>

export const StreamDescriptionSchema = Type.Object(
  {
    StreamArn: Type.Optional(
      Type.Intersect([
        StreamArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) for the stream.' }),
      ]),
    ),
    StreamLabel: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>A timestamp, in ISO 8601 format, for this stream.</p> <p>Note that <code>LatestStreamLabel</code> is not a unique identifier for the stream, because it is possible that a stream from another table might have the same timestamp. However, the combination of the following three elements is guaranteed to be unique:</p> <ul> <li> <p>the AWS customer ID.</p> </li> <li> <p>the table name</p> </li> <li> <p>the <code>StreamLabel</code> </p> </li> </ul>',
        }),
      ]),
    ),
    StreamStatus: Type.Optional(
      Type.Intersect([
        StreamStatusSchema,
        Type.Any({
          description:
            '<p>Indicates the current status of the stream:</p> <ul> <li> <p> <code>ENABLING</code> - Streams is currently being enabled on the DynamoDB table.</p> </li> <li> <p> <code>ENABLED</code> - the stream is enabled.</p> </li> <li> <p> <code>DISABLING</code> - Streams is currently being disabled on the DynamoDB table.</p> </li> <li> <p> <code>DISABLED</code> - the stream is disabled.</p> </li> </ul>',
        }),
      ]),
    ),
    StreamViewType: Type.Optional(
      Type.Intersect([
        StreamViewTypeSchema,
        Type.Any({
          description:
            '<p>Indicates the format of the records within this stream:</p> <ul> <li> <p> <code>KEYS_ONLY</code> - only the key attributes of items that were modified in the DynamoDB table.</p> </li> <li> <p> <code>NEW_IMAGE</code> - entire items from the table, as they appeared after they were modified.</p> </li> <li> <p> <code>OLD_IMAGE</code> - entire items from the table, as they appeared before they were modified.</p> </li> <li> <p> <code>NEW_AND_OLD_IMAGES</code> - both the new and the old images of the items from the table.</p> </li> </ul>',
        }),
      ]),
    ),
    CreationRequestDateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description: 'The date and time when the request to create this stream was issued.',
        }),
      ]),
    ),
    TableName: Type.Optional(
      Type.Intersect([
        TableNameSchema,
        Type.Any({ description: 'The DynamoDB table with which the stream is associated.' }),
      ]),
    ),
    KeySchema: Type.Optional(
      Type.Intersect([
        KeySchemaSchema,
        Type.Any({ description: "The key attribute(s) of the stream's DynamoDB table." }),
      ]),
    ),
    Shards: Type.Optional(
      Type.Intersect([
        ShardDescriptionListSchema,
        Type.Any({ description: 'The shards that comprise the stream.' }),
      ]),
    ),
    LastEvaluatedShardId: Type.Optional(
      Type.Intersect([
        ShardIdSchema,
        Type.Any({
          description:
            '<p>The shard ID of the item where the operation stopped, inclusive of the previous result set. Use this value to start a new operation, excluding this value in the new request.</p> <p>If <code>LastEvaluatedShardId</code> is empty, then the "last page" of results has been processed and there is currently no more data to be retrieved.</p> <p>If <code>LastEvaluatedShardId</code> is not empty, it does not necessarily mean that there is more data in the result set. The only way to know when you have reached the end of the result set is when <code>LastEvaluatedShardId</code> is empty.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'StreamDescription',
    description: 'Represents all of the data describing a particular stream.',
  },
)

export type StreamDescription = Static<typeof StreamDescriptionSchema>

export const DescribeStreamOutputSchema = Type.Object(
  {
    StreamDescription: Type.Optional(
      Type.Intersect([
        StreamDescriptionSchema,
        Type.Any({
          description:
            'A complete description of the stream, including its creation date and time, the DynamoDB table associated with the stream, the shard IDs within the stream, and the beginning and ending sequence numbers of stream records within the shards.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeStreamOutput',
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
  },
)

export type DescribeStreamOutput = Static<typeof DescribeStreamOutputSchema>

export const PositiveIntegerObjectSchema = Type.Integer({
  ref: 'PositiveIntegerObject',
  minimum: 1,
})

export type PositiveIntegerObject = Static<typeof PositiveIntegerObjectSchema>

export const DescribeStreamInputSchema = Type.Object(
  {
    StreamArn: Type.Intersect([
      StreamArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) for the stream.' }),
    ]),
    Limit: Type.Optional(
      Type.Intersect([
        PositiveIntegerObjectSchema,
        Type.Any({
          description: 'The maximum number of shard objects to return. The upper limit is 100.',
        }),
      ]),
    ),
    ExclusiveStartShardId: Type.Optional(
      Type.Intersect([
        ShardIdSchema,
        Type.Any({
          description:
            'The shard ID of the first item that this operation will evaluate. Use the value that was returned for <code>LastEvaluatedShardId</code> in the previous operation. ',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeStreamInput',
    description: 'Represents the input of a <code>DescribeStream</code> operation.',
  },
)

export type DescribeStreamInput = Static<typeof DescribeStreamInputSchema>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const InternalServerErrorSchema = Type.Any({ ref: 'InternalServerError' })

export type InternalServerError = Static<typeof InternalServerErrorSchema>

export const OperationTypeSchema = Type.Union(
  [Type.Literal('INSERT'), Type.Literal('MODIFY'), Type.Literal('REMOVE')],
  { ref: 'OperationType' },
)

export type OperationType = Static<typeof OperationTypeSchema>

export const StringAttributeValueSchema = Type.String({ ref: 'StringAttributeValue' })

export type StringAttributeValue = Static<typeof StringAttributeValueSchema>

export const NumberAttributeValueSchema = Type.String({ ref: 'NumberAttributeValue' })

export type NumberAttributeValue = Static<typeof NumberAttributeValueSchema>

export const BinaryAttributeValueSchema = Type.String({ ref: 'BinaryAttributeValue' })

export type BinaryAttributeValue = Static<typeof BinaryAttributeValueSchema>

export const StringSetAttributeValueSchema = Type.Array(StringAttributeValueSchema, {
  ref: 'StringSetAttributeValue',
})

export type StringSetAttributeValue = Static<typeof StringSetAttributeValueSchema>

export const NumberSetAttributeValueSchema = Type.Array(NumberAttributeValueSchema, {
  ref: 'NumberSetAttributeValue',
})

export type NumberSetAttributeValue = Static<typeof NumberSetAttributeValueSchema>

export const BinarySetAttributeValueSchema = Type.Array(BinaryAttributeValueSchema, {
  ref: 'BinarySetAttributeValue',
})

export type BinarySetAttributeValue = Static<typeof BinarySetAttributeValueSchema>

export const NullAttributeValueSchema = Type.Boolean({ ref: 'NullAttributeValue' })

export type NullAttributeValue = Static<typeof NullAttributeValueSchema>

export const BooleanAttributeValueSchema = Type.Boolean({ ref: 'BooleanAttributeValue' })

export type BooleanAttributeValue = Static<typeof BooleanAttributeValueSchema>

export const AttributeValueSchema = Type.Cyclic(
  {
    ListAttributeValueSchema: Type.Array(Type.Ref('AttributeValueSchema')),
    MapAttributeValueSchema: Type.Record(Type.String(), Type.Ref('AttributeValueSchema')),
    AttributeValueSchema: Type.Object(
      {
        S: Type.Optional(
          Type.Intersect([
            StringAttributeValueSchema,
            Type.Any({
              description:
                '<p>An attribute of type String. For example:</p> <p> <code>"S": "Hello"</code> </p>',
            }),
          ]),
        ),
        N: Type.Optional(
          Type.Intersect([
            NumberAttributeValueSchema,
            Type.Any({
              description:
                '<p>An attribute of type Number. For example:</p> <p> <code>"N": "123.45"</code> </p> <p>Numbers are sent across the network to DynamoDB as strings, to maximize compatibility across languages and libraries. However, DynamoDB treats them as number type attributes for mathematical operations.</p>',
            }),
          ]),
        ),
        B: Type.Optional(
          Type.Intersect([
            BinaryAttributeValueSchema,
            Type.Any({
              description:
                '<p>An attribute of type Binary. For example:</p> <p> <code>"B": "dGhpcyB0ZXh0IGlzIGJhc2U2NC1lbmNvZGVk"</code> </p>',
            }),
          ]),
        ),
        SS: Type.Optional(
          Type.Intersect([
            StringSetAttributeValueSchema,
            Type.Any({
              description:
                '<p>An attribute of type String Set. For example:</p> <p> <code>"SS": ["Giraffe", "Hippo" ,"Zebra"]</code> </p>',
            }),
          ]),
        ),
        NS: Type.Optional(
          Type.Intersect([
            NumberSetAttributeValueSchema,
            Type.Any({
              description:
                '<p>An attribute of type Number Set. For example:</p> <p> <code>"NS": ["42.2", "-19", "7.5", "3.14"]</code> </p> <p>Numbers are sent across the network to DynamoDB as strings, to maximize compatibility across languages and libraries. However, DynamoDB treats them as number type attributes for mathematical operations.</p>',
            }),
          ]),
        ),
        BS: Type.Optional(
          Type.Intersect([
            BinarySetAttributeValueSchema,
            Type.Any({
              description:
                '<p>An attribute of type Binary Set. For example:</p> <p> <code>"BS": ["U3Vubnk=", "UmFpbnk=", "U25vd3k="]</code> </p>',
            }),
          ]),
        ),
        M: Type.Optional(
          Type.Intersect([
            Type.Ref('MapAttributeValueSchema'),
            Type.Any({
              description:
                '<p>An attribute of type Map. For example:</p> <p> <code>"M": {"Name": {"S": "Joe"}, "Age": {"N": "35"}}</code> </p>',
            }),
          ]),
        ),
        L: Type.Optional(
          Type.Intersect([
            Type.Ref('ListAttributeValueSchema'),
            Type.Any({
              description:
                '<p>An attribute of type List. For example:</p> <p> <code>"L": [ {"S": "Cookies"} , {"S": "Coffee"}, {"N": "3.14159"}]</code> </p>',
            }),
          ]),
        ),
        NULL: Type.Optional(
          Type.Intersect([
            NullAttributeValueSchema,
            Type.Any({
              description:
                '<p>An attribute of type Null. For example:</p> <p> <code>"NULL": true</code> </p>',
            }),
          ]),
        ),
        BOOL: Type.Optional(
          Type.Intersect([
            BooleanAttributeValueSchema,
            Type.Any({
              description:
                '<p>An attribute of type Boolean. For example:</p> <p> <code>"BOOL": true</code> </p>',
            }),
          ]),
        ),
      },
      {
        description:
          '<p>Represents the data for an attribute.</p> <p>Each attribute value is described as a name-value pair. The name is the data type, and the value is the data itself.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.NamingRulesDataTypes.html#HowItWorks.DataTypes">Data Types</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
      },
    ),
  },
  'AttributeValueSchema',
  { ref: 'AttributeValue' },
)

export type AttributeValue = Static<typeof AttributeValueSchema>

export const MapAttributeValueSchema = Type.Cyclic(
  {
    ListAttributeValueSchema: Type.Array(Type.Ref('AttributeValueSchema')),
    AttributeValueSchema: Type.Object(
      {
        S: Type.Optional(
          Type.Intersect([
            StringAttributeValueSchema,
            Type.Any({
              description:
                '<p>An attribute of type String. For example:</p> <p> <code>"S": "Hello"</code> </p>',
            }),
          ]),
        ),
        N: Type.Optional(
          Type.Intersect([
            NumberAttributeValueSchema,
            Type.Any({
              description:
                '<p>An attribute of type Number. For example:</p> <p> <code>"N": "123.45"</code> </p> <p>Numbers are sent across the network to DynamoDB as strings, to maximize compatibility across languages and libraries. However, DynamoDB treats them as number type attributes for mathematical operations.</p>',
            }),
          ]),
        ),
        B: Type.Optional(
          Type.Intersect([
            BinaryAttributeValueSchema,
            Type.Any({
              description:
                '<p>An attribute of type Binary. For example:</p> <p> <code>"B": "dGhpcyB0ZXh0IGlzIGJhc2U2NC1lbmNvZGVk"</code> </p>',
            }),
          ]),
        ),
        SS: Type.Optional(
          Type.Intersect([
            StringSetAttributeValueSchema,
            Type.Any({
              description:
                '<p>An attribute of type String Set. For example:</p> <p> <code>"SS": ["Giraffe", "Hippo" ,"Zebra"]</code> </p>',
            }),
          ]),
        ),
        NS: Type.Optional(
          Type.Intersect([
            NumberSetAttributeValueSchema,
            Type.Any({
              description:
                '<p>An attribute of type Number Set. For example:</p> <p> <code>"NS": ["42.2", "-19", "7.5", "3.14"]</code> </p> <p>Numbers are sent across the network to DynamoDB as strings, to maximize compatibility across languages and libraries. However, DynamoDB treats them as number type attributes for mathematical operations.</p>',
            }),
          ]),
        ),
        BS: Type.Optional(
          Type.Intersect([
            BinarySetAttributeValueSchema,
            Type.Any({
              description:
                '<p>An attribute of type Binary Set. For example:</p> <p> <code>"BS": ["U3Vubnk=", "UmFpbnk=", "U25vd3k="]</code> </p>',
            }),
          ]),
        ),
        M: Type.Optional(
          Type.Intersect([
            Type.Ref('MapAttributeValueSchema'),
            Type.Any({
              description:
                '<p>An attribute of type Map. For example:</p> <p> <code>"M": {"Name": {"S": "Joe"}, "Age": {"N": "35"}}</code> </p>',
            }),
          ]),
        ),
        L: Type.Optional(
          Type.Intersect([
            Type.Ref('ListAttributeValueSchema'),
            Type.Any({
              description:
                '<p>An attribute of type List. For example:</p> <p> <code>"L": [ {"S": "Cookies"} , {"S": "Coffee"}, {"N": "3.14159"}]</code> </p>',
            }),
          ]),
        ),
        NULL: Type.Optional(
          Type.Intersect([
            NullAttributeValueSchema,
            Type.Any({
              description:
                '<p>An attribute of type Null. For example:</p> <p> <code>"NULL": true</code> </p>',
            }),
          ]),
        ),
        BOOL: Type.Optional(
          Type.Intersect([
            BooleanAttributeValueSchema,
            Type.Any({
              description:
                '<p>An attribute of type Boolean. For example:</p> <p> <code>"BOOL": true</code> </p>',
            }),
          ]),
        ),
      },
      {
        description:
          '<p>Represents the data for an attribute.</p> <p>Each attribute value is described as a name-value pair. The name is the data type, and the value is the data itself.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.NamingRulesDataTypes.html#HowItWorks.DataTypes">Data Types</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
      },
    ),
    MapAttributeValueSchema: Type.Record(Type.String(), Type.Ref('AttributeValueSchema')),
  },
  'MapAttributeValueSchema',
  { ref: 'MapAttributeValue' },
)

export type MapAttributeValue = Static<typeof MapAttributeValueSchema>

export const ListAttributeValueSchema = Type.Cyclic(
  {
    MapAttributeValueSchema: Type.Record(Type.String(), Type.Ref('AttributeValueSchema')),
    AttributeValueSchema: Type.Object(
      {
        S: Type.Optional(
          Type.Intersect([
            StringAttributeValueSchema,
            Type.Any({
              description:
                '<p>An attribute of type String. For example:</p> <p> <code>"S": "Hello"</code> </p>',
            }),
          ]),
        ),
        N: Type.Optional(
          Type.Intersect([
            NumberAttributeValueSchema,
            Type.Any({
              description:
                '<p>An attribute of type Number. For example:</p> <p> <code>"N": "123.45"</code> </p> <p>Numbers are sent across the network to DynamoDB as strings, to maximize compatibility across languages and libraries. However, DynamoDB treats them as number type attributes for mathematical operations.</p>',
            }),
          ]),
        ),
        B: Type.Optional(
          Type.Intersect([
            BinaryAttributeValueSchema,
            Type.Any({
              description:
                '<p>An attribute of type Binary. For example:</p> <p> <code>"B": "dGhpcyB0ZXh0IGlzIGJhc2U2NC1lbmNvZGVk"</code> </p>',
            }),
          ]),
        ),
        SS: Type.Optional(
          Type.Intersect([
            StringSetAttributeValueSchema,
            Type.Any({
              description:
                '<p>An attribute of type String Set. For example:</p> <p> <code>"SS": ["Giraffe", "Hippo" ,"Zebra"]</code> </p>',
            }),
          ]),
        ),
        NS: Type.Optional(
          Type.Intersect([
            NumberSetAttributeValueSchema,
            Type.Any({
              description:
                '<p>An attribute of type Number Set. For example:</p> <p> <code>"NS": ["42.2", "-19", "7.5", "3.14"]</code> </p> <p>Numbers are sent across the network to DynamoDB as strings, to maximize compatibility across languages and libraries. However, DynamoDB treats them as number type attributes for mathematical operations.</p>',
            }),
          ]),
        ),
        BS: Type.Optional(
          Type.Intersect([
            BinarySetAttributeValueSchema,
            Type.Any({
              description:
                '<p>An attribute of type Binary Set. For example:</p> <p> <code>"BS": ["U3Vubnk=", "UmFpbnk=", "U25vd3k="]</code> </p>',
            }),
          ]),
        ),
        M: Type.Optional(
          Type.Intersect([
            Type.Ref('MapAttributeValueSchema'),
            Type.Any({
              description:
                '<p>An attribute of type Map. For example:</p> <p> <code>"M": {"Name": {"S": "Joe"}, "Age": {"N": "35"}}</code> </p>',
            }),
          ]),
        ),
        L: Type.Optional(
          Type.Intersect([
            Type.Ref('ListAttributeValueSchema'),
            Type.Any({
              description:
                '<p>An attribute of type List. For example:</p> <p> <code>"L": [ {"S": "Cookies"} , {"S": "Coffee"}, {"N": "3.14159"}]</code> </p>',
            }),
          ]),
        ),
        NULL: Type.Optional(
          Type.Intersect([
            NullAttributeValueSchema,
            Type.Any({
              description:
                '<p>An attribute of type Null. For example:</p> <p> <code>"NULL": true</code> </p>',
            }),
          ]),
        ),
        BOOL: Type.Optional(
          Type.Intersect([
            BooleanAttributeValueSchema,
            Type.Any({
              description:
                '<p>An attribute of type Boolean. For example:</p> <p> <code>"BOOL": true</code> </p>',
            }),
          ]),
        ),
      },
      {
        description:
          '<p>Represents the data for an attribute.</p> <p>Each attribute value is described as a name-value pair. The name is the data type, and the value is the data itself.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.NamingRulesDataTypes.html#HowItWorks.DataTypes">Data Types</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
      },
    ),
    ListAttributeValueSchema: Type.Array(Type.Ref('AttributeValueSchema')),
  },
  'ListAttributeValueSchema',
  { ref: 'ListAttributeValue' },
)

export type ListAttributeValue = Static<typeof ListAttributeValueSchema>

export const AttributeMapSchema = Type.Record(Type.String(), AttributeValueSchema, {
  ref: 'AttributeMap',
})

export type AttributeMap = Static<typeof AttributeMapSchema>

export const PositiveLongObjectSchema = Type.Integer({ ref: 'PositiveLongObject', minimum: 1 })

export type PositiveLongObject = Static<typeof PositiveLongObjectSchema>

export const StreamRecordSchema = Type.Object(
  {
    ApproximateCreationDateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description:
            'The approximate date and time when the stream record was created, in <a href="http://www.epochconverter.com/">UNIX epoch time</a> format.',
        }),
      ]),
    ),
    Keys: Type.Optional(
      Type.Intersect([
        AttributeMapSchema,
        Type.Any({
          description: 'The primary key attribute(s) for the DynamoDB item that was modified.',
        }),
      ]),
    ),
    NewImage: Type.Optional(
      Type.Intersect([
        AttributeMapSchema,
        Type.Any({
          description: 'The item in the DynamoDB table as it appeared after it was modified.',
        }),
      ]),
    ),
    OldImage: Type.Optional(
      Type.Intersect([
        AttributeMapSchema,
        Type.Any({
          description: 'The item in the DynamoDB table as it appeared before it was modified.',
        }),
      ]),
    ),
    SequenceNumber: Type.Optional(
      Type.Intersect([
        SequenceNumberSchema,
        Type.Any({ description: 'The sequence number of the stream record.' }),
      ]),
    ),
    SizeBytes: Type.Optional(
      Type.Intersect([
        PositiveLongObjectSchema,
        Type.Any({ description: 'The size of the stream record, in bytes.' }),
      ]),
    ),
    StreamViewType: Type.Optional(
      Type.Intersect([
        StreamViewTypeSchema,
        Type.Any({
          description:
            '<p>The type of data from the modified DynamoDB item that was captured in this stream record:</p> <ul> <li> <p> <code>KEYS_ONLY</code> - only the key attributes of the modified item.</p> </li> <li> <p> <code>NEW_IMAGE</code> - the entire item, as it appeared after it was modified.</p> </li> <li> <p> <code>OLD_IMAGE</code> - the entire item, as it appeared before it was modified.</p> </li> <li> <p> <code>NEW_AND_OLD_IMAGES</code> - both the new and the old item images of the item.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'StreamRecord',
    description:
      'A description of a single data modification that was performed on an item in a DynamoDB table.',
  },
)

export type StreamRecord = Static<typeof StreamRecordSchema>

export const IdentitySchema = Type.Object(
  {
    PrincipalId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A unique identifier for the entity that made the call. For Time To Live, the principalId is "dynamodb.amazonaws.com".',
        }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The type of the identity. For Time To Live, the type is "Service".',
        }),
      ]),
    ),
  },
  {
    ref: 'Identity',
    description: 'Contains details about the type of identity that made the request.',
  },
)

export type Identity = Static<typeof IdentitySchema>

export const RecordSchema = Type.Object(
  {
    eventID: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A globally unique identifier for the event that was recorded in this stream record.',
        }),
      ]),
    ),
    eventName: Type.Optional(
      Type.Intersect([
        OperationTypeSchema,
        Type.Any({
          description:
            "<p>The type of data modification that was performed on the DynamoDB table:</p> <ul> <li> <p> <code>INSERT</code> - a new item was added to the table.</p> </li> <li> <p> <code>MODIFY</code> - one or more of an existing item's attributes were modified.</p> </li> <li> <p> <code>REMOVE</code> - the item was deleted from the table</p> </li> </ul>",
        }),
      ]),
    ),
    eventVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The version number of the stream record format. This number is updated whenever the structure of <code>Record</code> is modified.</p> <p>Client applications must not assume that <code>eventVersion</code> will remain at a particular value, as this number is subject to change at any time. In general, <code>eventVersion</code> will only increase as the low-level DynamoDB Streams API evolves.</p>',
        }),
      ]),
    ),
    eventSource: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The AWS service from which the stream record originated. For DynamoDB Streams, this is <code>aws:dynamodb</code>.',
        }),
      ]),
    ),
    awsRegion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The region in which the <code>GetRecords</code> request was received.',
        }),
      ]),
    ),
    dynamodb: Type.Optional(
      Type.Intersect([
        StreamRecordSchema,
        Type.Any({
          description:
            'The main body of the stream record, containing all of the DynamoDB-specific fields.',
        }),
      ]),
    ),
    userIdentity: Type.Optional(
      Type.Intersect([
        IdentitySchema,
        Type.Any({
          description:
            '<p>Items that are deleted by the Time to Live process after expiration have the following fields: </p> <ul> <li> <p>Records[].userIdentity.type</p> <p>"Service"</p> </li> <li> <p>Records[].userIdentity.principalId</p> <p>"dynamodb.amazonaws.com"</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'Record', description: 'A description of a unique event within a stream.' },
)

export type Record = Static<typeof RecordSchema>

export const RecordListSchema = Type.Array(RecordSchema, { ref: 'RecordList' })

export type RecordList = Static<typeof RecordListSchema>

export const ShardIteratorSchema = Type.String({
  ref: 'ShardIterator',
  minLength: 1,
  maxLength: 2048,
})

export type ShardIterator = Static<typeof ShardIteratorSchema>

export const GetRecordsOutputSchema = Type.Object(
  {
    Records: Type.Optional(
      Type.Intersect([
        RecordListSchema,
        Type.Any({
          description:
            'The stream records from the shard, which were retrieved using the shard iterator.',
        }),
      ]),
    ),
    NextShardIterator: Type.Optional(
      Type.Intersect([
        ShardIteratorSchema,
        Type.Any({
          description:
            'The next position in the shard from which to start sequentially reading stream records. If set to <code>null</code>, the shard has been closed and the requested iterator will not return any more data.',
        }),
      ]),
    ),
  },
  {
    ref: 'GetRecordsOutput',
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
  },
)

export type GetRecordsOutput = Static<typeof GetRecordsOutputSchema>

export const GetRecordsInputSchema = Type.Object(
  {
    ShardIterator: Type.Intersect([
      ShardIteratorSchema,
      Type.Any({
        description:
          'A shard iterator that was retrieved from a previous GetShardIterator operation. This iterator can be used to access the stream records in this shard.',
      }),
    ]),
    Limit: Type.Optional(
      Type.Intersect([
        PositiveIntegerObjectSchema,
        Type.Any({
          description:
            'The maximum number of records to return from the shard. The upper limit is 1000.',
        }),
      ]),
    ),
  },
  {
    ref: 'GetRecordsInput',
    description: 'Represents the input of a <code>GetRecords</code> operation.',
  },
)

export type GetRecordsInput = Static<typeof GetRecordsInputSchema>

export const LimitExceededExceptionSchema = Type.Any({ ref: 'LimitExceededException' })

export type LimitExceededException = Static<typeof LimitExceededExceptionSchema>

export const ExpiredIteratorExceptionSchema = Type.Any({ ref: 'ExpiredIteratorException' })

export type ExpiredIteratorException = Static<typeof ExpiredIteratorExceptionSchema>

export const TrimmedDataAccessExceptionSchema = Type.Any({ ref: 'TrimmedDataAccessException' })

export type TrimmedDataAccessException = Static<typeof TrimmedDataAccessExceptionSchema>

export const GetShardIteratorOutputSchema = Type.Object(
  {
    ShardIterator: Type.Optional(
      Type.Intersect([
        ShardIteratorSchema,
        Type.Any({
          description:
            'The position in the shard from which to start reading stream records sequentially. A shard iterator specifies this position using the sequence number of a stream record in a shard.',
        }),
      ]),
    ),
  },
  {
    ref: 'GetShardIteratorOutput',
    description: 'Represents the output of a <code>GetShardIterator</code> operation.',
    examples: [
      {
        ShardIterator:
          'arn:aws:dynamodb:us-west-2:111122223333:table/Forum/stream/2015-05-20T20:51:10.252|1|AAAAAAAAAAEvJp6D+zaQ...  <remaining characters omitted> ...',
      },
    ],
  },
)

export type GetShardIteratorOutput = Static<typeof GetShardIteratorOutputSchema>

export const ShardIteratorTypeSchema = Type.Union(
  [
    Type.Literal('TRIM_HORIZON'),
    Type.Literal('LATEST'),
    Type.Literal('AT_SEQUENCE_NUMBER'),
    Type.Literal('AFTER_SEQUENCE_NUMBER'),
  ],
  { ref: 'ShardIteratorType' },
)

export type ShardIteratorType = Static<typeof ShardIteratorTypeSchema>

export const GetShardIteratorInputSchema = Type.Object(
  {
    StreamArn: Type.Intersect([
      StreamArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) for the stream.' }),
    ]),
    ShardId: Type.Intersect([
      ShardIdSchema,
      Type.Any({
        description:
          'The identifier of the shard. The iterator will be returned for this shard ID.',
      }),
    ]),
    ShardIteratorType: Type.Intersect([
      ShardIteratorTypeSchema,
      Type.Any({
        description:
          '<p>Determines how the shard iterator is used to start reading stream records from the shard:</p> <ul> <li> <p> <code>AT_SEQUENCE_NUMBER</code> - Start reading exactly from the position denoted by a specific sequence number.</p> </li> <li> <p> <code>AFTER_SEQUENCE_NUMBER</code> - Start reading right after the position denoted by a specific sequence number.</p> </li> <li> <p> <code>TRIM_HORIZON</code> - Start reading at the last (untrimmed) stream record, which is the oldest record in the shard. In DynamoDB Streams, there is a 24 hour limit on data retention. Stream records whose age exceeds this limit are subject to removal (trimming) from the stream.</p> </li> <li> <p> <code>LATEST</code> - Start reading just after the most recent stream record in the shard, so that you always read the most recent data in the shard.</p> </li> </ul>',
      }),
    ]),
    SequenceNumber: Type.Optional(
      Type.Intersect([
        SequenceNumberSchema,
        Type.Any({
          description:
            'The sequence number of a stream record in the shard from which to start reading.',
        }),
      ]),
    ),
  },
  {
    ref: 'GetShardIteratorInput',
    description: 'Represents the input of a <code>GetShardIterator</code> operation.',
  },
)

export type GetShardIteratorInput = Static<typeof GetShardIteratorInputSchema>

export const StreamSchema = Type.Object(
  {
    StreamArn: Type.Optional(
      Type.Intersect([
        StreamArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) for the stream.' }),
      ]),
    ),
    TableName: Type.Optional(
      Type.Intersect([
        TableNameSchema,
        Type.Any({ description: 'The DynamoDB table with which the stream is associated.' }),
      ]),
    ),
    StreamLabel: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>A timestamp, in ISO 8601 format, for this stream.</p> <p>Note that <code>LatestStreamLabel</code> is not a unique identifier for the stream, because it is possible that a stream from another table might have the same timestamp. However, the combination of the following three elements is guaranteed to be unique:</p> <ul> <li> <p>the AWS customer ID.</p> </li> <li> <p>the table name</p> </li> <li> <p>the <code>StreamLabel</code> </p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'Stream', description: 'Represents all of the data describing a particular stream.' },
)

export type Stream = Static<typeof StreamSchema>

export const StreamListSchema = Type.Array(StreamSchema, { ref: 'StreamList' })

export type StreamList = Static<typeof StreamListSchema>

export const ListStreamsOutputSchema = Type.Object(
  {
    Streams: Type.Optional(
      Type.Intersect([
        StreamListSchema,
        Type.Any({
          description:
            'A list of stream descriptors associated with the current account and endpoint.',
        }),
      ]),
    ),
    LastEvaluatedStreamArn: Type.Optional(
      Type.Intersect([
        StreamArnSchema,
        Type.Any({
          description:
            '<p>The stream ARN of the item where the operation stopped, inclusive of the previous result set. Use this value to start a new operation, excluding this value in the new request.</p> <p>If <code>LastEvaluatedStreamArn</code> is empty, then the "last page" of results has been processed and there is no more data to be retrieved.</p> <p>If <code>LastEvaluatedStreamArn</code> is not empty, it does not necessarily mean that there is more data in the result set. The only way to know when you have reached the end of the result set is when <code>LastEvaluatedStreamArn</code> is empty.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'ListStreamsOutput',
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
  },
)

export type ListStreamsOutput = Static<typeof ListStreamsOutputSchema>

export const ListStreamsInputSchema = Type.Object(
  {
    TableName: Type.Optional(
      Type.Intersect([
        TableNameSchema,
        Type.Any({
          description:
            'If this parameter is provided, then only the streams associated with this table name are returned.',
        }),
      ]),
    ),
    Limit: Type.Optional(
      Type.Intersect([
        PositiveIntegerObjectSchema,
        Type.Any({
          description: 'The maximum number of streams to return. The upper limit is 100.',
        }),
      ]),
    ),
    ExclusiveStartStreamArn: Type.Optional(
      Type.Intersect([
        StreamArnSchema,
        Type.Any({
          description:
            'The ARN (Amazon Resource Name) of the first item that this operation will evaluate. Use the value that was returned for <code>LastEvaluatedStreamArn</code> in the previous operation. ',
        }),
      ]),
    ),
  },
  {
    ref: 'ListStreamsInput',
    description: 'Represents the input of a <code>ListStreams</code> operation.',
  },
)

export type ListStreamsInput = Static<typeof ListStreamsInputSchema>

export const AttributeNameSchema = Type.String({ ref: 'AttributeName', maxLength: 65535 })

export type AttributeName = Static<typeof AttributeNameSchema>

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
