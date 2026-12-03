import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const blocklistIdentifiersHandler = new Hono()
  .get('/blocklist_identifiers', (c) => { throw new Error('Not implemented') })
  .post(
    '/blocklist_identifiers',
    sValidator(
      'json',
      z.strictObject({
        identifier: z
          .string()
          .meta({
            description:
              'The identifier to be added in the block-list.\nThis can be an email address, a phone number, or a web3 wallet.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/blocklist_identifiers/:identifier_id',
    sValidator('param', z.object({ identifier_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
