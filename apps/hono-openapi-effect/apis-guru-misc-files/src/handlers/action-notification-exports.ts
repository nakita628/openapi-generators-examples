import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { ActionNotificationExportEntitySchema } from '../components'

export const actionNotificationExportsHandler = new Hono()
  .post(
    '/action_notification_exports',
    describeRoute({
      description: 'Create Action Notification Export',
      operationId: 'PostActionNotificationExports',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ActionNotificationExportEntitySchema)),
            },
          },
          description: 'The ActionNotificationExports object.',
          'x-ms-summary': 'The ActionNotificationExports object.',
        },
        '400': { description: 'Bad Request', 'x-ms-summary': 'Bad Request' },
        '401': { description: 'Unauthorized', 'x-ms-summary': 'Unauthorized' },
        '403': { description: 'Forbidden', 'x-ms-summary': 'Forbidden' },
        '404': { description: 'Not Found', 'x-ms-summary': 'Not Found' },
        '405': { description: 'Method Not Allowed', 'x-ms-summary': 'Method Not Allowed' },
        '409': { description: 'Conflict', 'x-ms-summary': 'Conflict' },
        '412': { description: 'Precondition Failed', 'x-ms-summary': 'Precondition Failed' },
        '422': { description: 'Unprocessable Entity', 'x-ms-summary': 'Unprocessable Entity' },
        '423': { description: 'Locked', 'x-ms-summary': 'Locked' },
        '429': { description: 'Too Many Requests', 'x-ms-summary': 'Too Many Requests' },
      },
      summary: 'Create Action Notification Export',
      tags: ['action_notification_exports'],
    }),
    validator(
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
    describeRoute({
      description: 'Show Action Notification Export',
      operationId: 'GetActionNotificationExportsId',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ActionNotificationExportEntitySchema)),
            },
          },
          description: 'The ActionNotificationExports object.',
          'x-ms-summary': 'The ActionNotificationExports object.',
        },
        '400': { description: 'Bad Request', 'x-ms-summary': 'Bad Request' },
        '401': { description: 'Unauthorized', 'x-ms-summary': 'Unauthorized' },
        '403': { description: 'Forbidden', 'x-ms-summary': 'Forbidden' },
        '404': { description: 'Not Found', 'x-ms-summary': 'Not Found' },
        '405': { description: 'Method Not Allowed', 'x-ms-summary': 'Method Not Allowed' },
        '409': { description: 'Conflict', 'x-ms-summary': 'Conflict' },
        '412': { description: 'Precondition Failed', 'x-ms-summary': 'Precondition Failed' },
        '422': { description: 'Unprocessable Entity', 'x-ms-summary': 'Unprocessable Entity' },
        '423': { description: 'Locked', 'x-ms-summary': 'Locked' },
        '429': { description: 'Too Many Requests', 'x-ms-summary': 'Too Many Requests' },
      },
      summary: 'Show Action Notification Export',
      tags: ['action_notification_exports'],
    }),
    validator(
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
