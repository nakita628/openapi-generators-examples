import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const authnGcpHandler = new Hono()
  .post(
    '/authn-gcp/:account/authenticate',
    sValidator('param', type({ account: 'string' })),
    sValidator(
      'header',
      type({
        'x-request-id?': type('string').and(/^[a-zA-Z\d-]{1,255}$/),
        'accept-encoding?': "'base64'",
      }),
    ),
    sValidator('form', type({ 'jwt?': 'string' }).describe('Google Cloud instance identity token')),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/authn-gcp/:account/status',
    sValidator('param', type({ account: 'string' })),
    sValidator('header', type({ 'x-request-id?': type('string').and(/^[a-zA-Z\d-]{1,255}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
