import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const adminPortalLinkTokensHandler = new Hono()
  .post(
    '/admin_portal_link_tokens',
    tbValidator(
      'json',
      Type.Object(
        {
          organization_id: Type.Optional(Type.String({ pattern: '^org_\\w{27}$' })),
          it_contact_id: Type.Optional(Type.String({ minLength: 1 })),
          scopes: Type.Optional(Type.Array(Type.String({ minLength: 1 }))),
          seconds_until_expiration: Type.Optional(
            Type.Integer({ exclusiveMinimum: 0, maximum: 86400, default: 3600 }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin_portal_link_tokens/:adminPortalLinkTokenID/revoke',
    tbValidator(
      'param',
      Type.Object({ adminPortalLinkTokenID: Type.String({ pattern: '^aplt_[0-9A-Fa-f]{32}$' }) }),
    ),
    tbValidator(
      'json',
      Type.Object(
        { revocation_reason: Type.Optional(Type.Union([Type.String(), Type.Null()])) },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
