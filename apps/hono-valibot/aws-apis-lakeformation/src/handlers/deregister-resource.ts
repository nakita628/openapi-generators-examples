import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const deregisterResourceHandler = new Hono().post(
  '/DeregisterResource',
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
      ResourceArn: v.pipe(
        v.string(),
        v.description(
          'The Amazon Resource Name (ARN) of the resource that you want to deregister.',
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
