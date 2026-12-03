import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ResourcePermissionSchema, ResourceTypeFiltersSchema } from '../components'

export const monitoredResourcesHandler = new Hono().post(
  '/monitoredResources',
  tbValidator(
    'query',
    Type.Object({
      MaxResults: Type.Optional(Type.String()),
      NextToken: Type.Optional(Type.String()),
    }),
  ),
  tbValidator(
    'header',
    Type.Object({
      'x-amz-content-sha256': Type.Optional(Type.String()),
      'x-amz-date': Type.Optional(Type.String()),
      'x-amz-algorithm': Type.Optional(Type.String()),
      'x-amz-credential': Type.Optional(Type.String()),
      'x-amz-security-token': Type.Optional(Type.String()),
      'x-amz-signature': Type.Optional(Type.String()),
      'x-amz-signedheaders': Type.Optional(Type.String()),
    }),
  ),
  tbValidator(
    'json',
    Type.Object({
      Filters: Type.Optional(
        Type.Object(
          {
            ResourcePermission: Type.Optional(
              Type.Intersect([
                ResourcePermissionSchema,
                Type.Any({ description: ' The permission status of a resource. ' }),
              ]),
            ),
            ResourceTypeFilters: Type.Optional(
              Type.Intersect([
                ResourceTypeFiltersSchema,
                Type.Any({
                  description:
                    ' The type of resource that you wish to retrieve, such as log groups. ',
                }),
              ]),
            ),
          },
          {
            description:
              ' Filters to determine which monitored resources you want to retrieve. You can filter by resource type or resource permission status. ',
          },
        ),
      ),
      MaxResults: Type.Optional(
        Type.Integer({
          minimum: 1,
          maximum: 50,
          description:
            'The maximum number of results to return with a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.',
        }),
      ),
      NextToken: Type.Optional(
        Type.String({
          pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
          minLength: 36,
          maxLength: 36,
          description:
            'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
