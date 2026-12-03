import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const remindersAddHandler = new Hono().post(
  '/reminders.add',
  sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
  sValidator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        text: Schema.String.annotate({ description: 'The content of the reminder' }),
        time: Schema.String.annotate({
          description:
            'When this reminder should happen: the Unix timestamp (up to five years from now), the number of seconds until the reminder (if within 24 hours), or a natural language description (Ex. "in 15 minutes," or "every Thursday")',
        }),
        user: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The user who will receive the reminder. If no user is specified, the reminder will go to user who created it.',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
