import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.partial(
      v.object({
        Filters: v.pipe(
          v.partial(
            v.object({
              ResourcePermission: v.intersect([
                ResourcePermissionSchema,
                v.pipe(v.any(), v.description(' The permission status of a resource. ')),
              ]),
              ResourceTypeFilters: v.intersect([
                ResourceTypeFiltersSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    ' The type of resource that you wish to retrieve, such as log groups. ',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            ' Filters to determine which monitored resources you want to retrieve. You can filter by resource type or resource permission status. ',
          ),
        ),
        MaxResults: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
          v.description(
            'The maximum number of results to return with a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.',
          ),
        ),
        NextToken: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
            v.codePoints(36),
          ),
          v.description(
            'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
          ),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
