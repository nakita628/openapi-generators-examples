import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const charityOrgHandler = new Hono()
  .get(
    '/charity_org',
    sValidator(
      'query',
      type({
        'limit?': 'string',
        'offset?': 'string',
        'q?': 'string',
        'registration_ids?': 'string',
      }),
    ),
    sValidator('header', type({ 'x-ebay-c-marketplace-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/charity_org/:charity_org_id',
    sValidator('param', type({ charity_org_id: 'string' })),
    sValidator('header', type({ 'x-ebay-c-marketplace-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
