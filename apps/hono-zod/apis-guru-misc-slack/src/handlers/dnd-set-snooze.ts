import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const dndSetSnoozeHandler = new Hono().post(
  '/dnd.setSnooze',
  sValidator(
    'form',
    z.object({
      num_minutes: z
        .string()
        .meta({ description: 'Number of minutes, from now, to snooze until.' }),
      token: z.string().meta({ description: 'Authentication token. Requires scope: `dnd:write`' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
