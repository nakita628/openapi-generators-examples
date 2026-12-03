import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
  validator(
    'query',
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  ),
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
    }),
  ),
  validator(
    'json',
    z.object({
      Filters: z
        .object({
          ResourcePermission: z
            .intersection(
              ResourcePermissionSchema,
              z.any().meta({ description: ' The permission status of a resource. ' }),
            )
            .exactOptional(),
          ResourceTypeFilters: z
            .intersection(
              ResourceTypeFiltersSchema,
              z
                .any()
                .meta({
                  description:
                    ' The type of resource that you wish to retrieve, such as log groups. ',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            ' Filters to determine which monitored resources you want to retrieve. You can filter by resource type or resource permission status. ',
        })
        .exactOptional(),
      MaxResults: z
        .int()
        .min(1)
        .max(50)
        .meta({
          description:
            'The maximum number of results to return with a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.',
        })
        .exactOptional(),
      NextToken: z
        .string()
        .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .length(36)
        .meta({
          description:
            'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
