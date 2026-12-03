import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const remindersHandler = new Hono()
  .get('/reminders', (c) => { throw new Error('Not implemented') })
  .post(
    '/reminders',
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          message_id: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({
                description:
                  'The ID of the previously sent message to reference in the reminder message.\n',
                jsonSchemaExamples: [1],
              }),
          ),
          scheduled_delivery_timestamp: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({
                description:
                  'The UNIX timestamp for when the reminder will be sent,\nin UTC seconds.\n',
                jsonSchemaExamples: [5681662420],
              }),
          ),
          note: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A note associated with the reminder shown in the Notification Bot message.\n\n**Changes**: New in Zulip 11.0 (feature level 415).\n',
              jsonSchemaExamples: ['This is a reminder note.'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/reminders/:reminder_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reminder_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
