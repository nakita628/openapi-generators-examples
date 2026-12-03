import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
        content: { 'application/json': { schema: resolver(UpdateItemOutputSchema) } },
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('DynamoDB_20120810.UpdateItem'),
    }),
  ),
  validator('json', UpdateItemInputSchema),
  (c) => { throw new Error('Not implemented') },
)
