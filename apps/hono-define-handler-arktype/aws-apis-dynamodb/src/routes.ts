import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const BatchStatementErrorCodeEnumSchema = type(
  "'ConditionalCheckFailed' | 'ItemCollectionSizeLimitExceeded' | 'RequestLimitExceeded' | 'ValidationError' | 'ProvisionedThroughputExceeded' | 'TransactionConflict' | 'ThrottlingError' | 'InternalServerError' | 'ResourceNotFound' | 'AccessDenied' | 'DuplicateItem'",
)

export type BatchStatementErrorCodeEnum = typeof BatchStatementErrorCodeEnumSchema.infer

export const StringSchema = type('string')

export type String = typeof StringSchema.infer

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

export const BatchStatementErrorSchema = type({
  'Code?': type(BatchStatementErrorCodeEnumSchema).and(
    type('unknown').describe(
      ' The error code associated with the failed PartiQL batch statement. ',
    ),
  ),
  'Message?': type(StringSchema).and(
    type('unknown').describe(' The error message associated with the PartiQL batch response. '),
  ),
  'Item?': type(AttributeMapSchema).and(
    type('unknown').describe(
      'The item which caused the condition check to fail. This will be set if ReturnValuesOnConditionCheckFailure is specified as <code>ALL_OLD</code>.',
    ),
  ),
}).describe(' An error associated with a statement in a PartiQL batch that was run. ')

export type BatchStatementError = typeof BatchStatementErrorSchema.infer

export const TableNameSchema = type('string')
  .and(/[a-zA-Z0-9_.-]+/)
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type TableName = typeof TableNameSchema.infer

export const BatchStatementResponseSchema = type({
  'Error?': type(BatchStatementErrorSchema).and(
    type('unknown').describe(' The error associated with a failed PartiQL batch statement. '),
  ),
  'TableName?': type(TableNameSchema).and(
    type('unknown').describe(' The table name associated with a failed PartiQL batch statement. '),
  ),
  'Item?': type(AttributeMapSchema).and(
    type('unknown').describe(' A DynamoDB item associated with a BatchStatementResponse '),
  ),
}).describe(' A PartiQL batch statement response.. ')

export type BatchStatementResponse = typeof BatchStatementResponseSchema.infer

export const PartiQLBatchResponseSchema = type(BatchStatementResponseSchema).array()

export type PartiQLBatchResponse = typeof PartiQLBatchResponseSchema.infer

export const ConsumedCapacityUnitsSchema = type('number')

export type ConsumedCapacityUnits = typeof ConsumedCapacityUnitsSchema.infer

export const CapacitySchema = type({
  'ReadCapacityUnits?': type(ConsumedCapacityUnitsSchema).and(
    type('unknown').describe(
      'The total number of read capacity units consumed on a table or an index.',
    ),
  ),
  'WriteCapacityUnits?': type(ConsumedCapacityUnitsSchema).and(
    type('unknown').describe(
      'The total number of write capacity units consumed on a table or an index.',
    ),
  ),
  'CapacityUnits?': type(ConsumedCapacityUnitsSchema).and(
    type('unknown').describe('The total number of capacity units consumed on a table or an index.'),
  ),
}).describe(
  'Represents the amount of provisioned throughput capacity consumed on a table or an index.',
)

export type Capacity = typeof CapacitySchema.infer

export const SecondaryIndexesCapacityMapSchema = type({ '[string]': CapacitySchema })

export type SecondaryIndexesCapacityMap = typeof SecondaryIndexesCapacityMapSchema.infer

export const ConsumedCapacitySchema = type({
  'TableName?': type(TableNameSchema).and(
    type('unknown').describe('The name of the table that was affected by the operation.'),
  ),
  'CapacityUnits?': type(ConsumedCapacityUnitsSchema).and(
    type('unknown').describe('The total number of capacity units consumed by the operation.'),
  ),
  'ReadCapacityUnits?': type(ConsumedCapacityUnitsSchema).and(
    type('unknown').describe('The total number of read capacity units consumed by the operation.'),
  ),
  'WriteCapacityUnits?': type(ConsumedCapacityUnitsSchema).and(
    type('unknown').describe('The total number of write capacity units consumed by the operation.'),
  ),
  'Table?': type(CapacitySchema).and(
    type('unknown').describe(
      'The amount of throughput consumed on the table affected by the operation.',
    ),
  ),
  'LocalSecondaryIndexes?': type(SecondaryIndexesCapacityMapSchema).and(
    type('unknown').describe(
      'The amount of throughput consumed on each local index affected by the operation.',
    ),
  ),
  'GlobalSecondaryIndexes?': type(SecondaryIndexesCapacityMapSchema).and(
    type('unknown').describe(
      'The amount of throughput consumed on each global index affected by the operation.',
    ),
  ),
}).describe(
  'The capacity units consumed by an operation. The data returned includes the total provisioned throughput consumed, along with statistics for the table and any indexes involved in the operation. <code>ConsumedCapacity</code> is only returned if the request asked for it. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/ProvisionedThroughputIntro.html">Provisioned Throughput</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
)

export type ConsumedCapacity = typeof ConsumedCapacitySchema.infer

export const ConsumedCapacityMultipleSchema = type(ConsumedCapacitySchema).array()

export type ConsumedCapacityMultiple = typeof ConsumedCapacityMultipleSchema.infer

export const BatchExecuteStatementOutputSchema = type({
  'Responses?': type(PartiQLBatchResponseSchema).and(
    type('unknown').describe(
      'The response to each PartiQL statement in the batch. The values of the list are ordered according to the ordering of the request statements.',
    ),
  ),
  'ConsumedCapacity?': type(ConsumedCapacityMultipleSchema).and(
    type('unknown').describe(
      'The capacity units consumed by the entire operation. The values of the list are ordered according to the ordering of the statements.',
    ),
  ),
})

export type BatchExecuteStatementOutput = typeof BatchExecuteStatementOutputSchema.infer

export const PartiQLStatementSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 8192 || ctx.mustBe('at most 8192 characters'))

export type PartiQLStatement = typeof PartiQLStatementSchema.infer

export const PreparedStatementParametersSchema = type(type(AttributeValueSchema).array()).and(
  type('unknown[] >= 1'),
)

export type PreparedStatementParameters = typeof PreparedStatementParametersSchema.infer

export const ConsistentReadSchema = type('boolean')

export type ConsistentRead = typeof ConsistentReadSchema.infer

export const ReturnValuesOnConditionCheckFailureSchema = type("'ALL_OLD' | 'NONE'")

export type ReturnValuesOnConditionCheckFailure =
  typeof ReturnValuesOnConditionCheckFailureSchema.infer

export const BatchStatementRequestSchema = type({
  Statement: type(PartiQLStatementSchema).and(
    type('unknown').describe(' A valid PartiQL statement. '),
  ),
  'Parameters?': type(PreparedStatementParametersSchema).and(
    type('unknown').describe(
      ' The parameters associated with a PartiQL statement in the batch request. ',
    ),
  ),
  'ConsistentRead?': type(ConsistentReadSchema).and(
    type('unknown').describe(' The read consistency of the PartiQL batch request. '),
  ),
  'ReturnValuesOnConditionCheckFailure?': type(ReturnValuesOnConditionCheckFailureSchema).and(
    type('unknown').describe(
      '<p>An optional parameter that returns the item attributes for a PartiQL batch request operation that failed a condition check.</p> <p>There is no additional cost associated with requesting a return value aside from the small network and processing overhead of receiving a larger response. No read capacity units are consumed.</p>',
    ),
  ),
}).describe(' A PartiQL batch statement request. ')

export type BatchStatementRequest = typeof BatchStatementRequestSchema.infer

export const PartiQLBatchRequestSchema = type(type(BatchStatementRequestSchema).array()).and(
  type('1 <= unknown[] <= 25'),
)

export type PartiQLBatchRequest = typeof PartiQLBatchRequestSchema.infer

export const ReturnConsumedCapacitySchema = type("'INDEXES' | 'TOTAL' | 'NONE'").describe(
  '<p>Determines the level of detail about either provisioned or on-demand throughput consumption that is returned in the response:</p> <ul> <li> <p> <code>INDEXES</code> - The response includes the aggregate <code>ConsumedCapacity</code> for the operation, together with <code>ConsumedCapacity</code> for each table and secondary index that was accessed.</p> <p>Note that some operations, such as <code>GetItem</code> and <code>BatchGetItem</code>, do not access any indexes at all. In these cases, specifying <code>INDEXES</code> will only return <code>ConsumedCapacity</code> information for table(s).</p> </li> <li> <p> <code>TOTAL</code> - The response includes only the aggregate <code>ConsumedCapacity</code> for the operation.</p> </li> <li> <p> <code>NONE</code> - No <code>ConsumedCapacity</code> details are included in the response.</p> </li> </ul>',
)

export type ReturnConsumedCapacity = typeof ReturnConsumedCapacitySchema.infer

export const BatchExecuteStatementInputSchema = type({
  Statements: type(PartiQLBatchRequestSchema).and(
    type('unknown').describe('The list of PartiQL statements representing the batch to run.'),
  ),
  'ReturnConsumedCapacity?': ReturnConsumedCapacitySchema,
})

export type BatchExecuteStatementInput = typeof BatchExecuteStatementInputSchema.infer

export const RequestLimitExceededSchema = type('unknown')

export type RequestLimitExceeded = typeof RequestLimitExceededSchema.infer

export const InternalServerErrorSchema = type('unknown')

export type InternalServerError = typeof InternalServerErrorSchema.infer

export const ItemListSchema = type(AttributeMapSchema).array()

export type ItemList = typeof ItemListSchema.infer

export const BatchGetResponseMapSchema = type({ '[string]': ItemListSchema })

export type BatchGetResponseMap = typeof BatchGetResponseMapSchema.infer

export const KeySchema = type({ '[string]': AttributeValueSchema })

export type Key = typeof KeySchema.infer

export const KeyListSchema = type(type(KeySchema).array()).and(type('1 <= unknown[] <= 100'))

export type KeyList = typeof KeyListSchema.infer

export const AttributeNameSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 65535 || ctx.mustBe('at most 65535 characters'),
)

export type AttributeName = typeof AttributeNameSchema.infer

export const AttributeNameListSchema = type(type(AttributeNameSchema).array()).and(
  type('unknown[] >= 1'),
)

export type AttributeNameList = typeof AttributeNameListSchema.infer

export const ProjectionExpressionSchema = type('string')

export type ProjectionExpression = typeof ProjectionExpressionSchema.infer

export const ExpressionAttributeNameMapSchema = type({ '[string]': AttributeNameSchema })

export type ExpressionAttributeNameMap = typeof ExpressionAttributeNameMapSchema.infer

export const KeysAndAttributesSchema = type({
  Keys: type(KeyListSchema).and(
    type('unknown').describe(
      'The primary key attribute values that define the items and the attributes associated with the items.',
    ),
  ),
  'AttributesToGet?': type(AttributeNameListSchema).and(
    type('unknown').describe(
      'This is a legacy parameter. Use <code>ProjectionExpression</code> instead. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/LegacyConditionalParameters.html">Legacy Conditional Parameters</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
    ),
  ),
  'ConsistentRead?': type(ConsistentReadSchema).and(
    type('unknown').describe(
      'The consistency of a read operation. If set to <code>true</code>, then a strongly consistent read is used; otherwise, an eventually consistent read is used.',
    ),
  ),
  'ProjectionExpression?': type(ProjectionExpressionSchema).and(
    type('unknown').describe(
      '<p>A string that identifies one or more attributes to retrieve from the table. These attributes can include scalars, sets, or elements of a JSON document. The attributes in the <code>ProjectionExpression</code> must be separated by commas.</p> <p>If no attribute names are specified, then all attributes will be returned. If any of the requested attributes are not found, they will not appear in the result.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.AccessingItemAttributes.html">Accessing Item Attributes</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
    ),
  ),
  'ExpressionAttributeNames?': type(ExpressionAttributeNameMapSchema).and(
    type('unknown').describe(
      '<p>One or more substitution tokens for attribute names in an expression. The following are some use cases for using <code>ExpressionAttributeNames</code>:</p> <ul> <li> <p>To access an attribute whose name conflicts with a DynamoDB reserved word.</p> </li> <li> <p>To create a placeholder for repeating occurrences of an attribute name in an expression.</p> </li> <li> <p>To prevent special characters in an attribute name from being misinterpreted in an expression.</p> </li> </ul> <p>Use the <b>#</b> character in an expression to dereference an attribute name. For example, consider the following attribute name:</p> <ul> <li> <p> <code>Percentile</code> </p> </li> </ul> <p>The name of this attribute conflicts with a reserved word, so it cannot be used directly in an expression. (For the complete list of reserved words, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/ReservedWords.html">Reserved Words</a> in the <i>Amazon DynamoDB Developer Guide</i>). To work around this, you could specify the following for <code>ExpressionAttributeNames</code>:</p> <ul> <li> <p> <code>{"#P":"Percentile"}</code> </p> </li> </ul> <p>You could then use this substitution in an expression, as in this example:</p> <ul> <li> <p> <code>#P = :val</code> </p> </li> </ul> <note> <p>Tokens that begin with the <b>:</b> character are <i>expression attribute values</i>, which are placeholders for the actual value at runtime.</p> </note> <p>For more information on expression attribute names, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.AccessingItemAttributes.html">Accessing Item Attributes</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
    ),
  ),
}).describe(
  '<p>Represents a set of primary keys and, for each key, the attributes to retrieve from the table.</p> <p>For each primary key, you must provide <i>all</i> of the key attributes. For example, with a simple primary key, you only need to provide the partition key. For a composite primary key, you must provide <i>both</i> the partition key and the sort key.</p>',
)

export type KeysAndAttributes = typeof KeysAndAttributesSchema.infer

export const BatchGetRequestMapSchema = type({ '[string]': KeysAndAttributesSchema })

export type BatchGetRequestMap = typeof BatchGetRequestMapSchema.infer

export const BatchGetItemOutputSchema = type({
  'Responses?': type(BatchGetResponseMapSchema).and(
    type('unknown').describe(
      'A map of table name to a list of items. Each object in <code>Responses</code> consists of a table name, along with a map of attribute data consisting of the data type and attribute value.',
    ),
  ),
  'UnprocessedKeys?': type(BatchGetRequestMapSchema).and(
    type('unknown').describe(
      '<p>A map of tables and their respective keys that were not processed with the current response. The <code>UnprocessedKeys</code> value is in the same form as <code>RequestItems</code>, so the value can be provided directly to a subsequent <code>BatchGetItem</code> operation. For more information, see <code>RequestItems</code> in the Request Parameters section.</p> <p>Each element consists of:</p> <ul> <li> <p> <code>Keys</code> - An array of primary key attribute values that define specific items in the table.</p> </li> <li> <p> <code>ProjectionExpression</code> - One or more attributes to be retrieved from the table or index. By default, all attributes are returned. If a requested attribute is not found, it does not appear in the result.</p> </li> <li> <p> <code>ConsistentRead</code> - The consistency of a read operation. If set to <code>true</code>, then a strongly consistent read is used; otherwise, an eventually consistent read is used.</p> </li> </ul> <p>If there are no unprocessed keys remaining, the response contains an empty <code>UnprocessedKeys</code> map.</p>',
    ),
  ),
  'ConsumedCapacity?': type(ConsumedCapacityMultipleSchema).and(
    type('unknown').describe(
      '<p>The read capacity units consumed by the entire <code>BatchGetItem</code> operation.</p> <p>Each element consists of:</p> <ul> <li> <p> <code>TableName</code> - The table that consumed the provisioned throughput.</p> </li> <li> <p> <code>CapacityUnits</code> - The total number of capacity units consumed.</p> </li> </ul>',
    ),
  ),
}).describe('Represents the output of a <code>BatchGetItem</code> operation.')

export type BatchGetItemOutput = typeof BatchGetItemOutputSchema.infer

export const BatchGetItemInputSchema = type({
  RequestItems: type(BatchGetRequestMapSchema).and(
    type('unknown').describe(
      '<p>A map of one or more table names and, for each table, a map that describes one or more items to retrieve from that table. Each table name can be used only once per <code>BatchGetItem</code> request.</p> <p>Each element in the map of items to retrieve consists of the following:</p> <ul> <li> <p> <code>ConsistentRead</code> - If <code>true</code>, a strongly consistent read is used; if <code>false</code> (the default), an eventually consistent read is used.</p> </li> <li> <p> <code>ExpressionAttributeNames</code> - One or more substitution tokens for attribute names in the <code>ProjectionExpression</code> parameter. The following are some use cases for using <code>ExpressionAttributeNames</code>:</p> <ul> <li> <p>To access an attribute whose name conflicts with a DynamoDB reserved word.</p> </li> <li> <p>To create a placeholder for repeating occurrences of an attribute name in an expression.</p> </li> <li> <p>To prevent special characters in an attribute name from being misinterpreted in an expression.</p> </li> </ul> <p>Use the <b>#</b> character in an expression to dereference an attribute name. For example, consider the following attribute name:</p> <ul> <li> <p> <code>Percentile</code> </p> </li> </ul> <p>The name of this attribute conflicts with a reserved word, so it cannot be used directly in an expression. (For the complete list of reserved words, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/ReservedWords.html">Reserved Words</a> in the <i>Amazon DynamoDB Developer Guide</i>). To work around this, you could specify the following for <code>ExpressionAttributeNames</code>:</p> <ul> <li> <p> <code>{"#P":"Percentile"}</code> </p> </li> </ul> <p>You could then use this substitution in an expression, as in this example:</p> <ul> <li> <p> <code>#P = :val</code> </p> </li> </ul> <note> <p>Tokens that begin with the <b>:</b> character are <i>expression attribute values</i>, which are placeholders for the actual value at runtime.</p> </note> <p>For more information about expression attribute names, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.AccessingItemAttributes.html">Accessing Item Attributes</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p> </li> <li> <p> <code>Keys</code> - An array of primary key attribute values that define specific items in the table. For each primary key, you must provide <i>all</i> of the key attributes. For example, with a simple primary key, you only need to provide the partition key value. For a composite key, you must provide <i>both</i> the partition key value and the sort key value.</p> </li> <li> <p> <code>ProjectionExpression</code> - A string that identifies one or more attributes to retrieve from the table. These attributes can include scalars, sets, or elements of a JSON document. The attributes in the expression must be separated by commas.</p> <p>If no attribute names are specified, then all attributes are returned. If any of the requested attributes are not found, they do not appear in the result.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.AccessingItemAttributes.html">Accessing Item Attributes</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p> </li> <li> <p> <code>AttributesToGet</code> - This is a legacy parameter. Use <code>ProjectionExpression</code> instead. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/LegacyConditionalParameters.AttributesToGet.html">AttributesToGet</a> in the <i>Amazon DynamoDB Developer Guide</i>. </p> </li> </ul>',
    ),
  ),
  'ReturnConsumedCapacity?': ReturnConsumedCapacitySchema,
}).describe('Represents the input of a <code>BatchGetItem</code> operation.')

export type BatchGetItemInput = typeof BatchGetItemInputSchema.infer

export const ProvisionedThroughputExceededExceptionSchema = type('unknown')

export type ProvisionedThroughputExceededException =
  typeof ProvisionedThroughputExceededExceptionSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const PutItemInputAttributeMapSchema = type({ '[string]': AttributeValueSchema })

export type PutItemInputAttributeMap = typeof PutItemInputAttributeMapSchema.infer

export const PutRequestSchema = type({
  Item: type(PutItemInputAttributeMapSchema).and(
    type('unknown').describe(
      "A map of attribute name to attribute values, representing the primary key of an item to be processed by <code>PutItem</code>. All of the table's primary key attributes must be specified, and their data types must match those of the table's key schema. If any attributes are present in the item that are part of an index key schema for the table, their types must match the index key schema.",
    ),
  ),
}).describe('Represents a request to perform a <code>PutItem</code> operation on an item.')

export type PutRequest = typeof PutRequestSchema.infer

export const DeleteRequestSchema = type({
  Key: type(KeySchema).and(
    type('unknown').describe(
      "A map of attribute name to attribute values, representing the primary key of the item to delete. All of the table's primary key attributes must be specified, and their data types must match those of the table's key schema.",
    ),
  ),
}).describe('Represents a request to perform a <code>DeleteItem</code> operation on an item.')

export type DeleteRequest = typeof DeleteRequestSchema.infer

export const WriteRequestSchema = type({
  'PutRequest?': type(PutRequestSchema).and(
    type('unknown').describe('A request to perform a <code>PutItem</code> operation.'),
  ),
  'DeleteRequest?': type(DeleteRequestSchema).and(
    type('unknown').describe('A request to perform a <code>DeleteItem</code> operation.'),
  ),
}).describe(
  'Represents an operation to perform - either <code>DeleteItem</code> or <code>PutItem</code>. You can only request one of these operations, not both, in a single <code>WriteRequest</code>. If you do need to perform both of these operations, you need to provide two separate <code>WriteRequest</code> objects.',
)

export type WriteRequest = typeof WriteRequestSchema.infer

export const WriteRequestsSchema = type(type(WriteRequestSchema).array()).and(
  type('1 <= unknown[] <= 25'),
)

export type WriteRequests = typeof WriteRequestsSchema.infer

export const BatchWriteItemRequestMapSchema = type({ '[string]': WriteRequestsSchema })

export type BatchWriteItemRequestMap = typeof BatchWriteItemRequestMapSchema.infer

export const ItemCollectionKeyAttributeMapSchema = type({ '[string]': AttributeValueSchema })

export type ItemCollectionKeyAttributeMap = typeof ItemCollectionKeyAttributeMapSchema.infer

export const ItemCollectionSizeEstimateBoundSchema = type('number')

export type ItemCollectionSizeEstimateBound = typeof ItemCollectionSizeEstimateBoundSchema.infer

export const ItemCollectionSizeEstimateRangeSchema = type(
  ItemCollectionSizeEstimateBoundSchema,
).array()

export type ItemCollectionSizeEstimateRange = typeof ItemCollectionSizeEstimateRangeSchema.infer

export const ItemCollectionMetricsSchema = type({
  'ItemCollectionKey?': type(ItemCollectionKeyAttributeMapSchema).and(
    type('unknown').describe(
      'The partition key value of the item collection. This value is the same as the partition key value of the item.',
    ),
  ),
  'SizeEstimateRangeGB?': type(ItemCollectionSizeEstimateRangeSchema).and(
    type('unknown').describe(
      '<p>An estimate of item collection size, in gigabytes. This value is a two-element array containing a lower bound and an upper bound for the estimate. The estimate includes the size of all the items in the table, plus the size of all attributes projected into all of the local secondary indexes on that table. Use this estimate to measure whether a local secondary index is approaching its size limit.</p> <p>The estimate is subject to change over time; therefore, do not rely on the precision or accuracy of the estimate.</p>',
    ),
  ),
}).describe(
  'Information about item collections, if any, that were affected by the operation. <code>ItemCollectionMetrics</code> is only returned if the request asked for it. If the table does not have any local secondary indexes, this information is not returned in the response.',
)

export type ItemCollectionMetrics = typeof ItemCollectionMetricsSchema.infer

export const ItemCollectionMetricsMultipleSchema = type(ItemCollectionMetricsSchema).array()

export type ItemCollectionMetricsMultiple = typeof ItemCollectionMetricsMultipleSchema.infer

export const ItemCollectionMetricsPerTableSchema = type({
  '[string]': ItemCollectionMetricsMultipleSchema,
})

export type ItemCollectionMetricsPerTable = typeof ItemCollectionMetricsPerTableSchema.infer

export const BatchWriteItemOutputSchema = type({
  'UnprocessedItems?': type(BatchWriteItemRequestMapSchema).and(
    type('unknown').describe(
      "<p>A map of tables and requests against those tables that were not processed. The <code>UnprocessedItems</code> value is in the same form as <code>RequestItems</code>, so you can provide this value directly to a subsequent <code>BatchWriteItem</code> operation. For more information, see <code>RequestItems</code> in the Request Parameters section.</p> <p>Each <code>UnprocessedItems</code> entry consists of a table name and, for that table, a list of operations to perform (<code>DeleteRequest</code> or <code>PutRequest</code>).</p> <ul> <li> <p> <code>DeleteRequest</code> - Perform a <code>DeleteItem</code> operation on the specified item. The item to be deleted is identified by a <code>Key</code> subelement:</p> <ul> <li> <p> <code>Key</code> - A map of primary key attribute values that uniquely identify the item. Each entry in this map consists of an attribute name and an attribute value.</p> </li> </ul> </li> <li> <p> <code>PutRequest</code> - Perform a <code>PutItem</code> operation on the specified item. The item to be put is identified by an <code>Item</code> subelement:</p> <ul> <li> <p> <code>Item</code> - A map of attributes and their values. Each entry in this map consists of an attribute name and an attribute value. Attribute values must not be null; string and binary type attributes must have lengths greater than zero; and set type attributes must not be empty. Requests that contain empty values will be rejected with a <code>ValidationException</code> exception.</p> <p>If you specify any attributes that are part of an index key, then the data types for those attributes must match those of the schema in the table's attribute definition.</p> </li> </ul> </li> </ul> <p>If there are no unprocessed items remaining, the response contains an empty <code>UnprocessedItems</code> map.</p>",
    ),
  ),
  'ItemCollectionMetrics?': type(ItemCollectionMetricsPerTableSchema).and(
    type('unknown').describe(
      '<p>A list of tables that were processed by <code>BatchWriteItem</code> and, for each table, information about any item collections that were affected by individual <code>DeleteItem</code> or <code>PutItem</code> operations.</p> <p>Each entry consists of the following subelements:</p> <ul> <li> <p> <code>ItemCollectionKey</code> - The partition key value of the item collection. This is the same as the partition key value of the item.</p> </li> <li> <p> <code>SizeEstimateRangeGB</code> - An estimate of item collection size, expressed in GB. This is a two-element array containing a lower bound and an upper bound for the estimate. The estimate includes the size of all the items in the table, plus the size of all attributes projected into all of the local secondary indexes on the table. Use this estimate to measure whether a local secondary index is approaching its size limit.</p> <p>The estimate is subject to change over time; therefore, do not rely on the precision or accuracy of the estimate.</p> </li> </ul>',
    ),
  ),
  'ConsumedCapacity?': type(ConsumedCapacityMultipleSchema).and(
    type('unknown').describe(
      '<p>The capacity units consumed by the entire <code>BatchWriteItem</code> operation.</p> <p>Each element consists of:</p> <ul> <li> <p> <code>TableName</code> - The table that consumed the provisioned throughput.</p> </li> <li> <p> <code>CapacityUnits</code> - The total number of capacity units consumed.</p> </li> </ul>',
    ),
  ),
}).describe('Represents the output of a <code>BatchWriteItem</code> operation.')

export type BatchWriteItemOutput = typeof BatchWriteItemOutputSchema.infer

export const ReturnItemCollectionMetricsSchema = type("'SIZE' | 'NONE'")

export type ReturnItemCollectionMetrics = typeof ReturnItemCollectionMetricsSchema.infer

export const BatchWriteItemInputSchema = type({
  RequestItems: type(BatchWriteItemRequestMapSchema).and(
    type('unknown').describe(
      "<p>A map of one or more table names and, for each table, a list of operations to be performed (<code>DeleteRequest</code> or <code>PutRequest</code>). Each element in the map consists of the following:</p> <ul> <li> <p> <code>DeleteRequest</code> - Perform a <code>DeleteItem</code> operation on the specified item. The item to be deleted is identified by a <code>Key</code> subelement:</p> <ul> <li> <p> <code>Key</code> - A map of primary key attribute values that uniquely identify the item. Each entry in this map consists of an attribute name and an attribute value. For each primary key, you must provide <i>all</i> of the key attributes. For example, with a simple primary key, you only need to provide a value for the partition key. For a composite primary key, you must provide values for <i>both</i> the partition key and the sort key.</p> </li> </ul> </li> <li> <p> <code>PutRequest</code> - Perform a <code>PutItem</code> operation on the specified item. The item to be put is identified by an <code>Item</code> subelement:</p> <ul> <li> <p> <code>Item</code> - A map of attributes and their values. Each entry in this map consists of an attribute name and an attribute value. Attribute values must not be null; string and binary type attributes must have lengths greater than zero; and set type attributes must not be empty. Requests that contain empty values are rejected with a <code>ValidationException</code> exception.</p> <p>If you specify any attributes that are part of an index key, then the data types for those attributes must match those of the schema in the table's attribute definition.</p> </li> </ul> </li> </ul>",
    ),
  ),
  'ReturnConsumedCapacity?': ReturnConsumedCapacitySchema,
  'ReturnItemCollectionMetrics?': type(ReturnItemCollectionMetricsSchema).and(
    type('unknown').describe(
      'Determines whether item collection metrics are returned. If set to <code>SIZE</code>, the response includes statistics about item collections, if any, that were modified during the operation are returned in the response. If set to <code>NONE</code> (the default), no statistics are returned.',
    ),
  ),
}).describe('Represents the input of a <code>BatchWriteItem</code> operation.')

export type BatchWriteItemInput = typeof BatchWriteItemInputSchema.infer

export const ItemCollectionSizeLimitExceededExceptionSchema = type('unknown')

export type ItemCollectionSizeLimitExceededException =
  typeof ItemCollectionSizeLimitExceededExceptionSchema.infer

export const BackupArnSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 37 || ctx.mustBe('at least 37 characters'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type BackupArn = typeof BackupArnSchema.infer

export const BackupNameSchema = type('string')
  .and(/[a-zA-Z0-9_.-]+/)
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type BackupName = typeof BackupNameSchema.infer

export const BackupSizeBytesSchema = type('number.integer >= 0')

export type BackupSizeBytes = typeof BackupSizeBytesSchema.infer

export const BackupStatusSchema = type("'CREATING' | 'DELETED' | 'AVAILABLE'")

export type BackupStatus = typeof BackupStatusSchema.infer

export const BackupTypeSchema = type("'USER' | 'SYSTEM' | 'AWS_BACKUP'")

export type BackupType = typeof BackupTypeSchema.infer

export const BackupCreationDateTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type BackupCreationDateTime = typeof BackupCreationDateTimeSchema.infer

export const DateSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type Date = typeof DateSchema.infer

export const BackupDetailsSchema = type({
  BackupArn: type(BackupArnSchema).and(type('unknown').describe('ARN associated with the backup.')),
  BackupName: type(BackupNameSchema).and(type('unknown').describe('Name of the requested backup.')),
  'BackupSizeBytes?': type(BackupSizeBytesSchema).and(
    type('unknown').describe(
      'Size of the backup in bytes. DynamoDB updates this value approximately every six hours. Recent changes might not be reflected in this value.',
    ),
  ),
  BackupStatus: type(BackupStatusSchema).and(
    type('unknown').describe(
      'Backup can be in one of the following states: CREATING, ACTIVE, DELETED. ',
    ),
  ),
  BackupType: type(BackupTypeSchema).and(
    type('unknown').describe(
      '<p>BackupType:</p> <ul> <li> <p> <code>USER</code> - You create and manage these using the on-demand backup feature.</p> </li> <li> <p> <code>SYSTEM</code> - If you delete a table with point-in-time recovery enabled, a <code>SYSTEM</code> backup is automatically created and is retained for 35 days (at no additional cost). System backups allow you to restore the deleted table to the state it was in just before the point of deletion. </p> </li> <li> <p> <code>AWS_BACKUP</code> - On-demand backup created by you from Backup service.</p> </li> </ul>',
    ),
  ),
  BackupCreationDateTime: type(BackupCreationDateTimeSchema).and(
    type('unknown').describe(
      'Time at which the backup was created. This is the request time of the backup. ',
    ),
  ),
  'BackupExpiryDateTime?': type(DateSchema).and(
    type('unknown').describe(
      'Time at which the automatic on-demand backup created by DynamoDB will expire. This <code>SYSTEM</code> on-demand backup expires automatically 35 days after its creation.',
    ),
  ),
}).describe('Contains the details of the backup created for the table.')

export type BackupDetails = typeof BackupDetailsSchema.infer

export const CreateBackupOutputSchema = type({
  'BackupDetails?': type(BackupDetailsSchema).and(
    type('unknown').describe('Contains the details of the backup created for the table.'),
  ),
})

export type CreateBackupOutput = typeof CreateBackupOutputSchema.infer

export const CreateBackupInputSchema = type({
  TableName: type(TableNameSchema).and(type('unknown').describe('The name of the table.')),
  BackupName: type(BackupNameSchema).and(
    type('unknown').describe('Specified name for the backup.'),
  ),
})

export type CreateBackupInput = typeof CreateBackupInputSchema.infer

export const TableNotFoundExceptionSchema = type('unknown')

export type TableNotFoundException = typeof TableNotFoundExceptionSchema.infer

export const TableInUseExceptionSchema = type('unknown')

export type TableInUseException = typeof TableInUseExceptionSchema.infer

export const ContinuousBackupsUnavailableExceptionSchema = type('unknown')

export type ContinuousBackupsUnavailableException =
  typeof ContinuousBackupsUnavailableExceptionSchema.infer

export const BackupInUseExceptionSchema = type('unknown')

export type BackupInUseException = typeof BackupInUseExceptionSchema.infer

export const LimitExceededExceptionSchema = type('unknown')

export type LimitExceededException = typeof LimitExceededExceptionSchema.infer

export const RegionNameSchema = type('string')

export type RegionName = typeof RegionNameSchema.infer

export const ReplicaStatusSchema = type(
  "'CREATING' | 'CREATION_FAILED' | 'UPDATING' | 'DELETING' | 'ACTIVE' | 'REGION_DISABLED' | 'INACCESSIBLE_ENCRYPTION_CREDENTIALS'",
)

export type ReplicaStatus = typeof ReplicaStatusSchema.infer

export const ReplicaStatusDescriptionSchema = type('string')

export type ReplicaStatusDescription = typeof ReplicaStatusDescriptionSchema.infer

export const ReplicaStatusPercentProgressSchema = type('string')

export type ReplicaStatusPercentProgress = typeof ReplicaStatusPercentProgressSchema.infer

export const KMSMasterKeyIdSchema = type('string')

export type KMSMasterKeyId = typeof KMSMasterKeyIdSchema.infer

export const PositiveLongObjectSchema = type('number.integer >= 1')

export type PositiveLongObject = typeof PositiveLongObjectSchema.infer

export const ProvisionedThroughputOverrideSchema = type({
  'ReadCapacityUnits?': type(PositiveLongObjectSchema).and(
    type('unknown').describe(
      "Replica-specific read capacity units. If not specified, uses the source table's read capacity settings.",
    ),
  ),
}).describe(
  "Replica-specific provisioned throughput settings. If not specified, uses the source table's provisioned throughput settings.",
)

export type ProvisionedThroughputOverride = typeof ProvisionedThroughputOverrideSchema.infer

export const IndexNameSchema = type('string')
  .and(/[a-zA-Z0-9_.-]+/)
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type IndexName = typeof IndexNameSchema.infer

export const ReplicaGlobalSecondaryIndexDescriptionSchema = type({
  'IndexName?': type(IndexNameSchema).and(
    type('unknown').describe('The name of the global secondary index.'),
  ),
  'ProvisionedThroughputOverride?': type(ProvisionedThroughputOverrideSchema).and(
    type('unknown').describe(
      "If not described, uses the source table GSI's read capacity settings.",
    ),
  ),
}).describe('Represents the properties of a replica global secondary index.')

export type ReplicaGlobalSecondaryIndexDescription =
  typeof ReplicaGlobalSecondaryIndexDescriptionSchema.infer

export const ReplicaGlobalSecondaryIndexDescriptionListSchema = type(
  ReplicaGlobalSecondaryIndexDescriptionSchema,
).array()

export type ReplicaGlobalSecondaryIndexDescriptionList =
  typeof ReplicaGlobalSecondaryIndexDescriptionListSchema.infer

export const TableClassSchema = type("'STANDARD' | 'STANDARD_INFREQUENT_ACCESS'")

export type TableClass = typeof TableClassSchema.infer

export const TableClassSummarySchema = type({
  'TableClass?': type(TableClassSchema).and(
    type('unknown').describe(
      'The table class of the specified table. Valid values are <code>STANDARD</code> and <code>STANDARD_INFREQUENT_ACCESS</code>.',
    ),
  ),
  'LastUpdateDateTime?': type(DateSchema).and(
    type('unknown').describe('The date and time at which the table class was last updated.'),
  ),
}).describe('Contains details of the table class.')

export type TableClassSummary = typeof TableClassSummarySchema.infer

export const ReplicaDescriptionSchema = type({
  'RegionName?': type(RegionNameSchema).and(type('unknown').describe('The name of the Region.')),
  'ReplicaStatus?': type(ReplicaStatusSchema).and(
    type('unknown').describe(
      '<p>The current state of the replica:</p> <ul> <li> <p> <code>CREATING</code> - The replica is being created.</p> </li> <li> <p> <code>UPDATING</code> - The replica is being updated.</p> </li> <li> <p> <code>DELETING</code> - The replica is being deleted.</p> </li> <li> <p> <code>ACTIVE</code> - The replica is ready for use.</p> </li> <li> <p> <code>REGION_DISABLED</code> - The replica is inaccessible because the Amazon Web Services Region has been disabled.</p> <note> <p>If the Amazon Web Services Region remains inaccessible for more than 20 hours, DynamoDB will remove this replica from the replication group. The replica will not be deleted and replication will stop from and to this region.</p> </note> </li> <li> <p> <code>INACCESSIBLE_ENCRYPTION_CREDENTIALS </code> - The KMS key used to encrypt the table is inaccessible.</p> <note> <p>If the KMS key remains inaccessible for more than 20 hours, DynamoDB will remove this replica from the replication group. The replica will not be deleted and replication will stop from and to this region.</p> </note> </li> </ul>',
    ),
  ),
  'ReplicaStatusDescription?': type(ReplicaStatusDescriptionSchema).and(
    type('unknown').describe('Detailed information about the replica status.'),
  ),
  'ReplicaStatusPercentProgress?': type(ReplicaStatusPercentProgressSchema).and(
    type('unknown').describe(
      'Specifies the progress of a Create, Update, or Delete action on the replica as a percentage.',
    ),
  ),
  'KMSMasterKeyId?': type(KMSMasterKeyIdSchema).and(
    type('unknown').describe('The KMS key of the replica that will be used for KMS encryption.'),
  ),
  'ProvisionedThroughputOverride?': type(ProvisionedThroughputOverrideSchema).and(
    type('unknown').describe(
      "Replica-specific provisioned throughput. If not described, uses the source table's provisioned throughput settings.",
    ),
  ),
  'GlobalSecondaryIndexes?': type(ReplicaGlobalSecondaryIndexDescriptionListSchema).and(
    type('unknown').describe('Replica-specific global secondary index settings.'),
  ),
  'ReplicaInaccessibleDateTime?': type(DateSchema).and(
    type('unknown').describe(
      'The time at which the replica was first detected as inaccessible. To determine cause of inaccessibility check the <code>ReplicaStatus</code> property.',
    ),
  ),
  'ReplicaTableClassSummary?': TableClassSummarySchema,
}).describe('Contains the details of the replica.')

export type ReplicaDescription = typeof ReplicaDescriptionSchema.infer

export const ReplicaDescriptionListSchema = type(ReplicaDescriptionSchema).array()

export type ReplicaDescriptionList = typeof ReplicaDescriptionListSchema.infer

export const GlobalTableArnStringSchema = type('string')

export type GlobalTableArnString = typeof GlobalTableArnStringSchema.infer

export const GlobalTableStatusSchema = type("'CREATING' | 'ACTIVE' | 'DELETING' | 'UPDATING'")

export type GlobalTableStatus = typeof GlobalTableStatusSchema.infer

export const GlobalTableDescriptionSchema = type({
  'ReplicationGroup?': type(ReplicaDescriptionListSchema).and(
    type('unknown').describe('The Regions where the global table has replicas.'),
  ),
  'GlobalTableArn?': type(GlobalTableArnStringSchema).and(
    type('unknown').describe('The unique identifier of the global table.'),
  ),
  'CreationDateTime?': type(DateSchema).and(
    type('unknown').describe('The creation time of the global table.'),
  ),
  'GlobalTableStatus?': type(GlobalTableStatusSchema).and(
    type('unknown').describe(
      '<p>The current state of the global table:</p> <ul> <li> <p> <code>CREATING</code> - The global table is being created.</p> </li> <li> <p> <code>UPDATING</code> - The global table is being updated.</p> </li> <li> <p> <code>DELETING</code> - The global table is being deleted.</p> </li> <li> <p> <code>ACTIVE</code> - The global table is ready for use.</p> </li> </ul>',
    ),
  ),
  'GlobalTableName?': type(TableNameSchema).and(type('unknown').describe('The global table name.')),
}).describe('Contains details about the global table.')

export type GlobalTableDescription = typeof GlobalTableDescriptionSchema.infer

export const CreateGlobalTableOutputSchema = type({
  'GlobalTableDescription?': type(GlobalTableDescriptionSchema).and(
    type('unknown').describe('Contains the details of the global table.'),
  ),
})

export type CreateGlobalTableOutput = typeof CreateGlobalTableOutputSchema.infer

export const ReplicaSchema = type({
  'RegionName?': type(RegionNameSchema).and(
    type('unknown').describe('The Region where the replica needs to be created.'),
  ),
}).describe('Represents the properties of a replica.')

export type Replica = typeof ReplicaSchema.infer

export const ReplicaListSchema = type(ReplicaSchema).array()

export type ReplicaList = typeof ReplicaListSchema.infer

export const CreateGlobalTableInputSchema = type({
  GlobalTableName: type(TableNameSchema).and(type('unknown').describe('The global table name.')),
  ReplicationGroup: type(ReplicaListSchema).and(
    type('unknown').describe('The Regions where the global table needs to be created.'),
  ),
})

export type CreateGlobalTableInput = typeof CreateGlobalTableInputSchema.infer

export const GlobalTableAlreadyExistsExceptionSchema = type('unknown')

export type GlobalTableAlreadyExistsException = typeof GlobalTableAlreadyExistsExceptionSchema.infer

export const KeySchemaAttributeNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type KeySchemaAttributeName = typeof KeySchemaAttributeNameSchema.infer

export const ScalarAttributeTypeSchema = type("'S' | 'N' | 'B'")

export type ScalarAttributeType = typeof ScalarAttributeTypeSchema.infer

export const AttributeDefinitionSchema = type({
  AttributeName: type(KeySchemaAttributeNameSchema).and(
    type('unknown').describe('A name for the attribute.'),
  ),
  AttributeType: type(ScalarAttributeTypeSchema).and(
    type('unknown').describe(
      '<p>The data type for the attribute, where:</p> <ul> <li> <p> <code>S</code> - the attribute is of type String</p> </li> <li> <p> <code>N</code> - the attribute is of type Number</p> </li> <li> <p> <code>B</code> - the attribute is of type Binary</p> </li> </ul>',
    ),
  ),
}).describe('Represents an attribute for describing the key schema for the table and indexes.')

export type AttributeDefinition = typeof AttributeDefinitionSchema.infer

export const AttributeDefinitionsSchema = type(AttributeDefinitionSchema).array()

export type AttributeDefinitions = typeof AttributeDefinitionsSchema.infer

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

export const TableStatusSchema = type(
  "'CREATING' | 'UPDATING' | 'DELETING' | 'ACTIVE' | 'INACCESSIBLE_ENCRYPTION_CREDENTIALS' | 'ARCHIVING' | 'ARCHIVED'",
)

export type TableStatus = typeof TableStatusSchema.infer

export const NonNegativeLongObjectSchema = type('number.integer >= 0')

export type NonNegativeLongObject = typeof NonNegativeLongObjectSchema.infer

export const ProvisionedThroughputDescriptionSchema = type({
  'LastIncreaseDateTime?': type(DateSchema).and(
    type('unknown').describe(
      'The date and time of the last provisioned throughput increase for this table.',
    ),
  ),
  'LastDecreaseDateTime?': type(DateSchema).and(
    type('unknown').describe(
      'The date and time of the last provisioned throughput decrease for this table.',
    ),
  ),
  'NumberOfDecreasesToday?': type(PositiveLongObjectSchema).and(
    type('unknown').describe(
      'The number of provisioned throughput decreases for this table during this UTC calendar day. For current maximums on provisioned throughput decreases, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Limits.html">Service, Account, and Table Quotas</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
    ),
  ),
  'ReadCapacityUnits?': type(NonNegativeLongObjectSchema).and(
    type('unknown').describe(
      'The maximum number of strongly consistent reads consumed per second before DynamoDB returns a <code>ThrottlingException</code>. Eventually consistent reads require less effort than strongly consistent reads, so a setting of 50 <code>ReadCapacityUnits</code> per second provides 100 eventually consistent <code>ReadCapacityUnits</code> per second.',
    ),
  ),
  'WriteCapacityUnits?': type(NonNegativeLongObjectSchema).and(
    type('unknown').describe(
      'The maximum number of writes consumed per second before DynamoDB returns a <code>ThrottlingException</code>.',
    ),
  ),
}).describe(
  'Represents the provisioned throughput settings for the table, consisting of read and write capacity units, along with data about increases and decreases.',
)

export type ProvisionedThroughputDescription = typeof ProvisionedThroughputDescriptionSchema.infer

export const LongObjectSchema = type('number.integer')

export type LongObject = typeof LongObjectSchema.infer

export const TableIdSchema = type('string').and(
  /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/,
)

export type TableId = typeof TableIdSchema.infer

export const BillingModeSchema = type("'PROVISIONED' | 'PAY_PER_REQUEST'")

export type BillingMode = typeof BillingModeSchema.infer

export const BillingModeSummarySchema = type({
  'BillingMode?': type(BillingModeSchema).and(
    type('unknown').describe(
      '<p>Controls how you are charged for read and write throughput and how you manage capacity. This setting can be changed later.</p> <ul> <li> <p> <code>PROVISIONED</code> - Sets the read/write capacity mode to <code>PROVISIONED</code>. We recommend using <code>PROVISIONED</code> for predictable workloads.</p> </li> <li> <p> <code>PAY_PER_REQUEST</code> - Sets the read/write capacity mode to <code>PAY_PER_REQUEST</code>. We recommend using <code>PAY_PER_REQUEST</code> for unpredictable workloads. </p> </li> </ul>',
    ),
  ),
  'LastUpdateToPayPerRequestDateTime?': type(DateSchema).and(
    type('unknown').describe(
      'Represents the time when <code>PAY_PER_REQUEST</code> was last set as the read/write capacity mode.',
    ),
  ),
}).describe(
  '<p>Contains the details for the read/write capacity mode. This page talks about <code>PROVISIONED</code> and <code>PAY_PER_REQUEST</code> billing modes. For more information about these modes, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.ReadWriteCapacityMode.html">Read/write capacity mode</a>.</p> <note> <p>You may need to switch to on-demand mode at least once in order to return a <code>BillingModeSummary</code> response.</p> </note>',
)

export type BillingModeSummary = typeof BillingModeSummarySchema.infer

export const ProjectionTypeSchema = type("'ALL' | 'KEYS_ONLY' | 'INCLUDE'")

export type ProjectionType = typeof ProjectionTypeSchema.infer

export const NonKeyAttributeNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type NonKeyAttributeName = typeof NonKeyAttributeNameSchema.infer

export const NonKeyAttributeNameListSchema = type(type(NonKeyAttributeNameSchema).array()).and(
  type('1 <= unknown[] <= 20'),
)

export type NonKeyAttributeNameList = typeof NonKeyAttributeNameListSchema.infer

export const ProjectionSchema = type({
  'ProjectionType?': type(ProjectionTypeSchema).and(
    type('unknown').describe(
      '<p>The set of attributes that are projected into the index:</p> <ul> <li> <p> <code>KEYS_ONLY</code> - Only the index and primary keys are projected into the index.</p> </li> <li> <p> <code>INCLUDE</code> - In addition to the attributes described in <code>KEYS_ONLY</code>, the secondary index will include other non-key attributes that you specify.</p> </li> <li> <p> <code>ALL</code> - All of the table attributes are projected into the index.</p> </li> </ul>',
    ),
  ),
  'NonKeyAttributes?': type(NonKeyAttributeNameListSchema).and(
    type('unknown').describe(
      '<p>Represents the non-key attribute names which will be projected into the index.</p> <p>For local secondary indexes, the total count of <code>NonKeyAttributes</code> summed across all of the local secondary indexes, must not exceed 100. If you project the same attribute into two different indexes, this counts as two distinct attributes when determining the total.</p>',
    ),
  ),
}).describe(
  'Represents attributes that are copied (projected) from the table into an index. These are in addition to the primary key attributes and index key attributes, which are automatically projected.',
)

export type Projection = typeof ProjectionSchema.infer

export const LocalSecondaryIndexDescriptionSchema = type({
  'IndexName?': type(IndexNameSchema).and(
    type('unknown').describe('Represents the name of the local secondary index.'),
  ),
  'KeySchema?': type(KeySchemaSchema).and(
    type('unknown').describe(
      '<p>The complete key schema for the local secondary index, consisting of one or more pairs of attribute names and key types:</p> <ul> <li> <p> <code>HASH</code> - partition key</p> </li> <li> <p> <code>RANGE</code> - sort key</p> </li> </ul> <note> <p>The partition key of an item is also known as its <i>hash attribute</i>. The term "hash attribute" derives from DynamoDB\'s usage of an internal hash function to evenly distribute data items across partitions, based on their partition key values.</p> <p>The sort key of an item is also known as its <i>range attribute</i>. The term "range attribute" derives from the way DynamoDB stores items with the same partition key physically close together, in sorted order by the sort key value.</p> </note>',
    ),
  ),
  'Projection?': type(ProjectionSchema).and(
    type('unknown').describe(
      'Represents attributes that are copied (projected) from the table into the global secondary index. These are in addition to the primary key attributes and index key attributes, which are automatically projected. ',
    ),
  ),
  'IndexSizeBytes?': type(LongObjectSchema).and(
    type('unknown').describe(
      'The total size of the specified index, in bytes. DynamoDB updates this value approximately every six hours. Recent changes might not be reflected in this value.',
    ),
  ),
  'ItemCount?': type(LongObjectSchema).and(
    type('unknown').describe(
      'The number of items in the specified index. DynamoDB updates this value approximately every six hours. Recent changes might not be reflected in this value.',
    ),
  ),
  'IndexArn?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) that uniquely identifies the index.'),
  ),
}).describe('Represents the properties of a local secondary index.')

export type LocalSecondaryIndexDescription = typeof LocalSecondaryIndexDescriptionSchema.infer

export const LocalSecondaryIndexDescriptionListSchema = type(
  LocalSecondaryIndexDescriptionSchema,
).array()

export type LocalSecondaryIndexDescriptionList =
  typeof LocalSecondaryIndexDescriptionListSchema.infer

export const IndexStatusSchema = type("'CREATING' | 'UPDATING' | 'DELETING' | 'ACTIVE'")

export type IndexStatus = typeof IndexStatusSchema.infer

export const BackfillingSchema = type('boolean')

export type Backfilling = typeof BackfillingSchema.infer

export const GlobalSecondaryIndexDescriptionSchema = type({
  'IndexName?': type(IndexNameSchema).and(
    type('unknown').describe('The name of the global secondary index.'),
  ),
  'KeySchema?': type(KeySchemaSchema).and(
    type('unknown').describe(
      '<p>The complete key schema for a global secondary index, which consists of one or more pairs of attribute names and key types:</p> <ul> <li> <p> <code>HASH</code> - partition key</p> </li> <li> <p> <code>RANGE</code> - sort key</p> </li> </ul> <note> <p>The partition key of an item is also known as its <i>hash attribute</i>. The term "hash attribute" derives from DynamoDB\'s usage of an internal hash function to evenly distribute data items across partitions, based on their partition key values.</p> <p>The sort key of an item is also known as its <i>range attribute</i>. The term "range attribute" derives from the way DynamoDB stores items with the same partition key physically close together, in sorted order by the sort key value.</p> </note>',
    ),
  ),
  'Projection?': type(ProjectionSchema).and(
    type('unknown').describe(
      'Represents attributes that are copied (projected) from the table into the global secondary index. These are in addition to the primary key attributes and index key attributes, which are automatically projected. ',
    ),
  ),
  'IndexStatus?': type(IndexStatusSchema).and(
    type('unknown').describe(
      '<p>The current state of the global secondary index:</p> <ul> <li> <p> <code>CREATING</code> - The index is being created.</p> </li> <li> <p> <code>UPDATING</code> - The index is being updated.</p> </li> <li> <p> <code>DELETING</code> - The index is being deleted.</p> </li> <li> <p> <code>ACTIVE</code> - The index is ready for use.</p> </li> </ul>',
    ),
  ),
  'Backfilling?': type(BackfillingSchema).and(
    type('unknown').describe(
      "<p>Indicates whether the index is currently backfilling. <i>Backfilling</i> is the process of reading items from the table and determining whether they can be added to the index. (Not all items will qualify: For example, a partition key cannot have any duplicate values.) If an item can be added to the index, DynamoDB will do so. After all items have been processed, the backfilling operation is complete and <code>Backfilling</code> is false.</p> <p>You can delete an index that is being created during the <code>Backfilling</code> phase when <code>IndexStatus</code> is set to CREATING and <code>Backfilling</code> is true. You can't delete the index that is being created when <code>IndexStatus</code> is set to CREATING and <code>Backfilling</code> is false. </p> <note> <p>For indexes that were created during a <code>CreateTable</code> operation, the <code>Backfilling</code> attribute does not appear in the <code>DescribeTable</code> output.</p> </note>",
    ),
  ),
  'ProvisionedThroughput?': type(ProvisionedThroughputDescriptionSchema).and(
    type('unknown').describe(
      '<p>Represents the provisioned throughput settings for the specified global secondary index.</p> <p>For current minimum and maximum provisioned throughput values, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Limits.html">Service, Account, and Table Quotas</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
    ),
  ),
  'IndexSizeBytes?': type(LongObjectSchema).and(
    type('unknown').describe(
      'The total size of the specified index, in bytes. DynamoDB updates this value approximately every six hours. Recent changes might not be reflected in this value.',
    ),
  ),
  'ItemCount?': type(LongObjectSchema).and(
    type('unknown').describe(
      'The number of items in the specified index. DynamoDB updates this value approximately every six hours. Recent changes might not be reflected in this value.',
    ),
  ),
  'IndexArn?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) that uniquely identifies the index.'),
  ),
}).describe('Represents the properties of a global secondary index.')

export type GlobalSecondaryIndexDescription = typeof GlobalSecondaryIndexDescriptionSchema.infer

export const GlobalSecondaryIndexDescriptionListSchema = type(
  GlobalSecondaryIndexDescriptionSchema,
).array()

export type GlobalSecondaryIndexDescriptionList =
  typeof GlobalSecondaryIndexDescriptionListSchema.infer

export const StreamEnabledSchema = type('boolean')

export type StreamEnabled = typeof StreamEnabledSchema.infer

export const StreamViewTypeSchema = type(
  "'NEW_IMAGE' | 'OLD_IMAGE' | 'NEW_AND_OLD_IMAGES' | 'KEYS_ONLY'",
)

export type StreamViewType = typeof StreamViewTypeSchema.infer

export const StreamSpecificationSchema = type({
  StreamEnabled: type(StreamEnabledSchema).and(
    type('unknown').describe(
      'Indicates whether DynamoDB Streams is enabled (true) or disabled (false) on the table.',
    ),
  ),
  'StreamViewType?': type(StreamViewTypeSchema).and(
    type('unknown').describe(
      '<p> When an item in the table is modified, <code>StreamViewType</code> determines what information is written to the stream for this table. Valid values for <code>StreamViewType</code> are:</p> <ul> <li> <p> <code>KEYS_ONLY</code> - Only the key attributes of the modified item are written to the stream.</p> </li> <li> <p> <code>NEW_IMAGE</code> - The entire item, as it appears after it was modified, is written to the stream.</p> </li> <li> <p> <code>OLD_IMAGE</code> - The entire item, as it appeared before it was modified, is written to the stream.</p> </li> <li> <p> <code>NEW_AND_OLD_IMAGES</code> - Both the new and the old item images of the item are written to the stream.</p> </li> </ul>',
    ),
  ),
}).describe('Represents the DynamoDB Streams configuration for a table in DynamoDB.')

export type StreamSpecification = typeof StreamSpecificationSchema.infer

export const StreamArnSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 37 || ctx.mustBe('at least 37 characters'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type StreamArn = typeof StreamArnSchema.infer

export const TableArnSchema = type('string')

export type TableArn = typeof TableArnSchema.infer

export const RestoreInProgressSchema = type('boolean')

export type RestoreInProgress = typeof RestoreInProgressSchema.infer

export const RestoreSummarySchema = type({
  'SourceBackupArn?': type(BackupArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the backup from which the table was restored.',
    ),
  ),
  'SourceTableArn?': type(TableArnSchema).and(
    type('unknown').describe('The ARN of the source table of the backup that is being restored.'),
  ),
  RestoreDateTime: type(DateSchema).and(
    type('unknown').describe('Point in time or source backup time.'),
  ),
  RestoreInProgress: type(RestoreInProgressSchema).and(
    type('unknown').describe('Indicates if a restore is in progress or not.'),
  ),
}).describe('Contains details for the restore.')

export type RestoreSummary = typeof RestoreSummarySchema.infer

export const SSEStatusSchema = type(
  "'ENABLING' | 'ENABLED' | 'DISABLING' | 'DISABLED' | 'UPDATING'",
)

export type SSEStatus = typeof SSEStatusSchema.infer

export const SSETypeSchema = type("'AES256' | 'KMS'")

export type SSEType = typeof SSETypeSchema.infer

export const KMSMasterKeyArnSchema = type('string')

export type KMSMasterKeyArn = typeof KMSMasterKeyArnSchema.infer

export const SSEDescriptionSchema = type({
  'Status?': type(SSEStatusSchema).and(
    type('unknown').describe(
      '<p>Represents the current state of server-side encryption. The only supported values are:</p> <ul> <li> <p> <code>ENABLED</code> - Server-side encryption is enabled.</p> </li> <li> <p> <code>UPDATING</code> - Server-side encryption is being updated.</p> </li> </ul>',
    ),
  ),
  'SSEType?': type(SSETypeSchema).and(
    type('unknown').describe(
      '<p>Server-side encryption type. The only supported value is:</p> <ul> <li> <p> <code>KMS</code> - Server-side encryption that uses Key Management Service. The key is stored in your account and is managed by KMS (KMS charges apply).</p> </li> </ul>',
    ),
  ),
  'KMSMasterKeyArn?': type(KMSMasterKeyArnSchema).and(
    type('unknown').describe('The KMS key ARN used for the KMS encryption.'),
  ),
  'InaccessibleEncryptionDateTime?': type(DateSchema).and(
    type('unknown').describe(
      "Indicates the time, in UNIX epoch date format, when DynamoDB detected that the table's KMS key was inaccessible. This attribute will automatically be cleared when DynamoDB detects that the table's KMS key is accessible again. DynamoDB will initiate the table archival process when table's KMS key remains inaccessible for more than seven days from this date.",
    ),
  ),
}).describe('The description of the server-side encryption status on the specified table.')

export type SSEDescription = typeof SSEDescriptionSchema.infer

export const ArchivalReasonSchema = type('string')

export type ArchivalReason = typeof ArchivalReasonSchema.infer

export const ArchivalSummarySchema = type({
  'ArchivalDateTime?': type(DateSchema).and(
    type('unknown').describe(
      'The date and time when table archival was initiated by DynamoDB, in UNIX epoch time format.',
    ),
  ),
  'ArchivalReason?': type(ArchivalReasonSchema).and(
    type('unknown').describe(
      "<p>The reason DynamoDB archived the table. Currently, the only possible value is:</p> <ul> <li> <p> <code>INACCESSIBLE_ENCRYPTION_CREDENTIALS</code> - The table was archived due to the table's KMS key being inaccessible for more than seven days. An On-Demand backup was created at the archival time.</p> </li> </ul>",
    ),
  ),
  'ArchivalBackupArn?': type(BackupArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the backup the table was archived to, when applicable in the archival reason. If you wish to restore this backup to the same table name, you will need to delete the original table.',
    ),
  ),
}).describe('Contains details of a table archival operation.')

export type ArchivalSummary = typeof ArchivalSummarySchema.infer

export const DeletionProtectionEnabledSchema = type('boolean')

export type DeletionProtectionEnabled = typeof DeletionProtectionEnabledSchema.infer

export const TableDescriptionSchema = type({
  'AttributeDefinitions?': type(AttributeDefinitionsSchema).and(
    type('unknown').describe(
      '<p>An array of <code>AttributeDefinition</code> objects. Each of these objects describes one attribute in the table and index key schema.</p> <p>Each <code>AttributeDefinition</code> object in this array is composed of:</p> <ul> <li> <p> <code>AttributeName</code> - The name of the attribute.</p> </li> <li> <p> <code>AttributeType</code> - The data type for the attribute.</p> </li> </ul>',
    ),
  ),
  'TableName?': type(TableNameSchema).and(type('unknown').describe('The name of the table.')),
  'KeySchema?': type(KeySchemaSchema).and(
    type('unknown').describe(
      '<p>The primary key structure for the table. Each <code>KeySchemaElement</code> consists of:</p> <ul> <li> <p> <code>AttributeName</code> - The name of the attribute.</p> </li> <li> <p> <code>KeyType</code> - The role of the attribute:</p> <ul> <li> <p> <code>HASH</code> - partition key</p> </li> <li> <p> <code>RANGE</code> - sort key</p> </li> </ul> <note> <p>The partition key of an item is also known as its <i>hash attribute</i>. The term "hash attribute" derives from DynamoDB\'s usage of an internal hash function to evenly distribute data items across partitions, based on their partition key values.</p> <p>The sort key of an item is also known as its <i>range attribute</i>. The term "range attribute" derives from the way DynamoDB stores items with the same partition key physically close together, in sorted order by the sort key value.</p> </note> </li> </ul> <p>For more information about primary keys, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/DataModel.html#DataModelPrimaryKey">Primary Key</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
    ),
  ),
  'TableStatus?': type(TableStatusSchema).and(
    type('unknown').describe(
      "<p>The current state of the table:</p> <ul> <li> <p> <code>CREATING</code> - The table is being created.</p> </li> <li> <p> <code>UPDATING</code> - The table/index configuration is being updated. The table/index remains available for data operations when <code>UPDATING</code>.</p> </li> <li> <p> <code>DELETING</code> - The table is being deleted.</p> </li> <li> <p> <code>ACTIVE</code> - The table is ready for use.</p> </li> <li> <p> <code>INACCESSIBLE_ENCRYPTION_CREDENTIALS</code> - The KMS key used to encrypt the table in inaccessible. Table operations may fail due to failure to use the KMS key. DynamoDB will initiate the table archival process when a table's KMS key remains inaccessible for more than seven days. </p> </li> <li> <p> <code>ARCHIVING</code> - The table is being archived. Operations are not allowed until archival is complete. </p> </li> <li> <p> <code>ARCHIVED</code> - The table has been archived. See the ArchivalReason for more information. </p> </li> </ul>",
    ),
  ),
  'CreationDateTime?': type(DateSchema).and(
    type('unknown').describe(
      'The date and time when the table was created, in <a href="http://www.epochconverter.com/">UNIX epoch time</a> format.',
    ),
  ),
  'ProvisionedThroughput?': type(ProvisionedThroughputDescriptionSchema).and(
    type('unknown').describe(
      'The provisioned throughput settings for the table, consisting of read and write capacity units, along with data about increases and decreases.',
    ),
  ),
  'TableSizeBytes?': type(LongObjectSchema).and(
    type('unknown').describe(
      'The total size of the specified table, in bytes. DynamoDB updates this value approximately every six hours. Recent changes might not be reflected in this value.',
    ),
  ),
  'ItemCount?': type(LongObjectSchema).and(
    type('unknown').describe(
      'The number of items in the specified table. DynamoDB updates this value approximately every six hours. Recent changes might not be reflected in this value.',
    ),
  ),
  'TableArn?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) that uniquely identifies the table.'),
  ),
  'TableId?': type(TableIdSchema).and(
    type('unknown').describe('Unique identifier for the table for which the backup was created. '),
  ),
  'BillingModeSummary?': type(BillingModeSummarySchema).and(
    type('unknown').describe('Contains the details for the read/write capacity mode.'),
  ),
  'LocalSecondaryIndexes?': type(LocalSecondaryIndexDescriptionListSchema).and(
    type('unknown').describe(
      '<p>Represents one or more local secondary indexes on the table. Each index is scoped to a given partition key value. Tables with one or more local secondary indexes are subject to an item collection size limit, where the amount of data within a given item collection cannot exceed 10 GB. Each element is composed of:</p> <ul> <li> <p> <code>IndexName</code> - The name of the local secondary index.</p> </li> <li> <p> <code>KeySchema</code> - Specifies the complete index key schema. The attribute names in the key schema must be between 1 and 255 characters (inclusive). The key schema must begin with the same partition key as the table.</p> </li> <li> <p> <code>Projection</code> - Specifies attributes that are copied (projected) from the table into the index. These are in addition to the primary key attributes and index key attributes, which are automatically projected. Each attribute specification is composed of:</p> <ul> <li> <p> <code>ProjectionType</code> - One of the following:</p> <ul> <li> <p> <code>KEYS_ONLY</code> - Only the index and primary keys are projected into the index.</p> </li> <li> <p> <code>INCLUDE</code> - Only the specified table attributes are projected into the index. The list of projected attributes is in <code>NonKeyAttributes</code>.</p> </li> <li> <p> <code>ALL</code> - All of the table attributes are projected into the index.</p> </li> </ul> </li> <li> <p> <code>NonKeyAttributes</code> - A list of one or more non-key attribute names that are projected into the secondary index. The total count of attributes provided in <code>NonKeyAttributes</code>, summed across all of the secondary indexes, must not exceed 100. If you project the same attribute into two different indexes, this counts as two distinct attributes when determining the total.</p> </li> </ul> </li> <li> <p> <code>IndexSizeBytes</code> - Represents the total size of the index, in bytes. DynamoDB updates this value approximately every six hours. Recent changes might not be reflected in this value.</p> </li> <li> <p> <code>ItemCount</code> - Represents the number of items in the index. DynamoDB updates this value approximately every six hours. Recent changes might not be reflected in this value.</p> </li> </ul> <p>If the table is in the <code>DELETING</code> state, no information about indexes will be returned.</p>',
    ),
  ),
  'GlobalSecondaryIndexes?': type(GlobalSecondaryIndexDescriptionListSchema).and(
    type('unknown').describe(
      "<p>The global secondary indexes, if any, on the table. Each index is scoped to a given partition key value. Each element is composed of:</p> <ul> <li> <p> <code>Backfilling</code> - If true, then the index is currently in the backfilling phase. Backfilling occurs only when a new global secondary index is added to the table. It is the process by which DynamoDB populates the new index with data from the table. (This attribute does not appear for indexes that were created during a <code>CreateTable</code> operation.) </p> <p> You can delete an index that is being created during the <code>Backfilling</code> phase when <code>IndexStatus</code> is set to CREATING and <code>Backfilling</code> is true. You can't delete the index that is being created when <code>IndexStatus</code> is set to CREATING and <code>Backfilling</code> is false. (This attribute does not appear for indexes that were created during a <code>CreateTable</code> operation.)</p> </li> <li> <p> <code>IndexName</code> - The name of the global secondary index.</p> </li> <li> <p> <code>IndexSizeBytes</code> - The total size of the global secondary index, in bytes. DynamoDB updates this value approximately every six hours. Recent changes might not be reflected in this value. </p> </li> <li> <p> <code>IndexStatus</code> - The current status of the global secondary index:</p> <ul> <li> <p> <code>CREATING</code> - The index is being created.</p> </li> <li> <p> <code>UPDATING</code> - The index is being updated.</p> </li> <li> <p> <code>DELETING</code> - The index is being deleted.</p> </li> <li> <p> <code>ACTIVE</code> - The index is ready for use.</p> </li> </ul> </li> <li> <p> <code>ItemCount</code> - The number of items in the global secondary index. DynamoDB updates this value approximately every six hours. Recent changes might not be reflected in this value. </p> </li> <li> <p> <code>KeySchema</code> - Specifies the complete index key schema. The attribute names in the key schema must be between 1 and 255 characters (inclusive). The key schema must begin with the same partition key as the table.</p> </li> <li> <p> <code>Projection</code> - Specifies attributes that are copied (projected) from the table into the index. These are in addition to the primary key attributes and index key attributes, which are automatically projected. Each attribute specification is composed of:</p> <ul> <li> <p> <code>ProjectionType</code> - One of the following:</p> <ul> <li> <p> <code>KEYS_ONLY</code> - Only the index and primary keys are projected into the index.</p> </li> <li> <p> <code>INCLUDE</code> - In addition to the attributes described in <code>KEYS_ONLY</code>, the secondary index will include other non-key attributes that you specify.</p> </li> <li> <p> <code>ALL</code> - All of the table attributes are projected into the index.</p> </li> </ul> </li> <li> <p> <code>NonKeyAttributes</code> - A list of one or more non-key attribute names that are projected into the secondary index. The total count of attributes provided in <code>NonKeyAttributes</code>, summed across all of the secondary indexes, must not exceed 100. If you project the same attribute into two different indexes, this counts as two distinct attributes when determining the total.</p> </li> </ul> </li> <li> <p> <code>ProvisionedThroughput</code> - The provisioned throughput settings for the global secondary index, consisting of read and write capacity units, along with data about increases and decreases. </p> </li> </ul> <p>If the table is in the <code>DELETING</code> state, no information about indexes will be returned.</p>",
    ),
  ),
  'StreamSpecification?': type(StreamSpecificationSchema).and(
    type('unknown').describe('The current DynamoDB Streams configuration for the table.'),
  ),
  'LatestStreamLabel?': type(StringSchema).and(
    type('unknown').describe(
      '<p>A timestamp, in ISO 8601 format, for this stream.</p> <p>Note that <code>LatestStreamLabel</code> is not a unique identifier for the stream, because it is possible that a stream from another table might have the same timestamp. However, the combination of the following three elements is guaranteed to be unique:</p> <ul> <li> <p>Amazon Web Services customer ID</p> </li> <li> <p>Table name</p> </li> <li> <p> <code>StreamLabel</code> </p> </li> </ul>',
    ),
  ),
  'LatestStreamArn?': type(StreamArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) that uniquely identifies the latest stream for this table.',
    ),
  ),
  'GlobalTableVersion?': type(StringSchema).and(
    type('unknown').describe(
      'Represents the version of <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/GlobalTables.html">global tables</a> in use, if the table is replicated across Amazon Web Services Regions.',
    ),
  ),
  'Replicas?': type(ReplicaDescriptionListSchema).and(
    type('unknown').describe('Represents replicas of the table.'),
  ),
  'RestoreSummary?': type(RestoreSummarySchema).and(
    type('unknown').describe('Contains details for the restore.'),
  ),
  'SSEDescription?': type(SSEDescriptionSchema).and(
    type('unknown').describe(
      'The description of the server-side encryption status on the specified table.',
    ),
  ),
  'ArchivalSummary?': type(ArchivalSummarySchema).and(
    type('unknown').describe('Contains information about the table archive.'),
  ),
  'TableClassSummary?': type(TableClassSummarySchema).and(
    type('unknown').describe('Contains details of the table class.'),
  ),
  'DeletionProtectionEnabled?': type(DeletionProtectionEnabledSchema).and(
    type('unknown').describe(
      'Indicates whether deletion protection is enabled (true) or disabled (false) on the table.',
    ),
  ),
}).describe('Represents the properties of a table.')

export type TableDescription = typeof TableDescriptionSchema.infer

export const CreateTableOutputSchema = type({
  'TableDescription?': type(TableDescriptionSchema).and(
    type('unknown').describe('Represents the properties of the table.'),
  ),
}).describe('Represents the output of a <code>CreateTable</code> operation.')

export type CreateTableOutput = typeof CreateTableOutputSchema.infer

export const LocalSecondaryIndexSchema = type({
  IndexName: type(IndexNameSchema).and(
    type('unknown').describe(
      'The name of the local secondary index. The name must be unique among all other indexes on this table.',
    ),
  ),
  KeySchema: type(KeySchemaSchema).and(
    type('unknown').describe(
      '<p>The complete key schema for the local secondary index, consisting of one or more pairs of attribute names and key types:</p> <ul> <li> <p> <code>HASH</code> - partition key</p> </li> <li> <p> <code>RANGE</code> - sort key</p> </li> </ul> <note> <p>The partition key of an item is also known as its <i>hash attribute</i>. The term "hash attribute" derives from DynamoDB\'s usage of an internal hash function to evenly distribute data items across partitions, based on their partition key values.</p> <p>The sort key of an item is also known as its <i>range attribute</i>. The term "range attribute" derives from the way DynamoDB stores items with the same partition key physically close together, in sorted order by the sort key value.</p> </note>',
    ),
  ),
  Projection: type(ProjectionSchema).and(
    type('unknown').describe(
      'Represents attributes that are copied (projected) from the table into the local secondary index. These are in addition to the primary key attributes and index key attributes, which are automatically projected. ',
    ),
  ),
}).describe('Represents the properties of a local secondary index.')

export type LocalSecondaryIndex = typeof LocalSecondaryIndexSchema.infer

export const LocalSecondaryIndexListSchema = type(LocalSecondaryIndexSchema).array()

export type LocalSecondaryIndexList = typeof LocalSecondaryIndexListSchema.infer

export const ProvisionedThroughputSchema = type({
  ReadCapacityUnits: type(PositiveLongObjectSchema).and(
    type('unknown').describe(
      '<p>The maximum number of strongly consistent reads consumed per second before DynamoDB returns a <code>ThrottlingException</code>. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/ProvisionedThroughput.html">Specifying Read and Write Requirements</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p> <p>If read/write capacity mode is <code>PAY_PER_REQUEST</code> the value is set to 0.</p>',
    ),
  ),
  WriteCapacityUnits: type(PositiveLongObjectSchema).and(
    type('unknown').describe(
      '<p>The maximum number of writes consumed per second before DynamoDB returns a <code>ThrottlingException</code>. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/ProvisionedThroughput.html">Specifying Read and Write Requirements</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p> <p>If read/write capacity mode is <code>PAY_PER_REQUEST</code> the value is set to 0.</p>',
    ),
  ),
}).describe(
  '<p>Represents the provisioned throughput settings for a specified table or index. The settings can be modified using the <code>UpdateTable</code> operation.</p> <p>For current minimum and maximum provisioned throughput values, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Limits.html">Service, Account, and Table Quotas</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
)

export type ProvisionedThroughput = typeof ProvisionedThroughputSchema.infer

export const GlobalSecondaryIndexSchema = type({
  IndexName: type(IndexNameSchema).and(
    type('unknown').describe(
      'The name of the global secondary index. The name must be unique among all other indexes on this table.',
    ),
  ),
  KeySchema: type(KeySchemaSchema).and(
    type('unknown').describe(
      '<p>The complete key schema for a global secondary index, which consists of one or more pairs of attribute names and key types:</p> <ul> <li> <p> <code>HASH</code> - partition key</p> </li> <li> <p> <code>RANGE</code> - sort key</p> </li> </ul> <note> <p>The partition key of an item is also known as its <i>hash attribute</i>. The term "hash attribute" derives from DynamoDB\'s usage of an internal hash function to evenly distribute data items across partitions, based on their partition key values.</p> <p>The sort key of an item is also known as its <i>range attribute</i>. The term "range attribute" derives from the way DynamoDB stores items with the same partition key physically close together, in sorted order by the sort key value.</p> </note>',
    ),
  ),
  Projection: type(ProjectionSchema).and(
    type('unknown').describe(
      'Represents attributes that are copied (projected) from the table into the global secondary index. These are in addition to the primary key attributes and index key attributes, which are automatically projected. ',
    ),
  ),
  'ProvisionedThroughput?': type(ProvisionedThroughputSchema).and(
    type('unknown').describe(
      '<p>Represents the provisioned throughput settings for the specified global secondary index.</p> <p>For current minimum and maximum provisioned throughput values, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Limits.html">Service, Account, and Table Quotas</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
    ),
  ),
}).describe('Represents the properties of a global secondary index.')

export type GlobalSecondaryIndex = typeof GlobalSecondaryIndexSchema.infer

export const GlobalSecondaryIndexListSchema = type(GlobalSecondaryIndexSchema).array()

export type GlobalSecondaryIndexList = typeof GlobalSecondaryIndexListSchema.infer

export const SSEEnabledSchema = type('boolean')

export type SSEEnabled = typeof SSEEnabledSchema.infer

export const SSESpecificationSchema = type({
  'Enabled?': type(SSEEnabledSchema).and(
    type('unknown').describe(
      'Indicates whether server-side encryption is done using an Amazon Web Services managed key or an Amazon Web Services owned key. If enabled (true), server-side encryption type is set to <code>KMS</code> and an Amazon Web Services managed key is used (KMS charges apply). If disabled (false) or not specified, server-side encryption is set to Amazon Web Services owned key.',
    ),
  ),
  'SSEType?': type(SSETypeSchema).and(
    type('unknown').describe(
      '<p>Server-side encryption type. The only supported value is:</p> <ul> <li> <p> <code>KMS</code> - Server-side encryption that uses Key Management Service. The key is stored in your account and is managed by KMS (KMS charges apply).</p> </li> </ul>',
    ),
  ),
  'KMSMasterKeyId?': type(KMSMasterKeyIdSchema).and(
    type('unknown').describe(
      'The KMS key that should be used for the KMS encryption. To specify a key, use its key ID, Amazon Resource Name (ARN), alias name, or alias ARN. Note that you should only provide this parameter if the key is different from the default DynamoDB key <code>alias/aws/dynamodb</code>.',
    ),
  ),
}).describe('Represents the settings used to enable server-side encryption.')

export type SSESpecification = typeof SSESpecificationSchema.infer

export const TagKeyStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TagKeyString = typeof TagKeyStringSchema.infer

export const TagValueStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TagValueString = typeof TagValueStringSchema.infer

export const TagSchema = type({
  Key: type(TagKeyStringSchema).and(
    type('unknown').describe(
      'The key of the tag. Tag keys are case sensitive. Each DynamoDB table can only have up to one tag with the same key. If you try to add an existing tag (same key), the existing tag value will be updated to the new value.',
    ),
  ),
  Value: type(TagValueStringSchema).and(
    type('unknown').describe(
      'The value of the tag. Tag values are case-sensitive and can be null.',
    ),
  ),
}).describe(
  '<p>Describes a tag. A tag is a key-value pair. You can add up to 50 tags to a single DynamoDB table. </p> <p>Amazon Web Services-assigned tag names and values are automatically assigned the <code>aws:</code> prefix, which the user cannot assign. Amazon Web Services-assigned tag names do not count towards the tag limit of 50. User-assigned tag names have the prefix <code>user:</code> in the Cost Allocation Report. You cannot backdate the application of a tag.</p> <p>For an overview on tagging DynamoDB resources, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Tagging.html">Tagging for DynamoDB</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
)

export type Tag = typeof TagSchema.infer

export const TagListSchema = type(TagSchema).array()

export type TagList = typeof TagListSchema.infer

export const CreateTableInputSchema = type({
  AttributeDefinitions: type(AttributeDefinitionsSchema).and(
    type('unknown').describe(
      'An array of attributes that describe the key schema for the table and indexes.',
    ),
  ),
  TableName: type(TableNameSchema).and(
    type('unknown').describe('The name of the table to create.'),
  ),
  KeySchema: type(KeySchemaSchema).and(
    type('unknown').describe(
      '<p>Specifies the attributes that make up the primary key for a table or an index. The attributes in <code>KeySchema</code> must also be defined in the <code>AttributeDefinitions</code> array. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/DataModel.html">Data Model</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p> <p>Each <code>KeySchemaElement</code> in the array is composed of:</p> <ul> <li> <p> <code>AttributeName</code> - The name of this key attribute.</p> </li> <li> <p> <code>KeyType</code> - The role that the key attribute will assume:</p> <ul> <li> <p> <code>HASH</code> - partition key</p> </li> <li> <p> <code>RANGE</code> - sort key</p> </li> </ul> </li> </ul> <note> <p>The partition key of an item is also known as its <i>hash attribute</i>. The term "hash attribute" derives from the DynamoDB usage of an internal hash function to evenly distribute data items across partitions, based on their partition key values.</p> <p>The sort key of an item is also known as its <i>range attribute</i>. The term "range attribute" derives from the way DynamoDB stores items with the same partition key physically close together, in sorted order by the sort key value.</p> </note> <p>For a simple primary key (partition key), you must provide exactly one element with a <code>KeyType</code> of <code>HASH</code>.</p> <p>For a composite primary key (partition key and sort key), you must provide exactly two elements, in this order: The first element must have a <code>KeyType</code> of <code>HASH</code>, and the second element must have a <code>KeyType</code> of <code>RANGE</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/WorkingWithTables.html#WorkingWithTables.primary.key">Working with Tables</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
    ),
  ),
  'LocalSecondaryIndexes?': type(LocalSecondaryIndexListSchema).and(
    type('unknown').describe(
      '<p>One or more local secondary indexes (the maximum is 5) to be created on the table. Each index is scoped to a given partition key value. There is a 10 GB size limit per partition key value; otherwise, the size of a local secondary index is unconstrained.</p> <p>Each local secondary index in the array includes the following:</p> <ul> <li> <p> <code>IndexName</code> - The name of the local secondary index. Must be unique only for this table.</p> <p/> </li> <li> <p> <code>KeySchema</code> - Specifies the key schema for the local secondary index. The key schema must begin with the same partition key as the table.</p> </li> <li> <p> <code>Projection</code> - Specifies attributes that are copied (projected) from the table into the index. These are in addition to the primary key attributes and index key attributes, which are automatically projected. Each attribute specification is composed of:</p> <ul> <li> <p> <code>ProjectionType</code> - One of the following:</p> <ul> <li> <p> <code>KEYS_ONLY</code> - Only the index and primary keys are projected into the index.</p> </li> <li> <p> <code>INCLUDE</code> - Only the specified table attributes are projected into the index. The list of projected attributes is in <code>NonKeyAttributes</code>.</p> </li> <li> <p> <code>ALL</code> - All of the table attributes are projected into the index.</p> </li> </ul> </li> <li> <p> <code>NonKeyAttributes</code> - A list of one or more non-key attribute names that are projected into the secondary index. The total count of attributes provided in <code>NonKeyAttributes</code>, summed across all of the secondary indexes, must not exceed 100. If you project the same attribute into two different indexes, this counts as two distinct attributes when determining the total.</p> </li> </ul> </li> </ul>',
    ),
  ),
  'GlobalSecondaryIndexes?': type(GlobalSecondaryIndexListSchema).and(
    type('unknown').describe(
      '<p>One or more global secondary indexes (the maximum is 20) to be created on the table. Each global secondary index in the array includes the following:</p> <ul> <li> <p> <code>IndexName</code> - The name of the global secondary index. Must be unique only for this table.</p> <p/> </li> <li> <p> <code>KeySchema</code> - Specifies the key schema for the global secondary index.</p> </li> <li> <p> <code>Projection</code> - Specifies attributes that are copied (projected) from the table into the index. These are in addition to the primary key attributes and index key attributes, which are automatically projected. Each attribute specification is composed of:</p> <ul> <li> <p> <code>ProjectionType</code> - One of the following:</p> <ul> <li> <p> <code>KEYS_ONLY</code> - Only the index and primary keys are projected into the index.</p> </li> <li> <p> <code>INCLUDE</code> - Only the specified table attributes are projected into the index. The list of projected attributes is in <code>NonKeyAttributes</code>.</p> </li> <li> <p> <code>ALL</code> - All of the table attributes are projected into the index.</p> </li> </ul> </li> <li> <p> <code>NonKeyAttributes</code> - A list of one or more non-key attribute names that are projected into the secondary index. The total count of attributes provided in <code>NonKeyAttributes</code>, summed across all of the secondary indexes, must not exceed 100. If you project the same attribute into two different indexes, this counts as two distinct attributes when determining the total.</p> </li> </ul> </li> <li> <p> <code>ProvisionedThroughput</code> - The provisioned throughput settings for the global secondary index, consisting of read and write capacity units.</p> </li> </ul>',
    ),
  ),
  'BillingMode?': type(BillingModeSchema).and(
    type('unknown').describe(
      '<p>Controls how you are charged for read and write throughput and how you manage capacity. This setting can be changed later.</p> <ul> <li> <p> <code>PROVISIONED</code> - We recommend using <code>PROVISIONED</code> for predictable workloads. <code>PROVISIONED</code> sets the billing mode to <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.ReadWriteCapacityMode.html#HowItWorks.ProvisionedThroughput.Manual">Provisioned Mode</a>.</p> </li> <li> <p> <code>PAY_PER_REQUEST</code> - We recommend using <code>PAY_PER_REQUEST</code> for unpredictable workloads. <code>PAY_PER_REQUEST</code> sets the billing mode to <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.ReadWriteCapacityMode.html#HowItWorks.OnDemand">On-Demand Mode</a>. </p> </li> </ul>',
    ),
  ),
  'ProvisionedThroughput?': type(ProvisionedThroughputSchema).and(
    type('unknown').describe(
      '<p>Represents the provisioned throughput settings for a specified table or index. The settings can be modified using the <code>UpdateTable</code> operation.</p> <p> If you set BillingMode as <code>PROVISIONED</code>, you must specify this property. If you set BillingMode as <code>PAY_PER_REQUEST</code>, you cannot specify this property.</p> <p>For current minimum and maximum provisioned throughput values, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Limits.html">Service, Account, and Table Quotas</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
    ),
  ),
  'StreamSpecification?': type(StreamSpecificationSchema).and(
    type('unknown').describe(
      "<p>The settings for DynamoDB Streams on the table. These settings consist of:</p> <ul> <li> <p> <code>StreamEnabled</code> - Indicates whether DynamoDB Streams is to be enabled (true) or disabled (false).</p> </li> <li> <p> <code>StreamViewType</code> - When an item in the table is modified, <code>StreamViewType</code> determines what information is written to the table's stream. Valid values for <code>StreamViewType</code> are:</p> <ul> <li> <p> <code>KEYS_ONLY</code> - Only the key attributes of the modified item are written to the stream.</p> </li> <li> <p> <code>NEW_IMAGE</code> - The entire item, as it appears after it was modified, is written to the stream.</p> </li> <li> <p> <code>OLD_IMAGE</code> - The entire item, as it appeared before it was modified, is written to the stream.</p> </li> <li> <p> <code>NEW_AND_OLD_IMAGES</code> - Both the new and the old item images of the item are written to the stream.</p> </li> </ul> </li> </ul>",
    ),
  ),
  'SSESpecification?': type(SSESpecificationSchema).and(
    type('unknown').describe('Represents the settings used to enable server-side encryption.'),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'A list of key-value pairs to label the table. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Tagging.html">Tagging for DynamoDB</a>.',
    ),
  ),
  'TableClass?': type(TableClassSchema).and(
    type('unknown').describe(
      'The table class of the new table. Valid values are <code>STANDARD</code> and <code>STANDARD_INFREQUENT_ACCESS</code>.',
    ),
  ),
  'DeletionProtectionEnabled?': type(DeletionProtectionEnabledSchema).and(
    type('unknown').describe(
      'Indicates whether deletion protection is to be enabled (true) or disabled (false) on the table.',
    ),
  ),
}).describe('Represents the input of a <code>CreateTable</code> operation.')

export type CreateTableInput = typeof CreateTableInputSchema.infer

export const ResourceInUseExceptionSchema = type('unknown')

export type ResourceInUseException = typeof ResourceInUseExceptionSchema.infer

export const TableCreationDateTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type TableCreationDateTime = typeof TableCreationDateTimeSchema.infer

export const ItemCountSchema = type('number.integer >= 0')

export type ItemCount = typeof ItemCountSchema.infer

export const SourceTableDetailsSchema = type({
  TableName: type(TableNameSchema).and(
    type('unknown').describe('The name of the table for which the backup was created. '),
  ),
  TableId: type(TableIdSchema).and(
    type('unknown').describe('Unique identifier for the table for which the backup was created. '),
  ),
  'TableArn?': type(TableArnSchema).and(
    type('unknown').describe('ARN of the table for which backup was created. '),
  ),
  'TableSizeBytes?': type(LongObjectSchema).and(
    type('unknown').describe('Size of the table in bytes. Note that this is an approximate value.'),
  ),
  KeySchema: type(KeySchemaSchema).and(type('unknown').describe('Schema of the table. ')),
  TableCreationDateTime: type(TableCreationDateTimeSchema).and(
    type('unknown').describe('Time when the source table was created. '),
  ),
  ProvisionedThroughput: type(ProvisionedThroughputSchema).and(
    type('unknown').describe('Read IOPs and Write IOPS on the table when the backup was created.'),
  ),
  'ItemCount?': type(ItemCountSchema).and(
    type('unknown').describe(
      'Number of items in the table. Note that this is an approximate value. ',
    ),
  ),
  'BillingMode?': type(BillingModeSchema).and(
    type('unknown').describe(
      '<p>Controls how you are charged for read and write throughput and how you manage capacity. This setting can be changed later.</p> <ul> <li> <p> <code>PROVISIONED</code> - Sets the read/write capacity mode to <code>PROVISIONED</code>. We recommend using <code>PROVISIONED</code> for predictable workloads.</p> </li> <li> <p> <code>PAY_PER_REQUEST</code> - Sets the read/write capacity mode to <code>PAY_PER_REQUEST</code>. We recommend using <code>PAY_PER_REQUEST</code> for unpredictable workloads. </p> </li> </ul>',
    ),
  ),
}).describe('Contains the details of the table when the backup was created. ')

export type SourceTableDetails = typeof SourceTableDetailsSchema.infer

export const LocalSecondaryIndexInfoSchema = type({
  'IndexName?': type(IndexNameSchema).and(
    type('unknown').describe('Represents the name of the local secondary index.'),
  ),
  'KeySchema?': type(KeySchemaSchema).and(
    type('unknown').describe(
      '<p>The complete key schema for a local secondary index, which consists of one or more pairs of attribute names and key types:</p> <ul> <li> <p> <code>HASH</code> - partition key</p> </li> <li> <p> <code>RANGE</code> - sort key</p> </li> </ul> <note> <p>The partition key of an item is also known as its <i>hash attribute</i>. The term "hash attribute" derives from DynamoDB\'s usage of an internal hash function to evenly distribute data items across partitions, based on their partition key values.</p> <p>The sort key of an item is also known as its <i>range attribute</i>. The term "range attribute" derives from the way DynamoDB stores items with the same partition key physically close together, in sorted order by the sort key value.</p> </note>',
    ),
  ),
  'Projection?': type(ProjectionSchema).and(
    type('unknown').describe(
      'Represents attributes that are copied (projected) from the table into the global secondary index. These are in addition to the primary key attributes and index key attributes, which are automatically projected. ',
    ),
  ),
}).describe(
  'Represents the properties of a local secondary index for the table when the backup was created.',
)

export type LocalSecondaryIndexInfo = typeof LocalSecondaryIndexInfoSchema.infer

export const LocalSecondaryIndexesSchema = type(LocalSecondaryIndexInfoSchema).array()

export type LocalSecondaryIndexes = typeof LocalSecondaryIndexesSchema.infer

export const GlobalSecondaryIndexInfoSchema = type({
  'IndexName?': type(IndexNameSchema).and(
    type('unknown').describe('The name of the global secondary index.'),
  ),
  'KeySchema?': type(KeySchemaSchema).and(
    type('unknown').describe(
      '<p>The complete key schema for a global secondary index, which consists of one or more pairs of attribute names and key types:</p> <ul> <li> <p> <code>HASH</code> - partition key</p> </li> <li> <p> <code>RANGE</code> - sort key</p> </li> </ul> <note> <p>The partition key of an item is also known as its <i>hash attribute</i>. The term "hash attribute" derives from DynamoDB\'s usage of an internal hash function to evenly distribute data items across partitions, based on their partition key values.</p> <p>The sort key of an item is also known as its <i>range attribute</i>. The term "range attribute" derives from the way DynamoDB stores items with the same partition key physically close together, in sorted order by the sort key value.</p> </note>',
    ),
  ),
  'Projection?': type(ProjectionSchema).and(
    type('unknown').describe(
      'Represents attributes that are copied (projected) from the table into the global secondary index. These are in addition to the primary key attributes and index key attributes, which are automatically projected. ',
    ),
  ),
  'ProvisionedThroughput?': type(ProvisionedThroughputSchema).and(
    type('unknown').describe(
      'Represents the provisioned throughput settings for the specified global secondary index. ',
    ),
  ),
}).describe(
  'Represents the properties of a global secondary index for the table when the backup was created.',
)

export type GlobalSecondaryIndexInfo = typeof GlobalSecondaryIndexInfoSchema.infer

export const GlobalSecondaryIndexesSchema = type(GlobalSecondaryIndexInfoSchema).array()

export type GlobalSecondaryIndexes = typeof GlobalSecondaryIndexesSchema.infer

export const TimeToLiveStatusSchema = type("'ENABLING' | 'DISABLING' | 'ENABLED' | 'DISABLED'")

export type TimeToLiveStatus = typeof TimeToLiveStatusSchema.infer

export const TimeToLiveAttributeNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type TimeToLiveAttributeName = typeof TimeToLiveAttributeNameSchema.infer

export const TimeToLiveDescriptionSchema = type({
  'TimeToLiveStatus?': type(TimeToLiveStatusSchema).and(
    type('unknown').describe(' The TTL status for the table.'),
  ),
  'AttributeName?': type(TimeToLiveAttributeNameSchema).and(
    type('unknown').describe(' The name of the TTL attribute for items in the table.'),
  ),
}).describe('The description of the Time to Live (TTL) status on the specified table. ')

export type TimeToLiveDescription = typeof TimeToLiveDescriptionSchema.infer

export const SourceTableFeatureDetailsSchema = type({
  'LocalSecondaryIndexes?': type(LocalSecondaryIndexesSchema).and(
    type('unknown').describe(
      'Represents the LSI properties for the table when the backup was created. It includes the IndexName, KeySchema and Projection for the LSIs on the table at the time of backup. ',
    ),
  ),
  'GlobalSecondaryIndexes?': type(GlobalSecondaryIndexesSchema).and(
    type('unknown').describe(
      'Represents the GSI properties for the table when the backup was created. It includes the IndexName, KeySchema, Projection, and ProvisionedThroughput for the GSIs on the table at the time of backup. ',
    ),
  ),
  'StreamDescription?': type(StreamSpecificationSchema).and(
    type('unknown').describe('Stream settings on the table when the backup was created.'),
  ),
  'TimeToLiveDescription?': type(TimeToLiveDescriptionSchema).and(
    type('unknown').describe('Time to Live settings on the table when the backup was created.'),
  ),
  'SSEDescription?': type(SSEDescriptionSchema).and(
    type('unknown').describe(
      'The description of the server-side encryption status on the table when the backup was created.',
    ),
  ),
}).describe(
  'Contains the details of the features enabled on the table when the backup was created. For example, LSIs, GSIs, streams, TTL. ',
)

export type SourceTableFeatureDetails = typeof SourceTableFeatureDetailsSchema.infer

export const BackupDescriptionSchema = type({
  'BackupDetails?': type(BackupDetailsSchema).and(
    type('unknown').describe('Contains the details of the backup created for the table. '),
  ),
  'SourceTableDetails?': type(SourceTableDetailsSchema).and(
    type('unknown').describe('Contains the details of the table when the backup was created. '),
  ),
  'SourceTableFeatureDetails?': type(SourceTableFeatureDetailsSchema).and(
    type('unknown').describe(
      'Contains the details of the features enabled on the table when the backup was created. For example, LSIs, GSIs, streams, TTL.',
    ),
  ),
}).describe('Contains the description of the backup created for the table.')

export type BackupDescription = typeof BackupDescriptionSchema.infer

export const DeleteBackupOutputSchema = type({
  'BackupDescription?': type(BackupDescriptionSchema).and(
    type('unknown').describe('Contains the description of the backup created for the table.'),
  ),
})

export type DeleteBackupOutput = typeof DeleteBackupOutputSchema.infer

export const DeleteBackupInputSchema = type({
  BackupArn: type(BackupArnSchema).and(
    type('unknown').describe('The ARN associated with the backup.'),
  ),
})

export type DeleteBackupInput = typeof DeleteBackupInputSchema.infer

export const BackupNotFoundExceptionSchema = type('unknown')

export type BackupNotFoundException = typeof BackupNotFoundExceptionSchema.infer

export const DeleteItemOutputSchema = type({
  'Attributes?': type(AttributeMapSchema).and(
    type('unknown').describe(
      'A map of attribute names to <code>AttributeValue</code> objects, representing the item as it appeared before the <code>DeleteItem</code> operation. This map appears in the response only if <code>ReturnValues</code> was specified as <code>ALL_OLD</code> in the request.',
    ),
  ),
  'ConsumedCapacity?': type(ConsumedCapacitySchema).and(
    type('unknown').describe(
      'The capacity units consumed by the <code>DeleteItem</code> operation. The data returned includes the total provisioned throughput consumed, along with statistics for the table and any indexes involved in the operation. <code>ConsumedCapacity</code> is only returned if the <code>ReturnConsumedCapacity</code> parameter was specified. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/ProvisionedThroughputIntro.html">Provisioned Throughput</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
    ),
  ),
  'ItemCollectionMetrics?': type(ItemCollectionMetricsSchema).and(
    type('unknown').describe(
      '<p>Information about item collections, if any, that were affected by the <code>DeleteItem</code> operation. <code>ItemCollectionMetrics</code> is only returned if the <code>ReturnItemCollectionMetrics</code> parameter was specified. If the table does not have any local secondary indexes, this information is not returned in the response.</p> <p>Each <code>ItemCollectionMetrics</code> element consists of:</p> <ul> <li> <p> <code>ItemCollectionKey</code> - The partition key value of the item collection. This is the same as the partition key value of the item itself.</p> </li> <li> <p> <code>SizeEstimateRangeGB</code> - An estimate of item collection size, in gigabytes. This value is a two-element array containing a lower bound and an upper bound for the estimate. The estimate includes the size of all the items in the table, plus the size of all attributes projected into all of the local secondary indexes on that table. Use this estimate to measure whether a local secondary index is approaching its size limit.</p> <p>The estimate is subject to change over time; therefore, do not rely on the precision or accuracy of the estimate.</p> </li> </ul>',
    ),
  ),
}).describe('Represents the output of a <code>DeleteItem</code> operation.')

export type DeleteItemOutput = typeof DeleteItemOutputSchema.infer

export const BooleanObjectSchema = type('boolean')

export type BooleanObject = typeof BooleanObjectSchema.infer

export const ComparisonOperatorSchema = type(
  "'EQ' | 'NE' | 'IN' | 'LE' | 'LT' | 'GE' | 'GT' | 'BETWEEN' | 'NOT_NULL' | 'NULL' | 'CONTAINS' | 'NOT_CONTAINS' | 'BEGINS_WITH'",
)

export type ComparisonOperator = typeof ComparisonOperatorSchema.infer

export const AttributeValueListSchema = type(AttributeValueSchema).array()

export type AttributeValueList = typeof AttributeValueListSchema.infer

export const ExpectedAttributeValueSchema = type({
  'Value?': type(AttributeValueSchema).and(
    type('unknown').describe(
      '<p>Represents the data for the expected attribute.</p> <p>Each attribute value is described as a name-value pair. The name is the data type, and the value is the data itself.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.NamingRulesDataTypes.html#HowItWorks.DataTypes">Data Types</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
    ),
  ),
  'Exists?': type(BooleanObjectSchema).and(
    type('unknown').describe(
      "<p>Causes DynamoDB to evaluate the value before attempting a conditional operation:</p> <ul> <li> <p>If <code>Exists</code> is <code>true</code>, DynamoDB will check to see if that attribute value already exists in the table. If it is found, then the operation succeeds. If it is not found, the operation fails with a <code>ConditionCheckFailedException</code>.</p> </li> <li> <p>If <code>Exists</code> is <code>false</code>, DynamoDB assumes that the attribute value does not exist in the table. If in fact the value does not exist, then the assumption is valid and the operation succeeds. If the value is found, despite the assumption that it does not exist, the operation fails with a <code>ConditionCheckFailedException</code>.</p> </li> </ul> <p>The default setting for <code>Exists</code> is <code>true</code>. If you supply a <code>Value</code> all by itself, DynamoDB assumes the attribute exists: You don't have to set <code>Exists</code> to <code>true</code>, because it is implied.</p> <p>DynamoDB returns a <code>ValidationException</code> if:</p> <ul> <li> <p> <code>Exists</code> is <code>true</code> but there is no <code>Value</code> to check. (You expect a value to exist, but don't specify what that value is.)</p> </li> <li> <p> <code>Exists</code> is <code>false</code> but you also provide a <code>Value</code>. (You cannot expect an attribute to have a value, while also expecting it not to exist.)</p> </li> </ul>",
    ),
  ),
  'ComparisonOperator?': type(ComparisonOperatorSchema).and(
    type('unknown').describe(
      '<p>A comparator for evaluating attributes in the <code>AttributeValueList</code>. For example, equals, greater than, less than, etc.</p> <p>The following comparison operators are available:</p> <p> <code>EQ | NE | LE | LT | GE | GT | NOT_NULL | NULL | CONTAINS | NOT_CONTAINS | BEGINS_WITH | IN | BETWEEN</code> </p> <p>The following are descriptions of each comparison operator.</p> <ul> <li> <p> <code>EQ</code> : Equal. <code>EQ</code> is supported for all data types, including lists and maps.</p> <p> <code>AttributeValueList</code> can contain only one <code>AttributeValue</code> element of type String, Number, Binary, String Set, Number Set, or Binary Set. If an item contains an <code>AttributeValue</code> element of a different type than the one provided in the request, the value does not match. For example, <code>{"S":"6"}</code> does not equal <code>{"N":"6"}</code>. Also, <code>{"N":"6"}</code> does not equal <code>{"NS":["6", "2", "1"]}</code>.</p> <p/> </li> <li> <p> <code>NE</code> : Not equal. <code>NE</code> is supported for all data types, including lists and maps.</p> <p> <code>AttributeValueList</code> can contain only one <code>AttributeValue</code> of type String, Number, Binary, String Set, Number Set, or Binary Set. If an item contains an <code>AttributeValue</code> of a different type than the one provided in the request, the value does not match. For example, <code>{"S":"6"}</code> does not equal <code>{"N":"6"}</code>. Also, <code>{"N":"6"}</code> does not equal <code>{"NS":["6", "2", "1"]}</code>.</p> <p/> </li> <li> <p> <code>LE</code> : Less than or equal. </p> <p> <code>AttributeValueList</code> can contain only one <code>AttributeValue</code> element of type String, Number, or Binary (not a set type). If an item contains an <code>AttributeValue</code> element of a different type than the one provided in the request, the value does not match. For example, <code>{"S":"6"}</code> does not equal <code>{"N":"6"}</code>. Also, <code>{"N":"6"}</code> does not compare to <code>{"NS":["6", "2", "1"]}</code>.</p> <p/> </li> <li> <p> <code>LT</code> : Less than. </p> <p> <code>AttributeValueList</code> can contain only one <code>AttributeValue</code> of type String, Number, or Binary (not a set type). If an item contains an <code>AttributeValue</code> element of a different type than the one provided in the request, the value does not match. For example, <code>{"S":"6"}</code> does not equal <code>{"N":"6"}</code>. Also, <code>{"N":"6"}</code> does not compare to <code>{"NS":["6", "2", "1"]}</code>.</p> <p/> </li> <li> <p> <code>GE</code> : Greater than or equal. </p> <p> <code>AttributeValueList</code> can contain only one <code>AttributeValue</code> element of type String, Number, or Binary (not a set type). If an item contains an <code>AttributeValue</code> element of a different type than the one provided in the request, the value does not match. For example, <code>{"S":"6"}</code> does not equal <code>{"N":"6"}</code>. Also, <code>{"N":"6"}</code> does not compare to <code>{"NS":["6", "2", "1"]}</code>.</p> <p/> </li> <li> <p> <code>GT</code> : Greater than. </p> <p> <code>AttributeValueList</code> can contain only one <code>AttributeValue</code> element of type String, Number, or Binary (not a set type). If an item contains an <code>AttributeValue</code> element of a different type than the one provided in the request, the value does not match. For example, <code>{"S":"6"}</code> does not equal <code>{"N":"6"}</code>. Also, <code>{"N":"6"}</code> does not compare to <code>{"NS":["6", "2", "1"]}</code>.</p> <p/> </li> <li> <p> <code>NOT_NULL</code> : The attribute exists. <code>NOT_NULL</code> is supported for all data types, including lists and maps.</p> <note> <p>This operator tests for the existence of an attribute, not its data type. If the data type of attribute "<code>a</code>" is null, and you evaluate it using <code>NOT_NULL</code>, the result is a Boolean <code>true</code>. This result is because the attribute "<code>a</code>" exists; its data type is not relevant to the <code>NOT_NULL</code> comparison operator.</p> </note> </li> <li> <p> <code>NULL</code> : The attribute does not exist. <code>NULL</code> is supported for all data types, including lists and maps.</p> <note> <p>This operator tests for the nonexistence of an attribute, not its data type. If the data type of attribute "<code>a</code>" is null, and you evaluate it using <code>NULL</code>, the result is a Boolean <code>false</code>. This is because the attribute "<code>a</code>" exists; its data type is not relevant to the <code>NULL</code> comparison operator.</p> </note> </li> <li> <p> <code>CONTAINS</code> : Checks for a subsequence, or value in a set.</p> <p> <code>AttributeValueList</code> can contain only one <code>AttributeValue</code> element of type String, Number, or Binary (not a set type). If the target attribute of the comparison is of type String, then the operator checks for a substring match. If the target attribute of the comparison is of type Binary, then the operator looks for a subsequence of the target that matches the input. If the target attribute of the comparison is a set ("<code>SS</code>", "<code>NS</code>", or "<code>BS</code>"), then the operator evaluates to true if it finds an exact match with any member of the set.</p> <p>CONTAINS is supported for lists: When evaluating "<code>a CONTAINS b</code>", "<code>a</code>" can be a list; however, "<code>b</code>" cannot be a set, a map, or a list.</p> </li> <li> <p> <code>NOT_CONTAINS</code> : Checks for absence of a subsequence, or absence of a value in a set.</p> <p> <code>AttributeValueList</code> can contain only one <code>AttributeValue</code> element of type String, Number, or Binary (not a set type). If the target attribute of the comparison is a String, then the operator checks for the absence of a substring match. If the target attribute of the comparison is Binary, then the operator checks for the absence of a subsequence of the target that matches the input. If the target attribute of the comparison is a set ("<code>SS</code>", "<code>NS</code>", or "<code>BS</code>"), then the operator evaluates to true if it <i>does not</i> find an exact match with any member of the set.</p> <p>NOT_CONTAINS is supported for lists: When evaluating "<code>a NOT CONTAINS b</code>", "<code>a</code>" can be a list; however, "<code>b</code>" cannot be a set, a map, or a list.</p> </li> <li> <p> <code>BEGINS_WITH</code> : Checks for a prefix. </p> <p> <code>AttributeValueList</code> can contain only one <code>AttributeValue</code> of type String or Binary (not a Number or a set type). The target attribute of the comparison must be of type String or Binary (not a Number or a set type).</p> <p/> </li> <li> <p> <code>IN</code> : Checks for matching elements in a list.</p> <p> <code>AttributeValueList</code> can contain one or more <code>AttributeValue</code> elements of type String, Number, or Binary. These attributes are compared against an existing attribute of an item. If any elements of the input are equal to the item attribute, the expression evaluates to true.</p> </li> <li> <p> <code>BETWEEN</code> : Greater than or equal to the first value, and less than or equal to the second value. </p> <p> <code>AttributeValueList</code> must contain two <code>AttributeValue</code> elements of the same type, either String, Number, or Binary (not a set type). A target attribute matches if the target value is greater than, or equal to, the first element and less than, or equal to, the second element. If an item contains an <code>AttributeValue</code> element of a different type than the one provided in the request, the value does not match. For example, <code>{"S":"6"}</code> does not compare to <code>{"N":"6"}</code>. Also, <code>{"N":"6"}</code> does not compare to <code>{"NS":["6", "2", "1"]}</code> </p> </li> </ul>',
    ),
  ),
  'AttributeValueList?': type(AttributeValueListSchema).and(
    type('unknown').describe(
      '<p>One or more values to evaluate against the supplied attribute. The number of values in the list depends on the <code>ComparisonOperator</code> being used.</p> <p>For type Number, value comparisons are numeric.</p> <p>String value comparisons for greater than, equals, or less than are based on ASCII character code values. For example, <code>a</code> is greater than <code>A</code>, and <code>a</code> is greater than <code>B</code>. For a list of code values, see <a href="http://en.wikipedia.org/wiki/ASCII#ASCII_printable_characters">http://en.wikipedia.org/wiki/ASCII#ASCII_printable_characters</a>.</p> <p>For Binary, DynamoDB treats each byte of the binary data as unsigned when it compares binary values.</p> <p>For information on specifying data types in JSON, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/DataFormat.html">JSON Data Format</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
    ),
  ),
}).describe(
  '<p>Represents a condition to be compared with an attribute value. This condition can be used with <code>DeleteItem</code>, <code>PutItem</code>, or <code>UpdateItem</code> operations; if the comparison evaluates to true, the operation succeeds; if not, the operation fails. You can use <code>ExpectedAttributeValue</code> in one of two different ways:</p> <ul> <li> <p>Use <code>AttributeValueList</code> to specify one or more values to compare against an attribute. Use <code>ComparisonOperator</code> to specify how you want to perform the comparison. If the comparison evaluates to true, then the conditional operation succeeds.</p> </li> <li> <p>Use <code>Value</code> to specify a value that DynamoDB will compare against an attribute. If the values match, then <code>ExpectedAttributeValue</code> evaluates to true and the conditional operation succeeds. Optionally, you can also set <code>Exists</code> to false, indicating that you <i>do not</i> expect to find the attribute value in the table. In this case, the conditional operation succeeds only if the comparison evaluates to false.</p> </li> </ul> <p> <code>Value</code> and <code>Exists</code> are incompatible with <code>AttributeValueList</code> and <code>ComparisonOperator</code>. Note that if you use both sets of parameters at once, DynamoDB will return a <code>ValidationException</code> exception.</p>',
)

export type ExpectedAttributeValue = typeof ExpectedAttributeValueSchema.infer

export const ExpectedAttributeMapSchema = type({ '[string]': ExpectedAttributeValueSchema })

export type ExpectedAttributeMap = typeof ExpectedAttributeMapSchema.infer

export const ConditionalOperatorSchema = type("'AND' | 'OR'")

export type ConditionalOperator = typeof ConditionalOperatorSchema.infer

export const ReturnValueSchema = type(
  "'NONE' | 'ALL_OLD' | 'UPDATED_OLD' | 'ALL_NEW' | 'UPDATED_NEW'",
)

export type ReturnValue = typeof ReturnValueSchema.infer

export const ConditionExpressionSchema = type('string')

export type ConditionExpression = typeof ConditionExpressionSchema.infer

export const ExpressionAttributeValueMapSchema = type({ '[string]': AttributeValueSchema })

export type ExpressionAttributeValueMap = typeof ExpressionAttributeValueMapSchema.infer

export const DeleteItemInputSchema = type({
  TableName: type(TableNameSchema).and(
    type('unknown').describe('The name of the table from which to delete the item.'),
  ),
  Key: type(KeySchema).and(
    type('unknown').describe(
      '<p>A map of attribute names to <code>AttributeValue</code> objects, representing the primary key of the item to delete.</p> <p>For the primary key, you must provide all of the key attributes. For example, with a simple primary key, you only need to provide a value for the partition key. For a composite primary key, you must provide values for both the partition key and the sort key.</p>',
    ),
  ),
  'Expected?': type(ExpectedAttributeMapSchema).and(
    type('unknown').describe(
      'This is a legacy parameter. Use <code>ConditionExpression</code> instead. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/LegacyConditionalParameters.Expected.html">Expected</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
    ),
  ),
  'ConditionalOperator?': type(ConditionalOperatorSchema).and(
    type('unknown').describe(
      'This is a legacy parameter. Use <code>ConditionExpression</code> instead. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/LegacyConditionalParameters.ConditionalOperator.html">ConditionalOperator</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
    ),
  ),
  'ReturnValues?': type(ReturnValueSchema).and(
    type('unknown').describe(
      '<p>Use <code>ReturnValues</code> if you want to get the item attributes as they appeared before they were deleted. For <code>DeleteItem</code>, the valid values are:</p> <ul> <li> <p> <code>NONE</code> - If <code>ReturnValues</code> is not specified, or if its value is <code>NONE</code>, then nothing is returned. (This setting is the default for <code>ReturnValues</code>.)</p> </li> <li> <p> <code>ALL_OLD</code> - The content of the old item is returned.</p> </li> </ul> <p>There is no additional cost associated with requesting a return value aside from the small network and processing overhead of receiving a larger response. No read capacity units are consumed.</p> <note> <p>The <code>ReturnValues</code> parameter is used by several DynamoDB operations; however, <code>DeleteItem</code> does not recognize any values other than <code>NONE</code> or <code>ALL_OLD</code>.</p> </note>',
    ),
  ),
  'ReturnConsumedCapacity?': ReturnConsumedCapacitySchema,
  'ReturnItemCollectionMetrics?': type(ReturnItemCollectionMetricsSchema).and(
    type('unknown').describe(
      'Determines whether item collection metrics are returned. If set to <code>SIZE</code>, the response includes statistics about item collections, if any, that were modified during the operation are returned in the response. If set to <code>NONE</code> (the default), no statistics are returned.',
    ),
  ),
  'ConditionExpression?': type(ConditionExpressionSchema).and(
    type('unknown').describe(
      '<p>A condition that must be satisfied in order for a conditional <code>DeleteItem</code> to succeed.</p> <p>An expression can contain any of the following:</p> <ul> <li> <p>Functions: <code>attribute_exists | attribute_not_exists | attribute_type | contains | begins_with | size</code> </p> <p>These function names are case-sensitive.</p> </li> <li> <p>Comparison operators: <code>= | &lt;&gt; | &lt; | &gt; | &lt;= | &gt;= | BETWEEN | IN </code> </p> </li> <li> <p> Logical operators: <code>AND | OR | NOT</code> </p> </li> </ul> <p>For more information about condition expressions, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.SpecifyingConditions.html">Condition Expressions</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
    ),
  ),
  'ExpressionAttributeNames?': type(ExpressionAttributeNameMapSchema).and(
    type('unknown').describe(
      '<p>One or more substitution tokens for attribute names in an expression. The following are some use cases for using <code>ExpressionAttributeNames</code>:</p> <ul> <li> <p>To access an attribute whose name conflicts with a DynamoDB reserved word.</p> </li> <li> <p>To create a placeholder for repeating occurrences of an attribute name in an expression.</p> </li> <li> <p>To prevent special characters in an attribute name from being misinterpreted in an expression.</p> </li> </ul> <p>Use the <b>#</b> character in an expression to dereference an attribute name. For example, consider the following attribute name:</p> <ul> <li> <p> <code>Percentile</code> </p> </li> </ul> <p>The name of this attribute conflicts with a reserved word, so it cannot be used directly in an expression. (For the complete list of reserved words, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/ReservedWords.html">Reserved Words</a> in the <i>Amazon DynamoDB Developer Guide</i>). To work around this, you could specify the following for <code>ExpressionAttributeNames</code>:</p> <ul> <li> <p> <code>{"#P":"Percentile"}</code> </p> </li> </ul> <p>You could then use this substitution in an expression, as in this example:</p> <ul> <li> <p> <code>#P = :val</code> </p> </li> </ul> <note> <p>Tokens that begin with the <b>:</b> character are <i>expression attribute values</i>, which are placeholders for the actual value at runtime.</p> </note> <p>For more information on expression attribute names, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.AccessingItemAttributes.html">Specifying Item Attributes</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
    ),
  ),
  'ExpressionAttributeValues?': type(ExpressionAttributeValueMapSchema).and(
    type('unknown').describe(
      '<p>One or more values that can be substituted in an expression.</p> <p>Use the <b>:</b> (colon) character in an expression to dereference an attribute value. For example, suppose that you wanted to check whether the value of the <i>ProductStatus</i> attribute was one of the following: </p> <p> <code>Available | Backordered | Discontinued</code> </p> <p>You would first need to specify <code>ExpressionAttributeValues</code> as follows:</p> <p> <code>{ ":avail":{"S":"Available"}, ":back":{"S":"Backordered"}, ":disc":{"S":"Discontinued"} }</code> </p> <p>You could then use these values in an expression, such as this:</p> <p> <code>ProductStatus IN (:avail, :back, :disc)</code> </p> <p>For more information on expression attribute values, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.SpecifyingConditions.html">Condition Expressions</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
    ),
  ),
  'ReturnValuesOnConditionCheckFailure?': type(ReturnValuesOnConditionCheckFailureSchema).and(
    type('unknown').describe(
      '<p>An optional parameter that returns the item attributes for a <code>DeleteItem</code> operation that failed a condition check.</p> <p>There is no additional cost associated with requesting a return value aside from the small network and processing overhead of receiving a larger response. No read capacity units are consumed.</p>',
    ),
  ),
}).describe('Represents the input of a <code>DeleteItem</code> operation.')

export type DeleteItemInput = typeof DeleteItemInputSchema.infer

export const ConditionalCheckFailedExceptionSchema = type('unknown')

export type ConditionalCheckFailedException = typeof ConditionalCheckFailedExceptionSchema.infer

export const TransactionConflictExceptionSchema = type('unknown')

export type TransactionConflictException = typeof TransactionConflictExceptionSchema.infer

export const DeleteTableOutputSchema = type({
  'TableDescription?': type(TableDescriptionSchema).and(
    type('unknown').describe('Represents the properties of a table.'),
  ),
}).describe('Represents the output of a <code>DeleteTable</code> operation.')

export type DeleteTableOutput = typeof DeleteTableOutputSchema.infer

export const DeleteTableInputSchema = type({
  TableName: type(TableNameSchema).and(
    type('unknown').describe('The name of the table to delete.'),
  ),
}).describe('Represents the input of a <code>DeleteTable</code> operation.')

export type DeleteTableInput = typeof DeleteTableInputSchema.infer

export const DescribeBackupOutputSchema = type({
  'BackupDescription?': type(BackupDescriptionSchema).and(
    type('unknown').describe('Contains the description of the backup created for the table.'),
  ),
})

export type DescribeBackupOutput = typeof DescribeBackupOutputSchema.infer

export const DescribeBackupInputSchema = type({
  BackupArn: type(BackupArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) associated with the backup.'),
  ),
})

export type DescribeBackupInput = typeof DescribeBackupInputSchema.infer

export const ContinuousBackupsStatusSchema = type("'ENABLED' | 'DISABLED'")

export type ContinuousBackupsStatus = typeof ContinuousBackupsStatusSchema.infer

export const PointInTimeRecoveryStatusSchema = type("'ENABLED' | 'DISABLED'")

export type PointInTimeRecoveryStatus = typeof PointInTimeRecoveryStatusSchema.infer

export const PointInTimeRecoveryDescriptionSchema = type({
  'PointInTimeRecoveryStatus?': type(PointInTimeRecoveryStatusSchema).and(
    type('unknown').describe(
      '<p>The current state of point in time recovery:</p> <ul> <li> <p> <code>ENABLED</code> - Point in time recovery is enabled.</p> </li> <li> <p> <code>DISABLED</code> - Point in time recovery is disabled.</p> </li> </ul>',
    ),
  ),
  'EarliestRestorableDateTime?': type(DateSchema).and(
    type('unknown').describe(
      'Specifies the earliest point in time you can restore your table to. You can restore your table to any point in time during the last 35 days. ',
    ),
  ),
  'LatestRestorableDateTime?': type(DateSchema).and(
    type('unknown').describe(
      ' <code>LatestRestorableDateTime</code> is typically 5 minutes before the current time. ',
    ),
  ),
}).describe('The description of the point in time settings applied to the table.')

export type PointInTimeRecoveryDescription = typeof PointInTimeRecoveryDescriptionSchema.infer

export const ContinuousBackupsDescriptionSchema = type({
  ContinuousBackupsStatus: type(ContinuousBackupsStatusSchema).and(
    type('unknown').describe(
      ' <code>ContinuousBackupsStatus</code> can be one of the following states: ENABLED, DISABLED',
    ),
  ),
  'PointInTimeRecoveryDescription?': type(PointInTimeRecoveryDescriptionSchema).and(
    type('unknown').describe(
      'The description of the point in time recovery settings applied to the table.',
    ),
  ),
}).describe('Represents the continuous backups and point in time recovery settings on the table.')

export type ContinuousBackupsDescription = typeof ContinuousBackupsDescriptionSchema.infer

export const DescribeContinuousBackupsOutputSchema = type({
  'ContinuousBackupsDescription?': type(ContinuousBackupsDescriptionSchema).and(
    type('unknown').describe(
      'Represents the continuous backups and point in time recovery settings on the table.',
    ),
  ),
})

export type DescribeContinuousBackupsOutput = typeof DescribeContinuousBackupsOutputSchema.infer

export const DescribeContinuousBackupsInputSchema = type({
  TableName: type(TableNameSchema).and(
    type('unknown').describe(
      'Name of the table for which the customer wants to check the continuous backups and point in time recovery settings.',
    ),
  ),
})

export type DescribeContinuousBackupsInput = typeof DescribeContinuousBackupsInputSchema.infer

export const ContributorInsightsRuleSchema = type('string').and(
  /[A-Za-z0-9][A-Za-z0-9\-\_\.]{0,126}[A-Za-z0-9]/,
)

export type ContributorInsightsRule = typeof ContributorInsightsRuleSchema.infer

export const ContributorInsightsRuleListSchema = type(ContributorInsightsRuleSchema).array()

export type ContributorInsightsRuleList = typeof ContributorInsightsRuleListSchema.infer

export const ContributorInsightsStatusSchema = type(
  "'ENABLING' | 'ENABLED' | 'DISABLING' | 'DISABLED' | 'FAILED'",
)

export type ContributorInsightsStatus = typeof ContributorInsightsStatusSchema.infer

export const LastUpdateDateTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type LastUpdateDateTime = typeof LastUpdateDateTimeSchema.infer

export const ExceptionNameSchema = type('string')

export type ExceptionName = typeof ExceptionNameSchema.infer

export const ExceptionDescriptionSchema = type('string')

export type ExceptionDescription = typeof ExceptionDescriptionSchema.infer

export const FailureExceptionSchema = type({
  'ExceptionName?': type(ExceptionNameSchema).and(type('unknown').describe('Exception name.')),
  'ExceptionDescription?': type(ExceptionDescriptionSchema).and(
    type('unknown').describe('Description of the failure.'),
  ),
}).describe('Represents a failure a contributor insights operation.')

export type FailureException = typeof FailureExceptionSchema.infer

export const DescribeContributorInsightsOutputSchema = type({
  'TableName?': type(TableNameSchema).and(
    type('unknown').describe('The name of the table being described.'),
  ),
  'IndexName?': type(IndexNameSchema).and(
    type('unknown').describe('The name of the global secondary index being described.'),
  ),
  'ContributorInsightsRuleList?': type(ContributorInsightsRuleListSchema).and(
    type('unknown').describe('List of names of the associated contributor insights rules.'),
  ),
  'ContributorInsightsStatus?': type(ContributorInsightsStatusSchema).and(
    type('unknown').describe('Current status of contributor insights.'),
  ),
  'LastUpdateDateTime?': type(LastUpdateDateTimeSchema).and(
    type('unknown').describe('Timestamp of the last time the status was changed.'),
  ),
  'FailureException?': type(FailureExceptionSchema).and(
    type('unknown').describe(
      '<p>Returns information about the last failure that was encountered.</p> <p>The most common exceptions for a FAILED status are:</p> <ul> <li> <p>LimitExceededException - Per-account Amazon CloudWatch Contributor Insights rule limit reached. Please disable Contributor Insights for other tables/indexes OR disable Contributor Insights rules before retrying.</p> </li> <li> <p>AccessDeniedException - Amazon CloudWatch Contributor Insights rules cannot be modified due to insufficient permissions.</p> </li> <li> <p>AccessDeniedException - Failed to create service-linked role for Contributor Insights due to insufficient permissions.</p> </li> <li> <p>InternalServerError - Failed to create Amazon CloudWatch Contributor Insights rules. Please retry request.</p> </li> </ul>',
    ),
  ),
})

export type DescribeContributorInsightsOutput = typeof DescribeContributorInsightsOutputSchema.infer

export const DescribeContributorInsightsInputSchema = type({
  TableName: type(TableNameSchema).and(
    type('unknown').describe('The name of the table to describe.'),
  ),
  'IndexName?': type(IndexNameSchema).and(
    type('unknown').describe('The name of the global secondary index to describe, if applicable.'),
  ),
})

export type DescribeContributorInsightsInput = typeof DescribeContributorInsightsInputSchema.infer

export const LongSchema = type('number.integer')

export type Long = typeof LongSchema.infer

export const EndpointSchema = type({
  Address: type(StringSchema).and(type('unknown').describe('IP address of the endpoint.')),
  CachePeriodInMinutes: type(LongSchema).and(
    type('unknown').describe('Endpoint cache time to live (TTL) value.'),
  ),
}).describe('An endpoint information details.')

export type Endpoint = typeof EndpointSchema.infer

export const EndpointsSchema = type(EndpointSchema).array()

export type Endpoints = typeof EndpointsSchema.infer

export const DescribeEndpointsResponseSchema = type({
  Endpoints: type(EndpointsSchema).and(type('unknown').describe('List of endpoints.')),
})

export type DescribeEndpointsResponse = typeof DescribeEndpointsResponseSchema.infer

export const DescribeEndpointsRequestSchema = type({})

export type DescribeEndpointsRequest = typeof DescribeEndpointsRequestSchema.infer

export const ExportArnSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 37 || ctx.mustBe('at least 37 characters'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type ExportArn = typeof ExportArnSchema.infer

export const ExportStatusSchema = type("'IN_PROGRESS' | 'COMPLETED' | 'FAILED'")

export type ExportStatus = typeof ExportStatusSchema.infer

export const ExportStartTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type ExportStartTime = typeof ExportStartTimeSchema.infer

export const ExportEndTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type ExportEndTime = typeof ExportEndTimeSchema.infer

export const ExportManifestSchema = type('string')

export type ExportManifest = typeof ExportManifestSchema.infer

export const ExportTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type ExportTime = typeof ExportTimeSchema.infer

export const ClientTokenSchema = type('string').and(/^[^\$]+$/)

export type ClientToken = typeof ClientTokenSchema.infer

export const S3BucketSchema = type('string')
  .and(/^[a-z0-9A-Z]+[\.\-\w]*[a-z0-9A-Z]+$/)
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type S3Bucket = typeof S3BucketSchema.infer

export const S3BucketOwnerSchema = type('string').and(/[0-9]{12}/)

export type S3BucketOwner = typeof S3BucketOwnerSchema.infer

export const S3PrefixSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
)

export type S3Prefix = typeof S3PrefixSchema.infer

export const S3SseAlgorithmSchema = type("'AES256' | 'KMS'")

export type S3SseAlgorithm = typeof S3SseAlgorithmSchema.infer

export const S3SseKmsKeyIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type S3SseKmsKeyId = typeof S3SseKmsKeyIdSchema.infer

export const FailureCodeSchema = type('string')

export type FailureCode = typeof FailureCodeSchema.infer

export const FailureMessageSchema = type('string')

export type FailureMessage = typeof FailureMessageSchema.infer

export const ExportFormatSchema = type("'DYNAMODB_JSON' | 'ION'")

export type ExportFormat = typeof ExportFormatSchema.infer

export const BilledSizeBytesSchema = type('number.integer >= 0')

export type BilledSizeBytes = typeof BilledSizeBytesSchema.infer

export const ExportDescriptionSchema = type({
  'ExportArn?': type(ExportArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the table export.'),
  ),
  'ExportStatus?': type(ExportStatusSchema).and(
    type('unknown').describe(
      'Export can be in one of the following states: IN_PROGRESS, COMPLETED, or FAILED.',
    ),
  ),
  'StartTime?': type(ExportStartTimeSchema).and(
    type('unknown').describe('The time at which the export task began.'),
  ),
  'EndTime?': type(ExportEndTimeSchema).and(
    type('unknown').describe('The time at which the export task completed.'),
  ),
  'ExportManifest?': type(ExportManifestSchema).and(
    type('unknown').describe('The name of the manifest file for the export task.'),
  ),
  'TableArn?': type(TableArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the table that was exported.'),
  ),
  'TableId?': type(TableIdSchema).and(
    type('unknown').describe('Unique ID of the table that was exported.'),
  ),
  'ExportTime?': type(ExportTimeSchema).and(
    type('unknown').describe('Point in time from which table data was exported.'),
  ),
  'ClientToken?': type(ClientTokenSchema).and(
    type('unknown').describe(
      'The client token that was provided for the export task. A client token makes calls to <code>ExportTableToPointInTimeInput</code> idempotent, meaning that multiple identical calls have the same effect as one single call.',
    ),
  ),
  'S3Bucket?': type(S3BucketSchema).and(
    type('unknown').describe('The name of the Amazon S3 bucket containing the export.'),
  ),
  'S3BucketOwner?': type(S3BucketOwnerSchema).and(
    type('unknown').describe(
      'The ID of the Amazon Web Services account that owns the bucket containing the export.',
    ),
  ),
  'S3Prefix?': type(S3PrefixSchema).and(
    type('unknown').describe(
      'The Amazon S3 bucket prefix used as the file name and path of the exported snapshot.',
    ),
  ),
  'S3SseAlgorithm?': type(S3SseAlgorithmSchema).and(
    type('unknown').describe(
      '<p>Type of encryption used on the bucket where export data is stored. Valid values for <code>S3SseAlgorithm</code> are:</p> <ul> <li> <p> <code>AES256</code> - server-side encryption with Amazon S3 managed keys</p> </li> <li> <p> <code>KMS</code> - server-side encryption with KMS managed keys</p> </li> </ul>',
    ),
  ),
  'S3SseKmsKeyId?': type(S3SseKmsKeyIdSchema).and(
    type('unknown').describe(
      'The ID of the KMS managed key used to encrypt the S3 bucket where export data is stored (if applicable).',
    ),
  ),
  'FailureCode?': type(FailureCodeSchema).and(
    type('unknown').describe('Status code for the result of the failed export.'),
  ),
  'FailureMessage?': type(FailureMessageSchema).and(
    type('unknown').describe('Export failure reason description.'),
  ),
  'ExportFormat?': type(ExportFormatSchema).and(
    type('unknown').describe(
      'The format of the exported data. Valid values for <code>ExportFormat</code> are <code>DYNAMODB_JSON</code> or <code>ION</code>.',
    ),
  ),
  'BilledSizeBytes?': type(BilledSizeBytesSchema).and(
    type('unknown').describe('The billable size of the table export.'),
  ),
  'ItemCount?': type(ItemCountSchema).and(
    type('unknown').describe('The number of items exported.'),
  ),
}).describe('Represents the properties of the exported table.')

export type ExportDescription = typeof ExportDescriptionSchema.infer

export const DescribeExportOutputSchema = type({
  'ExportDescription?': type(ExportDescriptionSchema).and(
    type('unknown').describe('Represents the properties of the export.'),
  ),
})

export type DescribeExportOutput = typeof DescribeExportOutputSchema.infer

export const DescribeExportInputSchema = type({
  ExportArn: type(ExportArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) associated with the export.'),
  ),
})

export type DescribeExportInput = typeof DescribeExportInputSchema.infer

export const ExportNotFoundExceptionSchema = type('unknown')

export type ExportNotFoundException = typeof ExportNotFoundExceptionSchema.infer

export const DescribeGlobalTableOutputSchema = type({
  'GlobalTableDescription?': type(GlobalTableDescriptionSchema).and(
    type('unknown').describe('Contains the details of the global table.'),
  ),
})

export type DescribeGlobalTableOutput = typeof DescribeGlobalTableOutputSchema.infer

export const DescribeGlobalTableInputSchema = type({
  GlobalTableName: type(TableNameSchema).and(
    type('unknown').describe('The name of the global table.'),
  ),
})

export type DescribeGlobalTableInput = typeof DescribeGlobalTableInputSchema.infer

export const GlobalTableNotFoundExceptionSchema = type('unknown')

export type GlobalTableNotFoundException = typeof GlobalTableNotFoundExceptionSchema.infer

export const AutoScalingPolicyNameSchema = type('string')
  .and(/\p{Print}+/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type AutoScalingPolicyName = typeof AutoScalingPolicyNameSchema.infer

export const IntegerObjectSchema = type('number.integer')

export type IntegerObject = typeof IntegerObjectSchema.infer

export const DoubleObjectSchema = type('number')

export type DoubleObject = typeof DoubleObjectSchema.infer

export const AutoScalingTargetTrackingScalingPolicyConfigurationDescriptionSchema = type({
  'DisableScaleIn?': type(BooleanObjectSchema).and(
    type('unknown').describe(
      "Indicates whether scale in by the target tracking policy is disabled. If the value is true, scale in is disabled and the target tracking policy won't remove capacity from the scalable resource. Otherwise, scale in is enabled and the target tracking policy can remove capacity from the scalable resource. The default value is false.",
    ),
  ),
  'ScaleInCooldown?': type(IntegerObjectSchema).and(
    type('unknown').describe(
      "The amount of time, in seconds, after a scale in activity completes before another scale in activity can start. The cooldown period is used to block subsequent scale in requests until it has expired. You should scale in conservatively to protect your application's availability. However, if another alarm triggers a scale out policy during the cooldown period after a scale-in, application auto scaling scales out your scalable target immediately. ",
    ),
  ),
  'ScaleOutCooldown?': type(IntegerObjectSchema).and(
    type('unknown').describe(
      'The amount of time, in seconds, after a scale out activity completes before another scale out activity can start. While the cooldown period is in effect, the capacity that has been added by the previous scale out event that initiated the cooldown is calculated as part of the desired capacity for the next scale out. You should continuously (but not excessively) scale out.',
    ),
  ),
  TargetValue: type(DoubleObjectSchema).and(
    type('unknown').describe(
      'The target value for the metric. The range is 8.515920e-109 to 1.174271e+108 (Base 10) or 2e-360 to 2e360 (Base 2).',
    ),
  ),
}).describe('Represents the properties of a target tracking scaling policy.')

export type AutoScalingTargetTrackingScalingPolicyConfigurationDescription =
  typeof AutoScalingTargetTrackingScalingPolicyConfigurationDescriptionSchema.infer

export const AutoScalingPolicyDescriptionSchema = type({
  'PolicyName?': type(AutoScalingPolicyNameSchema).and(
    type('unknown').describe('The name of the scaling policy.'),
  ),
  'TargetTrackingScalingPolicyConfiguration?': type(
    AutoScalingTargetTrackingScalingPolicyConfigurationDescriptionSchema,
  ).and(type('unknown').describe('Represents a target tracking scaling policy configuration.')),
}).describe('Represents the properties of the scaling policy.')

export type AutoScalingPolicyDescription = typeof AutoScalingPolicyDescriptionSchema.infer

export const AutoScalingPolicyDescriptionListSchema = type(
  AutoScalingPolicyDescriptionSchema,
).array()

export type AutoScalingPolicyDescriptionList = typeof AutoScalingPolicyDescriptionListSchema.infer

export const AutoScalingSettingsDescriptionSchema = type({
  'MinimumUnits?': type(PositiveLongObjectSchema).and(
    type('unknown').describe(
      'The minimum capacity units that a global table or global secondary index should be scaled down to.',
    ),
  ),
  'MaximumUnits?': type(PositiveLongObjectSchema).and(
    type('unknown').describe(
      'The maximum capacity units that a global table or global secondary index should be scaled up to.',
    ),
  ),
  'AutoScalingDisabled?': type(BooleanObjectSchema).and(
    type('unknown').describe(
      'Disabled auto scaling for this global table or global secondary index.',
    ),
  ),
  'AutoScalingRoleArn?': type(StringSchema).and(
    type('unknown').describe('Role ARN used for configuring the auto scaling policy.'),
  ),
  'ScalingPolicies?': type(AutoScalingPolicyDescriptionListSchema).and(
    type('unknown').describe('Information about the scaling policies.'),
  ),
}).describe('Represents the auto scaling settings for a global table or global secondary index.')

export type AutoScalingSettingsDescription = typeof AutoScalingSettingsDescriptionSchema.infer

export const ReplicaGlobalSecondaryIndexSettingsDescriptionSchema = type({
  IndexName: type(IndexNameSchema).and(
    type('unknown').describe(
      'The name of the global secondary index. The name must be unique among all other indexes on this table.',
    ),
  ),
  'IndexStatus?': type(IndexStatusSchema).and(
    type('unknown').describe(
      '<p> The current status of the global secondary index:</p> <ul> <li> <p> <code>CREATING</code> - The global secondary index is being created.</p> </li> <li> <p> <code>UPDATING</code> - The global secondary index is being updated.</p> </li> <li> <p> <code>DELETING</code> - The global secondary index is being deleted.</p> </li> <li> <p> <code>ACTIVE</code> - The global secondary index is ready for use.</p> </li> </ul>',
    ),
  ),
  'ProvisionedReadCapacityUnits?': type(PositiveLongObjectSchema).and(
    type('unknown').describe(
      'The maximum number of strongly consistent reads consumed per second before DynamoDB returns a <code>ThrottlingException</code>.',
    ),
  ),
  'ProvisionedReadCapacityAutoScalingSettings?': type(AutoScalingSettingsDescriptionSchema).and(
    type('unknown').describe(
      "Auto scaling settings for a global secondary index replica's read capacity units.",
    ),
  ),
  'ProvisionedWriteCapacityUnits?': type(PositiveLongObjectSchema).and(
    type('unknown').describe(
      'The maximum number of writes consumed per second before DynamoDB returns a <code>ThrottlingException</code>.',
    ),
  ),
  'ProvisionedWriteCapacityAutoScalingSettings?': type(AutoScalingSettingsDescriptionSchema).and(
    type('unknown').describe(
      "Auto scaling settings for a global secondary index replica's write capacity units.",
    ),
  ),
}).describe('Represents the properties of a global secondary index.')

export type ReplicaGlobalSecondaryIndexSettingsDescription =
  typeof ReplicaGlobalSecondaryIndexSettingsDescriptionSchema.infer

export const ReplicaGlobalSecondaryIndexSettingsDescriptionListSchema = type(
  ReplicaGlobalSecondaryIndexSettingsDescriptionSchema,
).array()

export type ReplicaGlobalSecondaryIndexSettingsDescriptionList =
  typeof ReplicaGlobalSecondaryIndexSettingsDescriptionListSchema.infer

export const ReplicaSettingsDescriptionSchema = type({
  RegionName: type(RegionNameSchema).and(
    type('unknown').describe('The Region name of the replica.'),
  ),
  'ReplicaStatus?': type(ReplicaStatusSchema).and(
    type('unknown').describe(
      '<p>The current state of the Region:</p> <ul> <li> <p> <code>CREATING</code> - The Region is being created.</p> </li> <li> <p> <code>UPDATING</code> - The Region is being updated.</p> </li> <li> <p> <code>DELETING</code> - The Region is being deleted.</p> </li> <li> <p> <code>ACTIVE</code> - The Region is ready for use.</p> </li> </ul>',
    ),
  ),
  'ReplicaBillingModeSummary?': type(BillingModeSummarySchema).and(
    type('unknown').describe('The read/write capacity mode of the replica.'),
  ),
  'ReplicaProvisionedReadCapacityUnits?': type(NonNegativeLongObjectSchema).and(
    type('unknown').describe(
      'The maximum number of strongly consistent reads consumed per second before DynamoDB returns a <code>ThrottlingException</code>. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/WorkingWithTables.html#ProvisionedThroughput">Specifying Read and Write Requirements</a> in the <i>Amazon DynamoDB Developer Guide</i>. ',
    ),
  ),
  'ReplicaProvisionedReadCapacityAutoScalingSettings?': type(
    AutoScalingSettingsDescriptionSchema,
  ).and(
    type('unknown').describe(
      "Auto scaling settings for a global table replica's read capacity units.",
    ),
  ),
  'ReplicaProvisionedWriteCapacityUnits?': type(NonNegativeLongObjectSchema).and(
    type('unknown').describe(
      'The maximum number of writes consumed per second before DynamoDB returns a <code>ThrottlingException</code>. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/WorkingWithTables.html#ProvisionedThroughput">Specifying Read and Write Requirements</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
    ),
  ),
  'ReplicaProvisionedWriteCapacityAutoScalingSettings?': type(
    AutoScalingSettingsDescriptionSchema,
  ).and(
    type('unknown').describe(
      "Auto scaling settings for a global table replica's write capacity units.",
    ),
  ),
  'ReplicaGlobalSecondaryIndexSettings?': type(
    ReplicaGlobalSecondaryIndexSettingsDescriptionListSchema,
  ).and(type('unknown').describe('Replica global secondary index settings for the global table.')),
  'ReplicaTableClassSummary?': TableClassSummarySchema,
}).describe('Represents the properties of a replica.')

export type ReplicaSettingsDescription = typeof ReplicaSettingsDescriptionSchema.infer

export const ReplicaSettingsDescriptionListSchema = type(ReplicaSettingsDescriptionSchema).array()

export type ReplicaSettingsDescriptionList = typeof ReplicaSettingsDescriptionListSchema.infer

export const DescribeGlobalTableSettingsOutputSchema = type({
  'GlobalTableName?': type(TableNameSchema).and(
    type('unknown').describe('The name of the global table.'),
  ),
  'ReplicaSettings?': type(ReplicaSettingsDescriptionListSchema).and(
    type('unknown').describe('The Region-specific settings for the global table.'),
  ),
})

export type DescribeGlobalTableSettingsOutput = typeof DescribeGlobalTableSettingsOutputSchema.infer

export const DescribeGlobalTableSettingsInputSchema = type({
  GlobalTableName: type(TableNameSchema).and(
    type('unknown').describe('The name of the global table to describe.'),
  ),
})

export type DescribeGlobalTableSettingsInput = typeof DescribeGlobalTableSettingsInputSchema.infer

export const ImportArnSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 37 || ctx.mustBe('at least 37 characters'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type ImportArn = typeof ImportArnSchema.infer

export const ImportStatusSchema = type(
  "'IN_PROGRESS' | 'COMPLETED' | 'CANCELLING' | 'CANCELLED' | 'FAILED'",
)

export type ImportStatus = typeof ImportStatusSchema.infer

export const S3BucketSourceSchema = type({
  'S3BucketOwner?': type(S3BucketOwnerSchema).and(
    type('unknown').describe(
      ' The account number of the S3 bucket that is being imported from. If the bucket is owned by the requester this is optional. ',
    ),
  ),
  S3Bucket: type(S3BucketSchema).and(
    type('unknown').describe(' The S3 bucket that is being imported from. '),
  ),
  'S3KeyPrefix?': type(S3PrefixSchema).and(
    type('unknown').describe(' The key prefix shared by all S3 Objects that are being imported. '),
  ),
}).describe(' The S3 bucket that is being imported from. ')

export type S3BucketSource = typeof S3BucketSourceSchema.infer

export const ErrorCountSchema = type('number.integer >= 0')

export type ErrorCount = typeof ErrorCountSchema.infer

export const CloudWatchLogGroupArnSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type CloudWatchLogGroupArn = typeof CloudWatchLogGroupArnSchema.infer

export const InputFormatSchema = type("'DYNAMODB_JSON' | 'ION' | 'CSV'")

export type InputFormat = typeof InputFormatSchema.infer

export const CsvDelimiterSchema = type('string')
  .and(/[,;:|\t ]/)
  .narrow((data, ctx) => [...data].length === 1 || ctx.mustBe('exactly 1 character'))

export type CsvDelimiter = typeof CsvDelimiterSchema.infer

export const CsvHeaderSchema = type('string')
  .and(/[\x20-\x21\x23-\x2B\x2D-\x7E]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 65536 || ctx.mustBe('at most 65536 characters'))

export type CsvHeader = typeof CsvHeaderSchema.infer

export const CsvHeaderListSchema = type(type(CsvHeaderSchema).array()).and(
  type('1 <= unknown[] <= 255'),
)

export type CsvHeaderList = typeof CsvHeaderListSchema.infer

export const CsvOptionsSchema = type({
  'Delimiter?': type(CsvDelimiterSchema).and(
    type('unknown').describe(
      ' The delimiter used for separating items in the CSV file being imported. ',
    ),
  ),
  'HeaderList?': type(CsvHeaderListSchema).and(
    type('unknown').describe(
      ' List of the headers used to specify a common header for all source CSV files being imported. If this field is specified then the first line of each CSV file is treated as data instead of the header. If this field is not specified the the first line of each CSV file is treated as the header. ',
    ),
  ),
}).describe(' Processing options for the CSV file being imported. ')

export type CsvOptions = typeof CsvOptionsSchema.infer

export const InputFormatOptionsSchema = type({
  'Csv?': type(CsvOptionsSchema).and(
    type('unknown').describe(
      ' The options for imported source files in CSV format. The values are Delimiter and HeaderList. ',
    ),
  ),
}).describe(
  ' The format options for the data that was imported into the target table. There is one value, CsvOption.',
)

export type InputFormatOptions = typeof InputFormatOptionsSchema.infer

export const InputCompressionTypeSchema = type("'GZIP' | 'ZSTD' | 'NONE'")

export type InputCompressionType = typeof InputCompressionTypeSchema.infer

export const TableCreationParametersSchema = type({
  TableName: type(TableNameSchema).and(
    type('unknown').describe(' The name of the table created as part of the import operation. '),
  ),
  AttributeDefinitions: type(AttributeDefinitionsSchema).and(
    type('unknown').describe(
      ' The attributes of the table created as part of the import operation. ',
    ),
  ),
  KeySchema: type(KeySchemaSchema).and(
    type('unknown').describe(
      ' The primary key and option sort key of the table created as part of the import operation. ',
    ),
  ),
  'BillingMode?': type(BillingModeSchema).and(
    type('unknown').describe(
      ' The billing mode for provisioning the table created as part of the import operation. ',
    ),
  ),
  'ProvisionedThroughput?': ProvisionedThroughputSchema,
  'SSESpecification?': SSESpecificationSchema,
  'GlobalSecondaryIndexes?': type(GlobalSecondaryIndexListSchema).and(
    type('unknown').describe(
      ' The Global Secondary Indexes (GSI) of the table to be created as part of the import operation. ',
    ),
  ),
}).describe(' The parameters for the table created as part of the import operation. ')

export type TableCreationParameters = typeof TableCreationParametersSchema.infer

export const ImportStartTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type ImportStartTime = typeof ImportStartTimeSchema.infer

export const ImportEndTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type ImportEndTime = typeof ImportEndTimeSchema.infer

export const ProcessedItemCountSchema = type('number.integer >= 0')

export type ProcessedItemCount = typeof ProcessedItemCountSchema.infer

export const ImportedItemCountSchema = type('number.integer >= 0')

export type ImportedItemCount = typeof ImportedItemCountSchema.infer

export const ImportTableDescriptionSchema = type({
  'ImportArn?': type(ImportArnSchema).and(
    type('unknown').describe(
      ' The Amazon Resource Number (ARN) corresponding to the import request. ',
    ),
  ),
  'ImportStatus?': type(ImportStatusSchema).and(
    type('unknown').describe(' The status of the import. '),
  ),
  'TableArn?': type(TableArnSchema).and(
    type('unknown').describe(
      ' The Amazon Resource Number (ARN) of the table being imported into. ',
    ),
  ),
  'TableId?': type(TableIdSchema).and(
    type('unknown').describe(
      ' The table id corresponding to the table created by import table process. ',
    ),
  ),
  'ClientToken?': type(ClientTokenSchema).and(
    type('unknown').describe(
      ' The client token that was provided for the import task. Reusing the client token on retry makes a call to <code>ImportTable</code> idempotent. ',
    ),
  ),
  'S3BucketSource?': type(S3BucketSourceSchema).and(
    type('unknown').describe(
      ' Values for the S3 bucket the source file is imported from. Includes bucket name (required), key prefix (optional) and bucket account owner ID (optional). ',
    ),
  ),
  'ErrorCount?': type(ErrorCountSchema).and(
    type('unknown').describe(
      ' The number of errors occurred on importing the source file into the target table. ',
    ),
  ),
  'CloudWatchLogGroupArn?': type(CloudWatchLogGroupArnSchema).and(
    type('unknown').describe(
      ' The Amazon Resource Number (ARN) of the Cloudwatch Log Group associated with the target table. ',
    ),
  ),
  'InputFormat?': type(InputFormatSchema).and(
    type('unknown').describe(' The format of the source data going into the target table. '),
  ),
  'InputFormatOptions?': type(InputFormatOptionsSchema).and(
    type('unknown').describe(
      ' The format options for the data that was imported into the target table. There is one value, CsvOption. ',
    ),
  ),
  'InputCompressionType?': type(InputCompressionTypeSchema).and(
    type('unknown').describe(
      ' The compression options for the data that has been imported into the target table. The values are NONE, GZIP, or ZSTD. ',
    ),
  ),
  'TableCreationParameters?': type(TableCreationParametersSchema).and(
    type('unknown').describe(' The parameters for the new table that is being imported into. '),
  ),
  'StartTime?': type(ImportStartTimeSchema).and(
    type('unknown').describe(' The time when this import task started. '),
  ),
  'EndTime?': type(ImportEndTimeSchema).and(
    type('unknown').describe(
      ' The time at which the creation of the table associated with this import task completed. ',
    ),
  ),
  'ProcessedSizeBytes?': type(LongObjectSchema).and(
    type('unknown').describe(' The total size of data processed from the source file, in Bytes. '),
  ),
  'ProcessedItemCount?': type(ProcessedItemCountSchema).and(
    type('unknown').describe(' The total number of items processed from the source file. '),
  ),
  'ImportedItemCount?': type(ImportedItemCountSchema).and(
    type('unknown').describe(' The number of items successfully imported into the new table. '),
  ),
  'FailureCode?': type(FailureCodeSchema).and(
    type('unknown').describe(
      ' The error code corresponding to the failure that the import job ran into during execution. ',
    ),
  ),
  'FailureMessage?': type(FailureMessageSchema).and(
    type('unknown').describe(
      ' The error message corresponding to the failure that the import job ran into during execution. ',
    ),
  ),
}).describe(' Represents the properties of the table being imported into. ')

export type ImportTableDescription = typeof ImportTableDescriptionSchema.infer

export const DescribeImportOutputSchema = type({
  ImportTableDescription: type(ImportTableDescriptionSchema).and(
    type('unknown').describe(
      ' Represents the properties of the table created for the import, and parameters of the import. The import parameters include import status, how many items were processed, and how many errors were encountered. ',
    ),
  ),
})

export type DescribeImportOutput = typeof DescribeImportOutputSchema.infer

export const DescribeImportInputSchema = type({
  ImportArn: type(ImportArnSchema).and(
    type('unknown').describe(
      " The Amazon Resource Name (ARN) associated with the table you're importing to. ",
    ),
  ),
})

export type DescribeImportInput = typeof DescribeImportInputSchema.infer

export const ImportNotFoundExceptionSchema = type('unknown')

export type ImportNotFoundException = typeof ImportNotFoundExceptionSchema.infer

export const DestinationStatusSchema = type(
  "'ENABLING' | 'ACTIVE' | 'DISABLING' | 'DISABLED' | 'ENABLE_FAILED'",
)

export type DestinationStatus = typeof DestinationStatusSchema.infer

export const KinesisDataStreamDestinationSchema = type({
  'StreamArn?': type(StreamArnSchema).and(
    type('unknown').describe('The ARN for a specific Kinesis data stream.'),
  ),
  'DestinationStatus?': type(DestinationStatusSchema).and(
    type('unknown').describe('The current status of replication.'),
  ),
  'DestinationStatusDescription?': type(StringSchema).and(
    type('unknown').describe('The human-readable string that corresponds to the replica status.'),
  ),
}).describe('Describes a Kinesis data stream destination.')

export type KinesisDataStreamDestination = typeof KinesisDataStreamDestinationSchema.infer

export const KinesisDataStreamDestinationsSchema = type(KinesisDataStreamDestinationSchema).array()

export type KinesisDataStreamDestinations = typeof KinesisDataStreamDestinationsSchema.infer

export const DescribeKinesisStreamingDestinationOutputSchema = type({
  'TableName?': type(TableNameSchema).and(
    type('unknown').describe('The name of the table being described.'),
  ),
  'KinesisDataStreamDestinations?': type(KinesisDataStreamDestinationsSchema).and(
    type('unknown').describe('The list of replica structures for the table being described.'),
  ),
})

export type DescribeKinesisStreamingDestinationOutput =
  typeof DescribeKinesisStreamingDestinationOutputSchema.infer

export const DescribeKinesisStreamingDestinationInputSchema = type({
  TableName: type(TableNameSchema).and(
    type('unknown').describe('The name of the table being described.'),
  ),
})

export type DescribeKinesisStreamingDestinationInput =
  typeof DescribeKinesisStreamingDestinationInputSchema.infer

export const DescribeLimitsOutputSchema = type({
  'AccountMaxReadCapacityUnits?': type(PositiveLongObjectSchema).and(
    type('unknown').describe(
      'The maximum total read capacity units that your account allows you to provision across all of your tables in this Region.',
    ),
  ),
  'AccountMaxWriteCapacityUnits?': type(PositiveLongObjectSchema).and(
    type('unknown').describe(
      'The maximum total write capacity units that your account allows you to provision across all of your tables in this Region.',
    ),
  ),
  'TableMaxReadCapacityUnits?': type(PositiveLongObjectSchema).and(
    type('unknown').describe(
      'The maximum read capacity units that your account allows you to provision for a new table that you are creating in this Region, including the read capacity units provisioned for its global secondary indexes (GSIs).',
    ),
  ),
  'TableMaxWriteCapacityUnits?': type(PositiveLongObjectSchema).and(
    type('unknown').describe(
      'The maximum write capacity units that your account allows you to provision for a new table that you are creating in this Region, including the write capacity units provisioned for its global secondary indexes (GSIs).',
    ),
  ),
}).describe('Represents the output of a <code>DescribeLimits</code> operation.')

export type DescribeLimitsOutput = typeof DescribeLimitsOutputSchema.infer

export const DescribeLimitsInputSchema = type({}).describe(
  'Represents the input of a <code>DescribeLimits</code> operation. Has no content.',
)

export type DescribeLimitsInput = typeof DescribeLimitsInputSchema.infer

export const DescribeTableOutputSchema = type({
  'Table?': type(TableDescriptionSchema).and(
    type('unknown').describe('The properties of the table.'),
  ),
}).describe('Represents the output of a <code>DescribeTable</code> operation.')

export type DescribeTableOutput = typeof DescribeTableOutputSchema.infer

export const DescribeTableInputSchema = type({
  TableName: type(TableNameSchema).and(
    type('unknown').describe('The name of the table to describe.'),
  ),
}).describe('Represents the input of a <code>DescribeTable</code> operation.')

export type DescribeTableInput = typeof DescribeTableInputSchema.infer

export const ReplicaGlobalSecondaryIndexAutoScalingDescriptionSchema = type({
  'IndexName?': type(IndexNameSchema).and(
    type('unknown').describe('The name of the global secondary index.'),
  ),
  'IndexStatus?': type(IndexStatusSchema).and(
    type('unknown').describe(
      '<p>The current state of the replica global secondary index:</p> <ul> <li> <p> <code>CREATING</code> - The index is being created.</p> </li> <li> <p> <code>UPDATING</code> - The table/index configuration is being updated. The table/index remains available for data operations when <code>UPDATING</code> </p> </li> <li> <p> <code>DELETING</code> - The index is being deleted.</p> </li> <li> <p> <code>ACTIVE</code> - The index is ready for use.</p> </li> </ul>',
    ),
  ),
  'ProvisionedReadCapacityAutoScalingSettings?': AutoScalingSettingsDescriptionSchema,
  'ProvisionedWriteCapacityAutoScalingSettings?': AutoScalingSettingsDescriptionSchema,
}).describe('Represents the auto scaling configuration for a replica global secondary index.')

export type ReplicaGlobalSecondaryIndexAutoScalingDescription =
  typeof ReplicaGlobalSecondaryIndexAutoScalingDescriptionSchema.infer

export const ReplicaGlobalSecondaryIndexAutoScalingDescriptionListSchema = type(
  ReplicaGlobalSecondaryIndexAutoScalingDescriptionSchema,
).array()

export type ReplicaGlobalSecondaryIndexAutoScalingDescriptionList =
  typeof ReplicaGlobalSecondaryIndexAutoScalingDescriptionListSchema.infer

export const ReplicaAutoScalingDescriptionSchema = type({
  'RegionName?': type(RegionNameSchema).and(
    type('unknown').describe('The Region where the replica exists.'),
  ),
  'GlobalSecondaryIndexes?': type(ReplicaGlobalSecondaryIndexAutoScalingDescriptionListSchema).and(
    type('unknown').describe('Replica-specific global secondary index auto scaling settings.'),
  ),
  'ReplicaProvisionedReadCapacityAutoScalingSettings?': AutoScalingSettingsDescriptionSchema,
  'ReplicaProvisionedWriteCapacityAutoScalingSettings?': AutoScalingSettingsDescriptionSchema,
  'ReplicaStatus?': type(ReplicaStatusSchema).and(
    type('unknown').describe(
      '<p>The current state of the replica:</p> <ul> <li> <p> <code>CREATING</code> - The replica is being created.</p> </li> <li> <p> <code>UPDATING</code> - The replica is being updated.</p> </li> <li> <p> <code>DELETING</code> - The replica is being deleted.</p> </li> <li> <p> <code>ACTIVE</code> - The replica is ready for use.</p> </li> </ul>',
    ),
  ),
}).describe('Represents the auto scaling settings of the replica.')

export type ReplicaAutoScalingDescription = typeof ReplicaAutoScalingDescriptionSchema.infer

export const ReplicaAutoScalingDescriptionListSchema = type(
  ReplicaAutoScalingDescriptionSchema,
).array()

export type ReplicaAutoScalingDescriptionList = typeof ReplicaAutoScalingDescriptionListSchema.infer

export const TableAutoScalingDescriptionSchema = type({
  'TableName?': type(TableNameSchema).and(type('unknown').describe('The name of the table.')),
  'TableStatus?': type(TableStatusSchema).and(
    type('unknown').describe(
      '<p>The current state of the table:</p> <ul> <li> <p> <code>CREATING</code> - The table is being created.</p> </li> <li> <p> <code>UPDATING</code> - The table is being updated.</p> </li> <li> <p> <code>DELETING</code> - The table is being deleted.</p> </li> <li> <p> <code>ACTIVE</code> - The table is ready for use.</p> </li> </ul>',
    ),
  ),
  'Replicas?': type(ReplicaAutoScalingDescriptionListSchema).and(
    type('unknown').describe('Represents replicas of the global table.'),
  ),
}).describe('Represents the auto scaling configuration for a global table.')

export type TableAutoScalingDescription = typeof TableAutoScalingDescriptionSchema.infer

export const DescribeTableReplicaAutoScalingOutputSchema = type({
  'TableAutoScalingDescription?': type(TableAutoScalingDescriptionSchema).and(
    type('unknown').describe('Represents the auto scaling properties of the table.'),
  ),
})

export type DescribeTableReplicaAutoScalingOutput =
  typeof DescribeTableReplicaAutoScalingOutputSchema.infer

export const DescribeTableReplicaAutoScalingInputSchema = type({
  TableName: type(TableNameSchema).and(type('unknown').describe('The name of the table.')),
})

export type DescribeTableReplicaAutoScalingInput =
  typeof DescribeTableReplicaAutoScalingInputSchema.infer

export const DescribeTimeToLiveOutputSchema = type({
  'TimeToLiveDescription?': type(TimeToLiveDescriptionSchema).and(type('unknown').describe('<p/>')),
})

export type DescribeTimeToLiveOutput = typeof DescribeTimeToLiveOutputSchema.infer

export const DescribeTimeToLiveInputSchema = type({
  TableName: type(TableNameSchema).and(
    type('unknown').describe('The name of the table to be described.'),
  ),
})

export type DescribeTimeToLiveInput = typeof DescribeTimeToLiveInputSchema.infer

export const KinesisStreamingDestinationOutputSchema = type({
  'TableName?': type(TableNameSchema).and(
    type('unknown').describe('The name of the table being modified.'),
  ),
  'StreamArn?': type(StreamArnSchema).and(
    type('unknown').describe('The ARN for the specific Kinesis data stream.'),
  ),
  'DestinationStatus?': type(DestinationStatusSchema).and(
    type('unknown').describe('The current status of the replication.'),
  ),
})

export type KinesisStreamingDestinationOutput = typeof KinesisStreamingDestinationOutputSchema.infer

export const KinesisStreamingDestinationInputSchema = type({
  TableName: type(TableNameSchema).and(type('unknown').describe('The name of the DynamoDB table.')),
  StreamArn: type(StreamArnSchema).and(
    type('unknown').describe('The ARN for a Kinesis data stream.'),
  ),
})

export type KinesisStreamingDestinationInput = typeof KinesisStreamingDestinationInputSchema.infer

export const PartiQLNextTokenSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 32768 || ctx.mustBe('at most 32768 characters'))

export type PartiQLNextToken = typeof PartiQLNextTokenSchema.infer

export const ExecuteStatementOutputSchema = type({
  'Items?': type(ItemListSchema).and(
    type('unknown').describe(
      'If a read operation was used, this property will contain the result of the read operation; a map of attribute names and their values. For the write operations this value will be empty.',
    ),
  ),
  'NextToken?': type(PartiQLNextTokenSchema).and(
    type('unknown').describe(
      'If the response of a read request exceeds the response payload limit DynamoDB will set this value in the response. If set, you can use that this value in the subsequent request to get the remaining results.',
    ),
  ),
  'ConsumedCapacity?': ConsumedCapacitySchema,
  'LastEvaluatedKey?': type(KeySchema).and(
    type('unknown').describe(
      'The primary key of the item where the operation stopped, inclusive of the previous result set. Use this value to start a new operation, excluding this value in the new request. If <code>LastEvaluatedKey</code> is empty, then the "last page" of results has been processed and there is no more data to be retrieved. If <code>LastEvaluatedKey</code> is not empty, it does not necessarily mean that there is more data in the result set. The only way to know when you have reached the end of the result set is when <code>LastEvaluatedKey</code> is empty. ',
    ),
  ),
})

export type ExecuteStatementOutput = typeof ExecuteStatementOutputSchema.infer

export const PositiveIntegerObjectSchema = type('number.integer >= 1')

export type PositiveIntegerObject = typeof PositiveIntegerObjectSchema.infer

export const ExecuteStatementInputSchema = type({
  Statement: type(PartiQLStatementSchema).and(
    type('unknown').describe('The PartiQL statement representing the operation to run.'),
  ),
  'Parameters?': type(PreparedStatementParametersSchema).and(
    type('unknown').describe('The parameters for the PartiQL statement, if any.'),
  ),
  'ConsistentRead?': type(ConsistentReadSchema).and(
    type('unknown').describe(
      'The consistency of a read operation. If set to <code>true</code>, then a strongly consistent read is used; otherwise, an eventually consistent read is used.',
    ),
  ),
  'NextToken?': type(PartiQLNextTokenSchema).and(
    type('unknown').describe(
      'Set this value to get remaining results, if <code>NextToken</code> was returned in the statement response.',
    ),
  ),
  'ReturnConsumedCapacity?': ReturnConsumedCapacitySchema,
  'Limit?': type(PositiveIntegerObjectSchema).and(
    type('unknown').describe(
      'The maximum number of items to evaluate (not necessarily the number of matching items). If DynamoDB processes the number of items up to the limit while processing the results, it stops the operation and returns the matching values up to that point, along with a key in <code>LastEvaluatedKey</code> to apply in a subsequent operation so you can pick up where you left off. Also, if the processed dataset size exceeds 1 MB before DynamoDB reaches this limit, it stops the operation and returns the matching values up to the limit, and a key in <code>LastEvaluatedKey</code> to apply in a subsequent operation to continue the operation. ',
    ),
  ),
  'ReturnValuesOnConditionCheckFailure?': type(ReturnValuesOnConditionCheckFailureSchema).and(
    type('unknown').describe(
      '<p>An optional parameter that returns the item attributes for an <code>ExecuteStatement</code> operation that failed a condition check.</p> <p>There is no additional cost associated with requesting a return value aside from the small network and processing overhead of receiving a larger response. No read capacity units are consumed.</p>',
    ),
  ),
})

export type ExecuteStatementInput = typeof ExecuteStatementInputSchema.infer

export const DuplicateItemExceptionSchema = type('unknown')

export type DuplicateItemException = typeof DuplicateItemExceptionSchema.infer

export const ItemResponseSchema = type({
  'Item?': type(AttributeMapSchema).and(
    type('unknown').describe(
      'Map of attribute data consisting of the data type and attribute value.',
    ),
  ),
}).describe('Details for the requested item.')

export type ItemResponse = typeof ItemResponseSchema.infer

export const ItemResponseListSchema = type(type(ItemResponseSchema).array()).and(
  type('1 <= unknown[] <= 100'),
)

export type ItemResponseList = typeof ItemResponseListSchema.infer

export const ExecuteTransactionOutputSchema = type({
  'Responses?': type(ItemResponseListSchema).and(
    type('unknown').describe('The response to a PartiQL transaction.'),
  ),
  'ConsumedCapacity?': type(ConsumedCapacityMultipleSchema).and(
    type('unknown').describe(
      'The capacity units consumed by the entire operation. The values of the list are ordered according to the ordering of the statements.',
    ),
  ),
})

export type ExecuteTransactionOutput = typeof ExecuteTransactionOutputSchema.infer

export const ParameterizedStatementSchema = type({
  Statement: type(PartiQLStatementSchema).and(
    type('unknown').describe(' A PartiQL statment that uses parameters. '),
  ),
  'Parameters?': type(PreparedStatementParametersSchema).and(
    type('unknown').describe(' The parameter values. '),
  ),
  'ReturnValuesOnConditionCheckFailure?': type(ReturnValuesOnConditionCheckFailureSchema).and(
    type('unknown').describe(
      '<p>An optional parameter that returns the item attributes for a PartiQL <code>ParameterizedStatement</code> operation that failed a condition check.</p> <p>There is no additional cost associated with requesting a return value aside from the small network and processing overhead of receiving a larger response. No read capacity units are consumed.</p>',
    ),
  ),
}).describe(' Represents a PartiQL statment that uses parameters. ')

export type ParameterizedStatement = typeof ParameterizedStatementSchema.infer

export const ParameterizedStatementsSchema = type(type(ParameterizedStatementSchema).array()).and(
  type('1 <= unknown[] <= 100'),
)

export type ParameterizedStatements = typeof ParameterizedStatementsSchema.infer

export const ClientRequestTokenSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))

export type ClientRequestToken = typeof ClientRequestTokenSchema.infer

export const ExecuteTransactionInputSchema = type({
  TransactStatements: type(ParameterizedStatementsSchema).and(
    type('unknown').describe('The list of PartiQL statements representing the transaction to run.'),
  ),
  'ClientRequestToken?': type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      'Set this value to get remaining results, if <code>NextToken</code> was returned in the statement response.',
    ),
  ),
  'ReturnConsumedCapacity?': type(ReturnConsumedCapacitySchema).and(
    type('unknown').describe(
      'Determines the level of detail about either provisioned or on-demand throughput consumption that is returned in the response. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/APIReference/API_TransactGetItems.html">TransactGetItems</a> and <a href="https://docs.aws.amazon.com/amazondynamodb/latest/APIReference/API_TransactWriteItems.html">TransactWriteItems</a>.',
    ),
  ),
})

export type ExecuteTransactionInput = typeof ExecuteTransactionInputSchema.infer

export const TransactionCanceledExceptionSchema = type('unknown')

export type TransactionCanceledException = typeof TransactionCanceledExceptionSchema.infer

export const TransactionInProgressExceptionSchema = type('unknown')

export type TransactionInProgressException = typeof TransactionInProgressExceptionSchema.infer

export const IdempotentParameterMismatchExceptionSchema = type('unknown')

export type IdempotentParameterMismatchException =
  typeof IdempotentParameterMismatchExceptionSchema.infer

export const ExportTableToPointInTimeOutputSchema = type({
  'ExportDescription?': type(ExportDescriptionSchema).and(
    type('unknown').describe('Contains a description of the table export.'),
  ),
})

export type ExportTableToPointInTimeOutput = typeof ExportTableToPointInTimeOutputSchema.infer

export const ExportTableToPointInTimeInputSchema = type({
  TableArn: type(TableArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) associated with the table to export.'),
  ),
  'ExportTime?': type(ExportTimeSchema).and(
    type('unknown').describe(
      "Time in the past from which to export table data, counted in seconds from the start of the Unix epoch. The table export will be a snapshot of the table's state at this point in time.",
    ),
  ),
  'ClientToken?': type(ClientTokenSchema).and(
    type('unknown').describe(
      '<p>Providing a <code>ClientToken</code> makes the call to <code>ExportTableToPointInTimeInput</code> idempotent, meaning that multiple identical calls have the same effect as one single call.</p> <p>A client token is valid for 8 hours after the first request that uses it is completed. After 8 hours, any request with the same client token is treated as a new request. Do not resubmit the same request with the same client token for more than 8 hours, or the result might not be idempotent.</p> <p>If you submit a request with the same client token but a change in other parameters within the 8-hour idempotency window, DynamoDB returns an <code>ImportConflictException</code>.</p>',
    ),
  ),
  S3Bucket: type(S3BucketSchema).and(
    type('unknown').describe('The name of the Amazon S3 bucket to export the snapshot to.'),
  ),
  'S3BucketOwner?': type(S3BucketOwnerSchema).and(
    type('unknown').describe(
      'The ID of the Amazon Web Services account that owns the bucket the export will be stored in.',
    ),
  ),
  'S3Prefix?': type(S3PrefixSchema).and(
    type('unknown').describe(
      'The Amazon S3 bucket prefix to use as the file name and path of the exported snapshot.',
    ),
  ),
  'S3SseAlgorithm?': type(S3SseAlgorithmSchema).and(
    type('unknown').describe(
      '<p>Type of encryption used on the bucket where export data will be stored. Valid values for <code>S3SseAlgorithm</code> are:</p> <ul> <li> <p> <code>AES256</code> - server-side encryption with Amazon S3 managed keys</p> </li> <li> <p> <code>KMS</code> - server-side encryption with KMS managed keys</p> </li> </ul>',
    ),
  ),
  'S3SseKmsKeyId?': type(S3SseKmsKeyIdSchema).and(
    type('unknown').describe(
      'The ID of the KMS managed key used to encrypt the S3 bucket where export data will be stored (if applicable).',
    ),
  ),
  'ExportFormat?': type(ExportFormatSchema).and(
    type('unknown').describe(
      'The format for the exported data. Valid values for <code>ExportFormat</code> are <code>DYNAMODB_JSON</code> or <code>ION</code>.',
    ),
  ),
})

export type ExportTableToPointInTimeInput = typeof ExportTableToPointInTimeInputSchema.infer

export const PointInTimeRecoveryUnavailableExceptionSchema = type('unknown')

export type PointInTimeRecoveryUnavailableException =
  typeof PointInTimeRecoveryUnavailableExceptionSchema.infer

export const InvalidExportTimeExceptionSchema = type('unknown')

export type InvalidExportTimeException = typeof InvalidExportTimeExceptionSchema.infer

export const ExportConflictExceptionSchema = type('unknown')

export type ExportConflictException = typeof ExportConflictExceptionSchema.infer

export const GetItemOutputSchema = type({
  'Item?': type(AttributeMapSchema).and(
    type('unknown').describe(
      'A map of attribute names to <code>AttributeValue</code> objects, as specified by <code>ProjectionExpression</code>.',
    ),
  ),
  'ConsumedCapacity?': type(ConsumedCapacitySchema).and(
    type('unknown').describe(
      'The capacity units consumed by the <code>GetItem</code> operation. The data returned includes the total provisioned throughput consumed, along with statistics for the table and any indexes involved in the operation. <code>ConsumedCapacity</code> is only returned if the <code>ReturnConsumedCapacity</code> parameter was specified. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/ProvisionedThroughput.html#ItemSizeCalculations.Reads">Provisioned Throughput</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
    ),
  ),
}).describe('Represents the output of a <code>GetItem</code> operation.')

export type GetItemOutput = typeof GetItemOutputSchema.infer

export const GetItemInputSchema = type({
  TableName: type(TableNameSchema).and(
    type('unknown').describe('The name of the table containing the requested item.'),
  ),
  Key: type(KeySchema).and(
    type('unknown').describe(
      '<p>A map of attribute names to <code>AttributeValue</code> objects, representing the primary key of the item to retrieve.</p> <p>For the primary key, you must provide all of the attributes. For example, with a simple primary key, you only need to provide a value for the partition key. For a composite primary key, you must provide values for both the partition key and the sort key.</p>',
    ),
  ),
  'AttributesToGet?': type(AttributeNameListSchema).and(
    type('unknown').describe(
      'This is a legacy parameter. Use <code>ProjectionExpression</code> instead. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/LegacyConditionalParameters.AttributesToGet.html">AttributesToGet</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
    ),
  ),
  'ConsistentRead?': type(ConsistentReadSchema).and(
    type('unknown').describe(
      'Determines the read consistency model: If set to <code>true</code>, then the operation uses strongly consistent reads; otherwise, the operation uses eventually consistent reads.',
    ),
  ),
  'ReturnConsumedCapacity?': ReturnConsumedCapacitySchema,
  'ProjectionExpression?': type(ProjectionExpressionSchema).and(
    type('unknown').describe(
      '<p>A string that identifies one or more attributes to retrieve from the table. These attributes can include scalars, sets, or elements of a JSON document. The attributes in the expression must be separated by commas.</p> <p>If no attribute names are specified, then all attributes are returned. If any of the requested attributes are not found, they do not appear in the result.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.AccessingItemAttributes.html">Specifying Item Attributes</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
    ),
  ),
  'ExpressionAttributeNames?': type(ExpressionAttributeNameMapSchema).and(
    type('unknown').describe(
      '<p>One or more substitution tokens for attribute names in an expression. The following are some use cases for using <code>ExpressionAttributeNames</code>:</p> <ul> <li> <p>To access an attribute whose name conflicts with a DynamoDB reserved word.</p> </li> <li> <p>To create a placeholder for repeating occurrences of an attribute name in an expression.</p> </li> <li> <p>To prevent special characters in an attribute name from being misinterpreted in an expression.</p> </li> </ul> <p>Use the <b>#</b> character in an expression to dereference an attribute name. For example, consider the following attribute name:</p> <ul> <li> <p> <code>Percentile</code> </p> </li> </ul> <p>The name of this attribute conflicts with a reserved word, so it cannot be used directly in an expression. (For the complete list of reserved words, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/ReservedWords.html">Reserved Words</a> in the <i>Amazon DynamoDB Developer Guide</i>). To work around this, you could specify the following for <code>ExpressionAttributeNames</code>:</p> <ul> <li> <p> <code>{"#P":"Percentile"}</code> </p> </li> </ul> <p>You could then use this substitution in an expression, as in this example:</p> <ul> <li> <p> <code>#P = :val</code> </p> </li> </ul> <note> <p>Tokens that begin with the <b>:</b> character are <i>expression attribute values</i>, which are placeholders for the actual value at runtime.</p> </note> <p>For more information on expression attribute names, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.AccessingItemAttributes.html">Specifying Item Attributes</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
    ),
  ),
}).describe('Represents the input of a <code>GetItem</code> operation.')

export type GetItemInput = typeof GetItemInputSchema.infer

export const ImportTableOutputSchema = type({
  ImportTableDescription: type(ImportTableDescriptionSchema).and(
    type('unknown').describe(
      ' Represents the properties of the table created for the import, and parameters of the import. The import parameters include import status, how many items were processed, and how many errors were encountered. ',
    ),
  ),
})

export type ImportTableOutput = typeof ImportTableOutputSchema.infer

export const ImportTableInputSchema = type({
  'ClientToken?': type(ClientTokenSchema).and(
    type('unknown').describe(
      '<p>Providing a <code>ClientToken</code> makes the call to <code>ImportTableInput</code> idempotent, meaning that multiple identical calls have the same effect as one single call.</p> <p>A client token is valid for 8 hours after the first request that uses it is completed. After 8 hours, any request with the same client token is treated as a new request. Do not resubmit the same request with the same client token for more than 8 hours, or the result might not be idempotent.</p> <p>If you submit a request with the same client token but a change in other parameters within the 8-hour idempotency window, DynamoDB returns an <code>IdempotentParameterMismatch</code> exception.</p>',
    ),
  ),
  S3BucketSource: type(S3BucketSourceSchema).and(
    type('unknown').describe(' The S3 bucket that provides the source for the import. '),
  ),
  InputFormat: type(InputFormatSchema).and(
    type('unknown').describe(
      ' The format of the source data. Valid values for <code>ImportFormat</code> are <code>CSV</code>, <code>DYNAMODB_JSON</code> or <code>ION</code>. ',
    ),
  ),
  'InputFormatOptions?': type(InputFormatOptionsSchema).and(
    type('unknown').describe(' Additional properties that specify how the input is formatted, '),
  ),
  'InputCompressionType?': type(InputCompressionTypeSchema).and(
    type('unknown').describe(
      ' Type of compression to be used on the input coming from the imported table. ',
    ),
  ),
  TableCreationParameters: type(TableCreationParametersSchema).and(
    type('unknown').describe('Parameters for the table to import the data into. '),
  ),
})

export type ImportTableInput = typeof ImportTableInputSchema.infer

export const ImportConflictExceptionSchema = type('unknown')

export type ImportConflictException = typeof ImportConflictExceptionSchema.infer

export const BackupSummarySchema = type({
  'TableName?': type(TableNameSchema).and(type('unknown').describe('Name of the table.')),
  'TableId?': type(TableIdSchema).and(type('unknown').describe('Unique identifier for the table.')),
  'TableArn?': type(TableArnSchema).and(type('unknown').describe('ARN associated with the table.')),
  'BackupArn?': type(BackupArnSchema).and(
    type('unknown').describe('ARN associated with the backup.'),
  ),
  'BackupName?': type(BackupNameSchema).and(
    type('unknown').describe('Name of the specified backup.'),
  ),
  'BackupCreationDateTime?': type(BackupCreationDateTimeSchema).and(
    type('unknown').describe('Time at which the backup was created.'),
  ),
  'BackupExpiryDateTime?': type(DateSchema).and(
    type('unknown').describe(
      'Time at which the automatic on-demand backup created by DynamoDB will expire. This <code>SYSTEM</code> on-demand backup expires automatically 35 days after its creation.',
    ),
  ),
  'BackupStatus?': type(BackupStatusSchema).and(
    type('unknown').describe(
      'Backup can be in one of the following states: CREATING, ACTIVE, DELETED.',
    ),
  ),
  'BackupType?': type(BackupTypeSchema).and(
    type('unknown').describe(
      '<p>BackupType:</p> <ul> <li> <p> <code>USER</code> - You create and manage these using the on-demand backup feature.</p> </li> <li> <p> <code>SYSTEM</code> - If you delete a table with point-in-time recovery enabled, a <code>SYSTEM</code> backup is automatically created and is retained for 35 days (at no additional cost). System backups allow you to restore the deleted table to the state it was in just before the point of deletion. </p> </li> <li> <p> <code>AWS_BACKUP</code> - On-demand backup created by you from Backup service.</p> </li> </ul>',
    ),
  ),
  'BackupSizeBytes?': type(BackupSizeBytesSchema).and(
    type('unknown').describe('Size of the backup in bytes.'),
  ),
}).describe('Contains details for the backup.')

export type BackupSummary = typeof BackupSummarySchema.infer

export const BackupSummariesSchema = type(BackupSummarySchema).array()

export type BackupSummaries = typeof BackupSummariesSchema.infer

export const ListBackupsOutputSchema = type({
  'BackupSummaries?': type(BackupSummariesSchema).and(
    type('unknown').describe('List of <code>BackupSummary</code> objects.'),
  ),
  'LastEvaluatedBackupArn?': type(BackupArnSchema).and(
    type('unknown').describe(
      '<p> The ARN of the backup last evaluated when the current page of results was returned, inclusive of the current page of results. This value may be specified as the <code>ExclusiveStartBackupArn</code> of a new <code>ListBackups</code> operation in order to fetch the next page of results. </p> <p> If <code>LastEvaluatedBackupArn</code> is empty, then the last page of results has been processed and there are no more results to be retrieved. </p> <p> If <code>LastEvaluatedBackupArn</code> is not empty, this may or may not indicate that there is more data to be returned. All results are guaranteed to have been returned if and only if no value for <code>LastEvaluatedBackupArn</code> is returned. </p>',
    ),
  ),
})

export type ListBackupsOutput = typeof ListBackupsOutputSchema.infer

export const BackupsInputLimitSchema = type('number.integer >= 1 & number.integer <= 100')

export type BackupsInputLimit = typeof BackupsInputLimitSchema.infer

export const TimeRangeLowerBoundSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type TimeRangeLowerBound = typeof TimeRangeLowerBoundSchema.infer

export const TimeRangeUpperBoundSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type TimeRangeUpperBound = typeof TimeRangeUpperBoundSchema.infer

export const BackupTypeFilterSchema = type("'USER' | 'SYSTEM' | 'AWS_BACKUP' | 'ALL'")

export type BackupTypeFilter = typeof BackupTypeFilterSchema.infer

export const ListBackupsInputSchema = type({
  'TableName?': type(TableNameSchema).and(
    type('unknown').describe(
      'The backups from the table specified by <code>TableName</code> are listed. ',
    ),
  ),
  'Limit?': type(BackupsInputLimitSchema).and(
    type('unknown').describe('Maximum number of backups to return at once.'),
  ),
  'TimeRangeLowerBound?': type(TimeRangeLowerBoundSchema).and(
    type('unknown').describe(
      'Only backups created after this time are listed. <code>TimeRangeLowerBound</code> is inclusive.',
    ),
  ),
  'TimeRangeUpperBound?': type(TimeRangeUpperBoundSchema).and(
    type('unknown').describe(
      'Only backups created before this time are listed. <code>TimeRangeUpperBound</code> is exclusive. ',
    ),
  ),
  'ExclusiveStartBackupArn?': type(BackupArnSchema).and(
    type('unknown').describe(
      ' <code>LastEvaluatedBackupArn</code> is the Amazon Resource Name (ARN) of the backup last evaluated when the current page of results was returned, inclusive of the current page of results. This value may be specified as the <code>ExclusiveStartBackupArn</code> of a new <code>ListBackups</code> operation in order to fetch the next page of results. ',
    ),
  ),
  'BackupType?': type(BackupTypeFilterSchema).and(
    type('unknown').describe(
      '<p>The backups from the table specified by <code>BackupType</code> are listed.</p> <p>Where <code>BackupType</code> can be:</p> <ul> <li> <p> <code>USER</code> - On-demand backup created by you. (The default setting if no other backup types are specified.)</p> </li> <li> <p> <code>SYSTEM</code> - On-demand backup automatically created by DynamoDB.</p> </li> <li> <p> <code>ALL</code> - All types of on-demand backups (USER and SYSTEM).</p> </li> </ul>',
    ),
  ),
})

export type ListBackupsInput = typeof ListBackupsInputSchema.infer

export const ContributorInsightsSummarySchema = type({
  'TableName?': type(TableNameSchema).and(
    type('unknown').describe('Name of the table associated with the summary.'),
  ),
  'IndexName?': type(IndexNameSchema).and(
    type('unknown').describe('Name of the index associated with the summary, if any.'),
  ),
  'ContributorInsightsStatus?': type(ContributorInsightsStatusSchema).and(
    type('unknown').describe(
      'Describes the current status for contributor insights for the given table and index, if applicable.',
    ),
  ),
}).describe('Represents a Contributor Insights summary entry.')

export type ContributorInsightsSummary = typeof ContributorInsightsSummarySchema.infer

export const ContributorInsightsSummariesSchema = type(ContributorInsightsSummarySchema).array()

export type ContributorInsightsSummaries = typeof ContributorInsightsSummariesSchema.infer

export const NextTokenStringSchema = type('string')

export type NextTokenString = typeof NextTokenStringSchema.infer

export const ListContributorInsightsOutputSchema = type({
  'ContributorInsightsSummaries?': type(ContributorInsightsSummariesSchema).and(
    type('unknown').describe('A list of ContributorInsightsSummary.'),
  ),
  'NextToken?': type(NextTokenStringSchema).and(
    type('unknown').describe('A token to go to the next page if there is one.'),
  ),
})

export type ListContributorInsightsOutput = typeof ListContributorInsightsOutputSchema.infer

export const ListContributorInsightsLimitSchema = type('number.integer <= 100')

export type ListContributorInsightsLimit = typeof ListContributorInsightsLimitSchema.infer

export const ListContributorInsightsInputSchema = type({
  'TableName?': type(TableNameSchema).and(type('unknown').describe('The name of the table.')),
  'NextToken?': type(NextTokenStringSchema).and(
    type('unknown').describe('A token to for the desired page, if there is one.'),
  ),
  'MaxResults?': type(ListContributorInsightsLimitSchema).and(
    type('unknown').describe('Maximum number of results to return per page.'),
  ),
})

export type ListContributorInsightsInput = typeof ListContributorInsightsInputSchema.infer

export const ExportSummarySchema = type({
  'ExportArn?': type(ExportArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the export.'),
  ),
  'ExportStatus?': type(ExportStatusSchema).and(
    type('unknown').describe(
      'Export can be in one of the following states: IN_PROGRESS, COMPLETED, or FAILED.',
    ),
  ),
}).describe('Summary information about an export task.')

export type ExportSummary = typeof ExportSummarySchema.infer

export const ExportSummariesSchema = type(ExportSummarySchema).array()

export type ExportSummaries = typeof ExportSummariesSchema.infer

export const ExportNextTokenSchema = type('string')

export type ExportNextToken = typeof ExportNextTokenSchema.infer

export const ListExportsOutputSchema = type({
  'ExportSummaries?': type(ExportSummariesSchema).and(
    type('unknown').describe('A list of <code>ExportSummary</code> objects.'),
  ),
  'NextToken?': type(ExportNextTokenSchema).and(
    type('unknown').describe(
      'If this value is returned, there are additional results to be displayed. To retrieve them, call <code>ListExports</code> again, with <code>NextToken</code> set to this value.',
    ),
  ),
})

export type ListExportsOutput = typeof ListExportsOutputSchema.infer

export const ListExportsMaxLimitSchema = type('number.integer >= 1 & number.integer <= 25')

export type ListExportsMaxLimit = typeof ListExportsMaxLimitSchema.infer

export const ListExportsInputSchema = type({
  'TableArn?': type(TableArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) associated with the exported table.'),
  ),
  'MaxResults?': type(ListExportsMaxLimitSchema).and(
    type('unknown').describe('Maximum number of results to return per page.'),
  ),
  'NextToken?': type(ExportNextTokenSchema).and(
    type('unknown').describe(
      'An optional string that, if supplied, must be copied from the output of a previous call to <code>ListExports</code>. When provided in this manner, the API fetches the next page of results.',
    ),
  ),
})

export type ListExportsInput = typeof ListExportsInputSchema.infer

export const GlobalTableSchema = type({
  'GlobalTableName?': type(TableNameSchema).and(type('unknown').describe('The global table name.')),
  'ReplicationGroup?': type(ReplicaListSchema).and(
    type('unknown').describe('The Regions where the global table has replicas.'),
  ),
}).describe('Represents the properties of a global table.')

export type GlobalTable = typeof GlobalTableSchema.infer

export const GlobalTableListSchema = type(GlobalTableSchema).array()

export type GlobalTableList = typeof GlobalTableListSchema.infer

export const ListGlobalTablesOutputSchema = type({
  'GlobalTables?': type(GlobalTableListSchema).and(
    type('unknown').describe('List of global table names.'),
  ),
  'LastEvaluatedGlobalTableName?': type(TableNameSchema).and(
    type('unknown').describe('Last evaluated global table name.'),
  ),
})

export type ListGlobalTablesOutput = typeof ListGlobalTablesOutputSchema.infer

export const ListGlobalTablesInputSchema = type({
  'ExclusiveStartGlobalTableName?': type(TableNameSchema).and(
    type('unknown').describe('The first global table name that this operation will evaluate.'),
  ),
  'Limit?': type(PositiveIntegerObjectSchema).and(
    type('unknown').describe(
      '<p>The maximum number of table names to return, if the parameter is not specified DynamoDB defaults to 100.</p> <p>If the number of global tables DynamoDB finds reaches this limit, it stops the operation and returns the table names collected up to that point, with a table name in the <code>LastEvaluatedGlobalTableName</code> to apply in a subsequent operation to the <code>ExclusiveStartGlobalTableName</code> parameter.</p>',
    ),
  ),
  'RegionName?': type(RegionNameSchema).and(
    type('unknown').describe('Lists the global tables in a specific Region.'),
  ),
})

export type ListGlobalTablesInput = typeof ListGlobalTablesInputSchema.infer

export const ImportSummarySchema = type({
  'ImportArn?': type(ImportArnSchema).and(
    type('unknown').describe(
      ' The Amazon Resource Number (ARN) corresponding to the import request. ',
    ),
  ),
  'ImportStatus?': type(ImportStatusSchema).and(
    type('unknown').describe(' The status of the import operation. '),
  ),
  'TableArn?': type(TableArnSchema).and(
    type('unknown').describe(
      ' The Amazon Resource Number (ARN) of the table being imported into. ',
    ),
  ),
  'S3BucketSource?': type(S3BucketSourceSchema).and(
    type('unknown').describe(
      ' The path and S3 bucket of the source file that is being imported. This includes the S3Bucket (required), S3KeyPrefix (optional) and S3BucketOwner (optional if the bucket is owned by the requester). ',
    ),
  ),
  'CloudWatchLogGroupArn?': type(CloudWatchLogGroupArnSchema).and(
    type('unknown').describe(
      ' The Amazon Resource Number (ARN) of the Cloudwatch Log Group associated with this import task. ',
    ),
  ),
  'InputFormat?': type(InputFormatSchema).and(
    type('unknown').describe(
      ' The format of the source data. Valid values are <code>CSV</code>, <code>DYNAMODB_JSON</code> or <code>ION</code>.',
    ),
  ),
  'StartTime?': type(ImportStartTimeSchema).and(
    type('unknown').describe(' The time at which this import task began. '),
  ),
  'EndTime?': type(ImportEndTimeSchema).and(
    type('unknown').describe(
      ' The time at which this import task ended. (Does this include the successful complete creation of the table it was imported to?) ',
    ),
  ),
}).describe(' Summary information about the source file for the import. ')

export type ImportSummary = typeof ImportSummarySchema.infer

export const ImportSummaryListSchema = type(ImportSummarySchema).array()

export type ImportSummaryList = typeof ImportSummaryListSchema.infer

export const ImportNextTokenSchema = type('string')
  .and(/([0-9a-f]{16})+/)
  .narrow((data, ctx) => [...data].length >= 112 || ctx.mustBe('at least 112 characters'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type ImportNextToken = typeof ImportNextTokenSchema.infer

export const ListImportsOutputSchema = type({
  'ImportSummaryList?': type(ImportSummaryListSchema).and(
    type('unknown').describe(' A list of <code>ImportSummary</code> objects. '),
  ),
  'NextToken?': type(ImportNextTokenSchema).and(
    type('unknown').describe(
      ' If this value is returned, there are additional results to be displayed. To retrieve them, call <code>ListImports</code> again, with <code>NextToken</code> set to this value. ',
    ),
  ),
})

export type ListImportsOutput = typeof ListImportsOutputSchema.infer

export const ListImportsMaxLimitSchema = type('number.integer >= 1 & number.integer <= 25')

export type ListImportsMaxLimit = typeof ListImportsMaxLimitSchema.infer

export const ListImportsInputSchema = type({
  'TableArn?': type(TableArnSchema).and(
    type('unknown').describe(
      ' The Amazon Resource Name (ARN) associated with the table that was imported to. ',
    ),
  ),
  'PageSize?': type(ListImportsMaxLimitSchema).and(
    type('unknown').describe(
      ' The number of <code>ImportSummary </code>objects returned in a single page. ',
    ),
  ),
  'NextToken?': type(ImportNextTokenSchema).and(
    type('unknown').describe(
      ' An optional string that, if supplied, must be copied from the output of a previous call to <code>ListImports</code>. When provided in this manner, the API fetches the next page of results. ',
    ),
  ),
})

export type ListImportsInput = typeof ListImportsInputSchema.infer

export const TableNameListSchema = type(TableNameSchema).array()

export type TableNameList = typeof TableNameListSchema.infer

export const ListTablesOutputSchema = type({
  'TableNames?': type(TableNameListSchema).and(
    type('unknown').describe(
      '<p>The names of the tables associated with the current account at the current endpoint. The maximum size of this array is 100.</p> <p>If <code>LastEvaluatedTableName</code> also appears in the output, you can use this value as the <code>ExclusiveStartTableName</code> parameter in a subsequent <code>ListTables</code> request and obtain the next page of results.</p>',
    ),
  ),
  'LastEvaluatedTableName?': type(TableNameSchema).and(
    type('unknown').describe(
      '<p>The name of the last table in the current page of results. Use this value as the <code>ExclusiveStartTableName</code> in a new request to obtain the next page of results, until all the table names are returned.</p> <p>If you do not receive a <code>LastEvaluatedTableName</code> value in the response, this means that there are no more table names to be retrieved.</p>',
    ),
  ),
}).describe('Represents the output of a <code>ListTables</code> operation.')

export type ListTablesOutput = typeof ListTablesOutputSchema.infer

export const ListTablesInputLimitSchema = type('number.integer >= 1 & number.integer <= 100')

export type ListTablesInputLimit = typeof ListTablesInputLimitSchema.infer

export const ListTablesInputSchema = type({
  'ExclusiveStartTableName?': type(TableNameSchema).and(
    type('unknown').describe(
      'The first table name that this operation will evaluate. Use the value that was returned for <code>LastEvaluatedTableName</code> in a previous operation, so that you can obtain the next page of results.',
    ),
  ),
  'Limit?': type(ListTablesInputLimitSchema).and(
    type('unknown').describe(
      'A maximum number of table names to return. If this parameter is not specified, the limit is 100.',
    ),
  ),
}).describe('Represents the input of a <code>ListTables</code> operation.')

export type ListTablesInput = typeof ListTablesInputSchema.infer

export const ListTagsOfResourceOutputSchema = type({
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('The tags currently associated with the Amazon DynamoDB resource.'),
  ),
  'NextToken?': type(NextTokenStringSchema).and(
    type('unknown').describe(
      'If this value is returned, there are additional results to be displayed. To retrieve them, call ListTagsOfResource again, with NextToken set to this value.',
    ),
  ),
})

export type ListTagsOfResourceOutput = typeof ListTagsOfResourceOutputSchema.infer

export const ResourceArnStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1283 || ctx.mustBe('at most 1283 characters'))

export type ResourceArnString = typeof ResourceArnStringSchema.infer

export const ListTagsOfResourceInputSchema = type({
  ResourceArn: type(ResourceArnStringSchema).and(
    type('unknown').describe(
      'The Amazon DynamoDB resource with tags to be listed. This value is an Amazon Resource Name (ARN).',
    ),
  ),
  'NextToken?': type(NextTokenStringSchema).and(
    type('unknown').describe(
      'An optional string that, if supplied, must be copied from the output of a previous call to ListTagOfResource. When provided in this manner, this API fetches the next page of results.',
    ),
  ),
})

export type ListTagsOfResourceInput = typeof ListTagsOfResourceInputSchema.infer

export const PutItemOutputSchema = type({
  'Attributes?': type(AttributeMapSchema).and(
    type('unknown').describe(
      'The attribute values as they appeared before the <code>PutItem</code> operation, but only if <code>ReturnValues</code> is specified as <code>ALL_OLD</code> in the request. Each element consists of an attribute name and an attribute value.',
    ),
  ),
  'ConsumedCapacity?': type(ConsumedCapacitySchema).and(
    type('unknown').describe(
      'The capacity units consumed by the <code>PutItem</code> operation. The data returned includes the total provisioned throughput consumed, along with statistics for the table and any indexes involved in the operation. <code>ConsumedCapacity</code> is only returned if the <code>ReturnConsumedCapacity</code> parameter was specified. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/ProvisionedThroughputIntro.html">Provisioned Throughput</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
    ),
  ),
  'ItemCollectionMetrics?': type(ItemCollectionMetricsSchema).and(
    type('unknown').describe(
      '<p>Information about item collections, if any, that were affected by the <code>PutItem</code> operation. <code>ItemCollectionMetrics</code> is only returned if the <code>ReturnItemCollectionMetrics</code> parameter was specified. If the table does not have any local secondary indexes, this information is not returned in the response.</p> <p>Each <code>ItemCollectionMetrics</code> element consists of:</p> <ul> <li> <p> <code>ItemCollectionKey</code> - The partition key value of the item collection. This is the same as the partition key value of the item itself.</p> </li> <li> <p> <code>SizeEstimateRangeGB</code> - An estimate of item collection size, in gigabytes. This value is a two-element array containing a lower bound and an upper bound for the estimate. The estimate includes the size of all the items in the table, plus the size of all attributes projected into all of the local secondary indexes on that table. Use this estimate to measure whether a local secondary index is approaching its size limit.</p> <p>The estimate is subject to change over time; therefore, do not rely on the precision or accuracy of the estimate.</p> </li> </ul>',
    ),
  ),
}).describe('Represents the output of a <code>PutItem</code> operation.')

export type PutItemOutput = typeof PutItemOutputSchema.infer

export const PutItemInputSchema = type({
  TableName: type(TableNameSchema).and(
    type('unknown').describe('The name of the table to contain the item.'),
  ),
  Item: type(PutItemInputAttributeMapSchema).and(
    type('unknown').describe(
      '<p>A map of attribute name/value pairs, one for each attribute. Only the primary key attributes are required; you can optionally provide other attribute name-value pairs for the item.</p> <p>You must provide all of the attributes for the primary key. For example, with a simple primary key, you only need to provide a value for the partition key. For a composite primary key, you must provide both values for both the partition key and the sort key.</p> <p>If you specify any attributes that are part of an index key, then the data types for those attributes must match those of the schema in the table\'s attribute definition.</p> <p>Empty String and Binary attribute values are allowed. Attribute values of type String and Binary must have a length greater than zero if the attribute is used as a key attribute for a table or index.</p> <p>For more information about primary keys, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.CoreComponents.html#HowItWorks.CoreComponents.PrimaryKey">Primary Key</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p> <p>Each element in the <code>Item</code> map is an <code>AttributeValue</code> object.</p>',
    ),
  ),
  'Expected?': type(ExpectedAttributeMapSchema).and(
    type('unknown').describe(
      'This is a legacy parameter. Use <code>ConditionExpression</code> instead. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/LegacyConditionalParameters.Expected.html">Expected</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
    ),
  ),
  'ReturnValues?': type(ReturnValueSchema).and(
    type('unknown').describe(
      '<p>Use <code>ReturnValues</code> if you want to get the item attributes as they appeared before they were updated with the <code>PutItem</code> request. For <code>PutItem</code>, the valid values are:</p> <ul> <li> <p> <code>NONE</code> - If <code>ReturnValues</code> is not specified, or if its value is <code>NONE</code>, then nothing is returned. (This setting is the default for <code>ReturnValues</code>.)</p> </li> <li> <p> <code>ALL_OLD</code> - If <code>PutItem</code> overwrote an attribute name-value pair, then the content of the old item is returned.</p> </li> </ul> <p>The values returned are strongly consistent.</p> <p>There is no additional cost associated with requesting a return value aside from the small network and processing overhead of receiving a larger response. No read capacity units are consumed.</p> <note> <p>The <code>ReturnValues</code> parameter is used by several DynamoDB operations; however, <code>PutItem</code> does not recognize any values other than <code>NONE</code> or <code>ALL_OLD</code>.</p> </note>',
    ),
  ),
  'ReturnConsumedCapacity?': ReturnConsumedCapacitySchema,
  'ReturnItemCollectionMetrics?': type(ReturnItemCollectionMetricsSchema).and(
    type('unknown').describe(
      'Determines whether item collection metrics are returned. If set to <code>SIZE</code>, the response includes statistics about item collections, if any, that were modified during the operation are returned in the response. If set to <code>NONE</code> (the default), no statistics are returned.',
    ),
  ),
  'ConditionalOperator?': type(ConditionalOperatorSchema).and(
    type('unknown').describe(
      'This is a legacy parameter. Use <code>ConditionExpression</code> instead. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/LegacyConditionalParameters.ConditionalOperator.html">ConditionalOperator</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
    ),
  ),
  'ConditionExpression?': type(ConditionExpressionSchema).and(
    type('unknown').describe(
      '<p>A condition that must be satisfied in order for a conditional <code>PutItem</code> operation to succeed.</p> <p>An expression can contain any of the following:</p> <ul> <li> <p>Functions: <code>attribute_exists | attribute_not_exists | attribute_type | contains | begins_with | size</code> </p> <p>These function names are case-sensitive.</p> </li> <li> <p>Comparison operators: <code>= | &lt;&gt; | &lt; | &gt; | &lt;= | &gt;= | BETWEEN | IN </code> </p> </li> <li> <p> Logical operators: <code>AND | OR | NOT</code> </p> </li> </ul> <p>For more information on condition expressions, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.SpecifyingConditions.html">Condition Expressions</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
    ),
  ),
  'ExpressionAttributeNames?': type(ExpressionAttributeNameMapSchema).and(
    type('unknown').describe(
      '<p>One or more substitution tokens for attribute names in an expression. The following are some use cases for using <code>ExpressionAttributeNames</code>:</p> <ul> <li> <p>To access an attribute whose name conflicts with a DynamoDB reserved word.</p> </li> <li> <p>To create a placeholder for repeating occurrences of an attribute name in an expression.</p> </li> <li> <p>To prevent special characters in an attribute name from being misinterpreted in an expression.</p> </li> </ul> <p>Use the <b>#</b> character in an expression to dereference an attribute name. For example, consider the following attribute name:</p> <ul> <li> <p> <code>Percentile</code> </p> </li> </ul> <p>The name of this attribute conflicts with a reserved word, so it cannot be used directly in an expression. (For the complete list of reserved words, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/ReservedWords.html">Reserved Words</a> in the <i>Amazon DynamoDB Developer Guide</i>). To work around this, you could specify the following for <code>ExpressionAttributeNames</code>:</p> <ul> <li> <p> <code>{"#P":"Percentile"}</code> </p> </li> </ul> <p>You could then use this substitution in an expression, as in this example:</p> <ul> <li> <p> <code>#P = :val</code> </p> </li> </ul> <note> <p>Tokens that begin with the <b>:</b> character are <i>expression attribute values</i>, which are placeholders for the actual value at runtime.</p> </note> <p>For more information on expression attribute names, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.AccessingItemAttributes.html">Specifying Item Attributes</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
    ),
  ),
  'ExpressionAttributeValues?': type(ExpressionAttributeValueMapSchema).and(
    type('unknown').describe(
      '<p>One or more values that can be substituted in an expression.</p> <p>Use the <b>:</b> (colon) character in an expression to dereference an attribute value. For example, suppose that you wanted to check whether the value of the <i>ProductStatus</i> attribute was one of the following: </p> <p> <code>Available | Backordered | Discontinued</code> </p> <p>You would first need to specify <code>ExpressionAttributeValues</code> as follows:</p> <p> <code>{ ":avail":{"S":"Available"}, ":back":{"S":"Backordered"}, ":disc":{"S":"Discontinued"} }</code> </p> <p>You could then use these values in an expression, such as this:</p> <p> <code>ProductStatus IN (:avail, :back, :disc)</code> </p> <p>For more information on expression attribute values, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.SpecifyingConditions.html">Condition Expressions</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
    ),
  ),
  'ReturnValuesOnConditionCheckFailure?': type(ReturnValuesOnConditionCheckFailureSchema).and(
    type('unknown').describe(
      '<p>An optional parameter that returns the item attributes for a <code>PutItem</code> operation that failed a condition check.</p> <p>There is no additional cost associated with requesting a return value aside from the small network and processing overhead of receiving a larger response. No read capacity units are consumed.</p>',
    ),
  ),
}).describe('Represents the input of a <code>PutItem</code> operation.')

export type PutItemInput = typeof PutItemInputSchema.infer

export const IntegerSchema = type('number.integer')

export type Integer = typeof IntegerSchema.infer

export const QueryOutputSchema = type({
  'Items?': type(ItemListSchema).and(
    type('unknown').describe(
      'An array of item attributes that match the query criteria. Each element in this array consists of an attribute name and the value for that attribute.',
    ),
  ),
  'Count?': type(IntegerSchema).and(
    type('unknown').describe(
      '<p>The number of items in the response.</p> <p>If you used a <code>QueryFilter</code> in the request, then <code>Count</code> is the number of items returned after the filter was applied, and <code>ScannedCount</code> is the number of matching items before the filter was applied.</p> <p>If you did not use a filter in the request, then <code>Count</code> and <code>ScannedCount</code> are the same.</p>',
    ),
  ),
  'ScannedCount?': type(IntegerSchema).and(
    type('unknown').describe(
      '<p>The number of items evaluated, before any <code>QueryFilter</code> is applied. A high <code>ScannedCount</code> value with few, or no, <code>Count</code> results indicates an inefficient <code>Query</code> operation. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/QueryAndScan.html#Count">Count and ScannedCount</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p> <p>If you did not use a filter in the request, then <code>ScannedCount</code> is the same as <code>Count</code>.</p>',
    ),
  ),
  'LastEvaluatedKey?': type(KeySchema).and(
    type('unknown').describe(
      '<p>The primary key of the item where the operation stopped, inclusive of the previous result set. Use this value to start a new operation, excluding this value in the new request.</p> <p>If <code>LastEvaluatedKey</code> is empty, then the "last page" of results has been processed and there is no more data to be retrieved.</p> <p>If <code>LastEvaluatedKey</code> is not empty, it does not necessarily mean that there is more data in the result set. The only way to know when you have reached the end of the result set is when <code>LastEvaluatedKey</code> is empty.</p>',
    ),
  ),
  'ConsumedCapacity?': type(ConsumedCapacitySchema).and(
    type('unknown').describe(
      'The capacity units consumed by the <code>Query</code> operation. The data returned includes the total provisioned throughput consumed, along with statistics for the table and any indexes involved in the operation. <code>ConsumedCapacity</code> is only returned if the <code>ReturnConsumedCapacity</code> parameter was specified. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/ProvisionedThroughputIntro.html">Provisioned Throughput</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
    ),
  ),
}).describe('Represents the output of a <code>Query</code> operation.')

export type QueryOutput = typeof QueryOutputSchema.infer

export const SelectSchema = type(
  "'ALL_ATTRIBUTES' | 'ALL_PROJECTED_ATTRIBUTES' | 'SPECIFIC_ATTRIBUTES' | 'COUNT'",
)

export type Select = typeof SelectSchema.infer

export const ConditionSchema = type({
  'AttributeValueList?': type(AttributeValueListSchema).and(
    type('unknown').describe(
      '<p>One or more values to evaluate against the supplied attribute. The number of values in the list depends on the <code>ComparisonOperator</code> being used.</p> <p>For type Number, value comparisons are numeric.</p> <p>String value comparisons for greater than, equals, or less than are based on ASCII character code values. For example, <code>a</code> is greater than <code>A</code>, and <code>a</code> is greater than <code>B</code>. For a list of code values, see <a href="http://en.wikipedia.org/wiki/ASCII#ASCII_printable_characters">http://en.wikipedia.org/wiki/ASCII#ASCII_printable_characters</a>.</p> <p>For Binary, DynamoDB treats each byte of the binary data as unsigned when it compares binary values.</p>',
    ),
  ),
  ComparisonOperator: type(ComparisonOperatorSchema).and(
    type('unknown').describe(
      '<p>A comparator for evaluating attributes. For example, equals, greater than, less than, etc.</p> <p>The following comparison operators are available:</p> <p> <code>EQ | NE | LE | LT | GE | GT | NOT_NULL | NULL | CONTAINS | NOT_CONTAINS | BEGINS_WITH | IN | BETWEEN</code> </p> <p>The following are descriptions of each comparison operator.</p> <ul> <li> <p> <code>EQ</code> : Equal. <code>EQ</code> is supported for all data types, including lists and maps.</p> <p> <code>AttributeValueList</code> can contain only one <code>AttributeValue</code> element of type String, Number, Binary, String Set, Number Set, or Binary Set. If an item contains an <code>AttributeValue</code> element of a different type than the one provided in the request, the value does not match. For example, <code>{"S":"6"}</code> does not equal <code>{"N":"6"}</code>. Also, <code>{"N":"6"}</code> does not equal <code>{"NS":["6", "2", "1"]}</code>.</p> <p/> </li> <li> <p> <code>NE</code> : Not equal. <code>NE</code> is supported for all data types, including lists and maps.</p> <p> <code>AttributeValueList</code> can contain only one <code>AttributeValue</code> of type String, Number, Binary, String Set, Number Set, or Binary Set. If an item contains an <code>AttributeValue</code> of a different type than the one provided in the request, the value does not match. For example, <code>{"S":"6"}</code> does not equal <code>{"N":"6"}</code>. Also, <code>{"N":"6"}</code> does not equal <code>{"NS":["6", "2", "1"]}</code>.</p> <p/> </li> <li> <p> <code>LE</code> : Less than or equal. </p> <p> <code>AttributeValueList</code> can contain only one <code>AttributeValue</code> element of type String, Number, or Binary (not a set type). If an item contains an <code>AttributeValue</code> element of a different type than the one provided in the request, the value does not match. For example, <code>{"S":"6"}</code> does not equal <code>{"N":"6"}</code>. Also, <code>{"N":"6"}</code> does not compare to <code>{"NS":["6", "2", "1"]}</code>.</p> <p/> </li> <li> <p> <code>LT</code> : Less than. </p> <p> <code>AttributeValueList</code> can contain only one <code>AttributeValue</code> of type String, Number, or Binary (not a set type). If an item contains an <code>AttributeValue</code> element of a different type than the one provided in the request, the value does not match. For example, <code>{"S":"6"}</code> does not equal <code>{"N":"6"}</code>. Also, <code>{"N":"6"}</code> does not compare to <code>{"NS":["6", "2", "1"]}</code>.</p> <p/> </li> <li> <p> <code>GE</code> : Greater than or equal. </p> <p> <code>AttributeValueList</code> can contain only one <code>AttributeValue</code> element of type String, Number, or Binary (not a set type). If an item contains an <code>AttributeValue</code> element of a different type than the one provided in the request, the value does not match. For example, <code>{"S":"6"}</code> does not equal <code>{"N":"6"}</code>. Also, <code>{"N":"6"}</code> does not compare to <code>{"NS":["6", "2", "1"]}</code>.</p> <p/> </li> <li> <p> <code>GT</code> : Greater than. </p> <p> <code>AttributeValueList</code> can contain only one <code>AttributeValue</code> element of type String, Number, or Binary (not a set type). If an item contains an <code>AttributeValue</code> element of a different type than the one provided in the request, the value does not match. For example, <code>{"S":"6"}</code> does not equal <code>{"N":"6"}</code>. Also, <code>{"N":"6"}</code> does not compare to <code>{"NS":["6", "2", "1"]}</code>.</p> <p/> </li> <li> <p> <code>NOT_NULL</code> : The attribute exists. <code>NOT_NULL</code> is supported for all data types, including lists and maps.</p> <note> <p>This operator tests for the existence of an attribute, not its data type. If the data type of attribute "<code>a</code>" is null, and you evaluate it using <code>NOT_NULL</code>, the result is a Boolean <code>true</code>. This result is because the attribute "<code>a</code>" exists; its data type is not relevant to the <code>NOT_NULL</code> comparison operator.</p> </note> </li> <li> <p> <code>NULL</code> : The attribute does not exist. <code>NULL</code> is supported for all data types, including lists and maps.</p> <note> <p>This operator tests for the nonexistence of an attribute, not its data type. If the data type of attribute "<code>a</code>" is null, and you evaluate it using <code>NULL</code>, the result is a Boolean <code>false</code>. This is because the attribute "<code>a</code>" exists; its data type is not relevant to the <code>NULL</code> comparison operator.</p> </note> </li> <li> <p> <code>CONTAINS</code> : Checks for a subsequence, or value in a set.</p> <p> <code>AttributeValueList</code> can contain only one <code>AttributeValue</code> element of type String, Number, or Binary (not a set type). If the target attribute of the comparison is of type String, then the operator checks for a substring match. If the target attribute of the comparison is of type Binary, then the operator looks for a subsequence of the target that matches the input. If the target attribute of the comparison is a set ("<code>SS</code>", "<code>NS</code>", or "<code>BS</code>"), then the operator evaluates to true if it finds an exact match with any member of the set.</p> <p>CONTAINS is supported for lists: When evaluating "<code>a CONTAINS b</code>", "<code>a</code>" can be a list; however, "<code>b</code>" cannot be a set, a map, or a list.</p> </li> <li> <p> <code>NOT_CONTAINS</code> : Checks for absence of a subsequence, or absence of a value in a set.</p> <p> <code>AttributeValueList</code> can contain only one <code>AttributeValue</code> element of type String, Number, or Binary (not a set type). If the target attribute of the comparison is a String, then the operator checks for the absence of a substring match. If the target attribute of the comparison is Binary, then the operator checks for the absence of a subsequence of the target that matches the input. If the target attribute of the comparison is a set ("<code>SS</code>", "<code>NS</code>", or "<code>BS</code>"), then the operator evaluates to true if it <i>does not</i> find an exact match with any member of the set.</p> <p>NOT_CONTAINS is supported for lists: When evaluating "<code>a NOT CONTAINS b</code>", "<code>a</code>" can be a list; however, "<code>b</code>" cannot be a set, a map, or a list.</p> </li> <li> <p> <code>BEGINS_WITH</code> : Checks for a prefix. </p> <p> <code>AttributeValueList</code> can contain only one <code>AttributeValue</code> of type String or Binary (not a Number or a set type). The target attribute of the comparison must be of type String or Binary (not a Number or a set type).</p> <p/> </li> <li> <p> <code>IN</code> : Checks for matching elements in a list.</p> <p> <code>AttributeValueList</code> can contain one or more <code>AttributeValue</code> elements of type String, Number, or Binary. These attributes are compared against an existing attribute of an item. If any elements of the input are equal to the item attribute, the expression evaluates to true.</p> </li> <li> <p> <code>BETWEEN</code> : Greater than or equal to the first value, and less than or equal to the second value. </p> <p> <code>AttributeValueList</code> must contain two <code>AttributeValue</code> elements of the same type, either String, Number, or Binary (not a set type). A target attribute matches if the target value is greater than, or equal to, the first element and less than, or equal to, the second element. If an item contains an <code>AttributeValue</code> element of a different type than the one provided in the request, the value does not match. For example, <code>{"S":"6"}</code> does not compare to <code>{"N":"6"}</code>. Also, <code>{"N":"6"}</code> does not compare to <code>{"NS":["6", "2", "1"]}</code> </p> </li> </ul> <p>For usage examples of <code>AttributeValueList</code> and <code>ComparisonOperator</code>, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/LegacyConditionalParameters.html">Legacy Conditional Parameters</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
    ),
  ),
}).describe(
  '<p>Represents the selection criteria for a <code>Query</code> or <code>Scan</code> operation:</p> <ul> <li> <p>For a <code>Query</code> operation, <code>Condition</code> is used for specifying the <code>KeyConditions</code> to use when querying a table or an index. For <code>KeyConditions</code>, only the following comparison operators are supported:</p> <p> <code>EQ | LE | LT | GE | GT | BEGINS_WITH | BETWEEN</code> </p> <p> <code>Condition</code> is also used in a <code>QueryFilter</code>, which evaluates the query results and returns only the desired values.</p> </li> <li> <p>For a <code>Scan</code> operation, <code>Condition</code> is used in a <code>ScanFilter</code>, which evaluates the scan results and returns only the desired values.</p> </li> </ul>',
)

export type Condition = typeof ConditionSchema.infer

export const KeyConditionsSchema = type({ '[string]': ConditionSchema })

export type KeyConditions = typeof KeyConditionsSchema.infer

export const FilterConditionMapSchema = type({ '[string]': ConditionSchema })

export type FilterConditionMap = typeof FilterConditionMapSchema.infer

export const KeyExpressionSchema = type('string')

export type KeyExpression = typeof KeyExpressionSchema.infer

export const QueryInputSchema = type({
  TableName: type(TableNameSchema).and(
    type('unknown').describe('The name of the table containing the requested items.'),
  ),
  'IndexName?': type(IndexNameSchema).and(
    type('unknown').describe(
      'The name of an index to query. This index can be any local secondary index or global secondary index on the table. Note that if you use the <code>IndexName</code> parameter, you must also provide <code>TableName.</code> ',
    ),
  ),
  'Select?': type(SelectSchema).and(
    type('unknown').describe(
      '<p>The attributes to be returned in the result. You can retrieve all item attributes, specific item attributes, the count of matching items, or in the case of an index, some or all of the attributes projected into the index.</p> <ul> <li> <p> <code>ALL_ATTRIBUTES</code> - Returns all of the item attributes from the specified table or index. If you query a local secondary index, then for each matching item in the index, DynamoDB fetches the entire item from the parent table. If the index is configured to project all item attributes, then all of the data can be obtained from the local secondary index, and no fetching is required.</p> </li> <li> <p> <code>ALL_PROJECTED_ATTRIBUTES</code> - Allowed only when querying an index. Retrieves all attributes that have been projected into the index. If the index is configured to project all attributes, this return value is equivalent to specifying <code>ALL_ATTRIBUTES</code>.</p> </li> <li> <p> <code>COUNT</code> - Returns the number of matching items, rather than the matching items themselves. Note that this uses the same quantity of read capacity units as getting the items, and is subject to the same item size calculations.</p> </li> <li> <p> <code>SPECIFIC_ATTRIBUTES</code> - Returns only the attributes listed in <code>ProjectionExpression</code>. This return value is equivalent to specifying <code>ProjectionExpression</code> without specifying any value for <code>Select</code>.</p> <p>If you query or scan a local secondary index and request only attributes that are projected into that index, the operation will read only the index and not the table. If any of the requested attributes are not projected into the local secondary index, DynamoDB fetches each of these attributes from the parent table. This extra fetching incurs additional throughput cost and latency.</p> <p>If you query or scan a global secondary index, you can only request attributes that are projected into the index. Global secondary index queries cannot fetch attributes from the parent table.</p> </li> </ul> <p>If neither <code>Select</code> nor <code>ProjectionExpression</code> are specified, DynamoDB defaults to <code>ALL_ATTRIBUTES</code> when accessing a table, and <code>ALL_PROJECTED_ATTRIBUTES</code> when accessing an index. You cannot use both <code>Select</code> and <code>ProjectionExpression</code> together in a single request, unless the value for <code>Select</code> is <code>SPECIFIC_ATTRIBUTES</code>. (This usage is equivalent to specifying <code>ProjectionExpression</code> without any value for <code>Select</code>.)</p> <note> <p>If you use the <code>ProjectionExpression</code> parameter, then the value for <code>Select</code> can only be <code>SPECIFIC_ATTRIBUTES</code>. Any other value for <code>Select</code> will return an error.</p> </note>',
    ),
  ),
  'AttributesToGet?': type(AttributeNameListSchema).and(
    type('unknown').describe(
      'This is a legacy parameter. Use <code>ProjectionExpression</code> instead. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/LegacyConditionalParameters.AttributesToGet.html">AttributesToGet</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
    ),
  ),
  'Limit?': type(PositiveIntegerObjectSchema).and(
    type('unknown').describe(
      'The maximum number of items to evaluate (not necessarily the number of matching items). If DynamoDB processes the number of items up to the limit while processing the results, it stops the operation and returns the matching values up to that point, and a key in <code>LastEvaluatedKey</code> to apply in a subsequent operation, so that you can pick up where you left off. Also, if the processed dataset size exceeds 1 MB before DynamoDB reaches this limit, it stops the operation and returns the matching values up to the limit, and a key in <code>LastEvaluatedKey</code> to apply in a subsequent operation to continue the operation. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/QueryAndScan.html">Query and Scan</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
    ),
  ),
  'ConsistentRead?': type(ConsistentReadSchema).and(
    type('unknown').describe(
      '<p>Determines the read consistency model: If set to <code>true</code>, then the operation uses strongly consistent reads; otherwise, the operation uses eventually consistent reads.</p> <p>Strongly consistent reads are not supported on global secondary indexes. If you query a global secondary index with <code>ConsistentRead</code> set to <code>true</code>, you will receive a <code>ValidationException</code>.</p>',
    ),
  ),
  'KeyConditions?': type(KeyConditionsSchema).and(
    type('unknown').describe(
      'This is a legacy parameter. Use <code>KeyConditionExpression</code> instead. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/LegacyConditionalParameters.KeyConditions.html">KeyConditions</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
    ),
  ),
  'QueryFilter?': type(FilterConditionMapSchema).and(
    type('unknown').describe(
      'This is a legacy parameter. Use <code>FilterExpression</code> instead. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/LegacyConditionalParameters.QueryFilter.html">QueryFilter</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
    ),
  ),
  'ConditionalOperator?': type(ConditionalOperatorSchema).and(
    type('unknown').describe(
      'This is a legacy parameter. Use <code>FilterExpression</code> instead. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/LegacyConditionalParameters.ConditionalOperator.html">ConditionalOperator</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
    ),
  ),
  'ScanIndexForward?': type(BooleanObjectSchema).and(
    type('unknown').describe(
      '<p>Specifies the order for index traversal: If <code>true</code> (default), the traversal is performed in ascending order; if <code>false</code>, the traversal is performed in descending order. </p> <p>Items with the same partition key value are stored in sorted order by sort key. If the sort key data type is Number, the results are stored in numeric order. For type String, the results are stored in order of UTF-8 bytes. For type Binary, DynamoDB treats each byte of the binary data as unsigned.</p> <p>If <code>ScanIndexForward</code> is <code>true</code>, DynamoDB returns the results in the order in which they are stored (by sort key value). This is the default behavior. If <code>ScanIndexForward</code> is <code>false</code>, DynamoDB reads the results in reverse order by sort key value, and then returns the results to the client.</p>',
    ),
  ),
  'ExclusiveStartKey?': type(KeySchema).and(
    type('unknown').describe(
      '<p>The primary key of the first item that this operation will evaluate. Use the value that was returned for <code>LastEvaluatedKey</code> in the previous operation.</p> <p>The data type for <code>ExclusiveStartKey</code> must be String, Number, or Binary. No set data types are allowed.</p>',
    ),
  ),
  'ReturnConsumedCapacity?': ReturnConsumedCapacitySchema,
  'ProjectionExpression?': type(ProjectionExpressionSchema).and(
    type('unknown').describe(
      '<p>A string that identifies one or more attributes to retrieve from the table. These attributes can include scalars, sets, or elements of a JSON document. The attributes in the expression must be separated by commas.</p> <p>If no attribute names are specified, then all attributes will be returned. If any of the requested attributes are not found, they will not appear in the result.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.AccessingItemAttributes.html">Accessing Item Attributes</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
    ),
  ),
  'FilterExpression?': type(ConditionExpressionSchema).and(
    type('unknown').describe(
      '<p>A string that contains conditions that DynamoDB applies after the <code>Query</code> operation, but before the data is returned to you. Items that do not satisfy the <code>FilterExpression</code> criteria are not returned.</p> <p>A <code>FilterExpression</code> does not allow key attributes. You cannot define a filter expression based on a partition key or a sort key.</p> <note> <p>A <code>FilterExpression</code> is applied after the items have already been read; the process of filtering does not consume any additional read capacity units.</p> </note> <p>For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/QueryAndScan.html#Query.FilterExpression">Filter Expressions</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
    ),
  ),
  'KeyConditionExpression?': type(KeyExpressionSchema).and(
    type('unknown').describe(
      '<p>The condition that specifies the key values for items to be retrieved by the <code>Query</code> action.</p> <p>The condition must perform an equality test on a single partition key value.</p> <p>The condition can optionally perform one of several comparison tests on a single sort key value. This allows <code>Query</code> to retrieve one item with a given partition key value and sort key value, or several items that have the same partition key value but different sort key values.</p> <p>The partition key equality test is required, and must be specified in the following format:</p> <p> <code>partitionKeyName</code> <i>=</i> <code>:partitionkeyval</code> </p> <p>If you also want to provide a condition for the sort key, it must be combined using <code>AND</code> with the condition for the sort key. Following is an example, using the <b>=</b> comparison operator for the sort key:</p> <p> <code>partitionKeyName</code> <code>=</code> <code>:partitionkeyval</code> <code>AND</code> <code>sortKeyName</code> <code>=</code> <code>:sortkeyval</code> </p> <p>Valid comparisons for the sort key condition are as follows:</p> <ul> <li> <p> <code>sortKeyName</code> <code>=</code> <code>:sortkeyval</code> - true if the sort key value is equal to <code>:sortkeyval</code>.</p> </li> <li> <p> <code>sortKeyName</code> <code>&lt;</code> <code>:sortkeyval</code> - true if the sort key value is less than <code>:sortkeyval</code>.</p> </li> <li> <p> <code>sortKeyName</code> <code>&lt;=</code> <code>:sortkeyval</code> - true if the sort key value is less than or equal to <code>:sortkeyval</code>.</p> </li> <li> <p> <code>sortKeyName</code> <code>&gt;</code> <code>:sortkeyval</code> - true if the sort key value is greater than <code>:sortkeyval</code>.</p> </li> <li> <p> <code>sortKeyName</code> <code>&gt;= </code> <code>:sortkeyval</code> - true if the sort key value is greater than or equal to <code>:sortkeyval</code>.</p> </li> <li> <p> <code>sortKeyName</code> <code>BETWEEN</code> <code>:sortkeyval1</code> <code>AND</code> <code>:sortkeyval2</code> - true if the sort key value is greater than or equal to <code>:sortkeyval1</code>, and less than or equal to <code>:sortkeyval2</code>.</p> </li> <li> <p> <code>begins_with (</code> <code>sortKeyName</code>, <code>:sortkeyval</code> <code>)</code> - true if the sort key value begins with a particular operand. (You cannot use this function with a sort key that is of type Number.) Note that the function name <code>begins_with</code> is case-sensitive.</p> </li> </ul> <p>Use the <code>ExpressionAttributeValues</code> parameter to replace tokens such as <code>:partitionval</code> and <code>:sortval</code> with actual values at runtime.</p> <p>You can optionally use the <code>ExpressionAttributeNames</code> parameter to replace the names of the partition key and sort key with placeholder tokens. This option might be necessary if an attribute name conflicts with a DynamoDB reserved word. For example, the following <code>KeyConditionExpression</code> parameter causes an error because <i>Size</i> is a reserved word:</p> <ul> <li> <p> <code>Size = :myval</code> </p> </li> </ul> <p>To work around this, define a placeholder (such a <code>#S</code>) to represent the attribute name <i>Size</i>. <code>KeyConditionExpression</code> then is as follows:</p> <ul> <li> <p> <code>#S = :myval</code> </p> </li> </ul> <p>For a list of reserved words, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/ReservedWords.html">Reserved Words</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p> <p>For more information on <code>ExpressionAttributeNames</code> and <code>ExpressionAttributeValues</code>, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/ExpressionPlaceholders.html">Using Placeholders for Attribute Names and Values</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
    ),
  ),
  'ExpressionAttributeNames?': type(ExpressionAttributeNameMapSchema).and(
    type('unknown').describe(
      '<p>One or more substitution tokens for attribute names in an expression. The following are some use cases for using <code>ExpressionAttributeNames</code>:</p> <ul> <li> <p>To access an attribute whose name conflicts with a DynamoDB reserved word.</p> </li> <li> <p>To create a placeholder for repeating occurrences of an attribute name in an expression.</p> </li> <li> <p>To prevent special characters in an attribute name from being misinterpreted in an expression.</p> </li> </ul> <p>Use the <b>#</b> character in an expression to dereference an attribute name. For example, consider the following attribute name:</p> <ul> <li> <p> <code>Percentile</code> </p> </li> </ul> <p>The name of this attribute conflicts with a reserved word, so it cannot be used directly in an expression. (For the complete list of reserved words, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/ReservedWords.html">Reserved Words</a> in the <i>Amazon DynamoDB Developer Guide</i>). To work around this, you could specify the following for <code>ExpressionAttributeNames</code>:</p> <ul> <li> <p> <code>{"#P":"Percentile"}</code> </p> </li> </ul> <p>You could then use this substitution in an expression, as in this example:</p> <ul> <li> <p> <code>#P = :val</code> </p> </li> </ul> <note> <p>Tokens that begin with the <b>:</b> character are <i>expression attribute values</i>, which are placeholders for the actual value at runtime.</p> </note> <p>For more information on expression attribute names, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.AccessingItemAttributes.html">Specifying Item Attributes</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
    ),
  ),
  'ExpressionAttributeValues?': type(ExpressionAttributeValueMapSchema).and(
    type('unknown').describe(
      '<p>One or more values that can be substituted in an expression.</p> <p>Use the <b>:</b> (colon) character in an expression to dereference an attribute value. For example, suppose that you wanted to check whether the value of the <i>ProductStatus</i> attribute was one of the following: </p> <p> <code>Available | Backordered | Discontinued</code> </p> <p>You would first need to specify <code>ExpressionAttributeValues</code> as follows:</p> <p> <code>{ ":avail":{"S":"Available"}, ":back":{"S":"Backordered"}, ":disc":{"S":"Discontinued"} }</code> </p> <p>You could then use these values in an expression, such as this:</p> <p> <code>ProductStatus IN (:avail, :back, :disc)</code> </p> <p>For more information on expression attribute values, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.SpecifyingConditions.html">Specifying Conditions</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
    ),
  ),
}).describe('Represents the input of a <code>Query</code> operation.')

export type QueryInput = typeof QueryInputSchema.infer

export const RestoreTableFromBackupOutputSchema = type({
  'TableDescription?': type(TableDescriptionSchema).and(
    type('unknown').describe('The description of the table created from an existing backup.'),
  ),
})

export type RestoreTableFromBackupOutput = typeof RestoreTableFromBackupOutputSchema.infer

export const RestoreTableFromBackupInputSchema = type({
  TargetTableName: type(TableNameSchema).and(
    type('unknown').describe('The name of the new table to which the backup must be restored.'),
  ),
  BackupArn: type(BackupArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) associated with the backup.'),
  ),
  'BillingModeOverride?': type(BillingModeSchema).and(
    type('unknown').describe('The billing mode of the restored table.'),
  ),
  'GlobalSecondaryIndexOverride?': type(GlobalSecondaryIndexListSchema).and(
    type('unknown').describe(
      'List of global secondary indexes for the restored table. The indexes provided should match existing secondary indexes. You can choose to exclude some or all of the indexes at the time of restore.',
    ),
  ),
  'LocalSecondaryIndexOverride?': type(LocalSecondaryIndexListSchema).and(
    type('unknown').describe(
      'List of local secondary indexes for the restored table. The indexes provided should match existing secondary indexes. You can choose to exclude some or all of the indexes at the time of restore.',
    ),
  ),
  'ProvisionedThroughputOverride?': type(ProvisionedThroughputSchema).and(
    type('unknown').describe('Provisioned throughput settings for the restored table.'),
  ),
  'SSESpecificationOverride?': type(SSESpecificationSchema).and(
    type('unknown').describe('The new server-side encryption settings for the restored table.'),
  ),
})

export type RestoreTableFromBackupInput = typeof RestoreTableFromBackupInputSchema.infer

export const TableAlreadyExistsExceptionSchema = type('unknown')

export type TableAlreadyExistsException = typeof TableAlreadyExistsExceptionSchema.infer

export const RestoreTableToPointInTimeOutputSchema = type({
  'TableDescription?': type(TableDescriptionSchema).and(
    type('unknown').describe('Represents the properties of a table.'),
  ),
})

export type RestoreTableToPointInTimeOutput = typeof RestoreTableToPointInTimeOutputSchema.infer

export const RestoreTableToPointInTimeInputSchema = type({
  'SourceTableArn?': type(TableArnSchema).and(
    type('unknown').describe(
      'The DynamoDB table that will be restored. This value is an Amazon Resource Name (ARN).',
    ),
  ),
  'SourceTableName?': type(TableNameSchema).and(
    type('unknown').describe('Name of the source table that is being restored.'),
  ),
  TargetTableName: type(TableNameSchema).and(
    type('unknown').describe('The name of the new table to which it must be restored to.'),
  ),
  'UseLatestRestorableTime?': type(BooleanObjectSchema).and(
    type('unknown').describe(
      'Restore the table to the latest possible time. <code>LatestRestorableDateTime</code> is typically 5 minutes before the current time. ',
    ),
  ),
  'RestoreDateTime?': type(DateSchema).and(
    type('unknown').describe('Time in the past to restore the table to.'),
  ),
  'BillingModeOverride?': type(BillingModeSchema).and(
    type('unknown').describe('The billing mode of the restored table.'),
  ),
  'GlobalSecondaryIndexOverride?': type(GlobalSecondaryIndexListSchema).and(
    type('unknown').describe(
      'List of global secondary indexes for the restored table. The indexes provided should match existing secondary indexes. You can choose to exclude some or all of the indexes at the time of restore.',
    ),
  ),
  'LocalSecondaryIndexOverride?': type(LocalSecondaryIndexListSchema).and(
    type('unknown').describe(
      'List of local secondary indexes for the restored table. The indexes provided should match existing secondary indexes. You can choose to exclude some or all of the indexes at the time of restore.',
    ),
  ),
  'ProvisionedThroughputOverride?': type(ProvisionedThroughputSchema).and(
    type('unknown').describe('Provisioned throughput settings for the restored table.'),
  ),
  'SSESpecificationOverride?': type(SSESpecificationSchema).and(
    type('unknown').describe('The new server-side encryption settings for the restored table.'),
  ),
})

export type RestoreTableToPointInTimeInput = typeof RestoreTableToPointInTimeInputSchema.infer

export const InvalidRestoreTimeExceptionSchema = type('unknown')

export type InvalidRestoreTimeException = typeof InvalidRestoreTimeExceptionSchema.infer

export const ScanOutputSchema = type({
  'Items?': type(ItemListSchema).and(
    type('unknown').describe(
      'An array of item attributes that match the scan criteria. Each element in this array consists of an attribute name and the value for that attribute.',
    ),
  ),
  'Count?': type(IntegerSchema).and(
    type('unknown').describe(
      '<p>The number of items in the response.</p> <p>If you set <code>ScanFilter</code> in the request, then <code>Count</code> is the number of items returned after the filter was applied, and <code>ScannedCount</code> is the number of matching items before the filter was applied.</p> <p>If you did not use a filter in the request, then <code>Count</code> is the same as <code>ScannedCount</code>.</p>',
    ),
  ),
  'ScannedCount?': type(IntegerSchema).and(
    type('unknown').describe(
      '<p>The number of items evaluated, before any <code>ScanFilter</code> is applied. A high <code>ScannedCount</code> value with few, or no, <code>Count</code> results indicates an inefficient <code>Scan</code> operation. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/QueryAndScan.html#Count">Count and ScannedCount</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p> <p>If you did not use a filter in the request, then <code>ScannedCount</code> is the same as <code>Count</code>.</p>',
    ),
  ),
  'LastEvaluatedKey?': type(KeySchema).and(
    type('unknown').describe(
      '<p>The primary key of the item where the operation stopped, inclusive of the previous result set. Use this value to start a new operation, excluding this value in the new request.</p> <p>If <code>LastEvaluatedKey</code> is empty, then the "last page" of results has been processed and there is no more data to be retrieved.</p> <p>If <code>LastEvaluatedKey</code> is not empty, it does not necessarily mean that there is more data in the result set. The only way to know when you have reached the end of the result set is when <code>LastEvaluatedKey</code> is empty.</p>',
    ),
  ),
  'ConsumedCapacity?': type(ConsumedCapacitySchema).and(
    type('unknown').describe(
      'The capacity units consumed by the <code>Scan</code> operation. The data returned includes the total provisioned throughput consumed, along with statistics for the table and any indexes involved in the operation. <code>ConsumedCapacity</code> is only returned if the <code>ReturnConsumedCapacity</code> parameter was specified. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/ProvisionedThroughput.html#ItemSizeCalculations.Reads">Provisioned Throughput</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
    ),
  ),
}).describe('Represents the output of a <code>Scan</code> operation.')

export type ScanOutput = typeof ScanOutputSchema.infer

export const ScanTotalSegmentsSchema = type('number.integer >= 1 & number.integer <= 1000000')

export type ScanTotalSegments = typeof ScanTotalSegmentsSchema.infer

export const ScanSegmentSchema = type('number.integer >= 0 & number.integer <= 999999')

export type ScanSegment = typeof ScanSegmentSchema.infer

export const ScanInputSchema = type({
  TableName: type(TableNameSchema).and(
    type('unknown').describe(
      'The name of the table containing the requested items; or, if you provide <code>IndexName</code>, the name of the table to which that index belongs.',
    ),
  ),
  'IndexName?': type(IndexNameSchema).and(
    type('unknown').describe(
      'The name of a secondary index to scan. This index can be any local secondary index or global secondary index. Note that if you use the <code>IndexName</code> parameter, you must also provide <code>TableName</code>.',
    ),
  ),
  'AttributesToGet?': type(AttributeNameListSchema).and(
    type('unknown').describe(
      'This is a legacy parameter. Use <code>ProjectionExpression</code> instead. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/LegacyConditionalParameters.AttributesToGet.html">AttributesToGet</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
    ),
  ),
  'Limit?': type(PositiveIntegerObjectSchema).and(
    type('unknown').describe(
      'The maximum number of items to evaluate (not necessarily the number of matching items). If DynamoDB processes the number of items up to the limit while processing the results, it stops the operation and returns the matching values up to that point, and a key in <code>LastEvaluatedKey</code> to apply in a subsequent operation, so that you can pick up where you left off. Also, if the processed dataset size exceeds 1 MB before DynamoDB reaches this limit, it stops the operation and returns the matching values up to the limit, and a key in <code>LastEvaluatedKey</code> to apply in a subsequent operation to continue the operation. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/QueryAndScan.html">Working with Queries</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
    ),
  ),
  'Select?': type(SelectSchema).and(
    type('unknown').describe(
      '<p>The attributes to be returned in the result. You can retrieve all item attributes, specific item attributes, the count of matching items, or in the case of an index, some or all of the attributes projected into the index.</p> <ul> <li> <p> <code>ALL_ATTRIBUTES</code> - Returns all of the item attributes from the specified table or index. If you query a local secondary index, then for each matching item in the index, DynamoDB fetches the entire item from the parent table. If the index is configured to project all item attributes, then all of the data can be obtained from the local secondary index, and no fetching is required.</p> </li> <li> <p> <code>ALL_PROJECTED_ATTRIBUTES</code> - Allowed only when querying an index. Retrieves all attributes that have been projected into the index. If the index is configured to project all attributes, this return value is equivalent to specifying <code>ALL_ATTRIBUTES</code>.</p> </li> <li> <p> <code>COUNT</code> - Returns the number of matching items, rather than the matching items themselves. Note that this uses the same quantity of read capacity units as getting the items, and is subject to the same item size calculations.</p> </li> <li> <p> <code>SPECIFIC_ATTRIBUTES</code> - Returns only the attributes listed in <code>ProjectionExpression</code>. This return value is equivalent to specifying <code>ProjectionExpression</code> without specifying any value for <code>Select</code>.</p> <p>If you query or scan a local secondary index and request only attributes that are projected into that index, the operation reads only the index and not the table. If any of the requested attributes are not projected into the local secondary index, DynamoDB fetches each of these attributes from the parent table. This extra fetching incurs additional throughput cost and latency.</p> <p>If you query or scan a global secondary index, you can only request attributes that are projected into the index. Global secondary index queries cannot fetch attributes from the parent table.</p> </li> </ul> <p>If neither <code>Select</code> nor <code>ProjectionExpression</code> are specified, DynamoDB defaults to <code>ALL_ATTRIBUTES</code> when accessing a table, and <code>ALL_PROJECTED_ATTRIBUTES</code> when accessing an index. You cannot use both <code>Select</code> and <code>ProjectionExpression</code> together in a single request, unless the value for <code>Select</code> is <code>SPECIFIC_ATTRIBUTES</code>. (This usage is equivalent to specifying <code>ProjectionExpression</code> without any value for <code>Select</code>.)</p> <note> <p>If you use the <code>ProjectionExpression</code> parameter, then the value for <code>Select</code> can only be <code>SPECIFIC_ATTRIBUTES</code>. Any other value for <code>Select</code> will return an error.</p> </note>',
    ),
  ),
  'ScanFilter?': type(FilterConditionMapSchema).and(
    type('unknown').describe(
      'This is a legacy parameter. Use <code>FilterExpression</code> instead. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/LegacyConditionalParameters.ScanFilter.html">ScanFilter</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
    ),
  ),
  'ConditionalOperator?': type(ConditionalOperatorSchema).and(
    type('unknown').describe(
      'This is a legacy parameter. Use <code>FilterExpression</code> instead. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/LegacyConditionalParameters.ConditionalOperator.html">ConditionalOperator</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
    ),
  ),
  'ExclusiveStartKey?': type(KeySchema).and(
    type('unknown').describe(
      '<p>The primary key of the first item that this operation will evaluate. Use the value that was returned for <code>LastEvaluatedKey</code> in the previous operation.</p> <p>The data type for <code>ExclusiveStartKey</code> must be String, Number or Binary. No set data types are allowed.</p> <p>In a parallel scan, a <code>Scan</code> request that includes <code>ExclusiveStartKey</code> must specify the same segment whose previous <code>Scan</code> returned the corresponding value of <code>LastEvaluatedKey</code>.</p>',
    ),
  ),
  'ReturnConsumedCapacity?': ReturnConsumedCapacitySchema,
  'TotalSegments?': type(ScanTotalSegmentsSchema).and(
    type('unknown').describe(
      '<p>For a parallel <code>Scan</code> request, <code>TotalSegments</code> represents the total number of segments into which the <code>Scan</code> operation will be divided. The value of <code>TotalSegments</code> corresponds to the number of application workers that will perform the parallel scan. For example, if you want to use four application threads to scan a table or an index, specify a <code>TotalSegments</code> value of 4.</p> <p>The value for <code>TotalSegments</code> must be greater than or equal to 1, and less than or equal to 1000000. If you specify a <code>TotalSegments</code> value of 1, the <code>Scan</code> operation will be sequential rather than parallel.</p> <p>If you specify <code>TotalSegments</code>, you must also specify <code>Segment</code>.</p>',
    ),
  ),
  'Segment?': type(ScanSegmentSchema).and(
    type('unknown').describe(
      '<p>For a parallel <code>Scan</code> request, <code>Segment</code> identifies an individual segment to be scanned by an application worker.</p> <p>Segment IDs are zero-based, so the first segment is always 0. For example, if you want to use four application threads to scan a table or an index, then the first thread specifies a <code>Segment</code> value of 0, the second thread specifies 1, and so on.</p> <p>The value of <code>LastEvaluatedKey</code> returned from a parallel <code>Scan</code> request must be used as <code>ExclusiveStartKey</code> with the same segment ID in a subsequent <code>Scan</code> operation.</p> <p>The value for <code>Segment</code> must be greater than or equal to 0, and less than the value provided for <code>TotalSegments</code>.</p> <p>If you provide <code>Segment</code>, you must also provide <code>TotalSegments</code>.</p>',
    ),
  ),
  'ProjectionExpression?': type(ProjectionExpressionSchema).and(
    type('unknown').describe(
      '<p>A string that identifies one or more attributes to retrieve from the specified table or index. These attributes can include scalars, sets, or elements of a JSON document. The attributes in the expression must be separated by commas.</p> <p>If no attribute names are specified, then all attributes will be returned. If any of the requested attributes are not found, they will not appear in the result.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.AccessingItemAttributes.html">Specifying Item Attributes</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
    ),
  ),
  'FilterExpression?': type(ConditionExpressionSchema).and(
    type('unknown').describe(
      '<p>A string that contains conditions that DynamoDB applies after the <code>Scan</code> operation, but before the data is returned to you. Items that do not satisfy the <code>FilterExpression</code> criteria are not returned.</p> <note> <p>A <code>FilterExpression</code> is applied after the items have already been read; the process of filtering does not consume any additional read capacity units.</p> </note> <p>For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/QueryAndScan.html#Query.FilterExpression">Filter Expressions</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
    ),
  ),
  'ExpressionAttributeNames?': type(ExpressionAttributeNameMapSchema).and(
    type('unknown').describe(
      '<p>One or more substitution tokens for attribute names in an expression. The following are some use cases for using <code>ExpressionAttributeNames</code>:</p> <ul> <li> <p>To access an attribute whose name conflicts with a DynamoDB reserved word.</p> </li> <li> <p>To create a placeholder for repeating occurrences of an attribute name in an expression.</p> </li> <li> <p>To prevent special characters in an attribute name from being misinterpreted in an expression.</p> </li> </ul> <p>Use the <b>#</b> character in an expression to dereference an attribute name. For example, consider the following attribute name:</p> <ul> <li> <p> <code>Percentile</code> </p> </li> </ul> <p>The name of this attribute conflicts with a reserved word, so it cannot be used directly in an expression. (For the complete list of reserved words, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/ReservedWords.html">Reserved Words</a> in the <i>Amazon DynamoDB Developer Guide</i>). To work around this, you could specify the following for <code>ExpressionAttributeNames</code>:</p> <ul> <li> <p> <code>{"#P":"Percentile"}</code> </p> </li> </ul> <p>You could then use this substitution in an expression, as in this example:</p> <ul> <li> <p> <code>#P = :val</code> </p> </li> </ul> <note> <p>Tokens that begin with the <b>:</b> character are <i>expression attribute values</i>, which are placeholders for the actual value at runtime.</p> </note> <p>For more information on expression attribute names, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.AccessingItemAttributes.html">Specifying Item Attributes</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
    ),
  ),
  'ExpressionAttributeValues?': type(ExpressionAttributeValueMapSchema).and(
    type('unknown').describe(
      '<p>One or more values that can be substituted in an expression.</p> <p>Use the <b>:</b> (colon) character in an expression to dereference an attribute value. For example, suppose that you wanted to check whether the value of the <code>ProductStatus</code> attribute was one of the following: </p> <p> <code>Available | Backordered | Discontinued</code> </p> <p>You would first need to specify <code>ExpressionAttributeValues</code> as follows:</p> <p> <code>{ ":avail":{"S":"Available"}, ":back":{"S":"Backordered"}, ":disc":{"S":"Discontinued"} }</code> </p> <p>You could then use these values in an expression, such as this:</p> <p> <code>ProductStatus IN (:avail, :back, :disc)</code> </p> <p>For more information on expression attribute values, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.SpecifyingConditions.html">Condition Expressions</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
    ),
  ),
  'ConsistentRead?': type(ConsistentReadSchema).and(
    type('unknown').describe(
      '<p>A Boolean value that determines the read consistency model during the scan:</p> <ul> <li> <p>If <code>ConsistentRead</code> is <code>false</code>, then the data returned from <code>Scan</code> might not contain the results from other recently completed write operations (<code>PutItem</code>, <code>UpdateItem</code>, or <code>DeleteItem</code>).</p> </li> <li> <p>If <code>ConsistentRead</code> is <code>true</code>, then all of the write operations that completed before the <code>Scan</code> began are guaranteed to be contained in the <code>Scan</code> response.</p> </li> </ul> <p>The default setting for <code>ConsistentRead</code> is <code>false</code>.</p> <p>The <code>ConsistentRead</code> parameter is not supported on global secondary indexes. If you scan a global secondary index with <code>ConsistentRead</code> set to true, you will receive a <code>ValidationException</code>.</p>',
    ),
  ),
}).describe('Represents the input of a <code>Scan</code> operation.')

export type ScanInput = typeof ScanInputSchema.infer

export const TagResourceInputSchema = type({
  ResourceArn: type(ResourceArnStringSchema).and(
    type('unknown').describe(
      'Identifies the Amazon DynamoDB resource to which tags should be added. This value is an Amazon Resource Name (ARN).',
    ),
  ),
  Tags: type(TagListSchema).and(
    type('unknown').describe('The tags to be assigned to the Amazon DynamoDB resource.'),
  ),
})

export type TagResourceInput = typeof TagResourceInputSchema.infer

export const TransactGetItemsOutputSchema = type({
  'ConsumedCapacity?': type(ConsumedCapacityMultipleSchema).and(
    type('unknown').describe(
      'If the <i>ReturnConsumedCapacity</i> value was <code>TOTAL</code>, this is an array of <code>ConsumedCapacity</code> objects, one for each table addressed by <code>TransactGetItem</code> objects in the <i>TransactItems</i> parameter. These <code>ConsumedCapacity</code> objects report the read-capacity units consumed by the <code>TransactGetItems</code> call in that table.',
    ),
  ),
  'Responses?': type(ItemResponseListSchema).and(
    type('unknown').describe(
      '<p>An ordered array of up to 100 <code>ItemResponse</code> objects, each of which corresponds to the <code>TransactGetItem</code> object in the same position in the <i>TransactItems</i> array. Each <code>ItemResponse</code> object contains a Map of the name-value pairs that are the projected attributes of the requested item.</p> <p>If a requested item could not be retrieved, the corresponding <code>ItemResponse</code> object is Null, or if the requested item has no projected attributes, the corresponding <code>ItemResponse</code> object is an empty Map. </p>',
    ),
  ),
})

export type TransactGetItemsOutput = typeof TransactGetItemsOutputSchema.infer

export const GetSchema = type({
  Key: type(KeySchema).and(
    type('unknown').describe(
      'A map of attribute names to <code>AttributeValue</code> objects that specifies the primary key of the item to retrieve.',
    ),
  ),
  TableName: type(TableNameSchema).and(
    type('unknown').describe('The name of the table from which to retrieve the specified item.'),
  ),
  'ProjectionExpression?': type(ProjectionExpressionSchema).and(
    type('unknown').describe(
      'A string that identifies one or more attributes of the specified item to retrieve from the table. The attributes in the expression must be separated by commas. If no attribute names are specified, then all attributes of the specified item are returned. If any of the requested attributes are not found, they do not appear in the result.',
    ),
  ),
  'ExpressionAttributeNames?': type(ExpressionAttributeNameMapSchema).and(
    type('unknown').describe(
      'One or more substitution tokens for attribute names in the ProjectionExpression parameter.',
    ),
  ),
}).describe(
  'Specifies an item and related attribute values to retrieve in a <code>TransactGetItem</code> object.',
)

export type Get = typeof GetSchema.infer

export const TransactGetItemSchema = type({
  Get: type(GetSchema).and(
    type('unknown').describe(
      'Contains the primary key that identifies the item to get, together with the name of the table that contains the item, and optionally the specific attributes of the item to retrieve.',
    ),
  ),
}).describe('Specifies an item to be retrieved as part of the transaction.')

export type TransactGetItem = typeof TransactGetItemSchema.infer

export const TransactGetItemListSchema = type(type(TransactGetItemSchema).array()).and(
  type('1 <= unknown[] <= 100'),
)

export type TransactGetItemList = typeof TransactGetItemListSchema.infer

export const TransactGetItemsInputSchema = type({
  TransactItems: type(TransactGetItemListSchema).and(
    type('unknown').describe(
      'An ordered array of up to 100 <code>TransactGetItem</code> objects, each of which contains a <code>Get</code> structure.',
    ),
  ),
  'ReturnConsumedCapacity?': type(ReturnConsumedCapacitySchema).and(
    type('unknown').describe(
      'A value of <code>TOTAL</code> causes consumed capacity information to be returned, and a value of <code>NONE</code> prevents that information from being returned. No other value is valid.',
    ),
  ),
})

export type TransactGetItemsInput = typeof TransactGetItemsInputSchema.infer

export const TransactWriteItemsOutputSchema = type({
  'ConsumedCapacity?': type(ConsumedCapacityMultipleSchema).and(
    type('unknown').describe(
      'The capacity units consumed by the entire <code>TransactWriteItems</code> operation. The values of the list are ordered according to the ordering of the <code>TransactItems</code> request parameter. ',
    ),
  ),
  'ItemCollectionMetrics?': type(ItemCollectionMetricsPerTableSchema).and(
    type('unknown').describe(
      'A list of tables that were processed by <code>TransactWriteItems</code> and, for each table, information about any item collections that were affected by individual <code>UpdateItem</code>, <code>PutItem</code>, or <code>DeleteItem</code> operations. ',
    ),
  ),
})

export type TransactWriteItemsOutput = typeof TransactWriteItemsOutputSchema.infer

export const ConditionCheckSchema = type({
  Key: type(KeySchema).and(
    type('unknown').describe(
      'The primary key of the item to be checked. Each element consists of an attribute name and a value for that attribute.',
    ),
  ),
  TableName: type(TableNameSchema).and(
    type('unknown').describe('Name of the table for the check item request.'),
  ),
  ConditionExpression: type(ConditionExpressionSchema).and(
    type('unknown').describe(
      'A condition that must be satisfied in order for a conditional update to succeed. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.ConditionExpressions.html">Condition expressions</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
    ),
  ),
  'ExpressionAttributeNames?': type(ExpressionAttributeNameMapSchema).and(
    type('unknown').describe(
      'One or more substitution tokens for attribute names in an expression. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.ExpressionAttributeNames.html">Expression attribute names</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
    ),
  ),
  'ExpressionAttributeValues?': type(ExpressionAttributeValueMapSchema).and(
    type('unknown').describe(
      'One or more values that can be substituted in an expression. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.ConditionExpressions.html">Condition expressions</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
    ),
  ),
  'ReturnValuesOnConditionCheckFailure?': type(ReturnValuesOnConditionCheckFailureSchema).and(
    type('unknown').describe(
      'Use <code>ReturnValuesOnConditionCheckFailure</code> to get the item attributes if the <code>ConditionCheck</code> condition fails. For <code>ReturnValuesOnConditionCheckFailure</code>, the valid values are: NONE and ALL_OLD.',
    ),
  ),
}).describe(
  'Represents a request to perform a check that an item exists or to check the condition of specific attributes of the item.',
)

export type ConditionCheck = typeof ConditionCheckSchema.infer

export const PutSchema = type({
  Item: type(PutItemInputAttributeMapSchema).and(
    type('unknown').describe(
      "A map of attribute name to attribute values, representing the primary key of the item to be written by <code>PutItem</code>. All of the table's primary key attributes must be specified, and their data types must match those of the table's key schema. If any attributes are present in the item that are part of an index key schema for the table, their types must match the index key schema. ",
    ),
  ),
  TableName: type(TableNameSchema).and(
    type('unknown').describe('Name of the table in which to write the item.'),
  ),
  'ConditionExpression?': type(ConditionExpressionSchema).and(
    type('unknown').describe(
      'A condition that must be satisfied in order for a conditional update to succeed.',
    ),
  ),
  'ExpressionAttributeNames?': type(ExpressionAttributeNameMapSchema).and(
    type('unknown').describe(
      'One or more substitution tokens for attribute names in an expression.',
    ),
  ),
  'ExpressionAttributeValues?': type(ExpressionAttributeValueMapSchema).and(
    type('unknown').describe('One or more values that can be substituted in an expression.'),
  ),
  'ReturnValuesOnConditionCheckFailure?': type(ReturnValuesOnConditionCheckFailureSchema).and(
    type('unknown').describe(
      'Use <code>ReturnValuesOnConditionCheckFailure</code> to get the item attributes if the <code>Put</code> condition fails. For <code>ReturnValuesOnConditionCheckFailure</code>, the valid values are: NONE and ALL_OLD.',
    ),
  ),
}).describe('Represents a request to perform a <code>PutItem</code> operation.')

export type Put = typeof PutSchema.infer

export const DeleteSchema = type({
  Key: type(KeySchema).and(
    type('unknown').describe(
      'The primary key of the item to be deleted. Each element consists of an attribute name and a value for that attribute.',
    ),
  ),
  TableName: type(TableNameSchema).and(
    type('unknown').describe('Name of the table in which the item to be deleted resides.'),
  ),
  'ConditionExpression?': type(ConditionExpressionSchema).and(
    type('unknown').describe(
      'A condition that must be satisfied in order for a conditional delete to succeed.',
    ),
  ),
  'ExpressionAttributeNames?': type(ExpressionAttributeNameMapSchema).and(
    type('unknown').describe(
      'One or more substitution tokens for attribute names in an expression.',
    ),
  ),
  'ExpressionAttributeValues?': type(ExpressionAttributeValueMapSchema).and(
    type('unknown').describe('One or more values that can be substituted in an expression.'),
  ),
  'ReturnValuesOnConditionCheckFailure?': type(ReturnValuesOnConditionCheckFailureSchema).and(
    type('unknown').describe(
      'Use <code>ReturnValuesOnConditionCheckFailure</code> to get the item attributes if the <code>Delete</code> condition fails. For <code>ReturnValuesOnConditionCheckFailure</code>, the valid values are: NONE and ALL_OLD.',
    ),
  ),
}).describe('Represents a request to perform a <code>DeleteItem</code> operation.')

export type Delete = typeof DeleteSchema.infer

export const UpdateExpressionSchema = type('string')

export type UpdateExpression = typeof UpdateExpressionSchema.infer

export const UpdateSchema = type({
  Key: type(KeySchema).and(
    type('unknown').describe(
      'The primary key of the item to be updated. Each element consists of an attribute name and a value for that attribute.',
    ),
  ),
  UpdateExpression: type(UpdateExpressionSchema).and(
    type('unknown').describe(
      'An expression that defines one or more attributes to be updated, the action to be performed on them, and new value(s) for them.',
    ),
  ),
  TableName: type(TableNameSchema).and(
    type('unknown').describe('Name of the table for the <code>UpdateItem</code> request.'),
  ),
  'ConditionExpression?': type(ConditionExpressionSchema).and(
    type('unknown').describe(
      'A condition that must be satisfied in order for a conditional update to succeed.',
    ),
  ),
  'ExpressionAttributeNames?': type(ExpressionAttributeNameMapSchema).and(
    type('unknown').describe(
      'One or more substitution tokens for attribute names in an expression.',
    ),
  ),
  'ExpressionAttributeValues?': type(ExpressionAttributeValueMapSchema).and(
    type('unknown').describe('One or more values that can be substituted in an expression.'),
  ),
  'ReturnValuesOnConditionCheckFailure?': type(ReturnValuesOnConditionCheckFailureSchema).and(
    type('unknown').describe(
      'Use <code>ReturnValuesOnConditionCheckFailure</code> to get the item attributes if the <code>Update</code> condition fails. For <code>ReturnValuesOnConditionCheckFailure</code>, the valid values are: NONE and ALL_OLD.',
    ),
  ),
}).describe('Represents a request to perform an <code>UpdateItem</code> operation.')

export type Update = typeof UpdateSchema.infer

export const TransactWriteItemSchema = type({
  'ConditionCheck?': type(ConditionCheckSchema).and(
    type('unknown').describe('A request to perform a check item operation.'),
  ),
  'Put?': type(PutSchema).and(
    type('unknown').describe('A request to perform a <code>PutItem</code> operation.'),
  ),
  'Delete?': type(DeleteSchema).and(
    type('unknown').describe('A request to perform a <code>DeleteItem</code> operation.'),
  ),
  'Update?': type(UpdateSchema).and(
    type('unknown').describe('A request to perform an <code>UpdateItem</code> operation.'),
  ),
}).describe(
  'A list of requests that can perform update, put, delete, or check operations on multiple items in one or more tables atomically.',
)

export type TransactWriteItem = typeof TransactWriteItemSchema.infer

export const TransactWriteItemListSchema = type(type(TransactWriteItemSchema).array()).and(
  type('1 <= unknown[] <= 100'),
)

export type TransactWriteItemList = typeof TransactWriteItemListSchema.infer

export const TransactWriteItemsInputSchema = type({
  TransactItems: type(TransactWriteItemListSchema).and(
    type('unknown').describe(
      'An ordered array of up to 100 <code>TransactWriteItem</code> objects, each of which contains a <code>ConditionCheck</code>, <code>Put</code>, <code>Update</code>, or <code>Delete</code> object. These can operate on items in different tables, but the tables must reside in the same Amazon Web Services account and Region, and no two of them can operate on the same item. ',
    ),
  ),
  'ReturnConsumedCapacity?': ReturnConsumedCapacitySchema,
  'ReturnItemCollectionMetrics?': type(ReturnItemCollectionMetricsSchema).and(
    type('unknown').describe(
      'Determines whether item collection metrics are returned. If set to <code>SIZE</code>, the response includes statistics about item collections (if any), that were modified during the operation and are returned in the response. If set to <code>NONE</code> (the default), no statistics are returned. ',
    ),
  ),
  'ClientRequestToken?': type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      '<p>Providing a <code>ClientRequestToken</code> makes the call to <code>TransactWriteItems</code> idempotent, meaning that multiple identical calls have the same effect as one single call.</p> <p>Although multiple identical calls using the same client request token produce the same result on the server (no side effects), the responses to the calls might not be the same. If the <code>ReturnConsumedCapacity</code> parameter is set, then the initial <code>TransactWriteItems</code> call returns the amount of write capacity units consumed in making the changes. Subsequent <code>TransactWriteItems</code> calls with the same client token return the number of read capacity units consumed in reading the item.</p> <p>A client request token is valid for 10 minutes after the first request that uses it is completed. After 10 minutes, any request with the same client token is treated as a new request. Do not resubmit the same request with the same client token for more than 10 minutes, or the result might not be idempotent.</p> <p>If you submit a request with the same client token but a change in other parameters within the 10-minute idempotency window, DynamoDB returns an <code>IdempotentParameterMismatch</code> exception.</p>',
    ),
  ),
})

export type TransactWriteItemsInput = typeof TransactWriteItemsInputSchema.infer

export const TagKeyListSchema = type(TagKeyStringSchema).array()

export type TagKeyList = typeof TagKeyListSchema.infer

export const UntagResourceInputSchema = type({
  ResourceArn: type(ResourceArnStringSchema).and(
    type('unknown').describe(
      'The DynamoDB resource that the tags will be removed from. This value is an Amazon Resource Name (ARN).',
    ),
  ),
  TagKeys: type(TagKeyListSchema).and(
    type('unknown').describe(
      'A list of tag keys. Existing tags of the resource whose keys are members of this list will be removed from the DynamoDB resource.',
    ),
  ),
})

export type UntagResourceInput = typeof UntagResourceInputSchema.infer

export const UpdateContinuousBackupsOutputSchema = type({
  'ContinuousBackupsDescription?': type(ContinuousBackupsDescriptionSchema).and(
    type('unknown').describe(
      'Represents the continuous backups and point in time recovery settings on the table.',
    ),
  ),
})

export type UpdateContinuousBackupsOutput = typeof UpdateContinuousBackupsOutputSchema.infer

export const PointInTimeRecoverySpecificationSchema = type({
  PointInTimeRecoveryEnabled: type(BooleanObjectSchema).and(
    type('unknown').describe(
      'Indicates whether point in time recovery is enabled (true) or disabled (false) on the table.',
    ),
  ),
}).describe('Represents the settings used to enable point in time recovery.')

export type PointInTimeRecoverySpecification = typeof PointInTimeRecoverySpecificationSchema.infer

export const UpdateContinuousBackupsInputSchema = type({
  TableName: type(TableNameSchema).and(type('unknown').describe('The name of the table.')),
  PointInTimeRecoverySpecification: type(PointInTimeRecoverySpecificationSchema).and(
    type('unknown').describe('Represents the settings used to enable point in time recovery.'),
  ),
})

export type UpdateContinuousBackupsInput = typeof UpdateContinuousBackupsInputSchema.infer

export const UpdateContributorInsightsOutputSchema = type({
  'TableName?': type(TableNameSchema).and(type('unknown').describe('The name of the table.')),
  'IndexName?': type(IndexNameSchema).and(
    type('unknown').describe('The name of the global secondary index, if applicable.'),
  ),
  'ContributorInsightsStatus?': type(ContributorInsightsStatusSchema).and(
    type('unknown').describe('The status of contributor insights'),
  ),
})

export type UpdateContributorInsightsOutput = typeof UpdateContributorInsightsOutputSchema.infer

export const ContributorInsightsActionSchema = type("'ENABLE' | 'DISABLE'")

export type ContributorInsightsAction = typeof ContributorInsightsActionSchema.infer

export const UpdateContributorInsightsInputSchema = type({
  TableName: type(TableNameSchema).and(type('unknown').describe('The name of the table.')),
  'IndexName?': type(IndexNameSchema).and(
    type('unknown').describe('The global secondary index name, if applicable.'),
  ),
  ContributorInsightsAction: type(ContributorInsightsActionSchema).and(
    type('unknown').describe('Represents the contributor insights action.'),
  ),
})

export type UpdateContributorInsightsInput = typeof UpdateContributorInsightsInputSchema.infer

export const UpdateGlobalTableOutputSchema = type({
  'GlobalTableDescription?': type(GlobalTableDescriptionSchema).and(
    type('unknown').describe('Contains the details of the global table.'),
  ),
})

export type UpdateGlobalTableOutput = typeof UpdateGlobalTableOutputSchema.infer

export const CreateReplicaActionSchema = type({
  RegionName: type(RegionNameSchema).and(
    type('unknown').describe('The Region of the replica to be added.'),
  ),
}).describe('Represents a replica to be added.')

export type CreateReplicaAction = typeof CreateReplicaActionSchema.infer

export const DeleteReplicaActionSchema = type({
  RegionName: type(RegionNameSchema).and(
    type('unknown').describe('The Region of the replica to be removed.'),
  ),
}).describe('Represents a replica to be removed.')

export type DeleteReplicaAction = typeof DeleteReplicaActionSchema.infer

export const ReplicaUpdateSchema = type({
  'Create?': type(CreateReplicaActionSchema).and(
    type('unknown').describe(
      'The parameters required for creating a replica on an existing global table.',
    ),
  ),
  'Delete?': type(DeleteReplicaActionSchema).and(
    type('unknown').describe('The name of the existing replica to be removed.'),
  ),
}).describe(
  '<p>Represents one of the following:</p> <ul> <li> <p>A new replica to be added to an existing global table.</p> </li> <li> <p>New parameters for an existing replica.</p> </li> <li> <p>An existing replica to be removed from an existing global table.</p> </li> </ul>',
)

export type ReplicaUpdate = typeof ReplicaUpdateSchema.infer

export const ReplicaUpdateListSchema = type(ReplicaUpdateSchema).array()

export type ReplicaUpdateList = typeof ReplicaUpdateListSchema.infer

export const UpdateGlobalTableInputSchema = type({
  GlobalTableName: type(TableNameSchema).and(type('unknown').describe('The global table name.')),
  ReplicaUpdates: type(ReplicaUpdateListSchema).and(
    type('unknown').describe(
      'A list of Regions that should be added or removed from the global table.',
    ),
  ),
})

export type UpdateGlobalTableInput = typeof UpdateGlobalTableInputSchema.infer

export const ReplicaAlreadyExistsExceptionSchema = type('unknown')

export type ReplicaAlreadyExistsException = typeof ReplicaAlreadyExistsExceptionSchema.infer

export const ReplicaNotFoundExceptionSchema = type('unknown')

export type ReplicaNotFoundException = typeof ReplicaNotFoundExceptionSchema.infer

export const UpdateGlobalTableSettingsOutputSchema = type({
  'GlobalTableName?': type(TableNameSchema).and(
    type('unknown').describe('The name of the global table.'),
  ),
  'ReplicaSettings?': type(ReplicaSettingsDescriptionListSchema).and(
    type('unknown').describe('The Region-specific settings for the global table.'),
  ),
})

export type UpdateGlobalTableSettingsOutput = typeof UpdateGlobalTableSettingsOutputSchema.infer

export const AutoScalingRoleArnSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters'))

export type AutoScalingRoleArn = typeof AutoScalingRoleArnSchema.infer

export const AutoScalingTargetTrackingScalingPolicyConfigurationUpdateSchema = type({
  'DisableScaleIn?': type(BooleanObjectSchema).and(
    type('unknown').describe(
      "Indicates whether scale in by the target tracking policy is disabled. If the value is true, scale in is disabled and the target tracking policy won't remove capacity from the scalable resource. Otherwise, scale in is enabled and the target tracking policy can remove capacity from the scalable resource. The default value is false.",
    ),
  ),
  'ScaleInCooldown?': type(IntegerObjectSchema).and(
    type('unknown').describe(
      "The amount of time, in seconds, after a scale in activity completes before another scale in activity can start. The cooldown period is used to block subsequent scale in requests until it has expired. You should scale in conservatively to protect your application's availability. However, if another alarm triggers a scale out policy during the cooldown period after a scale-in, application auto scaling scales out your scalable target immediately. ",
    ),
  ),
  'ScaleOutCooldown?': type(IntegerObjectSchema).and(
    type('unknown').describe(
      'The amount of time, in seconds, after a scale out activity completes before another scale out activity can start. While the cooldown period is in effect, the capacity that has been added by the previous scale out event that initiated the cooldown is calculated as part of the desired capacity for the next scale out. You should continuously (but not excessively) scale out.',
    ),
  ),
  TargetValue: type(DoubleObjectSchema).and(
    type('unknown').describe(
      'The target value for the metric. The range is 8.515920e-109 to 1.174271e+108 (Base 10) or 2e-360 to 2e360 (Base 2).',
    ),
  ),
}).describe('Represents the settings of a target tracking scaling policy that will be modified.')

export type AutoScalingTargetTrackingScalingPolicyConfigurationUpdate =
  typeof AutoScalingTargetTrackingScalingPolicyConfigurationUpdateSchema.infer

export const AutoScalingPolicyUpdateSchema = type({
  'PolicyName?': type(AutoScalingPolicyNameSchema).and(
    type('unknown').describe('The name of the scaling policy.'),
  ),
  TargetTrackingScalingPolicyConfiguration: type(
    AutoScalingTargetTrackingScalingPolicyConfigurationUpdateSchema,
  ).and(type('unknown').describe('Represents a target tracking scaling policy configuration.')),
}).describe('Represents the auto scaling policy to be modified.')

export type AutoScalingPolicyUpdate = typeof AutoScalingPolicyUpdateSchema.infer

export const AutoScalingSettingsUpdateSchema = type({
  'MinimumUnits?': type(PositiveLongObjectSchema).and(
    type('unknown').describe(
      'The minimum capacity units that a global table or global secondary index should be scaled down to.',
    ),
  ),
  'MaximumUnits?': type(PositiveLongObjectSchema).and(
    type('unknown').describe(
      'The maximum capacity units that a global table or global secondary index should be scaled up to.',
    ),
  ),
  'AutoScalingDisabled?': type(BooleanObjectSchema).and(
    type('unknown').describe(
      'Disabled auto scaling for this global table or global secondary index.',
    ),
  ),
  'AutoScalingRoleArn?': type(AutoScalingRoleArnSchema).and(
    type('unknown').describe('Role ARN used for configuring auto scaling policy.'),
  ),
  'ScalingPolicyUpdate?': type(AutoScalingPolicyUpdateSchema).and(
    type('unknown').describe(
      'The scaling policy to apply for scaling target global table or global secondary index capacity units.',
    ),
  ),
}).describe(
  'Represents the auto scaling settings to be modified for a global table or global secondary index.',
)

export type AutoScalingSettingsUpdate = typeof AutoScalingSettingsUpdateSchema.infer

export const GlobalTableGlobalSecondaryIndexSettingsUpdateSchema = type({
  IndexName: type(IndexNameSchema).and(
    type('unknown').describe(
      'The name of the global secondary index. The name must be unique among all other indexes on this table.',
    ),
  ),
  'ProvisionedWriteCapacityUnits?': type(PositiveLongObjectSchema).and(
    type('unknown').describe(
      'The maximum number of writes consumed per second before DynamoDB returns a <code>ThrottlingException.</code> ',
    ),
  ),
  'ProvisionedWriteCapacityAutoScalingSettingsUpdate?': type(AutoScalingSettingsUpdateSchema).and(
    type('unknown').describe(
      "Auto scaling settings for managing a global secondary index's write capacity units.",
    ),
  ),
}).describe(
  'Represents the settings of a global secondary index for a global table that will be modified.',
)

export type GlobalTableGlobalSecondaryIndexSettingsUpdate =
  typeof GlobalTableGlobalSecondaryIndexSettingsUpdateSchema.infer

export const GlobalTableGlobalSecondaryIndexSettingsUpdateListSchema = type(
  type(GlobalTableGlobalSecondaryIndexSettingsUpdateSchema).array(),
).and(type('1 <= unknown[] <= 20'))

export type GlobalTableGlobalSecondaryIndexSettingsUpdateList =
  typeof GlobalTableGlobalSecondaryIndexSettingsUpdateListSchema.infer

export const ReplicaGlobalSecondaryIndexSettingsUpdateSchema = type({
  IndexName: type(IndexNameSchema).and(
    type('unknown').describe(
      'The name of the global secondary index. The name must be unique among all other indexes on this table.',
    ),
  ),
  'ProvisionedReadCapacityUnits?': type(PositiveLongObjectSchema).and(
    type('unknown').describe(
      'The maximum number of strongly consistent reads consumed per second before DynamoDB returns a <code>ThrottlingException</code>.',
    ),
  ),
  'ProvisionedReadCapacityAutoScalingSettingsUpdate?': type(AutoScalingSettingsUpdateSchema).and(
    type('unknown').describe(
      "Auto scaling settings for managing a global secondary index replica's read capacity units.",
    ),
  ),
}).describe(
  'Represents the settings of a global secondary index for a global table that will be modified.',
)

export type ReplicaGlobalSecondaryIndexSettingsUpdate =
  typeof ReplicaGlobalSecondaryIndexSettingsUpdateSchema.infer

export const ReplicaGlobalSecondaryIndexSettingsUpdateListSchema = type(
  type(ReplicaGlobalSecondaryIndexSettingsUpdateSchema).array(),
).and(type('1 <= unknown[] <= 20'))

export type ReplicaGlobalSecondaryIndexSettingsUpdateList =
  typeof ReplicaGlobalSecondaryIndexSettingsUpdateListSchema.infer

export const ReplicaSettingsUpdateSchema = type({
  RegionName: type(RegionNameSchema).and(
    type('unknown').describe('The Region of the replica to be added.'),
  ),
  'ReplicaProvisionedReadCapacityUnits?': type(PositiveLongObjectSchema).and(
    type('unknown').describe(
      'The maximum number of strongly consistent reads consumed per second before DynamoDB returns a <code>ThrottlingException</code>. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/WorkingWithTables.html#ProvisionedThroughput">Specifying Read and Write Requirements</a> in the <i>Amazon DynamoDB Developer Guide</i>. ',
    ),
  ),
  'ReplicaProvisionedReadCapacityAutoScalingSettingsUpdate?': type(
    AutoScalingSettingsUpdateSchema,
  ).and(
    type('unknown').describe(
      "Auto scaling settings for managing a global table replica's read capacity units.",
    ),
  ),
  'ReplicaGlobalSecondaryIndexSettingsUpdate?': type(
    ReplicaGlobalSecondaryIndexSettingsUpdateListSchema,
  ).and(
    type('unknown').describe(
      'Represents the settings of a global secondary index for a global table that will be modified.',
    ),
  ),
  'ReplicaTableClass?': type(TableClassSchema).and(
    type('unknown').describe(
      "Replica-specific table class. If not specified, uses the source table's table class.",
    ),
  ),
}).describe('Represents the settings for a global table in a Region that will be modified.')

export type ReplicaSettingsUpdate = typeof ReplicaSettingsUpdateSchema.infer

export const ReplicaSettingsUpdateListSchema = type(type(ReplicaSettingsUpdateSchema).array()).and(
  type('1 <= unknown[] <= 50'),
)

export type ReplicaSettingsUpdateList = typeof ReplicaSettingsUpdateListSchema.infer

export const UpdateGlobalTableSettingsInputSchema = type({
  GlobalTableName: type(TableNameSchema).and(
    type('unknown').describe('The name of the global table'),
  ),
  'GlobalTableBillingMode?': type(BillingModeSchema).and(
    type('unknown').describe(
      '<p>The billing mode of the global table. If <code>GlobalTableBillingMode</code> is not specified, the global table defaults to <code>PROVISIONED</code> capacity billing mode.</p> <ul> <li> <p> <code>PROVISIONED</code> - We recommend using <code>PROVISIONED</code> for predictable workloads. <code>PROVISIONED</code> sets the billing mode to <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.ReadWriteCapacityMode.html#HowItWorks.ProvisionedThroughput.Manual">Provisioned Mode</a>.</p> </li> <li> <p> <code>PAY_PER_REQUEST</code> - We recommend using <code>PAY_PER_REQUEST</code> for unpredictable workloads. <code>PAY_PER_REQUEST</code> sets the billing mode to <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.ReadWriteCapacityMode.html#HowItWorks.OnDemand">On-Demand Mode</a>. </p> </li> </ul>',
    ),
  ),
  'GlobalTableProvisionedWriteCapacityUnits?': type(PositiveLongObjectSchema).and(
    type('unknown').describe(
      'The maximum number of writes consumed per second before DynamoDB returns a <code>ThrottlingException.</code> ',
    ),
  ),
  'GlobalTableProvisionedWriteCapacityAutoScalingSettingsUpdate?': type(
    AutoScalingSettingsUpdateSchema,
  ).and(
    type('unknown').describe(
      'Auto scaling settings for managing provisioned write capacity for the global table.',
    ),
  ),
  'GlobalTableGlobalSecondaryIndexSettingsUpdate?': type(
    GlobalTableGlobalSecondaryIndexSettingsUpdateListSchema,
  ).and(
    type('unknown').describe(
      'Represents the settings of a global secondary index for a global table that will be modified.',
    ),
  ),
  'ReplicaSettingsUpdate?': type(ReplicaSettingsUpdateListSchema).and(
    type('unknown').describe(
      'Represents the settings for a global table in a Region that will be modified.',
    ),
  ),
})

export type UpdateGlobalTableSettingsInput = typeof UpdateGlobalTableSettingsInputSchema.infer

export const IndexNotFoundExceptionSchema = type('unknown')

export type IndexNotFoundException = typeof IndexNotFoundExceptionSchema.infer

export const UpdateItemOutputSchema = type({
  'Attributes?': type(AttributeMapSchema).and(
    type('unknown').describe(
      '<p>A map of attribute values as they appear before or after the <code>UpdateItem</code> operation, as determined by the <code>ReturnValues</code> parameter.</p> <p>The <code>Attributes</code> map is only present if the update was successful and <code>ReturnValues</code> was specified as something other than <code>NONE</code> in the request. Each element represents one attribute.</p>',
    ),
  ),
  'ConsumedCapacity?': type(ConsumedCapacitySchema).and(
    type('unknown').describe(
      'The capacity units consumed by the <code>UpdateItem</code> operation. The data returned includes the total provisioned throughput consumed, along with statistics for the table and any indexes involved in the operation. <code>ConsumedCapacity</code> is only returned if the <code>ReturnConsumedCapacity</code> parameter was specified. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/ProvisionedThroughput.html#ItemSizeCalculations.Reads">Provisioned Throughput</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
    ),
  ),
  'ItemCollectionMetrics?': type(ItemCollectionMetricsSchema).and(
    type('unknown').describe(
      '<p>Information about item collections, if any, that were affected by the <code>UpdateItem</code> operation. <code>ItemCollectionMetrics</code> is only returned if the <code>ReturnItemCollectionMetrics</code> parameter was specified. If the table does not have any local secondary indexes, this information is not returned in the response.</p> <p>Each <code>ItemCollectionMetrics</code> element consists of:</p> <ul> <li> <p> <code>ItemCollectionKey</code> - The partition key value of the item collection. This is the same as the partition key value of the item itself.</p> </li> <li> <p> <code>SizeEstimateRangeGB</code> - An estimate of item collection size, in gigabytes. This value is a two-element array containing a lower bound and an upper bound for the estimate. The estimate includes the size of all the items in the table, plus the size of all attributes projected into all of the local secondary indexes on that table. Use this estimate to measure whether a local secondary index is approaching its size limit.</p> <p>The estimate is subject to change over time; therefore, do not rely on the precision or accuracy of the estimate.</p> </li> </ul>',
    ),
  ),
}).describe('Represents the output of an <code>UpdateItem</code> operation.')

export type UpdateItemOutput = typeof UpdateItemOutputSchema.infer

export const AttributeActionSchema = type("'ADD' | 'PUT' | 'DELETE'")

export type AttributeAction = typeof AttributeActionSchema.infer

export const AttributeValueUpdateSchema = type({
  'Value?': type(AttributeValueSchema).and(
    type('unknown').describe(
      '<p>Represents the data for an attribute.</p> <p>Each attribute value is described as a name-value pair. The name is the data type, and the value is the data itself.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.NamingRulesDataTypes.html#HowItWorks.DataTypes">Data Types</a> in the <i>Amazon DynamoDB Developer Guide</i>. </p>',
    ),
  ),
  'Action?': type(AttributeActionSchema).and(
    type('unknown').describe(
      "<p>Specifies how to perform the update. Valid values are <code>PUT</code> (default), <code>DELETE</code>, and <code>ADD</code>. The behavior depends on whether the specified primary key already exists in the table.</p> <p> <b>If an item with the specified <i>Key</i> is found in the table:</b> </p> <ul> <li> <p> <code>PUT</code> - Adds the specified attribute to the item. If the attribute already exists, it is replaced by the new value. </p> </li> <li> <p> <code>DELETE</code> - If no value is specified, the attribute and its value are removed from the item. The data type of the specified value must match the existing value's data type.</p> <p>If a <i>set</i> of values is specified, then those values are subtracted from the old set. For example, if the attribute value was the set <code>[a,b,c]</code> and the <code>DELETE</code> action specified <code>[a,c]</code>, then the final attribute value would be <code>[b]</code>. Specifying an empty set is an error.</p> </li> <li> <p> <code>ADD</code> - If the attribute does not already exist, then the attribute and its values are added to the item. If the attribute does exist, then the behavior of <code>ADD</code> depends on the data type of the attribute:</p> <ul> <li> <p>If the existing attribute is a number, and if <code>Value</code> is also a number, then the <code>Value</code> is mathematically added to the existing attribute. If <code>Value</code> is a negative number, then it is subtracted from the existing attribute.</p> <note> <p> If you use <code>ADD</code> to increment or decrement a number value for an item that doesn't exist before the update, DynamoDB uses 0 as the initial value.</p> <p>In addition, if you use <code>ADD</code> to update an existing item, and intend to increment or decrement an attribute value which does not yet exist, DynamoDB uses <code>0</code> as the initial value. For example, suppose that the item you want to update does not yet have an attribute named <i>itemcount</i>, but you decide to <code>ADD</code> the number <code>3</code> to this attribute anyway, even though it currently does not exist. DynamoDB will create the <i>itemcount</i> attribute, set its initial value to <code>0</code>, and finally add <code>3</code> to it. The result will be a new <i>itemcount</i> attribute in the item, with a value of <code>3</code>.</p> </note> </li> <li> <p>If the existing data type is a set, and if the <code>Value</code> is also a set, then the <code>Value</code> is added to the existing set. (This is a <i>set</i> operation, not mathematical addition.) For example, if the attribute value was the set <code>[1,2]</code>, and the <code>ADD</code> action specified <code>[3]</code>, then the final attribute value would be <code>[1,2,3]</code>. An error occurs if an Add action is specified for a set attribute and the attribute type specified does not match the existing set type. </p> <p>Both sets must have the same primitive data type. For example, if the existing data type is a set of strings, the <code>Value</code> must also be a set of strings. The same holds true for number sets and binary sets.</p> </li> </ul> <p>This action is only valid for an existing attribute whose data type is number or is a set. Do not use <code>ADD</code> for any other data types.</p> </li> </ul> <p> <b>If no item with the specified <i>Key</i> is found:</b> </p> <ul> <li> <p> <code>PUT</code> - DynamoDB creates a new item with the specified primary key, and then adds the attribute. </p> </li> <li> <p> <code>DELETE</code> - Nothing happens; there is no attribute to delete.</p> </li> <li> <p> <code>ADD</code> - DynamoDB creates a new item with the supplied primary key and number (or set) for the attribute value. The only data types allowed are number, number set, string set or binary set.</p> </li> </ul>",
    ),
  ),
}).describe(
  '<p>For the <code>UpdateItem</code> operation, represents the attributes to be modified, the action to perform on each, and the new value for each.</p> <note> <p>You cannot use <code>UpdateItem</code> to update any primary key attributes. Instead, you will need to delete the item, and then use <code>PutItem</code> to create a new item with new attributes.</p> </note> <p>Attribute values cannot be null; string and binary type attributes must have lengths greater than zero; and set type attributes must not be empty. Requests with empty values will be rejected with a <code>ValidationException</code> exception.</p>',
)

export type AttributeValueUpdate = typeof AttributeValueUpdateSchema.infer

export const AttributeUpdatesSchema = type({ '[string]': AttributeValueUpdateSchema })

export type AttributeUpdates = typeof AttributeUpdatesSchema.infer

export const UpdateItemInputSchema = type({
  TableName: type(TableNameSchema).and(
    type('unknown').describe('The name of the table containing the item to update.'),
  ),
  Key: type(KeySchema).and(
    type('unknown').describe(
      '<p>The primary key of the item to be updated. Each element consists of an attribute name and a value for that attribute.</p> <p>For the primary key, you must provide all of the attributes. For example, with a simple primary key, you only need to provide a value for the partition key. For a composite primary key, you must provide values for both the partition key and the sort key.</p>',
    ),
  ),
  'AttributeUpdates?': type(AttributeUpdatesSchema).and(
    type('unknown').describe(
      'This is a legacy parameter. Use <code>UpdateExpression</code> instead. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/LegacyConditionalParameters.AttributeUpdates.html">AttributeUpdates</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
    ),
  ),
  'Expected?': type(ExpectedAttributeMapSchema).and(
    type('unknown').describe(
      'This is a legacy parameter. Use <code>ConditionExpression</code> instead. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/LegacyConditionalParameters.Expected.html">Expected</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
    ),
  ),
  'ConditionalOperator?': type(ConditionalOperatorSchema).and(
    type('unknown').describe(
      'This is a legacy parameter. Use <code>ConditionExpression</code> instead. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/LegacyConditionalParameters.ConditionalOperator.html">ConditionalOperator</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
    ),
  ),
  'ReturnValues?': type(ReturnValueSchema).and(
    type('unknown').describe(
      '<p>Use <code>ReturnValues</code> if you want to get the item attributes as they appear before or after they are successfully updated. For <code>UpdateItem</code>, the valid values are:</p> <ul> <li> <p> <code>NONE</code> - If <code>ReturnValues</code> is not specified, or if its value is <code>NONE</code>, then nothing is returned. (This setting is the default for <code>ReturnValues</code>.)</p> </li> <li> <p> <code>ALL_OLD</code> - Returns all of the attributes of the item, as they appeared before the UpdateItem operation.</p> </li> <li> <p> <code>UPDATED_OLD</code> - Returns only the updated attributes, as they appeared before the UpdateItem operation.</p> </li> <li> <p> <code>ALL_NEW</code> - Returns all of the attributes of the item, as they appear after the UpdateItem operation.</p> </li> <li> <p> <code>UPDATED_NEW</code> - Returns only the updated attributes, as they appear after the UpdateItem operation.</p> </li> </ul> <p>There is no additional cost associated with requesting a return value aside from the small network and processing overhead of receiving a larger response. No read capacity units are consumed.</p> <p>The values returned are strongly consistent.</p>',
    ),
  ),
  'ReturnConsumedCapacity?': ReturnConsumedCapacitySchema,
  'ReturnItemCollectionMetrics?': type(ReturnItemCollectionMetricsSchema).and(
    type('unknown').describe(
      'Determines whether item collection metrics are returned. If set to <code>SIZE</code>, the response includes statistics about item collections, if any, that were modified during the operation are returned in the response. If set to <code>NONE</code> (the default), no statistics are returned.',
    ),
  ),
  'UpdateExpression?': type(UpdateExpressionSchema).and(
    type('unknown').describe(
      "<p>An expression that defines one or more attributes to be updated, the action to be performed on them, and new values for them.</p> <p>The following action values are available for <code>UpdateExpression</code>.</p> <ul> <li> <p> <code>SET</code> - Adds one or more attributes and values to an item. If any of these attributes already exist, they are replaced by the new values. You can also use <code>SET</code> to add or subtract from an attribute that is of type Number. For example: <code>SET myNum = myNum + :val</code> </p> <p> <code>SET</code> supports the following functions:</p> <ul> <li> <p> <code>if_not_exists (path, operand)</code> - if the item does not contain an attribute at the specified path, then <code>if_not_exists</code> evaluates to operand; otherwise, it evaluates to path. You can use this function to avoid overwriting an attribute that may already be present in the item.</p> </li> <li> <p> <code>list_append (operand, operand)</code> - evaluates to a list with a new element added to it. You can append the new element to the start or the end of the list by reversing the order of the operands.</p> </li> </ul> <p>These function names are case-sensitive.</p> </li> <li> <p> <code>REMOVE</code> - Removes one or more attributes from an item.</p> </li> <li> <p> <code>ADD</code> - Adds the specified value to the item, if the attribute does not already exist. If the attribute does exist, then the behavior of <code>ADD</code> depends on the data type of the attribute:</p> <ul> <li> <p>If the existing attribute is a number, and if <code>Value</code> is also a number, then <code>Value</code> is mathematically added to the existing attribute. If <code>Value</code> is a negative number, then it is subtracted from the existing attribute.</p> <note> <p>If you use <code>ADD</code> to increment or decrement a number value for an item that doesn't exist before the update, DynamoDB uses <code>0</code> as the initial value.</p> <p>Similarly, if you use <code>ADD</code> for an existing item to increment or decrement an attribute value that doesn't exist before the update, DynamoDB uses <code>0</code> as the initial value. For example, suppose that the item you want to update doesn't have an attribute named <code>itemcount</code>, but you decide to <code>ADD</code> the number <code>3</code> to this attribute anyway. DynamoDB will create the <code>itemcount</code> attribute, set its initial value to <code>0</code>, and finally add <code>3</code> to it. The result will be a new <code>itemcount</code> attribute in the item, with a value of <code>3</code>.</p> </note> </li> <li> <p>If the existing data type is a set and if <code>Value</code> is also a set, then <code>Value</code> is added to the existing set. For example, if the attribute value is the set <code>[1,2]</code>, and the <code>ADD</code> action specified <code>[3]</code>, then the final attribute value is <code>[1,2,3]</code>. An error occurs if an <code>ADD</code> action is specified for a set attribute and the attribute type specified does not match the existing set type. </p> <p>Both sets must have the same primitive data type. For example, if the existing data type is a set of strings, the <code>Value</code> must also be a set of strings.</p> </li> </ul> <important> <p>The <code>ADD</code> action only supports Number and set data types. In addition, <code>ADD</code> can only be used on top-level attributes, not nested attributes.</p> </important> </li> <li> <p> <code>DELETE</code> - Deletes an element from a set.</p> <p>If a set of values is specified, then those values are subtracted from the old set. For example, if the attribute value was the set <code>[a,b,c]</code> and the <code>DELETE</code> action specifies <code>[a,c]</code>, then the final attribute value is <code>[b]</code>. Specifying an empty set is an error.</p> <important> <p>The <code>DELETE</code> action only supports set data types. In addition, <code>DELETE</code> can only be used on top-level attributes, not nested attributes.</p> </important> </li> </ul> <p>You can have many actions in a single expression, such as the following: <code>SET a=:value1, b=:value2 DELETE :value3, :value4, :value5</code> </p> <p>For more information on update expressions, see <a href=\"https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.Modifying.html\">Modifying Items and Attributes</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>",
    ),
  ),
  'ConditionExpression?': type(ConditionExpressionSchema).and(
    type('unknown').describe(
      '<p>A condition that must be satisfied in order for a conditional update to succeed.</p> <p>An expression can contain any of the following:</p> <ul> <li> <p>Functions: <code>attribute_exists | attribute_not_exists | attribute_type | contains | begins_with | size</code> </p> <p>These function names are case-sensitive.</p> </li> <li> <p>Comparison operators: <code>= | &lt;&gt; | &lt; | &gt; | &lt;= | &gt;= | BETWEEN | IN </code> </p> </li> <li> <p> Logical operators: <code>AND | OR | NOT</code> </p> </li> </ul> <p>For more information about condition expressions, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.SpecifyingConditions.html">Specifying Conditions</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
    ),
  ),
  'ExpressionAttributeNames?': type(ExpressionAttributeNameMapSchema).and(
    type('unknown').describe(
      '<p>One or more substitution tokens for attribute names in an expression. The following are some use cases for using <code>ExpressionAttributeNames</code>:</p> <ul> <li> <p>To access an attribute whose name conflicts with a DynamoDB reserved word.</p> </li> <li> <p>To create a placeholder for repeating occurrences of an attribute name in an expression.</p> </li> <li> <p>To prevent special characters in an attribute name from being misinterpreted in an expression.</p> </li> </ul> <p>Use the <b>#</b> character in an expression to dereference an attribute name. For example, consider the following attribute name:</p> <ul> <li> <p> <code>Percentile</code> </p> </li> </ul> <p>The name of this attribute conflicts with a reserved word, so it cannot be used directly in an expression. (For the complete list of reserved words, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/ReservedWords.html">Reserved Words</a> in the <i>Amazon DynamoDB Developer Guide</i>.) To work around this, you could specify the following for <code>ExpressionAttributeNames</code>:</p> <ul> <li> <p> <code>{"#P":"Percentile"}</code> </p> </li> </ul> <p>You could then use this substitution in an expression, as in this example:</p> <ul> <li> <p> <code>#P = :val</code> </p> </li> </ul> <note> <p>Tokens that begin with the <b>:</b> character are <i>expression attribute values</i>, which are placeholders for the actual value at runtime.</p> </note> <p>For more information about expression attribute names, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.AccessingItemAttributes.html">Specifying Item Attributes</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
    ),
  ),
  'ExpressionAttributeValues?': type(ExpressionAttributeValueMapSchema).and(
    type('unknown').describe(
      '<p>One or more values that can be substituted in an expression.</p> <p>Use the <b>:</b> (colon) character in an expression to dereference an attribute value. For example, suppose that you wanted to check whether the value of the <code>ProductStatus</code> attribute was one of the following: </p> <p> <code>Available | Backordered | Discontinued</code> </p> <p>You would first need to specify <code>ExpressionAttributeValues</code> as follows:</p> <p> <code>{ ":avail":{"S":"Available"}, ":back":{"S":"Backordered"}, ":disc":{"S":"Discontinued"} }</code> </p> <p>You could then use these values in an expression, such as this:</p> <p> <code>ProductStatus IN (:avail, :back, :disc)</code> </p> <p>For more information on expression attribute values, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.SpecifyingConditions.html">Condition Expressions</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
    ),
  ),
  'ReturnValuesOnConditionCheckFailure?': type(ReturnValuesOnConditionCheckFailureSchema).and(
    type('unknown').describe(
      '<p>An optional parameter that returns the item attributes for an <code>UpdateItem</code> operation that failed a condition check.</p> <p>There is no additional cost associated with requesting a return value aside from the small network and processing overhead of receiving a larger response. No read capacity units are consumed.</p>',
    ),
  ),
}).describe('Represents the input of an <code>UpdateItem</code> operation.')

export type UpdateItemInput = typeof UpdateItemInputSchema.infer

export const UpdateTableOutputSchema = type({
  'TableDescription?': type(TableDescriptionSchema).and(
    type('unknown').describe('Represents the properties of the table.'),
  ),
}).describe('Represents the output of an <code>UpdateTable</code> operation.')

export type UpdateTableOutput = typeof UpdateTableOutputSchema.infer

export const UpdateGlobalSecondaryIndexActionSchema = type({
  IndexName: type(IndexNameSchema).and(
    type('unknown').describe('The name of the global secondary index to be updated.'),
  ),
  ProvisionedThroughput: type(ProvisionedThroughputSchema).and(
    type('unknown').describe(
      '<p>Represents the provisioned throughput settings for the specified global secondary index.</p> <p>For current minimum and maximum provisioned throughput values, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Limits.html">Service, Account, and Table Quotas</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
    ),
  ),
}).describe(
  'Represents the new provisioned throughput settings to be applied to a global secondary index.',
)

export type UpdateGlobalSecondaryIndexAction = typeof UpdateGlobalSecondaryIndexActionSchema.infer

export const CreateGlobalSecondaryIndexActionSchema = type({
  IndexName: type(IndexNameSchema).and(
    type('unknown').describe('The name of the global secondary index to be created.'),
  ),
  KeySchema: type(KeySchemaSchema).and(
    type('unknown').describe('The key schema for the global secondary index.'),
  ),
  Projection: type(ProjectionSchema).and(
    type('unknown').describe(
      'Represents attributes that are copied (projected) from the table into an index. These are in addition to the primary key attributes and index key attributes, which are automatically projected.',
    ),
  ),
  'ProvisionedThroughput?': type(ProvisionedThroughputSchema).and(
    type('unknown').describe(
      '<p>Represents the provisioned throughput settings for the specified global secondary index.</p> <p>For current minimum and maximum provisioned throughput values, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Limits.html">Service, Account, and Table Quotas</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
    ),
  ),
}).describe('Represents a new global secondary index to be added to an existing table.')

export type CreateGlobalSecondaryIndexAction = typeof CreateGlobalSecondaryIndexActionSchema.infer

export const DeleteGlobalSecondaryIndexActionSchema = type({
  IndexName: type(IndexNameSchema).and(
    type('unknown').describe('The name of the global secondary index to be deleted.'),
  ),
}).describe('Represents a global secondary index to be deleted from an existing table.')

export type DeleteGlobalSecondaryIndexAction = typeof DeleteGlobalSecondaryIndexActionSchema.infer

export const GlobalSecondaryIndexUpdateSchema = type({
  'Update?': type(UpdateGlobalSecondaryIndexActionSchema).and(
    type('unknown').describe(
      'The name of an existing global secondary index, along with new provisioned throughput settings to be applied to that index.',
    ),
  ),
  'Create?': type(CreateGlobalSecondaryIndexActionSchema).and(
    type('unknown').describe(
      '<p>The parameters required for creating a global secondary index on an existing table:</p> <ul> <li> <p> <code>IndexName </code> </p> </li> <li> <p> <code>KeySchema </code> </p> </li> <li> <p> <code>AttributeDefinitions </code> </p> </li> <li> <p> <code>Projection </code> </p> </li> <li> <p> <code>ProvisionedThroughput </code> </p> </li> </ul>',
    ),
  ),
  'Delete?': type(DeleteGlobalSecondaryIndexActionSchema).and(
    type('unknown').describe('The name of an existing global secondary index to be removed.'),
  ),
}).describe(
  '<p>Represents one of the following:</p> <ul> <li> <p>A new global secondary index to be added to an existing table.</p> </li> <li> <p>New provisioned throughput parameters for an existing global secondary index.</p> </li> <li> <p>An existing global secondary index to be removed from an existing table.</p> </li> </ul>',
)

export type GlobalSecondaryIndexUpdate = typeof GlobalSecondaryIndexUpdateSchema.infer

export const GlobalSecondaryIndexUpdateListSchema = type(GlobalSecondaryIndexUpdateSchema).array()

export type GlobalSecondaryIndexUpdateList = typeof GlobalSecondaryIndexUpdateListSchema.infer

export const ReplicaGlobalSecondaryIndexSchema = type({
  IndexName: type(IndexNameSchema).and(
    type('unknown').describe('The name of the global secondary index.'),
  ),
  'ProvisionedThroughputOverride?': type(ProvisionedThroughputOverrideSchema).and(
    type('unknown').describe(
      "Replica table GSI-specific provisioned throughput. If not specified, uses the source table GSI's read capacity settings.",
    ),
  ),
}).describe('Represents the properties of a replica global secondary index.')

export type ReplicaGlobalSecondaryIndex = typeof ReplicaGlobalSecondaryIndexSchema.infer

export const ReplicaGlobalSecondaryIndexListSchema = type(
  type(ReplicaGlobalSecondaryIndexSchema).array(),
).and(type('unknown[] >= 1'))

export type ReplicaGlobalSecondaryIndexList = typeof ReplicaGlobalSecondaryIndexListSchema.infer

export const CreateReplicationGroupMemberActionSchema = type({
  RegionName: type(RegionNameSchema).and(
    type('unknown').describe('The Region where the new replica will be created.'),
  ),
  'KMSMasterKeyId?': type(KMSMasterKeyIdSchema).and(
    type('unknown').describe(
      'The KMS key that should be used for KMS encryption in the new replica. To specify a key, use its key ID, Amazon Resource Name (ARN), alias name, or alias ARN. Note that you should only provide this parameter if the key is different from the default DynamoDB KMS key <code>alias/aws/dynamodb</code>.',
    ),
  ),
  'ProvisionedThroughputOverride?': type(ProvisionedThroughputOverrideSchema).and(
    type('unknown').describe(
      "Replica-specific provisioned throughput. If not specified, uses the source table's provisioned throughput settings.",
    ),
  ),
  'GlobalSecondaryIndexes?': type(ReplicaGlobalSecondaryIndexListSchema).and(
    type('unknown').describe('Replica-specific global secondary index settings.'),
  ),
  'TableClassOverride?': type(TableClassSchema).and(
    type('unknown').describe(
      "Replica-specific table class. If not specified, uses the source table's table class.",
    ),
  ),
}).describe('Represents a replica to be created.')

export type CreateReplicationGroupMemberAction =
  typeof CreateReplicationGroupMemberActionSchema.infer

export const UpdateReplicationGroupMemberActionSchema = type({
  RegionName: type(RegionNameSchema).and(
    type('unknown').describe('The Region where the replica exists.'),
  ),
  'KMSMasterKeyId?': type(KMSMasterKeyIdSchema).and(
    type('unknown').describe(
      'The KMS key of the replica that should be used for KMS encryption. To specify a key, use its key ID, Amazon Resource Name (ARN), alias name, or alias ARN. Note that you should only provide this parameter if the key is different from the default DynamoDB KMS key <code>alias/aws/dynamodb</code>.',
    ),
  ),
  'ProvisionedThroughputOverride?': type(ProvisionedThroughputOverrideSchema).and(
    type('unknown').describe(
      "Replica-specific provisioned throughput. If not specified, uses the source table's provisioned throughput settings.",
    ),
  ),
  'GlobalSecondaryIndexes?': type(ReplicaGlobalSecondaryIndexListSchema).and(
    type('unknown').describe('Replica-specific global secondary index settings.'),
  ),
  'TableClassOverride?': type(TableClassSchema).and(
    type('unknown').describe(
      "Replica-specific table class. If not specified, uses the source table's table class.",
    ),
  ),
}).describe('Represents a replica to be modified.')

export type UpdateReplicationGroupMemberAction =
  typeof UpdateReplicationGroupMemberActionSchema.infer

export const DeleteReplicationGroupMemberActionSchema = type({
  RegionName: type(RegionNameSchema).and(
    type('unknown').describe('The Region where the replica exists.'),
  ),
}).describe('Represents a replica to be deleted.')

export type DeleteReplicationGroupMemberAction =
  typeof DeleteReplicationGroupMemberActionSchema.infer

export const ReplicationGroupUpdateSchema = type({
  'Create?': type(CreateReplicationGroupMemberActionSchema).and(
    type('unknown').describe('The parameters required for creating a replica for the table.'),
  ),
  'Update?': type(UpdateReplicationGroupMemberActionSchema).and(
    type('unknown').describe('The parameters required for updating a replica for the table.'),
  ),
  'Delete?': type(DeleteReplicationGroupMemberActionSchema).and(
    type('unknown').describe('The parameters required for deleting a replica for the table.'),
  ),
}).describe(
  '<p>Represents one of the following:</p> <ul> <li> <p>A new replica to be added to an existing regional table or global table. This request invokes the <code>CreateTableReplica</code> action in the destination Region.</p> </li> <li> <p>New parameters for an existing replica. This request invokes the <code>UpdateTable</code> action in the destination Region.</p> </li> <li> <p>An existing replica to be deleted. The request invokes the <code>DeleteTableReplica</code> action in the destination Region, deleting the replica and all if its items in the destination Region.</p> </li> </ul> <note> <p>When you manually remove a table or global table replica, you do not automatically remove any associated scalable targets, scaling policies, or CloudWatch alarms.</p> </note>',
)

export type ReplicationGroupUpdate = typeof ReplicationGroupUpdateSchema.infer

export const ReplicationGroupUpdateListSchema = type(
  type(ReplicationGroupUpdateSchema).array(),
).and(type('unknown[] >= 1'))

export type ReplicationGroupUpdateList = typeof ReplicationGroupUpdateListSchema.infer

export const UpdateTableInputSchema = type({
  'AttributeDefinitions?': type(AttributeDefinitionsSchema).and(
    type('unknown').describe(
      'An array of attributes that describe the key schema for the table and indexes. If you are adding a new global secondary index to the table, <code>AttributeDefinitions</code> must include the key element(s) of the new index.',
    ),
  ),
  TableName: type(TableNameSchema).and(
    type('unknown').describe('The name of the table to be updated.'),
  ),
  'BillingMode?': type(BillingModeSchema).and(
    type('unknown').describe(
      '<p>Controls how you are charged for read and write throughput and how you manage capacity. When switching from pay-per-request to provisioned capacity, initial provisioned capacity values must be set. The initial provisioned capacity values are estimated based on the consumed read and write capacity of your table and global secondary indexes over the past 30 minutes.</p> <ul> <li> <p> <code>PROVISIONED</code> - We recommend using <code>PROVISIONED</code> for predictable workloads. <code>PROVISIONED</code> sets the billing mode to <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.ReadWriteCapacityMode.html#HowItWorks.ProvisionedThroughput.Manual">Provisioned Mode</a>.</p> </li> <li> <p> <code>PAY_PER_REQUEST</code> - We recommend using <code>PAY_PER_REQUEST</code> for unpredictable workloads. <code>PAY_PER_REQUEST</code> sets the billing mode to <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.ReadWriteCapacityMode.html#HowItWorks.OnDemand">On-Demand Mode</a>. </p> </li> </ul>',
    ),
  ),
  'ProvisionedThroughput?': type(ProvisionedThroughputSchema).and(
    type('unknown').describe(
      'The new provisioned throughput settings for the specified table or index.',
    ),
  ),
  'GlobalSecondaryIndexUpdates?': type(GlobalSecondaryIndexUpdateListSchema).and(
    type('unknown').describe(
      '<p>An array of one or more global secondary indexes for the table. For each index in the array, you can request one action:</p> <ul> <li> <p> <code>Create</code> - add a new global secondary index to the table.</p> </li> <li> <p> <code>Update</code> - modify the provisioned throughput settings of an existing global secondary index.</p> </li> <li> <p> <code>Delete</code> - remove a global secondary index from the table.</p> </li> </ul> <p>You can create or delete only one global secondary index per <code>UpdateTable</code> operation.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/GSI.OnlineOps.html">Managing Global Secondary Indexes</a> in the <i>Amazon DynamoDB Developer Guide</i>. </p>',
    ),
  ),
  'StreamSpecification?': type(StreamSpecificationSchema).and(
    type('unknown').describe(
      "<p>Represents the DynamoDB Streams configuration for the table.</p> <note> <p>You receive a <code>ResourceInUseException</code> if you try to enable a stream on a table that already has a stream, or if you try to disable a stream on a table that doesn't have a stream.</p> </note>",
    ),
  ),
  'SSESpecification?': type(SSESpecificationSchema).and(
    type('unknown').describe('The new server-side encryption settings for the specified table.'),
  ),
  'ReplicaUpdates?': type(ReplicationGroupUpdateListSchema).and(
    type('unknown').describe(
      '<p>A list of replica update actions (create, delete, or update) for the table.</p> <note> <p>This property only applies to <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/globaltables.V2.html">Version 2019.11.21 (Current)</a> of global tables. </p> </note>',
    ),
  ),
  'TableClass?': type(TableClassSchema).and(
    type('unknown').describe(
      'The table class of the table to be updated. Valid values are <code>STANDARD</code> and <code>STANDARD_INFREQUENT_ACCESS</code>.',
    ),
  ),
  'DeletionProtectionEnabled?': type(DeletionProtectionEnabledSchema).and(
    type('unknown').describe(
      'Indicates whether deletion protection is to be enabled (true) or disabled (false) on the table.',
    ),
  ),
}).describe('Represents the input of an <code>UpdateTable</code> operation.')

export type UpdateTableInput = typeof UpdateTableInputSchema.infer

export const UpdateTableReplicaAutoScalingOutputSchema = type({
  'TableAutoScalingDescription?': type(TableAutoScalingDescriptionSchema).and(
    type('unknown').describe(
      'Returns information about the auto scaling settings of a table with replicas.',
    ),
  ),
})

export type UpdateTableReplicaAutoScalingOutput =
  typeof UpdateTableReplicaAutoScalingOutputSchema.infer

export const GlobalSecondaryIndexAutoScalingUpdateSchema = type({
  'IndexName?': type(IndexNameSchema).and(
    type('unknown').describe('The name of the global secondary index.'),
  ),
  'ProvisionedWriteCapacityAutoScalingUpdate?': AutoScalingSettingsUpdateSchema,
}).describe(
  'Represents the auto scaling settings of a global secondary index for a global table that will be modified.',
)

export type GlobalSecondaryIndexAutoScalingUpdate =
  typeof GlobalSecondaryIndexAutoScalingUpdateSchema.infer

export const GlobalSecondaryIndexAutoScalingUpdateListSchema = type(
  type(GlobalSecondaryIndexAutoScalingUpdateSchema).array(),
).and(type('unknown[] >= 1'))

export type GlobalSecondaryIndexAutoScalingUpdateList =
  typeof GlobalSecondaryIndexAutoScalingUpdateListSchema.infer

export const ReplicaGlobalSecondaryIndexAutoScalingUpdateSchema = type({
  'IndexName?': type(IndexNameSchema).and(
    type('unknown').describe('The name of the global secondary index.'),
  ),
  'ProvisionedReadCapacityAutoScalingUpdate?': AutoScalingSettingsUpdateSchema,
}).describe(
  'Represents the auto scaling settings of a global secondary index for a replica that will be modified.',
)

export type ReplicaGlobalSecondaryIndexAutoScalingUpdate =
  typeof ReplicaGlobalSecondaryIndexAutoScalingUpdateSchema.infer

export const ReplicaGlobalSecondaryIndexAutoScalingUpdateListSchema = type(
  ReplicaGlobalSecondaryIndexAutoScalingUpdateSchema,
).array()

export type ReplicaGlobalSecondaryIndexAutoScalingUpdateList =
  typeof ReplicaGlobalSecondaryIndexAutoScalingUpdateListSchema.infer

export const ReplicaAutoScalingUpdateSchema = type({
  RegionName: type(RegionNameSchema).and(
    type('unknown').describe('The Region where the replica exists.'),
  ),
  'ReplicaGlobalSecondaryIndexUpdates?': type(
    ReplicaGlobalSecondaryIndexAutoScalingUpdateListSchema,
  ).and(
    type('unknown').describe(
      'Represents the auto scaling settings of global secondary indexes that will be modified.',
    ),
  ),
  'ReplicaProvisionedReadCapacityAutoScalingUpdate?': AutoScalingSettingsUpdateSchema,
}).describe('Represents the auto scaling settings of a replica that will be modified.')

export type ReplicaAutoScalingUpdate = typeof ReplicaAutoScalingUpdateSchema.infer

export const ReplicaAutoScalingUpdateListSchema = type(
  type(ReplicaAutoScalingUpdateSchema).array(),
).and(type('unknown[] >= 1'))

export type ReplicaAutoScalingUpdateList = typeof ReplicaAutoScalingUpdateListSchema.infer

export const UpdateTableReplicaAutoScalingInputSchema = type({
  'GlobalSecondaryIndexUpdates?': type(GlobalSecondaryIndexAutoScalingUpdateListSchema).and(
    type('unknown').describe(
      'Represents the auto scaling settings of the global secondary indexes of the replica to be updated.',
    ),
  ),
  TableName: type(TableNameSchema).and(
    type('unknown').describe('The name of the global table to be updated.'),
  ),
  'ProvisionedWriteCapacityAutoScalingUpdate?': AutoScalingSettingsUpdateSchema,
  'ReplicaUpdates?': type(ReplicaAutoScalingUpdateListSchema).and(
    type('unknown').describe(
      'Represents the auto scaling settings of replicas of the table that will be modified.',
    ),
  ),
})

export type UpdateTableReplicaAutoScalingInput =
  typeof UpdateTableReplicaAutoScalingInputSchema.infer

export const TimeToLiveEnabledSchema = type('boolean')

export type TimeToLiveEnabled = typeof TimeToLiveEnabledSchema.infer

export const TimeToLiveSpecificationSchema = type({
  Enabled: type(TimeToLiveEnabledSchema).and(
    type('unknown').describe(
      'Indicates whether TTL is to be enabled (true) or disabled (false) on the table.',
    ),
  ),
  AttributeName: type(TimeToLiveAttributeNameSchema).and(
    type('unknown').describe(
      'The name of the TTL attribute used to store the expiration time for items in the table.',
    ),
  ),
}).describe(
  'Represents the settings used to enable or disable Time to Live (TTL) for the specified table.',
)

export type TimeToLiveSpecification = typeof TimeToLiveSpecificationSchema.infer

export const UpdateTimeToLiveOutputSchema = type({
  'TimeToLiveSpecification?': type(TimeToLiveSpecificationSchema).and(
    type('unknown').describe(
      'Represents the output of an <code>UpdateTimeToLive</code> operation.',
    ),
  ),
})

export type UpdateTimeToLiveOutput = typeof UpdateTimeToLiveOutputSchema.infer

export const UpdateTimeToLiveInputSchema = type({
  TableName: type(TableNameSchema).and(
    type('unknown').describe('The name of the table to be configured.'),
  ),
  TimeToLiveSpecification: type(TimeToLiveSpecificationSchema).and(
    type('unknown').describe(
      'Represents the settings used to enable or disable Time to Live for the specified table.',
    ),
  ),
}).describe('Represents the input of an <code>UpdateTimeToLive</code> operation.')

export type UpdateTimeToLiveInput = typeof UpdateTimeToLiveInputSchema.infer

export const ExpressionAttributeNameVariableSchema = type('string')

export type ExpressionAttributeNameVariable = typeof ExpressionAttributeNameVariableSchema.infer

export const ExpressionAttributeValueVariableSchema = type('string')

export type ExpressionAttributeValueVariable = typeof ExpressionAttributeValueVariableSchema.infer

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

export const postXAmzTargetDynamoDB20120810BatchExecuteStatementHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DynamoDB_20120810.BatchExecuteStatement'",
    })['~standard'],
  },
  json: { '~standard': BatchExecuteStatementInputSchema['~standard'] },
  response: { '~standard': BatchExecuteStatementOutputSchema['~standard'] },
})

export const postXAmzTargetDynamoDB20120810BatchGetItemHandler = defineHandler({
  query: { '~standard': type({ 'RequestItems?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DynamoDB_20120810.BatchGetItem'",
    })['~standard'],
  },
  json: { '~standard': BatchGetItemInputSchema['~standard'] },
  response: { '~standard': BatchGetItemOutputSchema['~standard'] },
})

export const postXAmzTargetDynamoDB20120810BatchWriteItemHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DynamoDB_20120810.BatchWriteItem'",
    })['~standard'],
  },
  json: { '~standard': BatchWriteItemInputSchema['~standard'] },
  response: { '~standard': BatchWriteItemOutputSchema['~standard'] },
})

export const postXAmzTargetDynamoDB20120810CreateBackupHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DynamoDB_20120810.CreateBackup'",
    })['~standard'],
  },
  json: { '~standard': CreateBackupInputSchema['~standard'] },
  response: { '~standard': CreateBackupOutputSchema['~standard'] },
})

export const postXAmzTargetDynamoDB20120810CreateGlobalTableHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DynamoDB_20120810.CreateGlobalTable'",
    })['~standard'],
  },
  json: { '~standard': CreateGlobalTableInputSchema['~standard'] },
  response: { '~standard': CreateGlobalTableOutputSchema['~standard'] },
})

export const postXAmzTargetDynamoDB20120810CreateTableHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DynamoDB_20120810.CreateTable'",
    })['~standard'],
  },
  json: { '~standard': CreateTableInputSchema['~standard'] },
  response: { '~standard': CreateTableOutputSchema['~standard'] },
})

export const postXAmzTargetDynamoDB20120810DeleteBackupHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DynamoDB_20120810.DeleteBackup'",
    })['~standard'],
  },
  json: { '~standard': DeleteBackupInputSchema['~standard'] },
  response: { '~standard': DeleteBackupOutputSchema['~standard'] },
})

export const postXAmzTargetDynamoDB20120810DeleteItemHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DynamoDB_20120810.DeleteItem'",
    })['~standard'],
  },
  json: { '~standard': DeleteItemInputSchema['~standard'] },
  response: { '~standard': DeleteItemOutputSchema['~standard'] },
})

export const postXAmzTargetDynamoDB20120810DeleteTableHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DynamoDB_20120810.DeleteTable'",
    })['~standard'],
  },
  json: { '~standard': DeleteTableInputSchema['~standard'] },
  response: { '~standard': DeleteTableOutputSchema['~standard'] },
})

export const postXAmzTargetDynamoDB20120810DescribeBackupHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DynamoDB_20120810.DescribeBackup'",
    })['~standard'],
  },
  json: { '~standard': DescribeBackupInputSchema['~standard'] },
  response: { '~standard': DescribeBackupOutputSchema['~standard'] },
})

export const postXAmzTargetDynamoDB20120810DescribeContinuousBackupsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DynamoDB_20120810.DescribeContinuousBackups'",
    })['~standard'],
  },
  json: { '~standard': DescribeContinuousBackupsInputSchema['~standard'] },
  response: { '~standard': DescribeContinuousBackupsOutputSchema['~standard'] },
})

export const postXAmzTargetDynamoDB20120810DescribeContributorInsightsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DynamoDB_20120810.DescribeContributorInsights'",
    })['~standard'],
  },
  json: { '~standard': DescribeContributorInsightsInputSchema['~standard'] },
  response: { '~standard': DescribeContributorInsightsOutputSchema['~standard'] },
})

export const postXAmzTargetDynamoDB20120810DescribeEndpointsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DynamoDB_20120810.DescribeEndpoints'",
    })['~standard'],
  },
  json: { '~standard': DescribeEndpointsRequestSchema['~standard'] },
  response: { '~standard': DescribeEndpointsResponseSchema['~standard'] },
})

export const postXAmzTargetDynamoDB20120810DescribeExportHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DynamoDB_20120810.DescribeExport'",
    })['~standard'],
  },
  json: { '~standard': DescribeExportInputSchema['~standard'] },
  response: { '~standard': DescribeExportOutputSchema['~standard'] },
})

export const postXAmzTargetDynamoDB20120810DescribeGlobalTableHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DynamoDB_20120810.DescribeGlobalTable'",
    })['~standard'],
  },
  json: { '~standard': DescribeGlobalTableInputSchema['~standard'] },
  response: { '~standard': DescribeGlobalTableOutputSchema['~standard'] },
})

export const postXAmzTargetDynamoDB20120810DescribeGlobalTableSettingsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DynamoDB_20120810.DescribeGlobalTableSettings'",
    })['~standard'],
  },
  json: { '~standard': DescribeGlobalTableSettingsInputSchema['~standard'] },
  response: { '~standard': DescribeGlobalTableSettingsOutputSchema['~standard'] },
})

export const postXAmzTargetDynamoDB20120810DescribeImportHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DynamoDB_20120810.DescribeImport'",
    })['~standard'],
  },
  json: { '~standard': DescribeImportInputSchema['~standard'] },
  response: { '~standard': DescribeImportOutputSchema['~standard'] },
})

export const postXAmzTargetDynamoDB20120810DescribeKinesisStreamingDestinationHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'DynamoDB_20120810.DescribeKinesisStreamingDestination'",
      })['~standard'],
    },
    json: { '~standard': DescribeKinesisStreamingDestinationInputSchema['~standard'] },
    response: { '~standard': DescribeKinesisStreamingDestinationOutputSchema['~standard'] },
  })

export const postXAmzTargetDynamoDB20120810DescribeLimitsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DynamoDB_20120810.DescribeLimits'",
    })['~standard'],
  },
  json: { '~standard': DescribeLimitsInputSchema['~standard'] },
  response: { '~standard': DescribeLimitsOutputSchema['~standard'] },
})

export const postXAmzTargetDynamoDB20120810DescribeTableHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DynamoDB_20120810.DescribeTable'",
    })['~standard'],
  },
  json: { '~standard': DescribeTableInputSchema['~standard'] },
  response: { '~standard': DescribeTableOutputSchema['~standard'] },
})

export const postXAmzTargetDynamoDB20120810DescribeTableReplicaAutoScalingHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DynamoDB_20120810.DescribeTableReplicaAutoScaling'",
    })['~standard'],
  },
  json: { '~standard': DescribeTableReplicaAutoScalingInputSchema['~standard'] },
  response: { '~standard': DescribeTableReplicaAutoScalingOutputSchema['~standard'] },
})

export const postXAmzTargetDynamoDB20120810DescribeTimeToLiveHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DynamoDB_20120810.DescribeTimeToLive'",
    })['~standard'],
  },
  json: { '~standard': DescribeTimeToLiveInputSchema['~standard'] },
  response: { '~standard': DescribeTimeToLiveOutputSchema['~standard'] },
})

export const postXAmzTargetDynamoDB20120810DisableKinesisStreamingDestinationHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'DynamoDB_20120810.DisableKinesisStreamingDestination'",
      })['~standard'],
    },
    json: { '~standard': KinesisStreamingDestinationInputSchema['~standard'] },
    response: { '~standard': KinesisStreamingDestinationOutputSchema['~standard'] },
  })

export const postXAmzTargetDynamoDB20120810EnableKinesisStreamingDestinationHandler = defineHandler(
  {
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'DynamoDB_20120810.EnableKinesisStreamingDestination'",
      })['~standard'],
    },
    json: { '~standard': KinesisStreamingDestinationInputSchema['~standard'] },
    response: { '~standard': KinesisStreamingDestinationOutputSchema['~standard'] },
  },
)

export const postXAmzTargetDynamoDB20120810ExecuteStatementHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DynamoDB_20120810.ExecuteStatement'",
    })['~standard'],
  },
  json: { '~standard': ExecuteStatementInputSchema['~standard'] },
  response: { '~standard': ExecuteStatementOutputSchema['~standard'] },
})

export const postXAmzTargetDynamoDB20120810ExecuteTransactionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DynamoDB_20120810.ExecuteTransaction'",
    })['~standard'],
  },
  json: { '~standard': ExecuteTransactionInputSchema['~standard'] },
  response: { '~standard': ExecuteTransactionOutputSchema['~standard'] },
})

export const postXAmzTargetDynamoDB20120810ExportTableToPointInTimeHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DynamoDB_20120810.ExportTableToPointInTime'",
    })['~standard'],
  },
  json: { '~standard': ExportTableToPointInTimeInputSchema['~standard'] },
  response: { '~standard': ExportTableToPointInTimeOutputSchema['~standard'] },
})

export const postXAmzTargetDynamoDB20120810GetItemHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DynamoDB_20120810.GetItem'",
    })['~standard'],
  },
  json: { '~standard': GetItemInputSchema['~standard'] },
  response: { '~standard': GetItemOutputSchema['~standard'] },
})

export const postXAmzTargetDynamoDB20120810ImportTableHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DynamoDB_20120810.ImportTable'",
    })['~standard'],
  },
  json: { '~standard': ImportTableInputSchema['~standard'] },
  response: { '~standard': ImportTableOutputSchema['~standard'] },
})

export const postXAmzTargetDynamoDB20120810ListBackupsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DynamoDB_20120810.ListBackups'",
    })['~standard'],
  },
  json: { '~standard': ListBackupsInputSchema['~standard'] },
  response: { '~standard': ListBackupsOutputSchema['~standard'] },
})

export const postXAmzTargetDynamoDB20120810ListContributorInsightsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DynamoDB_20120810.ListContributorInsights'",
    })['~standard'],
  },
  json: { '~standard': ListContributorInsightsInputSchema['~standard'] },
  response: { '~standard': ListContributorInsightsOutputSchema['~standard'] },
})

export const postXAmzTargetDynamoDB20120810ListExportsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DynamoDB_20120810.ListExports'",
    })['~standard'],
  },
  json: { '~standard': ListExportsInputSchema['~standard'] },
  response: { '~standard': ListExportsOutputSchema['~standard'] },
})

export const postXAmzTargetDynamoDB20120810ListGlobalTablesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DynamoDB_20120810.ListGlobalTables'",
    })['~standard'],
  },
  json: { '~standard': ListGlobalTablesInputSchema['~standard'] },
  response: { '~standard': ListGlobalTablesOutputSchema['~standard'] },
})

export const postXAmzTargetDynamoDB20120810ListImportsHandler = defineHandler({
  query: { '~standard': type({ 'PageSize?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DynamoDB_20120810.ListImports'",
    })['~standard'],
  },
  json: { '~standard': ListImportsInputSchema['~standard'] },
  response: { '~standard': ListImportsOutputSchema['~standard'] },
})

export const postXAmzTargetDynamoDB20120810ListTablesHandler = defineHandler({
  query: {
    '~standard': type({ 'Limit?': 'string', 'ExclusiveStartTableName?': 'string' })['~standard'],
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
      'x-amz-target': "'DynamoDB_20120810.ListTables'",
    })['~standard'],
  },
  json: { '~standard': ListTablesInputSchema['~standard'] },
  response: { '~standard': ListTablesOutputSchema['~standard'] },
})

export const postXAmzTargetDynamoDB20120810ListTagsOfResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DynamoDB_20120810.ListTagsOfResource'",
    })['~standard'],
  },
  json: { '~standard': ListTagsOfResourceInputSchema['~standard'] },
  response: { '~standard': ListTagsOfResourceOutputSchema['~standard'] },
})

export const postXAmzTargetDynamoDB20120810PutItemHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DynamoDB_20120810.PutItem'",
    })['~standard'],
  },
  json: { '~standard': PutItemInputSchema['~standard'] },
  response: { '~standard': PutItemOutputSchema['~standard'] },
})

export const postXAmzTargetDynamoDB20120810QueryHandler = defineHandler({
  query: { '~standard': type({ 'Limit?': 'string', 'ExclusiveStartKey?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DynamoDB_20120810.Query'",
    })['~standard'],
  },
  json: { '~standard': QueryInputSchema['~standard'] },
  response: { '~standard': QueryOutputSchema['~standard'] },
})

export const postXAmzTargetDynamoDB20120810RestoreTableFromBackupHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DynamoDB_20120810.RestoreTableFromBackup'",
    })['~standard'],
  },
  json: { '~standard': RestoreTableFromBackupInputSchema['~standard'] },
  response: { '~standard': RestoreTableFromBackupOutputSchema['~standard'] },
})

export const postXAmzTargetDynamoDB20120810RestoreTableToPointInTimeHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DynamoDB_20120810.RestoreTableToPointInTime'",
    })['~standard'],
  },
  json: { '~standard': RestoreTableToPointInTimeInputSchema['~standard'] },
  response: { '~standard': RestoreTableToPointInTimeOutputSchema['~standard'] },
})

export const postXAmzTargetDynamoDB20120810ScanHandler = defineHandler({
  query: { '~standard': type({ 'Limit?': 'string', 'ExclusiveStartKey?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DynamoDB_20120810.Scan'",
    })['~standard'],
  },
  json: { '~standard': ScanInputSchema['~standard'] },
  response: { '~standard': ScanOutputSchema['~standard'] },
})

export const postXAmzTargetDynamoDB20120810TagResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DynamoDB_20120810.TagResource'",
    })['~standard'],
  },
  json: { '~standard': TagResourceInputSchema['~standard'] },
})

export const postXAmzTargetDynamoDB20120810TransactGetItemsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DynamoDB_20120810.TransactGetItems'",
    })['~standard'],
  },
  json: { '~standard': TransactGetItemsInputSchema['~standard'] },
  response: { '~standard': TransactGetItemsOutputSchema['~standard'] },
})

export const postXAmzTargetDynamoDB20120810TransactWriteItemsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DynamoDB_20120810.TransactWriteItems'",
    })['~standard'],
  },
  json: { '~standard': TransactWriteItemsInputSchema['~standard'] },
  response: { '~standard': TransactWriteItemsOutputSchema['~standard'] },
})

export const postXAmzTargetDynamoDB20120810UntagResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DynamoDB_20120810.UntagResource'",
    })['~standard'],
  },
  json: { '~standard': UntagResourceInputSchema['~standard'] },
})

export const postXAmzTargetDynamoDB20120810UpdateContinuousBackupsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DynamoDB_20120810.UpdateContinuousBackups'",
    })['~standard'],
  },
  json: { '~standard': UpdateContinuousBackupsInputSchema['~standard'] },
  response: { '~standard': UpdateContinuousBackupsOutputSchema['~standard'] },
})

export const postXAmzTargetDynamoDB20120810UpdateContributorInsightsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DynamoDB_20120810.UpdateContributorInsights'",
    })['~standard'],
  },
  json: { '~standard': UpdateContributorInsightsInputSchema['~standard'] },
  response: { '~standard': UpdateContributorInsightsOutputSchema['~standard'] },
})

export const postXAmzTargetDynamoDB20120810UpdateGlobalTableHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DynamoDB_20120810.UpdateGlobalTable'",
    })['~standard'],
  },
  json: { '~standard': UpdateGlobalTableInputSchema['~standard'] },
  response: { '~standard': UpdateGlobalTableOutputSchema['~standard'] },
})

export const postXAmzTargetDynamoDB20120810UpdateGlobalTableSettingsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DynamoDB_20120810.UpdateGlobalTableSettings'",
    })['~standard'],
  },
  json: { '~standard': UpdateGlobalTableSettingsInputSchema['~standard'] },
  response: { '~standard': UpdateGlobalTableSettingsOutputSchema['~standard'] },
})

export const postXAmzTargetDynamoDB20120810UpdateItemHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DynamoDB_20120810.UpdateItem'",
    })['~standard'],
  },
  json: { '~standard': UpdateItemInputSchema['~standard'] },
  response: { '~standard': UpdateItemOutputSchema['~standard'] },
})

export const postXAmzTargetDynamoDB20120810UpdateTableHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DynamoDB_20120810.UpdateTable'",
    })['~standard'],
  },
  json: { '~standard': UpdateTableInputSchema['~standard'] },
  response: { '~standard': UpdateTableOutputSchema['~standard'] },
})

export const postXAmzTargetDynamoDB20120810UpdateTableReplicaAutoScalingHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DynamoDB_20120810.UpdateTableReplicaAutoScaling'",
    })['~standard'],
  },
  json: { '~standard': UpdateTableReplicaAutoScalingInputSchema['~standard'] },
  response: { '~standard': UpdateTableReplicaAutoScalingOutputSchema['~standard'] },
})

export const postXAmzTargetDynamoDB20120810UpdateTimeToLiveHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DynamoDB_20120810.UpdateTimeToLive'",
    })['~standard'],
  },
  json: { '~standard': UpdateTimeToLiveInputSchema['~standard'] },
  response: { '~standard': UpdateTimeToLiveOutputSchema['~standard'] },
})
