import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const charityOrgHandler = new Hono()
  .get(
    '/charity_org',
    sValidator(
      'query',
      z.object({
        limit: z.string().exactOptional(),
        offset: z.string().exactOptional(),
        q: z.string().exactOptional(),
        registration_ids: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-ebay-c-marketplace-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/charity_org/:charity_org_id',
    sValidator('param', z.object({ charity_org_id: z.string() })),
    sValidator('header', z.object({ 'x-ebay-c-marketplace-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
