import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const authnGcpHandler = new Hono()
  .post(
    '/authn-gcp/:account/authenticate',
    sValidator('param', v.object({ account: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-request-id': v.pipe(v.string(), v.regex(/^[a-zA-Z\d-]{1,255}$/)),
          'accept-encoding': v.literal('base64'),
        }),
      ),
    ),
    sValidator(
      'form',
      v.pipe(
        v.partial(v.object({ jwt: v.string() })),
        v.description('Google Cloud instance identity token'),
        v.metadata({ examples: [{ jwt: 'eyJhbGciOiJSUzI1NiIs......uTonCA' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/authn-gcp/:account/status',
    sValidator('param', v.object({ account: v.string() })),
    sValidator(
      'header',
      v.partial(v.object({ 'x-request-id': v.pipe(v.string(), v.regex(/^[a-zA-Z\d-]{1,255}$/)) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
