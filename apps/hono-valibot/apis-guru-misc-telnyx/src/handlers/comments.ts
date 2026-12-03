import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { CommentSchema } from '../components'

export const commentsHandler = new Hono()
  .get(
    '/comments',
    sValidator(
      'query',
      v.object({
        'filter[comment_record_type]': v.pipe(
          v.string(),
          v.metadata({ examples: ['sub_number_order'] }),
        ),
        'filter[comment_record_id]': v.pipe(
          v.string(),
          v.metadata({ examples: ['8ffb3622-7c6b-4ccc-b65f-7a3dc0099576'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/comments', sValidator('json', CommentSchema), (c) => { throw new Error('Not implemented') })
  .get('/comments/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .patch('/comments/:id/read', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
