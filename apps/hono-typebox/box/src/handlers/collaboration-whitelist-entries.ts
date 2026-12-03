import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const collaborationWhitelistEntriesHandler = new Hono()
  .get(
    '/collaboration_whitelist_entries',
    tbValidator(
      'query',
      Type.Object({
        marker: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collaboration_whitelist_entries',
    tbValidator(
      'json',
      Type.Object({
        domain: Type.String({
          description: 'The domain to add to the list of allowed domains.',
          examples: ['example.com'],
        }),
        direction: Type.Union(
          [Type.Literal('inbound'), Type.Literal('outbound'), Type.Literal('both')],
          { description: 'The direction in which to allow collaborations.', examples: ['inbound'] },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collaboration_whitelist_entries/:collaboration_whitelist_entry_id',
    tbValidator('param', Type.Object({ collaboration_whitelist_entry_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/collaboration_whitelist_entries/:collaboration_whitelist_entry_id',
    tbValidator('param', Type.Object({ collaboration_whitelist_entry_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
