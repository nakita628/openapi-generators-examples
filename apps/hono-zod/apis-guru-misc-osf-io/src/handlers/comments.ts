import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const commentsHandler = new Hono()
  .get(
    '/comments/:comment_id/',
    sValidator('param', z.object({ comment_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/comments/:comment_id/',
    sValidator('param', z.object({ comment_id: z.string() })),
    sValidator(
      'json',
      z
        .object({})
        .meta({
          examples: [
            {
              data: {
                attributes: { content: 'changed comment content' },
                id: '{comment_id}',
                type: 'comments',
              },
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/comments/:comment_id/',
    sValidator('param', z.object({ comment_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
