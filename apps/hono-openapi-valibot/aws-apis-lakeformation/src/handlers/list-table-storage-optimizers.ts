import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  EntityNotFoundExceptionSchema,
  InvalidInputExceptionSchema,
  InternalServiceExceptionSchema,
  AccessDeniedExceptionSchema,
  ListTableStorageOptimizersResponseSchema,
} from '../components'

export const listTableStorageOptimizersHandler = new Hono().post(
  '/ListTableStorageOptimizers',
  describeRoute({
    operationId: 'ListTableStorageOptimizers',
    description:
      'Returns the configuration of all storage optimizers associated with a specified table.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(ListTableStorageOptimizersResponseSchema) },
        },
      },
      '480': {
        description: 'EntityNotFoundException',
        content: { 'application/json': { schema: resolver(EntityNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
      '482': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '483': {
        description: 'InternalServiceException',
        content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
      },
    },
  }),
  validator('query', v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() }))),
  validator(
    'header',
    v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
  ),
  validator(
    'json',
    v.object({
      CatalogId: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('The Catalog ID of the table.'),
        ),
      ),
      DatabaseName: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('Name of the database where the table is present.'),
      ),
      TableName: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('Name of the table.'),
      ),
      StorageOptimizerType: v.optional(
        v.pipe(
          v.picklist(['COMPACTION', 'GARBAGE_COLLECTION', 'ALL']),
          v.description(
            'The specific type of storage optimizers to list. The supported value is <code>compaction</code>.',
          ),
        ),
      ),
      MaxResults: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
          v.description('The number of storage optimizers to return on each call.'),
        ),
      ),
      NextToken: v.optional(
        v.pipe(v.string(), v.description('A continuation token, if this is a continuation call.')),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
