import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const factHandler = new Hono()
  .get('/fact', sValidator('query', v.partial(v.object({ id: v.string() }))), (c) => { throw new Error('Not implemented') })
  .put(
    '/fact',
    sValidator(
      'query',
      v.object({
        fact: v.string(),
        category: v.string(),
        subcategory: v.string(),
        tags: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/fact', sValidator('query', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/fact/categories',
    sValidator(
      'query',
      v.partial(
        v.object({
          start: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/fact/fod', sValidator('query', v.partial(v.object({ category: v.string() }))), (c) => { throw new Error('Not implemented') })
  .get('/fact/fod/categories', (c) => { throw new Error('Not implemented') })
  .get(
    '/fact/numbers',
    sValidator(
      'query',
      v.object({
        number: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fact/onthisday/born',
    sValidator('query', v.partial(v.object({ month: v.string(), day: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fact/onthisday/died',
    sValidator('query', v.partial(v.object({ month: v.string(), day: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fact/onthisday/event',
    sValidator('query', v.partial(v.object({ month: v.string(), day: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fact/random',
    sValidator('query', v.partial(v.object({ category: v.string(), subcategory: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fact/search',
    sValidator(
      'query',
      v.partial(v.object({ query: v.string(), category: v.string(), subcategory: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
