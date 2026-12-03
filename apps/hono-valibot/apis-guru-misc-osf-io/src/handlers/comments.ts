import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const commentsHandler = new Hono()
  .get(
    '/comments/:comment_id/',
    sValidator('param', v.object({ comment_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/comments/:comment_id/',
    sValidator('param', v.object({ comment_id: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({}),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/comments/:comment_id/',
    sValidator('param', v.object({ comment_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
