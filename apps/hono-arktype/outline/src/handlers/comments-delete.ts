import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const commentsDeleteHandler = new Hono().post(
  '/comments.delete',
  sValidator('json', type({ id: 'string.uuid' })),
  (c) => { throw new Error('Not implemented') },
)
