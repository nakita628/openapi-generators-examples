import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const commentsAddReactionHandler = new Hono().post(
  '/comments.add_reaction',
  sValidator(
    'json',
    z.object({
      id: z.uuid().meta({ description: 'Unique identifier for the comment.' }),
      emoji: z.string().meta({ description: 'A native emoji to react with, for example `😄`.' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
