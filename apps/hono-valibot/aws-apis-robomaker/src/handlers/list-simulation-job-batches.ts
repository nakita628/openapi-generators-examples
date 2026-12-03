import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { FilterSchema } from '../components'

export const listSimulationJobBatchesHandler = new Hono().post(
  '/listSimulationJobBatches',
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
        nextToken: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[a-zA-Z0-9_.\-\/+=]*/),
            v.minCodePoints(1),
            v.maxCodePoints(2048),
          ),
          v.description(
            "If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListSimulationJobBatches</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. ",
          ),
        ),
        maxResults: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'When this parameter is used, <code>ListSimulationJobBatches</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>ListSimulationJobBatches</code> request with the returned <code>nextToken</code> value. ',
          ),
        ),
        filters: v.pipe(
          v.pipe(v.array(FilterSchema), v.length(1)),
          v.description('Optional filters to limit results.'),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
