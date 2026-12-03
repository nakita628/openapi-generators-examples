import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const syncDeploymentJobHandler = new Hono().post(
  '/syncDeploymentJob',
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
      clientRequestToken: v.pipe(
        v.pipe(v.string(), v.regex(/[a-zA-Z0-9_\-=]*/), v.minCodePoints(1), v.maxCodePoints(64)),
        v.description(
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        ),
      ),
      fleet: v.pipe(
        v.pipe(v.string(), v.regex(/arn:.*/), v.minCodePoints(1), v.maxCodePoints(1224)),
        v.description('The target fleet for the synchronization.'),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
