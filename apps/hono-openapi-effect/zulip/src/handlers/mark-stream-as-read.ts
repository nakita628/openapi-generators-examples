import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { SimpleSuccessResponse } from '../components'

export const markStreamAsReadHandler = new Hono().post(
  '/mark_stream_as_read',
  describeRoute({
    deprecated: true,
    operationId: 'mark-stream-as-read',
    summary: 'Mark messages in a channel as read',
    tags: ['messages'],
    description:
      'Mark all the unread messages in a channel as read.\n\n**Changes**: Deprecated; clients should use the [update personal message\nflags for narrow](/api/update-message-flags-for-narrow) endpoint instead\nas this endpoint will be removed in a future release.\n',
    responses: { '200': SimpleSuccessResponse },
  }),
  validator(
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
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
