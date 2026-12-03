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
  ExecuteStatementOutputSchema,
  ExecuteStatementInputSchema,
  DuplicateItemExceptionSchema,
} from '../components'

export const xAmzTargetDynamoDb20120810ExecuteStatementHandler = new Hono().post(
  '/#X-Amz-Target=DynamoDB_20120810.ExecuteStatement',
  describeRoute({
    operationId: 'ExecuteStatement',
    description:
      '<p>This operation allows you to perform reads and singleton writes on data stored in DynamoDB, using PartiQL.</p> <p>For PartiQL reads (<code>SELECT</code> statement), if the total number of processed items exceeds the maximum dataset size limit of 1 MB, the read stops and results are returned to the user as a <code>LastEvaluatedKey</code> value to continue the read in a subsequent operation. If the filter criteria in <code>WHERE</code> clause does not match any data, the read will return an empty result set.</p> <p>A single <code>SELECT</code> statement response can return up to the maximum number of items (if using the Limit parameter) or a maximum of 1 MB of data (and then apply any filtering to the results using <code>WHERE</code> clause). If <code>LastEvaluatedKey</code> is present in the response, you need to paginate the result set. If <code>NextToken</code> is present, you need to paginate the result set and include <code>NextToken</code>.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ExecuteStatementOutputSchema) } },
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
      '487': {
        description: 'DuplicateItemException',
        content: { 'application/json': { schema: resolver(DuplicateItemExceptionSchema) } },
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
      'x-amz-target': z.literal('DynamoDB_20120810.ExecuteStatement'),
    }),
  ),
  validator('json', ExecuteStatementInputSchema),
  (c) => { throw new Error('Not implemented') },
)
