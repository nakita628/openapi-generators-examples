import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const allowlistIdentifiersHandler = new Hono()
  .get(
    '/allowlist_identifiers',
    sValidator(
      'query',
      z.object({
        paginated: z.stringbool().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(10)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/allowlist_identifiers',
    sValidator(
      'json',
      z.strictObject({
        identifier: z
          .string()
          .meta({
            description:
              'The identifier to be added in the allow-list.\nThis can be an email address, a phone number, or a web3 wallet.',
          }),
        notify: z
          .boolean()
          .default(false)
          .meta({
            description:
              'This flag denotes whether the given identifier will receive an invitation to join the application.\nNote that this only works for email address and phone number identifiers.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/allowlist_identifiers/:identifier_id',
    sValidator('param', z.object({ identifier_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
