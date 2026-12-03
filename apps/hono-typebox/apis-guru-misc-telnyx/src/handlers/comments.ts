import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { CommentSchema } from '../components'

export const commentsHandler = new Hono()
  .get(
    '/comments',
    tbValidator(
      'query',
      Type.Object({
        'filter[comment_record_type]': Type.String({ examples: ['sub_number_order'] }),
        'filter[comment_record_id]': Type.String({
          examples: ['8ffb3622-7c6b-4ccc-b65f-7a3dc0099576'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/comments', tbValidator('json', CommentSchema), (c) => { throw new Error('Not implemented') })
  .get('/comments/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .patch('/comments/:id/read', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
