import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const notificationsHandler = new Hono().post(
  '/notifications',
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
        WorkloadId: v.pipe(
          v.pipe(v.string(), v.regex(/[0-9a-f]{32}/)),
          v.description(
            'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
          ),
        ),
        NextToken: v.pipe(
          v.string(),
          v.description('The token to use to retrieve the next set of results.'),
        ),
        MaxResults: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
          v.description('The maximum number of results to return for this request.'),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
