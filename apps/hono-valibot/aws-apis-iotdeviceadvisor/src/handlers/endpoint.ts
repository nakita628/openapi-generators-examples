import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const endpointHandler = new Hono().get(
  '/endpoint',
  sValidator(
    'query',
    v.partial(
      v.object({
        thingArn: v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
        certificateArn: v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
      }),
    ),
  ),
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
  (c) => { throw new Error('Not implemented') },
)
