import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { AddOnCreateInputSchema, AddOnUpdateInputSchema } from '../components'

export const addOnsHandler = new Hono()
  .get(
    '/add_ons',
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
  .post('/add_ons', sValidator('json', AddOnCreateInputSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/add_ons/:code',
    sValidator(
      'param',
      v.object({ code: v.pipe(v.string(), v.metadata({ examples: ['setup_fee'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/add_ons/:code',
    sValidator(
      'param',
      v.object({ code: v.pipe(v.string(), v.metadata({ examples: ['setup_fee'] })) }),
    ),
    sValidator('json', AddOnUpdateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/add_ons/:code',
    sValidator(
      'param',
      v.object({ code: v.pipe(v.string(), v.metadata({ examples: ['setup_fee'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
