import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { FilterConditionSchema } from '../components'

export const listResourcesHandler = new Hono().post(
  '/ListResources',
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
        FilterConditionList: v.pipe(
          v.pipe(v.array(FilterConditionSchema), v.minLength(1), v.maxLength(20)),
          v.description(
            'Any applicable row-level and/or column-level filtering conditions for the resources.',
          ),
        ),
        MaxResults: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
          v.description('The maximum number of resource results.'),
        ),
        NextToken: v.pipe(
          v.string(),
          v.description(
            'A continuation token, if this is not the first call to retrieve these resources.',
          ),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
