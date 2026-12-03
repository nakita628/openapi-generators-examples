import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const actionNotificationExportsHandler = new Hono()
  .post(
    '/action_notification_exports',
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          end_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'End date/time of export range.',
              jsonSchemaExamples: ['2000-01-01T01:00:00Z'],
            }),
          ),
          query_folder: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Return notifications that were triggered by actions in this folder.',
              jsonSchemaExamples: ['MyFolder'],
            }),
          ),
          query_message: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Error message associated with the request, if any.',
              jsonSchemaExamples: ['Connection Refused'],
            }),
          ),
          query_path: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Return notifications that were triggered by actions on this specific path.',
              jsonSchemaExamples: ['MyFile.txt'],
            }),
          ),
          query_request_method: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The HTTP request method used by the webhook.',
              jsonSchemaExamples: ['GET'],
            }),
          ),
          query_request_url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The target webhook URL.',
              jsonSchemaExamples: ['http://example.com/webhook'],
            }),
          ),
          query_status: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The HTTP status returned from the server in response to the webhook request.',
              jsonSchemaExamples: ['200'],
            }),
          ),
          query_success: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({
                description:
                  'true if the webhook request succeeded (i.e. returned a 200 or 204 response status). false otherwise.',
                jsonSchemaExamples: [true],
              }),
          ),
          start_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'Start date/time of export range.',
              jsonSchemaExamples: ['2000-01-01T01:00:00Z'],
            }),
          ),
          user_id: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({
                description:
                  "User ID.  Provide a value of `0` to operate the current session's user.",
              }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/action_notification_exports/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
