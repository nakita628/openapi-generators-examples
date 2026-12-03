import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CommentSchema } from '../components'

export const commentsHandler = new Hono()
  .get(
    '/comments',
    sValidator(
      'query',
      z.object({
        'filter[comment_record_type]': z.string().meta({ examples: ['sub_number_order'] }),
        'filter[comment_record_id]': z
          .string()
          .meta({ examples: ['8ffb3622-7c6b-4ccc-b65f-7a3dc0099576'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/comments', sValidator('json', CommentSchema), (c) => { throw new Error('Not implemented') })
  .get('/comments/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .patch('/comments/:id/read', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
