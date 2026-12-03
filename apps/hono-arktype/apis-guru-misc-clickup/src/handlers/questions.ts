import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const questionsHandler = new Hono()
  .get('/questions', (c) => { throw new Error('Not implemented') })
  .post(
    '/questions',
    sValidator('json', type({ 'choices?': 'string[]', 'question?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
