import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const dndSetSnoozeHandler = new Hono().post(
  '/dnd.setSnooze',
  tbValidator(
    'form',
    Type.Object({
      num_minutes: Type.String({ description: 'Number of minutes, from now, to snooze until.' }),
      token: Type.String({ description: 'Authentication token. Requires scope: `dnd:write`' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
