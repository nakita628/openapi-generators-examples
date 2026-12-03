import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const starsAddHandler = new Hono().post(
  '/stars.add',
  sValidator('header', z.object({ token: z.string() })),
  sValidator(
    'form',
    z.object({
      channel: z
        .string()
        .meta({
          description:
            'Channel to add star to, or channel where the message to add star to was posted (used with `timestamp`).',
        })
        .exactOptional(),
      file: z.string().meta({ description: 'File to add star to.' }).exactOptional(),
      file_comment: z
        .string()
        .meta({ description: 'File comment to add star to.' })
        .exactOptional(),
      timestamp: z
        .string()
        .meta({ description: 'Timestamp of the message to add star to.' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
