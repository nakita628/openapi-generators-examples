import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  RequestLimitExceededSchema,
  InternalServerErrorSchema,
  ProvisionedThroughputExceededExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ItemCollectionSizeLimitExceededExceptionSchema,
  ConditionalCheckFailedExceptionSchema,
  TransactionConflictExceptionSchema,
  UpdateItemOutputSchema,
  UpdateItemInputSchema,
} from '../components'

export const xAmzTargetDynamoDb20120810UpdateItemHandler = new Hono().post(
  '/#X-Amz-Target=DynamoDB_20120810.UpdateItem',
  describeRoute({
    operationId: 'UpdateItem',
    description:
      "<p>Edits an existing item's attributes, or adds a new item to the table if it does not already exist. You can put, delete, or add attribute values. You can also perform a conditional update on an existing item (insert a new attribute name-value pair if it doesn't exist, or replace an existing name-value pair if it has certain expected attribute values).</p> <p>You can also return the item's attribute values in the same <code>UpdateItem</code> operation using the <code>ReturnValues</code> parameter.</p>",
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(UpdateItemOutputSchema)),
          },
        },
      },
      '480': {
        description: 'ConditionalCheckFailedException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ConditionalCheckFailedExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'ProvisionedThroughputExceededException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(ProvisionedThroughputExceededExceptionSchema),
            ),
          },
        },
      },
      '482': {
        description: 'ResourceNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'ItemCollectionSizeLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(ItemCollectionSizeLimitExceededExceptionSchema),
            ),
          },
        },
      },
      '484': {
        description: 'TransactionConflictException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(TransactionConflictExceptionSchema)),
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
        'x-amz-target': Schema.Literal('DynamoDB_20120810.UpdateItem'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(UpdateItemInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
