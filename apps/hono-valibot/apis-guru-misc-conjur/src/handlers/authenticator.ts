import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const authenticatorHandler = new Hono()
  .patch(
    '/:authenticator/:account',
    sValidator(
      'param',
      v.object({
        authenticator: v.picklist([
          'authn-iam',
          'authn-oidc',
          'authn-ldap',
          'authn-k8s',
          'authn-gcp',
          'authn-azure',
          'authn-jwt',
        ]),
        account: v.string(),
      }),
    ),
    sValidator(
      'header',
      v.partial(v.object({ 'x-request-id': v.pipe(v.string(), v.regex(/^[a-zA-Z\d-]{1,255}$/)) })),
    ),
    sValidator(
      'form',
      v.partial(
        v.object({
          enabled: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/:authenticator/:service_id/:account',
    sValidator(
      'param',
      v.object({
        authenticator: Paths1Authenticator1AccountPatchParameters0Schema,
        service_id: v.string(),
        account: v.string(),
      }),
    ),
    sValidator(
      'header',
      v.partial(v.object({ 'x-request-id': v.pipe(v.string(), v.regex(/^[a-zA-Z\d-]{1,255}$/)) })),
    ),
    sValidator(
      'form',
      Paths1Authenticator1AccountPatchRequestBodyContentApplication1xWwwFormUrlencodedSchema,
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:authenticator/:service_id/:account/status',
    sValidator(
      'param',
      v.object({ authenticator: v.string(), service_id: v.string(), account: v.string() }),
    ),
    sValidator(
      'header',
      v.partial(v.object({ 'x-request-id': v.pipe(v.string(), v.regex(/^[a-zA-Z\d-]{1,255}$/)) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
