import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { AccountNameSchema } from '../components'

export const authnK8sHandler = new Hono()
  .post(
    '/authn-k8s/:service_id/inject_client_cert',
    sValidator('param', type({ service_id: 'string' })),
    sValidator(
      'header',
      type({
        'x-request-id?': type('string').and(/^[a-zA-Z\d-]{1,255}$/),
        'host-id-prefix?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/authn-k8s/:service_id/:account/:login/authenticate',
    sValidator(
      'param',
      type({
        service_id: 'string',
        account: AccountNameSchema,
        login: Paths1authn1Account1Login1authenticatePostParameters1Schema,
      }),
    ),
    sValidator(
      'header',
      type({
        'x-request-id?': type('string').and(/^[a-zA-Z\d-]{1,255}$/),
        'accept-encoding?': "'application/json' | 'base64'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
