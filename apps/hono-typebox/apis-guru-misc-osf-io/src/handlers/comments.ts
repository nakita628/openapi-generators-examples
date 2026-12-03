import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const commentsHandler = new Hono()
  .get(
    '/comments/:comment_id/',
    tbValidator('param', Type.Object({ comment_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/comments/:comment_id/',
    tbValidator('param', Type.Object({ comment_id: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {},
        {
          examples: [
            {
              data: {
                attributes: { content: 'changed comment content' },
                id: '{comment_id}',
                type: 'comments',
              },
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/comments/:comment_id/',
    tbValidator('param', Type.Object({ comment_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
