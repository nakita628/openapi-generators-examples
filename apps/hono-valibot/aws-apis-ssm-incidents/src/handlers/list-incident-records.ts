import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { FilterSchema } from '../components'

export const listIncidentRecordsHandler = new Hono().post(
  '/listIncidentRecords',
  sValidator('query', v.partial(v.object({ maxResults: v.string(), nextToken: v.string() }))),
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
        filters: v.pipe(
          v.pipe(v.array(FilterSchema), v.minLength(0), v.maxLength(5)),
          v.description(
            "<p>Filters the list of incident records you want to search through. You can filter on the following keys:</p> <ul> <li> <p> <code>creationTime</code> </p> </li> <li> <p> <code>impact</code> </p> </li> <li> <p> <code>status</code> </p> </li> <li> <p> <code>createdBy</code> </p> </li> </ul> <p>Note the following when when you use Filters:</p> <ul> <li> <p>If you don't specify a Filter, the response includes all incident records.</p> </li> <li> <p>If you specify more than one filter in a single request, the response returns incident records that match all filters.</p> </li> <li> <p>If you specify a filter with more than one value, the response returns incident records that match any of the values provided.</p> </li> </ul>",
          ),
        ),
        maxResults: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
          v.description('The maximum number of results per page.'),
        ),
        nextToken: v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(2000)),
          v.description('The pagination token to continue to the next page of results.'),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
