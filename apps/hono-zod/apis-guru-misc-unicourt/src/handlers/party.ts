import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const partyHandler = new Hono()
  .get(
    '/party/:partyId',
    sValidator('param', z.object({ partyId: z.string().length(18) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/party/:partyId/associatedAttorneys',
    sValidator('param', z.object({ partyId: z.string().length(18) })),
    sValidator(
      'query',
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
