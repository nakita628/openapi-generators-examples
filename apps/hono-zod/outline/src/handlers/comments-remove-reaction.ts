import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const commentsRemoveReactionHandler = new Hono().post(
  '/comments.remove_reaction',
  sValidator(
    'json',
    z.object({
      id: z.uuid().meta({ description: 'Unique identifier for the comment.' }),
      emoji: z
        .string()
        .meta({ description: 'The native emoji reaction to remove, for example `😄`.' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
