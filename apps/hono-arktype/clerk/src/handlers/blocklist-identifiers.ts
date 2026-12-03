import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const blocklistIdentifiersHandler = new Hono()
  .get('/blocklist_identifiers', (c) => { throw new Error('Not implemented') })
  .post(
    '/blocklist_identifiers',
    sValidator(
      'json',
      type({
        identifier: type('string').describe(
          'The identifier to be added in the block-list.\nThis can be an email address, a phone number, or a web3 wallet.',
        ),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/blocklist_identifiers/:identifier_id',
    sValidator('param', type({ identifier_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
