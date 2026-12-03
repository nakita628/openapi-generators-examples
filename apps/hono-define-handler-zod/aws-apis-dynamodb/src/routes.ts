import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const BatchStatementErrorCodeEnumSchema = z.enum([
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
])

export type BatchStatementErrorCodeEnum = z.infer<typeof BatchStatementErrorCodeEnumSchema>

export const StringSchema = z.string()

export type String = z.infer<typeof StringSchema>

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

export const BatchStatementErrorSchema = z
  .object({
    Code: z
      .intersection(
        BatchStatementErrorCodeEnumSchema,
        z
          .any()
          .meta({
            description: ' The error code associated with the failed PartiQL batch statement. ',
          }),
      )
      .exactOptional(),
    Message: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: ' The error message associated with the PartiQL batch response. ' }),
      )
      .exactOptional(),
    Item: z
      .intersection(
        AttributeMapSchema,
        z
          .any()
          .meta({
            description:
              'The item which caused the condition check to fail. This will be set if ReturnValuesOnConditionCheckFailure is specified as <code>ALL_OLD</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: ' An error associated with a statement in a PartiQL batch that was run. ' })

export type BatchStatementError = z.infer<typeof BatchStatementErrorSchema>

export const TableNameSchema = z
  .string()
  .regex(/[a-zA-Z0-9_.-]+/)
  .min(3)
  .max(255)

export type TableName = z.infer<typeof TableNameSchema>

export const BatchStatementResponseSchema = z
  .object({
    Error: z
      .intersection(
        BatchStatementErrorSchema,
        z
          .any()
          .meta({ description: ' The error associated with a failed PartiQL batch statement. ' }),
      )
      .exactOptional(),
    TableName: z
      .intersection(
        TableNameSchema,
        z
          .any()
          .meta({
            description: ' The table name associated with a failed PartiQL batch statement. ',
          }),
      )
      .exactOptional(),
    Item: z
      .intersection(
        AttributeMapSchema,
        z.any().meta({ description: ' A DynamoDB item associated with a BatchStatementResponse ' }),
      )
      .exactOptional(),
  })
  .meta({ description: ' A PartiQL batch statement response.. ' })

export type BatchStatementResponse = z.infer<typeof BatchStatementResponseSchema>

export const PartiQLBatchResponseSchema = z.array(BatchStatementResponseSchema)

export type PartiQLBatchResponse = z.infer<typeof PartiQLBatchResponseSchema>

export const ConsumedCapacityUnitsSchema = z.number()

export type ConsumedCapacityUnits = z.infer<typeof ConsumedCapacityUnitsSchema>

export const CapacitySchema = z
  .object({
    ReadCapacityUnits: z
      .intersection(
        ConsumedCapacityUnitsSchema,
        z
          .any()
          .meta({
            description: 'The total number of read capacity units consumed on a table or an index.',
          }),
      )
      .exactOptional(),
    WriteCapacityUnits: z
      .intersection(
        ConsumedCapacityUnitsSchema,
        z
          .any()
          .meta({
            description:
              'The total number of write capacity units consumed on a table or an index.',
          }),
      )
      .exactOptional(),
    CapacityUnits: z
      .intersection(
        ConsumedCapacityUnitsSchema,
        z
          .any()
          .meta({
            description: 'The total number of capacity units consumed on a table or an index.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents the amount of provisioned throughput capacity consumed on a table or an index.',
  })

export type Capacity = z.infer<typeof CapacitySchema>

export const SecondaryIndexesCapacityMapSchema = z.record(z.string(), CapacitySchema)

export type SecondaryIndexesCapacityMap = z.infer<typeof SecondaryIndexesCapacityMapSchema>

export const ConsumedCapacitySchema = z
  .object({
    TableName: z
      .intersection(
        TableNameSchema,
        z.any().meta({ description: 'The name of the table that was affected by the operation.' }),
      )
      .exactOptional(),
    CapacityUnits: z
      .intersection(
        ConsumedCapacityUnitsSchema,
        z
          .any()
          .meta({ description: 'The total number of capacity units consumed by the operation.' }),
      )
      .exactOptional(),
    ReadCapacityUnits: z
      .intersection(
        ConsumedCapacityUnitsSchema,
        z
          .any()
          .meta({
            description: 'The total number of read capacity units consumed by the operation.',
          }),
      )
      .exactOptional(),
    WriteCapacityUnits: z
      .intersection(
        ConsumedCapacityUnitsSchema,
        z
          .any()
          .meta({
            description: 'The total number of write capacity units consumed by the operation.',
          }),
      )
      .exactOptional(),
    Table: z
      .intersection(
        CapacitySchema,
        z
          .any()
          .meta({
            description:
              'The amount of throughput consumed on the table affected by the operation.',
          }),
      )
      .exactOptional(),
    LocalSecondaryIndexes: z
      .intersection(
        SecondaryIndexesCapacityMapSchema,
        z
          .any()
          .meta({
            description:
              'The amount of throughput consumed on each local index affected by the operation.',
          }),
      )
      .exactOptional(),
    GlobalSecondaryIndexes: z
      .intersection(
        SecondaryIndexesCapacityMapSchema,
        z
          .any()
          .meta({
            description:
              'The amount of throughput consumed on each global index affected by the operation.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The capacity units consumed by an operation. The data returned includes the total provisioned throughput consumed, along with statistics for the table and any indexes involved in the operation. <code>ConsumedCapacity</code> is only returned if the request asked for it. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/ProvisionedThroughputIntro.html">Provisioned Throughput</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
  })

export type ConsumedCapacity = z.infer<typeof ConsumedCapacitySchema>

export const ConsumedCapacityMultipleSchema = z.array(ConsumedCapacitySchema)

export type ConsumedCapacityMultiple = z.infer<typeof ConsumedCapacityMultipleSchema>

export const BatchExecuteStatementOutputSchema = z.object({
  Responses: z
    .intersection(
      PartiQLBatchResponseSchema,
      z
        .any()
        .meta({
          description:
            'The response to each PartiQL statement in the batch. The values of the list are ordered according to the ordering of the request statements.',
        }),
    )
    .exactOptional(),
  ConsumedCapacity: z
    .intersection(
      ConsumedCapacityMultipleSchema,
      z
        .any()
        .meta({
          description:
            'The capacity units consumed by the entire operation. The values of the list are ordered according to the ordering of the statements.',
        }),
    )
    .exactOptional(),
})

export type BatchExecuteStatementOutput = z.infer<typeof BatchExecuteStatementOutputSchema>

export const PartiQLStatementSchema = z.string().min(1).max(8192)

export type PartiQLStatement = z.infer<typeof PartiQLStatementSchema>

export const PreparedStatementParametersSchema = z.array(AttributeValueSchema).min(1)

export type PreparedStatementParameters = z.infer<typeof PreparedStatementParametersSchema>

export const ConsistentReadSchema = z.boolean()

export type ConsistentRead = z.infer<typeof ConsistentReadSchema>

export const ReturnValuesOnConditionCheckFailureSchema = z.enum(['ALL_OLD', 'NONE'])

export type ReturnValuesOnConditionCheckFailure = z.infer<
  typeof ReturnValuesOnConditionCheckFailureSchema
>

export const BatchStatementRequestSchema = z
  .object({
    Statement: z.intersection(
      PartiQLStatementSchema,
      z.any().meta({ description: ' A valid PartiQL statement. ' }),
    ),
    Parameters: z
      .intersection(
        PreparedStatementParametersSchema,
        z
          .any()
          .meta({
            description:
              ' The parameters associated with a PartiQL statement in the batch request. ',
          }),
      )
      .exactOptional(),
    ConsistentRead: z
      .intersection(
        ConsistentReadSchema,
        z.any().meta({ description: ' The read consistency of the PartiQL batch request. ' }),
      )
      .exactOptional(),
    ReturnValuesOnConditionCheckFailure: z
      .intersection(
        ReturnValuesOnConditionCheckFailureSchema,
        z
          .any()
          .meta({
            description:
              '<p>An optional parameter that returns the item attributes for a PartiQL batch request operation that failed a condition check.</p> <p>There is no additional cost associated with requesting a return value aside from the small network and processing overhead of receiving a larger response. No read capacity units are consumed.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: ' A PartiQL batch statement request. ' })

export type BatchStatementRequest = z.infer<typeof BatchStatementRequestSchema>

export const PartiQLBatchRequestSchema = z.array(BatchStatementRequestSchema).min(1).max(25)

export type PartiQLBatchRequest = z.infer<typeof PartiQLBatchRequestSchema>

export const ReturnConsumedCapacitySchema = z
  .enum(['INDEXES', 'TOTAL', 'NONE'])
  .meta({
    description:
      '<p>Determines the level of detail about either provisioned or on-demand throughput consumption that is returned in the response:</p> <ul> <li> <p> <code>INDEXES</code> - The response includes the aggregate <code>ConsumedCapacity</code> for the operation, together with <code>ConsumedCapacity</code> for each table and secondary index that was accessed.</p> <p>Note that some operations, such as <code>GetItem</code> and <code>BatchGetItem</code>, do not access any indexes at all. In these cases, specifying <code>INDEXES</code> will only return <code>ConsumedCapacity</code> information for table(s).</p> </li> <li> <p> <code>TOTAL</code> - The response includes only the aggregate <code>ConsumedCapacity</code> for the operation.</p> </li> <li> <p> <code>NONE</code> - No <code>ConsumedCapacity</code> details are included in the response.</p> </li> </ul>',
  })

export type ReturnConsumedCapacity = z.infer<typeof ReturnConsumedCapacitySchema>

export const BatchExecuteStatementInputSchema = z.object({
  Statements: z.intersection(
    PartiQLBatchRequestSchema,
    z.any().meta({ description: 'The list of PartiQL statements representing the batch to run.' }),
  ),
  ReturnConsumedCapacity: ReturnConsumedCapacitySchema.exactOptional(),
})

export type BatchExecuteStatementInput = z.infer<typeof BatchExecuteStatementInputSchema>

export const RequestLimitExceededSchema = z.any()

export type RequestLimitExceeded = z.infer<typeof RequestLimitExceededSchema>

export const InternalServerErrorSchema = z.any()

export type InternalServerError = z.infer<typeof InternalServerErrorSchema>

export const ItemListSchema = z.array(AttributeMapSchema)

export type ItemList = z.infer<typeof ItemListSchema>

export const BatchGetResponseMapSchema = z.record(z.string(), ItemListSchema)

export type BatchGetResponseMap = z.infer<typeof BatchGetResponseMapSchema>

export const KeySchema = z.record(z.string(), AttributeValueSchema)

export type Key = z.infer<typeof KeySchema>

export const KeyListSchema = z.array(KeySchema).min(1).max(100)

export type KeyList = z.infer<typeof KeyListSchema>

export const AttributeNameSchema = z.string().max(65535)

export type AttributeName = z.infer<typeof AttributeNameSchema>

export const AttributeNameListSchema = z.array(AttributeNameSchema).min(1)

export type AttributeNameList = z.infer<typeof AttributeNameListSchema>

export const ProjectionExpressionSchema = z.string()

export type ProjectionExpression = z.infer<typeof ProjectionExpressionSchema>

export const ExpressionAttributeNameMapSchema = z.record(z.string(), AttributeNameSchema)

export type ExpressionAttributeNameMap = z.infer<typeof ExpressionAttributeNameMapSchema>

export const KeysAndAttributesSchema = z
  .object({
    Keys: z.intersection(
      KeyListSchema,
      z
        .any()
        .meta({
          description:
            'The primary key attribute values that define the items and the attributes associated with the items.',
        }),
    ),
    AttributesToGet: z
      .intersection(
        AttributeNameListSchema,
        z
          .any()
          .meta({
            description:
              'This is a legacy parameter. Use <code>ProjectionExpression</code> instead. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/LegacyConditionalParameters.html">Legacy Conditional Parameters</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
          }),
      )
      .exactOptional(),
    ConsistentRead: z
      .intersection(
        ConsistentReadSchema,
        z
          .any()
          .meta({
            description:
              'The consistency of a read operation. If set to <code>true</code>, then a strongly consistent read is used; otherwise, an eventually consistent read is used.',
          }),
      )
      .exactOptional(),
    ProjectionExpression: z
      .intersection(
        ProjectionExpressionSchema,
        z
          .any()
          .meta({
            description:
              '<p>A string that identifies one or more attributes to retrieve from the table. These attributes can include scalars, sets, or elements of a JSON document. The attributes in the <code>ProjectionExpression</code> must be separated by commas.</p> <p>If no attribute names are specified, then all attributes will be returned. If any of the requested attributes are not found, they will not appear in the result.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.AccessingItemAttributes.html">Accessing Item Attributes</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    ExpressionAttributeNames: z
      .intersection(
        ExpressionAttributeNameMapSchema,
        z
          .any()
          .meta({
            description:
              '<p>One or more substitution tokens for attribute names in an expression. The following are some use cases for using <code>ExpressionAttributeNames</code>:</p> <ul> <li> <p>To access an attribute whose name conflicts with a DynamoDB reserved word.</p> </li> <li> <p>To create a placeholder for repeating occurrences of an attribute name in an expression.</p> </li> <li> <p>To prevent special characters in an attribute name from being misinterpreted in an expression.</p> </li> </ul> <p>Use the <b>#</b> character in an expression to dereference an attribute name. For example, consider the following attribute name:</p> <ul> <li> <p> <code>Percentile</code> </p> </li> </ul> <p>The name of this attribute conflicts with a reserved word, so it cannot be used directly in an expression. (For the complete list of reserved words, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/ReservedWords.html">Reserved Words</a> in the <i>Amazon DynamoDB Developer Guide</i>). To work around this, you could specify the following for <code>ExpressionAttributeNames</code>:</p> <ul> <li> <p> <code>{"#P":"Percentile"}</code> </p> </li> </ul> <p>You could then use this substitution in an expression, as in this example:</p> <ul> <li> <p> <code>#P = :val</code> </p> </li> </ul> <note> <p>Tokens that begin with the <b>:</b> character are <i>expression attribute values</i>, which are placeholders for the actual value at runtime.</p> </note> <p>For more information on expression attribute names, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.AccessingItemAttributes.html">Accessing Item Attributes</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Represents a set of primary keys and, for each key, the attributes to retrieve from the table.</p> <p>For each primary key, you must provide <i>all</i> of the key attributes. For example, with a simple primary key, you only need to provide the partition key. For a composite primary key, you must provide <i>both</i> the partition key and the sort key.</p>',
  })

export type KeysAndAttributes = z.infer<typeof KeysAndAttributesSchema>

export const BatchGetRequestMapSchema = z.record(z.string(), KeysAndAttributesSchema)

export type BatchGetRequestMap = z.infer<typeof BatchGetRequestMapSchema>

export const BatchGetItemOutputSchema = z
  .object({
    Responses: z
      .intersection(
        BatchGetResponseMapSchema,
        z
          .any()
          .meta({
            description:
              'A map of table name to a list of items. Each object in <code>Responses</code> consists of a table name, along with a map of attribute data consisting of the data type and attribute value.',
          }),
      )
      .exactOptional(),
    UnprocessedKeys: z
      .intersection(
        BatchGetRequestMapSchema,
        z
          .any()
          .meta({
            description:
              '<p>A map of tables and their respective keys that were not processed with the current response. The <code>UnprocessedKeys</code> value is in the same form as <code>RequestItems</code>, so the value can be provided directly to a subsequent <code>BatchGetItem</code> operation. For more information, see <code>RequestItems</code> in the Request Parameters section.</p> <p>Each element consists of:</p> <ul> <li> <p> <code>Keys</code> - An array of primary key attribute values that define specific items in the table.</p> </li> <li> <p> <code>ProjectionExpression</code> - One or more attributes to be retrieved from the table or index. By default, all attributes are returned. If a requested attribute is not found, it does not appear in the result.</p> </li> <li> <p> <code>ConsistentRead</code> - The consistency of a read operation. If set to <code>true</code>, then a strongly consistent read is used; otherwise, an eventually consistent read is used.</p> </li> </ul> <p>If there are no unprocessed keys remaining, the response contains an empty <code>UnprocessedKeys</code> map.</p>',
          }),
      )
      .exactOptional(),
    ConsumedCapacity: z
      .intersection(
        ConsumedCapacityMultipleSchema,
        z
          .any()
          .meta({
            description:
              '<p>The read capacity units consumed by the entire <code>BatchGetItem</code> operation.</p> <p>Each element consists of:</p> <ul> <li> <p> <code>TableName</code> - The table that consumed the provisioned throughput.</p> </li> <li> <p> <code>CapacityUnits</code> - The total number of capacity units consumed.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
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
  })

export type BatchGetItemOutput = z.infer<typeof BatchGetItemOutputSchema>

export const BatchGetItemInputSchema = z
  .object({
    RequestItems: z.intersection(
      BatchGetRequestMapSchema,
      z
        .any()
        .meta({
          description:
            '<p>A map of one or more table names and, for each table, a map that describes one or more items to retrieve from that table. Each table name can be used only once per <code>BatchGetItem</code> request.</p> <p>Each element in the map of items to retrieve consists of the following:</p> <ul> <li> <p> <code>ConsistentRead</code> - If <code>true</code>, a strongly consistent read is used; if <code>false</code> (the default), an eventually consistent read is used.</p> </li> <li> <p> <code>ExpressionAttributeNames</code> - One or more substitution tokens for attribute names in the <code>ProjectionExpression</code> parameter. The following are some use cases for using <code>ExpressionAttributeNames</code>:</p> <ul> <li> <p>To access an attribute whose name conflicts with a DynamoDB reserved word.</p> </li> <li> <p>To create a placeholder for repeating occurrences of an attribute name in an expression.</p> </li> <li> <p>To prevent special characters in an attribute name from being misinterpreted in an expression.</p> </li> </ul> <p>Use the <b>#</b> character in an expression to dereference an attribute name. For example, consider the following attribute name:</p> <ul> <li> <p> <code>Percentile</code> </p> </li> </ul> <p>The name of this attribute conflicts with a reserved word, so it cannot be used directly in an expression. (For the complete list of reserved words, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/ReservedWords.html">Reserved Words</a> in the <i>Amazon DynamoDB Developer Guide</i>). To work around this, you could specify the following for <code>ExpressionAttributeNames</code>:</p> <ul> <li> <p> <code>{"#P":"Percentile"}</code> </p> </li> </ul> <p>You could then use this substitution in an expression, as in this example:</p> <ul> <li> <p> <code>#P = :val</code> </p> </li> </ul> <note> <p>Tokens that begin with the <b>:</b> character are <i>expression attribute values</i>, which are placeholders for the actual value at runtime.</p> </note> <p>For more information about expression attribute names, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.AccessingItemAttributes.html">Accessing Item Attributes</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p> </li> <li> <p> <code>Keys</code> - An array of primary key attribute values that define specific items in the table. For each primary key, you must provide <i>all</i> of the key attributes. For example, with a simple primary key, you only need to provide the partition key value. For a composite key, you must provide <i>both</i> the partition key value and the sort key value.</p> </li> <li> <p> <code>ProjectionExpression</code> - A string that identifies one or more attributes to retrieve from the table. These attributes can include scalars, sets, or elements of a JSON document. The attributes in the expression must be separated by commas.</p> <p>If no attribute names are specified, then all attributes are returned. If any of the requested attributes are not found, they do not appear in the result.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.AccessingItemAttributes.html">Accessing Item Attributes</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p> </li> <li> <p> <code>AttributesToGet</code> - This is a legacy parameter. Use <code>ProjectionExpression</code> instead. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/LegacyConditionalParameters.AttributesToGet.html">AttributesToGet</a> in the <i>Amazon DynamoDB Developer Guide</i>. </p> </li> </ul>',
        }),
    ),
    ReturnConsumedCapacity: ReturnConsumedCapacitySchema.exactOptional(),
  })
  .meta({ description: 'Represents the input of a <code>BatchGetItem</code> operation.' })

export type BatchGetItemInput = z.infer<typeof BatchGetItemInputSchema>

export const ProvisionedThroughputExceededExceptionSchema = z.any()

export type ProvisionedThroughputExceededException = z.infer<
  typeof ProvisionedThroughputExceededExceptionSchema
>

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const PutItemInputAttributeMapSchema = z.record(z.string(), AttributeValueSchema)

export type PutItemInputAttributeMap = z.infer<typeof PutItemInputAttributeMapSchema>

export const PutRequestSchema = z
  .object({
    Item: z.intersection(
      PutItemInputAttributeMapSchema,
      z
        .any()
        .meta({
          description:
            "A map of attribute name to attribute values, representing the primary key of an item to be processed by <code>PutItem</code>. All of the table's primary key attributes must be specified, and their data types must match those of the table's key schema. If any attributes are present in the item that are part of an index key schema for the table, their types must match the index key schema.",
        }),
    ),
  })
  .meta({
    description: 'Represents a request to perform a <code>PutItem</code> operation on an item.',
  })

export type PutRequest = z.infer<typeof PutRequestSchema>

export const DeleteRequestSchema = z
  .object({
    Key: z.intersection(
      KeySchema,
      z
        .any()
        .meta({
          description:
            "A map of attribute name to attribute values, representing the primary key of the item to delete. All of the table's primary key attributes must be specified, and their data types must match those of the table's key schema.",
        }),
    ),
  })
  .meta({
    description: 'Represents a request to perform a <code>DeleteItem</code> operation on an item.',
  })

export type DeleteRequest = z.infer<typeof DeleteRequestSchema>

export const WriteRequestSchema = z
  .object({
    PutRequest: z
      .intersection(
        PutRequestSchema,
        z.any().meta({ description: 'A request to perform a <code>PutItem</code> operation.' }),
      )
      .exactOptional(),
    DeleteRequest: z
      .intersection(
        DeleteRequestSchema,
        z.any().meta({ description: 'A request to perform a <code>DeleteItem</code> operation.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents an operation to perform - either <code>DeleteItem</code> or <code>PutItem</code>. You can only request one of these operations, not both, in a single <code>WriteRequest</code>. If you do need to perform both of these operations, you need to provide two separate <code>WriteRequest</code> objects.',
  })

export type WriteRequest = z.infer<typeof WriteRequestSchema>

export const WriteRequestsSchema = z.array(WriteRequestSchema).min(1).max(25)

export type WriteRequests = z.infer<typeof WriteRequestsSchema>

export const BatchWriteItemRequestMapSchema = z.record(z.string(), WriteRequestsSchema)

export type BatchWriteItemRequestMap = z.infer<typeof BatchWriteItemRequestMapSchema>

export const ItemCollectionKeyAttributeMapSchema = z.record(z.string(), AttributeValueSchema)

export type ItemCollectionKeyAttributeMap = z.infer<typeof ItemCollectionKeyAttributeMapSchema>

export const ItemCollectionSizeEstimateBoundSchema = z.number()

export type ItemCollectionSizeEstimateBound = z.infer<typeof ItemCollectionSizeEstimateBoundSchema>

export const ItemCollectionSizeEstimateRangeSchema = z.array(ItemCollectionSizeEstimateBoundSchema)

export type ItemCollectionSizeEstimateRange = z.infer<typeof ItemCollectionSizeEstimateRangeSchema>

export const ItemCollectionMetricsSchema = z
  .object({
    ItemCollectionKey: z
      .intersection(
        ItemCollectionKeyAttributeMapSchema,
        z
          .any()
          .meta({
            description:
              'The partition key value of the item collection. This value is the same as the partition key value of the item.',
          }),
      )
      .exactOptional(),
    SizeEstimateRangeGB: z
      .intersection(
        ItemCollectionSizeEstimateRangeSchema,
        z
          .any()
          .meta({
            description:
              '<p>An estimate of item collection size, in gigabytes. This value is a two-element array containing a lower bound and an upper bound for the estimate. The estimate includes the size of all the items in the table, plus the size of all attributes projected into all of the local secondary indexes on that table. Use this estimate to measure whether a local secondary index is approaching its size limit.</p> <p>The estimate is subject to change over time; therefore, do not rely on the precision or accuracy of the estimate.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information about item collections, if any, that were affected by the operation. <code>ItemCollectionMetrics</code> is only returned if the request asked for it. If the table does not have any local secondary indexes, this information is not returned in the response.',
  })

export type ItemCollectionMetrics = z.infer<typeof ItemCollectionMetricsSchema>

export const ItemCollectionMetricsMultipleSchema = z.array(ItemCollectionMetricsSchema)

export type ItemCollectionMetricsMultiple = z.infer<typeof ItemCollectionMetricsMultipleSchema>

export const ItemCollectionMetricsPerTableSchema = z.record(
  z.string(),
  ItemCollectionMetricsMultipleSchema,
)

export type ItemCollectionMetricsPerTable = z.infer<typeof ItemCollectionMetricsPerTableSchema>

export const BatchWriteItemOutputSchema = z
  .object({
    UnprocessedItems: z
      .intersection(
        BatchWriteItemRequestMapSchema,
        z
          .any()
          .meta({
            description:
              "<p>A map of tables and requests against those tables that were not processed. The <code>UnprocessedItems</code> value is in the same form as <code>RequestItems</code>, so you can provide this value directly to a subsequent <code>BatchWriteItem</code> operation. For more information, see <code>RequestItems</code> in the Request Parameters section.</p> <p>Each <code>UnprocessedItems</code> entry consists of a table name and, for that table, a list of operations to perform (<code>DeleteRequest</code> or <code>PutRequest</code>).</p> <ul> <li> <p> <code>DeleteRequest</code> - Perform a <code>DeleteItem</code> operation on the specified item. The item to be deleted is identified by a <code>Key</code> subelement:</p> <ul> <li> <p> <code>Key</code> - A map of primary key attribute values that uniquely identify the item. Each entry in this map consists of an attribute name and an attribute value.</p> </li> </ul> </li> <li> <p> <code>PutRequest</code> - Perform a <code>PutItem</code> operation on the specified item. The item to be put is identified by an <code>Item</code> subelement:</p> <ul> <li> <p> <code>Item</code> - A map of attributes and their values. Each entry in this map consists of an attribute name and an attribute value. Attribute values must not be null; string and binary type attributes must have lengths greater than zero; and set type attributes must not be empty. Requests that contain empty values will be rejected with a <code>ValidationException</code> exception.</p> <p>If you specify any attributes that are part of an index key, then the data types for those attributes must match those of the schema in the table's attribute definition.</p> </li> </ul> </li> </ul> <p>If there are no unprocessed items remaining, the response contains an empty <code>UnprocessedItems</code> map.</p>",
          }),
      )
      .exactOptional(),
    ItemCollectionMetrics: z
      .intersection(
        ItemCollectionMetricsPerTableSchema,
        z
          .any()
          .meta({
            description:
              '<p>A list of tables that were processed by <code>BatchWriteItem</code> and, for each table, information about any item collections that were affected by individual <code>DeleteItem</code> or <code>PutItem</code> operations.</p> <p>Each entry consists of the following subelements:</p> <ul> <li> <p> <code>ItemCollectionKey</code> - The partition key value of the item collection. This is the same as the partition key value of the item.</p> </li> <li> <p> <code>SizeEstimateRangeGB</code> - An estimate of item collection size, expressed in GB. This is a two-element array containing a lower bound and an upper bound for the estimate. The estimate includes the size of all the items in the table, plus the size of all attributes projected into all of the local secondary indexes on the table. Use this estimate to measure whether a local secondary index is approaching its size limit.</p> <p>The estimate is subject to change over time; therefore, do not rely on the precision or accuracy of the estimate.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    ConsumedCapacity: z
      .intersection(
        ConsumedCapacityMultipleSchema,
        z
          .any()
          .meta({
            description:
              '<p>The capacity units consumed by the entire <code>BatchWriteItem</code> operation.</p> <p>Each element consists of:</p> <ul> <li> <p> <code>TableName</code> - The table that consumed the provisioned throughput.</p> </li> <li> <p> <code>CapacityUnits</code> - The total number of capacity units consumed.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Represents the output of a <code>BatchWriteItem</code> operation.',
    examples: [{}],
  })

export type BatchWriteItemOutput = z.infer<typeof BatchWriteItemOutputSchema>

export const ReturnItemCollectionMetricsSchema = z.enum(['SIZE', 'NONE'])

export type ReturnItemCollectionMetrics = z.infer<typeof ReturnItemCollectionMetricsSchema>

export const BatchWriteItemInputSchema = z
  .object({
    RequestItems: z.intersection(
      BatchWriteItemRequestMapSchema,
      z
        .any()
        .meta({
          description:
            "<p>A map of one or more table names and, for each table, a list of operations to be performed (<code>DeleteRequest</code> or <code>PutRequest</code>). Each element in the map consists of the following:</p> <ul> <li> <p> <code>DeleteRequest</code> - Perform a <code>DeleteItem</code> operation on the specified item. The item to be deleted is identified by a <code>Key</code> subelement:</p> <ul> <li> <p> <code>Key</code> - A map of primary key attribute values that uniquely identify the item. Each entry in this map consists of an attribute name and an attribute value. For each primary key, you must provide <i>all</i> of the key attributes. For example, with a simple primary key, you only need to provide a value for the partition key. For a composite primary key, you must provide values for <i>both</i> the partition key and the sort key.</p> </li> </ul> </li> <li> <p> <code>PutRequest</code> - Perform a <code>PutItem</code> operation on the specified item. The item to be put is identified by an <code>Item</code> subelement:</p> <ul> <li> <p> <code>Item</code> - A map of attributes and their values. Each entry in this map consists of an attribute name and an attribute value. Attribute values must not be null; string and binary type attributes must have lengths greater than zero; and set type attributes must not be empty. Requests that contain empty values are rejected with a <code>ValidationException</code> exception.</p> <p>If you specify any attributes that are part of an index key, then the data types for those attributes must match those of the schema in the table's attribute definition.</p> </li> </ul> </li> </ul>",
        }),
    ),
    ReturnConsumedCapacity: ReturnConsumedCapacitySchema.exactOptional(),
    ReturnItemCollectionMetrics: z
      .intersection(
        ReturnItemCollectionMetricsSchema,
        z
          .any()
          .meta({
            description:
              'Determines whether item collection metrics are returned. If set to <code>SIZE</code>, the response includes statistics about item collections, if any, that were modified during the operation are returned in the response. If set to <code>NONE</code> (the default), no statistics are returned.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the input of a <code>BatchWriteItem</code> operation.' })

export type BatchWriteItemInput = z.infer<typeof BatchWriteItemInputSchema>

export const ItemCollectionSizeLimitExceededExceptionSchema = z.any()

export type ItemCollectionSizeLimitExceededException = z.infer<
  typeof ItemCollectionSizeLimitExceededExceptionSchema
>

export const BackupArnSchema = z.string().min(37).max(1024)

export type BackupArn = z.infer<typeof BackupArnSchema>

export const BackupNameSchema = z
  .string()
  .regex(/[a-zA-Z0-9_.-]+/)
  .min(3)
  .max(255)

export type BackupName = z.infer<typeof BackupNameSchema>

export const BackupSizeBytesSchema = z.int().min(0)

export type BackupSizeBytes = z.infer<typeof BackupSizeBytesSchema>

export const BackupStatusSchema = z.enum(['CREATING', 'DELETED', 'AVAILABLE'])

export type BackupStatus = z.infer<typeof BackupStatusSchema>

export const BackupTypeSchema = z.enum(['USER', 'SYSTEM', 'AWS_BACKUP'])

export type BackupType = z.infer<typeof BackupTypeSchema>

export const BackupCreationDateTimeSchema = z.iso.datetime({ offset: true })

export type BackupCreationDateTime = z.infer<typeof BackupCreationDateTimeSchema>

export const DateSchema = z.iso.datetime({ offset: true })

export type Date = z.infer<typeof DateSchema>

export const BackupDetailsSchema = z
  .object({
    BackupArn: z.intersection(
      BackupArnSchema,
      z.any().meta({ description: 'ARN associated with the backup.' }),
    ),
    BackupName: z.intersection(
      BackupNameSchema,
      z.any().meta({ description: 'Name of the requested backup.' }),
    ),
    BackupSizeBytes: z
      .intersection(
        BackupSizeBytesSchema,
        z
          .any()
          .meta({
            description:
              'Size of the backup in bytes. DynamoDB updates this value approximately every six hours. Recent changes might not be reflected in this value.',
          }),
      )
      .exactOptional(),
    BackupStatus: z.intersection(
      BackupStatusSchema,
      z
        .any()
        .meta({
          description: 'Backup can be in one of the following states: CREATING, ACTIVE, DELETED. ',
        }),
    ),
    BackupType: z.intersection(
      BackupTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>BackupType:</p> <ul> <li> <p> <code>USER</code> - You create and manage these using the on-demand backup feature.</p> </li> <li> <p> <code>SYSTEM</code> - If you delete a table with point-in-time recovery enabled, a <code>SYSTEM</code> backup is automatically created and is retained for 35 days (at no additional cost). System backups allow you to restore the deleted table to the state it was in just before the point of deletion. </p> </li> <li> <p> <code>AWS_BACKUP</code> - On-demand backup created by you from Backup service.</p> </li> </ul>',
        }),
    ),
    BackupCreationDateTime: z.intersection(
      BackupCreationDateTimeSchema,
      z
        .any()
        .meta({
          description:
            'Time at which the backup was created. This is the request time of the backup. ',
        }),
    ),
    BackupExpiryDateTime: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({
            description:
              'Time at which the automatic on-demand backup created by DynamoDB will expire. This <code>SYSTEM</code> on-demand backup expires automatically 35 days after its creation.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the details of the backup created for the table.' })

export type BackupDetails = z.infer<typeof BackupDetailsSchema>

export const CreateBackupOutputSchema = z.object({
  BackupDetails: z
    .intersection(
      BackupDetailsSchema,
      z.any().meta({ description: 'Contains the details of the backup created for the table.' }),
    )
    .exactOptional(),
})

export type CreateBackupOutput = z.infer<typeof CreateBackupOutputSchema>

export const CreateBackupInputSchema = z.object({
  TableName: z.intersection(
    TableNameSchema,
    z.any().meta({ description: 'The name of the table.' }),
  ),
  BackupName: z.intersection(
    BackupNameSchema,
    z.any().meta({ description: 'Specified name for the backup.' }),
  ),
})

export type CreateBackupInput = z.infer<typeof CreateBackupInputSchema>

export const TableNotFoundExceptionSchema = z.any()

export type TableNotFoundException = z.infer<typeof TableNotFoundExceptionSchema>

export const TableInUseExceptionSchema = z.any()

export type TableInUseException = z.infer<typeof TableInUseExceptionSchema>

export const ContinuousBackupsUnavailableExceptionSchema = z.any()

export type ContinuousBackupsUnavailableException = z.infer<
  typeof ContinuousBackupsUnavailableExceptionSchema
>

export const BackupInUseExceptionSchema = z.any()

export type BackupInUseException = z.infer<typeof BackupInUseExceptionSchema>

export const LimitExceededExceptionSchema = z.any()

export type LimitExceededException = z.infer<typeof LimitExceededExceptionSchema>

export const RegionNameSchema = z.string()

export type RegionName = z.infer<typeof RegionNameSchema>

export const ReplicaStatusSchema = z.enum([
  'CREATING',
  'CREATION_FAILED',
  'UPDATING',
  'DELETING',
  'ACTIVE',
  'REGION_DISABLED',
  'INACCESSIBLE_ENCRYPTION_CREDENTIALS',
])

export type ReplicaStatus = z.infer<typeof ReplicaStatusSchema>

export const ReplicaStatusDescriptionSchema = z.string()

export type ReplicaStatusDescription = z.infer<typeof ReplicaStatusDescriptionSchema>

export const ReplicaStatusPercentProgressSchema = z.string()

export type ReplicaStatusPercentProgress = z.infer<typeof ReplicaStatusPercentProgressSchema>

export const KMSMasterKeyIdSchema = z.string()

export type KMSMasterKeyId = z.infer<typeof KMSMasterKeyIdSchema>

export const PositiveLongObjectSchema = z.int().min(1)

export type PositiveLongObject = z.infer<typeof PositiveLongObjectSchema>

export const ProvisionedThroughputOverrideSchema = z
  .object({
    ReadCapacityUnits: z
      .intersection(
        PositiveLongObjectSchema,
        z
          .any()
          .meta({
            description:
              "Replica-specific read capacity units. If not specified, uses the source table's read capacity settings.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "Replica-specific provisioned throughput settings. If not specified, uses the source table's provisioned throughput settings.",
  })

export type ProvisionedThroughputOverride = z.infer<typeof ProvisionedThroughputOverrideSchema>

export const IndexNameSchema = z
  .string()
  .regex(/[a-zA-Z0-9_.-]+/)
  .min(3)
  .max(255)

export type IndexName = z.infer<typeof IndexNameSchema>

export const ReplicaGlobalSecondaryIndexDescriptionSchema = z
  .object({
    IndexName: z
      .intersection(
        IndexNameSchema,
        z.any().meta({ description: 'The name of the global secondary index.' }),
      )
      .exactOptional(),
    ProvisionedThroughputOverride: z
      .intersection(
        ProvisionedThroughputOverrideSchema,
        z
          .any()
          .meta({
            description: "If not described, uses the source table GSI's read capacity settings.",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the properties of a replica global secondary index.' })

export type ReplicaGlobalSecondaryIndexDescription = z.infer<
  typeof ReplicaGlobalSecondaryIndexDescriptionSchema
>

export const ReplicaGlobalSecondaryIndexDescriptionListSchema = z.array(
  ReplicaGlobalSecondaryIndexDescriptionSchema,
)

export type ReplicaGlobalSecondaryIndexDescriptionList = z.infer<
  typeof ReplicaGlobalSecondaryIndexDescriptionListSchema
>

export const TableClassSchema = z.enum(['STANDARD', 'STANDARD_INFREQUENT_ACCESS'])

export type TableClass = z.infer<typeof TableClassSchema>

export const TableClassSummarySchema = z
  .object({
    TableClass: z
      .intersection(
        TableClassSchema,
        z
          .any()
          .meta({
            description:
              'The table class of the specified table. Valid values are <code>STANDARD</code> and <code>STANDARD_INFREQUENT_ACCESS</code>.',
          }),
      )
      .exactOptional(),
    LastUpdateDateTime: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({ description: 'The date and time at which the table class was last updated.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains details of the table class.' })

export type TableClassSummary = z.infer<typeof TableClassSummarySchema>

export const ReplicaDescriptionSchema = z
  .object({
    RegionName: z
      .intersection(RegionNameSchema, z.any().meta({ description: 'The name of the Region.' }))
      .exactOptional(),
    ReplicaStatus: z
      .intersection(
        ReplicaStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The current state of the replica:</p> <ul> <li> <p> <code>CREATING</code> - The replica is being created.</p> </li> <li> <p> <code>UPDATING</code> - The replica is being updated.</p> </li> <li> <p> <code>DELETING</code> - The replica is being deleted.</p> </li> <li> <p> <code>ACTIVE</code> - The replica is ready for use.</p> </li> <li> <p> <code>REGION_DISABLED</code> - The replica is inaccessible because the Amazon Web Services Region has been disabled.</p> <note> <p>If the Amazon Web Services Region remains inaccessible for more than 20 hours, DynamoDB will remove this replica from the replication group. The replica will not be deleted and replication will stop from and to this region.</p> </note> </li> <li> <p> <code>INACCESSIBLE_ENCRYPTION_CREDENTIALS </code> - The KMS key used to encrypt the table is inaccessible.</p> <note> <p>If the KMS key remains inaccessible for more than 20 hours, DynamoDB will remove this replica from the replication group. The replica will not be deleted and replication will stop from and to this region.</p> </note> </li> </ul>',
          }),
      )
      .exactOptional(),
    ReplicaStatusDescription: z
      .intersection(
        ReplicaStatusDescriptionSchema,
        z.any().meta({ description: 'Detailed information about the replica status.' }),
      )
      .exactOptional(),
    ReplicaStatusPercentProgress: z
      .intersection(
        ReplicaStatusPercentProgressSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the progress of a Create, Update, or Delete action on the replica as a percentage.',
          }),
      )
      .exactOptional(),
    KMSMasterKeyId: z
      .intersection(
        KMSMasterKeyIdSchema,
        z
          .any()
          .meta({
            description: 'The KMS key of the replica that will be used for KMS encryption.',
          }),
      )
      .exactOptional(),
    ProvisionedThroughputOverride: z
      .intersection(
        ProvisionedThroughputOverrideSchema,
        z
          .any()
          .meta({
            description:
              "Replica-specific provisioned throughput. If not described, uses the source table's provisioned throughput settings.",
          }),
      )
      .exactOptional(),
    GlobalSecondaryIndexes: z
      .intersection(
        ReplicaGlobalSecondaryIndexDescriptionListSchema,
        z.any().meta({ description: 'Replica-specific global secondary index settings.' }),
      )
      .exactOptional(),
    ReplicaInaccessibleDateTime: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({
            description:
              'The time at which the replica was first detected as inaccessible. To determine cause of inaccessibility check the <code>ReplicaStatus</code> property.',
          }),
      )
      .exactOptional(),
    ReplicaTableClassSummary: TableClassSummarySchema.exactOptional(),
  })
  .meta({ description: 'Contains the details of the replica.' })

export type ReplicaDescription = z.infer<typeof ReplicaDescriptionSchema>

export const ReplicaDescriptionListSchema = z.array(ReplicaDescriptionSchema)

export type ReplicaDescriptionList = z.infer<typeof ReplicaDescriptionListSchema>

export const GlobalTableArnStringSchema = z.string()

export type GlobalTableArnString = z.infer<typeof GlobalTableArnStringSchema>

export const GlobalTableStatusSchema = z.enum(['CREATING', 'ACTIVE', 'DELETING', 'UPDATING'])

export type GlobalTableStatus = z.infer<typeof GlobalTableStatusSchema>

export const GlobalTableDescriptionSchema = z
  .object({
    ReplicationGroup: z
      .intersection(
        ReplicaDescriptionListSchema,
        z.any().meta({ description: 'The Regions where the global table has replicas.' }),
      )
      .exactOptional(),
    GlobalTableArn: z
      .intersection(
        GlobalTableArnStringSchema,
        z.any().meta({ description: 'The unique identifier of the global table.' }),
      )
      .exactOptional(),
    CreationDateTime: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The creation time of the global table.' }),
      )
      .exactOptional(),
    GlobalTableStatus: z
      .intersection(
        GlobalTableStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The current state of the global table:</p> <ul> <li> <p> <code>CREATING</code> - The global table is being created.</p> </li> <li> <p> <code>UPDATING</code> - The global table is being updated.</p> </li> <li> <p> <code>DELETING</code> - The global table is being deleted.</p> </li> <li> <p> <code>ACTIVE</code> - The global table is ready for use.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    GlobalTableName: z
      .intersection(TableNameSchema, z.any().meta({ description: 'The global table name.' }))
      .exactOptional(),
  })
  .meta({ description: 'Contains details about the global table.' })

export type GlobalTableDescription = z.infer<typeof GlobalTableDescriptionSchema>

export const CreateGlobalTableOutputSchema = z.object({
  GlobalTableDescription: z
    .intersection(
      GlobalTableDescriptionSchema,
      z.any().meta({ description: 'Contains the details of the global table.' }),
    )
    .exactOptional(),
})

export type CreateGlobalTableOutput = z.infer<typeof CreateGlobalTableOutputSchema>

export const ReplicaSchema = z
  .object({
    RegionName: z
      .intersection(
        RegionNameSchema,
        z.any().meta({ description: 'The Region where the replica needs to be created.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the properties of a replica.' })

export type Replica = z.infer<typeof ReplicaSchema>

export const ReplicaListSchema = z.array(ReplicaSchema)

export type ReplicaList = z.infer<typeof ReplicaListSchema>

export const CreateGlobalTableInputSchema = z.object({
  GlobalTableName: z.intersection(
    TableNameSchema,
    z.any().meta({ description: 'The global table name.' }),
  ),
  ReplicationGroup: z.intersection(
    ReplicaListSchema,
    z.any().meta({ description: 'The Regions where the global table needs to be created.' }),
  ),
})

export type CreateGlobalTableInput = z.infer<typeof CreateGlobalTableInputSchema>

export const GlobalTableAlreadyExistsExceptionSchema = z.any()

export type GlobalTableAlreadyExistsException = z.infer<
  typeof GlobalTableAlreadyExistsExceptionSchema
>

export const KeySchemaAttributeNameSchema = z.string().min(1).max(255)

export type KeySchemaAttributeName = z.infer<typeof KeySchemaAttributeNameSchema>

export const ScalarAttributeTypeSchema = z.enum(['S', 'N', 'B'])

export type ScalarAttributeType = z.infer<typeof ScalarAttributeTypeSchema>

export const AttributeDefinitionSchema = z
  .object({
    AttributeName: z.intersection(
      KeySchemaAttributeNameSchema,
      z.any().meta({ description: 'A name for the attribute.' }),
    ),
    AttributeType: z.intersection(
      ScalarAttributeTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The data type for the attribute, where:</p> <ul> <li> <p> <code>S</code> - the attribute is of type String</p> </li> <li> <p> <code>N</code> - the attribute is of type Number</p> </li> <li> <p> <code>B</code> - the attribute is of type Binary</p> </li> </ul>',
        }),
    ),
  })
  .meta({
    description: 'Represents an attribute for describing the key schema for the table and indexes.',
  })

export type AttributeDefinition = z.infer<typeof AttributeDefinitionSchema>

export const AttributeDefinitionsSchema = z.array(AttributeDefinitionSchema)

export type AttributeDefinitions = z.infer<typeof AttributeDefinitionsSchema>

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

export const TableStatusSchema = z.enum([
  'CREATING',
  'UPDATING',
  'DELETING',
  'ACTIVE',
  'INACCESSIBLE_ENCRYPTION_CREDENTIALS',
  'ARCHIVING',
  'ARCHIVED',
])

export type TableStatus = z.infer<typeof TableStatusSchema>

export const NonNegativeLongObjectSchema = z.int().min(0)

export type NonNegativeLongObject = z.infer<typeof NonNegativeLongObjectSchema>

export const ProvisionedThroughputDescriptionSchema = z
  .object({
    LastIncreaseDateTime: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({
            description:
              'The date and time of the last provisioned throughput increase for this table.',
          }),
      )
      .exactOptional(),
    LastDecreaseDateTime: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({
            description:
              'The date and time of the last provisioned throughput decrease for this table.',
          }),
      )
      .exactOptional(),
    NumberOfDecreasesToday: z
      .intersection(
        PositiveLongObjectSchema,
        z
          .any()
          .meta({
            description:
              'The number of provisioned throughput decreases for this table during this UTC calendar day. For current maximums on provisioned throughput decreases, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Limits.html">Service, Account, and Table Quotas</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
          }),
      )
      .exactOptional(),
    ReadCapacityUnits: z
      .intersection(
        NonNegativeLongObjectSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of strongly consistent reads consumed per second before DynamoDB returns a <code>ThrottlingException</code>. Eventually consistent reads require less effort than strongly consistent reads, so a setting of 50 <code>ReadCapacityUnits</code> per second provides 100 eventually consistent <code>ReadCapacityUnits</code> per second.',
          }),
      )
      .exactOptional(),
    WriteCapacityUnits: z
      .intersection(
        NonNegativeLongObjectSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of writes consumed per second before DynamoDB returns a <code>ThrottlingException</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents the provisioned throughput settings for the table, consisting of read and write capacity units, along with data about increases and decreases.',
  })

export type ProvisionedThroughputDescription = z.infer<
  typeof ProvisionedThroughputDescriptionSchema
>

export const LongObjectSchema = z.int()

export type LongObject = z.infer<typeof LongObjectSchema>

export const TableIdSchema = z
  .string()
  .regex(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/)

export type TableId = z.infer<typeof TableIdSchema>

export const BillingModeSchema = z.enum(['PROVISIONED', 'PAY_PER_REQUEST'])

export type BillingMode = z.infer<typeof BillingModeSchema>

export const BillingModeSummarySchema = z
  .object({
    BillingMode: z
      .intersection(
        BillingModeSchema,
        z
          .any()
          .meta({
            description:
              '<p>Controls how you are charged for read and write throughput and how you manage capacity. This setting can be changed later.</p> <ul> <li> <p> <code>PROVISIONED</code> - Sets the read/write capacity mode to <code>PROVISIONED</code>. We recommend using <code>PROVISIONED</code> for predictable workloads.</p> </li> <li> <p> <code>PAY_PER_REQUEST</code> - Sets the read/write capacity mode to <code>PAY_PER_REQUEST</code>. We recommend using <code>PAY_PER_REQUEST</code> for unpredictable workloads. </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    LastUpdateToPayPerRequestDateTime: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({
            description:
              'Represents the time when <code>PAY_PER_REQUEST</code> was last set as the read/write capacity mode.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Contains the details for the read/write capacity mode. This page talks about <code>PROVISIONED</code> and <code>PAY_PER_REQUEST</code> billing modes. For more information about these modes, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.ReadWriteCapacityMode.html">Read/write capacity mode</a>.</p> <note> <p>You may need to switch to on-demand mode at least once in order to return a <code>BillingModeSummary</code> response.</p> </note>',
  })

export type BillingModeSummary = z.infer<typeof BillingModeSummarySchema>

export const ProjectionTypeSchema = z.enum(['ALL', 'KEYS_ONLY', 'INCLUDE'])

export type ProjectionType = z.infer<typeof ProjectionTypeSchema>

export const NonKeyAttributeNameSchema = z.string().min(1).max(255)

export type NonKeyAttributeName = z.infer<typeof NonKeyAttributeNameSchema>

export const NonKeyAttributeNameListSchema = z.array(NonKeyAttributeNameSchema).min(1).max(20)

export type NonKeyAttributeNameList = z.infer<typeof NonKeyAttributeNameListSchema>

export const ProjectionSchema = z
  .object({
    ProjectionType: z
      .intersection(
        ProjectionTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The set of attributes that are projected into the index:</p> <ul> <li> <p> <code>KEYS_ONLY</code> - Only the index and primary keys are projected into the index.</p> </li> <li> <p> <code>INCLUDE</code> - In addition to the attributes described in <code>KEYS_ONLY</code>, the secondary index will include other non-key attributes that you specify.</p> </li> <li> <p> <code>ALL</code> - All of the table attributes are projected into the index.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    NonKeyAttributes: z
      .intersection(
        NonKeyAttributeNameListSchema,
        z
          .any()
          .meta({
            description:
              '<p>Represents the non-key attribute names which will be projected into the index.</p> <p>For local secondary indexes, the total count of <code>NonKeyAttributes</code> summed across all of the local secondary indexes, must not exceed 100. If you project the same attribute into two different indexes, this counts as two distinct attributes when determining the total.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents attributes that are copied (projected) from the table into an index. These are in addition to the primary key attributes and index key attributes, which are automatically projected.',
  })

export type Projection = z.infer<typeof ProjectionSchema>

export const LocalSecondaryIndexDescriptionSchema = z
  .object({
    IndexName: z
      .intersection(
        IndexNameSchema,
        z.any().meta({ description: 'Represents the name of the local secondary index.' }),
      )
      .exactOptional(),
    KeySchema: z
      .intersection(
        KeySchemaSchema,
        z
          .any()
          .meta({
            description:
              '<p>The complete key schema for the local secondary index, consisting of one or more pairs of attribute names and key types:</p> <ul> <li> <p> <code>HASH</code> - partition key</p> </li> <li> <p> <code>RANGE</code> - sort key</p> </li> </ul> <note> <p>The partition key of an item is also known as its <i>hash attribute</i>. The term "hash attribute" derives from DynamoDB\'s usage of an internal hash function to evenly distribute data items across partitions, based on their partition key values.</p> <p>The sort key of an item is also known as its <i>range attribute</i>. The term "range attribute" derives from the way DynamoDB stores items with the same partition key physically close together, in sorted order by the sort key value.</p> </note>',
          }),
      )
      .exactOptional(),
    Projection: z
      .intersection(
        ProjectionSchema,
        z
          .any()
          .meta({
            description:
              'Represents attributes that are copied (projected) from the table into the global secondary index. These are in addition to the primary key attributes and index key attributes, which are automatically projected. ',
          }),
      )
      .exactOptional(),
    IndexSizeBytes: z
      .intersection(
        LongObjectSchema,
        z
          .any()
          .meta({
            description:
              'The total size of the specified index, in bytes. DynamoDB updates this value approximately every six hours. Recent changes might not be reflected in this value.',
          }),
      )
      .exactOptional(),
    ItemCount: z
      .intersection(
        LongObjectSchema,
        z
          .any()
          .meta({
            description:
              'The number of items in the specified index. DynamoDB updates this value approximately every six hours. Recent changes might not be reflected in this value.',
          }),
      )
      .exactOptional(),
    IndexArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Resource Name (ARN) that uniquely identifies the index.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the properties of a local secondary index.' })

export type LocalSecondaryIndexDescription = z.infer<typeof LocalSecondaryIndexDescriptionSchema>

export const LocalSecondaryIndexDescriptionListSchema = z.array(
  LocalSecondaryIndexDescriptionSchema,
)

export type LocalSecondaryIndexDescriptionList = z.infer<
  typeof LocalSecondaryIndexDescriptionListSchema
>

export const IndexStatusSchema = z.enum(['CREATING', 'UPDATING', 'DELETING', 'ACTIVE'])

export type IndexStatus = z.infer<typeof IndexStatusSchema>

export const BackfillingSchema = z.boolean()

export type Backfilling = z.infer<typeof BackfillingSchema>

export const GlobalSecondaryIndexDescriptionSchema = z
  .object({
    IndexName: z
      .intersection(
        IndexNameSchema,
        z.any().meta({ description: 'The name of the global secondary index.' }),
      )
      .exactOptional(),
    KeySchema: z
      .intersection(
        KeySchemaSchema,
        z
          .any()
          .meta({
            description:
              '<p>The complete key schema for a global secondary index, which consists of one or more pairs of attribute names and key types:</p> <ul> <li> <p> <code>HASH</code> - partition key</p> </li> <li> <p> <code>RANGE</code> - sort key</p> </li> </ul> <note> <p>The partition key of an item is also known as its <i>hash attribute</i>. The term "hash attribute" derives from DynamoDB\'s usage of an internal hash function to evenly distribute data items across partitions, based on their partition key values.</p> <p>The sort key of an item is also known as its <i>range attribute</i>. The term "range attribute" derives from the way DynamoDB stores items with the same partition key physically close together, in sorted order by the sort key value.</p> </note>',
          }),
      )
      .exactOptional(),
    Projection: z
      .intersection(
        ProjectionSchema,
        z
          .any()
          .meta({
            description:
              'Represents attributes that are copied (projected) from the table into the global secondary index. These are in addition to the primary key attributes and index key attributes, which are automatically projected. ',
          }),
      )
      .exactOptional(),
    IndexStatus: z
      .intersection(
        IndexStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The current state of the global secondary index:</p> <ul> <li> <p> <code>CREATING</code> - The index is being created.</p> </li> <li> <p> <code>UPDATING</code> - The index is being updated.</p> </li> <li> <p> <code>DELETING</code> - The index is being deleted.</p> </li> <li> <p> <code>ACTIVE</code> - The index is ready for use.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    Backfilling: z
      .intersection(
        BackfillingSchema,
        z
          .any()
          .meta({
            description:
              "<p>Indicates whether the index is currently backfilling. <i>Backfilling</i> is the process of reading items from the table and determining whether they can be added to the index. (Not all items will qualify: For example, a partition key cannot have any duplicate values.) If an item can be added to the index, DynamoDB will do so. After all items have been processed, the backfilling operation is complete and <code>Backfilling</code> is false.</p> <p>You can delete an index that is being created during the <code>Backfilling</code> phase when <code>IndexStatus</code> is set to CREATING and <code>Backfilling</code> is true. You can't delete the index that is being created when <code>IndexStatus</code> is set to CREATING and <code>Backfilling</code> is false. </p> <note> <p>For indexes that were created during a <code>CreateTable</code> operation, the <code>Backfilling</code> attribute does not appear in the <code>DescribeTable</code> output.</p> </note>",
          }),
      )
      .exactOptional(),
    ProvisionedThroughput: z
      .intersection(
        ProvisionedThroughputDescriptionSchema,
        z
          .any()
          .meta({
            description:
              '<p>Represents the provisioned throughput settings for the specified global secondary index.</p> <p>For current minimum and maximum provisioned throughput values, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Limits.html">Service, Account, and Table Quotas</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    IndexSizeBytes: z
      .intersection(
        LongObjectSchema,
        z
          .any()
          .meta({
            description:
              'The total size of the specified index, in bytes. DynamoDB updates this value approximately every six hours. Recent changes might not be reflected in this value.',
          }),
      )
      .exactOptional(),
    ItemCount: z
      .intersection(
        LongObjectSchema,
        z
          .any()
          .meta({
            description:
              'The number of items in the specified index. DynamoDB updates this value approximately every six hours. Recent changes might not be reflected in this value.',
          }),
      )
      .exactOptional(),
    IndexArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Resource Name (ARN) that uniquely identifies the index.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the properties of a global secondary index.' })

export type GlobalSecondaryIndexDescription = z.infer<typeof GlobalSecondaryIndexDescriptionSchema>

export const GlobalSecondaryIndexDescriptionListSchema = z.array(
  GlobalSecondaryIndexDescriptionSchema,
)

export type GlobalSecondaryIndexDescriptionList = z.infer<
  typeof GlobalSecondaryIndexDescriptionListSchema
>

export const StreamEnabledSchema = z.boolean()

export type StreamEnabled = z.infer<typeof StreamEnabledSchema>

export const StreamViewTypeSchema = z.enum([
  'NEW_IMAGE',
  'OLD_IMAGE',
  'NEW_AND_OLD_IMAGES',
  'KEYS_ONLY',
])

export type StreamViewType = z.infer<typeof StreamViewTypeSchema>

export const StreamSpecificationSchema = z
  .object({
    StreamEnabled: z.intersection(
      StreamEnabledSchema,
      z
        .any()
        .meta({
          description:
            'Indicates whether DynamoDB Streams is enabled (true) or disabled (false) on the table.',
        }),
    ),
    StreamViewType: z
      .intersection(
        StreamViewTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p> When an item in the table is modified, <code>StreamViewType</code> determines what information is written to the stream for this table. Valid values for <code>StreamViewType</code> are:</p> <ul> <li> <p> <code>KEYS_ONLY</code> - Only the key attributes of the modified item are written to the stream.</p> </li> <li> <p> <code>NEW_IMAGE</code> - The entire item, as it appears after it was modified, is written to the stream.</p> </li> <li> <p> <code>OLD_IMAGE</code> - The entire item, as it appeared before it was modified, is written to the stream.</p> </li> <li> <p> <code>NEW_AND_OLD_IMAGES</code> - Both the new and the old item images of the item are written to the stream.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the DynamoDB Streams configuration for a table in DynamoDB.' })

export type StreamSpecification = z.infer<typeof StreamSpecificationSchema>

export const StreamArnSchema = z.string().min(37).max(1024)

export type StreamArn = z.infer<typeof StreamArnSchema>

export const TableArnSchema = z.string()

export type TableArn = z.infer<typeof TableArnSchema>

export const RestoreInProgressSchema = z.boolean()

export type RestoreInProgress = z.infer<typeof RestoreInProgressSchema>

export const RestoreSummarySchema = z
  .object({
    SourceBackupArn: z
      .intersection(
        BackupArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the backup from which the table was restored.',
          }),
      )
      .exactOptional(),
    SourceTableArn: z
      .intersection(
        TableArnSchema,
        z
          .any()
          .meta({
            description: 'The ARN of the source table of the backup that is being restored.',
          }),
      )
      .exactOptional(),
    RestoreDateTime: z.intersection(
      DateSchema,
      z.any().meta({ description: 'Point in time or source backup time.' }),
    ),
    RestoreInProgress: z.intersection(
      RestoreInProgressSchema,
      z.any().meta({ description: 'Indicates if a restore is in progress or not.' }),
    ),
  })
  .meta({ description: 'Contains details for the restore.' })

export type RestoreSummary = z.infer<typeof RestoreSummarySchema>

export const SSEStatusSchema = z.enum(['ENABLING', 'ENABLED', 'DISABLING', 'DISABLED', 'UPDATING'])

export type SSEStatus = z.infer<typeof SSEStatusSchema>

export const SSETypeSchema = z.enum(['AES256', 'KMS'])

export type SSEType = z.infer<typeof SSETypeSchema>

export const KMSMasterKeyArnSchema = z.string()

export type KMSMasterKeyArn = z.infer<typeof KMSMasterKeyArnSchema>

export const SSEDescriptionSchema = z
  .object({
    Status: z
      .intersection(
        SSEStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>Represents the current state of server-side encryption. The only supported values are:</p> <ul> <li> <p> <code>ENABLED</code> - Server-side encryption is enabled.</p> </li> <li> <p> <code>UPDATING</code> - Server-side encryption is being updated.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    SSEType: z
      .intersection(
        SSETypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>Server-side encryption type. The only supported value is:</p> <ul> <li> <p> <code>KMS</code> - Server-side encryption that uses Key Management Service. The key is stored in your account and is managed by KMS (KMS charges apply).</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    KMSMasterKeyArn: z
      .intersection(
        KMSMasterKeyArnSchema,
        z.any().meta({ description: 'The KMS key ARN used for the KMS encryption.' }),
      )
      .exactOptional(),
    InaccessibleEncryptionDateTime: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({
            description:
              "Indicates the time, in UNIX epoch date format, when DynamoDB detected that the table's KMS key was inaccessible. This attribute will automatically be cleared when DynamoDB detects that the table's KMS key is accessible again. DynamoDB will initiate the table archival process when table's KMS key remains inaccessible for more than seven days from this date.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'The description of the server-side encryption status on the specified table.',
  })

export type SSEDescription = z.infer<typeof SSEDescriptionSchema>

export const ArchivalReasonSchema = z.string()

export type ArchivalReason = z.infer<typeof ArchivalReasonSchema>

export const ArchivalSummarySchema = z
  .object({
    ArchivalDateTime: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({
            description:
              'The date and time when table archival was initiated by DynamoDB, in UNIX epoch time format.',
          }),
      )
      .exactOptional(),
    ArchivalReason: z
      .intersection(
        ArchivalReasonSchema,
        z
          .any()
          .meta({
            description:
              "<p>The reason DynamoDB archived the table. Currently, the only possible value is:</p> <ul> <li> <p> <code>INACCESSIBLE_ENCRYPTION_CREDENTIALS</code> - The table was archived due to the table's KMS key being inaccessible for more than seven days. An On-Demand backup was created at the archival time.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    ArchivalBackupArn: z
      .intersection(
        BackupArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the backup the table was archived to, when applicable in the archival reason. If you wish to restore this backup to the same table name, you will need to delete the original table.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains details of a table archival operation.' })

export type ArchivalSummary = z.infer<typeof ArchivalSummarySchema>

export const DeletionProtectionEnabledSchema = z.boolean()

export type DeletionProtectionEnabled = z.infer<typeof DeletionProtectionEnabledSchema>

export const TableDescriptionSchema = z
  .object({
    AttributeDefinitions: z
      .intersection(
        AttributeDefinitionsSchema,
        z
          .any()
          .meta({
            description:
              '<p>An array of <code>AttributeDefinition</code> objects. Each of these objects describes one attribute in the table and index key schema.</p> <p>Each <code>AttributeDefinition</code> object in this array is composed of:</p> <ul> <li> <p> <code>AttributeName</code> - The name of the attribute.</p> </li> <li> <p> <code>AttributeType</code> - The data type for the attribute.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    TableName: z
      .intersection(TableNameSchema, z.any().meta({ description: 'The name of the table.' }))
      .exactOptional(),
    KeySchema: z
      .intersection(
        KeySchemaSchema,
        z
          .any()
          .meta({
            description:
              '<p>The primary key structure for the table. Each <code>KeySchemaElement</code> consists of:</p> <ul> <li> <p> <code>AttributeName</code> - The name of the attribute.</p> </li> <li> <p> <code>KeyType</code> - The role of the attribute:</p> <ul> <li> <p> <code>HASH</code> - partition key</p> </li> <li> <p> <code>RANGE</code> - sort key</p> </li> </ul> <note> <p>The partition key of an item is also known as its <i>hash attribute</i>. The term "hash attribute" derives from DynamoDB\'s usage of an internal hash function to evenly distribute data items across partitions, based on their partition key values.</p> <p>The sort key of an item is also known as its <i>range attribute</i>. The term "range attribute" derives from the way DynamoDB stores items with the same partition key physically close together, in sorted order by the sort key value.</p> </note> </li> </ul> <p>For more information about primary keys, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/DataModel.html#DataModelPrimaryKey">Primary Key</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    TableStatus: z
      .intersection(
        TableStatusSchema,
        z
          .any()
          .meta({
            description:
              "<p>The current state of the table:</p> <ul> <li> <p> <code>CREATING</code> - The table is being created.</p> </li> <li> <p> <code>UPDATING</code> - The table/index configuration is being updated. The table/index remains available for data operations when <code>UPDATING</code>.</p> </li> <li> <p> <code>DELETING</code> - The table is being deleted.</p> </li> <li> <p> <code>ACTIVE</code> - The table is ready for use.</p> </li> <li> <p> <code>INACCESSIBLE_ENCRYPTION_CREDENTIALS</code> - The KMS key used to encrypt the table in inaccessible. Table operations may fail due to failure to use the KMS key. DynamoDB will initiate the table archival process when a table's KMS key remains inaccessible for more than seven days. </p> </li> <li> <p> <code>ARCHIVING</code> - The table is being archived. Operations are not allowed until archival is complete. </p> </li> <li> <p> <code>ARCHIVED</code> - The table has been archived. See the ArchivalReason for more information. </p> </li> </ul>",
          }),
      )
      .exactOptional(),
    CreationDateTime: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({
            description:
              'The date and time when the table was created, in <a href="http://www.epochconverter.com/">UNIX epoch time</a> format.',
          }),
      )
      .exactOptional(),
    ProvisionedThroughput: z
      .intersection(
        ProvisionedThroughputDescriptionSchema,
        z
          .any()
          .meta({
            description:
              'The provisioned throughput settings for the table, consisting of read and write capacity units, along with data about increases and decreases.',
          }),
      )
      .exactOptional(),
    TableSizeBytes: z
      .intersection(
        LongObjectSchema,
        z
          .any()
          .meta({
            description:
              'The total size of the specified table, in bytes. DynamoDB updates this value approximately every six hours. Recent changes might not be reflected in this value.',
          }),
      )
      .exactOptional(),
    ItemCount: z
      .intersection(
        LongObjectSchema,
        z
          .any()
          .meta({
            description:
              'The number of items in the specified table. DynamoDB updates this value approximately every six hours. Recent changes might not be reflected in this value.',
          }),
      )
      .exactOptional(),
    TableArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Resource Name (ARN) that uniquely identifies the table.',
          }),
      )
      .exactOptional(),
    TableId: z
      .intersection(
        TableIdSchema,
        z
          .any()
          .meta({
            description: 'Unique identifier for the table for which the backup was created. ',
          }),
      )
      .exactOptional(),
    BillingModeSummary: z
      .intersection(
        BillingModeSummarySchema,
        z.any().meta({ description: 'Contains the details for the read/write capacity mode.' }),
      )
      .exactOptional(),
    LocalSecondaryIndexes: z
      .intersection(
        LocalSecondaryIndexDescriptionListSchema,
        z
          .any()
          .meta({
            description:
              '<p>Represents one or more local secondary indexes on the table. Each index is scoped to a given partition key value. Tables with one or more local secondary indexes are subject to an item collection size limit, where the amount of data within a given item collection cannot exceed 10 GB. Each element is composed of:</p> <ul> <li> <p> <code>IndexName</code> - The name of the local secondary index.</p> </li> <li> <p> <code>KeySchema</code> - Specifies the complete index key schema. The attribute names in the key schema must be between 1 and 255 characters (inclusive). The key schema must begin with the same partition key as the table.</p> </li> <li> <p> <code>Projection</code> - Specifies attributes that are copied (projected) from the table into the index. These are in addition to the primary key attributes and index key attributes, which are automatically projected. Each attribute specification is composed of:</p> <ul> <li> <p> <code>ProjectionType</code> - One of the following:</p> <ul> <li> <p> <code>KEYS_ONLY</code> - Only the index and primary keys are projected into the index.</p> </li> <li> <p> <code>INCLUDE</code> - Only the specified table attributes are projected into the index. The list of projected attributes is in <code>NonKeyAttributes</code>.</p> </li> <li> <p> <code>ALL</code> - All of the table attributes are projected into the index.</p> </li> </ul> </li> <li> <p> <code>NonKeyAttributes</code> - A list of one or more non-key attribute names that are projected into the secondary index. The total count of attributes provided in <code>NonKeyAttributes</code>, summed across all of the secondary indexes, must not exceed 100. If you project the same attribute into two different indexes, this counts as two distinct attributes when determining the total.</p> </li> </ul> </li> <li> <p> <code>IndexSizeBytes</code> - Represents the total size of the index, in bytes. DynamoDB updates this value approximately every six hours. Recent changes might not be reflected in this value.</p> </li> <li> <p> <code>ItemCount</code> - Represents the number of items in the index. DynamoDB updates this value approximately every six hours. Recent changes might not be reflected in this value.</p> </li> </ul> <p>If the table is in the <code>DELETING</code> state, no information about indexes will be returned.</p>',
          }),
      )
      .exactOptional(),
    GlobalSecondaryIndexes: z
      .intersection(
        GlobalSecondaryIndexDescriptionListSchema,
        z
          .any()
          .meta({
            description:
              "<p>The global secondary indexes, if any, on the table. Each index is scoped to a given partition key value. Each element is composed of:</p> <ul> <li> <p> <code>Backfilling</code> - If true, then the index is currently in the backfilling phase. Backfilling occurs only when a new global secondary index is added to the table. It is the process by which DynamoDB populates the new index with data from the table. (This attribute does not appear for indexes that were created during a <code>CreateTable</code> operation.) </p> <p> You can delete an index that is being created during the <code>Backfilling</code> phase when <code>IndexStatus</code> is set to CREATING and <code>Backfilling</code> is true. You can't delete the index that is being created when <code>IndexStatus</code> is set to CREATING and <code>Backfilling</code> is false. (This attribute does not appear for indexes that were created during a <code>CreateTable</code> operation.)</p> </li> <li> <p> <code>IndexName</code> - The name of the global secondary index.</p> </li> <li> <p> <code>IndexSizeBytes</code> - The total size of the global secondary index, in bytes. DynamoDB updates this value approximately every six hours. Recent changes might not be reflected in this value. </p> </li> <li> <p> <code>IndexStatus</code> - The current status of the global secondary index:</p> <ul> <li> <p> <code>CREATING</code> - The index is being created.</p> </li> <li> <p> <code>UPDATING</code> - The index is being updated.</p> </li> <li> <p> <code>DELETING</code> - The index is being deleted.</p> </li> <li> <p> <code>ACTIVE</code> - The index is ready for use.</p> </li> </ul> </li> <li> <p> <code>ItemCount</code> - The number of items in the global secondary index. DynamoDB updates this value approximately every six hours. Recent changes might not be reflected in this value. </p> </li> <li> <p> <code>KeySchema</code> - Specifies the complete index key schema. The attribute names in the key schema must be between 1 and 255 characters (inclusive). The key schema must begin with the same partition key as the table.</p> </li> <li> <p> <code>Projection</code> - Specifies attributes that are copied (projected) from the table into the index. These are in addition to the primary key attributes and index key attributes, which are automatically projected. Each attribute specification is composed of:</p> <ul> <li> <p> <code>ProjectionType</code> - One of the following:</p> <ul> <li> <p> <code>KEYS_ONLY</code> - Only the index and primary keys are projected into the index.</p> </li> <li> <p> <code>INCLUDE</code> - In addition to the attributes described in <code>KEYS_ONLY</code>, the secondary index will include other non-key attributes that you specify.</p> </li> <li> <p> <code>ALL</code> - All of the table attributes are projected into the index.</p> </li> </ul> </li> <li> <p> <code>NonKeyAttributes</code> - A list of one or more non-key attribute names that are projected into the secondary index. The total count of attributes provided in <code>NonKeyAttributes</code>, summed across all of the secondary indexes, must not exceed 100. If you project the same attribute into two different indexes, this counts as two distinct attributes when determining the total.</p> </li> </ul> </li> <li> <p> <code>ProvisionedThroughput</code> - The provisioned throughput settings for the global secondary index, consisting of read and write capacity units, along with data about increases and decreases. </p> </li> </ul> <p>If the table is in the <code>DELETING</code> state, no information about indexes will be returned.</p>",
          }),
      )
      .exactOptional(),
    StreamSpecification: z
      .intersection(
        StreamSpecificationSchema,
        z.any().meta({ description: 'The current DynamoDB Streams configuration for the table.' }),
      )
      .exactOptional(),
    LatestStreamLabel: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>A timestamp, in ISO 8601 format, for this stream.</p> <p>Note that <code>LatestStreamLabel</code> is not a unique identifier for the stream, because it is possible that a stream from another table might have the same timestamp. However, the combination of the following three elements is guaranteed to be unique:</p> <ul> <li> <p>Amazon Web Services customer ID</p> </li> <li> <p>Table name</p> </li> <li> <p> <code>StreamLabel</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    LatestStreamArn: z
      .intersection(
        StreamArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) that uniquely identifies the latest stream for this table.',
          }),
      )
      .exactOptional(),
    GlobalTableVersion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Represents the version of <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/GlobalTables.html">global tables</a> in use, if the table is replicated across Amazon Web Services Regions.',
          }),
      )
      .exactOptional(),
    Replicas: z
      .intersection(
        ReplicaDescriptionListSchema,
        z.any().meta({ description: 'Represents replicas of the table.' }),
      )
      .exactOptional(),
    RestoreSummary: z
      .intersection(
        RestoreSummarySchema,
        z.any().meta({ description: 'Contains details for the restore.' }),
      )
      .exactOptional(),
    SSEDescription: z
      .intersection(
        SSEDescriptionSchema,
        z
          .any()
          .meta({
            description:
              'The description of the server-side encryption status on the specified table.',
          }),
      )
      .exactOptional(),
    ArchivalSummary: z
      .intersection(
        ArchivalSummarySchema,
        z.any().meta({ description: 'Contains information about the table archive.' }),
      )
      .exactOptional(),
    TableClassSummary: z
      .intersection(
        TableClassSummarySchema,
        z.any().meta({ description: 'Contains details of the table class.' }),
      )
      .exactOptional(),
    DeletionProtectionEnabled: z
      .intersection(
        DeletionProtectionEnabledSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether deletion protection is enabled (true) or disabled (false) on the table.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the properties of a table.' })

export type TableDescription = z.infer<typeof TableDescriptionSchema>

export const CreateTableOutputSchema = z
  .object({
    TableDescription: z
      .intersection(
        TableDescriptionSchema,
        z.any().meta({ description: 'Represents the properties of the table.' }),
      )
      .exactOptional(),
  })
  .meta({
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
  })

export type CreateTableOutput = z.infer<typeof CreateTableOutputSchema>

export const LocalSecondaryIndexSchema = z
  .object({
    IndexName: z.intersection(
      IndexNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the local secondary index. The name must be unique among all other indexes on this table.',
        }),
    ),
    KeySchema: z.intersection(
      KeySchemaSchema,
      z
        .any()
        .meta({
          description:
            '<p>The complete key schema for the local secondary index, consisting of one or more pairs of attribute names and key types:</p> <ul> <li> <p> <code>HASH</code> - partition key</p> </li> <li> <p> <code>RANGE</code> - sort key</p> </li> </ul> <note> <p>The partition key of an item is also known as its <i>hash attribute</i>. The term "hash attribute" derives from DynamoDB\'s usage of an internal hash function to evenly distribute data items across partitions, based on their partition key values.</p> <p>The sort key of an item is also known as its <i>range attribute</i>. The term "range attribute" derives from the way DynamoDB stores items with the same partition key physically close together, in sorted order by the sort key value.</p> </note>',
        }),
    ),
    Projection: z.intersection(
      ProjectionSchema,
      z
        .any()
        .meta({
          description:
            'Represents attributes that are copied (projected) from the table into the local secondary index. These are in addition to the primary key attributes and index key attributes, which are automatically projected. ',
        }),
    ),
  })
  .meta({ description: 'Represents the properties of a local secondary index.' })

export type LocalSecondaryIndex = z.infer<typeof LocalSecondaryIndexSchema>

export const LocalSecondaryIndexListSchema = z.array(LocalSecondaryIndexSchema)

export type LocalSecondaryIndexList = z.infer<typeof LocalSecondaryIndexListSchema>

export const ProvisionedThroughputSchema = z
  .object({
    ReadCapacityUnits: z.intersection(
      PositiveLongObjectSchema,
      z
        .any()
        .meta({
          description:
            '<p>The maximum number of strongly consistent reads consumed per second before DynamoDB returns a <code>ThrottlingException</code>. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/ProvisionedThroughput.html">Specifying Read and Write Requirements</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p> <p>If read/write capacity mode is <code>PAY_PER_REQUEST</code> the value is set to 0.</p>',
        }),
    ),
    WriteCapacityUnits: z.intersection(
      PositiveLongObjectSchema,
      z
        .any()
        .meta({
          description:
            '<p>The maximum number of writes consumed per second before DynamoDB returns a <code>ThrottlingException</code>. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/ProvisionedThroughput.html">Specifying Read and Write Requirements</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p> <p>If read/write capacity mode is <code>PAY_PER_REQUEST</code> the value is set to 0.</p>',
        }),
    ),
  })
  .meta({
    description:
      '<p>Represents the provisioned throughput settings for a specified table or index. The settings can be modified using the <code>UpdateTable</code> operation.</p> <p>For current minimum and maximum provisioned throughput values, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Limits.html">Service, Account, and Table Quotas</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
  })

export type ProvisionedThroughput = z.infer<typeof ProvisionedThroughputSchema>

export const GlobalSecondaryIndexSchema = z
  .object({
    IndexName: z.intersection(
      IndexNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the global secondary index. The name must be unique among all other indexes on this table.',
        }),
    ),
    KeySchema: z.intersection(
      KeySchemaSchema,
      z
        .any()
        .meta({
          description:
            '<p>The complete key schema for a global secondary index, which consists of one or more pairs of attribute names and key types:</p> <ul> <li> <p> <code>HASH</code> - partition key</p> </li> <li> <p> <code>RANGE</code> - sort key</p> </li> </ul> <note> <p>The partition key of an item is also known as its <i>hash attribute</i>. The term "hash attribute" derives from DynamoDB\'s usage of an internal hash function to evenly distribute data items across partitions, based on their partition key values.</p> <p>The sort key of an item is also known as its <i>range attribute</i>. The term "range attribute" derives from the way DynamoDB stores items with the same partition key physically close together, in sorted order by the sort key value.</p> </note>',
        }),
    ),
    Projection: z.intersection(
      ProjectionSchema,
      z
        .any()
        .meta({
          description:
            'Represents attributes that are copied (projected) from the table into the global secondary index. These are in addition to the primary key attributes and index key attributes, which are automatically projected. ',
        }),
    ),
    ProvisionedThroughput: z
      .intersection(
        ProvisionedThroughputSchema,
        z
          .any()
          .meta({
            description:
              '<p>Represents the provisioned throughput settings for the specified global secondary index.</p> <p>For current minimum and maximum provisioned throughput values, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Limits.html">Service, Account, and Table Quotas</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the properties of a global secondary index.' })

export type GlobalSecondaryIndex = z.infer<typeof GlobalSecondaryIndexSchema>

export const GlobalSecondaryIndexListSchema = z.array(GlobalSecondaryIndexSchema)

export type GlobalSecondaryIndexList = z.infer<typeof GlobalSecondaryIndexListSchema>

export const SSEEnabledSchema = z.boolean()

export type SSEEnabled = z.infer<typeof SSEEnabledSchema>

export const SSESpecificationSchema = z
  .object({
    Enabled: z
      .intersection(
        SSEEnabledSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether server-side encryption is done using an Amazon Web Services managed key or an Amazon Web Services owned key. If enabled (true), server-side encryption type is set to <code>KMS</code> and an Amazon Web Services managed key is used (KMS charges apply). If disabled (false) or not specified, server-side encryption is set to Amazon Web Services owned key.',
          }),
      )
      .exactOptional(),
    SSEType: z
      .intersection(
        SSETypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>Server-side encryption type. The only supported value is:</p> <ul> <li> <p> <code>KMS</code> - Server-side encryption that uses Key Management Service. The key is stored in your account and is managed by KMS (KMS charges apply).</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    KMSMasterKeyId: z
      .intersection(
        KMSMasterKeyIdSchema,
        z
          .any()
          .meta({
            description:
              'The KMS key that should be used for the KMS encryption. To specify a key, use its key ID, Amazon Resource Name (ARN), alias name, or alias ARN. Note that you should only provide this parameter if the key is different from the default DynamoDB key <code>alias/aws/dynamodb</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the settings used to enable server-side encryption.' })

export type SSESpecification = z.infer<typeof SSESpecificationSchema>

export const TagKeyStringSchema = z.string().min(1).max(128)

export type TagKeyString = z.infer<typeof TagKeyStringSchema>

export const TagValueStringSchema = z.string().min(0).max(256)

export type TagValueString = z.infer<typeof TagValueStringSchema>

export const TagSchema = z
  .object({
    Key: z.intersection(
      TagKeyStringSchema,
      z
        .any()
        .meta({
          description:
            'The key of the tag. Tag keys are case sensitive. Each DynamoDB table can only have up to one tag with the same key. If you try to add an existing tag (same key), the existing tag value will be updated to the new value.',
        }),
    ),
    Value: z.intersection(
      TagValueStringSchema,
      z
        .any()
        .meta({
          description: 'The value of the tag. Tag values are case-sensitive and can be null.',
        }),
    ),
  })
  .meta({
    description:
      '<p>Describes a tag. A tag is a key-value pair. You can add up to 50 tags to a single DynamoDB table. </p> <p>Amazon Web Services-assigned tag names and values are automatically assigned the <code>aws:</code> prefix, which the user cannot assign. Amazon Web Services-assigned tag names do not count towards the tag limit of 50. User-assigned tag names have the prefix <code>user:</code> in the Cost Allocation Report. You cannot backdate the application of a tag.</p> <p>For an overview on tagging DynamoDB resources, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Tagging.html">Tagging for DynamoDB</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
  })

export type Tag = z.infer<typeof TagSchema>

export const TagListSchema = z.array(TagSchema)

export type TagList = z.infer<typeof TagListSchema>

export const CreateTableInputSchema = z
  .object({
    AttributeDefinitions: z.intersection(
      AttributeDefinitionsSchema,
      z
        .any()
        .meta({
          description:
            'An array of attributes that describe the key schema for the table and indexes.',
        }),
    ),
    TableName: z.intersection(
      TableNameSchema,
      z.any().meta({ description: 'The name of the table to create.' }),
    ),
    KeySchema: z.intersection(
      KeySchemaSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies the attributes that make up the primary key for a table or an index. The attributes in <code>KeySchema</code> must also be defined in the <code>AttributeDefinitions</code> array. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/DataModel.html">Data Model</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p> <p>Each <code>KeySchemaElement</code> in the array is composed of:</p> <ul> <li> <p> <code>AttributeName</code> - The name of this key attribute.</p> </li> <li> <p> <code>KeyType</code> - The role that the key attribute will assume:</p> <ul> <li> <p> <code>HASH</code> - partition key</p> </li> <li> <p> <code>RANGE</code> - sort key</p> </li> </ul> </li> </ul> <note> <p>The partition key of an item is also known as its <i>hash attribute</i>. The term "hash attribute" derives from the DynamoDB usage of an internal hash function to evenly distribute data items across partitions, based on their partition key values.</p> <p>The sort key of an item is also known as its <i>range attribute</i>. The term "range attribute" derives from the way DynamoDB stores items with the same partition key physically close together, in sorted order by the sort key value.</p> </note> <p>For a simple primary key (partition key), you must provide exactly one element with a <code>KeyType</code> of <code>HASH</code>.</p> <p>For a composite primary key (partition key and sort key), you must provide exactly two elements, in this order: The first element must have a <code>KeyType</code> of <code>HASH</code>, and the second element must have a <code>KeyType</code> of <code>RANGE</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/WorkingWithTables.html#WorkingWithTables.primary.key">Working with Tables</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
        }),
    ),
    LocalSecondaryIndexes: z
      .intersection(
        LocalSecondaryIndexListSchema,
        z
          .any()
          .meta({
            description:
              '<p>One or more local secondary indexes (the maximum is 5) to be created on the table. Each index is scoped to a given partition key value. There is a 10 GB size limit per partition key value; otherwise, the size of a local secondary index is unconstrained.</p> <p>Each local secondary index in the array includes the following:</p> <ul> <li> <p> <code>IndexName</code> - The name of the local secondary index. Must be unique only for this table.</p> <p/> </li> <li> <p> <code>KeySchema</code> - Specifies the key schema for the local secondary index. The key schema must begin with the same partition key as the table.</p> </li> <li> <p> <code>Projection</code> - Specifies attributes that are copied (projected) from the table into the index. These are in addition to the primary key attributes and index key attributes, which are automatically projected. Each attribute specification is composed of:</p> <ul> <li> <p> <code>ProjectionType</code> - One of the following:</p> <ul> <li> <p> <code>KEYS_ONLY</code> - Only the index and primary keys are projected into the index.</p> </li> <li> <p> <code>INCLUDE</code> - Only the specified table attributes are projected into the index. The list of projected attributes is in <code>NonKeyAttributes</code>.</p> </li> <li> <p> <code>ALL</code> - All of the table attributes are projected into the index.</p> </li> </ul> </li> <li> <p> <code>NonKeyAttributes</code> - A list of one or more non-key attribute names that are projected into the secondary index. The total count of attributes provided in <code>NonKeyAttributes</code>, summed across all of the secondary indexes, must not exceed 100. If you project the same attribute into two different indexes, this counts as two distinct attributes when determining the total.</p> </li> </ul> </li> </ul>',
          }),
      )
      .exactOptional(),
    GlobalSecondaryIndexes: z
      .intersection(
        GlobalSecondaryIndexListSchema,
        z
          .any()
          .meta({
            description:
              '<p>One or more global secondary indexes (the maximum is 20) to be created on the table. Each global secondary index in the array includes the following:</p> <ul> <li> <p> <code>IndexName</code> - The name of the global secondary index. Must be unique only for this table.</p> <p/> </li> <li> <p> <code>KeySchema</code> - Specifies the key schema for the global secondary index.</p> </li> <li> <p> <code>Projection</code> - Specifies attributes that are copied (projected) from the table into the index. These are in addition to the primary key attributes and index key attributes, which are automatically projected. Each attribute specification is composed of:</p> <ul> <li> <p> <code>ProjectionType</code> - One of the following:</p> <ul> <li> <p> <code>KEYS_ONLY</code> - Only the index and primary keys are projected into the index.</p> </li> <li> <p> <code>INCLUDE</code> - Only the specified table attributes are projected into the index. The list of projected attributes is in <code>NonKeyAttributes</code>.</p> </li> <li> <p> <code>ALL</code> - All of the table attributes are projected into the index.</p> </li> </ul> </li> <li> <p> <code>NonKeyAttributes</code> - A list of one or more non-key attribute names that are projected into the secondary index. The total count of attributes provided in <code>NonKeyAttributes</code>, summed across all of the secondary indexes, must not exceed 100. If you project the same attribute into two different indexes, this counts as two distinct attributes when determining the total.</p> </li> </ul> </li> <li> <p> <code>ProvisionedThroughput</code> - The provisioned throughput settings for the global secondary index, consisting of read and write capacity units.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    BillingMode: z
      .intersection(
        BillingModeSchema,
        z
          .any()
          .meta({
            description:
              '<p>Controls how you are charged for read and write throughput and how you manage capacity. This setting can be changed later.</p> <ul> <li> <p> <code>PROVISIONED</code> - We recommend using <code>PROVISIONED</code> for predictable workloads. <code>PROVISIONED</code> sets the billing mode to <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.ReadWriteCapacityMode.html#HowItWorks.ProvisionedThroughput.Manual">Provisioned Mode</a>.</p> </li> <li> <p> <code>PAY_PER_REQUEST</code> - We recommend using <code>PAY_PER_REQUEST</code> for unpredictable workloads. <code>PAY_PER_REQUEST</code> sets the billing mode to <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.ReadWriteCapacityMode.html#HowItWorks.OnDemand">On-Demand Mode</a>. </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    ProvisionedThroughput: z
      .intersection(
        ProvisionedThroughputSchema,
        z
          .any()
          .meta({
            description:
              '<p>Represents the provisioned throughput settings for a specified table or index. The settings can be modified using the <code>UpdateTable</code> operation.</p> <p> If you set BillingMode as <code>PROVISIONED</code>, you must specify this property. If you set BillingMode as <code>PAY_PER_REQUEST</code>, you cannot specify this property.</p> <p>For current minimum and maximum provisioned throughput values, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Limits.html">Service, Account, and Table Quotas</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    StreamSpecification: z
      .intersection(
        StreamSpecificationSchema,
        z
          .any()
          .meta({
            description:
              "<p>The settings for DynamoDB Streams on the table. These settings consist of:</p> <ul> <li> <p> <code>StreamEnabled</code> - Indicates whether DynamoDB Streams is to be enabled (true) or disabled (false).</p> </li> <li> <p> <code>StreamViewType</code> - When an item in the table is modified, <code>StreamViewType</code> determines what information is written to the table's stream. Valid values for <code>StreamViewType</code> are:</p> <ul> <li> <p> <code>KEYS_ONLY</code> - Only the key attributes of the modified item are written to the stream.</p> </li> <li> <p> <code>NEW_IMAGE</code> - The entire item, as it appears after it was modified, is written to the stream.</p> </li> <li> <p> <code>OLD_IMAGE</code> - The entire item, as it appeared before it was modified, is written to the stream.</p> </li> <li> <p> <code>NEW_AND_OLD_IMAGES</code> - Both the new and the old item images of the item are written to the stream.</p> </li> </ul> </li> </ul>",
          }),
      )
      .exactOptional(),
    SSESpecification: z
      .intersection(
        SSESpecificationSchema,
        z
          .any()
          .meta({ description: 'Represents the settings used to enable server-side encryption.' }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagListSchema,
        z
          .any()
          .meta({
            description:
              'A list of key-value pairs to label the table. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Tagging.html">Tagging for DynamoDB</a>.',
          }),
      )
      .exactOptional(),
    TableClass: z
      .intersection(
        TableClassSchema,
        z
          .any()
          .meta({
            description:
              'The table class of the new table. Valid values are <code>STANDARD</code> and <code>STANDARD_INFREQUENT_ACCESS</code>.',
          }),
      )
      .exactOptional(),
    DeletionProtectionEnabled: z
      .intersection(
        DeletionProtectionEnabledSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether deletion protection is to be enabled (true) or disabled (false) on the table.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the input of a <code>CreateTable</code> operation.' })

export type CreateTableInput = z.infer<typeof CreateTableInputSchema>

export const ResourceInUseExceptionSchema = z.any()

export type ResourceInUseException = z.infer<typeof ResourceInUseExceptionSchema>

export const TableCreationDateTimeSchema = z.iso.datetime({ offset: true })

export type TableCreationDateTime = z.infer<typeof TableCreationDateTimeSchema>

export const ItemCountSchema = z.int().min(0)

export type ItemCount = z.infer<typeof ItemCountSchema>

export const SourceTableDetailsSchema = z
  .object({
    TableName: z.intersection(
      TableNameSchema,
      z.any().meta({ description: 'The name of the table for which the backup was created. ' }),
    ),
    TableId: z.intersection(
      TableIdSchema,
      z
        .any()
        .meta({
          description: 'Unique identifier for the table for which the backup was created. ',
        }),
    ),
    TableArn: z
      .intersection(
        TableArnSchema,
        z.any().meta({ description: 'ARN of the table for which backup was created. ' }),
      )
      .exactOptional(),
    TableSizeBytes: z
      .intersection(
        LongObjectSchema,
        z
          .any()
          .meta({
            description: 'Size of the table in bytes. Note that this is an approximate value.',
          }),
      )
      .exactOptional(),
    KeySchema: z.intersection(
      KeySchemaSchema,
      z.any().meta({ description: 'Schema of the table. ' }),
    ),
    TableCreationDateTime: z.intersection(
      TableCreationDateTimeSchema,
      z.any().meta({ description: 'Time when the source table was created. ' }),
    ),
    ProvisionedThroughput: z.intersection(
      ProvisionedThroughputSchema,
      z
        .any()
        .meta({
          description: 'Read IOPs and Write IOPS on the table when the backup was created.',
        }),
    ),
    ItemCount: z
      .intersection(
        ItemCountSchema,
        z
          .any()
          .meta({
            description: 'Number of items in the table. Note that this is an approximate value. ',
          }),
      )
      .exactOptional(),
    BillingMode: z
      .intersection(
        BillingModeSchema,
        z
          .any()
          .meta({
            description:
              '<p>Controls how you are charged for read and write throughput and how you manage capacity. This setting can be changed later.</p> <ul> <li> <p> <code>PROVISIONED</code> - Sets the read/write capacity mode to <code>PROVISIONED</code>. We recommend using <code>PROVISIONED</code> for predictable workloads.</p> </li> <li> <p> <code>PAY_PER_REQUEST</code> - Sets the read/write capacity mode to <code>PAY_PER_REQUEST</code>. We recommend using <code>PAY_PER_REQUEST</code> for unpredictable workloads. </p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the details of the table when the backup was created. ' })

export type SourceTableDetails = z.infer<typeof SourceTableDetailsSchema>

export const LocalSecondaryIndexInfoSchema = z
  .object({
    IndexName: z
      .intersection(
        IndexNameSchema,
        z.any().meta({ description: 'Represents the name of the local secondary index.' }),
      )
      .exactOptional(),
    KeySchema: z
      .intersection(
        KeySchemaSchema,
        z
          .any()
          .meta({
            description:
              '<p>The complete key schema for a local secondary index, which consists of one or more pairs of attribute names and key types:</p> <ul> <li> <p> <code>HASH</code> - partition key</p> </li> <li> <p> <code>RANGE</code> - sort key</p> </li> </ul> <note> <p>The partition key of an item is also known as its <i>hash attribute</i>. The term "hash attribute" derives from DynamoDB\'s usage of an internal hash function to evenly distribute data items across partitions, based on their partition key values.</p> <p>The sort key of an item is also known as its <i>range attribute</i>. The term "range attribute" derives from the way DynamoDB stores items with the same partition key physically close together, in sorted order by the sort key value.</p> </note>',
          }),
      )
      .exactOptional(),
    Projection: z
      .intersection(
        ProjectionSchema,
        z
          .any()
          .meta({
            description:
              'Represents attributes that are copied (projected) from the table into the global secondary index. These are in addition to the primary key attributes and index key attributes, which are automatically projected. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents the properties of a local secondary index for the table when the backup was created.',
  })

export type LocalSecondaryIndexInfo = z.infer<typeof LocalSecondaryIndexInfoSchema>

export const LocalSecondaryIndexesSchema = z.array(LocalSecondaryIndexInfoSchema)

export type LocalSecondaryIndexes = z.infer<typeof LocalSecondaryIndexesSchema>

export const GlobalSecondaryIndexInfoSchema = z
  .object({
    IndexName: z
      .intersection(
        IndexNameSchema,
        z.any().meta({ description: 'The name of the global secondary index.' }),
      )
      .exactOptional(),
    KeySchema: z
      .intersection(
        KeySchemaSchema,
        z
          .any()
          .meta({
            description:
              '<p>The complete key schema for a global secondary index, which consists of one or more pairs of attribute names and key types:</p> <ul> <li> <p> <code>HASH</code> - partition key</p> </li> <li> <p> <code>RANGE</code> - sort key</p> </li> </ul> <note> <p>The partition key of an item is also known as its <i>hash attribute</i>. The term "hash attribute" derives from DynamoDB\'s usage of an internal hash function to evenly distribute data items across partitions, based on their partition key values.</p> <p>The sort key of an item is also known as its <i>range attribute</i>. The term "range attribute" derives from the way DynamoDB stores items with the same partition key physically close together, in sorted order by the sort key value.</p> </note>',
          }),
      )
      .exactOptional(),
    Projection: z
      .intersection(
        ProjectionSchema,
        z
          .any()
          .meta({
            description:
              'Represents attributes that are copied (projected) from the table into the global secondary index. These are in addition to the primary key attributes and index key attributes, which are automatically projected. ',
          }),
      )
      .exactOptional(),
    ProvisionedThroughput: z
      .intersection(
        ProvisionedThroughputSchema,
        z
          .any()
          .meta({
            description:
              'Represents the provisioned throughput settings for the specified global secondary index. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents the properties of a global secondary index for the table when the backup was created.',
  })

export type GlobalSecondaryIndexInfo = z.infer<typeof GlobalSecondaryIndexInfoSchema>

export const GlobalSecondaryIndexesSchema = z.array(GlobalSecondaryIndexInfoSchema)

export type GlobalSecondaryIndexes = z.infer<typeof GlobalSecondaryIndexesSchema>

export const TimeToLiveStatusSchema = z.enum(['ENABLING', 'DISABLING', 'ENABLED', 'DISABLED'])

export type TimeToLiveStatus = z.infer<typeof TimeToLiveStatusSchema>

export const TimeToLiveAttributeNameSchema = z.string().min(1).max(255)

export type TimeToLiveAttributeName = z.infer<typeof TimeToLiveAttributeNameSchema>

export const TimeToLiveDescriptionSchema = z
  .object({
    TimeToLiveStatus: z
      .intersection(
        TimeToLiveStatusSchema,
        z.any().meta({ description: ' The TTL status for the table.' }),
      )
      .exactOptional(),
    AttributeName: z
      .intersection(
        TimeToLiveAttributeNameSchema,
        z.any().meta({ description: ' The name of the TTL attribute for items in the table.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'The description of the Time to Live (TTL) status on the specified table. ',
  })

export type TimeToLiveDescription = z.infer<typeof TimeToLiveDescriptionSchema>

export const SourceTableFeatureDetailsSchema = z
  .object({
    LocalSecondaryIndexes: z
      .intersection(
        LocalSecondaryIndexesSchema,
        z
          .any()
          .meta({
            description:
              'Represents the LSI properties for the table when the backup was created. It includes the IndexName, KeySchema and Projection for the LSIs on the table at the time of backup. ',
          }),
      )
      .exactOptional(),
    GlobalSecondaryIndexes: z
      .intersection(
        GlobalSecondaryIndexesSchema,
        z
          .any()
          .meta({
            description:
              'Represents the GSI properties for the table when the backup was created. It includes the IndexName, KeySchema, Projection, and ProvisionedThroughput for the GSIs on the table at the time of backup. ',
          }),
      )
      .exactOptional(),
    StreamDescription: z
      .intersection(
        StreamSpecificationSchema,
        z.any().meta({ description: 'Stream settings on the table when the backup was created.' }),
      )
      .exactOptional(),
    TimeToLiveDescription: z
      .intersection(
        TimeToLiveDescriptionSchema,
        z
          .any()
          .meta({ description: 'Time to Live settings on the table when the backup was created.' }),
      )
      .exactOptional(),
    SSEDescription: z
      .intersection(
        SSEDescriptionSchema,
        z
          .any()
          .meta({
            description:
              'The description of the server-side encryption status on the table when the backup was created.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains the details of the features enabled on the table when the backup was created. For example, LSIs, GSIs, streams, TTL. ',
  })

export type SourceTableFeatureDetails = z.infer<typeof SourceTableFeatureDetailsSchema>

export const BackupDescriptionSchema = z
  .object({
    BackupDetails: z
      .intersection(
        BackupDetailsSchema,
        z.any().meta({ description: 'Contains the details of the backup created for the table. ' }),
      )
      .exactOptional(),
    SourceTableDetails: z
      .intersection(
        SourceTableDetailsSchema,
        z
          .any()
          .meta({ description: 'Contains the details of the table when the backup was created. ' }),
      )
      .exactOptional(),
    SourceTableFeatureDetails: z
      .intersection(
        SourceTableFeatureDetailsSchema,
        z
          .any()
          .meta({
            description:
              'Contains the details of the features enabled on the table when the backup was created. For example, LSIs, GSIs, streams, TTL.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the description of the backup created for the table.' })

export type BackupDescription = z.infer<typeof BackupDescriptionSchema>

export const DeleteBackupOutputSchema = z.object({
  BackupDescription: z
    .intersection(
      BackupDescriptionSchema,
      z
        .any()
        .meta({ description: 'Contains the description of the backup created for the table.' }),
    )
    .exactOptional(),
})

export type DeleteBackupOutput = z.infer<typeof DeleteBackupOutputSchema>

export const DeleteBackupInputSchema = z.object({
  BackupArn: z.intersection(
    BackupArnSchema,
    z.any().meta({ description: 'The ARN associated with the backup.' }),
  ),
})

export type DeleteBackupInput = z.infer<typeof DeleteBackupInputSchema>

export const BackupNotFoundExceptionSchema = z.any()

export type BackupNotFoundException = z.infer<typeof BackupNotFoundExceptionSchema>

export const DeleteItemOutputSchema = z
  .object({
    Attributes: z
      .intersection(
        AttributeMapSchema,
        z
          .any()
          .meta({
            description:
              'A map of attribute names to <code>AttributeValue</code> objects, representing the item as it appeared before the <code>DeleteItem</code> operation. This map appears in the response only if <code>ReturnValues</code> was specified as <code>ALL_OLD</code> in the request.',
          }),
      )
      .exactOptional(),
    ConsumedCapacity: z
      .intersection(
        ConsumedCapacitySchema,
        z
          .any()
          .meta({
            description:
              'The capacity units consumed by the <code>DeleteItem</code> operation. The data returned includes the total provisioned throughput consumed, along with statistics for the table and any indexes involved in the operation. <code>ConsumedCapacity</code> is only returned if the <code>ReturnConsumedCapacity</code> parameter was specified. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/ProvisionedThroughputIntro.html">Provisioned Throughput</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
          }),
      )
      .exactOptional(),
    ItemCollectionMetrics: z
      .intersection(
        ItemCollectionMetricsSchema,
        z
          .any()
          .meta({
            description:
              '<p>Information about item collections, if any, that were affected by the <code>DeleteItem</code> operation. <code>ItemCollectionMetrics</code> is only returned if the <code>ReturnItemCollectionMetrics</code> parameter was specified. If the table does not have any local secondary indexes, this information is not returned in the response.</p> <p>Each <code>ItemCollectionMetrics</code> element consists of:</p> <ul> <li> <p> <code>ItemCollectionKey</code> - The partition key value of the item collection. This is the same as the partition key value of the item itself.</p> </li> <li> <p> <code>SizeEstimateRangeGB</code> - An estimate of item collection size, in gigabytes. This value is a two-element array containing a lower bound and an upper bound for the estimate. The estimate includes the size of all the items in the table, plus the size of all attributes projected into all of the local secondary indexes on that table. Use this estimate to measure whether a local secondary index is approaching its size limit.</p> <p>The estimate is subject to change over time; therefore, do not rely on the precision or accuracy of the estimate.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Represents the output of a <code>DeleteItem</code> operation.',
    examples: [{ ConsumedCapacity: { CapacityUnits: 1, TableName: 'Music' } }],
  })

export type DeleteItemOutput = z.infer<typeof DeleteItemOutputSchema>

export const BooleanObjectSchema = z.boolean()

export type BooleanObject = z.infer<typeof BooleanObjectSchema>

export const ComparisonOperatorSchema = z.enum([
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
])

export type ComparisonOperator = z.infer<typeof ComparisonOperatorSchema>

export const AttributeValueListSchema = z.array(AttributeValueSchema)

export type AttributeValueList = z.infer<typeof AttributeValueListSchema>

export const ExpectedAttributeValueSchema = z
  .object({
    Value: z
      .intersection(
        AttributeValueSchema,
        z
          .any()
          .meta({
            description:
              '<p>Represents the data for the expected attribute.</p> <p>Each attribute value is described as a name-value pair. The name is the data type, and the value is the data itself.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.NamingRulesDataTypes.html#HowItWorks.DataTypes">Data Types</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    Exists: z
      .intersection(
        BooleanObjectSchema,
        z
          .any()
          .meta({
            description:
              "<p>Causes DynamoDB to evaluate the value before attempting a conditional operation:</p> <ul> <li> <p>If <code>Exists</code> is <code>true</code>, DynamoDB will check to see if that attribute value already exists in the table. If it is found, then the operation succeeds. If it is not found, the operation fails with a <code>ConditionCheckFailedException</code>.</p> </li> <li> <p>If <code>Exists</code> is <code>false</code>, DynamoDB assumes that the attribute value does not exist in the table. If in fact the value does not exist, then the assumption is valid and the operation succeeds. If the value is found, despite the assumption that it does not exist, the operation fails with a <code>ConditionCheckFailedException</code>.</p> </li> </ul> <p>The default setting for <code>Exists</code> is <code>true</code>. If you supply a <code>Value</code> all by itself, DynamoDB assumes the attribute exists: You don't have to set <code>Exists</code> to <code>true</code>, because it is implied.</p> <p>DynamoDB returns a <code>ValidationException</code> if:</p> <ul> <li> <p> <code>Exists</code> is <code>true</code> but there is no <code>Value</code> to check. (You expect a value to exist, but don't specify what that value is.)</p> </li> <li> <p> <code>Exists</code> is <code>false</code> but you also provide a <code>Value</code>. (You cannot expect an attribute to have a value, while also expecting it not to exist.)</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    ComparisonOperator: z
      .intersection(
        ComparisonOperatorSchema,
        z
          .any()
          .meta({
            description:
              '<p>A comparator for evaluating attributes in the <code>AttributeValueList</code>. For example, equals, greater than, less than, etc.</p> <p>The following comparison operators are available:</p> <p> <code>EQ | NE | LE | LT | GE | GT | NOT_NULL | NULL | CONTAINS | NOT_CONTAINS | BEGINS_WITH | IN | BETWEEN</code> </p> <p>The following are descriptions of each comparison operator.</p> <ul> <li> <p> <code>EQ</code> : Equal. <code>EQ</code> is supported for all data types, including lists and maps.</p> <p> <code>AttributeValueList</code> can contain only one <code>AttributeValue</code> element of type String, Number, Binary, String Set, Number Set, or Binary Set. If an item contains an <code>AttributeValue</code> element of a different type than the one provided in the request, the value does not match. For example, <code>{"S":"6"}</code> does not equal <code>{"N":"6"}</code>. Also, <code>{"N":"6"}</code> does not equal <code>{"NS":["6", "2", "1"]}</code>.</p> <p/> </li> <li> <p> <code>NE</code> : Not equal. <code>NE</code> is supported for all data types, including lists and maps.</p> <p> <code>AttributeValueList</code> can contain only one <code>AttributeValue</code> of type String, Number, Binary, String Set, Number Set, or Binary Set. If an item contains an <code>AttributeValue</code> of a different type than the one provided in the request, the value does not match. For example, <code>{"S":"6"}</code> does not equal <code>{"N":"6"}</code>. Also, <code>{"N":"6"}</code> does not equal <code>{"NS":["6", "2", "1"]}</code>.</p> <p/> </li> <li> <p> <code>LE</code> : Less than or equal. </p> <p> <code>AttributeValueList</code> can contain only one <code>AttributeValue</code> element of type String, Number, or Binary (not a set type). If an item contains an <code>AttributeValue</code> element of a different type than the one provided in the request, the value does not match. For example, <code>{"S":"6"}</code> does not equal <code>{"N":"6"}</code>. Also, <code>{"N":"6"}</code> does not compare to <code>{"NS":["6", "2", "1"]}</code>.</p> <p/> </li> <li> <p> <code>LT</code> : Less than. </p> <p> <code>AttributeValueList</code> can contain only one <code>AttributeValue</code> of type String, Number, or Binary (not a set type). If an item contains an <code>AttributeValue</code> element of a different type than the one provided in the request, the value does not match. For example, <code>{"S":"6"}</code> does not equal <code>{"N":"6"}</code>. Also, <code>{"N":"6"}</code> does not compare to <code>{"NS":["6", "2", "1"]}</code>.</p> <p/> </li> <li> <p> <code>GE</code> : Greater than or equal. </p> <p> <code>AttributeValueList</code> can contain only one <code>AttributeValue</code> element of type String, Number, or Binary (not a set type). If an item contains an <code>AttributeValue</code> element of a different type than the one provided in the request, the value does not match. For example, <code>{"S":"6"}</code> does not equal <code>{"N":"6"}</code>. Also, <code>{"N":"6"}</code> does not compare to <code>{"NS":["6", "2", "1"]}</code>.</p> <p/> </li> <li> <p> <code>GT</code> : Greater than. </p> <p> <code>AttributeValueList</code> can contain only one <code>AttributeValue</code> element of type String, Number, or Binary (not a set type). If an item contains an <code>AttributeValue</code> element of a different type than the one provided in the request, the value does not match. For example, <code>{"S":"6"}</code> does not equal <code>{"N":"6"}</code>. Also, <code>{"N":"6"}</code> does not compare to <code>{"NS":["6", "2", "1"]}</code>.</p> <p/> </li> <li> <p> <code>NOT_NULL</code> : The attribute exists. <code>NOT_NULL</code> is supported for all data types, including lists and maps.</p> <note> <p>This operator tests for the existence of an attribute, not its data type. If the data type of attribute "<code>a</code>" is null, and you evaluate it using <code>NOT_NULL</code>, the result is a Boolean <code>true</code>. This result is because the attribute "<code>a</code>" exists; its data type is not relevant to the <code>NOT_NULL</code> comparison operator.</p> </note> </li> <li> <p> <code>NULL</code> : The attribute does not exist. <code>NULL</code> is supported for all data types, including lists and maps.</p> <note> <p>This operator tests for the nonexistence of an attribute, not its data type. If the data type of attribute "<code>a</code>" is null, and you evaluate it using <code>NULL</code>, the result is a Boolean <code>false</code>. This is because the attribute "<code>a</code>" exists; its data type is not relevant to the <code>NULL</code> comparison operator.</p> </note> </li> <li> <p> <code>CONTAINS</code> : Checks for a subsequence, or value in a set.</p> <p> <code>AttributeValueList</code> can contain only one <code>AttributeValue</code> element of type String, Number, or Binary (not a set type). If the target attribute of the comparison is of type String, then the operator checks for a substring match. If the target attribute of the comparison is of type Binary, then the operator looks for a subsequence of the target that matches the input. If the target attribute of the comparison is a set ("<code>SS</code>", "<code>NS</code>", or "<code>BS</code>"), then the operator evaluates to true if it finds an exact match with any member of the set.</p> <p>CONTAINS is supported for lists: When evaluating "<code>a CONTAINS b</code>", "<code>a</code>" can be a list; however, "<code>b</code>" cannot be a set, a map, or a list.</p> </li> <li> <p> <code>NOT_CONTAINS</code> : Checks for absence of a subsequence, or absence of a value in a set.</p> <p> <code>AttributeValueList</code> can contain only one <code>AttributeValue</code> element of type String, Number, or Binary (not a set type). If the target attribute of the comparison is a String, then the operator checks for the absence of a substring match. If the target attribute of the comparison is Binary, then the operator checks for the absence of a subsequence of the target that matches the input. If the target attribute of the comparison is a set ("<code>SS</code>", "<code>NS</code>", or "<code>BS</code>"), then the operator evaluates to true if it <i>does not</i> find an exact match with any member of the set.</p> <p>NOT_CONTAINS is supported for lists: When evaluating "<code>a NOT CONTAINS b</code>", "<code>a</code>" can be a list; however, "<code>b</code>" cannot be a set, a map, or a list.</p> </li> <li> <p> <code>BEGINS_WITH</code> : Checks for a prefix. </p> <p> <code>AttributeValueList</code> can contain only one <code>AttributeValue</code> of type String or Binary (not a Number or a set type). The target attribute of the comparison must be of type String or Binary (not a Number or a set type).</p> <p/> </li> <li> <p> <code>IN</code> : Checks for matching elements in a list.</p> <p> <code>AttributeValueList</code> can contain one or more <code>AttributeValue</code> elements of type String, Number, or Binary. These attributes are compared against an existing attribute of an item. If any elements of the input are equal to the item attribute, the expression evaluates to true.</p> </li> <li> <p> <code>BETWEEN</code> : Greater than or equal to the first value, and less than or equal to the second value. </p> <p> <code>AttributeValueList</code> must contain two <code>AttributeValue</code> elements of the same type, either String, Number, or Binary (not a set type). A target attribute matches if the target value is greater than, or equal to, the first element and less than, or equal to, the second element. If an item contains an <code>AttributeValue</code> element of a different type than the one provided in the request, the value does not match. For example, <code>{"S":"6"}</code> does not compare to <code>{"N":"6"}</code>. Also, <code>{"N":"6"}</code> does not compare to <code>{"NS":["6", "2", "1"]}</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    AttributeValueList: z
      .intersection(
        AttributeValueListSchema,
        z
          .any()
          .meta({
            description:
              '<p>One or more values to evaluate against the supplied attribute. The number of values in the list depends on the <code>ComparisonOperator</code> being used.</p> <p>For type Number, value comparisons are numeric.</p> <p>String value comparisons for greater than, equals, or less than are based on ASCII character code values. For example, <code>a</code> is greater than <code>A</code>, and <code>a</code> is greater than <code>B</code>. For a list of code values, see <a href="http://en.wikipedia.org/wiki/ASCII#ASCII_printable_characters">http://en.wikipedia.org/wiki/ASCII#ASCII_printable_characters</a>.</p> <p>For Binary, DynamoDB treats each byte of the binary data as unsigned when it compares binary values.</p> <p>For information on specifying data types in JSON, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/DataFormat.html">JSON Data Format</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Represents a condition to be compared with an attribute value. This condition can be used with <code>DeleteItem</code>, <code>PutItem</code>, or <code>UpdateItem</code> operations; if the comparison evaluates to true, the operation succeeds; if not, the operation fails. You can use <code>ExpectedAttributeValue</code> in one of two different ways:</p> <ul> <li> <p>Use <code>AttributeValueList</code> to specify one or more values to compare against an attribute. Use <code>ComparisonOperator</code> to specify how you want to perform the comparison. If the comparison evaluates to true, then the conditional operation succeeds.</p> </li> <li> <p>Use <code>Value</code> to specify a value that DynamoDB will compare against an attribute. If the values match, then <code>ExpectedAttributeValue</code> evaluates to true and the conditional operation succeeds. Optionally, you can also set <code>Exists</code> to false, indicating that you <i>do not</i> expect to find the attribute value in the table. In this case, the conditional operation succeeds only if the comparison evaluates to false.</p> </li> </ul> <p> <code>Value</code> and <code>Exists</code> are incompatible with <code>AttributeValueList</code> and <code>ComparisonOperator</code>. Note that if you use both sets of parameters at once, DynamoDB will return a <code>ValidationException</code> exception.</p>',
  })

export type ExpectedAttributeValue = z.infer<typeof ExpectedAttributeValueSchema>

export const ExpectedAttributeMapSchema = z.record(z.string(), ExpectedAttributeValueSchema)

export type ExpectedAttributeMap = z.infer<typeof ExpectedAttributeMapSchema>

export const ConditionalOperatorSchema = z.enum(['AND', 'OR'])

export type ConditionalOperator = z.infer<typeof ConditionalOperatorSchema>

export const ReturnValueSchema = z.enum([
  'NONE',
  'ALL_OLD',
  'UPDATED_OLD',
  'ALL_NEW',
  'UPDATED_NEW',
])

export type ReturnValue = z.infer<typeof ReturnValueSchema>

export const ConditionExpressionSchema = z.string()

export type ConditionExpression = z.infer<typeof ConditionExpressionSchema>

export const ExpressionAttributeValueMapSchema = z.record(z.string(), AttributeValueSchema)

export type ExpressionAttributeValueMap = z.infer<typeof ExpressionAttributeValueMapSchema>

export const DeleteItemInputSchema = z
  .object({
    TableName: z.intersection(
      TableNameSchema,
      z.any().meta({ description: 'The name of the table from which to delete the item.' }),
    ),
    Key: z.intersection(
      KeySchema,
      z
        .any()
        .meta({
          description:
            '<p>A map of attribute names to <code>AttributeValue</code> objects, representing the primary key of the item to delete.</p> <p>For the primary key, you must provide all of the key attributes. For example, with a simple primary key, you only need to provide a value for the partition key. For a composite primary key, you must provide values for both the partition key and the sort key.</p>',
        }),
    ),
    Expected: z
      .intersection(
        ExpectedAttributeMapSchema,
        z
          .any()
          .meta({
            description:
              'This is a legacy parameter. Use <code>ConditionExpression</code> instead. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/LegacyConditionalParameters.Expected.html">Expected</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
          }),
      )
      .exactOptional(),
    ConditionalOperator: z
      .intersection(
        ConditionalOperatorSchema,
        z
          .any()
          .meta({
            description:
              'This is a legacy parameter. Use <code>ConditionExpression</code> instead. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/LegacyConditionalParameters.ConditionalOperator.html">ConditionalOperator</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
          }),
      )
      .exactOptional(),
    ReturnValues: z
      .intersection(
        ReturnValueSchema,
        z
          .any()
          .meta({
            description:
              '<p>Use <code>ReturnValues</code> if you want to get the item attributes as they appeared before they were deleted. For <code>DeleteItem</code>, the valid values are:</p> <ul> <li> <p> <code>NONE</code> - If <code>ReturnValues</code> is not specified, or if its value is <code>NONE</code>, then nothing is returned. (This setting is the default for <code>ReturnValues</code>.)</p> </li> <li> <p> <code>ALL_OLD</code> - The content of the old item is returned.</p> </li> </ul> <p>There is no additional cost associated with requesting a return value aside from the small network and processing overhead of receiving a larger response. No read capacity units are consumed.</p> <note> <p>The <code>ReturnValues</code> parameter is used by several DynamoDB operations; however, <code>DeleteItem</code> does not recognize any values other than <code>NONE</code> or <code>ALL_OLD</code>.</p> </note>',
          }),
      )
      .exactOptional(),
    ReturnConsumedCapacity: ReturnConsumedCapacitySchema.exactOptional(),
    ReturnItemCollectionMetrics: z
      .intersection(
        ReturnItemCollectionMetricsSchema,
        z
          .any()
          .meta({
            description:
              'Determines whether item collection metrics are returned. If set to <code>SIZE</code>, the response includes statistics about item collections, if any, that were modified during the operation are returned in the response. If set to <code>NONE</code> (the default), no statistics are returned.',
          }),
      )
      .exactOptional(),
    ConditionExpression: z
      .intersection(
        ConditionExpressionSchema,
        z
          .any()
          .meta({
            description:
              '<p>A condition that must be satisfied in order for a conditional <code>DeleteItem</code> to succeed.</p> <p>An expression can contain any of the following:</p> <ul> <li> <p>Functions: <code>attribute_exists | attribute_not_exists | attribute_type | contains | begins_with | size</code> </p> <p>These function names are case-sensitive.</p> </li> <li> <p>Comparison operators: <code>= | &lt;&gt; | &lt; | &gt; | &lt;= | &gt;= | BETWEEN | IN </code> </p> </li> <li> <p> Logical operators: <code>AND | OR | NOT</code> </p> </li> </ul> <p>For more information about condition expressions, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.SpecifyingConditions.html">Condition Expressions</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    ExpressionAttributeNames: z
      .intersection(
        ExpressionAttributeNameMapSchema,
        z
          .any()
          .meta({
            description:
              '<p>One or more substitution tokens for attribute names in an expression. The following are some use cases for using <code>ExpressionAttributeNames</code>:</p> <ul> <li> <p>To access an attribute whose name conflicts with a DynamoDB reserved word.</p> </li> <li> <p>To create a placeholder for repeating occurrences of an attribute name in an expression.</p> </li> <li> <p>To prevent special characters in an attribute name from being misinterpreted in an expression.</p> </li> </ul> <p>Use the <b>#</b> character in an expression to dereference an attribute name. For example, consider the following attribute name:</p> <ul> <li> <p> <code>Percentile</code> </p> </li> </ul> <p>The name of this attribute conflicts with a reserved word, so it cannot be used directly in an expression. (For the complete list of reserved words, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/ReservedWords.html">Reserved Words</a> in the <i>Amazon DynamoDB Developer Guide</i>). To work around this, you could specify the following for <code>ExpressionAttributeNames</code>:</p> <ul> <li> <p> <code>{"#P":"Percentile"}</code> </p> </li> </ul> <p>You could then use this substitution in an expression, as in this example:</p> <ul> <li> <p> <code>#P = :val</code> </p> </li> </ul> <note> <p>Tokens that begin with the <b>:</b> character are <i>expression attribute values</i>, which are placeholders for the actual value at runtime.</p> </note> <p>For more information on expression attribute names, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.AccessingItemAttributes.html">Specifying Item Attributes</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    ExpressionAttributeValues: z
      .intersection(
        ExpressionAttributeValueMapSchema,
        z
          .any()
          .meta({
            description:
              '<p>One or more values that can be substituted in an expression.</p> <p>Use the <b>:</b> (colon) character in an expression to dereference an attribute value. For example, suppose that you wanted to check whether the value of the <i>ProductStatus</i> attribute was one of the following: </p> <p> <code>Available | Backordered | Discontinued</code> </p> <p>You would first need to specify <code>ExpressionAttributeValues</code> as follows:</p> <p> <code>{ ":avail":{"S":"Available"}, ":back":{"S":"Backordered"}, ":disc":{"S":"Discontinued"} }</code> </p> <p>You could then use these values in an expression, such as this:</p> <p> <code>ProductStatus IN (:avail, :back, :disc)</code> </p> <p>For more information on expression attribute values, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.SpecifyingConditions.html">Condition Expressions</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    ReturnValuesOnConditionCheckFailure: z
      .intersection(
        ReturnValuesOnConditionCheckFailureSchema,
        z
          .any()
          .meta({
            description:
              '<p>An optional parameter that returns the item attributes for a <code>DeleteItem</code> operation that failed a condition check.</p> <p>There is no additional cost associated with requesting a return value aside from the small network and processing overhead of receiving a larger response. No read capacity units are consumed.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the input of a <code>DeleteItem</code> operation.' })

export type DeleteItemInput = z.infer<typeof DeleteItemInputSchema>

export const ConditionalCheckFailedExceptionSchema = z.any()

export type ConditionalCheckFailedException = z.infer<typeof ConditionalCheckFailedExceptionSchema>

export const TransactionConflictExceptionSchema = z.any()

export type TransactionConflictException = z.infer<typeof TransactionConflictExceptionSchema>

export const DeleteTableOutputSchema = z
  .object({
    TableDescription: z
      .intersection(
        TableDescriptionSchema,
        z.any().meta({ description: 'Represents the properties of a table.' }),
      )
      .exactOptional(),
  })
  .meta({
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
  })

export type DeleteTableOutput = z.infer<typeof DeleteTableOutputSchema>

export const DeleteTableInputSchema = z
  .object({
    TableName: z.intersection(
      TableNameSchema,
      z.any().meta({ description: 'The name of the table to delete.' }),
    ),
  })
  .meta({ description: 'Represents the input of a <code>DeleteTable</code> operation.' })

export type DeleteTableInput = z.infer<typeof DeleteTableInputSchema>

export const DescribeBackupOutputSchema = z.object({
  BackupDescription: z
    .intersection(
      BackupDescriptionSchema,
      z
        .any()
        .meta({ description: 'Contains the description of the backup created for the table.' }),
    )
    .exactOptional(),
})

export type DescribeBackupOutput = z.infer<typeof DescribeBackupOutputSchema>

export const DescribeBackupInputSchema = z.object({
  BackupArn: z.intersection(
    BackupArnSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) associated with the backup.' }),
  ),
})

export type DescribeBackupInput = z.infer<typeof DescribeBackupInputSchema>

export const ContinuousBackupsStatusSchema = z.enum(['ENABLED', 'DISABLED'])

export type ContinuousBackupsStatus = z.infer<typeof ContinuousBackupsStatusSchema>

export const PointInTimeRecoveryStatusSchema = z.enum(['ENABLED', 'DISABLED'])

export type PointInTimeRecoveryStatus = z.infer<typeof PointInTimeRecoveryStatusSchema>

export const PointInTimeRecoveryDescriptionSchema = z
  .object({
    PointInTimeRecoveryStatus: z
      .intersection(
        PointInTimeRecoveryStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The current state of point in time recovery:</p> <ul> <li> <p> <code>ENABLED</code> - Point in time recovery is enabled.</p> </li> <li> <p> <code>DISABLED</code> - Point in time recovery is disabled.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    EarliestRestorableDateTime: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the earliest point in time you can restore your table to. You can restore your table to any point in time during the last 35 days. ',
          }),
      )
      .exactOptional(),
    LatestRestorableDateTime: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({
            description:
              ' <code>LatestRestorableDateTime</code> is typically 5 minutes before the current time. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The description of the point in time settings applied to the table.' })

export type PointInTimeRecoveryDescription = z.infer<typeof PointInTimeRecoveryDescriptionSchema>

export const ContinuousBackupsDescriptionSchema = z
  .object({
    ContinuousBackupsStatus: z.intersection(
      ContinuousBackupsStatusSchema,
      z
        .any()
        .meta({
          description:
            ' <code>ContinuousBackupsStatus</code> can be one of the following states: ENABLED, DISABLED',
        }),
    ),
    PointInTimeRecoveryDescription: z
      .intersection(
        PointInTimeRecoveryDescriptionSchema,
        z
          .any()
          .meta({
            description:
              'The description of the point in time recovery settings applied to the table.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents the continuous backups and point in time recovery settings on the table.',
  })

export type ContinuousBackupsDescription = z.infer<typeof ContinuousBackupsDescriptionSchema>

export const DescribeContinuousBackupsOutputSchema = z.object({
  ContinuousBackupsDescription: z
    .intersection(
      ContinuousBackupsDescriptionSchema,
      z
        .any()
        .meta({
          description:
            'Represents the continuous backups and point in time recovery settings on the table.',
        }),
    )
    .exactOptional(),
})

export type DescribeContinuousBackupsOutput = z.infer<typeof DescribeContinuousBackupsOutputSchema>

export const DescribeContinuousBackupsInputSchema = z.object({
  TableName: z.intersection(
    TableNameSchema,
    z
      .any()
      .meta({
        description:
          'Name of the table for which the customer wants to check the continuous backups and point in time recovery settings.',
      }),
  ),
})

export type DescribeContinuousBackupsInput = z.infer<typeof DescribeContinuousBackupsInputSchema>

export const ContributorInsightsRuleSchema = z
  .string()
  .regex(/[A-Za-z0-9][A-Za-z0-9\-\_\.]{0,126}[A-Za-z0-9]/)

export type ContributorInsightsRule = z.infer<typeof ContributorInsightsRuleSchema>

export const ContributorInsightsRuleListSchema = z.array(ContributorInsightsRuleSchema)

export type ContributorInsightsRuleList = z.infer<typeof ContributorInsightsRuleListSchema>

export const ContributorInsightsStatusSchema = z.enum([
  'ENABLING',
  'ENABLED',
  'DISABLING',
  'DISABLED',
  'FAILED',
])

export type ContributorInsightsStatus = z.infer<typeof ContributorInsightsStatusSchema>

export const LastUpdateDateTimeSchema = z.iso.datetime({ offset: true })

export type LastUpdateDateTime = z.infer<typeof LastUpdateDateTimeSchema>

export const ExceptionNameSchema = z.string()

export type ExceptionName = z.infer<typeof ExceptionNameSchema>

export const ExceptionDescriptionSchema = z.string()

export type ExceptionDescription = z.infer<typeof ExceptionDescriptionSchema>

export const FailureExceptionSchema = z
  .object({
    ExceptionName: z
      .intersection(ExceptionNameSchema, z.any().meta({ description: 'Exception name.' }))
      .exactOptional(),
    ExceptionDescription: z
      .intersection(
        ExceptionDescriptionSchema,
        z.any().meta({ description: 'Description of the failure.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents a failure a contributor insights operation.' })

export type FailureException = z.infer<typeof FailureExceptionSchema>

export const DescribeContributorInsightsOutputSchema = z.object({
  TableName: z
    .intersection(
      TableNameSchema,
      z.any().meta({ description: 'The name of the table being described.' }),
    )
    .exactOptional(),
  IndexName: z
    .intersection(
      IndexNameSchema,
      z.any().meta({ description: 'The name of the global secondary index being described.' }),
    )
    .exactOptional(),
  ContributorInsightsRuleList: z
    .intersection(
      ContributorInsightsRuleListSchema,
      z.any().meta({ description: 'List of names of the associated contributor insights rules.' }),
    )
    .exactOptional(),
  ContributorInsightsStatus: z
    .intersection(
      ContributorInsightsStatusSchema,
      z.any().meta({ description: 'Current status of contributor insights.' }),
    )
    .exactOptional(),
  LastUpdateDateTime: z
    .intersection(
      LastUpdateDateTimeSchema,
      z.any().meta({ description: 'Timestamp of the last time the status was changed.' }),
    )
    .exactOptional(),
  FailureException: z
    .intersection(
      FailureExceptionSchema,
      z
        .any()
        .meta({
          description:
            '<p>Returns information about the last failure that was encountered.</p> <p>The most common exceptions for a FAILED status are:</p> <ul> <li> <p>LimitExceededException - Per-account Amazon CloudWatch Contributor Insights rule limit reached. Please disable Contributor Insights for other tables/indexes OR disable Contributor Insights rules before retrying.</p> </li> <li> <p>AccessDeniedException - Amazon CloudWatch Contributor Insights rules cannot be modified due to insufficient permissions.</p> </li> <li> <p>AccessDeniedException - Failed to create service-linked role for Contributor Insights due to insufficient permissions.</p> </li> <li> <p>InternalServerError - Failed to create Amazon CloudWatch Contributor Insights rules. Please retry request.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type DescribeContributorInsightsOutput = z.infer<
  typeof DescribeContributorInsightsOutputSchema
>

export const DescribeContributorInsightsInputSchema = z.object({
  TableName: z.intersection(
    TableNameSchema,
    z.any().meta({ description: 'The name of the table to describe.' }),
  ),
  IndexName: z
    .intersection(
      IndexNameSchema,
      z
        .any()
        .meta({
          description: 'The name of the global secondary index to describe, if applicable.',
        }),
    )
    .exactOptional(),
})

export type DescribeContributorInsightsInput = z.infer<
  typeof DescribeContributorInsightsInputSchema
>

export const LongSchema = z.int()

export type Long = z.infer<typeof LongSchema>

export const EndpointSchema = z
  .object({
    Address: z.intersection(
      StringSchema,
      z.any().meta({ description: 'IP address of the endpoint.' }),
    ),
    CachePeriodInMinutes: z.intersection(
      LongSchema,
      z.any().meta({ description: 'Endpoint cache time to live (TTL) value.' }),
    ),
  })
  .meta({ description: 'An endpoint information details.' })

export type Endpoint = z.infer<typeof EndpointSchema>

export const EndpointsSchema = z.array(EndpointSchema)

export type Endpoints = z.infer<typeof EndpointsSchema>

export const DescribeEndpointsResponseSchema = z.object({
  Endpoints: z.intersection(EndpointsSchema, z.any().meta({ description: 'List of endpoints.' })),
})

export type DescribeEndpointsResponse = z.infer<typeof DescribeEndpointsResponseSchema>

export const DescribeEndpointsRequestSchema = z.object({})

export type DescribeEndpointsRequest = z.infer<typeof DescribeEndpointsRequestSchema>

export const ExportArnSchema = z.string().min(37).max(1024)

export type ExportArn = z.infer<typeof ExportArnSchema>

export const ExportStatusSchema = z.enum(['IN_PROGRESS', 'COMPLETED', 'FAILED'])

export type ExportStatus = z.infer<typeof ExportStatusSchema>

export const ExportStartTimeSchema = z.iso.datetime({ offset: true })

export type ExportStartTime = z.infer<typeof ExportStartTimeSchema>

export const ExportEndTimeSchema = z.iso.datetime({ offset: true })

export type ExportEndTime = z.infer<typeof ExportEndTimeSchema>

export const ExportManifestSchema = z.string()

export type ExportManifest = z.infer<typeof ExportManifestSchema>

export const ExportTimeSchema = z.iso.datetime({ offset: true })

export type ExportTime = z.infer<typeof ExportTimeSchema>

export const ClientTokenSchema = z.string().regex(/^[^\$]+$/)

export type ClientToken = z.infer<typeof ClientTokenSchema>

export const S3BucketSchema = z
  .string()
  .regex(/^[a-z0-9A-Z]+[\.\-\w]*[a-z0-9A-Z]+$/)
  .max(255)

export type S3Bucket = z.infer<typeof S3BucketSchema>

export const S3BucketOwnerSchema = z.string().regex(/[0-9]{12}/)

export type S3BucketOwner = z.infer<typeof S3BucketOwnerSchema>

export const S3PrefixSchema = z.string().max(1024)

export type S3Prefix = z.infer<typeof S3PrefixSchema>

export const S3SseAlgorithmSchema = z.enum(['AES256', 'KMS'])

export type S3SseAlgorithm = z.infer<typeof S3SseAlgorithmSchema>

export const S3SseKmsKeyIdSchema = z.string().min(1).max(2048)

export type S3SseKmsKeyId = z.infer<typeof S3SseKmsKeyIdSchema>

export const FailureCodeSchema = z.string()

export type FailureCode = z.infer<typeof FailureCodeSchema>

export const FailureMessageSchema = z.string()

export type FailureMessage = z.infer<typeof FailureMessageSchema>

export const ExportFormatSchema = z.enum(['DYNAMODB_JSON', 'ION'])

export type ExportFormat = z.infer<typeof ExportFormatSchema>

export const BilledSizeBytesSchema = z.int().min(0)

export type BilledSizeBytes = z.infer<typeof BilledSizeBytesSchema>

export const ExportDescriptionSchema = z
  .object({
    ExportArn: z
      .intersection(
        ExportArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the table export.' }),
      )
      .exactOptional(),
    ExportStatus: z
      .intersection(
        ExportStatusSchema,
        z
          .any()
          .meta({
            description:
              'Export can be in one of the following states: IN_PROGRESS, COMPLETED, or FAILED.',
          }),
      )
      .exactOptional(),
    StartTime: z
      .intersection(
        ExportStartTimeSchema,
        z.any().meta({ description: 'The time at which the export task began.' }),
      )
      .exactOptional(),
    EndTime: z
      .intersection(
        ExportEndTimeSchema,
        z.any().meta({ description: 'The time at which the export task completed.' }),
      )
      .exactOptional(),
    ExportManifest: z
      .intersection(
        ExportManifestSchema,
        z.any().meta({ description: 'The name of the manifest file for the export task.' }),
      )
      .exactOptional(),
    TableArn: z
      .intersection(
        TableArnSchema,
        z
          .any()
          .meta({ description: 'The Amazon Resource Name (ARN) of the table that was exported.' }),
      )
      .exactOptional(),
    TableId: z
      .intersection(
        TableIdSchema,
        z.any().meta({ description: 'Unique ID of the table that was exported.' }),
      )
      .exactOptional(),
    ExportTime: z
      .intersection(
        ExportTimeSchema,
        z.any().meta({ description: 'Point in time from which table data was exported.' }),
      )
      .exactOptional(),
    ClientToken: z
      .intersection(
        ClientTokenSchema,
        z
          .any()
          .meta({
            description:
              'The client token that was provided for the export task. A client token makes calls to <code>ExportTableToPointInTimeInput</code> idempotent, meaning that multiple identical calls have the same effect as one single call.',
          }),
      )
      .exactOptional(),
    S3Bucket: z
      .intersection(
        S3BucketSchema,
        z.any().meta({ description: 'The name of the Amazon S3 bucket containing the export.' }),
      )
      .exactOptional(),
    S3BucketOwner: z
      .intersection(
        S3BucketOwnerSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the Amazon Web Services account that owns the bucket containing the export.',
          }),
      )
      .exactOptional(),
    S3Prefix: z
      .intersection(
        S3PrefixSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon S3 bucket prefix used as the file name and path of the exported snapshot.',
          }),
      )
      .exactOptional(),
    S3SseAlgorithm: z
      .intersection(
        S3SseAlgorithmSchema,
        z
          .any()
          .meta({
            description:
              '<p>Type of encryption used on the bucket where export data is stored. Valid values for <code>S3SseAlgorithm</code> are:</p> <ul> <li> <p> <code>AES256</code> - server-side encryption with Amazon S3 managed keys</p> </li> <li> <p> <code>KMS</code> - server-side encryption with KMS managed keys</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    S3SseKmsKeyId: z
      .intersection(
        S3SseKmsKeyIdSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the KMS managed key used to encrypt the S3 bucket where export data is stored (if applicable).',
          }),
      )
      .exactOptional(),
    FailureCode: z
      .intersection(
        FailureCodeSchema,
        z.any().meta({ description: 'Status code for the result of the failed export.' }),
      )
      .exactOptional(),
    FailureMessage: z
      .intersection(
        FailureMessageSchema,
        z.any().meta({ description: 'Export failure reason description.' }),
      )
      .exactOptional(),
    ExportFormat: z
      .intersection(
        ExportFormatSchema,
        z
          .any()
          .meta({
            description:
              'The format of the exported data. Valid values for <code>ExportFormat</code> are <code>DYNAMODB_JSON</code> or <code>ION</code>.',
          }),
      )
      .exactOptional(),
    BilledSizeBytes: z
      .intersection(
        BilledSizeBytesSchema,
        z.any().meta({ description: 'The billable size of the table export.' }),
      )
      .exactOptional(),
    ItemCount: z
      .intersection(ItemCountSchema, z.any().meta({ description: 'The number of items exported.' }))
      .exactOptional(),
  })
  .meta({ description: 'Represents the properties of the exported table.' })

export type ExportDescription = z.infer<typeof ExportDescriptionSchema>

export const DescribeExportOutputSchema = z.object({
  ExportDescription: z
    .intersection(
      ExportDescriptionSchema,
      z.any().meta({ description: 'Represents the properties of the export.' }),
    )
    .exactOptional(),
})

export type DescribeExportOutput = z.infer<typeof DescribeExportOutputSchema>

export const DescribeExportInputSchema = z.object({
  ExportArn: z.intersection(
    ExportArnSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) associated with the export.' }),
  ),
})

export type DescribeExportInput = z.infer<typeof DescribeExportInputSchema>

export const ExportNotFoundExceptionSchema = z.any()

export type ExportNotFoundException = z.infer<typeof ExportNotFoundExceptionSchema>

export const DescribeGlobalTableOutputSchema = z.object({
  GlobalTableDescription: z
    .intersection(
      GlobalTableDescriptionSchema,
      z.any().meta({ description: 'Contains the details of the global table.' }),
    )
    .exactOptional(),
})

export type DescribeGlobalTableOutput = z.infer<typeof DescribeGlobalTableOutputSchema>

export const DescribeGlobalTableInputSchema = z.object({
  GlobalTableName: z.intersection(
    TableNameSchema,
    z.any().meta({ description: 'The name of the global table.' }),
  ),
})

export type DescribeGlobalTableInput = z.infer<typeof DescribeGlobalTableInputSchema>

export const GlobalTableNotFoundExceptionSchema = z.any()

export type GlobalTableNotFoundException = z.infer<typeof GlobalTableNotFoundExceptionSchema>

export const AutoScalingPolicyNameSchema = z
  .string()
  .regex(/\p{Print}+/u)
  .min(1)
  .max(256)

export type AutoScalingPolicyName = z.infer<typeof AutoScalingPolicyNameSchema>

export const IntegerObjectSchema = z.int()

export type IntegerObject = z.infer<typeof IntegerObjectSchema>

export const DoubleObjectSchema = z.number()

export type DoubleObject = z.infer<typeof DoubleObjectSchema>

export const AutoScalingTargetTrackingScalingPolicyConfigurationDescriptionSchema = z
  .object({
    DisableScaleIn: z
      .intersection(
        BooleanObjectSchema,
        z
          .any()
          .meta({
            description:
              "Indicates whether scale in by the target tracking policy is disabled. If the value is true, scale in is disabled and the target tracking policy won't remove capacity from the scalable resource. Otherwise, scale in is enabled and the target tracking policy can remove capacity from the scalable resource. The default value is false.",
          }),
      )
      .exactOptional(),
    ScaleInCooldown: z
      .intersection(
        IntegerObjectSchema,
        z
          .any()
          .meta({
            description:
              "The amount of time, in seconds, after a scale in activity completes before another scale in activity can start. The cooldown period is used to block subsequent scale in requests until it has expired. You should scale in conservatively to protect your application's availability. However, if another alarm triggers a scale out policy during the cooldown period after a scale-in, application auto scaling scales out your scalable target immediately. ",
          }),
      )
      .exactOptional(),
    ScaleOutCooldown: z
      .intersection(
        IntegerObjectSchema,
        z
          .any()
          .meta({
            description:
              'The amount of time, in seconds, after a scale out activity completes before another scale out activity can start. While the cooldown period is in effect, the capacity that has been added by the previous scale out event that initiated the cooldown is calculated as part of the desired capacity for the next scale out. You should continuously (but not excessively) scale out.',
          }),
      )
      .exactOptional(),
    TargetValue: z.intersection(
      DoubleObjectSchema,
      z
        .any()
        .meta({
          description:
            'The target value for the metric. The range is 8.515920e-109 to 1.174271e+108 (Base 10) or 2e-360 to 2e360 (Base 2).',
        }),
    ),
  })
  .meta({ description: 'Represents the properties of a target tracking scaling policy.' })

export type AutoScalingTargetTrackingScalingPolicyConfigurationDescription = z.infer<
  typeof AutoScalingTargetTrackingScalingPolicyConfigurationDescriptionSchema
>

export const AutoScalingPolicyDescriptionSchema = z
  .object({
    PolicyName: z
      .intersection(
        AutoScalingPolicyNameSchema,
        z.any().meta({ description: 'The name of the scaling policy.' }),
      )
      .exactOptional(),
    TargetTrackingScalingPolicyConfiguration: z
      .intersection(
        AutoScalingTargetTrackingScalingPolicyConfigurationDescriptionSchema,
        z.any().meta({ description: 'Represents a target tracking scaling policy configuration.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the properties of the scaling policy.' })

export type AutoScalingPolicyDescription = z.infer<typeof AutoScalingPolicyDescriptionSchema>

export const AutoScalingPolicyDescriptionListSchema = z.array(AutoScalingPolicyDescriptionSchema)

export type AutoScalingPolicyDescriptionList = z.infer<
  typeof AutoScalingPolicyDescriptionListSchema
>

export const AutoScalingSettingsDescriptionSchema = z
  .object({
    MinimumUnits: z
      .intersection(
        PositiveLongObjectSchema,
        z
          .any()
          .meta({
            description:
              'The minimum capacity units that a global table or global secondary index should be scaled down to.',
          }),
      )
      .exactOptional(),
    MaximumUnits: z
      .intersection(
        PositiveLongObjectSchema,
        z
          .any()
          .meta({
            description:
              'The maximum capacity units that a global table or global secondary index should be scaled up to.',
          }),
      )
      .exactOptional(),
    AutoScalingDisabled: z
      .intersection(
        BooleanObjectSchema,
        z
          .any()
          .meta({
            description: 'Disabled auto scaling for this global table or global secondary index.',
          }),
      )
      .exactOptional(),
    AutoScalingRoleArn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Role ARN used for configuring the auto scaling policy.' }),
      )
      .exactOptional(),
    ScalingPolicies: z
      .intersection(
        AutoScalingPolicyDescriptionListSchema,
        z.any().meta({ description: 'Information about the scaling policies.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents the auto scaling settings for a global table or global secondary index.',
  })

export type AutoScalingSettingsDescription = z.infer<typeof AutoScalingSettingsDescriptionSchema>

export const ReplicaGlobalSecondaryIndexSettingsDescriptionSchema = z
  .object({
    IndexName: z.intersection(
      IndexNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the global secondary index. The name must be unique among all other indexes on this table.',
        }),
    ),
    IndexStatus: z
      .intersection(
        IndexStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p> The current status of the global secondary index:</p> <ul> <li> <p> <code>CREATING</code> - The global secondary index is being created.</p> </li> <li> <p> <code>UPDATING</code> - The global secondary index is being updated.</p> </li> <li> <p> <code>DELETING</code> - The global secondary index is being deleted.</p> </li> <li> <p> <code>ACTIVE</code> - The global secondary index is ready for use.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    ProvisionedReadCapacityUnits: z
      .intersection(
        PositiveLongObjectSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of strongly consistent reads consumed per second before DynamoDB returns a <code>ThrottlingException</code>.',
          }),
      )
      .exactOptional(),
    ProvisionedReadCapacityAutoScalingSettings: z
      .intersection(
        AutoScalingSettingsDescriptionSchema,
        z
          .any()
          .meta({
            description:
              "Auto scaling settings for a global secondary index replica's read capacity units.",
          }),
      )
      .exactOptional(),
    ProvisionedWriteCapacityUnits: z
      .intersection(
        PositiveLongObjectSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of writes consumed per second before DynamoDB returns a <code>ThrottlingException</code>.',
          }),
      )
      .exactOptional(),
    ProvisionedWriteCapacityAutoScalingSettings: z
      .intersection(
        AutoScalingSettingsDescriptionSchema,
        z
          .any()
          .meta({
            description:
              "Auto scaling settings for a global secondary index replica's write capacity units.",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the properties of a global secondary index.' })

export type ReplicaGlobalSecondaryIndexSettingsDescription = z.infer<
  typeof ReplicaGlobalSecondaryIndexSettingsDescriptionSchema
>

export const ReplicaGlobalSecondaryIndexSettingsDescriptionListSchema = z.array(
  ReplicaGlobalSecondaryIndexSettingsDescriptionSchema,
)

export type ReplicaGlobalSecondaryIndexSettingsDescriptionList = z.infer<
  typeof ReplicaGlobalSecondaryIndexSettingsDescriptionListSchema
>

export const ReplicaSettingsDescriptionSchema = z
  .object({
    RegionName: z.intersection(
      RegionNameSchema,
      z.any().meta({ description: 'The Region name of the replica.' }),
    ),
    ReplicaStatus: z
      .intersection(
        ReplicaStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The current state of the Region:</p> <ul> <li> <p> <code>CREATING</code> - The Region is being created.</p> </li> <li> <p> <code>UPDATING</code> - The Region is being updated.</p> </li> <li> <p> <code>DELETING</code> - The Region is being deleted.</p> </li> <li> <p> <code>ACTIVE</code> - The Region is ready for use.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    ReplicaBillingModeSummary: z
      .intersection(
        BillingModeSummarySchema,
        z.any().meta({ description: 'The read/write capacity mode of the replica.' }),
      )
      .exactOptional(),
    ReplicaProvisionedReadCapacityUnits: z
      .intersection(
        NonNegativeLongObjectSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of strongly consistent reads consumed per second before DynamoDB returns a <code>ThrottlingException</code>. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/WorkingWithTables.html#ProvisionedThroughput">Specifying Read and Write Requirements</a> in the <i>Amazon DynamoDB Developer Guide</i>. ',
          }),
      )
      .exactOptional(),
    ReplicaProvisionedReadCapacityAutoScalingSettings: z
      .intersection(
        AutoScalingSettingsDescriptionSchema,
        z
          .any()
          .meta({
            description: "Auto scaling settings for a global table replica's read capacity units.",
          }),
      )
      .exactOptional(),
    ReplicaProvisionedWriteCapacityUnits: z
      .intersection(
        NonNegativeLongObjectSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of writes consumed per second before DynamoDB returns a <code>ThrottlingException</code>. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/WorkingWithTables.html#ProvisionedThroughput">Specifying Read and Write Requirements</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
          }),
      )
      .exactOptional(),
    ReplicaProvisionedWriteCapacityAutoScalingSettings: z
      .intersection(
        AutoScalingSettingsDescriptionSchema,
        z
          .any()
          .meta({
            description: "Auto scaling settings for a global table replica's write capacity units.",
          }),
      )
      .exactOptional(),
    ReplicaGlobalSecondaryIndexSettings: z
      .intersection(
        ReplicaGlobalSecondaryIndexSettingsDescriptionListSchema,
        z
          .any()
          .meta({ description: 'Replica global secondary index settings for the global table.' }),
      )
      .exactOptional(),
    ReplicaTableClassSummary: TableClassSummarySchema.exactOptional(),
  })
  .meta({ description: 'Represents the properties of a replica.' })

export type ReplicaSettingsDescription = z.infer<typeof ReplicaSettingsDescriptionSchema>

export const ReplicaSettingsDescriptionListSchema = z.array(ReplicaSettingsDescriptionSchema)

export type ReplicaSettingsDescriptionList = z.infer<typeof ReplicaSettingsDescriptionListSchema>

export const DescribeGlobalTableSettingsOutputSchema = z.object({
  GlobalTableName: z
    .intersection(TableNameSchema, z.any().meta({ description: 'The name of the global table.' }))
    .exactOptional(),
  ReplicaSettings: z
    .intersection(
      ReplicaSettingsDescriptionListSchema,
      z.any().meta({ description: 'The Region-specific settings for the global table.' }),
    )
    .exactOptional(),
})

export type DescribeGlobalTableSettingsOutput = z.infer<
  typeof DescribeGlobalTableSettingsOutputSchema
>

export const DescribeGlobalTableSettingsInputSchema = z.object({
  GlobalTableName: z.intersection(
    TableNameSchema,
    z.any().meta({ description: 'The name of the global table to describe.' }),
  ),
})

export type DescribeGlobalTableSettingsInput = z.infer<
  typeof DescribeGlobalTableSettingsInputSchema
>

export const ImportArnSchema = z.string().min(37).max(1024)

export type ImportArn = z.infer<typeof ImportArnSchema>

export const ImportStatusSchema = z.enum([
  'IN_PROGRESS',
  'COMPLETED',
  'CANCELLING',
  'CANCELLED',
  'FAILED',
])

export type ImportStatus = z.infer<typeof ImportStatusSchema>

export const S3BucketSourceSchema = z
  .object({
    S3BucketOwner: z
      .intersection(
        S3BucketOwnerSchema,
        z
          .any()
          .meta({
            description:
              ' The account number of the S3 bucket that is being imported from. If the bucket is owned by the requester this is optional. ',
          }),
      )
      .exactOptional(),
    S3Bucket: z.intersection(
      S3BucketSchema,
      z.any().meta({ description: ' The S3 bucket that is being imported from. ' }),
    ),
    S3KeyPrefix: z
      .intersection(
        S3PrefixSchema,
        z
          .any()
          .meta({
            description: ' The key prefix shared by all S3 Objects that are being imported. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: ' The S3 bucket that is being imported from. ' })

export type S3BucketSource = z.infer<typeof S3BucketSourceSchema>

export const ErrorCountSchema = z.int().min(0)

export type ErrorCount = z.infer<typeof ErrorCountSchema>

export const CloudWatchLogGroupArnSchema = z.string().min(1).max(1024)

export type CloudWatchLogGroupArn = z.infer<typeof CloudWatchLogGroupArnSchema>

export const InputFormatSchema = z.enum(['DYNAMODB_JSON', 'ION', 'CSV'])

export type InputFormat = z.infer<typeof InputFormatSchema>

export const CsvDelimiterSchema = z
  .string()
  .regex(/[,;:|\t ]/)
  .length(1)

export type CsvDelimiter = z.infer<typeof CsvDelimiterSchema>

export const CsvHeaderSchema = z
  .string()
  .regex(/[\x20-\x21\x23-\x2B\x2D-\x7E]*/)
  .min(1)
  .max(65536)

export type CsvHeader = z.infer<typeof CsvHeaderSchema>

export const CsvHeaderListSchema = z.array(CsvHeaderSchema).min(1).max(255)

export type CsvHeaderList = z.infer<typeof CsvHeaderListSchema>

export const CsvOptionsSchema = z
  .object({
    Delimiter: z
      .intersection(
        CsvDelimiterSchema,
        z
          .any()
          .meta({
            description:
              ' The delimiter used for separating items in the CSV file being imported. ',
          }),
      )
      .exactOptional(),
    HeaderList: z
      .intersection(
        CsvHeaderListSchema,
        z
          .any()
          .meta({
            description:
              ' List of the headers used to specify a common header for all source CSV files being imported. If this field is specified then the first line of each CSV file is treated as data instead of the header. If this field is not specified the the first line of each CSV file is treated as the header. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: ' Processing options for the CSV file being imported. ' })

export type CsvOptions = z.infer<typeof CsvOptionsSchema>

export const InputFormatOptionsSchema = z
  .object({
    Csv: z
      .intersection(
        CsvOptionsSchema,
        z
          .any()
          .meta({
            description:
              ' The options for imported source files in CSV format. The values are Delimiter and HeaderList. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' The format options for the data that was imported into the target table. There is one value, CsvOption.',
  })

export type InputFormatOptions = z.infer<typeof InputFormatOptionsSchema>

export const InputCompressionTypeSchema = z.enum(['GZIP', 'ZSTD', 'NONE'])

export type InputCompressionType = z.infer<typeof InputCompressionTypeSchema>

export const TableCreationParametersSchema = z
  .object({
    TableName: z.intersection(
      TableNameSchema,
      z
        .any()
        .meta({ description: ' The name of the table created as part of the import operation. ' }),
    ),
    AttributeDefinitions: z.intersection(
      AttributeDefinitionsSchema,
      z
        .any()
        .meta({
          description: ' The attributes of the table created as part of the import operation. ',
        }),
    ),
    KeySchema: z.intersection(
      KeySchemaSchema,
      z
        .any()
        .meta({
          description:
            ' The primary key and option sort key of the table created as part of the import operation. ',
        }),
    ),
    BillingMode: z
      .intersection(
        BillingModeSchema,
        z
          .any()
          .meta({
            description:
              ' The billing mode for provisioning the table created as part of the import operation. ',
          }),
      )
      .exactOptional(),
    ProvisionedThroughput: ProvisionedThroughputSchema.exactOptional(),
    SSESpecification: SSESpecificationSchema.exactOptional(),
    GlobalSecondaryIndexes: z
      .intersection(
        GlobalSecondaryIndexListSchema,
        z
          .any()
          .meta({
            description:
              ' The Global Secondary Indexes (GSI) of the table to be created as part of the import operation. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: ' The parameters for the table created as part of the import operation. ' })

export type TableCreationParameters = z.infer<typeof TableCreationParametersSchema>

export const ImportStartTimeSchema = z.iso.datetime({ offset: true })

export type ImportStartTime = z.infer<typeof ImportStartTimeSchema>

export const ImportEndTimeSchema = z.iso.datetime({ offset: true })

export type ImportEndTime = z.infer<typeof ImportEndTimeSchema>

export const ProcessedItemCountSchema = z.int().min(0)

export type ProcessedItemCount = z.infer<typeof ProcessedItemCountSchema>

export const ImportedItemCountSchema = z.int().min(0)

export type ImportedItemCount = z.infer<typeof ImportedItemCountSchema>

export const ImportTableDescriptionSchema = z
  .object({
    ImportArn: z
      .intersection(
        ImportArnSchema,
        z
          .any()
          .meta({
            description: ' The Amazon Resource Number (ARN) corresponding to the import request. ',
          }),
      )
      .exactOptional(),
    ImportStatus: z
      .intersection(
        ImportStatusSchema,
        z.any().meta({ description: ' The status of the import. ' }),
      )
      .exactOptional(),
    TableArn: z
      .intersection(
        TableArnSchema,
        z
          .any()
          .meta({
            description: ' The Amazon Resource Number (ARN) of the table being imported into. ',
          }),
      )
      .exactOptional(),
    TableId: z
      .intersection(
        TableIdSchema,
        z
          .any()
          .meta({
            description:
              ' The table id corresponding to the table created by import table process. ',
          }),
      )
      .exactOptional(),
    ClientToken: z
      .intersection(
        ClientTokenSchema,
        z
          .any()
          .meta({
            description:
              ' The client token that was provided for the import task. Reusing the client token on retry makes a call to <code>ImportTable</code> idempotent. ',
          }),
      )
      .exactOptional(),
    S3BucketSource: z
      .intersection(
        S3BucketSourceSchema,
        z
          .any()
          .meta({
            description:
              ' Values for the S3 bucket the source file is imported from. Includes bucket name (required), key prefix (optional) and bucket account owner ID (optional). ',
          }),
      )
      .exactOptional(),
    ErrorCount: z
      .intersection(
        ErrorCountSchema,
        z
          .any()
          .meta({
            description:
              ' The number of errors occurred on importing the source file into the target table. ',
          }),
      )
      .exactOptional(),
    CloudWatchLogGroupArn: z
      .intersection(
        CloudWatchLogGroupArnSchema,
        z
          .any()
          .meta({
            description:
              ' The Amazon Resource Number (ARN) of the Cloudwatch Log Group associated with the target table. ',
          }),
      )
      .exactOptional(),
    InputFormat: z
      .intersection(
        InputFormatSchema,
        z
          .any()
          .meta({ description: ' The format of the source data going into the target table. ' }),
      )
      .exactOptional(),
    InputFormatOptions: z
      .intersection(
        InputFormatOptionsSchema,
        z
          .any()
          .meta({
            description:
              ' The format options for the data that was imported into the target table. There is one value, CsvOption. ',
          }),
      )
      .exactOptional(),
    InputCompressionType: z
      .intersection(
        InputCompressionTypeSchema,
        z
          .any()
          .meta({
            description:
              ' The compression options for the data that has been imported into the target table. The values are NONE, GZIP, or ZSTD. ',
          }),
      )
      .exactOptional(),
    TableCreationParameters: z
      .intersection(
        TableCreationParametersSchema,
        z
          .any()
          .meta({ description: ' The parameters for the new table that is being imported into. ' }),
      )
      .exactOptional(),
    StartTime: z
      .intersection(
        ImportStartTimeSchema,
        z.any().meta({ description: ' The time when this import task started. ' }),
      )
      .exactOptional(),
    EndTime: z
      .intersection(
        ImportEndTimeSchema,
        z
          .any()
          .meta({
            description:
              ' The time at which the creation of the table associated with this import task completed. ',
          }),
      )
      .exactOptional(),
    ProcessedSizeBytes: z
      .intersection(
        LongObjectSchema,
        z
          .any()
          .meta({
            description: ' The total size of data processed from the source file, in Bytes. ',
          }),
      )
      .exactOptional(),
    ProcessedItemCount: z
      .intersection(
        ProcessedItemCountSchema,
        z
          .any()
          .meta({ description: ' The total number of items processed from the source file. ' }),
      )
      .exactOptional(),
    ImportedItemCount: z
      .intersection(
        ImportedItemCountSchema,
        z
          .any()
          .meta({ description: ' The number of items successfully imported into the new table. ' }),
      )
      .exactOptional(),
    FailureCode: z
      .intersection(
        FailureCodeSchema,
        z
          .any()
          .meta({
            description:
              ' The error code corresponding to the failure that the import job ran into during execution. ',
          }),
      )
      .exactOptional(),
    FailureMessage: z
      .intersection(
        FailureMessageSchema,
        z
          .any()
          .meta({
            description:
              ' The error message corresponding to the failure that the import job ran into during execution. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: ' Represents the properties of the table being imported into. ' })

export type ImportTableDescription = z.infer<typeof ImportTableDescriptionSchema>

export const DescribeImportOutputSchema = z.object({
  ImportTableDescription: z.intersection(
    ImportTableDescriptionSchema,
    z
      .any()
      .meta({
        description:
          ' Represents the properties of the table created for the import, and parameters of the import. The import parameters include import status, how many items were processed, and how many errors were encountered. ',
      }),
  ),
})

export type DescribeImportOutput = z.infer<typeof DescribeImportOutputSchema>

export const DescribeImportInputSchema = z.object({
  ImportArn: z.intersection(
    ImportArnSchema,
    z
      .any()
      .meta({
        description:
          " The Amazon Resource Name (ARN) associated with the table you're importing to. ",
      }),
  ),
})

export type DescribeImportInput = z.infer<typeof DescribeImportInputSchema>

export const ImportNotFoundExceptionSchema = z.any()

export type ImportNotFoundException = z.infer<typeof ImportNotFoundExceptionSchema>

export const DestinationStatusSchema = z.enum([
  'ENABLING',
  'ACTIVE',
  'DISABLING',
  'DISABLED',
  'ENABLE_FAILED',
])

export type DestinationStatus = z.infer<typeof DestinationStatusSchema>

export const KinesisDataStreamDestinationSchema = z
  .object({
    StreamArn: z
      .intersection(
        StreamArnSchema,
        z.any().meta({ description: 'The ARN for a specific Kinesis data stream.' }),
      )
      .exactOptional(),
    DestinationStatus: z
      .intersection(
        DestinationStatusSchema,
        z.any().meta({ description: 'The current status of replication.' }),
      )
      .exactOptional(),
    DestinationStatusDescription: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The human-readable string that corresponds to the replica status.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a Kinesis data stream destination.' })

export type KinesisDataStreamDestination = z.infer<typeof KinesisDataStreamDestinationSchema>

export const KinesisDataStreamDestinationsSchema = z.array(KinesisDataStreamDestinationSchema)

export type KinesisDataStreamDestinations = z.infer<typeof KinesisDataStreamDestinationsSchema>

export const DescribeKinesisStreamingDestinationOutputSchema = z.object({
  TableName: z
    .intersection(
      TableNameSchema,
      z.any().meta({ description: 'The name of the table being described.' }),
    )
    .exactOptional(),
  KinesisDataStreamDestinations: z
    .intersection(
      KinesisDataStreamDestinationsSchema,
      z
        .any()
        .meta({ description: 'The list of replica structures for the table being described.' }),
    )
    .exactOptional(),
})

export type DescribeKinesisStreamingDestinationOutput = z.infer<
  typeof DescribeKinesisStreamingDestinationOutputSchema
>

export const DescribeKinesisStreamingDestinationInputSchema = z.object({
  TableName: z.intersection(
    TableNameSchema,
    z.any().meta({ description: 'The name of the table being described.' }),
  ),
})

export type DescribeKinesisStreamingDestinationInput = z.infer<
  typeof DescribeKinesisStreamingDestinationInputSchema
>

export const DescribeLimitsOutputSchema = z
  .object({
    AccountMaxReadCapacityUnits: z
      .intersection(
        PositiveLongObjectSchema,
        z
          .any()
          .meta({
            description:
              'The maximum total read capacity units that your account allows you to provision across all of your tables in this Region.',
          }),
      )
      .exactOptional(),
    AccountMaxWriteCapacityUnits: z
      .intersection(
        PositiveLongObjectSchema,
        z
          .any()
          .meta({
            description:
              'The maximum total write capacity units that your account allows you to provision across all of your tables in this Region.',
          }),
      )
      .exactOptional(),
    TableMaxReadCapacityUnits: z
      .intersection(
        PositiveLongObjectSchema,
        z
          .any()
          .meta({
            description:
              'The maximum read capacity units that your account allows you to provision for a new table that you are creating in this Region, including the read capacity units provisioned for its global secondary indexes (GSIs).',
          }),
      )
      .exactOptional(),
    TableMaxWriteCapacityUnits: z
      .intersection(
        PositiveLongObjectSchema,
        z
          .any()
          .meta({
            description:
              'The maximum write capacity units that your account allows you to provision for a new table that you are creating in this Region, including the write capacity units provisioned for its global secondary indexes (GSIs).',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Represents the output of a <code>DescribeLimits</code> operation.',
    examples: [
      {
        AccountMaxReadCapacityUnits: 20000,
        AccountMaxWriteCapacityUnits: 20000,
        TableMaxReadCapacityUnits: 10000,
        TableMaxWriteCapacityUnits: 10000,
      },
    ],
  })

export type DescribeLimitsOutput = z.infer<typeof DescribeLimitsOutputSchema>

export const DescribeLimitsInputSchema = z
  .object({})
  .meta({
    description: 'Represents the input of a <code>DescribeLimits</code> operation. Has no content.',
  })

export type DescribeLimitsInput = z.infer<typeof DescribeLimitsInputSchema>

export const DescribeTableOutputSchema = z
  .object({
    Table: z
      .intersection(
        TableDescriptionSchema,
        z.any().meta({ description: 'The properties of the table.' }),
      )
      .exactOptional(),
  })
  .meta({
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
  })

export type DescribeTableOutput = z.infer<typeof DescribeTableOutputSchema>

export const DescribeTableInputSchema = z
  .object({
    TableName: z.intersection(
      TableNameSchema,
      z.any().meta({ description: 'The name of the table to describe.' }),
    ),
  })
  .meta({ description: 'Represents the input of a <code>DescribeTable</code> operation.' })

export type DescribeTableInput = z.infer<typeof DescribeTableInputSchema>

export const ReplicaGlobalSecondaryIndexAutoScalingDescriptionSchema = z
  .object({
    IndexName: z
      .intersection(
        IndexNameSchema,
        z.any().meta({ description: 'The name of the global secondary index.' }),
      )
      .exactOptional(),
    IndexStatus: z
      .intersection(
        IndexStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The current state of the replica global secondary index:</p> <ul> <li> <p> <code>CREATING</code> - The index is being created.</p> </li> <li> <p> <code>UPDATING</code> - The table/index configuration is being updated. The table/index remains available for data operations when <code>UPDATING</code> </p> </li> <li> <p> <code>DELETING</code> - The index is being deleted.</p> </li> <li> <p> <code>ACTIVE</code> - The index is ready for use.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    ProvisionedReadCapacityAutoScalingSettings:
      AutoScalingSettingsDescriptionSchema.exactOptional(),
    ProvisionedWriteCapacityAutoScalingSettings:
      AutoScalingSettingsDescriptionSchema.exactOptional(),
  })
  .meta({
    description: 'Represents the auto scaling configuration for a replica global secondary index.',
  })

export type ReplicaGlobalSecondaryIndexAutoScalingDescription = z.infer<
  typeof ReplicaGlobalSecondaryIndexAutoScalingDescriptionSchema
>

export const ReplicaGlobalSecondaryIndexAutoScalingDescriptionListSchema = z.array(
  ReplicaGlobalSecondaryIndexAutoScalingDescriptionSchema,
)

export type ReplicaGlobalSecondaryIndexAutoScalingDescriptionList = z.infer<
  typeof ReplicaGlobalSecondaryIndexAutoScalingDescriptionListSchema
>

export const ReplicaAutoScalingDescriptionSchema = z
  .object({
    RegionName: z
      .intersection(
        RegionNameSchema,
        z.any().meta({ description: 'The Region where the replica exists.' }),
      )
      .exactOptional(),
    GlobalSecondaryIndexes: z
      .intersection(
        ReplicaGlobalSecondaryIndexAutoScalingDescriptionListSchema,
        z
          .any()
          .meta({ description: 'Replica-specific global secondary index auto scaling settings.' }),
      )
      .exactOptional(),
    ReplicaProvisionedReadCapacityAutoScalingSettings:
      AutoScalingSettingsDescriptionSchema.exactOptional(),
    ReplicaProvisionedWriteCapacityAutoScalingSettings:
      AutoScalingSettingsDescriptionSchema.exactOptional(),
    ReplicaStatus: z
      .intersection(
        ReplicaStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The current state of the replica:</p> <ul> <li> <p> <code>CREATING</code> - The replica is being created.</p> </li> <li> <p> <code>UPDATING</code> - The replica is being updated.</p> </li> <li> <p> <code>DELETING</code> - The replica is being deleted.</p> </li> <li> <p> <code>ACTIVE</code> - The replica is ready for use.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the auto scaling settings of the replica.' })

export type ReplicaAutoScalingDescription = z.infer<typeof ReplicaAutoScalingDescriptionSchema>

export const ReplicaAutoScalingDescriptionListSchema = z.array(ReplicaAutoScalingDescriptionSchema)

export type ReplicaAutoScalingDescriptionList = z.infer<
  typeof ReplicaAutoScalingDescriptionListSchema
>

export const TableAutoScalingDescriptionSchema = z
  .object({
    TableName: z
      .intersection(TableNameSchema, z.any().meta({ description: 'The name of the table.' }))
      .exactOptional(),
    TableStatus: z
      .intersection(
        TableStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The current state of the table:</p> <ul> <li> <p> <code>CREATING</code> - The table is being created.</p> </li> <li> <p> <code>UPDATING</code> - The table is being updated.</p> </li> <li> <p> <code>DELETING</code> - The table is being deleted.</p> </li> <li> <p> <code>ACTIVE</code> - The table is ready for use.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    Replicas: z
      .intersection(
        ReplicaAutoScalingDescriptionListSchema,
        z.any().meta({ description: 'Represents replicas of the global table.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the auto scaling configuration for a global table.' })

export type TableAutoScalingDescription = z.infer<typeof TableAutoScalingDescriptionSchema>

export const DescribeTableReplicaAutoScalingOutputSchema = z.object({
  TableAutoScalingDescription: z
    .intersection(
      TableAutoScalingDescriptionSchema,
      z.any().meta({ description: 'Represents the auto scaling properties of the table.' }),
    )
    .exactOptional(),
})

export type DescribeTableReplicaAutoScalingOutput = z.infer<
  typeof DescribeTableReplicaAutoScalingOutputSchema
>

export const DescribeTableReplicaAutoScalingInputSchema = z.object({
  TableName: z.intersection(
    TableNameSchema,
    z.any().meta({ description: 'The name of the table.' }),
  ),
})

export type DescribeTableReplicaAutoScalingInput = z.infer<
  typeof DescribeTableReplicaAutoScalingInputSchema
>

export const DescribeTimeToLiveOutputSchema = z.object({
  TimeToLiveDescription: z
    .intersection(TimeToLiveDescriptionSchema, z.any().meta({ description: '<p/>' }))
    .exactOptional(),
})

export type DescribeTimeToLiveOutput = z.infer<typeof DescribeTimeToLiveOutputSchema>

export const DescribeTimeToLiveInputSchema = z.object({
  TableName: z.intersection(
    TableNameSchema,
    z.any().meta({ description: 'The name of the table to be described.' }),
  ),
})

export type DescribeTimeToLiveInput = z.infer<typeof DescribeTimeToLiveInputSchema>

export const KinesisStreamingDestinationOutputSchema = z.object({
  TableName: z
    .intersection(
      TableNameSchema,
      z.any().meta({ description: 'The name of the table being modified.' }),
    )
    .exactOptional(),
  StreamArn: z
    .intersection(
      StreamArnSchema,
      z.any().meta({ description: 'The ARN for the specific Kinesis data stream.' }),
    )
    .exactOptional(),
  DestinationStatus: z
    .intersection(
      DestinationStatusSchema,
      z.any().meta({ description: 'The current status of the replication.' }),
    )
    .exactOptional(),
})

export type KinesisStreamingDestinationOutput = z.infer<
  typeof KinesisStreamingDestinationOutputSchema
>

export const KinesisStreamingDestinationInputSchema = z.object({
  TableName: z.intersection(
    TableNameSchema,
    z.any().meta({ description: 'The name of the DynamoDB table.' }),
  ),
  StreamArn: z.intersection(
    StreamArnSchema,
    z.any().meta({ description: 'The ARN for a Kinesis data stream.' }),
  ),
})

export type KinesisStreamingDestinationInput = z.infer<
  typeof KinesisStreamingDestinationInputSchema
>

export const PartiQLNextTokenSchema = z.string().min(1).max(32768)

export type PartiQLNextToken = z.infer<typeof PartiQLNextTokenSchema>

export const ExecuteStatementOutputSchema = z.object({
  Items: z
    .intersection(
      ItemListSchema,
      z
        .any()
        .meta({
          description:
            'If a read operation was used, this property will contain the result of the read operation; a map of attribute names and their values. For the write operations this value will be empty.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PartiQLNextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the response of a read request exceeds the response payload limit DynamoDB will set this value in the response. If set, you can use that this value in the subsequent request to get the remaining results.',
        }),
    )
    .exactOptional(),
  ConsumedCapacity: ConsumedCapacitySchema.exactOptional(),
  LastEvaluatedKey: z
    .intersection(
      KeySchema,
      z
        .any()
        .meta({
          description:
            'The primary key of the item where the operation stopped, inclusive of the previous result set. Use this value to start a new operation, excluding this value in the new request. If <code>LastEvaluatedKey</code> is empty, then the "last page" of results has been processed and there is no more data to be retrieved. If <code>LastEvaluatedKey</code> is not empty, it does not necessarily mean that there is more data in the result set. The only way to know when you have reached the end of the result set is when <code>LastEvaluatedKey</code> is empty. ',
        }),
    )
    .exactOptional(),
})

export type ExecuteStatementOutput = z.infer<typeof ExecuteStatementOutputSchema>

export const PositiveIntegerObjectSchema = z.int().min(1)

export type PositiveIntegerObject = z.infer<typeof PositiveIntegerObjectSchema>

export const ExecuteStatementInputSchema = z.object({
  Statement: z.intersection(
    PartiQLStatementSchema,
    z.any().meta({ description: 'The PartiQL statement representing the operation to run.' }),
  ),
  Parameters: z
    .intersection(
      PreparedStatementParametersSchema,
      z.any().meta({ description: 'The parameters for the PartiQL statement, if any.' }),
    )
    .exactOptional(),
  ConsistentRead: z
    .intersection(
      ConsistentReadSchema,
      z
        .any()
        .meta({
          description:
            'The consistency of a read operation. If set to <code>true</code>, then a strongly consistent read is used; otherwise, an eventually consistent read is used.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PartiQLNextTokenSchema,
      z
        .any()
        .meta({
          description:
            'Set this value to get remaining results, if <code>NextToken</code> was returned in the statement response.',
        }),
    )
    .exactOptional(),
  ReturnConsumedCapacity: ReturnConsumedCapacitySchema.exactOptional(),
  Limit: z
    .intersection(
      PositiveIntegerObjectSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of items to evaluate (not necessarily the number of matching items). If DynamoDB processes the number of items up to the limit while processing the results, it stops the operation and returns the matching values up to that point, along with a key in <code>LastEvaluatedKey</code> to apply in a subsequent operation so you can pick up where you left off. Also, if the processed dataset size exceeds 1 MB before DynamoDB reaches this limit, it stops the operation and returns the matching values up to the limit, and a key in <code>LastEvaluatedKey</code> to apply in a subsequent operation to continue the operation. ',
        }),
    )
    .exactOptional(),
  ReturnValuesOnConditionCheckFailure: z
    .intersection(
      ReturnValuesOnConditionCheckFailureSchema,
      z
        .any()
        .meta({
          description:
            '<p>An optional parameter that returns the item attributes for an <code>ExecuteStatement</code> operation that failed a condition check.</p> <p>There is no additional cost associated with requesting a return value aside from the small network and processing overhead of receiving a larger response. No read capacity units are consumed.</p>',
        }),
    )
    .exactOptional(),
})

export type ExecuteStatementInput = z.infer<typeof ExecuteStatementInputSchema>

export const DuplicateItemExceptionSchema = z.any()

export type DuplicateItemException = z.infer<typeof DuplicateItemExceptionSchema>

export const ItemResponseSchema = z
  .object({
    Item: z
      .intersection(
        AttributeMapSchema,
        z
          .any()
          .meta({
            description: 'Map of attribute data consisting of the data type and attribute value.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Details for the requested item.' })

export type ItemResponse = z.infer<typeof ItemResponseSchema>

export const ItemResponseListSchema = z.array(ItemResponseSchema).min(1).max(100)

export type ItemResponseList = z.infer<typeof ItemResponseListSchema>

export const ExecuteTransactionOutputSchema = z.object({
  Responses: z
    .intersection(
      ItemResponseListSchema,
      z.any().meta({ description: 'The response to a PartiQL transaction.' }),
    )
    .exactOptional(),
  ConsumedCapacity: z
    .intersection(
      ConsumedCapacityMultipleSchema,
      z
        .any()
        .meta({
          description:
            'The capacity units consumed by the entire operation. The values of the list are ordered according to the ordering of the statements.',
        }),
    )
    .exactOptional(),
})

export type ExecuteTransactionOutput = z.infer<typeof ExecuteTransactionOutputSchema>

export const ParameterizedStatementSchema = z
  .object({
    Statement: z.intersection(
      PartiQLStatementSchema,
      z.any().meta({ description: ' A PartiQL statment that uses parameters. ' }),
    ),
    Parameters: z
      .intersection(
        PreparedStatementParametersSchema,
        z.any().meta({ description: ' The parameter values. ' }),
      )
      .exactOptional(),
    ReturnValuesOnConditionCheckFailure: z
      .intersection(
        ReturnValuesOnConditionCheckFailureSchema,
        z
          .any()
          .meta({
            description:
              '<p>An optional parameter that returns the item attributes for a PartiQL <code>ParameterizedStatement</code> operation that failed a condition check.</p> <p>There is no additional cost associated with requesting a return value aside from the small network and processing overhead of receiving a larger response. No read capacity units are consumed.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: ' Represents a PartiQL statment that uses parameters. ' })

export type ParameterizedStatement = z.infer<typeof ParameterizedStatementSchema>

export const ParameterizedStatementsSchema = z.array(ParameterizedStatementSchema).min(1).max(100)

export type ParameterizedStatements = z.infer<typeof ParameterizedStatementsSchema>

export const ClientRequestTokenSchema = z.string().min(1).max(36)

export type ClientRequestToken = z.infer<typeof ClientRequestTokenSchema>

export const ExecuteTransactionInputSchema = z.object({
  TransactStatements: z.intersection(
    ParameterizedStatementsSchema,
    z
      .any()
      .meta({ description: 'The list of PartiQL statements representing the transaction to run.' }),
  ),
  ClientRequestToken: z
    .intersection(
      ClientRequestTokenSchema,
      z
        .any()
        .meta({
          description:
            'Set this value to get remaining results, if <code>NextToken</code> was returned in the statement response.',
        }),
    )
    .exactOptional(),
  ReturnConsumedCapacity: z
    .intersection(
      ReturnConsumedCapacitySchema,
      z
        .any()
        .meta({
          description:
            'Determines the level of detail about either provisioned or on-demand throughput consumption that is returned in the response. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/APIReference/API_TransactGetItems.html">TransactGetItems</a> and <a href="https://docs.aws.amazon.com/amazondynamodb/latest/APIReference/API_TransactWriteItems.html">TransactWriteItems</a>.',
        }),
    )
    .exactOptional(),
})

export type ExecuteTransactionInput = z.infer<typeof ExecuteTransactionInputSchema>

export const TransactionCanceledExceptionSchema = z.any()

export type TransactionCanceledException = z.infer<typeof TransactionCanceledExceptionSchema>

export const TransactionInProgressExceptionSchema = z.any()

export type TransactionInProgressException = z.infer<typeof TransactionInProgressExceptionSchema>

export const IdempotentParameterMismatchExceptionSchema = z.any()

export type IdempotentParameterMismatchException = z.infer<
  typeof IdempotentParameterMismatchExceptionSchema
>

export const ExportTableToPointInTimeOutputSchema = z.object({
  ExportDescription: z
    .intersection(
      ExportDescriptionSchema,
      z.any().meta({ description: 'Contains a description of the table export.' }),
    )
    .exactOptional(),
})

export type ExportTableToPointInTimeOutput = z.infer<typeof ExportTableToPointInTimeOutputSchema>

export const ExportTableToPointInTimeInputSchema = z.object({
  TableArn: z.intersection(
    TableArnSchema,
    z
      .any()
      .meta({ description: 'The Amazon Resource Name (ARN) associated with the table to export.' }),
  ),
  ExportTime: z
    .intersection(
      ExportTimeSchema,
      z
        .any()
        .meta({
          description:
            "Time in the past from which to export table data, counted in seconds from the start of the Unix epoch. The table export will be a snapshot of the table's state at this point in time.",
        }),
    )
    .exactOptional(),
  ClientToken: z
    .intersection(
      ClientTokenSchema,
      z
        .any()
        .meta({
          description:
            '<p>Providing a <code>ClientToken</code> makes the call to <code>ExportTableToPointInTimeInput</code> idempotent, meaning that multiple identical calls have the same effect as one single call.</p> <p>A client token is valid for 8 hours after the first request that uses it is completed. After 8 hours, any request with the same client token is treated as a new request. Do not resubmit the same request with the same client token for more than 8 hours, or the result might not be idempotent.</p> <p>If you submit a request with the same client token but a change in other parameters within the 8-hour idempotency window, DynamoDB returns an <code>ImportConflictException</code>.</p>',
        }),
    )
    .exactOptional(),
  S3Bucket: z.intersection(
    S3BucketSchema,
    z.any().meta({ description: 'The name of the Amazon S3 bucket to export the snapshot to.' }),
  ),
  S3BucketOwner: z
    .intersection(
      S3BucketOwnerSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the Amazon Web Services account that owns the bucket the export will be stored in.',
        }),
    )
    .exactOptional(),
  S3Prefix: z
    .intersection(
      S3PrefixSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon S3 bucket prefix to use as the file name and path of the exported snapshot.',
        }),
    )
    .exactOptional(),
  S3SseAlgorithm: z
    .intersection(
      S3SseAlgorithmSchema,
      z
        .any()
        .meta({
          description:
            '<p>Type of encryption used on the bucket where export data will be stored. Valid values for <code>S3SseAlgorithm</code> are:</p> <ul> <li> <p> <code>AES256</code> - server-side encryption with Amazon S3 managed keys</p> </li> <li> <p> <code>KMS</code> - server-side encryption with KMS managed keys</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  S3SseKmsKeyId: z
    .intersection(
      S3SseKmsKeyIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the KMS managed key used to encrypt the S3 bucket where export data will be stored (if applicable).',
        }),
    )
    .exactOptional(),
  ExportFormat: z
    .intersection(
      ExportFormatSchema,
      z
        .any()
        .meta({
          description:
            'The format for the exported data. Valid values for <code>ExportFormat</code> are <code>DYNAMODB_JSON</code> or <code>ION</code>.',
        }),
    )
    .exactOptional(),
})

export type ExportTableToPointInTimeInput = z.infer<typeof ExportTableToPointInTimeInputSchema>

export const PointInTimeRecoveryUnavailableExceptionSchema = z.any()

export type PointInTimeRecoveryUnavailableException = z.infer<
  typeof PointInTimeRecoveryUnavailableExceptionSchema
>

export const InvalidExportTimeExceptionSchema = z.any()

export type InvalidExportTimeException = z.infer<typeof InvalidExportTimeExceptionSchema>

export const ExportConflictExceptionSchema = z.any()

export type ExportConflictException = z.infer<typeof ExportConflictExceptionSchema>

export const GetItemOutputSchema = z
  .object({
    Item: z
      .intersection(
        AttributeMapSchema,
        z
          .any()
          .meta({
            description:
              'A map of attribute names to <code>AttributeValue</code> objects, as specified by <code>ProjectionExpression</code>.',
          }),
      )
      .exactOptional(),
    ConsumedCapacity: z
      .intersection(
        ConsumedCapacitySchema,
        z
          .any()
          .meta({
            description:
              'The capacity units consumed by the <code>GetItem</code> operation. The data returned includes the total provisioned throughput consumed, along with statistics for the table and any indexes involved in the operation. <code>ConsumedCapacity</code> is only returned if the <code>ReturnConsumedCapacity</code> parameter was specified. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/ProvisionedThroughput.html#ItemSizeCalculations.Reads">Provisioned Throughput</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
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
  })

export type GetItemOutput = z.infer<typeof GetItemOutputSchema>

export const GetItemInputSchema = z
  .object({
    TableName: z.intersection(
      TableNameSchema,
      z.any().meta({ description: 'The name of the table containing the requested item.' }),
    ),
    Key: z.intersection(
      KeySchema,
      z
        .any()
        .meta({
          description:
            '<p>A map of attribute names to <code>AttributeValue</code> objects, representing the primary key of the item to retrieve.</p> <p>For the primary key, you must provide all of the attributes. For example, with a simple primary key, you only need to provide a value for the partition key. For a composite primary key, you must provide values for both the partition key and the sort key.</p>',
        }),
    ),
    AttributesToGet: z
      .intersection(
        AttributeNameListSchema,
        z
          .any()
          .meta({
            description:
              'This is a legacy parameter. Use <code>ProjectionExpression</code> instead. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/LegacyConditionalParameters.AttributesToGet.html">AttributesToGet</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
          }),
      )
      .exactOptional(),
    ConsistentRead: z
      .intersection(
        ConsistentReadSchema,
        z
          .any()
          .meta({
            description:
              'Determines the read consistency model: If set to <code>true</code>, then the operation uses strongly consistent reads; otherwise, the operation uses eventually consistent reads.',
          }),
      )
      .exactOptional(),
    ReturnConsumedCapacity: ReturnConsumedCapacitySchema.exactOptional(),
    ProjectionExpression: z
      .intersection(
        ProjectionExpressionSchema,
        z
          .any()
          .meta({
            description:
              '<p>A string that identifies one or more attributes to retrieve from the table. These attributes can include scalars, sets, or elements of a JSON document. The attributes in the expression must be separated by commas.</p> <p>If no attribute names are specified, then all attributes are returned. If any of the requested attributes are not found, they do not appear in the result.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.AccessingItemAttributes.html">Specifying Item Attributes</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    ExpressionAttributeNames: z
      .intersection(
        ExpressionAttributeNameMapSchema,
        z
          .any()
          .meta({
            description:
              '<p>One or more substitution tokens for attribute names in an expression. The following are some use cases for using <code>ExpressionAttributeNames</code>:</p> <ul> <li> <p>To access an attribute whose name conflicts with a DynamoDB reserved word.</p> </li> <li> <p>To create a placeholder for repeating occurrences of an attribute name in an expression.</p> </li> <li> <p>To prevent special characters in an attribute name from being misinterpreted in an expression.</p> </li> </ul> <p>Use the <b>#</b> character in an expression to dereference an attribute name. For example, consider the following attribute name:</p> <ul> <li> <p> <code>Percentile</code> </p> </li> </ul> <p>The name of this attribute conflicts with a reserved word, so it cannot be used directly in an expression. (For the complete list of reserved words, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/ReservedWords.html">Reserved Words</a> in the <i>Amazon DynamoDB Developer Guide</i>). To work around this, you could specify the following for <code>ExpressionAttributeNames</code>:</p> <ul> <li> <p> <code>{"#P":"Percentile"}</code> </p> </li> </ul> <p>You could then use this substitution in an expression, as in this example:</p> <ul> <li> <p> <code>#P = :val</code> </p> </li> </ul> <note> <p>Tokens that begin with the <b>:</b> character are <i>expression attribute values</i>, which are placeholders for the actual value at runtime.</p> </note> <p>For more information on expression attribute names, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.AccessingItemAttributes.html">Specifying Item Attributes</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the input of a <code>GetItem</code> operation.' })

export type GetItemInput = z.infer<typeof GetItemInputSchema>

export const ImportTableOutputSchema = z.object({
  ImportTableDescription: z.intersection(
    ImportTableDescriptionSchema,
    z
      .any()
      .meta({
        description:
          ' Represents the properties of the table created for the import, and parameters of the import. The import parameters include import status, how many items were processed, and how many errors were encountered. ',
      }),
  ),
})

export type ImportTableOutput = z.infer<typeof ImportTableOutputSchema>

export const ImportTableInputSchema = z.object({
  ClientToken: z
    .intersection(
      ClientTokenSchema,
      z
        .any()
        .meta({
          description:
            '<p>Providing a <code>ClientToken</code> makes the call to <code>ImportTableInput</code> idempotent, meaning that multiple identical calls have the same effect as one single call.</p> <p>A client token is valid for 8 hours after the first request that uses it is completed. After 8 hours, any request with the same client token is treated as a new request. Do not resubmit the same request with the same client token for more than 8 hours, or the result might not be idempotent.</p> <p>If you submit a request with the same client token but a change in other parameters within the 8-hour idempotency window, DynamoDB returns an <code>IdempotentParameterMismatch</code> exception.</p>',
        }),
    )
    .exactOptional(),
  S3BucketSource: z.intersection(
    S3BucketSourceSchema,
    z.any().meta({ description: ' The S3 bucket that provides the source for the import. ' }),
  ),
  InputFormat: z.intersection(
    InputFormatSchema,
    z
      .any()
      .meta({
        description:
          ' The format of the source data. Valid values for <code>ImportFormat</code> are <code>CSV</code>, <code>DYNAMODB_JSON</code> or <code>ION</code>. ',
      }),
  ),
  InputFormatOptions: z
    .intersection(
      InputFormatOptionsSchema,
      z
        .any()
        .meta({ description: ' Additional properties that specify how the input is formatted, ' }),
    )
    .exactOptional(),
  InputCompressionType: z
    .intersection(
      InputCompressionTypeSchema,
      z
        .any()
        .meta({
          description:
            ' Type of compression to be used on the input coming from the imported table. ',
        }),
    )
    .exactOptional(),
  TableCreationParameters: z.intersection(
    TableCreationParametersSchema,
    z.any().meta({ description: 'Parameters for the table to import the data into. ' }),
  ),
})

export type ImportTableInput = z.infer<typeof ImportTableInputSchema>

export const ImportConflictExceptionSchema = z.any()

export type ImportConflictException = z.infer<typeof ImportConflictExceptionSchema>

export const BackupSummarySchema = z
  .object({
    TableName: z
      .intersection(TableNameSchema, z.any().meta({ description: 'Name of the table.' }))
      .exactOptional(),
    TableId: z
      .intersection(
        TableIdSchema,
        z.any().meta({ description: 'Unique identifier for the table.' }),
      )
      .exactOptional(),
    TableArn: z
      .intersection(TableArnSchema, z.any().meta({ description: 'ARN associated with the table.' }))
      .exactOptional(),
    BackupArn: z
      .intersection(
        BackupArnSchema,
        z.any().meta({ description: 'ARN associated with the backup.' }),
      )
      .exactOptional(),
    BackupName: z
      .intersection(
        BackupNameSchema,
        z.any().meta({ description: 'Name of the specified backup.' }),
      )
      .exactOptional(),
    BackupCreationDateTime: z
      .intersection(
        BackupCreationDateTimeSchema,
        z.any().meta({ description: 'Time at which the backup was created.' }),
      )
      .exactOptional(),
    BackupExpiryDateTime: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({
            description:
              'Time at which the automatic on-demand backup created by DynamoDB will expire. This <code>SYSTEM</code> on-demand backup expires automatically 35 days after its creation.',
          }),
      )
      .exactOptional(),
    BackupStatus: z
      .intersection(
        BackupStatusSchema,
        z
          .any()
          .meta({
            description: 'Backup can be in one of the following states: CREATING, ACTIVE, DELETED.',
          }),
      )
      .exactOptional(),
    BackupType: z
      .intersection(
        BackupTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>BackupType:</p> <ul> <li> <p> <code>USER</code> - You create and manage these using the on-demand backup feature.</p> </li> <li> <p> <code>SYSTEM</code> - If you delete a table with point-in-time recovery enabled, a <code>SYSTEM</code> backup is automatically created and is retained for 35 days (at no additional cost). System backups allow you to restore the deleted table to the state it was in just before the point of deletion. </p> </li> <li> <p> <code>AWS_BACKUP</code> - On-demand backup created by you from Backup service.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    BackupSizeBytes: z
      .intersection(
        BackupSizeBytesSchema,
        z.any().meta({ description: 'Size of the backup in bytes.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains details for the backup.' })

export type BackupSummary = z.infer<typeof BackupSummarySchema>

export const BackupSummariesSchema = z.array(BackupSummarySchema)

export type BackupSummaries = z.infer<typeof BackupSummariesSchema>

export const ListBackupsOutputSchema = z.object({
  BackupSummaries: z
    .intersection(
      BackupSummariesSchema,
      z.any().meta({ description: 'List of <code>BackupSummary</code> objects.' }),
    )
    .exactOptional(),
  LastEvaluatedBackupArn: z
    .intersection(
      BackupArnSchema,
      z
        .any()
        .meta({
          description:
            '<p> The ARN of the backup last evaluated when the current page of results was returned, inclusive of the current page of results. This value may be specified as the <code>ExclusiveStartBackupArn</code> of a new <code>ListBackups</code> operation in order to fetch the next page of results. </p> <p> If <code>LastEvaluatedBackupArn</code> is empty, then the last page of results has been processed and there are no more results to be retrieved. </p> <p> If <code>LastEvaluatedBackupArn</code> is not empty, this may or may not indicate that there is more data to be returned. All results are guaranteed to have been returned if and only if no value for <code>LastEvaluatedBackupArn</code> is returned. </p>',
        }),
    )
    .exactOptional(),
})

export type ListBackupsOutput = z.infer<typeof ListBackupsOutputSchema>

export const BackupsInputLimitSchema = z.int().min(1).max(100)

export type BackupsInputLimit = z.infer<typeof BackupsInputLimitSchema>

export const TimeRangeLowerBoundSchema = z.iso.datetime({ offset: true })

export type TimeRangeLowerBound = z.infer<typeof TimeRangeLowerBoundSchema>

export const TimeRangeUpperBoundSchema = z.iso.datetime({ offset: true })

export type TimeRangeUpperBound = z.infer<typeof TimeRangeUpperBoundSchema>

export const BackupTypeFilterSchema = z.enum(['USER', 'SYSTEM', 'AWS_BACKUP', 'ALL'])

export type BackupTypeFilter = z.infer<typeof BackupTypeFilterSchema>

export const ListBackupsInputSchema = z.object({
  TableName: z
    .intersection(
      TableNameSchema,
      z
        .any()
        .meta({
          description:
            'The backups from the table specified by <code>TableName</code> are listed. ',
        }),
    )
    .exactOptional(),
  Limit: z
    .intersection(
      BackupsInputLimitSchema,
      z.any().meta({ description: 'Maximum number of backups to return at once.' }),
    )
    .exactOptional(),
  TimeRangeLowerBound: z
    .intersection(
      TimeRangeLowerBoundSchema,
      z
        .any()
        .meta({
          description:
            'Only backups created after this time are listed. <code>TimeRangeLowerBound</code> is inclusive.',
        }),
    )
    .exactOptional(),
  TimeRangeUpperBound: z
    .intersection(
      TimeRangeUpperBoundSchema,
      z
        .any()
        .meta({
          description:
            'Only backups created before this time are listed. <code>TimeRangeUpperBound</code> is exclusive. ',
        }),
    )
    .exactOptional(),
  ExclusiveStartBackupArn: z
    .intersection(
      BackupArnSchema,
      z
        .any()
        .meta({
          description:
            ' <code>LastEvaluatedBackupArn</code> is the Amazon Resource Name (ARN) of the backup last evaluated when the current page of results was returned, inclusive of the current page of results. This value may be specified as the <code>ExclusiveStartBackupArn</code> of a new <code>ListBackups</code> operation in order to fetch the next page of results. ',
        }),
    )
    .exactOptional(),
  BackupType: z
    .intersection(
      BackupTypeFilterSchema,
      z
        .any()
        .meta({
          description:
            '<p>The backups from the table specified by <code>BackupType</code> are listed.</p> <p>Where <code>BackupType</code> can be:</p> <ul> <li> <p> <code>USER</code> - On-demand backup created by you. (The default setting if no other backup types are specified.)</p> </li> <li> <p> <code>SYSTEM</code> - On-demand backup automatically created by DynamoDB.</p> </li> <li> <p> <code>ALL</code> - All types of on-demand backups (USER and SYSTEM).</p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type ListBackupsInput = z.infer<typeof ListBackupsInputSchema>

export const ContributorInsightsSummarySchema = z
  .object({
    TableName: z
      .intersection(
        TableNameSchema,
        z.any().meta({ description: 'Name of the table associated with the summary.' }),
      )
      .exactOptional(),
    IndexName: z
      .intersection(
        IndexNameSchema,
        z.any().meta({ description: 'Name of the index associated with the summary, if any.' }),
      )
      .exactOptional(),
    ContributorInsightsStatus: z
      .intersection(
        ContributorInsightsStatusSchema,
        z
          .any()
          .meta({
            description:
              'Describes the current status for contributor insights for the given table and index, if applicable.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents a Contributor Insights summary entry.' })

export type ContributorInsightsSummary = z.infer<typeof ContributorInsightsSummarySchema>

export const ContributorInsightsSummariesSchema = z.array(ContributorInsightsSummarySchema)

export type ContributorInsightsSummaries = z.infer<typeof ContributorInsightsSummariesSchema>

export const NextTokenStringSchema = z.string()

export type NextTokenString = z.infer<typeof NextTokenStringSchema>

export const ListContributorInsightsOutputSchema = z.object({
  ContributorInsightsSummaries: z
    .intersection(
      ContributorInsightsSummariesSchema,
      z.any().meta({ description: 'A list of ContributorInsightsSummary.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenStringSchema,
      z.any().meta({ description: 'A token to go to the next page if there is one.' }),
    )
    .exactOptional(),
})

export type ListContributorInsightsOutput = z.infer<typeof ListContributorInsightsOutputSchema>

export const ListContributorInsightsLimitSchema = z.int().max(100)

export type ListContributorInsightsLimit = z.infer<typeof ListContributorInsightsLimitSchema>

export const ListContributorInsightsInputSchema = z.object({
  TableName: z
    .intersection(TableNameSchema, z.any().meta({ description: 'The name of the table.' }))
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenStringSchema,
      z.any().meta({ description: 'A token to for the desired page, if there is one.' }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      ListContributorInsightsLimitSchema,
      z.any().meta({ description: 'Maximum number of results to return per page.' }),
    )
    .exactOptional(),
})

export type ListContributorInsightsInput = z.infer<typeof ListContributorInsightsInputSchema>

export const ExportSummarySchema = z
  .object({
    ExportArn: z
      .intersection(
        ExportArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the export.' }),
      )
      .exactOptional(),
    ExportStatus: z
      .intersection(
        ExportStatusSchema,
        z
          .any()
          .meta({
            description:
              'Export can be in one of the following states: IN_PROGRESS, COMPLETED, or FAILED.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Summary information about an export task.' })

export type ExportSummary = z.infer<typeof ExportSummarySchema>

export const ExportSummariesSchema = z.array(ExportSummarySchema)

export type ExportSummaries = z.infer<typeof ExportSummariesSchema>

export const ExportNextTokenSchema = z.string()

export type ExportNextToken = z.infer<typeof ExportNextTokenSchema>

export const ListExportsOutputSchema = z.object({
  ExportSummaries: z
    .intersection(
      ExportSummariesSchema,
      z.any().meta({ description: 'A list of <code>ExportSummary</code> objects.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      ExportNextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If this value is returned, there are additional results to be displayed. To retrieve them, call <code>ListExports</code> again, with <code>NextToken</code> set to this value.',
        }),
    )
    .exactOptional(),
})

export type ListExportsOutput = z.infer<typeof ListExportsOutputSchema>

export const ListExportsMaxLimitSchema = z.int().min(1).max(25)

export type ListExportsMaxLimit = z.infer<typeof ListExportsMaxLimitSchema>

export const ListExportsInputSchema = z.object({
  TableArn: z
    .intersection(
      TableArnSchema,
      z
        .any()
        .meta({
          description: 'The Amazon Resource Name (ARN) associated with the exported table.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      ListExportsMaxLimitSchema,
      z.any().meta({ description: 'Maximum number of results to return per page.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      ExportNextTokenSchema,
      z
        .any()
        .meta({
          description:
            'An optional string that, if supplied, must be copied from the output of a previous call to <code>ListExports</code>. When provided in this manner, the API fetches the next page of results.',
        }),
    )
    .exactOptional(),
})

export type ListExportsInput = z.infer<typeof ListExportsInputSchema>

export const GlobalTableSchema = z
  .object({
    GlobalTableName: z
      .intersection(TableNameSchema, z.any().meta({ description: 'The global table name.' }))
      .exactOptional(),
    ReplicationGroup: z
      .intersection(
        ReplicaListSchema,
        z.any().meta({ description: 'The Regions where the global table has replicas.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the properties of a global table.' })

export type GlobalTable = z.infer<typeof GlobalTableSchema>

export const GlobalTableListSchema = z.array(GlobalTableSchema)

export type GlobalTableList = z.infer<typeof GlobalTableListSchema>

export const ListGlobalTablesOutputSchema = z.object({
  GlobalTables: z
    .intersection(
      GlobalTableListSchema,
      z.any().meta({ description: 'List of global table names.' }),
    )
    .exactOptional(),
  LastEvaluatedGlobalTableName: z
    .intersection(
      TableNameSchema,
      z.any().meta({ description: 'Last evaluated global table name.' }),
    )
    .exactOptional(),
})

export type ListGlobalTablesOutput = z.infer<typeof ListGlobalTablesOutputSchema>

export const ListGlobalTablesInputSchema = z.object({
  ExclusiveStartGlobalTableName: z
    .intersection(
      TableNameSchema,
      z
        .any()
        .meta({ description: 'The first global table name that this operation will evaluate.' }),
    )
    .exactOptional(),
  Limit: z
    .intersection(
      PositiveIntegerObjectSchema,
      z
        .any()
        .meta({
          description:
            '<p>The maximum number of table names to return, if the parameter is not specified DynamoDB defaults to 100.</p> <p>If the number of global tables DynamoDB finds reaches this limit, it stops the operation and returns the table names collected up to that point, with a table name in the <code>LastEvaluatedGlobalTableName</code> to apply in a subsequent operation to the <code>ExclusiveStartGlobalTableName</code> parameter.</p>',
        }),
    )
    .exactOptional(),
  RegionName: z
    .intersection(
      RegionNameSchema,
      z.any().meta({ description: 'Lists the global tables in a specific Region.' }),
    )
    .exactOptional(),
})

export type ListGlobalTablesInput = z.infer<typeof ListGlobalTablesInputSchema>

export const ImportSummarySchema = z
  .object({
    ImportArn: z
      .intersection(
        ImportArnSchema,
        z
          .any()
          .meta({
            description: ' The Amazon Resource Number (ARN) corresponding to the import request. ',
          }),
      )
      .exactOptional(),
    ImportStatus: z
      .intersection(
        ImportStatusSchema,
        z.any().meta({ description: ' The status of the import operation. ' }),
      )
      .exactOptional(),
    TableArn: z
      .intersection(
        TableArnSchema,
        z
          .any()
          .meta({
            description: ' The Amazon Resource Number (ARN) of the table being imported into. ',
          }),
      )
      .exactOptional(),
    S3BucketSource: z
      .intersection(
        S3BucketSourceSchema,
        z
          .any()
          .meta({
            description:
              ' The path and S3 bucket of the source file that is being imported. This includes the S3Bucket (required), S3KeyPrefix (optional) and S3BucketOwner (optional if the bucket is owned by the requester). ',
          }),
      )
      .exactOptional(),
    CloudWatchLogGroupArn: z
      .intersection(
        CloudWatchLogGroupArnSchema,
        z
          .any()
          .meta({
            description:
              ' The Amazon Resource Number (ARN) of the Cloudwatch Log Group associated with this import task. ',
          }),
      )
      .exactOptional(),
    InputFormat: z
      .intersection(
        InputFormatSchema,
        z
          .any()
          .meta({
            description:
              ' The format of the source data. Valid values are <code>CSV</code>, <code>DYNAMODB_JSON</code> or <code>ION</code>.',
          }),
      )
      .exactOptional(),
    StartTime: z
      .intersection(
        ImportStartTimeSchema,
        z.any().meta({ description: ' The time at which this import task began. ' }),
      )
      .exactOptional(),
    EndTime: z
      .intersection(
        ImportEndTimeSchema,
        z
          .any()
          .meta({
            description:
              ' The time at which this import task ended. (Does this include the successful complete creation of the table it was imported to?) ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: ' Summary information about the source file for the import. ' })

export type ImportSummary = z.infer<typeof ImportSummarySchema>

export const ImportSummaryListSchema = z.array(ImportSummarySchema)

export type ImportSummaryList = z.infer<typeof ImportSummaryListSchema>

export const ImportNextTokenSchema = z
  .string()
  .regex(/([0-9a-f]{16})+/)
  .min(112)
  .max(1024)

export type ImportNextToken = z.infer<typeof ImportNextTokenSchema>

export const ListImportsOutputSchema = z.object({
  ImportSummaryList: z
    .intersection(
      ImportSummaryListSchema,
      z.any().meta({ description: ' A list of <code>ImportSummary</code> objects. ' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      ImportNextTokenSchema,
      z
        .any()
        .meta({
          description:
            ' If this value is returned, there are additional results to be displayed. To retrieve them, call <code>ListImports</code> again, with <code>NextToken</code> set to this value. ',
        }),
    )
    .exactOptional(),
})

export type ListImportsOutput = z.infer<typeof ListImportsOutputSchema>

export const ListImportsMaxLimitSchema = z.int().min(1).max(25)

export type ListImportsMaxLimit = z.infer<typeof ListImportsMaxLimitSchema>

export const ListImportsInputSchema = z.object({
  TableArn: z
    .intersection(
      TableArnSchema,
      z
        .any()
        .meta({
          description:
            ' The Amazon Resource Name (ARN) associated with the table that was imported to. ',
        }),
    )
    .exactOptional(),
  PageSize: z
    .intersection(
      ListImportsMaxLimitSchema,
      z
        .any()
        .meta({
          description:
            ' The number of <code>ImportSummary </code>objects returned in a single page. ',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      ImportNextTokenSchema,
      z
        .any()
        .meta({
          description:
            ' An optional string that, if supplied, must be copied from the output of a previous call to <code>ListImports</code>. When provided in this manner, the API fetches the next page of results. ',
        }),
    )
    .exactOptional(),
})

export type ListImportsInput = z.infer<typeof ListImportsInputSchema>

export const TableNameListSchema = z.array(TableNameSchema)

export type TableNameList = z.infer<typeof TableNameListSchema>

export const ListTablesOutputSchema = z
  .object({
    TableNames: z
      .intersection(
        TableNameListSchema,
        z
          .any()
          .meta({
            description:
              '<p>The names of the tables associated with the current account at the current endpoint. The maximum size of this array is 100.</p> <p>If <code>LastEvaluatedTableName</code> also appears in the output, you can use this value as the <code>ExclusiveStartTableName</code> parameter in a subsequent <code>ListTables</code> request and obtain the next page of results.</p>',
          }),
      )
      .exactOptional(),
    LastEvaluatedTableName: z
      .intersection(
        TableNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>The name of the last table in the current page of results. Use this value as the <code>ExclusiveStartTableName</code> in a new request to obtain the next page of results, until all the table names are returned.</p> <p>If you do not receive a <code>LastEvaluatedTableName</code> value in the response, this means that there are no more table names to be retrieved.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Represents the output of a <code>ListTables</code> operation.',
    examples: [{ TableNames: ['Forum', 'ProductCatalog', 'Reply', 'Thread'] }],
  })

export type ListTablesOutput = z.infer<typeof ListTablesOutputSchema>

export const ListTablesInputLimitSchema = z.int().min(1).max(100)

export type ListTablesInputLimit = z.infer<typeof ListTablesInputLimitSchema>

export const ListTablesInputSchema = z
  .object({
    ExclusiveStartTableName: z
      .intersection(
        TableNameSchema,
        z
          .any()
          .meta({
            description:
              'The first table name that this operation will evaluate. Use the value that was returned for <code>LastEvaluatedTableName</code> in a previous operation, so that you can obtain the next page of results.',
          }),
      )
      .exactOptional(),
    Limit: z
      .intersection(
        ListTablesInputLimitSchema,
        z
          .any()
          .meta({
            description:
              'A maximum number of table names to return. If this parameter is not specified, the limit is 100.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the input of a <code>ListTables</code> operation.' })

export type ListTablesInput = z.infer<typeof ListTablesInputSchema>

export const ListTagsOfResourceOutputSchema = z.object({
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({ description: 'The tags currently associated with the Amazon DynamoDB resource.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenStringSchema,
      z
        .any()
        .meta({
          description:
            'If this value is returned, there are additional results to be displayed. To retrieve them, call ListTagsOfResource again, with NextToken set to this value.',
        }),
    )
    .exactOptional(),
})

export type ListTagsOfResourceOutput = z.infer<typeof ListTagsOfResourceOutputSchema>

export const ResourceArnStringSchema = z.string().min(1).max(1283)

export type ResourceArnString = z.infer<typeof ResourceArnStringSchema>

export const ListTagsOfResourceInputSchema = z.object({
  ResourceArn: z.intersection(
    ResourceArnStringSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon DynamoDB resource with tags to be listed. This value is an Amazon Resource Name (ARN).',
      }),
  ),
  NextToken: z
    .intersection(
      NextTokenStringSchema,
      z
        .any()
        .meta({
          description:
            'An optional string that, if supplied, must be copied from the output of a previous call to ListTagOfResource. When provided in this manner, this API fetches the next page of results.',
        }),
    )
    .exactOptional(),
})

export type ListTagsOfResourceInput = z.infer<typeof ListTagsOfResourceInputSchema>

export const PutItemOutputSchema = z
  .object({
    Attributes: z
      .intersection(
        AttributeMapSchema,
        z
          .any()
          .meta({
            description:
              'The attribute values as they appeared before the <code>PutItem</code> operation, but only if <code>ReturnValues</code> is specified as <code>ALL_OLD</code> in the request. Each element consists of an attribute name and an attribute value.',
          }),
      )
      .exactOptional(),
    ConsumedCapacity: z
      .intersection(
        ConsumedCapacitySchema,
        z
          .any()
          .meta({
            description:
              'The capacity units consumed by the <code>PutItem</code> operation. The data returned includes the total provisioned throughput consumed, along with statistics for the table and any indexes involved in the operation. <code>ConsumedCapacity</code> is only returned if the <code>ReturnConsumedCapacity</code> parameter was specified. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/ProvisionedThroughputIntro.html">Provisioned Throughput</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
          }),
      )
      .exactOptional(),
    ItemCollectionMetrics: z
      .intersection(
        ItemCollectionMetricsSchema,
        z
          .any()
          .meta({
            description:
              '<p>Information about item collections, if any, that were affected by the <code>PutItem</code> operation. <code>ItemCollectionMetrics</code> is only returned if the <code>ReturnItemCollectionMetrics</code> parameter was specified. If the table does not have any local secondary indexes, this information is not returned in the response.</p> <p>Each <code>ItemCollectionMetrics</code> element consists of:</p> <ul> <li> <p> <code>ItemCollectionKey</code> - The partition key value of the item collection. This is the same as the partition key value of the item itself.</p> </li> <li> <p> <code>SizeEstimateRangeGB</code> - An estimate of item collection size, in gigabytes. This value is a two-element array containing a lower bound and an upper bound for the estimate. The estimate includes the size of all the items in the table, plus the size of all attributes projected into all of the local secondary indexes on that table. Use this estimate to measure whether a local secondary index is approaching its size limit.</p> <p>The estimate is subject to change over time; therefore, do not rely on the precision or accuracy of the estimate.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Represents the output of a <code>PutItem</code> operation.',
    examples: [{ ConsumedCapacity: { CapacityUnits: 1, TableName: 'Music' } }],
  })

export type PutItemOutput = z.infer<typeof PutItemOutputSchema>

export const PutItemInputSchema = z
  .object({
    TableName: z.intersection(
      TableNameSchema,
      z.any().meta({ description: 'The name of the table to contain the item.' }),
    ),
    Item: z.intersection(
      PutItemInputAttributeMapSchema,
      z
        .any()
        .meta({
          description:
            '<p>A map of attribute name/value pairs, one for each attribute. Only the primary key attributes are required; you can optionally provide other attribute name-value pairs for the item.</p> <p>You must provide all of the attributes for the primary key. For example, with a simple primary key, you only need to provide a value for the partition key. For a composite primary key, you must provide both values for both the partition key and the sort key.</p> <p>If you specify any attributes that are part of an index key, then the data types for those attributes must match those of the schema in the table\'s attribute definition.</p> <p>Empty String and Binary attribute values are allowed. Attribute values of type String and Binary must have a length greater than zero if the attribute is used as a key attribute for a table or index.</p> <p>For more information about primary keys, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.CoreComponents.html#HowItWorks.CoreComponents.PrimaryKey">Primary Key</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p> <p>Each element in the <code>Item</code> map is an <code>AttributeValue</code> object.</p>',
        }),
    ),
    Expected: z
      .intersection(
        ExpectedAttributeMapSchema,
        z
          .any()
          .meta({
            description:
              'This is a legacy parameter. Use <code>ConditionExpression</code> instead. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/LegacyConditionalParameters.Expected.html">Expected</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
          }),
      )
      .exactOptional(),
    ReturnValues: z
      .intersection(
        ReturnValueSchema,
        z
          .any()
          .meta({
            description:
              '<p>Use <code>ReturnValues</code> if you want to get the item attributes as they appeared before they were updated with the <code>PutItem</code> request. For <code>PutItem</code>, the valid values are:</p> <ul> <li> <p> <code>NONE</code> - If <code>ReturnValues</code> is not specified, or if its value is <code>NONE</code>, then nothing is returned. (This setting is the default for <code>ReturnValues</code>.)</p> </li> <li> <p> <code>ALL_OLD</code> - If <code>PutItem</code> overwrote an attribute name-value pair, then the content of the old item is returned.</p> </li> </ul> <p>The values returned are strongly consistent.</p> <p>There is no additional cost associated with requesting a return value aside from the small network and processing overhead of receiving a larger response. No read capacity units are consumed.</p> <note> <p>The <code>ReturnValues</code> parameter is used by several DynamoDB operations; however, <code>PutItem</code> does not recognize any values other than <code>NONE</code> or <code>ALL_OLD</code>.</p> </note>',
          }),
      )
      .exactOptional(),
    ReturnConsumedCapacity: ReturnConsumedCapacitySchema.exactOptional(),
    ReturnItemCollectionMetrics: z
      .intersection(
        ReturnItemCollectionMetricsSchema,
        z
          .any()
          .meta({
            description:
              'Determines whether item collection metrics are returned. If set to <code>SIZE</code>, the response includes statistics about item collections, if any, that were modified during the operation are returned in the response. If set to <code>NONE</code> (the default), no statistics are returned.',
          }),
      )
      .exactOptional(),
    ConditionalOperator: z
      .intersection(
        ConditionalOperatorSchema,
        z
          .any()
          .meta({
            description:
              'This is a legacy parameter. Use <code>ConditionExpression</code> instead. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/LegacyConditionalParameters.ConditionalOperator.html">ConditionalOperator</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
          }),
      )
      .exactOptional(),
    ConditionExpression: z
      .intersection(
        ConditionExpressionSchema,
        z
          .any()
          .meta({
            description:
              '<p>A condition that must be satisfied in order for a conditional <code>PutItem</code> operation to succeed.</p> <p>An expression can contain any of the following:</p> <ul> <li> <p>Functions: <code>attribute_exists | attribute_not_exists | attribute_type | contains | begins_with | size</code> </p> <p>These function names are case-sensitive.</p> </li> <li> <p>Comparison operators: <code>= | &lt;&gt; | &lt; | &gt; | &lt;= | &gt;= | BETWEEN | IN </code> </p> </li> <li> <p> Logical operators: <code>AND | OR | NOT</code> </p> </li> </ul> <p>For more information on condition expressions, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.SpecifyingConditions.html">Condition Expressions</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    ExpressionAttributeNames: z
      .intersection(
        ExpressionAttributeNameMapSchema,
        z
          .any()
          .meta({
            description:
              '<p>One or more substitution tokens for attribute names in an expression. The following are some use cases for using <code>ExpressionAttributeNames</code>:</p> <ul> <li> <p>To access an attribute whose name conflicts with a DynamoDB reserved word.</p> </li> <li> <p>To create a placeholder for repeating occurrences of an attribute name in an expression.</p> </li> <li> <p>To prevent special characters in an attribute name from being misinterpreted in an expression.</p> </li> </ul> <p>Use the <b>#</b> character in an expression to dereference an attribute name. For example, consider the following attribute name:</p> <ul> <li> <p> <code>Percentile</code> </p> </li> </ul> <p>The name of this attribute conflicts with a reserved word, so it cannot be used directly in an expression. (For the complete list of reserved words, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/ReservedWords.html">Reserved Words</a> in the <i>Amazon DynamoDB Developer Guide</i>). To work around this, you could specify the following for <code>ExpressionAttributeNames</code>:</p> <ul> <li> <p> <code>{"#P":"Percentile"}</code> </p> </li> </ul> <p>You could then use this substitution in an expression, as in this example:</p> <ul> <li> <p> <code>#P = :val</code> </p> </li> </ul> <note> <p>Tokens that begin with the <b>:</b> character are <i>expression attribute values</i>, which are placeholders for the actual value at runtime.</p> </note> <p>For more information on expression attribute names, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.AccessingItemAttributes.html">Specifying Item Attributes</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    ExpressionAttributeValues: z
      .intersection(
        ExpressionAttributeValueMapSchema,
        z
          .any()
          .meta({
            description:
              '<p>One or more values that can be substituted in an expression.</p> <p>Use the <b>:</b> (colon) character in an expression to dereference an attribute value. For example, suppose that you wanted to check whether the value of the <i>ProductStatus</i> attribute was one of the following: </p> <p> <code>Available | Backordered | Discontinued</code> </p> <p>You would first need to specify <code>ExpressionAttributeValues</code> as follows:</p> <p> <code>{ ":avail":{"S":"Available"}, ":back":{"S":"Backordered"}, ":disc":{"S":"Discontinued"} }</code> </p> <p>You could then use these values in an expression, such as this:</p> <p> <code>ProductStatus IN (:avail, :back, :disc)</code> </p> <p>For more information on expression attribute values, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.SpecifyingConditions.html">Condition Expressions</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    ReturnValuesOnConditionCheckFailure: z
      .intersection(
        ReturnValuesOnConditionCheckFailureSchema,
        z
          .any()
          .meta({
            description:
              '<p>An optional parameter that returns the item attributes for a <code>PutItem</code> operation that failed a condition check.</p> <p>There is no additional cost associated with requesting a return value aside from the small network and processing overhead of receiving a larger response. No read capacity units are consumed.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the input of a <code>PutItem</code> operation.' })

export type PutItemInput = z.infer<typeof PutItemInputSchema>

export const IntegerSchema = z.int()

export type Integer = z.infer<typeof IntegerSchema>

export const QueryOutputSchema = z
  .object({
    Items: z
      .intersection(
        ItemListSchema,
        z
          .any()
          .meta({
            description:
              'An array of item attributes that match the query criteria. Each element in this array consists of an attribute name and the value for that attribute.',
          }),
      )
      .exactOptional(),
    Count: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              '<p>The number of items in the response.</p> <p>If you used a <code>QueryFilter</code> in the request, then <code>Count</code> is the number of items returned after the filter was applied, and <code>ScannedCount</code> is the number of matching items before the filter was applied.</p> <p>If you did not use a filter in the request, then <code>Count</code> and <code>ScannedCount</code> are the same.</p>',
          }),
      )
      .exactOptional(),
    ScannedCount: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              '<p>The number of items evaluated, before any <code>QueryFilter</code> is applied. A high <code>ScannedCount</code> value with few, or no, <code>Count</code> results indicates an inefficient <code>Query</code> operation. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/QueryAndScan.html#Count">Count and ScannedCount</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p> <p>If you did not use a filter in the request, then <code>ScannedCount</code> is the same as <code>Count</code>.</p>',
          }),
      )
      .exactOptional(),
    LastEvaluatedKey: z
      .intersection(
        KeySchema,
        z
          .any()
          .meta({
            description:
              '<p>The primary key of the item where the operation stopped, inclusive of the previous result set. Use this value to start a new operation, excluding this value in the new request.</p> <p>If <code>LastEvaluatedKey</code> is empty, then the "last page" of results has been processed and there is no more data to be retrieved.</p> <p>If <code>LastEvaluatedKey</code> is not empty, it does not necessarily mean that there is more data in the result set. The only way to know when you have reached the end of the result set is when <code>LastEvaluatedKey</code> is empty.</p>',
          }),
      )
      .exactOptional(),
    ConsumedCapacity: z
      .intersection(
        ConsumedCapacitySchema,
        z
          .any()
          .meta({
            description:
              'The capacity units consumed by the <code>Query</code> operation. The data returned includes the total provisioned throughput consumed, along with statistics for the table and any indexes involved in the operation. <code>ConsumedCapacity</code> is only returned if the <code>ReturnConsumedCapacity</code> parameter was specified. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/ProvisionedThroughputIntro.html">Provisioned Throughput</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Represents the output of a <code>Query</code> operation.',
    examples: [
      {
        ConsumedCapacity: {},
        Count: 2,
        Items: [{ SongTitle: { S: 'Call Me Today' } }],
        ScannedCount: 2,
      },
    ],
  })

export type QueryOutput = z.infer<typeof QueryOutputSchema>

export const SelectSchema = z.enum([
  'ALL_ATTRIBUTES',
  'ALL_PROJECTED_ATTRIBUTES',
  'SPECIFIC_ATTRIBUTES',
  'COUNT',
])

export type Select = z.infer<typeof SelectSchema>

export const ConditionSchema = z
  .object({
    AttributeValueList: z
      .intersection(
        AttributeValueListSchema,
        z
          .any()
          .meta({
            description:
              '<p>One or more values to evaluate against the supplied attribute. The number of values in the list depends on the <code>ComparisonOperator</code> being used.</p> <p>For type Number, value comparisons are numeric.</p> <p>String value comparisons for greater than, equals, or less than are based on ASCII character code values. For example, <code>a</code> is greater than <code>A</code>, and <code>a</code> is greater than <code>B</code>. For a list of code values, see <a href="http://en.wikipedia.org/wiki/ASCII#ASCII_printable_characters">http://en.wikipedia.org/wiki/ASCII#ASCII_printable_characters</a>.</p> <p>For Binary, DynamoDB treats each byte of the binary data as unsigned when it compares binary values.</p>',
          }),
      )
      .exactOptional(),
    ComparisonOperator: z.intersection(
      ComparisonOperatorSchema,
      z
        .any()
        .meta({
          description:
            '<p>A comparator for evaluating attributes. For example, equals, greater than, less than, etc.</p> <p>The following comparison operators are available:</p> <p> <code>EQ | NE | LE | LT | GE | GT | NOT_NULL | NULL | CONTAINS | NOT_CONTAINS | BEGINS_WITH | IN | BETWEEN</code> </p> <p>The following are descriptions of each comparison operator.</p> <ul> <li> <p> <code>EQ</code> : Equal. <code>EQ</code> is supported for all data types, including lists and maps.</p> <p> <code>AttributeValueList</code> can contain only one <code>AttributeValue</code> element of type String, Number, Binary, String Set, Number Set, or Binary Set. If an item contains an <code>AttributeValue</code> element of a different type than the one provided in the request, the value does not match. For example, <code>{"S":"6"}</code> does not equal <code>{"N":"6"}</code>. Also, <code>{"N":"6"}</code> does not equal <code>{"NS":["6", "2", "1"]}</code>.</p> <p/> </li> <li> <p> <code>NE</code> : Not equal. <code>NE</code> is supported for all data types, including lists and maps.</p> <p> <code>AttributeValueList</code> can contain only one <code>AttributeValue</code> of type String, Number, Binary, String Set, Number Set, or Binary Set. If an item contains an <code>AttributeValue</code> of a different type than the one provided in the request, the value does not match. For example, <code>{"S":"6"}</code> does not equal <code>{"N":"6"}</code>. Also, <code>{"N":"6"}</code> does not equal <code>{"NS":["6", "2", "1"]}</code>.</p> <p/> </li> <li> <p> <code>LE</code> : Less than or equal. </p> <p> <code>AttributeValueList</code> can contain only one <code>AttributeValue</code> element of type String, Number, or Binary (not a set type). If an item contains an <code>AttributeValue</code> element of a different type than the one provided in the request, the value does not match. For example, <code>{"S":"6"}</code> does not equal <code>{"N":"6"}</code>. Also, <code>{"N":"6"}</code> does not compare to <code>{"NS":["6", "2", "1"]}</code>.</p> <p/> </li> <li> <p> <code>LT</code> : Less than. </p> <p> <code>AttributeValueList</code> can contain only one <code>AttributeValue</code> of type String, Number, or Binary (not a set type). If an item contains an <code>AttributeValue</code> element of a different type than the one provided in the request, the value does not match. For example, <code>{"S":"6"}</code> does not equal <code>{"N":"6"}</code>. Also, <code>{"N":"6"}</code> does not compare to <code>{"NS":["6", "2", "1"]}</code>.</p> <p/> </li> <li> <p> <code>GE</code> : Greater than or equal. </p> <p> <code>AttributeValueList</code> can contain only one <code>AttributeValue</code> element of type String, Number, or Binary (not a set type). If an item contains an <code>AttributeValue</code> element of a different type than the one provided in the request, the value does not match. For example, <code>{"S":"6"}</code> does not equal <code>{"N":"6"}</code>. Also, <code>{"N":"6"}</code> does not compare to <code>{"NS":["6", "2", "1"]}</code>.</p> <p/> </li> <li> <p> <code>GT</code> : Greater than. </p> <p> <code>AttributeValueList</code> can contain only one <code>AttributeValue</code> element of type String, Number, or Binary (not a set type). If an item contains an <code>AttributeValue</code> element of a different type than the one provided in the request, the value does not match. For example, <code>{"S":"6"}</code> does not equal <code>{"N":"6"}</code>. Also, <code>{"N":"6"}</code> does not compare to <code>{"NS":["6", "2", "1"]}</code>.</p> <p/> </li> <li> <p> <code>NOT_NULL</code> : The attribute exists. <code>NOT_NULL</code> is supported for all data types, including lists and maps.</p> <note> <p>This operator tests for the existence of an attribute, not its data type. If the data type of attribute "<code>a</code>" is null, and you evaluate it using <code>NOT_NULL</code>, the result is a Boolean <code>true</code>. This result is because the attribute "<code>a</code>" exists; its data type is not relevant to the <code>NOT_NULL</code> comparison operator.</p> </note> </li> <li> <p> <code>NULL</code> : The attribute does not exist. <code>NULL</code> is supported for all data types, including lists and maps.</p> <note> <p>This operator tests for the nonexistence of an attribute, not its data type. If the data type of attribute "<code>a</code>" is null, and you evaluate it using <code>NULL</code>, the result is a Boolean <code>false</code>. This is because the attribute "<code>a</code>" exists; its data type is not relevant to the <code>NULL</code> comparison operator.</p> </note> </li> <li> <p> <code>CONTAINS</code> : Checks for a subsequence, or value in a set.</p> <p> <code>AttributeValueList</code> can contain only one <code>AttributeValue</code> element of type String, Number, or Binary (not a set type). If the target attribute of the comparison is of type String, then the operator checks for a substring match. If the target attribute of the comparison is of type Binary, then the operator looks for a subsequence of the target that matches the input. If the target attribute of the comparison is a set ("<code>SS</code>", "<code>NS</code>", or "<code>BS</code>"), then the operator evaluates to true if it finds an exact match with any member of the set.</p> <p>CONTAINS is supported for lists: When evaluating "<code>a CONTAINS b</code>", "<code>a</code>" can be a list; however, "<code>b</code>" cannot be a set, a map, or a list.</p> </li> <li> <p> <code>NOT_CONTAINS</code> : Checks for absence of a subsequence, or absence of a value in a set.</p> <p> <code>AttributeValueList</code> can contain only one <code>AttributeValue</code> element of type String, Number, or Binary (not a set type). If the target attribute of the comparison is a String, then the operator checks for the absence of a substring match. If the target attribute of the comparison is Binary, then the operator checks for the absence of a subsequence of the target that matches the input. If the target attribute of the comparison is a set ("<code>SS</code>", "<code>NS</code>", or "<code>BS</code>"), then the operator evaluates to true if it <i>does not</i> find an exact match with any member of the set.</p> <p>NOT_CONTAINS is supported for lists: When evaluating "<code>a NOT CONTAINS b</code>", "<code>a</code>" can be a list; however, "<code>b</code>" cannot be a set, a map, or a list.</p> </li> <li> <p> <code>BEGINS_WITH</code> : Checks for a prefix. </p> <p> <code>AttributeValueList</code> can contain only one <code>AttributeValue</code> of type String or Binary (not a Number or a set type). The target attribute of the comparison must be of type String or Binary (not a Number or a set type).</p> <p/> </li> <li> <p> <code>IN</code> : Checks for matching elements in a list.</p> <p> <code>AttributeValueList</code> can contain one or more <code>AttributeValue</code> elements of type String, Number, or Binary. These attributes are compared against an existing attribute of an item. If any elements of the input are equal to the item attribute, the expression evaluates to true.</p> </li> <li> <p> <code>BETWEEN</code> : Greater than or equal to the first value, and less than or equal to the second value. </p> <p> <code>AttributeValueList</code> must contain two <code>AttributeValue</code> elements of the same type, either String, Number, or Binary (not a set type). A target attribute matches if the target value is greater than, or equal to, the first element and less than, or equal to, the second element. If an item contains an <code>AttributeValue</code> element of a different type than the one provided in the request, the value does not match. For example, <code>{"S":"6"}</code> does not compare to <code>{"N":"6"}</code>. Also, <code>{"N":"6"}</code> does not compare to <code>{"NS":["6", "2", "1"]}</code> </p> </li> </ul> <p>For usage examples of <code>AttributeValueList</code> and <code>ComparisonOperator</code>, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/LegacyConditionalParameters.html">Legacy Conditional Parameters</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
        }),
    ),
  })
  .meta({
    description:
      '<p>Represents the selection criteria for a <code>Query</code> or <code>Scan</code> operation:</p> <ul> <li> <p>For a <code>Query</code> operation, <code>Condition</code> is used for specifying the <code>KeyConditions</code> to use when querying a table or an index. For <code>KeyConditions</code>, only the following comparison operators are supported:</p> <p> <code>EQ | LE | LT | GE | GT | BEGINS_WITH | BETWEEN</code> </p> <p> <code>Condition</code> is also used in a <code>QueryFilter</code>, which evaluates the query results and returns only the desired values.</p> </li> <li> <p>For a <code>Scan</code> operation, <code>Condition</code> is used in a <code>ScanFilter</code>, which evaluates the scan results and returns only the desired values.</p> </li> </ul>',
  })

export type Condition = z.infer<typeof ConditionSchema>

export const KeyConditionsSchema = z.record(z.string(), ConditionSchema)

export type KeyConditions = z.infer<typeof KeyConditionsSchema>

export const FilterConditionMapSchema = z.record(z.string(), ConditionSchema)

export type FilterConditionMap = z.infer<typeof FilterConditionMapSchema>

export const KeyExpressionSchema = z.string()

export type KeyExpression = z.infer<typeof KeyExpressionSchema>

export const QueryInputSchema = z
  .object({
    TableName: z.intersection(
      TableNameSchema,
      z.any().meta({ description: 'The name of the table containing the requested items.' }),
    ),
    IndexName: z
      .intersection(
        IndexNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of an index to query. This index can be any local secondary index or global secondary index on the table. Note that if you use the <code>IndexName</code> parameter, you must also provide <code>TableName.</code> ',
          }),
      )
      .exactOptional(),
    Select: z
      .intersection(
        SelectSchema,
        z
          .any()
          .meta({
            description:
              '<p>The attributes to be returned in the result. You can retrieve all item attributes, specific item attributes, the count of matching items, or in the case of an index, some or all of the attributes projected into the index.</p> <ul> <li> <p> <code>ALL_ATTRIBUTES</code> - Returns all of the item attributes from the specified table or index. If you query a local secondary index, then for each matching item in the index, DynamoDB fetches the entire item from the parent table. If the index is configured to project all item attributes, then all of the data can be obtained from the local secondary index, and no fetching is required.</p> </li> <li> <p> <code>ALL_PROJECTED_ATTRIBUTES</code> - Allowed only when querying an index. Retrieves all attributes that have been projected into the index. If the index is configured to project all attributes, this return value is equivalent to specifying <code>ALL_ATTRIBUTES</code>.</p> </li> <li> <p> <code>COUNT</code> - Returns the number of matching items, rather than the matching items themselves. Note that this uses the same quantity of read capacity units as getting the items, and is subject to the same item size calculations.</p> </li> <li> <p> <code>SPECIFIC_ATTRIBUTES</code> - Returns only the attributes listed in <code>ProjectionExpression</code>. This return value is equivalent to specifying <code>ProjectionExpression</code> without specifying any value for <code>Select</code>.</p> <p>If you query or scan a local secondary index and request only attributes that are projected into that index, the operation will read only the index and not the table. If any of the requested attributes are not projected into the local secondary index, DynamoDB fetches each of these attributes from the parent table. This extra fetching incurs additional throughput cost and latency.</p> <p>If you query or scan a global secondary index, you can only request attributes that are projected into the index. Global secondary index queries cannot fetch attributes from the parent table.</p> </li> </ul> <p>If neither <code>Select</code> nor <code>ProjectionExpression</code> are specified, DynamoDB defaults to <code>ALL_ATTRIBUTES</code> when accessing a table, and <code>ALL_PROJECTED_ATTRIBUTES</code> when accessing an index. You cannot use both <code>Select</code> and <code>ProjectionExpression</code> together in a single request, unless the value for <code>Select</code> is <code>SPECIFIC_ATTRIBUTES</code>. (This usage is equivalent to specifying <code>ProjectionExpression</code> without any value for <code>Select</code>.)</p> <note> <p>If you use the <code>ProjectionExpression</code> parameter, then the value for <code>Select</code> can only be <code>SPECIFIC_ATTRIBUTES</code>. Any other value for <code>Select</code> will return an error.</p> </note>',
          }),
      )
      .exactOptional(),
    AttributesToGet: z
      .intersection(
        AttributeNameListSchema,
        z
          .any()
          .meta({
            description:
              'This is a legacy parameter. Use <code>ProjectionExpression</code> instead. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/LegacyConditionalParameters.AttributesToGet.html">AttributesToGet</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
          }),
      )
      .exactOptional(),
    Limit: z
      .intersection(
        PositiveIntegerObjectSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of items to evaluate (not necessarily the number of matching items). If DynamoDB processes the number of items up to the limit while processing the results, it stops the operation and returns the matching values up to that point, and a key in <code>LastEvaluatedKey</code> to apply in a subsequent operation, so that you can pick up where you left off. Also, if the processed dataset size exceeds 1 MB before DynamoDB reaches this limit, it stops the operation and returns the matching values up to the limit, and a key in <code>LastEvaluatedKey</code> to apply in a subsequent operation to continue the operation. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/QueryAndScan.html">Query and Scan</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
          }),
      )
      .exactOptional(),
    ConsistentRead: z
      .intersection(
        ConsistentReadSchema,
        z
          .any()
          .meta({
            description:
              '<p>Determines the read consistency model: If set to <code>true</code>, then the operation uses strongly consistent reads; otherwise, the operation uses eventually consistent reads.</p> <p>Strongly consistent reads are not supported on global secondary indexes. If you query a global secondary index with <code>ConsistentRead</code> set to <code>true</code>, you will receive a <code>ValidationException</code>.</p>',
          }),
      )
      .exactOptional(),
    KeyConditions: z
      .intersection(
        KeyConditionsSchema,
        z
          .any()
          .meta({
            description:
              'This is a legacy parameter. Use <code>KeyConditionExpression</code> instead. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/LegacyConditionalParameters.KeyConditions.html">KeyConditions</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
          }),
      )
      .exactOptional(),
    QueryFilter: z
      .intersection(
        FilterConditionMapSchema,
        z
          .any()
          .meta({
            description:
              'This is a legacy parameter. Use <code>FilterExpression</code> instead. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/LegacyConditionalParameters.QueryFilter.html">QueryFilter</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
          }),
      )
      .exactOptional(),
    ConditionalOperator: z
      .intersection(
        ConditionalOperatorSchema,
        z
          .any()
          .meta({
            description:
              'This is a legacy parameter. Use <code>FilterExpression</code> instead. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/LegacyConditionalParameters.ConditionalOperator.html">ConditionalOperator</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
          }),
      )
      .exactOptional(),
    ScanIndexForward: z
      .intersection(
        BooleanObjectSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies the order for index traversal: If <code>true</code> (default), the traversal is performed in ascending order; if <code>false</code>, the traversal is performed in descending order. </p> <p>Items with the same partition key value are stored in sorted order by sort key. If the sort key data type is Number, the results are stored in numeric order. For type String, the results are stored in order of UTF-8 bytes. For type Binary, DynamoDB treats each byte of the binary data as unsigned.</p> <p>If <code>ScanIndexForward</code> is <code>true</code>, DynamoDB returns the results in the order in which they are stored (by sort key value). This is the default behavior. If <code>ScanIndexForward</code> is <code>false</code>, DynamoDB reads the results in reverse order by sort key value, and then returns the results to the client.</p>',
          }),
      )
      .exactOptional(),
    ExclusiveStartKey: z
      .intersection(
        KeySchema,
        z
          .any()
          .meta({
            description:
              '<p>The primary key of the first item that this operation will evaluate. Use the value that was returned for <code>LastEvaluatedKey</code> in the previous operation.</p> <p>The data type for <code>ExclusiveStartKey</code> must be String, Number, or Binary. No set data types are allowed.</p>',
          }),
      )
      .exactOptional(),
    ReturnConsumedCapacity: ReturnConsumedCapacitySchema.exactOptional(),
    ProjectionExpression: z
      .intersection(
        ProjectionExpressionSchema,
        z
          .any()
          .meta({
            description:
              '<p>A string that identifies one or more attributes to retrieve from the table. These attributes can include scalars, sets, or elements of a JSON document. The attributes in the expression must be separated by commas.</p> <p>If no attribute names are specified, then all attributes will be returned. If any of the requested attributes are not found, they will not appear in the result.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.AccessingItemAttributes.html">Accessing Item Attributes</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    FilterExpression: z
      .intersection(
        ConditionExpressionSchema,
        z
          .any()
          .meta({
            description:
              '<p>A string that contains conditions that DynamoDB applies after the <code>Query</code> operation, but before the data is returned to you. Items that do not satisfy the <code>FilterExpression</code> criteria are not returned.</p> <p>A <code>FilterExpression</code> does not allow key attributes. You cannot define a filter expression based on a partition key or a sort key.</p> <note> <p>A <code>FilterExpression</code> is applied after the items have already been read; the process of filtering does not consume any additional read capacity units.</p> </note> <p>For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/QueryAndScan.html#Query.FilterExpression">Filter Expressions</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    KeyConditionExpression: z
      .intersection(
        KeyExpressionSchema,
        z
          .any()
          .meta({
            description:
              '<p>The condition that specifies the key values for items to be retrieved by the <code>Query</code> action.</p> <p>The condition must perform an equality test on a single partition key value.</p> <p>The condition can optionally perform one of several comparison tests on a single sort key value. This allows <code>Query</code> to retrieve one item with a given partition key value and sort key value, or several items that have the same partition key value but different sort key values.</p> <p>The partition key equality test is required, and must be specified in the following format:</p> <p> <code>partitionKeyName</code> <i>=</i> <code>:partitionkeyval</code> </p> <p>If you also want to provide a condition for the sort key, it must be combined using <code>AND</code> with the condition for the sort key. Following is an example, using the <b>=</b> comparison operator for the sort key:</p> <p> <code>partitionKeyName</code> <code>=</code> <code>:partitionkeyval</code> <code>AND</code> <code>sortKeyName</code> <code>=</code> <code>:sortkeyval</code> </p> <p>Valid comparisons for the sort key condition are as follows:</p> <ul> <li> <p> <code>sortKeyName</code> <code>=</code> <code>:sortkeyval</code> - true if the sort key value is equal to <code>:sortkeyval</code>.</p> </li> <li> <p> <code>sortKeyName</code> <code>&lt;</code> <code>:sortkeyval</code> - true if the sort key value is less than <code>:sortkeyval</code>.</p> </li> <li> <p> <code>sortKeyName</code> <code>&lt;=</code> <code>:sortkeyval</code> - true if the sort key value is less than or equal to <code>:sortkeyval</code>.</p> </li> <li> <p> <code>sortKeyName</code> <code>&gt;</code> <code>:sortkeyval</code> - true if the sort key value is greater than <code>:sortkeyval</code>.</p> </li> <li> <p> <code>sortKeyName</code> <code>&gt;= </code> <code>:sortkeyval</code> - true if the sort key value is greater than or equal to <code>:sortkeyval</code>.</p> </li> <li> <p> <code>sortKeyName</code> <code>BETWEEN</code> <code>:sortkeyval1</code> <code>AND</code> <code>:sortkeyval2</code> - true if the sort key value is greater than or equal to <code>:sortkeyval1</code>, and less than or equal to <code>:sortkeyval2</code>.</p> </li> <li> <p> <code>begins_with (</code> <code>sortKeyName</code>, <code>:sortkeyval</code> <code>)</code> - true if the sort key value begins with a particular operand. (You cannot use this function with a sort key that is of type Number.) Note that the function name <code>begins_with</code> is case-sensitive.</p> </li> </ul> <p>Use the <code>ExpressionAttributeValues</code> parameter to replace tokens such as <code>:partitionval</code> and <code>:sortval</code> with actual values at runtime.</p> <p>You can optionally use the <code>ExpressionAttributeNames</code> parameter to replace the names of the partition key and sort key with placeholder tokens. This option might be necessary if an attribute name conflicts with a DynamoDB reserved word. For example, the following <code>KeyConditionExpression</code> parameter causes an error because <i>Size</i> is a reserved word:</p> <ul> <li> <p> <code>Size = :myval</code> </p> </li> </ul> <p>To work around this, define a placeholder (such a <code>#S</code>) to represent the attribute name <i>Size</i>. <code>KeyConditionExpression</code> then is as follows:</p> <ul> <li> <p> <code>#S = :myval</code> </p> </li> </ul> <p>For a list of reserved words, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/ReservedWords.html">Reserved Words</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p> <p>For more information on <code>ExpressionAttributeNames</code> and <code>ExpressionAttributeValues</code>, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/ExpressionPlaceholders.html">Using Placeholders for Attribute Names and Values</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    ExpressionAttributeNames: z
      .intersection(
        ExpressionAttributeNameMapSchema,
        z
          .any()
          .meta({
            description:
              '<p>One or more substitution tokens for attribute names in an expression. The following are some use cases for using <code>ExpressionAttributeNames</code>:</p> <ul> <li> <p>To access an attribute whose name conflicts with a DynamoDB reserved word.</p> </li> <li> <p>To create a placeholder for repeating occurrences of an attribute name in an expression.</p> </li> <li> <p>To prevent special characters in an attribute name from being misinterpreted in an expression.</p> </li> </ul> <p>Use the <b>#</b> character in an expression to dereference an attribute name. For example, consider the following attribute name:</p> <ul> <li> <p> <code>Percentile</code> </p> </li> </ul> <p>The name of this attribute conflicts with a reserved word, so it cannot be used directly in an expression. (For the complete list of reserved words, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/ReservedWords.html">Reserved Words</a> in the <i>Amazon DynamoDB Developer Guide</i>). To work around this, you could specify the following for <code>ExpressionAttributeNames</code>:</p> <ul> <li> <p> <code>{"#P":"Percentile"}</code> </p> </li> </ul> <p>You could then use this substitution in an expression, as in this example:</p> <ul> <li> <p> <code>#P = :val</code> </p> </li> </ul> <note> <p>Tokens that begin with the <b>:</b> character are <i>expression attribute values</i>, which are placeholders for the actual value at runtime.</p> </note> <p>For more information on expression attribute names, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.AccessingItemAttributes.html">Specifying Item Attributes</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    ExpressionAttributeValues: z
      .intersection(
        ExpressionAttributeValueMapSchema,
        z
          .any()
          .meta({
            description:
              '<p>One or more values that can be substituted in an expression.</p> <p>Use the <b>:</b> (colon) character in an expression to dereference an attribute value. For example, suppose that you wanted to check whether the value of the <i>ProductStatus</i> attribute was one of the following: </p> <p> <code>Available | Backordered | Discontinued</code> </p> <p>You would first need to specify <code>ExpressionAttributeValues</code> as follows:</p> <p> <code>{ ":avail":{"S":"Available"}, ":back":{"S":"Backordered"}, ":disc":{"S":"Discontinued"} }</code> </p> <p>You could then use these values in an expression, such as this:</p> <p> <code>ProductStatus IN (:avail, :back, :disc)</code> </p> <p>For more information on expression attribute values, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.SpecifyingConditions.html">Specifying Conditions</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the input of a <code>Query</code> operation.' })

export type QueryInput = z.infer<typeof QueryInputSchema>

export const RestoreTableFromBackupOutputSchema = z.object({
  TableDescription: z
    .intersection(
      TableDescriptionSchema,
      z
        .any()
        .meta({ description: 'The description of the table created from an existing backup.' }),
    )
    .exactOptional(),
})

export type RestoreTableFromBackupOutput = z.infer<typeof RestoreTableFromBackupOutputSchema>

export const RestoreTableFromBackupInputSchema = z.object({
  TargetTableName: z.intersection(
    TableNameSchema,
    z
      .any()
      .meta({ description: 'The name of the new table to which the backup must be restored.' }),
  ),
  BackupArn: z.intersection(
    BackupArnSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) associated with the backup.' }),
  ),
  BillingModeOverride: z
    .intersection(
      BillingModeSchema,
      z.any().meta({ description: 'The billing mode of the restored table.' }),
    )
    .exactOptional(),
  GlobalSecondaryIndexOverride: z
    .intersection(
      GlobalSecondaryIndexListSchema,
      z
        .any()
        .meta({
          description:
            'List of global secondary indexes for the restored table. The indexes provided should match existing secondary indexes. You can choose to exclude some or all of the indexes at the time of restore.',
        }),
    )
    .exactOptional(),
  LocalSecondaryIndexOverride: z
    .intersection(
      LocalSecondaryIndexListSchema,
      z
        .any()
        .meta({
          description:
            'List of local secondary indexes for the restored table. The indexes provided should match existing secondary indexes. You can choose to exclude some or all of the indexes at the time of restore.',
        }),
    )
    .exactOptional(),
  ProvisionedThroughputOverride: z
    .intersection(
      ProvisionedThroughputSchema,
      z.any().meta({ description: 'Provisioned throughput settings for the restored table.' }),
    )
    .exactOptional(),
  SSESpecificationOverride: z
    .intersection(
      SSESpecificationSchema,
      z
        .any()
        .meta({ description: 'The new server-side encryption settings for the restored table.' }),
    )
    .exactOptional(),
})

export type RestoreTableFromBackupInput = z.infer<typeof RestoreTableFromBackupInputSchema>

export const TableAlreadyExistsExceptionSchema = z.any()

export type TableAlreadyExistsException = z.infer<typeof TableAlreadyExistsExceptionSchema>

export const RestoreTableToPointInTimeOutputSchema = z.object({
  TableDescription: z
    .intersection(
      TableDescriptionSchema,
      z.any().meta({ description: 'Represents the properties of a table.' }),
    )
    .exactOptional(),
})

export type RestoreTableToPointInTimeOutput = z.infer<typeof RestoreTableToPointInTimeOutputSchema>

export const RestoreTableToPointInTimeInputSchema = z.object({
  SourceTableArn: z
    .intersection(
      TableArnSchema,
      z
        .any()
        .meta({
          description:
            'The DynamoDB table that will be restored. This value is an Amazon Resource Name (ARN).',
        }),
    )
    .exactOptional(),
  SourceTableName: z
    .intersection(
      TableNameSchema,
      z.any().meta({ description: 'Name of the source table that is being restored.' }),
    )
    .exactOptional(),
  TargetTableName: z.intersection(
    TableNameSchema,
    z.any().meta({ description: 'The name of the new table to which it must be restored to.' }),
  ),
  UseLatestRestorableTime: z
    .intersection(
      BooleanObjectSchema,
      z
        .any()
        .meta({
          description:
            'Restore the table to the latest possible time. <code>LatestRestorableDateTime</code> is typically 5 minutes before the current time. ',
        }),
    )
    .exactOptional(),
  RestoreDateTime: z
    .intersection(
      DateSchema,
      z.any().meta({ description: 'Time in the past to restore the table to.' }),
    )
    .exactOptional(),
  BillingModeOverride: z
    .intersection(
      BillingModeSchema,
      z.any().meta({ description: 'The billing mode of the restored table.' }),
    )
    .exactOptional(),
  GlobalSecondaryIndexOverride: z
    .intersection(
      GlobalSecondaryIndexListSchema,
      z
        .any()
        .meta({
          description:
            'List of global secondary indexes for the restored table. The indexes provided should match existing secondary indexes. You can choose to exclude some or all of the indexes at the time of restore.',
        }),
    )
    .exactOptional(),
  LocalSecondaryIndexOverride: z
    .intersection(
      LocalSecondaryIndexListSchema,
      z
        .any()
        .meta({
          description:
            'List of local secondary indexes for the restored table. The indexes provided should match existing secondary indexes. You can choose to exclude some or all of the indexes at the time of restore.',
        }),
    )
    .exactOptional(),
  ProvisionedThroughputOverride: z
    .intersection(
      ProvisionedThroughputSchema,
      z.any().meta({ description: 'Provisioned throughput settings for the restored table.' }),
    )
    .exactOptional(),
  SSESpecificationOverride: z
    .intersection(
      SSESpecificationSchema,
      z
        .any()
        .meta({ description: 'The new server-side encryption settings for the restored table.' }),
    )
    .exactOptional(),
})

export type RestoreTableToPointInTimeInput = z.infer<typeof RestoreTableToPointInTimeInputSchema>

export const InvalidRestoreTimeExceptionSchema = z.any()

export type InvalidRestoreTimeException = z.infer<typeof InvalidRestoreTimeExceptionSchema>

export const ScanOutputSchema = z
  .object({
    Items: z
      .intersection(
        ItemListSchema,
        z
          .any()
          .meta({
            description:
              'An array of item attributes that match the scan criteria. Each element in this array consists of an attribute name and the value for that attribute.',
          }),
      )
      .exactOptional(),
    Count: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              '<p>The number of items in the response.</p> <p>If you set <code>ScanFilter</code> in the request, then <code>Count</code> is the number of items returned after the filter was applied, and <code>ScannedCount</code> is the number of matching items before the filter was applied.</p> <p>If you did not use a filter in the request, then <code>Count</code> is the same as <code>ScannedCount</code>.</p>',
          }),
      )
      .exactOptional(),
    ScannedCount: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              '<p>The number of items evaluated, before any <code>ScanFilter</code> is applied. A high <code>ScannedCount</code> value with few, or no, <code>Count</code> results indicates an inefficient <code>Scan</code> operation. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/QueryAndScan.html#Count">Count and ScannedCount</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p> <p>If you did not use a filter in the request, then <code>ScannedCount</code> is the same as <code>Count</code>.</p>',
          }),
      )
      .exactOptional(),
    LastEvaluatedKey: z
      .intersection(
        KeySchema,
        z
          .any()
          .meta({
            description:
              '<p>The primary key of the item where the operation stopped, inclusive of the previous result set. Use this value to start a new operation, excluding this value in the new request.</p> <p>If <code>LastEvaluatedKey</code> is empty, then the "last page" of results has been processed and there is no more data to be retrieved.</p> <p>If <code>LastEvaluatedKey</code> is not empty, it does not necessarily mean that there is more data in the result set. The only way to know when you have reached the end of the result set is when <code>LastEvaluatedKey</code> is empty.</p>',
          }),
      )
      .exactOptional(),
    ConsumedCapacity: z
      .intersection(
        ConsumedCapacitySchema,
        z
          .any()
          .meta({
            description:
              'The capacity units consumed by the <code>Scan</code> operation. The data returned includes the total provisioned throughput consumed, along with statistics for the table and any indexes involved in the operation. <code>ConsumedCapacity</code> is only returned if the <code>ReturnConsumedCapacity</code> parameter was specified. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/ProvisionedThroughput.html#ItemSizeCalculations.Reads">Provisioned Throughput</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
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
  })

export type ScanOutput = z.infer<typeof ScanOutputSchema>

export const ScanTotalSegmentsSchema = z.int().min(1).max(1000000)

export type ScanTotalSegments = z.infer<typeof ScanTotalSegmentsSchema>

export const ScanSegmentSchema = z.int().min(0).max(999999)

export type ScanSegment = z.infer<typeof ScanSegmentSchema>

export const ScanInputSchema = z
  .object({
    TableName: z.intersection(
      TableNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the table containing the requested items; or, if you provide <code>IndexName</code>, the name of the table to which that index belongs.',
        }),
    ),
    IndexName: z
      .intersection(
        IndexNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of a secondary index to scan. This index can be any local secondary index or global secondary index. Note that if you use the <code>IndexName</code> parameter, you must also provide <code>TableName</code>.',
          }),
      )
      .exactOptional(),
    AttributesToGet: z
      .intersection(
        AttributeNameListSchema,
        z
          .any()
          .meta({
            description:
              'This is a legacy parameter. Use <code>ProjectionExpression</code> instead. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/LegacyConditionalParameters.AttributesToGet.html">AttributesToGet</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
          }),
      )
      .exactOptional(),
    Limit: z
      .intersection(
        PositiveIntegerObjectSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of items to evaluate (not necessarily the number of matching items). If DynamoDB processes the number of items up to the limit while processing the results, it stops the operation and returns the matching values up to that point, and a key in <code>LastEvaluatedKey</code> to apply in a subsequent operation, so that you can pick up where you left off. Also, if the processed dataset size exceeds 1 MB before DynamoDB reaches this limit, it stops the operation and returns the matching values up to the limit, and a key in <code>LastEvaluatedKey</code> to apply in a subsequent operation to continue the operation. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/QueryAndScan.html">Working with Queries</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
          }),
      )
      .exactOptional(),
    Select: z
      .intersection(
        SelectSchema,
        z
          .any()
          .meta({
            description:
              '<p>The attributes to be returned in the result. You can retrieve all item attributes, specific item attributes, the count of matching items, or in the case of an index, some or all of the attributes projected into the index.</p> <ul> <li> <p> <code>ALL_ATTRIBUTES</code> - Returns all of the item attributes from the specified table or index. If you query a local secondary index, then for each matching item in the index, DynamoDB fetches the entire item from the parent table. If the index is configured to project all item attributes, then all of the data can be obtained from the local secondary index, and no fetching is required.</p> </li> <li> <p> <code>ALL_PROJECTED_ATTRIBUTES</code> - Allowed only when querying an index. Retrieves all attributes that have been projected into the index. If the index is configured to project all attributes, this return value is equivalent to specifying <code>ALL_ATTRIBUTES</code>.</p> </li> <li> <p> <code>COUNT</code> - Returns the number of matching items, rather than the matching items themselves. Note that this uses the same quantity of read capacity units as getting the items, and is subject to the same item size calculations.</p> </li> <li> <p> <code>SPECIFIC_ATTRIBUTES</code> - Returns only the attributes listed in <code>ProjectionExpression</code>. This return value is equivalent to specifying <code>ProjectionExpression</code> without specifying any value for <code>Select</code>.</p> <p>If you query or scan a local secondary index and request only attributes that are projected into that index, the operation reads only the index and not the table. If any of the requested attributes are not projected into the local secondary index, DynamoDB fetches each of these attributes from the parent table. This extra fetching incurs additional throughput cost and latency.</p> <p>If you query or scan a global secondary index, you can only request attributes that are projected into the index. Global secondary index queries cannot fetch attributes from the parent table.</p> </li> </ul> <p>If neither <code>Select</code> nor <code>ProjectionExpression</code> are specified, DynamoDB defaults to <code>ALL_ATTRIBUTES</code> when accessing a table, and <code>ALL_PROJECTED_ATTRIBUTES</code> when accessing an index. You cannot use both <code>Select</code> and <code>ProjectionExpression</code> together in a single request, unless the value for <code>Select</code> is <code>SPECIFIC_ATTRIBUTES</code>. (This usage is equivalent to specifying <code>ProjectionExpression</code> without any value for <code>Select</code>.)</p> <note> <p>If you use the <code>ProjectionExpression</code> parameter, then the value for <code>Select</code> can only be <code>SPECIFIC_ATTRIBUTES</code>. Any other value for <code>Select</code> will return an error.</p> </note>',
          }),
      )
      .exactOptional(),
    ScanFilter: z
      .intersection(
        FilterConditionMapSchema,
        z
          .any()
          .meta({
            description:
              'This is a legacy parameter. Use <code>FilterExpression</code> instead. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/LegacyConditionalParameters.ScanFilter.html">ScanFilter</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
          }),
      )
      .exactOptional(),
    ConditionalOperator: z
      .intersection(
        ConditionalOperatorSchema,
        z
          .any()
          .meta({
            description:
              'This is a legacy parameter. Use <code>FilterExpression</code> instead. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/LegacyConditionalParameters.ConditionalOperator.html">ConditionalOperator</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
          }),
      )
      .exactOptional(),
    ExclusiveStartKey: z
      .intersection(
        KeySchema,
        z
          .any()
          .meta({
            description:
              '<p>The primary key of the first item that this operation will evaluate. Use the value that was returned for <code>LastEvaluatedKey</code> in the previous operation.</p> <p>The data type for <code>ExclusiveStartKey</code> must be String, Number or Binary. No set data types are allowed.</p> <p>In a parallel scan, a <code>Scan</code> request that includes <code>ExclusiveStartKey</code> must specify the same segment whose previous <code>Scan</code> returned the corresponding value of <code>LastEvaluatedKey</code>.</p>',
          }),
      )
      .exactOptional(),
    ReturnConsumedCapacity: ReturnConsumedCapacitySchema.exactOptional(),
    TotalSegments: z
      .intersection(
        ScanTotalSegmentsSchema,
        z
          .any()
          .meta({
            description:
              '<p>For a parallel <code>Scan</code> request, <code>TotalSegments</code> represents the total number of segments into which the <code>Scan</code> operation will be divided. The value of <code>TotalSegments</code> corresponds to the number of application workers that will perform the parallel scan. For example, if you want to use four application threads to scan a table or an index, specify a <code>TotalSegments</code> value of 4.</p> <p>The value for <code>TotalSegments</code> must be greater than or equal to 1, and less than or equal to 1000000. If you specify a <code>TotalSegments</code> value of 1, the <code>Scan</code> operation will be sequential rather than parallel.</p> <p>If you specify <code>TotalSegments</code>, you must also specify <code>Segment</code>.</p>',
          }),
      )
      .exactOptional(),
    Segment: z
      .intersection(
        ScanSegmentSchema,
        z
          .any()
          .meta({
            description:
              '<p>For a parallel <code>Scan</code> request, <code>Segment</code> identifies an individual segment to be scanned by an application worker.</p> <p>Segment IDs are zero-based, so the first segment is always 0. For example, if you want to use four application threads to scan a table or an index, then the first thread specifies a <code>Segment</code> value of 0, the second thread specifies 1, and so on.</p> <p>The value of <code>LastEvaluatedKey</code> returned from a parallel <code>Scan</code> request must be used as <code>ExclusiveStartKey</code> with the same segment ID in a subsequent <code>Scan</code> operation.</p> <p>The value for <code>Segment</code> must be greater than or equal to 0, and less than the value provided for <code>TotalSegments</code>.</p> <p>If you provide <code>Segment</code>, you must also provide <code>TotalSegments</code>.</p>',
          }),
      )
      .exactOptional(),
    ProjectionExpression: z
      .intersection(
        ProjectionExpressionSchema,
        z
          .any()
          .meta({
            description:
              '<p>A string that identifies one or more attributes to retrieve from the specified table or index. These attributes can include scalars, sets, or elements of a JSON document. The attributes in the expression must be separated by commas.</p> <p>If no attribute names are specified, then all attributes will be returned. If any of the requested attributes are not found, they will not appear in the result.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.AccessingItemAttributes.html">Specifying Item Attributes</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    FilterExpression: z
      .intersection(
        ConditionExpressionSchema,
        z
          .any()
          .meta({
            description:
              '<p>A string that contains conditions that DynamoDB applies after the <code>Scan</code> operation, but before the data is returned to you. Items that do not satisfy the <code>FilterExpression</code> criteria are not returned.</p> <note> <p>A <code>FilterExpression</code> is applied after the items have already been read; the process of filtering does not consume any additional read capacity units.</p> </note> <p>For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/QueryAndScan.html#Query.FilterExpression">Filter Expressions</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    ExpressionAttributeNames: z
      .intersection(
        ExpressionAttributeNameMapSchema,
        z
          .any()
          .meta({
            description:
              '<p>One or more substitution tokens for attribute names in an expression. The following are some use cases for using <code>ExpressionAttributeNames</code>:</p> <ul> <li> <p>To access an attribute whose name conflicts with a DynamoDB reserved word.</p> </li> <li> <p>To create a placeholder for repeating occurrences of an attribute name in an expression.</p> </li> <li> <p>To prevent special characters in an attribute name from being misinterpreted in an expression.</p> </li> </ul> <p>Use the <b>#</b> character in an expression to dereference an attribute name. For example, consider the following attribute name:</p> <ul> <li> <p> <code>Percentile</code> </p> </li> </ul> <p>The name of this attribute conflicts with a reserved word, so it cannot be used directly in an expression. (For the complete list of reserved words, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/ReservedWords.html">Reserved Words</a> in the <i>Amazon DynamoDB Developer Guide</i>). To work around this, you could specify the following for <code>ExpressionAttributeNames</code>:</p> <ul> <li> <p> <code>{"#P":"Percentile"}</code> </p> </li> </ul> <p>You could then use this substitution in an expression, as in this example:</p> <ul> <li> <p> <code>#P = :val</code> </p> </li> </ul> <note> <p>Tokens that begin with the <b>:</b> character are <i>expression attribute values</i>, which are placeholders for the actual value at runtime.</p> </note> <p>For more information on expression attribute names, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.AccessingItemAttributes.html">Specifying Item Attributes</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    ExpressionAttributeValues: z
      .intersection(
        ExpressionAttributeValueMapSchema,
        z
          .any()
          .meta({
            description:
              '<p>One or more values that can be substituted in an expression.</p> <p>Use the <b>:</b> (colon) character in an expression to dereference an attribute value. For example, suppose that you wanted to check whether the value of the <code>ProductStatus</code> attribute was one of the following: </p> <p> <code>Available | Backordered | Discontinued</code> </p> <p>You would first need to specify <code>ExpressionAttributeValues</code> as follows:</p> <p> <code>{ ":avail":{"S":"Available"}, ":back":{"S":"Backordered"}, ":disc":{"S":"Discontinued"} }</code> </p> <p>You could then use these values in an expression, such as this:</p> <p> <code>ProductStatus IN (:avail, :back, :disc)</code> </p> <p>For more information on expression attribute values, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.SpecifyingConditions.html">Condition Expressions</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    ConsistentRead: z
      .intersection(
        ConsistentReadSchema,
        z
          .any()
          .meta({
            description:
              '<p>A Boolean value that determines the read consistency model during the scan:</p> <ul> <li> <p>If <code>ConsistentRead</code> is <code>false</code>, then the data returned from <code>Scan</code> might not contain the results from other recently completed write operations (<code>PutItem</code>, <code>UpdateItem</code>, or <code>DeleteItem</code>).</p> </li> <li> <p>If <code>ConsistentRead</code> is <code>true</code>, then all of the write operations that completed before the <code>Scan</code> began are guaranteed to be contained in the <code>Scan</code> response.</p> </li> </ul> <p>The default setting for <code>ConsistentRead</code> is <code>false</code>.</p> <p>The <code>ConsistentRead</code> parameter is not supported on global secondary indexes. If you scan a global secondary index with <code>ConsistentRead</code> set to true, you will receive a <code>ValidationException</code>.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the input of a <code>Scan</code> operation.' })

export type ScanInput = z.infer<typeof ScanInputSchema>

export const TagResourceInputSchema = z.object({
  ResourceArn: z.intersection(
    ResourceArnStringSchema,
    z
      .any()
      .meta({
        description:
          'Identifies the Amazon DynamoDB resource to which tags should be added. This value is an Amazon Resource Name (ARN).',
      }),
  ),
  Tags: z.intersection(
    TagListSchema,
    z.any().meta({ description: 'The tags to be assigned to the Amazon DynamoDB resource.' }),
  ),
})

export type TagResourceInput = z.infer<typeof TagResourceInputSchema>

export const TransactGetItemsOutputSchema = z.object({
  ConsumedCapacity: z
    .intersection(
      ConsumedCapacityMultipleSchema,
      z
        .any()
        .meta({
          description:
            'If the <i>ReturnConsumedCapacity</i> value was <code>TOTAL</code>, this is an array of <code>ConsumedCapacity</code> objects, one for each table addressed by <code>TransactGetItem</code> objects in the <i>TransactItems</i> parameter. These <code>ConsumedCapacity</code> objects report the read-capacity units consumed by the <code>TransactGetItems</code> call in that table.',
        }),
    )
    .exactOptional(),
  Responses: z
    .intersection(
      ItemResponseListSchema,
      z
        .any()
        .meta({
          description:
            '<p>An ordered array of up to 100 <code>ItemResponse</code> objects, each of which corresponds to the <code>TransactGetItem</code> object in the same position in the <i>TransactItems</i> array. Each <code>ItemResponse</code> object contains a Map of the name-value pairs that are the projected attributes of the requested item.</p> <p>If a requested item could not be retrieved, the corresponding <code>ItemResponse</code> object is Null, or if the requested item has no projected attributes, the corresponding <code>ItemResponse</code> object is an empty Map. </p>',
        }),
    )
    .exactOptional(),
})

export type TransactGetItemsOutput = z.infer<typeof TransactGetItemsOutputSchema>

export const GetSchema = z
  .object({
    Key: z.intersection(
      KeySchema,
      z
        .any()
        .meta({
          description:
            'A map of attribute names to <code>AttributeValue</code> objects that specifies the primary key of the item to retrieve.',
        }),
    ),
    TableName: z.intersection(
      TableNameSchema,
      z
        .any()
        .meta({ description: 'The name of the table from which to retrieve the specified item.' }),
    ),
    ProjectionExpression: z
      .intersection(
        ProjectionExpressionSchema,
        z
          .any()
          .meta({
            description:
              'A string that identifies one or more attributes of the specified item to retrieve from the table. The attributes in the expression must be separated by commas. If no attribute names are specified, then all attributes of the specified item are returned. If any of the requested attributes are not found, they do not appear in the result.',
          }),
      )
      .exactOptional(),
    ExpressionAttributeNames: z
      .intersection(
        ExpressionAttributeNameMapSchema,
        z
          .any()
          .meta({
            description:
              'One or more substitution tokens for attribute names in the ProjectionExpression parameter.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies an item and related attribute values to retrieve in a <code>TransactGetItem</code> object.',
  })

export type Get = z.infer<typeof GetSchema>

export const TransactGetItemSchema = z
  .object({
    Get: z.intersection(
      GetSchema,
      z
        .any()
        .meta({
          description:
            'Contains the primary key that identifies the item to get, together with the name of the table that contains the item, and optionally the specific attributes of the item to retrieve.',
        }),
    ),
  })
  .meta({ description: 'Specifies an item to be retrieved as part of the transaction.' })

export type TransactGetItem = z.infer<typeof TransactGetItemSchema>

export const TransactGetItemListSchema = z.array(TransactGetItemSchema).min(1).max(100)

export type TransactGetItemList = z.infer<typeof TransactGetItemListSchema>

export const TransactGetItemsInputSchema = z.object({
  TransactItems: z.intersection(
    TransactGetItemListSchema,
    z
      .any()
      .meta({
        description:
          'An ordered array of up to 100 <code>TransactGetItem</code> objects, each of which contains a <code>Get</code> structure.',
      }),
  ),
  ReturnConsumedCapacity: z
    .intersection(
      ReturnConsumedCapacitySchema,
      z
        .any()
        .meta({
          description:
            'A value of <code>TOTAL</code> causes consumed capacity information to be returned, and a value of <code>NONE</code> prevents that information from being returned. No other value is valid.',
        }),
    )
    .exactOptional(),
})

export type TransactGetItemsInput = z.infer<typeof TransactGetItemsInputSchema>

export const TransactWriteItemsOutputSchema = z.object({
  ConsumedCapacity: z
    .intersection(
      ConsumedCapacityMultipleSchema,
      z
        .any()
        .meta({
          description:
            'The capacity units consumed by the entire <code>TransactWriteItems</code> operation. The values of the list are ordered according to the ordering of the <code>TransactItems</code> request parameter. ',
        }),
    )
    .exactOptional(),
  ItemCollectionMetrics: z
    .intersection(
      ItemCollectionMetricsPerTableSchema,
      z
        .any()
        .meta({
          description:
            'A list of tables that were processed by <code>TransactWriteItems</code> and, for each table, information about any item collections that were affected by individual <code>UpdateItem</code>, <code>PutItem</code>, or <code>DeleteItem</code> operations. ',
        }),
    )
    .exactOptional(),
})

export type TransactWriteItemsOutput = z.infer<typeof TransactWriteItemsOutputSchema>

export const ConditionCheckSchema = z
  .object({
    Key: z.intersection(
      KeySchema,
      z
        .any()
        .meta({
          description:
            'The primary key of the item to be checked. Each element consists of an attribute name and a value for that attribute.',
        }),
    ),
    TableName: z.intersection(
      TableNameSchema,
      z.any().meta({ description: 'Name of the table for the check item request.' }),
    ),
    ConditionExpression: z.intersection(
      ConditionExpressionSchema,
      z
        .any()
        .meta({
          description:
            'A condition that must be satisfied in order for a conditional update to succeed. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.ConditionExpressions.html">Condition expressions</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
        }),
    ),
    ExpressionAttributeNames: z
      .intersection(
        ExpressionAttributeNameMapSchema,
        z
          .any()
          .meta({
            description:
              'One or more substitution tokens for attribute names in an expression. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.ExpressionAttributeNames.html">Expression attribute names</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
          }),
      )
      .exactOptional(),
    ExpressionAttributeValues: z
      .intersection(
        ExpressionAttributeValueMapSchema,
        z
          .any()
          .meta({
            description:
              'One or more values that can be substituted in an expression. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.ConditionExpressions.html">Condition expressions</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
          }),
      )
      .exactOptional(),
    ReturnValuesOnConditionCheckFailure: z
      .intersection(
        ReturnValuesOnConditionCheckFailureSchema,
        z
          .any()
          .meta({
            description:
              'Use <code>ReturnValuesOnConditionCheckFailure</code> to get the item attributes if the <code>ConditionCheck</code> condition fails. For <code>ReturnValuesOnConditionCheckFailure</code>, the valid values are: NONE and ALL_OLD.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a request to perform a check that an item exists or to check the condition of specific attributes of the item.',
  })

export type ConditionCheck = z.infer<typeof ConditionCheckSchema>

export const PutSchema = z
  .object({
    Item: z.intersection(
      PutItemInputAttributeMapSchema,
      z
        .any()
        .meta({
          description:
            "A map of attribute name to attribute values, representing the primary key of the item to be written by <code>PutItem</code>. All of the table's primary key attributes must be specified, and their data types must match those of the table's key schema. If any attributes are present in the item that are part of an index key schema for the table, their types must match the index key schema. ",
        }),
    ),
    TableName: z.intersection(
      TableNameSchema,
      z.any().meta({ description: 'Name of the table in which to write the item.' }),
    ),
    ConditionExpression: z
      .intersection(
        ConditionExpressionSchema,
        z
          .any()
          .meta({
            description:
              'A condition that must be satisfied in order for a conditional update to succeed.',
          }),
      )
      .exactOptional(),
    ExpressionAttributeNames: z
      .intersection(
        ExpressionAttributeNameMapSchema,
        z
          .any()
          .meta({
            description: 'One or more substitution tokens for attribute names in an expression.',
          }),
      )
      .exactOptional(),
    ExpressionAttributeValues: z
      .intersection(
        ExpressionAttributeValueMapSchema,
        z
          .any()
          .meta({ description: 'One or more values that can be substituted in an expression.' }),
      )
      .exactOptional(),
    ReturnValuesOnConditionCheckFailure: z
      .intersection(
        ReturnValuesOnConditionCheckFailureSchema,
        z
          .any()
          .meta({
            description:
              'Use <code>ReturnValuesOnConditionCheckFailure</code> to get the item attributes if the <code>Put</code> condition fails. For <code>ReturnValuesOnConditionCheckFailure</code>, the valid values are: NONE and ALL_OLD.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents a request to perform a <code>PutItem</code> operation.' })

export type Put = z.infer<typeof PutSchema>

export const DeleteSchema = z
  .object({
    Key: z.intersection(
      KeySchema,
      z
        .any()
        .meta({
          description:
            'The primary key of the item to be deleted. Each element consists of an attribute name and a value for that attribute.',
        }),
    ),
    TableName: z.intersection(
      TableNameSchema,
      z.any().meta({ description: 'Name of the table in which the item to be deleted resides.' }),
    ),
    ConditionExpression: z
      .intersection(
        ConditionExpressionSchema,
        z
          .any()
          .meta({
            description:
              'A condition that must be satisfied in order for a conditional delete to succeed.',
          }),
      )
      .exactOptional(),
    ExpressionAttributeNames: z
      .intersection(
        ExpressionAttributeNameMapSchema,
        z
          .any()
          .meta({
            description: 'One or more substitution tokens for attribute names in an expression.',
          }),
      )
      .exactOptional(),
    ExpressionAttributeValues: z
      .intersection(
        ExpressionAttributeValueMapSchema,
        z
          .any()
          .meta({ description: 'One or more values that can be substituted in an expression.' }),
      )
      .exactOptional(),
    ReturnValuesOnConditionCheckFailure: z
      .intersection(
        ReturnValuesOnConditionCheckFailureSchema,
        z
          .any()
          .meta({
            description:
              'Use <code>ReturnValuesOnConditionCheckFailure</code> to get the item attributes if the <code>Delete</code> condition fails. For <code>ReturnValuesOnConditionCheckFailure</code>, the valid values are: NONE and ALL_OLD.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents a request to perform a <code>DeleteItem</code> operation.' })

export type Delete = z.infer<typeof DeleteSchema>

export const UpdateExpressionSchema = z.string()

export type UpdateExpression = z.infer<typeof UpdateExpressionSchema>

export const UpdateSchema = z
  .object({
    Key: z.intersection(
      KeySchema,
      z
        .any()
        .meta({
          description:
            'The primary key of the item to be updated. Each element consists of an attribute name and a value for that attribute.',
        }),
    ),
    UpdateExpression: z.intersection(
      UpdateExpressionSchema,
      z
        .any()
        .meta({
          description:
            'An expression that defines one or more attributes to be updated, the action to be performed on them, and new value(s) for them.',
        }),
    ),
    TableName: z.intersection(
      TableNameSchema,
      z.any().meta({ description: 'Name of the table for the <code>UpdateItem</code> request.' }),
    ),
    ConditionExpression: z
      .intersection(
        ConditionExpressionSchema,
        z
          .any()
          .meta({
            description:
              'A condition that must be satisfied in order for a conditional update to succeed.',
          }),
      )
      .exactOptional(),
    ExpressionAttributeNames: z
      .intersection(
        ExpressionAttributeNameMapSchema,
        z
          .any()
          .meta({
            description: 'One or more substitution tokens for attribute names in an expression.',
          }),
      )
      .exactOptional(),
    ExpressionAttributeValues: z
      .intersection(
        ExpressionAttributeValueMapSchema,
        z
          .any()
          .meta({ description: 'One or more values that can be substituted in an expression.' }),
      )
      .exactOptional(),
    ReturnValuesOnConditionCheckFailure: z
      .intersection(
        ReturnValuesOnConditionCheckFailureSchema,
        z
          .any()
          .meta({
            description:
              'Use <code>ReturnValuesOnConditionCheckFailure</code> to get the item attributes if the <code>Update</code> condition fails. For <code>ReturnValuesOnConditionCheckFailure</code>, the valid values are: NONE and ALL_OLD.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents a request to perform an <code>UpdateItem</code> operation.' })

export type Update = z.infer<typeof UpdateSchema>

export const TransactWriteItemSchema = z
  .object({
    ConditionCheck: z
      .intersection(
        ConditionCheckSchema,
        z.any().meta({ description: 'A request to perform a check item operation.' }),
      )
      .exactOptional(),
    Put: z
      .intersection(
        PutSchema,
        z.any().meta({ description: 'A request to perform a <code>PutItem</code> operation.' }),
      )
      .exactOptional(),
    Delete: z
      .intersection(
        DeleteSchema,
        z.any().meta({ description: 'A request to perform a <code>DeleteItem</code> operation.' }),
      )
      .exactOptional(),
    Update: z
      .intersection(
        UpdateSchema,
        z.any().meta({ description: 'A request to perform an <code>UpdateItem</code> operation.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A list of requests that can perform update, put, delete, or check operations on multiple items in one or more tables atomically.',
  })

export type TransactWriteItem = z.infer<typeof TransactWriteItemSchema>

export const TransactWriteItemListSchema = z.array(TransactWriteItemSchema).min(1).max(100)

export type TransactWriteItemList = z.infer<typeof TransactWriteItemListSchema>

export const TransactWriteItemsInputSchema = z.object({
  TransactItems: z.intersection(
    TransactWriteItemListSchema,
    z
      .any()
      .meta({
        description:
          'An ordered array of up to 100 <code>TransactWriteItem</code> objects, each of which contains a <code>ConditionCheck</code>, <code>Put</code>, <code>Update</code>, or <code>Delete</code> object. These can operate on items in different tables, but the tables must reside in the same Amazon Web Services account and Region, and no two of them can operate on the same item. ',
      }),
  ),
  ReturnConsumedCapacity: ReturnConsumedCapacitySchema.exactOptional(),
  ReturnItemCollectionMetrics: z
    .intersection(
      ReturnItemCollectionMetricsSchema,
      z
        .any()
        .meta({
          description:
            'Determines whether item collection metrics are returned. If set to <code>SIZE</code>, the response includes statistics about item collections (if any), that were modified during the operation and are returned in the response. If set to <code>NONE</code> (the default), no statistics are returned. ',
        }),
    )
    .exactOptional(),
  ClientRequestToken: z
    .intersection(
      ClientRequestTokenSchema,
      z
        .any()
        .meta({
          description:
            '<p>Providing a <code>ClientRequestToken</code> makes the call to <code>TransactWriteItems</code> idempotent, meaning that multiple identical calls have the same effect as one single call.</p> <p>Although multiple identical calls using the same client request token produce the same result on the server (no side effects), the responses to the calls might not be the same. If the <code>ReturnConsumedCapacity</code> parameter is set, then the initial <code>TransactWriteItems</code> call returns the amount of write capacity units consumed in making the changes. Subsequent <code>TransactWriteItems</code> calls with the same client token return the number of read capacity units consumed in reading the item.</p> <p>A client request token is valid for 10 minutes after the first request that uses it is completed. After 10 minutes, any request with the same client token is treated as a new request. Do not resubmit the same request with the same client token for more than 10 minutes, or the result might not be idempotent.</p> <p>If you submit a request with the same client token but a change in other parameters within the 10-minute idempotency window, DynamoDB returns an <code>IdempotentParameterMismatch</code> exception.</p>',
        }),
    )
    .exactOptional(),
})

export type TransactWriteItemsInput = z.infer<typeof TransactWriteItemsInputSchema>

export const TagKeyListSchema = z.array(TagKeyStringSchema)

export type TagKeyList = z.infer<typeof TagKeyListSchema>

export const UntagResourceInputSchema = z.object({
  ResourceArn: z.intersection(
    ResourceArnStringSchema,
    z
      .any()
      .meta({
        description:
          'The DynamoDB resource that the tags will be removed from. This value is an Amazon Resource Name (ARN).',
      }),
  ),
  TagKeys: z.intersection(
    TagKeyListSchema,
    z
      .any()
      .meta({
        description:
          'A list of tag keys. Existing tags of the resource whose keys are members of this list will be removed from the DynamoDB resource.',
      }),
  ),
})

export type UntagResourceInput = z.infer<typeof UntagResourceInputSchema>

export const UpdateContinuousBackupsOutputSchema = z.object({
  ContinuousBackupsDescription: z
    .intersection(
      ContinuousBackupsDescriptionSchema,
      z
        .any()
        .meta({
          description:
            'Represents the continuous backups and point in time recovery settings on the table.',
        }),
    )
    .exactOptional(),
})

export type UpdateContinuousBackupsOutput = z.infer<typeof UpdateContinuousBackupsOutputSchema>

export const PointInTimeRecoverySpecificationSchema = z
  .object({
    PointInTimeRecoveryEnabled: z.intersection(
      BooleanObjectSchema,
      z
        .any()
        .meta({
          description:
            'Indicates whether point in time recovery is enabled (true) or disabled (false) on the table.',
        }),
    ),
  })
  .meta({ description: 'Represents the settings used to enable point in time recovery.' })

export type PointInTimeRecoverySpecification = z.infer<
  typeof PointInTimeRecoverySpecificationSchema
>

export const UpdateContinuousBackupsInputSchema = z.object({
  TableName: z.intersection(
    TableNameSchema,
    z.any().meta({ description: 'The name of the table.' }),
  ),
  PointInTimeRecoverySpecification: z.intersection(
    PointInTimeRecoverySpecificationSchema,
    z.any().meta({ description: 'Represents the settings used to enable point in time recovery.' }),
  ),
})

export type UpdateContinuousBackupsInput = z.infer<typeof UpdateContinuousBackupsInputSchema>

export const UpdateContributorInsightsOutputSchema = z.object({
  TableName: z
    .intersection(TableNameSchema, z.any().meta({ description: 'The name of the table.' }))
    .exactOptional(),
  IndexName: z
    .intersection(
      IndexNameSchema,
      z.any().meta({ description: 'The name of the global secondary index, if applicable.' }),
    )
    .exactOptional(),
  ContributorInsightsStatus: z
    .intersection(
      ContributorInsightsStatusSchema,
      z.any().meta({ description: 'The status of contributor insights' }),
    )
    .exactOptional(),
})

export type UpdateContributorInsightsOutput = z.infer<typeof UpdateContributorInsightsOutputSchema>

export const ContributorInsightsActionSchema = z.enum(['ENABLE', 'DISABLE'])

export type ContributorInsightsAction = z.infer<typeof ContributorInsightsActionSchema>

export const UpdateContributorInsightsInputSchema = z.object({
  TableName: z.intersection(
    TableNameSchema,
    z.any().meta({ description: 'The name of the table.' }),
  ),
  IndexName: z
    .intersection(
      IndexNameSchema,
      z.any().meta({ description: 'The global secondary index name, if applicable.' }),
    )
    .exactOptional(),
  ContributorInsightsAction: z.intersection(
    ContributorInsightsActionSchema,
    z.any().meta({ description: 'Represents the contributor insights action.' }),
  ),
})

export type UpdateContributorInsightsInput = z.infer<typeof UpdateContributorInsightsInputSchema>

export const UpdateGlobalTableOutputSchema = z.object({
  GlobalTableDescription: z
    .intersection(
      GlobalTableDescriptionSchema,
      z.any().meta({ description: 'Contains the details of the global table.' }),
    )
    .exactOptional(),
})

export type UpdateGlobalTableOutput = z.infer<typeof UpdateGlobalTableOutputSchema>

export const CreateReplicaActionSchema = z
  .object({
    RegionName: z.intersection(
      RegionNameSchema,
      z.any().meta({ description: 'The Region of the replica to be added.' }),
    ),
  })
  .meta({ description: 'Represents a replica to be added.' })

export type CreateReplicaAction = z.infer<typeof CreateReplicaActionSchema>

export const DeleteReplicaActionSchema = z
  .object({
    RegionName: z.intersection(
      RegionNameSchema,
      z.any().meta({ description: 'The Region of the replica to be removed.' }),
    ),
  })
  .meta({ description: 'Represents a replica to be removed.' })

export type DeleteReplicaAction = z.infer<typeof DeleteReplicaActionSchema>

export const ReplicaUpdateSchema = z
  .object({
    Create: z
      .intersection(
        CreateReplicaActionSchema,
        z
          .any()
          .meta({
            description:
              'The parameters required for creating a replica on an existing global table.',
          }),
      )
      .exactOptional(),
    Delete: z
      .intersection(
        DeleteReplicaActionSchema,
        z.any().meta({ description: 'The name of the existing replica to be removed.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Represents one of the following:</p> <ul> <li> <p>A new replica to be added to an existing global table.</p> </li> <li> <p>New parameters for an existing replica.</p> </li> <li> <p>An existing replica to be removed from an existing global table.</p> </li> </ul>',
  })

export type ReplicaUpdate = z.infer<typeof ReplicaUpdateSchema>

export const ReplicaUpdateListSchema = z.array(ReplicaUpdateSchema)

export type ReplicaUpdateList = z.infer<typeof ReplicaUpdateListSchema>

export const UpdateGlobalTableInputSchema = z.object({
  GlobalTableName: z.intersection(
    TableNameSchema,
    z.any().meta({ description: 'The global table name.' }),
  ),
  ReplicaUpdates: z.intersection(
    ReplicaUpdateListSchema,
    z
      .any()
      .meta({
        description: 'A list of Regions that should be added or removed from the global table.',
      }),
  ),
})

export type UpdateGlobalTableInput = z.infer<typeof UpdateGlobalTableInputSchema>

export const ReplicaAlreadyExistsExceptionSchema = z.any()

export type ReplicaAlreadyExistsException = z.infer<typeof ReplicaAlreadyExistsExceptionSchema>

export const ReplicaNotFoundExceptionSchema = z.any()

export type ReplicaNotFoundException = z.infer<typeof ReplicaNotFoundExceptionSchema>

export const UpdateGlobalTableSettingsOutputSchema = z.object({
  GlobalTableName: z
    .intersection(TableNameSchema, z.any().meta({ description: 'The name of the global table.' }))
    .exactOptional(),
  ReplicaSettings: z
    .intersection(
      ReplicaSettingsDescriptionListSchema,
      z.any().meta({ description: 'The Region-specific settings for the global table.' }),
    )
    .exactOptional(),
})

export type UpdateGlobalTableSettingsOutput = z.infer<typeof UpdateGlobalTableSettingsOutputSchema>

export const AutoScalingRoleArnSchema = z.string().min(1).max(1600)

export type AutoScalingRoleArn = z.infer<typeof AutoScalingRoleArnSchema>

export const AutoScalingTargetTrackingScalingPolicyConfigurationUpdateSchema = z
  .object({
    DisableScaleIn: z
      .intersection(
        BooleanObjectSchema,
        z
          .any()
          .meta({
            description:
              "Indicates whether scale in by the target tracking policy is disabled. If the value is true, scale in is disabled and the target tracking policy won't remove capacity from the scalable resource. Otherwise, scale in is enabled and the target tracking policy can remove capacity from the scalable resource. The default value is false.",
          }),
      )
      .exactOptional(),
    ScaleInCooldown: z
      .intersection(
        IntegerObjectSchema,
        z
          .any()
          .meta({
            description:
              "The amount of time, in seconds, after a scale in activity completes before another scale in activity can start. The cooldown period is used to block subsequent scale in requests until it has expired. You should scale in conservatively to protect your application's availability. However, if another alarm triggers a scale out policy during the cooldown period after a scale-in, application auto scaling scales out your scalable target immediately. ",
          }),
      )
      .exactOptional(),
    ScaleOutCooldown: z
      .intersection(
        IntegerObjectSchema,
        z
          .any()
          .meta({
            description:
              'The amount of time, in seconds, after a scale out activity completes before another scale out activity can start. While the cooldown period is in effect, the capacity that has been added by the previous scale out event that initiated the cooldown is calculated as part of the desired capacity for the next scale out. You should continuously (but not excessively) scale out.',
          }),
      )
      .exactOptional(),
    TargetValue: z.intersection(
      DoubleObjectSchema,
      z
        .any()
        .meta({
          description:
            'The target value for the metric. The range is 8.515920e-109 to 1.174271e+108 (Base 10) or 2e-360 to 2e360 (Base 2).',
        }),
    ),
  })
  .meta({
    description:
      'Represents the settings of a target tracking scaling policy that will be modified.',
  })

export type AutoScalingTargetTrackingScalingPolicyConfigurationUpdate = z.infer<
  typeof AutoScalingTargetTrackingScalingPolicyConfigurationUpdateSchema
>

export const AutoScalingPolicyUpdateSchema = z
  .object({
    PolicyName: z
      .intersection(
        AutoScalingPolicyNameSchema,
        z.any().meta({ description: 'The name of the scaling policy.' }),
      )
      .exactOptional(),
    TargetTrackingScalingPolicyConfiguration: z.intersection(
      AutoScalingTargetTrackingScalingPolicyConfigurationUpdateSchema,
      z.any().meta({ description: 'Represents a target tracking scaling policy configuration.' }),
    ),
  })
  .meta({ description: 'Represents the auto scaling policy to be modified.' })

export type AutoScalingPolicyUpdate = z.infer<typeof AutoScalingPolicyUpdateSchema>

export const AutoScalingSettingsUpdateSchema = z
  .object({
    MinimumUnits: z
      .intersection(
        PositiveLongObjectSchema,
        z
          .any()
          .meta({
            description:
              'The minimum capacity units that a global table or global secondary index should be scaled down to.',
          }),
      )
      .exactOptional(),
    MaximumUnits: z
      .intersection(
        PositiveLongObjectSchema,
        z
          .any()
          .meta({
            description:
              'The maximum capacity units that a global table or global secondary index should be scaled up to.',
          }),
      )
      .exactOptional(),
    AutoScalingDisabled: z
      .intersection(
        BooleanObjectSchema,
        z
          .any()
          .meta({
            description: 'Disabled auto scaling for this global table or global secondary index.',
          }),
      )
      .exactOptional(),
    AutoScalingRoleArn: z
      .intersection(
        AutoScalingRoleArnSchema,
        z.any().meta({ description: 'Role ARN used for configuring auto scaling policy.' }),
      )
      .exactOptional(),
    ScalingPolicyUpdate: z
      .intersection(
        AutoScalingPolicyUpdateSchema,
        z
          .any()
          .meta({
            description:
              'The scaling policy to apply for scaling target global table or global secondary index capacity units.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents the auto scaling settings to be modified for a global table or global secondary index.',
  })

export type AutoScalingSettingsUpdate = z.infer<typeof AutoScalingSettingsUpdateSchema>

export const GlobalTableGlobalSecondaryIndexSettingsUpdateSchema = z
  .object({
    IndexName: z.intersection(
      IndexNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the global secondary index. The name must be unique among all other indexes on this table.',
        }),
    ),
    ProvisionedWriteCapacityUnits: z
      .intersection(
        PositiveLongObjectSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of writes consumed per second before DynamoDB returns a <code>ThrottlingException.</code> ',
          }),
      )
      .exactOptional(),
    ProvisionedWriteCapacityAutoScalingSettingsUpdate: z
      .intersection(
        AutoScalingSettingsUpdateSchema,
        z
          .any()
          .meta({
            description:
              "Auto scaling settings for managing a global secondary index's write capacity units.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents the settings of a global secondary index for a global table that will be modified.',
  })

export type GlobalTableGlobalSecondaryIndexSettingsUpdate = z.infer<
  typeof GlobalTableGlobalSecondaryIndexSettingsUpdateSchema
>

export const GlobalTableGlobalSecondaryIndexSettingsUpdateListSchema = z
  .array(GlobalTableGlobalSecondaryIndexSettingsUpdateSchema)
  .min(1)
  .max(20)

export type GlobalTableGlobalSecondaryIndexSettingsUpdateList = z.infer<
  typeof GlobalTableGlobalSecondaryIndexSettingsUpdateListSchema
>

export const ReplicaGlobalSecondaryIndexSettingsUpdateSchema = z
  .object({
    IndexName: z.intersection(
      IndexNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the global secondary index. The name must be unique among all other indexes on this table.',
        }),
    ),
    ProvisionedReadCapacityUnits: z
      .intersection(
        PositiveLongObjectSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of strongly consistent reads consumed per second before DynamoDB returns a <code>ThrottlingException</code>.',
          }),
      )
      .exactOptional(),
    ProvisionedReadCapacityAutoScalingSettingsUpdate: z
      .intersection(
        AutoScalingSettingsUpdateSchema,
        z
          .any()
          .meta({
            description:
              "Auto scaling settings for managing a global secondary index replica's read capacity units.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents the settings of a global secondary index for a global table that will be modified.',
  })

export type ReplicaGlobalSecondaryIndexSettingsUpdate = z.infer<
  typeof ReplicaGlobalSecondaryIndexSettingsUpdateSchema
>

export const ReplicaGlobalSecondaryIndexSettingsUpdateListSchema = z
  .array(ReplicaGlobalSecondaryIndexSettingsUpdateSchema)
  .min(1)
  .max(20)

export type ReplicaGlobalSecondaryIndexSettingsUpdateList = z.infer<
  typeof ReplicaGlobalSecondaryIndexSettingsUpdateListSchema
>

export const ReplicaSettingsUpdateSchema = z
  .object({
    RegionName: z.intersection(
      RegionNameSchema,
      z.any().meta({ description: 'The Region of the replica to be added.' }),
    ),
    ReplicaProvisionedReadCapacityUnits: z
      .intersection(
        PositiveLongObjectSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of strongly consistent reads consumed per second before DynamoDB returns a <code>ThrottlingException</code>. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/WorkingWithTables.html#ProvisionedThroughput">Specifying Read and Write Requirements</a> in the <i>Amazon DynamoDB Developer Guide</i>. ',
          }),
      )
      .exactOptional(),
    ReplicaProvisionedReadCapacityAutoScalingSettingsUpdate: z
      .intersection(
        AutoScalingSettingsUpdateSchema,
        z
          .any()
          .meta({
            description:
              "Auto scaling settings for managing a global table replica's read capacity units.",
          }),
      )
      .exactOptional(),
    ReplicaGlobalSecondaryIndexSettingsUpdate: z
      .intersection(
        ReplicaGlobalSecondaryIndexSettingsUpdateListSchema,
        z
          .any()
          .meta({
            description:
              'Represents the settings of a global secondary index for a global table that will be modified.',
          }),
      )
      .exactOptional(),
    ReplicaTableClass: z
      .intersection(
        TableClassSchema,
        z
          .any()
          .meta({
            description:
              "Replica-specific table class. If not specified, uses the source table's table class.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Represents the settings for a global table in a Region that will be modified.',
  })

export type ReplicaSettingsUpdate = z.infer<typeof ReplicaSettingsUpdateSchema>

export const ReplicaSettingsUpdateListSchema = z.array(ReplicaSettingsUpdateSchema).min(1).max(50)

export type ReplicaSettingsUpdateList = z.infer<typeof ReplicaSettingsUpdateListSchema>

export const UpdateGlobalTableSettingsInputSchema = z.object({
  GlobalTableName: z.intersection(
    TableNameSchema,
    z.any().meta({ description: 'The name of the global table' }),
  ),
  GlobalTableBillingMode: z
    .intersection(
      BillingModeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The billing mode of the global table. If <code>GlobalTableBillingMode</code> is not specified, the global table defaults to <code>PROVISIONED</code> capacity billing mode.</p> <ul> <li> <p> <code>PROVISIONED</code> - We recommend using <code>PROVISIONED</code> for predictable workloads. <code>PROVISIONED</code> sets the billing mode to <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.ReadWriteCapacityMode.html#HowItWorks.ProvisionedThroughput.Manual">Provisioned Mode</a>.</p> </li> <li> <p> <code>PAY_PER_REQUEST</code> - We recommend using <code>PAY_PER_REQUEST</code> for unpredictable workloads. <code>PAY_PER_REQUEST</code> sets the billing mode to <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.ReadWriteCapacityMode.html#HowItWorks.OnDemand">On-Demand Mode</a>. </p> </li> </ul>',
        }),
    )
    .exactOptional(),
  GlobalTableProvisionedWriteCapacityUnits: z
    .intersection(
      PositiveLongObjectSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of writes consumed per second before DynamoDB returns a <code>ThrottlingException.</code> ',
        }),
    )
    .exactOptional(),
  GlobalTableProvisionedWriteCapacityAutoScalingSettingsUpdate: z
    .intersection(
      AutoScalingSettingsUpdateSchema,
      z
        .any()
        .meta({
          description:
            'Auto scaling settings for managing provisioned write capacity for the global table.',
        }),
    )
    .exactOptional(),
  GlobalTableGlobalSecondaryIndexSettingsUpdate: z
    .intersection(
      GlobalTableGlobalSecondaryIndexSettingsUpdateListSchema,
      z
        .any()
        .meta({
          description:
            'Represents the settings of a global secondary index for a global table that will be modified.',
        }),
    )
    .exactOptional(),
  ReplicaSettingsUpdate: z
    .intersection(
      ReplicaSettingsUpdateListSchema,
      z
        .any()
        .meta({
          description:
            'Represents the settings for a global table in a Region that will be modified.',
        }),
    )
    .exactOptional(),
})

export type UpdateGlobalTableSettingsInput = z.infer<typeof UpdateGlobalTableSettingsInputSchema>

export const IndexNotFoundExceptionSchema = z.any()

export type IndexNotFoundException = z.infer<typeof IndexNotFoundExceptionSchema>

export const UpdateItemOutputSchema = z
  .object({
    Attributes: z
      .intersection(
        AttributeMapSchema,
        z
          .any()
          .meta({
            description:
              '<p>A map of attribute values as they appear before or after the <code>UpdateItem</code> operation, as determined by the <code>ReturnValues</code> parameter.</p> <p>The <code>Attributes</code> map is only present if the update was successful and <code>ReturnValues</code> was specified as something other than <code>NONE</code> in the request. Each element represents one attribute.</p>',
          }),
      )
      .exactOptional(),
    ConsumedCapacity: z
      .intersection(
        ConsumedCapacitySchema,
        z
          .any()
          .meta({
            description:
              'The capacity units consumed by the <code>UpdateItem</code> operation. The data returned includes the total provisioned throughput consumed, along with statistics for the table and any indexes involved in the operation. <code>ConsumedCapacity</code> is only returned if the <code>ReturnConsumedCapacity</code> parameter was specified. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/ProvisionedThroughput.html#ItemSizeCalculations.Reads">Provisioned Throughput</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
          }),
      )
      .exactOptional(),
    ItemCollectionMetrics: z
      .intersection(
        ItemCollectionMetricsSchema,
        z
          .any()
          .meta({
            description:
              '<p>Information about item collections, if any, that were affected by the <code>UpdateItem</code> operation. <code>ItemCollectionMetrics</code> is only returned if the <code>ReturnItemCollectionMetrics</code> parameter was specified. If the table does not have any local secondary indexes, this information is not returned in the response.</p> <p>Each <code>ItemCollectionMetrics</code> element consists of:</p> <ul> <li> <p> <code>ItemCollectionKey</code> - The partition key value of the item collection. This is the same as the partition key value of the item itself.</p> </li> <li> <p> <code>SizeEstimateRangeGB</code> - An estimate of item collection size, in gigabytes. This value is a two-element array containing a lower bound and an upper bound for the estimate. The estimate includes the size of all the items in the table, plus the size of all attributes projected into all of the local secondary indexes on that table. Use this estimate to measure whether a local secondary index is approaching its size limit.</p> <p>The estimate is subject to change over time; therefore, do not rely on the precision or accuracy of the estimate.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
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
  })

export type UpdateItemOutput = z.infer<typeof UpdateItemOutputSchema>

export const AttributeActionSchema = z.enum(['ADD', 'PUT', 'DELETE'])

export type AttributeAction = z.infer<typeof AttributeActionSchema>

export const AttributeValueUpdateSchema = z
  .object({
    Value: z
      .intersection(
        AttributeValueSchema,
        z
          .any()
          .meta({
            description:
              '<p>Represents the data for an attribute.</p> <p>Each attribute value is described as a name-value pair. The name is the data type, and the value is the data itself.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.NamingRulesDataTypes.html#HowItWorks.DataTypes">Data Types</a> in the <i>Amazon DynamoDB Developer Guide</i>. </p>',
          }),
      )
      .exactOptional(),
    Action: z
      .intersection(
        AttributeActionSchema,
        z
          .any()
          .meta({
            description:
              "<p>Specifies how to perform the update. Valid values are <code>PUT</code> (default), <code>DELETE</code>, and <code>ADD</code>. The behavior depends on whether the specified primary key already exists in the table.</p> <p> <b>If an item with the specified <i>Key</i> is found in the table:</b> </p> <ul> <li> <p> <code>PUT</code> - Adds the specified attribute to the item. If the attribute already exists, it is replaced by the new value. </p> </li> <li> <p> <code>DELETE</code> - If no value is specified, the attribute and its value are removed from the item. The data type of the specified value must match the existing value's data type.</p> <p>If a <i>set</i> of values is specified, then those values are subtracted from the old set. For example, if the attribute value was the set <code>[a,b,c]</code> and the <code>DELETE</code> action specified <code>[a,c]</code>, then the final attribute value would be <code>[b]</code>. Specifying an empty set is an error.</p> </li> <li> <p> <code>ADD</code> - If the attribute does not already exist, then the attribute and its values are added to the item. If the attribute does exist, then the behavior of <code>ADD</code> depends on the data type of the attribute:</p> <ul> <li> <p>If the existing attribute is a number, and if <code>Value</code> is also a number, then the <code>Value</code> is mathematically added to the existing attribute. If <code>Value</code> is a negative number, then it is subtracted from the existing attribute.</p> <note> <p> If you use <code>ADD</code> to increment or decrement a number value for an item that doesn't exist before the update, DynamoDB uses 0 as the initial value.</p> <p>In addition, if you use <code>ADD</code> to update an existing item, and intend to increment or decrement an attribute value which does not yet exist, DynamoDB uses <code>0</code> as the initial value. For example, suppose that the item you want to update does not yet have an attribute named <i>itemcount</i>, but you decide to <code>ADD</code> the number <code>3</code> to this attribute anyway, even though it currently does not exist. DynamoDB will create the <i>itemcount</i> attribute, set its initial value to <code>0</code>, and finally add <code>3</code> to it. The result will be a new <i>itemcount</i> attribute in the item, with a value of <code>3</code>.</p> </note> </li> <li> <p>If the existing data type is a set, and if the <code>Value</code> is also a set, then the <code>Value</code> is added to the existing set. (This is a <i>set</i> operation, not mathematical addition.) For example, if the attribute value was the set <code>[1,2]</code>, and the <code>ADD</code> action specified <code>[3]</code>, then the final attribute value would be <code>[1,2,3]</code>. An error occurs if an Add action is specified for a set attribute and the attribute type specified does not match the existing set type. </p> <p>Both sets must have the same primitive data type. For example, if the existing data type is a set of strings, the <code>Value</code> must also be a set of strings. The same holds true for number sets and binary sets.</p> </li> </ul> <p>This action is only valid for an existing attribute whose data type is number or is a set. Do not use <code>ADD</code> for any other data types.</p> </li> </ul> <p> <b>If no item with the specified <i>Key</i> is found:</b> </p> <ul> <li> <p> <code>PUT</code> - DynamoDB creates a new item with the specified primary key, and then adds the attribute. </p> </li> <li> <p> <code>DELETE</code> - Nothing happens; there is no attribute to delete.</p> </li> <li> <p> <code>ADD</code> - DynamoDB creates a new item with the supplied primary key and number (or set) for the attribute value. The only data types allowed are number, number set, string set or binary set.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>For the <code>UpdateItem</code> operation, represents the attributes to be modified, the action to perform on each, and the new value for each.</p> <note> <p>You cannot use <code>UpdateItem</code> to update any primary key attributes. Instead, you will need to delete the item, and then use <code>PutItem</code> to create a new item with new attributes.</p> </note> <p>Attribute values cannot be null; string and binary type attributes must have lengths greater than zero; and set type attributes must not be empty. Requests with empty values will be rejected with a <code>ValidationException</code> exception.</p>',
  })

export type AttributeValueUpdate = z.infer<typeof AttributeValueUpdateSchema>

export const AttributeUpdatesSchema = z.record(z.string(), AttributeValueUpdateSchema)

export type AttributeUpdates = z.infer<typeof AttributeUpdatesSchema>

export const UpdateItemInputSchema = z
  .object({
    TableName: z.intersection(
      TableNameSchema,
      z.any().meta({ description: 'The name of the table containing the item to update.' }),
    ),
    Key: z.intersection(
      KeySchema,
      z
        .any()
        .meta({
          description:
            '<p>The primary key of the item to be updated. Each element consists of an attribute name and a value for that attribute.</p> <p>For the primary key, you must provide all of the attributes. For example, with a simple primary key, you only need to provide a value for the partition key. For a composite primary key, you must provide values for both the partition key and the sort key.</p>',
        }),
    ),
    AttributeUpdates: z
      .intersection(
        AttributeUpdatesSchema,
        z
          .any()
          .meta({
            description:
              'This is a legacy parameter. Use <code>UpdateExpression</code> instead. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/LegacyConditionalParameters.AttributeUpdates.html">AttributeUpdates</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
          }),
      )
      .exactOptional(),
    Expected: z
      .intersection(
        ExpectedAttributeMapSchema,
        z
          .any()
          .meta({
            description:
              'This is a legacy parameter. Use <code>ConditionExpression</code> instead. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/LegacyConditionalParameters.Expected.html">Expected</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
          }),
      )
      .exactOptional(),
    ConditionalOperator: z
      .intersection(
        ConditionalOperatorSchema,
        z
          .any()
          .meta({
            description:
              'This is a legacy parameter. Use <code>ConditionExpression</code> instead. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/LegacyConditionalParameters.ConditionalOperator.html">ConditionalOperator</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
          }),
      )
      .exactOptional(),
    ReturnValues: z
      .intersection(
        ReturnValueSchema,
        z
          .any()
          .meta({
            description:
              '<p>Use <code>ReturnValues</code> if you want to get the item attributes as they appear before or after they are successfully updated. For <code>UpdateItem</code>, the valid values are:</p> <ul> <li> <p> <code>NONE</code> - If <code>ReturnValues</code> is not specified, or if its value is <code>NONE</code>, then nothing is returned. (This setting is the default for <code>ReturnValues</code>.)</p> </li> <li> <p> <code>ALL_OLD</code> - Returns all of the attributes of the item, as they appeared before the UpdateItem operation.</p> </li> <li> <p> <code>UPDATED_OLD</code> - Returns only the updated attributes, as they appeared before the UpdateItem operation.</p> </li> <li> <p> <code>ALL_NEW</code> - Returns all of the attributes of the item, as they appear after the UpdateItem operation.</p> </li> <li> <p> <code>UPDATED_NEW</code> - Returns only the updated attributes, as they appear after the UpdateItem operation.</p> </li> </ul> <p>There is no additional cost associated with requesting a return value aside from the small network and processing overhead of receiving a larger response. No read capacity units are consumed.</p> <p>The values returned are strongly consistent.</p>',
          }),
      )
      .exactOptional(),
    ReturnConsumedCapacity: ReturnConsumedCapacitySchema.exactOptional(),
    ReturnItemCollectionMetrics: z
      .intersection(
        ReturnItemCollectionMetricsSchema,
        z
          .any()
          .meta({
            description:
              'Determines whether item collection metrics are returned. If set to <code>SIZE</code>, the response includes statistics about item collections, if any, that were modified during the operation are returned in the response. If set to <code>NONE</code> (the default), no statistics are returned.',
          }),
      )
      .exactOptional(),
    UpdateExpression: z
      .intersection(
        UpdateExpressionSchema,
        z
          .any()
          .meta({
            description:
              "<p>An expression that defines one or more attributes to be updated, the action to be performed on them, and new values for them.</p> <p>The following action values are available for <code>UpdateExpression</code>.</p> <ul> <li> <p> <code>SET</code> - Adds one or more attributes and values to an item. If any of these attributes already exist, they are replaced by the new values. You can also use <code>SET</code> to add or subtract from an attribute that is of type Number. For example: <code>SET myNum = myNum + :val</code> </p> <p> <code>SET</code> supports the following functions:</p> <ul> <li> <p> <code>if_not_exists (path, operand)</code> - if the item does not contain an attribute at the specified path, then <code>if_not_exists</code> evaluates to operand; otherwise, it evaluates to path. You can use this function to avoid overwriting an attribute that may already be present in the item.</p> </li> <li> <p> <code>list_append (operand, operand)</code> - evaluates to a list with a new element added to it. You can append the new element to the start or the end of the list by reversing the order of the operands.</p> </li> </ul> <p>These function names are case-sensitive.</p> </li> <li> <p> <code>REMOVE</code> - Removes one or more attributes from an item.</p> </li> <li> <p> <code>ADD</code> - Adds the specified value to the item, if the attribute does not already exist. If the attribute does exist, then the behavior of <code>ADD</code> depends on the data type of the attribute:</p> <ul> <li> <p>If the existing attribute is a number, and if <code>Value</code> is also a number, then <code>Value</code> is mathematically added to the existing attribute. If <code>Value</code> is a negative number, then it is subtracted from the existing attribute.</p> <note> <p>If you use <code>ADD</code> to increment or decrement a number value for an item that doesn't exist before the update, DynamoDB uses <code>0</code> as the initial value.</p> <p>Similarly, if you use <code>ADD</code> for an existing item to increment or decrement an attribute value that doesn't exist before the update, DynamoDB uses <code>0</code> as the initial value. For example, suppose that the item you want to update doesn't have an attribute named <code>itemcount</code>, but you decide to <code>ADD</code> the number <code>3</code> to this attribute anyway. DynamoDB will create the <code>itemcount</code> attribute, set its initial value to <code>0</code>, and finally add <code>3</code> to it. The result will be a new <code>itemcount</code> attribute in the item, with a value of <code>3</code>.</p> </note> </li> <li> <p>If the existing data type is a set and if <code>Value</code> is also a set, then <code>Value</code> is added to the existing set. For example, if the attribute value is the set <code>[1,2]</code>, and the <code>ADD</code> action specified <code>[3]</code>, then the final attribute value is <code>[1,2,3]</code>. An error occurs if an <code>ADD</code> action is specified for a set attribute and the attribute type specified does not match the existing set type. </p> <p>Both sets must have the same primitive data type. For example, if the existing data type is a set of strings, the <code>Value</code> must also be a set of strings.</p> </li> </ul> <important> <p>The <code>ADD</code> action only supports Number and set data types. In addition, <code>ADD</code> can only be used on top-level attributes, not nested attributes.</p> </important> </li> <li> <p> <code>DELETE</code> - Deletes an element from a set.</p> <p>If a set of values is specified, then those values are subtracted from the old set. For example, if the attribute value was the set <code>[a,b,c]</code> and the <code>DELETE</code> action specifies <code>[a,c]</code>, then the final attribute value is <code>[b]</code>. Specifying an empty set is an error.</p> <important> <p>The <code>DELETE</code> action only supports set data types. In addition, <code>DELETE</code> can only be used on top-level attributes, not nested attributes.</p> </important> </li> </ul> <p>You can have many actions in a single expression, such as the following: <code>SET a=:value1, b=:value2 DELETE :value3, :value4, :value5</code> </p> <p>For more information on update expressions, see <a href=\"https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.Modifying.html\">Modifying Items and Attributes</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>",
          }),
      )
      .exactOptional(),
    ConditionExpression: z
      .intersection(
        ConditionExpressionSchema,
        z
          .any()
          .meta({
            description:
              '<p>A condition that must be satisfied in order for a conditional update to succeed.</p> <p>An expression can contain any of the following:</p> <ul> <li> <p>Functions: <code>attribute_exists | attribute_not_exists | attribute_type | contains | begins_with | size</code> </p> <p>These function names are case-sensitive.</p> </li> <li> <p>Comparison operators: <code>= | &lt;&gt; | &lt; | &gt; | &lt;= | &gt;= | BETWEEN | IN </code> </p> </li> <li> <p> Logical operators: <code>AND | OR | NOT</code> </p> </li> </ul> <p>For more information about condition expressions, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.SpecifyingConditions.html">Specifying Conditions</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    ExpressionAttributeNames: z
      .intersection(
        ExpressionAttributeNameMapSchema,
        z
          .any()
          .meta({
            description:
              '<p>One or more substitution tokens for attribute names in an expression. The following are some use cases for using <code>ExpressionAttributeNames</code>:</p> <ul> <li> <p>To access an attribute whose name conflicts with a DynamoDB reserved word.</p> </li> <li> <p>To create a placeholder for repeating occurrences of an attribute name in an expression.</p> </li> <li> <p>To prevent special characters in an attribute name from being misinterpreted in an expression.</p> </li> </ul> <p>Use the <b>#</b> character in an expression to dereference an attribute name. For example, consider the following attribute name:</p> <ul> <li> <p> <code>Percentile</code> </p> </li> </ul> <p>The name of this attribute conflicts with a reserved word, so it cannot be used directly in an expression. (For the complete list of reserved words, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/ReservedWords.html">Reserved Words</a> in the <i>Amazon DynamoDB Developer Guide</i>.) To work around this, you could specify the following for <code>ExpressionAttributeNames</code>:</p> <ul> <li> <p> <code>{"#P":"Percentile"}</code> </p> </li> </ul> <p>You could then use this substitution in an expression, as in this example:</p> <ul> <li> <p> <code>#P = :val</code> </p> </li> </ul> <note> <p>Tokens that begin with the <b>:</b> character are <i>expression attribute values</i>, which are placeholders for the actual value at runtime.</p> </note> <p>For more information about expression attribute names, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.AccessingItemAttributes.html">Specifying Item Attributes</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    ExpressionAttributeValues: z
      .intersection(
        ExpressionAttributeValueMapSchema,
        z
          .any()
          .meta({
            description:
              '<p>One or more values that can be substituted in an expression.</p> <p>Use the <b>:</b> (colon) character in an expression to dereference an attribute value. For example, suppose that you wanted to check whether the value of the <code>ProductStatus</code> attribute was one of the following: </p> <p> <code>Available | Backordered | Discontinued</code> </p> <p>You would first need to specify <code>ExpressionAttributeValues</code> as follows:</p> <p> <code>{ ":avail":{"S":"Available"}, ":back":{"S":"Backordered"}, ":disc":{"S":"Discontinued"} }</code> </p> <p>You could then use these values in an expression, such as this:</p> <p> <code>ProductStatus IN (:avail, :back, :disc)</code> </p> <p>For more information on expression attribute values, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.SpecifyingConditions.html">Condition Expressions</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    ReturnValuesOnConditionCheckFailure: z
      .intersection(
        ReturnValuesOnConditionCheckFailureSchema,
        z
          .any()
          .meta({
            description:
              '<p>An optional parameter that returns the item attributes for an <code>UpdateItem</code> operation that failed a condition check.</p> <p>There is no additional cost associated with requesting a return value aside from the small network and processing overhead of receiving a larger response. No read capacity units are consumed.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the input of an <code>UpdateItem</code> operation.' })

export type UpdateItemInput = z.infer<typeof UpdateItemInputSchema>

export const UpdateTableOutputSchema = z
  .object({
    TableDescription: z
      .intersection(
        TableDescriptionSchema,
        z.any().meta({ description: 'Represents the properties of the table.' }),
      )
      .exactOptional(),
  })
  .meta({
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
  })

export type UpdateTableOutput = z.infer<typeof UpdateTableOutputSchema>

export const UpdateGlobalSecondaryIndexActionSchema = z
  .object({
    IndexName: z.intersection(
      IndexNameSchema,
      z.any().meta({ description: 'The name of the global secondary index to be updated.' }),
    ),
    ProvisionedThroughput: z.intersection(
      ProvisionedThroughputSchema,
      z
        .any()
        .meta({
          description:
            '<p>Represents the provisioned throughput settings for the specified global secondary index.</p> <p>For current minimum and maximum provisioned throughput values, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Limits.html">Service, Account, and Table Quotas</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
        }),
    ),
  })
  .meta({
    description:
      'Represents the new provisioned throughput settings to be applied to a global secondary index.',
  })

export type UpdateGlobalSecondaryIndexAction = z.infer<
  typeof UpdateGlobalSecondaryIndexActionSchema
>

export const CreateGlobalSecondaryIndexActionSchema = z
  .object({
    IndexName: z.intersection(
      IndexNameSchema,
      z.any().meta({ description: 'The name of the global secondary index to be created.' }),
    ),
    KeySchema: z.intersection(
      KeySchemaSchema,
      z.any().meta({ description: 'The key schema for the global secondary index.' }),
    ),
    Projection: z.intersection(
      ProjectionSchema,
      z
        .any()
        .meta({
          description:
            'Represents attributes that are copied (projected) from the table into an index. These are in addition to the primary key attributes and index key attributes, which are automatically projected.',
        }),
    ),
    ProvisionedThroughput: z
      .intersection(
        ProvisionedThroughputSchema,
        z
          .any()
          .meta({
            description:
              '<p>Represents the provisioned throughput settings for the specified global secondary index.</p> <p>For current minimum and maximum provisioned throughput values, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Limits.html">Service, Account, and Table Quotas</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Represents a new global secondary index to be added to an existing table.',
  })

export type CreateGlobalSecondaryIndexAction = z.infer<
  typeof CreateGlobalSecondaryIndexActionSchema
>

export const DeleteGlobalSecondaryIndexActionSchema = z
  .object({
    IndexName: z.intersection(
      IndexNameSchema,
      z.any().meta({ description: 'The name of the global secondary index to be deleted.' }),
    ),
  })
  .meta({
    description: 'Represents a global secondary index to be deleted from an existing table.',
  })

export type DeleteGlobalSecondaryIndexAction = z.infer<
  typeof DeleteGlobalSecondaryIndexActionSchema
>

export const GlobalSecondaryIndexUpdateSchema = z
  .object({
    Update: z
      .intersection(
        UpdateGlobalSecondaryIndexActionSchema,
        z
          .any()
          .meta({
            description:
              'The name of an existing global secondary index, along with new provisioned throughput settings to be applied to that index.',
          }),
      )
      .exactOptional(),
    Create: z
      .intersection(
        CreateGlobalSecondaryIndexActionSchema,
        z
          .any()
          .meta({
            description:
              '<p>The parameters required for creating a global secondary index on an existing table:</p> <ul> <li> <p> <code>IndexName </code> </p> </li> <li> <p> <code>KeySchema </code> </p> </li> <li> <p> <code>AttributeDefinitions </code> </p> </li> <li> <p> <code>Projection </code> </p> </li> <li> <p> <code>ProvisionedThroughput </code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    Delete: z
      .intersection(
        DeleteGlobalSecondaryIndexActionSchema,
        z
          .any()
          .meta({ description: 'The name of an existing global secondary index to be removed.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Represents one of the following:</p> <ul> <li> <p>A new global secondary index to be added to an existing table.</p> </li> <li> <p>New provisioned throughput parameters for an existing global secondary index.</p> </li> <li> <p>An existing global secondary index to be removed from an existing table.</p> </li> </ul>',
  })

export type GlobalSecondaryIndexUpdate = z.infer<typeof GlobalSecondaryIndexUpdateSchema>

export const GlobalSecondaryIndexUpdateListSchema = z.array(GlobalSecondaryIndexUpdateSchema)

export type GlobalSecondaryIndexUpdateList = z.infer<typeof GlobalSecondaryIndexUpdateListSchema>

export const ReplicaGlobalSecondaryIndexSchema = z
  .object({
    IndexName: z.intersection(
      IndexNameSchema,
      z.any().meta({ description: 'The name of the global secondary index.' }),
    ),
    ProvisionedThroughputOverride: z
      .intersection(
        ProvisionedThroughputOverrideSchema,
        z
          .any()
          .meta({
            description:
              "Replica table GSI-specific provisioned throughput. If not specified, uses the source table GSI's read capacity settings.",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the properties of a replica global secondary index.' })

export type ReplicaGlobalSecondaryIndex = z.infer<typeof ReplicaGlobalSecondaryIndexSchema>

export const ReplicaGlobalSecondaryIndexListSchema = z
  .array(ReplicaGlobalSecondaryIndexSchema)
  .min(1)

export type ReplicaGlobalSecondaryIndexList = z.infer<typeof ReplicaGlobalSecondaryIndexListSchema>

export const CreateReplicationGroupMemberActionSchema = z
  .object({
    RegionName: z.intersection(
      RegionNameSchema,
      z.any().meta({ description: 'The Region where the new replica will be created.' }),
    ),
    KMSMasterKeyId: z
      .intersection(
        KMSMasterKeyIdSchema,
        z
          .any()
          .meta({
            description:
              'The KMS key that should be used for KMS encryption in the new replica. To specify a key, use its key ID, Amazon Resource Name (ARN), alias name, or alias ARN. Note that you should only provide this parameter if the key is different from the default DynamoDB KMS key <code>alias/aws/dynamodb</code>.',
          }),
      )
      .exactOptional(),
    ProvisionedThroughputOverride: z
      .intersection(
        ProvisionedThroughputOverrideSchema,
        z
          .any()
          .meta({
            description:
              "Replica-specific provisioned throughput. If not specified, uses the source table's provisioned throughput settings.",
          }),
      )
      .exactOptional(),
    GlobalSecondaryIndexes: z
      .intersection(
        ReplicaGlobalSecondaryIndexListSchema,
        z.any().meta({ description: 'Replica-specific global secondary index settings.' }),
      )
      .exactOptional(),
    TableClassOverride: z
      .intersection(
        TableClassSchema,
        z
          .any()
          .meta({
            description:
              "Replica-specific table class. If not specified, uses the source table's table class.",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents a replica to be created.' })

export type CreateReplicationGroupMemberAction = z.infer<
  typeof CreateReplicationGroupMemberActionSchema
>

export const UpdateReplicationGroupMemberActionSchema = z
  .object({
    RegionName: z.intersection(
      RegionNameSchema,
      z.any().meta({ description: 'The Region where the replica exists.' }),
    ),
    KMSMasterKeyId: z
      .intersection(
        KMSMasterKeyIdSchema,
        z
          .any()
          .meta({
            description:
              'The KMS key of the replica that should be used for KMS encryption. To specify a key, use its key ID, Amazon Resource Name (ARN), alias name, or alias ARN. Note that you should only provide this parameter if the key is different from the default DynamoDB KMS key <code>alias/aws/dynamodb</code>.',
          }),
      )
      .exactOptional(),
    ProvisionedThroughputOverride: z
      .intersection(
        ProvisionedThroughputOverrideSchema,
        z
          .any()
          .meta({
            description:
              "Replica-specific provisioned throughput. If not specified, uses the source table's provisioned throughput settings.",
          }),
      )
      .exactOptional(),
    GlobalSecondaryIndexes: z
      .intersection(
        ReplicaGlobalSecondaryIndexListSchema,
        z.any().meta({ description: 'Replica-specific global secondary index settings.' }),
      )
      .exactOptional(),
    TableClassOverride: z
      .intersection(
        TableClassSchema,
        z
          .any()
          .meta({
            description:
              "Replica-specific table class. If not specified, uses the source table's table class.",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents a replica to be modified.' })

export type UpdateReplicationGroupMemberAction = z.infer<
  typeof UpdateReplicationGroupMemberActionSchema
>

export const DeleteReplicationGroupMemberActionSchema = z
  .object({
    RegionName: z.intersection(
      RegionNameSchema,
      z.any().meta({ description: 'The Region where the replica exists.' }),
    ),
  })
  .meta({ description: 'Represents a replica to be deleted.' })

export type DeleteReplicationGroupMemberAction = z.infer<
  typeof DeleteReplicationGroupMemberActionSchema
>

export const ReplicationGroupUpdateSchema = z
  .object({
    Create: z
      .intersection(
        CreateReplicationGroupMemberActionSchema,
        z
          .any()
          .meta({ description: 'The parameters required for creating a replica for the table.' }),
      )
      .exactOptional(),
    Update: z
      .intersection(
        UpdateReplicationGroupMemberActionSchema,
        z
          .any()
          .meta({ description: 'The parameters required for updating a replica for the table.' }),
      )
      .exactOptional(),
    Delete: z
      .intersection(
        DeleteReplicationGroupMemberActionSchema,
        z
          .any()
          .meta({ description: 'The parameters required for deleting a replica for the table.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Represents one of the following:</p> <ul> <li> <p>A new replica to be added to an existing regional table or global table. This request invokes the <code>CreateTableReplica</code> action in the destination Region.</p> </li> <li> <p>New parameters for an existing replica. This request invokes the <code>UpdateTable</code> action in the destination Region.</p> </li> <li> <p>An existing replica to be deleted. The request invokes the <code>DeleteTableReplica</code> action in the destination Region, deleting the replica and all if its items in the destination Region.</p> </li> </ul> <note> <p>When you manually remove a table or global table replica, you do not automatically remove any associated scalable targets, scaling policies, or CloudWatch alarms.</p> </note>',
  })

export type ReplicationGroupUpdate = z.infer<typeof ReplicationGroupUpdateSchema>

export const ReplicationGroupUpdateListSchema = z.array(ReplicationGroupUpdateSchema).min(1)

export type ReplicationGroupUpdateList = z.infer<typeof ReplicationGroupUpdateListSchema>

export const UpdateTableInputSchema = z
  .object({
    AttributeDefinitions: z
      .intersection(
        AttributeDefinitionsSchema,
        z
          .any()
          .meta({
            description:
              'An array of attributes that describe the key schema for the table and indexes. If you are adding a new global secondary index to the table, <code>AttributeDefinitions</code> must include the key element(s) of the new index.',
          }),
      )
      .exactOptional(),
    TableName: z.intersection(
      TableNameSchema,
      z.any().meta({ description: 'The name of the table to be updated.' }),
    ),
    BillingMode: z
      .intersection(
        BillingModeSchema,
        z
          .any()
          .meta({
            description:
              '<p>Controls how you are charged for read and write throughput and how you manage capacity. When switching from pay-per-request to provisioned capacity, initial provisioned capacity values must be set. The initial provisioned capacity values are estimated based on the consumed read and write capacity of your table and global secondary indexes over the past 30 minutes.</p> <ul> <li> <p> <code>PROVISIONED</code> - We recommend using <code>PROVISIONED</code> for predictable workloads. <code>PROVISIONED</code> sets the billing mode to <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.ReadWriteCapacityMode.html#HowItWorks.ProvisionedThroughput.Manual">Provisioned Mode</a>.</p> </li> <li> <p> <code>PAY_PER_REQUEST</code> - We recommend using <code>PAY_PER_REQUEST</code> for unpredictable workloads. <code>PAY_PER_REQUEST</code> sets the billing mode to <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.ReadWriteCapacityMode.html#HowItWorks.OnDemand">On-Demand Mode</a>. </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    ProvisionedThroughput: z
      .intersection(
        ProvisionedThroughputSchema,
        z
          .any()
          .meta({
            description:
              'The new provisioned throughput settings for the specified table or index.',
          }),
      )
      .exactOptional(),
    GlobalSecondaryIndexUpdates: z
      .intersection(
        GlobalSecondaryIndexUpdateListSchema,
        z
          .any()
          .meta({
            description:
              '<p>An array of one or more global secondary indexes for the table. For each index in the array, you can request one action:</p> <ul> <li> <p> <code>Create</code> - add a new global secondary index to the table.</p> </li> <li> <p> <code>Update</code> - modify the provisioned throughput settings of an existing global secondary index.</p> </li> <li> <p> <code>Delete</code> - remove a global secondary index from the table.</p> </li> </ul> <p>You can create or delete only one global secondary index per <code>UpdateTable</code> operation.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/GSI.OnlineOps.html">Managing Global Secondary Indexes</a> in the <i>Amazon DynamoDB Developer Guide</i>. </p>',
          }),
      )
      .exactOptional(),
    StreamSpecification: z
      .intersection(
        StreamSpecificationSchema,
        z
          .any()
          .meta({
            description:
              "<p>Represents the DynamoDB Streams configuration for the table.</p> <note> <p>You receive a <code>ResourceInUseException</code> if you try to enable a stream on a table that already has a stream, or if you try to disable a stream on a table that doesn't have a stream.</p> </note>",
          }),
      )
      .exactOptional(),
    SSESpecification: z
      .intersection(
        SSESpecificationSchema,
        z
          .any()
          .meta({
            description: 'The new server-side encryption settings for the specified table.',
          }),
      )
      .exactOptional(),
    ReplicaUpdates: z
      .intersection(
        ReplicationGroupUpdateListSchema,
        z
          .any()
          .meta({
            description:
              '<p>A list of replica update actions (create, delete, or update) for the table.</p> <note> <p>This property only applies to <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/globaltables.V2.html">Version 2019.11.21 (Current)</a> of global tables. </p> </note>',
          }),
      )
      .exactOptional(),
    TableClass: z
      .intersection(
        TableClassSchema,
        z
          .any()
          .meta({
            description:
              'The table class of the table to be updated. Valid values are <code>STANDARD</code> and <code>STANDARD_INFREQUENT_ACCESS</code>.',
          }),
      )
      .exactOptional(),
    DeletionProtectionEnabled: z
      .intersection(
        DeletionProtectionEnabledSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether deletion protection is to be enabled (true) or disabled (false) on the table.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the input of an <code>UpdateTable</code> operation.' })

export type UpdateTableInput = z.infer<typeof UpdateTableInputSchema>

export const UpdateTableReplicaAutoScalingOutputSchema = z.object({
  TableAutoScalingDescription: z
    .intersection(
      TableAutoScalingDescriptionSchema,
      z
        .any()
        .meta({
          description:
            'Returns information about the auto scaling settings of a table with replicas.',
        }),
    )
    .exactOptional(),
})

export type UpdateTableReplicaAutoScalingOutput = z.infer<
  typeof UpdateTableReplicaAutoScalingOutputSchema
>

export const GlobalSecondaryIndexAutoScalingUpdateSchema = z
  .object({
    IndexName: z
      .intersection(
        IndexNameSchema,
        z.any().meta({ description: 'The name of the global secondary index.' }),
      )
      .exactOptional(),
    ProvisionedWriteCapacityAutoScalingUpdate: AutoScalingSettingsUpdateSchema.exactOptional(),
  })
  .meta({
    description:
      'Represents the auto scaling settings of a global secondary index for a global table that will be modified.',
  })

export type GlobalSecondaryIndexAutoScalingUpdate = z.infer<
  typeof GlobalSecondaryIndexAutoScalingUpdateSchema
>

export const GlobalSecondaryIndexAutoScalingUpdateListSchema = z
  .array(GlobalSecondaryIndexAutoScalingUpdateSchema)
  .min(1)

export type GlobalSecondaryIndexAutoScalingUpdateList = z.infer<
  typeof GlobalSecondaryIndexAutoScalingUpdateListSchema
>

export const ReplicaGlobalSecondaryIndexAutoScalingUpdateSchema = z
  .object({
    IndexName: z
      .intersection(
        IndexNameSchema,
        z.any().meta({ description: 'The name of the global secondary index.' }),
      )
      .exactOptional(),
    ProvisionedReadCapacityAutoScalingUpdate: AutoScalingSettingsUpdateSchema.exactOptional(),
  })
  .meta({
    description:
      'Represents the auto scaling settings of a global secondary index for a replica that will be modified.',
  })

export type ReplicaGlobalSecondaryIndexAutoScalingUpdate = z.infer<
  typeof ReplicaGlobalSecondaryIndexAutoScalingUpdateSchema
>

export const ReplicaGlobalSecondaryIndexAutoScalingUpdateListSchema = z.array(
  ReplicaGlobalSecondaryIndexAutoScalingUpdateSchema,
)

export type ReplicaGlobalSecondaryIndexAutoScalingUpdateList = z.infer<
  typeof ReplicaGlobalSecondaryIndexAutoScalingUpdateListSchema
>

export const ReplicaAutoScalingUpdateSchema = z
  .object({
    RegionName: z.intersection(
      RegionNameSchema,
      z.any().meta({ description: 'The Region where the replica exists.' }),
    ),
    ReplicaGlobalSecondaryIndexUpdates: z
      .intersection(
        ReplicaGlobalSecondaryIndexAutoScalingUpdateListSchema,
        z
          .any()
          .meta({
            description:
              'Represents the auto scaling settings of global secondary indexes that will be modified.',
          }),
      )
      .exactOptional(),
    ReplicaProvisionedReadCapacityAutoScalingUpdate:
      AutoScalingSettingsUpdateSchema.exactOptional(),
  })
  .meta({ description: 'Represents the auto scaling settings of a replica that will be modified.' })

export type ReplicaAutoScalingUpdate = z.infer<typeof ReplicaAutoScalingUpdateSchema>

export const ReplicaAutoScalingUpdateListSchema = z.array(ReplicaAutoScalingUpdateSchema).min(1)

export type ReplicaAutoScalingUpdateList = z.infer<typeof ReplicaAutoScalingUpdateListSchema>

export const UpdateTableReplicaAutoScalingInputSchema = z.object({
  GlobalSecondaryIndexUpdates: z
    .intersection(
      GlobalSecondaryIndexAutoScalingUpdateListSchema,
      z
        .any()
        .meta({
          description:
            'Represents the auto scaling settings of the global secondary indexes of the replica to be updated.',
        }),
    )
    .exactOptional(),
  TableName: z.intersection(
    TableNameSchema,
    z.any().meta({ description: 'The name of the global table to be updated.' }),
  ),
  ProvisionedWriteCapacityAutoScalingUpdate: AutoScalingSettingsUpdateSchema.exactOptional(),
  ReplicaUpdates: z
    .intersection(
      ReplicaAutoScalingUpdateListSchema,
      z
        .any()
        .meta({
          description:
            'Represents the auto scaling settings of replicas of the table that will be modified.',
        }),
    )
    .exactOptional(),
})

export type UpdateTableReplicaAutoScalingInput = z.infer<
  typeof UpdateTableReplicaAutoScalingInputSchema
>

export const TimeToLiveEnabledSchema = z.boolean()

export type TimeToLiveEnabled = z.infer<typeof TimeToLiveEnabledSchema>

export const TimeToLiveSpecificationSchema = z
  .object({
    Enabled: z.intersection(
      TimeToLiveEnabledSchema,
      z
        .any()
        .meta({
          description:
            'Indicates whether TTL is to be enabled (true) or disabled (false) on the table.',
        }),
    ),
    AttributeName: z.intersection(
      TimeToLiveAttributeNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the TTL attribute used to store the expiration time for items in the table.',
        }),
    ),
  })
  .meta({
    description:
      'Represents the settings used to enable or disable Time to Live (TTL) for the specified table.',
  })

export type TimeToLiveSpecification = z.infer<typeof TimeToLiveSpecificationSchema>

export const UpdateTimeToLiveOutputSchema = z.object({
  TimeToLiveSpecification: z
    .intersection(
      TimeToLiveSpecificationSchema,
      z
        .any()
        .meta({
          description: 'Represents the output of an <code>UpdateTimeToLive</code> operation.',
        }),
    )
    .exactOptional(),
})

export type UpdateTimeToLiveOutput = z.infer<typeof UpdateTimeToLiveOutputSchema>

export const UpdateTimeToLiveInputSchema = z
  .object({
    TableName: z.intersection(
      TableNameSchema,
      z.any().meta({ description: 'The name of the table to be configured.' }),
    ),
    TimeToLiveSpecification: z.intersection(
      TimeToLiveSpecificationSchema,
      z
        .any()
        .meta({
          description:
            'Represents the settings used to enable or disable Time to Live for the specified table.',
        }),
    ),
  })
  .meta({ description: 'Represents the input of an <code>UpdateTimeToLive</code> operation.' })

export type UpdateTimeToLiveInput = z.infer<typeof UpdateTimeToLiveInputSchema>

export const ExpressionAttributeNameVariableSchema = z.string()

export type ExpressionAttributeNameVariable = z.infer<typeof ExpressionAttributeNameVariableSchema>

export const ExpressionAttributeValueVariableSchema = z.string()

export type ExpressionAttributeValueVariable = z.infer<
  typeof ExpressionAttributeValueVariableSchema
>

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

export const postXAmzTargetDynamoDB20120810BatchExecuteStatementHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DynamoDB_20120810.BatchExecuteStatement'),
  }),
  json: BatchExecuteStatementInputSchema,
  response: BatchExecuteStatementOutputSchema,
})

export const postXAmzTargetDynamoDB20120810BatchGetItemHandler = defineHandler({
  query: z.object({ RequestItems: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DynamoDB_20120810.BatchGetItem'),
  }),
  json: BatchGetItemInputSchema,
  response: BatchGetItemOutputSchema,
})

export const postXAmzTargetDynamoDB20120810BatchWriteItemHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DynamoDB_20120810.BatchWriteItem'),
  }),
  json: BatchWriteItemInputSchema,
  response: BatchWriteItemOutputSchema,
})

export const postXAmzTargetDynamoDB20120810CreateBackupHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DynamoDB_20120810.CreateBackup'),
  }),
  json: CreateBackupInputSchema,
  response: CreateBackupOutputSchema,
})

export const postXAmzTargetDynamoDB20120810CreateGlobalTableHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DynamoDB_20120810.CreateGlobalTable'),
  }),
  json: CreateGlobalTableInputSchema,
  response: CreateGlobalTableOutputSchema,
})

export const postXAmzTargetDynamoDB20120810CreateTableHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DynamoDB_20120810.CreateTable'),
  }),
  json: CreateTableInputSchema,
  response: CreateTableOutputSchema,
})

export const postXAmzTargetDynamoDB20120810DeleteBackupHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DynamoDB_20120810.DeleteBackup'),
  }),
  json: DeleteBackupInputSchema,
  response: DeleteBackupOutputSchema,
})

export const postXAmzTargetDynamoDB20120810DeleteItemHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DynamoDB_20120810.DeleteItem'),
  }),
  json: DeleteItemInputSchema,
  response: DeleteItemOutputSchema,
})

export const postXAmzTargetDynamoDB20120810DeleteTableHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DynamoDB_20120810.DeleteTable'),
  }),
  json: DeleteTableInputSchema,
  response: DeleteTableOutputSchema,
})

export const postXAmzTargetDynamoDB20120810DescribeBackupHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DynamoDB_20120810.DescribeBackup'),
  }),
  json: DescribeBackupInputSchema,
  response: DescribeBackupOutputSchema,
})

export const postXAmzTargetDynamoDB20120810DescribeContinuousBackupsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DynamoDB_20120810.DescribeContinuousBackups'),
  }),
  json: DescribeContinuousBackupsInputSchema,
  response: DescribeContinuousBackupsOutputSchema,
})

export const postXAmzTargetDynamoDB20120810DescribeContributorInsightsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DynamoDB_20120810.DescribeContributorInsights'),
  }),
  json: DescribeContributorInsightsInputSchema,
  response: DescribeContributorInsightsOutputSchema,
})

export const postXAmzTargetDynamoDB20120810DescribeEndpointsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DynamoDB_20120810.DescribeEndpoints'),
  }),
  json: DescribeEndpointsRequestSchema,
  response: DescribeEndpointsResponseSchema,
})

export const postXAmzTargetDynamoDB20120810DescribeExportHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DynamoDB_20120810.DescribeExport'),
  }),
  json: DescribeExportInputSchema,
  response: DescribeExportOutputSchema,
})

export const postXAmzTargetDynamoDB20120810DescribeGlobalTableHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DynamoDB_20120810.DescribeGlobalTable'),
  }),
  json: DescribeGlobalTableInputSchema,
  response: DescribeGlobalTableOutputSchema,
})

export const postXAmzTargetDynamoDB20120810DescribeGlobalTableSettingsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DynamoDB_20120810.DescribeGlobalTableSettings'),
  }),
  json: DescribeGlobalTableSettingsInputSchema,
  response: DescribeGlobalTableSettingsOutputSchema,
})

export const postXAmzTargetDynamoDB20120810DescribeImportHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DynamoDB_20120810.DescribeImport'),
  }),
  json: DescribeImportInputSchema,
  response: DescribeImportOutputSchema,
})

export const postXAmzTargetDynamoDB20120810DescribeKinesisStreamingDestinationHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('DynamoDB_20120810.DescribeKinesisStreamingDestination'),
    }),
    json: DescribeKinesisStreamingDestinationInputSchema,
    response: DescribeKinesisStreamingDestinationOutputSchema,
  })

export const postXAmzTargetDynamoDB20120810DescribeLimitsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DynamoDB_20120810.DescribeLimits'),
  }),
  json: DescribeLimitsInputSchema,
  response: DescribeLimitsOutputSchema,
})

export const postXAmzTargetDynamoDB20120810DescribeTableHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DynamoDB_20120810.DescribeTable'),
  }),
  json: DescribeTableInputSchema,
  response: DescribeTableOutputSchema,
})

export const postXAmzTargetDynamoDB20120810DescribeTableReplicaAutoScalingHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DynamoDB_20120810.DescribeTableReplicaAutoScaling'),
  }),
  json: DescribeTableReplicaAutoScalingInputSchema,
  response: DescribeTableReplicaAutoScalingOutputSchema,
})

export const postXAmzTargetDynamoDB20120810DescribeTimeToLiveHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DynamoDB_20120810.DescribeTimeToLive'),
  }),
  json: DescribeTimeToLiveInputSchema,
  response: DescribeTimeToLiveOutputSchema,
})

export const postXAmzTargetDynamoDB20120810DisableKinesisStreamingDestinationHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('DynamoDB_20120810.DisableKinesisStreamingDestination'),
    }),
    json: KinesisStreamingDestinationInputSchema,
    response: KinesisStreamingDestinationOutputSchema,
  })

export const postXAmzTargetDynamoDB20120810EnableKinesisStreamingDestinationHandler = defineHandler(
  {
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('DynamoDB_20120810.EnableKinesisStreamingDestination'),
    }),
    json: KinesisStreamingDestinationInputSchema,
    response: KinesisStreamingDestinationOutputSchema,
  },
)

export const postXAmzTargetDynamoDB20120810ExecuteStatementHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DynamoDB_20120810.ExecuteStatement'),
  }),
  json: ExecuteStatementInputSchema,
  response: ExecuteStatementOutputSchema,
})

export const postXAmzTargetDynamoDB20120810ExecuteTransactionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DynamoDB_20120810.ExecuteTransaction'),
  }),
  json: ExecuteTransactionInputSchema,
  response: ExecuteTransactionOutputSchema,
})

export const postXAmzTargetDynamoDB20120810ExportTableToPointInTimeHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DynamoDB_20120810.ExportTableToPointInTime'),
  }),
  json: ExportTableToPointInTimeInputSchema,
  response: ExportTableToPointInTimeOutputSchema,
})

export const postXAmzTargetDynamoDB20120810GetItemHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DynamoDB_20120810.GetItem'),
  }),
  json: GetItemInputSchema,
  response: GetItemOutputSchema,
})

export const postXAmzTargetDynamoDB20120810ImportTableHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DynamoDB_20120810.ImportTable'),
  }),
  json: ImportTableInputSchema,
  response: ImportTableOutputSchema,
})

export const postXAmzTargetDynamoDB20120810ListBackupsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DynamoDB_20120810.ListBackups'),
  }),
  json: ListBackupsInputSchema,
  response: ListBackupsOutputSchema,
})

export const postXAmzTargetDynamoDB20120810ListContributorInsightsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DynamoDB_20120810.ListContributorInsights'),
  }),
  json: ListContributorInsightsInputSchema,
  response: ListContributorInsightsOutputSchema,
})

export const postXAmzTargetDynamoDB20120810ListExportsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DynamoDB_20120810.ListExports'),
  }),
  json: ListExportsInputSchema,
  response: ListExportsOutputSchema,
})

export const postXAmzTargetDynamoDB20120810ListGlobalTablesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DynamoDB_20120810.ListGlobalTables'),
  }),
  json: ListGlobalTablesInputSchema,
  response: ListGlobalTablesOutputSchema,
})

export const postXAmzTargetDynamoDB20120810ListImportsHandler = defineHandler({
  query: z.object({ PageSize: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DynamoDB_20120810.ListImports'),
  }),
  json: ListImportsInputSchema,
  response: ListImportsOutputSchema,
})

export const postXAmzTargetDynamoDB20120810ListTablesHandler = defineHandler({
  query: z.object({
    Limit: z.string().exactOptional(),
    ExclusiveStartTableName: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DynamoDB_20120810.ListTables'),
  }),
  json: ListTablesInputSchema,
  response: ListTablesOutputSchema,
})

export const postXAmzTargetDynamoDB20120810ListTagsOfResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DynamoDB_20120810.ListTagsOfResource'),
  }),
  json: ListTagsOfResourceInputSchema,
  response: ListTagsOfResourceOutputSchema,
})

export const postXAmzTargetDynamoDB20120810PutItemHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DynamoDB_20120810.PutItem'),
  }),
  json: PutItemInputSchema,
  response: PutItemOutputSchema,
})

export const postXAmzTargetDynamoDB20120810QueryHandler = defineHandler({
  query: z.object({
    Limit: z.string().exactOptional(),
    ExclusiveStartKey: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DynamoDB_20120810.Query'),
  }),
  json: QueryInputSchema,
  response: QueryOutputSchema,
})

export const postXAmzTargetDynamoDB20120810RestoreTableFromBackupHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DynamoDB_20120810.RestoreTableFromBackup'),
  }),
  json: RestoreTableFromBackupInputSchema,
  response: RestoreTableFromBackupOutputSchema,
})

export const postXAmzTargetDynamoDB20120810RestoreTableToPointInTimeHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DynamoDB_20120810.RestoreTableToPointInTime'),
  }),
  json: RestoreTableToPointInTimeInputSchema,
  response: RestoreTableToPointInTimeOutputSchema,
})

export const postXAmzTargetDynamoDB20120810ScanHandler = defineHandler({
  query: z.object({
    Limit: z.string().exactOptional(),
    ExclusiveStartKey: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DynamoDB_20120810.Scan'),
  }),
  json: ScanInputSchema,
  response: ScanOutputSchema,
})

export const postXAmzTargetDynamoDB20120810TagResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DynamoDB_20120810.TagResource'),
  }),
  json: TagResourceInputSchema,
})

export const postXAmzTargetDynamoDB20120810TransactGetItemsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DynamoDB_20120810.TransactGetItems'),
  }),
  json: TransactGetItemsInputSchema,
  response: TransactGetItemsOutputSchema,
})

export const postXAmzTargetDynamoDB20120810TransactWriteItemsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DynamoDB_20120810.TransactWriteItems'),
  }),
  json: TransactWriteItemsInputSchema,
  response: TransactWriteItemsOutputSchema,
})

export const postXAmzTargetDynamoDB20120810UntagResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DynamoDB_20120810.UntagResource'),
  }),
  json: UntagResourceInputSchema,
})

export const postXAmzTargetDynamoDB20120810UpdateContinuousBackupsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DynamoDB_20120810.UpdateContinuousBackups'),
  }),
  json: UpdateContinuousBackupsInputSchema,
  response: UpdateContinuousBackupsOutputSchema,
})

export const postXAmzTargetDynamoDB20120810UpdateContributorInsightsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DynamoDB_20120810.UpdateContributorInsights'),
  }),
  json: UpdateContributorInsightsInputSchema,
  response: UpdateContributorInsightsOutputSchema,
})

export const postXAmzTargetDynamoDB20120810UpdateGlobalTableHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DynamoDB_20120810.UpdateGlobalTable'),
  }),
  json: UpdateGlobalTableInputSchema,
  response: UpdateGlobalTableOutputSchema,
})

export const postXAmzTargetDynamoDB20120810UpdateGlobalTableSettingsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DynamoDB_20120810.UpdateGlobalTableSettings'),
  }),
  json: UpdateGlobalTableSettingsInputSchema,
  response: UpdateGlobalTableSettingsOutputSchema,
})

export const postXAmzTargetDynamoDB20120810UpdateItemHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DynamoDB_20120810.UpdateItem'),
  }),
  json: UpdateItemInputSchema,
  response: UpdateItemOutputSchema,
})

export const postXAmzTargetDynamoDB20120810UpdateTableHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DynamoDB_20120810.UpdateTable'),
  }),
  json: UpdateTableInputSchema,
  response: UpdateTableOutputSchema,
})

export const postXAmzTargetDynamoDB20120810UpdateTableReplicaAutoScalingHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DynamoDB_20120810.UpdateTableReplicaAutoScaling'),
  }),
  json: UpdateTableReplicaAutoScalingInputSchema,
  response: UpdateTableReplicaAutoScalingOutputSchema,
})

export const postXAmzTargetDynamoDB20120810UpdateTimeToLiveHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DynamoDB_20120810.UpdateTimeToLive'),
  }),
  json: UpdateTimeToLiveInputSchema,
  response: UpdateTimeToLiveOutputSchema,
})
