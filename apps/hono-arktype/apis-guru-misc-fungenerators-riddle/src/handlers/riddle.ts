import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const riddleHandler = new Hono()
  .get('/riddle', sValidator('query', type({ 'id?': 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/riddle',
    sValidator('query', type({ question: 'string', category: 'string', answer: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/riddle',
    sValidator('query', type({ question: 'string', category: 'string', answer: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/riddle', sValidator('query', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/riddle/random', sValidator('query', type({ 'category?': 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/riddle/search',
    sValidator('query', type({ 'query?': 'string', 'category?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
