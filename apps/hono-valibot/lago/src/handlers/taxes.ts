import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { TaxCreateInputSchema, TaxUpdateInputSchema } from '../components'

export const taxesHandler = new Hono()
  .get(
    '/taxes',
    sValidator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
          per_page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/taxes', sValidator('json', TaxCreateInputSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/taxes/:code',
    sValidator(
      'param',
      v.object({ code: v.pipe(v.string(), v.metadata({ examples: ['french_standard_vat'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/taxes/:code',
    sValidator(
      'param',
      v.object({ code: v.pipe(v.string(), v.metadata({ examples: ['french_standard_vat'] })) }),
    ),
    sValidator('json', TaxUpdateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/taxes/:code',
    sValidator(
      'param',
      v.object({ code: v.pipe(v.string(), v.metadata({ examples: ['french_standard_vat'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
