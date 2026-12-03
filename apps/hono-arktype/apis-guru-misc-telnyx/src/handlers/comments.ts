import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CommentSchema } from '../components'

export const commentsHandler = new Hono()
  .get(
    '/comments',
    sValidator(
      'query',
      type({ 'filter[comment_record_type]': 'string', 'filter[comment_record_id]': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/comments', sValidator('json', CommentSchema), (c) => { throw new Error('Not implemented') })
  .get('/comments/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch('/comments/:id/read', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
