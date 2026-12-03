import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const removeSourceServerActionHandler = new Hono().post(
  '/RemoveSourceServerAction',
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
      actionID: v.pipe(
        v.pipe(v.string(), v.regex(/[0-9a-zA-Z]$/), v.minCodePoints(1), v.maxCodePoints(64)),
        v.description('Source server post migration custom action ID to remove.'),
      ),
      sourceServerID: v.pipe(
        v.pipe(v.string(), v.regex(/^s-[0-9a-zA-Z]{17}$/), v.codePoints(19)),
        v.description('Source server ID of the post migration custom action to remove.'),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
