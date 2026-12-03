import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const insightEventsHandler = new Hono().post(
  '/InsightEvents',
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
    v.object({
      InsightId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-5][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}/,
          ),
        ),
        v.description(
          "The insight's unique identifier. Use the GetInsightSummaries action to retrieve an InsightId.",
        ),
      ),
      MaxResults: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
          v.description('Used to retrieve at most the specified value of events.'),
        ),
      ),
      NextToken: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000)),
          v.description(
            'Specify the pagination token returned by a previous request to retrieve the next page of events. ',
          ),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
