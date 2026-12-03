import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const commentsHandler = new Hono()
  .get('/comments/:comment_id/', sValidator('param', type({ comment_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/comments/:comment_id/',
    sValidator('param', type({ comment_id: 'string' })),
    sValidator('json', type({})),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/comments/:comment_id/', sValidator('param', type({ comment_id: 'string' })), (c) => { throw new Error('Not implemented') })
