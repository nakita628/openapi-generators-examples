import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const markTopicAsReadHandler = new Hono().post(
  '/mark_topic_as_read',
  sValidator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        stream_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            description: 'The ID of the channel to access.\n',
            jsonSchemaExamples: [43],
          }),
        topic_name: Schema.String.annotate({
          description:
            'The name of the topic whose messages should be marked as read.\n\nNote: When the value of `realm_empty_topic_display_name` found in\nthe [POST /register](/api/register-queue) response is used for this\nparameter, it is interpreted as an empty string.\n\n**Changes**: Before Zulip 10.0 (feature level 334), empty string\nwas not a valid topic name for channel messages.\n',
          jsonSchemaExamples: ['new coffee machine'],
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
