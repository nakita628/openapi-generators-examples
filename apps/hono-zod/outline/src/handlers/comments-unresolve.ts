import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const commentsUnresolveHandler = new Hono().post(
  '/comments.unresolve',
  sValidator(
    'json',
    z.object({ id: z.uuid().meta({ description: 'Unique identifier for the comment.' }) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
