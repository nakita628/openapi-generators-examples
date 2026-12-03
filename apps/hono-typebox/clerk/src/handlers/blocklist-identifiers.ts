import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const blocklistIdentifiersHandler = new Hono()
  .get('/blocklist_identifiers', (c) => { throw new Error('Not implemented') })
  .post(
    '/blocklist_identifiers',
    tbValidator(
      'json',
      Type.Object(
        {
          identifier: Type.String({
            description:
              'The identifier to be added in the block-list.\nThis can be an email address, a phone number, or a web3 wallet.',
          }),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/blocklist_identifiers/:identifier_id',
    tbValidator('param', Type.Object({ identifier_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
