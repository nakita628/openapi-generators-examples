import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const adminPortalLinkTokensHandler = new Hono()
  .post(
    '/admin_portal_link_tokens',
    sValidator(
      'json',
      z.strictObject({
        organization_id: z
          .string()
          .regex(/^org_\w{27}$/)
          .exactOptional(),
        it_contact_id: z.string().min(1).exactOptional(),
        scopes: z.array(z.string().min(1)).exactOptional(),
        seconds_until_expiration: z.int().positive().max(86400).default(3600).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin_portal_link_tokens/:adminPortalLinkTokenID/revoke',
    sValidator(
      'param',
      z.object({ adminPortalLinkTokenID: z.string().regex(/^aplt_[0-9A-Fa-f]{32}$/) }),
    ),
    sValidator(
      'json',
      z.strictObject({ revocation_reason: z.string().nullable().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
