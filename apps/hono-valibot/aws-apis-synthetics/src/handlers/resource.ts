import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const resourceHandler = new Hono().post(
  '/resource/:resourceArn/groups',
  sValidator(
    'param',
    v.object({
      resourceArn: v.pipe(
        v.string(),
        v.regex(
          /arn:(aws[a-zA-Z-]*)?:synthetics:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1}:\d{12}:canary:[0-9a-z_\-]{1,21}/,
        ),
        v.minCodePoints(1),
        v.maxCodePoints(2048),
      ),
    }),
  ),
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
        NextToken: v.pipe(
          v.pipe(v.string(), v.regex(/^.+$/), v.minCodePoints(1), v.maxCodePoints(512)),
          v.description(
            'A token that indicates that there is more data available. You can use this token in a subsequent operation to retrieve the next set of results.',
          ),
        ),
        MaxResults: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(20)),
          v.description(
            'Specify this parameter to limit how many groups are returned each time you use the <code>ListAssociatedGroups</code> operation. If you omit this parameter, the default of 20 is used.',
          ),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
