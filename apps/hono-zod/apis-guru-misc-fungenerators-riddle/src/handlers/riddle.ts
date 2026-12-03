import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const riddleHandler = new Hono()
  .get('/riddle', sValidator('query', z.object({ id: z.string().exactOptional() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/riddle',
    sValidator(
      'query',
      z.object({ question: z.string(), category: z.string(), answer: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/riddle',
    sValidator(
      'query',
      z.object({ question: z.string(), category: z.string(), answer: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/riddle', sValidator('query', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/riddle/random',
    sValidator('query', z.object({ category: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/riddle/search',
    sValidator(
      'query',
      z.object({ query: z.string().exactOptional(), category: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
