import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const commentsResolveHandler = new Hono().post(
  '/comments.resolve',
  sValidator(
    'json',
    z.object({ id: z.uuid().meta({ description: 'Unique identifier for the comment.' }) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
