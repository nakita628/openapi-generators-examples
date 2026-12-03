import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { FilterNameSchema, FilterValuesSchema } from '../components'

export const listImageScanFindingAggregationsHandler = new Hono().post(
  '/ListImageScanFindingAggregations',
  sValidator('query', v.partial(v.object({ nextToken: v.string() }))),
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
        filter: v.pipe(
          v.partial(
            v.object({
              name: v.intersect([
                FilterNameSchema,
                v.pipe(
                  v.any(),
                  v.description('The name of the filter. Filter names are case-sensitive.'),
                ),
              ]),
              values: v.intersect([
                FilterValuesSchema,
                v.pipe(
                  v.any(),
                  v.description('The filter values. Filter values are case-sensitive.'),
                ),
              ]),
            }),
          ),
          v.description(
            'A filter name and value pair that is used to return a more specific list of results from a list operation. Filters can be used to match a set of resources by specific criteria, such as tags, attributes, or IDs.',
          ),
        ),
        nextToken: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(65535)),
          v.description(
            'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
          ),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
