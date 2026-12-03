import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { CategorySchema } from '../components'

export const categoriesHandler = new Hono()
  .get(
    '/categories',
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
    sValidator('header', v.partial(v.object({ 'x-readme-version': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/categories',
    sValidator('header', v.partial(v.object({ 'x-readme-version': v.string() }))),
    sValidator('json', v.intersect([CategorySchema, v.any()])),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/categories/:slug',
    sValidator('param', v.object({ slug: v.string() })),
    sValidator('header', v.partial(v.object({ 'x-readme-version': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/categories/:slug',
    sValidator('param', v.object({ slug: v.string() })),
    sValidator('header', v.partial(v.object({ 'x-readme-version': v.string() }))),
    sValidator('json', CategorySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/categories/:slug',
    sValidator('param', v.object({ slug: v.string() })),
    sValidator('header', v.partial(v.object({ 'x-readme-version': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/categories/:slug/docs',
    sValidator('param', v.object({ slug: v.string() })),
    sValidator('header', v.partial(v.object({ 'x-readme-version': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
