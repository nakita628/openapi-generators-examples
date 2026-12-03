import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const reactionsRemoveHandler = new Hono().post(
  '/reactions.remove',
  sValidator('header', z.object({ token: z.string() })),
  sValidator(
    'form',
    z.object({
      channel: z
        .string()
        .meta({ description: 'Channel where the message to remove reaction from was posted.' })
        .exactOptional(),
      file: z.string().meta({ description: 'File to remove reaction from.' }).exactOptional(),
      file_comment: z
        .string()
        .meta({ description: 'File comment to remove reaction from.' })
        .exactOptional(),
      name: z.string().meta({ description: 'Reaction (emoji) name.' }),
      timestamp: z
        .string()
        .meta({ description: 'Timestamp of the message to remove reaction from.' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
