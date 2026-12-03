import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const filesCommentsDeleteHandler = new Hono().post(
  '/files.comments.delete',
  sValidator('header', v.partial(v.object({ token: v.string() }))),
  sValidator(
    'form',
    v.partial(
      v.object({
        file: v.pipe(v.string(), v.description('File to delete a comment from.')),
        id: v.pipe(v.string(), v.description('The comment to delete.')),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
