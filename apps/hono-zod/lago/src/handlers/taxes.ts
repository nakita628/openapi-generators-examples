import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { TaxCreateInputSchema, TaxUpdateInputSchema } from '../components'

export const taxesHandler = new Hono()
  .get(
    '/taxes',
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
  .post('/taxes', sValidator('json', TaxCreateInputSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/taxes/:code',
    sValidator('param', z.object({ code: z.string().meta({ examples: ['french_standard_vat'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/taxes/:code',
    sValidator('param', z.object({ code: z.string().meta({ examples: ['french_standard_vat'] }) })),
    sValidator('json', TaxUpdateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/taxes/:code',
    sValidator('param', z.object({ code: z.string().meta({ examples: ['french_standard_vat'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
