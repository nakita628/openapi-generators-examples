import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const BatchStatementErrorCodeEnumSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'BatchStatementErrorCodeEnum' }),
)

export type BatchStatementErrorCodeEnum = v.InferOutput<typeof BatchStatementErrorCodeEnumSchema>

export const StringSchema = v.pipe(v.string(), v.metadata({ ref: 'String' }))

export type String = v.InferOutput<typeof StringSchema>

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

export const BatchStatementErrorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Code: v.intersect([
          BatchStatementErrorCodeEnumSchema,
          v.pipe(
            v.any(),
            v.description(' The error code associated with the failed PartiQL batch statement. '),
          ),
        ]),
        Message: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(' The error message associated with the PartiQL batch response. '),
          ),
        ]),
        Item: v.intersect([
          AttributeMapSchema,
          v.pipe(
            v.any(),
            v.description(
              'The item which caused the condition check to fail. This will be set if ReturnValuesOnConditionCheckFailure is specified as <code>ALL_OLD</code>.',
            ),
          ),
        ]),
      }),
    ),
    v.description(' An error associated with a statement in a PartiQL batch that was run. '),
  ),
  v.metadata({ ref: 'BatchStatementError' }),
)

export type BatchStatementError = v.InferOutput<typeof BatchStatementErrorSchema>

export const TableNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[a-zA-Z0-9_.-]+/), v.minCodePoints(3), v.maxCodePoints(255)),
  v.metadata({ ref: 'TableName' }),
)

export type TableName = v.InferOutput<typeof TableNameSchema>

export const BatchStatementResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Error: v.intersect([
          BatchStatementErrorSchema,
          v.pipe(
            v.any(),
            v.description(' The error associated with a failed PartiQL batch statement. '),
          ),
        ]),
        TableName: v.intersect([
          TableNameSchema,
          v.pipe(
            v.any(),
            v.description(' The table name associated with a failed PartiQL batch statement. '),
          ),
        ]),
        Item: v.intersect([
          AttributeMapSchema,
          v.pipe(
            v.any(),
            v.description(' A DynamoDB item associated with a BatchStatementResponse '),
          ),
        ]),
      }),
    ),
    v.description(' A PartiQL batch statement response.. '),
  ),
  v.metadata({ ref: 'BatchStatementResponse' }),
)

export type BatchStatementResponse = v.InferOutput<typeof BatchStatementResponseSchema>

export const PartiQLBatchResponseSchema = v.pipe(
  v.array(BatchStatementResponseSchema),
  v.metadata({ ref: 'PartiQLBatchResponse' }),
)

export type PartiQLBatchResponse = v.InferOutput<typeof PartiQLBatchResponseSchema>

export const ConsumedCapacityUnitsSchema = v.pipe(
  v.number(),
  v.metadata({ ref: 'ConsumedCapacityUnits' }),
)

export type ConsumedCapacityUnits = v.InferOutput<typeof ConsumedCapacityUnitsSchema>

export const CapacitySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ReadCapacityUnits: v.intersect([
          ConsumedCapacityUnitsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The total number of read capacity units consumed on a table or an index.',
            ),
          ),
        ]),
        WriteCapacityUnits: v.intersect([
          ConsumedCapacityUnitsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The total number of write capacity units consumed on a table or an index.',
            ),
          ),
        ]),
        CapacityUnits: v.intersect([
          ConsumedCapacityUnitsSchema,
          v.pipe(
            v.any(),
            v.description('The total number of capacity units consumed on a table or an index.'),
          ),
        ]),
      }),
    ),
    v.description(
      'Represents the amount of provisioned throughput capacity consumed on a table or an index.',
    ),
  ),
  v.metadata({ ref: 'Capacity' }),
)

export type Capacity = v.InferOutput<typeof CapacitySchema>

export const SecondaryIndexesCapacityMapSchema = v.pipe(
  v.record(v.string(), CapacitySchema),
  v.metadata({ ref: 'SecondaryIndexesCapacityMap' }),
)

export type SecondaryIndexesCapacityMap = v.InferOutput<typeof SecondaryIndexesCapacityMapSchema>

export const ConsumedCapacitySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        TableName: v.intersect([
          TableNameSchema,
          v.pipe(
            v.any(),
            v.description('The name of the table that was affected by the operation.'),
          ),
        ]),
        CapacityUnits: v.intersect([
          ConsumedCapacityUnitsSchema,
          v.pipe(
            v.any(),
            v.description('The total number of capacity units consumed by the operation.'),
          ),
        ]),
        ReadCapacityUnits: v.intersect([
          ConsumedCapacityUnitsSchema,
          v.pipe(
            v.any(),
            v.description('The total number of read capacity units consumed by the operation.'),
          ),
        ]),
        WriteCapacityUnits: v.intersect([
          ConsumedCapacityUnitsSchema,
          v.pipe(
            v.any(),
            v.description('The total number of write capacity units consumed by the operation.'),
          ),
        ]),
        Table: v.intersect([
          CapacitySchema,
          v.pipe(
            v.any(),
            v.description(
              'The amount of throughput consumed on the table affected by the operation.',
            ),
          ),
        ]),
        LocalSecondaryIndexes: v.intersect([
          SecondaryIndexesCapacityMapSchema,
          v.pipe(
            v.any(),
            v.description(
              'The amount of throughput consumed on each local index affected by the operation.',
            ),
          ),
        ]),
        GlobalSecondaryIndexes: v.intersect([
          SecondaryIndexesCapacityMapSchema,
          v.pipe(
            v.any(),
            v.description(
              'The amount of throughput consumed on each global index affected by the operation.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'The capacity units consumed by an operation. The data returned includes the total provisioned throughput consumed, along with statistics for the table and any indexes involved in the operation. <code>ConsumedCapacity</code> is only returned if the request asked for it. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/ProvisionedThroughputIntro.html">Provisioned Throughput</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
    ),
  ),
  v.metadata({ ref: 'ConsumedCapacity' }),
)

export type ConsumedCapacity = v.InferOutput<typeof ConsumedCapacitySchema>

export const ConsumedCapacityMultipleSchema = v.pipe(
  v.array(ConsumedCapacitySchema),
  v.metadata({ ref: 'ConsumedCapacityMultiple' }),
)

export type ConsumedCapacityMultiple = v.InferOutput<typeof ConsumedCapacityMultipleSchema>

export const BatchExecuteStatementOutputSchema = v.pipe(
  v.partial(
    v.object({
      Responses: v.intersect([
        PartiQLBatchResponseSchema,
        v.pipe(
          v.any(),
          v.description(
            'The response to each PartiQL statement in the batch. The values of the list are ordered according to the ordering of the request statements.',
          ),
        ),
      ]),
      ConsumedCapacity: v.intersect([
        ConsumedCapacityMultipleSchema,
        v.pipe(
          v.any(),
          v.description(
            'The capacity units consumed by the entire operation. The values of the list are ordered according to the ordering of the statements.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'BatchExecuteStatementOutput' }),
)

export type BatchExecuteStatementOutput = v.InferOutput<typeof BatchExecuteStatementOutputSchema>

export const PartiQLStatementSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(8192)),
  v.metadata({ ref: 'PartiQLStatement' }),
)

export type PartiQLStatement = v.InferOutput<typeof PartiQLStatementSchema>

export const PreparedStatementParametersSchema = v.pipe(
  v.pipe(v.array(AttributeValueSchema), v.minLength(1)),
  v.metadata({ ref: 'PreparedStatementParameters' }),
)

export type PreparedStatementParameters = v.InferOutput<typeof PreparedStatementParametersSchema>

export const ConsistentReadSchema = v.pipe(v.boolean(), v.metadata({ ref: 'ConsistentRead' }))

export type ConsistentRead = v.InferOutput<typeof ConsistentReadSchema>

export const ReturnValuesOnConditionCheckFailureSchema = v.pipe(
  v.picklist(['ALL_OLD', 'NONE']),
  v.metadata({ ref: 'ReturnValuesOnConditionCheckFailure' }),
)

export type ReturnValuesOnConditionCheckFailure = v.InferOutput<
  typeof ReturnValuesOnConditionCheckFailureSchema
>

export const BatchStatementRequestSchema = v.pipe(
  v.pipe(
    v.object({
      Statement: v.intersect([
        PartiQLStatementSchema,
        v.pipe(v.any(), v.description(' A valid PartiQL statement. ')),
      ]),
      Parameters: v.optional(
        v.intersect([
          PreparedStatementParametersSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The parameters associated with a PartiQL statement in the batch request. ',
            ),
          ),
        ]),
      ),
      ConsistentRead: v.optional(
        v.intersect([
          ConsistentReadSchema,
          v.pipe(v.any(), v.description(' The read consistency of the PartiQL batch request. ')),
        ]),
      ),
      ReturnValuesOnConditionCheckFailure: v.optional(
        v.intersect([
          ReturnValuesOnConditionCheckFailureSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>An optional parameter that returns the item attributes for a PartiQL batch request operation that failed a condition check.</p> <p>There is no additional cost associated with requesting a return value aside from the small network and processing overhead of receiving a larger response. No read capacity units are consumed.</p>',
            ),
          ),
        ]),
      ),
    }),
    v.description(' A PartiQL batch statement request. '),
  ),
  v.metadata({ ref: 'BatchStatementRequest' }),
)

export type BatchStatementRequest = v.InferOutput<typeof BatchStatementRequestSchema>

export const PartiQLBatchRequestSchema = v.pipe(
  v.pipe(v.array(BatchStatementRequestSchema), v.minLength(1), v.maxLength(25)),
  v.metadata({ ref: 'PartiQLBatchRequest' }),
)

export type PartiQLBatchRequest = v.InferOutput<typeof PartiQLBatchRequestSchema>

export const ReturnConsumedCapacitySchema = v.pipe(
  v.pipe(
    v.picklist(['INDEXES', 'TOTAL', 'NONE']),
    v.description(
      '<p>Determines the level of detail about either provisioned or on-demand throughput consumption that is returned in the response:</p> <ul> <li> <p> <code>INDEXES</code> - The response includes the aggregate <code>ConsumedCapacity</code> for the operation, together with <code>ConsumedCapacity</code> for each table and secondary index that was accessed.</p> <p>Note that some operations, such as <code>GetItem</code> and <code>BatchGetItem</code>, do not access any indexes at all. In these cases, specifying <code>INDEXES</code> will only return <code>ConsumedCapacity</code> information for table(s).</p> </li> <li> <p> <code>TOTAL</code> - The response includes only the aggregate <code>ConsumedCapacity</code> for the operation.</p> </li> <li> <p> <code>NONE</code> - No <code>ConsumedCapacity</code> details are included in the response.</p> </li> </ul>',
    ),
  ),
  v.metadata({ ref: 'ReturnConsumedCapacity' }),
)

export type ReturnConsumedCapacity = v.InferOutput<typeof ReturnConsumedCapacitySchema>

export const BatchExecuteStatementInputSchema = v.pipe(
  v.object({
    Statements: v.intersect([
      PartiQLBatchRequestSchema,
      v.pipe(
        v.any(),
        v.description('The list of PartiQL statements representing the batch to run.'),
      ),
    ]),
    ReturnConsumedCapacity: v.optional(ReturnConsumedCapacitySchema),
  }),
  v.metadata({ ref: 'BatchExecuteStatementInput' }),
)

export type BatchExecuteStatementInput = v.InferOutput<typeof BatchExecuteStatementInputSchema>

export const RequestLimitExceededSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'RequestLimitExceeded' }),
)

export type RequestLimitExceeded = v.InferOutput<typeof RequestLimitExceededSchema>

export const InternalServerErrorSchema = v.pipe(v.any(), v.metadata({ ref: 'InternalServerError' }))

export type InternalServerError = v.InferOutput<typeof InternalServerErrorSchema>

export const ItemListSchema = v.pipe(v.array(AttributeMapSchema), v.metadata({ ref: 'ItemList' }))

export type ItemList = v.InferOutput<typeof ItemListSchema>

export const BatchGetResponseMapSchema = v.pipe(
  v.record(v.string(), ItemListSchema),
  v.metadata({ ref: 'BatchGetResponseMap' }),
)

export type BatchGetResponseMap = v.InferOutput<typeof BatchGetResponseMapSchema>

export const KeySchema = v.pipe(
  v.record(v.string(), AttributeValueSchema),
  v.metadata({ ref: 'Key' }),
)

export type Key = v.InferOutput<typeof KeySchema>

export const KeyListSchema = v.pipe(
  v.pipe(v.array(KeySchema), v.minLength(1), v.maxLength(100)),
  v.metadata({ ref: 'KeyList' }),
)

export type KeyList = v.InferOutput<typeof KeyListSchema>

export const AttributeNameSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(65535)),
  v.metadata({ ref: 'AttributeName' }),
)

export type AttributeName = v.InferOutput<typeof AttributeNameSchema>

export const AttributeNameListSchema = v.pipe(
  v.pipe(v.array(AttributeNameSchema), v.minLength(1)),
  v.metadata({ ref: 'AttributeNameList' }),
)

export type AttributeNameList = v.InferOutput<typeof AttributeNameListSchema>

export const ProjectionExpressionSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'ProjectionExpression' }),
)

export type ProjectionExpression = v.InferOutput<typeof ProjectionExpressionSchema>

export const ExpressionAttributeNameMapSchema = v.pipe(
  v.record(v.string(), AttributeNameSchema),
  v.metadata({ ref: 'ExpressionAttributeNameMap' }),
)

export type ExpressionAttributeNameMap = v.InferOutput<typeof ExpressionAttributeNameMapSchema>

export const KeysAndAttributesSchema = v.pipe(
  v.pipe(
    v.object({
      Keys: v.intersect([
        KeyListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The primary key attribute values that define the items and the attributes associated with the items.',
          ),
        ),
      ]),
      AttributesToGet: v.optional(
        v.intersect([
          AttributeNameListSchema,
          v.pipe(
            v.any(),
            v.description(
              'This is a legacy parameter. Use <code>ProjectionExpression</code> instead. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/LegacyConditionalParameters.html">Legacy Conditional Parameters</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
            ),
          ),
        ]),
      ),
      ConsistentRead: v.optional(
        v.intersect([
          ConsistentReadSchema,
          v.pipe(
            v.any(),
            v.description(
              'The consistency of a read operation. If set to <code>true</code>, then a strongly consistent read is used; otherwise, an eventually consistent read is used.',
            ),
          ),
        ]),
      ),
      ProjectionExpression: v.optional(
        v.intersect([
          ProjectionExpressionSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A string that identifies one or more attributes to retrieve from the table. These attributes can include scalars, sets, or elements of a JSON document. The attributes in the <code>ProjectionExpression</code> must be separated by commas.</p> <p>If no attribute names are specified, then all attributes will be returned. If any of the requested attributes are not found, they will not appear in the result.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.AccessingItemAttributes.html">Accessing Item Attributes</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
            ),
          ),
        ]),
      ),
      ExpressionAttributeNames: v.optional(
        v.intersect([
          ExpressionAttributeNameMapSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>One or more substitution tokens for attribute names in an expression. The following are some use cases for using <code>ExpressionAttributeNames</code>:</p> <ul> <li> <p>To access an attribute whose name conflicts with a DynamoDB reserved word.</p> </li> <li> <p>To create a placeholder for repeating occurrences of an attribute name in an expression.</p> </li> <li> <p>To prevent special characters in an attribute name from being misinterpreted in an expression.</p> </li> </ul> <p>Use the <b>#</b> character in an expression to dereference an attribute name. For example, consider the following attribute name:</p> <ul> <li> <p> <code>Percentile</code> </p> </li> </ul> <p>The name of this attribute conflicts with a reserved word, so it cannot be used directly in an expression. (For the complete list of reserved words, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/ReservedWords.html">Reserved Words</a> in the <i>Amazon DynamoDB Developer Guide</i>). To work around this, you could specify the following for <code>ExpressionAttributeNames</code>:</p> <ul> <li> <p> <code>{"#P":"Percentile"}</code> </p> </li> </ul> <p>You could then use this substitution in an expression, as in this example:</p> <ul> <li> <p> <code>#P = :val</code> </p> </li> </ul> <note> <p>Tokens that begin with the <b>:</b> character are <i>expression attribute values</i>, which are placeholders for the actual value at runtime.</p> </note> <p>For more information on expression attribute names, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.AccessingItemAttributes.html">Accessing Item Attributes</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      '<p>Represents a set of primary keys and, for each key, the attributes to retrieve from the table.</p> <p>For each primary key, you must provide <i>all</i> of the key attributes. For example, with a simple primary key, you only need to provide the partition key. For a composite primary key, you must provide <i>both</i> the partition key and the sort key.</p>',
    ),
  ),
  v.metadata({ ref: 'KeysAndAttributes' }),
)

export type KeysAndAttributes = v.InferOutput<typeof KeysAndAttributesSchema>

export const BatchGetRequestMapSchema = v.pipe(
  v.record(v.string(), KeysAndAttributesSchema),
  v.metadata({ ref: 'BatchGetRequestMap' }),
)

export type BatchGetRequestMap = v.InferOutput<typeof BatchGetRequestMapSchema>

export const BatchGetItemOutputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Responses: v.intersect([
          BatchGetResponseMapSchema,
          v.pipe(
            v.any(),
            v.description(
              'A map of table name to a list of items. Each object in <code>Responses</code> consists of a table name, along with a map of attribute data consisting of the data type and attribute value.',
            ),
          ),
        ]),
        UnprocessedKeys: v.intersect([
          BatchGetRequestMapSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A map of tables and their respective keys that were not processed with the current response. The <code>UnprocessedKeys</code> value is in the same form as <code>RequestItems</code>, so the value can be provided directly to a subsequent <code>BatchGetItem</code> operation. For more information, see <code>RequestItems</code> in the Request Parameters section.</p> <p>Each element consists of:</p> <ul> <li> <p> <code>Keys</code> - An array of primary key attribute values that define specific items in the table.</p> </li> <li> <p> <code>ProjectionExpression</code> - One or more attributes to be retrieved from the table or index. By default, all attributes are returned. If a requested attribute is not found, it does not appear in the result.</p> </li> <li> <p> <code>ConsistentRead</code> - The consistency of a read operation. If set to <code>true</code>, then a strongly consistent read is used; otherwise, an eventually consistent read is used.</p> </li> </ul> <p>If there are no unprocessed keys remaining, the response contains an empty <code>UnprocessedKeys</code> map.</p>',
            ),
          ),
        ]),
        ConsumedCapacity: v.intersect([
          ConsumedCapacityMultipleSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The read capacity units consumed by the entire <code>BatchGetItem</code> operation.</p> <p>Each element consists of:</p> <ul> <li> <p> <code>TableName</code> - The table that consumed the provisioned throughput.</p> </li> <li> <p> <code>CapacityUnits</code> - The total number of capacity units consumed.</p> </li> </ul>',
            ),
          ),
        ]),
      }),
    ),
    v.description('Represents the output of a <code>BatchGetItem</code> operation.'),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'BatchGetItemOutput' }),
)

export type BatchGetItemOutput = v.InferOutput<typeof BatchGetItemOutputSchema>

export const BatchGetItemInputSchema = v.pipe(
  v.pipe(
    v.object({
      RequestItems: v.intersect([
        BatchGetRequestMapSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A map of one or more table names and, for each table, a map that describes one or more items to retrieve from that table. Each table name can be used only once per <code>BatchGetItem</code> request.</p> <p>Each element in the map of items to retrieve consists of the following:</p> <ul> <li> <p> <code>ConsistentRead</code> - If <code>true</code>, a strongly consistent read is used; if <code>false</code> (the default), an eventually consistent read is used.</p> </li> <li> <p> <code>ExpressionAttributeNames</code> - One or more substitution tokens for attribute names in the <code>ProjectionExpression</code> parameter. The following are some use cases for using <code>ExpressionAttributeNames</code>:</p> <ul> <li> <p>To access an attribute whose name conflicts with a DynamoDB reserved word.</p> </li> <li> <p>To create a placeholder for repeating occurrences of an attribute name in an expression.</p> </li> <li> <p>To prevent special characters in an attribute name from being misinterpreted in an expression.</p> </li> </ul> <p>Use the <b>#</b> character in an expression to dereference an attribute name. For example, consider the following attribute name:</p> <ul> <li> <p> <code>Percentile</code> </p> </li> </ul> <p>The name of this attribute conflicts with a reserved word, so it cannot be used directly in an expression. (For the complete list of reserved words, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/ReservedWords.html">Reserved Words</a> in the <i>Amazon DynamoDB Developer Guide</i>). To work around this, you could specify the following for <code>ExpressionAttributeNames</code>:</p> <ul> <li> <p> <code>{"#P":"Percentile"}</code> </p> </li> </ul> <p>You could then use this substitution in an expression, as in this example:</p> <ul> <li> <p> <code>#P = :val</code> </p> </li> </ul> <note> <p>Tokens that begin with the <b>:</b> character are <i>expression attribute values</i>, which are placeholders for the actual value at runtime.</p> </note> <p>For more information about expression attribute names, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.AccessingItemAttributes.html">Accessing Item Attributes</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p> </li> <li> <p> <code>Keys</code> - An array of primary key attribute values that define specific items in the table. For each primary key, you must provide <i>all</i> of the key attributes. For example, with a simple primary key, you only need to provide the partition key value. For a composite key, you must provide <i>both</i> the partition key value and the sort key value.</p> </li> <li> <p> <code>ProjectionExpression</code> - A string that identifies one or more attributes to retrieve from the table. These attributes can include scalars, sets, or elements of a JSON document. The attributes in the expression must be separated by commas.</p> <p>If no attribute names are specified, then all attributes are returned. If any of the requested attributes are not found, they do not appear in the result.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.AccessingItemAttributes.html">Accessing Item Attributes</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p> </li> <li> <p> <code>AttributesToGet</code> - This is a legacy parameter. Use <code>ProjectionExpression</code> instead. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/LegacyConditionalParameters.AttributesToGet.html">AttributesToGet</a> in the <i>Amazon DynamoDB Developer Guide</i>. </p> </li> </ul>',
          ),
        ),
      ]),
      ReturnConsumedCapacity: v.optional(ReturnConsumedCapacitySchema),
    }),
    v.description('Represents the input of a <code>BatchGetItem</code> operation.'),
  ),
  v.metadata({ ref: 'BatchGetItemInput' }),
)

export type BatchGetItemInput = v.InferOutput<typeof BatchGetItemInputSchema>

export const ProvisionedThroughputExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ProvisionedThroughputExceededException' }),
)

export type ProvisionedThroughputExceededException = v.InferOutput<
  typeof ProvisionedThroughputExceededExceptionSchema
>

export const ResourceNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceNotFoundException' }),
)

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const PutItemInputAttributeMapSchema = v.pipe(
  v.record(v.string(), AttributeValueSchema),
  v.metadata({ ref: 'PutItemInputAttributeMap' }),
)

export type PutItemInputAttributeMap = v.InferOutput<typeof PutItemInputAttributeMapSchema>

export const PutRequestSchema = v.pipe(
  v.pipe(
    v.object({
      Item: v.intersect([
        PutItemInputAttributeMapSchema,
        v.pipe(
          v.any(),
          v.description(
            "A map of attribute name to attribute values, representing the primary key of an item to be processed by <code>PutItem</code>. All of the table's primary key attributes must be specified, and their data types must match those of the table's key schema. If any attributes are present in the item that are part of an index key schema for the table, their types must match the index key schema.",
          ),
        ),
      ]),
    }),
    v.description('Represents a request to perform a <code>PutItem</code> operation on an item.'),
  ),
  v.metadata({ ref: 'PutRequest' }),
)

export type PutRequest = v.InferOutput<typeof PutRequestSchema>

export const DeleteRequestSchema = v.pipe(
  v.pipe(
    v.object({
      Key: v.intersect([
        KeySchema,
        v.pipe(
          v.any(),
          v.description(
            "A map of attribute name to attribute values, representing the primary key of the item to delete. All of the table's primary key attributes must be specified, and their data types must match those of the table's key schema.",
          ),
        ),
      ]),
    }),
    v.description(
      'Represents a request to perform a <code>DeleteItem</code> operation on an item.',
    ),
  ),
  v.metadata({ ref: 'DeleteRequest' }),
)

export type DeleteRequest = v.InferOutput<typeof DeleteRequestSchema>

export const WriteRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        PutRequest: v.intersect([
          PutRequestSchema,
          v.pipe(v.any(), v.description('A request to perform a <code>PutItem</code> operation.')),
        ]),
        DeleteRequest: v.intersect([
          DeleteRequestSchema,
          v.pipe(
            v.any(),
            v.description('A request to perform a <code>DeleteItem</code> operation.'),
          ),
        ]),
      }),
    ),
    v.description(
      'Represents an operation to perform - either <code>DeleteItem</code> or <code>PutItem</code>. You can only request one of these operations, not both, in a single <code>WriteRequest</code>. If you do need to perform both of these operations, you need to provide two separate <code>WriteRequest</code> objects.',
    ),
  ),
  v.metadata({ ref: 'WriteRequest' }),
)

export type WriteRequest = v.InferOutput<typeof WriteRequestSchema>

export const WriteRequestsSchema = v.pipe(
  v.pipe(v.array(WriteRequestSchema), v.minLength(1), v.maxLength(25)),
  v.metadata({ ref: 'WriteRequests' }),
)

export type WriteRequests = v.InferOutput<typeof WriteRequestsSchema>

export const BatchWriteItemRequestMapSchema = v.pipe(
  v.record(v.string(), WriteRequestsSchema),
  v.metadata({ ref: 'BatchWriteItemRequestMap' }),
)

export type BatchWriteItemRequestMap = v.InferOutput<typeof BatchWriteItemRequestMapSchema>

export const ItemCollectionKeyAttributeMapSchema = v.pipe(
  v.record(v.string(), AttributeValueSchema),
  v.metadata({ ref: 'ItemCollectionKeyAttributeMap' }),
)

export type ItemCollectionKeyAttributeMap = v.InferOutput<
  typeof ItemCollectionKeyAttributeMapSchema
>

export const ItemCollectionSizeEstimateBoundSchema = v.pipe(
  v.number(),
  v.metadata({ ref: 'ItemCollectionSizeEstimateBound' }),
)

export type ItemCollectionSizeEstimateBound = v.InferOutput<
  typeof ItemCollectionSizeEstimateBoundSchema
>

export const ItemCollectionSizeEstimateRangeSchema = v.pipe(
  v.array(ItemCollectionSizeEstimateBoundSchema),
  v.metadata({ ref: 'ItemCollectionSizeEstimateRange' }),
)

export type ItemCollectionSizeEstimateRange = v.InferOutput<
  typeof ItemCollectionSizeEstimateRangeSchema
>

export const ItemCollectionMetricsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ItemCollectionKey: v.intersect([
          ItemCollectionKeyAttributeMapSchema,
          v.pipe(
            v.any(),
            v.description(
              'The partition key value of the item collection. This value is the same as the partition key value of the item.',
            ),
          ),
        ]),
        SizeEstimateRangeGB: v.intersect([
          ItemCollectionSizeEstimateRangeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>An estimate of item collection size, in gigabytes. This value is a two-element array containing a lower bound and an upper bound for the estimate. The estimate includes the size of all the items in the table, plus the size of all attributes projected into all of the local secondary indexes on that table. Use this estimate to measure whether a local secondary index is approaching its size limit.</p> <p>The estimate is subject to change over time; therefore, do not rely on the precision or accuracy of the estimate.</p>',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Information about item collections, if any, that were affected by the operation. <code>ItemCollectionMetrics</code> is only returned if the request asked for it. If the table does not have any local secondary indexes, this information is not returned in the response.',
    ),
  ),
  v.metadata({ ref: 'ItemCollectionMetrics' }),
)

export type ItemCollectionMetrics = v.InferOutput<typeof ItemCollectionMetricsSchema>

export const ItemCollectionMetricsMultipleSchema = v.pipe(
  v.array(ItemCollectionMetricsSchema),
  v.metadata({ ref: 'ItemCollectionMetricsMultiple' }),
)

export type ItemCollectionMetricsMultiple = v.InferOutput<
  typeof ItemCollectionMetricsMultipleSchema
>

export const ItemCollectionMetricsPerTableSchema = v.pipe(
  v.record(v.string(), ItemCollectionMetricsMultipleSchema),
  v.metadata({ ref: 'ItemCollectionMetricsPerTable' }),
)

export type ItemCollectionMetricsPerTable = v.InferOutput<
  typeof ItemCollectionMetricsPerTableSchema
>

export const BatchWriteItemOutputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        UnprocessedItems: v.intersect([
          BatchWriteItemRequestMapSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>A map of tables and requests against those tables that were not processed. The <code>UnprocessedItems</code> value is in the same form as <code>RequestItems</code>, so you can provide this value directly to a subsequent <code>BatchWriteItem</code> operation. For more information, see <code>RequestItems</code> in the Request Parameters section.</p> <p>Each <code>UnprocessedItems</code> entry consists of a table name and, for that table, a list of operations to perform (<code>DeleteRequest</code> or <code>PutRequest</code>).</p> <ul> <li> <p> <code>DeleteRequest</code> - Perform a <code>DeleteItem</code> operation on the specified item. The item to be deleted is identified by a <code>Key</code> subelement:</p> <ul> <li> <p> <code>Key</code> - A map of primary key attribute values that uniquely identify the item. Each entry in this map consists of an attribute name and an attribute value.</p> </li> </ul> </li> <li> <p> <code>PutRequest</code> - Perform a <code>PutItem</code> operation on the specified item. The item to be put is identified by an <code>Item</code> subelement:</p> <ul> <li> <p> <code>Item</code> - A map of attributes and their values. Each entry in this map consists of an attribute name and an attribute value. Attribute values must not be null; string and binary type attributes must have lengths greater than zero; and set type attributes must not be empty. Requests that contain empty values will be rejected with a <code>ValidationException</code> exception.</p> <p>If you specify any attributes that are part of an index key, then the data types for those attributes must match those of the schema in the table's attribute definition.</p> </li> </ul> </li> </ul> <p>If there are no unprocessed items remaining, the response contains an empty <code>UnprocessedItems</code> map.</p>",
            ),
          ),
        ]),
        ItemCollectionMetrics: v.intersect([
          ItemCollectionMetricsPerTableSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A list of tables that were processed by <code>BatchWriteItem</code> and, for each table, information about any item collections that were affected by individual <code>DeleteItem</code> or <code>PutItem</code> operations.</p> <p>Each entry consists of the following subelements:</p> <ul> <li> <p> <code>ItemCollectionKey</code> - The partition key value of the item collection. This is the same as the partition key value of the item.</p> </li> <li> <p> <code>SizeEstimateRangeGB</code> - An estimate of item collection size, expressed in GB. This is a two-element array containing a lower bound and an upper bound for the estimate. The estimate includes the size of all the items in the table, plus the size of all attributes projected into all of the local secondary indexes on the table. Use this estimate to measure whether a local secondary index is approaching its size limit.</p> <p>The estimate is subject to change over time; therefore, do not rely on the precision or accuracy of the estimate.</p> </li> </ul>',
            ),
          ),
        ]),
        ConsumedCapacity: v.intersect([
          ConsumedCapacityMultipleSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The capacity units consumed by the entire <code>BatchWriteItem</code> operation.</p> <p>Each element consists of:</p> <ul> <li> <p> <code>TableName</code> - The table that consumed the provisioned throughput.</p> </li> <li> <p> <code>CapacityUnits</code> - The total number of capacity units consumed.</p> </li> </ul>',
            ),
          ),
        ]),
      }),
    ),
    v.description('Represents the output of a <code>BatchWriteItem</code> operation.'),
    v.metadata({ examples: [{}] }),
  ),
  v.metadata({ ref: 'BatchWriteItemOutput' }),
)

export type BatchWriteItemOutput = v.InferOutput<typeof BatchWriteItemOutputSchema>

export const ReturnItemCollectionMetricsSchema = v.pipe(
  v.picklist(['SIZE', 'NONE']),
  v.metadata({ ref: 'ReturnItemCollectionMetrics' }),
)

export type ReturnItemCollectionMetrics = v.InferOutput<typeof ReturnItemCollectionMetricsSchema>

export const BatchWriteItemInputSchema = v.pipe(
  v.pipe(
    v.object({
      RequestItems: v.intersect([
        BatchWriteItemRequestMapSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>A map of one or more table names and, for each table, a list of operations to be performed (<code>DeleteRequest</code> or <code>PutRequest</code>). Each element in the map consists of the following:</p> <ul> <li> <p> <code>DeleteRequest</code> - Perform a <code>DeleteItem</code> operation on the specified item. The item to be deleted is identified by a <code>Key</code> subelement:</p> <ul> <li> <p> <code>Key</code> - A map of primary key attribute values that uniquely identify the item. Each entry in this map consists of an attribute name and an attribute value. For each primary key, you must provide <i>all</i> of the key attributes. For example, with a simple primary key, you only need to provide a value for the partition key. For a composite primary key, you must provide values for <i>both</i> the partition key and the sort key.</p> </li> </ul> </li> <li> <p> <code>PutRequest</code> - Perform a <code>PutItem</code> operation on the specified item. The item to be put is identified by an <code>Item</code> subelement:</p> <ul> <li> <p> <code>Item</code> - A map of attributes and their values. Each entry in this map consists of an attribute name and an attribute value. Attribute values must not be null; string and binary type attributes must have lengths greater than zero; and set type attributes must not be empty. Requests that contain empty values are rejected with a <code>ValidationException</code> exception.</p> <p>If you specify any attributes that are part of an index key, then the data types for those attributes must match those of the schema in the table's attribute definition.</p> </li> </ul> </li> </ul>",
          ),
        ),
      ]),
      ReturnConsumedCapacity: v.optional(ReturnConsumedCapacitySchema),
      ReturnItemCollectionMetrics: v.optional(
        v.intersect([
          ReturnItemCollectionMetricsSchema,
          v.pipe(
            v.any(),
            v.description(
              'Determines whether item collection metrics are returned. If set to <code>SIZE</code>, the response includes statistics about item collections, if any, that were modified during the operation are returned in the response. If set to <code>NONE</code> (the default), no statistics are returned.',
            ),
          ),
        ]),
      ),
    }),
    v.description('Represents the input of a <code>BatchWriteItem</code> operation.'),
  ),
  v.metadata({ ref: 'BatchWriteItemInput' }),
)

export type BatchWriteItemInput = v.InferOutput<typeof BatchWriteItemInputSchema>

export const ItemCollectionSizeLimitExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ItemCollectionSizeLimitExceededException' }),
)

export type ItemCollectionSizeLimitExceededException = v.InferOutput<
  typeof ItemCollectionSizeLimitExceededExceptionSchema
>

export const BackupArnSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(37), v.maxCodePoints(1024)),
  v.metadata({ ref: 'BackupArn' }),
)

export type BackupArn = v.InferOutput<typeof BackupArnSchema>

export const BackupNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[a-zA-Z0-9_.-]+/), v.minCodePoints(3), v.maxCodePoints(255)),
  v.metadata({ ref: 'BackupName' }),
)

export type BackupName = v.InferOutput<typeof BackupNameSchema>

export const BackupSizeBytesSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0)),
  v.metadata({ ref: 'BackupSizeBytes' }),
)

export type BackupSizeBytes = v.InferOutput<typeof BackupSizeBytesSchema>

export const BackupStatusSchema = v.pipe(
  v.picklist(['CREATING', 'DELETED', 'AVAILABLE']),
  v.metadata({ ref: 'BackupStatus' }),
)

export type BackupStatus = v.InferOutput<typeof BackupStatusSchema>

export const BackupTypeSchema = v.pipe(
  v.picklist(['USER', 'SYSTEM', 'AWS_BACKUP']),
  v.metadata({ ref: 'BackupType' }),
)

export type BackupType = v.InferOutput<typeof BackupTypeSchema>

export const BackupCreationDateTimeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'BackupCreationDateTime' }),
)

export type BackupCreationDateTime = v.InferOutput<typeof BackupCreationDateTimeSchema>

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

export const BackupDetailsSchema = v.pipe(
  v.pipe(
    v.object({
      BackupArn: v.intersect([
        BackupArnSchema,
        v.pipe(v.any(), v.description('ARN associated with the backup.')),
      ]),
      BackupName: v.intersect([
        BackupNameSchema,
        v.pipe(v.any(), v.description('Name of the requested backup.')),
      ]),
      BackupSizeBytes: v.optional(
        v.intersect([
          BackupSizeBytesSchema,
          v.pipe(
            v.any(),
            v.description(
              'Size of the backup in bytes. DynamoDB updates this value approximately every six hours. Recent changes might not be reflected in this value.',
            ),
          ),
        ]),
      ),
      BackupStatus: v.intersect([
        BackupStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'Backup can be in one of the following states: CREATING, ACTIVE, DELETED. ',
          ),
        ),
      ]),
      BackupType: v.intersect([
        BackupTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>BackupType:</p> <ul> <li> <p> <code>USER</code> - You create and manage these using the on-demand backup feature.</p> </li> <li> <p> <code>SYSTEM</code> - If you delete a table with point-in-time recovery enabled, a <code>SYSTEM</code> backup is automatically created and is retained for 35 days (at no additional cost). System backups allow you to restore the deleted table to the state it was in just before the point of deletion. </p> </li> <li> <p> <code>AWS_BACKUP</code> - On-demand backup created by you from Backup service.</p> </li> </ul>',
          ),
        ),
      ]),
      BackupCreationDateTime: v.intersect([
        BackupCreationDateTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Time at which the backup was created. This is the request time of the backup. ',
          ),
        ),
      ]),
      BackupExpiryDateTime: v.optional(
        v.intersect([
          DateSchema,
          v.pipe(
            v.any(),
            v.description(
              'Time at which the automatic on-demand backup created by DynamoDB will expire. This <code>SYSTEM</code> on-demand backup expires automatically 35 days after its creation.',
            ),
          ),
        ]),
      ),
    }),
    v.description('Contains the details of the backup created for the table.'),
  ),
  v.metadata({ ref: 'BackupDetails' }),
)

export type BackupDetails = v.InferOutput<typeof BackupDetailsSchema>

export const CreateBackupOutputSchema = v.pipe(
  v.partial(
    v.object({
      BackupDetails: v.intersect([
        BackupDetailsSchema,
        v.pipe(v.any(), v.description('Contains the details of the backup created for the table.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateBackupOutput' }),
)

export type CreateBackupOutput = v.InferOutput<typeof CreateBackupOutputSchema>

export const CreateBackupInputSchema = v.pipe(
  v.object({
    TableName: v.intersect([
      TableNameSchema,
      v.pipe(v.any(), v.description('The name of the table.')),
    ]),
    BackupName: v.intersect([
      BackupNameSchema,
      v.pipe(v.any(), v.description('Specified name for the backup.')),
    ]),
  }),
  v.metadata({ ref: 'CreateBackupInput' }),
)

export type CreateBackupInput = v.InferOutput<typeof CreateBackupInputSchema>

export const TableNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'TableNotFoundException' }),
)

export type TableNotFoundException = v.InferOutput<typeof TableNotFoundExceptionSchema>

export const TableInUseExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'TableInUseException' }))

export type TableInUseException = v.InferOutput<typeof TableInUseExceptionSchema>

export const ContinuousBackupsUnavailableExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ContinuousBackupsUnavailableException' }),
)

export type ContinuousBackupsUnavailableException = v.InferOutput<
  typeof ContinuousBackupsUnavailableExceptionSchema
>

export const BackupInUseExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'BackupInUseException' }),
)

export type BackupInUseException = v.InferOutput<typeof BackupInUseExceptionSchema>

export const LimitExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'LimitExceededException' }),
)

export type LimitExceededException = v.InferOutput<typeof LimitExceededExceptionSchema>

export const RegionNameSchema = v.pipe(v.string(), v.metadata({ ref: 'RegionName' }))

export type RegionName = v.InferOutput<typeof RegionNameSchema>

export const ReplicaStatusSchema = v.pipe(
  v.picklist([
    'CREATING',
    'CREATION_FAILED',
    'UPDATING',
    'DELETING',
    'ACTIVE',
    'REGION_DISABLED',
    'INACCESSIBLE_ENCRYPTION_CREDENTIALS',
  ]),
  v.metadata({ ref: 'ReplicaStatus' }),
)

export type ReplicaStatus = v.InferOutput<typeof ReplicaStatusSchema>

export const ReplicaStatusDescriptionSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'ReplicaStatusDescription' }),
)

export type ReplicaStatusDescription = v.InferOutput<typeof ReplicaStatusDescriptionSchema>

export const ReplicaStatusPercentProgressSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'ReplicaStatusPercentProgress' }),
)

export type ReplicaStatusPercentProgress = v.InferOutput<typeof ReplicaStatusPercentProgressSchema>

export const KMSMasterKeyIdSchema = v.pipe(v.string(), v.metadata({ ref: 'KMSMasterKeyId' }))

export type KMSMasterKeyId = v.InferOutput<typeof KMSMasterKeyIdSchema>

export const PositiveLongObjectSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1)),
  v.metadata({ ref: 'PositiveLongObject' }),
)

export type PositiveLongObject = v.InferOutput<typeof PositiveLongObjectSchema>

export const ProvisionedThroughputOverrideSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ReadCapacityUnits: v.intersect([
          PositiveLongObjectSchema,
          v.pipe(
            v.any(),
            v.description(
              "Replica-specific read capacity units. If not specified, uses the source table's read capacity settings.",
            ),
          ),
        ]),
      }),
    ),
    v.description(
      "Replica-specific provisioned throughput settings. If not specified, uses the source table's provisioned throughput settings.",
    ),
  ),
  v.metadata({ ref: 'ProvisionedThroughputOverride' }),
)

export type ProvisionedThroughputOverride = v.InferOutput<
  typeof ProvisionedThroughputOverrideSchema
>

export const IndexNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[a-zA-Z0-9_.-]+/), v.minCodePoints(3), v.maxCodePoints(255)),
  v.metadata({ ref: 'IndexName' }),
)

export type IndexName = v.InferOutput<typeof IndexNameSchema>

export const ReplicaGlobalSecondaryIndexDescriptionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        IndexName: v.intersect([
          IndexNameSchema,
          v.pipe(v.any(), v.description('The name of the global secondary index.')),
        ]),
        ProvisionedThroughputOverride: v.intersect([
          ProvisionedThroughputOverrideSchema,
          v.pipe(
            v.any(),
            v.description("If not described, uses the source table GSI's read capacity settings."),
          ),
        ]),
      }),
    ),
    v.description('Represents the properties of a replica global secondary index.'),
  ),
  v.metadata({ ref: 'ReplicaGlobalSecondaryIndexDescription' }),
)

export type ReplicaGlobalSecondaryIndexDescription = v.InferOutput<
  typeof ReplicaGlobalSecondaryIndexDescriptionSchema
>

export const ReplicaGlobalSecondaryIndexDescriptionListSchema = v.pipe(
  v.array(ReplicaGlobalSecondaryIndexDescriptionSchema),
  v.metadata({ ref: 'ReplicaGlobalSecondaryIndexDescriptionList' }),
)

export type ReplicaGlobalSecondaryIndexDescriptionList = v.InferOutput<
  typeof ReplicaGlobalSecondaryIndexDescriptionListSchema
>

export const TableClassSchema = v.pipe(
  v.picklist(['STANDARD', 'STANDARD_INFREQUENT_ACCESS']),
  v.metadata({ ref: 'TableClass' }),
)

export type TableClass = v.InferOutput<typeof TableClassSchema>

export const TableClassSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        TableClass: v.intersect([
          TableClassSchema,
          v.pipe(
            v.any(),
            v.description(
              'The table class of the specified table. Valid values are <code>STANDARD</code> and <code>STANDARD_INFREQUENT_ACCESS</code>.',
            ),
          ),
        ]),
        LastUpdateDateTime: v.intersect([
          DateSchema,
          v.pipe(
            v.any(),
            v.description('The date and time at which the table class was last updated.'),
          ),
        ]),
      }),
    ),
    v.description('Contains details of the table class.'),
  ),
  v.metadata({ ref: 'TableClassSummary' }),
)

export type TableClassSummary = v.InferOutput<typeof TableClassSummarySchema>

export const ReplicaDescriptionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        RegionName: v.intersect([
          RegionNameSchema,
          v.pipe(v.any(), v.description('The name of the Region.')),
        ]),
        ReplicaStatus: v.intersect([
          ReplicaStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The current state of the replica:</p> <ul> <li> <p> <code>CREATING</code> - The replica is being created.</p> </li> <li> <p> <code>UPDATING</code> - The replica is being updated.</p> </li> <li> <p> <code>DELETING</code> - The replica is being deleted.</p> </li> <li> <p> <code>ACTIVE</code> - The replica is ready for use.</p> </li> <li> <p> <code>REGION_DISABLED</code> - The replica is inaccessible because the Amazon Web Services Region has been disabled.</p> <note> <p>If the Amazon Web Services Region remains inaccessible for more than 20 hours, DynamoDB will remove this replica from the replication group. The replica will not be deleted and replication will stop from and to this region.</p> </note> </li> <li> <p> <code>INACCESSIBLE_ENCRYPTION_CREDENTIALS </code> - The KMS key used to encrypt the table is inaccessible.</p> <note> <p>If the KMS key remains inaccessible for more than 20 hours, DynamoDB will remove this replica from the replication group. The replica will not be deleted and replication will stop from and to this region.</p> </note> </li> </ul>',
            ),
          ),
        ]),
        ReplicaStatusDescription: v.intersect([
          ReplicaStatusDescriptionSchema,
          v.pipe(v.any(), v.description('Detailed information about the replica status.')),
        ]),
        ReplicaStatusPercentProgress: v.intersect([
          ReplicaStatusPercentProgressSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies the progress of a Create, Update, or Delete action on the replica as a percentage.',
            ),
          ),
        ]),
        KMSMasterKeyId: v.intersect([
          KMSMasterKeyIdSchema,
          v.pipe(
            v.any(),
            v.description('The KMS key of the replica that will be used for KMS encryption.'),
          ),
        ]),
        ProvisionedThroughputOverride: v.intersect([
          ProvisionedThroughputOverrideSchema,
          v.pipe(
            v.any(),
            v.description(
              "Replica-specific provisioned throughput. If not described, uses the source table's provisioned throughput settings.",
            ),
          ),
        ]),
        GlobalSecondaryIndexes: v.intersect([
          ReplicaGlobalSecondaryIndexDescriptionListSchema,
          v.pipe(v.any(), v.description('Replica-specific global secondary index settings.')),
        ]),
        ReplicaInaccessibleDateTime: v.intersect([
          DateSchema,
          v.pipe(
            v.any(),
            v.description(
              'The time at which the replica was first detected as inaccessible. To determine cause of inaccessibility check the <code>ReplicaStatus</code> property.',
            ),
          ),
        ]),
        ReplicaTableClassSummary: TableClassSummarySchema,
      }),
    ),
    v.description('Contains the details of the replica.'),
  ),
  v.metadata({ ref: 'ReplicaDescription' }),
)

export type ReplicaDescription = v.InferOutput<typeof ReplicaDescriptionSchema>

export const ReplicaDescriptionListSchema = v.pipe(
  v.array(ReplicaDescriptionSchema),
  v.metadata({ ref: 'ReplicaDescriptionList' }),
)

export type ReplicaDescriptionList = v.InferOutput<typeof ReplicaDescriptionListSchema>

export const GlobalTableArnStringSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'GlobalTableArnString' }),
)

export type GlobalTableArnString = v.InferOutput<typeof GlobalTableArnStringSchema>

export const GlobalTableStatusSchema = v.pipe(
  v.picklist(['CREATING', 'ACTIVE', 'DELETING', 'UPDATING']),
  v.metadata({ ref: 'GlobalTableStatus' }),
)

export type GlobalTableStatus = v.InferOutput<typeof GlobalTableStatusSchema>

export const GlobalTableDescriptionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ReplicationGroup: v.intersect([
          ReplicaDescriptionListSchema,
          v.pipe(v.any(), v.description('The Regions where the global table has replicas.')),
        ]),
        GlobalTableArn: v.intersect([
          GlobalTableArnStringSchema,
          v.pipe(v.any(), v.description('The unique identifier of the global table.')),
        ]),
        CreationDateTime: v.intersect([
          DateSchema,
          v.pipe(v.any(), v.description('The creation time of the global table.')),
        ]),
        GlobalTableStatus: v.intersect([
          GlobalTableStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The current state of the global table:</p> <ul> <li> <p> <code>CREATING</code> - The global table is being created.</p> </li> <li> <p> <code>UPDATING</code> - The global table is being updated.</p> </li> <li> <p> <code>DELETING</code> - The global table is being deleted.</p> </li> <li> <p> <code>ACTIVE</code> - The global table is ready for use.</p> </li> </ul>',
            ),
          ),
        ]),
        GlobalTableName: v.intersect([
          TableNameSchema,
          v.pipe(v.any(), v.description('The global table name.')),
        ]),
      }),
    ),
    v.description('Contains details about the global table.'),
  ),
  v.metadata({ ref: 'GlobalTableDescription' }),
)

export type GlobalTableDescription = v.InferOutput<typeof GlobalTableDescriptionSchema>

export const CreateGlobalTableOutputSchema = v.pipe(
  v.partial(
    v.object({
      GlobalTableDescription: v.intersect([
        GlobalTableDescriptionSchema,
        v.pipe(v.any(), v.description('Contains the details of the global table.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateGlobalTableOutput' }),
)

export type CreateGlobalTableOutput = v.InferOutput<typeof CreateGlobalTableOutputSchema>

export const ReplicaSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        RegionName: v.intersect([
          RegionNameSchema,
          v.pipe(v.any(), v.description('The Region where the replica needs to be created.')),
        ]),
      }),
    ),
    v.description('Represents the properties of a replica.'),
  ),
  v.metadata({ ref: 'Replica' }),
)

export type Replica = v.InferOutput<typeof ReplicaSchema>

export const ReplicaListSchema = v.pipe(v.array(ReplicaSchema), v.metadata({ ref: 'ReplicaList' }))

export type ReplicaList = v.InferOutput<typeof ReplicaListSchema>

export const CreateGlobalTableInputSchema = v.pipe(
  v.object({
    GlobalTableName: v.intersect([
      TableNameSchema,
      v.pipe(v.any(), v.description('The global table name.')),
    ]),
    ReplicationGroup: v.intersect([
      ReplicaListSchema,
      v.pipe(v.any(), v.description('The Regions where the global table needs to be created.')),
    ]),
  }),
  v.metadata({ ref: 'CreateGlobalTableInput' }),
)

export type CreateGlobalTableInput = v.InferOutput<typeof CreateGlobalTableInputSchema>

export const GlobalTableAlreadyExistsExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'GlobalTableAlreadyExistsException' }),
)

export type GlobalTableAlreadyExistsException = v.InferOutput<
  typeof GlobalTableAlreadyExistsExceptionSchema
>

export const KeySchemaAttributeNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
  v.metadata({ ref: 'KeySchemaAttributeName' }),
)

export type KeySchemaAttributeName = v.InferOutput<typeof KeySchemaAttributeNameSchema>

export const ScalarAttributeTypeSchema = v.pipe(
  v.picklist(['S', 'N', 'B']),
  v.metadata({ ref: 'ScalarAttributeType' }),
)

export type ScalarAttributeType = v.InferOutput<typeof ScalarAttributeTypeSchema>

export const AttributeDefinitionSchema = v.pipe(
  v.pipe(
    v.object({
      AttributeName: v.intersect([
        KeySchemaAttributeNameSchema,
        v.pipe(v.any(), v.description('A name for the attribute.')),
      ]),
      AttributeType: v.intersect([
        ScalarAttributeTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The data type for the attribute, where:</p> <ul> <li> <p> <code>S</code> - the attribute is of type String</p> </li> <li> <p> <code>N</code> - the attribute is of type Number</p> </li> <li> <p> <code>B</code> - the attribute is of type Binary</p> </li> </ul>',
          ),
        ),
      ]),
    }),
    v.description(
      'Represents an attribute for describing the key schema for the table and indexes.',
    ),
  ),
  v.metadata({ ref: 'AttributeDefinition' }),
)

export type AttributeDefinition = v.InferOutput<typeof AttributeDefinitionSchema>

export const AttributeDefinitionsSchema = v.pipe(
  v.array(AttributeDefinitionSchema),
  v.metadata({ ref: 'AttributeDefinitions' }),
)

export type AttributeDefinitions = v.InferOutput<typeof AttributeDefinitionsSchema>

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

export const TableStatusSchema = v.pipe(
  v.picklist([
    'CREATING',
    'UPDATING',
    'DELETING',
    'ACTIVE',
    'INACCESSIBLE_ENCRYPTION_CREDENTIALS',
    'ARCHIVING',
    'ARCHIVED',
  ]),
  v.metadata({ ref: 'TableStatus' }),
)

export type TableStatus = v.InferOutput<typeof TableStatusSchema>

export const NonNegativeLongObjectSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0)),
  v.metadata({ ref: 'NonNegativeLongObject' }),
)

export type NonNegativeLongObject = v.InferOutput<typeof NonNegativeLongObjectSchema>

export const ProvisionedThroughputDescriptionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        LastIncreaseDateTime: v.intersect([
          DateSchema,
          v.pipe(
            v.any(),
            v.description(
              'The date and time of the last provisioned throughput increase for this table.',
            ),
          ),
        ]),
        LastDecreaseDateTime: v.intersect([
          DateSchema,
          v.pipe(
            v.any(),
            v.description(
              'The date and time of the last provisioned throughput decrease for this table.',
            ),
          ),
        ]),
        NumberOfDecreasesToday: v.intersect([
          PositiveLongObjectSchema,
          v.pipe(
            v.any(),
            v.description(
              'The number of provisioned throughput decreases for this table during this UTC calendar day. For current maximums on provisioned throughput decreases, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Limits.html">Service, Account, and Table Quotas</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
            ),
          ),
        ]),
        ReadCapacityUnits: v.intersect([
          NonNegativeLongObjectSchema,
          v.pipe(
            v.any(),
            v.description(
              'The maximum number of strongly consistent reads consumed per second before DynamoDB returns a <code>ThrottlingException</code>. Eventually consistent reads require less effort than strongly consistent reads, so a setting of 50 <code>ReadCapacityUnits</code> per second provides 100 eventually consistent <code>ReadCapacityUnits</code> per second.',
            ),
          ),
        ]),
        WriteCapacityUnits: v.intersect([
          NonNegativeLongObjectSchema,
          v.pipe(
            v.any(),
            v.description(
              'The maximum number of writes consumed per second before DynamoDB returns a <code>ThrottlingException</code>.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Represents the provisioned throughput settings for the table, consisting of read and write capacity units, along with data about increases and decreases.',
    ),
  ),
  v.metadata({ ref: 'ProvisionedThroughputDescription' }),
)

export type ProvisionedThroughputDescription = v.InferOutput<
  typeof ProvisionedThroughputDescriptionSchema
>

export const LongObjectSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'LongObject' }),
)

export type LongObject = v.InferOutput<typeof LongObjectSchema>

export const TableIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/)),
  v.metadata({ ref: 'TableId' }),
)

export type TableId = v.InferOutput<typeof TableIdSchema>

export const BillingModeSchema = v.pipe(
  v.picklist(['PROVISIONED', 'PAY_PER_REQUEST']),
  v.metadata({ ref: 'BillingMode' }),
)

export type BillingMode = v.InferOutput<typeof BillingModeSchema>

export const BillingModeSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        BillingMode: v.intersect([
          BillingModeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Controls how you are charged for read and write throughput and how you manage capacity. This setting can be changed later.</p> <ul> <li> <p> <code>PROVISIONED</code> - Sets the read/write capacity mode to <code>PROVISIONED</code>. We recommend using <code>PROVISIONED</code> for predictable workloads.</p> </li> <li> <p> <code>PAY_PER_REQUEST</code> - Sets the read/write capacity mode to <code>PAY_PER_REQUEST</code>. We recommend using <code>PAY_PER_REQUEST</code> for unpredictable workloads. </p> </li> </ul>',
            ),
          ),
        ]),
        LastUpdateToPayPerRequestDateTime: v.intersect([
          DateSchema,
          v.pipe(
            v.any(),
            v.description(
              'Represents the time when <code>PAY_PER_REQUEST</code> was last set as the read/write capacity mode.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>Contains the details for the read/write capacity mode. This page talks about <code>PROVISIONED</code> and <code>PAY_PER_REQUEST</code> billing modes. For more information about these modes, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.ReadWriteCapacityMode.html">Read/write capacity mode</a>.</p> <note> <p>You may need to switch to on-demand mode at least once in order to return a <code>BillingModeSummary</code> response.</p> </note>',
    ),
  ),
  v.metadata({ ref: 'BillingModeSummary' }),
)

export type BillingModeSummary = v.InferOutput<typeof BillingModeSummarySchema>

export const ProjectionTypeSchema = v.pipe(
  v.picklist(['ALL', 'KEYS_ONLY', 'INCLUDE']),
  v.metadata({ ref: 'ProjectionType' }),
)

export type ProjectionType = v.InferOutput<typeof ProjectionTypeSchema>

export const NonKeyAttributeNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
  v.metadata({ ref: 'NonKeyAttributeName' }),
)

export type NonKeyAttributeName = v.InferOutput<typeof NonKeyAttributeNameSchema>

export const NonKeyAttributeNameListSchema = v.pipe(
  v.pipe(v.array(NonKeyAttributeNameSchema), v.minLength(1), v.maxLength(20)),
  v.metadata({ ref: 'NonKeyAttributeNameList' }),
)

export type NonKeyAttributeNameList = v.InferOutput<typeof NonKeyAttributeNameListSchema>

export const ProjectionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ProjectionType: v.intersect([
          ProjectionTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The set of attributes that are projected into the index:</p> <ul> <li> <p> <code>KEYS_ONLY</code> - Only the index and primary keys are projected into the index.</p> </li> <li> <p> <code>INCLUDE</code> - In addition to the attributes described in <code>KEYS_ONLY</code>, the secondary index will include other non-key attributes that you specify.</p> </li> <li> <p> <code>ALL</code> - All of the table attributes are projected into the index.</p> </li> </ul>',
            ),
          ),
        ]),
        NonKeyAttributes: v.intersect([
          NonKeyAttributeNameListSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Represents the non-key attribute names which will be projected into the index.</p> <p>For local secondary indexes, the total count of <code>NonKeyAttributes</code> summed across all of the local secondary indexes, must not exceed 100. If you project the same attribute into two different indexes, this counts as two distinct attributes when determining the total.</p>',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Represents attributes that are copied (projected) from the table into an index. These are in addition to the primary key attributes and index key attributes, which are automatically projected.',
    ),
  ),
  v.metadata({ ref: 'Projection' }),
)

export type Projection = v.InferOutput<typeof ProjectionSchema>

export const LocalSecondaryIndexDescriptionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        IndexName: v.intersect([
          IndexNameSchema,
          v.pipe(v.any(), v.description('Represents the name of the local secondary index.')),
        ]),
        KeySchema: v.intersect([
          KeySchemaSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The complete key schema for the local secondary index, consisting of one or more pairs of attribute names and key types:</p> <ul> <li> <p> <code>HASH</code> - partition key</p> </li> <li> <p> <code>RANGE</code> - sort key</p> </li> </ul> <note> <p>The partition key of an item is also known as its <i>hash attribute</i>. The term "hash attribute" derives from DynamoDB\'s usage of an internal hash function to evenly distribute data items across partitions, based on their partition key values.</p> <p>The sort key of an item is also known as its <i>range attribute</i>. The term "range attribute" derives from the way DynamoDB stores items with the same partition key physically close together, in sorted order by the sort key value.</p> </note>',
            ),
          ),
        ]),
        Projection: v.intersect([
          ProjectionSchema,
          v.pipe(
            v.any(),
            v.description(
              'Represents attributes that are copied (projected) from the table into the global secondary index. These are in addition to the primary key attributes and index key attributes, which are automatically projected. ',
            ),
          ),
        ]),
        IndexSizeBytes: v.intersect([
          LongObjectSchema,
          v.pipe(
            v.any(),
            v.description(
              'The total size of the specified index, in bytes. DynamoDB updates this value approximately every six hours. Recent changes might not be reflected in this value.',
            ),
          ),
        ]),
        ItemCount: v.intersect([
          LongObjectSchema,
          v.pipe(
            v.any(),
            v.description(
              'The number of items in the specified index. DynamoDB updates this value approximately every six hours. Recent changes might not be reflected in this value.',
            ),
          ),
        ]),
        IndexArn: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The Amazon Resource Name (ARN) that uniquely identifies the index.'),
          ),
        ]),
      }),
    ),
    v.description('Represents the properties of a local secondary index.'),
  ),
  v.metadata({ ref: 'LocalSecondaryIndexDescription' }),
)

export type LocalSecondaryIndexDescription = v.InferOutput<
  typeof LocalSecondaryIndexDescriptionSchema
>

export const LocalSecondaryIndexDescriptionListSchema = v.pipe(
  v.array(LocalSecondaryIndexDescriptionSchema),
  v.metadata({ ref: 'LocalSecondaryIndexDescriptionList' }),
)

export type LocalSecondaryIndexDescriptionList = v.InferOutput<
  typeof LocalSecondaryIndexDescriptionListSchema
>

export const IndexStatusSchema = v.pipe(
  v.picklist(['CREATING', 'UPDATING', 'DELETING', 'ACTIVE']),
  v.metadata({ ref: 'IndexStatus' }),
)

export type IndexStatus = v.InferOutput<typeof IndexStatusSchema>

export const BackfillingSchema = v.pipe(v.boolean(), v.metadata({ ref: 'Backfilling' }))

export type Backfilling = v.InferOutput<typeof BackfillingSchema>

export const GlobalSecondaryIndexDescriptionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        IndexName: v.intersect([
          IndexNameSchema,
          v.pipe(v.any(), v.description('The name of the global secondary index.')),
        ]),
        KeySchema: v.intersect([
          KeySchemaSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The complete key schema for a global secondary index, which consists of one or more pairs of attribute names and key types:</p> <ul> <li> <p> <code>HASH</code> - partition key</p> </li> <li> <p> <code>RANGE</code> - sort key</p> </li> </ul> <note> <p>The partition key of an item is also known as its <i>hash attribute</i>. The term "hash attribute" derives from DynamoDB\'s usage of an internal hash function to evenly distribute data items across partitions, based on their partition key values.</p> <p>The sort key of an item is also known as its <i>range attribute</i>. The term "range attribute" derives from the way DynamoDB stores items with the same partition key physically close together, in sorted order by the sort key value.</p> </note>',
            ),
          ),
        ]),
        Projection: v.intersect([
          ProjectionSchema,
          v.pipe(
            v.any(),
            v.description(
              'Represents attributes that are copied (projected) from the table into the global secondary index. These are in addition to the primary key attributes and index key attributes, which are automatically projected. ',
            ),
          ),
        ]),
        IndexStatus: v.intersect([
          IndexStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The current state of the global secondary index:</p> <ul> <li> <p> <code>CREATING</code> - The index is being created.</p> </li> <li> <p> <code>UPDATING</code> - The index is being updated.</p> </li> <li> <p> <code>DELETING</code> - The index is being deleted.</p> </li> <li> <p> <code>ACTIVE</code> - The index is ready for use.</p> </li> </ul>',
            ),
          ),
        ]),
        Backfilling: v.intersect([
          BackfillingSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>Indicates whether the index is currently backfilling. <i>Backfilling</i> is the process of reading items from the table and determining whether they can be added to the index. (Not all items will qualify: For example, a partition key cannot have any duplicate values.) If an item can be added to the index, DynamoDB will do so. After all items have been processed, the backfilling operation is complete and <code>Backfilling</code> is false.</p> <p>You can delete an index that is being created during the <code>Backfilling</code> phase when <code>IndexStatus</code> is set to CREATING and <code>Backfilling</code> is true. You can't delete the index that is being created when <code>IndexStatus</code> is set to CREATING and <code>Backfilling</code> is false. </p> <note> <p>For indexes that were created during a <code>CreateTable</code> operation, the <code>Backfilling</code> attribute does not appear in the <code>DescribeTable</code> output.</p> </note>",
            ),
          ),
        ]),
        ProvisionedThroughput: v.intersect([
          ProvisionedThroughputDescriptionSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Represents the provisioned throughput settings for the specified global secondary index.</p> <p>For current minimum and maximum provisioned throughput values, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Limits.html">Service, Account, and Table Quotas</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
            ),
          ),
        ]),
        IndexSizeBytes: v.intersect([
          LongObjectSchema,
          v.pipe(
            v.any(),
            v.description(
              'The total size of the specified index, in bytes. DynamoDB updates this value approximately every six hours. Recent changes might not be reflected in this value.',
            ),
          ),
        ]),
        ItemCount: v.intersect([
          LongObjectSchema,
          v.pipe(
            v.any(),
            v.description(
              'The number of items in the specified index. DynamoDB updates this value approximately every six hours. Recent changes might not be reflected in this value.',
            ),
          ),
        ]),
        IndexArn: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The Amazon Resource Name (ARN) that uniquely identifies the index.'),
          ),
        ]),
      }),
    ),
    v.description('Represents the properties of a global secondary index.'),
  ),
  v.metadata({ ref: 'GlobalSecondaryIndexDescription' }),
)

export type GlobalSecondaryIndexDescription = v.InferOutput<
  typeof GlobalSecondaryIndexDescriptionSchema
>

export const GlobalSecondaryIndexDescriptionListSchema = v.pipe(
  v.array(GlobalSecondaryIndexDescriptionSchema),
  v.metadata({ ref: 'GlobalSecondaryIndexDescriptionList' }),
)

export type GlobalSecondaryIndexDescriptionList = v.InferOutput<
  typeof GlobalSecondaryIndexDescriptionListSchema
>

export const StreamEnabledSchema = v.pipe(v.boolean(), v.metadata({ ref: 'StreamEnabled' }))

export type StreamEnabled = v.InferOutput<typeof StreamEnabledSchema>

export const StreamViewTypeSchema = v.pipe(
  v.picklist(['NEW_IMAGE', 'OLD_IMAGE', 'NEW_AND_OLD_IMAGES', 'KEYS_ONLY']),
  v.metadata({ ref: 'StreamViewType' }),
)

export type StreamViewType = v.InferOutput<typeof StreamViewTypeSchema>

export const StreamSpecificationSchema = v.pipe(
  v.pipe(
    v.object({
      StreamEnabled: v.intersect([
        StreamEnabledSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether DynamoDB Streams is enabled (true) or disabled (false) on the table.',
          ),
        ),
      ]),
      StreamViewType: v.optional(
        v.intersect([
          StreamViewTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p> When an item in the table is modified, <code>StreamViewType</code> determines what information is written to the stream for this table. Valid values for <code>StreamViewType</code> are:</p> <ul> <li> <p> <code>KEYS_ONLY</code> - Only the key attributes of the modified item are written to the stream.</p> </li> <li> <p> <code>NEW_IMAGE</code> - The entire item, as it appears after it was modified, is written to the stream.</p> </li> <li> <p> <code>OLD_IMAGE</code> - The entire item, as it appeared before it was modified, is written to the stream.</p> </li> <li> <p> <code>NEW_AND_OLD_IMAGES</code> - Both the new and the old item images of the item are written to the stream.</p> </li> </ul>',
            ),
          ),
        ]),
      ),
    }),
    v.description('Represents the DynamoDB Streams configuration for a table in DynamoDB.'),
  ),
  v.metadata({ ref: 'StreamSpecification' }),
)

export type StreamSpecification = v.InferOutput<typeof StreamSpecificationSchema>

export const StreamArnSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(37), v.maxCodePoints(1024)),
  v.metadata({ ref: 'StreamArn' }),
)

export type StreamArn = v.InferOutput<typeof StreamArnSchema>

export const TableArnSchema = v.pipe(v.string(), v.metadata({ ref: 'TableArn' }))

export type TableArn = v.InferOutput<typeof TableArnSchema>

export const RestoreInProgressSchema = v.pipe(v.boolean(), v.metadata({ ref: 'RestoreInProgress' }))

export type RestoreInProgress = v.InferOutput<typeof RestoreInProgressSchema>

export const RestoreSummarySchema = v.pipe(
  v.pipe(
    v.object({
      SourceBackupArn: v.optional(
        v.intersect([
          BackupArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the backup from which the table was restored.',
            ),
          ),
        ]),
      ),
      SourceTableArn: v.optional(
        v.intersect([
          TableArnSchema,
          v.pipe(
            v.any(),
            v.description('The ARN of the source table of the backup that is being restored.'),
          ),
        ]),
      ),
      RestoreDateTime: v.intersect([
        DateSchema,
        v.pipe(v.any(), v.description('Point in time or source backup time.')),
      ]),
      RestoreInProgress: v.intersect([
        RestoreInProgressSchema,
        v.pipe(v.any(), v.description('Indicates if a restore is in progress or not.')),
      ]),
    }),
    v.description('Contains details for the restore.'),
  ),
  v.metadata({ ref: 'RestoreSummary' }),
)

export type RestoreSummary = v.InferOutput<typeof RestoreSummarySchema>

export const SSEStatusSchema = v.pipe(
  v.picklist(['ENABLING', 'ENABLED', 'DISABLING', 'DISABLED', 'UPDATING']),
  v.metadata({ ref: 'SSEStatus' }),
)

export type SSEStatus = v.InferOutput<typeof SSEStatusSchema>

export const SSETypeSchema = v.pipe(v.picklist(['AES256', 'KMS']), v.metadata({ ref: 'SSEType' }))

export type SSEType = v.InferOutput<typeof SSETypeSchema>

export const KMSMasterKeyArnSchema = v.pipe(v.string(), v.metadata({ ref: 'KMSMasterKeyArn' }))

export type KMSMasterKeyArn = v.InferOutput<typeof KMSMasterKeyArnSchema>

export const SSEDescriptionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Status: v.intersect([
          SSEStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Represents the current state of server-side encryption. The only supported values are:</p> <ul> <li> <p> <code>ENABLED</code> - Server-side encryption is enabled.</p> </li> <li> <p> <code>UPDATING</code> - Server-side encryption is being updated.</p> </li> </ul>',
            ),
          ),
        ]),
        SSEType: v.intersect([
          SSETypeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Server-side encryption type. The only supported value is:</p> <ul> <li> <p> <code>KMS</code> - Server-side encryption that uses Key Management Service. The key is stored in your account and is managed by KMS (KMS charges apply).</p> </li> </ul>',
            ),
          ),
        ]),
        KMSMasterKeyArn: v.intersect([
          KMSMasterKeyArnSchema,
          v.pipe(v.any(), v.description('The KMS key ARN used for the KMS encryption.')),
        ]),
        InaccessibleEncryptionDateTime: v.intersect([
          DateSchema,
          v.pipe(
            v.any(),
            v.description(
              "Indicates the time, in UNIX epoch date format, when DynamoDB detected that the table's KMS key was inaccessible. This attribute will automatically be cleared when DynamoDB detects that the table's KMS key is accessible again. DynamoDB will initiate the table archival process when table's KMS key remains inaccessible for more than seven days from this date.",
            ),
          ),
        ]),
      }),
    ),
    v.description('The description of the server-side encryption status on the specified table.'),
  ),
  v.metadata({ ref: 'SSEDescription' }),
)

export type SSEDescription = v.InferOutput<typeof SSEDescriptionSchema>

export const ArchivalReasonSchema = v.pipe(v.string(), v.metadata({ ref: 'ArchivalReason' }))

export type ArchivalReason = v.InferOutput<typeof ArchivalReasonSchema>

export const ArchivalSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ArchivalDateTime: v.intersect([
          DateSchema,
          v.pipe(
            v.any(),
            v.description(
              'The date and time when table archival was initiated by DynamoDB, in UNIX epoch time format.',
            ),
          ),
        ]),
        ArchivalReason: v.intersect([
          ArchivalReasonSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The reason DynamoDB archived the table. Currently, the only possible value is:</p> <ul> <li> <p> <code>INACCESSIBLE_ENCRYPTION_CREDENTIALS</code> - The table was archived due to the table's KMS key being inaccessible for more than seven days. An On-Demand backup was created at the archival time.</p> </li> </ul>",
            ),
          ),
        ]),
        ArchivalBackupArn: v.intersect([
          BackupArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the backup the table was archived to, when applicable in the archival reason. If you wish to restore this backup to the same table name, you will need to delete the original table.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Contains details of a table archival operation.'),
  ),
  v.metadata({ ref: 'ArchivalSummary' }),
)

export type ArchivalSummary = v.InferOutput<typeof ArchivalSummarySchema>

export const DeletionProtectionEnabledSchema = v.pipe(
  v.boolean(),
  v.metadata({ ref: 'DeletionProtectionEnabled' }),
)

export type DeletionProtectionEnabled = v.InferOutput<typeof DeletionProtectionEnabledSchema>

export const TableDescriptionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AttributeDefinitions: v.intersect([
          AttributeDefinitionsSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>An array of <code>AttributeDefinition</code> objects. Each of these objects describes one attribute in the table and index key schema.</p> <p>Each <code>AttributeDefinition</code> object in this array is composed of:</p> <ul> <li> <p> <code>AttributeName</code> - The name of the attribute.</p> </li> <li> <p> <code>AttributeType</code> - The data type for the attribute.</p> </li> </ul>',
            ),
          ),
        ]),
        TableName: v.intersect([
          TableNameSchema,
          v.pipe(v.any(), v.description('The name of the table.')),
        ]),
        KeySchema: v.intersect([
          KeySchemaSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The primary key structure for the table. Each <code>KeySchemaElement</code> consists of:</p> <ul> <li> <p> <code>AttributeName</code> - The name of the attribute.</p> </li> <li> <p> <code>KeyType</code> - The role of the attribute:</p> <ul> <li> <p> <code>HASH</code> - partition key</p> </li> <li> <p> <code>RANGE</code> - sort key</p> </li> </ul> <note> <p>The partition key of an item is also known as its <i>hash attribute</i>. The term "hash attribute" derives from DynamoDB\'s usage of an internal hash function to evenly distribute data items across partitions, based on their partition key values.</p> <p>The sort key of an item is also known as its <i>range attribute</i>. The term "range attribute" derives from the way DynamoDB stores items with the same partition key physically close together, in sorted order by the sort key value.</p> </note> </li> </ul> <p>For more information about primary keys, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/DataModel.html#DataModelPrimaryKey">Primary Key</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
            ),
          ),
        ]),
        TableStatus: v.intersect([
          TableStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The current state of the table:</p> <ul> <li> <p> <code>CREATING</code> - The table is being created.</p> </li> <li> <p> <code>UPDATING</code> - The table/index configuration is being updated. The table/index remains available for data operations when <code>UPDATING</code>.</p> </li> <li> <p> <code>DELETING</code> - The table is being deleted.</p> </li> <li> <p> <code>ACTIVE</code> - The table is ready for use.</p> </li> <li> <p> <code>INACCESSIBLE_ENCRYPTION_CREDENTIALS</code> - The KMS key used to encrypt the table in inaccessible. Table operations may fail due to failure to use the KMS key. DynamoDB will initiate the table archival process when a table's KMS key remains inaccessible for more than seven days. </p> </li> <li> <p> <code>ARCHIVING</code> - The table is being archived. Operations are not allowed until archival is complete. </p> </li> <li> <p> <code>ARCHIVED</code> - The table has been archived. See the ArchivalReason for more information. </p> </li> </ul>",
            ),
          ),
        ]),
        CreationDateTime: v.intersect([
          DateSchema,
          v.pipe(
            v.any(),
            v.description(
              'The date and time when the table was created, in <a href="http://www.epochconverter.com/">UNIX epoch time</a> format.',
            ),
          ),
        ]),
        ProvisionedThroughput: v.intersect([
          ProvisionedThroughputDescriptionSchema,
          v.pipe(
            v.any(),
            v.description(
              'The provisioned throughput settings for the table, consisting of read and write capacity units, along with data about increases and decreases.',
            ),
          ),
        ]),
        TableSizeBytes: v.intersect([
          LongObjectSchema,
          v.pipe(
            v.any(),
            v.description(
              'The total size of the specified table, in bytes. DynamoDB updates this value approximately every six hours. Recent changes might not be reflected in this value.',
            ),
          ),
        ]),
        ItemCount: v.intersect([
          LongObjectSchema,
          v.pipe(
            v.any(),
            v.description(
              'The number of items in the specified table. DynamoDB updates this value approximately every six hours. Recent changes might not be reflected in this value.',
            ),
          ),
        ]),
        TableArn: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The Amazon Resource Name (ARN) that uniquely identifies the table.'),
          ),
        ]),
        TableId: v.intersect([
          TableIdSchema,
          v.pipe(
            v.any(),
            v.description('Unique identifier for the table for which the backup was created. '),
          ),
        ]),
        BillingModeSummary: v.intersect([
          BillingModeSummarySchema,
          v.pipe(v.any(), v.description('Contains the details for the read/write capacity mode.')),
        ]),
        LocalSecondaryIndexes: v.intersect([
          LocalSecondaryIndexDescriptionListSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Represents one or more local secondary indexes on the table. Each index is scoped to a given partition key value. Tables with one or more local secondary indexes are subject to an item collection size limit, where the amount of data within a given item collection cannot exceed 10 GB. Each element is composed of:</p> <ul> <li> <p> <code>IndexName</code> - The name of the local secondary index.</p> </li> <li> <p> <code>KeySchema</code> - Specifies the complete index key schema. The attribute names in the key schema must be between 1 and 255 characters (inclusive). The key schema must begin with the same partition key as the table.</p> </li> <li> <p> <code>Projection</code> - Specifies attributes that are copied (projected) from the table into the index. These are in addition to the primary key attributes and index key attributes, which are automatically projected. Each attribute specification is composed of:</p> <ul> <li> <p> <code>ProjectionType</code> - One of the following:</p> <ul> <li> <p> <code>KEYS_ONLY</code> - Only the index and primary keys are projected into the index.</p> </li> <li> <p> <code>INCLUDE</code> - Only the specified table attributes are projected into the index. The list of projected attributes is in <code>NonKeyAttributes</code>.</p> </li> <li> <p> <code>ALL</code> - All of the table attributes are projected into the index.</p> </li> </ul> </li> <li> <p> <code>NonKeyAttributes</code> - A list of one or more non-key attribute names that are projected into the secondary index. The total count of attributes provided in <code>NonKeyAttributes</code>, summed across all of the secondary indexes, must not exceed 100. If you project the same attribute into two different indexes, this counts as two distinct attributes when determining the total.</p> </li> </ul> </li> <li> <p> <code>IndexSizeBytes</code> - Represents the total size of the index, in bytes. DynamoDB updates this value approximately every six hours. Recent changes might not be reflected in this value.</p> </li> <li> <p> <code>ItemCount</code> - Represents the number of items in the index. DynamoDB updates this value approximately every six hours. Recent changes might not be reflected in this value.</p> </li> </ul> <p>If the table is in the <code>DELETING</code> state, no information about indexes will be returned.</p>',
            ),
          ),
        ]),
        GlobalSecondaryIndexes: v.intersect([
          GlobalSecondaryIndexDescriptionListSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The global secondary indexes, if any, on the table. Each index is scoped to a given partition key value. Each element is composed of:</p> <ul> <li> <p> <code>Backfilling</code> - If true, then the index is currently in the backfilling phase. Backfilling occurs only when a new global secondary index is added to the table. It is the process by which DynamoDB populates the new index with data from the table. (This attribute does not appear for indexes that were created during a <code>CreateTable</code> operation.) </p> <p> You can delete an index that is being created during the <code>Backfilling</code> phase when <code>IndexStatus</code> is set to CREATING and <code>Backfilling</code> is true. You can't delete the index that is being created when <code>IndexStatus</code> is set to CREATING and <code>Backfilling</code> is false. (This attribute does not appear for indexes that were created during a <code>CreateTable</code> operation.)</p> </li> <li> <p> <code>IndexName</code> - The name of the global secondary index.</p> </li> <li> <p> <code>IndexSizeBytes</code> - The total size of the global secondary index, in bytes. DynamoDB updates this value approximately every six hours. Recent changes might not be reflected in this value. </p> </li> <li> <p> <code>IndexStatus</code> - The current status of the global secondary index:</p> <ul> <li> <p> <code>CREATING</code> - The index is being created.</p> </li> <li> <p> <code>UPDATING</code> - The index is being updated.</p> </li> <li> <p> <code>DELETING</code> - The index is being deleted.</p> </li> <li> <p> <code>ACTIVE</code> - The index is ready for use.</p> </li> </ul> </li> <li> <p> <code>ItemCount</code> - The number of items in the global secondary index. DynamoDB updates this value approximately every six hours. Recent changes might not be reflected in this value. </p> </li> <li> <p> <code>KeySchema</code> - Specifies the complete index key schema. The attribute names in the key schema must be between 1 and 255 characters (inclusive). The key schema must begin with the same partition key as the table.</p> </li> <li> <p> <code>Projection</code> - Specifies attributes that are copied (projected) from the table into the index. These are in addition to the primary key attributes and index key attributes, which are automatically projected. Each attribute specification is composed of:</p> <ul> <li> <p> <code>ProjectionType</code> - One of the following:</p> <ul> <li> <p> <code>KEYS_ONLY</code> - Only the index and primary keys are projected into the index.</p> </li> <li> <p> <code>INCLUDE</code> - In addition to the attributes described in <code>KEYS_ONLY</code>, the secondary index will include other non-key attributes that you specify.</p> </li> <li> <p> <code>ALL</code> - All of the table attributes are projected into the index.</p> </li> </ul> </li> <li> <p> <code>NonKeyAttributes</code> - A list of one or more non-key attribute names that are projected into the secondary index. The total count of attributes provided in <code>NonKeyAttributes</code>, summed across all of the secondary indexes, must not exceed 100. If you project the same attribute into two different indexes, this counts as two distinct attributes when determining the total.</p> </li> </ul> </li> <li> <p> <code>ProvisionedThroughput</code> - The provisioned throughput settings for the global secondary index, consisting of read and write capacity units, along with data about increases and decreases. </p> </li> </ul> <p>If the table is in the <code>DELETING</code> state, no information about indexes will be returned.</p>",
            ),
          ),
        ]),
        StreamSpecification: v.intersect([
          StreamSpecificationSchema,
          v.pipe(
            v.any(),
            v.description('The current DynamoDB Streams configuration for the table.'),
          ),
        ]),
        LatestStreamLabel: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A timestamp, in ISO 8601 format, for this stream.</p> <p>Note that <code>LatestStreamLabel</code> is not a unique identifier for the stream, because it is possible that a stream from another table might have the same timestamp. However, the combination of the following three elements is guaranteed to be unique:</p> <ul> <li> <p>Amazon Web Services customer ID</p> </li> <li> <p>Table name</p> </li> <li> <p> <code>StreamLabel</code> </p> </li> </ul>',
            ),
          ),
        ]),
        LatestStreamArn: v.intersect([
          StreamArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) that uniquely identifies the latest stream for this table.',
            ),
          ),
        ]),
        GlobalTableVersion: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'Represents the version of <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/GlobalTables.html">global tables</a> in use, if the table is replicated across Amazon Web Services Regions.',
            ),
          ),
        ]),
        Replicas: v.intersect([
          ReplicaDescriptionListSchema,
          v.pipe(v.any(), v.description('Represents replicas of the table.')),
        ]),
        RestoreSummary: v.intersect([
          RestoreSummarySchema,
          v.pipe(v.any(), v.description('Contains details for the restore.')),
        ]),
        SSEDescription: v.intersect([
          SSEDescriptionSchema,
          v.pipe(
            v.any(),
            v.description(
              'The description of the server-side encryption status on the specified table.',
            ),
          ),
        ]),
        ArchivalSummary: v.intersect([
          ArchivalSummarySchema,
          v.pipe(v.any(), v.description('Contains information about the table archive.')),
        ]),
        TableClassSummary: v.intersect([
          TableClassSummarySchema,
          v.pipe(v.any(), v.description('Contains details of the table class.')),
        ]),
        DeletionProtectionEnabled: v.intersect([
          DeletionProtectionEnabledSchema,
          v.pipe(
            v.any(),
            v.description(
              'Indicates whether deletion protection is enabled (true) or disabled (false) on the table.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Represents the properties of a table.'),
  ),
  v.metadata({ ref: 'TableDescription' }),
)

export type TableDescription = v.InferOutput<typeof TableDescriptionSchema>

export const CreateTableOutputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        TableDescription: v.intersect([
          TableDescriptionSchema,
          v.pipe(v.any(), v.description('Represents the properties of the table.')),
        ]),
      }),
    ),
    v.description('Represents the output of a <code>CreateTable</code> operation.'),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'CreateTableOutput' }),
)

export type CreateTableOutput = v.InferOutput<typeof CreateTableOutputSchema>

export const LocalSecondaryIndexSchema = v.pipe(
  v.pipe(
    v.object({
      IndexName: v.intersect([
        IndexNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the local secondary index. The name must be unique among all other indexes on this table.',
          ),
        ),
      ]),
      KeySchema: v.intersect([
        KeySchemaSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The complete key schema for the local secondary index, consisting of one or more pairs of attribute names and key types:</p> <ul> <li> <p> <code>HASH</code> - partition key</p> </li> <li> <p> <code>RANGE</code> - sort key</p> </li> </ul> <note> <p>The partition key of an item is also known as its <i>hash attribute</i>. The term "hash attribute" derives from DynamoDB\'s usage of an internal hash function to evenly distribute data items across partitions, based on their partition key values.</p> <p>The sort key of an item is also known as its <i>range attribute</i>. The term "range attribute" derives from the way DynamoDB stores items with the same partition key physically close together, in sorted order by the sort key value.</p> </note>',
          ),
        ),
      ]),
      Projection: v.intersect([
        ProjectionSchema,
        v.pipe(
          v.any(),
          v.description(
            'Represents attributes that are copied (projected) from the table into the local secondary index. These are in addition to the primary key attributes and index key attributes, which are automatically projected. ',
          ),
        ),
      ]),
    }),
    v.description('Represents the properties of a local secondary index.'),
  ),
  v.metadata({ ref: 'LocalSecondaryIndex' }),
)

export type LocalSecondaryIndex = v.InferOutput<typeof LocalSecondaryIndexSchema>

export const LocalSecondaryIndexListSchema = v.pipe(
  v.array(LocalSecondaryIndexSchema),
  v.metadata({ ref: 'LocalSecondaryIndexList' }),
)

export type LocalSecondaryIndexList = v.InferOutput<typeof LocalSecondaryIndexListSchema>

export const ProvisionedThroughputSchema = v.pipe(
  v.pipe(
    v.object({
      ReadCapacityUnits: v.intersect([
        PositiveLongObjectSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The maximum number of strongly consistent reads consumed per second before DynamoDB returns a <code>ThrottlingException</code>. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/ProvisionedThroughput.html">Specifying Read and Write Requirements</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p> <p>If read/write capacity mode is <code>PAY_PER_REQUEST</code> the value is set to 0.</p>',
          ),
        ),
      ]),
      WriteCapacityUnits: v.intersect([
        PositiveLongObjectSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The maximum number of writes consumed per second before DynamoDB returns a <code>ThrottlingException</code>. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/ProvisionedThroughput.html">Specifying Read and Write Requirements</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p> <p>If read/write capacity mode is <code>PAY_PER_REQUEST</code> the value is set to 0.</p>',
          ),
        ),
      ]),
    }),
    v.description(
      '<p>Represents the provisioned throughput settings for a specified table or index. The settings can be modified using the <code>UpdateTable</code> operation.</p> <p>For current minimum and maximum provisioned throughput values, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Limits.html">Service, Account, and Table Quotas</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
    ),
  ),
  v.metadata({ ref: 'ProvisionedThroughput' }),
)

export type ProvisionedThroughput = v.InferOutput<typeof ProvisionedThroughputSchema>

export const GlobalSecondaryIndexSchema = v.pipe(
  v.pipe(
    v.object({
      IndexName: v.intersect([
        IndexNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the global secondary index. The name must be unique among all other indexes on this table.',
          ),
        ),
      ]),
      KeySchema: v.intersect([
        KeySchemaSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The complete key schema for a global secondary index, which consists of one or more pairs of attribute names and key types:</p> <ul> <li> <p> <code>HASH</code> - partition key</p> </li> <li> <p> <code>RANGE</code> - sort key</p> </li> </ul> <note> <p>The partition key of an item is also known as its <i>hash attribute</i>. The term "hash attribute" derives from DynamoDB\'s usage of an internal hash function to evenly distribute data items across partitions, based on their partition key values.</p> <p>The sort key of an item is also known as its <i>range attribute</i>. The term "range attribute" derives from the way DynamoDB stores items with the same partition key physically close together, in sorted order by the sort key value.</p> </note>',
          ),
        ),
      ]),
      Projection: v.intersect([
        ProjectionSchema,
        v.pipe(
          v.any(),
          v.description(
            'Represents attributes that are copied (projected) from the table into the global secondary index. These are in addition to the primary key attributes and index key attributes, which are automatically projected. ',
          ),
        ),
      ]),
      ProvisionedThroughput: v.optional(
        v.intersect([
          ProvisionedThroughputSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Represents the provisioned throughput settings for the specified global secondary index.</p> <p>For current minimum and maximum provisioned throughput values, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Limits.html">Service, Account, and Table Quotas</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
            ),
          ),
        ]),
      ),
    }),
    v.description('Represents the properties of a global secondary index.'),
  ),
  v.metadata({ ref: 'GlobalSecondaryIndex' }),
)

export type GlobalSecondaryIndex = v.InferOutput<typeof GlobalSecondaryIndexSchema>

export const GlobalSecondaryIndexListSchema = v.pipe(
  v.array(GlobalSecondaryIndexSchema),
  v.metadata({ ref: 'GlobalSecondaryIndexList' }),
)

export type GlobalSecondaryIndexList = v.InferOutput<typeof GlobalSecondaryIndexListSchema>

export const SSEEnabledSchema = v.pipe(v.boolean(), v.metadata({ ref: 'SSEEnabled' }))

export type SSEEnabled = v.InferOutput<typeof SSEEnabledSchema>

export const SSESpecificationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Enabled: v.intersect([
          SSEEnabledSchema,
          v.pipe(
            v.any(),
            v.description(
              'Indicates whether server-side encryption is done using an Amazon Web Services managed key or an Amazon Web Services owned key. If enabled (true), server-side encryption type is set to <code>KMS</code> and an Amazon Web Services managed key is used (KMS charges apply). If disabled (false) or not specified, server-side encryption is set to Amazon Web Services owned key.',
            ),
          ),
        ]),
        SSEType: v.intersect([
          SSETypeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Server-side encryption type. The only supported value is:</p> <ul> <li> <p> <code>KMS</code> - Server-side encryption that uses Key Management Service. The key is stored in your account and is managed by KMS (KMS charges apply).</p> </li> </ul>',
            ),
          ),
        ]),
        KMSMasterKeyId: v.intersect([
          KMSMasterKeyIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The KMS key that should be used for the KMS encryption. To specify a key, use its key ID, Amazon Resource Name (ARN), alias name, or alias ARN. Note that you should only provide this parameter if the key is different from the default DynamoDB key <code>alias/aws/dynamodb</code>.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Represents the settings used to enable server-side encryption.'),
  ),
  v.metadata({ ref: 'SSESpecification' }),
)

export type SSESpecification = v.InferOutput<typeof SSESpecificationSchema>

export const TagKeyStringSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
  v.metadata({ ref: 'TagKeyString' }),
)

export type TagKeyString = v.InferOutput<typeof TagKeyStringSchema>

export const TagValueStringSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256)),
  v.metadata({ ref: 'TagValueString' }),
)

export type TagValueString = v.InferOutput<typeof TagValueStringSchema>

export const TagSchema = v.pipe(
  v.pipe(
    v.object({
      Key: v.intersect([
        TagKeyStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The key of the tag. Tag keys are case sensitive. Each DynamoDB table can only have up to one tag with the same key. If you try to add an existing tag (same key), the existing tag value will be updated to the new value.',
          ),
        ),
      ]),
      Value: v.intersect([
        TagValueStringSchema,
        v.pipe(
          v.any(),
          v.description('The value of the tag. Tag values are case-sensitive and can be null.'),
        ),
      ]),
    }),
    v.description(
      '<p>Describes a tag. A tag is a key-value pair. You can add up to 50 tags to a single DynamoDB table. </p> <p>Amazon Web Services-assigned tag names and values are automatically assigned the <code>aws:</code> prefix, which the user cannot assign. Amazon Web Services-assigned tag names do not count towards the tag limit of 50. User-assigned tag names have the prefix <code>user:</code> in the Cost Allocation Report. You cannot backdate the application of a tag.</p> <p>For an overview on tagging DynamoDB resources, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Tagging.html">Tagging for DynamoDB</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
    ),
  ),
  v.metadata({ ref: 'Tag' }),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const TagListSchema = v.pipe(v.array(TagSchema), v.metadata({ ref: 'TagList' }))

export type TagList = v.InferOutput<typeof TagListSchema>

export const CreateTableInputSchema = v.pipe(
  v.pipe(
    v.object({
      AttributeDefinitions: v.intersect([
        AttributeDefinitionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of attributes that describe the key schema for the table and indexes.',
          ),
        ),
      ]),
      TableName: v.intersect([
        TableNameSchema,
        v.pipe(v.any(), v.description('The name of the table to create.')),
      ]),
      KeySchema: v.intersect([
        KeySchemaSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies the attributes that make up the primary key for a table or an index. The attributes in <code>KeySchema</code> must also be defined in the <code>AttributeDefinitions</code> array. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/DataModel.html">Data Model</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p> <p>Each <code>KeySchemaElement</code> in the array is composed of:</p> <ul> <li> <p> <code>AttributeName</code> - The name of this key attribute.</p> </li> <li> <p> <code>KeyType</code> - The role that the key attribute will assume:</p> <ul> <li> <p> <code>HASH</code> - partition key</p> </li> <li> <p> <code>RANGE</code> - sort key</p> </li> </ul> </li> </ul> <note> <p>The partition key of an item is also known as its <i>hash attribute</i>. The term "hash attribute" derives from the DynamoDB usage of an internal hash function to evenly distribute data items across partitions, based on their partition key values.</p> <p>The sort key of an item is also known as its <i>range attribute</i>. The term "range attribute" derives from the way DynamoDB stores items with the same partition key physically close together, in sorted order by the sort key value.</p> </note> <p>For a simple primary key (partition key), you must provide exactly one element with a <code>KeyType</code> of <code>HASH</code>.</p> <p>For a composite primary key (partition key and sort key), you must provide exactly two elements, in this order: The first element must have a <code>KeyType</code> of <code>HASH</code>, and the second element must have a <code>KeyType</code> of <code>RANGE</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/WorkingWithTables.html#WorkingWithTables.primary.key">Working with Tables</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
          ),
        ),
      ]),
      LocalSecondaryIndexes: v.optional(
        v.intersect([
          LocalSecondaryIndexListSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>One or more local secondary indexes (the maximum is 5) to be created on the table. Each index is scoped to a given partition key value. There is a 10 GB size limit per partition key value; otherwise, the size of a local secondary index is unconstrained.</p> <p>Each local secondary index in the array includes the following:</p> <ul> <li> <p> <code>IndexName</code> - The name of the local secondary index. Must be unique only for this table.</p> <p/> </li> <li> <p> <code>KeySchema</code> - Specifies the key schema for the local secondary index. The key schema must begin with the same partition key as the table.</p> </li> <li> <p> <code>Projection</code> - Specifies attributes that are copied (projected) from the table into the index. These are in addition to the primary key attributes and index key attributes, which are automatically projected. Each attribute specification is composed of:</p> <ul> <li> <p> <code>ProjectionType</code> - One of the following:</p> <ul> <li> <p> <code>KEYS_ONLY</code> - Only the index and primary keys are projected into the index.</p> </li> <li> <p> <code>INCLUDE</code> - Only the specified table attributes are projected into the index. The list of projected attributes is in <code>NonKeyAttributes</code>.</p> </li> <li> <p> <code>ALL</code> - All of the table attributes are projected into the index.</p> </li> </ul> </li> <li> <p> <code>NonKeyAttributes</code> - A list of one or more non-key attribute names that are projected into the secondary index. The total count of attributes provided in <code>NonKeyAttributes</code>, summed across all of the secondary indexes, must not exceed 100. If you project the same attribute into two different indexes, this counts as two distinct attributes when determining the total.</p> </li> </ul> </li> </ul>',
            ),
          ),
        ]),
      ),
      GlobalSecondaryIndexes: v.optional(
        v.intersect([
          GlobalSecondaryIndexListSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>One or more global secondary indexes (the maximum is 20) to be created on the table. Each global secondary index in the array includes the following:</p> <ul> <li> <p> <code>IndexName</code> - The name of the global secondary index. Must be unique only for this table.</p> <p/> </li> <li> <p> <code>KeySchema</code> - Specifies the key schema for the global secondary index.</p> </li> <li> <p> <code>Projection</code> - Specifies attributes that are copied (projected) from the table into the index. These are in addition to the primary key attributes and index key attributes, which are automatically projected. Each attribute specification is composed of:</p> <ul> <li> <p> <code>ProjectionType</code> - One of the following:</p> <ul> <li> <p> <code>KEYS_ONLY</code> - Only the index and primary keys are projected into the index.</p> </li> <li> <p> <code>INCLUDE</code> - Only the specified table attributes are projected into the index. The list of projected attributes is in <code>NonKeyAttributes</code>.</p> </li> <li> <p> <code>ALL</code> - All of the table attributes are projected into the index.</p> </li> </ul> </li> <li> <p> <code>NonKeyAttributes</code> - A list of one or more non-key attribute names that are projected into the secondary index. The total count of attributes provided in <code>NonKeyAttributes</code>, summed across all of the secondary indexes, must not exceed 100. If you project the same attribute into two different indexes, this counts as two distinct attributes when determining the total.</p> </li> </ul> </li> <li> <p> <code>ProvisionedThroughput</code> - The provisioned throughput settings for the global secondary index, consisting of read and write capacity units.</p> </li> </ul>',
            ),
          ),
        ]),
      ),
      BillingMode: v.optional(
        v.intersect([
          BillingModeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Controls how you are charged for read and write throughput and how you manage capacity. This setting can be changed later.</p> <ul> <li> <p> <code>PROVISIONED</code> - We recommend using <code>PROVISIONED</code> for predictable workloads. <code>PROVISIONED</code> sets the billing mode to <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.ReadWriteCapacityMode.html#HowItWorks.ProvisionedThroughput.Manual">Provisioned Mode</a>.</p> </li> <li> <p> <code>PAY_PER_REQUEST</code> - We recommend using <code>PAY_PER_REQUEST</code> for unpredictable workloads. <code>PAY_PER_REQUEST</code> sets the billing mode to <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.ReadWriteCapacityMode.html#HowItWorks.OnDemand">On-Demand Mode</a>. </p> </li> </ul>',
            ),
          ),
        ]),
      ),
      ProvisionedThroughput: v.optional(
        v.intersect([
          ProvisionedThroughputSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Represents the provisioned throughput settings for a specified table or index. The settings can be modified using the <code>UpdateTable</code> operation.</p> <p> If you set BillingMode as <code>PROVISIONED</code>, you must specify this property. If you set BillingMode as <code>PAY_PER_REQUEST</code>, you cannot specify this property.</p> <p>For current minimum and maximum provisioned throughput values, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Limits.html">Service, Account, and Table Quotas</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
            ),
          ),
        ]),
      ),
      StreamSpecification: v.optional(
        v.intersect([
          StreamSpecificationSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The settings for DynamoDB Streams on the table. These settings consist of:</p> <ul> <li> <p> <code>StreamEnabled</code> - Indicates whether DynamoDB Streams is to be enabled (true) or disabled (false).</p> </li> <li> <p> <code>StreamViewType</code> - When an item in the table is modified, <code>StreamViewType</code> determines what information is written to the table's stream. Valid values for <code>StreamViewType</code> are:</p> <ul> <li> <p> <code>KEYS_ONLY</code> - Only the key attributes of the modified item are written to the stream.</p> </li> <li> <p> <code>NEW_IMAGE</code> - The entire item, as it appears after it was modified, is written to the stream.</p> </li> <li> <p> <code>OLD_IMAGE</code> - The entire item, as it appeared before it was modified, is written to the stream.</p> </li> <li> <p> <code>NEW_AND_OLD_IMAGES</code> - Both the new and the old item images of the item are written to the stream.</p> </li> </ul> </li> </ul>",
            ),
          ),
        ]),
      ),
      SSESpecification: v.optional(
        v.intersect([
          SSESpecificationSchema,
          v.pipe(
            v.any(),
            v.description('Represents the settings used to enable server-side encryption.'),
          ),
        ]),
      ),
      Tags: v.optional(
        v.intersect([
          TagListSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of key-value pairs to label the table. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Tagging.html">Tagging for DynamoDB</a>.',
            ),
          ),
        ]),
      ),
      TableClass: v.optional(
        v.intersect([
          TableClassSchema,
          v.pipe(
            v.any(),
            v.description(
              'The table class of the new table. Valid values are <code>STANDARD</code> and <code>STANDARD_INFREQUENT_ACCESS</code>.',
            ),
          ),
        ]),
      ),
      DeletionProtectionEnabled: v.optional(
        v.intersect([
          DeletionProtectionEnabledSchema,
          v.pipe(
            v.any(),
            v.description(
              'Indicates whether deletion protection is to be enabled (true) or disabled (false) on the table.',
            ),
          ),
        ]),
      ),
    }),
    v.description('Represents the input of a <code>CreateTable</code> operation.'),
  ),
  v.metadata({ ref: 'CreateTableInput' }),
)

export type CreateTableInput = v.InferOutput<typeof CreateTableInputSchema>

export const ResourceInUseExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceInUseException' }),
)

export type ResourceInUseException = v.InferOutput<typeof ResourceInUseExceptionSchema>

export const TableCreationDateTimeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'TableCreationDateTime' }),
)

export type TableCreationDateTime = v.InferOutput<typeof TableCreationDateTimeSchema>

export const ItemCountSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0)),
  v.metadata({ ref: 'ItemCount' }),
)

export type ItemCount = v.InferOutput<typeof ItemCountSchema>

export const SourceTableDetailsSchema = v.pipe(
  v.pipe(
    v.object({
      TableName: v.intersect([
        TableNameSchema,
        v.pipe(v.any(), v.description('The name of the table for which the backup was created. ')),
      ]),
      TableId: v.intersect([
        TableIdSchema,
        v.pipe(
          v.any(),
          v.description('Unique identifier for the table for which the backup was created. '),
        ),
      ]),
      TableArn: v.optional(
        v.intersect([
          TableArnSchema,
          v.pipe(v.any(), v.description('ARN of the table for which backup was created. ')),
        ]),
      ),
      TableSizeBytes: v.optional(
        v.intersect([
          LongObjectSchema,
          v.pipe(
            v.any(),
            v.description('Size of the table in bytes. Note that this is an approximate value.'),
          ),
        ]),
      ),
      KeySchema: v.intersect([
        KeySchemaSchema,
        v.pipe(v.any(), v.description('Schema of the table. ')),
      ]),
      TableCreationDateTime: v.intersect([
        TableCreationDateTimeSchema,
        v.pipe(v.any(), v.description('Time when the source table was created. ')),
      ]),
      ProvisionedThroughput: v.intersect([
        ProvisionedThroughputSchema,
        v.pipe(
          v.any(),
          v.description('Read IOPs and Write IOPS on the table when the backup was created.'),
        ),
      ]),
      ItemCount: v.optional(
        v.intersect([
          ItemCountSchema,
          v.pipe(
            v.any(),
            v.description('Number of items in the table. Note that this is an approximate value. '),
          ),
        ]),
      ),
      BillingMode: v.optional(
        v.intersect([
          BillingModeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Controls how you are charged for read and write throughput and how you manage capacity. This setting can be changed later.</p> <ul> <li> <p> <code>PROVISIONED</code> - Sets the read/write capacity mode to <code>PROVISIONED</code>. We recommend using <code>PROVISIONED</code> for predictable workloads.</p> </li> <li> <p> <code>PAY_PER_REQUEST</code> - Sets the read/write capacity mode to <code>PAY_PER_REQUEST</code>. We recommend using <code>PAY_PER_REQUEST</code> for unpredictable workloads. </p> </li> </ul>',
            ),
          ),
        ]),
      ),
    }),
    v.description('Contains the details of the table when the backup was created. '),
  ),
  v.metadata({ ref: 'SourceTableDetails' }),
)

export type SourceTableDetails = v.InferOutput<typeof SourceTableDetailsSchema>

export const LocalSecondaryIndexInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        IndexName: v.intersect([
          IndexNameSchema,
          v.pipe(v.any(), v.description('Represents the name of the local secondary index.')),
        ]),
        KeySchema: v.intersect([
          KeySchemaSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The complete key schema for a local secondary index, which consists of one or more pairs of attribute names and key types:</p> <ul> <li> <p> <code>HASH</code> - partition key</p> </li> <li> <p> <code>RANGE</code> - sort key</p> </li> </ul> <note> <p>The partition key of an item is also known as its <i>hash attribute</i>. The term "hash attribute" derives from DynamoDB\'s usage of an internal hash function to evenly distribute data items across partitions, based on their partition key values.</p> <p>The sort key of an item is also known as its <i>range attribute</i>. The term "range attribute" derives from the way DynamoDB stores items with the same partition key physically close together, in sorted order by the sort key value.</p> </note>',
            ),
          ),
        ]),
        Projection: v.intersect([
          ProjectionSchema,
          v.pipe(
            v.any(),
            v.description(
              'Represents attributes that are copied (projected) from the table into the global secondary index. These are in addition to the primary key attributes and index key attributes, which are automatically projected. ',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Represents the properties of a local secondary index for the table when the backup was created.',
    ),
  ),
  v.metadata({ ref: 'LocalSecondaryIndexInfo' }),
)

export type LocalSecondaryIndexInfo = v.InferOutput<typeof LocalSecondaryIndexInfoSchema>

export const LocalSecondaryIndexesSchema = v.pipe(
  v.array(LocalSecondaryIndexInfoSchema),
  v.metadata({ ref: 'LocalSecondaryIndexes' }),
)

export type LocalSecondaryIndexes = v.InferOutput<typeof LocalSecondaryIndexesSchema>

export const GlobalSecondaryIndexInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        IndexName: v.intersect([
          IndexNameSchema,
          v.pipe(v.any(), v.description('The name of the global secondary index.')),
        ]),
        KeySchema: v.intersect([
          KeySchemaSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The complete key schema for a global secondary index, which consists of one or more pairs of attribute names and key types:</p> <ul> <li> <p> <code>HASH</code> - partition key</p> </li> <li> <p> <code>RANGE</code> - sort key</p> </li> </ul> <note> <p>The partition key of an item is also known as its <i>hash attribute</i>. The term "hash attribute" derives from DynamoDB\'s usage of an internal hash function to evenly distribute data items across partitions, based on their partition key values.</p> <p>The sort key of an item is also known as its <i>range attribute</i>. The term "range attribute" derives from the way DynamoDB stores items with the same partition key physically close together, in sorted order by the sort key value.</p> </note>',
            ),
          ),
        ]),
        Projection: v.intersect([
          ProjectionSchema,
          v.pipe(
            v.any(),
            v.description(
              'Represents attributes that are copied (projected) from the table into the global secondary index. These are in addition to the primary key attributes and index key attributes, which are automatically projected. ',
            ),
          ),
        ]),
        ProvisionedThroughput: v.intersect([
          ProvisionedThroughputSchema,
          v.pipe(
            v.any(),
            v.description(
              'Represents the provisioned throughput settings for the specified global secondary index. ',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Represents the properties of a global secondary index for the table when the backup was created.',
    ),
  ),
  v.metadata({ ref: 'GlobalSecondaryIndexInfo' }),
)

export type GlobalSecondaryIndexInfo = v.InferOutput<typeof GlobalSecondaryIndexInfoSchema>

export const GlobalSecondaryIndexesSchema = v.pipe(
  v.array(GlobalSecondaryIndexInfoSchema),
  v.metadata({ ref: 'GlobalSecondaryIndexes' }),
)

export type GlobalSecondaryIndexes = v.InferOutput<typeof GlobalSecondaryIndexesSchema>

export const TimeToLiveStatusSchema = v.pipe(
  v.picklist(['ENABLING', 'DISABLING', 'ENABLED', 'DISABLED']),
  v.metadata({ ref: 'TimeToLiveStatus' }),
)

export type TimeToLiveStatus = v.InferOutput<typeof TimeToLiveStatusSchema>

export const TimeToLiveAttributeNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
  v.metadata({ ref: 'TimeToLiveAttributeName' }),
)

export type TimeToLiveAttributeName = v.InferOutput<typeof TimeToLiveAttributeNameSchema>

export const TimeToLiveDescriptionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        TimeToLiveStatus: v.intersect([
          TimeToLiveStatusSchema,
          v.pipe(v.any(), v.description(' The TTL status for the table.')),
        ]),
        AttributeName: v.intersect([
          TimeToLiveAttributeNameSchema,
          v.pipe(v.any(), v.description(' The name of the TTL attribute for items in the table.')),
        ]),
      }),
    ),
    v.description('The description of the Time to Live (TTL) status on the specified table. '),
  ),
  v.metadata({ ref: 'TimeToLiveDescription' }),
)

export type TimeToLiveDescription = v.InferOutput<typeof TimeToLiveDescriptionSchema>

export const SourceTableFeatureDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        LocalSecondaryIndexes: v.intersect([
          LocalSecondaryIndexesSchema,
          v.pipe(
            v.any(),
            v.description(
              'Represents the LSI properties for the table when the backup was created. It includes the IndexName, KeySchema and Projection for the LSIs on the table at the time of backup. ',
            ),
          ),
        ]),
        GlobalSecondaryIndexes: v.intersect([
          GlobalSecondaryIndexesSchema,
          v.pipe(
            v.any(),
            v.description(
              'Represents the GSI properties for the table when the backup was created. It includes the IndexName, KeySchema, Projection, and ProvisionedThroughput for the GSIs on the table at the time of backup. ',
            ),
          ),
        ]),
        StreamDescription: v.intersect([
          StreamSpecificationSchema,
          v.pipe(
            v.any(),
            v.description('Stream settings on the table when the backup was created.'),
          ),
        ]),
        TimeToLiveDescription: v.intersect([
          TimeToLiveDescriptionSchema,
          v.pipe(
            v.any(),
            v.description('Time to Live settings on the table when the backup was created.'),
          ),
        ]),
        SSEDescription: v.intersect([
          SSEDescriptionSchema,
          v.pipe(
            v.any(),
            v.description(
              'The description of the server-side encryption status on the table when the backup was created.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Contains the details of the features enabled on the table when the backup was created. For example, LSIs, GSIs, streams, TTL. ',
    ),
  ),
  v.metadata({ ref: 'SourceTableFeatureDetails' }),
)

export type SourceTableFeatureDetails = v.InferOutput<typeof SourceTableFeatureDetailsSchema>

export const BackupDescriptionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        BackupDetails: v.intersect([
          BackupDetailsSchema,
          v.pipe(
            v.any(),
            v.description('Contains the details of the backup created for the table. '),
          ),
        ]),
        SourceTableDetails: v.intersect([
          SourceTableDetailsSchema,
          v.pipe(
            v.any(),
            v.description('Contains the details of the table when the backup was created. '),
          ),
        ]),
        SourceTableFeatureDetails: v.intersect([
          SourceTableFeatureDetailsSchema,
          v.pipe(
            v.any(),
            v.description(
              'Contains the details of the features enabled on the table when the backup was created. For example, LSIs, GSIs, streams, TTL.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Contains the description of the backup created for the table.'),
  ),
  v.metadata({ ref: 'BackupDescription' }),
)

export type BackupDescription = v.InferOutput<typeof BackupDescriptionSchema>

export const DeleteBackupOutputSchema = v.pipe(
  v.partial(
    v.object({
      BackupDescription: v.intersect([
        BackupDescriptionSchema,
        v.pipe(
          v.any(),
          v.description('Contains the description of the backup created for the table.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DeleteBackupOutput' }),
)

export type DeleteBackupOutput = v.InferOutput<typeof DeleteBackupOutputSchema>

export const DeleteBackupInputSchema = v.pipe(
  v.object({
    BackupArn: v.intersect([
      BackupArnSchema,
      v.pipe(v.any(), v.description('The ARN associated with the backup.')),
    ]),
  }),
  v.metadata({ ref: 'DeleteBackupInput' }),
)

export type DeleteBackupInput = v.InferOutput<typeof DeleteBackupInputSchema>

export const BackupNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'BackupNotFoundException' }),
)

export type BackupNotFoundException = v.InferOutput<typeof BackupNotFoundExceptionSchema>

export const DeleteItemOutputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Attributes: v.intersect([
          AttributeMapSchema,
          v.pipe(
            v.any(),
            v.description(
              'A map of attribute names to <code>AttributeValue</code> objects, representing the item as it appeared before the <code>DeleteItem</code> operation. This map appears in the response only if <code>ReturnValues</code> was specified as <code>ALL_OLD</code> in the request.',
            ),
          ),
        ]),
        ConsumedCapacity: v.intersect([
          ConsumedCapacitySchema,
          v.pipe(
            v.any(),
            v.description(
              'The capacity units consumed by the <code>DeleteItem</code> operation. The data returned includes the total provisioned throughput consumed, along with statistics for the table and any indexes involved in the operation. <code>ConsumedCapacity</code> is only returned if the <code>ReturnConsumedCapacity</code> parameter was specified. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/ProvisionedThroughputIntro.html">Provisioned Throughput</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
            ),
          ),
        ]),
        ItemCollectionMetrics: v.intersect([
          ItemCollectionMetricsSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Information about item collections, if any, that were affected by the <code>DeleteItem</code> operation. <code>ItemCollectionMetrics</code> is only returned if the <code>ReturnItemCollectionMetrics</code> parameter was specified. If the table does not have any local secondary indexes, this information is not returned in the response.</p> <p>Each <code>ItemCollectionMetrics</code> element consists of:</p> <ul> <li> <p> <code>ItemCollectionKey</code> - The partition key value of the item collection. This is the same as the partition key value of the item itself.</p> </li> <li> <p> <code>SizeEstimateRangeGB</code> - An estimate of item collection size, in gigabytes. This value is a two-element array containing a lower bound and an upper bound for the estimate. The estimate includes the size of all the items in the table, plus the size of all attributes projected into all of the local secondary indexes on that table. Use this estimate to measure whether a local secondary index is approaching its size limit.</p> <p>The estimate is subject to change over time; therefore, do not rely on the precision or accuracy of the estimate.</p> </li> </ul>',
            ),
          ),
        ]),
      }),
    ),
    v.description('Represents the output of a <code>DeleteItem</code> operation.'),
    v.metadata({ examples: [{ ConsumedCapacity: { CapacityUnits: 1, TableName: 'Music' } }] }),
  ),
  v.metadata({ ref: 'DeleteItemOutput' }),
)

export type DeleteItemOutput = v.InferOutput<typeof DeleteItemOutputSchema>

export const BooleanObjectSchema = v.pipe(v.boolean(), v.metadata({ ref: 'BooleanObject' }))

export type BooleanObject = v.InferOutput<typeof BooleanObjectSchema>

export const ComparisonOperatorSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'ComparisonOperator' }),
)

export type ComparisonOperator = v.InferOutput<typeof ComparisonOperatorSchema>

export const AttributeValueListSchema = v.pipe(
  v.array(AttributeValueSchema),
  v.metadata({ ref: 'AttributeValueList' }),
)

export type AttributeValueList = v.InferOutput<typeof AttributeValueListSchema>

export const ExpectedAttributeValueSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Value: v.intersect([
          AttributeValueSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Represents the data for the expected attribute.</p> <p>Each attribute value is described as a name-value pair. The name is the data type, and the value is the data itself.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.NamingRulesDataTypes.html#HowItWorks.DataTypes">Data Types</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
            ),
          ),
        ]),
        Exists: v.intersect([
          BooleanObjectSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>Causes DynamoDB to evaluate the value before attempting a conditional operation:</p> <ul> <li> <p>If <code>Exists</code> is <code>true</code>, DynamoDB will check to see if that attribute value already exists in the table. If it is found, then the operation succeeds. If it is not found, the operation fails with a <code>ConditionCheckFailedException</code>.</p> </li> <li> <p>If <code>Exists</code> is <code>false</code>, DynamoDB assumes that the attribute value does not exist in the table. If in fact the value does not exist, then the assumption is valid and the operation succeeds. If the value is found, despite the assumption that it does not exist, the operation fails with a <code>ConditionCheckFailedException</code>.</p> </li> </ul> <p>The default setting for <code>Exists</code> is <code>true</code>. If you supply a <code>Value</code> all by itself, DynamoDB assumes the attribute exists: You don't have to set <code>Exists</code> to <code>true</code>, because it is implied.</p> <p>DynamoDB returns a <code>ValidationException</code> if:</p> <ul> <li> <p> <code>Exists</code> is <code>true</code> but there is no <code>Value</code> to check. (You expect a value to exist, but don't specify what that value is.)</p> </li> <li> <p> <code>Exists</code> is <code>false</code> but you also provide a <code>Value</code>. (You cannot expect an attribute to have a value, while also expecting it not to exist.)</p> </li> </ul>",
            ),
          ),
        ]),
        ComparisonOperator: v.intersect([
          ComparisonOperatorSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A comparator for evaluating attributes in the <code>AttributeValueList</code>. For example, equals, greater than, less than, etc.</p> <p>The following comparison operators are available:</p> <p> <code>EQ | NE | LE | LT | GE | GT | NOT_NULL | NULL | CONTAINS | NOT_CONTAINS | BEGINS_WITH | IN | BETWEEN</code> </p> <p>The following are descriptions of each comparison operator.</p> <ul> <li> <p> <code>EQ</code> : Equal. <code>EQ</code> is supported for all data types, including lists and maps.</p> <p> <code>AttributeValueList</code> can contain only one <code>AttributeValue</code> element of type String, Number, Binary, String Set, Number Set, or Binary Set. If an item contains an <code>AttributeValue</code> element of a different type than the one provided in the request, the value does not match. For example, <code>{"S":"6"}</code> does not equal <code>{"N":"6"}</code>. Also, <code>{"N":"6"}</code> does not equal <code>{"NS":["6", "2", "1"]}</code>.</p> <p/> </li> <li> <p> <code>NE</code> : Not equal. <code>NE</code> is supported for all data types, including lists and maps.</p> <p> <code>AttributeValueList</code> can contain only one <code>AttributeValue</code> of type String, Number, Binary, String Set, Number Set, or Binary Set. If an item contains an <code>AttributeValue</code> of a different type than the one provided in the request, the value does not match. For example, <code>{"S":"6"}</code> does not equal <code>{"N":"6"}</code>. Also, <code>{"N":"6"}</code> does not equal <code>{"NS":["6", "2", "1"]}</code>.</p> <p/> </li> <li> <p> <code>LE</code> : Less than or equal. </p> <p> <code>AttributeValueList</code> can contain only one <code>AttributeValue</code> element of type String, Number, or Binary (not a set type). If an item contains an <code>AttributeValue</code> element of a different type than the one provided in the request, the value does not match. For example, <code>{"S":"6"}</code> does not equal <code>{"N":"6"}</code>. Also, <code>{"N":"6"}</code> does not compare to <code>{"NS":["6", "2", "1"]}</code>.</p> <p/> </li> <li> <p> <code>LT</code> : Less than. </p> <p> <code>AttributeValueList</code> can contain only one <code>AttributeValue</code> of type String, Number, or Binary (not a set type). If an item contains an <code>AttributeValue</code> element of a different type than the one provided in the request, the value does not match. For example, <code>{"S":"6"}</code> does not equal <code>{"N":"6"}</code>. Also, <code>{"N":"6"}</code> does not compare to <code>{"NS":["6", "2", "1"]}</code>.</p> <p/> </li> <li> <p> <code>GE</code> : Greater than or equal. </p> <p> <code>AttributeValueList</code> can contain only one <code>AttributeValue</code> element of type String, Number, or Binary (not a set type). If an item contains an <code>AttributeValue</code> element of a different type than the one provided in the request, the value does not match. For example, <code>{"S":"6"}</code> does not equal <code>{"N":"6"}</code>. Also, <code>{"N":"6"}</code> does not compare to <code>{"NS":["6", "2", "1"]}</code>.</p> <p/> </li> <li> <p> <code>GT</code> : Greater than. </p> <p> <code>AttributeValueList</code> can contain only one <code>AttributeValue</code> element of type String, Number, or Binary (not a set type). If an item contains an <code>AttributeValue</code> element of a different type than the one provided in the request, the value does not match. For example, <code>{"S":"6"}</code> does not equal <code>{"N":"6"}</code>. Also, <code>{"N":"6"}</code> does not compare to <code>{"NS":["6", "2", "1"]}</code>.</p> <p/> </li> <li> <p> <code>NOT_NULL</code> : The attribute exists. <code>NOT_NULL</code> is supported for all data types, including lists and maps.</p> <note> <p>This operator tests for the existence of an attribute, not its data type. If the data type of attribute "<code>a</code>" is null, and you evaluate it using <code>NOT_NULL</code>, the result is a Boolean <code>true</code>. This result is because the attribute "<code>a</code>" exists; its data type is not relevant to the <code>NOT_NULL</code> comparison operator.</p> </note> </li> <li> <p> <code>NULL</code> : The attribute does not exist. <code>NULL</code> is supported for all data types, including lists and maps.</p> <note> <p>This operator tests for the nonexistence of an attribute, not its data type. If the data type of attribute "<code>a</code>" is null, and you evaluate it using <code>NULL</code>, the result is a Boolean <code>false</code>. This is because the attribute "<code>a</code>" exists; its data type is not relevant to the <code>NULL</code> comparison operator.</p> </note> </li> <li> <p> <code>CONTAINS</code> : Checks for a subsequence, or value in a set.</p> <p> <code>AttributeValueList</code> can contain only one <code>AttributeValue</code> element of type String, Number, or Binary (not a set type). If the target attribute of the comparison is of type String, then the operator checks for a substring match. If the target attribute of the comparison is of type Binary, then the operator looks for a subsequence of the target that matches the input. If the target attribute of the comparison is a set ("<code>SS</code>", "<code>NS</code>", or "<code>BS</code>"), then the operator evaluates to true if it finds an exact match with any member of the set.</p> <p>CONTAINS is supported for lists: When evaluating "<code>a CONTAINS b</code>", "<code>a</code>" can be a list; however, "<code>b</code>" cannot be a set, a map, or a list.</p> </li> <li> <p> <code>NOT_CONTAINS</code> : Checks for absence of a subsequence, or absence of a value in a set.</p> <p> <code>AttributeValueList</code> can contain only one <code>AttributeValue</code> element of type String, Number, or Binary (not a set type). If the target attribute of the comparison is a String, then the operator checks for the absence of a substring match. If the target attribute of the comparison is Binary, then the operator checks for the absence of a subsequence of the target that matches the input. If the target attribute of the comparison is a set ("<code>SS</code>", "<code>NS</code>", or "<code>BS</code>"), then the operator evaluates to true if it <i>does not</i> find an exact match with any member of the set.</p> <p>NOT_CONTAINS is supported for lists: When evaluating "<code>a NOT CONTAINS b</code>", "<code>a</code>" can be a list; however, "<code>b</code>" cannot be a set, a map, or a list.</p> </li> <li> <p> <code>BEGINS_WITH</code> : Checks for a prefix. </p> <p> <code>AttributeValueList</code> can contain only one <code>AttributeValue</code> of type String or Binary (not a Number or a set type). The target attribute of the comparison must be of type String or Binary (not a Number or a set type).</p> <p/> </li> <li> <p> <code>IN</code> : Checks for matching elements in a list.</p> <p> <code>AttributeValueList</code> can contain one or more <code>AttributeValue</code> elements of type String, Number, or Binary. These attributes are compared against an existing attribute of an item. If any elements of the input are equal to the item attribute, the expression evaluates to true.</p> </li> <li> <p> <code>BETWEEN</code> : Greater than or equal to the first value, and less than or equal to the second value. </p> <p> <code>AttributeValueList</code> must contain two <code>AttributeValue</code> elements of the same type, either String, Number, or Binary (not a set type). A target attribute matches if the target value is greater than, or equal to, the first element and less than, or equal to, the second element. If an item contains an <code>AttributeValue</code> element of a different type than the one provided in the request, the value does not match. For example, <code>{"S":"6"}</code> does not compare to <code>{"N":"6"}</code>. Also, <code>{"N":"6"}</code> does not compare to <code>{"NS":["6", "2", "1"]}</code> </p> </li> </ul>',
            ),
          ),
        ]),
        AttributeValueList: v.intersect([
          AttributeValueListSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>One or more values to evaluate against the supplied attribute. The number of values in the list depends on the <code>ComparisonOperator</code> being used.</p> <p>For type Number, value comparisons are numeric.</p> <p>String value comparisons for greater than, equals, or less than are based on ASCII character code values. For example, <code>a</code> is greater than <code>A</code>, and <code>a</code> is greater than <code>B</code>. For a list of code values, see <a href="http://en.wikipedia.org/wiki/ASCII#ASCII_printable_characters">http://en.wikipedia.org/wiki/ASCII#ASCII_printable_characters</a>.</p> <p>For Binary, DynamoDB treats each byte of the binary data as unsigned when it compares binary values.</p> <p>For information on specifying data types in JSON, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/DataFormat.html">JSON Data Format</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>Represents a condition to be compared with an attribute value. This condition can be used with <code>DeleteItem</code>, <code>PutItem</code>, or <code>UpdateItem</code> operations; if the comparison evaluates to true, the operation succeeds; if not, the operation fails. You can use <code>ExpectedAttributeValue</code> in one of two different ways:</p> <ul> <li> <p>Use <code>AttributeValueList</code> to specify one or more values to compare against an attribute. Use <code>ComparisonOperator</code> to specify how you want to perform the comparison. If the comparison evaluates to true, then the conditional operation succeeds.</p> </li> <li> <p>Use <code>Value</code> to specify a value that DynamoDB will compare against an attribute. If the values match, then <code>ExpectedAttributeValue</code> evaluates to true and the conditional operation succeeds. Optionally, you can also set <code>Exists</code> to false, indicating that you <i>do not</i> expect to find the attribute value in the table. In this case, the conditional operation succeeds only if the comparison evaluates to false.</p> </li> </ul> <p> <code>Value</code> and <code>Exists</code> are incompatible with <code>AttributeValueList</code> and <code>ComparisonOperator</code>. Note that if you use both sets of parameters at once, DynamoDB will return a <code>ValidationException</code> exception.</p>',
    ),
  ),
  v.metadata({ ref: 'ExpectedAttributeValue' }),
)

export type ExpectedAttributeValue = v.InferOutput<typeof ExpectedAttributeValueSchema>

export const ExpectedAttributeMapSchema = v.pipe(
  v.record(v.string(), ExpectedAttributeValueSchema),
  v.metadata({ ref: 'ExpectedAttributeMap' }),
)

export type ExpectedAttributeMap = v.InferOutput<typeof ExpectedAttributeMapSchema>

export const ConditionalOperatorSchema = v.pipe(
  v.picklist(['AND', 'OR']),
  v.metadata({ ref: 'ConditionalOperator' }),
)

export type ConditionalOperator = v.InferOutput<typeof ConditionalOperatorSchema>

export const ReturnValueSchema = v.pipe(
  v.picklist(['NONE', 'ALL_OLD', 'UPDATED_OLD', 'ALL_NEW', 'UPDATED_NEW']),
  v.metadata({ ref: 'ReturnValue' }),
)

export type ReturnValue = v.InferOutput<typeof ReturnValueSchema>

export const ConditionExpressionSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'ConditionExpression' }),
)

export type ConditionExpression = v.InferOutput<typeof ConditionExpressionSchema>

export const ExpressionAttributeValueMapSchema = v.pipe(
  v.record(v.string(), AttributeValueSchema),
  v.metadata({ ref: 'ExpressionAttributeValueMap' }),
)

export type ExpressionAttributeValueMap = v.InferOutput<typeof ExpressionAttributeValueMapSchema>

export const DeleteItemInputSchema = v.pipe(
  v.pipe(
    v.object({
      TableName: v.intersect([
        TableNameSchema,
        v.pipe(v.any(), v.description('The name of the table from which to delete the item.')),
      ]),
      Key: v.intersect([
        KeySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A map of attribute names to <code>AttributeValue</code> objects, representing the primary key of the item to delete.</p> <p>For the primary key, you must provide all of the key attributes. For example, with a simple primary key, you only need to provide a value for the partition key. For a composite primary key, you must provide values for both the partition key and the sort key.</p>',
          ),
        ),
      ]),
      Expected: v.optional(
        v.intersect([
          ExpectedAttributeMapSchema,
          v.pipe(
            v.any(),
            v.description(
              'This is a legacy parameter. Use <code>ConditionExpression</code> instead. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/LegacyConditionalParameters.Expected.html">Expected</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
            ),
          ),
        ]),
      ),
      ConditionalOperator: v.optional(
        v.intersect([
          ConditionalOperatorSchema,
          v.pipe(
            v.any(),
            v.description(
              'This is a legacy parameter. Use <code>ConditionExpression</code> instead. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/LegacyConditionalParameters.ConditionalOperator.html">ConditionalOperator</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
            ),
          ),
        ]),
      ),
      ReturnValues: v.optional(
        v.intersect([
          ReturnValueSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Use <code>ReturnValues</code> if you want to get the item attributes as they appeared before they were deleted. For <code>DeleteItem</code>, the valid values are:</p> <ul> <li> <p> <code>NONE</code> - If <code>ReturnValues</code> is not specified, or if its value is <code>NONE</code>, then nothing is returned. (This setting is the default for <code>ReturnValues</code>.)</p> </li> <li> <p> <code>ALL_OLD</code> - The content of the old item is returned.</p> </li> </ul> <p>There is no additional cost associated with requesting a return value aside from the small network and processing overhead of receiving a larger response. No read capacity units are consumed.</p> <note> <p>The <code>ReturnValues</code> parameter is used by several DynamoDB operations; however, <code>DeleteItem</code> does not recognize any values other than <code>NONE</code> or <code>ALL_OLD</code>.</p> </note>',
            ),
          ),
        ]),
      ),
      ReturnConsumedCapacity: v.optional(ReturnConsumedCapacitySchema),
      ReturnItemCollectionMetrics: v.optional(
        v.intersect([
          ReturnItemCollectionMetricsSchema,
          v.pipe(
            v.any(),
            v.description(
              'Determines whether item collection metrics are returned. If set to <code>SIZE</code>, the response includes statistics about item collections, if any, that were modified during the operation are returned in the response. If set to <code>NONE</code> (the default), no statistics are returned.',
            ),
          ),
        ]),
      ),
      ConditionExpression: v.optional(
        v.intersect([
          ConditionExpressionSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A condition that must be satisfied in order for a conditional <code>DeleteItem</code> to succeed.</p> <p>An expression can contain any of the following:</p> <ul> <li> <p>Functions: <code>attribute_exists | attribute_not_exists | attribute_type | contains | begins_with | size</code> </p> <p>These function names are case-sensitive.</p> </li> <li> <p>Comparison operators: <code>= | &lt;&gt; | &lt; | &gt; | &lt;= | &gt;= | BETWEEN | IN </code> </p> </li> <li> <p> Logical operators: <code>AND | OR | NOT</code> </p> </li> </ul> <p>For more information about condition expressions, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.SpecifyingConditions.html">Condition Expressions</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
            ),
          ),
        ]),
      ),
      ExpressionAttributeNames: v.optional(
        v.intersect([
          ExpressionAttributeNameMapSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>One or more substitution tokens for attribute names in an expression. The following are some use cases for using <code>ExpressionAttributeNames</code>:</p> <ul> <li> <p>To access an attribute whose name conflicts with a DynamoDB reserved word.</p> </li> <li> <p>To create a placeholder for repeating occurrences of an attribute name in an expression.</p> </li> <li> <p>To prevent special characters in an attribute name from being misinterpreted in an expression.</p> </li> </ul> <p>Use the <b>#</b> character in an expression to dereference an attribute name. For example, consider the following attribute name:</p> <ul> <li> <p> <code>Percentile</code> </p> </li> </ul> <p>The name of this attribute conflicts with a reserved word, so it cannot be used directly in an expression. (For the complete list of reserved words, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/ReservedWords.html">Reserved Words</a> in the <i>Amazon DynamoDB Developer Guide</i>). To work around this, you could specify the following for <code>ExpressionAttributeNames</code>:</p> <ul> <li> <p> <code>{"#P":"Percentile"}</code> </p> </li> </ul> <p>You could then use this substitution in an expression, as in this example:</p> <ul> <li> <p> <code>#P = :val</code> </p> </li> </ul> <note> <p>Tokens that begin with the <b>:</b> character are <i>expression attribute values</i>, which are placeholders for the actual value at runtime.</p> </note> <p>For more information on expression attribute names, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.AccessingItemAttributes.html">Specifying Item Attributes</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
            ),
          ),
        ]),
      ),
      ExpressionAttributeValues: v.optional(
        v.intersect([
          ExpressionAttributeValueMapSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>One or more values that can be substituted in an expression.</p> <p>Use the <b>:</b> (colon) character in an expression to dereference an attribute value. For example, suppose that you wanted to check whether the value of the <i>ProductStatus</i> attribute was one of the following: </p> <p> <code>Available | Backordered | Discontinued</code> </p> <p>You would first need to specify <code>ExpressionAttributeValues</code> as follows:</p> <p> <code>{ ":avail":{"S":"Available"}, ":back":{"S":"Backordered"}, ":disc":{"S":"Discontinued"} }</code> </p> <p>You could then use these values in an expression, such as this:</p> <p> <code>ProductStatus IN (:avail, :back, :disc)</code> </p> <p>For more information on expression attribute values, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.SpecifyingConditions.html">Condition Expressions</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
            ),
          ),
        ]),
      ),
      ReturnValuesOnConditionCheckFailure: v.optional(
        v.intersect([
          ReturnValuesOnConditionCheckFailureSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>An optional parameter that returns the item attributes for a <code>DeleteItem</code> operation that failed a condition check.</p> <p>There is no additional cost associated with requesting a return value aside from the small network and processing overhead of receiving a larger response. No read capacity units are consumed.</p>',
            ),
          ),
        ]),
      ),
    }),
    v.description('Represents the input of a <code>DeleteItem</code> operation.'),
  ),
  v.metadata({ ref: 'DeleteItemInput' }),
)

export type DeleteItemInput = v.InferOutput<typeof DeleteItemInputSchema>

export const ConditionalCheckFailedExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ConditionalCheckFailedException' }),
)

export type ConditionalCheckFailedException = v.InferOutput<
  typeof ConditionalCheckFailedExceptionSchema
>

export const TransactionConflictExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'TransactionConflictException' }),
)

export type TransactionConflictException = v.InferOutput<typeof TransactionConflictExceptionSchema>

export const DeleteTableOutputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        TableDescription: v.intersect([
          TableDescriptionSchema,
          v.pipe(v.any(), v.description('Represents the properties of a table.')),
        ]),
      }),
    ),
    v.description('Represents the output of a <code>DeleteTable</code> operation.'),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'DeleteTableOutput' }),
)

export type DeleteTableOutput = v.InferOutput<typeof DeleteTableOutputSchema>

export const DeleteTableInputSchema = v.pipe(
  v.pipe(
    v.object({
      TableName: v.intersect([
        TableNameSchema,
        v.pipe(v.any(), v.description('The name of the table to delete.')),
      ]),
    }),
    v.description('Represents the input of a <code>DeleteTable</code> operation.'),
  ),
  v.metadata({ ref: 'DeleteTableInput' }),
)

export type DeleteTableInput = v.InferOutput<typeof DeleteTableInputSchema>

export const DescribeBackupOutputSchema = v.pipe(
  v.partial(
    v.object({
      BackupDescription: v.intersect([
        BackupDescriptionSchema,
        v.pipe(
          v.any(),
          v.description('Contains the description of the backup created for the table.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeBackupOutput' }),
)

export type DescribeBackupOutput = v.InferOutput<typeof DescribeBackupOutputSchema>

export const DescribeBackupInputSchema = v.pipe(
  v.object({
    BackupArn: v.intersect([
      BackupArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) associated with the backup.')),
    ]),
  }),
  v.metadata({ ref: 'DescribeBackupInput' }),
)

export type DescribeBackupInput = v.InferOutput<typeof DescribeBackupInputSchema>

export const ContinuousBackupsStatusSchema = v.pipe(
  v.picklist(['ENABLED', 'DISABLED']),
  v.metadata({ ref: 'ContinuousBackupsStatus' }),
)

export type ContinuousBackupsStatus = v.InferOutput<typeof ContinuousBackupsStatusSchema>

export const PointInTimeRecoveryStatusSchema = v.pipe(
  v.picklist(['ENABLED', 'DISABLED']),
  v.metadata({ ref: 'PointInTimeRecoveryStatus' }),
)

export type PointInTimeRecoveryStatus = v.InferOutput<typeof PointInTimeRecoveryStatusSchema>

export const PointInTimeRecoveryDescriptionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        PointInTimeRecoveryStatus: v.intersect([
          PointInTimeRecoveryStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The current state of point in time recovery:</p> <ul> <li> <p> <code>ENABLED</code> - Point in time recovery is enabled.</p> </li> <li> <p> <code>DISABLED</code> - Point in time recovery is disabled.</p> </li> </ul>',
            ),
          ),
        ]),
        EarliestRestorableDateTime: v.intersect([
          DateSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies the earliest point in time you can restore your table to. You can restore your table to any point in time during the last 35 days. ',
            ),
          ),
        ]),
        LatestRestorableDateTime: v.intersect([
          DateSchema,
          v.pipe(
            v.any(),
            v.description(
              ' <code>LatestRestorableDateTime</code> is typically 5 minutes before the current time. ',
            ),
          ),
        ]),
      }),
    ),
    v.description('The description of the point in time settings applied to the table.'),
  ),
  v.metadata({ ref: 'PointInTimeRecoveryDescription' }),
)

export type PointInTimeRecoveryDescription = v.InferOutput<
  typeof PointInTimeRecoveryDescriptionSchema
>

export const ContinuousBackupsDescriptionSchema = v.pipe(
  v.pipe(
    v.object({
      ContinuousBackupsStatus: v.intersect([
        ContinuousBackupsStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            ' <code>ContinuousBackupsStatus</code> can be one of the following states: ENABLED, DISABLED',
          ),
        ),
      ]),
      PointInTimeRecoveryDescription: v.optional(
        v.intersect([
          PointInTimeRecoveryDescriptionSchema,
          v.pipe(
            v.any(),
            v.description(
              'The description of the point in time recovery settings applied to the table.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'Represents the continuous backups and point in time recovery settings on the table.',
    ),
  ),
  v.metadata({ ref: 'ContinuousBackupsDescription' }),
)

export type ContinuousBackupsDescription = v.InferOutput<typeof ContinuousBackupsDescriptionSchema>

export const DescribeContinuousBackupsOutputSchema = v.pipe(
  v.partial(
    v.object({
      ContinuousBackupsDescription: v.intersect([
        ContinuousBackupsDescriptionSchema,
        v.pipe(
          v.any(),
          v.description(
            'Represents the continuous backups and point in time recovery settings on the table.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeContinuousBackupsOutput' }),
)

export type DescribeContinuousBackupsOutput = v.InferOutput<
  typeof DescribeContinuousBackupsOutputSchema
>

export const DescribeContinuousBackupsInputSchema = v.pipe(
  v.object({
    TableName: v.intersect([
      TableNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'Name of the table for which the customer wants to check the continuous backups and point in time recovery settings.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DescribeContinuousBackupsInput' }),
)

export type DescribeContinuousBackupsInput = v.InferOutput<
  typeof DescribeContinuousBackupsInputSchema
>

export const ContributorInsightsRuleSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[A-Za-z0-9][A-Za-z0-9\-\_\.]{0,126}[A-Za-z0-9]/)),
  v.metadata({ ref: 'ContributorInsightsRule' }),
)

export type ContributorInsightsRule = v.InferOutput<typeof ContributorInsightsRuleSchema>

export const ContributorInsightsRuleListSchema = v.pipe(
  v.array(ContributorInsightsRuleSchema),
  v.metadata({ ref: 'ContributorInsightsRuleList' }),
)

export type ContributorInsightsRuleList = v.InferOutput<typeof ContributorInsightsRuleListSchema>

export const ContributorInsightsStatusSchema = v.pipe(
  v.picklist(['ENABLING', 'ENABLED', 'DISABLING', 'DISABLED', 'FAILED']),
  v.metadata({ ref: 'ContributorInsightsStatus' }),
)

export type ContributorInsightsStatus = v.InferOutput<typeof ContributorInsightsStatusSchema>

export const LastUpdateDateTimeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'LastUpdateDateTime' }),
)

export type LastUpdateDateTime = v.InferOutput<typeof LastUpdateDateTimeSchema>

export const ExceptionNameSchema = v.pipe(v.string(), v.metadata({ ref: 'ExceptionName' }))

export type ExceptionName = v.InferOutput<typeof ExceptionNameSchema>

export const ExceptionDescriptionSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'ExceptionDescription' }),
)

export type ExceptionDescription = v.InferOutput<typeof ExceptionDescriptionSchema>

export const FailureExceptionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ExceptionName: v.intersect([
          ExceptionNameSchema,
          v.pipe(v.any(), v.description('Exception name.')),
        ]),
        ExceptionDescription: v.intersect([
          ExceptionDescriptionSchema,
          v.pipe(v.any(), v.description('Description of the failure.')),
        ]),
      }),
    ),
    v.description('Represents a failure a contributor insights operation.'),
  ),
  v.metadata({ ref: 'FailureException' }),
)

export type FailureException = v.InferOutput<typeof FailureExceptionSchema>

export const DescribeContributorInsightsOutputSchema = v.pipe(
  v.partial(
    v.object({
      TableName: v.intersect([
        TableNameSchema,
        v.pipe(v.any(), v.description('The name of the table being described.')),
      ]),
      IndexName: v.intersect([
        IndexNameSchema,
        v.pipe(v.any(), v.description('The name of the global secondary index being described.')),
      ]),
      ContributorInsightsRuleList: v.intersect([
        ContributorInsightsRuleListSchema,
        v.pipe(
          v.any(),
          v.description('List of names of the associated contributor insights rules.'),
        ),
      ]),
      ContributorInsightsStatus: v.intersect([
        ContributorInsightsStatusSchema,
        v.pipe(v.any(), v.description('Current status of contributor insights.')),
      ]),
      LastUpdateDateTime: v.intersect([
        LastUpdateDateTimeSchema,
        v.pipe(v.any(), v.description('Timestamp of the last time the status was changed.')),
      ]),
      FailureException: v.intersect([
        FailureExceptionSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Returns information about the last failure that was encountered.</p> <p>The most common exceptions for a FAILED status are:</p> <ul> <li> <p>LimitExceededException - Per-account Amazon CloudWatch Contributor Insights rule limit reached. Please disable Contributor Insights for other tables/indexes OR disable Contributor Insights rules before retrying.</p> </li> <li> <p>AccessDeniedException - Amazon CloudWatch Contributor Insights rules cannot be modified due to insufficient permissions.</p> </li> <li> <p>AccessDeniedException - Failed to create service-linked role for Contributor Insights due to insufficient permissions.</p> </li> <li> <p>InternalServerError - Failed to create Amazon CloudWatch Contributor Insights rules. Please retry request.</p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeContributorInsightsOutput' }),
)

export type DescribeContributorInsightsOutput = v.InferOutput<
  typeof DescribeContributorInsightsOutputSchema
>

export const DescribeContributorInsightsInputSchema = v.pipe(
  v.object({
    TableName: v.intersect([
      TableNameSchema,
      v.pipe(v.any(), v.description('The name of the table to describe.')),
    ]),
    IndexName: v.optional(
      v.intersect([
        IndexNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the global secondary index to describe, if applicable.'),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'DescribeContributorInsightsInput' }),
)

export type DescribeContributorInsightsInput = v.InferOutput<
  typeof DescribeContributorInsightsInputSchema
>

export const LongSchema = v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ ref: 'Long' }))

export type Long = v.InferOutput<typeof LongSchema>

export const EndpointSchema = v.pipe(
  v.pipe(
    v.object({
      Address: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('IP address of the endpoint.')),
      ]),
      CachePeriodInMinutes: v.intersect([
        LongSchema,
        v.pipe(v.any(), v.description('Endpoint cache time to live (TTL) value.')),
      ]),
    }),
    v.description('An endpoint information details.'),
  ),
  v.metadata({ ref: 'Endpoint' }),
)

export type Endpoint = v.InferOutput<typeof EndpointSchema>

export const EndpointsSchema = v.pipe(v.array(EndpointSchema), v.metadata({ ref: 'Endpoints' }))

export type Endpoints = v.InferOutput<typeof EndpointsSchema>

export const DescribeEndpointsResponseSchema = v.pipe(
  v.object({
    Endpoints: v.intersect([EndpointsSchema, v.pipe(v.any(), v.description('List of endpoints.'))]),
  }),
  v.metadata({ ref: 'DescribeEndpointsResponse' }),
)

export type DescribeEndpointsResponse = v.InferOutput<typeof DescribeEndpointsResponseSchema>

export const DescribeEndpointsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DescribeEndpointsRequest' }),
)

export type DescribeEndpointsRequest = v.InferOutput<typeof DescribeEndpointsRequestSchema>

export const ExportArnSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(37), v.maxCodePoints(1024)),
  v.metadata({ ref: 'ExportArn' }),
)

export type ExportArn = v.InferOutput<typeof ExportArnSchema>

export const ExportStatusSchema = v.pipe(
  v.picklist(['IN_PROGRESS', 'COMPLETED', 'FAILED']),
  v.metadata({ ref: 'ExportStatus' }),
)

export type ExportStatus = v.InferOutput<typeof ExportStatusSchema>

export const ExportStartTimeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'ExportStartTime' }),
)

export type ExportStartTime = v.InferOutput<typeof ExportStartTimeSchema>

export const ExportEndTimeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'ExportEndTime' }),
)

export type ExportEndTime = v.InferOutput<typeof ExportEndTimeSchema>

export const ExportManifestSchema = v.pipe(v.string(), v.metadata({ ref: 'ExportManifest' }))

export type ExportManifest = v.InferOutput<typeof ExportManifestSchema>

export const ExportTimeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'ExportTime' }),
)

export type ExportTime = v.InferOutput<typeof ExportTimeSchema>

export const ClientTokenSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[^\$]+$/)),
  v.metadata({ ref: 'ClientToken' }),
)

export type ClientToken = v.InferOutput<typeof ClientTokenSchema>

export const S3BucketSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-z0-9A-Z]+[\.\-\w]*[a-z0-9A-Z]+$/), v.maxCodePoints(255)),
  v.metadata({ ref: 'S3Bucket' }),
)

export type S3Bucket = v.InferOutput<typeof S3BucketSchema>

export const S3BucketOwnerSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[0-9]{12}/)),
  v.metadata({ ref: 'S3BucketOwner' }),
)

export type S3BucketOwner = v.InferOutput<typeof S3BucketOwnerSchema>

export const S3PrefixSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(1024)),
  v.metadata({ ref: 'S3Prefix' }),
)

export type S3Prefix = v.InferOutput<typeof S3PrefixSchema>

export const S3SseAlgorithmSchema = v.pipe(
  v.picklist(['AES256', 'KMS']),
  v.metadata({ ref: 'S3SseAlgorithm' }),
)

export type S3SseAlgorithm = v.InferOutput<typeof S3SseAlgorithmSchema>

export const S3SseKmsKeyIdSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
  v.metadata({ ref: 'S3SseKmsKeyId' }),
)

export type S3SseKmsKeyId = v.InferOutput<typeof S3SseKmsKeyIdSchema>

export const FailureCodeSchema = v.pipe(v.string(), v.metadata({ ref: 'FailureCode' }))

export type FailureCode = v.InferOutput<typeof FailureCodeSchema>

export const FailureMessageSchema = v.pipe(v.string(), v.metadata({ ref: 'FailureMessage' }))

export type FailureMessage = v.InferOutput<typeof FailureMessageSchema>

export const ExportFormatSchema = v.pipe(
  v.picklist(['DYNAMODB_JSON', 'ION']),
  v.metadata({ ref: 'ExportFormat' }),
)

export type ExportFormat = v.InferOutput<typeof ExportFormatSchema>

export const BilledSizeBytesSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0)),
  v.metadata({ ref: 'BilledSizeBytes' }),
)

export type BilledSizeBytes = v.InferOutput<typeof BilledSizeBytesSchema>

export const ExportDescriptionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ExportArn: v.intersect([
          ExportArnSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the table export.')),
        ]),
        ExportStatus: v.intersect([
          ExportStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              'Export can be in one of the following states: IN_PROGRESS, COMPLETED, or FAILED.',
            ),
          ),
        ]),
        StartTime: v.intersect([
          ExportStartTimeSchema,
          v.pipe(v.any(), v.description('The time at which the export task began.')),
        ]),
        EndTime: v.intersect([
          ExportEndTimeSchema,
          v.pipe(v.any(), v.description('The time at which the export task completed.')),
        ]),
        ExportManifest: v.intersect([
          ExportManifestSchema,
          v.pipe(v.any(), v.description('The name of the manifest file for the export task.')),
        ]),
        TableArn: v.intersect([
          TableArnSchema,
          v.pipe(
            v.any(),
            v.description('The Amazon Resource Name (ARN) of the table that was exported.'),
          ),
        ]),
        TableId: v.intersect([
          TableIdSchema,
          v.pipe(v.any(), v.description('Unique ID of the table that was exported.')),
        ]),
        ExportTime: v.intersect([
          ExportTimeSchema,
          v.pipe(v.any(), v.description('Point in time from which table data was exported.')),
        ]),
        ClientToken: v.intersect([
          ClientTokenSchema,
          v.pipe(
            v.any(),
            v.description(
              'The client token that was provided for the export task. A client token makes calls to <code>ExportTableToPointInTimeInput</code> idempotent, meaning that multiple identical calls have the same effect as one single call.',
            ),
          ),
        ]),
        S3Bucket: v.intersect([
          S3BucketSchema,
          v.pipe(v.any(), v.description('The name of the Amazon S3 bucket containing the export.')),
        ]),
        S3BucketOwner: v.intersect([
          S3BucketOwnerSchema,
          v.pipe(
            v.any(),
            v.description(
              'The ID of the Amazon Web Services account that owns the bucket containing the export.',
            ),
          ),
        ]),
        S3Prefix: v.intersect([
          S3PrefixSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon S3 bucket prefix used as the file name and path of the exported snapshot.',
            ),
          ),
        ]),
        S3SseAlgorithm: v.intersect([
          S3SseAlgorithmSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Type of encryption used on the bucket where export data is stored. Valid values for <code>S3SseAlgorithm</code> are:</p> <ul> <li> <p> <code>AES256</code> - server-side encryption with Amazon S3 managed keys</p> </li> <li> <p> <code>KMS</code> - server-side encryption with KMS managed keys</p> </li> </ul>',
            ),
          ),
        ]),
        S3SseKmsKeyId: v.intersect([
          S3SseKmsKeyIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The ID of the KMS managed key used to encrypt the S3 bucket where export data is stored (if applicable).',
            ),
          ),
        ]),
        FailureCode: v.intersect([
          FailureCodeSchema,
          v.pipe(v.any(), v.description('Status code for the result of the failed export.')),
        ]),
        FailureMessage: v.intersect([
          FailureMessageSchema,
          v.pipe(v.any(), v.description('Export failure reason description.')),
        ]),
        ExportFormat: v.intersect([
          ExportFormatSchema,
          v.pipe(
            v.any(),
            v.description(
              'The format of the exported data. Valid values for <code>ExportFormat</code> are <code>DYNAMODB_JSON</code> or <code>ION</code>.',
            ),
          ),
        ]),
        BilledSizeBytes: v.intersect([
          BilledSizeBytesSchema,
          v.pipe(v.any(), v.description('The billable size of the table export.')),
        ]),
        ItemCount: v.intersect([
          ItemCountSchema,
          v.pipe(v.any(), v.description('The number of items exported.')),
        ]),
      }),
    ),
    v.description('Represents the properties of the exported table.'),
  ),
  v.metadata({ ref: 'ExportDescription' }),
)

export type ExportDescription = v.InferOutput<typeof ExportDescriptionSchema>

export const DescribeExportOutputSchema = v.pipe(
  v.partial(
    v.object({
      ExportDescription: v.intersect([
        ExportDescriptionSchema,
        v.pipe(v.any(), v.description('Represents the properties of the export.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeExportOutput' }),
)

export type DescribeExportOutput = v.InferOutput<typeof DescribeExportOutputSchema>

export const DescribeExportInputSchema = v.pipe(
  v.object({
    ExportArn: v.intersect([
      ExportArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) associated with the export.')),
    ]),
  }),
  v.metadata({ ref: 'DescribeExportInput' }),
)

export type DescribeExportInput = v.InferOutput<typeof DescribeExportInputSchema>

export const ExportNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ExportNotFoundException' }),
)

export type ExportNotFoundException = v.InferOutput<typeof ExportNotFoundExceptionSchema>

export const DescribeGlobalTableOutputSchema = v.pipe(
  v.partial(
    v.object({
      GlobalTableDescription: v.intersect([
        GlobalTableDescriptionSchema,
        v.pipe(v.any(), v.description('Contains the details of the global table.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeGlobalTableOutput' }),
)

export type DescribeGlobalTableOutput = v.InferOutput<typeof DescribeGlobalTableOutputSchema>

export const DescribeGlobalTableInputSchema = v.pipe(
  v.object({
    GlobalTableName: v.intersect([
      TableNameSchema,
      v.pipe(v.any(), v.description('The name of the global table.')),
    ]),
  }),
  v.metadata({ ref: 'DescribeGlobalTableInput' }),
)

export type DescribeGlobalTableInput = v.InferOutput<typeof DescribeGlobalTableInputSchema>

export const GlobalTableNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'GlobalTableNotFoundException' }),
)

export type GlobalTableNotFoundException = v.InferOutput<typeof GlobalTableNotFoundExceptionSchema>

export const AutoScalingPolicyNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/\p{Print}+/u), v.minCodePoints(1), v.maxCodePoints(256)),
  v.metadata({ ref: 'AutoScalingPolicyName' }),
)

export type AutoScalingPolicyName = v.InferOutput<typeof AutoScalingPolicyNameSchema>

export const IntegerObjectSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'IntegerObject' }),
)

export type IntegerObject = v.InferOutput<typeof IntegerObjectSchema>

export const DoubleObjectSchema = v.pipe(v.number(), v.metadata({ ref: 'DoubleObject' }))

export type DoubleObject = v.InferOutput<typeof DoubleObjectSchema>

export const AutoScalingTargetTrackingScalingPolicyConfigurationDescriptionSchema = v.pipe(
  v.pipe(
    v.object({
      DisableScaleIn: v.optional(
        v.intersect([
          BooleanObjectSchema,
          v.pipe(
            v.any(),
            v.description(
              "Indicates whether scale in by the target tracking policy is disabled. If the value is true, scale in is disabled and the target tracking policy won't remove capacity from the scalable resource. Otherwise, scale in is enabled and the target tracking policy can remove capacity from the scalable resource. The default value is false.",
            ),
          ),
        ]),
      ),
      ScaleInCooldown: v.optional(
        v.intersect([
          IntegerObjectSchema,
          v.pipe(
            v.any(),
            v.description(
              "The amount of time, in seconds, after a scale in activity completes before another scale in activity can start. The cooldown period is used to block subsequent scale in requests until it has expired. You should scale in conservatively to protect your application's availability. However, if another alarm triggers a scale out policy during the cooldown period after a scale-in, application auto scaling scales out your scalable target immediately. ",
            ),
          ),
        ]),
      ),
      ScaleOutCooldown: v.optional(
        v.intersect([
          IntegerObjectSchema,
          v.pipe(
            v.any(),
            v.description(
              'The amount of time, in seconds, after a scale out activity completes before another scale out activity can start. While the cooldown period is in effect, the capacity that has been added by the previous scale out event that initiated the cooldown is calculated as part of the desired capacity for the next scale out. You should continuously (but not excessively) scale out.',
            ),
          ),
        ]),
      ),
      TargetValue: v.intersect([
        DoubleObjectSchema,
        v.pipe(
          v.any(),
          v.description(
            'The target value for the metric. The range is 8.515920e-109 to 1.174271e+108 (Base 10) or 2e-360 to 2e360 (Base 2).',
          ),
        ),
      ]),
    }),
    v.description('Represents the properties of a target tracking scaling policy.'),
  ),
  v.metadata({ ref: 'AutoScalingTargetTrackingScalingPolicyConfigurationDescription' }),
)

export type AutoScalingTargetTrackingScalingPolicyConfigurationDescription = v.InferOutput<
  typeof AutoScalingTargetTrackingScalingPolicyConfigurationDescriptionSchema
>

export const AutoScalingPolicyDescriptionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        PolicyName: v.intersect([
          AutoScalingPolicyNameSchema,
          v.pipe(v.any(), v.description('The name of the scaling policy.')),
        ]),
        TargetTrackingScalingPolicyConfiguration: v.intersect([
          AutoScalingTargetTrackingScalingPolicyConfigurationDescriptionSchema,
          v.pipe(
            v.any(),
            v.description('Represents a target tracking scaling policy configuration.'),
          ),
        ]),
      }),
    ),
    v.description('Represents the properties of the scaling policy.'),
  ),
  v.metadata({ ref: 'AutoScalingPolicyDescription' }),
)

export type AutoScalingPolicyDescription = v.InferOutput<typeof AutoScalingPolicyDescriptionSchema>

export const AutoScalingPolicyDescriptionListSchema = v.pipe(
  v.array(AutoScalingPolicyDescriptionSchema),
  v.metadata({ ref: 'AutoScalingPolicyDescriptionList' }),
)

export type AutoScalingPolicyDescriptionList = v.InferOutput<
  typeof AutoScalingPolicyDescriptionListSchema
>

export const AutoScalingSettingsDescriptionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        MinimumUnits: v.intersect([
          PositiveLongObjectSchema,
          v.pipe(
            v.any(),
            v.description(
              'The minimum capacity units that a global table or global secondary index should be scaled down to.',
            ),
          ),
        ]),
        MaximumUnits: v.intersect([
          PositiveLongObjectSchema,
          v.pipe(
            v.any(),
            v.description(
              'The maximum capacity units that a global table or global secondary index should be scaled up to.',
            ),
          ),
        ]),
        AutoScalingDisabled: v.intersect([
          BooleanObjectSchema,
          v.pipe(
            v.any(),
            v.description('Disabled auto scaling for this global table or global secondary index.'),
          ),
        ]),
        AutoScalingRoleArn: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('Role ARN used for configuring the auto scaling policy.')),
        ]),
        ScalingPolicies: v.intersect([
          AutoScalingPolicyDescriptionListSchema,
          v.pipe(v.any(), v.description('Information about the scaling policies.')),
        ]),
      }),
    ),
    v.description(
      'Represents the auto scaling settings for a global table or global secondary index.',
    ),
  ),
  v.metadata({ ref: 'AutoScalingSettingsDescription' }),
)

export type AutoScalingSettingsDescription = v.InferOutput<
  typeof AutoScalingSettingsDescriptionSchema
>

export const ReplicaGlobalSecondaryIndexSettingsDescriptionSchema = v.pipe(
  v.pipe(
    v.object({
      IndexName: v.intersect([
        IndexNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the global secondary index. The name must be unique among all other indexes on this table.',
          ),
        ),
      ]),
      IndexStatus: v.optional(
        v.intersect([
          IndexStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p> The current status of the global secondary index:</p> <ul> <li> <p> <code>CREATING</code> - The global secondary index is being created.</p> </li> <li> <p> <code>UPDATING</code> - The global secondary index is being updated.</p> </li> <li> <p> <code>DELETING</code> - The global secondary index is being deleted.</p> </li> <li> <p> <code>ACTIVE</code> - The global secondary index is ready for use.</p> </li> </ul>',
            ),
          ),
        ]),
      ),
      ProvisionedReadCapacityUnits: v.optional(
        v.intersect([
          PositiveLongObjectSchema,
          v.pipe(
            v.any(),
            v.description(
              'The maximum number of strongly consistent reads consumed per second before DynamoDB returns a <code>ThrottlingException</code>.',
            ),
          ),
        ]),
      ),
      ProvisionedReadCapacityAutoScalingSettings: v.optional(
        v.intersect([
          AutoScalingSettingsDescriptionSchema,
          v.pipe(
            v.any(),
            v.description(
              "Auto scaling settings for a global secondary index replica's read capacity units.",
            ),
          ),
        ]),
      ),
      ProvisionedWriteCapacityUnits: v.optional(
        v.intersect([
          PositiveLongObjectSchema,
          v.pipe(
            v.any(),
            v.description(
              'The maximum number of writes consumed per second before DynamoDB returns a <code>ThrottlingException</code>.',
            ),
          ),
        ]),
      ),
      ProvisionedWriteCapacityAutoScalingSettings: v.optional(
        v.intersect([
          AutoScalingSettingsDescriptionSchema,
          v.pipe(
            v.any(),
            v.description(
              "Auto scaling settings for a global secondary index replica's write capacity units.",
            ),
          ),
        ]),
      ),
    }),
    v.description('Represents the properties of a global secondary index.'),
  ),
  v.metadata({ ref: 'ReplicaGlobalSecondaryIndexSettingsDescription' }),
)

export type ReplicaGlobalSecondaryIndexSettingsDescription = v.InferOutput<
  typeof ReplicaGlobalSecondaryIndexSettingsDescriptionSchema
>

export const ReplicaGlobalSecondaryIndexSettingsDescriptionListSchema = v.pipe(
  v.array(ReplicaGlobalSecondaryIndexSettingsDescriptionSchema),
  v.metadata({ ref: 'ReplicaGlobalSecondaryIndexSettingsDescriptionList' }),
)

export type ReplicaGlobalSecondaryIndexSettingsDescriptionList = v.InferOutput<
  typeof ReplicaGlobalSecondaryIndexSettingsDescriptionListSchema
>

export const ReplicaSettingsDescriptionSchema = v.pipe(
  v.pipe(
    v.object({
      RegionName: v.intersect([
        RegionNameSchema,
        v.pipe(v.any(), v.description('The Region name of the replica.')),
      ]),
      ReplicaStatus: v.optional(
        v.intersect([
          ReplicaStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The current state of the Region:</p> <ul> <li> <p> <code>CREATING</code> - The Region is being created.</p> </li> <li> <p> <code>UPDATING</code> - The Region is being updated.</p> </li> <li> <p> <code>DELETING</code> - The Region is being deleted.</p> </li> <li> <p> <code>ACTIVE</code> - The Region is ready for use.</p> </li> </ul>',
            ),
          ),
        ]),
      ),
      ReplicaBillingModeSummary: v.optional(
        v.intersect([
          BillingModeSummarySchema,
          v.pipe(v.any(), v.description('The read/write capacity mode of the replica.')),
        ]),
      ),
      ReplicaProvisionedReadCapacityUnits: v.optional(
        v.intersect([
          NonNegativeLongObjectSchema,
          v.pipe(
            v.any(),
            v.description(
              'The maximum number of strongly consistent reads consumed per second before DynamoDB returns a <code>ThrottlingException</code>. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/WorkingWithTables.html#ProvisionedThroughput">Specifying Read and Write Requirements</a> in the <i>Amazon DynamoDB Developer Guide</i>. ',
            ),
          ),
        ]),
      ),
      ReplicaProvisionedReadCapacityAutoScalingSettings: v.optional(
        v.intersect([
          AutoScalingSettingsDescriptionSchema,
          v.pipe(
            v.any(),
            v.description(
              "Auto scaling settings for a global table replica's read capacity units.",
            ),
          ),
        ]),
      ),
      ReplicaProvisionedWriteCapacityUnits: v.optional(
        v.intersect([
          NonNegativeLongObjectSchema,
          v.pipe(
            v.any(),
            v.description(
              'The maximum number of writes consumed per second before DynamoDB returns a <code>ThrottlingException</code>. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/WorkingWithTables.html#ProvisionedThroughput">Specifying Read and Write Requirements</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
            ),
          ),
        ]),
      ),
      ReplicaProvisionedWriteCapacityAutoScalingSettings: v.optional(
        v.intersect([
          AutoScalingSettingsDescriptionSchema,
          v.pipe(
            v.any(),
            v.description(
              "Auto scaling settings for a global table replica's write capacity units.",
            ),
          ),
        ]),
      ),
      ReplicaGlobalSecondaryIndexSettings: v.optional(
        v.intersect([
          ReplicaGlobalSecondaryIndexSettingsDescriptionListSchema,
          v.pipe(
            v.any(),
            v.description('Replica global secondary index settings for the global table.'),
          ),
        ]),
      ),
      ReplicaTableClassSummary: v.optional(TableClassSummarySchema),
    }),
    v.description('Represents the properties of a replica.'),
  ),
  v.metadata({ ref: 'ReplicaSettingsDescription' }),
)

export type ReplicaSettingsDescription = v.InferOutput<typeof ReplicaSettingsDescriptionSchema>

export const ReplicaSettingsDescriptionListSchema = v.pipe(
  v.array(ReplicaSettingsDescriptionSchema),
  v.metadata({ ref: 'ReplicaSettingsDescriptionList' }),
)

export type ReplicaSettingsDescriptionList = v.InferOutput<
  typeof ReplicaSettingsDescriptionListSchema
>

export const DescribeGlobalTableSettingsOutputSchema = v.pipe(
  v.partial(
    v.object({
      GlobalTableName: v.intersect([
        TableNameSchema,
        v.pipe(v.any(), v.description('The name of the global table.')),
      ]),
      ReplicaSettings: v.intersect([
        ReplicaSettingsDescriptionListSchema,
        v.pipe(v.any(), v.description('The Region-specific settings for the global table.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeGlobalTableSettingsOutput' }),
)

export type DescribeGlobalTableSettingsOutput = v.InferOutput<
  typeof DescribeGlobalTableSettingsOutputSchema
>

export const DescribeGlobalTableSettingsInputSchema = v.pipe(
  v.object({
    GlobalTableName: v.intersect([
      TableNameSchema,
      v.pipe(v.any(), v.description('The name of the global table to describe.')),
    ]),
  }),
  v.metadata({ ref: 'DescribeGlobalTableSettingsInput' }),
)

export type DescribeGlobalTableSettingsInput = v.InferOutput<
  typeof DescribeGlobalTableSettingsInputSchema
>

export const ImportArnSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(37), v.maxCodePoints(1024)),
  v.metadata({ ref: 'ImportArn' }),
)

export type ImportArn = v.InferOutput<typeof ImportArnSchema>

export const ImportStatusSchema = v.pipe(
  v.picklist(['IN_PROGRESS', 'COMPLETED', 'CANCELLING', 'CANCELLED', 'FAILED']),
  v.metadata({ ref: 'ImportStatus' }),
)

export type ImportStatus = v.InferOutput<typeof ImportStatusSchema>

export const S3BucketSourceSchema = v.pipe(
  v.pipe(
    v.object({
      S3BucketOwner: v.optional(
        v.intersect([
          S3BucketOwnerSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The account number of the S3 bucket that is being imported from. If the bucket is owned by the requester this is optional. ',
            ),
          ),
        ]),
      ),
      S3Bucket: v.intersect([
        S3BucketSchema,
        v.pipe(v.any(), v.description(' The S3 bucket that is being imported from. ')),
      ]),
      S3KeyPrefix: v.optional(
        v.intersect([
          S3PrefixSchema,
          v.pipe(
            v.any(),
            v.description(' The key prefix shared by all S3 Objects that are being imported. '),
          ),
        ]),
      ),
    }),
    v.description(' The S3 bucket that is being imported from. '),
  ),
  v.metadata({ ref: 'S3BucketSource' }),
)

export type S3BucketSource = v.InferOutput<typeof S3BucketSourceSchema>

export const ErrorCountSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0)),
  v.metadata({ ref: 'ErrorCount' }),
)

export type ErrorCount = v.InferOutput<typeof ErrorCountSchema>

export const CloudWatchLogGroupArnSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
  v.metadata({ ref: 'CloudWatchLogGroupArn' }),
)

export type CloudWatchLogGroupArn = v.InferOutput<typeof CloudWatchLogGroupArnSchema>

export const InputFormatSchema = v.pipe(
  v.picklist(['DYNAMODB_JSON', 'ION', 'CSV']),
  v.metadata({ ref: 'InputFormat' }),
)

export type InputFormat = v.InferOutput<typeof InputFormatSchema>

export const CsvDelimiterSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[,;:|\t ]/), v.codePoints(1)),
  v.metadata({ ref: 'CsvDelimiter' }),
)

export type CsvDelimiter = v.InferOutput<typeof CsvDelimiterSchema>

export const CsvHeaderSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/[\x20-\x21\x23-\x2B\x2D-\x7E]*/),
    v.minCodePoints(1),
    v.maxCodePoints(65536),
  ),
  v.metadata({ ref: 'CsvHeader' }),
)

export type CsvHeader = v.InferOutput<typeof CsvHeaderSchema>

export const CsvHeaderListSchema = v.pipe(
  v.pipe(v.array(CsvHeaderSchema), v.minLength(1), v.maxLength(255)),
  v.metadata({ ref: 'CsvHeaderList' }),
)

export type CsvHeaderList = v.InferOutput<typeof CsvHeaderListSchema>

export const CsvOptionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Delimiter: v.intersect([
          CsvDelimiterSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The delimiter used for separating items in the CSV file being imported. ',
            ),
          ),
        ]),
        HeaderList: v.intersect([
          CsvHeaderListSchema,
          v.pipe(
            v.any(),
            v.description(
              ' List of the headers used to specify a common header for all source CSV files being imported. If this field is specified then the first line of each CSV file is treated as data instead of the header. If this field is not specified the the first line of each CSV file is treated as the header. ',
            ),
          ),
        ]),
      }),
    ),
    v.description(' Processing options for the CSV file being imported. '),
  ),
  v.metadata({ ref: 'CsvOptions' }),
)

export type CsvOptions = v.InferOutput<typeof CsvOptionsSchema>

export const InputFormatOptionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Csv: v.intersect([
          CsvOptionsSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The options for imported source files in CSV format. The values are Delimiter and HeaderList. ',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      ' The format options for the data that was imported into the target table. There is one value, CsvOption.',
    ),
  ),
  v.metadata({ ref: 'InputFormatOptions' }),
)

export type InputFormatOptions = v.InferOutput<typeof InputFormatOptionsSchema>

export const InputCompressionTypeSchema = v.pipe(
  v.picklist(['GZIP', 'ZSTD', 'NONE']),
  v.metadata({ ref: 'InputCompressionType' }),
)

export type InputCompressionType = v.InferOutput<typeof InputCompressionTypeSchema>

export const TableCreationParametersSchema = v.pipe(
  v.pipe(
    v.object({
      TableName: v.intersect([
        TableNameSchema,
        v.pipe(
          v.any(),
          v.description(' The name of the table created as part of the import operation. '),
        ),
      ]),
      AttributeDefinitions: v.intersect([
        AttributeDefinitionsSchema,
        v.pipe(
          v.any(),
          v.description(' The attributes of the table created as part of the import operation. '),
        ),
      ]),
      KeySchema: v.intersect([
        KeySchemaSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The primary key and option sort key of the table created as part of the import operation. ',
          ),
        ),
      ]),
      BillingMode: v.optional(
        v.intersect([
          BillingModeSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The billing mode for provisioning the table created as part of the import operation. ',
            ),
          ),
        ]),
      ),
      ProvisionedThroughput: v.optional(ProvisionedThroughputSchema),
      SSESpecification: v.optional(SSESpecificationSchema),
      GlobalSecondaryIndexes: v.optional(
        v.intersect([
          GlobalSecondaryIndexListSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The Global Secondary Indexes (GSI) of the table to be created as part of the import operation. ',
            ),
          ),
        ]),
      ),
    }),
    v.description(' The parameters for the table created as part of the import operation. '),
  ),
  v.metadata({ ref: 'TableCreationParameters' }),
)

export type TableCreationParameters = v.InferOutput<typeof TableCreationParametersSchema>

export const ImportStartTimeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'ImportStartTime' }),
)

export type ImportStartTime = v.InferOutput<typeof ImportStartTimeSchema>

export const ImportEndTimeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'ImportEndTime' }),
)

export type ImportEndTime = v.InferOutput<typeof ImportEndTimeSchema>

export const ProcessedItemCountSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0)),
  v.metadata({ ref: 'ProcessedItemCount' }),
)

export type ProcessedItemCount = v.InferOutput<typeof ProcessedItemCountSchema>

export const ImportedItemCountSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0)),
  v.metadata({ ref: 'ImportedItemCount' }),
)

export type ImportedItemCount = v.InferOutput<typeof ImportedItemCountSchema>

export const ImportTableDescriptionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ImportArn: v.intersect([
          ImportArnSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The Amazon Resource Number (ARN) corresponding to the import request. ',
            ),
          ),
        ]),
        ImportStatus: v.intersect([
          ImportStatusSchema,
          v.pipe(v.any(), v.description(' The status of the import. ')),
        ]),
        TableArn: v.intersect([
          TableArnSchema,
          v.pipe(
            v.any(),
            v.description(' The Amazon Resource Number (ARN) of the table being imported into. '),
          ),
        ]),
        TableId: v.intersect([
          TableIdSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The table id corresponding to the table created by import table process. ',
            ),
          ),
        ]),
        ClientToken: v.intersect([
          ClientTokenSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The client token that was provided for the import task. Reusing the client token on retry makes a call to <code>ImportTable</code> idempotent. ',
            ),
          ),
        ]),
        S3BucketSource: v.intersect([
          S3BucketSourceSchema,
          v.pipe(
            v.any(),
            v.description(
              ' Values for the S3 bucket the source file is imported from. Includes bucket name (required), key prefix (optional) and bucket account owner ID (optional). ',
            ),
          ),
        ]),
        ErrorCount: v.intersect([
          ErrorCountSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The number of errors occurred on importing the source file into the target table. ',
            ),
          ),
        ]),
        CloudWatchLogGroupArn: v.intersect([
          CloudWatchLogGroupArnSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The Amazon Resource Number (ARN) of the Cloudwatch Log Group associated with the target table. ',
            ),
          ),
        ]),
        InputFormat: v.intersect([
          InputFormatSchema,
          v.pipe(
            v.any(),
            v.description(' The format of the source data going into the target table. '),
          ),
        ]),
        InputFormatOptions: v.intersect([
          InputFormatOptionsSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The format options for the data that was imported into the target table. There is one value, CsvOption. ',
            ),
          ),
        ]),
        InputCompressionType: v.intersect([
          InputCompressionTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The compression options for the data that has been imported into the target table. The values are NONE, GZIP, or ZSTD. ',
            ),
          ),
        ]),
        TableCreationParameters: v.intersect([
          TableCreationParametersSchema,
          v.pipe(
            v.any(),
            v.description(' The parameters for the new table that is being imported into. '),
          ),
        ]),
        StartTime: v.intersect([
          ImportStartTimeSchema,
          v.pipe(v.any(), v.description(' The time when this import task started. ')),
        ]),
        EndTime: v.intersect([
          ImportEndTimeSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The time at which the creation of the table associated with this import task completed. ',
            ),
          ),
        ]),
        ProcessedSizeBytes: v.intersect([
          LongObjectSchema,
          v.pipe(
            v.any(),
            v.description(' The total size of data processed from the source file, in Bytes. '),
          ),
        ]),
        ProcessedItemCount: v.intersect([
          ProcessedItemCountSchema,
          v.pipe(
            v.any(),
            v.description(' The total number of items processed from the source file. '),
          ),
        ]),
        ImportedItemCount: v.intersect([
          ImportedItemCountSchema,
          v.pipe(
            v.any(),
            v.description(' The number of items successfully imported into the new table. '),
          ),
        ]),
        FailureCode: v.intersect([
          FailureCodeSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The error code corresponding to the failure that the import job ran into during execution. ',
            ),
          ),
        ]),
        FailureMessage: v.intersect([
          FailureMessageSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The error message corresponding to the failure that the import job ran into during execution. ',
            ),
          ),
        ]),
      }),
    ),
    v.description(' Represents the properties of the table being imported into. '),
  ),
  v.metadata({ ref: 'ImportTableDescription' }),
)

export type ImportTableDescription = v.InferOutput<typeof ImportTableDescriptionSchema>

export const DescribeImportOutputSchema = v.pipe(
  v.object({
    ImportTableDescription: v.intersect([
      ImportTableDescriptionSchema,
      v.pipe(
        v.any(),
        v.description(
          ' Represents the properties of the table created for the import, and parameters of the import. The import parameters include import status, how many items were processed, and how many errors were encountered. ',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DescribeImportOutput' }),
)

export type DescribeImportOutput = v.InferOutput<typeof DescribeImportOutputSchema>

export const DescribeImportInputSchema = v.pipe(
  v.object({
    ImportArn: v.intersect([
      ImportArnSchema,
      v.pipe(
        v.any(),
        v.description(
          " The Amazon Resource Name (ARN) associated with the table you're importing to. ",
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DescribeImportInput' }),
)

export type DescribeImportInput = v.InferOutput<typeof DescribeImportInputSchema>

export const ImportNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ImportNotFoundException' }),
)

export type ImportNotFoundException = v.InferOutput<typeof ImportNotFoundExceptionSchema>

export const DestinationStatusSchema = v.pipe(
  v.picklist(['ENABLING', 'ACTIVE', 'DISABLING', 'DISABLED', 'ENABLE_FAILED']),
  v.metadata({ ref: 'DestinationStatus' }),
)

export type DestinationStatus = v.InferOutput<typeof DestinationStatusSchema>

export const KinesisDataStreamDestinationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        StreamArn: v.intersect([
          StreamArnSchema,
          v.pipe(v.any(), v.description('The ARN for a specific Kinesis data stream.')),
        ]),
        DestinationStatus: v.intersect([
          DestinationStatusSchema,
          v.pipe(v.any(), v.description('The current status of replication.')),
        ]),
        DestinationStatusDescription: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The human-readable string that corresponds to the replica status.'),
          ),
        ]),
      }),
    ),
    v.description('Describes a Kinesis data stream destination.'),
  ),
  v.metadata({ ref: 'KinesisDataStreamDestination' }),
)

export type KinesisDataStreamDestination = v.InferOutput<typeof KinesisDataStreamDestinationSchema>

export const KinesisDataStreamDestinationsSchema = v.pipe(
  v.array(KinesisDataStreamDestinationSchema),
  v.metadata({ ref: 'KinesisDataStreamDestinations' }),
)

export type KinesisDataStreamDestinations = v.InferOutput<
  typeof KinesisDataStreamDestinationsSchema
>

export const DescribeKinesisStreamingDestinationOutputSchema = v.pipe(
  v.partial(
    v.object({
      TableName: v.intersect([
        TableNameSchema,
        v.pipe(v.any(), v.description('The name of the table being described.')),
      ]),
      KinesisDataStreamDestinations: v.intersect([
        KinesisDataStreamDestinationsSchema,
        v.pipe(
          v.any(),
          v.description('The list of replica structures for the table being described.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeKinesisStreamingDestinationOutput' }),
)

export type DescribeKinesisStreamingDestinationOutput = v.InferOutput<
  typeof DescribeKinesisStreamingDestinationOutputSchema
>

export const DescribeKinesisStreamingDestinationInputSchema = v.pipe(
  v.object({
    TableName: v.intersect([
      TableNameSchema,
      v.pipe(v.any(), v.description('The name of the table being described.')),
    ]),
  }),
  v.metadata({ ref: 'DescribeKinesisStreamingDestinationInput' }),
)

export type DescribeKinesisStreamingDestinationInput = v.InferOutput<
  typeof DescribeKinesisStreamingDestinationInputSchema
>

export const DescribeLimitsOutputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AccountMaxReadCapacityUnits: v.intersect([
          PositiveLongObjectSchema,
          v.pipe(
            v.any(),
            v.description(
              'The maximum total read capacity units that your account allows you to provision across all of your tables in this Region.',
            ),
          ),
        ]),
        AccountMaxWriteCapacityUnits: v.intersect([
          PositiveLongObjectSchema,
          v.pipe(
            v.any(),
            v.description(
              'The maximum total write capacity units that your account allows you to provision across all of your tables in this Region.',
            ),
          ),
        ]),
        TableMaxReadCapacityUnits: v.intersect([
          PositiveLongObjectSchema,
          v.pipe(
            v.any(),
            v.description(
              'The maximum read capacity units that your account allows you to provision for a new table that you are creating in this Region, including the read capacity units provisioned for its global secondary indexes (GSIs).',
            ),
          ),
        ]),
        TableMaxWriteCapacityUnits: v.intersect([
          PositiveLongObjectSchema,
          v.pipe(
            v.any(),
            v.description(
              'The maximum write capacity units that your account allows you to provision for a new table that you are creating in this Region, including the write capacity units provisioned for its global secondary indexes (GSIs).',
            ),
          ),
        ]),
      }),
    ),
    v.description('Represents the output of a <code>DescribeLimits</code> operation.'),
    v.metadata({
      examples: [
        {
          AccountMaxReadCapacityUnits: 20000,
          AccountMaxWriteCapacityUnits: 20000,
          TableMaxReadCapacityUnits: 10000,
          TableMaxWriteCapacityUnits: 10000,
        },
      ],
    }),
  ),
  v.metadata({ ref: 'DescribeLimitsOutput' }),
)

export type DescribeLimitsOutput = v.InferOutput<typeof DescribeLimitsOutputSchema>

export const DescribeLimitsInputSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(
      'Represents the input of a <code>DescribeLimits</code> operation. Has no content.',
    ),
  ),
  v.metadata({ ref: 'DescribeLimitsInput' }),
)

export type DescribeLimitsInput = v.InferOutput<typeof DescribeLimitsInputSchema>

export const DescribeTableOutputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Table: v.intersect([
          TableDescriptionSchema,
          v.pipe(v.any(), v.description('The properties of the table.')),
        ]),
      }),
    ),
    v.description('Represents the output of a <code>DescribeTable</code> operation.'),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'DescribeTableOutput' }),
)

export type DescribeTableOutput = v.InferOutput<typeof DescribeTableOutputSchema>

export const DescribeTableInputSchema = v.pipe(
  v.pipe(
    v.object({
      TableName: v.intersect([
        TableNameSchema,
        v.pipe(v.any(), v.description('The name of the table to describe.')),
      ]),
    }),
    v.description('Represents the input of a <code>DescribeTable</code> operation.'),
  ),
  v.metadata({ ref: 'DescribeTableInput' }),
)

export type DescribeTableInput = v.InferOutput<typeof DescribeTableInputSchema>

export const ReplicaGlobalSecondaryIndexAutoScalingDescriptionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        IndexName: v.intersect([
          IndexNameSchema,
          v.pipe(v.any(), v.description('The name of the global secondary index.')),
        ]),
        IndexStatus: v.intersect([
          IndexStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The current state of the replica global secondary index:</p> <ul> <li> <p> <code>CREATING</code> - The index is being created.</p> </li> <li> <p> <code>UPDATING</code> - The table/index configuration is being updated. The table/index remains available for data operations when <code>UPDATING</code> </p> </li> <li> <p> <code>DELETING</code> - The index is being deleted.</p> </li> <li> <p> <code>ACTIVE</code> - The index is ready for use.</p> </li> </ul>',
            ),
          ),
        ]),
        ProvisionedReadCapacityAutoScalingSettings: AutoScalingSettingsDescriptionSchema,
        ProvisionedWriteCapacityAutoScalingSettings: AutoScalingSettingsDescriptionSchema,
      }),
    ),
    v.description(
      'Represents the auto scaling configuration for a replica global secondary index.',
    ),
  ),
  v.metadata({ ref: 'ReplicaGlobalSecondaryIndexAutoScalingDescription' }),
)

export type ReplicaGlobalSecondaryIndexAutoScalingDescription = v.InferOutput<
  typeof ReplicaGlobalSecondaryIndexAutoScalingDescriptionSchema
>

export const ReplicaGlobalSecondaryIndexAutoScalingDescriptionListSchema = v.pipe(
  v.array(ReplicaGlobalSecondaryIndexAutoScalingDescriptionSchema),
  v.metadata({ ref: 'ReplicaGlobalSecondaryIndexAutoScalingDescriptionList' }),
)

export type ReplicaGlobalSecondaryIndexAutoScalingDescriptionList = v.InferOutput<
  typeof ReplicaGlobalSecondaryIndexAutoScalingDescriptionListSchema
>

export const ReplicaAutoScalingDescriptionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        RegionName: v.intersect([
          RegionNameSchema,
          v.pipe(v.any(), v.description('The Region where the replica exists.')),
        ]),
        GlobalSecondaryIndexes: v.intersect([
          ReplicaGlobalSecondaryIndexAutoScalingDescriptionListSchema,
          v.pipe(
            v.any(),
            v.description('Replica-specific global secondary index auto scaling settings.'),
          ),
        ]),
        ReplicaProvisionedReadCapacityAutoScalingSettings: AutoScalingSettingsDescriptionSchema,
        ReplicaProvisionedWriteCapacityAutoScalingSettings: AutoScalingSettingsDescriptionSchema,
        ReplicaStatus: v.intersect([
          ReplicaStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The current state of the replica:</p> <ul> <li> <p> <code>CREATING</code> - The replica is being created.</p> </li> <li> <p> <code>UPDATING</code> - The replica is being updated.</p> </li> <li> <p> <code>DELETING</code> - The replica is being deleted.</p> </li> <li> <p> <code>ACTIVE</code> - The replica is ready for use.</p> </li> </ul>',
            ),
          ),
        ]),
      }),
    ),
    v.description('Represents the auto scaling settings of the replica.'),
  ),
  v.metadata({ ref: 'ReplicaAutoScalingDescription' }),
)

export type ReplicaAutoScalingDescription = v.InferOutput<
  typeof ReplicaAutoScalingDescriptionSchema
>

export const ReplicaAutoScalingDescriptionListSchema = v.pipe(
  v.array(ReplicaAutoScalingDescriptionSchema),
  v.metadata({ ref: 'ReplicaAutoScalingDescriptionList' }),
)

export type ReplicaAutoScalingDescriptionList = v.InferOutput<
  typeof ReplicaAutoScalingDescriptionListSchema
>

export const TableAutoScalingDescriptionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        TableName: v.intersect([
          TableNameSchema,
          v.pipe(v.any(), v.description('The name of the table.')),
        ]),
        TableStatus: v.intersect([
          TableStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The current state of the table:</p> <ul> <li> <p> <code>CREATING</code> - The table is being created.</p> </li> <li> <p> <code>UPDATING</code> - The table is being updated.</p> </li> <li> <p> <code>DELETING</code> - The table is being deleted.</p> </li> <li> <p> <code>ACTIVE</code> - The table is ready for use.</p> </li> </ul>',
            ),
          ),
        ]),
        Replicas: v.intersect([
          ReplicaAutoScalingDescriptionListSchema,
          v.pipe(v.any(), v.description('Represents replicas of the global table.')),
        ]),
      }),
    ),
    v.description('Represents the auto scaling configuration for a global table.'),
  ),
  v.metadata({ ref: 'TableAutoScalingDescription' }),
)

export type TableAutoScalingDescription = v.InferOutput<typeof TableAutoScalingDescriptionSchema>

export const DescribeTableReplicaAutoScalingOutputSchema = v.pipe(
  v.partial(
    v.object({
      TableAutoScalingDescription: v.intersect([
        TableAutoScalingDescriptionSchema,
        v.pipe(v.any(), v.description('Represents the auto scaling properties of the table.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeTableReplicaAutoScalingOutput' }),
)

export type DescribeTableReplicaAutoScalingOutput = v.InferOutput<
  typeof DescribeTableReplicaAutoScalingOutputSchema
>

export const DescribeTableReplicaAutoScalingInputSchema = v.pipe(
  v.object({
    TableName: v.intersect([
      TableNameSchema,
      v.pipe(v.any(), v.description('The name of the table.')),
    ]),
  }),
  v.metadata({ ref: 'DescribeTableReplicaAutoScalingInput' }),
)

export type DescribeTableReplicaAutoScalingInput = v.InferOutput<
  typeof DescribeTableReplicaAutoScalingInputSchema
>

export const DescribeTimeToLiveOutputSchema = v.pipe(
  v.partial(
    v.object({
      TimeToLiveDescription: v.intersect([
        TimeToLiveDescriptionSchema,
        v.pipe(v.any(), v.description('<p/>')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeTimeToLiveOutput' }),
)

export type DescribeTimeToLiveOutput = v.InferOutput<typeof DescribeTimeToLiveOutputSchema>

export const DescribeTimeToLiveInputSchema = v.pipe(
  v.object({
    TableName: v.intersect([
      TableNameSchema,
      v.pipe(v.any(), v.description('The name of the table to be described.')),
    ]),
  }),
  v.metadata({ ref: 'DescribeTimeToLiveInput' }),
)

export type DescribeTimeToLiveInput = v.InferOutput<typeof DescribeTimeToLiveInputSchema>

export const KinesisStreamingDestinationOutputSchema = v.pipe(
  v.partial(
    v.object({
      TableName: v.intersect([
        TableNameSchema,
        v.pipe(v.any(), v.description('The name of the table being modified.')),
      ]),
      StreamArn: v.intersect([
        StreamArnSchema,
        v.pipe(v.any(), v.description('The ARN for the specific Kinesis data stream.')),
      ]),
      DestinationStatus: v.intersect([
        DestinationStatusSchema,
        v.pipe(v.any(), v.description('The current status of the replication.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'KinesisStreamingDestinationOutput' }),
)

export type KinesisStreamingDestinationOutput = v.InferOutput<
  typeof KinesisStreamingDestinationOutputSchema
>

export const KinesisStreamingDestinationInputSchema = v.pipe(
  v.object({
    TableName: v.intersect([
      TableNameSchema,
      v.pipe(v.any(), v.description('The name of the DynamoDB table.')),
    ]),
    StreamArn: v.intersect([
      StreamArnSchema,
      v.pipe(v.any(), v.description('The ARN for a Kinesis data stream.')),
    ]),
  }),
  v.metadata({ ref: 'KinesisStreamingDestinationInput' }),
)

export type KinesisStreamingDestinationInput = v.InferOutput<
  typeof KinesisStreamingDestinationInputSchema
>

export const PartiQLNextTokenSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32768)),
  v.metadata({ ref: 'PartiQLNextToken' }),
)

export type PartiQLNextToken = v.InferOutput<typeof PartiQLNextTokenSchema>

export const ExecuteStatementOutputSchema = v.pipe(
  v.partial(
    v.object({
      Items: v.intersect([
        ItemListSchema,
        v.pipe(
          v.any(),
          v.description(
            'If a read operation was used, this property will contain the result of the read operation; a map of attribute names and their values. For the write operations this value will be empty.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        PartiQLNextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the response of a read request exceeds the response payload limit DynamoDB will set this value in the response. If set, you can use that this value in the subsequent request to get the remaining results.',
          ),
        ),
      ]),
      ConsumedCapacity: ConsumedCapacitySchema,
      LastEvaluatedKey: v.intersect([
        KeySchema,
        v.pipe(
          v.any(),
          v.description(
            'The primary key of the item where the operation stopped, inclusive of the previous result set. Use this value to start a new operation, excluding this value in the new request. If <code>LastEvaluatedKey</code> is empty, then the "last page" of results has been processed and there is no more data to be retrieved. If <code>LastEvaluatedKey</code> is not empty, it does not necessarily mean that there is more data in the result set. The only way to know when you have reached the end of the result set is when <code>LastEvaluatedKey</code> is empty. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ExecuteStatementOutput' }),
)

export type ExecuteStatementOutput = v.InferOutput<typeof ExecuteStatementOutputSchema>

export const PositiveIntegerObjectSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1)),
  v.metadata({ ref: 'PositiveIntegerObject' }),
)

export type PositiveIntegerObject = v.InferOutput<typeof PositiveIntegerObjectSchema>

export const ExecuteStatementInputSchema = v.pipe(
  v.object({
    Statement: v.intersect([
      PartiQLStatementSchema,
      v.pipe(v.any(), v.description('The PartiQL statement representing the operation to run.')),
    ]),
    Parameters: v.optional(
      v.intersect([
        PreparedStatementParametersSchema,
        v.pipe(v.any(), v.description('The parameters for the PartiQL statement, if any.')),
      ]),
    ),
    ConsistentRead: v.optional(
      v.intersect([
        ConsistentReadSchema,
        v.pipe(
          v.any(),
          v.description(
            'The consistency of a read operation. If set to <code>true</code>, then a strongly consistent read is used; otherwise, an eventually consistent read is used.',
          ),
        ),
      ]),
    ),
    NextToken: v.optional(
      v.intersect([
        PartiQLNextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'Set this value to get remaining results, if <code>NextToken</code> was returned in the statement response.',
          ),
        ),
      ]),
    ),
    ReturnConsumedCapacity: v.optional(ReturnConsumedCapacitySchema),
    Limit: v.optional(
      v.intersect([
        PositiveIntegerObjectSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of items to evaluate (not necessarily the number of matching items). If DynamoDB processes the number of items up to the limit while processing the results, it stops the operation and returns the matching values up to that point, along with a key in <code>LastEvaluatedKey</code> to apply in a subsequent operation so you can pick up where you left off. Also, if the processed dataset size exceeds 1 MB before DynamoDB reaches this limit, it stops the operation and returns the matching values up to the limit, and a key in <code>LastEvaluatedKey</code> to apply in a subsequent operation to continue the operation. ',
          ),
        ),
      ]),
    ),
    ReturnValuesOnConditionCheckFailure: v.optional(
      v.intersect([
        ReturnValuesOnConditionCheckFailureSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An optional parameter that returns the item attributes for an <code>ExecuteStatement</code> operation that failed a condition check.</p> <p>There is no additional cost associated with requesting a return value aside from the small network and processing overhead of receiving a larger response. No read capacity units are consumed.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ExecuteStatementInput' }),
)

export type ExecuteStatementInput = v.InferOutput<typeof ExecuteStatementInputSchema>

export const DuplicateItemExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'DuplicateItemException' }),
)

export type DuplicateItemException = v.InferOutput<typeof DuplicateItemExceptionSchema>

export const ItemResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Item: v.intersect([
          AttributeMapSchema,
          v.pipe(
            v.any(),
            v.description('Map of attribute data consisting of the data type and attribute value.'),
          ),
        ]),
      }),
    ),
    v.description('Details for the requested item.'),
  ),
  v.metadata({ ref: 'ItemResponse' }),
)

export type ItemResponse = v.InferOutput<typeof ItemResponseSchema>

export const ItemResponseListSchema = v.pipe(
  v.pipe(v.array(ItemResponseSchema), v.minLength(1), v.maxLength(100)),
  v.metadata({ ref: 'ItemResponseList' }),
)

export type ItemResponseList = v.InferOutput<typeof ItemResponseListSchema>

export const ExecuteTransactionOutputSchema = v.pipe(
  v.partial(
    v.object({
      Responses: v.intersect([
        ItemResponseListSchema,
        v.pipe(v.any(), v.description('The response to a PartiQL transaction.')),
      ]),
      ConsumedCapacity: v.intersect([
        ConsumedCapacityMultipleSchema,
        v.pipe(
          v.any(),
          v.description(
            'The capacity units consumed by the entire operation. The values of the list are ordered according to the ordering of the statements.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ExecuteTransactionOutput' }),
)

export type ExecuteTransactionOutput = v.InferOutput<typeof ExecuteTransactionOutputSchema>

export const ParameterizedStatementSchema = v.pipe(
  v.pipe(
    v.object({
      Statement: v.intersect([
        PartiQLStatementSchema,
        v.pipe(v.any(), v.description(' A PartiQL statment that uses parameters. ')),
      ]),
      Parameters: v.optional(
        v.intersect([
          PreparedStatementParametersSchema,
          v.pipe(v.any(), v.description(' The parameter values. ')),
        ]),
      ),
      ReturnValuesOnConditionCheckFailure: v.optional(
        v.intersect([
          ReturnValuesOnConditionCheckFailureSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>An optional parameter that returns the item attributes for a PartiQL <code>ParameterizedStatement</code> operation that failed a condition check.</p> <p>There is no additional cost associated with requesting a return value aside from the small network and processing overhead of receiving a larger response. No read capacity units are consumed.</p>',
            ),
          ),
        ]),
      ),
    }),
    v.description(' Represents a PartiQL statment that uses parameters. '),
  ),
  v.metadata({ ref: 'ParameterizedStatement' }),
)

export type ParameterizedStatement = v.InferOutput<typeof ParameterizedStatementSchema>

export const ParameterizedStatementsSchema = v.pipe(
  v.pipe(v.array(ParameterizedStatementSchema), v.minLength(1), v.maxLength(100)),
  v.metadata({ ref: 'ParameterizedStatements' }),
)

export type ParameterizedStatements = v.InferOutput<typeof ParameterizedStatementsSchema>

export const ClientRequestTokenSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(36)),
  v.metadata({ ref: 'ClientRequestToken' }),
)

export type ClientRequestToken = v.InferOutput<typeof ClientRequestTokenSchema>

export const ExecuteTransactionInputSchema = v.pipe(
  v.object({
    TransactStatements: v.intersect([
      ParameterizedStatementsSchema,
      v.pipe(
        v.any(),
        v.description('The list of PartiQL statements representing the transaction to run.'),
      ),
    ]),
    ClientRequestToken: v.optional(
      v.intersect([
        ClientRequestTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'Set this value to get remaining results, if <code>NextToken</code> was returned in the statement response.',
          ),
        ),
      ]),
    ),
    ReturnConsumedCapacity: v.optional(
      v.intersect([
        ReturnConsumedCapacitySchema,
        v.pipe(
          v.any(),
          v.description(
            'Determines the level of detail about either provisioned or on-demand throughput consumption that is returned in the response. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/APIReference/API_TransactGetItems.html">TransactGetItems</a> and <a href="https://docs.aws.amazon.com/amazondynamodb/latest/APIReference/API_TransactWriteItems.html">TransactWriteItems</a>.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ExecuteTransactionInput' }),
)

export type ExecuteTransactionInput = v.InferOutput<typeof ExecuteTransactionInputSchema>

export const TransactionCanceledExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'TransactionCanceledException' }),
)

export type TransactionCanceledException = v.InferOutput<typeof TransactionCanceledExceptionSchema>

export const TransactionInProgressExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'TransactionInProgressException' }),
)

export type TransactionInProgressException = v.InferOutput<
  typeof TransactionInProgressExceptionSchema
>

export const IdempotentParameterMismatchExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'IdempotentParameterMismatchException' }),
)

export type IdempotentParameterMismatchException = v.InferOutput<
  typeof IdempotentParameterMismatchExceptionSchema
>

export const ExportTableToPointInTimeOutputSchema = v.pipe(
  v.partial(
    v.object({
      ExportDescription: v.intersect([
        ExportDescriptionSchema,
        v.pipe(v.any(), v.description('Contains a description of the table export.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ExportTableToPointInTimeOutput' }),
)

export type ExportTableToPointInTimeOutput = v.InferOutput<
  typeof ExportTableToPointInTimeOutputSchema
>

export const ExportTableToPointInTimeInputSchema = v.pipe(
  v.object({
    TableArn: v.intersect([
      TableArnSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) associated with the table to export.'),
      ),
    ]),
    ExportTime: v.optional(
      v.intersect([
        ExportTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            "Time in the past from which to export table data, counted in seconds from the start of the Unix epoch. The table export will be a snapshot of the table's state at this point in time.",
          ),
        ),
      ]),
    ),
    ClientToken: v.optional(
      v.intersect([
        ClientTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Providing a <code>ClientToken</code> makes the call to <code>ExportTableToPointInTimeInput</code> idempotent, meaning that multiple identical calls have the same effect as one single call.</p> <p>A client token is valid for 8 hours after the first request that uses it is completed. After 8 hours, any request with the same client token is treated as a new request. Do not resubmit the same request with the same client token for more than 8 hours, or the result might not be idempotent.</p> <p>If you submit a request with the same client token but a change in other parameters within the 8-hour idempotency window, DynamoDB returns an <code>ImportConflictException</code>.</p>',
          ),
        ),
      ]),
    ),
    S3Bucket: v.intersect([
      S3BucketSchema,
      v.pipe(v.any(), v.description('The name of the Amazon S3 bucket to export the snapshot to.')),
    ]),
    S3BucketOwner: v.optional(
      v.intersect([
        S3BucketOwnerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the Amazon Web Services account that owns the bucket the export will be stored in.',
          ),
        ),
      ]),
    ),
    S3Prefix: v.optional(
      v.intersect([
        S3PrefixSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon S3 bucket prefix to use as the file name and path of the exported snapshot.',
          ),
        ),
      ]),
    ),
    S3SseAlgorithm: v.optional(
      v.intersect([
        S3SseAlgorithmSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Type of encryption used on the bucket where export data will be stored. Valid values for <code>S3SseAlgorithm</code> are:</p> <ul> <li> <p> <code>AES256</code> - server-side encryption with Amazon S3 managed keys</p> </li> <li> <p> <code>KMS</code> - server-side encryption with KMS managed keys</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    S3SseKmsKeyId: v.optional(
      v.intersect([
        S3SseKmsKeyIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the KMS managed key used to encrypt the S3 bucket where export data will be stored (if applicable).',
          ),
        ),
      ]),
    ),
    ExportFormat: v.optional(
      v.intersect([
        ExportFormatSchema,
        v.pipe(
          v.any(),
          v.description(
            'The format for the exported data. Valid values for <code>ExportFormat</code> are <code>DYNAMODB_JSON</code> or <code>ION</code>.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ExportTableToPointInTimeInput' }),
)

export type ExportTableToPointInTimeInput = v.InferOutput<
  typeof ExportTableToPointInTimeInputSchema
>

export const PointInTimeRecoveryUnavailableExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'PointInTimeRecoveryUnavailableException' }),
)

export type PointInTimeRecoveryUnavailableException = v.InferOutput<
  typeof PointInTimeRecoveryUnavailableExceptionSchema
>

export const InvalidExportTimeExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidExportTimeException' }),
)

export type InvalidExportTimeException = v.InferOutput<typeof InvalidExportTimeExceptionSchema>

export const ExportConflictExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ExportConflictException' }),
)

export type ExportConflictException = v.InferOutput<typeof ExportConflictExceptionSchema>

export const GetItemOutputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Item: v.intersect([
          AttributeMapSchema,
          v.pipe(
            v.any(),
            v.description(
              'A map of attribute names to <code>AttributeValue</code> objects, as specified by <code>ProjectionExpression</code>.',
            ),
          ),
        ]),
        ConsumedCapacity: v.intersect([
          ConsumedCapacitySchema,
          v.pipe(
            v.any(),
            v.description(
              'The capacity units consumed by the <code>GetItem</code> operation. The data returned includes the total provisioned throughput consumed, along with statistics for the table and any indexes involved in the operation. <code>ConsumedCapacity</code> is only returned if the <code>ReturnConsumedCapacity</code> parameter was specified. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/ProvisionedThroughput.html#ItemSizeCalculations.Reads">Provisioned Throughput</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Represents the output of a <code>GetItem</code> operation.'),
    v.metadata({
      examples: [
        {
          Item: {
            AlbumTitle: { S: 'Songs About Life' },
            Artist: { S: 'Acme Band' },
            SongTitle: { S: 'Happy Day' },
          },
        },
      ],
    }),
  ),
  v.metadata({ ref: 'GetItemOutput' }),
)

export type GetItemOutput = v.InferOutput<typeof GetItemOutputSchema>

export const GetItemInputSchema = v.pipe(
  v.pipe(
    v.object({
      TableName: v.intersect([
        TableNameSchema,
        v.pipe(v.any(), v.description('The name of the table containing the requested item.')),
      ]),
      Key: v.intersect([
        KeySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A map of attribute names to <code>AttributeValue</code> objects, representing the primary key of the item to retrieve.</p> <p>For the primary key, you must provide all of the attributes. For example, with a simple primary key, you only need to provide a value for the partition key. For a composite primary key, you must provide values for both the partition key and the sort key.</p>',
          ),
        ),
      ]),
      AttributesToGet: v.optional(
        v.intersect([
          AttributeNameListSchema,
          v.pipe(
            v.any(),
            v.description(
              'This is a legacy parameter. Use <code>ProjectionExpression</code> instead. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/LegacyConditionalParameters.AttributesToGet.html">AttributesToGet</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
            ),
          ),
        ]),
      ),
      ConsistentRead: v.optional(
        v.intersect([
          ConsistentReadSchema,
          v.pipe(
            v.any(),
            v.description(
              'Determines the read consistency model: If set to <code>true</code>, then the operation uses strongly consistent reads; otherwise, the operation uses eventually consistent reads.',
            ),
          ),
        ]),
      ),
      ReturnConsumedCapacity: v.optional(ReturnConsumedCapacitySchema),
      ProjectionExpression: v.optional(
        v.intersect([
          ProjectionExpressionSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A string that identifies one or more attributes to retrieve from the table. These attributes can include scalars, sets, or elements of a JSON document. The attributes in the expression must be separated by commas.</p> <p>If no attribute names are specified, then all attributes are returned. If any of the requested attributes are not found, they do not appear in the result.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.AccessingItemAttributes.html">Specifying Item Attributes</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
            ),
          ),
        ]),
      ),
      ExpressionAttributeNames: v.optional(
        v.intersect([
          ExpressionAttributeNameMapSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>One or more substitution tokens for attribute names in an expression. The following are some use cases for using <code>ExpressionAttributeNames</code>:</p> <ul> <li> <p>To access an attribute whose name conflicts with a DynamoDB reserved word.</p> </li> <li> <p>To create a placeholder for repeating occurrences of an attribute name in an expression.</p> </li> <li> <p>To prevent special characters in an attribute name from being misinterpreted in an expression.</p> </li> </ul> <p>Use the <b>#</b> character in an expression to dereference an attribute name. For example, consider the following attribute name:</p> <ul> <li> <p> <code>Percentile</code> </p> </li> </ul> <p>The name of this attribute conflicts with a reserved word, so it cannot be used directly in an expression. (For the complete list of reserved words, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/ReservedWords.html">Reserved Words</a> in the <i>Amazon DynamoDB Developer Guide</i>). To work around this, you could specify the following for <code>ExpressionAttributeNames</code>:</p> <ul> <li> <p> <code>{"#P":"Percentile"}</code> </p> </li> </ul> <p>You could then use this substitution in an expression, as in this example:</p> <ul> <li> <p> <code>#P = :val</code> </p> </li> </ul> <note> <p>Tokens that begin with the <b>:</b> character are <i>expression attribute values</i>, which are placeholders for the actual value at runtime.</p> </note> <p>For more information on expression attribute names, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.AccessingItemAttributes.html">Specifying Item Attributes</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
            ),
          ),
        ]),
      ),
    }),
    v.description('Represents the input of a <code>GetItem</code> operation.'),
  ),
  v.metadata({ ref: 'GetItemInput' }),
)

export type GetItemInput = v.InferOutput<typeof GetItemInputSchema>

export const ImportTableOutputSchema = v.pipe(
  v.object({
    ImportTableDescription: v.intersect([
      ImportTableDescriptionSchema,
      v.pipe(
        v.any(),
        v.description(
          ' Represents the properties of the table created for the import, and parameters of the import. The import parameters include import status, how many items were processed, and how many errors were encountered. ',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'ImportTableOutput' }),
)

export type ImportTableOutput = v.InferOutput<typeof ImportTableOutputSchema>

export const ImportTableInputSchema = v.pipe(
  v.object({
    ClientToken: v.optional(
      v.intersect([
        ClientTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Providing a <code>ClientToken</code> makes the call to <code>ImportTableInput</code> idempotent, meaning that multiple identical calls have the same effect as one single call.</p> <p>A client token is valid for 8 hours after the first request that uses it is completed. After 8 hours, any request with the same client token is treated as a new request. Do not resubmit the same request with the same client token for more than 8 hours, or the result might not be idempotent.</p> <p>If you submit a request with the same client token but a change in other parameters within the 8-hour idempotency window, DynamoDB returns an <code>IdempotentParameterMismatch</code> exception.</p>',
          ),
        ),
      ]),
    ),
    S3BucketSource: v.intersect([
      S3BucketSourceSchema,
      v.pipe(v.any(), v.description(' The S3 bucket that provides the source for the import. ')),
    ]),
    InputFormat: v.intersect([
      InputFormatSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The format of the source data. Valid values for <code>ImportFormat</code> are <code>CSV</code>, <code>DYNAMODB_JSON</code> or <code>ION</code>. ',
        ),
      ),
    ]),
    InputFormatOptions: v.optional(
      v.intersect([
        InputFormatOptionsSchema,
        v.pipe(
          v.any(),
          v.description(' Additional properties that specify how the input is formatted, '),
        ),
      ]),
    ),
    InputCompressionType: v.optional(
      v.intersect([
        InputCompressionTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Type of compression to be used on the input coming from the imported table. ',
          ),
        ),
      ]),
    ),
    TableCreationParameters: v.intersect([
      TableCreationParametersSchema,
      v.pipe(v.any(), v.description('Parameters for the table to import the data into. ')),
    ]),
  }),
  v.metadata({ ref: 'ImportTableInput' }),
)

export type ImportTableInput = v.InferOutput<typeof ImportTableInputSchema>

export const ImportConflictExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ImportConflictException' }),
)

export type ImportConflictException = v.InferOutput<typeof ImportConflictExceptionSchema>

export const BackupSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        TableName: v.intersect([
          TableNameSchema,
          v.pipe(v.any(), v.description('Name of the table.')),
        ]),
        TableId: v.intersect([
          TableIdSchema,
          v.pipe(v.any(), v.description('Unique identifier for the table.')),
        ]),
        TableArn: v.intersect([
          TableArnSchema,
          v.pipe(v.any(), v.description('ARN associated with the table.')),
        ]),
        BackupArn: v.intersect([
          BackupArnSchema,
          v.pipe(v.any(), v.description('ARN associated with the backup.')),
        ]),
        BackupName: v.intersect([
          BackupNameSchema,
          v.pipe(v.any(), v.description('Name of the specified backup.')),
        ]),
        BackupCreationDateTime: v.intersect([
          BackupCreationDateTimeSchema,
          v.pipe(v.any(), v.description('Time at which the backup was created.')),
        ]),
        BackupExpiryDateTime: v.intersect([
          DateSchema,
          v.pipe(
            v.any(),
            v.description(
              'Time at which the automatic on-demand backup created by DynamoDB will expire. This <code>SYSTEM</code> on-demand backup expires automatically 35 days after its creation.',
            ),
          ),
        ]),
        BackupStatus: v.intersect([
          BackupStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              'Backup can be in one of the following states: CREATING, ACTIVE, DELETED.',
            ),
          ),
        ]),
        BackupType: v.intersect([
          BackupTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>BackupType:</p> <ul> <li> <p> <code>USER</code> - You create and manage these using the on-demand backup feature.</p> </li> <li> <p> <code>SYSTEM</code> - If you delete a table with point-in-time recovery enabled, a <code>SYSTEM</code> backup is automatically created and is retained for 35 days (at no additional cost). System backups allow you to restore the deleted table to the state it was in just before the point of deletion. </p> </li> <li> <p> <code>AWS_BACKUP</code> - On-demand backup created by you from Backup service.</p> </li> </ul>',
            ),
          ),
        ]),
        BackupSizeBytes: v.intersect([
          BackupSizeBytesSchema,
          v.pipe(v.any(), v.description('Size of the backup in bytes.')),
        ]),
      }),
    ),
    v.description('Contains details for the backup.'),
  ),
  v.metadata({ ref: 'BackupSummary' }),
)

export type BackupSummary = v.InferOutput<typeof BackupSummarySchema>

export const BackupSummariesSchema = v.pipe(
  v.array(BackupSummarySchema),
  v.metadata({ ref: 'BackupSummaries' }),
)

export type BackupSummaries = v.InferOutput<typeof BackupSummariesSchema>

export const ListBackupsOutputSchema = v.pipe(
  v.partial(
    v.object({
      BackupSummaries: v.intersect([
        BackupSummariesSchema,
        v.pipe(v.any(), v.description('List of <code>BackupSummary</code> objects.')),
      ]),
      LastEvaluatedBackupArn: v.intersect([
        BackupArnSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> The ARN of the backup last evaluated when the current page of results was returned, inclusive of the current page of results. This value may be specified as the <code>ExclusiveStartBackupArn</code> of a new <code>ListBackups</code> operation in order to fetch the next page of results. </p> <p> If <code>LastEvaluatedBackupArn</code> is empty, then the last page of results has been processed and there are no more results to be retrieved. </p> <p> If <code>LastEvaluatedBackupArn</code> is not empty, this may or may not indicate that there is more data to be returned. All results are guaranteed to have been returned if and only if no value for <code>LastEvaluatedBackupArn</code> is returned. </p>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListBackupsOutput' }),
)

export type ListBackupsOutput = v.InferOutput<typeof ListBackupsOutputSchema>

export const BackupsInputLimitSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
  v.metadata({ ref: 'BackupsInputLimit' }),
)

export type BackupsInputLimit = v.InferOutput<typeof BackupsInputLimitSchema>

export const TimeRangeLowerBoundSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'TimeRangeLowerBound' }),
)

export type TimeRangeLowerBound = v.InferOutput<typeof TimeRangeLowerBoundSchema>

export const TimeRangeUpperBoundSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'TimeRangeUpperBound' }),
)

export type TimeRangeUpperBound = v.InferOutput<typeof TimeRangeUpperBoundSchema>

export const BackupTypeFilterSchema = v.pipe(
  v.picklist(['USER', 'SYSTEM', 'AWS_BACKUP', 'ALL']),
  v.metadata({ ref: 'BackupTypeFilter' }),
)

export type BackupTypeFilter = v.InferOutput<typeof BackupTypeFilterSchema>

export const ListBackupsInputSchema = v.pipe(
  v.partial(
    v.object({
      TableName: v.intersect([
        TableNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The backups from the table specified by <code>TableName</code> are listed. ',
          ),
        ),
      ]),
      Limit: v.intersect([
        BackupsInputLimitSchema,
        v.pipe(v.any(), v.description('Maximum number of backups to return at once.')),
      ]),
      TimeRangeLowerBound: v.intersect([
        TimeRangeLowerBoundSchema,
        v.pipe(
          v.any(),
          v.description(
            'Only backups created after this time are listed. <code>TimeRangeLowerBound</code> is inclusive.',
          ),
        ),
      ]),
      TimeRangeUpperBound: v.intersect([
        TimeRangeUpperBoundSchema,
        v.pipe(
          v.any(),
          v.description(
            'Only backups created before this time are listed. <code>TimeRangeUpperBound</code> is exclusive. ',
          ),
        ),
      ]),
      ExclusiveStartBackupArn: v.intersect([
        BackupArnSchema,
        v.pipe(
          v.any(),
          v.description(
            ' <code>LastEvaluatedBackupArn</code> is the Amazon Resource Name (ARN) of the backup last evaluated when the current page of results was returned, inclusive of the current page of results. This value may be specified as the <code>ExclusiveStartBackupArn</code> of a new <code>ListBackups</code> operation in order to fetch the next page of results. ',
          ),
        ),
      ]),
      BackupType: v.intersect([
        BackupTypeFilterSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The backups from the table specified by <code>BackupType</code> are listed.</p> <p>Where <code>BackupType</code> can be:</p> <ul> <li> <p> <code>USER</code> - On-demand backup created by you. (The default setting if no other backup types are specified.)</p> </li> <li> <p> <code>SYSTEM</code> - On-demand backup automatically created by DynamoDB.</p> </li> <li> <p> <code>ALL</code> - All types of on-demand backups (USER and SYSTEM).</p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListBackupsInput' }),
)

export type ListBackupsInput = v.InferOutput<typeof ListBackupsInputSchema>

export const ContributorInsightsSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        TableName: v.intersect([
          TableNameSchema,
          v.pipe(v.any(), v.description('Name of the table associated with the summary.')),
        ]),
        IndexName: v.intersect([
          IndexNameSchema,
          v.pipe(v.any(), v.description('Name of the index associated with the summary, if any.')),
        ]),
        ContributorInsightsStatus: v.intersect([
          ContributorInsightsStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              'Describes the current status for contributor insights for the given table and index, if applicable.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Represents a Contributor Insights summary entry.'),
  ),
  v.metadata({ ref: 'ContributorInsightsSummary' }),
)

export type ContributorInsightsSummary = v.InferOutput<typeof ContributorInsightsSummarySchema>

export const ContributorInsightsSummariesSchema = v.pipe(
  v.array(ContributorInsightsSummarySchema),
  v.metadata({ ref: 'ContributorInsightsSummaries' }),
)

export type ContributorInsightsSummaries = v.InferOutput<typeof ContributorInsightsSummariesSchema>

export const NextTokenStringSchema = v.pipe(v.string(), v.metadata({ ref: 'NextTokenString' }))

export type NextTokenString = v.InferOutput<typeof NextTokenStringSchema>

export const ListContributorInsightsOutputSchema = v.pipe(
  v.partial(
    v.object({
      ContributorInsightsSummaries: v.intersect([
        ContributorInsightsSummariesSchema,
        v.pipe(v.any(), v.description('A list of ContributorInsightsSummary.')),
      ]),
      NextToken: v.intersect([
        NextTokenStringSchema,
        v.pipe(v.any(), v.description('A token to go to the next page if there is one.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListContributorInsightsOutput' }),
)

export type ListContributorInsightsOutput = v.InferOutput<
  typeof ListContributorInsightsOutputSchema
>

export const ListContributorInsightsLimitSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.maxValue(100)),
  v.metadata({ ref: 'ListContributorInsightsLimit' }),
)

export type ListContributorInsightsLimit = v.InferOutput<typeof ListContributorInsightsLimitSchema>

export const ListContributorInsightsInputSchema = v.pipe(
  v.partial(
    v.object({
      TableName: v.intersect([
        TableNameSchema,
        v.pipe(v.any(), v.description('The name of the table.')),
      ]),
      NextToken: v.intersect([
        NextTokenStringSchema,
        v.pipe(v.any(), v.description('A token to for the desired page, if there is one.')),
      ]),
      MaxResults: v.intersect([
        ListContributorInsightsLimitSchema,
        v.pipe(v.any(), v.description('Maximum number of results to return per page.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListContributorInsightsInput' }),
)

export type ListContributorInsightsInput = v.InferOutput<typeof ListContributorInsightsInputSchema>

export const ExportSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ExportArn: v.intersect([
          ExportArnSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the export.')),
        ]),
        ExportStatus: v.intersect([
          ExportStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              'Export can be in one of the following states: IN_PROGRESS, COMPLETED, or FAILED.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Summary information about an export task.'),
  ),
  v.metadata({ ref: 'ExportSummary' }),
)

export type ExportSummary = v.InferOutput<typeof ExportSummarySchema>

export const ExportSummariesSchema = v.pipe(
  v.array(ExportSummarySchema),
  v.metadata({ ref: 'ExportSummaries' }),
)

export type ExportSummaries = v.InferOutput<typeof ExportSummariesSchema>

export const ExportNextTokenSchema = v.pipe(v.string(), v.metadata({ ref: 'ExportNextToken' }))

export type ExportNextToken = v.InferOutput<typeof ExportNextTokenSchema>

export const ListExportsOutputSchema = v.pipe(
  v.partial(
    v.object({
      ExportSummaries: v.intersect([
        ExportSummariesSchema,
        v.pipe(v.any(), v.description('A list of <code>ExportSummary</code> objects.')),
      ]),
      NextToken: v.intersect([
        ExportNextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If this value is returned, there are additional results to be displayed. To retrieve them, call <code>ListExports</code> again, with <code>NextToken</code> set to this value.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListExportsOutput' }),
)

export type ListExportsOutput = v.InferOutput<typeof ListExportsOutputSchema>

export const ListExportsMaxLimitSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(25)),
  v.metadata({ ref: 'ListExportsMaxLimit' }),
)

export type ListExportsMaxLimit = v.InferOutput<typeof ListExportsMaxLimitSchema>

export const ListExportsInputSchema = v.pipe(
  v.partial(
    v.object({
      TableArn: v.intersect([
        TableArnSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) associated with the exported table.'),
        ),
      ]),
      MaxResults: v.intersect([
        ListExportsMaxLimitSchema,
        v.pipe(v.any(), v.description('Maximum number of results to return per page.')),
      ]),
      NextToken: v.intersect([
        ExportNextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'An optional string that, if supplied, must be copied from the output of a previous call to <code>ListExports</code>. When provided in this manner, the API fetches the next page of results.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListExportsInput' }),
)

export type ListExportsInput = v.InferOutput<typeof ListExportsInputSchema>

export const GlobalTableSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        GlobalTableName: v.intersect([
          TableNameSchema,
          v.pipe(v.any(), v.description('The global table name.')),
        ]),
        ReplicationGroup: v.intersect([
          ReplicaListSchema,
          v.pipe(v.any(), v.description('The Regions where the global table has replicas.')),
        ]),
      }),
    ),
    v.description('Represents the properties of a global table.'),
  ),
  v.metadata({ ref: 'GlobalTable' }),
)

export type GlobalTable = v.InferOutput<typeof GlobalTableSchema>

export const GlobalTableListSchema = v.pipe(
  v.array(GlobalTableSchema),
  v.metadata({ ref: 'GlobalTableList' }),
)

export type GlobalTableList = v.InferOutput<typeof GlobalTableListSchema>

export const ListGlobalTablesOutputSchema = v.pipe(
  v.partial(
    v.object({
      GlobalTables: v.intersect([
        GlobalTableListSchema,
        v.pipe(v.any(), v.description('List of global table names.')),
      ]),
      LastEvaluatedGlobalTableName: v.intersect([
        TableNameSchema,
        v.pipe(v.any(), v.description('Last evaluated global table name.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListGlobalTablesOutput' }),
)

export type ListGlobalTablesOutput = v.InferOutput<typeof ListGlobalTablesOutputSchema>

export const ListGlobalTablesInputSchema = v.pipe(
  v.partial(
    v.object({
      ExclusiveStartGlobalTableName: v.intersect([
        TableNameSchema,
        v.pipe(
          v.any(),
          v.description('The first global table name that this operation will evaluate.'),
        ),
      ]),
      Limit: v.intersect([
        PositiveIntegerObjectSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The maximum number of table names to return, if the parameter is not specified DynamoDB defaults to 100.</p> <p>If the number of global tables DynamoDB finds reaches this limit, it stops the operation and returns the table names collected up to that point, with a table name in the <code>LastEvaluatedGlobalTableName</code> to apply in a subsequent operation to the <code>ExclusiveStartGlobalTableName</code> parameter.</p>',
          ),
        ),
      ]),
      RegionName: v.intersect([
        RegionNameSchema,
        v.pipe(v.any(), v.description('Lists the global tables in a specific Region.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListGlobalTablesInput' }),
)

export type ListGlobalTablesInput = v.InferOutput<typeof ListGlobalTablesInputSchema>

export const ImportSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ImportArn: v.intersect([
          ImportArnSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The Amazon Resource Number (ARN) corresponding to the import request. ',
            ),
          ),
        ]),
        ImportStatus: v.intersect([
          ImportStatusSchema,
          v.pipe(v.any(), v.description(' The status of the import operation. ')),
        ]),
        TableArn: v.intersect([
          TableArnSchema,
          v.pipe(
            v.any(),
            v.description(' The Amazon Resource Number (ARN) of the table being imported into. '),
          ),
        ]),
        S3BucketSource: v.intersect([
          S3BucketSourceSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The path and S3 bucket of the source file that is being imported. This includes the S3Bucket (required), S3KeyPrefix (optional) and S3BucketOwner (optional if the bucket is owned by the requester). ',
            ),
          ),
        ]),
        CloudWatchLogGroupArn: v.intersect([
          CloudWatchLogGroupArnSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The Amazon Resource Number (ARN) of the Cloudwatch Log Group associated with this import task. ',
            ),
          ),
        ]),
        InputFormat: v.intersect([
          InputFormatSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The format of the source data. Valid values are <code>CSV</code>, <code>DYNAMODB_JSON</code> or <code>ION</code>.',
            ),
          ),
        ]),
        StartTime: v.intersect([
          ImportStartTimeSchema,
          v.pipe(v.any(), v.description(' The time at which this import task began. ')),
        ]),
        EndTime: v.intersect([
          ImportEndTimeSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The time at which this import task ended. (Does this include the successful complete creation of the table it was imported to?) ',
            ),
          ),
        ]),
      }),
    ),
    v.description(' Summary information about the source file for the import. '),
  ),
  v.metadata({ ref: 'ImportSummary' }),
)

export type ImportSummary = v.InferOutput<typeof ImportSummarySchema>

export const ImportSummaryListSchema = v.pipe(
  v.array(ImportSummarySchema),
  v.metadata({ ref: 'ImportSummaryList' }),
)

export type ImportSummaryList = v.InferOutput<typeof ImportSummaryListSchema>

export const ImportNextTokenSchema = v.pipe(
  v.pipe(v.string(), v.regex(/([0-9a-f]{16})+/), v.minCodePoints(112), v.maxCodePoints(1024)),
  v.metadata({ ref: 'ImportNextToken' }),
)

export type ImportNextToken = v.InferOutput<typeof ImportNextTokenSchema>

export const ListImportsOutputSchema = v.pipe(
  v.partial(
    v.object({
      ImportSummaryList: v.intersect([
        ImportSummaryListSchema,
        v.pipe(v.any(), v.description(' A list of <code>ImportSummary</code> objects. ')),
      ]),
      NextToken: v.intersect([
        ImportNextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            ' If this value is returned, there are additional results to be displayed. To retrieve them, call <code>ListImports</code> again, with <code>NextToken</code> set to this value. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListImportsOutput' }),
)

export type ListImportsOutput = v.InferOutput<typeof ListImportsOutputSchema>

export const ListImportsMaxLimitSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(25)),
  v.metadata({ ref: 'ListImportsMaxLimit' }),
)

export type ListImportsMaxLimit = v.InferOutput<typeof ListImportsMaxLimitSchema>

export const ListImportsInputSchema = v.pipe(
  v.partial(
    v.object({
      TableArn: v.intersect([
        TableArnSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The Amazon Resource Name (ARN) associated with the table that was imported to. ',
          ),
        ),
      ]),
      PageSize: v.intersect([
        ListImportsMaxLimitSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The number of <code>ImportSummary </code>objects returned in a single page. ',
          ),
        ),
      ]),
      NextToken: v.intersect([
        ImportNextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            ' An optional string that, if supplied, must be copied from the output of a previous call to <code>ListImports</code>. When provided in this manner, the API fetches the next page of results. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListImportsInput' }),
)

export type ListImportsInput = v.InferOutput<typeof ListImportsInputSchema>

export const TableNameListSchema = v.pipe(
  v.array(TableNameSchema),
  v.metadata({ ref: 'TableNameList' }),
)

export type TableNameList = v.InferOutput<typeof TableNameListSchema>

export const ListTablesOutputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        TableNames: v.intersect([
          TableNameListSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The names of the tables associated with the current account at the current endpoint. The maximum size of this array is 100.</p> <p>If <code>LastEvaluatedTableName</code> also appears in the output, you can use this value as the <code>ExclusiveStartTableName</code> parameter in a subsequent <code>ListTables</code> request and obtain the next page of results.</p>',
            ),
          ),
        ]),
        LastEvaluatedTableName: v.intersect([
          TableNameSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The name of the last table in the current page of results. Use this value as the <code>ExclusiveStartTableName</code> in a new request to obtain the next page of results, until all the table names are returned.</p> <p>If you do not receive a <code>LastEvaluatedTableName</code> value in the response, this means that there are no more table names to be retrieved.</p>',
            ),
          ),
        ]),
      }),
    ),
    v.description('Represents the output of a <code>ListTables</code> operation.'),
    v.metadata({ examples: [{ TableNames: ['Forum', 'ProductCatalog', 'Reply', 'Thread'] }] }),
  ),
  v.metadata({ ref: 'ListTablesOutput' }),
)

export type ListTablesOutput = v.InferOutput<typeof ListTablesOutputSchema>

export const ListTablesInputLimitSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
  v.metadata({ ref: 'ListTablesInputLimit' }),
)

export type ListTablesInputLimit = v.InferOutput<typeof ListTablesInputLimitSchema>

export const ListTablesInputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ExclusiveStartTableName: v.intersect([
          TableNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'The first table name that this operation will evaluate. Use the value that was returned for <code>LastEvaluatedTableName</code> in a previous operation, so that you can obtain the next page of results.',
            ),
          ),
        ]),
        Limit: v.intersect([
          ListTablesInputLimitSchema,
          v.pipe(
            v.any(),
            v.description(
              'A maximum number of table names to return. If this parameter is not specified, the limit is 100.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Represents the input of a <code>ListTables</code> operation.'),
  ),
  v.metadata({ ref: 'ListTablesInput' }),
)

export type ListTablesInput = v.InferOutput<typeof ListTablesInputSchema>

export const ListTagsOfResourceOutputSchema = v.pipe(
  v.partial(
    v.object({
      Tags: v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description('The tags currently associated with the Amazon DynamoDB resource.'),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'If this value is returned, there are additional results to be displayed. To retrieve them, call ListTagsOfResource again, with NextToken set to this value.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListTagsOfResourceOutput' }),
)

export type ListTagsOfResourceOutput = v.InferOutput<typeof ListTagsOfResourceOutputSchema>

export const ResourceArnStringSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1283)),
  v.metadata({ ref: 'ResourceArnString' }),
)

export type ResourceArnString = v.InferOutput<typeof ResourceArnStringSchema>

export const ListTagsOfResourceInputSchema = v.pipe(
  v.object({
    ResourceArn: v.intersect([
      ResourceArnStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon DynamoDB resource with tags to be listed. This value is an Amazon Resource Name (ARN).',
        ),
      ),
    ]),
    NextToken: v.optional(
      v.intersect([
        NextTokenStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'An optional string that, if supplied, must be copied from the output of a previous call to ListTagOfResource. When provided in this manner, this API fetches the next page of results.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListTagsOfResourceInput' }),
)

export type ListTagsOfResourceInput = v.InferOutput<typeof ListTagsOfResourceInputSchema>

export const PutItemOutputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Attributes: v.intersect([
          AttributeMapSchema,
          v.pipe(
            v.any(),
            v.description(
              'The attribute values as they appeared before the <code>PutItem</code> operation, but only if <code>ReturnValues</code> is specified as <code>ALL_OLD</code> in the request. Each element consists of an attribute name and an attribute value.',
            ),
          ),
        ]),
        ConsumedCapacity: v.intersect([
          ConsumedCapacitySchema,
          v.pipe(
            v.any(),
            v.description(
              'The capacity units consumed by the <code>PutItem</code> operation. The data returned includes the total provisioned throughput consumed, along with statistics for the table and any indexes involved in the operation. <code>ConsumedCapacity</code> is only returned if the <code>ReturnConsumedCapacity</code> parameter was specified. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/ProvisionedThroughputIntro.html">Provisioned Throughput</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
            ),
          ),
        ]),
        ItemCollectionMetrics: v.intersect([
          ItemCollectionMetricsSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Information about item collections, if any, that were affected by the <code>PutItem</code> operation. <code>ItemCollectionMetrics</code> is only returned if the <code>ReturnItemCollectionMetrics</code> parameter was specified. If the table does not have any local secondary indexes, this information is not returned in the response.</p> <p>Each <code>ItemCollectionMetrics</code> element consists of:</p> <ul> <li> <p> <code>ItemCollectionKey</code> - The partition key value of the item collection. This is the same as the partition key value of the item itself.</p> </li> <li> <p> <code>SizeEstimateRangeGB</code> - An estimate of item collection size, in gigabytes. This value is a two-element array containing a lower bound and an upper bound for the estimate. The estimate includes the size of all the items in the table, plus the size of all attributes projected into all of the local secondary indexes on that table. Use this estimate to measure whether a local secondary index is approaching its size limit.</p> <p>The estimate is subject to change over time; therefore, do not rely on the precision or accuracy of the estimate.</p> </li> </ul>',
            ),
          ),
        ]),
      }),
    ),
    v.description('Represents the output of a <code>PutItem</code> operation.'),
    v.metadata({ examples: [{ ConsumedCapacity: { CapacityUnits: 1, TableName: 'Music' } }] }),
  ),
  v.metadata({ ref: 'PutItemOutput' }),
)

export type PutItemOutput = v.InferOutput<typeof PutItemOutputSchema>

export const PutItemInputSchema = v.pipe(
  v.pipe(
    v.object({
      TableName: v.intersect([
        TableNameSchema,
        v.pipe(v.any(), v.description('The name of the table to contain the item.')),
      ]),
      Item: v.intersect([
        PutItemInputAttributeMapSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A map of attribute name/value pairs, one for each attribute. Only the primary key attributes are required; you can optionally provide other attribute name-value pairs for the item.</p> <p>You must provide all of the attributes for the primary key. For example, with a simple primary key, you only need to provide a value for the partition key. For a composite primary key, you must provide both values for both the partition key and the sort key.</p> <p>If you specify any attributes that are part of an index key, then the data types for those attributes must match those of the schema in the table\'s attribute definition.</p> <p>Empty String and Binary attribute values are allowed. Attribute values of type String and Binary must have a length greater than zero if the attribute is used as a key attribute for a table or index.</p> <p>For more information about primary keys, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.CoreComponents.html#HowItWorks.CoreComponents.PrimaryKey">Primary Key</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p> <p>Each element in the <code>Item</code> map is an <code>AttributeValue</code> object.</p>',
          ),
        ),
      ]),
      Expected: v.optional(
        v.intersect([
          ExpectedAttributeMapSchema,
          v.pipe(
            v.any(),
            v.description(
              'This is a legacy parameter. Use <code>ConditionExpression</code> instead. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/LegacyConditionalParameters.Expected.html">Expected</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
            ),
          ),
        ]),
      ),
      ReturnValues: v.optional(
        v.intersect([
          ReturnValueSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Use <code>ReturnValues</code> if you want to get the item attributes as they appeared before they were updated with the <code>PutItem</code> request. For <code>PutItem</code>, the valid values are:</p> <ul> <li> <p> <code>NONE</code> - If <code>ReturnValues</code> is not specified, or if its value is <code>NONE</code>, then nothing is returned. (This setting is the default for <code>ReturnValues</code>.)</p> </li> <li> <p> <code>ALL_OLD</code> - If <code>PutItem</code> overwrote an attribute name-value pair, then the content of the old item is returned.</p> </li> </ul> <p>The values returned are strongly consistent.</p> <p>There is no additional cost associated with requesting a return value aside from the small network and processing overhead of receiving a larger response. No read capacity units are consumed.</p> <note> <p>The <code>ReturnValues</code> parameter is used by several DynamoDB operations; however, <code>PutItem</code> does not recognize any values other than <code>NONE</code> or <code>ALL_OLD</code>.</p> </note>',
            ),
          ),
        ]),
      ),
      ReturnConsumedCapacity: v.optional(ReturnConsumedCapacitySchema),
      ReturnItemCollectionMetrics: v.optional(
        v.intersect([
          ReturnItemCollectionMetricsSchema,
          v.pipe(
            v.any(),
            v.description(
              'Determines whether item collection metrics are returned. If set to <code>SIZE</code>, the response includes statistics about item collections, if any, that were modified during the operation are returned in the response. If set to <code>NONE</code> (the default), no statistics are returned.',
            ),
          ),
        ]),
      ),
      ConditionalOperator: v.optional(
        v.intersect([
          ConditionalOperatorSchema,
          v.pipe(
            v.any(),
            v.description(
              'This is a legacy parameter. Use <code>ConditionExpression</code> instead. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/LegacyConditionalParameters.ConditionalOperator.html">ConditionalOperator</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
            ),
          ),
        ]),
      ),
      ConditionExpression: v.optional(
        v.intersect([
          ConditionExpressionSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A condition that must be satisfied in order for a conditional <code>PutItem</code> operation to succeed.</p> <p>An expression can contain any of the following:</p> <ul> <li> <p>Functions: <code>attribute_exists | attribute_not_exists | attribute_type | contains | begins_with | size</code> </p> <p>These function names are case-sensitive.</p> </li> <li> <p>Comparison operators: <code>= | &lt;&gt; | &lt; | &gt; | &lt;= | &gt;= | BETWEEN | IN </code> </p> </li> <li> <p> Logical operators: <code>AND | OR | NOT</code> </p> </li> </ul> <p>For more information on condition expressions, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.SpecifyingConditions.html">Condition Expressions</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
            ),
          ),
        ]),
      ),
      ExpressionAttributeNames: v.optional(
        v.intersect([
          ExpressionAttributeNameMapSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>One or more substitution tokens for attribute names in an expression. The following are some use cases for using <code>ExpressionAttributeNames</code>:</p> <ul> <li> <p>To access an attribute whose name conflicts with a DynamoDB reserved word.</p> </li> <li> <p>To create a placeholder for repeating occurrences of an attribute name in an expression.</p> </li> <li> <p>To prevent special characters in an attribute name from being misinterpreted in an expression.</p> </li> </ul> <p>Use the <b>#</b> character in an expression to dereference an attribute name. For example, consider the following attribute name:</p> <ul> <li> <p> <code>Percentile</code> </p> </li> </ul> <p>The name of this attribute conflicts with a reserved word, so it cannot be used directly in an expression. (For the complete list of reserved words, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/ReservedWords.html">Reserved Words</a> in the <i>Amazon DynamoDB Developer Guide</i>). To work around this, you could specify the following for <code>ExpressionAttributeNames</code>:</p> <ul> <li> <p> <code>{"#P":"Percentile"}</code> </p> </li> </ul> <p>You could then use this substitution in an expression, as in this example:</p> <ul> <li> <p> <code>#P = :val</code> </p> </li> </ul> <note> <p>Tokens that begin with the <b>:</b> character are <i>expression attribute values</i>, which are placeholders for the actual value at runtime.</p> </note> <p>For more information on expression attribute names, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.AccessingItemAttributes.html">Specifying Item Attributes</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
            ),
          ),
        ]),
      ),
      ExpressionAttributeValues: v.optional(
        v.intersect([
          ExpressionAttributeValueMapSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>One or more values that can be substituted in an expression.</p> <p>Use the <b>:</b> (colon) character in an expression to dereference an attribute value. For example, suppose that you wanted to check whether the value of the <i>ProductStatus</i> attribute was one of the following: </p> <p> <code>Available | Backordered | Discontinued</code> </p> <p>You would first need to specify <code>ExpressionAttributeValues</code> as follows:</p> <p> <code>{ ":avail":{"S":"Available"}, ":back":{"S":"Backordered"}, ":disc":{"S":"Discontinued"} }</code> </p> <p>You could then use these values in an expression, such as this:</p> <p> <code>ProductStatus IN (:avail, :back, :disc)</code> </p> <p>For more information on expression attribute values, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.SpecifyingConditions.html">Condition Expressions</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
            ),
          ),
        ]),
      ),
      ReturnValuesOnConditionCheckFailure: v.optional(
        v.intersect([
          ReturnValuesOnConditionCheckFailureSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>An optional parameter that returns the item attributes for a <code>PutItem</code> operation that failed a condition check.</p> <p>There is no additional cost associated with requesting a return value aside from the small network and processing overhead of receiving a larger response. No read capacity units are consumed.</p>',
            ),
          ),
        ]),
      ),
    }),
    v.description('Represents the input of a <code>PutItem</code> operation.'),
  ),
  v.metadata({ ref: 'PutItemInput' }),
)

export type PutItemInput = v.InferOutput<typeof PutItemInputSchema>

export const IntegerSchema = v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ ref: 'Integer' }))

export type Integer = v.InferOutput<typeof IntegerSchema>

export const QueryOutputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Items: v.intersect([
          ItemListSchema,
          v.pipe(
            v.any(),
            v.description(
              'An array of item attributes that match the query criteria. Each element in this array consists of an attribute name and the value for that attribute.',
            ),
          ),
        ]),
        Count: v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The number of items in the response.</p> <p>If you used a <code>QueryFilter</code> in the request, then <code>Count</code> is the number of items returned after the filter was applied, and <code>ScannedCount</code> is the number of matching items before the filter was applied.</p> <p>If you did not use a filter in the request, then <code>Count</code> and <code>ScannedCount</code> are the same.</p>',
            ),
          ),
        ]),
        ScannedCount: v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The number of items evaluated, before any <code>QueryFilter</code> is applied. A high <code>ScannedCount</code> value with few, or no, <code>Count</code> results indicates an inefficient <code>Query</code> operation. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/QueryAndScan.html#Count">Count and ScannedCount</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p> <p>If you did not use a filter in the request, then <code>ScannedCount</code> is the same as <code>Count</code>.</p>',
            ),
          ),
        ]),
        LastEvaluatedKey: v.intersect([
          KeySchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The primary key of the item where the operation stopped, inclusive of the previous result set. Use this value to start a new operation, excluding this value in the new request.</p> <p>If <code>LastEvaluatedKey</code> is empty, then the "last page" of results has been processed and there is no more data to be retrieved.</p> <p>If <code>LastEvaluatedKey</code> is not empty, it does not necessarily mean that there is more data in the result set. The only way to know when you have reached the end of the result set is when <code>LastEvaluatedKey</code> is empty.</p>',
            ),
          ),
        ]),
        ConsumedCapacity: v.intersect([
          ConsumedCapacitySchema,
          v.pipe(
            v.any(),
            v.description(
              'The capacity units consumed by the <code>Query</code> operation. The data returned includes the total provisioned throughput consumed, along with statistics for the table and any indexes involved in the operation. <code>ConsumedCapacity</code> is only returned if the <code>ReturnConsumedCapacity</code> parameter was specified. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/ProvisionedThroughputIntro.html">Provisioned Throughput</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Represents the output of a <code>Query</code> operation.'),
    v.metadata({
      examples: [
        {
          ConsumedCapacity: {},
          Count: 2,
          Items: [{ SongTitle: { S: 'Call Me Today' } }],
          ScannedCount: 2,
        },
      ],
    }),
  ),
  v.metadata({ ref: 'QueryOutput' }),
)

export type QueryOutput = v.InferOutput<typeof QueryOutputSchema>

export const SelectSchema = v.pipe(
  v.picklist(['ALL_ATTRIBUTES', 'ALL_PROJECTED_ATTRIBUTES', 'SPECIFIC_ATTRIBUTES', 'COUNT']),
  v.metadata({ ref: 'Select' }),
)

export type Select = v.InferOutput<typeof SelectSchema>

export const ConditionSchema = v.pipe(
  v.pipe(
    v.object({
      AttributeValueList: v.optional(
        v.intersect([
          AttributeValueListSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>One or more values to evaluate against the supplied attribute. The number of values in the list depends on the <code>ComparisonOperator</code> being used.</p> <p>For type Number, value comparisons are numeric.</p> <p>String value comparisons for greater than, equals, or less than are based on ASCII character code values. For example, <code>a</code> is greater than <code>A</code>, and <code>a</code> is greater than <code>B</code>. For a list of code values, see <a href="http://en.wikipedia.org/wiki/ASCII#ASCII_printable_characters">http://en.wikipedia.org/wiki/ASCII#ASCII_printable_characters</a>.</p> <p>For Binary, DynamoDB treats each byte of the binary data as unsigned when it compares binary values.</p>',
            ),
          ),
        ]),
      ),
      ComparisonOperator: v.intersect([
        ComparisonOperatorSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A comparator for evaluating attributes. For example, equals, greater than, less than, etc.</p> <p>The following comparison operators are available:</p> <p> <code>EQ | NE | LE | LT | GE | GT | NOT_NULL | NULL | CONTAINS | NOT_CONTAINS | BEGINS_WITH | IN | BETWEEN</code> </p> <p>The following are descriptions of each comparison operator.</p> <ul> <li> <p> <code>EQ</code> : Equal. <code>EQ</code> is supported for all data types, including lists and maps.</p> <p> <code>AttributeValueList</code> can contain only one <code>AttributeValue</code> element of type String, Number, Binary, String Set, Number Set, or Binary Set. If an item contains an <code>AttributeValue</code> element of a different type than the one provided in the request, the value does not match. For example, <code>{"S":"6"}</code> does not equal <code>{"N":"6"}</code>. Also, <code>{"N":"6"}</code> does not equal <code>{"NS":["6", "2", "1"]}</code>.</p> <p/> </li> <li> <p> <code>NE</code> : Not equal. <code>NE</code> is supported for all data types, including lists and maps.</p> <p> <code>AttributeValueList</code> can contain only one <code>AttributeValue</code> of type String, Number, Binary, String Set, Number Set, or Binary Set. If an item contains an <code>AttributeValue</code> of a different type than the one provided in the request, the value does not match. For example, <code>{"S":"6"}</code> does not equal <code>{"N":"6"}</code>. Also, <code>{"N":"6"}</code> does not equal <code>{"NS":["6", "2", "1"]}</code>.</p> <p/> </li> <li> <p> <code>LE</code> : Less than or equal. </p> <p> <code>AttributeValueList</code> can contain only one <code>AttributeValue</code> element of type String, Number, or Binary (not a set type). If an item contains an <code>AttributeValue</code> element of a different type than the one provided in the request, the value does not match. For example, <code>{"S":"6"}</code> does not equal <code>{"N":"6"}</code>. Also, <code>{"N":"6"}</code> does not compare to <code>{"NS":["6", "2", "1"]}</code>.</p> <p/> </li> <li> <p> <code>LT</code> : Less than. </p> <p> <code>AttributeValueList</code> can contain only one <code>AttributeValue</code> of type String, Number, or Binary (not a set type). If an item contains an <code>AttributeValue</code> element of a different type than the one provided in the request, the value does not match. For example, <code>{"S":"6"}</code> does not equal <code>{"N":"6"}</code>. Also, <code>{"N":"6"}</code> does not compare to <code>{"NS":["6", "2", "1"]}</code>.</p> <p/> </li> <li> <p> <code>GE</code> : Greater than or equal. </p> <p> <code>AttributeValueList</code> can contain only one <code>AttributeValue</code> element of type String, Number, or Binary (not a set type). If an item contains an <code>AttributeValue</code> element of a different type than the one provided in the request, the value does not match. For example, <code>{"S":"6"}</code> does not equal <code>{"N":"6"}</code>. Also, <code>{"N":"6"}</code> does not compare to <code>{"NS":["6", "2", "1"]}</code>.</p> <p/> </li> <li> <p> <code>GT</code> : Greater than. </p> <p> <code>AttributeValueList</code> can contain only one <code>AttributeValue</code> element of type String, Number, or Binary (not a set type). If an item contains an <code>AttributeValue</code> element of a different type than the one provided in the request, the value does not match. For example, <code>{"S":"6"}</code> does not equal <code>{"N":"6"}</code>. Also, <code>{"N":"6"}</code> does not compare to <code>{"NS":["6", "2", "1"]}</code>.</p> <p/> </li> <li> <p> <code>NOT_NULL</code> : The attribute exists. <code>NOT_NULL</code> is supported for all data types, including lists and maps.</p> <note> <p>This operator tests for the existence of an attribute, not its data type. If the data type of attribute "<code>a</code>" is null, and you evaluate it using <code>NOT_NULL</code>, the result is a Boolean <code>true</code>. This result is because the attribute "<code>a</code>" exists; its data type is not relevant to the <code>NOT_NULL</code> comparison operator.</p> </note> </li> <li> <p> <code>NULL</code> : The attribute does not exist. <code>NULL</code> is supported for all data types, including lists and maps.</p> <note> <p>This operator tests for the nonexistence of an attribute, not its data type. If the data type of attribute "<code>a</code>" is null, and you evaluate it using <code>NULL</code>, the result is a Boolean <code>false</code>. This is because the attribute "<code>a</code>" exists; its data type is not relevant to the <code>NULL</code> comparison operator.</p> </note> </li> <li> <p> <code>CONTAINS</code> : Checks for a subsequence, or value in a set.</p> <p> <code>AttributeValueList</code> can contain only one <code>AttributeValue</code> element of type String, Number, or Binary (not a set type). If the target attribute of the comparison is of type String, then the operator checks for a substring match. If the target attribute of the comparison is of type Binary, then the operator looks for a subsequence of the target that matches the input. If the target attribute of the comparison is a set ("<code>SS</code>", "<code>NS</code>", or "<code>BS</code>"), then the operator evaluates to true if it finds an exact match with any member of the set.</p> <p>CONTAINS is supported for lists: When evaluating "<code>a CONTAINS b</code>", "<code>a</code>" can be a list; however, "<code>b</code>" cannot be a set, a map, or a list.</p> </li> <li> <p> <code>NOT_CONTAINS</code> : Checks for absence of a subsequence, or absence of a value in a set.</p> <p> <code>AttributeValueList</code> can contain only one <code>AttributeValue</code> element of type String, Number, or Binary (not a set type). If the target attribute of the comparison is a String, then the operator checks for the absence of a substring match. If the target attribute of the comparison is Binary, then the operator checks for the absence of a subsequence of the target that matches the input. If the target attribute of the comparison is a set ("<code>SS</code>", "<code>NS</code>", or "<code>BS</code>"), then the operator evaluates to true if it <i>does not</i> find an exact match with any member of the set.</p> <p>NOT_CONTAINS is supported for lists: When evaluating "<code>a NOT CONTAINS b</code>", "<code>a</code>" can be a list; however, "<code>b</code>" cannot be a set, a map, or a list.</p> </li> <li> <p> <code>BEGINS_WITH</code> : Checks for a prefix. </p> <p> <code>AttributeValueList</code> can contain only one <code>AttributeValue</code> of type String or Binary (not a Number or a set type). The target attribute of the comparison must be of type String or Binary (not a Number or a set type).</p> <p/> </li> <li> <p> <code>IN</code> : Checks for matching elements in a list.</p> <p> <code>AttributeValueList</code> can contain one or more <code>AttributeValue</code> elements of type String, Number, or Binary. These attributes are compared against an existing attribute of an item. If any elements of the input are equal to the item attribute, the expression evaluates to true.</p> </li> <li> <p> <code>BETWEEN</code> : Greater than or equal to the first value, and less than or equal to the second value. </p> <p> <code>AttributeValueList</code> must contain two <code>AttributeValue</code> elements of the same type, either String, Number, or Binary (not a set type). A target attribute matches if the target value is greater than, or equal to, the first element and less than, or equal to, the second element. If an item contains an <code>AttributeValue</code> element of a different type than the one provided in the request, the value does not match. For example, <code>{"S":"6"}</code> does not compare to <code>{"N":"6"}</code>. Also, <code>{"N":"6"}</code> does not compare to <code>{"NS":["6", "2", "1"]}</code> </p> </li> </ul> <p>For usage examples of <code>AttributeValueList</code> and <code>ComparisonOperator</code>, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/LegacyConditionalParameters.html">Legacy Conditional Parameters</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
          ),
        ),
      ]),
    }),
    v.description(
      '<p>Represents the selection criteria for a <code>Query</code> or <code>Scan</code> operation:</p> <ul> <li> <p>For a <code>Query</code> operation, <code>Condition</code> is used for specifying the <code>KeyConditions</code> to use when querying a table or an index. For <code>KeyConditions</code>, only the following comparison operators are supported:</p> <p> <code>EQ | LE | LT | GE | GT | BEGINS_WITH | BETWEEN</code> </p> <p> <code>Condition</code> is also used in a <code>QueryFilter</code>, which evaluates the query results and returns only the desired values.</p> </li> <li> <p>For a <code>Scan</code> operation, <code>Condition</code> is used in a <code>ScanFilter</code>, which evaluates the scan results and returns only the desired values.</p> </li> </ul>',
    ),
  ),
  v.metadata({ ref: 'Condition' }),
)

export type Condition = v.InferOutput<typeof ConditionSchema>

export const KeyConditionsSchema = v.pipe(
  v.record(v.string(), ConditionSchema),
  v.metadata({ ref: 'KeyConditions' }),
)

export type KeyConditions = v.InferOutput<typeof KeyConditionsSchema>

export const FilterConditionMapSchema = v.pipe(
  v.record(v.string(), ConditionSchema),
  v.metadata({ ref: 'FilterConditionMap' }),
)

export type FilterConditionMap = v.InferOutput<typeof FilterConditionMapSchema>

export const KeyExpressionSchema = v.pipe(v.string(), v.metadata({ ref: 'KeyExpression' }))

export type KeyExpression = v.InferOutput<typeof KeyExpressionSchema>

export const QueryInputSchema = v.pipe(
  v.pipe(
    v.object({
      TableName: v.intersect([
        TableNameSchema,
        v.pipe(v.any(), v.description('The name of the table containing the requested items.')),
      ]),
      IndexName: v.optional(
        v.intersect([
          IndexNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of an index to query. This index can be any local secondary index or global secondary index on the table. Note that if you use the <code>IndexName</code> parameter, you must also provide <code>TableName.</code> ',
            ),
          ),
        ]),
      ),
      Select: v.optional(
        v.intersect([
          SelectSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The attributes to be returned in the result. You can retrieve all item attributes, specific item attributes, the count of matching items, or in the case of an index, some or all of the attributes projected into the index.</p> <ul> <li> <p> <code>ALL_ATTRIBUTES</code> - Returns all of the item attributes from the specified table or index. If you query a local secondary index, then for each matching item in the index, DynamoDB fetches the entire item from the parent table. If the index is configured to project all item attributes, then all of the data can be obtained from the local secondary index, and no fetching is required.</p> </li> <li> <p> <code>ALL_PROJECTED_ATTRIBUTES</code> - Allowed only when querying an index. Retrieves all attributes that have been projected into the index. If the index is configured to project all attributes, this return value is equivalent to specifying <code>ALL_ATTRIBUTES</code>.</p> </li> <li> <p> <code>COUNT</code> - Returns the number of matching items, rather than the matching items themselves. Note that this uses the same quantity of read capacity units as getting the items, and is subject to the same item size calculations.</p> </li> <li> <p> <code>SPECIFIC_ATTRIBUTES</code> - Returns only the attributes listed in <code>ProjectionExpression</code>. This return value is equivalent to specifying <code>ProjectionExpression</code> without specifying any value for <code>Select</code>.</p> <p>If you query or scan a local secondary index and request only attributes that are projected into that index, the operation will read only the index and not the table. If any of the requested attributes are not projected into the local secondary index, DynamoDB fetches each of these attributes from the parent table. This extra fetching incurs additional throughput cost and latency.</p> <p>If you query or scan a global secondary index, you can only request attributes that are projected into the index. Global secondary index queries cannot fetch attributes from the parent table.</p> </li> </ul> <p>If neither <code>Select</code> nor <code>ProjectionExpression</code> are specified, DynamoDB defaults to <code>ALL_ATTRIBUTES</code> when accessing a table, and <code>ALL_PROJECTED_ATTRIBUTES</code> when accessing an index. You cannot use both <code>Select</code> and <code>ProjectionExpression</code> together in a single request, unless the value for <code>Select</code> is <code>SPECIFIC_ATTRIBUTES</code>. (This usage is equivalent to specifying <code>ProjectionExpression</code> without any value for <code>Select</code>.)</p> <note> <p>If you use the <code>ProjectionExpression</code> parameter, then the value for <code>Select</code> can only be <code>SPECIFIC_ATTRIBUTES</code>. Any other value for <code>Select</code> will return an error.</p> </note>',
            ),
          ),
        ]),
      ),
      AttributesToGet: v.optional(
        v.intersect([
          AttributeNameListSchema,
          v.pipe(
            v.any(),
            v.description(
              'This is a legacy parameter. Use <code>ProjectionExpression</code> instead. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/LegacyConditionalParameters.AttributesToGet.html">AttributesToGet</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
            ),
          ),
        ]),
      ),
      Limit: v.optional(
        v.intersect([
          PositiveIntegerObjectSchema,
          v.pipe(
            v.any(),
            v.description(
              'The maximum number of items to evaluate (not necessarily the number of matching items). If DynamoDB processes the number of items up to the limit while processing the results, it stops the operation and returns the matching values up to that point, and a key in <code>LastEvaluatedKey</code> to apply in a subsequent operation, so that you can pick up where you left off. Also, if the processed dataset size exceeds 1 MB before DynamoDB reaches this limit, it stops the operation and returns the matching values up to the limit, and a key in <code>LastEvaluatedKey</code> to apply in a subsequent operation to continue the operation. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/QueryAndScan.html">Query and Scan</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
            ),
          ),
        ]),
      ),
      ConsistentRead: v.optional(
        v.intersect([
          ConsistentReadSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Determines the read consistency model: If set to <code>true</code>, then the operation uses strongly consistent reads; otherwise, the operation uses eventually consistent reads.</p> <p>Strongly consistent reads are not supported on global secondary indexes. If you query a global secondary index with <code>ConsistentRead</code> set to <code>true</code>, you will receive a <code>ValidationException</code>.</p>',
            ),
          ),
        ]),
      ),
      KeyConditions: v.optional(
        v.intersect([
          KeyConditionsSchema,
          v.pipe(
            v.any(),
            v.description(
              'This is a legacy parameter. Use <code>KeyConditionExpression</code> instead. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/LegacyConditionalParameters.KeyConditions.html">KeyConditions</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
            ),
          ),
        ]),
      ),
      QueryFilter: v.optional(
        v.intersect([
          FilterConditionMapSchema,
          v.pipe(
            v.any(),
            v.description(
              'This is a legacy parameter. Use <code>FilterExpression</code> instead. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/LegacyConditionalParameters.QueryFilter.html">QueryFilter</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
            ),
          ),
        ]),
      ),
      ConditionalOperator: v.optional(
        v.intersect([
          ConditionalOperatorSchema,
          v.pipe(
            v.any(),
            v.description(
              'This is a legacy parameter. Use <code>FilterExpression</code> instead. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/LegacyConditionalParameters.ConditionalOperator.html">ConditionalOperator</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
            ),
          ),
        ]),
      ),
      ScanIndexForward: v.optional(
        v.intersect([
          BooleanObjectSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Specifies the order for index traversal: If <code>true</code> (default), the traversal is performed in ascending order; if <code>false</code>, the traversal is performed in descending order. </p> <p>Items with the same partition key value are stored in sorted order by sort key. If the sort key data type is Number, the results are stored in numeric order. For type String, the results are stored in order of UTF-8 bytes. For type Binary, DynamoDB treats each byte of the binary data as unsigned.</p> <p>If <code>ScanIndexForward</code> is <code>true</code>, DynamoDB returns the results in the order in which they are stored (by sort key value). This is the default behavior. If <code>ScanIndexForward</code> is <code>false</code>, DynamoDB reads the results in reverse order by sort key value, and then returns the results to the client.</p>',
            ),
          ),
        ]),
      ),
      ExclusiveStartKey: v.optional(
        v.intersect([
          KeySchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The primary key of the first item that this operation will evaluate. Use the value that was returned for <code>LastEvaluatedKey</code> in the previous operation.</p> <p>The data type for <code>ExclusiveStartKey</code> must be String, Number, or Binary. No set data types are allowed.</p>',
            ),
          ),
        ]),
      ),
      ReturnConsumedCapacity: v.optional(ReturnConsumedCapacitySchema),
      ProjectionExpression: v.optional(
        v.intersect([
          ProjectionExpressionSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A string that identifies one or more attributes to retrieve from the table. These attributes can include scalars, sets, or elements of a JSON document. The attributes in the expression must be separated by commas.</p> <p>If no attribute names are specified, then all attributes will be returned. If any of the requested attributes are not found, they will not appear in the result.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.AccessingItemAttributes.html">Accessing Item Attributes</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
            ),
          ),
        ]),
      ),
      FilterExpression: v.optional(
        v.intersect([
          ConditionExpressionSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A string that contains conditions that DynamoDB applies after the <code>Query</code> operation, but before the data is returned to you. Items that do not satisfy the <code>FilterExpression</code> criteria are not returned.</p> <p>A <code>FilterExpression</code> does not allow key attributes. You cannot define a filter expression based on a partition key or a sort key.</p> <note> <p>A <code>FilterExpression</code> is applied after the items have already been read; the process of filtering does not consume any additional read capacity units.</p> </note> <p>For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/QueryAndScan.html#Query.FilterExpression">Filter Expressions</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
            ),
          ),
        ]),
      ),
      KeyConditionExpression: v.optional(
        v.intersect([
          KeyExpressionSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The condition that specifies the key values for items to be retrieved by the <code>Query</code> action.</p> <p>The condition must perform an equality test on a single partition key value.</p> <p>The condition can optionally perform one of several comparison tests on a single sort key value. This allows <code>Query</code> to retrieve one item with a given partition key value and sort key value, or several items that have the same partition key value but different sort key values.</p> <p>The partition key equality test is required, and must be specified in the following format:</p> <p> <code>partitionKeyName</code> <i>=</i> <code>:partitionkeyval</code> </p> <p>If you also want to provide a condition for the sort key, it must be combined using <code>AND</code> with the condition for the sort key. Following is an example, using the <b>=</b> comparison operator for the sort key:</p> <p> <code>partitionKeyName</code> <code>=</code> <code>:partitionkeyval</code> <code>AND</code> <code>sortKeyName</code> <code>=</code> <code>:sortkeyval</code> </p> <p>Valid comparisons for the sort key condition are as follows:</p> <ul> <li> <p> <code>sortKeyName</code> <code>=</code> <code>:sortkeyval</code> - true if the sort key value is equal to <code>:sortkeyval</code>.</p> </li> <li> <p> <code>sortKeyName</code> <code>&lt;</code> <code>:sortkeyval</code> - true if the sort key value is less than <code>:sortkeyval</code>.</p> </li> <li> <p> <code>sortKeyName</code> <code>&lt;=</code> <code>:sortkeyval</code> - true if the sort key value is less than or equal to <code>:sortkeyval</code>.</p> </li> <li> <p> <code>sortKeyName</code> <code>&gt;</code> <code>:sortkeyval</code> - true if the sort key value is greater than <code>:sortkeyval</code>.</p> </li> <li> <p> <code>sortKeyName</code> <code>&gt;= </code> <code>:sortkeyval</code> - true if the sort key value is greater than or equal to <code>:sortkeyval</code>.</p> </li> <li> <p> <code>sortKeyName</code> <code>BETWEEN</code> <code>:sortkeyval1</code> <code>AND</code> <code>:sortkeyval2</code> - true if the sort key value is greater than or equal to <code>:sortkeyval1</code>, and less than or equal to <code>:sortkeyval2</code>.</p> </li> <li> <p> <code>begins_with (</code> <code>sortKeyName</code>, <code>:sortkeyval</code> <code>)</code> - true if the sort key value begins with a particular operand. (You cannot use this function with a sort key that is of type Number.) Note that the function name <code>begins_with</code> is case-sensitive.</p> </li> </ul> <p>Use the <code>ExpressionAttributeValues</code> parameter to replace tokens such as <code>:partitionval</code> and <code>:sortval</code> with actual values at runtime.</p> <p>You can optionally use the <code>ExpressionAttributeNames</code> parameter to replace the names of the partition key and sort key with placeholder tokens. This option might be necessary if an attribute name conflicts with a DynamoDB reserved word. For example, the following <code>KeyConditionExpression</code> parameter causes an error because <i>Size</i> is a reserved word:</p> <ul> <li> <p> <code>Size = :myval</code> </p> </li> </ul> <p>To work around this, define a placeholder (such a <code>#S</code>) to represent the attribute name <i>Size</i>. <code>KeyConditionExpression</code> then is as follows:</p> <ul> <li> <p> <code>#S = :myval</code> </p> </li> </ul> <p>For a list of reserved words, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/ReservedWords.html">Reserved Words</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p> <p>For more information on <code>ExpressionAttributeNames</code> and <code>ExpressionAttributeValues</code>, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/ExpressionPlaceholders.html">Using Placeholders for Attribute Names and Values</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
            ),
          ),
        ]),
      ),
      ExpressionAttributeNames: v.optional(
        v.intersect([
          ExpressionAttributeNameMapSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>One or more substitution tokens for attribute names in an expression. The following are some use cases for using <code>ExpressionAttributeNames</code>:</p> <ul> <li> <p>To access an attribute whose name conflicts with a DynamoDB reserved word.</p> </li> <li> <p>To create a placeholder for repeating occurrences of an attribute name in an expression.</p> </li> <li> <p>To prevent special characters in an attribute name from being misinterpreted in an expression.</p> </li> </ul> <p>Use the <b>#</b> character in an expression to dereference an attribute name. For example, consider the following attribute name:</p> <ul> <li> <p> <code>Percentile</code> </p> </li> </ul> <p>The name of this attribute conflicts with a reserved word, so it cannot be used directly in an expression. (For the complete list of reserved words, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/ReservedWords.html">Reserved Words</a> in the <i>Amazon DynamoDB Developer Guide</i>). To work around this, you could specify the following for <code>ExpressionAttributeNames</code>:</p> <ul> <li> <p> <code>{"#P":"Percentile"}</code> </p> </li> </ul> <p>You could then use this substitution in an expression, as in this example:</p> <ul> <li> <p> <code>#P = :val</code> </p> </li> </ul> <note> <p>Tokens that begin with the <b>:</b> character are <i>expression attribute values</i>, which are placeholders for the actual value at runtime.</p> </note> <p>For more information on expression attribute names, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.AccessingItemAttributes.html">Specifying Item Attributes</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
            ),
          ),
        ]),
      ),
      ExpressionAttributeValues: v.optional(
        v.intersect([
          ExpressionAttributeValueMapSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>One or more values that can be substituted in an expression.</p> <p>Use the <b>:</b> (colon) character in an expression to dereference an attribute value. For example, suppose that you wanted to check whether the value of the <i>ProductStatus</i> attribute was one of the following: </p> <p> <code>Available | Backordered | Discontinued</code> </p> <p>You would first need to specify <code>ExpressionAttributeValues</code> as follows:</p> <p> <code>{ ":avail":{"S":"Available"}, ":back":{"S":"Backordered"}, ":disc":{"S":"Discontinued"} }</code> </p> <p>You could then use these values in an expression, such as this:</p> <p> <code>ProductStatus IN (:avail, :back, :disc)</code> </p> <p>For more information on expression attribute values, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.SpecifyingConditions.html">Specifying Conditions</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
            ),
          ),
        ]),
      ),
    }),
    v.description('Represents the input of a <code>Query</code> operation.'),
  ),
  v.metadata({ ref: 'QueryInput' }),
)

export type QueryInput = v.InferOutput<typeof QueryInputSchema>

export const RestoreTableFromBackupOutputSchema = v.pipe(
  v.partial(
    v.object({
      TableDescription: v.intersect([
        TableDescriptionSchema,
        v.pipe(
          v.any(),
          v.description('The description of the table created from an existing backup.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'RestoreTableFromBackupOutput' }),
)

export type RestoreTableFromBackupOutput = v.InferOutput<typeof RestoreTableFromBackupOutputSchema>

export const RestoreTableFromBackupInputSchema = v.pipe(
  v.object({
    TargetTableName: v.intersect([
      TableNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the new table to which the backup must be restored.'),
      ),
    ]),
    BackupArn: v.intersect([
      BackupArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) associated with the backup.')),
    ]),
    BillingModeOverride: v.optional(
      v.intersect([
        BillingModeSchema,
        v.pipe(v.any(), v.description('The billing mode of the restored table.')),
      ]),
    ),
    GlobalSecondaryIndexOverride: v.optional(
      v.intersect([
        GlobalSecondaryIndexListSchema,
        v.pipe(
          v.any(),
          v.description(
            'List of global secondary indexes for the restored table. The indexes provided should match existing secondary indexes. You can choose to exclude some or all of the indexes at the time of restore.',
          ),
        ),
      ]),
    ),
    LocalSecondaryIndexOverride: v.optional(
      v.intersect([
        LocalSecondaryIndexListSchema,
        v.pipe(
          v.any(),
          v.description(
            'List of local secondary indexes for the restored table. The indexes provided should match existing secondary indexes. You can choose to exclude some or all of the indexes at the time of restore.',
          ),
        ),
      ]),
    ),
    ProvisionedThroughputOverride: v.optional(
      v.intersect([
        ProvisionedThroughputSchema,
        v.pipe(v.any(), v.description('Provisioned throughput settings for the restored table.')),
      ]),
    ),
    SSESpecificationOverride: v.optional(
      v.intersect([
        SSESpecificationSchema,
        v.pipe(
          v.any(),
          v.description('The new server-side encryption settings for the restored table.'),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'RestoreTableFromBackupInput' }),
)

export type RestoreTableFromBackupInput = v.InferOutput<typeof RestoreTableFromBackupInputSchema>

export const TableAlreadyExistsExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'TableAlreadyExistsException' }),
)

export type TableAlreadyExistsException = v.InferOutput<typeof TableAlreadyExistsExceptionSchema>

export const RestoreTableToPointInTimeOutputSchema = v.pipe(
  v.partial(
    v.object({
      TableDescription: v.intersect([
        TableDescriptionSchema,
        v.pipe(v.any(), v.description('Represents the properties of a table.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'RestoreTableToPointInTimeOutput' }),
)

export type RestoreTableToPointInTimeOutput = v.InferOutput<
  typeof RestoreTableToPointInTimeOutputSchema
>

export const RestoreTableToPointInTimeInputSchema = v.pipe(
  v.object({
    SourceTableArn: v.optional(
      v.intersect([
        TableArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The DynamoDB table that will be restored. This value is an Amazon Resource Name (ARN).',
          ),
        ),
      ]),
    ),
    SourceTableName: v.optional(
      v.intersect([
        TableNameSchema,
        v.pipe(v.any(), v.description('Name of the source table that is being restored.')),
      ]),
    ),
    TargetTableName: v.intersect([
      TableNameSchema,
      v.pipe(v.any(), v.description('The name of the new table to which it must be restored to.')),
    ]),
    UseLatestRestorableTime: v.optional(
      v.intersect([
        BooleanObjectSchema,
        v.pipe(
          v.any(),
          v.description(
            'Restore the table to the latest possible time. <code>LatestRestorableDateTime</code> is typically 5 minutes before the current time. ',
          ),
        ),
      ]),
    ),
    RestoreDateTime: v.optional(
      v.intersect([
        DateSchema,
        v.pipe(v.any(), v.description('Time in the past to restore the table to.')),
      ]),
    ),
    BillingModeOverride: v.optional(
      v.intersect([
        BillingModeSchema,
        v.pipe(v.any(), v.description('The billing mode of the restored table.')),
      ]),
    ),
    GlobalSecondaryIndexOverride: v.optional(
      v.intersect([
        GlobalSecondaryIndexListSchema,
        v.pipe(
          v.any(),
          v.description(
            'List of global secondary indexes for the restored table. The indexes provided should match existing secondary indexes. You can choose to exclude some or all of the indexes at the time of restore.',
          ),
        ),
      ]),
    ),
    LocalSecondaryIndexOverride: v.optional(
      v.intersect([
        LocalSecondaryIndexListSchema,
        v.pipe(
          v.any(),
          v.description(
            'List of local secondary indexes for the restored table. The indexes provided should match existing secondary indexes. You can choose to exclude some or all of the indexes at the time of restore.',
          ),
        ),
      ]),
    ),
    ProvisionedThroughputOverride: v.optional(
      v.intersect([
        ProvisionedThroughputSchema,
        v.pipe(v.any(), v.description('Provisioned throughput settings for the restored table.')),
      ]),
    ),
    SSESpecificationOverride: v.optional(
      v.intersect([
        SSESpecificationSchema,
        v.pipe(
          v.any(),
          v.description('The new server-side encryption settings for the restored table.'),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'RestoreTableToPointInTimeInput' }),
)

export type RestoreTableToPointInTimeInput = v.InferOutput<
  typeof RestoreTableToPointInTimeInputSchema
>

export const InvalidRestoreTimeExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidRestoreTimeException' }),
)

export type InvalidRestoreTimeException = v.InferOutput<typeof InvalidRestoreTimeExceptionSchema>

export const ScanOutputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Items: v.intersect([
          ItemListSchema,
          v.pipe(
            v.any(),
            v.description(
              'An array of item attributes that match the scan criteria. Each element in this array consists of an attribute name and the value for that attribute.',
            ),
          ),
        ]),
        Count: v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The number of items in the response.</p> <p>If you set <code>ScanFilter</code> in the request, then <code>Count</code> is the number of items returned after the filter was applied, and <code>ScannedCount</code> is the number of matching items before the filter was applied.</p> <p>If you did not use a filter in the request, then <code>Count</code> is the same as <code>ScannedCount</code>.</p>',
            ),
          ),
        ]),
        ScannedCount: v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The number of items evaluated, before any <code>ScanFilter</code> is applied. A high <code>ScannedCount</code> value with few, or no, <code>Count</code> results indicates an inefficient <code>Scan</code> operation. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/QueryAndScan.html#Count">Count and ScannedCount</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p> <p>If you did not use a filter in the request, then <code>ScannedCount</code> is the same as <code>Count</code>.</p>',
            ),
          ),
        ]),
        LastEvaluatedKey: v.intersect([
          KeySchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The primary key of the item where the operation stopped, inclusive of the previous result set. Use this value to start a new operation, excluding this value in the new request.</p> <p>If <code>LastEvaluatedKey</code> is empty, then the "last page" of results has been processed and there is no more data to be retrieved.</p> <p>If <code>LastEvaluatedKey</code> is not empty, it does not necessarily mean that there is more data in the result set. The only way to know when you have reached the end of the result set is when <code>LastEvaluatedKey</code> is empty.</p>',
            ),
          ),
        ]),
        ConsumedCapacity: v.intersect([
          ConsumedCapacitySchema,
          v.pipe(
            v.any(),
            v.description(
              'The capacity units consumed by the <code>Scan</code> operation. The data returned includes the total provisioned throughput consumed, along with statistics for the table and any indexes involved in the operation. <code>ConsumedCapacity</code> is only returned if the <code>ReturnConsumedCapacity</code> parameter was specified. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/ProvisionedThroughput.html#ItemSizeCalculations.Reads">Provisioned Throughput</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Represents the output of a <code>Scan</code> operation.'),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'ScanOutput' }),
)

export type ScanOutput = v.InferOutput<typeof ScanOutputSchema>

export const ScanTotalSegmentsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000000)),
  v.metadata({ ref: 'ScanTotalSegments' }),
)

export type ScanTotalSegments = v.InferOutput<typeof ScanTotalSegmentsSchema>

export const ScanSegmentSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(999999)),
  v.metadata({ ref: 'ScanSegment' }),
)

export type ScanSegment = v.InferOutput<typeof ScanSegmentSchema>

export const ScanInputSchema = v.pipe(
  v.pipe(
    v.object({
      TableName: v.intersect([
        TableNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the table containing the requested items; or, if you provide <code>IndexName</code>, the name of the table to which that index belongs.',
          ),
        ),
      ]),
      IndexName: v.optional(
        v.intersect([
          IndexNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of a secondary index to scan. This index can be any local secondary index or global secondary index. Note that if you use the <code>IndexName</code> parameter, you must also provide <code>TableName</code>.',
            ),
          ),
        ]),
      ),
      AttributesToGet: v.optional(
        v.intersect([
          AttributeNameListSchema,
          v.pipe(
            v.any(),
            v.description(
              'This is a legacy parameter. Use <code>ProjectionExpression</code> instead. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/LegacyConditionalParameters.AttributesToGet.html">AttributesToGet</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
            ),
          ),
        ]),
      ),
      Limit: v.optional(
        v.intersect([
          PositiveIntegerObjectSchema,
          v.pipe(
            v.any(),
            v.description(
              'The maximum number of items to evaluate (not necessarily the number of matching items). If DynamoDB processes the number of items up to the limit while processing the results, it stops the operation and returns the matching values up to that point, and a key in <code>LastEvaluatedKey</code> to apply in a subsequent operation, so that you can pick up where you left off. Also, if the processed dataset size exceeds 1 MB before DynamoDB reaches this limit, it stops the operation and returns the matching values up to the limit, and a key in <code>LastEvaluatedKey</code> to apply in a subsequent operation to continue the operation. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/QueryAndScan.html">Working with Queries</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
            ),
          ),
        ]),
      ),
      Select: v.optional(
        v.intersect([
          SelectSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The attributes to be returned in the result. You can retrieve all item attributes, specific item attributes, the count of matching items, or in the case of an index, some or all of the attributes projected into the index.</p> <ul> <li> <p> <code>ALL_ATTRIBUTES</code> - Returns all of the item attributes from the specified table or index. If you query a local secondary index, then for each matching item in the index, DynamoDB fetches the entire item from the parent table. If the index is configured to project all item attributes, then all of the data can be obtained from the local secondary index, and no fetching is required.</p> </li> <li> <p> <code>ALL_PROJECTED_ATTRIBUTES</code> - Allowed only when querying an index. Retrieves all attributes that have been projected into the index. If the index is configured to project all attributes, this return value is equivalent to specifying <code>ALL_ATTRIBUTES</code>.</p> </li> <li> <p> <code>COUNT</code> - Returns the number of matching items, rather than the matching items themselves. Note that this uses the same quantity of read capacity units as getting the items, and is subject to the same item size calculations.</p> </li> <li> <p> <code>SPECIFIC_ATTRIBUTES</code> - Returns only the attributes listed in <code>ProjectionExpression</code>. This return value is equivalent to specifying <code>ProjectionExpression</code> without specifying any value for <code>Select</code>.</p> <p>If you query or scan a local secondary index and request only attributes that are projected into that index, the operation reads only the index and not the table. If any of the requested attributes are not projected into the local secondary index, DynamoDB fetches each of these attributes from the parent table. This extra fetching incurs additional throughput cost and latency.</p> <p>If you query or scan a global secondary index, you can only request attributes that are projected into the index. Global secondary index queries cannot fetch attributes from the parent table.</p> </li> </ul> <p>If neither <code>Select</code> nor <code>ProjectionExpression</code> are specified, DynamoDB defaults to <code>ALL_ATTRIBUTES</code> when accessing a table, and <code>ALL_PROJECTED_ATTRIBUTES</code> when accessing an index. You cannot use both <code>Select</code> and <code>ProjectionExpression</code> together in a single request, unless the value for <code>Select</code> is <code>SPECIFIC_ATTRIBUTES</code>. (This usage is equivalent to specifying <code>ProjectionExpression</code> without any value for <code>Select</code>.)</p> <note> <p>If you use the <code>ProjectionExpression</code> parameter, then the value for <code>Select</code> can only be <code>SPECIFIC_ATTRIBUTES</code>. Any other value for <code>Select</code> will return an error.</p> </note>',
            ),
          ),
        ]),
      ),
      ScanFilter: v.optional(
        v.intersect([
          FilterConditionMapSchema,
          v.pipe(
            v.any(),
            v.description(
              'This is a legacy parameter. Use <code>FilterExpression</code> instead. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/LegacyConditionalParameters.ScanFilter.html">ScanFilter</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
            ),
          ),
        ]),
      ),
      ConditionalOperator: v.optional(
        v.intersect([
          ConditionalOperatorSchema,
          v.pipe(
            v.any(),
            v.description(
              'This is a legacy parameter. Use <code>FilterExpression</code> instead. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/LegacyConditionalParameters.ConditionalOperator.html">ConditionalOperator</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
            ),
          ),
        ]),
      ),
      ExclusiveStartKey: v.optional(
        v.intersect([
          KeySchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The primary key of the first item that this operation will evaluate. Use the value that was returned for <code>LastEvaluatedKey</code> in the previous operation.</p> <p>The data type for <code>ExclusiveStartKey</code> must be String, Number or Binary. No set data types are allowed.</p> <p>In a parallel scan, a <code>Scan</code> request that includes <code>ExclusiveStartKey</code> must specify the same segment whose previous <code>Scan</code> returned the corresponding value of <code>LastEvaluatedKey</code>.</p>',
            ),
          ),
        ]),
      ),
      ReturnConsumedCapacity: v.optional(ReturnConsumedCapacitySchema),
      TotalSegments: v.optional(
        v.intersect([
          ScanTotalSegmentsSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>For a parallel <code>Scan</code> request, <code>TotalSegments</code> represents the total number of segments into which the <code>Scan</code> operation will be divided. The value of <code>TotalSegments</code> corresponds to the number of application workers that will perform the parallel scan. For example, if you want to use four application threads to scan a table or an index, specify a <code>TotalSegments</code> value of 4.</p> <p>The value for <code>TotalSegments</code> must be greater than or equal to 1, and less than or equal to 1000000. If you specify a <code>TotalSegments</code> value of 1, the <code>Scan</code> operation will be sequential rather than parallel.</p> <p>If you specify <code>TotalSegments</code>, you must also specify <code>Segment</code>.</p>',
            ),
          ),
        ]),
      ),
      Segment: v.optional(
        v.intersect([
          ScanSegmentSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>For a parallel <code>Scan</code> request, <code>Segment</code> identifies an individual segment to be scanned by an application worker.</p> <p>Segment IDs are zero-based, so the first segment is always 0. For example, if you want to use four application threads to scan a table or an index, then the first thread specifies a <code>Segment</code> value of 0, the second thread specifies 1, and so on.</p> <p>The value of <code>LastEvaluatedKey</code> returned from a parallel <code>Scan</code> request must be used as <code>ExclusiveStartKey</code> with the same segment ID in a subsequent <code>Scan</code> operation.</p> <p>The value for <code>Segment</code> must be greater than or equal to 0, and less than the value provided for <code>TotalSegments</code>.</p> <p>If you provide <code>Segment</code>, you must also provide <code>TotalSegments</code>.</p>',
            ),
          ),
        ]),
      ),
      ProjectionExpression: v.optional(
        v.intersect([
          ProjectionExpressionSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A string that identifies one or more attributes to retrieve from the specified table or index. These attributes can include scalars, sets, or elements of a JSON document. The attributes in the expression must be separated by commas.</p> <p>If no attribute names are specified, then all attributes will be returned. If any of the requested attributes are not found, they will not appear in the result.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.AccessingItemAttributes.html">Specifying Item Attributes</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
            ),
          ),
        ]),
      ),
      FilterExpression: v.optional(
        v.intersect([
          ConditionExpressionSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A string that contains conditions that DynamoDB applies after the <code>Scan</code> operation, but before the data is returned to you. Items that do not satisfy the <code>FilterExpression</code> criteria are not returned.</p> <note> <p>A <code>FilterExpression</code> is applied after the items have already been read; the process of filtering does not consume any additional read capacity units.</p> </note> <p>For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/QueryAndScan.html#Query.FilterExpression">Filter Expressions</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
            ),
          ),
        ]),
      ),
      ExpressionAttributeNames: v.optional(
        v.intersect([
          ExpressionAttributeNameMapSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>One or more substitution tokens for attribute names in an expression. The following are some use cases for using <code>ExpressionAttributeNames</code>:</p> <ul> <li> <p>To access an attribute whose name conflicts with a DynamoDB reserved word.</p> </li> <li> <p>To create a placeholder for repeating occurrences of an attribute name in an expression.</p> </li> <li> <p>To prevent special characters in an attribute name from being misinterpreted in an expression.</p> </li> </ul> <p>Use the <b>#</b> character in an expression to dereference an attribute name. For example, consider the following attribute name:</p> <ul> <li> <p> <code>Percentile</code> </p> </li> </ul> <p>The name of this attribute conflicts with a reserved word, so it cannot be used directly in an expression. (For the complete list of reserved words, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/ReservedWords.html">Reserved Words</a> in the <i>Amazon DynamoDB Developer Guide</i>). To work around this, you could specify the following for <code>ExpressionAttributeNames</code>:</p> <ul> <li> <p> <code>{"#P":"Percentile"}</code> </p> </li> </ul> <p>You could then use this substitution in an expression, as in this example:</p> <ul> <li> <p> <code>#P = :val</code> </p> </li> </ul> <note> <p>Tokens that begin with the <b>:</b> character are <i>expression attribute values</i>, which are placeholders for the actual value at runtime.</p> </note> <p>For more information on expression attribute names, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.AccessingItemAttributes.html">Specifying Item Attributes</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
            ),
          ),
        ]),
      ),
      ExpressionAttributeValues: v.optional(
        v.intersect([
          ExpressionAttributeValueMapSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>One or more values that can be substituted in an expression.</p> <p>Use the <b>:</b> (colon) character in an expression to dereference an attribute value. For example, suppose that you wanted to check whether the value of the <code>ProductStatus</code> attribute was one of the following: </p> <p> <code>Available | Backordered | Discontinued</code> </p> <p>You would first need to specify <code>ExpressionAttributeValues</code> as follows:</p> <p> <code>{ ":avail":{"S":"Available"}, ":back":{"S":"Backordered"}, ":disc":{"S":"Discontinued"} }</code> </p> <p>You could then use these values in an expression, such as this:</p> <p> <code>ProductStatus IN (:avail, :back, :disc)</code> </p> <p>For more information on expression attribute values, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.SpecifyingConditions.html">Condition Expressions</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
            ),
          ),
        ]),
      ),
      ConsistentRead: v.optional(
        v.intersect([
          ConsistentReadSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A Boolean value that determines the read consistency model during the scan:</p> <ul> <li> <p>If <code>ConsistentRead</code> is <code>false</code>, then the data returned from <code>Scan</code> might not contain the results from other recently completed write operations (<code>PutItem</code>, <code>UpdateItem</code>, or <code>DeleteItem</code>).</p> </li> <li> <p>If <code>ConsistentRead</code> is <code>true</code>, then all of the write operations that completed before the <code>Scan</code> began are guaranteed to be contained in the <code>Scan</code> response.</p> </li> </ul> <p>The default setting for <code>ConsistentRead</code> is <code>false</code>.</p> <p>The <code>ConsistentRead</code> parameter is not supported on global secondary indexes. If you scan a global secondary index with <code>ConsistentRead</code> set to true, you will receive a <code>ValidationException</code>.</p>',
            ),
          ),
        ]),
      ),
    }),
    v.description('Represents the input of a <code>Scan</code> operation.'),
  ),
  v.metadata({ ref: 'ScanInput' }),
)

export type ScanInput = v.InferOutput<typeof ScanInputSchema>

export const TagResourceInputSchema = v.pipe(
  v.object({
    ResourceArn: v.intersect([
      ResourceArnStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Identifies the Amazon DynamoDB resource to which tags should be added. This value is an Amazon Resource Name (ARN).',
        ),
      ),
    ]),
    Tags: v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('The tags to be assigned to the Amazon DynamoDB resource.')),
    ]),
  }),
  v.metadata({ ref: 'TagResourceInput' }),
)

export type TagResourceInput = v.InferOutput<typeof TagResourceInputSchema>

export const TransactGetItemsOutputSchema = v.pipe(
  v.partial(
    v.object({
      ConsumedCapacity: v.intersect([
        ConsumedCapacityMultipleSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the <i>ReturnConsumedCapacity</i> value was <code>TOTAL</code>, this is an array of <code>ConsumedCapacity</code> objects, one for each table addressed by <code>TransactGetItem</code> objects in the <i>TransactItems</i> parameter. These <code>ConsumedCapacity</code> objects report the read-capacity units consumed by the <code>TransactGetItems</code> call in that table.',
          ),
        ),
      ]),
      Responses: v.intersect([
        ItemResponseListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An ordered array of up to 100 <code>ItemResponse</code> objects, each of which corresponds to the <code>TransactGetItem</code> object in the same position in the <i>TransactItems</i> array. Each <code>ItemResponse</code> object contains a Map of the name-value pairs that are the projected attributes of the requested item.</p> <p>If a requested item could not be retrieved, the corresponding <code>ItemResponse</code> object is Null, or if the requested item has no projected attributes, the corresponding <code>ItemResponse</code> object is an empty Map. </p>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'TransactGetItemsOutput' }),
)

export type TransactGetItemsOutput = v.InferOutput<typeof TransactGetItemsOutputSchema>

export const GetSchema = v.pipe(
  v.pipe(
    v.object({
      Key: v.intersect([
        KeySchema,
        v.pipe(
          v.any(),
          v.description(
            'A map of attribute names to <code>AttributeValue</code> objects that specifies the primary key of the item to retrieve.',
          ),
        ),
      ]),
      TableName: v.intersect([
        TableNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the table from which to retrieve the specified item.'),
        ),
      ]),
      ProjectionExpression: v.optional(
        v.intersect([
          ProjectionExpressionSchema,
          v.pipe(
            v.any(),
            v.description(
              'A string that identifies one or more attributes of the specified item to retrieve from the table. The attributes in the expression must be separated by commas. If no attribute names are specified, then all attributes of the specified item are returned. If any of the requested attributes are not found, they do not appear in the result.',
            ),
          ),
        ]),
      ),
      ExpressionAttributeNames: v.optional(
        v.intersect([
          ExpressionAttributeNameMapSchema,
          v.pipe(
            v.any(),
            v.description(
              'One or more substitution tokens for attribute names in the ProjectionExpression parameter.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'Specifies an item and related attribute values to retrieve in a <code>TransactGetItem</code> object.',
    ),
  ),
  v.metadata({ ref: 'Get' }),
)

export type Get = v.InferOutput<typeof GetSchema>

export const TransactGetItemSchema = v.pipe(
  v.pipe(
    v.object({
      Get: v.intersect([
        GetSchema,
        v.pipe(
          v.any(),
          v.description(
            'Contains the primary key that identifies the item to get, together with the name of the table that contains the item, and optionally the specific attributes of the item to retrieve.',
          ),
        ),
      ]),
    }),
    v.description('Specifies an item to be retrieved as part of the transaction.'),
  ),
  v.metadata({ ref: 'TransactGetItem' }),
)

export type TransactGetItem = v.InferOutput<typeof TransactGetItemSchema>

export const TransactGetItemListSchema = v.pipe(
  v.pipe(v.array(TransactGetItemSchema), v.minLength(1), v.maxLength(100)),
  v.metadata({ ref: 'TransactGetItemList' }),
)

export type TransactGetItemList = v.InferOutput<typeof TransactGetItemListSchema>

export const TransactGetItemsInputSchema = v.pipe(
  v.object({
    TransactItems: v.intersect([
      TransactGetItemListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An ordered array of up to 100 <code>TransactGetItem</code> objects, each of which contains a <code>Get</code> structure.',
        ),
      ),
    ]),
    ReturnConsumedCapacity: v.optional(
      v.intersect([
        ReturnConsumedCapacitySchema,
        v.pipe(
          v.any(),
          v.description(
            'A value of <code>TOTAL</code> causes consumed capacity information to be returned, and a value of <code>NONE</code> prevents that information from being returned. No other value is valid.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'TransactGetItemsInput' }),
)

export type TransactGetItemsInput = v.InferOutput<typeof TransactGetItemsInputSchema>

export const TransactWriteItemsOutputSchema = v.pipe(
  v.partial(
    v.object({
      ConsumedCapacity: v.intersect([
        ConsumedCapacityMultipleSchema,
        v.pipe(
          v.any(),
          v.description(
            'The capacity units consumed by the entire <code>TransactWriteItems</code> operation. The values of the list are ordered according to the ordering of the <code>TransactItems</code> request parameter. ',
          ),
        ),
      ]),
      ItemCollectionMetrics: v.intersect([
        ItemCollectionMetricsPerTableSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of tables that were processed by <code>TransactWriteItems</code> and, for each table, information about any item collections that were affected by individual <code>UpdateItem</code>, <code>PutItem</code>, or <code>DeleteItem</code> operations. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'TransactWriteItemsOutput' }),
)

export type TransactWriteItemsOutput = v.InferOutput<typeof TransactWriteItemsOutputSchema>

export const ConditionCheckSchema = v.pipe(
  v.pipe(
    v.object({
      Key: v.intersect([
        KeySchema,
        v.pipe(
          v.any(),
          v.description(
            'The primary key of the item to be checked. Each element consists of an attribute name and a value for that attribute.',
          ),
        ),
      ]),
      TableName: v.intersect([
        TableNameSchema,
        v.pipe(v.any(), v.description('Name of the table for the check item request.')),
      ]),
      ConditionExpression: v.intersect([
        ConditionExpressionSchema,
        v.pipe(
          v.any(),
          v.description(
            'A condition that must be satisfied in order for a conditional update to succeed. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.ConditionExpressions.html">Condition expressions</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
          ),
        ),
      ]),
      ExpressionAttributeNames: v.optional(
        v.intersect([
          ExpressionAttributeNameMapSchema,
          v.pipe(
            v.any(),
            v.description(
              'One or more substitution tokens for attribute names in an expression. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.ExpressionAttributeNames.html">Expression attribute names</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
            ),
          ),
        ]),
      ),
      ExpressionAttributeValues: v.optional(
        v.intersect([
          ExpressionAttributeValueMapSchema,
          v.pipe(
            v.any(),
            v.description(
              'One or more values that can be substituted in an expression. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.ConditionExpressions.html">Condition expressions</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
            ),
          ),
        ]),
      ),
      ReturnValuesOnConditionCheckFailure: v.optional(
        v.intersect([
          ReturnValuesOnConditionCheckFailureSchema,
          v.pipe(
            v.any(),
            v.description(
              'Use <code>ReturnValuesOnConditionCheckFailure</code> to get the item attributes if the <code>ConditionCheck</code> condition fails. For <code>ReturnValuesOnConditionCheckFailure</code>, the valid values are: NONE and ALL_OLD.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'Represents a request to perform a check that an item exists or to check the condition of specific attributes of the item.',
    ),
  ),
  v.metadata({ ref: 'ConditionCheck' }),
)

export type ConditionCheck = v.InferOutput<typeof ConditionCheckSchema>

export const PutSchema = v.pipe(
  v.pipe(
    v.object({
      Item: v.intersect([
        PutItemInputAttributeMapSchema,
        v.pipe(
          v.any(),
          v.description(
            "A map of attribute name to attribute values, representing the primary key of the item to be written by <code>PutItem</code>. All of the table's primary key attributes must be specified, and their data types must match those of the table's key schema. If any attributes are present in the item that are part of an index key schema for the table, their types must match the index key schema. ",
          ),
        ),
      ]),
      TableName: v.intersect([
        TableNameSchema,
        v.pipe(v.any(), v.description('Name of the table in which to write the item.')),
      ]),
      ConditionExpression: v.optional(
        v.intersect([
          ConditionExpressionSchema,
          v.pipe(
            v.any(),
            v.description(
              'A condition that must be satisfied in order for a conditional update to succeed.',
            ),
          ),
        ]),
      ),
      ExpressionAttributeNames: v.optional(
        v.intersect([
          ExpressionAttributeNameMapSchema,
          v.pipe(
            v.any(),
            v.description('One or more substitution tokens for attribute names in an expression.'),
          ),
        ]),
      ),
      ExpressionAttributeValues: v.optional(
        v.intersect([
          ExpressionAttributeValueMapSchema,
          v.pipe(
            v.any(),
            v.description('One or more values that can be substituted in an expression.'),
          ),
        ]),
      ),
      ReturnValuesOnConditionCheckFailure: v.optional(
        v.intersect([
          ReturnValuesOnConditionCheckFailureSchema,
          v.pipe(
            v.any(),
            v.description(
              'Use <code>ReturnValuesOnConditionCheckFailure</code> to get the item attributes if the <code>Put</code> condition fails. For <code>ReturnValuesOnConditionCheckFailure</code>, the valid values are: NONE and ALL_OLD.',
            ),
          ),
        ]),
      ),
    }),
    v.description('Represents a request to perform a <code>PutItem</code> operation.'),
  ),
  v.metadata({ ref: 'Put' }),
)

export type Put = v.InferOutput<typeof PutSchema>

export const DeleteSchema = v.pipe(
  v.pipe(
    v.object({
      Key: v.intersect([
        KeySchema,
        v.pipe(
          v.any(),
          v.description(
            'The primary key of the item to be deleted. Each element consists of an attribute name and a value for that attribute.',
          ),
        ),
      ]),
      TableName: v.intersect([
        TableNameSchema,
        v.pipe(
          v.any(),
          v.description('Name of the table in which the item to be deleted resides.'),
        ),
      ]),
      ConditionExpression: v.optional(
        v.intersect([
          ConditionExpressionSchema,
          v.pipe(
            v.any(),
            v.description(
              'A condition that must be satisfied in order for a conditional delete to succeed.',
            ),
          ),
        ]),
      ),
      ExpressionAttributeNames: v.optional(
        v.intersect([
          ExpressionAttributeNameMapSchema,
          v.pipe(
            v.any(),
            v.description('One or more substitution tokens for attribute names in an expression.'),
          ),
        ]),
      ),
      ExpressionAttributeValues: v.optional(
        v.intersect([
          ExpressionAttributeValueMapSchema,
          v.pipe(
            v.any(),
            v.description('One or more values that can be substituted in an expression.'),
          ),
        ]),
      ),
      ReturnValuesOnConditionCheckFailure: v.optional(
        v.intersect([
          ReturnValuesOnConditionCheckFailureSchema,
          v.pipe(
            v.any(),
            v.description(
              'Use <code>ReturnValuesOnConditionCheckFailure</code> to get the item attributes if the <code>Delete</code> condition fails. For <code>ReturnValuesOnConditionCheckFailure</code>, the valid values are: NONE and ALL_OLD.',
            ),
          ),
        ]),
      ),
    }),
    v.description('Represents a request to perform a <code>DeleteItem</code> operation.'),
  ),
  v.metadata({ ref: 'Delete' }),
)

export type Delete = v.InferOutput<typeof DeleteSchema>

export const UpdateExpressionSchema = v.pipe(v.string(), v.metadata({ ref: 'UpdateExpression' }))

export type UpdateExpression = v.InferOutput<typeof UpdateExpressionSchema>

export const UpdateSchema = v.pipe(
  v.pipe(
    v.object({
      Key: v.intersect([
        KeySchema,
        v.pipe(
          v.any(),
          v.description(
            'The primary key of the item to be updated. Each element consists of an attribute name and a value for that attribute.',
          ),
        ),
      ]),
      UpdateExpression: v.intersect([
        UpdateExpressionSchema,
        v.pipe(
          v.any(),
          v.description(
            'An expression that defines one or more attributes to be updated, the action to be performed on them, and new value(s) for them.',
          ),
        ),
      ]),
      TableName: v.intersect([
        TableNameSchema,
        v.pipe(
          v.any(),
          v.description('Name of the table for the <code>UpdateItem</code> request.'),
        ),
      ]),
      ConditionExpression: v.optional(
        v.intersect([
          ConditionExpressionSchema,
          v.pipe(
            v.any(),
            v.description(
              'A condition that must be satisfied in order for a conditional update to succeed.',
            ),
          ),
        ]),
      ),
      ExpressionAttributeNames: v.optional(
        v.intersect([
          ExpressionAttributeNameMapSchema,
          v.pipe(
            v.any(),
            v.description('One or more substitution tokens for attribute names in an expression.'),
          ),
        ]),
      ),
      ExpressionAttributeValues: v.optional(
        v.intersect([
          ExpressionAttributeValueMapSchema,
          v.pipe(
            v.any(),
            v.description('One or more values that can be substituted in an expression.'),
          ),
        ]),
      ),
      ReturnValuesOnConditionCheckFailure: v.optional(
        v.intersect([
          ReturnValuesOnConditionCheckFailureSchema,
          v.pipe(
            v.any(),
            v.description(
              'Use <code>ReturnValuesOnConditionCheckFailure</code> to get the item attributes if the <code>Update</code> condition fails. For <code>ReturnValuesOnConditionCheckFailure</code>, the valid values are: NONE and ALL_OLD.',
            ),
          ),
        ]),
      ),
    }),
    v.description('Represents a request to perform an <code>UpdateItem</code> operation.'),
  ),
  v.metadata({ ref: 'Update' }),
)

export type Update = v.InferOutput<typeof UpdateSchema>

export const TransactWriteItemSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ConditionCheck: v.intersect([
          ConditionCheckSchema,
          v.pipe(v.any(), v.description('A request to perform a check item operation.')),
        ]),
        Put: v.intersect([
          PutSchema,
          v.pipe(v.any(), v.description('A request to perform a <code>PutItem</code> operation.')),
        ]),
        Delete: v.intersect([
          DeleteSchema,
          v.pipe(
            v.any(),
            v.description('A request to perform a <code>DeleteItem</code> operation.'),
          ),
        ]),
        Update: v.intersect([
          UpdateSchema,
          v.pipe(
            v.any(),
            v.description('A request to perform an <code>UpdateItem</code> operation.'),
          ),
        ]),
      }),
    ),
    v.description(
      'A list of requests that can perform update, put, delete, or check operations on multiple items in one or more tables atomically.',
    ),
  ),
  v.metadata({ ref: 'TransactWriteItem' }),
)

export type TransactWriteItem = v.InferOutput<typeof TransactWriteItemSchema>

export const TransactWriteItemListSchema = v.pipe(
  v.pipe(v.array(TransactWriteItemSchema), v.minLength(1), v.maxLength(100)),
  v.metadata({ ref: 'TransactWriteItemList' }),
)

export type TransactWriteItemList = v.InferOutput<typeof TransactWriteItemListSchema>

export const TransactWriteItemsInputSchema = v.pipe(
  v.object({
    TransactItems: v.intersect([
      TransactWriteItemListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An ordered array of up to 100 <code>TransactWriteItem</code> objects, each of which contains a <code>ConditionCheck</code>, <code>Put</code>, <code>Update</code>, or <code>Delete</code> object. These can operate on items in different tables, but the tables must reside in the same Amazon Web Services account and Region, and no two of them can operate on the same item. ',
        ),
      ),
    ]),
    ReturnConsumedCapacity: v.optional(ReturnConsumedCapacitySchema),
    ReturnItemCollectionMetrics: v.optional(
      v.intersect([
        ReturnItemCollectionMetricsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Determines whether item collection metrics are returned. If set to <code>SIZE</code>, the response includes statistics about item collections (if any), that were modified during the operation and are returned in the response. If set to <code>NONE</code> (the default), no statistics are returned. ',
          ),
        ),
      ]),
    ),
    ClientRequestToken: v.optional(
      v.intersect([
        ClientRequestTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Providing a <code>ClientRequestToken</code> makes the call to <code>TransactWriteItems</code> idempotent, meaning that multiple identical calls have the same effect as one single call.</p> <p>Although multiple identical calls using the same client request token produce the same result on the server (no side effects), the responses to the calls might not be the same. If the <code>ReturnConsumedCapacity</code> parameter is set, then the initial <code>TransactWriteItems</code> call returns the amount of write capacity units consumed in making the changes. Subsequent <code>TransactWriteItems</code> calls with the same client token return the number of read capacity units consumed in reading the item.</p> <p>A client request token is valid for 10 minutes after the first request that uses it is completed. After 10 minutes, any request with the same client token is treated as a new request. Do not resubmit the same request with the same client token for more than 10 minutes, or the result might not be idempotent.</p> <p>If you submit a request with the same client token but a change in other parameters within the 10-minute idempotency window, DynamoDB returns an <code>IdempotentParameterMismatch</code> exception.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'TransactWriteItemsInput' }),
)

export type TransactWriteItemsInput = v.InferOutput<typeof TransactWriteItemsInputSchema>

export const TagKeyListSchema = v.pipe(
  v.array(TagKeyStringSchema),
  v.metadata({ ref: 'TagKeyList' }),
)

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const UntagResourceInputSchema = v.pipe(
  v.object({
    ResourceArn: v.intersect([
      ResourceArnStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The DynamoDB resource that the tags will be removed from. This value is an Amazon Resource Name (ARN).',
        ),
      ),
    ]),
    TagKeys: v.intersect([
      TagKeyListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of tag keys. Existing tags of the resource whose keys are members of this list will be removed from the DynamoDB resource.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'UntagResourceInput' }),
)

export type UntagResourceInput = v.InferOutput<typeof UntagResourceInputSchema>

export const UpdateContinuousBackupsOutputSchema = v.pipe(
  v.partial(
    v.object({
      ContinuousBackupsDescription: v.intersect([
        ContinuousBackupsDescriptionSchema,
        v.pipe(
          v.any(),
          v.description(
            'Represents the continuous backups and point in time recovery settings on the table.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateContinuousBackupsOutput' }),
)

export type UpdateContinuousBackupsOutput = v.InferOutput<
  typeof UpdateContinuousBackupsOutputSchema
>

export const PointInTimeRecoverySpecificationSchema = v.pipe(
  v.pipe(
    v.object({
      PointInTimeRecoveryEnabled: v.intersect([
        BooleanObjectSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether point in time recovery is enabled (true) or disabled (false) on the table.',
          ),
        ),
      ]),
    }),
    v.description('Represents the settings used to enable point in time recovery.'),
  ),
  v.metadata({ ref: 'PointInTimeRecoverySpecification' }),
)

export type PointInTimeRecoverySpecification = v.InferOutput<
  typeof PointInTimeRecoverySpecificationSchema
>

export const UpdateContinuousBackupsInputSchema = v.pipe(
  v.object({
    TableName: v.intersect([
      TableNameSchema,
      v.pipe(v.any(), v.description('The name of the table.')),
    ]),
    PointInTimeRecoverySpecification: v.intersect([
      PointInTimeRecoverySpecificationSchema,
      v.pipe(
        v.any(),
        v.description('Represents the settings used to enable point in time recovery.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'UpdateContinuousBackupsInput' }),
)

export type UpdateContinuousBackupsInput = v.InferOutput<typeof UpdateContinuousBackupsInputSchema>

export const UpdateContributorInsightsOutputSchema = v.pipe(
  v.partial(
    v.object({
      TableName: v.intersect([
        TableNameSchema,
        v.pipe(v.any(), v.description('The name of the table.')),
      ]),
      IndexName: v.intersect([
        IndexNameSchema,
        v.pipe(v.any(), v.description('The name of the global secondary index, if applicable.')),
      ]),
      ContributorInsightsStatus: v.intersect([
        ContributorInsightsStatusSchema,
        v.pipe(v.any(), v.description('The status of contributor insights')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateContributorInsightsOutput' }),
)

export type UpdateContributorInsightsOutput = v.InferOutput<
  typeof UpdateContributorInsightsOutputSchema
>

export const ContributorInsightsActionSchema = v.pipe(
  v.picklist(['ENABLE', 'DISABLE']),
  v.metadata({ ref: 'ContributorInsightsAction' }),
)

export type ContributorInsightsAction = v.InferOutput<typeof ContributorInsightsActionSchema>

export const UpdateContributorInsightsInputSchema = v.pipe(
  v.object({
    TableName: v.intersect([
      TableNameSchema,
      v.pipe(v.any(), v.description('The name of the table.')),
    ]),
    IndexName: v.optional(
      v.intersect([
        IndexNameSchema,
        v.pipe(v.any(), v.description('The global secondary index name, if applicable.')),
      ]),
    ),
    ContributorInsightsAction: v.intersect([
      ContributorInsightsActionSchema,
      v.pipe(v.any(), v.description('Represents the contributor insights action.')),
    ]),
  }),
  v.metadata({ ref: 'UpdateContributorInsightsInput' }),
)

export type UpdateContributorInsightsInput = v.InferOutput<
  typeof UpdateContributorInsightsInputSchema
>

export const UpdateGlobalTableOutputSchema = v.pipe(
  v.partial(
    v.object({
      GlobalTableDescription: v.intersect([
        GlobalTableDescriptionSchema,
        v.pipe(v.any(), v.description('Contains the details of the global table.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateGlobalTableOutput' }),
)

export type UpdateGlobalTableOutput = v.InferOutput<typeof UpdateGlobalTableOutputSchema>

export const CreateReplicaActionSchema = v.pipe(
  v.pipe(
    v.object({
      RegionName: v.intersect([
        RegionNameSchema,
        v.pipe(v.any(), v.description('The Region of the replica to be added.')),
      ]),
    }),
    v.description('Represents a replica to be added.'),
  ),
  v.metadata({ ref: 'CreateReplicaAction' }),
)

export type CreateReplicaAction = v.InferOutput<typeof CreateReplicaActionSchema>

export const DeleteReplicaActionSchema = v.pipe(
  v.pipe(
    v.object({
      RegionName: v.intersect([
        RegionNameSchema,
        v.pipe(v.any(), v.description('The Region of the replica to be removed.')),
      ]),
    }),
    v.description('Represents a replica to be removed.'),
  ),
  v.metadata({ ref: 'DeleteReplicaAction' }),
)

export type DeleteReplicaAction = v.InferOutput<typeof DeleteReplicaActionSchema>

export const ReplicaUpdateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Create: v.intersect([
          CreateReplicaActionSchema,
          v.pipe(
            v.any(),
            v.description(
              'The parameters required for creating a replica on an existing global table.',
            ),
          ),
        ]),
        Delete: v.intersect([
          DeleteReplicaActionSchema,
          v.pipe(v.any(), v.description('The name of the existing replica to be removed.')),
        ]),
      }),
    ),
    v.description(
      '<p>Represents one of the following:</p> <ul> <li> <p>A new replica to be added to an existing global table.</p> </li> <li> <p>New parameters for an existing replica.</p> </li> <li> <p>An existing replica to be removed from an existing global table.</p> </li> </ul>',
    ),
  ),
  v.metadata({ ref: 'ReplicaUpdate' }),
)

export type ReplicaUpdate = v.InferOutput<typeof ReplicaUpdateSchema>

export const ReplicaUpdateListSchema = v.pipe(
  v.array(ReplicaUpdateSchema),
  v.metadata({ ref: 'ReplicaUpdateList' }),
)

export type ReplicaUpdateList = v.InferOutput<typeof ReplicaUpdateListSchema>

export const UpdateGlobalTableInputSchema = v.pipe(
  v.object({
    GlobalTableName: v.intersect([
      TableNameSchema,
      v.pipe(v.any(), v.description('The global table name.')),
    ]),
    ReplicaUpdates: v.intersect([
      ReplicaUpdateListSchema,
      v.pipe(
        v.any(),
        v.description('A list of Regions that should be added or removed from the global table.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'UpdateGlobalTableInput' }),
)

export type UpdateGlobalTableInput = v.InferOutput<typeof UpdateGlobalTableInputSchema>

export const ReplicaAlreadyExistsExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ReplicaAlreadyExistsException' }),
)

export type ReplicaAlreadyExistsException = v.InferOutput<
  typeof ReplicaAlreadyExistsExceptionSchema
>

export const ReplicaNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ReplicaNotFoundException' }),
)

export type ReplicaNotFoundException = v.InferOutput<typeof ReplicaNotFoundExceptionSchema>

export const UpdateGlobalTableSettingsOutputSchema = v.pipe(
  v.partial(
    v.object({
      GlobalTableName: v.intersect([
        TableNameSchema,
        v.pipe(v.any(), v.description('The name of the global table.')),
      ]),
      ReplicaSettings: v.intersect([
        ReplicaSettingsDescriptionListSchema,
        v.pipe(v.any(), v.description('The Region-specific settings for the global table.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateGlobalTableSettingsOutput' }),
)

export type UpdateGlobalTableSettingsOutput = v.InferOutput<
  typeof UpdateGlobalTableSettingsOutputSchema
>

export const AutoScalingRoleArnSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1600)),
  v.metadata({ ref: 'AutoScalingRoleArn' }),
)

export type AutoScalingRoleArn = v.InferOutput<typeof AutoScalingRoleArnSchema>

export const AutoScalingTargetTrackingScalingPolicyConfigurationUpdateSchema = v.pipe(
  v.pipe(
    v.object({
      DisableScaleIn: v.optional(
        v.intersect([
          BooleanObjectSchema,
          v.pipe(
            v.any(),
            v.description(
              "Indicates whether scale in by the target tracking policy is disabled. If the value is true, scale in is disabled and the target tracking policy won't remove capacity from the scalable resource. Otherwise, scale in is enabled and the target tracking policy can remove capacity from the scalable resource. The default value is false.",
            ),
          ),
        ]),
      ),
      ScaleInCooldown: v.optional(
        v.intersect([
          IntegerObjectSchema,
          v.pipe(
            v.any(),
            v.description(
              "The amount of time, in seconds, after a scale in activity completes before another scale in activity can start. The cooldown period is used to block subsequent scale in requests until it has expired. You should scale in conservatively to protect your application's availability. However, if another alarm triggers a scale out policy during the cooldown period after a scale-in, application auto scaling scales out your scalable target immediately. ",
            ),
          ),
        ]),
      ),
      ScaleOutCooldown: v.optional(
        v.intersect([
          IntegerObjectSchema,
          v.pipe(
            v.any(),
            v.description(
              'The amount of time, in seconds, after a scale out activity completes before another scale out activity can start. While the cooldown period is in effect, the capacity that has been added by the previous scale out event that initiated the cooldown is calculated as part of the desired capacity for the next scale out. You should continuously (but not excessively) scale out.',
            ),
          ),
        ]),
      ),
      TargetValue: v.intersect([
        DoubleObjectSchema,
        v.pipe(
          v.any(),
          v.description(
            'The target value for the metric. The range is 8.515920e-109 to 1.174271e+108 (Base 10) or 2e-360 to 2e360 (Base 2).',
          ),
        ),
      ]),
    }),
    v.description(
      'Represents the settings of a target tracking scaling policy that will be modified.',
    ),
  ),
  v.metadata({ ref: 'AutoScalingTargetTrackingScalingPolicyConfigurationUpdate' }),
)

export type AutoScalingTargetTrackingScalingPolicyConfigurationUpdate = v.InferOutput<
  typeof AutoScalingTargetTrackingScalingPolicyConfigurationUpdateSchema
>

export const AutoScalingPolicyUpdateSchema = v.pipe(
  v.pipe(
    v.object({
      PolicyName: v.optional(
        v.intersect([
          AutoScalingPolicyNameSchema,
          v.pipe(v.any(), v.description('The name of the scaling policy.')),
        ]),
      ),
      TargetTrackingScalingPolicyConfiguration: v.intersect([
        AutoScalingTargetTrackingScalingPolicyConfigurationUpdateSchema,
        v.pipe(
          v.any(),
          v.description('Represents a target tracking scaling policy configuration.'),
        ),
      ]),
    }),
    v.description('Represents the auto scaling policy to be modified.'),
  ),
  v.metadata({ ref: 'AutoScalingPolicyUpdate' }),
)

export type AutoScalingPolicyUpdate = v.InferOutput<typeof AutoScalingPolicyUpdateSchema>

export const AutoScalingSettingsUpdateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        MinimumUnits: v.intersect([
          PositiveLongObjectSchema,
          v.pipe(
            v.any(),
            v.description(
              'The minimum capacity units that a global table or global secondary index should be scaled down to.',
            ),
          ),
        ]),
        MaximumUnits: v.intersect([
          PositiveLongObjectSchema,
          v.pipe(
            v.any(),
            v.description(
              'The maximum capacity units that a global table or global secondary index should be scaled up to.',
            ),
          ),
        ]),
        AutoScalingDisabled: v.intersect([
          BooleanObjectSchema,
          v.pipe(
            v.any(),
            v.description('Disabled auto scaling for this global table or global secondary index.'),
          ),
        ]),
        AutoScalingRoleArn: v.intersect([
          AutoScalingRoleArnSchema,
          v.pipe(v.any(), v.description('Role ARN used for configuring auto scaling policy.')),
        ]),
        ScalingPolicyUpdate: v.intersect([
          AutoScalingPolicyUpdateSchema,
          v.pipe(
            v.any(),
            v.description(
              'The scaling policy to apply for scaling target global table or global secondary index capacity units.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Represents the auto scaling settings to be modified for a global table or global secondary index.',
    ),
  ),
  v.metadata({ ref: 'AutoScalingSettingsUpdate' }),
)

export type AutoScalingSettingsUpdate = v.InferOutput<typeof AutoScalingSettingsUpdateSchema>

export const GlobalTableGlobalSecondaryIndexSettingsUpdateSchema = v.pipe(
  v.pipe(
    v.object({
      IndexName: v.intersect([
        IndexNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the global secondary index. The name must be unique among all other indexes on this table.',
          ),
        ),
      ]),
      ProvisionedWriteCapacityUnits: v.optional(
        v.intersect([
          PositiveLongObjectSchema,
          v.pipe(
            v.any(),
            v.description(
              'The maximum number of writes consumed per second before DynamoDB returns a <code>ThrottlingException.</code> ',
            ),
          ),
        ]),
      ),
      ProvisionedWriteCapacityAutoScalingSettingsUpdate: v.optional(
        v.intersect([
          AutoScalingSettingsUpdateSchema,
          v.pipe(
            v.any(),
            v.description(
              "Auto scaling settings for managing a global secondary index's write capacity units.",
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'Represents the settings of a global secondary index for a global table that will be modified.',
    ),
  ),
  v.metadata({ ref: 'GlobalTableGlobalSecondaryIndexSettingsUpdate' }),
)

export type GlobalTableGlobalSecondaryIndexSettingsUpdate = v.InferOutput<
  typeof GlobalTableGlobalSecondaryIndexSettingsUpdateSchema
>

export const GlobalTableGlobalSecondaryIndexSettingsUpdateListSchema = v.pipe(
  v.pipe(
    v.array(GlobalTableGlobalSecondaryIndexSettingsUpdateSchema),
    v.minLength(1),
    v.maxLength(20),
  ),
  v.metadata({ ref: 'GlobalTableGlobalSecondaryIndexSettingsUpdateList' }),
)

export type GlobalTableGlobalSecondaryIndexSettingsUpdateList = v.InferOutput<
  typeof GlobalTableGlobalSecondaryIndexSettingsUpdateListSchema
>

export const ReplicaGlobalSecondaryIndexSettingsUpdateSchema = v.pipe(
  v.pipe(
    v.object({
      IndexName: v.intersect([
        IndexNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the global secondary index. The name must be unique among all other indexes on this table.',
          ),
        ),
      ]),
      ProvisionedReadCapacityUnits: v.optional(
        v.intersect([
          PositiveLongObjectSchema,
          v.pipe(
            v.any(),
            v.description(
              'The maximum number of strongly consistent reads consumed per second before DynamoDB returns a <code>ThrottlingException</code>.',
            ),
          ),
        ]),
      ),
      ProvisionedReadCapacityAutoScalingSettingsUpdate: v.optional(
        v.intersect([
          AutoScalingSettingsUpdateSchema,
          v.pipe(
            v.any(),
            v.description(
              "Auto scaling settings for managing a global secondary index replica's read capacity units.",
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'Represents the settings of a global secondary index for a global table that will be modified.',
    ),
  ),
  v.metadata({ ref: 'ReplicaGlobalSecondaryIndexSettingsUpdate' }),
)

export type ReplicaGlobalSecondaryIndexSettingsUpdate = v.InferOutput<
  typeof ReplicaGlobalSecondaryIndexSettingsUpdateSchema
>

export const ReplicaGlobalSecondaryIndexSettingsUpdateListSchema = v.pipe(
  v.pipe(v.array(ReplicaGlobalSecondaryIndexSettingsUpdateSchema), v.minLength(1), v.maxLength(20)),
  v.metadata({ ref: 'ReplicaGlobalSecondaryIndexSettingsUpdateList' }),
)

export type ReplicaGlobalSecondaryIndexSettingsUpdateList = v.InferOutput<
  typeof ReplicaGlobalSecondaryIndexSettingsUpdateListSchema
>

export const ReplicaSettingsUpdateSchema = v.pipe(
  v.pipe(
    v.object({
      RegionName: v.intersect([
        RegionNameSchema,
        v.pipe(v.any(), v.description('The Region of the replica to be added.')),
      ]),
      ReplicaProvisionedReadCapacityUnits: v.optional(
        v.intersect([
          PositiveLongObjectSchema,
          v.pipe(
            v.any(),
            v.description(
              'The maximum number of strongly consistent reads consumed per second before DynamoDB returns a <code>ThrottlingException</code>. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/WorkingWithTables.html#ProvisionedThroughput">Specifying Read and Write Requirements</a> in the <i>Amazon DynamoDB Developer Guide</i>. ',
            ),
          ),
        ]),
      ),
      ReplicaProvisionedReadCapacityAutoScalingSettingsUpdate: v.optional(
        v.intersect([
          AutoScalingSettingsUpdateSchema,
          v.pipe(
            v.any(),
            v.description(
              "Auto scaling settings for managing a global table replica's read capacity units.",
            ),
          ),
        ]),
      ),
      ReplicaGlobalSecondaryIndexSettingsUpdate: v.optional(
        v.intersect([
          ReplicaGlobalSecondaryIndexSettingsUpdateListSchema,
          v.pipe(
            v.any(),
            v.description(
              'Represents the settings of a global secondary index for a global table that will be modified.',
            ),
          ),
        ]),
      ),
      ReplicaTableClass: v.optional(
        v.intersect([
          TableClassSchema,
          v.pipe(
            v.any(),
            v.description(
              "Replica-specific table class. If not specified, uses the source table's table class.",
            ),
          ),
        ]),
      ),
    }),
    v.description('Represents the settings for a global table in a Region that will be modified.'),
  ),
  v.metadata({ ref: 'ReplicaSettingsUpdate' }),
)

export type ReplicaSettingsUpdate = v.InferOutput<typeof ReplicaSettingsUpdateSchema>

export const ReplicaSettingsUpdateListSchema = v.pipe(
  v.pipe(v.array(ReplicaSettingsUpdateSchema), v.minLength(1), v.maxLength(50)),
  v.metadata({ ref: 'ReplicaSettingsUpdateList' }),
)

export type ReplicaSettingsUpdateList = v.InferOutput<typeof ReplicaSettingsUpdateListSchema>

export const UpdateGlobalTableSettingsInputSchema = v.pipe(
  v.object({
    GlobalTableName: v.intersect([
      TableNameSchema,
      v.pipe(v.any(), v.description('The name of the global table')),
    ]),
    GlobalTableBillingMode: v.optional(
      v.intersect([
        BillingModeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The billing mode of the global table. If <code>GlobalTableBillingMode</code> is not specified, the global table defaults to <code>PROVISIONED</code> capacity billing mode.</p> <ul> <li> <p> <code>PROVISIONED</code> - We recommend using <code>PROVISIONED</code> for predictable workloads. <code>PROVISIONED</code> sets the billing mode to <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.ReadWriteCapacityMode.html#HowItWorks.ProvisionedThroughput.Manual">Provisioned Mode</a>.</p> </li> <li> <p> <code>PAY_PER_REQUEST</code> - We recommend using <code>PAY_PER_REQUEST</code> for unpredictable workloads. <code>PAY_PER_REQUEST</code> sets the billing mode to <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.ReadWriteCapacityMode.html#HowItWorks.OnDemand">On-Demand Mode</a>. </p> </li> </ul>',
          ),
        ),
      ]),
    ),
    GlobalTableProvisionedWriteCapacityUnits: v.optional(
      v.intersect([
        PositiveLongObjectSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of writes consumed per second before DynamoDB returns a <code>ThrottlingException.</code> ',
          ),
        ),
      ]),
    ),
    GlobalTableProvisionedWriteCapacityAutoScalingSettingsUpdate: v.optional(
      v.intersect([
        AutoScalingSettingsUpdateSchema,
        v.pipe(
          v.any(),
          v.description(
            'Auto scaling settings for managing provisioned write capacity for the global table.',
          ),
        ),
      ]),
    ),
    GlobalTableGlobalSecondaryIndexSettingsUpdate: v.optional(
      v.intersect([
        GlobalTableGlobalSecondaryIndexSettingsUpdateListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Represents the settings of a global secondary index for a global table that will be modified.',
          ),
        ),
      ]),
    ),
    ReplicaSettingsUpdate: v.optional(
      v.intersect([
        ReplicaSettingsUpdateListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Represents the settings for a global table in a Region that will be modified.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'UpdateGlobalTableSettingsInput' }),
)

export type UpdateGlobalTableSettingsInput = v.InferOutput<
  typeof UpdateGlobalTableSettingsInputSchema
>

export const IndexNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'IndexNotFoundException' }),
)

export type IndexNotFoundException = v.InferOutput<typeof IndexNotFoundExceptionSchema>

export const UpdateItemOutputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Attributes: v.intersect([
          AttributeMapSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A map of attribute values as they appear before or after the <code>UpdateItem</code> operation, as determined by the <code>ReturnValues</code> parameter.</p> <p>The <code>Attributes</code> map is only present if the update was successful and <code>ReturnValues</code> was specified as something other than <code>NONE</code> in the request. Each element represents one attribute.</p>',
            ),
          ),
        ]),
        ConsumedCapacity: v.intersect([
          ConsumedCapacitySchema,
          v.pipe(
            v.any(),
            v.description(
              'The capacity units consumed by the <code>UpdateItem</code> operation. The data returned includes the total provisioned throughput consumed, along with statistics for the table and any indexes involved in the operation. <code>ConsumedCapacity</code> is only returned if the <code>ReturnConsumedCapacity</code> parameter was specified. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/ProvisionedThroughput.html#ItemSizeCalculations.Reads">Provisioned Throughput</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
            ),
          ),
        ]),
        ItemCollectionMetrics: v.intersect([
          ItemCollectionMetricsSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Information about item collections, if any, that were affected by the <code>UpdateItem</code> operation. <code>ItemCollectionMetrics</code> is only returned if the <code>ReturnItemCollectionMetrics</code> parameter was specified. If the table does not have any local secondary indexes, this information is not returned in the response.</p> <p>Each <code>ItemCollectionMetrics</code> element consists of:</p> <ul> <li> <p> <code>ItemCollectionKey</code> - The partition key value of the item collection. This is the same as the partition key value of the item itself.</p> </li> <li> <p> <code>SizeEstimateRangeGB</code> - An estimate of item collection size, in gigabytes. This value is a two-element array containing a lower bound and an upper bound for the estimate. The estimate includes the size of all the items in the table, plus the size of all attributes projected into all of the local secondary indexes on that table. Use this estimate to measure whether a local secondary index is approaching its size limit.</p> <p>The estimate is subject to change over time; therefore, do not rely on the precision or accuracy of the estimate.</p> </li> </ul>',
            ),
          ),
        ]),
      }),
    ),
    v.description('Represents the output of an <code>UpdateItem</code> operation.'),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'UpdateItemOutput' }),
)

export type UpdateItemOutput = v.InferOutput<typeof UpdateItemOutputSchema>

export const AttributeActionSchema = v.pipe(
  v.picklist(['ADD', 'PUT', 'DELETE']),
  v.metadata({ ref: 'AttributeAction' }),
)

export type AttributeAction = v.InferOutput<typeof AttributeActionSchema>

export const AttributeValueUpdateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Value: v.intersect([
          AttributeValueSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Represents the data for an attribute.</p> <p>Each attribute value is described as a name-value pair. The name is the data type, and the value is the data itself.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.NamingRulesDataTypes.html#HowItWorks.DataTypes">Data Types</a> in the <i>Amazon DynamoDB Developer Guide</i>. </p>',
            ),
          ),
        ]),
        Action: v.intersect([
          AttributeActionSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>Specifies how to perform the update. Valid values are <code>PUT</code> (default), <code>DELETE</code>, and <code>ADD</code>. The behavior depends on whether the specified primary key already exists in the table.</p> <p> <b>If an item with the specified <i>Key</i> is found in the table:</b> </p> <ul> <li> <p> <code>PUT</code> - Adds the specified attribute to the item. If the attribute already exists, it is replaced by the new value. </p> </li> <li> <p> <code>DELETE</code> - If no value is specified, the attribute and its value are removed from the item. The data type of the specified value must match the existing value's data type.</p> <p>If a <i>set</i> of values is specified, then those values are subtracted from the old set. For example, if the attribute value was the set <code>[a,b,c]</code> and the <code>DELETE</code> action specified <code>[a,c]</code>, then the final attribute value would be <code>[b]</code>. Specifying an empty set is an error.</p> </li> <li> <p> <code>ADD</code> - If the attribute does not already exist, then the attribute and its values are added to the item. If the attribute does exist, then the behavior of <code>ADD</code> depends on the data type of the attribute:</p> <ul> <li> <p>If the existing attribute is a number, and if <code>Value</code> is also a number, then the <code>Value</code> is mathematically added to the existing attribute. If <code>Value</code> is a negative number, then it is subtracted from the existing attribute.</p> <note> <p> If you use <code>ADD</code> to increment or decrement a number value for an item that doesn't exist before the update, DynamoDB uses 0 as the initial value.</p> <p>In addition, if you use <code>ADD</code> to update an existing item, and intend to increment or decrement an attribute value which does not yet exist, DynamoDB uses <code>0</code> as the initial value. For example, suppose that the item you want to update does not yet have an attribute named <i>itemcount</i>, but you decide to <code>ADD</code> the number <code>3</code> to this attribute anyway, even though it currently does not exist. DynamoDB will create the <i>itemcount</i> attribute, set its initial value to <code>0</code>, and finally add <code>3</code> to it. The result will be a new <i>itemcount</i> attribute in the item, with a value of <code>3</code>.</p> </note> </li> <li> <p>If the existing data type is a set, and if the <code>Value</code> is also a set, then the <code>Value</code> is added to the existing set. (This is a <i>set</i> operation, not mathematical addition.) For example, if the attribute value was the set <code>[1,2]</code>, and the <code>ADD</code> action specified <code>[3]</code>, then the final attribute value would be <code>[1,2,3]</code>. An error occurs if an Add action is specified for a set attribute and the attribute type specified does not match the existing set type. </p> <p>Both sets must have the same primitive data type. For example, if the existing data type is a set of strings, the <code>Value</code> must also be a set of strings. The same holds true for number sets and binary sets.</p> </li> </ul> <p>This action is only valid for an existing attribute whose data type is number or is a set. Do not use <code>ADD</code> for any other data types.</p> </li> </ul> <p> <b>If no item with the specified <i>Key</i> is found:</b> </p> <ul> <li> <p> <code>PUT</code> - DynamoDB creates a new item with the specified primary key, and then adds the attribute. </p> </li> <li> <p> <code>DELETE</code> - Nothing happens; there is no attribute to delete.</p> </li> <li> <p> <code>ADD</code> - DynamoDB creates a new item with the supplied primary key and number (or set) for the attribute value. The only data types allowed are number, number set, string set or binary set.</p> </li> </ul>",
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>For the <code>UpdateItem</code> operation, represents the attributes to be modified, the action to perform on each, and the new value for each.</p> <note> <p>You cannot use <code>UpdateItem</code> to update any primary key attributes. Instead, you will need to delete the item, and then use <code>PutItem</code> to create a new item with new attributes.</p> </note> <p>Attribute values cannot be null; string and binary type attributes must have lengths greater than zero; and set type attributes must not be empty. Requests with empty values will be rejected with a <code>ValidationException</code> exception.</p>',
    ),
  ),
  v.metadata({ ref: 'AttributeValueUpdate' }),
)

export type AttributeValueUpdate = v.InferOutput<typeof AttributeValueUpdateSchema>

export const AttributeUpdatesSchema = v.pipe(
  v.record(v.string(), AttributeValueUpdateSchema),
  v.metadata({ ref: 'AttributeUpdates' }),
)

export type AttributeUpdates = v.InferOutput<typeof AttributeUpdatesSchema>

export const UpdateItemInputSchema = v.pipe(
  v.pipe(
    v.object({
      TableName: v.intersect([
        TableNameSchema,
        v.pipe(v.any(), v.description('The name of the table containing the item to update.')),
      ]),
      Key: v.intersect([
        KeySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The primary key of the item to be updated. Each element consists of an attribute name and a value for that attribute.</p> <p>For the primary key, you must provide all of the attributes. For example, with a simple primary key, you only need to provide a value for the partition key. For a composite primary key, you must provide values for both the partition key and the sort key.</p>',
          ),
        ),
      ]),
      AttributeUpdates: v.optional(
        v.intersect([
          AttributeUpdatesSchema,
          v.pipe(
            v.any(),
            v.description(
              'This is a legacy parameter. Use <code>UpdateExpression</code> instead. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/LegacyConditionalParameters.AttributeUpdates.html">AttributeUpdates</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
            ),
          ),
        ]),
      ),
      Expected: v.optional(
        v.intersect([
          ExpectedAttributeMapSchema,
          v.pipe(
            v.any(),
            v.description(
              'This is a legacy parameter. Use <code>ConditionExpression</code> instead. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/LegacyConditionalParameters.Expected.html">Expected</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
            ),
          ),
        ]),
      ),
      ConditionalOperator: v.optional(
        v.intersect([
          ConditionalOperatorSchema,
          v.pipe(
            v.any(),
            v.description(
              'This is a legacy parameter. Use <code>ConditionExpression</code> instead. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/LegacyConditionalParameters.ConditionalOperator.html">ConditionalOperator</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
            ),
          ),
        ]),
      ),
      ReturnValues: v.optional(
        v.intersect([
          ReturnValueSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Use <code>ReturnValues</code> if you want to get the item attributes as they appear before or after they are successfully updated. For <code>UpdateItem</code>, the valid values are:</p> <ul> <li> <p> <code>NONE</code> - If <code>ReturnValues</code> is not specified, or if its value is <code>NONE</code>, then nothing is returned. (This setting is the default for <code>ReturnValues</code>.)</p> </li> <li> <p> <code>ALL_OLD</code> - Returns all of the attributes of the item, as they appeared before the UpdateItem operation.</p> </li> <li> <p> <code>UPDATED_OLD</code> - Returns only the updated attributes, as they appeared before the UpdateItem operation.</p> </li> <li> <p> <code>ALL_NEW</code> - Returns all of the attributes of the item, as they appear after the UpdateItem operation.</p> </li> <li> <p> <code>UPDATED_NEW</code> - Returns only the updated attributes, as they appear after the UpdateItem operation.</p> </li> </ul> <p>There is no additional cost associated with requesting a return value aside from the small network and processing overhead of receiving a larger response. No read capacity units are consumed.</p> <p>The values returned are strongly consistent.</p>',
            ),
          ),
        ]),
      ),
      ReturnConsumedCapacity: v.optional(ReturnConsumedCapacitySchema),
      ReturnItemCollectionMetrics: v.optional(
        v.intersect([
          ReturnItemCollectionMetricsSchema,
          v.pipe(
            v.any(),
            v.description(
              'Determines whether item collection metrics are returned. If set to <code>SIZE</code>, the response includes statistics about item collections, if any, that were modified during the operation are returned in the response. If set to <code>NONE</code> (the default), no statistics are returned.',
            ),
          ),
        ]),
      ),
      UpdateExpression: v.optional(
        v.intersect([
          UpdateExpressionSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>An expression that defines one or more attributes to be updated, the action to be performed on them, and new values for them.</p> <p>The following action values are available for <code>UpdateExpression</code>.</p> <ul> <li> <p> <code>SET</code> - Adds one or more attributes and values to an item. If any of these attributes already exist, they are replaced by the new values. You can also use <code>SET</code> to add or subtract from an attribute that is of type Number. For example: <code>SET myNum = myNum + :val</code> </p> <p> <code>SET</code> supports the following functions:</p> <ul> <li> <p> <code>if_not_exists (path, operand)</code> - if the item does not contain an attribute at the specified path, then <code>if_not_exists</code> evaluates to operand; otherwise, it evaluates to path. You can use this function to avoid overwriting an attribute that may already be present in the item.</p> </li> <li> <p> <code>list_append (operand, operand)</code> - evaluates to a list with a new element added to it. You can append the new element to the start or the end of the list by reversing the order of the operands.</p> </li> </ul> <p>These function names are case-sensitive.</p> </li> <li> <p> <code>REMOVE</code> - Removes one or more attributes from an item.</p> </li> <li> <p> <code>ADD</code> - Adds the specified value to the item, if the attribute does not already exist. If the attribute does exist, then the behavior of <code>ADD</code> depends on the data type of the attribute:</p> <ul> <li> <p>If the existing attribute is a number, and if <code>Value</code> is also a number, then <code>Value</code> is mathematically added to the existing attribute. If <code>Value</code> is a negative number, then it is subtracted from the existing attribute.</p> <note> <p>If you use <code>ADD</code> to increment or decrement a number value for an item that doesn't exist before the update, DynamoDB uses <code>0</code> as the initial value.</p> <p>Similarly, if you use <code>ADD</code> for an existing item to increment or decrement an attribute value that doesn't exist before the update, DynamoDB uses <code>0</code> as the initial value. For example, suppose that the item you want to update doesn't have an attribute named <code>itemcount</code>, but you decide to <code>ADD</code> the number <code>3</code> to this attribute anyway. DynamoDB will create the <code>itemcount</code> attribute, set its initial value to <code>0</code>, and finally add <code>3</code> to it. The result will be a new <code>itemcount</code> attribute in the item, with a value of <code>3</code>.</p> </note> </li> <li> <p>If the existing data type is a set and if <code>Value</code> is also a set, then <code>Value</code> is added to the existing set. For example, if the attribute value is the set <code>[1,2]</code>, and the <code>ADD</code> action specified <code>[3]</code>, then the final attribute value is <code>[1,2,3]</code>. An error occurs if an <code>ADD</code> action is specified for a set attribute and the attribute type specified does not match the existing set type. </p> <p>Both sets must have the same primitive data type. For example, if the existing data type is a set of strings, the <code>Value</code> must also be a set of strings.</p> </li> </ul> <important> <p>The <code>ADD</code> action only supports Number and set data types. In addition, <code>ADD</code> can only be used on top-level attributes, not nested attributes.</p> </important> </li> <li> <p> <code>DELETE</code> - Deletes an element from a set.</p> <p>If a set of values is specified, then those values are subtracted from the old set. For example, if the attribute value was the set <code>[a,b,c]</code> and the <code>DELETE</code> action specifies <code>[a,c]</code>, then the final attribute value is <code>[b]</code>. Specifying an empty set is an error.</p> <important> <p>The <code>DELETE</code> action only supports set data types. In addition, <code>DELETE</code> can only be used on top-level attributes, not nested attributes.</p> </important> </li> </ul> <p>You can have many actions in a single expression, such as the following: <code>SET a=:value1, b=:value2 DELETE :value3, :value4, :value5</code> </p> <p>For more information on update expressions, see <a href=\"https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.Modifying.html\">Modifying Items and Attributes</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>",
            ),
          ),
        ]),
      ),
      ConditionExpression: v.optional(
        v.intersect([
          ConditionExpressionSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A condition that must be satisfied in order for a conditional update to succeed.</p> <p>An expression can contain any of the following:</p> <ul> <li> <p>Functions: <code>attribute_exists | attribute_not_exists | attribute_type | contains | begins_with | size</code> </p> <p>These function names are case-sensitive.</p> </li> <li> <p>Comparison operators: <code>= | &lt;&gt; | &lt; | &gt; | &lt;= | &gt;= | BETWEEN | IN </code> </p> </li> <li> <p> Logical operators: <code>AND | OR | NOT</code> </p> </li> </ul> <p>For more information about condition expressions, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.SpecifyingConditions.html">Specifying Conditions</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
            ),
          ),
        ]),
      ),
      ExpressionAttributeNames: v.optional(
        v.intersect([
          ExpressionAttributeNameMapSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>One or more substitution tokens for attribute names in an expression. The following are some use cases for using <code>ExpressionAttributeNames</code>:</p> <ul> <li> <p>To access an attribute whose name conflicts with a DynamoDB reserved word.</p> </li> <li> <p>To create a placeholder for repeating occurrences of an attribute name in an expression.</p> </li> <li> <p>To prevent special characters in an attribute name from being misinterpreted in an expression.</p> </li> </ul> <p>Use the <b>#</b> character in an expression to dereference an attribute name. For example, consider the following attribute name:</p> <ul> <li> <p> <code>Percentile</code> </p> </li> </ul> <p>The name of this attribute conflicts with a reserved word, so it cannot be used directly in an expression. (For the complete list of reserved words, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/ReservedWords.html">Reserved Words</a> in the <i>Amazon DynamoDB Developer Guide</i>.) To work around this, you could specify the following for <code>ExpressionAttributeNames</code>:</p> <ul> <li> <p> <code>{"#P":"Percentile"}</code> </p> </li> </ul> <p>You could then use this substitution in an expression, as in this example:</p> <ul> <li> <p> <code>#P = :val</code> </p> </li> </ul> <note> <p>Tokens that begin with the <b>:</b> character are <i>expression attribute values</i>, which are placeholders for the actual value at runtime.</p> </note> <p>For more information about expression attribute names, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.AccessingItemAttributes.html">Specifying Item Attributes</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
            ),
          ),
        ]),
      ),
      ExpressionAttributeValues: v.optional(
        v.intersect([
          ExpressionAttributeValueMapSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>One or more values that can be substituted in an expression.</p> <p>Use the <b>:</b> (colon) character in an expression to dereference an attribute value. For example, suppose that you wanted to check whether the value of the <code>ProductStatus</code> attribute was one of the following: </p> <p> <code>Available | Backordered | Discontinued</code> </p> <p>You would first need to specify <code>ExpressionAttributeValues</code> as follows:</p> <p> <code>{ ":avail":{"S":"Available"}, ":back":{"S":"Backordered"}, ":disc":{"S":"Discontinued"} }</code> </p> <p>You could then use these values in an expression, such as this:</p> <p> <code>ProductStatus IN (:avail, :back, :disc)</code> </p> <p>For more information on expression attribute values, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.SpecifyingConditions.html">Condition Expressions</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
            ),
          ),
        ]),
      ),
      ReturnValuesOnConditionCheckFailure: v.optional(
        v.intersect([
          ReturnValuesOnConditionCheckFailureSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>An optional parameter that returns the item attributes for an <code>UpdateItem</code> operation that failed a condition check.</p> <p>There is no additional cost associated with requesting a return value aside from the small network and processing overhead of receiving a larger response. No read capacity units are consumed.</p>',
            ),
          ),
        ]),
      ),
    }),
    v.description('Represents the input of an <code>UpdateItem</code> operation.'),
  ),
  v.metadata({ ref: 'UpdateItemInput' }),
)

export type UpdateItemInput = v.InferOutput<typeof UpdateItemInputSchema>

export const UpdateTableOutputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        TableDescription: v.intersect([
          TableDescriptionSchema,
          v.pipe(v.any(), v.description('Represents the properties of the table.')),
        ]),
      }),
    ),
    v.description('Represents the output of an <code>UpdateTable</code> operation.'),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'UpdateTableOutput' }),
)

export type UpdateTableOutput = v.InferOutput<typeof UpdateTableOutputSchema>

export const UpdateGlobalSecondaryIndexActionSchema = v.pipe(
  v.pipe(
    v.object({
      IndexName: v.intersect([
        IndexNameSchema,
        v.pipe(v.any(), v.description('The name of the global secondary index to be updated.')),
      ]),
      ProvisionedThroughput: v.intersect([
        ProvisionedThroughputSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Represents the provisioned throughput settings for the specified global secondary index.</p> <p>For current minimum and maximum provisioned throughput values, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Limits.html">Service, Account, and Table Quotas</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
          ),
        ),
      ]),
    }),
    v.description(
      'Represents the new provisioned throughput settings to be applied to a global secondary index.',
    ),
  ),
  v.metadata({ ref: 'UpdateGlobalSecondaryIndexAction' }),
)

export type UpdateGlobalSecondaryIndexAction = v.InferOutput<
  typeof UpdateGlobalSecondaryIndexActionSchema
>

export const CreateGlobalSecondaryIndexActionSchema = v.pipe(
  v.pipe(
    v.object({
      IndexName: v.intersect([
        IndexNameSchema,
        v.pipe(v.any(), v.description('The name of the global secondary index to be created.')),
      ]),
      KeySchema: v.intersect([
        KeySchemaSchema,
        v.pipe(v.any(), v.description('The key schema for the global secondary index.')),
      ]),
      Projection: v.intersect([
        ProjectionSchema,
        v.pipe(
          v.any(),
          v.description(
            'Represents attributes that are copied (projected) from the table into an index. These are in addition to the primary key attributes and index key attributes, which are automatically projected.',
          ),
        ),
      ]),
      ProvisionedThroughput: v.optional(
        v.intersect([
          ProvisionedThroughputSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Represents the provisioned throughput settings for the specified global secondary index.</p> <p>For current minimum and maximum provisioned throughput values, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Limits.html">Service, Account, and Table Quotas</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
            ),
          ),
        ]),
      ),
    }),
    v.description('Represents a new global secondary index to be added to an existing table.'),
  ),
  v.metadata({ ref: 'CreateGlobalSecondaryIndexAction' }),
)

export type CreateGlobalSecondaryIndexAction = v.InferOutput<
  typeof CreateGlobalSecondaryIndexActionSchema
>

export const DeleteGlobalSecondaryIndexActionSchema = v.pipe(
  v.pipe(
    v.object({
      IndexName: v.intersect([
        IndexNameSchema,
        v.pipe(v.any(), v.description('The name of the global secondary index to be deleted.')),
      ]),
    }),
    v.description('Represents a global secondary index to be deleted from an existing table.'),
  ),
  v.metadata({ ref: 'DeleteGlobalSecondaryIndexAction' }),
)

export type DeleteGlobalSecondaryIndexAction = v.InferOutput<
  typeof DeleteGlobalSecondaryIndexActionSchema
>

export const GlobalSecondaryIndexUpdateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Update: v.intersect([
          UpdateGlobalSecondaryIndexActionSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of an existing global secondary index, along with new provisioned throughput settings to be applied to that index.',
            ),
          ),
        ]),
        Create: v.intersect([
          CreateGlobalSecondaryIndexActionSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The parameters required for creating a global secondary index on an existing table:</p> <ul> <li> <p> <code>IndexName </code> </p> </li> <li> <p> <code>KeySchema </code> </p> </li> <li> <p> <code>AttributeDefinitions </code> </p> </li> <li> <p> <code>Projection </code> </p> </li> <li> <p> <code>ProvisionedThroughput </code> </p> </li> </ul>',
            ),
          ),
        ]),
        Delete: v.intersect([
          DeleteGlobalSecondaryIndexActionSchema,
          v.pipe(
            v.any(),
            v.description('The name of an existing global secondary index to be removed.'),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>Represents one of the following:</p> <ul> <li> <p>A new global secondary index to be added to an existing table.</p> </li> <li> <p>New provisioned throughput parameters for an existing global secondary index.</p> </li> <li> <p>An existing global secondary index to be removed from an existing table.</p> </li> </ul>',
    ),
  ),
  v.metadata({ ref: 'GlobalSecondaryIndexUpdate' }),
)

export type GlobalSecondaryIndexUpdate = v.InferOutput<typeof GlobalSecondaryIndexUpdateSchema>

export const GlobalSecondaryIndexUpdateListSchema = v.pipe(
  v.array(GlobalSecondaryIndexUpdateSchema),
  v.metadata({ ref: 'GlobalSecondaryIndexUpdateList' }),
)

export type GlobalSecondaryIndexUpdateList = v.InferOutput<
  typeof GlobalSecondaryIndexUpdateListSchema
>

export const ReplicaGlobalSecondaryIndexSchema = v.pipe(
  v.pipe(
    v.object({
      IndexName: v.intersect([
        IndexNameSchema,
        v.pipe(v.any(), v.description('The name of the global secondary index.')),
      ]),
      ProvisionedThroughputOverride: v.optional(
        v.intersect([
          ProvisionedThroughputOverrideSchema,
          v.pipe(
            v.any(),
            v.description(
              "Replica table GSI-specific provisioned throughput. If not specified, uses the source table GSI's read capacity settings.",
            ),
          ),
        ]),
      ),
    }),
    v.description('Represents the properties of a replica global secondary index.'),
  ),
  v.metadata({ ref: 'ReplicaGlobalSecondaryIndex' }),
)

export type ReplicaGlobalSecondaryIndex = v.InferOutput<typeof ReplicaGlobalSecondaryIndexSchema>

export const ReplicaGlobalSecondaryIndexListSchema = v.pipe(
  v.pipe(v.array(ReplicaGlobalSecondaryIndexSchema), v.minLength(1)),
  v.metadata({ ref: 'ReplicaGlobalSecondaryIndexList' }),
)

export type ReplicaGlobalSecondaryIndexList = v.InferOutput<
  typeof ReplicaGlobalSecondaryIndexListSchema
>

export const CreateReplicationGroupMemberActionSchema = v.pipe(
  v.pipe(
    v.object({
      RegionName: v.intersect([
        RegionNameSchema,
        v.pipe(v.any(), v.description('The Region where the new replica will be created.')),
      ]),
      KMSMasterKeyId: v.optional(
        v.intersect([
          KMSMasterKeyIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The KMS key that should be used for KMS encryption in the new replica. To specify a key, use its key ID, Amazon Resource Name (ARN), alias name, or alias ARN. Note that you should only provide this parameter if the key is different from the default DynamoDB KMS key <code>alias/aws/dynamodb</code>.',
            ),
          ),
        ]),
      ),
      ProvisionedThroughputOverride: v.optional(
        v.intersect([
          ProvisionedThroughputOverrideSchema,
          v.pipe(
            v.any(),
            v.description(
              "Replica-specific provisioned throughput. If not specified, uses the source table's provisioned throughput settings.",
            ),
          ),
        ]),
      ),
      GlobalSecondaryIndexes: v.optional(
        v.intersect([
          ReplicaGlobalSecondaryIndexListSchema,
          v.pipe(v.any(), v.description('Replica-specific global secondary index settings.')),
        ]),
      ),
      TableClassOverride: v.optional(
        v.intersect([
          TableClassSchema,
          v.pipe(
            v.any(),
            v.description(
              "Replica-specific table class. If not specified, uses the source table's table class.",
            ),
          ),
        ]),
      ),
    }),
    v.description('Represents a replica to be created.'),
  ),
  v.metadata({ ref: 'CreateReplicationGroupMemberAction' }),
)

export type CreateReplicationGroupMemberAction = v.InferOutput<
  typeof CreateReplicationGroupMemberActionSchema
>

export const UpdateReplicationGroupMemberActionSchema = v.pipe(
  v.pipe(
    v.object({
      RegionName: v.intersect([
        RegionNameSchema,
        v.pipe(v.any(), v.description('The Region where the replica exists.')),
      ]),
      KMSMasterKeyId: v.optional(
        v.intersect([
          KMSMasterKeyIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The KMS key of the replica that should be used for KMS encryption. To specify a key, use its key ID, Amazon Resource Name (ARN), alias name, or alias ARN. Note that you should only provide this parameter if the key is different from the default DynamoDB KMS key <code>alias/aws/dynamodb</code>.',
            ),
          ),
        ]),
      ),
      ProvisionedThroughputOverride: v.optional(
        v.intersect([
          ProvisionedThroughputOverrideSchema,
          v.pipe(
            v.any(),
            v.description(
              "Replica-specific provisioned throughput. If not specified, uses the source table's provisioned throughput settings.",
            ),
          ),
        ]),
      ),
      GlobalSecondaryIndexes: v.optional(
        v.intersect([
          ReplicaGlobalSecondaryIndexListSchema,
          v.pipe(v.any(), v.description('Replica-specific global secondary index settings.')),
        ]),
      ),
      TableClassOverride: v.optional(
        v.intersect([
          TableClassSchema,
          v.pipe(
            v.any(),
            v.description(
              "Replica-specific table class. If not specified, uses the source table's table class.",
            ),
          ),
        ]),
      ),
    }),
    v.description('Represents a replica to be modified.'),
  ),
  v.metadata({ ref: 'UpdateReplicationGroupMemberAction' }),
)

export type UpdateReplicationGroupMemberAction = v.InferOutput<
  typeof UpdateReplicationGroupMemberActionSchema
>

export const DeleteReplicationGroupMemberActionSchema = v.pipe(
  v.pipe(
    v.object({
      RegionName: v.intersect([
        RegionNameSchema,
        v.pipe(v.any(), v.description('The Region where the replica exists.')),
      ]),
    }),
    v.description('Represents a replica to be deleted.'),
  ),
  v.metadata({ ref: 'DeleteReplicationGroupMemberAction' }),
)

export type DeleteReplicationGroupMemberAction = v.InferOutput<
  typeof DeleteReplicationGroupMemberActionSchema
>

export const ReplicationGroupUpdateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Create: v.intersect([
          CreateReplicationGroupMemberActionSchema,
          v.pipe(
            v.any(),
            v.description('The parameters required for creating a replica for the table.'),
          ),
        ]),
        Update: v.intersect([
          UpdateReplicationGroupMemberActionSchema,
          v.pipe(
            v.any(),
            v.description('The parameters required for updating a replica for the table.'),
          ),
        ]),
        Delete: v.intersect([
          DeleteReplicationGroupMemberActionSchema,
          v.pipe(
            v.any(),
            v.description('The parameters required for deleting a replica for the table.'),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>Represents one of the following:</p> <ul> <li> <p>A new replica to be added to an existing regional table or global table. This request invokes the <code>CreateTableReplica</code> action in the destination Region.</p> </li> <li> <p>New parameters for an existing replica. This request invokes the <code>UpdateTable</code> action in the destination Region.</p> </li> <li> <p>An existing replica to be deleted. The request invokes the <code>DeleteTableReplica</code> action in the destination Region, deleting the replica and all if its items in the destination Region.</p> </li> </ul> <note> <p>When you manually remove a table or global table replica, you do not automatically remove any associated scalable targets, scaling policies, or CloudWatch alarms.</p> </note>',
    ),
  ),
  v.metadata({ ref: 'ReplicationGroupUpdate' }),
)

export type ReplicationGroupUpdate = v.InferOutput<typeof ReplicationGroupUpdateSchema>

export const ReplicationGroupUpdateListSchema = v.pipe(
  v.pipe(v.array(ReplicationGroupUpdateSchema), v.minLength(1)),
  v.metadata({ ref: 'ReplicationGroupUpdateList' }),
)

export type ReplicationGroupUpdateList = v.InferOutput<typeof ReplicationGroupUpdateListSchema>

export const UpdateTableInputSchema = v.pipe(
  v.pipe(
    v.object({
      AttributeDefinitions: v.optional(
        v.intersect([
          AttributeDefinitionsSchema,
          v.pipe(
            v.any(),
            v.description(
              'An array of attributes that describe the key schema for the table and indexes. If you are adding a new global secondary index to the table, <code>AttributeDefinitions</code> must include the key element(s) of the new index.',
            ),
          ),
        ]),
      ),
      TableName: v.intersect([
        TableNameSchema,
        v.pipe(v.any(), v.description('The name of the table to be updated.')),
      ]),
      BillingMode: v.optional(
        v.intersect([
          BillingModeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Controls how you are charged for read and write throughput and how you manage capacity. When switching from pay-per-request to provisioned capacity, initial provisioned capacity values must be set. The initial provisioned capacity values are estimated based on the consumed read and write capacity of your table and global secondary indexes over the past 30 minutes.</p> <ul> <li> <p> <code>PROVISIONED</code> - We recommend using <code>PROVISIONED</code> for predictable workloads. <code>PROVISIONED</code> sets the billing mode to <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.ReadWriteCapacityMode.html#HowItWorks.ProvisionedThroughput.Manual">Provisioned Mode</a>.</p> </li> <li> <p> <code>PAY_PER_REQUEST</code> - We recommend using <code>PAY_PER_REQUEST</code> for unpredictable workloads. <code>PAY_PER_REQUEST</code> sets the billing mode to <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.ReadWriteCapacityMode.html#HowItWorks.OnDemand">On-Demand Mode</a>. </p> </li> </ul>',
            ),
          ),
        ]),
      ),
      ProvisionedThroughput: v.optional(
        v.intersect([
          ProvisionedThroughputSchema,
          v.pipe(
            v.any(),
            v.description(
              'The new provisioned throughput settings for the specified table or index.',
            ),
          ),
        ]),
      ),
      GlobalSecondaryIndexUpdates: v.optional(
        v.intersect([
          GlobalSecondaryIndexUpdateListSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>An array of one or more global secondary indexes for the table. For each index in the array, you can request one action:</p> <ul> <li> <p> <code>Create</code> - add a new global secondary index to the table.</p> </li> <li> <p> <code>Update</code> - modify the provisioned throughput settings of an existing global secondary index.</p> </li> <li> <p> <code>Delete</code> - remove a global secondary index from the table.</p> </li> </ul> <p>You can create or delete only one global secondary index per <code>UpdateTable</code> operation.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/GSI.OnlineOps.html">Managing Global Secondary Indexes</a> in the <i>Amazon DynamoDB Developer Guide</i>. </p>',
            ),
          ),
        ]),
      ),
      StreamSpecification: v.optional(
        v.intersect([
          StreamSpecificationSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>Represents the DynamoDB Streams configuration for the table.</p> <note> <p>You receive a <code>ResourceInUseException</code> if you try to enable a stream on a table that already has a stream, or if you try to disable a stream on a table that doesn't have a stream.</p> </note>",
            ),
          ),
        ]),
      ),
      SSESpecification: v.optional(
        v.intersect([
          SSESpecificationSchema,
          v.pipe(
            v.any(),
            v.description('The new server-side encryption settings for the specified table.'),
          ),
        ]),
      ),
      ReplicaUpdates: v.optional(
        v.intersect([
          ReplicationGroupUpdateListSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A list of replica update actions (create, delete, or update) for the table.</p> <note> <p>This property only applies to <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/globaltables.V2.html">Version 2019.11.21 (Current)</a> of global tables. </p> </note>',
            ),
          ),
        ]),
      ),
      TableClass: v.optional(
        v.intersect([
          TableClassSchema,
          v.pipe(
            v.any(),
            v.description(
              'The table class of the table to be updated. Valid values are <code>STANDARD</code> and <code>STANDARD_INFREQUENT_ACCESS</code>.',
            ),
          ),
        ]),
      ),
      DeletionProtectionEnabled: v.optional(
        v.intersect([
          DeletionProtectionEnabledSchema,
          v.pipe(
            v.any(),
            v.description(
              'Indicates whether deletion protection is to be enabled (true) or disabled (false) on the table.',
            ),
          ),
        ]),
      ),
    }),
    v.description('Represents the input of an <code>UpdateTable</code> operation.'),
  ),
  v.metadata({ ref: 'UpdateTableInput' }),
)

export type UpdateTableInput = v.InferOutput<typeof UpdateTableInputSchema>

export const UpdateTableReplicaAutoScalingOutputSchema = v.pipe(
  v.partial(
    v.object({
      TableAutoScalingDescription: v.intersect([
        TableAutoScalingDescriptionSchema,
        v.pipe(
          v.any(),
          v.description(
            'Returns information about the auto scaling settings of a table with replicas.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateTableReplicaAutoScalingOutput' }),
)

export type UpdateTableReplicaAutoScalingOutput = v.InferOutput<
  typeof UpdateTableReplicaAutoScalingOutputSchema
>

export const GlobalSecondaryIndexAutoScalingUpdateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        IndexName: v.intersect([
          IndexNameSchema,
          v.pipe(v.any(), v.description('The name of the global secondary index.')),
        ]),
        ProvisionedWriteCapacityAutoScalingUpdate: AutoScalingSettingsUpdateSchema,
      }),
    ),
    v.description(
      'Represents the auto scaling settings of a global secondary index for a global table that will be modified.',
    ),
  ),
  v.metadata({ ref: 'GlobalSecondaryIndexAutoScalingUpdate' }),
)

export type GlobalSecondaryIndexAutoScalingUpdate = v.InferOutput<
  typeof GlobalSecondaryIndexAutoScalingUpdateSchema
>

export const GlobalSecondaryIndexAutoScalingUpdateListSchema = v.pipe(
  v.pipe(v.array(GlobalSecondaryIndexAutoScalingUpdateSchema), v.minLength(1)),
  v.metadata({ ref: 'GlobalSecondaryIndexAutoScalingUpdateList' }),
)

export type GlobalSecondaryIndexAutoScalingUpdateList = v.InferOutput<
  typeof GlobalSecondaryIndexAutoScalingUpdateListSchema
>

export const ReplicaGlobalSecondaryIndexAutoScalingUpdateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        IndexName: v.intersect([
          IndexNameSchema,
          v.pipe(v.any(), v.description('The name of the global secondary index.')),
        ]),
        ProvisionedReadCapacityAutoScalingUpdate: AutoScalingSettingsUpdateSchema,
      }),
    ),
    v.description(
      'Represents the auto scaling settings of a global secondary index for a replica that will be modified.',
    ),
  ),
  v.metadata({ ref: 'ReplicaGlobalSecondaryIndexAutoScalingUpdate' }),
)

export type ReplicaGlobalSecondaryIndexAutoScalingUpdate = v.InferOutput<
  typeof ReplicaGlobalSecondaryIndexAutoScalingUpdateSchema
>

export const ReplicaGlobalSecondaryIndexAutoScalingUpdateListSchema = v.pipe(
  v.array(ReplicaGlobalSecondaryIndexAutoScalingUpdateSchema),
  v.metadata({ ref: 'ReplicaGlobalSecondaryIndexAutoScalingUpdateList' }),
)

export type ReplicaGlobalSecondaryIndexAutoScalingUpdateList = v.InferOutput<
  typeof ReplicaGlobalSecondaryIndexAutoScalingUpdateListSchema
>

export const ReplicaAutoScalingUpdateSchema = v.pipe(
  v.pipe(
    v.object({
      RegionName: v.intersect([
        RegionNameSchema,
        v.pipe(v.any(), v.description('The Region where the replica exists.')),
      ]),
      ReplicaGlobalSecondaryIndexUpdates: v.optional(
        v.intersect([
          ReplicaGlobalSecondaryIndexAutoScalingUpdateListSchema,
          v.pipe(
            v.any(),
            v.description(
              'Represents the auto scaling settings of global secondary indexes that will be modified.',
            ),
          ),
        ]),
      ),
      ReplicaProvisionedReadCapacityAutoScalingUpdate: v.optional(AutoScalingSettingsUpdateSchema),
    }),
    v.description('Represents the auto scaling settings of a replica that will be modified.'),
  ),
  v.metadata({ ref: 'ReplicaAutoScalingUpdate' }),
)

export type ReplicaAutoScalingUpdate = v.InferOutput<typeof ReplicaAutoScalingUpdateSchema>

export const ReplicaAutoScalingUpdateListSchema = v.pipe(
  v.pipe(v.array(ReplicaAutoScalingUpdateSchema), v.minLength(1)),
  v.metadata({ ref: 'ReplicaAutoScalingUpdateList' }),
)

export type ReplicaAutoScalingUpdateList = v.InferOutput<typeof ReplicaAutoScalingUpdateListSchema>

export const UpdateTableReplicaAutoScalingInputSchema = v.pipe(
  v.object({
    GlobalSecondaryIndexUpdates: v.optional(
      v.intersect([
        GlobalSecondaryIndexAutoScalingUpdateListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Represents the auto scaling settings of the global secondary indexes of the replica to be updated.',
          ),
        ),
      ]),
    ),
    TableName: v.intersect([
      TableNameSchema,
      v.pipe(v.any(), v.description('The name of the global table to be updated.')),
    ]),
    ProvisionedWriteCapacityAutoScalingUpdate: v.optional(AutoScalingSettingsUpdateSchema),
    ReplicaUpdates: v.optional(
      v.intersect([
        ReplicaAutoScalingUpdateListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Represents the auto scaling settings of replicas of the table that will be modified.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'UpdateTableReplicaAutoScalingInput' }),
)

export type UpdateTableReplicaAutoScalingInput = v.InferOutput<
  typeof UpdateTableReplicaAutoScalingInputSchema
>

export const TimeToLiveEnabledSchema = v.pipe(v.boolean(), v.metadata({ ref: 'TimeToLiveEnabled' }))

export type TimeToLiveEnabled = v.InferOutput<typeof TimeToLiveEnabledSchema>

export const TimeToLiveSpecificationSchema = v.pipe(
  v.pipe(
    v.object({
      Enabled: v.intersect([
        TimeToLiveEnabledSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether TTL is to be enabled (true) or disabled (false) on the table.',
          ),
        ),
      ]),
      AttributeName: v.intersect([
        TimeToLiveAttributeNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the TTL attribute used to store the expiration time for items in the table.',
          ),
        ),
      ]),
    }),
    v.description(
      'Represents the settings used to enable or disable Time to Live (TTL) for the specified table.',
    ),
  ),
  v.metadata({ ref: 'TimeToLiveSpecification' }),
)

export type TimeToLiveSpecification = v.InferOutput<typeof TimeToLiveSpecificationSchema>

export const UpdateTimeToLiveOutputSchema = v.pipe(
  v.partial(
    v.object({
      TimeToLiveSpecification: v.intersect([
        TimeToLiveSpecificationSchema,
        v.pipe(
          v.any(),
          v.description('Represents the output of an <code>UpdateTimeToLive</code> operation.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateTimeToLiveOutput' }),
)

export type UpdateTimeToLiveOutput = v.InferOutput<typeof UpdateTimeToLiveOutputSchema>

export const UpdateTimeToLiveInputSchema = v.pipe(
  v.pipe(
    v.object({
      TableName: v.intersect([
        TableNameSchema,
        v.pipe(v.any(), v.description('The name of the table to be configured.')),
      ]),
      TimeToLiveSpecification: v.intersect([
        TimeToLiveSpecificationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Represents the settings used to enable or disable Time to Live for the specified table.',
          ),
        ),
      ]),
    }),
    v.description('Represents the input of an <code>UpdateTimeToLive</code> operation.'),
  ),
  v.metadata({ ref: 'UpdateTimeToLiveInput' }),
)

export type UpdateTimeToLiveInput = v.InferOutput<typeof UpdateTimeToLiveInputSchema>

export const ExpressionAttributeNameVariableSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'ExpressionAttributeNameVariable' }),
)

export type ExpressionAttributeNameVariable = v.InferOutput<
  typeof ExpressionAttributeNameVariableSchema
>

export const ExpressionAttributeValueVariableSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'ExpressionAttributeValueVariable' }),
)

export type ExpressionAttributeValueVariable = v.InferOutput<
  typeof ExpressionAttributeValueVariableSchema
>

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
