import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const starsRemoveHandler = new Hono().post(
  '/stars.remove',
  sValidator('header', z.object({ token: z.string() })),
  sValidator(
    'form',
    z.object({
      channel: z
        .string()
        .meta({
          description:
            'Channel to remove star from, or channel where the message to remove star from was posted (used with `timestamp`).',
        })
        .exactOptional(),
      file: z.string().meta({ description: 'File to remove star from.' }).exactOptional(),
      file_comment: z
        .string()
        .meta({ description: 'File comment to remove star from.' })
        .exactOptional(),
      timestamp: z
        .string()
        .meta({ description: 'Timestamp of the message to remove star from.' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
