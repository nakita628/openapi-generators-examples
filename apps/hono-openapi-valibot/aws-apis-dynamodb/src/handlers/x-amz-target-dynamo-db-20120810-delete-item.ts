import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  RequestLimitExceededSchema,
  InternalServerErrorSchema,
  ProvisionedThroughputExceededExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ItemCollectionSizeLimitExceededExceptionSchema,
  DeleteItemOutputSchema,
  DeleteItemInputSchema,
  ConditionalCheckFailedExceptionSchema,
  TransactionConflictExceptionSchema,
} from '../components'

export const xAmzTargetDynamoDb20120810DeleteItemHandler = new Hono().post(
  '/#X-Amz-Target=DynamoDB_20120810.DeleteItem',
  describeRoute({
    operationId: 'DeleteItem',
    description:
      "<p>Deletes a single item in a table by primary key. You can perform a conditional delete operation that deletes the item if it exists, or if it has an expected attribute value.</p> <p>In addition to deleting an item, you can also return the item's attribute values in the same operation, using the <code>ReturnValues</code> parameter.</p> <p>Unless you specify conditions, the <code>DeleteItem</code> is an idempotent operation; running it multiple times on the same item or attribute does <i>not</i> result in an error response.</p> <p>Conditional deletes are useful for deleting items only if specific conditions are met. If those conditions are met, DynamoDB performs the delete. Otherwise, the item is not deleted.</p>",
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DeleteItemOutputSchema) } },
      },
      '480': {
        description: 'ConditionalCheckFailedException',
        content: {
          'application/json': { schema: resolver(ConditionalCheckFailedExceptionSchema) },
        },
      },
      '481': {
        description: 'ProvisionedThroughputExceededException',
        content: {
          'application/json': { schema: resolver(ProvisionedThroughputExceededExceptionSchema) },
        },
      },
      '482': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '483': {
        description: 'ItemCollectionSizeLimitExceededException',
        content: {
          'application/json': { schema: resolver(ItemCollectionSizeLimitExceededExceptionSchema) },
        },
      },
      '484': {
        description: 'TransactionConflictException',
        content: { 'application/json': { schema: resolver(TransactionConflictExceptionSchema) } },
      },
      '485': {
        description: 'RequestLimitExceeded',
        content: { 'application/json': { schema: resolver(RequestLimitExceededSchema) } },
      },
      '486': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
      },
    },
  }),
  validator(
    'header',
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('DynamoDB_20120810.DeleteItem'),
    }),
  ),
  validator('json', DeleteItemInputSchema),
  (c) => { throw new Error('Not implemented') },
)
