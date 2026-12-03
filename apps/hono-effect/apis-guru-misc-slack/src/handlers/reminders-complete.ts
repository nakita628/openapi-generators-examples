import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const remindersCompleteHandler = new Hono().post(
  '/reminders.complete',
  sValidator(
    'header',
    Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
  ),
  sValidator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        reminder: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The ID of the reminder to be marked as complete',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
