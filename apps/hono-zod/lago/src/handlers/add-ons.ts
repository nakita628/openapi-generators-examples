import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { AddOnCreateInputSchema, AddOnUpdateInputSchema } from '../components'

export const addOnsHandler = new Hono()
  .get(
    '/add_ons',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/add_ons', sValidator('json', AddOnCreateInputSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/add_ons/:code',
    sValidator('param', z.object({ code: z.string().meta({ examples: ['setup_fee'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/add_ons/:code',
    sValidator('param', z.object({ code: z.string().meta({ examples: ['setup_fee'] }) })),
    sValidator('json', AddOnUpdateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/add_ons/:code',
    sValidator('param', z.object({ code: z.string().meta({ examples: ['setup_fee'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
