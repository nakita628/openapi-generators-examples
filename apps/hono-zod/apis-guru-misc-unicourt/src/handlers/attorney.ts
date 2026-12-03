import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const attorneyHandler = new Hono()
  .get(
    '/attorney/:attorneyId',
    sValidator('param', z.object({ attorneyId: z.string().length(18) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/attorney/:attorneyId/associatedParties',
    sValidator(
      'param',
      z.object({
        attorneyId: z
          .string()
          .length(18)
          .meta({ examples: ['ATTYgu01be2e4de654'] }),
      }),
    ),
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
