import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidInputExceptionSchema,
  InternalServiceExceptionSchema,
  OperationTimeoutExceptionSchema,
  ListResourcesResponseSchema,
  FilterConditionSchema,
} from '../components'

export const listResourcesHandler = new Hono().post(
  '/ListResources',
  describeRoute({
    operationId: 'ListResources',
    description: 'Lists the resources registered to be managed by the Data Catalog.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListResourcesResponseSchema) } },
      },
      '480': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
      '481': {
        description: 'InternalServiceException',
        content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
      },
      '482': {
        description: 'OperationTimeoutException',
        content: { 'application/json': { schema: resolver(OperationTimeoutExceptionSchema) } },
      },
    },
  }),
  validator('query', type({ 'MaxResults?': 'string', 'NextToken?': 'string' })),
  validator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    }),
  ),
  validator(
    'json',
    type({
      'FilterConditionList?': type(type(FilterConditionSchema).array())
        .and(type('1 <= unknown[] <= 20'))
        .describe(
          'Any applicable row-level and/or column-level filtering conditions for the resources.',
        ),
      'MaxResults?': type('number.integer >= 1 & number.integer <= 1000').describe(
        'The maximum number of resource results.',
      ),
      'NextToken?': type('string').describe(
        'A continuation token, if this is not the first call to retrieve these resources.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
