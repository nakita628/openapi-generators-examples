import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ResourcePermissionSchema, ResourceTypeFiltersSchema } from '../components'

export const monitoredResourcesHandler = new Hono().post(
  '/monitoredResources',
  sValidator('query', type({ 'MaxResults?': 'string', 'NextToken?': 'string' })),
  sValidator(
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
  sValidator(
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
