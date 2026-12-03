import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const riddleHandler = new Hono()
  .get('/riddle', sValidator('query', v.partial(v.object({ id: v.string() }))), (c) => { throw new Error('Not implemented') })
  .put(
    '/riddle',
    sValidator(
      'query',
      v.object({ question: v.string(), category: v.string(), answer: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/riddle',
    sValidator(
      'query',
      v.object({ question: v.string(), category: v.string(), answer: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/riddle', sValidator('query', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/riddle/random',
    sValidator('query', v.partial(v.object({ category: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/riddle/search',
    sValidator('query', v.partial(v.object({ query: v.string(), category: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
