import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { AccountNameSchema } from '../components'

export const authnJwtHandler = new Hono()
  .post(
    '/authn-jwt/:service_id/:account/authenticate',
    sValidator('param', v.object({ account: AccountNameSchema, service_id: v.string() })),
    sValidator(
      'header',
      v.partial(v.object({ 'x-request-id': v.pipe(v.string(), v.regex(/^[a-zA-Z\d-]{1,255}$/)) })),
    ),
    sValidator(
      'form',
      v.pipe(
        v.partial(v.object({ jwt: v.string() })),
        v.metadata({ examples: [{ jwt: 'eyJhbGciOiJSUzI1NiIs......uTonCA' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/authn-jwt/:service_id/:account/:id/authenticate',
    sValidator(
      'param',
      v.object({
        account: AccountNameSchema,
        id: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('Represents the user/host identity'),
          v.metadata({ examples: ['SomeUserID'] }),
        ),
        service_id: v.string(),
      }),
    ),
    sValidator(
      'header',
      v.partial(v.object({ 'x-request-id': v.pipe(v.string(), v.regex(/^[a-zA-Z\d-]{1,255}$/)) })),
    ),
    sValidator(
      'form',
      Paths1authnJwt1ServiceId1Account1authenticatePostRequestBodyContentApplication1xWwwFormUrlencodedSchema,
    ),
    (c) => { throw new Error('Not implemented') },
  )
