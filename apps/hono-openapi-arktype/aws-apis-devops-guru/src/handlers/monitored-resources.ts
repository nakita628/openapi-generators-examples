import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
  ListMonitoredResourcesResponseSchema,
  ResourcePermissionSchema,
  ResourceTypeFiltersSchema,
} from '../components'

export const monitoredResourcesHandler = new Hono().post(
  '/monitoredResources',
  describeRoute({
    operationId: 'ListMonitoredResources',
    description:
      ' Returns the list of all log groups that are being monitored and tagged by DevOps Guru. ',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListMonitoredResourcesResponseSchema) } },
      },
      '480': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
      },
      '482': {
        description: 'ThrottlingException',
        content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
      },
      '483': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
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
      'Filters?': type({
        'ResourcePermission?': type(ResourcePermissionSchema).and(
          type('unknown').describe(' The permission status of a resource. '),
        ),
        'ResourceTypeFilters?': type(ResourceTypeFiltersSchema).and(
          type('unknown').describe(
            ' The type of resource that you wish to retrieve, such as log groups. ',
          ),
        ),
      }).describe(
        ' Filters to determine which monitored resources you want to retrieve. You can filter by resource type or resource permission status. ',
      ),
      'MaxResults?': type('number.integer >= 1 & number.integer <= 50').describe(
        'The maximum number of results to return with a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.',
      ),
      'NextToken?': type('string')
        .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))
        .describe(
          'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
        ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
