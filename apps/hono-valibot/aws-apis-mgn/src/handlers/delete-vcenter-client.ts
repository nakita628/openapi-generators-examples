import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const deleteVcenterClientHandler = new Hono().post(
  '/DeleteVcenterClient',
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
      vcenterClientID: v.pipe(
        v.pipe(v.string(), v.regex(/^vcc-[0-9a-zA-Z]{17}$/), v.codePoints(21)),
        v.description('ID of resource to be deleted.'),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
