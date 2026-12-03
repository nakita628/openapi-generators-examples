import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const issueCommentHandler = new Hono()
  .get('/issueComment/:commentId', sValidator('param', type({ commentId: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/issueComment/:commentId',
    sValidator('param', type({ commentId: 'string' })),
    sValidator('json', type({ 'message?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/issueComment/:commentId', sValidator('param', type({ commentId: 'string' })), (c) => { throw new Error('Not implemented') })
