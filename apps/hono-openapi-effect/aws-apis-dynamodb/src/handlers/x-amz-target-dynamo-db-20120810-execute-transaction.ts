import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  RequestLimitExceededSchema,
  InternalServerErrorSchema,
  ProvisionedThroughputExceededExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ExecuteTransactionOutputSchema,
  ExecuteTransactionInputSchema,
  TransactionCanceledExceptionSchema,
  TransactionInProgressExceptionSchema,
  IdempotentParameterMismatchExceptionSchema,
} from '../components'

export const xAmzTargetDynamoDb20120810ExecuteTransactionHandler = new Hono().post(
  '/#X-Amz-Target=DynamoDB_20120810.ExecuteTransaction',
  describeRoute({
    operationId: 'ExecuteTransaction',
    description:
      '<p>This operation allows you to perform transactional reads or writes on data stored in DynamoDB, using PartiQL.</p> <note> <p>The entire transaction must consist of either read statements or write statements, you cannot mix both in one transaction. The EXISTS function is an exception and can be used to check the condition of specific attributes of the item in a similar manner to <code>ConditionCheck</code> in the <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/transaction-apis.html#transaction-apis-txwriteitems">TransactWriteItems</a> API.</p> </note>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ExecuteTransactionOutputSchema)),
          },
        },
      },
      '480': {
        description: 'ResourceNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'TransactionCanceledException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(TransactionCanceledExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'TransactionInProgressException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(TransactionInProgressExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'IdempotentParameterMismatchException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(IdempotentParameterMismatchExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'ProvisionedThroughputExceededException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(ProvisionedThroughputExceededExceptionSchema),
            ),
          },
        },
      },
      '485': {
        description: 'RequestLimitExceeded',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(RequestLimitExceededSchema)),
          },
        },
      },
      '486': {
        description: 'InternalServerError',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
          },
        },
      },
    },
  }),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-amz-content-sha256': Schema.optionalKey(Schema.String),
        'x-amz-date': Schema.optionalKey(Schema.String),
        'x-amz-algorithm': Schema.optionalKey(Schema.String),
        'x-amz-credential': Schema.optionalKey(Schema.String),
        'x-amz-security-token': Schema.optionalKey(Schema.String),
        'x-amz-signature': Schema.optionalKey(Schema.String),
        'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        'x-amz-target': Schema.Literal('DynamoDB_20120810.ExecuteTransaction'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(ExecuteTransactionInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
