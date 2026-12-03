import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const charityOrgHandler = new Hono()
  .get(
    '/charity_org',
    sValidator(
      'query',
      v.partial(
        v.object({
          limit: v.string(),
          offset: v.string(),
          q: v.string(),
          registration_ids: v.string(),
        }),
      ),
    ),
    sValidator('header', v.object({ 'x-ebay-c-marketplace-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/charity_org/:charity_org_id',
    sValidator('param', v.object({ charity_org_id: v.string() })),
    sValidator('header', v.object({ 'x-ebay-c-marketplace-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
