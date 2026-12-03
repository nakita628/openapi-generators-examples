import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { CustomPageSchema } from '../components'

export const custompagesHandler = new Hono()
  .get(
    '/custompages',
    sValidator(
      'query',
      v.object({
        perPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/custompages', sValidator('json', CustomPageSchema), (c) => { throw new Error('Not implemented') })
  .get('/custompages/:slug', sValidator('param', v.object({ slug: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/custompages/:slug',
    sValidator('param', v.object({ slug: v.string() })),
    sValidator('json', CustomPageSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/custompages/:slug', sValidator('param', v.object({ slug: v.string() })), (c) => { throw new Error('Not implemented') })
