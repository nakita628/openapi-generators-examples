import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const authenticatorHandler = new Hono()
  .patch(
    '/:authenticator/:account',
    sValidator(
      'param',
      type({
        authenticator:
          "'authn-iam' | 'authn-oidc' | 'authn-ldap' | 'authn-k8s' | 'authn-gcp' | 'authn-azure' | 'authn-jwt'",
        account: 'string',
      }),
    ),
    sValidator('header', type({ 'x-request-id?': type('string').and(/^[a-zA-Z\d-]{1,255}$/) })),
    sValidator(
      'form',
      type({
        'enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/:authenticator/:service_id/:account',
    sValidator(
      'param',
      type({
        authenticator: Paths1Authenticator1AccountPatchParameters0Schema,
        service_id: 'string',
        account: 'string',
      }),
    ),
    sValidator('header', type({ 'x-request-id?': type('string').and(/^[a-zA-Z\d-]{1,255}$/) })),
    sValidator(
      'form',
      Paths1Authenticator1AccountPatchRequestBodyContentApplication1xWwwFormUrlencodedSchema,
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:authenticator/:service_id/:account/status',
    sValidator('param', type({ authenticator: 'string', service_id: 'string', account: 'string' })),
    sValidator('header', type({ 'x-request-id?': type('string').and(/^[a-zA-Z\d-]{1,255}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
