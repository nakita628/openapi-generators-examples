import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidOperationExceptionSchema,
  ResourceNotFoundExceptionSchema,
  InternalErrorExceptionSchema,
  LimitExceededExceptionSchema,
  ListAppsListsResponseSchema,
  ListAppsListsRequestSchema,
} from '../components'

export const xAmzTargetAwsfms20180101ListAppsListsHandler = new Hono().post(
  '/#X-Amz-Target=AWSFMS_20180101.ListAppsLists',
  describeRoute({
    operationId: 'ListAppsLists',
    description: 'Returns an array of <code>AppsListDataSummary</code> objects.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListAppsListsResponseSchema) } },
      },
      '480': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'InvalidOperationException',
        content: { 'application/json': { schema: resolver(InvalidOperationExceptionSchema) } },
      },
      '482': {
        description: 'LimitExceededException',
        content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
      },
      '483': {
        description: 'InternalErrorException',
        content: { 'application/json': { schema: resolver(InternalErrorExceptionSchema) } },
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
      'x-amz-target': "'AWSFMS_20180101.ListAppsLists'",
    }),
  ),
  validator('json', ListAppsListsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
