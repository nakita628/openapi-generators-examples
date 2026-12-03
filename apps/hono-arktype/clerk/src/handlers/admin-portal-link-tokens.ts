import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const adminPortalLinkTokensHandler = new Hono()
  .post(
    '/admin_portal_link_tokens',
    sValidator(
      'json',
      type({
        'organization_id?': type('string').and(/^org_\w{27}$/),
        'it_contact_id?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'scopes?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        ).array(),
        'seconds_until_expiration?': 'number.integer > 0 & number.integer <= 86400',
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin_portal_link_tokens/:adminPortalLinkTokenID/revoke',
    sValidator(
      'param',
      type({ adminPortalLinkTokenID: type('string').and(/^aplt_[0-9A-Fa-f]{32}$/) }),
    ),
    sValidator('json', type({ 'revocation_reason?': 'string | null', '+': 'reject' })),
    (c) => { throw new Error('Not implemented') },
  )
