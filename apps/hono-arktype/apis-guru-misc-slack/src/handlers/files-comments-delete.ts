import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const filesCommentsDeleteHandler = new Hono().post(
  '/files.comments.delete',
  sValidator('header', type({ 'token?': 'string' })),
  sValidator(
    'form',
    type({
      'file?': type('string').describe('File to delete a comment from.'),
      'id?': type('string').describe('The comment to delete.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
