import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const categoriesHandler = new Hono()
  .get('/categories', sValidator('query', v.partial(v.object({ expand: v.string() }))), (c) => { throw new Error('Not implemented') })
  .post(
    '/categories/keywords',
    sValidator('query', v.partial(v.object({ expand: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/categories/keywords/:id_keyword',
    sValidator(
      'param',
      v.object({
        id_keyword: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ expand: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
