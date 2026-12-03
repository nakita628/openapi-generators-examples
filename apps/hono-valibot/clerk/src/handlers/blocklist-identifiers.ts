import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const blocklistIdentifiersHandler = new Hono()
  .get('/blocklist_identifiers', (c) => { throw new Error('Not implemented') })
  .post(
    '/blocklist_identifiers',
    sValidator(
      'json',
      v.strictObject({
        identifier: v.pipe(
          v.string(),
          v.description(
            'The identifier to be added in the block-list.\nThis can be an email address, a phone number, or a web3 wallet.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/blocklist_identifiers/:identifier_id',
    sValidator('param', v.object({ identifier_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
