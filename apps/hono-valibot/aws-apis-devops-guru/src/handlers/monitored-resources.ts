import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ResourcePermissionSchema, ResourceTypeFiltersSchema } from '../components'

export const monitoredResourcesHandler = new Hono().post(
  '/monitoredResources',
  sValidator('query', v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() }))),
  sValidator(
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
  sValidator(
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
