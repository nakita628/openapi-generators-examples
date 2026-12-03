import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const listTagsForResourceHandler = new Hono().post(
  '/ListTagsForResource',
  sValidator('query', v.partial(v.object({ NextToken: v.string() }))),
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
      ResourceARN: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1011)),
        v.description('The Amazon Resource Number (ARN) of an X-Ray group or sampling rule.'),
      ),
      NextToken: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A pagination token. If multiple pages of results are returned, use the <code>NextToken</code> value returned with the current page of results as the value of this parameter to get the next page of results.',
          ),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
