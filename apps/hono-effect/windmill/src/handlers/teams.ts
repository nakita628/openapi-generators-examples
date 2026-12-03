import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'

export const teamsHandler = new Hono().post(
  '/teams/activities',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        conversation_id: Schema.String.annotate({
          description: 'The ID of the Teams conversation/activity',
        }),
        success: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
          description: 'Used for styling the card conditionally',
        }),
        text: Schema.String.annotate({
          description: 'The message text to be sent in the Teams card',
        }),
        card_block: Schema.optionalKey(
          Schema.Struct({}).annotate({
            description: 'The card block to be sent in the Teams card',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
