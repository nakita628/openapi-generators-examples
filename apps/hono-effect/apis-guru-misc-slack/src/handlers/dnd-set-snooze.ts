import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const dndSetSnoozeHandler = new Hono().post(
  '/dnd.setSnooze',
  sValidator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        num_minutes: Schema.String.annotate({
          description: 'Number of minutes, from now, to snooze until.',
        }),
        token: Schema.String.annotate({
          description: 'Authentication token. Requires scope: `dnd:write`',
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
