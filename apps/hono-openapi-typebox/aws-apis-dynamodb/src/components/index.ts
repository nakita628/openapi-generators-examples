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

export const BatchStatementErrorCodeEnumSchema = Type.Union(
  [
    Type.Literal('ConditionalCheckFailed'),
    Type.Literal('ItemCollectionSizeLimitExceeded'),
    Type.Literal('RequestLimitExceeded'),
    Type.Literal('ValidationError'),
    Type.Literal('ProvisionedThroughputExceeded'),
    Type.Literal('TransactionConflict'),
    Type.Literal('ThrottlingError'),
    Type.Literal('InternalServerError'),
    Type.Literal('ResourceNotFound'),
    Type.Literal('AccessDenied'),
    Type.Literal('DuplicateItem'),
  ],
  { ref: 'BatchStatementErrorCodeEnum' },
)

export type BatchStatementErrorCodeEnum = Static<typeof BatchStatementErrorCodeEnumSchema>

export const StringSchema = Type.String({ ref: 'String' })

export type String = Static<typeof StringSchema>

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

export const BatchStatementErrorSchema = Type.Object(
  {
    Code: Type.Optional(
      Type.Intersect([
        BatchStatementErrorCodeEnumSchema,
        Type.Any({
          description: ' The error code associated with the failed PartiQL batch statement. ',
        }),
      ]),
    ),
    Message: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: ' The error message associated with the PartiQL batch response. ',
        }),
      ]),
    ),
    Item: Type.Optional(
      Type.Intersect([
        AttributeMapSchema,
        Type.Any({
          description:
            'The item which caused the condition check to fail. This will be set if ReturnValuesOnConditionCheckFailure is specified as <code>ALL_OLD</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'BatchStatementError',
    description: ' An error associated with a statement in a PartiQL batch that was run. ',
  },
)

export type BatchStatementError = Static<typeof BatchStatementErrorSchema>

export const TableNameSchema = Type.String({
  ref: 'TableName',
  pattern: '[a-zA-Z0-9_.-]+',
  minLength: 3,
  maxLength: 255,
})

export type TableName = Static<typeof TableNameSchema>

export const BatchStatementResponseSchema = Type.Object(
  {
    Error: Type.Optional(
      Type.Intersect([
        BatchStatementErrorSchema,
        Type.Any({ description: ' The error associated with a failed PartiQL batch statement. ' }),
      ]),
    ),
    TableName: Type.Optional(
      Type.Intersect([
        TableNameSchema,
        Type.Any({
          description: ' The table name associated with a failed PartiQL batch statement. ',
        }),
      ]),
    ),
    Item: Type.Optional(
      Type.Intersect([
        AttributeMapSchema,
        Type.Any({ description: ' A DynamoDB item associated with a BatchStatementResponse ' }),
      ]),
    ),
  },
  { ref: 'BatchStatementResponse', description: ' A PartiQL batch statement response.. ' },
)

export type BatchStatementResponse = Static<typeof BatchStatementResponseSchema>

export const PartiQLBatchResponseSchema = Type.Array(BatchStatementResponseSchema, {
  ref: 'PartiQLBatchResponse',
})

export type PartiQLBatchResponse = Static<typeof PartiQLBatchResponseSchema>

export const ConsumedCapacityUnitsSchema = Type.Number({ ref: 'ConsumedCapacityUnits' })

export type ConsumedCapacityUnits = Static<typeof ConsumedCapacityUnitsSchema>

export const CapacitySchema = Type.Object(
  {
    ReadCapacityUnits: Type.Optional(
      Type.Intersect([
        ConsumedCapacityUnitsSchema,
        Type.Any({
          description: 'The total number of read capacity units consumed on a table or an index.',
        }),
      ]),
    ),
    WriteCapacityUnits: Type.Optional(
      Type.Intersect([
        ConsumedCapacityUnitsSchema,
        Type.Any({
          description: 'The total number of write capacity units consumed on a table or an index.',
        }),
      ]),
    ),
    CapacityUnits: Type.Optional(
      Type.Intersect([
        ConsumedCapacityUnitsSchema,
        Type.Any({
          description: 'The total number of capacity units consumed on a table or an index.',
        }),
      ]),
    ),
  },
  {
    ref: 'Capacity',
    description:
      'Represents the amount of provisioned throughput capacity consumed on a table or an index.',
  },
)

export type Capacity = Static<typeof CapacitySchema>

export const SecondaryIndexesCapacityMapSchema = Type.Record(Type.String(), CapacitySchema, {
  ref: 'SecondaryIndexesCapacityMap',
})

export type SecondaryIndexesCapacityMap = Static<typeof SecondaryIndexesCapacityMapSchema>

export const ConsumedCapacitySchema = Type.Object(
  {
    TableName: Type.Optional(
      Type.Intersect([
        TableNameSchema,
        Type.Any({ description: 'The name of the table that was affected by the operation.' }),
      ]),
    ),
    CapacityUnits: Type.Optional(
      Type.Intersect([
        ConsumedCapacityUnitsSchema,
        Type.Any({ description: 'The total number of capacity units consumed by the operation.' }),
      ]),
    ),
    ReadCapacityUnits: Type.Optional(
      Type.Intersect([
        ConsumedCapacityUnitsSchema,
        Type.Any({
          description: 'The total number of read capacity units consumed by the operation.',
        }),
      ]),
    ),
    WriteCapacityUnits: Type.Optional(
      Type.Intersect([
        ConsumedCapacityUnitsSchema,
        Type.Any({
          description: 'The total number of write capacity units consumed by the operation.',
        }),
      ]),
    ),
    Table: Type.Optional(
      Type.Intersect([
        CapacitySchema,
        Type.Any({
          description: 'The amount of throughput consumed on the table affected by the operation.',
        }),
      ]),
    ),
    LocalSecondaryIndexes: Type.Optional(
      Type.Intersect([
        SecondaryIndexesCapacityMapSchema,
        Type.Any({
          description:
            'The amount of throughput consumed on each local index affected by the operation.',
        }),
      ]),
    ),
    GlobalSecondaryIndexes: Type.Optional(
      Type.Intersect([
        SecondaryIndexesCapacityMapSchema,
        Type.Any({
          description:
            'The amount of throughput consumed on each global index affected by the operation.',
        }),
      ]),
    ),
  },
  {
    ref: 'ConsumedCapacity',
    description:
      'The capacity units consumed by an operation. The data returned includes the total provisioned throughput consumed, along with statistics for the table and any indexes involved in the operation. <code>ConsumedCapacity</code> is only returned if the request asked for it. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/ProvisionedThroughputIntro.html">Provisioned Throughput</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
  },
)

export type ConsumedCapacity = Static<typeof ConsumedCapacitySchema>

export const ConsumedCapacityMultipleSchema = Type.Array(ConsumedCapacitySchema, {
  ref: 'ConsumedCapacityMultiple',
})

export type ConsumedCapacityMultiple = Static<typeof ConsumedCapacityMultipleSchema>

export const BatchExecuteStatementOutputSchema = Type.Object(
  {
    Responses: Type.Optional(
      Type.Intersect([
        PartiQLBatchResponseSchema,
        Type.Any({
          description:
            'The response to each PartiQL statement in the batch. The values of the list are ordered according to the ordering of the request statements.',
        }),
      ]),
    ),
    ConsumedCapacity: Type.Optional(
      Type.Intersect([
        ConsumedCapacityMultipleSchema,
        Type.Any({
          description:
            'The capacity units consumed by the entire operation. The values of the list are ordered according to the ordering of the statements.',
        }),
      ]),
    ),
  },
  { ref: 'BatchExecuteStatementOutput' },
)

export type BatchExecuteStatementOutput = Static<typeof BatchExecuteStatementOutputSchema>

export const PartiQLStatementSchema = Type.String({
  ref: 'PartiQLStatement',
  minLength: 1,
  maxLength: 8192,
})

export type PartiQLStatement = Static<typeof PartiQLStatementSchema>

export const PreparedStatementParametersSchema = Type.Array(AttributeValueSchema, {
  ref: 'PreparedStatementParameters',
  minItems: 1,
})

export type PreparedStatementParameters = Static<typeof PreparedStatementParametersSchema>

export const ConsistentReadSchema = Type.Boolean({ ref: 'ConsistentRead' })

export type ConsistentRead = Static<typeof ConsistentReadSchema>

export const ReturnValuesOnConditionCheckFailureSchema = Type.Union(
  [Type.Literal('ALL_OLD'), Type.Literal('NONE')],
  { ref: 'ReturnValuesOnConditionCheckFailure' },
)

export type ReturnValuesOnConditionCheckFailure = Static<
  typeof ReturnValuesOnConditionCheckFailureSchema
>

export const BatchStatementRequestSchema = Type.Object(
  {
    Statement: Type.Intersect([
      PartiQLStatementSchema,
      Type.Any({ description: ' A valid PartiQL statement. ' }),
    ]),
    Parameters: Type.Optional(
      Type.Intersect([
        PreparedStatementParametersSchema,
        Type.Any({
          description: ' The parameters associated with a PartiQL statement in the batch request. ',
        }),
      ]),
    ),
    ConsistentRead: Type.Optional(
      Type.Intersect([
        ConsistentReadSchema,
        Type.Any({ description: ' The read consistency of the PartiQL batch request. ' }),
      ]),
    ),
    ReturnValuesOnConditionCheckFailure: Type.Optional(
      Type.Intersect([
        ReturnValuesOnConditionCheckFailureSchema,
        Type.Any({
          description:
            '<p>An optional parameter that returns the item attributes for a PartiQL batch request operation that failed a condition check.</p> <p>There is no additional cost associated with requesting a return value aside from the small network and processing overhead of receiving a larger response. No read capacity units are consumed.</p>',
        }),
      ]),
    ),
  },
  { ref: 'BatchStatementRequest', description: ' A PartiQL batch statement request. ' },
)

export type BatchStatementRequest = Static<typeof BatchStatementRequestSchema>

export const PartiQLBatchRequestSchema = Type.Array(BatchStatementRequestSchema, {
  ref: 'PartiQLBatchRequest',
  minItems: 1,
  maxItems: 25,
})

export type PartiQLBatchRequest = Static<typeof PartiQLBatchRequestSchema>

export const ReturnConsumedCapacitySchema = Type.Union(
  [Type.Literal('INDEXES'), Type.Literal('TOTAL'), Type.Literal('NONE')],
  {
    ref: 'ReturnConsumedCapacity',
    description:
      '<p>Determines the level of detail about either provisioned or on-demand throughput consumption that is returned in the response:</p> <ul> <li> <p> <code>INDEXES</code> - The response includes the aggregate <code>ConsumedCapacity</code> for the operation, together with <code>ConsumedCapacity</code> for each table and secondary index that was accessed.</p> <p>Note that some operations, such as <code>GetItem</code> and <code>BatchGetItem</code>, do not access any indexes at all. In these cases, specifying <code>INDEXES</code> will only return <code>ConsumedCapacity</code> information for table(s).</p> </li> <li> <p> <code>TOTAL</code> - The response includes only the aggregate <code>ConsumedCapacity</code> for the operation.</p> </li> <li> <p> <code>NONE</code> - No <code>ConsumedCapacity</code> details are included in the response.</p> </li> </ul>',
  },
)

export type ReturnConsumedCapacity = Static<typeof ReturnConsumedCapacitySchema>

export const BatchExecuteStatementInputSchema = Type.Object(
  {
    Statements: Type.Intersect([
      PartiQLBatchRequestSchema,
      Type.Any({ description: 'The list of PartiQL statements representing the batch to run.' }),
    ]),
    ReturnConsumedCapacity: Type.Optional(ReturnConsumedCapacitySchema),
  },
  { ref: 'BatchExecuteStatementInput' },
)

export type BatchExecuteStatementInput = Static<typeof BatchExecuteStatementInputSchema>

export const RequestLimitExceededSchema = Type.Any({ ref: 'RequestLimitExceeded' })

export type RequestLimitExceeded = Static<typeof RequestLimitExceededSchema>

export const InternalServerErrorSchema = Type.Any({ ref: 'InternalServerError' })

export type InternalServerError = Static<typeof InternalServerErrorSchema>

export const ItemListSchema = Type.Array(AttributeMapSchema, { ref: 'ItemList' })

export type ItemList = Static<typeof ItemListSchema>

export const BatchGetResponseMapSchema = Type.Record(Type.String(), ItemListSchema, {
  ref: 'BatchGetResponseMap',
})

export type BatchGetResponseMap = Static<typeof BatchGetResponseMapSchema>

export const KeySchema = Type.Record(Type.String(), AttributeValueSchema, { ref: 'Key' })

export type Key = Static<typeof KeySchema>

export const KeyListSchema = Type.Array(KeySchema, { ref: 'KeyList', minItems: 1, maxItems: 100 })

export type KeyList = Static<typeof KeyListSchema>

export const AttributeNameSchema = Type.String({ ref: 'AttributeName', maxLength: 65535 })

export type AttributeName = Static<typeof AttributeNameSchema>

export const AttributeNameListSchema = Type.Array(AttributeNameSchema, {
  ref: 'AttributeNameList',
  minItems: 1,
})

export type AttributeNameList = Static<typeof AttributeNameListSchema>

export const ProjectionExpressionSchema = Type.String({ ref: 'ProjectionExpression' })

export type ProjectionExpression = Static<typeof ProjectionExpressionSchema>

export const ExpressionAttributeNameMapSchema = Type.Record(Type.String(), AttributeNameSchema, {
  ref: 'ExpressionAttributeNameMap',
})

export type ExpressionAttributeNameMap = Static<typeof ExpressionAttributeNameMapSchema>

export const KeysAndAttributesSchema = Type.Object(
  {
    Keys: Type.Intersect([
      KeyListSchema,
      Type.Any({
        description:
          'The primary key attribute values that define the items and the attributes associated with the items.',
      }),
    ]),
    AttributesToGet: Type.Optional(
      Type.Intersect([
        AttributeNameListSchema,
        Type.Any({
          description:
            'This is a legacy parameter. Use <code>ProjectionExpression</code> instead. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/LegacyConditionalParameters.html">Legacy Conditional Parameters</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
        }),
      ]),
    ),
    ConsistentRead: Type.Optional(
      Type.Intersect([
        ConsistentReadSchema,
        Type.Any({
          description:
            'The consistency of a read operation. If set to <code>true</code>, then a strongly consistent read is used; otherwise, an eventually consistent read is used.',
        }),
      ]),
    ),
    ProjectionExpression: Type.Optional(
      Type.Intersect([
        ProjectionExpressionSchema,
        Type.Any({
          description:
            '<p>A string that identifies one or more attributes to retrieve from the table. These attributes can include scalars, sets, or elements of a JSON document. The attributes in the <code>ProjectionExpression</code> must be separated by commas.</p> <p>If no attribute names are specified, then all attributes will be returned. If any of the requested attributes are not found, they will not appear in the result.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.AccessingItemAttributes.html">Accessing Item Attributes</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
        }),
      ]),
    ),
    ExpressionAttributeNames: Type.Optional(
      Type.Intersect([
        ExpressionAttributeNameMapSchema,
        Type.Any({
          description:
            '<p>One or more substitution tokens for attribute names in an expression. The following are some use cases for using <code>ExpressionAttributeNames</code>:</p> <ul> <li> <p>To access an attribute whose name conflicts with a DynamoDB reserved word.</p> </li> <li> <p>To create a placeholder for repeating occurrences of an attribute name in an expression.</p> </li> <li> <p>To prevent special characters in an attribute name from being misinterpreted in an expression.</p> </li> </ul> <p>Use the <b>#</b> character in an expression to dereference an attribute name. For example, consider the following attribute name:</p> <ul> <li> <p> <code>Percentile</code> </p> </li> </ul> <p>The name of this attribute conflicts with a reserved word, so it cannot be used directly in an expression. (For the complete list of reserved words, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/ReservedWords.html">Reserved Words</a> in the <i>Amazon DynamoDB Developer Guide</i>). To work around this, you could specify the following for <code>ExpressionAttributeNames</code>:</p> <ul> <li> <p> <code>{"#P":"Percentile"}</code> </p> </li> </ul> <p>You could then use this substitution in an expression, as in this example:</p> <ul> <li> <p> <code>#P = :val</code> </p> </li> </ul> <note> <p>Tokens that begin with the <b>:</b> character are <i>expression attribute values</i>, which are placeholders for the actual value at runtime.</p> </note> <p>For more information on expression attribute names, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.AccessingItemAttributes.html">Accessing Item Attributes</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'KeysAndAttributes',
    description:
      '<p>Represents a set of primary keys and, for each key, the attributes to retrieve from the table.</p> <p>For each primary key, you must provide <i>all</i> of the key attributes. For example, with a simple primary key, you only need to provide the partition key. For a composite primary key, you must provide <i>both</i> the partition key and the sort key.</p>',
  },
)

export type KeysAndAttributes = Static<typeof KeysAndAttributesSchema>

export const BatchGetRequestMapSchema = Type.Record(Type.String(), KeysAndAttributesSchema, {
  ref: 'BatchGetRequestMap',
  minProperties: 1,
  maxProperties: 100,
})

export type BatchGetRequestMap = Static<typeof BatchGetRequestMapSchema>

export const BatchGetItemOutputSchema = Type.Object(
  {
    Responses: Type.Optional(
      Type.Intersect([
        BatchGetResponseMapSchema,
        Type.Any({
          description:
            'A map of table name to a list of items. Each object in <code>Responses</code> consists of a table name, along with a map of attribute data consisting of the data type and attribute value.',
        }),
      ]),
    ),
    UnprocessedKeys: Type.Optional(
      Type.Intersect([
        BatchGetRequestMapSchema,
        Type.Any({
          description:
            '<p>A map of tables and their respective keys that were not processed with the current response. The <code>UnprocessedKeys</code> value is in the same form as <code>RequestItems</code>, so the value can be provided directly to a subsequent <code>BatchGetItem</code> operation. For more information, see <code>RequestItems</code> in the Request Parameters section.</p> <p>Each element consists of:</p> <ul> <li> <p> <code>Keys</code> - An array of primary key attribute values that define specific items in the table.</p> </li> <li> <p> <code>ProjectionExpression</code> - One or more attributes to be retrieved from the table or index. By default, all attributes are returned. If a requested attribute is not found, it does not appear in the result.</p> </li> <li> <p> <code>ConsistentRead</code> - The consistency of a read operation. If set to <code>true</code>, then a strongly consistent read is used; otherwise, an eventually consistent read is used.</p> </li> </ul> <p>If there are no unprocessed keys remaining, the response contains an empty <code>UnprocessedKeys</code> map.</p>',
        }),
      ]),
    ),
    ConsumedCapacity: Type.Optional(
      Type.Intersect([
        ConsumedCapacityMultipleSchema,
        Type.Any({
          description:
            '<p>The read capacity units consumed by the entire <code>BatchGetItem</code> operation.</p> <p>Each element consists of:</p> <ul> <li> <p> <code>TableName</code> - The table that consumed the provisioned throughput.</p> </li> <li> <p> <code>CapacityUnits</code> - The total number of capacity units consumed.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'BatchGetItemOutput',
    description: 'Represents the output of a <code>BatchGetItem</code> operation.',
    examples: [
      {
        Responses: {
          Music: [
            { AlbumTitle: { S: 'Somewhat Famous' } },
            { AlbumTitle: { S: 'Blue Sky Blues' } },
            { AlbumTitle: { S: 'Louder Than Ever' } },
          ],
        },
      },
    ],
  },
)

export type BatchGetItemOutput = Static<typeof BatchGetItemOutputSchema>

export const BatchGetItemInputSchema = Type.Object(
  {
    RequestItems: Type.Intersect([
      BatchGetRequestMapSchema,
      Type.Any({
        description:
          '<p>A map of one or more table names and, for each table, a map that describes one or more items to retrieve from that table. Each table name can be used only once per <code>BatchGetItem</code> request.</p> <p>Each element in the map of items to retrieve consists of the following:</p> <ul> <li> <p> <code>ConsistentRead</code> - If <code>true</code>, a strongly consistent read is used; if <code>false</code> (the default), an eventually consistent read is used.</p> </li> <li> <p> <code>ExpressionAttributeNames</code> - One or more substitution tokens for attribute names in the <code>ProjectionExpression</code> parameter. The following are some use cases for using <code>ExpressionAttributeNames</code>:</p> <ul> <li> <p>To access an attribute whose name conflicts with a DynamoDB reserved word.</p> </li> <li> <p>To create a placeholder for repeating occurrences of an attribute name in an expression.</p> </li> <li> <p>To prevent special characters in an attribute name from being misinterpreted in an expression.</p> </li> </ul> <p>Use the <b>#</b> character in an expression to dereference an attribute name. For example, consider the following attribute name:</p> <ul> <li> <p> <code>Percentile</code> </p> </li> </ul> <p>The name of this attribute conflicts with a reserved word, so it cannot be used directly in an expression. (For the complete list of reserved words, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/ReservedWords.html">Reserved Words</a> in the <i>Amazon DynamoDB Developer Guide</i>). To work around this, you could specify the following for <code>ExpressionAttributeNames</code>:</p> <ul> <li> <p> <code>{"#P":"Percentile"}</code> </p> </li> </ul> <p>You could then use this substitution in an expression, as in this example:</p> <ul> <li> <p> <code>#P = :val</code> </p> </li> </ul> <note> <p>Tokens that begin with the <b>:</b> character are <i>expression attribute values</i>, which are placeholders for the actual value at runtime.</p> </note> <p>For more information about expression attribute names, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.AccessingItemAttributes.html">Accessing Item Attributes</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p> </li> <li> <p> <code>Keys</code> - An array of primary key attribute values that define specific items in the table. For each primary key, you must provide <i>all</i> of the key attributes. For example, with a simple primary key, you only need to provide the partition key value. For a composite key, you must provide <i>both</i> the partition key value and the sort key value.</p> </li> <li> <p> <code>ProjectionExpression</code> - A string that identifies one or more attributes to retrieve from the table. These attributes can include scalars, sets, or elements of a JSON document. The attributes in the expression must be separated by commas.</p> <p>If no attribute names are specified, then all attributes are returned. If any of the requested attributes are not found, they do not appear in the result.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.AccessingItemAttributes.html">Accessing Item Attributes</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p> </li> <li> <p> <code>AttributesToGet</code> - This is a legacy parameter. Use <code>ProjectionExpression</code> instead. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/LegacyConditionalParameters.AttributesToGet.html">AttributesToGet</a> in the <i>Amazon DynamoDB Developer Guide</i>. </p> </li> </ul>',
      }),
    ]),
    ReturnConsumedCapacity: Type.Optional(ReturnConsumedCapacitySchema),
  },
  {
    ref: 'BatchGetItemInput',
    description: 'Represents the input of a <code>BatchGetItem</code> operation.',
  },
)

export type BatchGetItemInput = Static<typeof BatchGetItemInputSchema>

export const ProvisionedThroughputExceededExceptionSchema = Type.Any({
  ref: 'ProvisionedThroughputExceededException',
})

export type ProvisionedThroughputExceededException = Static<
  typeof ProvisionedThroughputExceededExceptionSchema
>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const PutItemInputAttributeMapSchema = Type.Record(Type.String(), AttributeValueSchema, {
  ref: 'PutItemInputAttributeMap',
})

export type PutItemInputAttributeMap = Static<typeof PutItemInputAttributeMapSchema>

export const PutRequestSchema = Type.Object(
  {
    Item: Type.Intersect([
      PutItemInputAttributeMapSchema,
      Type.Any({
        description:
          "A map of attribute name to attribute values, representing the primary key of an item to be processed by <code>PutItem</code>. All of the table's primary key attributes must be specified, and their data types must match those of the table's key schema. If any attributes are present in the item that are part of an index key schema for the table, their types must match the index key schema.",
      }),
    ]),
  },
  {
    ref: 'PutRequest',
    description: 'Represents a request to perform a <code>PutItem</code> operation on an item.',
  },
)

export type PutRequest = Static<typeof PutRequestSchema>

export const DeleteRequestSchema = Type.Object(
  {
    Key: Type.Intersect([
      KeySchema,
      Type.Any({
        description:
          "A map of attribute name to attribute values, representing the primary key of the item to delete. All of the table's primary key attributes must be specified, and their data types must match those of the table's key schema.",
      }),
    ]),
  },
  {
    ref: 'DeleteRequest',
    description: 'Represents a request to perform a <code>DeleteItem</code> operation on an item.',
  },
)

export type DeleteRequest = Static<typeof DeleteRequestSchema>

export const WriteRequestSchema = Type.Object(
  {
    PutRequest: Type.Optional(
      Type.Intersect([
        PutRequestSchema,
        Type.Any({ description: 'A request to perform a <code>PutItem</code> operation.' }),
      ]),
    ),
    DeleteRequest: Type.Optional(
      Type.Intersect([
        DeleteRequestSchema,
        Type.Any({ description: 'A request to perform a <code>DeleteItem</code> operation.' }),
      ]),
    ),
  },
  {
    ref: 'WriteRequest',
    description:
      'Represents an operation to perform - either <code>DeleteItem</code> or <code>PutItem</code>. You can only request one of these operations, not both, in a single <code>WriteRequest</code>. If you do need to perform both of these operations, you need to provide two separate <code>WriteRequest</code> objects.',
  },
)

export type WriteRequest = Static<typeof WriteRequestSchema>

export const WriteRequestsSchema = Type.Array(WriteRequestSchema, {
  ref: 'WriteRequests',
  minItems: 1,
  maxItems: 25,
})

export type WriteRequests = Static<typeof WriteRequestsSchema>

export const BatchWriteItemRequestMapSchema = Type.Record(Type.String(), WriteRequestsSchema, {
  ref: 'BatchWriteItemRequestMap',
  minProperties: 1,
  maxProperties: 25,
})

export type BatchWriteItemRequestMap = Static<typeof BatchWriteItemRequestMapSchema>

export const ItemCollectionKeyAttributeMapSchema = Type.Record(
  Type.String(),
  AttributeValueSchema,
  { ref: 'ItemCollectionKeyAttributeMap' },
)

export type ItemCollectionKeyAttributeMap = Static<typeof ItemCollectionKeyAttributeMapSchema>

export const ItemCollectionSizeEstimateBoundSchema = Type.Number({
  ref: 'ItemCollectionSizeEstimateBound',
})

export type ItemCollectionSizeEstimateBound = Static<typeof ItemCollectionSizeEstimateBoundSchema>

export const ItemCollectionSizeEstimateRangeSchema = Type.Array(
  ItemCollectionSizeEstimateBoundSchema,
  { ref: 'ItemCollectionSizeEstimateRange' },
)

export type ItemCollectionSizeEstimateRange = Static<typeof ItemCollectionSizeEstimateRangeSchema>

export const ItemCollectionMetricsSchema = Type.Object(
  {
    ItemCollectionKey: Type.Optional(
      Type.Intersect([
        ItemCollectionKeyAttributeMapSchema,
        Type.Any({
          description:
            'The partition key value of the item collection. This value is the same as the partition key value of the item.',
        }),
      ]),
    ),
    SizeEstimateRangeGB: Type.Optional(
      Type.Intersect([
        ItemCollectionSizeEstimateRangeSchema,
        Type.Any({
          description:
            '<p>An estimate of item collection size, in gigabytes. This value is a two-element array containing a lower bound and an upper bound for the estimate. The estimate includes the size of all the items in the table, plus the size of all attributes projected into all of the local secondary indexes on that table. Use this estimate to measure whether a local secondary index is approaching its size limit.</p> <p>The estimate is subject to change over time; therefore, do not rely on the precision or accuracy of the estimate.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'ItemCollectionMetrics',
    description:
      'Information about item collections, if any, that were affected by the operation. <code>ItemCollectionMetrics</code> is only returned if the request asked for it. If the table does not have any local secondary indexes, this information is not returned in the response.',
  },
)

export type ItemCollectionMetrics = Static<typeof ItemCollectionMetricsSchema>

export const ItemCollectionMetricsMultipleSchema = Type.Array(ItemCollectionMetricsSchema, {
  ref: 'ItemCollectionMetricsMultiple',
})

export type ItemCollectionMetricsMultiple = Static<typeof ItemCollectionMetricsMultipleSchema>

export const ItemCollectionMetricsPerTableSchema = Type.Record(
  Type.String(),
  ItemCollectionMetricsMultipleSchema,
  { ref: 'ItemCollectionMetricsPerTable' },
)

export type ItemCollectionMetricsPerTable = Static<typeof ItemCollectionMetricsPerTableSchema>

export const BatchWriteItemOutputSchema = Type.Object(
  {
    UnprocessedItems: Type.Optional(
      Type.Intersect([
        BatchWriteItemRequestMapSchema,
        Type.Any({
          description:
            "<p>A map of tables and requests against those tables that were not processed. The <code>UnprocessedItems</code> value is in the same form as <code>RequestItems</code>, so you can provide this value directly to a subsequent <code>BatchWriteItem</code> operation. For more information, see <code>RequestItems</code> in the Request Parameters section.</p> <p>Each <code>UnprocessedItems</code> entry consists of a table name and, for that table, a list of operations to perform (<code>DeleteRequest</code> or <code>PutRequest</code>).</p> <ul> <li> <p> <code>DeleteRequest</code> - Perform a <code>DeleteItem</code> operation on the specified item. The item to be deleted is identified by a <code>Key</code> subelement:</p> <ul> <li> <p> <code>Key</code> - A map of primary key attribute values that uniquely identify the item. Each entry in this map consists of an attribute name and an attribute value.</p> </li> </ul> </li> <li> <p> <code>PutRequest</code> - Perform a <code>PutItem</code> operation on the specified item. The item to be put is identified by an <code>Item</code> subelement:</p> <ul> <li> <p> <code>Item</code> - A map of attributes and their values. Each entry in this map consists of an attribute name and an attribute value. Attribute values must not be null; string and binary type attributes must have lengths greater than zero; and set type attributes must not be empty. Requests that contain empty values will be rejected with a <code>ValidationException</code> exception.</p> <p>If you specify any attributes that are part of an index key, then the data types for those attributes must match those of the schema in the table's attribute definition.</p> </li> </ul> </li> </ul> <p>If there are no unprocessed items remaining, the response contains an empty <code>UnprocessedItems</code> map.</p>",
        }),
      ]),
    ),
    ItemCollectionMetrics: Type.Optional(
      Type.Intersect([
        ItemCollectionMetricsPerTableSchema,
        Type.Any({
          description:
            '<p>A list of tables that were processed by <code>BatchWriteItem</code> and, for each table, information about any item collections that were affected by individual <code>DeleteItem</code> or <code>PutItem</code> operations.</p> <p>Each entry consists of the following subelements:</p> <ul> <li> <p> <code>ItemCollectionKey</code> - The partition key value of the item collection. This is the same as the partition key value of the item.</p> </li> <li> <p> <code>SizeEstimateRangeGB</code> - An estimate of item collection size, expressed in GB. This is a two-element array containing a lower bound and an upper bound for the estimate. The estimate includes the size of all the items in the table, plus the size of all attributes projected into all of the local secondary indexes on the table. Use this estimate to measure whether a local secondary index is approaching its size limit.</p> <p>The estimate is subject to change over time; therefore, do not rely on the precision or accuracy of the estimate.</p> </li> </ul>',
        }),
      ]),
    ),
    ConsumedCapacity: Type.Optional(
      Type.Intersect([
        ConsumedCapacityMultipleSchema,
        Type.Any({
          description:
            '<p>The capacity units consumed by the entire <code>BatchWriteItem</code> operation.</p> <p>Each element consists of:</p> <ul> <li> <p> <code>TableName</code> - The table that consumed the provisioned throughput.</p> </li> <li> <p> <code>CapacityUnits</code> - The total number of capacity units consumed.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'BatchWriteItemOutput',
    description: 'Represents the output of a <code>BatchWriteItem</code> operation.',
    examples: [{}],
  },
)

export type BatchWriteItemOutput = Static<typeof BatchWriteItemOutputSchema>

export const ReturnItemCollectionMetricsSchema = Type.Union(
  [Type.Literal('SIZE'), Type.Literal('NONE')],
  { ref: 'ReturnItemCollectionMetrics' },
)

export type ReturnItemCollectionMetrics = Static<typeof ReturnItemCollectionMetricsSchema>

export const BatchWriteItemInputSchema = Type.Object(
  {
    RequestItems: Type.Intersect([
      BatchWriteItemRequestMapSchema,
      Type.Any({
        description:
          "<p>A map of one or more table names and, for each table, a list of operations to be performed (<code>DeleteRequest</code> or <code>PutRequest</code>). Each element in the map consists of the following:</p> <ul> <li> <p> <code>DeleteRequest</code> - Perform a <code>DeleteItem</code> operation on the specified item. The item to be deleted is identified by a <code>Key</code> subelement:</p> <ul> <li> <p> <code>Key</code> - A map of primary key attribute values that uniquely identify the item. Each entry in this map consists of an attribute name and an attribute value. For each primary key, you must provide <i>all</i> of the key attributes. For example, with a simple primary key, you only need to provide a value for the partition key. For a composite primary key, you must provide values for <i>both</i> the partition key and the sort key.</p> </li> </ul> </li> <li> <p> <code>PutRequest</code> - Perform a <code>PutItem</code> operation on the specified item. The item to be put is identified by an <code>Item</code> subelement:</p> <ul> <li> <p> <code>Item</code> - A map of attributes and their values. Each entry in this map consists of an attribute name and an attribute value. Attribute values must not be null; string and binary type attributes must have lengths greater than zero; and set type attributes must not be empty. Requests that contain empty values are rejected with a <code>ValidationException</code> exception.</p> <p>If you specify any attributes that are part of an index key, then the data types for those attributes must match those of the schema in the table's attribute definition.</p> </li> </ul> </li> </ul>",
      }),
    ]),
    ReturnConsumedCapacity: Type.Optional(ReturnConsumedCapacitySchema),
    ReturnItemCollectionMetrics: Type.Optional(
      Type.Intersect([
        ReturnItemCollectionMetricsSchema,
        Type.Any({
          description:
            'Determines whether item collection metrics are returned. If set to <code>SIZE</code>, the response includes statistics about item collections, if any, that were modified during the operation are returned in the response. If set to <code>NONE</code> (the default), no statistics are returned.',
        }),
      ]),
    ),
  },
  {
    ref: 'BatchWriteItemInput',
    description: 'Represents the input of a <code>BatchWriteItem</code> operation.',
  },
)

export type BatchWriteItemInput = Static<typeof BatchWriteItemInputSchema>

export const ItemCollectionSizeLimitExceededExceptionSchema = Type.Any({
  ref: 'ItemCollectionSizeLimitExceededException',
})

export type ItemCollectionSizeLimitExceededException = Static<
  typeof ItemCollectionSizeLimitExceededExceptionSchema
>

export const BackupArnSchema = Type.String({ ref: 'BackupArn', minLength: 37, maxLength: 1024 })

export type BackupArn = Static<typeof BackupArnSchema>

export const BackupNameSchema = Type.String({
  ref: 'BackupName',
  pattern: '[a-zA-Z0-9_.-]+',
  minLength: 3,
  maxLength: 255,
})

export type BackupName = Static<typeof BackupNameSchema>

export const BackupSizeBytesSchema = Type.Integer({ ref: 'BackupSizeBytes', minimum: 0 })

export type BackupSizeBytes = Static<typeof BackupSizeBytesSchema>

export const BackupStatusSchema = Type.Union(
  [Type.Literal('CREATING'), Type.Literal('DELETED'), Type.Literal('AVAILABLE')],
  { ref: 'BackupStatus' },
)

export type BackupStatus = Static<typeof BackupStatusSchema>

export const BackupTypeSchema = Type.Union(
  [Type.Literal('USER'), Type.Literal('SYSTEM'), Type.Literal('AWS_BACKUP')],
  { ref: 'BackupType' },
)

export type BackupType = Static<typeof BackupTypeSchema>

export const BackupCreationDateTimeSchema = Type.String({
  ref: 'BackupCreationDateTime',
  format: 'date-time',
})

export type BackupCreationDateTime = Static<typeof BackupCreationDateTimeSchema>

export const DateSchema = Type.String({ ref: 'Date', format: 'date-time' })

export type Date = Static<typeof DateSchema>

export const BackupDetailsSchema = Type.Object(
  {
    BackupArn: Type.Intersect([
      BackupArnSchema,
      Type.Any({ description: 'ARN associated with the backup.' }),
    ]),
    BackupName: Type.Intersect([
      BackupNameSchema,
      Type.Any({ description: 'Name of the requested backup.' }),
    ]),
    BackupSizeBytes: Type.Optional(
      Type.Intersect([
        BackupSizeBytesSchema,
        Type.Any({
          description:
            'Size of the backup in bytes. DynamoDB updates this value approximately every six hours. Recent changes might not be reflected in this value.',
        }),
      ]),
    ),
    BackupStatus: Type.Intersect([
      BackupStatusSchema,
      Type.Any({
        description: 'Backup can be in one of the following states: CREATING, ACTIVE, DELETED. ',
      }),
    ]),
    BackupType: Type.Intersect([
      BackupTypeSchema,
      Type.Any({
        description:
          '<p>BackupType:</p> <ul> <li> <p> <code>USER</code> - You create and manage these using the on-demand backup feature.</p> </li> <li> <p> <code>SYSTEM</code> - If you delete a table with point-in-time recovery enabled, a <code>SYSTEM</code> backup is automatically created and is retained for 35 days (at no additional cost). System backups allow you to restore the deleted table to the state it was in just before the point of deletion. </p> </li> <li> <p> <code>AWS_BACKUP</code> - On-demand backup created by you from Backup service.</p> </li> </ul>',
      }),
    ]),
    BackupCreationDateTime: Type.Intersect([
      BackupCreationDateTimeSchema,
      Type.Any({
        description:
          'Time at which the backup was created. This is the request time of the backup. ',
      }),
    ]),
    BackupExpiryDateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description:
            'Time at which the automatic on-demand backup created by DynamoDB will expire. This <code>SYSTEM</code> on-demand backup expires automatically 35 days after its creation.',
        }),
      ]),
    ),
  },
  {
    ref: 'BackupDetails',
    description: 'Contains the details of the backup created for the table.',
  },
)

export type BackupDetails = Static<typeof BackupDetailsSchema>

export const CreateBackupOutputSchema = Type.Object(
  {
    BackupDetails: Type.Optional(
      Type.Intersect([
        BackupDetailsSchema,
        Type.Any({ description: 'Contains the details of the backup created for the table.' }),
      ]),
    ),
  },
  { ref: 'CreateBackupOutput' },
)

export type CreateBackupOutput = Static<typeof CreateBackupOutputSchema>

export const CreateBackupInputSchema = Type.Object(
  {
    TableName: Type.Intersect([
      TableNameSchema,
      Type.Any({ description: 'The name of the table.' }),
    ]),
    BackupName: Type.Intersect([
      BackupNameSchema,
      Type.Any({ description: 'Specified name for the backup.' }),
    ]),
  },
  { ref: 'CreateBackupInput' },
)

export type CreateBackupInput = Static<typeof CreateBackupInputSchema>

export const TableNotFoundExceptionSchema = Type.Any({ ref: 'TableNotFoundException' })

export type TableNotFoundException = Static<typeof TableNotFoundExceptionSchema>

export const TableInUseExceptionSchema = Type.Any({ ref: 'TableInUseException' })

export type TableInUseException = Static<typeof TableInUseExceptionSchema>

export const ContinuousBackupsUnavailableExceptionSchema = Type.Any({
  ref: 'ContinuousBackupsUnavailableException',
})

export type ContinuousBackupsUnavailableException = Static<
  typeof ContinuousBackupsUnavailableExceptionSchema
>

export const BackupInUseExceptionSchema = Type.Any({ ref: 'BackupInUseException' })

export type BackupInUseException = Static<typeof BackupInUseExceptionSchema>

export const LimitExceededExceptionSchema = Type.Any({ ref: 'LimitExceededException' })

export type LimitExceededException = Static<typeof LimitExceededExceptionSchema>

export const RegionNameSchema = Type.String({ ref: 'RegionName' })

export type RegionName = Static<typeof RegionNameSchema>

export const ReplicaStatusSchema = Type.Union(
  [
    Type.Literal('CREATING'),
    Type.Literal('CREATION_FAILED'),
    Type.Literal('UPDATING'),
    Type.Literal('DELETING'),
    Type.Literal('ACTIVE'),
    Type.Literal('REGION_DISABLED'),
    Type.Literal('INACCESSIBLE_ENCRYPTION_CREDENTIALS'),
  ],
  { ref: 'ReplicaStatus' },
)

export type ReplicaStatus = Static<typeof ReplicaStatusSchema>

export const ReplicaStatusDescriptionSchema = Type.String({ ref: 'ReplicaStatusDescription' })

export type ReplicaStatusDescription = Static<typeof ReplicaStatusDescriptionSchema>

export const ReplicaStatusPercentProgressSchema = Type.String({
  ref: 'ReplicaStatusPercentProgress',
})

export type ReplicaStatusPercentProgress = Static<typeof ReplicaStatusPercentProgressSchema>

export const KMSMasterKeyIdSchema = Type.String({ ref: 'KMSMasterKeyId' })

export type KMSMasterKeyId = Static<typeof KMSMasterKeyIdSchema>

export const PositiveLongObjectSchema = Type.Integer({ ref: 'PositiveLongObject', minimum: 1 })

export type PositiveLongObject = Static<typeof PositiveLongObjectSchema>

export const ProvisionedThroughputOverrideSchema = Type.Object(
  {
    ReadCapacityUnits: Type.Optional(
      Type.Intersect([
        PositiveLongObjectSchema,
        Type.Any({
          description:
            "Replica-specific read capacity units. If not specified, uses the source table's read capacity settings.",
        }),
      ]),
    ),
  },
  {
    ref: 'ProvisionedThroughputOverride',
    description:
      "Replica-specific provisioned throughput settings. If not specified, uses the source table's provisioned throughput settings.",
  },
)

export type ProvisionedThroughputOverride = Static<typeof ProvisionedThroughputOverrideSchema>

export const IndexNameSchema = Type.String({
  ref: 'IndexName',
  pattern: '[a-zA-Z0-9_.-]+',
  minLength: 3,
  maxLength: 255,
})

export type IndexName = Static<typeof IndexNameSchema>

export const ReplicaGlobalSecondaryIndexDescriptionSchema = Type.Object(
  {
    IndexName: Type.Optional(
      Type.Intersect([
        IndexNameSchema,
        Type.Any({ description: 'The name of the global secondary index.' }),
      ]),
    ),
    ProvisionedThroughputOverride: Type.Optional(
      Type.Intersect([
        ProvisionedThroughputOverrideSchema,
        Type.Any({
          description: "If not described, uses the source table GSI's read capacity settings.",
        }),
      ]),
    ),
  },
  {
    ref: 'ReplicaGlobalSecondaryIndexDescription',
    description: 'Represents the properties of a replica global secondary index.',
  },
)

export type ReplicaGlobalSecondaryIndexDescription = Static<
  typeof ReplicaGlobalSecondaryIndexDescriptionSchema
>

export const ReplicaGlobalSecondaryIndexDescriptionListSchema = Type.Array(
  ReplicaGlobalSecondaryIndexDescriptionSchema,
  { ref: 'ReplicaGlobalSecondaryIndexDescriptionList' },
)

export type ReplicaGlobalSecondaryIndexDescriptionList = Static<
  typeof ReplicaGlobalSecondaryIndexDescriptionListSchema
>

export const TableClassSchema = Type.Union(
  [Type.Literal('STANDARD'), Type.Literal('STANDARD_INFREQUENT_ACCESS')],
  { ref: 'TableClass' },
)

export type TableClass = Static<typeof TableClassSchema>

export const TableClassSummarySchema = Type.Object(
  {
    TableClass: Type.Optional(
      Type.Intersect([
        TableClassSchema,
        Type.Any({
          description:
            'The table class of the specified table. Valid values are <code>STANDARD</code> and <code>STANDARD_INFREQUENT_ACCESS</code>.',
        }),
      ]),
    ),
    LastUpdateDateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The date and time at which the table class was last updated.' }),
      ]),
    ),
  },
  { ref: 'TableClassSummary', description: 'Contains details of the table class.' },
)

export type TableClassSummary = Static<typeof TableClassSummarySchema>

export const ReplicaDescriptionSchema = Type.Object(
  {
    RegionName: Type.Optional(
      Type.Intersect([RegionNameSchema, Type.Any({ description: 'The name of the Region.' })]),
    ),
    ReplicaStatus: Type.Optional(
      Type.Intersect([
        ReplicaStatusSchema,
        Type.Any({
          description:
            '<p>The current state of the replica:</p> <ul> <li> <p> <code>CREATING</code> - The replica is being created.</p> </li> <li> <p> <code>UPDATING</code> - The replica is being updated.</p> </li> <li> <p> <code>DELETING</code> - The replica is being deleted.</p> </li> <li> <p> <code>ACTIVE</code> - The replica is ready for use.</p> </li> <li> <p> <code>REGION_DISABLED</code> - The replica is inaccessible because the Amazon Web Services Region has been disabled.</p> <note> <p>If the Amazon Web Services Region remains inaccessible for more than 20 hours, DynamoDB will remove this replica from the replication group. The replica will not be deleted and replication will stop from and to this region.</p> </note> </li> <li> <p> <code>INACCESSIBLE_ENCRYPTION_CREDENTIALS </code> - The KMS key used to encrypt the table is inaccessible.</p> <note> <p>If the KMS key remains inaccessible for more than 20 hours, DynamoDB will remove this replica from the replication group. The replica will not be deleted and replication will stop from and to this region.</p> </note> </li> </ul>',
        }),
      ]),
    ),
    ReplicaStatusDescription: Type.Optional(
      Type.Intersect([
        ReplicaStatusDescriptionSchema,
        Type.Any({ description: 'Detailed information about the replica status.' }),
      ]),
    ),
    ReplicaStatusPercentProgress: Type.Optional(
      Type.Intersect([
        ReplicaStatusPercentProgressSchema,
        Type.Any({
          description:
            'Specifies the progress of a Create, Update, or Delete action on the replica as a percentage.',
        }),
      ]),
    ),
    KMSMasterKeyId: Type.Optional(
      Type.Intersect([
        KMSMasterKeyIdSchema,
        Type.Any({
          description: 'The KMS key of the replica that will be used for KMS encryption.',
        }),
      ]),
    ),
    ProvisionedThroughputOverride: Type.Optional(
      Type.Intersect([
        ProvisionedThroughputOverrideSchema,
        Type.Any({
          description:
            "Replica-specific provisioned throughput. If not described, uses the source table's provisioned throughput settings.",
        }),
      ]),
    ),
    GlobalSecondaryIndexes: Type.Optional(
      Type.Intersect([
        ReplicaGlobalSecondaryIndexDescriptionListSchema,
        Type.Any({ description: 'Replica-specific global secondary index settings.' }),
      ]),
    ),
    ReplicaInaccessibleDateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description:
            'The time at which the replica was first detected as inaccessible. To determine cause of inaccessibility check the <code>ReplicaStatus</code> property.',
        }),
      ]),
    ),
    ReplicaTableClassSummary: Type.Optional(TableClassSummarySchema),
  },
  { ref: 'ReplicaDescription', description: 'Contains the details of the replica.' },
)

export type ReplicaDescription = Static<typeof ReplicaDescriptionSchema>

export const ReplicaDescriptionListSchema = Type.Array(ReplicaDescriptionSchema, {
  ref: 'ReplicaDescriptionList',
})

export type ReplicaDescriptionList = Static<typeof ReplicaDescriptionListSchema>

export const GlobalTableArnStringSchema = Type.String({ ref: 'GlobalTableArnString' })

export type GlobalTableArnString = Static<typeof GlobalTableArnStringSchema>

export const GlobalTableStatusSchema = Type.Union(
  [
    Type.Literal('CREATING'),
    Type.Literal('ACTIVE'),
    Type.Literal('DELETING'),
    Type.Literal('UPDATING'),
  ],
  { ref: 'GlobalTableStatus' },
)

export type GlobalTableStatus = Static<typeof GlobalTableStatusSchema>

export const GlobalTableDescriptionSchema = Type.Object(
  {
    ReplicationGroup: Type.Optional(
      Type.Intersect([
        ReplicaDescriptionListSchema,
        Type.Any({ description: 'The Regions where the global table has replicas.' }),
      ]),
    ),
    GlobalTableArn: Type.Optional(
      Type.Intersect([
        GlobalTableArnStringSchema,
        Type.Any({ description: 'The unique identifier of the global table.' }),
      ]),
    ),
    CreationDateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The creation time of the global table.' }),
      ]),
    ),
    GlobalTableStatus: Type.Optional(
      Type.Intersect([
        GlobalTableStatusSchema,
        Type.Any({
          description:
            '<p>The current state of the global table:</p> <ul> <li> <p> <code>CREATING</code> - The global table is being created.</p> </li> <li> <p> <code>UPDATING</code> - The global table is being updated.</p> </li> <li> <p> <code>DELETING</code> - The global table is being deleted.</p> </li> <li> <p> <code>ACTIVE</code> - The global table is ready for use.</p> </li> </ul>',
        }),
      ]),
    ),
    GlobalTableName: Type.Optional(
      Type.Intersect([TableNameSchema, Type.Any({ description: 'The global table name.' })]),
    ),
  },
  { ref: 'GlobalTableDescription', description: 'Contains details about the global table.' },
)

export type GlobalTableDescription = Static<typeof GlobalTableDescriptionSchema>

export const CreateGlobalTableOutputSchema = Type.Object(
  {
    GlobalTableDescription: Type.Optional(
      Type.Intersect([
        GlobalTableDescriptionSchema,
        Type.Any({ description: 'Contains the details of the global table.' }),
      ]),
    ),
  },
  { ref: 'CreateGlobalTableOutput' },
)

export type CreateGlobalTableOutput = Static<typeof CreateGlobalTableOutputSchema>

export const ReplicaSchema = Type.Object(
  {
    RegionName: Type.Optional(
      Type.Intersect([
        RegionNameSchema,
        Type.Any({ description: 'The Region where the replica needs to be created.' }),
      ]),
    ),
  },
  { ref: 'Replica', description: 'Represents the properties of a replica.' },
)

export type Replica = Static<typeof ReplicaSchema>

export const ReplicaListSchema = Type.Array(ReplicaSchema, { ref: 'ReplicaList' })

export type ReplicaList = Static<typeof ReplicaListSchema>

export const CreateGlobalTableInputSchema = Type.Object(
  {
    GlobalTableName: Type.Intersect([
      TableNameSchema,
      Type.Any({ description: 'The global table name.' }),
    ]),
    ReplicationGroup: Type.Intersect([
      ReplicaListSchema,
      Type.Any({ description: 'The Regions where the global table needs to be created.' }),
    ]),
  },
  { ref: 'CreateGlobalTableInput' },
)

export type CreateGlobalTableInput = Static<typeof CreateGlobalTableInputSchema>

export const GlobalTableAlreadyExistsExceptionSchema = Type.Any({
  ref: 'GlobalTableAlreadyExistsException',
})

export type GlobalTableAlreadyExistsException = Static<
  typeof GlobalTableAlreadyExistsExceptionSchema
>

export const KeySchemaAttributeNameSchema = Type.String({
  ref: 'KeySchemaAttributeName',
  minLength: 1,
  maxLength: 255,
})

export type KeySchemaAttributeName = Static<typeof KeySchemaAttributeNameSchema>

export const ScalarAttributeTypeSchema = Type.Union(
  [Type.Literal('S'), Type.Literal('N'), Type.Literal('B')],
  { ref: 'ScalarAttributeType' },
)

export type ScalarAttributeType = Static<typeof ScalarAttributeTypeSchema>

export const AttributeDefinitionSchema = Type.Object(
  {
    AttributeName: Type.Intersect([
      KeySchemaAttributeNameSchema,
      Type.Any({ description: 'A name for the attribute.' }),
    ]),
    AttributeType: Type.Intersect([
      ScalarAttributeTypeSchema,
      Type.Any({
        description:
          '<p>The data type for the attribute, where:</p> <ul> <li> <p> <code>S</code> - the attribute is of type String</p> </li> <li> <p> <code>N</code> - the attribute is of type Number</p> </li> <li> <p> <code>B</code> - the attribute is of type Binary</p> </li> </ul>',
      }),
    ]),
  },
  {
    ref: 'AttributeDefinition',
    description: 'Represents an attribute for describing the key schema for the table and indexes.',
  },
)

export type AttributeDefinition = Static<typeof AttributeDefinitionSchema>

export const AttributeDefinitionsSchema = Type.Array(AttributeDefinitionSchema, {
  ref: 'AttributeDefinitions',
})

export type AttributeDefinitions = Static<typeof AttributeDefinitionsSchema>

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

export const TableStatusSchema = Type.Union(
  [
    Type.Literal('CREATING'),
    Type.Literal('UPDATING'),
    Type.Literal('DELETING'),
    Type.Literal('ACTIVE'),
    Type.Literal('INACCESSIBLE_ENCRYPTION_CREDENTIALS'),
    Type.Literal('ARCHIVING'),
    Type.Literal('ARCHIVED'),
  ],
  { ref: 'TableStatus' },
)

export type TableStatus = Static<typeof TableStatusSchema>

export const NonNegativeLongObjectSchema = Type.Integer({
  ref: 'NonNegativeLongObject',
  minimum: 0,
})

export type NonNegativeLongObject = Static<typeof NonNegativeLongObjectSchema>

export const ProvisionedThroughputDescriptionSchema = Type.Object(
  {
    LastIncreaseDateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description:
            'The date and time of the last provisioned throughput increase for this table.',
        }),
      ]),
    ),
    LastDecreaseDateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description:
            'The date and time of the last provisioned throughput decrease for this table.',
        }),
      ]),
    ),
    NumberOfDecreasesToday: Type.Optional(
      Type.Intersect([
        PositiveLongObjectSchema,
        Type.Any({
          description:
            'The number of provisioned throughput decreases for this table during this UTC calendar day. For current maximums on provisioned throughput decreases, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Limits.html">Service, Account, and Table Quotas</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
        }),
      ]),
    ),
    ReadCapacityUnits: Type.Optional(
      Type.Intersect([
        NonNegativeLongObjectSchema,
        Type.Any({
          description:
            'The maximum number of strongly consistent reads consumed per second before DynamoDB returns a <code>ThrottlingException</code>. Eventually consistent reads require less effort than strongly consistent reads, so a setting of 50 <code>ReadCapacityUnits</code> per second provides 100 eventually consistent <code>ReadCapacityUnits</code> per second.',
        }),
      ]),
    ),
    WriteCapacityUnits: Type.Optional(
      Type.Intersect([
        NonNegativeLongObjectSchema,
        Type.Any({
          description:
            'The maximum number of writes consumed per second before DynamoDB returns a <code>ThrottlingException</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'ProvisionedThroughputDescription',
    description:
      'Represents the provisioned throughput settings for the table, consisting of read and write capacity units, along with data about increases and decreases.',
  },
)

export type ProvisionedThroughputDescription = Static<typeof ProvisionedThroughputDescriptionSchema>

export const LongObjectSchema = Type.Integer({ ref: 'LongObject' })

export type LongObject = Static<typeof LongObjectSchema>

export const TableIdSchema = Type.String({
  ref: 'TableId',
  pattern: '[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}',
})

export type TableId = Static<typeof TableIdSchema>

export const BillingModeSchema = Type.Union(
  [Type.Literal('PROVISIONED'), Type.Literal('PAY_PER_REQUEST')],
  { ref: 'BillingMode' },
)

export type BillingMode = Static<typeof BillingModeSchema>

export const BillingModeSummarySchema = Type.Object(
  {
    BillingMode: Type.Optional(
      Type.Intersect([
        BillingModeSchema,
        Type.Any({
          description:
            '<p>Controls how you are charged for read and write throughput and how you manage capacity. This setting can be changed later.</p> <ul> <li> <p> <code>PROVISIONED</code> - Sets the read/write capacity mode to <code>PROVISIONED</code>. We recommend using <code>PROVISIONED</code> for predictable workloads.</p> </li> <li> <p> <code>PAY_PER_REQUEST</code> - Sets the read/write capacity mode to <code>PAY_PER_REQUEST</code>. We recommend using <code>PAY_PER_REQUEST</code> for unpredictable workloads. </p> </li> </ul>',
        }),
      ]),
    ),
    LastUpdateToPayPerRequestDateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description:
            'Represents the time when <code>PAY_PER_REQUEST</code> was last set as the read/write capacity mode.',
        }),
      ]),
    ),
  },
  {
    ref: 'BillingModeSummary',
    description:
      '<p>Contains the details for the read/write capacity mode. This page talks about <code>PROVISIONED</code> and <code>PAY_PER_REQUEST</code> billing modes. For more information about these modes, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.ReadWriteCapacityMode.html">Read/write capacity mode</a>.</p> <note> <p>You may need to switch to on-demand mode at least once in order to return a <code>BillingModeSummary</code> response.</p> </note>',
  },
)

export type BillingModeSummary = Static<typeof BillingModeSummarySchema>

export const ProjectionTypeSchema = Type.Union(
  [Type.Literal('ALL'), Type.Literal('KEYS_ONLY'), Type.Literal('INCLUDE')],
  { ref: 'ProjectionType' },
)

export type ProjectionType = Static<typeof ProjectionTypeSchema>

export const NonKeyAttributeNameSchema = Type.String({
  ref: 'NonKeyAttributeName',
  minLength: 1,
  maxLength: 255,
})

export type NonKeyAttributeName = Static<typeof NonKeyAttributeNameSchema>

export const NonKeyAttributeNameListSchema = Type.Array(NonKeyAttributeNameSchema, {
  ref: 'NonKeyAttributeNameList',
  minItems: 1,
  maxItems: 20,
})

export type NonKeyAttributeNameList = Static<typeof NonKeyAttributeNameListSchema>

export const ProjectionSchema = Type.Object(
  {
    ProjectionType: Type.Optional(
      Type.Intersect([
        ProjectionTypeSchema,
        Type.Any({
          description:
            '<p>The set of attributes that are projected into the index:</p> <ul> <li> <p> <code>KEYS_ONLY</code> - Only the index and primary keys are projected into the index.</p> </li> <li> <p> <code>INCLUDE</code> - In addition to the attributes described in <code>KEYS_ONLY</code>, the secondary index will include other non-key attributes that you specify.</p> </li> <li> <p> <code>ALL</code> - All of the table attributes are projected into the index.</p> </li> </ul>',
        }),
      ]),
    ),
    NonKeyAttributes: Type.Optional(
      Type.Intersect([
        NonKeyAttributeNameListSchema,
        Type.Any({
          description:
            '<p>Represents the non-key attribute names which will be projected into the index.</p> <p>For local secondary indexes, the total count of <code>NonKeyAttributes</code> summed across all of the local secondary indexes, must not exceed 100. If you project the same attribute into two different indexes, this counts as two distinct attributes when determining the total.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'Projection',
    description:
      'Represents attributes that are copied (projected) from the table into an index. These are in addition to the primary key attributes and index key attributes, which are automatically projected.',
  },
)

export type Projection = Static<typeof ProjectionSchema>

export const LocalSecondaryIndexDescriptionSchema = Type.Object(
  {
    IndexName: Type.Optional(
      Type.Intersect([
        IndexNameSchema,
        Type.Any({ description: 'Represents the name of the local secondary index.' }),
      ]),
    ),
    KeySchema: Type.Optional(
      Type.Intersect([
        KeySchemaSchema,
        Type.Any({
          description:
            '<p>The complete key schema for the local secondary index, consisting of one or more pairs of attribute names and key types:</p> <ul> <li> <p> <code>HASH</code> - partition key</p> </li> <li> <p> <code>RANGE</code> - sort key</p> </li> </ul> <note> <p>The partition key of an item is also known as its <i>hash attribute</i>. The term "hash attribute" derives from DynamoDB\'s usage of an internal hash function to evenly distribute data items across partitions, based on their partition key values.</p> <p>The sort key of an item is also known as its <i>range attribute</i>. The term "range attribute" derives from the way DynamoDB stores items with the same partition key physically close together, in sorted order by the sort key value.</p> </note>',
        }),
      ]),
    ),
    Projection: Type.Optional(
      Type.Intersect([
        ProjectionSchema,
        Type.Any({
          description:
            'Represents attributes that are copied (projected) from the table into the global secondary index. These are in addition to the primary key attributes and index key attributes, which are automatically projected. ',
        }),
      ]),
    ),
    IndexSizeBytes: Type.Optional(
      Type.Intersect([
        LongObjectSchema,
        Type.Any({
          description:
            'The total size of the specified index, in bytes. DynamoDB updates this value approximately every six hours. Recent changes might not be reflected in this value.',
        }),
      ]),
    ),
    ItemCount: Type.Optional(
      Type.Intersect([
        LongObjectSchema,
        Type.Any({
          description:
            'The number of items in the specified index. DynamoDB updates this value approximately every six hours. Recent changes might not be reflected in this value.',
        }),
      ]),
    ),
    IndexArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) that uniquely identifies the index.',
        }),
      ]),
    ),
  },
  {
    ref: 'LocalSecondaryIndexDescription',
    description: 'Represents the properties of a local secondary index.',
  },
)

export type LocalSecondaryIndexDescription = Static<typeof LocalSecondaryIndexDescriptionSchema>

export const LocalSecondaryIndexDescriptionListSchema = Type.Array(
  LocalSecondaryIndexDescriptionSchema,
  { ref: 'LocalSecondaryIndexDescriptionList' },
)

export type LocalSecondaryIndexDescriptionList = Static<
  typeof LocalSecondaryIndexDescriptionListSchema
>

export const IndexStatusSchema = Type.Union(
  [
    Type.Literal('CREATING'),
    Type.Literal('UPDATING'),
    Type.Literal('DELETING'),
    Type.Literal('ACTIVE'),
  ],
  { ref: 'IndexStatus' },
)

export type IndexStatus = Static<typeof IndexStatusSchema>

export const BackfillingSchema = Type.Boolean({ ref: 'Backfilling' })

export type Backfilling = Static<typeof BackfillingSchema>

export const GlobalSecondaryIndexDescriptionSchema = Type.Object(
  {
    IndexName: Type.Optional(
      Type.Intersect([
        IndexNameSchema,
        Type.Any({ description: 'The name of the global secondary index.' }),
      ]),
    ),
    KeySchema: Type.Optional(
      Type.Intersect([
        KeySchemaSchema,
        Type.Any({
          description:
            '<p>The complete key schema for a global secondary index, which consists of one or more pairs of attribute names and key types:</p> <ul> <li> <p> <code>HASH</code> - partition key</p> </li> <li> <p> <code>RANGE</code> - sort key</p> </li> </ul> <note> <p>The partition key of an item is also known as its <i>hash attribute</i>. The term "hash attribute" derives from DynamoDB\'s usage of an internal hash function to evenly distribute data items across partitions, based on their partition key values.</p> <p>The sort key of an item is also known as its <i>range attribute</i>. The term "range attribute" derives from the way DynamoDB stores items with the same partition key physically close together, in sorted order by the sort key value.</p> </note>',
        }),
      ]),
    ),
    Projection: Type.Optional(
      Type.Intersect([
        ProjectionSchema,
        Type.Any({
          description:
            'Represents attributes that are copied (projected) from the table into the global secondary index. These are in addition to the primary key attributes and index key attributes, which are automatically projected. ',
        }),
      ]),
    ),
    IndexStatus: Type.Optional(
      Type.Intersect([
        IndexStatusSchema,
        Type.Any({
          description:
            '<p>The current state of the global secondary index:</p> <ul> <li> <p> <code>CREATING</code> - The index is being created.</p> </li> <li> <p> <code>UPDATING</code> - The index is being updated.</p> </li> <li> <p> <code>DELETING</code> - The index is being deleted.</p> </li> <li> <p> <code>ACTIVE</code> - The index is ready for use.</p> </li> </ul>',
        }),
      ]),
    ),
    Backfilling: Type.Optional(
      Type.Intersect([
        BackfillingSchema,
        Type.Any({
          description:
            "<p>Indicates whether the index is currently backfilling. <i>Backfilling</i> is the process of reading items from the table and determining whether they can be added to the index. (Not all items will qualify: For example, a partition key cannot have any duplicate values.) If an item can be added to the index, DynamoDB will do so. After all items have been processed, the backfilling operation is complete and <code>Backfilling</code> is false.</p> <p>You can delete an index that is being created during the <code>Backfilling</code> phase when <code>IndexStatus</code> is set to CREATING and <code>Backfilling</code> is true. You can't delete the index that is being created when <code>IndexStatus</code> is set to CREATING and <code>Backfilling</code> is false. </p> <note> <p>For indexes that were created during a <code>CreateTable</code> operation, the <code>Backfilling</code> attribute does not appear in the <code>DescribeTable</code> output.</p> </note>",
        }),
      ]),
    ),
    ProvisionedThroughput: Type.Optional(
      Type.Intersect([
        ProvisionedThroughputDescriptionSchema,
        Type.Any({
          description:
            '<p>Represents the provisioned throughput settings for the specified global secondary index.</p> <p>For current minimum and maximum provisioned throughput values, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Limits.html">Service, Account, and Table Quotas</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
        }),
      ]),
    ),
    IndexSizeBytes: Type.Optional(
      Type.Intersect([
        LongObjectSchema,
        Type.Any({
          description:
            'The total size of the specified index, in bytes. DynamoDB updates this value approximately every six hours. Recent changes might not be reflected in this value.',
        }),
      ]),
    ),
    ItemCount: Type.Optional(
      Type.Intersect([
        LongObjectSchema,
        Type.Any({
          description:
            'The number of items in the specified index. DynamoDB updates this value approximately every six hours. Recent changes might not be reflected in this value.',
        }),
      ]),
    ),
    IndexArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) that uniquely identifies the index.',
        }),
      ]),
    ),
  },
  {
    ref: 'GlobalSecondaryIndexDescription',
    description: 'Represents the properties of a global secondary index.',
  },
)

export type GlobalSecondaryIndexDescription = Static<typeof GlobalSecondaryIndexDescriptionSchema>

export const GlobalSecondaryIndexDescriptionListSchema = Type.Array(
  GlobalSecondaryIndexDescriptionSchema,
  { ref: 'GlobalSecondaryIndexDescriptionList' },
)

export type GlobalSecondaryIndexDescriptionList = Static<
  typeof GlobalSecondaryIndexDescriptionListSchema
>

export const StreamEnabledSchema = Type.Boolean({ ref: 'StreamEnabled' })

export type StreamEnabled = Static<typeof StreamEnabledSchema>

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

export const StreamSpecificationSchema = Type.Object(
  {
    StreamEnabled: Type.Intersect([
      StreamEnabledSchema,
      Type.Any({
        description:
          'Indicates whether DynamoDB Streams is enabled (true) or disabled (false) on the table.',
      }),
    ]),
    StreamViewType: Type.Optional(
      Type.Intersect([
        StreamViewTypeSchema,
        Type.Any({
          description:
            '<p> When an item in the table is modified, <code>StreamViewType</code> determines what information is written to the stream for this table. Valid values for <code>StreamViewType</code> are:</p> <ul> <li> <p> <code>KEYS_ONLY</code> - Only the key attributes of the modified item are written to the stream.</p> </li> <li> <p> <code>NEW_IMAGE</code> - The entire item, as it appears after it was modified, is written to the stream.</p> </li> <li> <p> <code>OLD_IMAGE</code> - The entire item, as it appeared before it was modified, is written to the stream.</p> </li> <li> <p> <code>NEW_AND_OLD_IMAGES</code> - Both the new and the old item images of the item are written to the stream.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'StreamSpecification',
    description: 'Represents the DynamoDB Streams configuration for a table in DynamoDB.',
  },
)

export type StreamSpecification = Static<typeof StreamSpecificationSchema>

export const StreamArnSchema = Type.String({ ref: 'StreamArn', minLength: 37, maxLength: 1024 })

export type StreamArn = Static<typeof StreamArnSchema>

export const TableArnSchema = Type.String({ ref: 'TableArn' })

export type TableArn = Static<typeof TableArnSchema>

export const RestoreInProgressSchema = Type.Boolean({ ref: 'RestoreInProgress' })

export type RestoreInProgress = Static<typeof RestoreInProgressSchema>

export const RestoreSummarySchema = Type.Object(
  {
    SourceBackupArn: Type.Optional(
      Type.Intersect([
        BackupArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the backup from which the table was restored.',
        }),
      ]),
    ),
    SourceTableArn: Type.Optional(
      Type.Intersect([
        TableArnSchema,
        Type.Any({
          description: 'The ARN of the source table of the backup that is being restored.',
        }),
      ]),
    ),
    RestoreDateTime: Type.Intersect([
      DateSchema,
      Type.Any({ description: 'Point in time or source backup time.' }),
    ]),
    RestoreInProgress: Type.Intersect([
      RestoreInProgressSchema,
      Type.Any({ description: 'Indicates if a restore is in progress or not.' }),
    ]),
  },
  { ref: 'RestoreSummary', description: 'Contains details for the restore.' },
)

export type RestoreSummary = Static<typeof RestoreSummarySchema>

export const SSEStatusSchema = Type.Union(
  [
    Type.Literal('ENABLING'),
    Type.Literal('ENABLED'),
    Type.Literal('DISABLING'),
    Type.Literal('DISABLED'),
    Type.Literal('UPDATING'),
  ],
  { ref: 'SSEStatus' },
)

export type SSEStatus = Static<typeof SSEStatusSchema>

export const SSETypeSchema = Type.Union([Type.Literal('AES256'), Type.Literal('KMS')], {
  ref: 'SSEType',
})

export type SSEType = Static<typeof SSETypeSchema>

export const KMSMasterKeyArnSchema = Type.String({ ref: 'KMSMasterKeyArn' })

export type KMSMasterKeyArn = Static<typeof KMSMasterKeyArnSchema>

export const SSEDescriptionSchema = Type.Object(
  {
    Status: Type.Optional(
      Type.Intersect([
        SSEStatusSchema,
        Type.Any({
          description:
            '<p>Represents the current state of server-side encryption. The only supported values are:</p> <ul> <li> <p> <code>ENABLED</code> - Server-side encryption is enabled.</p> </li> <li> <p> <code>UPDATING</code> - Server-side encryption is being updated.</p> </li> </ul>',
        }),
      ]),
    ),
    SSEType: Type.Optional(
      Type.Intersect([
        SSETypeSchema,
        Type.Any({
          description:
            '<p>Server-side encryption type. The only supported value is:</p> <ul> <li> <p> <code>KMS</code> - Server-side encryption that uses Key Management Service. The key is stored in your account and is managed by KMS (KMS charges apply).</p> </li> </ul>',
        }),
      ]),
    ),
    KMSMasterKeyArn: Type.Optional(
      Type.Intersect([
        KMSMasterKeyArnSchema,
        Type.Any({ description: 'The KMS key ARN used for the KMS encryption.' }),
      ]),
    ),
    InaccessibleEncryptionDateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description:
            "Indicates the time, in UNIX epoch date format, when DynamoDB detected that the table's KMS key was inaccessible. This attribute will automatically be cleared when DynamoDB detects that the table's KMS key is accessible again. DynamoDB will initiate the table archival process when table's KMS key remains inaccessible for more than seven days from this date.",
        }),
      ]),
    ),
  },
  {
    ref: 'SSEDescription',
    description: 'The description of the server-side encryption status on the specified table.',
  },
)

export type SSEDescription = Static<typeof SSEDescriptionSchema>

export const ArchivalReasonSchema = Type.String({ ref: 'ArchivalReason' })

export type ArchivalReason = Static<typeof ArchivalReasonSchema>

export const ArchivalSummarySchema = Type.Object(
  {
    ArchivalDateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description:
            'The date and time when table archival was initiated by DynamoDB, in UNIX epoch time format.',
        }),
      ]),
    ),
    ArchivalReason: Type.Optional(
      Type.Intersect([
        ArchivalReasonSchema,
        Type.Any({
          description:
            "<p>The reason DynamoDB archived the table. Currently, the only possible value is:</p> <ul> <li> <p> <code>INACCESSIBLE_ENCRYPTION_CREDENTIALS</code> - The table was archived due to the table's KMS key being inaccessible for more than seven days. An On-Demand backup was created at the archival time.</p> </li> </ul>",
        }),
      ]),
    ),
    ArchivalBackupArn: Type.Optional(
      Type.Intersect([
        BackupArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the backup the table was archived to, when applicable in the archival reason. If you wish to restore this backup to the same table name, you will need to delete the original table.',
        }),
      ]),
    ),
  },
  { ref: 'ArchivalSummary', description: 'Contains details of a table archival operation.' },
)

export type ArchivalSummary = Static<typeof ArchivalSummarySchema>

export const DeletionProtectionEnabledSchema = Type.Boolean({ ref: 'DeletionProtectionEnabled' })

export type DeletionProtectionEnabled = Static<typeof DeletionProtectionEnabledSchema>

export const TableDescriptionSchema = Type.Object(
  {
    AttributeDefinitions: Type.Optional(
      Type.Intersect([
        AttributeDefinitionsSchema,
        Type.Any({
          description:
            '<p>An array of <code>AttributeDefinition</code> objects. Each of these objects describes one attribute in the table and index key schema.</p> <p>Each <code>AttributeDefinition</code> object in this array is composed of:</p> <ul> <li> <p> <code>AttributeName</code> - The name of the attribute.</p> </li> <li> <p> <code>AttributeType</code> - The data type for the attribute.</p> </li> </ul>',
        }),
      ]),
    ),
    TableName: Type.Optional(
      Type.Intersect([TableNameSchema, Type.Any({ description: 'The name of the table.' })]),
    ),
    KeySchema: Type.Optional(
      Type.Intersect([
        KeySchemaSchema,
        Type.Any({
          description:
            '<p>The primary key structure for the table. Each <code>KeySchemaElement</code> consists of:</p> <ul> <li> <p> <code>AttributeName</code> - The name of the attribute.</p> </li> <li> <p> <code>KeyType</code> - The role of the attribute:</p> <ul> <li> <p> <code>HASH</code> - partition key</p> </li> <li> <p> <code>RANGE</code> - sort key</p> </li> </ul> <note> <p>The partition key of an item is also known as its <i>hash attribute</i>. The term "hash attribute" derives from DynamoDB\'s usage of an internal hash function to evenly distribute data items across partitions, based on their partition key values.</p> <p>The sort key of an item is also known as its <i>range attribute</i>. The term "range attribute" derives from the way DynamoDB stores items with the same partition key physically close together, in sorted order by the sort key value.</p> </note> </li> </ul> <p>For more information about primary keys, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/DataModel.html#DataModelPrimaryKey">Primary Key</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
        }),
      ]),
    ),
    TableStatus: Type.Optional(
      Type.Intersect([
        TableStatusSchema,
        Type.Any({
          description:
            "<p>The current state of the table:</p> <ul> <li> <p> <code>CREATING</code> - The table is being created.</p> </li> <li> <p> <code>UPDATING</code> - The table/index configuration is being updated. The table/index remains available for data operations when <code>UPDATING</code>.</p> </li> <li> <p> <code>DELETING</code> - The table is being deleted.</p> </li> <li> <p> <code>ACTIVE</code> - The table is ready for use.</p> </li> <li> <p> <code>INACCESSIBLE_ENCRYPTION_CREDENTIALS</code> - The KMS key used to encrypt the table in inaccessible. Table operations may fail due to failure to use the KMS key. DynamoDB will initiate the table archival process when a table's KMS key remains inaccessible for more than seven days. </p> </li> <li> <p> <code>ARCHIVING</code> - The table is being archived. Operations are not allowed until archival is complete. </p> </li> <li> <p> <code>ARCHIVED</code> - The table has been archived. See the ArchivalReason for more information. </p> </li> </ul>",
        }),
      ]),
    ),
    CreationDateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description:
            'The date and time when the table was created, in <a href="http://www.epochconverter.com/">UNIX epoch time</a> format.',
        }),
      ]),
    ),
    ProvisionedThroughput: Type.Optional(
      Type.Intersect([
        ProvisionedThroughputDescriptionSchema,
        Type.Any({
          description:
            'The provisioned throughput settings for the table, consisting of read and write capacity units, along with data about increases and decreases.',
        }),
      ]),
    ),
    TableSizeBytes: Type.Optional(
      Type.Intersect([
        LongObjectSchema,
        Type.Any({
          description:
            'The total size of the specified table, in bytes. DynamoDB updates this value approximately every six hours. Recent changes might not be reflected in this value.',
        }),
      ]),
    ),
    ItemCount: Type.Optional(
      Type.Intersect([
        LongObjectSchema,
        Type.Any({
          description:
            'The number of items in the specified table. DynamoDB updates this value approximately every six hours. Recent changes might not be reflected in this value.',
        }),
      ]),
    ),
    TableArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) that uniquely identifies the table.',
        }),
      ]),
    ),
    TableId: Type.Optional(
      Type.Intersect([
        TableIdSchema,
        Type.Any({
          description: 'Unique identifier for the table for which the backup was created. ',
        }),
      ]),
    ),
    BillingModeSummary: Type.Optional(
      Type.Intersect([
        BillingModeSummarySchema,
        Type.Any({ description: 'Contains the details for the read/write capacity mode.' }),
      ]),
    ),
    LocalSecondaryIndexes: Type.Optional(
      Type.Intersect([
        LocalSecondaryIndexDescriptionListSchema,
        Type.Any({
          description:
            '<p>Represents one or more local secondary indexes on the table. Each index is scoped to a given partition key value. Tables with one or more local secondary indexes are subject to an item collection size limit, where the amount of data within a given item collection cannot exceed 10 GB. Each element is composed of:</p> <ul> <li> <p> <code>IndexName</code> - The name of the local secondary index.</p> </li> <li> <p> <code>KeySchema</code> - Specifies the complete index key schema. The attribute names in the key schema must be between 1 and 255 characters (inclusive). The key schema must begin with the same partition key as the table.</p> </li> <li> <p> <code>Projection</code> - Specifies attributes that are copied (projected) from the table into the index. These are in addition to the primary key attributes and index key attributes, which are automatically projected. Each attribute specification is composed of:</p> <ul> <li> <p> <code>ProjectionType</code> - One of the following:</p> <ul> <li> <p> <code>KEYS_ONLY</code> - Only the index and primary keys are projected into the index.</p> </li> <li> <p> <code>INCLUDE</code> - Only the specified table attributes are projected into the index. The list of projected attributes is in <code>NonKeyAttributes</code>.</p> </li> <li> <p> <code>ALL</code> - All of the table attributes are projected into the index.</p> </li> </ul> </li> <li> <p> <code>NonKeyAttributes</code> - A list of one or more non-key attribute names that are projected into the secondary index. The total count of attributes provided in <code>NonKeyAttributes</code>, summed across all of the secondary indexes, must not exceed 100. If you project the same attribute into two different indexes, this counts as two distinct attributes when determining the total.</p> </li> </ul> </li> <li> <p> <code>IndexSizeBytes</code> - Represents the total size of the index, in bytes. DynamoDB updates this value approximately every six hours. Recent changes might not be reflected in this value.</p> </li> <li> <p> <code>ItemCount</code> - Represents the number of items in the index. DynamoDB updates this value approximately every six hours. Recent changes might not be reflected in this value.</p> </li> </ul> <p>If the table is in the <code>DELETING</code> state, no information about indexes will be returned.</p>',
        }),
      ]),
    ),
    GlobalSecondaryIndexes: Type.Optional(
      Type.Intersect([
        GlobalSecondaryIndexDescriptionListSchema,
        Type.Any({
          description:
            "<p>The global secondary indexes, if any, on the table. Each index is scoped to a given partition key value. Each element is composed of:</p> <ul> <li> <p> <code>Backfilling</code> - If true, then the index is currently in the backfilling phase. Backfilling occurs only when a new global secondary index is added to the table. It is the process by which DynamoDB populates the new index with data from the table. (This attribute does not appear for indexes that were created during a <code>CreateTable</code> operation.) </p> <p> You can delete an index that is being created during the <code>Backfilling</code> phase when <code>IndexStatus</code> is set to CREATING and <code>Backfilling</code> is true. You can't delete the index that is being created when <code>IndexStatus</code> is set to CREATING and <code>Backfilling</code> is false. (This attribute does not appear for indexes that were created during a <code>CreateTable</code> operation.)</p> </li> <li> <p> <code>IndexName</code> - The name of the global secondary index.</p> </li> <li> <p> <code>IndexSizeBytes</code> - The total size of the global secondary index, in bytes. DynamoDB updates this value approximately every six hours. Recent changes might not be reflected in this value. </p> </li> <li> <p> <code>IndexStatus</code> - The current status of the global secondary index:</p> <ul> <li> <p> <code>CREATING</code> - The index is being created.</p> </li> <li> <p> <code>UPDATING</code> - The index is being updated.</p> </li> <li> <p> <code>DELETING</code> - The index is being deleted.</p> </li> <li> <p> <code>ACTIVE</code> - The index is ready for use.</p> </li> </ul> </li> <li> <p> <code>ItemCount</code> - The number of items in the global secondary index. DynamoDB updates this value approximately every six hours. Recent changes might not be reflected in this value. </p> </li> <li> <p> <code>KeySchema</code> - Specifies the complete index key schema. The attribute names in the key schema must be between 1 and 255 characters (inclusive). The key schema must begin with the same partition key as the table.</p> </li> <li> <p> <code>Projection</code> - Specifies attributes that are copied (projected) from the table into the index. These are in addition to the primary key attributes and index key attributes, which are automatically projected. Each attribute specification is composed of:</p> <ul> <li> <p> <code>ProjectionType</code> - One of the following:</p> <ul> <li> <p> <code>KEYS_ONLY</code> - Only the index and primary keys are projected into the index.</p> </li> <li> <p> <code>INCLUDE</code> - In addition to the attributes described in <code>KEYS_ONLY</code>, the secondary index will include other non-key attributes that you specify.</p> </li> <li> <p> <code>ALL</code> - All of the table attributes are projected into the index.</p> </li> </ul> </li> <li> <p> <code>NonKeyAttributes</code> - A list of one or more non-key attribute names that are projected into the secondary index. The total count of attributes provided in <code>NonKeyAttributes</code>, summed across all of the secondary indexes, must not exceed 100. If you project the same attribute into two different indexes, this counts as two distinct attributes when determining the total.</p> </li> </ul> </li> <li> <p> <code>ProvisionedThroughput</code> - The provisioned throughput settings for the global secondary index, consisting of read and write capacity units, along with data about increases and decreases. </p> </li> </ul> <p>If the table is in the <code>DELETING</code> state, no information about indexes will be returned.</p>",
        }),
      ]),
    ),
    StreamSpecification: Type.Optional(
      Type.Intersect([
        StreamSpecificationSchema,
        Type.Any({ description: 'The current DynamoDB Streams configuration for the table.' }),
      ]),
    ),
    LatestStreamLabel: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>A timestamp, in ISO 8601 format, for this stream.</p> <p>Note that <code>LatestStreamLabel</code> is not a unique identifier for the stream, because it is possible that a stream from another table might have the same timestamp. However, the combination of the following three elements is guaranteed to be unique:</p> <ul> <li> <p>Amazon Web Services customer ID</p> </li> <li> <p>Table name</p> </li> <li> <p> <code>StreamLabel</code> </p> </li> </ul>',
        }),
      ]),
    ),
    LatestStreamArn: Type.Optional(
      Type.Intersect([
        StreamArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) that uniquely identifies the latest stream for this table.',
        }),
      ]),
    ),
    GlobalTableVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Represents the version of <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/GlobalTables.html">global tables</a> in use, if the table is replicated across Amazon Web Services Regions.',
        }),
      ]),
    ),
    Replicas: Type.Optional(
      Type.Intersect([
        ReplicaDescriptionListSchema,
        Type.Any({ description: 'Represents replicas of the table.' }),
      ]),
    ),
    RestoreSummary: Type.Optional(
      Type.Intersect([
        RestoreSummarySchema,
        Type.Any({ description: 'Contains details for the restore.' }),
      ]),
    ),
    SSEDescription: Type.Optional(
      Type.Intersect([
        SSEDescriptionSchema,
        Type.Any({
          description:
            'The description of the server-side encryption status on the specified table.',
        }),
      ]),
    ),
    ArchivalSummary: Type.Optional(
      Type.Intersect([
        ArchivalSummarySchema,
        Type.Any({ description: 'Contains information about the table archive.' }),
      ]),
    ),
    TableClassSummary: Type.Optional(
      Type.Intersect([
        TableClassSummarySchema,
        Type.Any({ description: 'Contains details of the table class.' }),
      ]),
    ),
    DeletionProtectionEnabled: Type.Optional(
      Type.Intersect([
        DeletionProtectionEnabledSchema,
        Type.Any({
          description:
            'Indicates whether deletion protection is enabled (true) or disabled (false) on the table.',
        }),
      ]),
    ),
  },
  { ref: 'TableDescription', description: 'Represents the properties of a table.' },
)

export type TableDescription = Static<typeof TableDescriptionSchema>

export const CreateTableOutputSchema = Type.Object(
  {
    TableDescription: Type.Optional(
      Type.Intersect([
        TableDescriptionSchema,
        Type.Any({ description: 'Represents the properties of the table.' }),
      ]),
    ),
  },
  {
    ref: 'CreateTableOutput',
    description: 'Represents the output of a <code>CreateTable</code> operation.',
    examples: [
      {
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
    ],
  },
)

export type CreateTableOutput = Static<typeof CreateTableOutputSchema>

export const LocalSecondaryIndexSchema = Type.Object(
  {
    IndexName: Type.Intersect([
      IndexNameSchema,
      Type.Any({
        description:
          'The name of the local secondary index. The name must be unique among all other indexes on this table.',
      }),
    ]),
    KeySchema: Type.Intersect([
      KeySchemaSchema,
      Type.Any({
        description:
          '<p>The complete key schema for the local secondary index, consisting of one or more pairs of attribute names and key types:</p> <ul> <li> <p> <code>HASH</code> - partition key</p> </li> <li> <p> <code>RANGE</code> - sort key</p> </li> </ul> <note> <p>The partition key of an item is also known as its <i>hash attribute</i>. The term "hash attribute" derives from DynamoDB\'s usage of an internal hash function to evenly distribute data items across partitions, based on their partition key values.</p> <p>The sort key of an item is also known as its <i>range attribute</i>. The term "range attribute" derives from the way DynamoDB stores items with the same partition key physically close together, in sorted order by the sort key value.</p> </note>',
      }),
    ]),
    Projection: Type.Intersect([
      ProjectionSchema,
      Type.Any({
        description:
          'Represents attributes that are copied (projected) from the table into the local secondary index. These are in addition to the primary key attributes and index key attributes, which are automatically projected. ',
      }),
    ]),
  },
  {
    ref: 'LocalSecondaryIndex',
    description: 'Represents the properties of a local secondary index.',
  },
)

export type LocalSecondaryIndex = Static<typeof LocalSecondaryIndexSchema>

export const LocalSecondaryIndexListSchema = Type.Array(LocalSecondaryIndexSchema, {
  ref: 'LocalSecondaryIndexList',
})

export type LocalSecondaryIndexList = Static<typeof LocalSecondaryIndexListSchema>

export const ProvisionedThroughputSchema = Type.Object(
  {
    ReadCapacityUnits: Type.Intersect([
      PositiveLongObjectSchema,
      Type.Any({
        description:
          '<p>The maximum number of strongly consistent reads consumed per second before DynamoDB returns a <code>ThrottlingException</code>. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/ProvisionedThroughput.html">Specifying Read and Write Requirements</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p> <p>If read/write capacity mode is <code>PAY_PER_REQUEST</code> the value is set to 0.</p>',
      }),
    ]),
    WriteCapacityUnits: Type.Intersect([
      PositiveLongObjectSchema,
      Type.Any({
        description:
          '<p>The maximum number of writes consumed per second before DynamoDB returns a <code>ThrottlingException</code>. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/ProvisionedThroughput.html">Specifying Read and Write Requirements</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p> <p>If read/write capacity mode is <code>PAY_PER_REQUEST</code> the value is set to 0.</p>',
      }),
    ]),
  },
  {
    ref: 'ProvisionedThroughput',
    description:
      '<p>Represents the provisioned throughput settings for a specified table or index. The settings can be modified using the <code>UpdateTable</code> operation.</p> <p>For current minimum and maximum provisioned throughput values, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Limits.html">Service, Account, and Table Quotas</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
  },
)

export type ProvisionedThroughput = Static<typeof ProvisionedThroughputSchema>

export const GlobalSecondaryIndexSchema = Type.Object(
  {
    IndexName: Type.Intersect([
      IndexNameSchema,
      Type.Any({
        description:
          'The name of the global secondary index. The name must be unique among all other indexes on this table.',
      }),
    ]),
    KeySchema: Type.Intersect([
      KeySchemaSchema,
      Type.Any({
        description:
          '<p>The complete key schema for a global secondary index, which consists of one or more pairs of attribute names and key types:</p> <ul> <li> <p> <code>HASH</code> - partition key</p> </li> <li> <p> <code>RANGE</code> - sort key</p> </li> </ul> <note> <p>The partition key of an item is also known as its <i>hash attribute</i>. The term "hash attribute" derives from DynamoDB\'s usage of an internal hash function to evenly distribute data items across partitions, based on their partition key values.</p> <p>The sort key of an item is also known as its <i>range attribute</i>. The term "range attribute" derives from the way DynamoDB stores items with the same partition key physically close together, in sorted order by the sort key value.</p> </note>',
      }),
    ]),
    Projection: Type.Intersect([
      ProjectionSchema,
      Type.Any({
        description:
          'Represents attributes that are copied (projected) from the table into the global secondary index. These are in addition to the primary key attributes and index key attributes, which are automatically projected. ',
      }),
    ]),
    ProvisionedThroughput: Type.Optional(
      Type.Intersect([
        ProvisionedThroughputSchema,
        Type.Any({
          description:
            '<p>Represents the provisioned throughput settings for the specified global secondary index.</p> <p>For current minimum and maximum provisioned throughput values, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Limits.html">Service, Account, and Table Quotas</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'GlobalSecondaryIndex',
    description: 'Represents the properties of a global secondary index.',
  },
)

export type GlobalSecondaryIndex = Static<typeof GlobalSecondaryIndexSchema>

export const GlobalSecondaryIndexListSchema = Type.Array(GlobalSecondaryIndexSchema, {
  ref: 'GlobalSecondaryIndexList',
})

export type GlobalSecondaryIndexList = Static<typeof GlobalSecondaryIndexListSchema>

export const SSEEnabledSchema = Type.Boolean({ ref: 'SSEEnabled' })

export type SSEEnabled = Static<typeof SSEEnabledSchema>

export const SSESpecificationSchema = Type.Object(
  {
    Enabled: Type.Optional(
      Type.Intersect([
        SSEEnabledSchema,
        Type.Any({
          description:
            'Indicates whether server-side encryption is done using an Amazon Web Services managed key or an Amazon Web Services owned key. If enabled (true), server-side encryption type is set to <code>KMS</code> and an Amazon Web Services managed key is used (KMS charges apply). If disabled (false) or not specified, server-side encryption is set to Amazon Web Services owned key.',
        }),
      ]),
    ),
    SSEType: Type.Optional(
      Type.Intersect([
        SSETypeSchema,
        Type.Any({
          description:
            '<p>Server-side encryption type. The only supported value is:</p> <ul> <li> <p> <code>KMS</code> - Server-side encryption that uses Key Management Service. The key is stored in your account and is managed by KMS (KMS charges apply).</p> </li> </ul>',
        }),
      ]),
    ),
    KMSMasterKeyId: Type.Optional(
      Type.Intersect([
        KMSMasterKeyIdSchema,
        Type.Any({
          description:
            'The KMS key that should be used for the KMS encryption. To specify a key, use its key ID, Amazon Resource Name (ARN), alias name, or alias ARN. Note that you should only provide this parameter if the key is different from the default DynamoDB key <code>alias/aws/dynamodb</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'SSESpecification',
    description: 'Represents the settings used to enable server-side encryption.',
  },
)

export type SSESpecification = Static<typeof SSESpecificationSchema>

export const TagKeyStringSchema = Type.String({ ref: 'TagKeyString', minLength: 1, maxLength: 128 })

export type TagKeyString = Static<typeof TagKeyStringSchema>

export const TagValueStringSchema = Type.String({
  ref: 'TagValueString',
  minLength: 0,
  maxLength: 256,
})

export type TagValueString = Static<typeof TagValueStringSchema>

export const TagSchema = Type.Object(
  {
    Key: Type.Intersect([
      TagKeyStringSchema,
      Type.Any({
        description:
          'The key of the tag. Tag keys are case sensitive. Each DynamoDB table can only have up to one tag with the same key. If you try to add an existing tag (same key), the existing tag value will be updated to the new value.',
      }),
    ]),
    Value: Type.Intersect([
      TagValueStringSchema,
      Type.Any({
        description: 'The value of the tag. Tag values are case-sensitive and can be null.',
      }),
    ]),
  },
  {
    ref: 'Tag',
    description:
      '<p>Describes a tag. A tag is a key-value pair. You can add up to 50 tags to a single DynamoDB table. </p> <p>Amazon Web Services-assigned tag names and values are automatically assigned the <code>aws:</code> prefix, which the user cannot assign. Amazon Web Services-assigned tag names do not count towards the tag limit of 50. User-assigned tag names have the prefix <code>user:</code> in the Cost Allocation Report. You cannot backdate the application of a tag.</p> <p>For an overview on tagging DynamoDB resources, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Tagging.html">Tagging for DynamoDB</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
  },
)

export type Tag = Static<typeof TagSchema>

export const TagListSchema = Type.Array(TagSchema, { ref: 'TagList' })

export type TagList = Static<typeof TagListSchema>

export const CreateTableInputSchema = Type.Object(
  {
    AttributeDefinitions: Type.Intersect([
      AttributeDefinitionsSchema,
      Type.Any({
        description:
          'An array of attributes that describe the key schema for the table and indexes.',
      }),
    ]),
    TableName: Type.Intersect([
      TableNameSchema,
      Type.Any({ description: 'The name of the table to create.' }),
    ]),
    KeySchema: Type.Intersect([
      KeySchemaSchema,
      Type.Any({
        description:
          '<p>Specifies the attributes that make up the primary key for a table or an index. The attributes in <code>KeySchema</code> must also be defined in the <code>AttributeDefinitions</code> array. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/DataModel.html">Data Model</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p> <p>Each <code>KeySchemaElement</code> in the array is composed of:</p> <ul> <li> <p> <code>AttributeName</code> - The name of this key attribute.</p> </li> <li> <p> <code>KeyType</code> - The role that the key attribute will assume:</p> <ul> <li> <p> <code>HASH</code> - partition key</p> </li> <li> <p> <code>RANGE</code> - sort key</p> </li> </ul> </li> </ul> <note> <p>The partition key of an item is also known as its <i>hash attribute</i>. The term "hash attribute" derives from the DynamoDB usage of an internal hash function to evenly distribute data items across partitions, based on their partition key values.</p> <p>The sort key of an item is also known as its <i>range attribute</i>. The term "range attribute" derives from the way DynamoDB stores items with the same partition key physically close together, in sorted order by the sort key value.</p> </note> <p>For a simple primary key (partition key), you must provide exactly one element with a <code>KeyType</code> of <code>HASH</code>.</p> <p>For a composite primary key (partition key and sort key), you must provide exactly two elements, in this order: The first element must have a <code>KeyType</code> of <code>HASH</code>, and the second element must have a <code>KeyType</code> of <code>RANGE</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/WorkingWithTables.html#WorkingWithTables.primary.key">Working with Tables</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
      }),
    ]),
    LocalSecondaryIndexes: Type.Optional(
      Type.Intersect([
        LocalSecondaryIndexListSchema,
        Type.Any({
          description:
            '<p>One or more local secondary indexes (the maximum is 5) to be created on the table. Each index is scoped to a given partition key value. There is a 10 GB size limit per partition key value; otherwise, the size of a local secondary index is unconstrained.</p> <p>Each local secondary index in the array includes the following:</p> <ul> <li> <p> <code>IndexName</code> - The name of the local secondary index. Must be unique only for this table.</p> <p/> </li> <li> <p> <code>KeySchema</code> - Specifies the key schema for the local secondary index. The key schema must begin with the same partition key as the table.</p> </li> <li> <p> <code>Projection</code> - Specifies attributes that are copied (projected) from the table into the index. These are in addition to the primary key attributes and index key attributes, which are automatically projected. Each attribute specification is composed of:</p> <ul> <li> <p> <code>ProjectionType</code> - One of the following:</p> <ul> <li> <p> <code>KEYS_ONLY</code> - Only the index and primary keys are projected into the index.</p> </li> <li> <p> <code>INCLUDE</code> - Only the specified table attributes are projected into the index. The list of projected attributes is in <code>NonKeyAttributes</code>.</p> </li> <li> <p> <code>ALL</code> - All of the table attributes are projected into the index.</p> </li> </ul> </li> <li> <p> <code>NonKeyAttributes</code> - A list of one or more non-key attribute names that are projected into the secondary index. The total count of attributes provided in <code>NonKeyAttributes</code>, summed across all of the secondary indexes, must not exceed 100. If you project the same attribute into two different indexes, this counts as two distinct attributes when determining the total.</p> </li> </ul> </li> </ul>',
        }),
      ]),
    ),
    GlobalSecondaryIndexes: Type.Optional(
      Type.Intersect([
        GlobalSecondaryIndexListSchema,
        Type.Any({
          description:
            '<p>One or more global secondary indexes (the maximum is 20) to be created on the table. Each global secondary index in the array includes the following:</p> <ul> <li> <p> <code>IndexName</code> - The name of the global secondary index. Must be unique only for this table.</p> <p/> </li> <li> <p> <code>KeySchema</code> - Specifies the key schema for the global secondary index.</p> </li> <li> <p> <code>Projection</code> - Specifies attributes that are copied (projected) from the table into the index. These are in addition to the primary key attributes and index key attributes, which are automatically projected. Each attribute specification is composed of:</p> <ul> <li> <p> <code>ProjectionType</code> - One of the following:</p> <ul> <li> <p> <code>KEYS_ONLY</code> - Only the index and primary keys are projected into the index.</p> </li> <li> <p> <code>INCLUDE</code> - Only the specified table attributes are projected into the index. The list of projected attributes is in <code>NonKeyAttributes</code>.</p> </li> <li> <p> <code>ALL</code> - All of the table attributes are projected into the index.</p> </li> </ul> </li> <li> <p> <code>NonKeyAttributes</code> - A list of one or more non-key attribute names that are projected into the secondary index. The total count of attributes provided in <code>NonKeyAttributes</code>, summed across all of the secondary indexes, must not exceed 100. If you project the same attribute into two different indexes, this counts as two distinct attributes when determining the total.</p> </li> </ul> </li> <li> <p> <code>ProvisionedThroughput</code> - The provisioned throughput settings for the global secondary index, consisting of read and write capacity units.</p> </li> </ul>',
        }),
      ]),
    ),
    BillingMode: Type.Optional(
      Type.Intersect([
        BillingModeSchema,
        Type.Any({
          description:
            '<p>Controls how you are charged for read and write throughput and how you manage capacity. This setting can be changed later.</p> <ul> <li> <p> <code>PROVISIONED</code> - We recommend using <code>PROVISIONED</code> for predictable workloads. <code>PROVISIONED</code> sets the billing mode to <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.ReadWriteCapacityMode.html#HowItWorks.ProvisionedThroughput.Manual">Provisioned Mode</a>.</p> </li> <li> <p> <code>PAY_PER_REQUEST</code> - We recommend using <code>PAY_PER_REQUEST</code> for unpredictable workloads. <code>PAY_PER_REQUEST</code> sets the billing mode to <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.ReadWriteCapacityMode.html#HowItWorks.OnDemand">On-Demand Mode</a>. </p> </li> </ul>',
        }),
      ]),
    ),
    ProvisionedThroughput: Type.Optional(
      Type.Intersect([
        ProvisionedThroughputSchema,
        Type.Any({
          description:
            '<p>Represents the provisioned throughput settings for a specified table or index. The settings can be modified using the <code>UpdateTable</code> operation.</p> <p> If you set BillingMode as <code>PROVISIONED</code>, you must specify this property. If you set BillingMode as <code>PAY_PER_REQUEST</code>, you cannot specify this property.</p> <p>For current minimum and maximum provisioned throughput values, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Limits.html">Service, Account, and Table Quotas</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
        }),
      ]),
    ),
    StreamSpecification: Type.Optional(
      Type.Intersect([
        StreamSpecificationSchema,
        Type.Any({
          description:
            "<p>The settings for DynamoDB Streams on the table. These settings consist of:</p> <ul> <li> <p> <code>StreamEnabled</code> - Indicates whether DynamoDB Streams is to be enabled (true) or disabled (false).</p> </li> <li> <p> <code>StreamViewType</code> - When an item in the table is modified, <code>StreamViewType</code> determines what information is written to the table's stream. Valid values for <code>StreamViewType</code> are:</p> <ul> <li> <p> <code>KEYS_ONLY</code> - Only the key attributes of the modified item are written to the stream.</p> </li> <li> <p> <code>NEW_IMAGE</code> - The entire item, as it appears after it was modified, is written to the stream.</p> </li> <li> <p> <code>OLD_IMAGE</code> - The entire item, as it appeared before it was modified, is written to the stream.</p> </li> <li> <p> <code>NEW_AND_OLD_IMAGES</code> - Both the new and the old item images of the item are written to the stream.</p> </li> </ul> </li> </ul>",
        }),
      ]),
    ),
    SSESpecification: Type.Optional(
      Type.Intersect([
        SSESpecificationSchema,
        Type.Any({ description: 'Represents the settings used to enable server-side encryption.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'A list of key-value pairs to label the table. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Tagging.html">Tagging for DynamoDB</a>.',
        }),
      ]),
    ),
    TableClass: Type.Optional(
      Type.Intersect([
        TableClassSchema,
        Type.Any({
          description:
            'The table class of the new table. Valid values are <code>STANDARD</code> and <code>STANDARD_INFREQUENT_ACCESS</code>.',
        }),
      ]),
    ),
    DeletionProtectionEnabled: Type.Optional(
      Type.Intersect([
        DeletionProtectionEnabledSchema,
        Type.Any({
          description:
            'Indicates whether deletion protection is to be enabled (true) or disabled (false) on the table.',
        }),
      ]),
    ),
  },
  {
    ref: 'CreateTableInput',
    description: 'Represents the input of a <code>CreateTable</code> operation.',
  },
)

export type CreateTableInput = Static<typeof CreateTableInputSchema>

export const ResourceInUseExceptionSchema = Type.Any({ ref: 'ResourceInUseException' })

export type ResourceInUseException = Static<typeof ResourceInUseExceptionSchema>

export const TableCreationDateTimeSchema = Type.String({
  ref: 'TableCreationDateTime',
  format: 'date-time',
})

export type TableCreationDateTime = Static<typeof TableCreationDateTimeSchema>

export const ItemCountSchema = Type.Integer({ ref: 'ItemCount', minimum: 0 })

export type ItemCount = Static<typeof ItemCountSchema>

export const SourceTableDetailsSchema = Type.Object(
  {
    TableName: Type.Intersect([
      TableNameSchema,
      Type.Any({ description: 'The name of the table for which the backup was created. ' }),
    ]),
    TableId: Type.Intersect([
      TableIdSchema,
      Type.Any({
        description: 'Unique identifier for the table for which the backup was created. ',
      }),
    ]),
    TableArn: Type.Optional(
      Type.Intersect([
        TableArnSchema,
        Type.Any({ description: 'ARN of the table for which backup was created. ' }),
      ]),
    ),
    TableSizeBytes: Type.Optional(
      Type.Intersect([
        LongObjectSchema,
        Type.Any({
          description: 'Size of the table in bytes. Note that this is an approximate value.',
        }),
      ]),
    ),
    KeySchema: Type.Intersect([
      KeySchemaSchema,
      Type.Any({ description: 'Schema of the table. ' }),
    ]),
    TableCreationDateTime: Type.Intersect([
      TableCreationDateTimeSchema,
      Type.Any({ description: 'Time when the source table was created. ' }),
    ]),
    ProvisionedThroughput: Type.Intersect([
      ProvisionedThroughputSchema,
      Type.Any({
        description: 'Read IOPs and Write IOPS on the table when the backup was created.',
      }),
    ]),
    ItemCount: Type.Optional(
      Type.Intersect([
        ItemCountSchema,
        Type.Any({
          description: 'Number of items in the table. Note that this is an approximate value. ',
        }),
      ]),
    ),
    BillingMode: Type.Optional(
      Type.Intersect([
        BillingModeSchema,
        Type.Any({
          description:
            '<p>Controls how you are charged for read and write throughput and how you manage capacity. This setting can be changed later.</p> <ul> <li> <p> <code>PROVISIONED</code> - Sets the read/write capacity mode to <code>PROVISIONED</code>. We recommend using <code>PROVISIONED</code> for predictable workloads.</p> </li> <li> <p> <code>PAY_PER_REQUEST</code> - Sets the read/write capacity mode to <code>PAY_PER_REQUEST</code>. We recommend using <code>PAY_PER_REQUEST</code> for unpredictable workloads. </p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'SourceTableDetails',
    description: 'Contains the details of the table when the backup was created. ',
  },
)

export type SourceTableDetails = Static<typeof SourceTableDetailsSchema>

export const LocalSecondaryIndexInfoSchema = Type.Object(
  {
    IndexName: Type.Optional(
      Type.Intersect([
        IndexNameSchema,
        Type.Any({ description: 'Represents the name of the local secondary index.' }),
      ]),
    ),
    KeySchema: Type.Optional(
      Type.Intersect([
        KeySchemaSchema,
        Type.Any({
          description:
            '<p>The complete key schema for a local secondary index, which consists of one or more pairs of attribute names and key types:</p> <ul> <li> <p> <code>HASH</code> - partition key</p> </li> <li> <p> <code>RANGE</code> - sort key</p> </li> </ul> <note> <p>The partition key of an item is also known as its <i>hash attribute</i>. The term "hash attribute" derives from DynamoDB\'s usage of an internal hash function to evenly distribute data items across partitions, based on their partition key values.</p> <p>The sort key of an item is also known as its <i>range attribute</i>. The term "range attribute" derives from the way DynamoDB stores items with the same partition key physically close together, in sorted order by the sort key value.</p> </note>',
        }),
      ]),
    ),
    Projection: Type.Optional(
      Type.Intersect([
        ProjectionSchema,
        Type.Any({
          description:
            'Represents attributes that are copied (projected) from the table into the global secondary index. These are in addition to the primary key attributes and index key attributes, which are automatically projected. ',
        }),
      ]),
    ),
  },
  {
    ref: 'LocalSecondaryIndexInfo',
    description:
      'Represents the properties of a local secondary index for the table when the backup was created.',
  },
)

export type LocalSecondaryIndexInfo = Static<typeof LocalSecondaryIndexInfoSchema>

export const LocalSecondaryIndexesSchema = Type.Array(LocalSecondaryIndexInfoSchema, {
  ref: 'LocalSecondaryIndexes',
})

export type LocalSecondaryIndexes = Static<typeof LocalSecondaryIndexesSchema>

export const GlobalSecondaryIndexInfoSchema = Type.Object(
  {
    IndexName: Type.Optional(
      Type.Intersect([
        IndexNameSchema,
        Type.Any({ description: 'The name of the global secondary index.' }),
      ]),
    ),
    KeySchema: Type.Optional(
      Type.Intersect([
        KeySchemaSchema,
        Type.Any({
          description:
            '<p>The complete key schema for a global secondary index, which consists of one or more pairs of attribute names and key types:</p> <ul> <li> <p> <code>HASH</code> - partition key</p> </li> <li> <p> <code>RANGE</code> - sort key</p> </li> </ul> <note> <p>The partition key of an item is also known as its <i>hash attribute</i>. The term "hash attribute" derives from DynamoDB\'s usage of an internal hash function to evenly distribute data items across partitions, based on their partition key values.</p> <p>The sort key of an item is also known as its <i>range attribute</i>. The term "range attribute" derives from the way DynamoDB stores items with the same partition key physically close together, in sorted order by the sort key value.</p> </note>',
        }),
      ]),
    ),
    Projection: Type.Optional(
      Type.Intersect([
        ProjectionSchema,
        Type.Any({
          description:
            'Represents attributes that are copied (projected) from the table into the global secondary index. These are in addition to the primary key attributes and index key attributes, which are automatically projected. ',
        }),
      ]),
    ),
    ProvisionedThroughput: Type.Optional(
      Type.Intersect([
        ProvisionedThroughputSchema,
        Type.Any({
          description:
            'Represents the provisioned throughput settings for the specified global secondary index. ',
        }),
      ]),
    ),
  },
  {
    ref: 'GlobalSecondaryIndexInfo',
    description:
      'Represents the properties of a global secondary index for the table when the backup was created.',
  },
)

export type GlobalSecondaryIndexInfo = Static<typeof GlobalSecondaryIndexInfoSchema>

export const GlobalSecondaryIndexesSchema = Type.Array(GlobalSecondaryIndexInfoSchema, {
  ref: 'GlobalSecondaryIndexes',
})

export type GlobalSecondaryIndexes = Static<typeof GlobalSecondaryIndexesSchema>

export const TimeToLiveStatusSchema = Type.Union(
  [
    Type.Literal('ENABLING'),
    Type.Literal('DISABLING'),
    Type.Literal('ENABLED'),
    Type.Literal('DISABLED'),
  ],
  { ref: 'TimeToLiveStatus' },
)

export type TimeToLiveStatus = Static<typeof TimeToLiveStatusSchema>

export const TimeToLiveAttributeNameSchema = Type.String({
  ref: 'TimeToLiveAttributeName',
  minLength: 1,
  maxLength: 255,
})

export type TimeToLiveAttributeName = Static<typeof TimeToLiveAttributeNameSchema>

export const TimeToLiveDescriptionSchema = Type.Object(
  {
    TimeToLiveStatus: Type.Optional(
      Type.Intersect([
        TimeToLiveStatusSchema,
        Type.Any({ description: ' The TTL status for the table.' }),
      ]),
    ),
    AttributeName: Type.Optional(
      Type.Intersect([
        TimeToLiveAttributeNameSchema,
        Type.Any({ description: ' The name of the TTL attribute for items in the table.' }),
      ]),
    ),
  },
  {
    ref: 'TimeToLiveDescription',
    description: 'The description of the Time to Live (TTL) status on the specified table. ',
  },
)

export type TimeToLiveDescription = Static<typeof TimeToLiveDescriptionSchema>

export const SourceTableFeatureDetailsSchema = Type.Object(
  {
    LocalSecondaryIndexes: Type.Optional(
      Type.Intersect([
        LocalSecondaryIndexesSchema,
        Type.Any({
          description:
            'Represents the LSI properties for the table when the backup was created. It includes the IndexName, KeySchema and Projection for the LSIs on the table at the time of backup. ',
        }),
      ]),
    ),
    GlobalSecondaryIndexes: Type.Optional(
      Type.Intersect([
        GlobalSecondaryIndexesSchema,
        Type.Any({
          description:
            'Represents the GSI properties for the table when the backup was created. It includes the IndexName, KeySchema, Projection, and ProvisionedThroughput for the GSIs on the table at the time of backup. ',
        }),
      ]),
    ),
    StreamDescription: Type.Optional(
      Type.Intersect([
        StreamSpecificationSchema,
        Type.Any({ description: 'Stream settings on the table when the backup was created.' }),
      ]),
    ),
    TimeToLiveDescription: Type.Optional(
      Type.Intersect([
        TimeToLiveDescriptionSchema,
        Type.Any({
          description: 'Time to Live settings on the table when the backup was created.',
        }),
      ]),
    ),
    SSEDescription: Type.Optional(
      Type.Intersect([
        SSEDescriptionSchema,
        Type.Any({
          description:
            'The description of the server-side encryption status on the table when the backup was created.',
        }),
      ]),
    ),
  },
  {
    ref: 'SourceTableFeatureDetails',
    description:
      'Contains the details of the features enabled on the table when the backup was created. For example, LSIs, GSIs, streams, TTL. ',
  },
)

export type SourceTableFeatureDetails = Static<typeof SourceTableFeatureDetailsSchema>

export const BackupDescriptionSchema = Type.Object(
  {
    BackupDetails: Type.Optional(
      Type.Intersect([
        BackupDetailsSchema,
        Type.Any({ description: 'Contains the details of the backup created for the table. ' }),
      ]),
    ),
    SourceTableDetails: Type.Optional(
      Type.Intersect([
        SourceTableDetailsSchema,
        Type.Any({
          description: 'Contains the details of the table when the backup was created. ',
        }),
      ]),
    ),
    SourceTableFeatureDetails: Type.Optional(
      Type.Intersect([
        SourceTableFeatureDetailsSchema,
        Type.Any({
          description:
            'Contains the details of the features enabled on the table when the backup was created. For example, LSIs, GSIs, streams, TTL.',
        }),
      ]),
    ),
  },
  {
    ref: 'BackupDescription',
    description: 'Contains the description of the backup created for the table.',
  },
)

export type BackupDescription = Static<typeof BackupDescriptionSchema>

export const DeleteBackupOutputSchema = Type.Object(
  {
    BackupDescription: Type.Optional(
      Type.Intersect([
        BackupDescriptionSchema,
        Type.Any({ description: 'Contains the description of the backup created for the table.' }),
      ]),
    ),
  },
  { ref: 'DeleteBackupOutput' },
)

export type DeleteBackupOutput = Static<typeof DeleteBackupOutputSchema>

export const DeleteBackupInputSchema = Type.Object(
  {
    BackupArn: Type.Intersect([
      BackupArnSchema,
      Type.Any({ description: 'The ARN associated with the backup.' }),
    ]),
  },
  { ref: 'DeleteBackupInput' },
)

export type DeleteBackupInput = Static<typeof DeleteBackupInputSchema>

export const BackupNotFoundExceptionSchema = Type.Any({ ref: 'BackupNotFoundException' })

export type BackupNotFoundException = Static<typeof BackupNotFoundExceptionSchema>

export const DeleteItemOutputSchema = Type.Object(
  {
    Attributes: Type.Optional(
      Type.Intersect([
        AttributeMapSchema,
        Type.Any({
          description:
            'A map of attribute names to <code>AttributeValue</code> objects, representing the item as it appeared before the <code>DeleteItem</code> operation. This map appears in the response only if <code>ReturnValues</code> was specified as <code>ALL_OLD</code> in the request.',
        }),
      ]),
    ),
    ConsumedCapacity: Type.Optional(
      Type.Intersect([
        ConsumedCapacitySchema,
        Type.Any({
          description:
            'The capacity units consumed by the <code>DeleteItem</code> operation. The data returned includes the total provisioned throughput consumed, along with statistics for the table and any indexes involved in the operation. <code>ConsumedCapacity</code> is only returned if the <code>ReturnConsumedCapacity</code> parameter was specified. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/ProvisionedThroughputIntro.html">Provisioned Throughput</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
        }),
      ]),
    ),
    ItemCollectionMetrics: Type.Optional(
      Type.Intersect([
        ItemCollectionMetricsSchema,
        Type.Any({
          description:
            '<p>Information about item collections, if any, that were affected by the <code>DeleteItem</code> operation. <code>ItemCollectionMetrics</code> is only returned if the <code>ReturnItemCollectionMetrics</code> parameter was specified. If the table does not have any local secondary indexes, this information is not returned in the response.</p> <p>Each <code>ItemCollectionMetrics</code> element consists of:</p> <ul> <li> <p> <code>ItemCollectionKey</code> - The partition key value of the item collection. This is the same as the partition key value of the item itself.</p> </li> <li> <p> <code>SizeEstimateRangeGB</code> - An estimate of item collection size, in gigabytes. This value is a two-element array containing a lower bound and an upper bound for the estimate. The estimate includes the size of all the items in the table, plus the size of all attributes projected into all of the local secondary indexes on that table. Use this estimate to measure whether a local secondary index is approaching its size limit.</p> <p>The estimate is subject to change over time; therefore, do not rely on the precision or accuracy of the estimate.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'DeleteItemOutput',
    description: 'Represents the output of a <code>DeleteItem</code> operation.',
    examples: [{ ConsumedCapacity: { CapacityUnits: 1, TableName: 'Music' } }],
  },
)

export type DeleteItemOutput = Static<typeof DeleteItemOutputSchema>

export const BooleanObjectSchema = Type.Boolean({ ref: 'BooleanObject' })

export type BooleanObject = Static<typeof BooleanObjectSchema>

export const ComparisonOperatorSchema = Type.Union(
  [
    Type.Literal('EQ'),
    Type.Literal('NE'),
    Type.Literal('IN'),
    Type.Literal('LE'),
    Type.Literal('LT'),
    Type.Literal('GE'),
    Type.Literal('GT'),
    Type.Literal('BETWEEN'),
    Type.Literal('NOT_NULL'),
    Type.Literal('NULL'),
    Type.Literal('CONTAINS'),
    Type.Literal('NOT_CONTAINS'),
    Type.Literal('BEGINS_WITH'),
  ],
  { ref: 'ComparisonOperator' },
)

export type ComparisonOperator = Static<typeof ComparisonOperatorSchema>

export const AttributeValueListSchema = Type.Array(AttributeValueSchema, {
  ref: 'AttributeValueList',
})

export type AttributeValueList = Static<typeof AttributeValueListSchema>

export const ExpectedAttributeValueSchema = Type.Object(
  {
    Value: Type.Optional(
      Type.Intersect([
        AttributeValueSchema,
        Type.Any({
          description:
            '<p>Represents the data for the expected attribute.</p> <p>Each attribute value is described as a name-value pair. The name is the data type, and the value is the data itself.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.NamingRulesDataTypes.html#HowItWorks.DataTypes">Data Types</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
        }),
      ]),
    ),
    Exists: Type.Optional(
      Type.Intersect([
        BooleanObjectSchema,
        Type.Any({
          description:
            "<p>Causes DynamoDB to evaluate the value before attempting a conditional operation:</p> <ul> <li> <p>If <code>Exists</code> is <code>true</code>, DynamoDB will check to see if that attribute value already exists in the table. If it is found, then the operation succeeds. If it is not found, the operation fails with a <code>ConditionCheckFailedException</code>.</p> </li> <li> <p>If <code>Exists</code> is <code>false</code>, DynamoDB assumes that the attribute value does not exist in the table. If in fact the value does not exist, then the assumption is valid and the operation succeeds. If the value is found, despite the assumption that it does not exist, the operation fails with a <code>ConditionCheckFailedException</code>.</p> </li> </ul> <p>The default setting for <code>Exists</code> is <code>true</code>. If you supply a <code>Value</code> all by itself, DynamoDB assumes the attribute exists: You don't have to set <code>Exists</code> to <code>true</code>, because it is implied.</p> <p>DynamoDB returns a <code>ValidationException</code> if:</p> <ul> <li> <p> <code>Exists</code> is <code>true</code> but there is no <code>Value</code> to check. (You expect a value to exist, but don't specify what that value is.)</p> </li> <li> <p> <code>Exists</code> is <code>false</code> but you also provide a <code>Value</code>. (You cannot expect an attribute to have a value, while also expecting it not to exist.)</p> </li> </ul>",
        }),
      ]),
    ),
    ComparisonOperator: Type.Optional(
      Type.Intersect([
        ComparisonOperatorSchema,
        Type.Any({
          description:
            '<p>A comparator for evaluating attributes in the <code>AttributeValueList</code>. For example, equals, greater than, less than, etc.</p> <p>The following comparison operators are available:</p> <p> <code>EQ | NE | LE | LT | GE | GT | NOT_NULL | NULL | CONTAINS | NOT_CONTAINS | BEGINS_WITH | IN | BETWEEN</code> </p> <p>The following are descriptions of each comparison operator.</p> <ul> <li> <p> <code>EQ</code> : Equal. <code>EQ</code> is supported for all data types, including lists and maps.</p> <p> <code>AttributeValueList</code> can contain only one <code>AttributeValue</code> element of type String, Number, Binary, String Set, Number Set, or Binary Set. If an item contains an <code>AttributeValue</code> element of a different type than the one provided in the request, the value does not match. For example, <code>{"S":"6"}</code> does not equal <code>{"N":"6"}</code>. Also, <code>{"N":"6"}</code> does not equal <code>{"NS":["6", "2", "1"]}</code>.</p> <p/> </li> <li> <p> <code>NE</code> : Not equal. <code>NE</code> is supported for all data types, including lists and maps.</p> <p> <code>AttributeValueList</code> can contain only one <code>AttributeValue</code> of type String, Number, Binary, String Set, Number Set, or Binary Set. If an item contains an <code>AttributeValue</code> of a different type than the one provided in the request, the value does not match. For example, <code>{"S":"6"}</code> does not equal <code>{"N":"6"}</code>. Also, <code>{"N":"6"}</code> does not equal <code>{"NS":["6", "2", "1"]}</code>.</p> <p/> </li> <li> <p> <code>LE</code> : Less than or equal. </p> <p> <code>AttributeValueList</code> can contain only one <code>AttributeValue</code> element of type String, Number, or Binary (not a set type). If an item contains an <code>AttributeValue</code> element of a different type than the one provided in the request, the value does not match. For example, <code>{"S":"6"}</code> does not equal <code>{"N":"6"}</code>. Also, <code>{"N":"6"}</code> does not compare to <code>{"NS":["6", "2", "1"]}</code>.</p> <p/> </li> <li> <p> <code>LT</code> : Less than. </p> <p> <code>AttributeValueList</code> can contain only one <code>AttributeValue</code> of type String, Number, or Binary (not a set type). If an item contains an <code>AttributeValue</code> element of a different type than the one provided in the request, the value does not match. For example, <code>{"S":"6"}</code> does not equal <code>{"N":"6"}</code>. Also, <code>{"N":"6"}</code> does not compare to <code>{"NS":["6", "2", "1"]}</code>.</p> <p/> </li> <li> <p> <code>GE</code> : Greater than or equal. </p> <p> <code>AttributeValueList</code> can contain only one <code>AttributeValue</code> element of type String, Number, or Binary (not a set type). If an item contains an <code>AttributeValue</code> element of a different type than the one provided in the request, the value does not match. For example, <code>{"S":"6"}</code> does not equal <code>{"N":"6"}</code>. Also, <code>{"N":"6"}</code> does not compare to <code>{"NS":["6", "2", "1"]}</code>.</p> <p/> </li> <li> <p> <code>GT</code> : Greater than. </p> <p> <code>AttributeValueList</code> can contain only one <code>AttributeValue</code> element of type String, Number, or Binary (not a set type). If an item contains an <code>AttributeValue</code> element of a different type than the one provided in the request, the value does not match. For example, <code>{"S":"6"}</code> does not equal <code>{"N":"6"}</code>. Also, <code>{"N":"6"}</code> does not compare to <code>{"NS":["6", "2", "1"]}</code>.</p> <p/> </li> <li> <p> <code>NOT_NULL</code> : The attribute exists. <code>NOT_NULL</code> is supported for all data types, including lists and maps.</p> <note> <p>This operator tests for the existence of an attribute, not its data type. If the data type of attribute "<code>a</code>" is null, and you evaluate it using <code>NOT_NULL</code>, the result is a Boolean <code>true</code>. This result is because the attribute "<code>a</code>" exists; its data type is not relevant to the <code>NOT_NULL</code> comparison operator.</p> </note> </li> <li> <p> <code>NULL</code> : The attribute does not exist. <code>NULL</code> is supported for all data types, including lists and maps.</p> <note> <p>This operator tests for the nonexistence of an attribute, not its data type. If the data type of attribute "<code>a</code>" is null, and you evaluate it using <code>NULL</code>, the result is a Boolean <code>false</code>. This is because the attribute "<code>a</code>" exists; its data type is not relevant to the <code>NULL</code> comparison operator.</p> </note> </li> <li> <p> <code>CONTAINS</code> : Checks for a subsequence, or value in a set.</p> <p> <code>AttributeValueList</code> can contain only one <code>AttributeValue</code> element of type String, Number, or Binary (not a set type). If the target attribute of the comparison is of type String, then the operator checks for a substring match. If the target attribute of the comparison is of type Binary, then the operator looks for a subsequence of the target that matches the input. If the target attribute of the comparison is a set ("<code>SS</code>", "<code>NS</code>", or "<code>BS</code>"), then the operator evaluates to true if it finds an exact match with any member of the set.</p> <p>CONTAINS is supported for lists: When evaluating "<code>a CONTAINS b</code>", "<code>a</code>" can be a list; however, "<code>b</code>" cannot be a set, a map, or a list.</p> </li> <li> <p> <code>NOT_CONTAINS</code> : Checks for absence of a subsequence, or absence of a value in a set.</p> <p> <code>AttributeValueList</code> can contain only one <code>AttributeValue</code> element of type String, Number, or Binary (not a set type). If the target attribute of the comparison is a String, then the operator checks for the absence of a substring match. If the target attribute of the comparison is Binary, then the operator checks for the absence of a subsequence of the target that matches the input. If the target attribute of the comparison is a set ("<code>SS</code>", "<code>NS</code>", or "<code>BS</code>"), then the operator evaluates to true if it <i>does not</i> find an exact match with any member of the set.</p> <p>NOT_CONTAINS is supported for lists: When evaluating "<code>a NOT CONTAINS b</code>", "<code>a</code>" can be a list; however, "<code>b</code>" cannot be a set, a map, or a list.</p> </li> <li> <p> <code>BEGINS_WITH</code> : Checks for a prefix. </p> <p> <code>AttributeValueList</code> can contain only one <code>AttributeValue</code> of type String or Binary (not a Number or a set type). The target attribute of the comparison must be of type String or Binary (not a Number or a set type).</p> <p/> </li> <li> <p> <code>IN</code> : Checks for matching elements in a list.</p> <p> <code>AttributeValueList</code> can contain one or more <code>AttributeValue</code> elements of type String, Number, or Binary. These attributes are compared against an existing attribute of an item. If any elements of the input are equal to the item attribute, the expression evaluates to true.</p> </li> <li> <p> <code>BETWEEN</code> : Greater than or equal to the first value, and less than or equal to the second value. </p> <p> <code>AttributeValueList</code> must contain two <code>AttributeValue</code> elements of the same type, either String, Number, or Binary (not a set type). A target attribute matches if the target value is greater than, or equal to, the first element and less than, or equal to, the second element. If an item contains an <code>AttributeValue</code> element of a different type than the one provided in the request, the value does not match. For example, <code>{"S":"6"}</code> does not compare to <code>{"N":"6"}</code>. Also, <code>{"N":"6"}</code> does not compare to <code>{"NS":["6", "2", "1"]}</code> </p> </li> </ul>',
        }),
      ]),
    ),
    AttributeValueList: Type.Optional(
      Type.Intersect([
        AttributeValueListSchema,
        Type.Any({
          description:
            '<p>One or more values to evaluate against the supplied attribute. The number of values in the list depends on the <code>ComparisonOperator</code> being used.</p> <p>For type Number, value comparisons are numeric.</p> <p>String value comparisons for greater than, equals, or less than are based on ASCII character code values. For example, <code>a</code> is greater than <code>A</code>, and <code>a</code> is greater than <code>B</code>. For a list of code values, see <a href="http://en.wikipedia.org/wiki/ASCII#ASCII_printable_characters">http://en.wikipedia.org/wiki/ASCII#ASCII_printable_characters</a>.</p> <p>For Binary, DynamoDB treats each byte of the binary data as unsigned when it compares binary values.</p> <p>For information on specifying data types in JSON, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/DataFormat.html">JSON Data Format</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'ExpectedAttributeValue',
    description:
      '<p>Represents a condition to be compared with an attribute value. This condition can be used with <code>DeleteItem</code>, <code>PutItem</code>, or <code>UpdateItem</code> operations; if the comparison evaluates to true, the operation succeeds; if not, the operation fails. You can use <code>ExpectedAttributeValue</code> in one of two different ways:</p> <ul> <li> <p>Use <code>AttributeValueList</code> to specify one or more values to compare against an attribute. Use <code>ComparisonOperator</code> to specify how you want to perform the comparison. If the comparison evaluates to true, then the conditional operation succeeds.</p> </li> <li> <p>Use <code>Value</code> to specify a value that DynamoDB will compare against an attribute. If the values match, then <code>ExpectedAttributeValue</code> evaluates to true and the conditional operation succeeds. Optionally, you can also set <code>Exists</code> to false, indicating that you <i>do not</i> expect to find the attribute value in the table. In this case, the conditional operation succeeds only if the comparison evaluates to false.</p> </li> </ul> <p> <code>Value</code> and <code>Exists</code> are incompatible with <code>AttributeValueList</code> and <code>ComparisonOperator</code>. Note that if you use both sets of parameters at once, DynamoDB will return a <code>ValidationException</code> exception.</p>',
  },
)

export type ExpectedAttributeValue = Static<typeof ExpectedAttributeValueSchema>

export const ExpectedAttributeMapSchema = Type.Record(Type.String(), ExpectedAttributeValueSchema, {
  ref: 'ExpectedAttributeMap',
})

export type ExpectedAttributeMap = Static<typeof ExpectedAttributeMapSchema>

export const ConditionalOperatorSchema = Type.Union([Type.Literal('AND'), Type.Literal('OR')], {
  ref: 'ConditionalOperator',
})

export type ConditionalOperator = Static<typeof ConditionalOperatorSchema>

export const ReturnValueSchema = Type.Union(
  [
    Type.Literal('NONE'),
    Type.Literal('ALL_OLD'),
    Type.Literal('UPDATED_OLD'),
    Type.Literal('ALL_NEW'),
    Type.Literal('UPDATED_NEW'),
  ],
  { ref: 'ReturnValue' },
)

export type ReturnValue = Static<typeof ReturnValueSchema>

export const ConditionExpressionSchema = Type.String({ ref: 'ConditionExpression' })

export type ConditionExpression = Static<typeof ConditionExpressionSchema>

export const ExpressionAttributeValueMapSchema = Type.Record(Type.String(), AttributeValueSchema, {
  ref: 'ExpressionAttributeValueMap',
})

export type ExpressionAttributeValueMap = Static<typeof ExpressionAttributeValueMapSchema>

export const DeleteItemInputSchema = Type.Object(
  {
    TableName: Type.Intersect([
      TableNameSchema,
      Type.Any({ description: 'The name of the table from which to delete the item.' }),
    ]),
    Key: Type.Intersect([
      KeySchema,
      Type.Any({
        description:
          '<p>A map of attribute names to <code>AttributeValue</code> objects, representing the primary key of the item to delete.</p> <p>For the primary key, you must provide all of the key attributes. For example, with a simple primary key, you only need to provide a value for the partition key. For a composite primary key, you must provide values for both the partition key and the sort key.</p>',
      }),
    ]),
    Expected: Type.Optional(
      Type.Intersect([
        ExpectedAttributeMapSchema,
        Type.Any({
          description:
            'This is a legacy parameter. Use <code>ConditionExpression</code> instead. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/LegacyConditionalParameters.Expected.html">Expected</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
        }),
      ]),
    ),
    ConditionalOperator: Type.Optional(
      Type.Intersect([
        ConditionalOperatorSchema,
        Type.Any({
          description:
            'This is a legacy parameter. Use <code>ConditionExpression</code> instead. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/LegacyConditionalParameters.ConditionalOperator.html">ConditionalOperator</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
        }),
      ]),
    ),
    ReturnValues: Type.Optional(
      Type.Intersect([
        ReturnValueSchema,
        Type.Any({
          description:
            '<p>Use <code>ReturnValues</code> if you want to get the item attributes as they appeared before they were deleted. For <code>DeleteItem</code>, the valid values are:</p> <ul> <li> <p> <code>NONE</code> - If <code>ReturnValues</code> is not specified, or if its value is <code>NONE</code>, then nothing is returned. (This setting is the default for <code>ReturnValues</code>.)</p> </li> <li> <p> <code>ALL_OLD</code> - The content of the old item is returned.</p> </li> </ul> <p>There is no additional cost associated with requesting a return value aside from the small network and processing overhead of receiving a larger response. No read capacity units are consumed.</p> <note> <p>The <code>ReturnValues</code> parameter is used by several DynamoDB operations; however, <code>DeleteItem</code> does not recognize any values other than <code>NONE</code> or <code>ALL_OLD</code>.</p> </note>',
        }),
      ]),
    ),
    ReturnConsumedCapacity: Type.Optional(ReturnConsumedCapacitySchema),
    ReturnItemCollectionMetrics: Type.Optional(
      Type.Intersect([
        ReturnItemCollectionMetricsSchema,
        Type.Any({
          description:
            'Determines whether item collection metrics are returned. If set to <code>SIZE</code>, the response includes statistics about item collections, if any, that were modified during the operation are returned in the response. If set to <code>NONE</code> (the default), no statistics are returned.',
        }),
      ]),
    ),
    ConditionExpression: Type.Optional(
      Type.Intersect([
        ConditionExpressionSchema,
        Type.Any({
          description:
            '<p>A condition that must be satisfied in order for a conditional <code>DeleteItem</code> to succeed.</p> <p>An expression can contain any of the following:</p> <ul> <li> <p>Functions: <code>attribute_exists | attribute_not_exists | attribute_type | contains | begins_with | size</code> </p> <p>These function names are case-sensitive.</p> </li> <li> <p>Comparison operators: <code>= | &lt;&gt; | &lt; | &gt; | &lt;= | &gt;= | BETWEEN | IN </code> </p> </li> <li> <p> Logical operators: <code>AND | OR | NOT</code> </p> </li> </ul> <p>For more information about condition expressions, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.SpecifyingConditions.html">Condition Expressions</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
        }),
      ]),
    ),
    ExpressionAttributeNames: Type.Optional(
      Type.Intersect([
        ExpressionAttributeNameMapSchema,
        Type.Any({
          description:
            '<p>One or more substitution tokens for attribute names in an expression. The following are some use cases for using <code>ExpressionAttributeNames</code>:</p> <ul> <li> <p>To access an attribute whose name conflicts with a DynamoDB reserved word.</p> </li> <li> <p>To create a placeholder for repeating occurrences of an attribute name in an expression.</p> </li> <li> <p>To prevent special characters in an attribute name from being misinterpreted in an expression.</p> </li> </ul> <p>Use the <b>#</b> character in an expression to dereference an attribute name. For example, consider the following attribute name:</p> <ul> <li> <p> <code>Percentile</code> </p> </li> </ul> <p>The name of this attribute conflicts with a reserved word, so it cannot be used directly in an expression. (For the complete list of reserved words, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/ReservedWords.html">Reserved Words</a> in the <i>Amazon DynamoDB Developer Guide</i>). To work around this, you could specify the following for <code>ExpressionAttributeNames</code>:</p> <ul> <li> <p> <code>{"#P":"Percentile"}</code> </p> </li> </ul> <p>You could then use this substitution in an expression, as in this example:</p> <ul> <li> <p> <code>#P = :val</code> </p> </li> </ul> <note> <p>Tokens that begin with the <b>:</b> character are <i>expression attribute values</i>, which are placeholders for the actual value at runtime.</p> </note> <p>For more information on expression attribute names, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.AccessingItemAttributes.html">Specifying Item Attributes</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
        }),
      ]),
    ),
    ExpressionAttributeValues: Type.Optional(
      Type.Intersect([
        ExpressionAttributeValueMapSchema,
        Type.Any({
          description:
            '<p>One or more values that can be substituted in an expression.</p> <p>Use the <b>:</b> (colon) character in an expression to dereference an attribute value. For example, suppose that you wanted to check whether the value of the <i>ProductStatus</i> attribute was one of the following: </p> <p> <code>Available | Backordered | Discontinued</code> </p> <p>You would first need to specify <code>ExpressionAttributeValues</code> as follows:</p> <p> <code>{ ":avail":{"S":"Available"}, ":back":{"S":"Backordered"}, ":disc":{"S":"Discontinued"} }</code> </p> <p>You could then use these values in an expression, such as this:</p> <p> <code>ProductStatus IN (:avail, :back, :disc)</code> </p> <p>For more information on expression attribute values, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.SpecifyingConditions.html">Condition Expressions</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
        }),
      ]),
    ),
    ReturnValuesOnConditionCheckFailure: Type.Optional(
      Type.Intersect([
        ReturnValuesOnConditionCheckFailureSchema,
        Type.Any({
          description:
            '<p>An optional parameter that returns the item attributes for a <code>DeleteItem</code> operation that failed a condition check.</p> <p>There is no additional cost associated with requesting a return value aside from the small network and processing overhead of receiving a larger response. No read capacity units are consumed.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'DeleteItemInput',
    description: 'Represents the input of a <code>DeleteItem</code> operation.',
  },
)

export type DeleteItemInput = Static<typeof DeleteItemInputSchema>

export const ConditionalCheckFailedExceptionSchema = Type.Any({
  ref: 'ConditionalCheckFailedException',
})

export type ConditionalCheckFailedException = Static<typeof ConditionalCheckFailedExceptionSchema>

export const TransactionConflictExceptionSchema = Type.Any({ ref: 'TransactionConflictException' })

export type TransactionConflictException = Static<typeof TransactionConflictExceptionSchema>

export const DeleteTableOutputSchema = Type.Object(
  {
    TableDescription: Type.Optional(
      Type.Intersect([
        TableDescriptionSchema,
        Type.Any({ description: 'Represents the properties of a table.' }),
      ]),
    ),
  },
  {
    ref: 'DeleteTableOutput',
    description: 'Represents the output of a <code>DeleteTable</code> operation.',
    examples: [
      {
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
    ],
  },
)

export type DeleteTableOutput = Static<typeof DeleteTableOutputSchema>

export const DeleteTableInputSchema = Type.Object(
  {
    TableName: Type.Intersect([
      TableNameSchema,
      Type.Any({ description: 'The name of the table to delete.' }),
    ]),
  },
  {
    ref: 'DeleteTableInput',
    description: 'Represents the input of a <code>DeleteTable</code> operation.',
  },
)

export type DeleteTableInput = Static<typeof DeleteTableInputSchema>

export const DescribeBackupOutputSchema = Type.Object(
  {
    BackupDescription: Type.Optional(
      Type.Intersect([
        BackupDescriptionSchema,
        Type.Any({ description: 'Contains the description of the backup created for the table.' }),
      ]),
    ),
  },
  { ref: 'DescribeBackupOutput' },
)

export type DescribeBackupOutput = Static<typeof DescribeBackupOutputSchema>

export const DescribeBackupInputSchema = Type.Object(
  {
    BackupArn: Type.Intersect([
      BackupArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) associated with the backup.' }),
    ]),
  },
  { ref: 'DescribeBackupInput' },
)

export type DescribeBackupInput = Static<typeof DescribeBackupInputSchema>

export const ContinuousBackupsStatusSchema = Type.Union(
  [Type.Literal('ENABLED'), Type.Literal('DISABLED')],
  { ref: 'ContinuousBackupsStatus' },
)

export type ContinuousBackupsStatus = Static<typeof ContinuousBackupsStatusSchema>

export const PointInTimeRecoveryStatusSchema = Type.Union(
  [Type.Literal('ENABLED'), Type.Literal('DISABLED')],
  { ref: 'PointInTimeRecoveryStatus' },
)

export type PointInTimeRecoveryStatus = Static<typeof PointInTimeRecoveryStatusSchema>

export const PointInTimeRecoveryDescriptionSchema = Type.Object(
  {
    PointInTimeRecoveryStatus: Type.Optional(
      Type.Intersect([
        PointInTimeRecoveryStatusSchema,
        Type.Any({
          description:
            '<p>The current state of point in time recovery:</p> <ul> <li> <p> <code>ENABLED</code> - Point in time recovery is enabled.</p> </li> <li> <p> <code>DISABLED</code> - Point in time recovery is disabled.</p> </li> </ul>',
        }),
      ]),
    ),
    EarliestRestorableDateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description:
            'Specifies the earliest point in time you can restore your table to. You can restore your table to any point in time during the last 35 days. ',
        }),
      ]),
    ),
    LatestRestorableDateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description:
            ' <code>LatestRestorableDateTime</code> is typically 5 minutes before the current time. ',
        }),
      ]),
    ),
  },
  {
    ref: 'PointInTimeRecoveryDescription',
    description: 'The description of the point in time settings applied to the table.',
  },
)

export type PointInTimeRecoveryDescription = Static<typeof PointInTimeRecoveryDescriptionSchema>

export const ContinuousBackupsDescriptionSchema = Type.Object(
  {
    ContinuousBackupsStatus: Type.Intersect([
      ContinuousBackupsStatusSchema,
      Type.Any({
        description:
          ' <code>ContinuousBackupsStatus</code> can be one of the following states: ENABLED, DISABLED',
      }),
    ]),
    PointInTimeRecoveryDescription: Type.Optional(
      Type.Intersect([
        PointInTimeRecoveryDescriptionSchema,
        Type.Any({
          description:
            'The description of the point in time recovery settings applied to the table.',
        }),
      ]),
    ),
  },
  {
    ref: 'ContinuousBackupsDescription',
    description:
      'Represents the continuous backups and point in time recovery settings on the table.',
  },
)

export type ContinuousBackupsDescription = Static<typeof ContinuousBackupsDescriptionSchema>

export const DescribeContinuousBackupsOutputSchema = Type.Object(
  {
    ContinuousBackupsDescription: Type.Optional(
      Type.Intersect([
        ContinuousBackupsDescriptionSchema,
        Type.Any({
          description:
            'Represents the continuous backups and point in time recovery settings on the table.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeContinuousBackupsOutput' },
)

export type DescribeContinuousBackupsOutput = Static<typeof DescribeContinuousBackupsOutputSchema>

export const DescribeContinuousBackupsInputSchema = Type.Object(
  {
    TableName: Type.Intersect([
      TableNameSchema,
      Type.Any({
        description:
          'Name of the table for which the customer wants to check the continuous backups and point in time recovery settings.',
      }),
    ]),
  },
  { ref: 'DescribeContinuousBackupsInput' },
)

export type DescribeContinuousBackupsInput = Static<typeof DescribeContinuousBackupsInputSchema>

export const ContributorInsightsRuleSchema = Type.String({
  ref: 'ContributorInsightsRule',
  pattern: '[A-Za-z0-9][A-Za-z0-9\\-\\_\\.]{0,126}[A-Za-z0-9]',
})

export type ContributorInsightsRule = Static<typeof ContributorInsightsRuleSchema>

export const ContributorInsightsRuleListSchema = Type.Array(ContributorInsightsRuleSchema, {
  ref: 'ContributorInsightsRuleList',
})

export type ContributorInsightsRuleList = Static<typeof ContributorInsightsRuleListSchema>

export const ContributorInsightsStatusSchema = Type.Union(
  [
    Type.Literal('ENABLING'),
    Type.Literal('ENABLED'),
    Type.Literal('DISABLING'),
    Type.Literal('DISABLED'),
    Type.Literal('FAILED'),
  ],
  { ref: 'ContributorInsightsStatus' },
)

export type ContributorInsightsStatus = Static<typeof ContributorInsightsStatusSchema>

export const LastUpdateDateTimeSchema = Type.String({
  ref: 'LastUpdateDateTime',
  format: 'date-time',
})

export type LastUpdateDateTime = Static<typeof LastUpdateDateTimeSchema>

export const ExceptionNameSchema = Type.String({ ref: 'ExceptionName' })

export type ExceptionName = Static<typeof ExceptionNameSchema>

export const ExceptionDescriptionSchema = Type.String({ ref: 'ExceptionDescription' })

export type ExceptionDescription = Static<typeof ExceptionDescriptionSchema>

export const FailureExceptionSchema = Type.Object(
  {
    ExceptionName: Type.Optional(
      Type.Intersect([ExceptionNameSchema, Type.Any({ description: 'Exception name.' })]),
    ),
    ExceptionDescription: Type.Optional(
      Type.Intersect([
        ExceptionDescriptionSchema,
        Type.Any({ description: 'Description of the failure.' }),
      ]),
    ),
  },
  {
    ref: 'FailureException',
    description: 'Represents a failure a contributor insights operation.',
  },
)

export type FailureException = Static<typeof FailureExceptionSchema>

export const DescribeContributorInsightsOutputSchema = Type.Object(
  {
    TableName: Type.Optional(
      Type.Intersect([
        TableNameSchema,
        Type.Any({ description: 'The name of the table being described.' }),
      ]),
    ),
    IndexName: Type.Optional(
      Type.Intersect([
        IndexNameSchema,
        Type.Any({ description: 'The name of the global secondary index being described.' }),
      ]),
    ),
    ContributorInsightsRuleList: Type.Optional(
      Type.Intersect([
        ContributorInsightsRuleListSchema,
        Type.Any({ description: 'List of names of the associated contributor insights rules.' }),
      ]),
    ),
    ContributorInsightsStatus: Type.Optional(
      Type.Intersect([
        ContributorInsightsStatusSchema,
        Type.Any({ description: 'Current status of contributor insights.' }),
      ]),
    ),
    LastUpdateDateTime: Type.Optional(
      Type.Intersect([
        LastUpdateDateTimeSchema,
        Type.Any({ description: 'Timestamp of the last time the status was changed.' }),
      ]),
    ),
    FailureException: Type.Optional(
      Type.Intersect([
        FailureExceptionSchema,
        Type.Any({
          description:
            '<p>Returns information about the last failure that was encountered.</p> <p>The most common exceptions for a FAILED status are:</p> <ul> <li> <p>LimitExceededException - Per-account Amazon CloudWatch Contributor Insights rule limit reached. Please disable Contributor Insights for other tables/indexes OR disable Contributor Insights rules before retrying.</p> </li> <li> <p>AccessDeniedException - Amazon CloudWatch Contributor Insights rules cannot be modified due to insufficient permissions.</p> </li> <li> <p>AccessDeniedException - Failed to create service-linked role for Contributor Insights due to insufficient permissions.</p> </li> <li> <p>InternalServerError - Failed to create Amazon CloudWatch Contributor Insights rules. Please retry request.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'DescribeContributorInsightsOutput' },
)

export type DescribeContributorInsightsOutput = Static<
  typeof DescribeContributorInsightsOutputSchema
>

export const DescribeContributorInsightsInputSchema = Type.Object(
  {
    TableName: Type.Intersect([
      TableNameSchema,
      Type.Any({ description: 'The name of the table to describe.' }),
    ]),
    IndexName: Type.Optional(
      Type.Intersect([
        IndexNameSchema,
        Type.Any({
          description: 'The name of the global secondary index to describe, if applicable.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeContributorInsightsInput' },
)

export type DescribeContributorInsightsInput = Static<typeof DescribeContributorInsightsInputSchema>

export const LongSchema = Type.Integer({ ref: 'Long' })

export type Long = Static<typeof LongSchema>

export const EndpointSchema = Type.Object(
  {
    Address: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'IP address of the endpoint.' }),
    ]),
    CachePeriodInMinutes: Type.Intersect([
      LongSchema,
      Type.Any({ description: 'Endpoint cache time to live (TTL) value.' }),
    ]),
  },
  { ref: 'Endpoint', description: 'An endpoint information details.' },
)

export type Endpoint = Static<typeof EndpointSchema>

export const EndpointsSchema = Type.Array(EndpointSchema, { ref: 'Endpoints' })

export type Endpoints = Static<typeof EndpointsSchema>

export const DescribeEndpointsResponseSchema = Type.Object(
  { Endpoints: Type.Intersect([EndpointsSchema, Type.Any({ description: 'List of endpoints.' })]) },
  { ref: 'DescribeEndpointsResponse' },
)

export type DescribeEndpointsResponse = Static<typeof DescribeEndpointsResponseSchema>

export const DescribeEndpointsRequestSchema = Type.Object({}, { ref: 'DescribeEndpointsRequest' })

export type DescribeEndpointsRequest = Static<typeof DescribeEndpointsRequestSchema>

export const ExportArnSchema = Type.String({ ref: 'ExportArn', minLength: 37, maxLength: 1024 })

export type ExportArn = Static<typeof ExportArnSchema>

export const ExportStatusSchema = Type.Union(
  [Type.Literal('IN_PROGRESS'), Type.Literal('COMPLETED'), Type.Literal('FAILED')],
  { ref: 'ExportStatus' },
)

export type ExportStatus = Static<typeof ExportStatusSchema>

export const ExportStartTimeSchema = Type.String({ ref: 'ExportStartTime', format: 'date-time' })

export type ExportStartTime = Static<typeof ExportStartTimeSchema>

export const ExportEndTimeSchema = Type.String({ ref: 'ExportEndTime', format: 'date-time' })

export type ExportEndTime = Static<typeof ExportEndTimeSchema>

export const ExportManifestSchema = Type.String({ ref: 'ExportManifest' })

export type ExportManifest = Static<typeof ExportManifestSchema>

export const ExportTimeSchema = Type.String({ ref: 'ExportTime', format: 'date-time' })

export type ExportTime = Static<typeof ExportTimeSchema>

export const ClientTokenSchema = Type.String({ ref: 'ClientToken', pattern: '^[^\\$]+$' })

export type ClientToken = Static<typeof ClientTokenSchema>

export const S3BucketSchema = Type.String({
  ref: 'S3Bucket',
  pattern: '^[a-z0-9A-Z]+[\\.\\-\\w]*[a-z0-9A-Z]+$',
  maxLength: 255,
})

export type S3Bucket = Static<typeof S3BucketSchema>

export const S3BucketOwnerSchema = Type.String({ ref: 'S3BucketOwner', pattern: '[0-9]{12}' })

export type S3BucketOwner = Static<typeof S3BucketOwnerSchema>

export const S3PrefixSchema = Type.String({ ref: 'S3Prefix', maxLength: 1024 })

export type S3Prefix = Static<typeof S3PrefixSchema>

export const S3SseAlgorithmSchema = Type.Union([Type.Literal('AES256'), Type.Literal('KMS')], {
  ref: 'S3SseAlgorithm',
})

export type S3SseAlgorithm = Static<typeof S3SseAlgorithmSchema>

export const S3SseKmsKeyIdSchema = Type.String({
  ref: 'S3SseKmsKeyId',
  minLength: 1,
  maxLength: 2048,
})

export type S3SseKmsKeyId = Static<typeof S3SseKmsKeyIdSchema>

export const FailureCodeSchema = Type.String({ ref: 'FailureCode' })

export type FailureCode = Static<typeof FailureCodeSchema>

export const FailureMessageSchema = Type.String({ ref: 'FailureMessage' })

export type FailureMessage = Static<typeof FailureMessageSchema>

export const ExportFormatSchema = Type.Union([Type.Literal('DYNAMODB_JSON'), Type.Literal('ION')], {
  ref: 'ExportFormat',
})

export type ExportFormat = Static<typeof ExportFormatSchema>

export const BilledSizeBytesSchema = Type.Integer({ ref: 'BilledSizeBytes', minimum: 0 })

export type BilledSizeBytes = Static<typeof BilledSizeBytesSchema>

export const ExportDescriptionSchema = Type.Object(
  {
    ExportArn: Type.Optional(
      Type.Intersect([
        ExportArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the table export.' }),
      ]),
    ),
    ExportStatus: Type.Optional(
      Type.Intersect([
        ExportStatusSchema,
        Type.Any({
          description:
            'Export can be in one of the following states: IN_PROGRESS, COMPLETED, or FAILED.',
        }),
      ]),
    ),
    StartTime: Type.Optional(
      Type.Intersect([
        ExportStartTimeSchema,
        Type.Any({ description: 'The time at which the export task began.' }),
      ]),
    ),
    EndTime: Type.Optional(
      Type.Intersect([
        ExportEndTimeSchema,
        Type.Any({ description: 'The time at which the export task completed.' }),
      ]),
    ),
    ExportManifest: Type.Optional(
      Type.Intersect([
        ExportManifestSchema,
        Type.Any({ description: 'The name of the manifest file for the export task.' }),
      ]),
    ),
    TableArn: Type.Optional(
      Type.Intersect([
        TableArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the table that was exported.' }),
      ]),
    ),
    TableId: Type.Optional(
      Type.Intersect([
        TableIdSchema,
        Type.Any({ description: 'Unique ID of the table that was exported.' }),
      ]),
    ),
    ExportTime: Type.Optional(
      Type.Intersect([
        ExportTimeSchema,
        Type.Any({ description: 'Point in time from which table data was exported.' }),
      ]),
    ),
    ClientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({
          description:
            'The client token that was provided for the export task. A client token makes calls to <code>ExportTableToPointInTimeInput</code> idempotent, meaning that multiple identical calls have the same effect as one single call.',
        }),
      ]),
    ),
    S3Bucket: Type.Optional(
      Type.Intersect([
        S3BucketSchema,
        Type.Any({ description: 'The name of the Amazon S3 bucket containing the export.' }),
      ]),
    ),
    S3BucketOwner: Type.Optional(
      Type.Intersect([
        S3BucketOwnerSchema,
        Type.Any({
          description:
            'The ID of the Amazon Web Services account that owns the bucket containing the export.',
        }),
      ]),
    ),
    S3Prefix: Type.Optional(
      Type.Intersect([
        S3PrefixSchema,
        Type.Any({
          description:
            'The Amazon S3 bucket prefix used as the file name and path of the exported snapshot.',
        }),
      ]),
    ),
    S3SseAlgorithm: Type.Optional(
      Type.Intersect([
        S3SseAlgorithmSchema,
        Type.Any({
          description:
            '<p>Type of encryption used on the bucket where export data is stored. Valid values for <code>S3SseAlgorithm</code> are:</p> <ul> <li> <p> <code>AES256</code> - server-side encryption with Amazon S3 managed keys</p> </li> <li> <p> <code>KMS</code> - server-side encryption with KMS managed keys</p> </li> </ul>',
        }),
      ]),
    ),
    S3SseKmsKeyId: Type.Optional(
      Type.Intersect([
        S3SseKmsKeyIdSchema,
        Type.Any({
          description:
            'The ID of the KMS managed key used to encrypt the S3 bucket where export data is stored (if applicable).',
        }),
      ]),
    ),
    FailureCode: Type.Optional(
      Type.Intersect([
        FailureCodeSchema,
        Type.Any({ description: 'Status code for the result of the failed export.' }),
      ]),
    ),
    FailureMessage: Type.Optional(
      Type.Intersect([
        FailureMessageSchema,
        Type.Any({ description: 'Export failure reason description.' }),
      ]),
    ),
    ExportFormat: Type.Optional(
      Type.Intersect([
        ExportFormatSchema,
        Type.Any({
          description:
            'The format of the exported data. Valid values for <code>ExportFormat</code> are <code>DYNAMODB_JSON</code> or <code>ION</code>.',
        }),
      ]),
    ),
    BilledSizeBytes: Type.Optional(
      Type.Intersect([
        BilledSizeBytesSchema,
        Type.Any({ description: 'The billable size of the table export.' }),
      ]),
    ),
    ItemCount: Type.Optional(
      Type.Intersect([ItemCountSchema, Type.Any({ description: 'The number of items exported.' })]),
    ),
  },
  { ref: 'ExportDescription', description: 'Represents the properties of the exported table.' },
)

export type ExportDescription = Static<typeof ExportDescriptionSchema>

export const DescribeExportOutputSchema = Type.Object(
  {
    ExportDescription: Type.Optional(
      Type.Intersect([
        ExportDescriptionSchema,
        Type.Any({ description: 'Represents the properties of the export.' }),
      ]),
    ),
  },
  { ref: 'DescribeExportOutput' },
)

export type DescribeExportOutput = Static<typeof DescribeExportOutputSchema>

export const DescribeExportInputSchema = Type.Object(
  {
    ExportArn: Type.Intersect([
      ExportArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) associated with the export.' }),
    ]),
  },
  { ref: 'DescribeExportInput' },
)

export type DescribeExportInput = Static<typeof DescribeExportInputSchema>

export const ExportNotFoundExceptionSchema = Type.Any({ ref: 'ExportNotFoundException' })

export type ExportNotFoundException = Static<typeof ExportNotFoundExceptionSchema>

export const DescribeGlobalTableOutputSchema = Type.Object(
  {
    GlobalTableDescription: Type.Optional(
      Type.Intersect([
        GlobalTableDescriptionSchema,
        Type.Any({ description: 'Contains the details of the global table.' }),
      ]),
    ),
  },
  { ref: 'DescribeGlobalTableOutput' },
)

export type DescribeGlobalTableOutput = Static<typeof DescribeGlobalTableOutputSchema>

export const DescribeGlobalTableInputSchema = Type.Object(
  {
    GlobalTableName: Type.Intersect([
      TableNameSchema,
      Type.Any({ description: 'The name of the global table.' }),
    ]),
  },
  { ref: 'DescribeGlobalTableInput' },
)

export type DescribeGlobalTableInput = Static<typeof DescribeGlobalTableInputSchema>

export const GlobalTableNotFoundExceptionSchema = Type.Any({ ref: 'GlobalTableNotFoundException' })

export type GlobalTableNotFoundException = Static<typeof GlobalTableNotFoundExceptionSchema>

export const AutoScalingPolicyNameSchema = Type.String({
  ref: 'AutoScalingPolicyName',
  pattern: '\\p{Print}+',
  minLength: 1,
  maxLength: 256,
})

export type AutoScalingPolicyName = Static<typeof AutoScalingPolicyNameSchema>

export const IntegerObjectSchema = Type.Integer({ ref: 'IntegerObject' })

export type IntegerObject = Static<typeof IntegerObjectSchema>

export const DoubleObjectSchema = Type.Number({ ref: 'DoubleObject' })

export type DoubleObject = Static<typeof DoubleObjectSchema>

export const AutoScalingTargetTrackingScalingPolicyConfigurationDescriptionSchema = Type.Object(
  {
    DisableScaleIn: Type.Optional(
      Type.Intersect([
        BooleanObjectSchema,
        Type.Any({
          description:
            "Indicates whether scale in by the target tracking policy is disabled. If the value is true, scale in is disabled and the target tracking policy won't remove capacity from the scalable resource. Otherwise, scale in is enabled and the target tracking policy can remove capacity from the scalable resource. The default value is false.",
        }),
      ]),
    ),
    ScaleInCooldown: Type.Optional(
      Type.Intersect([
        IntegerObjectSchema,
        Type.Any({
          description:
            "The amount of time, in seconds, after a scale in activity completes before another scale in activity can start. The cooldown period is used to block subsequent scale in requests until it has expired. You should scale in conservatively to protect your application's availability. However, if another alarm triggers a scale out policy during the cooldown period after a scale-in, application auto scaling scales out your scalable target immediately. ",
        }),
      ]),
    ),
    ScaleOutCooldown: Type.Optional(
      Type.Intersect([
        IntegerObjectSchema,
        Type.Any({
          description:
            'The amount of time, in seconds, after a scale out activity completes before another scale out activity can start. While the cooldown period is in effect, the capacity that has been added by the previous scale out event that initiated the cooldown is calculated as part of the desired capacity for the next scale out. You should continuously (but not excessively) scale out.',
        }),
      ]),
    ),
    TargetValue: Type.Intersect([
      DoubleObjectSchema,
      Type.Any({
        description:
          'The target value for the metric. The range is 8.515920e-109 to 1.174271e+108 (Base 10) or 2e-360 to 2e360 (Base 2).',
      }),
    ]),
  },
  {
    ref: 'AutoScalingTargetTrackingScalingPolicyConfigurationDescription',
    description: 'Represents the properties of a target tracking scaling policy.',
  },
)

export type AutoScalingTargetTrackingScalingPolicyConfigurationDescription = Static<
  typeof AutoScalingTargetTrackingScalingPolicyConfigurationDescriptionSchema
>

export const AutoScalingPolicyDescriptionSchema = Type.Object(
  {
    PolicyName: Type.Optional(
      Type.Intersect([
        AutoScalingPolicyNameSchema,
        Type.Any({ description: 'The name of the scaling policy.' }),
      ]),
    ),
    TargetTrackingScalingPolicyConfiguration: Type.Optional(
      Type.Intersect([
        AutoScalingTargetTrackingScalingPolicyConfigurationDescriptionSchema,
        Type.Any({ description: 'Represents a target tracking scaling policy configuration.' }),
      ]),
    ),
  },
  {
    ref: 'AutoScalingPolicyDescription',
    description: 'Represents the properties of the scaling policy.',
  },
)

export type AutoScalingPolicyDescription = Static<typeof AutoScalingPolicyDescriptionSchema>

export const AutoScalingPolicyDescriptionListSchema = Type.Array(
  AutoScalingPolicyDescriptionSchema,
  { ref: 'AutoScalingPolicyDescriptionList' },
)

export type AutoScalingPolicyDescriptionList = Static<typeof AutoScalingPolicyDescriptionListSchema>

export const AutoScalingSettingsDescriptionSchema = Type.Object(
  {
    MinimumUnits: Type.Optional(
      Type.Intersect([
        PositiveLongObjectSchema,
        Type.Any({
          description:
            'The minimum capacity units that a global table or global secondary index should be scaled down to.',
        }),
      ]),
    ),
    MaximumUnits: Type.Optional(
      Type.Intersect([
        PositiveLongObjectSchema,
        Type.Any({
          description:
            'The maximum capacity units that a global table or global secondary index should be scaled up to.',
        }),
      ]),
    ),
    AutoScalingDisabled: Type.Optional(
      Type.Intersect([
        BooleanObjectSchema,
        Type.Any({
          description: 'Disabled auto scaling for this global table or global secondary index.',
        }),
      ]),
    ),
    AutoScalingRoleArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Role ARN used for configuring the auto scaling policy.' }),
      ]),
    ),
    ScalingPolicies: Type.Optional(
      Type.Intersect([
        AutoScalingPolicyDescriptionListSchema,
        Type.Any({ description: 'Information about the scaling policies.' }),
      ]),
    ),
  },
  {
    ref: 'AutoScalingSettingsDescription',
    description:
      'Represents the auto scaling settings for a global table or global secondary index.',
  },
)

export type AutoScalingSettingsDescription = Static<typeof AutoScalingSettingsDescriptionSchema>

export const ReplicaGlobalSecondaryIndexSettingsDescriptionSchema = Type.Object(
  {
    IndexName: Type.Intersect([
      IndexNameSchema,
      Type.Any({
        description:
          'The name of the global secondary index. The name must be unique among all other indexes on this table.',
      }),
    ]),
    IndexStatus: Type.Optional(
      Type.Intersect([
        IndexStatusSchema,
        Type.Any({
          description:
            '<p> The current status of the global secondary index:</p> <ul> <li> <p> <code>CREATING</code> - The global secondary index is being created.</p> </li> <li> <p> <code>UPDATING</code> - The global secondary index is being updated.</p> </li> <li> <p> <code>DELETING</code> - The global secondary index is being deleted.</p> </li> <li> <p> <code>ACTIVE</code> - The global secondary index is ready for use.</p> </li> </ul>',
        }),
      ]),
    ),
    ProvisionedReadCapacityUnits: Type.Optional(
      Type.Intersect([
        PositiveLongObjectSchema,
        Type.Any({
          description:
            'The maximum number of strongly consistent reads consumed per second before DynamoDB returns a <code>ThrottlingException</code>.',
        }),
      ]),
    ),
    ProvisionedReadCapacityAutoScalingSettings: Type.Optional(
      Type.Intersect([
        AutoScalingSettingsDescriptionSchema,
        Type.Any({
          description:
            "Auto scaling settings for a global secondary index replica's read capacity units.",
        }),
      ]),
    ),
    ProvisionedWriteCapacityUnits: Type.Optional(
      Type.Intersect([
        PositiveLongObjectSchema,
        Type.Any({
          description:
            'The maximum number of writes consumed per second before DynamoDB returns a <code>ThrottlingException</code>.',
        }),
      ]),
    ),
    ProvisionedWriteCapacityAutoScalingSettings: Type.Optional(
      Type.Intersect([
        AutoScalingSettingsDescriptionSchema,
        Type.Any({
          description:
            "Auto scaling settings for a global secondary index replica's write capacity units.",
        }),
      ]),
    ),
  },
  {
    ref: 'ReplicaGlobalSecondaryIndexSettingsDescription',
    description: 'Represents the properties of a global secondary index.',
  },
)

export type ReplicaGlobalSecondaryIndexSettingsDescription = Static<
  typeof ReplicaGlobalSecondaryIndexSettingsDescriptionSchema
>

export const ReplicaGlobalSecondaryIndexSettingsDescriptionListSchema = Type.Array(
  ReplicaGlobalSecondaryIndexSettingsDescriptionSchema,
  { ref: 'ReplicaGlobalSecondaryIndexSettingsDescriptionList' },
)

export type ReplicaGlobalSecondaryIndexSettingsDescriptionList = Static<
  typeof ReplicaGlobalSecondaryIndexSettingsDescriptionListSchema
>

export const ReplicaSettingsDescriptionSchema = Type.Object(
  {
    RegionName: Type.Intersect([
      RegionNameSchema,
      Type.Any({ description: 'The Region name of the replica.' }),
    ]),
    ReplicaStatus: Type.Optional(
      Type.Intersect([
        ReplicaStatusSchema,
        Type.Any({
          description:
            '<p>The current state of the Region:</p> <ul> <li> <p> <code>CREATING</code> - The Region is being created.</p> </li> <li> <p> <code>UPDATING</code> - The Region is being updated.</p> </li> <li> <p> <code>DELETING</code> - The Region is being deleted.</p> </li> <li> <p> <code>ACTIVE</code> - The Region is ready for use.</p> </li> </ul>',
        }),
      ]),
    ),
    ReplicaBillingModeSummary: Type.Optional(
      Type.Intersect([
        BillingModeSummarySchema,
        Type.Any({ description: 'The read/write capacity mode of the replica.' }),
      ]),
    ),
    ReplicaProvisionedReadCapacityUnits: Type.Optional(
      Type.Intersect([
        NonNegativeLongObjectSchema,
        Type.Any({
          description:
            'The maximum number of strongly consistent reads consumed per second before DynamoDB returns a <code>ThrottlingException</code>. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/WorkingWithTables.html#ProvisionedThroughput">Specifying Read and Write Requirements</a> in the <i>Amazon DynamoDB Developer Guide</i>. ',
        }),
      ]),
    ),
    ReplicaProvisionedReadCapacityAutoScalingSettings: Type.Optional(
      Type.Intersect([
        AutoScalingSettingsDescriptionSchema,
        Type.Any({
          description: "Auto scaling settings for a global table replica's read capacity units.",
        }),
      ]),
    ),
    ReplicaProvisionedWriteCapacityUnits: Type.Optional(
      Type.Intersect([
        NonNegativeLongObjectSchema,
        Type.Any({
          description:
            'The maximum number of writes consumed per second before DynamoDB returns a <code>ThrottlingException</code>. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/WorkingWithTables.html#ProvisionedThroughput">Specifying Read and Write Requirements</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
        }),
      ]),
    ),
    ReplicaProvisionedWriteCapacityAutoScalingSettings: Type.Optional(
      Type.Intersect([
        AutoScalingSettingsDescriptionSchema,
        Type.Any({
          description: "Auto scaling settings for a global table replica's write capacity units.",
        }),
      ]),
    ),
    ReplicaGlobalSecondaryIndexSettings: Type.Optional(
      Type.Intersect([
        ReplicaGlobalSecondaryIndexSettingsDescriptionListSchema,
        Type.Any({ description: 'Replica global secondary index settings for the global table.' }),
      ]),
    ),
    ReplicaTableClassSummary: Type.Optional(TableClassSummarySchema),
  },
  { ref: 'ReplicaSettingsDescription', description: 'Represents the properties of a replica.' },
)

export type ReplicaSettingsDescription = Static<typeof ReplicaSettingsDescriptionSchema>

export const ReplicaSettingsDescriptionListSchema = Type.Array(ReplicaSettingsDescriptionSchema, {
  ref: 'ReplicaSettingsDescriptionList',
})

export type ReplicaSettingsDescriptionList = Static<typeof ReplicaSettingsDescriptionListSchema>

export const DescribeGlobalTableSettingsOutputSchema = Type.Object(
  {
    GlobalTableName: Type.Optional(
      Type.Intersect([TableNameSchema, Type.Any({ description: 'The name of the global table.' })]),
    ),
    ReplicaSettings: Type.Optional(
      Type.Intersect([
        ReplicaSettingsDescriptionListSchema,
        Type.Any({ description: 'The Region-specific settings for the global table.' }),
      ]),
    ),
  },
  { ref: 'DescribeGlobalTableSettingsOutput' },
)

export type DescribeGlobalTableSettingsOutput = Static<
  typeof DescribeGlobalTableSettingsOutputSchema
>

export const DescribeGlobalTableSettingsInputSchema = Type.Object(
  {
    GlobalTableName: Type.Intersect([
      TableNameSchema,
      Type.Any({ description: 'The name of the global table to describe.' }),
    ]),
  },
  { ref: 'DescribeGlobalTableSettingsInput' },
)

export type DescribeGlobalTableSettingsInput = Static<typeof DescribeGlobalTableSettingsInputSchema>

export const ImportArnSchema = Type.String({ ref: 'ImportArn', minLength: 37, maxLength: 1024 })

export type ImportArn = Static<typeof ImportArnSchema>

export const ImportStatusSchema = Type.Union(
  [
    Type.Literal('IN_PROGRESS'),
    Type.Literal('COMPLETED'),
    Type.Literal('CANCELLING'),
    Type.Literal('CANCELLED'),
    Type.Literal('FAILED'),
  ],
  { ref: 'ImportStatus' },
)

export type ImportStatus = Static<typeof ImportStatusSchema>

export const S3BucketSourceSchema = Type.Object(
  {
    S3BucketOwner: Type.Optional(
      Type.Intersect([
        S3BucketOwnerSchema,
        Type.Any({
          description:
            ' The account number of the S3 bucket that is being imported from. If the bucket is owned by the requester this is optional. ',
        }),
      ]),
    ),
    S3Bucket: Type.Intersect([
      S3BucketSchema,
      Type.Any({ description: ' The S3 bucket that is being imported from. ' }),
    ]),
    S3KeyPrefix: Type.Optional(
      Type.Intersect([
        S3PrefixSchema,
        Type.Any({
          description: ' The key prefix shared by all S3 Objects that are being imported. ',
        }),
      ]),
    ),
  },
  { ref: 'S3BucketSource', description: ' The S3 bucket that is being imported from. ' },
)

export type S3BucketSource = Static<typeof S3BucketSourceSchema>

export const ErrorCountSchema = Type.Integer({ ref: 'ErrorCount', minimum: 0 })

export type ErrorCount = Static<typeof ErrorCountSchema>

export const CloudWatchLogGroupArnSchema = Type.String({
  ref: 'CloudWatchLogGroupArn',
  minLength: 1,
  maxLength: 1024,
})

export type CloudWatchLogGroupArn = Static<typeof CloudWatchLogGroupArnSchema>

export const InputFormatSchema = Type.Union(
  [Type.Literal('DYNAMODB_JSON'), Type.Literal('ION'), Type.Literal('CSV')],
  { ref: 'InputFormat' },
)

export type InputFormat = Static<typeof InputFormatSchema>

export const CsvDelimiterSchema = Type.String({
  ref: 'CsvDelimiter',
  pattern: '[,;:|\\t ]',
  minLength: 1,
  maxLength: 1,
})

export type CsvDelimiter = Static<typeof CsvDelimiterSchema>

export const CsvHeaderSchema = Type.String({
  ref: 'CsvHeader',
  pattern: '[\\x20-\\x21\\x23-\\x2B\\x2D-\\x7E]*',
  minLength: 1,
  maxLength: 65536,
})

export type CsvHeader = Static<typeof CsvHeaderSchema>

export const CsvHeaderListSchema = Type.Array(CsvHeaderSchema, {
  ref: 'CsvHeaderList',
  minItems: 1,
  maxItems: 255,
})

export type CsvHeaderList = Static<typeof CsvHeaderListSchema>

export const CsvOptionsSchema = Type.Object(
  {
    Delimiter: Type.Optional(
      Type.Intersect([
        CsvDelimiterSchema,
        Type.Any({
          description: ' The delimiter used for separating items in the CSV file being imported. ',
        }),
      ]),
    ),
    HeaderList: Type.Optional(
      Type.Intersect([
        CsvHeaderListSchema,
        Type.Any({
          description:
            ' List of the headers used to specify a common header for all source CSV files being imported. If this field is specified then the first line of each CSV file is treated as data instead of the header. If this field is not specified the the first line of each CSV file is treated as the header. ',
        }),
      ]),
    ),
  },
  { ref: 'CsvOptions', description: ' Processing options for the CSV file being imported. ' },
)

export type CsvOptions = Static<typeof CsvOptionsSchema>

export const InputFormatOptionsSchema = Type.Object(
  {
    Csv: Type.Optional(
      Type.Intersect([
        CsvOptionsSchema,
        Type.Any({
          description:
            ' The options for imported source files in CSV format. The values are Delimiter and HeaderList. ',
        }),
      ]),
    ),
  },
  {
    ref: 'InputFormatOptions',
    description:
      ' The format options for the data that was imported into the target table. There is one value, CsvOption.',
  },
)

export type InputFormatOptions = Static<typeof InputFormatOptionsSchema>

export const InputCompressionTypeSchema = Type.Union(
  [Type.Literal('GZIP'), Type.Literal('ZSTD'), Type.Literal('NONE')],
  { ref: 'InputCompressionType' },
)

export type InputCompressionType = Static<typeof InputCompressionTypeSchema>

export const TableCreationParametersSchema = Type.Object(
  {
    TableName: Type.Intersect([
      TableNameSchema,
      Type.Any({ description: ' The name of the table created as part of the import operation. ' }),
    ]),
    AttributeDefinitions: Type.Intersect([
      AttributeDefinitionsSchema,
      Type.Any({
        description: ' The attributes of the table created as part of the import operation. ',
      }),
    ]),
    KeySchema: Type.Intersect([
      KeySchemaSchema,
      Type.Any({
        description:
          ' The primary key and option sort key of the table created as part of the import operation. ',
      }),
    ]),
    BillingMode: Type.Optional(
      Type.Intersect([
        BillingModeSchema,
        Type.Any({
          description:
            ' The billing mode for provisioning the table created as part of the import operation. ',
        }),
      ]),
    ),
    ProvisionedThroughput: Type.Optional(ProvisionedThroughputSchema),
    SSESpecification: Type.Optional(SSESpecificationSchema),
    GlobalSecondaryIndexes: Type.Optional(
      Type.Intersect([
        GlobalSecondaryIndexListSchema,
        Type.Any({
          description:
            ' The Global Secondary Indexes (GSI) of the table to be created as part of the import operation. ',
        }),
      ]),
    ),
  },
  {
    ref: 'TableCreationParameters',
    description: ' The parameters for the table created as part of the import operation. ',
  },
)

export type TableCreationParameters = Static<typeof TableCreationParametersSchema>

export const ImportStartTimeSchema = Type.String({ ref: 'ImportStartTime', format: 'date-time' })

export type ImportStartTime = Static<typeof ImportStartTimeSchema>

export const ImportEndTimeSchema = Type.String({ ref: 'ImportEndTime', format: 'date-time' })

export type ImportEndTime = Static<typeof ImportEndTimeSchema>

export const ProcessedItemCountSchema = Type.Integer({ ref: 'ProcessedItemCount', minimum: 0 })

export type ProcessedItemCount = Static<typeof ProcessedItemCountSchema>

export const ImportedItemCountSchema = Type.Integer({ ref: 'ImportedItemCount', minimum: 0 })

export type ImportedItemCount = Static<typeof ImportedItemCountSchema>

export const ImportTableDescriptionSchema = Type.Object(
  {
    ImportArn: Type.Optional(
      Type.Intersect([
        ImportArnSchema,
        Type.Any({
          description: ' The Amazon Resource Number (ARN) corresponding to the import request. ',
        }),
      ]),
    ),
    ImportStatus: Type.Optional(
      Type.Intersect([
        ImportStatusSchema,
        Type.Any({ description: ' The status of the import. ' }),
      ]),
    ),
    TableArn: Type.Optional(
      Type.Intersect([
        TableArnSchema,
        Type.Any({
          description: ' The Amazon Resource Number (ARN) of the table being imported into. ',
        }),
      ]),
    ),
    TableId: Type.Optional(
      Type.Intersect([
        TableIdSchema,
        Type.Any({
          description: ' The table id corresponding to the table created by import table process. ',
        }),
      ]),
    ),
    ClientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({
          description:
            ' The client token that was provided for the import task. Reusing the client token on retry makes a call to <code>ImportTable</code> idempotent. ',
        }),
      ]),
    ),
    S3BucketSource: Type.Optional(
      Type.Intersect([
        S3BucketSourceSchema,
        Type.Any({
          description:
            ' Values for the S3 bucket the source file is imported from. Includes bucket name (required), key prefix (optional) and bucket account owner ID (optional). ',
        }),
      ]),
    ),
    ErrorCount: Type.Optional(
      Type.Intersect([
        ErrorCountSchema,
        Type.Any({
          description:
            ' The number of errors occurred on importing the source file into the target table. ',
        }),
      ]),
    ),
    CloudWatchLogGroupArn: Type.Optional(
      Type.Intersect([
        CloudWatchLogGroupArnSchema,
        Type.Any({
          description:
            ' The Amazon Resource Number (ARN) of the Cloudwatch Log Group associated with the target table. ',
        }),
      ]),
    ),
    InputFormat: Type.Optional(
      Type.Intersect([
        InputFormatSchema,
        Type.Any({ description: ' The format of the source data going into the target table. ' }),
      ]),
    ),
    InputFormatOptions: Type.Optional(
      Type.Intersect([
        InputFormatOptionsSchema,
        Type.Any({
          description:
            ' The format options for the data that was imported into the target table. There is one value, CsvOption. ',
        }),
      ]),
    ),
    InputCompressionType: Type.Optional(
      Type.Intersect([
        InputCompressionTypeSchema,
        Type.Any({
          description:
            ' The compression options for the data that has been imported into the target table. The values are NONE, GZIP, or ZSTD. ',
        }),
      ]),
    ),
    TableCreationParameters: Type.Optional(
      Type.Intersect([
        TableCreationParametersSchema,
        Type.Any({
          description: ' The parameters for the new table that is being imported into. ',
        }),
      ]),
    ),
    StartTime: Type.Optional(
      Type.Intersect([
        ImportStartTimeSchema,
        Type.Any({ description: ' The time when this import task started. ' }),
      ]),
    ),
    EndTime: Type.Optional(
      Type.Intersect([
        ImportEndTimeSchema,
        Type.Any({
          description:
            ' The time at which the creation of the table associated with this import task completed. ',
        }),
      ]),
    ),
    ProcessedSizeBytes: Type.Optional(
      Type.Intersect([
        LongObjectSchema,
        Type.Any({
          description: ' The total size of data processed from the source file, in Bytes. ',
        }),
      ]),
    ),
    ProcessedItemCount: Type.Optional(
      Type.Intersect([
        ProcessedItemCountSchema,
        Type.Any({ description: ' The total number of items processed from the source file. ' }),
      ]),
    ),
    ImportedItemCount: Type.Optional(
      Type.Intersect([
        ImportedItemCountSchema,
        Type.Any({
          description: ' The number of items successfully imported into the new table. ',
        }),
      ]),
    ),
    FailureCode: Type.Optional(
      Type.Intersect([
        FailureCodeSchema,
        Type.Any({
          description:
            ' The error code corresponding to the failure that the import job ran into during execution. ',
        }),
      ]),
    ),
    FailureMessage: Type.Optional(
      Type.Intersect([
        FailureMessageSchema,
        Type.Any({
          description:
            ' The error message corresponding to the failure that the import job ran into during execution. ',
        }),
      ]),
    ),
  },
  {
    ref: 'ImportTableDescription',
    description: ' Represents the properties of the table being imported into. ',
  },
)

export type ImportTableDescription = Static<typeof ImportTableDescriptionSchema>

export const DescribeImportOutputSchema = Type.Object(
  {
    ImportTableDescription: Type.Intersect([
      ImportTableDescriptionSchema,
      Type.Any({
        description:
          ' Represents the properties of the table created for the import, and parameters of the import. The import parameters include import status, how many items were processed, and how many errors were encountered. ',
      }),
    ]),
  },
  { ref: 'DescribeImportOutput' },
)

export type DescribeImportOutput = Static<typeof DescribeImportOutputSchema>

export const DescribeImportInputSchema = Type.Object(
  {
    ImportArn: Type.Intersect([
      ImportArnSchema,
      Type.Any({
        description:
          " The Amazon Resource Name (ARN) associated with the table you're importing to. ",
      }),
    ]),
  },
  { ref: 'DescribeImportInput' },
)

export type DescribeImportInput = Static<typeof DescribeImportInputSchema>

export const ImportNotFoundExceptionSchema = Type.Any({ ref: 'ImportNotFoundException' })

export type ImportNotFoundException = Static<typeof ImportNotFoundExceptionSchema>

export const DestinationStatusSchema = Type.Union(
  [
    Type.Literal('ENABLING'),
    Type.Literal('ACTIVE'),
    Type.Literal('DISABLING'),
    Type.Literal('DISABLED'),
    Type.Literal('ENABLE_FAILED'),
  ],
  { ref: 'DestinationStatus' },
)

export type DestinationStatus = Static<typeof DestinationStatusSchema>

export const KinesisDataStreamDestinationSchema = Type.Object(
  {
    StreamArn: Type.Optional(
      Type.Intersect([
        StreamArnSchema,
        Type.Any({ description: 'The ARN for a specific Kinesis data stream.' }),
      ]),
    ),
    DestinationStatus: Type.Optional(
      Type.Intersect([
        DestinationStatusSchema,
        Type.Any({ description: 'The current status of replication.' }),
      ]),
    ),
    DestinationStatusDescription: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The human-readable string that corresponds to the replica status.',
        }),
      ]),
    ),
  },
  {
    ref: 'KinesisDataStreamDestination',
    description: 'Describes a Kinesis data stream destination.',
  },
)

export type KinesisDataStreamDestination = Static<typeof KinesisDataStreamDestinationSchema>

export const KinesisDataStreamDestinationsSchema = Type.Array(KinesisDataStreamDestinationSchema, {
  ref: 'KinesisDataStreamDestinations',
})

export type KinesisDataStreamDestinations = Static<typeof KinesisDataStreamDestinationsSchema>

export const DescribeKinesisStreamingDestinationOutputSchema = Type.Object(
  {
    TableName: Type.Optional(
      Type.Intersect([
        TableNameSchema,
        Type.Any({ description: 'The name of the table being described.' }),
      ]),
    ),
    KinesisDataStreamDestinations: Type.Optional(
      Type.Intersect([
        KinesisDataStreamDestinationsSchema,
        Type.Any({ description: 'The list of replica structures for the table being described.' }),
      ]),
    ),
  },
  { ref: 'DescribeKinesisStreamingDestinationOutput' },
)

export type DescribeKinesisStreamingDestinationOutput = Static<
  typeof DescribeKinesisStreamingDestinationOutputSchema
>

export const DescribeKinesisStreamingDestinationInputSchema = Type.Object(
  {
    TableName: Type.Intersect([
      TableNameSchema,
      Type.Any({ description: 'The name of the table being described.' }),
    ]),
  },
  { ref: 'DescribeKinesisStreamingDestinationInput' },
)

export type DescribeKinesisStreamingDestinationInput = Static<
  typeof DescribeKinesisStreamingDestinationInputSchema
>

export const DescribeLimitsOutputSchema = Type.Object(
  {
    AccountMaxReadCapacityUnits: Type.Optional(
      Type.Intersect([
        PositiveLongObjectSchema,
        Type.Any({
          description:
            'The maximum total read capacity units that your account allows you to provision across all of your tables in this Region.',
        }),
      ]),
    ),
    AccountMaxWriteCapacityUnits: Type.Optional(
      Type.Intersect([
        PositiveLongObjectSchema,
        Type.Any({
          description:
            'The maximum total write capacity units that your account allows you to provision across all of your tables in this Region.',
        }),
      ]),
    ),
    TableMaxReadCapacityUnits: Type.Optional(
      Type.Intersect([
        PositiveLongObjectSchema,
        Type.Any({
          description:
            'The maximum read capacity units that your account allows you to provision for a new table that you are creating in this Region, including the read capacity units provisioned for its global secondary indexes (GSIs).',
        }),
      ]),
    ),
    TableMaxWriteCapacityUnits: Type.Optional(
      Type.Intersect([
        PositiveLongObjectSchema,
        Type.Any({
          description:
            'The maximum write capacity units that your account allows you to provision for a new table that you are creating in this Region, including the write capacity units provisioned for its global secondary indexes (GSIs).',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeLimitsOutput',
    description: 'Represents the output of a <code>DescribeLimits</code> operation.',
    examples: [
      {
        AccountMaxReadCapacityUnits: 20000,
        AccountMaxWriteCapacityUnits: 20000,
        TableMaxReadCapacityUnits: 10000,
        TableMaxWriteCapacityUnits: 10000,
      },
    ],
  },
)

export type DescribeLimitsOutput = Static<typeof DescribeLimitsOutputSchema>

export const DescribeLimitsInputSchema = Type.Object(
  {},
  {
    ref: 'DescribeLimitsInput',
    description: 'Represents the input of a <code>DescribeLimits</code> operation. Has no content.',
  },
)

export type DescribeLimitsInput = Static<typeof DescribeLimitsInputSchema>

export const DescribeTableOutputSchema = Type.Object(
  {
    Table: Type.Optional(
      Type.Intersect([
        TableDescriptionSchema,
        Type.Any({ description: 'The properties of the table.' }),
      ]),
    ),
  },
  {
    ref: 'DescribeTableOutput',
    description: 'Represents the output of a <code>DescribeTable</code> operation.',
    examples: [
      {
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
    ],
  },
)

export type DescribeTableOutput = Static<typeof DescribeTableOutputSchema>

export const DescribeTableInputSchema = Type.Object(
  {
    TableName: Type.Intersect([
      TableNameSchema,
      Type.Any({ description: 'The name of the table to describe.' }),
    ]),
  },
  {
    ref: 'DescribeTableInput',
    description: 'Represents the input of a <code>DescribeTable</code> operation.',
  },
)

export type DescribeTableInput = Static<typeof DescribeTableInputSchema>

export const ReplicaGlobalSecondaryIndexAutoScalingDescriptionSchema = Type.Object(
  {
    IndexName: Type.Optional(
      Type.Intersect([
        IndexNameSchema,
        Type.Any({ description: 'The name of the global secondary index.' }),
      ]),
    ),
    IndexStatus: Type.Optional(
      Type.Intersect([
        IndexStatusSchema,
        Type.Any({
          description:
            '<p>The current state of the replica global secondary index:</p> <ul> <li> <p> <code>CREATING</code> - The index is being created.</p> </li> <li> <p> <code>UPDATING</code> - The table/index configuration is being updated. The table/index remains available for data operations when <code>UPDATING</code> </p> </li> <li> <p> <code>DELETING</code> - The index is being deleted.</p> </li> <li> <p> <code>ACTIVE</code> - The index is ready for use.</p> </li> </ul>',
        }),
      ]),
    ),
    ProvisionedReadCapacityAutoScalingSettings: Type.Optional(AutoScalingSettingsDescriptionSchema),
    ProvisionedWriteCapacityAutoScalingSettings: Type.Optional(
      AutoScalingSettingsDescriptionSchema,
    ),
  },
  {
    ref: 'ReplicaGlobalSecondaryIndexAutoScalingDescription',
    description: 'Represents the auto scaling configuration for a replica global secondary index.',
  },
)

export type ReplicaGlobalSecondaryIndexAutoScalingDescription = Static<
  typeof ReplicaGlobalSecondaryIndexAutoScalingDescriptionSchema
>

export const ReplicaGlobalSecondaryIndexAutoScalingDescriptionListSchema = Type.Array(
  ReplicaGlobalSecondaryIndexAutoScalingDescriptionSchema,
  { ref: 'ReplicaGlobalSecondaryIndexAutoScalingDescriptionList' },
)

export type ReplicaGlobalSecondaryIndexAutoScalingDescriptionList = Static<
  typeof ReplicaGlobalSecondaryIndexAutoScalingDescriptionListSchema
>

export const ReplicaAutoScalingDescriptionSchema = Type.Object(
  {
    RegionName: Type.Optional(
      Type.Intersect([
        RegionNameSchema,
        Type.Any({ description: 'The Region where the replica exists.' }),
      ]),
    ),
    GlobalSecondaryIndexes: Type.Optional(
      Type.Intersect([
        ReplicaGlobalSecondaryIndexAutoScalingDescriptionListSchema,
        Type.Any({ description: 'Replica-specific global secondary index auto scaling settings.' }),
      ]),
    ),
    ReplicaProvisionedReadCapacityAutoScalingSettings: Type.Optional(
      AutoScalingSettingsDescriptionSchema,
    ),
    ReplicaProvisionedWriteCapacityAutoScalingSettings: Type.Optional(
      AutoScalingSettingsDescriptionSchema,
    ),
    ReplicaStatus: Type.Optional(
      Type.Intersect([
        ReplicaStatusSchema,
        Type.Any({
          description:
            '<p>The current state of the replica:</p> <ul> <li> <p> <code>CREATING</code> - The replica is being created.</p> </li> <li> <p> <code>UPDATING</code> - The replica is being updated.</p> </li> <li> <p> <code>DELETING</code> - The replica is being deleted.</p> </li> <li> <p> <code>ACTIVE</code> - The replica is ready for use.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'ReplicaAutoScalingDescription',
    description: 'Represents the auto scaling settings of the replica.',
  },
)

export type ReplicaAutoScalingDescription = Static<typeof ReplicaAutoScalingDescriptionSchema>

export const ReplicaAutoScalingDescriptionListSchema = Type.Array(
  ReplicaAutoScalingDescriptionSchema,
  { ref: 'ReplicaAutoScalingDescriptionList' },
)

export type ReplicaAutoScalingDescriptionList = Static<
  typeof ReplicaAutoScalingDescriptionListSchema
>

export const TableAutoScalingDescriptionSchema = Type.Object(
  {
    TableName: Type.Optional(
      Type.Intersect([TableNameSchema, Type.Any({ description: 'The name of the table.' })]),
    ),
    TableStatus: Type.Optional(
      Type.Intersect([
        TableStatusSchema,
        Type.Any({
          description:
            '<p>The current state of the table:</p> <ul> <li> <p> <code>CREATING</code> - The table is being created.</p> </li> <li> <p> <code>UPDATING</code> - The table is being updated.</p> </li> <li> <p> <code>DELETING</code> - The table is being deleted.</p> </li> <li> <p> <code>ACTIVE</code> - The table is ready for use.</p> </li> </ul>',
        }),
      ]),
    ),
    Replicas: Type.Optional(
      Type.Intersect([
        ReplicaAutoScalingDescriptionListSchema,
        Type.Any({ description: 'Represents replicas of the global table.' }),
      ]),
    ),
  },
  {
    ref: 'TableAutoScalingDescription',
    description: 'Represents the auto scaling configuration for a global table.',
  },
)

export type TableAutoScalingDescription = Static<typeof TableAutoScalingDescriptionSchema>

export const DescribeTableReplicaAutoScalingOutputSchema = Type.Object(
  {
    TableAutoScalingDescription: Type.Optional(
      Type.Intersect([
        TableAutoScalingDescriptionSchema,
        Type.Any({ description: 'Represents the auto scaling properties of the table.' }),
      ]),
    ),
  },
  { ref: 'DescribeTableReplicaAutoScalingOutput' },
)

export type DescribeTableReplicaAutoScalingOutput = Static<
  typeof DescribeTableReplicaAutoScalingOutputSchema
>

export const DescribeTableReplicaAutoScalingInputSchema = Type.Object(
  {
    TableName: Type.Intersect([
      TableNameSchema,
      Type.Any({ description: 'The name of the table.' }),
    ]),
  },
  { ref: 'DescribeTableReplicaAutoScalingInput' },
)

export type DescribeTableReplicaAutoScalingInput = Static<
  typeof DescribeTableReplicaAutoScalingInputSchema
>

export const DescribeTimeToLiveOutputSchema = Type.Object(
  {
    TimeToLiveDescription: Type.Optional(
      Type.Intersect([TimeToLiveDescriptionSchema, Type.Any({ description: '<p/>' })]),
    ),
  },
  { ref: 'DescribeTimeToLiveOutput' },
)

export type DescribeTimeToLiveOutput = Static<typeof DescribeTimeToLiveOutputSchema>

export const DescribeTimeToLiveInputSchema = Type.Object(
  {
    TableName: Type.Intersect([
      TableNameSchema,
      Type.Any({ description: 'The name of the table to be described.' }),
    ]),
  },
  { ref: 'DescribeTimeToLiveInput' },
)

export type DescribeTimeToLiveInput = Static<typeof DescribeTimeToLiveInputSchema>

export const KinesisStreamingDestinationOutputSchema = Type.Object(
  {
    TableName: Type.Optional(
      Type.Intersect([
        TableNameSchema,
        Type.Any({ description: 'The name of the table being modified.' }),
      ]),
    ),
    StreamArn: Type.Optional(
      Type.Intersect([
        StreamArnSchema,
        Type.Any({ description: 'The ARN for the specific Kinesis data stream.' }),
      ]),
    ),
    DestinationStatus: Type.Optional(
      Type.Intersect([
        DestinationStatusSchema,
        Type.Any({ description: 'The current status of the replication.' }),
      ]),
    ),
  },
  { ref: 'KinesisStreamingDestinationOutput' },
)

export type KinesisStreamingDestinationOutput = Static<
  typeof KinesisStreamingDestinationOutputSchema
>

export const KinesisStreamingDestinationInputSchema = Type.Object(
  {
    TableName: Type.Intersect([
      TableNameSchema,
      Type.Any({ description: 'The name of the DynamoDB table.' }),
    ]),
    StreamArn: Type.Intersect([
      StreamArnSchema,
      Type.Any({ description: 'The ARN for a Kinesis data stream.' }),
    ]),
  },
  { ref: 'KinesisStreamingDestinationInput' },
)

export type KinesisStreamingDestinationInput = Static<typeof KinesisStreamingDestinationInputSchema>

export const PartiQLNextTokenSchema = Type.String({
  ref: 'PartiQLNextToken',
  minLength: 1,
  maxLength: 32768,
})

export type PartiQLNextToken = Static<typeof PartiQLNextTokenSchema>

export const ExecuteStatementOutputSchema = Type.Object(
  {
    Items: Type.Optional(
      Type.Intersect([
        ItemListSchema,
        Type.Any({
          description:
            'If a read operation was used, this property will contain the result of the read operation; a map of attribute names and their values. For the write operations this value will be empty.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        PartiQLNextTokenSchema,
        Type.Any({
          description:
            'If the response of a read request exceeds the response payload limit DynamoDB will set this value in the response. If set, you can use that this value in the subsequent request to get the remaining results.',
        }),
      ]),
    ),
    ConsumedCapacity: Type.Optional(ConsumedCapacitySchema),
    LastEvaluatedKey: Type.Optional(
      Type.Intersect([
        KeySchema,
        Type.Any({
          description:
            'The primary key of the item where the operation stopped, inclusive of the previous result set. Use this value to start a new operation, excluding this value in the new request. If <code>LastEvaluatedKey</code> is empty, then the "last page" of results has been processed and there is no more data to be retrieved. If <code>LastEvaluatedKey</code> is not empty, it does not necessarily mean that there is more data in the result set. The only way to know when you have reached the end of the result set is when <code>LastEvaluatedKey</code> is empty. ',
        }),
      ]),
    ),
  },
  { ref: 'ExecuteStatementOutput' },
)

export type ExecuteStatementOutput = Static<typeof ExecuteStatementOutputSchema>

export const PositiveIntegerObjectSchema = Type.Integer({
  ref: 'PositiveIntegerObject',
  minimum: 1,
})

export type PositiveIntegerObject = Static<typeof PositiveIntegerObjectSchema>

export const ExecuteStatementInputSchema = Type.Object(
  {
    Statement: Type.Intersect([
      PartiQLStatementSchema,
      Type.Any({ description: 'The PartiQL statement representing the operation to run.' }),
    ]),
    Parameters: Type.Optional(
      Type.Intersect([
        PreparedStatementParametersSchema,
        Type.Any({ description: 'The parameters for the PartiQL statement, if any.' }),
      ]),
    ),
    ConsistentRead: Type.Optional(
      Type.Intersect([
        ConsistentReadSchema,
        Type.Any({
          description:
            'The consistency of a read operation. If set to <code>true</code>, then a strongly consistent read is used; otherwise, an eventually consistent read is used.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        PartiQLNextTokenSchema,
        Type.Any({
          description:
            'Set this value to get remaining results, if <code>NextToken</code> was returned in the statement response.',
        }),
      ]),
    ),
    ReturnConsumedCapacity: Type.Optional(ReturnConsumedCapacitySchema),
    Limit: Type.Optional(
      Type.Intersect([
        PositiveIntegerObjectSchema,
        Type.Any({
          description:
            'The maximum number of items to evaluate (not necessarily the number of matching items). If DynamoDB processes the number of items up to the limit while processing the results, it stops the operation and returns the matching values up to that point, along with a key in <code>LastEvaluatedKey</code> to apply in a subsequent operation so you can pick up where you left off. Also, if the processed dataset size exceeds 1 MB before DynamoDB reaches this limit, it stops the operation and returns the matching values up to the limit, and a key in <code>LastEvaluatedKey</code> to apply in a subsequent operation to continue the operation. ',
        }),
      ]),
    ),
    ReturnValuesOnConditionCheckFailure: Type.Optional(
      Type.Intersect([
        ReturnValuesOnConditionCheckFailureSchema,
        Type.Any({
          description:
            '<p>An optional parameter that returns the item attributes for an <code>ExecuteStatement</code> operation that failed a condition check.</p> <p>There is no additional cost associated with requesting a return value aside from the small network and processing overhead of receiving a larger response. No read capacity units are consumed.</p>',
        }),
      ]),
    ),
  },
  { ref: 'ExecuteStatementInput' },
)

export type ExecuteStatementInput = Static<typeof ExecuteStatementInputSchema>

export const DuplicateItemExceptionSchema = Type.Any({ ref: 'DuplicateItemException' })

export type DuplicateItemException = Static<typeof DuplicateItemExceptionSchema>

export const ItemResponseSchema = Type.Object(
  {
    Item: Type.Optional(
      Type.Intersect([
        AttributeMapSchema,
        Type.Any({
          description: 'Map of attribute data consisting of the data type and attribute value.',
        }),
      ]),
    ),
  },
  { ref: 'ItemResponse', description: 'Details for the requested item.' },
)

export type ItemResponse = Static<typeof ItemResponseSchema>

export const ItemResponseListSchema = Type.Array(ItemResponseSchema, {
  ref: 'ItemResponseList',
  minItems: 1,
  maxItems: 100,
})

export type ItemResponseList = Static<typeof ItemResponseListSchema>

export const ExecuteTransactionOutputSchema = Type.Object(
  {
    Responses: Type.Optional(
      Type.Intersect([
        ItemResponseListSchema,
        Type.Any({ description: 'The response to a PartiQL transaction.' }),
      ]),
    ),
    ConsumedCapacity: Type.Optional(
      Type.Intersect([
        ConsumedCapacityMultipleSchema,
        Type.Any({
          description:
            'The capacity units consumed by the entire operation. The values of the list are ordered according to the ordering of the statements.',
        }),
      ]),
    ),
  },
  { ref: 'ExecuteTransactionOutput' },
)

export type ExecuteTransactionOutput = Static<typeof ExecuteTransactionOutputSchema>

export const ParameterizedStatementSchema = Type.Object(
  {
    Statement: Type.Intersect([
      PartiQLStatementSchema,
      Type.Any({ description: ' A PartiQL statment that uses parameters. ' }),
    ]),
    Parameters: Type.Optional(
      Type.Intersect([
        PreparedStatementParametersSchema,
        Type.Any({ description: ' The parameter values. ' }),
      ]),
    ),
    ReturnValuesOnConditionCheckFailure: Type.Optional(
      Type.Intersect([
        ReturnValuesOnConditionCheckFailureSchema,
        Type.Any({
          description:
            '<p>An optional parameter that returns the item attributes for a PartiQL <code>ParameterizedStatement</code> operation that failed a condition check.</p> <p>There is no additional cost associated with requesting a return value aside from the small network and processing overhead of receiving a larger response. No read capacity units are consumed.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'ParameterizedStatement',
    description: ' Represents a PartiQL statment that uses parameters. ',
  },
)

export type ParameterizedStatement = Static<typeof ParameterizedStatementSchema>

export const ParameterizedStatementsSchema = Type.Array(ParameterizedStatementSchema, {
  ref: 'ParameterizedStatements',
  minItems: 1,
  maxItems: 100,
})

export type ParameterizedStatements = Static<typeof ParameterizedStatementsSchema>

export const ClientRequestTokenSchema = Type.String({
  ref: 'ClientRequestToken',
  minLength: 1,
  maxLength: 36,
})

export type ClientRequestToken = Static<typeof ClientRequestTokenSchema>

export const ExecuteTransactionInputSchema = Type.Object(
  {
    TransactStatements: Type.Intersect([
      ParameterizedStatementsSchema,
      Type.Any({
        description: 'The list of PartiQL statements representing the transaction to run.',
      }),
    ]),
    ClientRequestToken: Type.Optional(
      Type.Intersect([
        ClientRequestTokenSchema,
        Type.Any({
          description:
            'Set this value to get remaining results, if <code>NextToken</code> was returned in the statement response.',
        }),
      ]),
    ),
    ReturnConsumedCapacity: Type.Optional(
      Type.Intersect([
        ReturnConsumedCapacitySchema,
        Type.Any({
          description:
            'Determines the level of detail about either provisioned or on-demand throughput consumption that is returned in the response. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/APIReference/API_TransactGetItems.html">TransactGetItems</a> and <a href="https://docs.aws.amazon.com/amazondynamodb/latest/APIReference/API_TransactWriteItems.html">TransactWriteItems</a>.',
        }),
      ]),
    ),
  },
  { ref: 'ExecuteTransactionInput' },
)

export type ExecuteTransactionInput = Static<typeof ExecuteTransactionInputSchema>

export const TransactionCanceledExceptionSchema = Type.Any({ ref: 'TransactionCanceledException' })

export type TransactionCanceledException = Static<typeof TransactionCanceledExceptionSchema>

export const TransactionInProgressExceptionSchema = Type.Any({
  ref: 'TransactionInProgressException',
})

export type TransactionInProgressException = Static<typeof TransactionInProgressExceptionSchema>

export const IdempotentParameterMismatchExceptionSchema = Type.Any({
  ref: 'IdempotentParameterMismatchException',
})

export type IdempotentParameterMismatchException = Static<
  typeof IdempotentParameterMismatchExceptionSchema
>

export const ExportTableToPointInTimeOutputSchema = Type.Object(
  {
    ExportDescription: Type.Optional(
      Type.Intersect([
        ExportDescriptionSchema,
        Type.Any({ description: 'Contains a description of the table export.' }),
      ]),
    ),
  },
  { ref: 'ExportTableToPointInTimeOutput' },
)

export type ExportTableToPointInTimeOutput = Static<typeof ExportTableToPointInTimeOutputSchema>

export const ExportTableToPointInTimeInputSchema = Type.Object(
  {
    TableArn: Type.Intersect([
      TableArnSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) associated with the table to export.',
      }),
    ]),
    ExportTime: Type.Optional(
      Type.Intersect([
        ExportTimeSchema,
        Type.Any({
          description:
            "Time in the past from which to export table data, counted in seconds from the start of the Unix epoch. The table export will be a snapshot of the table's state at this point in time.",
        }),
      ]),
    ),
    ClientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({
          description:
            '<p>Providing a <code>ClientToken</code> makes the call to <code>ExportTableToPointInTimeInput</code> idempotent, meaning that multiple identical calls have the same effect as one single call.</p> <p>A client token is valid for 8 hours after the first request that uses it is completed. After 8 hours, any request with the same client token is treated as a new request. Do not resubmit the same request with the same client token for more than 8 hours, or the result might not be idempotent.</p> <p>If you submit a request with the same client token but a change in other parameters within the 8-hour idempotency window, DynamoDB returns an <code>ImportConflictException</code>.</p>',
        }),
      ]),
    ),
    S3Bucket: Type.Intersect([
      S3BucketSchema,
      Type.Any({ description: 'The name of the Amazon S3 bucket to export the snapshot to.' }),
    ]),
    S3BucketOwner: Type.Optional(
      Type.Intersect([
        S3BucketOwnerSchema,
        Type.Any({
          description:
            'The ID of the Amazon Web Services account that owns the bucket the export will be stored in.',
        }),
      ]),
    ),
    S3Prefix: Type.Optional(
      Type.Intersect([
        S3PrefixSchema,
        Type.Any({
          description:
            'The Amazon S3 bucket prefix to use as the file name and path of the exported snapshot.',
        }),
      ]),
    ),
    S3SseAlgorithm: Type.Optional(
      Type.Intersect([
        S3SseAlgorithmSchema,
        Type.Any({
          description:
            '<p>Type of encryption used on the bucket where export data will be stored. Valid values for <code>S3SseAlgorithm</code> are:</p> <ul> <li> <p> <code>AES256</code> - server-side encryption with Amazon S3 managed keys</p> </li> <li> <p> <code>KMS</code> - server-side encryption with KMS managed keys</p> </li> </ul>',
        }),
      ]),
    ),
    S3SseKmsKeyId: Type.Optional(
      Type.Intersect([
        S3SseKmsKeyIdSchema,
        Type.Any({
          description:
            'The ID of the KMS managed key used to encrypt the S3 bucket where export data will be stored (if applicable).',
        }),
      ]),
    ),
    ExportFormat: Type.Optional(
      Type.Intersect([
        ExportFormatSchema,
        Type.Any({
          description:
            'The format for the exported data. Valid values for <code>ExportFormat</code> are <code>DYNAMODB_JSON</code> or <code>ION</code>.',
        }),
      ]),
    ),
  },
  { ref: 'ExportTableToPointInTimeInput' },
)

export type ExportTableToPointInTimeInput = Static<typeof ExportTableToPointInTimeInputSchema>

export const PointInTimeRecoveryUnavailableExceptionSchema = Type.Any({
  ref: 'PointInTimeRecoveryUnavailableException',
})

export type PointInTimeRecoveryUnavailableException = Static<
  typeof PointInTimeRecoveryUnavailableExceptionSchema
>

export const InvalidExportTimeExceptionSchema = Type.Any({ ref: 'InvalidExportTimeException' })

export type InvalidExportTimeException = Static<typeof InvalidExportTimeExceptionSchema>

export const ExportConflictExceptionSchema = Type.Any({ ref: 'ExportConflictException' })

export type ExportConflictException = Static<typeof ExportConflictExceptionSchema>

export const GetItemOutputSchema = Type.Object(
  {
    Item: Type.Optional(
      Type.Intersect([
        AttributeMapSchema,
        Type.Any({
          description:
            'A map of attribute names to <code>AttributeValue</code> objects, as specified by <code>ProjectionExpression</code>.',
        }),
      ]),
    ),
    ConsumedCapacity: Type.Optional(
      Type.Intersect([
        ConsumedCapacitySchema,
        Type.Any({
          description:
            'The capacity units consumed by the <code>GetItem</code> operation. The data returned includes the total provisioned throughput consumed, along with statistics for the table and any indexes involved in the operation. <code>ConsumedCapacity</code> is only returned if the <code>ReturnConsumedCapacity</code> parameter was specified. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/ProvisionedThroughput.html#ItemSizeCalculations.Reads">Provisioned Throughput</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
        }),
      ]),
    ),
  },
  {
    ref: 'GetItemOutput',
    description: 'Represents the output of a <code>GetItem</code> operation.',
    examples: [
      {
        Item: {
          AlbumTitle: { S: 'Songs About Life' },
          Artist: { S: 'Acme Band' },
          SongTitle: { S: 'Happy Day' },
        },
      },
    ],
  },
)

export type GetItemOutput = Static<typeof GetItemOutputSchema>

export const GetItemInputSchema = Type.Object(
  {
    TableName: Type.Intersect([
      TableNameSchema,
      Type.Any({ description: 'The name of the table containing the requested item.' }),
    ]),
    Key: Type.Intersect([
      KeySchema,
      Type.Any({
        description:
          '<p>A map of attribute names to <code>AttributeValue</code> objects, representing the primary key of the item to retrieve.</p> <p>For the primary key, you must provide all of the attributes. For example, with a simple primary key, you only need to provide a value for the partition key. For a composite primary key, you must provide values for both the partition key and the sort key.</p>',
      }),
    ]),
    AttributesToGet: Type.Optional(
      Type.Intersect([
        AttributeNameListSchema,
        Type.Any({
          description:
            'This is a legacy parameter. Use <code>ProjectionExpression</code> instead. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/LegacyConditionalParameters.AttributesToGet.html">AttributesToGet</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
        }),
      ]),
    ),
    ConsistentRead: Type.Optional(
      Type.Intersect([
        ConsistentReadSchema,
        Type.Any({
          description:
            'Determines the read consistency model: If set to <code>true</code>, then the operation uses strongly consistent reads; otherwise, the operation uses eventually consistent reads.',
        }),
      ]),
    ),
    ReturnConsumedCapacity: Type.Optional(ReturnConsumedCapacitySchema),
    ProjectionExpression: Type.Optional(
      Type.Intersect([
        ProjectionExpressionSchema,
        Type.Any({
          description:
            '<p>A string that identifies one or more attributes to retrieve from the table. These attributes can include scalars, sets, or elements of a JSON document. The attributes in the expression must be separated by commas.</p> <p>If no attribute names are specified, then all attributes are returned. If any of the requested attributes are not found, they do not appear in the result.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.AccessingItemAttributes.html">Specifying Item Attributes</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
        }),
      ]),
    ),
    ExpressionAttributeNames: Type.Optional(
      Type.Intersect([
        ExpressionAttributeNameMapSchema,
        Type.Any({
          description:
            '<p>One or more substitution tokens for attribute names in an expression. The following are some use cases for using <code>ExpressionAttributeNames</code>:</p> <ul> <li> <p>To access an attribute whose name conflicts with a DynamoDB reserved word.</p> </li> <li> <p>To create a placeholder for repeating occurrences of an attribute name in an expression.</p> </li> <li> <p>To prevent special characters in an attribute name from being misinterpreted in an expression.</p> </li> </ul> <p>Use the <b>#</b> character in an expression to dereference an attribute name. For example, consider the following attribute name:</p> <ul> <li> <p> <code>Percentile</code> </p> </li> </ul> <p>The name of this attribute conflicts with a reserved word, so it cannot be used directly in an expression. (For the complete list of reserved words, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/ReservedWords.html">Reserved Words</a> in the <i>Amazon DynamoDB Developer Guide</i>). To work around this, you could specify the following for <code>ExpressionAttributeNames</code>:</p> <ul> <li> <p> <code>{"#P":"Percentile"}</code> </p> </li> </ul> <p>You could then use this substitution in an expression, as in this example:</p> <ul> <li> <p> <code>#P = :val</code> </p> </li> </ul> <note> <p>Tokens that begin with the <b>:</b> character are <i>expression attribute values</i>, which are placeholders for the actual value at runtime.</p> </note> <p>For more information on expression attribute names, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.AccessingItemAttributes.html">Specifying Item Attributes</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'GetItemInput', description: 'Represents the input of a <code>GetItem</code> operation.' },
)

export type GetItemInput = Static<typeof GetItemInputSchema>

export const ImportTableOutputSchema = Type.Object(
  {
    ImportTableDescription: Type.Intersect([
      ImportTableDescriptionSchema,
      Type.Any({
        description:
          ' Represents the properties of the table created for the import, and parameters of the import. The import parameters include import status, how many items were processed, and how many errors were encountered. ',
      }),
    ]),
  },
  { ref: 'ImportTableOutput' },
)

export type ImportTableOutput = Static<typeof ImportTableOutputSchema>

export const ImportTableInputSchema = Type.Object(
  {
    ClientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({
          description:
            '<p>Providing a <code>ClientToken</code> makes the call to <code>ImportTableInput</code> idempotent, meaning that multiple identical calls have the same effect as one single call.</p> <p>A client token is valid for 8 hours after the first request that uses it is completed. After 8 hours, any request with the same client token is treated as a new request. Do not resubmit the same request with the same client token for more than 8 hours, or the result might not be idempotent.</p> <p>If you submit a request with the same client token but a change in other parameters within the 8-hour idempotency window, DynamoDB returns an <code>IdempotentParameterMismatch</code> exception.</p>',
        }),
      ]),
    ),
    S3BucketSource: Type.Intersect([
      S3BucketSourceSchema,
      Type.Any({ description: ' The S3 bucket that provides the source for the import. ' }),
    ]),
    InputFormat: Type.Intersect([
      InputFormatSchema,
      Type.Any({
        description:
          ' The format of the source data. Valid values for <code>ImportFormat</code> are <code>CSV</code>, <code>DYNAMODB_JSON</code> or <code>ION</code>. ',
      }),
    ]),
    InputFormatOptions: Type.Optional(
      Type.Intersect([
        InputFormatOptionsSchema,
        Type.Any({
          description: ' Additional properties that specify how the input is formatted, ',
        }),
      ]),
    ),
    InputCompressionType: Type.Optional(
      Type.Intersect([
        InputCompressionTypeSchema,
        Type.Any({
          description:
            ' Type of compression to be used on the input coming from the imported table. ',
        }),
      ]),
    ),
    TableCreationParameters: Type.Intersect([
      TableCreationParametersSchema,
      Type.Any({ description: 'Parameters for the table to import the data into. ' }),
    ]),
  },
  { ref: 'ImportTableInput' },
)

export type ImportTableInput = Static<typeof ImportTableInputSchema>

export const ImportConflictExceptionSchema = Type.Any({ ref: 'ImportConflictException' })

export type ImportConflictException = Static<typeof ImportConflictExceptionSchema>

export const BackupSummarySchema = Type.Object(
  {
    TableName: Type.Optional(
      Type.Intersect([TableNameSchema, Type.Any({ description: 'Name of the table.' })]),
    ),
    TableId: Type.Optional(
      Type.Intersect([
        TableIdSchema,
        Type.Any({ description: 'Unique identifier for the table.' }),
      ]),
    ),
    TableArn: Type.Optional(
      Type.Intersect([TableArnSchema, Type.Any({ description: 'ARN associated with the table.' })]),
    ),
    BackupArn: Type.Optional(
      Type.Intersect([
        BackupArnSchema,
        Type.Any({ description: 'ARN associated with the backup.' }),
      ]),
    ),
    BackupName: Type.Optional(
      Type.Intersect([
        BackupNameSchema,
        Type.Any({ description: 'Name of the specified backup.' }),
      ]),
    ),
    BackupCreationDateTime: Type.Optional(
      Type.Intersect([
        BackupCreationDateTimeSchema,
        Type.Any({ description: 'Time at which the backup was created.' }),
      ]),
    ),
    BackupExpiryDateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description:
            'Time at which the automatic on-demand backup created by DynamoDB will expire. This <code>SYSTEM</code> on-demand backup expires automatically 35 days after its creation.',
        }),
      ]),
    ),
    BackupStatus: Type.Optional(
      Type.Intersect([
        BackupStatusSchema,
        Type.Any({
          description: 'Backup can be in one of the following states: CREATING, ACTIVE, DELETED.',
        }),
      ]),
    ),
    BackupType: Type.Optional(
      Type.Intersect([
        BackupTypeSchema,
        Type.Any({
          description:
            '<p>BackupType:</p> <ul> <li> <p> <code>USER</code> - You create and manage these using the on-demand backup feature.</p> </li> <li> <p> <code>SYSTEM</code> - If you delete a table with point-in-time recovery enabled, a <code>SYSTEM</code> backup is automatically created and is retained for 35 days (at no additional cost). System backups allow you to restore the deleted table to the state it was in just before the point of deletion. </p> </li> <li> <p> <code>AWS_BACKUP</code> - On-demand backup created by you from Backup service.</p> </li> </ul>',
        }),
      ]),
    ),
    BackupSizeBytes: Type.Optional(
      Type.Intersect([
        BackupSizeBytesSchema,
        Type.Any({ description: 'Size of the backup in bytes.' }),
      ]),
    ),
  },
  { ref: 'BackupSummary', description: 'Contains details for the backup.' },
)

export type BackupSummary = Static<typeof BackupSummarySchema>

export const BackupSummariesSchema = Type.Array(BackupSummarySchema, { ref: 'BackupSummaries' })

export type BackupSummaries = Static<typeof BackupSummariesSchema>

export const ListBackupsOutputSchema = Type.Object(
  {
    BackupSummaries: Type.Optional(
      Type.Intersect([
        BackupSummariesSchema,
        Type.Any({ description: 'List of <code>BackupSummary</code> objects.' }),
      ]),
    ),
    LastEvaluatedBackupArn: Type.Optional(
      Type.Intersect([
        BackupArnSchema,
        Type.Any({
          description:
            '<p> The ARN of the backup last evaluated when the current page of results was returned, inclusive of the current page of results. This value may be specified as the <code>ExclusiveStartBackupArn</code> of a new <code>ListBackups</code> operation in order to fetch the next page of results. </p> <p> If <code>LastEvaluatedBackupArn</code> is empty, then the last page of results has been processed and there are no more results to be retrieved. </p> <p> If <code>LastEvaluatedBackupArn</code> is not empty, this may or may not indicate that there is more data to be returned. All results are guaranteed to have been returned if and only if no value for <code>LastEvaluatedBackupArn</code> is returned. </p>',
        }),
      ]),
    ),
  },
  { ref: 'ListBackupsOutput' },
)

export type ListBackupsOutput = Static<typeof ListBackupsOutputSchema>

export const BackupsInputLimitSchema = Type.Integer({
  ref: 'BackupsInputLimit',
  minimum: 1,
  maximum: 100,
})

export type BackupsInputLimit = Static<typeof BackupsInputLimitSchema>

export const TimeRangeLowerBoundSchema = Type.String({
  ref: 'TimeRangeLowerBound',
  format: 'date-time',
})

export type TimeRangeLowerBound = Static<typeof TimeRangeLowerBoundSchema>

export const TimeRangeUpperBoundSchema = Type.String({
  ref: 'TimeRangeUpperBound',
  format: 'date-time',
})

export type TimeRangeUpperBound = Static<typeof TimeRangeUpperBoundSchema>

export const BackupTypeFilterSchema = Type.Union(
  [Type.Literal('USER'), Type.Literal('SYSTEM'), Type.Literal('AWS_BACKUP'), Type.Literal('ALL')],
  { ref: 'BackupTypeFilter' },
)

export type BackupTypeFilter = Static<typeof BackupTypeFilterSchema>

export const ListBackupsInputSchema = Type.Object(
  {
    TableName: Type.Optional(
      Type.Intersect([
        TableNameSchema,
        Type.Any({
          description:
            'The backups from the table specified by <code>TableName</code> are listed. ',
        }),
      ]),
    ),
    Limit: Type.Optional(
      Type.Intersect([
        BackupsInputLimitSchema,
        Type.Any({ description: 'Maximum number of backups to return at once.' }),
      ]),
    ),
    TimeRangeLowerBound: Type.Optional(
      Type.Intersect([
        TimeRangeLowerBoundSchema,
        Type.Any({
          description:
            'Only backups created after this time are listed. <code>TimeRangeLowerBound</code> is inclusive.',
        }),
      ]),
    ),
    TimeRangeUpperBound: Type.Optional(
      Type.Intersect([
        TimeRangeUpperBoundSchema,
        Type.Any({
          description:
            'Only backups created before this time are listed. <code>TimeRangeUpperBound</code> is exclusive. ',
        }),
      ]),
    ),
    ExclusiveStartBackupArn: Type.Optional(
      Type.Intersect([
        BackupArnSchema,
        Type.Any({
          description:
            ' <code>LastEvaluatedBackupArn</code> is the Amazon Resource Name (ARN) of the backup last evaluated when the current page of results was returned, inclusive of the current page of results. This value may be specified as the <code>ExclusiveStartBackupArn</code> of a new <code>ListBackups</code> operation in order to fetch the next page of results. ',
        }),
      ]),
    ),
    BackupType: Type.Optional(
      Type.Intersect([
        BackupTypeFilterSchema,
        Type.Any({
          description:
            '<p>The backups from the table specified by <code>BackupType</code> are listed.</p> <p>Where <code>BackupType</code> can be:</p> <ul> <li> <p> <code>USER</code> - On-demand backup created by you. (The default setting if no other backup types are specified.)</p> </li> <li> <p> <code>SYSTEM</code> - On-demand backup automatically created by DynamoDB.</p> </li> <li> <p> <code>ALL</code> - All types of on-demand backups (USER and SYSTEM).</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'ListBackupsInput' },
)

export type ListBackupsInput = Static<typeof ListBackupsInputSchema>

export const ContributorInsightsSummarySchema = Type.Object(
  {
    TableName: Type.Optional(
      Type.Intersect([
        TableNameSchema,
        Type.Any({ description: 'Name of the table associated with the summary.' }),
      ]),
    ),
    IndexName: Type.Optional(
      Type.Intersect([
        IndexNameSchema,
        Type.Any({ description: 'Name of the index associated with the summary, if any.' }),
      ]),
    ),
    ContributorInsightsStatus: Type.Optional(
      Type.Intersect([
        ContributorInsightsStatusSchema,
        Type.Any({
          description:
            'Describes the current status for contributor insights for the given table and index, if applicable.',
        }),
      ]),
    ),
  },
  {
    ref: 'ContributorInsightsSummary',
    description: 'Represents a Contributor Insights summary entry.',
  },
)

export type ContributorInsightsSummary = Static<typeof ContributorInsightsSummarySchema>

export const ContributorInsightsSummariesSchema = Type.Array(ContributorInsightsSummarySchema, {
  ref: 'ContributorInsightsSummaries',
})

export type ContributorInsightsSummaries = Static<typeof ContributorInsightsSummariesSchema>

export const NextTokenStringSchema = Type.String({ ref: 'NextTokenString' })

export type NextTokenString = Static<typeof NextTokenStringSchema>

export const ListContributorInsightsOutputSchema = Type.Object(
  {
    ContributorInsightsSummaries: Type.Optional(
      Type.Intersect([
        ContributorInsightsSummariesSchema,
        Type.Any({ description: 'A list of ContributorInsightsSummary.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenStringSchema,
        Type.Any({ description: 'A token to go to the next page if there is one.' }),
      ]),
    ),
  },
  { ref: 'ListContributorInsightsOutput' },
)

export type ListContributorInsightsOutput = Static<typeof ListContributorInsightsOutputSchema>

export const ListContributorInsightsLimitSchema = Type.Integer({
  ref: 'ListContributorInsightsLimit',
  maximum: 100,
})

export type ListContributorInsightsLimit = Static<typeof ListContributorInsightsLimitSchema>

export const ListContributorInsightsInputSchema = Type.Object(
  {
    TableName: Type.Optional(
      Type.Intersect([TableNameSchema, Type.Any({ description: 'The name of the table.' })]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenStringSchema,
        Type.Any({ description: 'A token to for the desired page, if there is one.' }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        ListContributorInsightsLimitSchema,
        Type.Any({ description: 'Maximum number of results to return per page.' }),
      ]),
    ),
  },
  { ref: 'ListContributorInsightsInput' },
)

export type ListContributorInsightsInput = Static<typeof ListContributorInsightsInputSchema>

export const ExportSummarySchema = Type.Object(
  {
    ExportArn: Type.Optional(
      Type.Intersect([
        ExportArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the export.' }),
      ]),
    ),
    ExportStatus: Type.Optional(
      Type.Intersect([
        ExportStatusSchema,
        Type.Any({
          description:
            'Export can be in one of the following states: IN_PROGRESS, COMPLETED, or FAILED.',
        }),
      ]),
    ),
  },
  { ref: 'ExportSummary', description: 'Summary information about an export task.' },
)

export type ExportSummary = Static<typeof ExportSummarySchema>

export const ExportSummariesSchema = Type.Array(ExportSummarySchema, { ref: 'ExportSummaries' })

export type ExportSummaries = Static<typeof ExportSummariesSchema>

export const ExportNextTokenSchema = Type.String({ ref: 'ExportNextToken' })

export type ExportNextToken = Static<typeof ExportNextTokenSchema>

export const ListExportsOutputSchema = Type.Object(
  {
    ExportSummaries: Type.Optional(
      Type.Intersect([
        ExportSummariesSchema,
        Type.Any({ description: 'A list of <code>ExportSummary</code> objects.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        ExportNextTokenSchema,
        Type.Any({
          description:
            'If this value is returned, there are additional results to be displayed. To retrieve them, call <code>ListExports</code> again, with <code>NextToken</code> set to this value.',
        }),
      ]),
    ),
  },
  { ref: 'ListExportsOutput' },
)

export type ListExportsOutput = Static<typeof ListExportsOutputSchema>

export const ListExportsMaxLimitSchema = Type.Integer({
  ref: 'ListExportsMaxLimit',
  minimum: 1,
  maximum: 25,
})

export type ListExportsMaxLimit = Static<typeof ListExportsMaxLimitSchema>

export const ListExportsInputSchema = Type.Object(
  {
    TableArn: Type.Optional(
      Type.Intersect([
        TableArnSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) associated with the exported table.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        ListExportsMaxLimitSchema,
        Type.Any({ description: 'Maximum number of results to return per page.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        ExportNextTokenSchema,
        Type.Any({
          description:
            'An optional string that, if supplied, must be copied from the output of a previous call to <code>ListExports</code>. When provided in this manner, the API fetches the next page of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListExportsInput' },
)

export type ListExportsInput = Static<typeof ListExportsInputSchema>

export const GlobalTableSchema = Type.Object(
  {
    GlobalTableName: Type.Optional(
      Type.Intersect([TableNameSchema, Type.Any({ description: 'The global table name.' })]),
    ),
    ReplicationGroup: Type.Optional(
      Type.Intersect([
        ReplicaListSchema,
        Type.Any({ description: 'The Regions where the global table has replicas.' }),
      ]),
    ),
  },
  { ref: 'GlobalTable', description: 'Represents the properties of a global table.' },
)

export type GlobalTable = Static<typeof GlobalTableSchema>

export const GlobalTableListSchema = Type.Array(GlobalTableSchema, { ref: 'GlobalTableList' })

export type GlobalTableList = Static<typeof GlobalTableListSchema>

export const ListGlobalTablesOutputSchema = Type.Object(
  {
    GlobalTables: Type.Optional(
      Type.Intersect([
        GlobalTableListSchema,
        Type.Any({ description: 'List of global table names.' }),
      ]),
    ),
    LastEvaluatedGlobalTableName: Type.Optional(
      Type.Intersect([
        TableNameSchema,
        Type.Any({ description: 'Last evaluated global table name.' }),
      ]),
    ),
  },
  { ref: 'ListGlobalTablesOutput' },
)

export type ListGlobalTablesOutput = Static<typeof ListGlobalTablesOutputSchema>

export const ListGlobalTablesInputSchema = Type.Object(
  {
    ExclusiveStartGlobalTableName: Type.Optional(
      Type.Intersect([
        TableNameSchema,
        Type.Any({ description: 'The first global table name that this operation will evaluate.' }),
      ]),
    ),
    Limit: Type.Optional(
      Type.Intersect([
        PositiveIntegerObjectSchema,
        Type.Any({
          description:
            '<p>The maximum number of table names to return, if the parameter is not specified DynamoDB defaults to 100.</p> <p>If the number of global tables DynamoDB finds reaches this limit, it stops the operation and returns the table names collected up to that point, with a table name in the <code>LastEvaluatedGlobalTableName</code> to apply in a subsequent operation to the <code>ExclusiveStartGlobalTableName</code> parameter.</p>',
        }),
      ]),
    ),
    RegionName: Type.Optional(
      Type.Intersect([
        RegionNameSchema,
        Type.Any({ description: 'Lists the global tables in a specific Region.' }),
      ]),
    ),
  },
  { ref: 'ListGlobalTablesInput' },
)

export type ListGlobalTablesInput = Static<typeof ListGlobalTablesInputSchema>

export const ImportSummarySchema = Type.Object(
  {
    ImportArn: Type.Optional(
      Type.Intersect([
        ImportArnSchema,
        Type.Any({
          description: ' The Amazon Resource Number (ARN) corresponding to the import request. ',
        }),
      ]),
    ),
    ImportStatus: Type.Optional(
      Type.Intersect([
        ImportStatusSchema,
        Type.Any({ description: ' The status of the import operation. ' }),
      ]),
    ),
    TableArn: Type.Optional(
      Type.Intersect([
        TableArnSchema,
        Type.Any({
          description: ' The Amazon Resource Number (ARN) of the table being imported into. ',
        }),
      ]),
    ),
    S3BucketSource: Type.Optional(
      Type.Intersect([
        S3BucketSourceSchema,
        Type.Any({
          description:
            ' The path and S3 bucket of the source file that is being imported. This includes the S3Bucket (required), S3KeyPrefix (optional) and S3BucketOwner (optional if the bucket is owned by the requester). ',
        }),
      ]),
    ),
    CloudWatchLogGroupArn: Type.Optional(
      Type.Intersect([
        CloudWatchLogGroupArnSchema,
        Type.Any({
          description:
            ' The Amazon Resource Number (ARN) of the Cloudwatch Log Group associated with this import task. ',
        }),
      ]),
    ),
    InputFormat: Type.Optional(
      Type.Intersect([
        InputFormatSchema,
        Type.Any({
          description:
            ' The format of the source data. Valid values are <code>CSV</code>, <code>DYNAMODB_JSON</code> or <code>ION</code>.',
        }),
      ]),
    ),
    StartTime: Type.Optional(
      Type.Intersect([
        ImportStartTimeSchema,
        Type.Any({ description: ' The time at which this import task began. ' }),
      ]),
    ),
    EndTime: Type.Optional(
      Type.Intersect([
        ImportEndTimeSchema,
        Type.Any({
          description:
            ' The time at which this import task ended. (Does this include the successful complete creation of the table it was imported to?) ',
        }),
      ]),
    ),
  },
  {
    ref: 'ImportSummary',
    description: ' Summary information about the source file for the import. ',
  },
)

export type ImportSummary = Static<typeof ImportSummarySchema>

export const ImportSummaryListSchema = Type.Array(ImportSummarySchema, { ref: 'ImportSummaryList' })

export type ImportSummaryList = Static<typeof ImportSummaryListSchema>

export const ImportNextTokenSchema = Type.String({
  ref: 'ImportNextToken',
  pattern: '([0-9a-f]{16})+',
  minLength: 112,
  maxLength: 1024,
})

export type ImportNextToken = Static<typeof ImportNextTokenSchema>

export const ListImportsOutputSchema = Type.Object(
  {
    ImportSummaryList: Type.Optional(
      Type.Intersect([
        ImportSummaryListSchema,
        Type.Any({ description: ' A list of <code>ImportSummary</code> objects. ' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        ImportNextTokenSchema,
        Type.Any({
          description:
            ' If this value is returned, there are additional results to be displayed. To retrieve them, call <code>ListImports</code> again, with <code>NextToken</code> set to this value. ',
        }),
      ]),
    ),
  },
  { ref: 'ListImportsOutput' },
)

export type ListImportsOutput = Static<typeof ListImportsOutputSchema>

export const ListImportsMaxLimitSchema = Type.Integer({
  ref: 'ListImportsMaxLimit',
  minimum: 1,
  maximum: 25,
})

export type ListImportsMaxLimit = Static<typeof ListImportsMaxLimitSchema>

export const ListImportsInputSchema = Type.Object(
  {
    TableArn: Type.Optional(
      Type.Intersect([
        TableArnSchema,
        Type.Any({
          description:
            ' The Amazon Resource Name (ARN) associated with the table that was imported to. ',
        }),
      ]),
    ),
    PageSize: Type.Optional(
      Type.Intersect([
        ListImportsMaxLimitSchema,
        Type.Any({
          description:
            ' The number of <code>ImportSummary </code>objects returned in a single page. ',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        ImportNextTokenSchema,
        Type.Any({
          description:
            ' An optional string that, if supplied, must be copied from the output of a previous call to <code>ListImports</code>. When provided in this manner, the API fetches the next page of results. ',
        }),
      ]),
    ),
  },
  { ref: 'ListImportsInput' },
)

export type ListImportsInput = Static<typeof ListImportsInputSchema>

export const TableNameListSchema = Type.Array(TableNameSchema, { ref: 'TableNameList' })

export type TableNameList = Static<typeof TableNameListSchema>

export const ListTablesOutputSchema = Type.Object(
  {
    TableNames: Type.Optional(
      Type.Intersect([
        TableNameListSchema,
        Type.Any({
          description:
            '<p>The names of the tables associated with the current account at the current endpoint. The maximum size of this array is 100.</p> <p>If <code>LastEvaluatedTableName</code> also appears in the output, you can use this value as the <code>ExclusiveStartTableName</code> parameter in a subsequent <code>ListTables</code> request and obtain the next page of results.</p>',
        }),
      ]),
    ),
    LastEvaluatedTableName: Type.Optional(
      Type.Intersect([
        TableNameSchema,
        Type.Any({
          description:
            '<p>The name of the last table in the current page of results. Use this value as the <code>ExclusiveStartTableName</code> in a new request to obtain the next page of results, until all the table names are returned.</p> <p>If you do not receive a <code>LastEvaluatedTableName</code> value in the response, this means that there are no more table names to be retrieved.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'ListTablesOutput',
    description: 'Represents the output of a <code>ListTables</code> operation.',
    examples: [{ TableNames: ['Forum', 'ProductCatalog', 'Reply', 'Thread'] }],
  },
)

export type ListTablesOutput = Static<typeof ListTablesOutputSchema>

export const ListTablesInputLimitSchema = Type.Integer({
  ref: 'ListTablesInputLimit',
  minimum: 1,
  maximum: 100,
})

export type ListTablesInputLimit = Static<typeof ListTablesInputLimitSchema>

export const ListTablesInputSchema = Type.Object(
  {
    ExclusiveStartTableName: Type.Optional(
      Type.Intersect([
        TableNameSchema,
        Type.Any({
          description:
            'The first table name that this operation will evaluate. Use the value that was returned for <code>LastEvaluatedTableName</code> in a previous operation, so that you can obtain the next page of results.',
        }),
      ]),
    ),
    Limit: Type.Optional(
      Type.Intersect([
        ListTablesInputLimitSchema,
        Type.Any({
          description:
            'A maximum number of table names to return. If this parameter is not specified, the limit is 100.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListTablesInput',
    description: 'Represents the input of a <code>ListTables</code> operation.',
  },
)

export type ListTablesInput = Static<typeof ListTablesInputSchema>

export const ListTagsOfResourceOutputSchema = Type.Object(
  {
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description: 'The tags currently associated with the Amazon DynamoDB resource.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenStringSchema,
        Type.Any({
          description:
            'If this value is returned, there are additional results to be displayed. To retrieve them, call ListTagsOfResource again, with NextToken set to this value.',
        }),
      ]),
    ),
  },
  { ref: 'ListTagsOfResourceOutput' },
)

export type ListTagsOfResourceOutput = Static<typeof ListTagsOfResourceOutputSchema>

export const ResourceArnStringSchema = Type.String({
  ref: 'ResourceArnString',
  minLength: 1,
  maxLength: 1283,
})

export type ResourceArnString = Static<typeof ResourceArnStringSchema>

export const ListTagsOfResourceInputSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      ResourceArnStringSchema,
      Type.Any({
        description:
          'The Amazon DynamoDB resource with tags to be listed. This value is an Amazon Resource Name (ARN).',
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenStringSchema,
        Type.Any({
          description:
            'An optional string that, if supplied, must be copied from the output of a previous call to ListTagOfResource. When provided in this manner, this API fetches the next page of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListTagsOfResourceInput' },
)

export type ListTagsOfResourceInput = Static<typeof ListTagsOfResourceInputSchema>

export const PutItemOutputSchema = Type.Object(
  {
    Attributes: Type.Optional(
      Type.Intersect([
        AttributeMapSchema,
        Type.Any({
          description:
            'The attribute values as they appeared before the <code>PutItem</code> operation, but only if <code>ReturnValues</code> is specified as <code>ALL_OLD</code> in the request. Each element consists of an attribute name and an attribute value.',
        }),
      ]),
    ),
    ConsumedCapacity: Type.Optional(
      Type.Intersect([
        ConsumedCapacitySchema,
        Type.Any({
          description:
            'The capacity units consumed by the <code>PutItem</code> operation. The data returned includes the total provisioned throughput consumed, along with statistics for the table and any indexes involved in the operation. <code>ConsumedCapacity</code> is only returned if the <code>ReturnConsumedCapacity</code> parameter was specified. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/ProvisionedThroughputIntro.html">Provisioned Throughput</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
        }),
      ]),
    ),
    ItemCollectionMetrics: Type.Optional(
      Type.Intersect([
        ItemCollectionMetricsSchema,
        Type.Any({
          description:
            '<p>Information about item collections, if any, that were affected by the <code>PutItem</code> operation. <code>ItemCollectionMetrics</code> is only returned if the <code>ReturnItemCollectionMetrics</code> parameter was specified. If the table does not have any local secondary indexes, this information is not returned in the response.</p> <p>Each <code>ItemCollectionMetrics</code> element consists of:</p> <ul> <li> <p> <code>ItemCollectionKey</code> - The partition key value of the item collection. This is the same as the partition key value of the item itself.</p> </li> <li> <p> <code>SizeEstimateRangeGB</code> - An estimate of item collection size, in gigabytes. This value is a two-element array containing a lower bound and an upper bound for the estimate. The estimate includes the size of all the items in the table, plus the size of all attributes projected into all of the local secondary indexes on that table. Use this estimate to measure whether a local secondary index is approaching its size limit.</p> <p>The estimate is subject to change over time; therefore, do not rely on the precision or accuracy of the estimate.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'PutItemOutput',
    description: 'Represents the output of a <code>PutItem</code> operation.',
    examples: [{ ConsumedCapacity: { CapacityUnits: 1, TableName: 'Music' } }],
  },
)

export type PutItemOutput = Static<typeof PutItemOutputSchema>

export const PutItemInputSchema = Type.Object(
  {
    TableName: Type.Intersect([
      TableNameSchema,
      Type.Any({ description: 'The name of the table to contain the item.' }),
    ]),
    Item: Type.Intersect([
      PutItemInputAttributeMapSchema,
      Type.Any({
        description:
          '<p>A map of attribute name/value pairs, one for each attribute. Only the primary key attributes are required; you can optionally provide other attribute name-value pairs for the item.</p> <p>You must provide all of the attributes for the primary key. For example, with a simple primary key, you only need to provide a value for the partition key. For a composite primary key, you must provide both values for both the partition key and the sort key.</p> <p>If you specify any attributes that are part of an index key, then the data types for those attributes must match those of the schema in the table\'s attribute definition.</p> <p>Empty String and Binary attribute values are allowed. Attribute values of type String and Binary must have a length greater than zero if the attribute is used as a key attribute for a table or index.</p> <p>For more information about primary keys, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.CoreComponents.html#HowItWorks.CoreComponents.PrimaryKey">Primary Key</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p> <p>Each element in the <code>Item</code> map is an <code>AttributeValue</code> object.</p>',
      }),
    ]),
    Expected: Type.Optional(
      Type.Intersect([
        ExpectedAttributeMapSchema,
        Type.Any({
          description:
            'This is a legacy parameter. Use <code>ConditionExpression</code> instead. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/LegacyConditionalParameters.Expected.html">Expected</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
        }),
      ]),
    ),
    ReturnValues: Type.Optional(
      Type.Intersect([
        ReturnValueSchema,
        Type.Any({
          description:
            '<p>Use <code>ReturnValues</code> if you want to get the item attributes as they appeared before they were updated with the <code>PutItem</code> request. For <code>PutItem</code>, the valid values are:</p> <ul> <li> <p> <code>NONE</code> - If <code>ReturnValues</code> is not specified, or if its value is <code>NONE</code>, then nothing is returned. (This setting is the default for <code>ReturnValues</code>.)</p> </li> <li> <p> <code>ALL_OLD</code> - If <code>PutItem</code> overwrote an attribute name-value pair, then the content of the old item is returned.</p> </li> </ul> <p>The values returned are strongly consistent.</p> <p>There is no additional cost associated with requesting a return value aside from the small network and processing overhead of receiving a larger response. No read capacity units are consumed.</p> <note> <p>The <code>ReturnValues</code> parameter is used by several DynamoDB operations; however, <code>PutItem</code> does not recognize any values other than <code>NONE</code> or <code>ALL_OLD</code>.</p> </note>',
        }),
      ]),
    ),
    ReturnConsumedCapacity: Type.Optional(ReturnConsumedCapacitySchema),
    ReturnItemCollectionMetrics: Type.Optional(
      Type.Intersect([
        ReturnItemCollectionMetricsSchema,
        Type.Any({
          description:
            'Determines whether item collection metrics are returned. If set to <code>SIZE</code>, the response includes statistics about item collections, if any, that were modified during the operation are returned in the response. If set to <code>NONE</code> (the default), no statistics are returned.',
        }),
      ]),
    ),
    ConditionalOperator: Type.Optional(
      Type.Intersect([
        ConditionalOperatorSchema,
        Type.Any({
          description:
            'This is a legacy parameter. Use <code>ConditionExpression</code> instead. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/LegacyConditionalParameters.ConditionalOperator.html">ConditionalOperator</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
        }),
      ]),
    ),
    ConditionExpression: Type.Optional(
      Type.Intersect([
        ConditionExpressionSchema,
        Type.Any({
          description:
            '<p>A condition that must be satisfied in order for a conditional <code>PutItem</code> operation to succeed.</p> <p>An expression can contain any of the following:</p> <ul> <li> <p>Functions: <code>attribute_exists | attribute_not_exists | attribute_type | contains | begins_with | size</code> </p> <p>These function names are case-sensitive.</p> </li> <li> <p>Comparison operators: <code>= | &lt;&gt; | &lt; | &gt; | &lt;= | &gt;= | BETWEEN | IN </code> </p> </li> <li> <p> Logical operators: <code>AND | OR | NOT</code> </p> </li> </ul> <p>For more information on condition expressions, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.SpecifyingConditions.html">Condition Expressions</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
        }),
      ]),
    ),
    ExpressionAttributeNames: Type.Optional(
      Type.Intersect([
        ExpressionAttributeNameMapSchema,
        Type.Any({
          description:
            '<p>One or more substitution tokens for attribute names in an expression. The following are some use cases for using <code>ExpressionAttributeNames</code>:</p> <ul> <li> <p>To access an attribute whose name conflicts with a DynamoDB reserved word.</p> </li> <li> <p>To create a placeholder for repeating occurrences of an attribute name in an expression.</p> </li> <li> <p>To prevent special characters in an attribute name from being misinterpreted in an expression.</p> </li> </ul> <p>Use the <b>#</b> character in an expression to dereference an attribute name. For example, consider the following attribute name:</p> <ul> <li> <p> <code>Percentile</code> </p> </li> </ul> <p>The name of this attribute conflicts with a reserved word, so it cannot be used directly in an expression. (For the complete list of reserved words, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/ReservedWords.html">Reserved Words</a> in the <i>Amazon DynamoDB Developer Guide</i>). To work around this, you could specify the following for <code>ExpressionAttributeNames</code>:</p> <ul> <li> <p> <code>{"#P":"Percentile"}</code> </p> </li> </ul> <p>You could then use this substitution in an expression, as in this example:</p> <ul> <li> <p> <code>#P = :val</code> </p> </li> </ul> <note> <p>Tokens that begin with the <b>:</b> character are <i>expression attribute values</i>, which are placeholders for the actual value at runtime.</p> </note> <p>For more information on expression attribute names, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.AccessingItemAttributes.html">Specifying Item Attributes</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
        }),
      ]),
    ),
    ExpressionAttributeValues: Type.Optional(
      Type.Intersect([
        ExpressionAttributeValueMapSchema,
        Type.Any({
          description:
            '<p>One or more values that can be substituted in an expression.</p> <p>Use the <b>:</b> (colon) character in an expression to dereference an attribute value. For example, suppose that you wanted to check whether the value of the <i>ProductStatus</i> attribute was one of the following: </p> <p> <code>Available | Backordered | Discontinued</code> </p> <p>You would first need to specify <code>ExpressionAttributeValues</code> as follows:</p> <p> <code>{ ":avail":{"S":"Available"}, ":back":{"S":"Backordered"}, ":disc":{"S":"Discontinued"} }</code> </p> <p>You could then use these values in an expression, such as this:</p> <p> <code>ProductStatus IN (:avail, :back, :disc)</code> </p> <p>For more information on expression attribute values, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.SpecifyingConditions.html">Condition Expressions</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
        }),
      ]),
    ),
    ReturnValuesOnConditionCheckFailure: Type.Optional(
      Type.Intersect([
        ReturnValuesOnConditionCheckFailureSchema,
        Type.Any({
          description:
            '<p>An optional parameter that returns the item attributes for a <code>PutItem</code> operation that failed a condition check.</p> <p>There is no additional cost associated with requesting a return value aside from the small network and processing overhead of receiving a larger response. No read capacity units are consumed.</p>',
        }),
      ]),
    ),
  },
  { ref: 'PutItemInput', description: 'Represents the input of a <code>PutItem</code> operation.' },
)

export type PutItemInput = Static<typeof PutItemInputSchema>

export const IntegerSchema = Type.Integer({ ref: 'Integer' })

export type Integer = Static<typeof IntegerSchema>

export const QueryOutputSchema = Type.Object(
  {
    Items: Type.Optional(
      Type.Intersect([
        ItemListSchema,
        Type.Any({
          description:
            'An array of item attributes that match the query criteria. Each element in this array consists of an attribute name and the value for that attribute.',
        }),
      ]),
    ),
    Count: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            '<p>The number of items in the response.</p> <p>If you used a <code>QueryFilter</code> in the request, then <code>Count</code> is the number of items returned after the filter was applied, and <code>ScannedCount</code> is the number of matching items before the filter was applied.</p> <p>If you did not use a filter in the request, then <code>Count</code> and <code>ScannedCount</code> are the same.</p>',
        }),
      ]),
    ),
    ScannedCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            '<p>The number of items evaluated, before any <code>QueryFilter</code> is applied. A high <code>ScannedCount</code> value with few, or no, <code>Count</code> results indicates an inefficient <code>Query</code> operation. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/QueryAndScan.html#Count">Count and ScannedCount</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p> <p>If you did not use a filter in the request, then <code>ScannedCount</code> is the same as <code>Count</code>.</p>',
        }),
      ]),
    ),
    LastEvaluatedKey: Type.Optional(
      Type.Intersect([
        KeySchema,
        Type.Any({
          description:
            '<p>The primary key of the item where the operation stopped, inclusive of the previous result set. Use this value to start a new operation, excluding this value in the new request.</p> <p>If <code>LastEvaluatedKey</code> is empty, then the "last page" of results has been processed and there is no more data to be retrieved.</p> <p>If <code>LastEvaluatedKey</code> is not empty, it does not necessarily mean that there is more data in the result set. The only way to know when you have reached the end of the result set is when <code>LastEvaluatedKey</code> is empty.</p>',
        }),
      ]),
    ),
    ConsumedCapacity: Type.Optional(
      Type.Intersect([
        ConsumedCapacitySchema,
        Type.Any({
          description:
            'The capacity units consumed by the <code>Query</code> operation. The data returned includes the total provisioned throughput consumed, along with statistics for the table and any indexes involved in the operation. <code>ConsumedCapacity</code> is only returned if the <code>ReturnConsumedCapacity</code> parameter was specified. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/ProvisionedThroughputIntro.html">Provisioned Throughput</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
        }),
      ]),
    ),
  },
  {
    ref: 'QueryOutput',
    description: 'Represents the output of a <code>Query</code> operation.',
    examples: [
      {
        ConsumedCapacity: {},
        Count: 2,
        Items: [{ SongTitle: { S: 'Call Me Today' } }],
        ScannedCount: 2,
      },
    ],
  },
)

export type QueryOutput = Static<typeof QueryOutputSchema>

export const SelectSchema = Type.Union(
  [
    Type.Literal('ALL_ATTRIBUTES'),
    Type.Literal('ALL_PROJECTED_ATTRIBUTES'),
    Type.Literal('SPECIFIC_ATTRIBUTES'),
    Type.Literal('COUNT'),
  ],
  { ref: 'Select' },
)

export type Select = Static<typeof SelectSchema>

export const ConditionSchema = Type.Object(
  {
    AttributeValueList: Type.Optional(
      Type.Intersect([
        AttributeValueListSchema,
        Type.Any({
          description:
            '<p>One or more values to evaluate against the supplied attribute. The number of values in the list depends on the <code>ComparisonOperator</code> being used.</p> <p>For type Number, value comparisons are numeric.</p> <p>String value comparisons for greater than, equals, or less than are based on ASCII character code values. For example, <code>a</code> is greater than <code>A</code>, and <code>a</code> is greater than <code>B</code>. For a list of code values, see <a href="http://en.wikipedia.org/wiki/ASCII#ASCII_printable_characters">http://en.wikipedia.org/wiki/ASCII#ASCII_printable_characters</a>.</p> <p>For Binary, DynamoDB treats each byte of the binary data as unsigned when it compares binary values.</p>',
        }),
      ]),
    ),
    ComparisonOperator: Type.Intersect([
      ComparisonOperatorSchema,
      Type.Any({
        description:
          '<p>A comparator for evaluating attributes. For example, equals, greater than, less than, etc.</p> <p>The following comparison operators are available:</p> <p> <code>EQ | NE | LE | LT | GE | GT | NOT_NULL | NULL | CONTAINS | NOT_CONTAINS | BEGINS_WITH | IN | BETWEEN</code> </p> <p>The following are descriptions of each comparison operator.</p> <ul> <li> <p> <code>EQ</code> : Equal. <code>EQ</code> is supported for all data types, including lists and maps.</p> <p> <code>AttributeValueList</code> can contain only one <code>AttributeValue</code> element of type String, Number, Binary, String Set, Number Set, or Binary Set. If an item contains an <code>AttributeValue</code> element of a different type than the one provided in the request, the value does not match. For example, <code>{"S":"6"}</code> does not equal <code>{"N":"6"}</code>. Also, <code>{"N":"6"}</code> does not equal <code>{"NS":["6", "2", "1"]}</code>.</p> <p/> </li> <li> <p> <code>NE</code> : Not equal. <code>NE</code> is supported for all data types, including lists and maps.</p> <p> <code>AttributeValueList</code> can contain only one <code>AttributeValue</code> of type String, Number, Binary, String Set, Number Set, or Binary Set. If an item contains an <code>AttributeValue</code> of a different type than the one provided in the request, the value does not match. For example, <code>{"S":"6"}</code> does not equal <code>{"N":"6"}</code>. Also, <code>{"N":"6"}</code> does not equal <code>{"NS":["6", "2", "1"]}</code>.</p> <p/> </li> <li> <p> <code>LE</code> : Less than or equal. </p> <p> <code>AttributeValueList</code> can contain only one <code>AttributeValue</code> element of type String, Number, or Binary (not a set type). If an item contains an <code>AttributeValue</code> element of a different type than the one provided in the request, the value does not match. For example, <code>{"S":"6"}</code> does not equal <code>{"N":"6"}</code>. Also, <code>{"N":"6"}</code> does not compare to <code>{"NS":["6", "2", "1"]}</code>.</p> <p/> </li> <li> <p> <code>LT</code> : Less than. </p> <p> <code>AttributeValueList</code> can contain only one <code>AttributeValue</code> of type String, Number, or Binary (not a set type). If an item contains an <code>AttributeValue</code> element of a different type than the one provided in the request, the value does not match. For example, <code>{"S":"6"}</code> does not equal <code>{"N":"6"}</code>. Also, <code>{"N":"6"}</code> does not compare to <code>{"NS":["6", "2", "1"]}</code>.</p> <p/> </li> <li> <p> <code>GE</code> : Greater than or equal. </p> <p> <code>AttributeValueList</code> can contain only one <code>AttributeValue</code> element of type String, Number, or Binary (not a set type). If an item contains an <code>AttributeValue</code> element of a different type than the one provided in the request, the value does not match. For example, <code>{"S":"6"}</code> does not equal <code>{"N":"6"}</code>. Also, <code>{"N":"6"}</code> does not compare to <code>{"NS":["6", "2", "1"]}</code>.</p> <p/> </li> <li> <p> <code>GT</code> : Greater than. </p> <p> <code>AttributeValueList</code> can contain only one <code>AttributeValue</code> element of type String, Number, or Binary (not a set type). If an item contains an <code>AttributeValue</code> element of a different type than the one provided in the request, the value does not match. For example, <code>{"S":"6"}</code> does not equal <code>{"N":"6"}</code>. Also, <code>{"N":"6"}</code> does not compare to <code>{"NS":["6", "2", "1"]}</code>.</p> <p/> </li> <li> <p> <code>NOT_NULL</code> : The attribute exists. <code>NOT_NULL</code> is supported for all data types, including lists and maps.</p> <note> <p>This operator tests for the existence of an attribute, not its data type. If the data type of attribute "<code>a</code>" is null, and you evaluate it using <code>NOT_NULL</code>, the result is a Boolean <code>true</code>. This result is because the attribute "<code>a</code>" exists; its data type is not relevant to the <code>NOT_NULL</code> comparison operator.</p> </note> </li> <li> <p> <code>NULL</code> : The attribute does not exist. <code>NULL</code> is supported for all data types, including lists and maps.</p> <note> <p>This operator tests for the nonexistence of an attribute, not its data type. If the data type of attribute "<code>a</code>" is null, and you evaluate it using <code>NULL</code>, the result is a Boolean <code>false</code>. This is because the attribute "<code>a</code>" exists; its data type is not relevant to the <code>NULL</code> comparison operator.</p> </note> </li> <li> <p> <code>CONTAINS</code> : Checks for a subsequence, or value in a set.</p> <p> <code>AttributeValueList</code> can contain only one <code>AttributeValue</code> element of type String, Number, or Binary (not a set type). If the target attribute of the comparison is of type String, then the operator checks for a substring match. If the target attribute of the comparison is of type Binary, then the operator looks for a subsequence of the target that matches the input. If the target attribute of the comparison is a set ("<code>SS</code>", "<code>NS</code>", or "<code>BS</code>"), then the operator evaluates to true if it finds an exact match with any member of the set.</p> <p>CONTAINS is supported for lists: When evaluating "<code>a CONTAINS b</code>", "<code>a</code>" can be a list; however, "<code>b</code>" cannot be a set, a map, or a list.</p> </li> <li> <p> <code>NOT_CONTAINS</code> : Checks for absence of a subsequence, or absence of a value in a set.</p> <p> <code>AttributeValueList</code> can contain only one <code>AttributeValue</code> element of type String, Number, or Binary (not a set type). If the target attribute of the comparison is a String, then the operator checks for the absence of a substring match. If the target attribute of the comparison is Binary, then the operator checks for the absence of a subsequence of the target that matches the input. If the target attribute of the comparison is a set ("<code>SS</code>", "<code>NS</code>", or "<code>BS</code>"), then the operator evaluates to true if it <i>does not</i> find an exact match with any member of the set.</p> <p>NOT_CONTAINS is supported for lists: When evaluating "<code>a NOT CONTAINS b</code>", "<code>a</code>" can be a list; however, "<code>b</code>" cannot be a set, a map, or a list.</p> </li> <li> <p> <code>BEGINS_WITH</code> : Checks for a prefix. </p> <p> <code>AttributeValueList</code> can contain only one <code>AttributeValue</code> of type String or Binary (not a Number or a set type). The target attribute of the comparison must be of type String or Binary (not a Number or a set type).</p> <p/> </li> <li> <p> <code>IN</code> : Checks for matching elements in a list.</p> <p> <code>AttributeValueList</code> can contain one or more <code>AttributeValue</code> elements of type String, Number, or Binary. These attributes are compared against an existing attribute of an item. If any elements of the input are equal to the item attribute, the expression evaluates to true.</p> </li> <li> <p> <code>BETWEEN</code> : Greater than or equal to the first value, and less than or equal to the second value. </p> <p> <code>AttributeValueList</code> must contain two <code>AttributeValue</code> elements of the same type, either String, Number, or Binary (not a set type). A target attribute matches if the target value is greater than, or equal to, the first element and less than, or equal to, the second element. If an item contains an <code>AttributeValue</code> element of a different type than the one provided in the request, the value does not match. For example, <code>{"S":"6"}</code> does not compare to <code>{"N":"6"}</code>. Also, <code>{"N":"6"}</code> does not compare to <code>{"NS":["6", "2", "1"]}</code> </p> </li> </ul> <p>For usage examples of <code>AttributeValueList</code> and <code>ComparisonOperator</code>, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/LegacyConditionalParameters.html">Legacy Conditional Parameters</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
      }),
    ]),
  },
  {
    ref: 'Condition',
    description:
      '<p>Represents the selection criteria for a <code>Query</code> or <code>Scan</code> operation:</p> <ul> <li> <p>For a <code>Query</code> operation, <code>Condition</code> is used for specifying the <code>KeyConditions</code> to use when querying a table or an index. For <code>KeyConditions</code>, only the following comparison operators are supported:</p> <p> <code>EQ | LE | LT | GE | GT | BEGINS_WITH | BETWEEN</code> </p> <p> <code>Condition</code> is also used in a <code>QueryFilter</code>, which evaluates the query results and returns only the desired values.</p> </li> <li> <p>For a <code>Scan</code> operation, <code>Condition</code> is used in a <code>ScanFilter</code>, which evaluates the scan results and returns only the desired values.</p> </li> </ul>',
  },
)

export type Condition = Static<typeof ConditionSchema>

export const KeyConditionsSchema = Type.Record(Type.String(), ConditionSchema, {
  ref: 'KeyConditions',
})

export type KeyConditions = Static<typeof KeyConditionsSchema>

export const FilterConditionMapSchema = Type.Record(Type.String(), ConditionSchema, {
  ref: 'FilterConditionMap',
})

export type FilterConditionMap = Static<typeof FilterConditionMapSchema>

export const KeyExpressionSchema = Type.String({ ref: 'KeyExpression' })

export type KeyExpression = Static<typeof KeyExpressionSchema>

export const QueryInputSchema = Type.Object(
  {
    TableName: Type.Intersect([
      TableNameSchema,
      Type.Any({ description: 'The name of the table containing the requested items.' }),
    ]),
    IndexName: Type.Optional(
      Type.Intersect([
        IndexNameSchema,
        Type.Any({
          description:
            'The name of an index to query. This index can be any local secondary index or global secondary index on the table. Note that if you use the <code>IndexName</code> parameter, you must also provide <code>TableName.</code> ',
        }),
      ]),
    ),
    Select: Type.Optional(
      Type.Intersect([
        SelectSchema,
        Type.Any({
          description:
            '<p>The attributes to be returned in the result. You can retrieve all item attributes, specific item attributes, the count of matching items, or in the case of an index, some or all of the attributes projected into the index.</p> <ul> <li> <p> <code>ALL_ATTRIBUTES</code> - Returns all of the item attributes from the specified table or index. If you query a local secondary index, then for each matching item in the index, DynamoDB fetches the entire item from the parent table. If the index is configured to project all item attributes, then all of the data can be obtained from the local secondary index, and no fetching is required.</p> </li> <li> <p> <code>ALL_PROJECTED_ATTRIBUTES</code> - Allowed only when querying an index. Retrieves all attributes that have been projected into the index. If the index is configured to project all attributes, this return value is equivalent to specifying <code>ALL_ATTRIBUTES</code>.</p> </li> <li> <p> <code>COUNT</code> - Returns the number of matching items, rather than the matching items themselves. Note that this uses the same quantity of read capacity units as getting the items, and is subject to the same item size calculations.</p> </li> <li> <p> <code>SPECIFIC_ATTRIBUTES</code> - Returns only the attributes listed in <code>ProjectionExpression</code>. This return value is equivalent to specifying <code>ProjectionExpression</code> without specifying any value for <code>Select</code>.</p> <p>If you query or scan a local secondary index and request only attributes that are projected into that index, the operation will read only the index and not the table. If any of the requested attributes are not projected into the local secondary index, DynamoDB fetches each of these attributes from the parent table. This extra fetching incurs additional throughput cost and latency.</p> <p>If you query or scan a global secondary index, you can only request attributes that are projected into the index. Global secondary index queries cannot fetch attributes from the parent table.</p> </li> </ul> <p>If neither <code>Select</code> nor <code>ProjectionExpression</code> are specified, DynamoDB defaults to <code>ALL_ATTRIBUTES</code> when accessing a table, and <code>ALL_PROJECTED_ATTRIBUTES</code> when accessing an index. You cannot use both <code>Select</code> and <code>ProjectionExpression</code> together in a single request, unless the value for <code>Select</code> is <code>SPECIFIC_ATTRIBUTES</code>. (This usage is equivalent to specifying <code>ProjectionExpression</code> without any value for <code>Select</code>.)</p> <note> <p>If you use the <code>ProjectionExpression</code> parameter, then the value for <code>Select</code> can only be <code>SPECIFIC_ATTRIBUTES</code>. Any other value for <code>Select</code> will return an error.</p> </note>',
        }),
      ]),
    ),
    AttributesToGet: Type.Optional(
      Type.Intersect([
        AttributeNameListSchema,
        Type.Any({
          description:
            'This is a legacy parameter. Use <code>ProjectionExpression</code> instead. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/LegacyConditionalParameters.AttributesToGet.html">AttributesToGet</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
        }),
      ]),
    ),
    Limit: Type.Optional(
      Type.Intersect([
        PositiveIntegerObjectSchema,
        Type.Any({
          description:
            'The maximum number of items to evaluate (not necessarily the number of matching items). If DynamoDB processes the number of items up to the limit while processing the results, it stops the operation and returns the matching values up to that point, and a key in <code>LastEvaluatedKey</code> to apply in a subsequent operation, so that you can pick up where you left off. Also, if the processed dataset size exceeds 1 MB before DynamoDB reaches this limit, it stops the operation and returns the matching values up to the limit, and a key in <code>LastEvaluatedKey</code> to apply in a subsequent operation to continue the operation. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/QueryAndScan.html">Query and Scan</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
        }),
      ]),
    ),
    ConsistentRead: Type.Optional(
      Type.Intersect([
        ConsistentReadSchema,
        Type.Any({
          description:
            '<p>Determines the read consistency model: If set to <code>true</code>, then the operation uses strongly consistent reads; otherwise, the operation uses eventually consistent reads.</p> <p>Strongly consistent reads are not supported on global secondary indexes. If you query a global secondary index with <code>ConsistentRead</code> set to <code>true</code>, you will receive a <code>ValidationException</code>.</p>',
        }),
      ]),
    ),
    KeyConditions: Type.Optional(
      Type.Intersect([
        KeyConditionsSchema,
        Type.Any({
          description:
            'This is a legacy parameter. Use <code>KeyConditionExpression</code> instead. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/LegacyConditionalParameters.KeyConditions.html">KeyConditions</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
        }),
      ]),
    ),
    QueryFilter: Type.Optional(
      Type.Intersect([
        FilterConditionMapSchema,
        Type.Any({
          description:
            'This is a legacy parameter. Use <code>FilterExpression</code> instead. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/LegacyConditionalParameters.QueryFilter.html">QueryFilter</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
        }),
      ]),
    ),
    ConditionalOperator: Type.Optional(
      Type.Intersect([
        ConditionalOperatorSchema,
        Type.Any({
          description:
            'This is a legacy parameter. Use <code>FilterExpression</code> instead. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/LegacyConditionalParameters.ConditionalOperator.html">ConditionalOperator</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
        }),
      ]),
    ),
    ScanIndexForward: Type.Optional(
      Type.Intersect([
        BooleanObjectSchema,
        Type.Any({
          description:
            '<p>Specifies the order for index traversal: If <code>true</code> (default), the traversal is performed in ascending order; if <code>false</code>, the traversal is performed in descending order. </p> <p>Items with the same partition key value are stored in sorted order by sort key. If the sort key data type is Number, the results are stored in numeric order. For type String, the results are stored in order of UTF-8 bytes. For type Binary, DynamoDB treats each byte of the binary data as unsigned.</p> <p>If <code>ScanIndexForward</code> is <code>true</code>, DynamoDB returns the results in the order in which they are stored (by sort key value). This is the default behavior. If <code>ScanIndexForward</code> is <code>false</code>, DynamoDB reads the results in reverse order by sort key value, and then returns the results to the client.</p>',
        }),
      ]),
    ),
    ExclusiveStartKey: Type.Optional(
      Type.Intersect([
        KeySchema,
        Type.Any({
          description:
            '<p>The primary key of the first item that this operation will evaluate. Use the value that was returned for <code>LastEvaluatedKey</code> in the previous operation.</p> <p>The data type for <code>ExclusiveStartKey</code> must be String, Number, or Binary. No set data types are allowed.</p>',
        }),
      ]),
    ),
    ReturnConsumedCapacity: Type.Optional(ReturnConsumedCapacitySchema),
    ProjectionExpression: Type.Optional(
      Type.Intersect([
        ProjectionExpressionSchema,
        Type.Any({
          description:
            '<p>A string that identifies one or more attributes to retrieve from the table. These attributes can include scalars, sets, or elements of a JSON document. The attributes in the expression must be separated by commas.</p> <p>If no attribute names are specified, then all attributes will be returned. If any of the requested attributes are not found, they will not appear in the result.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.AccessingItemAttributes.html">Accessing Item Attributes</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
        }),
      ]),
    ),
    FilterExpression: Type.Optional(
      Type.Intersect([
        ConditionExpressionSchema,
        Type.Any({
          description:
            '<p>A string that contains conditions that DynamoDB applies after the <code>Query</code> operation, but before the data is returned to you. Items that do not satisfy the <code>FilterExpression</code> criteria are not returned.</p> <p>A <code>FilterExpression</code> does not allow key attributes. You cannot define a filter expression based on a partition key or a sort key.</p> <note> <p>A <code>FilterExpression</code> is applied after the items have already been read; the process of filtering does not consume any additional read capacity units.</p> </note> <p>For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/QueryAndScan.html#Query.FilterExpression">Filter Expressions</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
        }),
      ]),
    ),
    KeyConditionExpression: Type.Optional(
      Type.Intersect([
        KeyExpressionSchema,
        Type.Any({
          description:
            '<p>The condition that specifies the key values for items to be retrieved by the <code>Query</code> action.</p> <p>The condition must perform an equality test on a single partition key value.</p> <p>The condition can optionally perform one of several comparison tests on a single sort key value. This allows <code>Query</code> to retrieve one item with a given partition key value and sort key value, or several items that have the same partition key value but different sort key values.</p> <p>The partition key equality test is required, and must be specified in the following format:</p> <p> <code>partitionKeyName</code> <i>=</i> <code>:partitionkeyval</code> </p> <p>If you also want to provide a condition for the sort key, it must be combined using <code>AND</code> with the condition for the sort key. Following is an example, using the <b>=</b> comparison operator for the sort key:</p> <p> <code>partitionKeyName</code> <code>=</code> <code>:partitionkeyval</code> <code>AND</code> <code>sortKeyName</code> <code>=</code> <code>:sortkeyval</code> </p> <p>Valid comparisons for the sort key condition are as follows:</p> <ul> <li> <p> <code>sortKeyName</code> <code>=</code> <code>:sortkeyval</code> - true if the sort key value is equal to <code>:sortkeyval</code>.</p> </li> <li> <p> <code>sortKeyName</code> <code>&lt;</code> <code>:sortkeyval</code> - true if the sort key value is less than <code>:sortkeyval</code>.</p> </li> <li> <p> <code>sortKeyName</code> <code>&lt;=</code> <code>:sortkeyval</code> - true if the sort key value is less than or equal to <code>:sortkeyval</code>.</p> </li> <li> <p> <code>sortKeyName</code> <code>&gt;</code> <code>:sortkeyval</code> - true if the sort key value is greater than <code>:sortkeyval</code>.</p> </li> <li> <p> <code>sortKeyName</code> <code>&gt;= </code> <code>:sortkeyval</code> - true if the sort key value is greater than or equal to <code>:sortkeyval</code>.</p> </li> <li> <p> <code>sortKeyName</code> <code>BETWEEN</code> <code>:sortkeyval1</code> <code>AND</code> <code>:sortkeyval2</code> - true if the sort key value is greater than or equal to <code>:sortkeyval1</code>, and less than or equal to <code>:sortkeyval2</code>.</p> </li> <li> <p> <code>begins_with (</code> <code>sortKeyName</code>, <code>:sortkeyval</code> <code>)</code> - true if the sort key value begins with a particular operand. (You cannot use this function with a sort key that is of type Number.) Note that the function name <code>begins_with</code> is case-sensitive.</p> </li> </ul> <p>Use the <code>ExpressionAttributeValues</code> parameter to replace tokens such as <code>:partitionval</code> and <code>:sortval</code> with actual values at runtime.</p> <p>You can optionally use the <code>ExpressionAttributeNames</code> parameter to replace the names of the partition key and sort key with placeholder tokens. This option might be necessary if an attribute name conflicts with a DynamoDB reserved word. For example, the following <code>KeyConditionExpression</code> parameter causes an error because <i>Size</i> is a reserved word:</p> <ul> <li> <p> <code>Size = :myval</code> </p> </li> </ul> <p>To work around this, define a placeholder (such a <code>#S</code>) to represent the attribute name <i>Size</i>. <code>KeyConditionExpression</code> then is as follows:</p> <ul> <li> <p> <code>#S = :myval</code> </p> </li> </ul> <p>For a list of reserved words, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/ReservedWords.html">Reserved Words</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p> <p>For more information on <code>ExpressionAttributeNames</code> and <code>ExpressionAttributeValues</code>, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/ExpressionPlaceholders.html">Using Placeholders for Attribute Names and Values</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
        }),
      ]),
    ),
    ExpressionAttributeNames: Type.Optional(
      Type.Intersect([
        ExpressionAttributeNameMapSchema,
        Type.Any({
          description:
            '<p>One or more substitution tokens for attribute names in an expression. The following are some use cases for using <code>ExpressionAttributeNames</code>:</p> <ul> <li> <p>To access an attribute whose name conflicts with a DynamoDB reserved word.</p> </li> <li> <p>To create a placeholder for repeating occurrences of an attribute name in an expression.</p> </li> <li> <p>To prevent special characters in an attribute name from being misinterpreted in an expression.</p> </li> </ul> <p>Use the <b>#</b> character in an expression to dereference an attribute name. For example, consider the following attribute name:</p> <ul> <li> <p> <code>Percentile</code> </p> </li> </ul> <p>The name of this attribute conflicts with a reserved word, so it cannot be used directly in an expression. (For the complete list of reserved words, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/ReservedWords.html">Reserved Words</a> in the <i>Amazon DynamoDB Developer Guide</i>). To work around this, you could specify the following for <code>ExpressionAttributeNames</code>:</p> <ul> <li> <p> <code>{"#P":"Percentile"}</code> </p> </li> </ul> <p>You could then use this substitution in an expression, as in this example:</p> <ul> <li> <p> <code>#P = :val</code> </p> </li> </ul> <note> <p>Tokens that begin with the <b>:</b> character are <i>expression attribute values</i>, which are placeholders for the actual value at runtime.</p> </note> <p>For more information on expression attribute names, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.AccessingItemAttributes.html">Specifying Item Attributes</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
        }),
      ]),
    ),
    ExpressionAttributeValues: Type.Optional(
      Type.Intersect([
        ExpressionAttributeValueMapSchema,
        Type.Any({
          description:
            '<p>One or more values that can be substituted in an expression.</p> <p>Use the <b>:</b> (colon) character in an expression to dereference an attribute value. For example, suppose that you wanted to check whether the value of the <i>ProductStatus</i> attribute was one of the following: </p> <p> <code>Available | Backordered | Discontinued</code> </p> <p>You would first need to specify <code>ExpressionAttributeValues</code> as follows:</p> <p> <code>{ ":avail":{"S":"Available"}, ":back":{"S":"Backordered"}, ":disc":{"S":"Discontinued"} }</code> </p> <p>You could then use these values in an expression, such as this:</p> <p> <code>ProductStatus IN (:avail, :back, :disc)</code> </p> <p>For more information on expression attribute values, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.SpecifyingConditions.html">Specifying Conditions</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'QueryInput', description: 'Represents the input of a <code>Query</code> operation.' },
)

export type QueryInput = Static<typeof QueryInputSchema>

export const RestoreTableFromBackupOutputSchema = Type.Object(
  {
    TableDescription: Type.Optional(
      Type.Intersect([
        TableDescriptionSchema,
        Type.Any({ description: 'The description of the table created from an existing backup.' }),
      ]),
    ),
  },
  { ref: 'RestoreTableFromBackupOutput' },
)

export type RestoreTableFromBackupOutput = Static<typeof RestoreTableFromBackupOutputSchema>

export const RestoreTableFromBackupInputSchema = Type.Object(
  {
    TargetTableName: Type.Intersect([
      TableNameSchema,
      Type.Any({ description: 'The name of the new table to which the backup must be restored.' }),
    ]),
    BackupArn: Type.Intersect([
      BackupArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) associated with the backup.' }),
    ]),
    BillingModeOverride: Type.Optional(
      Type.Intersect([
        BillingModeSchema,
        Type.Any({ description: 'The billing mode of the restored table.' }),
      ]),
    ),
    GlobalSecondaryIndexOverride: Type.Optional(
      Type.Intersect([
        GlobalSecondaryIndexListSchema,
        Type.Any({
          description:
            'List of global secondary indexes for the restored table. The indexes provided should match existing secondary indexes. You can choose to exclude some or all of the indexes at the time of restore.',
        }),
      ]),
    ),
    LocalSecondaryIndexOverride: Type.Optional(
      Type.Intersect([
        LocalSecondaryIndexListSchema,
        Type.Any({
          description:
            'List of local secondary indexes for the restored table. The indexes provided should match existing secondary indexes. You can choose to exclude some or all of the indexes at the time of restore.',
        }),
      ]),
    ),
    ProvisionedThroughputOverride: Type.Optional(
      Type.Intersect([
        ProvisionedThroughputSchema,
        Type.Any({ description: 'Provisioned throughput settings for the restored table.' }),
      ]),
    ),
    SSESpecificationOverride: Type.Optional(
      Type.Intersect([
        SSESpecificationSchema,
        Type.Any({
          description: 'The new server-side encryption settings for the restored table.',
        }),
      ]),
    ),
  },
  { ref: 'RestoreTableFromBackupInput' },
)

export type RestoreTableFromBackupInput = Static<typeof RestoreTableFromBackupInputSchema>

export const TableAlreadyExistsExceptionSchema = Type.Any({ ref: 'TableAlreadyExistsException' })

export type TableAlreadyExistsException = Static<typeof TableAlreadyExistsExceptionSchema>

export const RestoreTableToPointInTimeOutputSchema = Type.Object(
  {
    TableDescription: Type.Optional(
      Type.Intersect([
        TableDescriptionSchema,
        Type.Any({ description: 'Represents the properties of a table.' }),
      ]),
    ),
  },
  { ref: 'RestoreTableToPointInTimeOutput' },
)

export type RestoreTableToPointInTimeOutput = Static<typeof RestoreTableToPointInTimeOutputSchema>

export const RestoreTableToPointInTimeInputSchema = Type.Object(
  {
    SourceTableArn: Type.Optional(
      Type.Intersect([
        TableArnSchema,
        Type.Any({
          description:
            'The DynamoDB table that will be restored. This value is an Amazon Resource Name (ARN).',
        }),
      ]),
    ),
    SourceTableName: Type.Optional(
      Type.Intersect([
        TableNameSchema,
        Type.Any({ description: 'Name of the source table that is being restored.' }),
      ]),
    ),
    TargetTableName: Type.Intersect([
      TableNameSchema,
      Type.Any({ description: 'The name of the new table to which it must be restored to.' }),
    ]),
    UseLatestRestorableTime: Type.Optional(
      Type.Intersect([
        BooleanObjectSchema,
        Type.Any({
          description:
            'Restore the table to the latest possible time. <code>LatestRestorableDateTime</code> is typically 5 minutes before the current time. ',
        }),
      ]),
    ),
    RestoreDateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'Time in the past to restore the table to.' }),
      ]),
    ),
    BillingModeOverride: Type.Optional(
      Type.Intersect([
        BillingModeSchema,
        Type.Any({ description: 'The billing mode of the restored table.' }),
      ]),
    ),
    GlobalSecondaryIndexOverride: Type.Optional(
      Type.Intersect([
        GlobalSecondaryIndexListSchema,
        Type.Any({
          description:
            'List of global secondary indexes for the restored table. The indexes provided should match existing secondary indexes. You can choose to exclude some or all of the indexes at the time of restore.',
        }),
      ]),
    ),
    LocalSecondaryIndexOverride: Type.Optional(
      Type.Intersect([
        LocalSecondaryIndexListSchema,
        Type.Any({
          description:
            'List of local secondary indexes for the restored table. The indexes provided should match existing secondary indexes. You can choose to exclude some or all of the indexes at the time of restore.',
        }),
      ]),
    ),
    ProvisionedThroughputOverride: Type.Optional(
      Type.Intersect([
        ProvisionedThroughputSchema,
        Type.Any({ description: 'Provisioned throughput settings for the restored table.' }),
      ]),
    ),
    SSESpecificationOverride: Type.Optional(
      Type.Intersect([
        SSESpecificationSchema,
        Type.Any({
          description: 'The new server-side encryption settings for the restored table.',
        }),
      ]),
    ),
  },
  { ref: 'RestoreTableToPointInTimeInput' },
)

export type RestoreTableToPointInTimeInput = Static<typeof RestoreTableToPointInTimeInputSchema>

export const InvalidRestoreTimeExceptionSchema = Type.Any({ ref: 'InvalidRestoreTimeException' })

export type InvalidRestoreTimeException = Static<typeof InvalidRestoreTimeExceptionSchema>

export const ScanOutputSchema = Type.Object(
  {
    Items: Type.Optional(
      Type.Intersect([
        ItemListSchema,
        Type.Any({
          description:
            'An array of item attributes that match the scan criteria. Each element in this array consists of an attribute name and the value for that attribute.',
        }),
      ]),
    ),
    Count: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            '<p>The number of items in the response.</p> <p>If you set <code>ScanFilter</code> in the request, then <code>Count</code> is the number of items returned after the filter was applied, and <code>ScannedCount</code> is the number of matching items before the filter was applied.</p> <p>If you did not use a filter in the request, then <code>Count</code> is the same as <code>ScannedCount</code>.</p>',
        }),
      ]),
    ),
    ScannedCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            '<p>The number of items evaluated, before any <code>ScanFilter</code> is applied. A high <code>ScannedCount</code> value with few, or no, <code>Count</code> results indicates an inefficient <code>Scan</code> operation. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/QueryAndScan.html#Count">Count and ScannedCount</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p> <p>If you did not use a filter in the request, then <code>ScannedCount</code> is the same as <code>Count</code>.</p>',
        }),
      ]),
    ),
    LastEvaluatedKey: Type.Optional(
      Type.Intersect([
        KeySchema,
        Type.Any({
          description:
            '<p>The primary key of the item where the operation stopped, inclusive of the previous result set. Use this value to start a new operation, excluding this value in the new request.</p> <p>If <code>LastEvaluatedKey</code> is empty, then the "last page" of results has been processed and there is no more data to be retrieved.</p> <p>If <code>LastEvaluatedKey</code> is not empty, it does not necessarily mean that there is more data in the result set. The only way to know when you have reached the end of the result set is when <code>LastEvaluatedKey</code> is empty.</p>',
        }),
      ]),
    ),
    ConsumedCapacity: Type.Optional(
      Type.Intersect([
        ConsumedCapacitySchema,
        Type.Any({
          description:
            'The capacity units consumed by the <code>Scan</code> operation. The data returned includes the total provisioned throughput consumed, along with statistics for the table and any indexes involved in the operation. <code>ConsumedCapacity</code> is only returned if the <code>ReturnConsumedCapacity</code> parameter was specified. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/ProvisionedThroughput.html#ItemSizeCalculations.Reads">Provisioned Throughput</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
        }),
      ]),
    ),
  },
  {
    ref: 'ScanOutput',
    description: 'Represents the output of a <code>Scan</code> operation.',
    examples: [
      {
        ConsumedCapacity: {},
        Count: 2,
        Items: [
          { AlbumTitle: { S: 'Somewhat Famous' }, SongTitle: { S: 'Call Me Today' } },
          { AlbumTitle: { S: 'Blue Sky Blues' }, SongTitle: { S: 'Scared of My Shadow' } },
        ],
        ScannedCount: 3,
      },
    ],
  },
)

export type ScanOutput = Static<typeof ScanOutputSchema>

export const ScanTotalSegmentsSchema = Type.Integer({
  ref: 'ScanTotalSegments',
  minimum: 1,
  maximum: 1000000,
})

export type ScanTotalSegments = Static<typeof ScanTotalSegmentsSchema>

export const ScanSegmentSchema = Type.Integer({ ref: 'ScanSegment', minimum: 0, maximum: 999999 })

export type ScanSegment = Static<typeof ScanSegmentSchema>

export const ScanInputSchema = Type.Object(
  {
    TableName: Type.Intersect([
      TableNameSchema,
      Type.Any({
        description:
          'The name of the table containing the requested items; or, if you provide <code>IndexName</code>, the name of the table to which that index belongs.',
      }),
    ]),
    IndexName: Type.Optional(
      Type.Intersect([
        IndexNameSchema,
        Type.Any({
          description:
            'The name of a secondary index to scan. This index can be any local secondary index or global secondary index. Note that if you use the <code>IndexName</code> parameter, you must also provide <code>TableName</code>.',
        }),
      ]),
    ),
    AttributesToGet: Type.Optional(
      Type.Intersect([
        AttributeNameListSchema,
        Type.Any({
          description:
            'This is a legacy parameter. Use <code>ProjectionExpression</code> instead. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/LegacyConditionalParameters.AttributesToGet.html">AttributesToGet</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
        }),
      ]),
    ),
    Limit: Type.Optional(
      Type.Intersect([
        PositiveIntegerObjectSchema,
        Type.Any({
          description:
            'The maximum number of items to evaluate (not necessarily the number of matching items). If DynamoDB processes the number of items up to the limit while processing the results, it stops the operation and returns the matching values up to that point, and a key in <code>LastEvaluatedKey</code> to apply in a subsequent operation, so that you can pick up where you left off. Also, if the processed dataset size exceeds 1 MB before DynamoDB reaches this limit, it stops the operation and returns the matching values up to the limit, and a key in <code>LastEvaluatedKey</code> to apply in a subsequent operation to continue the operation. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/QueryAndScan.html">Working with Queries</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
        }),
      ]),
    ),
    Select: Type.Optional(
      Type.Intersect([
        SelectSchema,
        Type.Any({
          description:
            '<p>The attributes to be returned in the result. You can retrieve all item attributes, specific item attributes, the count of matching items, or in the case of an index, some or all of the attributes projected into the index.</p> <ul> <li> <p> <code>ALL_ATTRIBUTES</code> - Returns all of the item attributes from the specified table or index. If you query a local secondary index, then for each matching item in the index, DynamoDB fetches the entire item from the parent table. If the index is configured to project all item attributes, then all of the data can be obtained from the local secondary index, and no fetching is required.</p> </li> <li> <p> <code>ALL_PROJECTED_ATTRIBUTES</code> - Allowed only when querying an index. Retrieves all attributes that have been projected into the index. If the index is configured to project all attributes, this return value is equivalent to specifying <code>ALL_ATTRIBUTES</code>.</p> </li> <li> <p> <code>COUNT</code> - Returns the number of matching items, rather than the matching items themselves. Note that this uses the same quantity of read capacity units as getting the items, and is subject to the same item size calculations.</p> </li> <li> <p> <code>SPECIFIC_ATTRIBUTES</code> - Returns only the attributes listed in <code>ProjectionExpression</code>. This return value is equivalent to specifying <code>ProjectionExpression</code> without specifying any value for <code>Select</code>.</p> <p>If you query or scan a local secondary index and request only attributes that are projected into that index, the operation reads only the index and not the table. If any of the requested attributes are not projected into the local secondary index, DynamoDB fetches each of these attributes from the parent table. This extra fetching incurs additional throughput cost and latency.</p> <p>If you query or scan a global secondary index, you can only request attributes that are projected into the index. Global secondary index queries cannot fetch attributes from the parent table.</p> </li> </ul> <p>If neither <code>Select</code> nor <code>ProjectionExpression</code> are specified, DynamoDB defaults to <code>ALL_ATTRIBUTES</code> when accessing a table, and <code>ALL_PROJECTED_ATTRIBUTES</code> when accessing an index. You cannot use both <code>Select</code> and <code>ProjectionExpression</code> together in a single request, unless the value for <code>Select</code> is <code>SPECIFIC_ATTRIBUTES</code>. (This usage is equivalent to specifying <code>ProjectionExpression</code> without any value for <code>Select</code>.)</p> <note> <p>If you use the <code>ProjectionExpression</code> parameter, then the value for <code>Select</code> can only be <code>SPECIFIC_ATTRIBUTES</code>. Any other value for <code>Select</code> will return an error.</p> </note>',
        }),
      ]),
    ),
    ScanFilter: Type.Optional(
      Type.Intersect([
        FilterConditionMapSchema,
        Type.Any({
          description:
            'This is a legacy parameter. Use <code>FilterExpression</code> instead. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/LegacyConditionalParameters.ScanFilter.html">ScanFilter</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
        }),
      ]),
    ),
    ConditionalOperator: Type.Optional(
      Type.Intersect([
        ConditionalOperatorSchema,
        Type.Any({
          description:
            'This is a legacy parameter. Use <code>FilterExpression</code> instead. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/LegacyConditionalParameters.ConditionalOperator.html">ConditionalOperator</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
        }),
      ]),
    ),
    ExclusiveStartKey: Type.Optional(
      Type.Intersect([
        KeySchema,
        Type.Any({
          description:
            '<p>The primary key of the first item that this operation will evaluate. Use the value that was returned for <code>LastEvaluatedKey</code> in the previous operation.</p> <p>The data type for <code>ExclusiveStartKey</code> must be String, Number or Binary. No set data types are allowed.</p> <p>In a parallel scan, a <code>Scan</code> request that includes <code>ExclusiveStartKey</code> must specify the same segment whose previous <code>Scan</code> returned the corresponding value of <code>LastEvaluatedKey</code>.</p>',
        }),
      ]),
    ),
    ReturnConsumedCapacity: Type.Optional(ReturnConsumedCapacitySchema),
    TotalSegments: Type.Optional(
      Type.Intersect([
        ScanTotalSegmentsSchema,
        Type.Any({
          description:
            '<p>For a parallel <code>Scan</code> request, <code>TotalSegments</code> represents the total number of segments into which the <code>Scan</code> operation will be divided. The value of <code>TotalSegments</code> corresponds to the number of application workers that will perform the parallel scan. For example, if you want to use four application threads to scan a table or an index, specify a <code>TotalSegments</code> value of 4.</p> <p>The value for <code>TotalSegments</code> must be greater than or equal to 1, and less than or equal to 1000000. If you specify a <code>TotalSegments</code> value of 1, the <code>Scan</code> operation will be sequential rather than parallel.</p> <p>If you specify <code>TotalSegments</code>, you must also specify <code>Segment</code>.</p>',
        }),
      ]),
    ),
    Segment: Type.Optional(
      Type.Intersect([
        ScanSegmentSchema,
        Type.Any({
          description:
            '<p>For a parallel <code>Scan</code> request, <code>Segment</code> identifies an individual segment to be scanned by an application worker.</p> <p>Segment IDs are zero-based, so the first segment is always 0. For example, if you want to use four application threads to scan a table or an index, then the first thread specifies a <code>Segment</code> value of 0, the second thread specifies 1, and so on.</p> <p>The value of <code>LastEvaluatedKey</code> returned from a parallel <code>Scan</code> request must be used as <code>ExclusiveStartKey</code> with the same segment ID in a subsequent <code>Scan</code> operation.</p> <p>The value for <code>Segment</code> must be greater than or equal to 0, and less than the value provided for <code>TotalSegments</code>.</p> <p>If you provide <code>Segment</code>, you must also provide <code>TotalSegments</code>.</p>',
        }),
      ]),
    ),
    ProjectionExpression: Type.Optional(
      Type.Intersect([
        ProjectionExpressionSchema,
        Type.Any({
          description:
            '<p>A string that identifies one or more attributes to retrieve from the specified table or index. These attributes can include scalars, sets, or elements of a JSON document. The attributes in the expression must be separated by commas.</p> <p>If no attribute names are specified, then all attributes will be returned. If any of the requested attributes are not found, they will not appear in the result.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.AccessingItemAttributes.html">Specifying Item Attributes</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
        }),
      ]),
    ),
    FilterExpression: Type.Optional(
      Type.Intersect([
        ConditionExpressionSchema,
        Type.Any({
          description:
            '<p>A string that contains conditions that DynamoDB applies after the <code>Scan</code> operation, but before the data is returned to you. Items that do not satisfy the <code>FilterExpression</code> criteria are not returned.</p> <note> <p>A <code>FilterExpression</code> is applied after the items have already been read; the process of filtering does not consume any additional read capacity units.</p> </note> <p>For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/QueryAndScan.html#Query.FilterExpression">Filter Expressions</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
        }),
      ]),
    ),
    ExpressionAttributeNames: Type.Optional(
      Type.Intersect([
        ExpressionAttributeNameMapSchema,
        Type.Any({
          description:
            '<p>One or more substitution tokens for attribute names in an expression. The following are some use cases for using <code>ExpressionAttributeNames</code>:</p> <ul> <li> <p>To access an attribute whose name conflicts with a DynamoDB reserved word.</p> </li> <li> <p>To create a placeholder for repeating occurrences of an attribute name in an expression.</p> </li> <li> <p>To prevent special characters in an attribute name from being misinterpreted in an expression.</p> </li> </ul> <p>Use the <b>#</b> character in an expression to dereference an attribute name. For example, consider the following attribute name:</p> <ul> <li> <p> <code>Percentile</code> </p> </li> </ul> <p>The name of this attribute conflicts with a reserved word, so it cannot be used directly in an expression. (For the complete list of reserved words, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/ReservedWords.html">Reserved Words</a> in the <i>Amazon DynamoDB Developer Guide</i>). To work around this, you could specify the following for <code>ExpressionAttributeNames</code>:</p> <ul> <li> <p> <code>{"#P":"Percentile"}</code> </p> </li> </ul> <p>You could then use this substitution in an expression, as in this example:</p> <ul> <li> <p> <code>#P = :val</code> </p> </li> </ul> <note> <p>Tokens that begin with the <b>:</b> character are <i>expression attribute values</i>, which are placeholders for the actual value at runtime.</p> </note> <p>For more information on expression attribute names, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.AccessingItemAttributes.html">Specifying Item Attributes</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
        }),
      ]),
    ),
    ExpressionAttributeValues: Type.Optional(
      Type.Intersect([
        ExpressionAttributeValueMapSchema,
        Type.Any({
          description:
            '<p>One or more values that can be substituted in an expression.</p> <p>Use the <b>:</b> (colon) character in an expression to dereference an attribute value. For example, suppose that you wanted to check whether the value of the <code>ProductStatus</code> attribute was one of the following: </p> <p> <code>Available | Backordered | Discontinued</code> </p> <p>You would first need to specify <code>ExpressionAttributeValues</code> as follows:</p> <p> <code>{ ":avail":{"S":"Available"}, ":back":{"S":"Backordered"}, ":disc":{"S":"Discontinued"} }</code> </p> <p>You could then use these values in an expression, such as this:</p> <p> <code>ProductStatus IN (:avail, :back, :disc)</code> </p> <p>For more information on expression attribute values, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.SpecifyingConditions.html">Condition Expressions</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
        }),
      ]),
    ),
    ConsistentRead: Type.Optional(
      Type.Intersect([
        ConsistentReadSchema,
        Type.Any({
          description:
            '<p>A Boolean value that determines the read consistency model during the scan:</p> <ul> <li> <p>If <code>ConsistentRead</code> is <code>false</code>, then the data returned from <code>Scan</code> might not contain the results from other recently completed write operations (<code>PutItem</code>, <code>UpdateItem</code>, or <code>DeleteItem</code>).</p> </li> <li> <p>If <code>ConsistentRead</code> is <code>true</code>, then all of the write operations that completed before the <code>Scan</code> began are guaranteed to be contained in the <code>Scan</code> response.</p> </li> </ul> <p>The default setting for <code>ConsistentRead</code> is <code>false</code>.</p> <p>The <code>ConsistentRead</code> parameter is not supported on global secondary indexes. If you scan a global secondary index with <code>ConsistentRead</code> set to true, you will receive a <code>ValidationException</code>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'ScanInput', description: 'Represents the input of a <code>Scan</code> operation.' },
)

export type ScanInput = Static<typeof ScanInputSchema>

export const TagResourceInputSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      ResourceArnStringSchema,
      Type.Any({
        description:
          'Identifies the Amazon DynamoDB resource to which tags should be added. This value is an Amazon Resource Name (ARN).',
      }),
    ]),
    Tags: Type.Intersect([
      TagListSchema,
      Type.Any({ description: 'The tags to be assigned to the Amazon DynamoDB resource.' }),
    ]),
  },
  { ref: 'TagResourceInput' },
)

export type TagResourceInput = Static<typeof TagResourceInputSchema>

export const TransactGetItemsOutputSchema = Type.Object(
  {
    ConsumedCapacity: Type.Optional(
      Type.Intersect([
        ConsumedCapacityMultipleSchema,
        Type.Any({
          description:
            'If the <i>ReturnConsumedCapacity</i> value was <code>TOTAL</code>, this is an array of <code>ConsumedCapacity</code> objects, one for each table addressed by <code>TransactGetItem</code> objects in the <i>TransactItems</i> parameter. These <code>ConsumedCapacity</code> objects report the read-capacity units consumed by the <code>TransactGetItems</code> call in that table.',
        }),
      ]),
    ),
    Responses: Type.Optional(
      Type.Intersect([
        ItemResponseListSchema,
        Type.Any({
          description:
            '<p>An ordered array of up to 100 <code>ItemResponse</code> objects, each of which corresponds to the <code>TransactGetItem</code> object in the same position in the <i>TransactItems</i> array. Each <code>ItemResponse</code> object contains a Map of the name-value pairs that are the projected attributes of the requested item.</p> <p>If a requested item could not be retrieved, the corresponding <code>ItemResponse</code> object is Null, or if the requested item has no projected attributes, the corresponding <code>ItemResponse</code> object is an empty Map. </p>',
        }),
      ]),
    ),
  },
  { ref: 'TransactGetItemsOutput' },
)

export type TransactGetItemsOutput = Static<typeof TransactGetItemsOutputSchema>

export const GetSchema = Type.Object(
  {
    Key: Type.Intersect([
      KeySchema,
      Type.Any({
        description:
          'A map of attribute names to <code>AttributeValue</code> objects that specifies the primary key of the item to retrieve.',
      }),
    ]),
    TableName: Type.Intersect([
      TableNameSchema,
      Type.Any({ description: 'The name of the table from which to retrieve the specified item.' }),
    ]),
    ProjectionExpression: Type.Optional(
      Type.Intersect([
        ProjectionExpressionSchema,
        Type.Any({
          description:
            'A string that identifies one or more attributes of the specified item to retrieve from the table. The attributes in the expression must be separated by commas. If no attribute names are specified, then all attributes of the specified item are returned. If any of the requested attributes are not found, they do not appear in the result.',
        }),
      ]),
    ),
    ExpressionAttributeNames: Type.Optional(
      Type.Intersect([
        ExpressionAttributeNameMapSchema,
        Type.Any({
          description:
            'One or more substitution tokens for attribute names in the ProjectionExpression parameter.',
        }),
      ]),
    ),
  },
  {
    ref: 'Get',
    description:
      'Specifies an item and related attribute values to retrieve in a <code>TransactGetItem</code> object.',
  },
)

export type Get = Static<typeof GetSchema>

export const TransactGetItemSchema = Type.Object(
  {
    Get: Type.Intersect([
      GetSchema,
      Type.Any({
        description:
          'Contains the primary key that identifies the item to get, together with the name of the table that contains the item, and optionally the specific attributes of the item to retrieve.',
      }),
    ]),
  },
  {
    ref: 'TransactGetItem',
    description: 'Specifies an item to be retrieved as part of the transaction.',
  },
)

export type TransactGetItem = Static<typeof TransactGetItemSchema>

export const TransactGetItemListSchema = Type.Array(TransactGetItemSchema, {
  ref: 'TransactGetItemList',
  minItems: 1,
  maxItems: 100,
})

export type TransactGetItemList = Static<typeof TransactGetItemListSchema>

export const TransactGetItemsInputSchema = Type.Object(
  {
    TransactItems: Type.Intersect([
      TransactGetItemListSchema,
      Type.Any({
        description:
          'An ordered array of up to 100 <code>TransactGetItem</code> objects, each of which contains a <code>Get</code> structure.',
      }),
    ]),
    ReturnConsumedCapacity: Type.Optional(
      Type.Intersect([
        ReturnConsumedCapacitySchema,
        Type.Any({
          description:
            'A value of <code>TOTAL</code> causes consumed capacity information to be returned, and a value of <code>NONE</code> prevents that information from being returned. No other value is valid.',
        }),
      ]),
    ),
  },
  { ref: 'TransactGetItemsInput' },
)

export type TransactGetItemsInput = Static<typeof TransactGetItemsInputSchema>

export const TransactWriteItemsOutputSchema = Type.Object(
  {
    ConsumedCapacity: Type.Optional(
      Type.Intersect([
        ConsumedCapacityMultipleSchema,
        Type.Any({
          description:
            'The capacity units consumed by the entire <code>TransactWriteItems</code> operation. The values of the list are ordered according to the ordering of the <code>TransactItems</code> request parameter. ',
        }),
      ]),
    ),
    ItemCollectionMetrics: Type.Optional(
      Type.Intersect([
        ItemCollectionMetricsPerTableSchema,
        Type.Any({
          description:
            'A list of tables that were processed by <code>TransactWriteItems</code> and, for each table, information about any item collections that were affected by individual <code>UpdateItem</code>, <code>PutItem</code>, or <code>DeleteItem</code> operations. ',
        }),
      ]),
    ),
  },
  { ref: 'TransactWriteItemsOutput' },
)

export type TransactWriteItemsOutput = Static<typeof TransactWriteItemsOutputSchema>

export const ConditionCheckSchema = Type.Object(
  {
    Key: Type.Intersect([
      KeySchema,
      Type.Any({
        description:
          'The primary key of the item to be checked. Each element consists of an attribute name and a value for that attribute.',
      }),
    ]),
    TableName: Type.Intersect([
      TableNameSchema,
      Type.Any({ description: 'Name of the table for the check item request.' }),
    ]),
    ConditionExpression: Type.Intersect([
      ConditionExpressionSchema,
      Type.Any({
        description:
          'A condition that must be satisfied in order for a conditional update to succeed. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.ConditionExpressions.html">Condition expressions</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
      }),
    ]),
    ExpressionAttributeNames: Type.Optional(
      Type.Intersect([
        ExpressionAttributeNameMapSchema,
        Type.Any({
          description:
            'One or more substitution tokens for attribute names in an expression. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.ExpressionAttributeNames.html">Expression attribute names</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
        }),
      ]),
    ),
    ExpressionAttributeValues: Type.Optional(
      Type.Intersect([
        ExpressionAttributeValueMapSchema,
        Type.Any({
          description:
            'One or more values that can be substituted in an expression. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.ConditionExpressions.html">Condition expressions</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
        }),
      ]),
    ),
    ReturnValuesOnConditionCheckFailure: Type.Optional(
      Type.Intersect([
        ReturnValuesOnConditionCheckFailureSchema,
        Type.Any({
          description:
            'Use <code>ReturnValuesOnConditionCheckFailure</code> to get the item attributes if the <code>ConditionCheck</code> condition fails. For <code>ReturnValuesOnConditionCheckFailure</code>, the valid values are: NONE and ALL_OLD.',
        }),
      ]),
    ),
  },
  {
    ref: 'ConditionCheck',
    description:
      'Represents a request to perform a check that an item exists or to check the condition of specific attributes of the item.',
  },
)

export type ConditionCheck = Static<typeof ConditionCheckSchema>

export const PutSchema = Type.Object(
  {
    Item: Type.Intersect([
      PutItemInputAttributeMapSchema,
      Type.Any({
        description:
          "A map of attribute name to attribute values, representing the primary key of the item to be written by <code>PutItem</code>. All of the table's primary key attributes must be specified, and their data types must match those of the table's key schema. If any attributes are present in the item that are part of an index key schema for the table, their types must match the index key schema. ",
      }),
    ]),
    TableName: Type.Intersect([
      TableNameSchema,
      Type.Any({ description: 'Name of the table in which to write the item.' }),
    ]),
    ConditionExpression: Type.Optional(
      Type.Intersect([
        ConditionExpressionSchema,
        Type.Any({
          description:
            'A condition that must be satisfied in order for a conditional update to succeed.',
        }),
      ]),
    ),
    ExpressionAttributeNames: Type.Optional(
      Type.Intersect([
        ExpressionAttributeNameMapSchema,
        Type.Any({
          description: 'One or more substitution tokens for attribute names in an expression.',
        }),
      ]),
    ),
    ExpressionAttributeValues: Type.Optional(
      Type.Intersect([
        ExpressionAttributeValueMapSchema,
        Type.Any({ description: 'One or more values that can be substituted in an expression.' }),
      ]),
    ),
    ReturnValuesOnConditionCheckFailure: Type.Optional(
      Type.Intersect([
        ReturnValuesOnConditionCheckFailureSchema,
        Type.Any({
          description:
            'Use <code>ReturnValuesOnConditionCheckFailure</code> to get the item attributes if the <code>Put</code> condition fails. For <code>ReturnValuesOnConditionCheckFailure</code>, the valid values are: NONE and ALL_OLD.',
        }),
      ]),
    ),
  },
  { ref: 'Put', description: 'Represents a request to perform a <code>PutItem</code> operation.' },
)

export type Put = Static<typeof PutSchema>

export const DeleteSchema = Type.Object(
  {
    Key: Type.Intersect([
      KeySchema,
      Type.Any({
        description:
          'The primary key of the item to be deleted. Each element consists of an attribute name and a value for that attribute.',
      }),
    ]),
    TableName: Type.Intersect([
      TableNameSchema,
      Type.Any({ description: 'Name of the table in which the item to be deleted resides.' }),
    ]),
    ConditionExpression: Type.Optional(
      Type.Intersect([
        ConditionExpressionSchema,
        Type.Any({
          description:
            'A condition that must be satisfied in order for a conditional delete to succeed.',
        }),
      ]),
    ),
    ExpressionAttributeNames: Type.Optional(
      Type.Intersect([
        ExpressionAttributeNameMapSchema,
        Type.Any({
          description: 'One or more substitution tokens for attribute names in an expression.',
        }),
      ]),
    ),
    ExpressionAttributeValues: Type.Optional(
      Type.Intersect([
        ExpressionAttributeValueMapSchema,
        Type.Any({ description: 'One or more values that can be substituted in an expression.' }),
      ]),
    ),
    ReturnValuesOnConditionCheckFailure: Type.Optional(
      Type.Intersect([
        ReturnValuesOnConditionCheckFailureSchema,
        Type.Any({
          description:
            'Use <code>ReturnValuesOnConditionCheckFailure</code> to get the item attributes if the <code>Delete</code> condition fails. For <code>ReturnValuesOnConditionCheckFailure</code>, the valid values are: NONE and ALL_OLD.',
        }),
      ]),
    ),
  },
  {
    ref: 'Delete',
    description: 'Represents a request to perform a <code>DeleteItem</code> operation.',
  },
)

export type Delete = Static<typeof DeleteSchema>

export const UpdateExpressionSchema = Type.String({ ref: 'UpdateExpression' })

export type UpdateExpression = Static<typeof UpdateExpressionSchema>

export const UpdateSchema = Type.Object(
  {
    Key: Type.Intersect([
      KeySchema,
      Type.Any({
        description:
          'The primary key of the item to be updated. Each element consists of an attribute name and a value for that attribute.',
      }),
    ]),
    UpdateExpression: Type.Intersect([
      UpdateExpressionSchema,
      Type.Any({
        description:
          'An expression that defines one or more attributes to be updated, the action to be performed on them, and new value(s) for them.',
      }),
    ]),
    TableName: Type.Intersect([
      TableNameSchema,
      Type.Any({ description: 'Name of the table for the <code>UpdateItem</code> request.' }),
    ]),
    ConditionExpression: Type.Optional(
      Type.Intersect([
        ConditionExpressionSchema,
        Type.Any({
          description:
            'A condition that must be satisfied in order for a conditional update to succeed.',
        }),
      ]),
    ),
    ExpressionAttributeNames: Type.Optional(
      Type.Intersect([
        ExpressionAttributeNameMapSchema,
        Type.Any({
          description: 'One or more substitution tokens for attribute names in an expression.',
        }),
      ]),
    ),
    ExpressionAttributeValues: Type.Optional(
      Type.Intersect([
        ExpressionAttributeValueMapSchema,
        Type.Any({ description: 'One or more values that can be substituted in an expression.' }),
      ]),
    ),
    ReturnValuesOnConditionCheckFailure: Type.Optional(
      Type.Intersect([
        ReturnValuesOnConditionCheckFailureSchema,
        Type.Any({
          description:
            'Use <code>ReturnValuesOnConditionCheckFailure</code> to get the item attributes if the <code>Update</code> condition fails. For <code>ReturnValuesOnConditionCheckFailure</code>, the valid values are: NONE and ALL_OLD.',
        }),
      ]),
    ),
  },
  {
    ref: 'Update',
    description: 'Represents a request to perform an <code>UpdateItem</code> operation.',
  },
)

export type Update = Static<typeof UpdateSchema>

export const TransactWriteItemSchema = Type.Object(
  {
    ConditionCheck: Type.Optional(
      Type.Intersect([
        ConditionCheckSchema,
        Type.Any({ description: 'A request to perform a check item operation.' }),
      ]),
    ),
    Put: Type.Optional(
      Type.Intersect([
        PutSchema,
        Type.Any({ description: 'A request to perform a <code>PutItem</code> operation.' }),
      ]),
    ),
    Delete: Type.Optional(
      Type.Intersect([
        DeleteSchema,
        Type.Any({ description: 'A request to perform a <code>DeleteItem</code> operation.' }),
      ]),
    ),
    Update: Type.Optional(
      Type.Intersect([
        UpdateSchema,
        Type.Any({ description: 'A request to perform an <code>UpdateItem</code> operation.' }),
      ]),
    ),
  },
  {
    ref: 'TransactWriteItem',
    description:
      'A list of requests that can perform update, put, delete, or check operations on multiple items in one or more tables atomically.',
  },
)

export type TransactWriteItem = Static<typeof TransactWriteItemSchema>

export const TransactWriteItemListSchema = Type.Array(TransactWriteItemSchema, {
  ref: 'TransactWriteItemList',
  minItems: 1,
  maxItems: 100,
})

export type TransactWriteItemList = Static<typeof TransactWriteItemListSchema>

export const TransactWriteItemsInputSchema = Type.Object(
  {
    TransactItems: Type.Intersect([
      TransactWriteItemListSchema,
      Type.Any({
        description:
          'An ordered array of up to 100 <code>TransactWriteItem</code> objects, each of which contains a <code>ConditionCheck</code>, <code>Put</code>, <code>Update</code>, or <code>Delete</code> object. These can operate on items in different tables, but the tables must reside in the same Amazon Web Services account and Region, and no two of them can operate on the same item. ',
      }),
    ]),
    ReturnConsumedCapacity: Type.Optional(ReturnConsumedCapacitySchema),
    ReturnItemCollectionMetrics: Type.Optional(
      Type.Intersect([
        ReturnItemCollectionMetricsSchema,
        Type.Any({
          description:
            'Determines whether item collection metrics are returned. If set to <code>SIZE</code>, the response includes statistics about item collections (if any), that were modified during the operation and are returned in the response. If set to <code>NONE</code> (the default), no statistics are returned. ',
        }),
      ]),
    ),
    ClientRequestToken: Type.Optional(
      Type.Intersect([
        ClientRequestTokenSchema,
        Type.Any({
          description:
            '<p>Providing a <code>ClientRequestToken</code> makes the call to <code>TransactWriteItems</code> idempotent, meaning that multiple identical calls have the same effect as one single call.</p> <p>Although multiple identical calls using the same client request token produce the same result on the server (no side effects), the responses to the calls might not be the same. If the <code>ReturnConsumedCapacity</code> parameter is set, then the initial <code>TransactWriteItems</code> call returns the amount of write capacity units consumed in making the changes. Subsequent <code>TransactWriteItems</code> calls with the same client token return the number of read capacity units consumed in reading the item.</p> <p>A client request token is valid for 10 minutes after the first request that uses it is completed. After 10 minutes, any request with the same client token is treated as a new request. Do not resubmit the same request with the same client token for more than 10 minutes, or the result might not be idempotent.</p> <p>If you submit a request with the same client token but a change in other parameters within the 10-minute idempotency window, DynamoDB returns an <code>IdempotentParameterMismatch</code> exception.</p>',
        }),
      ]),
    ),
  },
  { ref: 'TransactWriteItemsInput' },
)

export type TransactWriteItemsInput = Static<typeof TransactWriteItemsInputSchema>

export const TagKeyListSchema = Type.Array(TagKeyStringSchema, { ref: 'TagKeyList' })

export type TagKeyList = Static<typeof TagKeyListSchema>

export const UntagResourceInputSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      ResourceArnStringSchema,
      Type.Any({
        description:
          'The DynamoDB resource that the tags will be removed from. This value is an Amazon Resource Name (ARN).',
      }),
    ]),
    TagKeys: Type.Intersect([
      TagKeyListSchema,
      Type.Any({
        description:
          'A list of tag keys. Existing tags of the resource whose keys are members of this list will be removed from the DynamoDB resource.',
      }),
    ]),
  },
  { ref: 'UntagResourceInput' },
)

export type UntagResourceInput = Static<typeof UntagResourceInputSchema>

export const UpdateContinuousBackupsOutputSchema = Type.Object(
  {
    ContinuousBackupsDescription: Type.Optional(
      Type.Intersect([
        ContinuousBackupsDescriptionSchema,
        Type.Any({
          description:
            'Represents the continuous backups and point in time recovery settings on the table.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateContinuousBackupsOutput' },
)

export type UpdateContinuousBackupsOutput = Static<typeof UpdateContinuousBackupsOutputSchema>

export const PointInTimeRecoverySpecificationSchema = Type.Object(
  {
    PointInTimeRecoveryEnabled: Type.Intersect([
      BooleanObjectSchema,
      Type.Any({
        description:
          'Indicates whether point in time recovery is enabled (true) or disabled (false) on the table.',
      }),
    ]),
  },
  {
    ref: 'PointInTimeRecoverySpecification',
    description: 'Represents the settings used to enable point in time recovery.',
  },
)

export type PointInTimeRecoverySpecification = Static<typeof PointInTimeRecoverySpecificationSchema>

export const UpdateContinuousBackupsInputSchema = Type.Object(
  {
    TableName: Type.Intersect([
      TableNameSchema,
      Type.Any({ description: 'The name of the table.' }),
    ]),
    PointInTimeRecoverySpecification: Type.Intersect([
      PointInTimeRecoverySpecificationSchema,
      Type.Any({ description: 'Represents the settings used to enable point in time recovery.' }),
    ]),
  },
  { ref: 'UpdateContinuousBackupsInput' },
)

export type UpdateContinuousBackupsInput = Static<typeof UpdateContinuousBackupsInputSchema>

export const UpdateContributorInsightsOutputSchema = Type.Object(
  {
    TableName: Type.Optional(
      Type.Intersect([TableNameSchema, Type.Any({ description: 'The name of the table.' })]),
    ),
    IndexName: Type.Optional(
      Type.Intersect([
        IndexNameSchema,
        Type.Any({ description: 'The name of the global secondary index, if applicable.' }),
      ]),
    ),
    ContributorInsightsStatus: Type.Optional(
      Type.Intersect([
        ContributorInsightsStatusSchema,
        Type.Any({ description: 'The status of contributor insights' }),
      ]),
    ),
  },
  { ref: 'UpdateContributorInsightsOutput' },
)

export type UpdateContributorInsightsOutput = Static<typeof UpdateContributorInsightsOutputSchema>

export const ContributorInsightsActionSchema = Type.Union(
  [Type.Literal('ENABLE'), Type.Literal('DISABLE')],
  { ref: 'ContributorInsightsAction' },
)

export type ContributorInsightsAction = Static<typeof ContributorInsightsActionSchema>

export const UpdateContributorInsightsInputSchema = Type.Object(
  {
    TableName: Type.Intersect([
      TableNameSchema,
      Type.Any({ description: 'The name of the table.' }),
    ]),
    IndexName: Type.Optional(
      Type.Intersect([
        IndexNameSchema,
        Type.Any({ description: 'The global secondary index name, if applicable.' }),
      ]),
    ),
    ContributorInsightsAction: Type.Intersect([
      ContributorInsightsActionSchema,
      Type.Any({ description: 'Represents the contributor insights action.' }),
    ]),
  },
  { ref: 'UpdateContributorInsightsInput' },
)

export type UpdateContributorInsightsInput = Static<typeof UpdateContributorInsightsInputSchema>

export const UpdateGlobalTableOutputSchema = Type.Object(
  {
    GlobalTableDescription: Type.Optional(
      Type.Intersect([
        GlobalTableDescriptionSchema,
        Type.Any({ description: 'Contains the details of the global table.' }),
      ]),
    ),
  },
  { ref: 'UpdateGlobalTableOutput' },
)

export type UpdateGlobalTableOutput = Static<typeof UpdateGlobalTableOutputSchema>

export const CreateReplicaActionSchema = Type.Object(
  {
    RegionName: Type.Intersect([
      RegionNameSchema,
      Type.Any({ description: 'The Region of the replica to be added.' }),
    ]),
  },
  { ref: 'CreateReplicaAction', description: 'Represents a replica to be added.' },
)

export type CreateReplicaAction = Static<typeof CreateReplicaActionSchema>

export const DeleteReplicaActionSchema = Type.Object(
  {
    RegionName: Type.Intersect([
      RegionNameSchema,
      Type.Any({ description: 'The Region of the replica to be removed.' }),
    ]),
  },
  { ref: 'DeleteReplicaAction', description: 'Represents a replica to be removed.' },
)

export type DeleteReplicaAction = Static<typeof DeleteReplicaActionSchema>

export const ReplicaUpdateSchema = Type.Object(
  {
    Create: Type.Optional(
      Type.Intersect([
        CreateReplicaActionSchema,
        Type.Any({
          description:
            'The parameters required for creating a replica on an existing global table.',
        }),
      ]),
    ),
    Delete: Type.Optional(
      Type.Intersect([
        DeleteReplicaActionSchema,
        Type.Any({ description: 'The name of the existing replica to be removed.' }),
      ]),
    ),
  },
  {
    ref: 'ReplicaUpdate',
    description:
      '<p>Represents one of the following:</p> <ul> <li> <p>A new replica to be added to an existing global table.</p> </li> <li> <p>New parameters for an existing replica.</p> </li> <li> <p>An existing replica to be removed from an existing global table.</p> </li> </ul>',
  },
)

export type ReplicaUpdate = Static<typeof ReplicaUpdateSchema>

export const ReplicaUpdateListSchema = Type.Array(ReplicaUpdateSchema, { ref: 'ReplicaUpdateList' })

export type ReplicaUpdateList = Static<typeof ReplicaUpdateListSchema>

export const UpdateGlobalTableInputSchema = Type.Object(
  {
    GlobalTableName: Type.Intersect([
      TableNameSchema,
      Type.Any({ description: 'The global table name.' }),
    ]),
    ReplicaUpdates: Type.Intersect([
      ReplicaUpdateListSchema,
      Type.Any({
        description: 'A list of Regions that should be added or removed from the global table.',
      }),
    ]),
  },
  { ref: 'UpdateGlobalTableInput' },
)

export type UpdateGlobalTableInput = Static<typeof UpdateGlobalTableInputSchema>

export const ReplicaAlreadyExistsExceptionSchema = Type.Any({
  ref: 'ReplicaAlreadyExistsException',
})

export type ReplicaAlreadyExistsException = Static<typeof ReplicaAlreadyExistsExceptionSchema>

export const ReplicaNotFoundExceptionSchema = Type.Any({ ref: 'ReplicaNotFoundException' })

export type ReplicaNotFoundException = Static<typeof ReplicaNotFoundExceptionSchema>

export const UpdateGlobalTableSettingsOutputSchema = Type.Object(
  {
    GlobalTableName: Type.Optional(
      Type.Intersect([TableNameSchema, Type.Any({ description: 'The name of the global table.' })]),
    ),
    ReplicaSettings: Type.Optional(
      Type.Intersect([
        ReplicaSettingsDescriptionListSchema,
        Type.Any({ description: 'The Region-specific settings for the global table.' }),
      ]),
    ),
  },
  { ref: 'UpdateGlobalTableSettingsOutput' },
)

export type UpdateGlobalTableSettingsOutput = Static<typeof UpdateGlobalTableSettingsOutputSchema>

export const AutoScalingRoleArnSchema = Type.String({
  ref: 'AutoScalingRoleArn',
  minLength: 1,
  maxLength: 1600,
})

export type AutoScalingRoleArn = Static<typeof AutoScalingRoleArnSchema>

export const AutoScalingTargetTrackingScalingPolicyConfigurationUpdateSchema = Type.Object(
  {
    DisableScaleIn: Type.Optional(
      Type.Intersect([
        BooleanObjectSchema,
        Type.Any({
          description:
            "Indicates whether scale in by the target tracking policy is disabled. If the value is true, scale in is disabled and the target tracking policy won't remove capacity from the scalable resource. Otherwise, scale in is enabled and the target tracking policy can remove capacity from the scalable resource. The default value is false.",
        }),
      ]),
    ),
    ScaleInCooldown: Type.Optional(
      Type.Intersect([
        IntegerObjectSchema,
        Type.Any({
          description:
            "The amount of time, in seconds, after a scale in activity completes before another scale in activity can start. The cooldown period is used to block subsequent scale in requests until it has expired. You should scale in conservatively to protect your application's availability. However, if another alarm triggers a scale out policy during the cooldown period after a scale-in, application auto scaling scales out your scalable target immediately. ",
        }),
      ]),
    ),
    ScaleOutCooldown: Type.Optional(
      Type.Intersect([
        IntegerObjectSchema,
        Type.Any({
          description:
            'The amount of time, in seconds, after a scale out activity completes before another scale out activity can start. While the cooldown period is in effect, the capacity that has been added by the previous scale out event that initiated the cooldown is calculated as part of the desired capacity for the next scale out. You should continuously (but not excessively) scale out.',
        }),
      ]),
    ),
    TargetValue: Type.Intersect([
      DoubleObjectSchema,
      Type.Any({
        description:
          'The target value for the metric. The range is 8.515920e-109 to 1.174271e+108 (Base 10) or 2e-360 to 2e360 (Base 2).',
      }),
    ]),
  },
  {
    ref: 'AutoScalingTargetTrackingScalingPolicyConfigurationUpdate',
    description:
      'Represents the settings of a target tracking scaling policy that will be modified.',
  },
)

export type AutoScalingTargetTrackingScalingPolicyConfigurationUpdate = Static<
  typeof AutoScalingTargetTrackingScalingPolicyConfigurationUpdateSchema
>

export const AutoScalingPolicyUpdateSchema = Type.Object(
  {
    PolicyName: Type.Optional(
      Type.Intersect([
        AutoScalingPolicyNameSchema,
        Type.Any({ description: 'The name of the scaling policy.' }),
      ]),
    ),
    TargetTrackingScalingPolicyConfiguration: Type.Intersect([
      AutoScalingTargetTrackingScalingPolicyConfigurationUpdateSchema,
      Type.Any({ description: 'Represents a target tracking scaling policy configuration.' }),
    ]),
  },
  {
    ref: 'AutoScalingPolicyUpdate',
    description: 'Represents the auto scaling policy to be modified.',
  },
)

export type AutoScalingPolicyUpdate = Static<typeof AutoScalingPolicyUpdateSchema>

export const AutoScalingSettingsUpdateSchema = Type.Object(
  {
    MinimumUnits: Type.Optional(
      Type.Intersect([
        PositiveLongObjectSchema,
        Type.Any({
          description:
            'The minimum capacity units that a global table or global secondary index should be scaled down to.',
        }),
      ]),
    ),
    MaximumUnits: Type.Optional(
      Type.Intersect([
        PositiveLongObjectSchema,
        Type.Any({
          description:
            'The maximum capacity units that a global table or global secondary index should be scaled up to.',
        }),
      ]),
    ),
    AutoScalingDisabled: Type.Optional(
      Type.Intersect([
        BooleanObjectSchema,
        Type.Any({
          description: 'Disabled auto scaling for this global table or global secondary index.',
        }),
      ]),
    ),
    AutoScalingRoleArn: Type.Optional(
      Type.Intersect([
        AutoScalingRoleArnSchema,
        Type.Any({ description: 'Role ARN used for configuring auto scaling policy.' }),
      ]),
    ),
    ScalingPolicyUpdate: Type.Optional(
      Type.Intersect([
        AutoScalingPolicyUpdateSchema,
        Type.Any({
          description:
            'The scaling policy to apply for scaling target global table or global secondary index capacity units.',
        }),
      ]),
    ),
  },
  {
    ref: 'AutoScalingSettingsUpdate',
    description:
      'Represents the auto scaling settings to be modified for a global table or global secondary index.',
  },
)

export type AutoScalingSettingsUpdate = Static<typeof AutoScalingSettingsUpdateSchema>

export const GlobalTableGlobalSecondaryIndexSettingsUpdateSchema = Type.Object(
  {
    IndexName: Type.Intersect([
      IndexNameSchema,
      Type.Any({
        description:
          'The name of the global secondary index. The name must be unique among all other indexes on this table.',
      }),
    ]),
    ProvisionedWriteCapacityUnits: Type.Optional(
      Type.Intersect([
        PositiveLongObjectSchema,
        Type.Any({
          description:
            'The maximum number of writes consumed per second before DynamoDB returns a <code>ThrottlingException.</code> ',
        }),
      ]),
    ),
    ProvisionedWriteCapacityAutoScalingSettingsUpdate: Type.Optional(
      Type.Intersect([
        AutoScalingSettingsUpdateSchema,
        Type.Any({
          description:
            "Auto scaling settings for managing a global secondary index's write capacity units.",
        }),
      ]),
    ),
  },
  {
    ref: 'GlobalTableGlobalSecondaryIndexSettingsUpdate',
    description:
      'Represents the settings of a global secondary index for a global table that will be modified.',
  },
)

export type GlobalTableGlobalSecondaryIndexSettingsUpdate = Static<
  typeof GlobalTableGlobalSecondaryIndexSettingsUpdateSchema
>

export const GlobalTableGlobalSecondaryIndexSettingsUpdateListSchema = Type.Array(
  GlobalTableGlobalSecondaryIndexSettingsUpdateSchema,
  { ref: 'GlobalTableGlobalSecondaryIndexSettingsUpdateList', minItems: 1, maxItems: 20 },
)

export type GlobalTableGlobalSecondaryIndexSettingsUpdateList = Static<
  typeof GlobalTableGlobalSecondaryIndexSettingsUpdateListSchema
>

export const ReplicaGlobalSecondaryIndexSettingsUpdateSchema = Type.Object(
  {
    IndexName: Type.Intersect([
      IndexNameSchema,
      Type.Any({
        description:
          'The name of the global secondary index. The name must be unique among all other indexes on this table.',
      }),
    ]),
    ProvisionedReadCapacityUnits: Type.Optional(
      Type.Intersect([
        PositiveLongObjectSchema,
        Type.Any({
          description:
            'The maximum number of strongly consistent reads consumed per second before DynamoDB returns a <code>ThrottlingException</code>.',
        }),
      ]),
    ),
    ProvisionedReadCapacityAutoScalingSettingsUpdate: Type.Optional(
      Type.Intersect([
        AutoScalingSettingsUpdateSchema,
        Type.Any({
          description:
            "Auto scaling settings for managing a global secondary index replica's read capacity units.",
        }),
      ]),
    ),
  },
  {
    ref: 'ReplicaGlobalSecondaryIndexSettingsUpdate',
    description:
      'Represents the settings of a global secondary index for a global table that will be modified.',
  },
)

export type ReplicaGlobalSecondaryIndexSettingsUpdate = Static<
  typeof ReplicaGlobalSecondaryIndexSettingsUpdateSchema
>

export const ReplicaGlobalSecondaryIndexSettingsUpdateListSchema = Type.Array(
  ReplicaGlobalSecondaryIndexSettingsUpdateSchema,
  { ref: 'ReplicaGlobalSecondaryIndexSettingsUpdateList', minItems: 1, maxItems: 20 },
)

export type ReplicaGlobalSecondaryIndexSettingsUpdateList = Static<
  typeof ReplicaGlobalSecondaryIndexSettingsUpdateListSchema
>

export const ReplicaSettingsUpdateSchema = Type.Object(
  {
    RegionName: Type.Intersect([
      RegionNameSchema,
      Type.Any({ description: 'The Region of the replica to be added.' }),
    ]),
    ReplicaProvisionedReadCapacityUnits: Type.Optional(
      Type.Intersect([
        PositiveLongObjectSchema,
        Type.Any({
          description:
            'The maximum number of strongly consistent reads consumed per second before DynamoDB returns a <code>ThrottlingException</code>. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/WorkingWithTables.html#ProvisionedThroughput">Specifying Read and Write Requirements</a> in the <i>Amazon DynamoDB Developer Guide</i>. ',
        }),
      ]),
    ),
    ReplicaProvisionedReadCapacityAutoScalingSettingsUpdate: Type.Optional(
      Type.Intersect([
        AutoScalingSettingsUpdateSchema,
        Type.Any({
          description:
            "Auto scaling settings for managing a global table replica's read capacity units.",
        }),
      ]),
    ),
    ReplicaGlobalSecondaryIndexSettingsUpdate: Type.Optional(
      Type.Intersect([
        ReplicaGlobalSecondaryIndexSettingsUpdateListSchema,
        Type.Any({
          description:
            'Represents the settings of a global secondary index for a global table that will be modified.',
        }),
      ]),
    ),
    ReplicaTableClass: Type.Optional(
      Type.Intersect([
        TableClassSchema,
        Type.Any({
          description:
            "Replica-specific table class. If not specified, uses the source table's table class.",
        }),
      ]),
    ),
  },
  {
    ref: 'ReplicaSettingsUpdate',
    description: 'Represents the settings for a global table in a Region that will be modified.',
  },
)

export type ReplicaSettingsUpdate = Static<typeof ReplicaSettingsUpdateSchema>

export const ReplicaSettingsUpdateListSchema = Type.Array(ReplicaSettingsUpdateSchema, {
  ref: 'ReplicaSettingsUpdateList',
  minItems: 1,
  maxItems: 50,
})

export type ReplicaSettingsUpdateList = Static<typeof ReplicaSettingsUpdateListSchema>

export const UpdateGlobalTableSettingsInputSchema = Type.Object(
  {
    GlobalTableName: Type.Intersect([
      TableNameSchema,
      Type.Any({ description: 'The name of the global table' }),
    ]),
    GlobalTableBillingMode: Type.Optional(
      Type.Intersect([
        BillingModeSchema,
        Type.Any({
          description:
            '<p>The billing mode of the global table. If <code>GlobalTableBillingMode</code> is not specified, the global table defaults to <code>PROVISIONED</code> capacity billing mode.</p> <ul> <li> <p> <code>PROVISIONED</code> - We recommend using <code>PROVISIONED</code> for predictable workloads. <code>PROVISIONED</code> sets the billing mode to <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.ReadWriteCapacityMode.html#HowItWorks.ProvisionedThroughput.Manual">Provisioned Mode</a>.</p> </li> <li> <p> <code>PAY_PER_REQUEST</code> - We recommend using <code>PAY_PER_REQUEST</code> for unpredictable workloads. <code>PAY_PER_REQUEST</code> sets the billing mode to <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.ReadWriteCapacityMode.html#HowItWorks.OnDemand">On-Demand Mode</a>. </p> </li> </ul>',
        }),
      ]),
    ),
    GlobalTableProvisionedWriteCapacityUnits: Type.Optional(
      Type.Intersect([
        PositiveLongObjectSchema,
        Type.Any({
          description:
            'The maximum number of writes consumed per second before DynamoDB returns a <code>ThrottlingException.</code> ',
        }),
      ]),
    ),
    GlobalTableProvisionedWriteCapacityAutoScalingSettingsUpdate: Type.Optional(
      Type.Intersect([
        AutoScalingSettingsUpdateSchema,
        Type.Any({
          description:
            'Auto scaling settings for managing provisioned write capacity for the global table.',
        }),
      ]),
    ),
    GlobalTableGlobalSecondaryIndexSettingsUpdate: Type.Optional(
      Type.Intersect([
        GlobalTableGlobalSecondaryIndexSettingsUpdateListSchema,
        Type.Any({
          description:
            'Represents the settings of a global secondary index for a global table that will be modified.',
        }),
      ]),
    ),
    ReplicaSettingsUpdate: Type.Optional(
      Type.Intersect([
        ReplicaSettingsUpdateListSchema,
        Type.Any({
          description:
            'Represents the settings for a global table in a Region that will be modified.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateGlobalTableSettingsInput' },
)

export type UpdateGlobalTableSettingsInput = Static<typeof UpdateGlobalTableSettingsInputSchema>

export const IndexNotFoundExceptionSchema = Type.Any({ ref: 'IndexNotFoundException' })

export type IndexNotFoundException = Static<typeof IndexNotFoundExceptionSchema>

export const UpdateItemOutputSchema = Type.Object(
  {
    Attributes: Type.Optional(
      Type.Intersect([
        AttributeMapSchema,
        Type.Any({
          description:
            '<p>A map of attribute values as they appear before or after the <code>UpdateItem</code> operation, as determined by the <code>ReturnValues</code> parameter.</p> <p>The <code>Attributes</code> map is only present if the update was successful and <code>ReturnValues</code> was specified as something other than <code>NONE</code> in the request. Each element represents one attribute.</p>',
        }),
      ]),
    ),
    ConsumedCapacity: Type.Optional(
      Type.Intersect([
        ConsumedCapacitySchema,
        Type.Any({
          description:
            'The capacity units consumed by the <code>UpdateItem</code> operation. The data returned includes the total provisioned throughput consumed, along with statistics for the table and any indexes involved in the operation. <code>ConsumedCapacity</code> is only returned if the <code>ReturnConsumedCapacity</code> parameter was specified. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/ProvisionedThroughput.html#ItemSizeCalculations.Reads">Provisioned Throughput</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
        }),
      ]),
    ),
    ItemCollectionMetrics: Type.Optional(
      Type.Intersect([
        ItemCollectionMetricsSchema,
        Type.Any({
          description:
            '<p>Information about item collections, if any, that were affected by the <code>UpdateItem</code> operation. <code>ItemCollectionMetrics</code> is only returned if the <code>ReturnItemCollectionMetrics</code> parameter was specified. If the table does not have any local secondary indexes, this information is not returned in the response.</p> <p>Each <code>ItemCollectionMetrics</code> element consists of:</p> <ul> <li> <p> <code>ItemCollectionKey</code> - The partition key value of the item collection. This is the same as the partition key value of the item itself.</p> </li> <li> <p> <code>SizeEstimateRangeGB</code> - An estimate of item collection size, in gigabytes. This value is a two-element array containing a lower bound and an upper bound for the estimate. The estimate includes the size of all the items in the table, plus the size of all attributes projected into all of the local secondary indexes on that table. Use this estimate to measure whether a local secondary index is approaching its size limit.</p> <p>The estimate is subject to change over time; therefore, do not rely on the precision or accuracy of the estimate.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'UpdateItemOutput',
    description: 'Represents the output of an <code>UpdateItem</code> operation.',
    examples: [
      {
        Attributes: {
          AlbumTitle: { S: 'Louder Than Ever' },
          Artist: { S: 'Acme Band' },
          SongTitle: { S: 'Happy Day' },
          Year: { N: '2015' },
        },
      },
    ],
  },
)

export type UpdateItemOutput = Static<typeof UpdateItemOutputSchema>

export const AttributeActionSchema = Type.Union(
  [Type.Literal('ADD'), Type.Literal('PUT'), Type.Literal('DELETE')],
  { ref: 'AttributeAction' },
)

export type AttributeAction = Static<typeof AttributeActionSchema>

export const AttributeValueUpdateSchema = Type.Object(
  {
    Value: Type.Optional(
      Type.Intersect([
        AttributeValueSchema,
        Type.Any({
          description:
            '<p>Represents the data for an attribute.</p> <p>Each attribute value is described as a name-value pair. The name is the data type, and the value is the data itself.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.NamingRulesDataTypes.html#HowItWorks.DataTypes">Data Types</a> in the <i>Amazon DynamoDB Developer Guide</i>. </p>',
        }),
      ]),
    ),
    Action: Type.Optional(
      Type.Intersect([
        AttributeActionSchema,
        Type.Any({
          description:
            "<p>Specifies how to perform the update. Valid values are <code>PUT</code> (default), <code>DELETE</code>, and <code>ADD</code>. The behavior depends on whether the specified primary key already exists in the table.</p> <p> <b>If an item with the specified <i>Key</i> is found in the table:</b> </p> <ul> <li> <p> <code>PUT</code> - Adds the specified attribute to the item. If the attribute already exists, it is replaced by the new value. </p> </li> <li> <p> <code>DELETE</code> - If no value is specified, the attribute and its value are removed from the item. The data type of the specified value must match the existing value's data type.</p> <p>If a <i>set</i> of values is specified, then those values are subtracted from the old set. For example, if the attribute value was the set <code>[a,b,c]</code> and the <code>DELETE</code> action specified <code>[a,c]</code>, then the final attribute value would be <code>[b]</code>. Specifying an empty set is an error.</p> </li> <li> <p> <code>ADD</code> - If the attribute does not already exist, then the attribute and its values are added to the item. If the attribute does exist, then the behavior of <code>ADD</code> depends on the data type of the attribute:</p> <ul> <li> <p>If the existing attribute is a number, and if <code>Value</code> is also a number, then the <code>Value</code> is mathematically added to the existing attribute. If <code>Value</code> is a negative number, then it is subtracted from the existing attribute.</p> <note> <p> If you use <code>ADD</code> to increment or decrement a number value for an item that doesn't exist before the update, DynamoDB uses 0 as the initial value.</p> <p>In addition, if you use <code>ADD</code> to update an existing item, and intend to increment or decrement an attribute value which does not yet exist, DynamoDB uses <code>0</code> as the initial value. For example, suppose that the item you want to update does not yet have an attribute named <i>itemcount</i>, but you decide to <code>ADD</code> the number <code>3</code> to this attribute anyway, even though it currently does not exist. DynamoDB will create the <i>itemcount</i> attribute, set its initial value to <code>0</code>, and finally add <code>3</code> to it. The result will be a new <i>itemcount</i> attribute in the item, with a value of <code>3</code>.</p> </note> </li> <li> <p>If the existing data type is a set, and if the <code>Value</code> is also a set, then the <code>Value</code> is added to the existing set. (This is a <i>set</i> operation, not mathematical addition.) For example, if the attribute value was the set <code>[1,2]</code>, and the <code>ADD</code> action specified <code>[3]</code>, then the final attribute value would be <code>[1,2,3]</code>. An error occurs if an Add action is specified for a set attribute and the attribute type specified does not match the existing set type. </p> <p>Both sets must have the same primitive data type. For example, if the existing data type is a set of strings, the <code>Value</code> must also be a set of strings. The same holds true for number sets and binary sets.</p> </li> </ul> <p>This action is only valid for an existing attribute whose data type is number or is a set. Do not use <code>ADD</code> for any other data types.</p> </li> </ul> <p> <b>If no item with the specified <i>Key</i> is found:</b> </p> <ul> <li> <p> <code>PUT</code> - DynamoDB creates a new item with the specified primary key, and then adds the attribute. </p> </li> <li> <p> <code>DELETE</code> - Nothing happens; there is no attribute to delete.</p> </li> <li> <p> <code>ADD</code> - DynamoDB creates a new item with the supplied primary key and number (or set) for the attribute value. The only data types allowed are number, number set, string set or binary set.</p> </li> </ul>",
        }),
      ]),
    ),
  },
  {
    ref: 'AttributeValueUpdate',
    description:
      '<p>For the <code>UpdateItem</code> operation, represents the attributes to be modified, the action to perform on each, and the new value for each.</p> <note> <p>You cannot use <code>UpdateItem</code> to update any primary key attributes. Instead, you will need to delete the item, and then use <code>PutItem</code> to create a new item with new attributes.</p> </note> <p>Attribute values cannot be null; string and binary type attributes must have lengths greater than zero; and set type attributes must not be empty. Requests with empty values will be rejected with a <code>ValidationException</code> exception.</p>',
  },
)

export type AttributeValueUpdate = Static<typeof AttributeValueUpdateSchema>

export const AttributeUpdatesSchema = Type.Record(Type.String(), AttributeValueUpdateSchema, {
  ref: 'AttributeUpdates',
})

export type AttributeUpdates = Static<typeof AttributeUpdatesSchema>

export const UpdateItemInputSchema = Type.Object(
  {
    TableName: Type.Intersect([
      TableNameSchema,
      Type.Any({ description: 'The name of the table containing the item to update.' }),
    ]),
    Key: Type.Intersect([
      KeySchema,
      Type.Any({
        description:
          '<p>The primary key of the item to be updated. Each element consists of an attribute name and a value for that attribute.</p> <p>For the primary key, you must provide all of the attributes. For example, with a simple primary key, you only need to provide a value for the partition key. For a composite primary key, you must provide values for both the partition key and the sort key.</p>',
      }),
    ]),
    AttributeUpdates: Type.Optional(
      Type.Intersect([
        AttributeUpdatesSchema,
        Type.Any({
          description:
            'This is a legacy parameter. Use <code>UpdateExpression</code> instead. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/LegacyConditionalParameters.AttributeUpdates.html">AttributeUpdates</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
        }),
      ]),
    ),
    Expected: Type.Optional(
      Type.Intersect([
        ExpectedAttributeMapSchema,
        Type.Any({
          description:
            'This is a legacy parameter. Use <code>ConditionExpression</code> instead. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/LegacyConditionalParameters.Expected.html">Expected</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
        }),
      ]),
    ),
    ConditionalOperator: Type.Optional(
      Type.Intersect([
        ConditionalOperatorSchema,
        Type.Any({
          description:
            'This is a legacy parameter. Use <code>ConditionExpression</code> instead. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/LegacyConditionalParameters.ConditionalOperator.html">ConditionalOperator</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
        }),
      ]),
    ),
    ReturnValues: Type.Optional(
      Type.Intersect([
        ReturnValueSchema,
        Type.Any({
          description:
            '<p>Use <code>ReturnValues</code> if you want to get the item attributes as they appear before or after they are successfully updated. For <code>UpdateItem</code>, the valid values are:</p> <ul> <li> <p> <code>NONE</code> - If <code>ReturnValues</code> is not specified, or if its value is <code>NONE</code>, then nothing is returned. (This setting is the default for <code>ReturnValues</code>.)</p> </li> <li> <p> <code>ALL_OLD</code> - Returns all of the attributes of the item, as they appeared before the UpdateItem operation.</p> </li> <li> <p> <code>UPDATED_OLD</code> - Returns only the updated attributes, as they appeared before the UpdateItem operation.</p> </li> <li> <p> <code>ALL_NEW</code> - Returns all of the attributes of the item, as they appear after the UpdateItem operation.</p> </li> <li> <p> <code>UPDATED_NEW</code> - Returns only the updated attributes, as they appear after the UpdateItem operation.</p> </li> </ul> <p>There is no additional cost associated with requesting a return value aside from the small network and processing overhead of receiving a larger response. No read capacity units are consumed.</p> <p>The values returned are strongly consistent.</p>',
        }),
      ]),
    ),
    ReturnConsumedCapacity: Type.Optional(ReturnConsumedCapacitySchema),
    ReturnItemCollectionMetrics: Type.Optional(
      Type.Intersect([
        ReturnItemCollectionMetricsSchema,
        Type.Any({
          description:
            'Determines whether item collection metrics are returned. If set to <code>SIZE</code>, the response includes statistics about item collections, if any, that were modified during the operation are returned in the response. If set to <code>NONE</code> (the default), no statistics are returned.',
        }),
      ]),
    ),
    UpdateExpression: Type.Optional(
      Type.Intersect([
        UpdateExpressionSchema,
        Type.Any({
          description:
            "<p>An expression that defines one or more attributes to be updated, the action to be performed on them, and new values for them.</p> <p>The following action values are available for <code>UpdateExpression</code>.</p> <ul> <li> <p> <code>SET</code> - Adds one or more attributes and values to an item. If any of these attributes already exist, they are replaced by the new values. You can also use <code>SET</code> to add or subtract from an attribute that is of type Number. For example: <code>SET myNum = myNum + :val</code> </p> <p> <code>SET</code> supports the following functions:</p> <ul> <li> <p> <code>if_not_exists (path, operand)</code> - if the item does not contain an attribute at the specified path, then <code>if_not_exists</code> evaluates to operand; otherwise, it evaluates to path. You can use this function to avoid overwriting an attribute that may already be present in the item.</p> </li> <li> <p> <code>list_append (operand, operand)</code> - evaluates to a list with a new element added to it. You can append the new element to the start or the end of the list by reversing the order of the operands.</p> </li> </ul> <p>These function names are case-sensitive.</p> </li> <li> <p> <code>REMOVE</code> - Removes one or more attributes from an item.</p> </li> <li> <p> <code>ADD</code> - Adds the specified value to the item, if the attribute does not already exist. If the attribute does exist, then the behavior of <code>ADD</code> depends on the data type of the attribute:</p> <ul> <li> <p>If the existing attribute is a number, and if <code>Value</code> is also a number, then <code>Value</code> is mathematically added to the existing attribute. If <code>Value</code> is a negative number, then it is subtracted from the existing attribute.</p> <note> <p>If you use <code>ADD</code> to increment or decrement a number value for an item that doesn't exist before the update, DynamoDB uses <code>0</code> as the initial value.</p> <p>Similarly, if you use <code>ADD</code> for an existing item to increment or decrement an attribute value that doesn't exist before the update, DynamoDB uses <code>0</code> as the initial value. For example, suppose that the item you want to update doesn't have an attribute named <code>itemcount</code>, but you decide to <code>ADD</code> the number <code>3</code> to this attribute anyway. DynamoDB will create the <code>itemcount</code> attribute, set its initial value to <code>0</code>, and finally add <code>3</code> to it. The result will be a new <code>itemcount</code> attribute in the item, with a value of <code>3</code>.</p> </note> </li> <li> <p>If the existing data type is a set and if <code>Value</code> is also a set, then <code>Value</code> is added to the existing set. For example, if the attribute value is the set <code>[1,2]</code>, and the <code>ADD</code> action specified <code>[3]</code>, then the final attribute value is <code>[1,2,3]</code>. An error occurs if an <code>ADD</code> action is specified for a set attribute and the attribute type specified does not match the existing set type. </p> <p>Both sets must have the same primitive data type. For example, if the existing data type is a set of strings, the <code>Value</code> must also be a set of strings.</p> </li> </ul> <important> <p>The <code>ADD</code> action only supports Number and set data types. In addition, <code>ADD</code> can only be used on top-level attributes, not nested attributes.</p> </important> </li> <li> <p> <code>DELETE</code> - Deletes an element from a set.</p> <p>If a set of values is specified, then those values are subtracted from the old set. For example, if the attribute value was the set <code>[a,b,c]</code> and the <code>DELETE</code> action specifies <code>[a,c]</code>, then the final attribute value is <code>[b]</code>. Specifying an empty set is an error.</p> <important> <p>The <code>DELETE</code> action only supports set data types. In addition, <code>DELETE</code> can only be used on top-level attributes, not nested attributes.</p> </important> </li> </ul> <p>You can have many actions in a single expression, such as the following: <code>SET a=:value1, b=:value2 DELETE :value3, :value4, :value5</code> </p> <p>For more information on update expressions, see <a href=\"https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.Modifying.html\">Modifying Items and Attributes</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>",
        }),
      ]),
    ),
    ConditionExpression: Type.Optional(
      Type.Intersect([
        ConditionExpressionSchema,
        Type.Any({
          description:
            '<p>A condition that must be satisfied in order for a conditional update to succeed.</p> <p>An expression can contain any of the following:</p> <ul> <li> <p>Functions: <code>attribute_exists | attribute_not_exists | attribute_type | contains | begins_with | size</code> </p> <p>These function names are case-sensitive.</p> </li> <li> <p>Comparison operators: <code>= | &lt;&gt; | &lt; | &gt; | &lt;= | &gt;= | BETWEEN | IN </code> </p> </li> <li> <p> Logical operators: <code>AND | OR | NOT</code> </p> </li> </ul> <p>For more information about condition expressions, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.SpecifyingConditions.html">Specifying Conditions</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
        }),
      ]),
    ),
    ExpressionAttributeNames: Type.Optional(
      Type.Intersect([
        ExpressionAttributeNameMapSchema,
        Type.Any({
          description:
            '<p>One or more substitution tokens for attribute names in an expression. The following are some use cases for using <code>ExpressionAttributeNames</code>:</p> <ul> <li> <p>To access an attribute whose name conflicts with a DynamoDB reserved word.</p> </li> <li> <p>To create a placeholder for repeating occurrences of an attribute name in an expression.</p> </li> <li> <p>To prevent special characters in an attribute name from being misinterpreted in an expression.</p> </li> </ul> <p>Use the <b>#</b> character in an expression to dereference an attribute name. For example, consider the following attribute name:</p> <ul> <li> <p> <code>Percentile</code> </p> </li> </ul> <p>The name of this attribute conflicts with a reserved word, so it cannot be used directly in an expression. (For the complete list of reserved words, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/ReservedWords.html">Reserved Words</a> in the <i>Amazon DynamoDB Developer Guide</i>.) To work around this, you could specify the following for <code>ExpressionAttributeNames</code>:</p> <ul> <li> <p> <code>{"#P":"Percentile"}</code> </p> </li> </ul> <p>You could then use this substitution in an expression, as in this example:</p> <ul> <li> <p> <code>#P = :val</code> </p> </li> </ul> <note> <p>Tokens that begin with the <b>:</b> character are <i>expression attribute values</i>, which are placeholders for the actual value at runtime.</p> </note> <p>For more information about expression attribute names, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.AccessingItemAttributes.html">Specifying Item Attributes</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
        }),
      ]),
    ),
    ExpressionAttributeValues: Type.Optional(
      Type.Intersect([
        ExpressionAttributeValueMapSchema,
        Type.Any({
          description:
            '<p>One or more values that can be substituted in an expression.</p> <p>Use the <b>:</b> (colon) character in an expression to dereference an attribute value. For example, suppose that you wanted to check whether the value of the <code>ProductStatus</code> attribute was one of the following: </p> <p> <code>Available | Backordered | Discontinued</code> </p> <p>You would first need to specify <code>ExpressionAttributeValues</code> as follows:</p> <p> <code>{ ":avail":{"S":"Available"}, ":back":{"S":"Backordered"}, ":disc":{"S":"Discontinued"} }</code> </p> <p>You could then use these values in an expression, such as this:</p> <p> <code>ProductStatus IN (:avail, :back, :disc)</code> </p> <p>For more information on expression attribute values, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.SpecifyingConditions.html">Condition Expressions</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
        }),
      ]),
    ),
    ReturnValuesOnConditionCheckFailure: Type.Optional(
      Type.Intersect([
        ReturnValuesOnConditionCheckFailureSchema,
        Type.Any({
          description:
            '<p>An optional parameter that returns the item attributes for an <code>UpdateItem</code> operation that failed a condition check.</p> <p>There is no additional cost associated with requesting a return value aside from the small network and processing overhead of receiving a larger response. No read capacity units are consumed.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'UpdateItemInput',
    description: 'Represents the input of an <code>UpdateItem</code> operation.',
  },
)

export type UpdateItemInput = Static<typeof UpdateItemInputSchema>

export const UpdateTableOutputSchema = Type.Object(
  {
    TableDescription: Type.Optional(
      Type.Intersect([
        TableDescriptionSchema,
        Type.Any({ description: 'Represents the properties of the table.' }),
      ]),
    ),
  },
  {
    ref: 'UpdateTableOutput',
    description: 'Represents the output of an <code>UpdateTable</code> operation.',
    examples: [
      {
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
    ],
  },
)

export type UpdateTableOutput = Static<typeof UpdateTableOutputSchema>

export const UpdateGlobalSecondaryIndexActionSchema = Type.Object(
  {
    IndexName: Type.Intersect([
      IndexNameSchema,
      Type.Any({ description: 'The name of the global secondary index to be updated.' }),
    ]),
    ProvisionedThroughput: Type.Intersect([
      ProvisionedThroughputSchema,
      Type.Any({
        description:
          '<p>Represents the provisioned throughput settings for the specified global secondary index.</p> <p>For current minimum and maximum provisioned throughput values, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Limits.html">Service, Account, and Table Quotas</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
      }),
    ]),
  },
  {
    ref: 'UpdateGlobalSecondaryIndexAction',
    description:
      'Represents the new provisioned throughput settings to be applied to a global secondary index.',
  },
)

export type UpdateGlobalSecondaryIndexAction = Static<typeof UpdateGlobalSecondaryIndexActionSchema>

export const CreateGlobalSecondaryIndexActionSchema = Type.Object(
  {
    IndexName: Type.Intersect([
      IndexNameSchema,
      Type.Any({ description: 'The name of the global secondary index to be created.' }),
    ]),
    KeySchema: Type.Intersect([
      KeySchemaSchema,
      Type.Any({ description: 'The key schema for the global secondary index.' }),
    ]),
    Projection: Type.Intersect([
      ProjectionSchema,
      Type.Any({
        description:
          'Represents attributes that are copied (projected) from the table into an index. These are in addition to the primary key attributes and index key attributes, which are automatically projected.',
      }),
    ]),
    ProvisionedThroughput: Type.Optional(
      Type.Intersect([
        ProvisionedThroughputSchema,
        Type.Any({
          description:
            '<p>Represents the provisioned throughput settings for the specified global secondary index.</p> <p>For current minimum and maximum provisioned throughput values, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Limits.html">Service, Account, and Table Quotas</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'CreateGlobalSecondaryIndexAction',
    description: 'Represents a new global secondary index to be added to an existing table.',
  },
)

export type CreateGlobalSecondaryIndexAction = Static<typeof CreateGlobalSecondaryIndexActionSchema>

export const DeleteGlobalSecondaryIndexActionSchema = Type.Object(
  {
    IndexName: Type.Intersect([
      IndexNameSchema,
      Type.Any({ description: 'The name of the global secondary index to be deleted.' }),
    ]),
  },
  {
    ref: 'DeleteGlobalSecondaryIndexAction',
    description: 'Represents a global secondary index to be deleted from an existing table.',
  },
)

export type DeleteGlobalSecondaryIndexAction = Static<typeof DeleteGlobalSecondaryIndexActionSchema>

export const GlobalSecondaryIndexUpdateSchema = Type.Object(
  {
    Update: Type.Optional(
      Type.Intersect([
        UpdateGlobalSecondaryIndexActionSchema,
        Type.Any({
          description:
            'The name of an existing global secondary index, along with new provisioned throughput settings to be applied to that index.',
        }),
      ]),
    ),
    Create: Type.Optional(
      Type.Intersect([
        CreateGlobalSecondaryIndexActionSchema,
        Type.Any({
          description:
            '<p>The parameters required for creating a global secondary index on an existing table:</p> <ul> <li> <p> <code>IndexName </code> </p> </li> <li> <p> <code>KeySchema </code> </p> </li> <li> <p> <code>AttributeDefinitions </code> </p> </li> <li> <p> <code>Projection </code> </p> </li> <li> <p> <code>ProvisionedThroughput </code> </p> </li> </ul>',
        }),
      ]),
    ),
    Delete: Type.Optional(
      Type.Intersect([
        DeleteGlobalSecondaryIndexActionSchema,
        Type.Any({ description: 'The name of an existing global secondary index to be removed.' }),
      ]),
    ),
  },
  {
    ref: 'GlobalSecondaryIndexUpdate',
    description:
      '<p>Represents one of the following:</p> <ul> <li> <p>A new global secondary index to be added to an existing table.</p> </li> <li> <p>New provisioned throughput parameters for an existing global secondary index.</p> </li> <li> <p>An existing global secondary index to be removed from an existing table.</p> </li> </ul>',
  },
)

export type GlobalSecondaryIndexUpdate = Static<typeof GlobalSecondaryIndexUpdateSchema>

export const GlobalSecondaryIndexUpdateListSchema = Type.Array(GlobalSecondaryIndexUpdateSchema, {
  ref: 'GlobalSecondaryIndexUpdateList',
})

export type GlobalSecondaryIndexUpdateList = Static<typeof GlobalSecondaryIndexUpdateListSchema>

export const ReplicaGlobalSecondaryIndexSchema = Type.Object(
  {
    IndexName: Type.Intersect([
      IndexNameSchema,
      Type.Any({ description: 'The name of the global secondary index.' }),
    ]),
    ProvisionedThroughputOverride: Type.Optional(
      Type.Intersect([
        ProvisionedThroughputOverrideSchema,
        Type.Any({
          description:
            "Replica table GSI-specific provisioned throughput. If not specified, uses the source table GSI's read capacity settings.",
        }),
      ]),
    ),
  },
  {
    ref: 'ReplicaGlobalSecondaryIndex',
    description: 'Represents the properties of a replica global secondary index.',
  },
)

export type ReplicaGlobalSecondaryIndex = Static<typeof ReplicaGlobalSecondaryIndexSchema>

export const ReplicaGlobalSecondaryIndexListSchema = Type.Array(ReplicaGlobalSecondaryIndexSchema, {
  ref: 'ReplicaGlobalSecondaryIndexList',
  minItems: 1,
})

export type ReplicaGlobalSecondaryIndexList = Static<typeof ReplicaGlobalSecondaryIndexListSchema>

export const CreateReplicationGroupMemberActionSchema = Type.Object(
  {
    RegionName: Type.Intersect([
      RegionNameSchema,
      Type.Any({ description: 'The Region where the new replica will be created.' }),
    ]),
    KMSMasterKeyId: Type.Optional(
      Type.Intersect([
        KMSMasterKeyIdSchema,
        Type.Any({
          description:
            'The KMS key that should be used for KMS encryption in the new replica. To specify a key, use its key ID, Amazon Resource Name (ARN), alias name, or alias ARN. Note that you should only provide this parameter if the key is different from the default DynamoDB KMS key <code>alias/aws/dynamodb</code>.',
        }),
      ]),
    ),
    ProvisionedThroughputOverride: Type.Optional(
      Type.Intersect([
        ProvisionedThroughputOverrideSchema,
        Type.Any({
          description:
            "Replica-specific provisioned throughput. If not specified, uses the source table's provisioned throughput settings.",
        }),
      ]),
    ),
    GlobalSecondaryIndexes: Type.Optional(
      Type.Intersect([
        ReplicaGlobalSecondaryIndexListSchema,
        Type.Any({ description: 'Replica-specific global secondary index settings.' }),
      ]),
    ),
    TableClassOverride: Type.Optional(
      Type.Intersect([
        TableClassSchema,
        Type.Any({
          description:
            "Replica-specific table class. If not specified, uses the source table's table class.",
        }),
      ]),
    ),
  },
  { ref: 'CreateReplicationGroupMemberAction', description: 'Represents a replica to be created.' },
)

export type CreateReplicationGroupMemberAction = Static<
  typeof CreateReplicationGroupMemberActionSchema
>

export const UpdateReplicationGroupMemberActionSchema = Type.Object(
  {
    RegionName: Type.Intersect([
      RegionNameSchema,
      Type.Any({ description: 'The Region where the replica exists.' }),
    ]),
    KMSMasterKeyId: Type.Optional(
      Type.Intersect([
        KMSMasterKeyIdSchema,
        Type.Any({
          description:
            'The KMS key of the replica that should be used for KMS encryption. To specify a key, use its key ID, Amazon Resource Name (ARN), alias name, or alias ARN. Note that you should only provide this parameter if the key is different from the default DynamoDB KMS key <code>alias/aws/dynamodb</code>.',
        }),
      ]),
    ),
    ProvisionedThroughputOverride: Type.Optional(
      Type.Intersect([
        ProvisionedThroughputOverrideSchema,
        Type.Any({
          description:
            "Replica-specific provisioned throughput. If not specified, uses the source table's provisioned throughput settings.",
        }),
      ]),
    ),
    GlobalSecondaryIndexes: Type.Optional(
      Type.Intersect([
        ReplicaGlobalSecondaryIndexListSchema,
        Type.Any({ description: 'Replica-specific global secondary index settings.' }),
      ]),
    ),
    TableClassOverride: Type.Optional(
      Type.Intersect([
        TableClassSchema,
        Type.Any({
          description:
            "Replica-specific table class. If not specified, uses the source table's table class.",
        }),
      ]),
    ),
  },
  {
    ref: 'UpdateReplicationGroupMemberAction',
    description: 'Represents a replica to be modified.',
  },
)

export type UpdateReplicationGroupMemberAction = Static<
  typeof UpdateReplicationGroupMemberActionSchema
>

export const DeleteReplicationGroupMemberActionSchema = Type.Object(
  {
    RegionName: Type.Intersect([
      RegionNameSchema,
      Type.Any({ description: 'The Region where the replica exists.' }),
    ]),
  },
  { ref: 'DeleteReplicationGroupMemberAction', description: 'Represents a replica to be deleted.' },
)

export type DeleteReplicationGroupMemberAction = Static<
  typeof DeleteReplicationGroupMemberActionSchema
>

export const ReplicationGroupUpdateSchema = Type.Object(
  {
    Create: Type.Optional(
      Type.Intersect([
        CreateReplicationGroupMemberActionSchema,
        Type.Any({ description: 'The parameters required for creating a replica for the table.' }),
      ]),
    ),
    Update: Type.Optional(
      Type.Intersect([
        UpdateReplicationGroupMemberActionSchema,
        Type.Any({ description: 'The parameters required for updating a replica for the table.' }),
      ]),
    ),
    Delete: Type.Optional(
      Type.Intersect([
        DeleteReplicationGroupMemberActionSchema,
        Type.Any({ description: 'The parameters required for deleting a replica for the table.' }),
      ]),
    ),
  },
  {
    ref: 'ReplicationGroupUpdate',
    description:
      '<p>Represents one of the following:</p> <ul> <li> <p>A new replica to be added to an existing regional table or global table. This request invokes the <code>CreateTableReplica</code> action in the destination Region.</p> </li> <li> <p>New parameters for an existing replica. This request invokes the <code>UpdateTable</code> action in the destination Region.</p> </li> <li> <p>An existing replica to be deleted. The request invokes the <code>DeleteTableReplica</code> action in the destination Region, deleting the replica and all if its items in the destination Region.</p> </li> </ul> <note> <p>When you manually remove a table or global table replica, you do not automatically remove any associated scalable targets, scaling policies, or CloudWatch alarms.</p> </note>',
  },
)

export type ReplicationGroupUpdate = Static<typeof ReplicationGroupUpdateSchema>

export const ReplicationGroupUpdateListSchema = Type.Array(ReplicationGroupUpdateSchema, {
  ref: 'ReplicationGroupUpdateList',
  minItems: 1,
})

export type ReplicationGroupUpdateList = Static<typeof ReplicationGroupUpdateListSchema>

export const UpdateTableInputSchema = Type.Object(
  {
    AttributeDefinitions: Type.Optional(
      Type.Intersect([
        AttributeDefinitionsSchema,
        Type.Any({
          description:
            'An array of attributes that describe the key schema for the table and indexes. If you are adding a new global secondary index to the table, <code>AttributeDefinitions</code> must include the key element(s) of the new index.',
        }),
      ]),
    ),
    TableName: Type.Intersect([
      TableNameSchema,
      Type.Any({ description: 'The name of the table to be updated.' }),
    ]),
    BillingMode: Type.Optional(
      Type.Intersect([
        BillingModeSchema,
        Type.Any({
          description:
            '<p>Controls how you are charged for read and write throughput and how you manage capacity. When switching from pay-per-request to provisioned capacity, initial provisioned capacity values must be set. The initial provisioned capacity values are estimated based on the consumed read and write capacity of your table and global secondary indexes over the past 30 minutes.</p> <ul> <li> <p> <code>PROVISIONED</code> - We recommend using <code>PROVISIONED</code> for predictable workloads. <code>PROVISIONED</code> sets the billing mode to <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.ReadWriteCapacityMode.html#HowItWorks.ProvisionedThroughput.Manual">Provisioned Mode</a>.</p> </li> <li> <p> <code>PAY_PER_REQUEST</code> - We recommend using <code>PAY_PER_REQUEST</code> for unpredictable workloads. <code>PAY_PER_REQUEST</code> sets the billing mode to <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.ReadWriteCapacityMode.html#HowItWorks.OnDemand">On-Demand Mode</a>. </p> </li> </ul>',
        }),
      ]),
    ),
    ProvisionedThroughput: Type.Optional(
      Type.Intersect([
        ProvisionedThroughputSchema,
        Type.Any({
          description: 'The new provisioned throughput settings for the specified table or index.',
        }),
      ]),
    ),
    GlobalSecondaryIndexUpdates: Type.Optional(
      Type.Intersect([
        GlobalSecondaryIndexUpdateListSchema,
        Type.Any({
          description:
            '<p>An array of one or more global secondary indexes for the table. For each index in the array, you can request one action:</p> <ul> <li> <p> <code>Create</code> - add a new global secondary index to the table.</p> </li> <li> <p> <code>Update</code> - modify the provisioned throughput settings of an existing global secondary index.</p> </li> <li> <p> <code>Delete</code> - remove a global secondary index from the table.</p> </li> </ul> <p>You can create or delete only one global secondary index per <code>UpdateTable</code> operation.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/GSI.OnlineOps.html">Managing Global Secondary Indexes</a> in the <i>Amazon DynamoDB Developer Guide</i>. </p>',
        }),
      ]),
    ),
    StreamSpecification: Type.Optional(
      Type.Intersect([
        StreamSpecificationSchema,
        Type.Any({
          description:
            "<p>Represents the DynamoDB Streams configuration for the table.</p> <note> <p>You receive a <code>ResourceInUseException</code> if you try to enable a stream on a table that already has a stream, or if you try to disable a stream on a table that doesn't have a stream.</p> </note>",
        }),
      ]),
    ),
    SSESpecification: Type.Optional(
      Type.Intersect([
        SSESpecificationSchema,
        Type.Any({
          description: 'The new server-side encryption settings for the specified table.',
        }),
      ]),
    ),
    ReplicaUpdates: Type.Optional(
      Type.Intersect([
        ReplicationGroupUpdateListSchema,
        Type.Any({
          description:
            '<p>A list of replica update actions (create, delete, or update) for the table.</p> <note> <p>This property only applies to <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/globaltables.V2.html">Version 2019.11.21 (Current)</a> of global tables. </p> </note>',
        }),
      ]),
    ),
    TableClass: Type.Optional(
      Type.Intersect([
        TableClassSchema,
        Type.Any({
          description:
            'The table class of the table to be updated. Valid values are <code>STANDARD</code> and <code>STANDARD_INFREQUENT_ACCESS</code>.',
        }),
      ]),
    ),
    DeletionProtectionEnabled: Type.Optional(
      Type.Intersect([
        DeletionProtectionEnabledSchema,
        Type.Any({
          description:
            'Indicates whether deletion protection is to be enabled (true) or disabled (false) on the table.',
        }),
      ]),
    ),
  },
  {
    ref: 'UpdateTableInput',
    description: 'Represents the input of an <code>UpdateTable</code> operation.',
  },
)

export type UpdateTableInput = Static<typeof UpdateTableInputSchema>

export const UpdateTableReplicaAutoScalingOutputSchema = Type.Object(
  {
    TableAutoScalingDescription: Type.Optional(
      Type.Intersect([
        TableAutoScalingDescriptionSchema,
        Type.Any({
          description:
            'Returns information about the auto scaling settings of a table with replicas.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateTableReplicaAutoScalingOutput' },
)

export type UpdateTableReplicaAutoScalingOutput = Static<
  typeof UpdateTableReplicaAutoScalingOutputSchema
>

export const GlobalSecondaryIndexAutoScalingUpdateSchema = Type.Object(
  {
    IndexName: Type.Optional(
      Type.Intersect([
        IndexNameSchema,
        Type.Any({ description: 'The name of the global secondary index.' }),
      ]),
    ),
    ProvisionedWriteCapacityAutoScalingUpdate: Type.Optional(AutoScalingSettingsUpdateSchema),
  },
  {
    ref: 'GlobalSecondaryIndexAutoScalingUpdate',
    description:
      'Represents the auto scaling settings of a global secondary index for a global table that will be modified.',
  },
)

export type GlobalSecondaryIndexAutoScalingUpdate = Static<
  typeof GlobalSecondaryIndexAutoScalingUpdateSchema
>

export const GlobalSecondaryIndexAutoScalingUpdateListSchema = Type.Array(
  GlobalSecondaryIndexAutoScalingUpdateSchema,
  { ref: 'GlobalSecondaryIndexAutoScalingUpdateList', minItems: 1 },
)

export type GlobalSecondaryIndexAutoScalingUpdateList = Static<
  typeof GlobalSecondaryIndexAutoScalingUpdateListSchema
>

export const ReplicaGlobalSecondaryIndexAutoScalingUpdateSchema = Type.Object(
  {
    IndexName: Type.Optional(
      Type.Intersect([
        IndexNameSchema,
        Type.Any({ description: 'The name of the global secondary index.' }),
      ]),
    ),
    ProvisionedReadCapacityAutoScalingUpdate: Type.Optional(AutoScalingSettingsUpdateSchema),
  },
  {
    ref: 'ReplicaGlobalSecondaryIndexAutoScalingUpdate',
    description:
      'Represents the auto scaling settings of a global secondary index for a replica that will be modified.',
  },
)

export type ReplicaGlobalSecondaryIndexAutoScalingUpdate = Static<
  typeof ReplicaGlobalSecondaryIndexAutoScalingUpdateSchema
>

export const ReplicaGlobalSecondaryIndexAutoScalingUpdateListSchema = Type.Array(
  ReplicaGlobalSecondaryIndexAutoScalingUpdateSchema,
  { ref: 'ReplicaGlobalSecondaryIndexAutoScalingUpdateList' },
)

export type ReplicaGlobalSecondaryIndexAutoScalingUpdateList = Static<
  typeof ReplicaGlobalSecondaryIndexAutoScalingUpdateListSchema
>

export const ReplicaAutoScalingUpdateSchema = Type.Object(
  {
    RegionName: Type.Intersect([
      RegionNameSchema,
      Type.Any({ description: 'The Region where the replica exists.' }),
    ]),
    ReplicaGlobalSecondaryIndexUpdates: Type.Optional(
      Type.Intersect([
        ReplicaGlobalSecondaryIndexAutoScalingUpdateListSchema,
        Type.Any({
          description:
            'Represents the auto scaling settings of global secondary indexes that will be modified.',
        }),
      ]),
    ),
    ReplicaProvisionedReadCapacityAutoScalingUpdate: Type.Optional(AutoScalingSettingsUpdateSchema),
  },
  {
    ref: 'ReplicaAutoScalingUpdate',
    description: 'Represents the auto scaling settings of a replica that will be modified.',
  },
)

export type ReplicaAutoScalingUpdate = Static<typeof ReplicaAutoScalingUpdateSchema>

export const ReplicaAutoScalingUpdateListSchema = Type.Array(ReplicaAutoScalingUpdateSchema, {
  ref: 'ReplicaAutoScalingUpdateList',
  minItems: 1,
})

export type ReplicaAutoScalingUpdateList = Static<typeof ReplicaAutoScalingUpdateListSchema>

export const UpdateTableReplicaAutoScalingInputSchema = Type.Object(
  {
    GlobalSecondaryIndexUpdates: Type.Optional(
      Type.Intersect([
        GlobalSecondaryIndexAutoScalingUpdateListSchema,
        Type.Any({
          description:
            'Represents the auto scaling settings of the global secondary indexes of the replica to be updated.',
        }),
      ]),
    ),
    TableName: Type.Intersect([
      TableNameSchema,
      Type.Any({ description: 'The name of the global table to be updated.' }),
    ]),
    ProvisionedWriteCapacityAutoScalingUpdate: Type.Optional(AutoScalingSettingsUpdateSchema),
    ReplicaUpdates: Type.Optional(
      Type.Intersect([
        ReplicaAutoScalingUpdateListSchema,
        Type.Any({
          description:
            'Represents the auto scaling settings of replicas of the table that will be modified.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateTableReplicaAutoScalingInput' },
)

export type UpdateTableReplicaAutoScalingInput = Static<
  typeof UpdateTableReplicaAutoScalingInputSchema
>

export const TimeToLiveEnabledSchema = Type.Boolean({ ref: 'TimeToLiveEnabled' })

export type TimeToLiveEnabled = Static<typeof TimeToLiveEnabledSchema>

export const TimeToLiveSpecificationSchema = Type.Object(
  {
    Enabled: Type.Intersect([
      TimeToLiveEnabledSchema,
      Type.Any({
        description:
          'Indicates whether TTL is to be enabled (true) or disabled (false) on the table.',
      }),
    ]),
    AttributeName: Type.Intersect([
      TimeToLiveAttributeNameSchema,
      Type.Any({
        description:
          'The name of the TTL attribute used to store the expiration time for items in the table.',
      }),
    ]),
  },
  {
    ref: 'TimeToLiveSpecification',
    description:
      'Represents the settings used to enable or disable Time to Live (TTL) for the specified table.',
  },
)

export type TimeToLiveSpecification = Static<typeof TimeToLiveSpecificationSchema>

export const UpdateTimeToLiveOutputSchema = Type.Object(
  {
    TimeToLiveSpecification: Type.Optional(
      Type.Intersect([
        TimeToLiveSpecificationSchema,
        Type.Any({
          description: 'Represents the output of an <code>UpdateTimeToLive</code> operation.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateTimeToLiveOutput' },
)

export type UpdateTimeToLiveOutput = Static<typeof UpdateTimeToLiveOutputSchema>

export const UpdateTimeToLiveInputSchema = Type.Object(
  {
    TableName: Type.Intersect([
      TableNameSchema,
      Type.Any({ description: 'The name of the table to be configured.' }),
    ]),
    TimeToLiveSpecification: Type.Intersect([
      TimeToLiveSpecificationSchema,
      Type.Any({
        description:
          'Represents the settings used to enable or disable Time to Live for the specified table.',
      }),
    ]),
  },
  {
    ref: 'UpdateTimeToLiveInput',
    description: 'Represents the input of an <code>UpdateTimeToLive</code> operation.',
  },
)

export type UpdateTimeToLiveInput = Static<typeof UpdateTimeToLiveInputSchema>

export const ExpressionAttributeNameVariableSchema = Type.String({
  ref: 'ExpressionAttributeNameVariable',
})

export type ExpressionAttributeNameVariable = Static<typeof ExpressionAttributeNameVariableSchema>

export const ExpressionAttributeValueVariableSchema = Type.String({
  ref: 'ExpressionAttributeValueVariable',
})

export type ExpressionAttributeValueVariable = Static<typeof ExpressionAttributeValueVariableSchema>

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
