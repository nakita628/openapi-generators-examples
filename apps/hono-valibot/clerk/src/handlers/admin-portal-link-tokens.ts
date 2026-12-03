import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const adminPortalLinkTokensHandler = new Hono()
  .post(
    '/admin_portal_link_tokens',
    sValidator(
      'json',
      v.strictObject({
        organization_id: v.optional(v.pipe(v.string(), v.regex(/^org_\w{27}$/))),
        it_contact_id: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        scopes: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
        seconds_until_expiration: v.optional(
          v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(86400)),
          3600,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin_portal_link_tokens/:adminPortalLinkTokenID/revoke',
    sValidator(
      'param',
      v.object({ adminPortalLinkTokenID: v.pipe(v.string(), v.regex(/^aplt_[0-9A-Fa-f]{32}$/)) }),
    ),
    sValidator('json', v.partial(v.strictObject({ revocation_reason: v.nullable(v.string()) }))),
    (c) => { throw new Error('Not implemented') },
  )
