import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
            'application/json': { schema: resolver(ActionNotificationExportEntitySchema) },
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
      v.partial(
        v.object({
          end_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('End date/time of export range.'),
            v.metadata({ examples: ['2000-01-01T01:00:00Z'] }),
          ),
          query_folder: v.pipe(
            v.string(),
            v.description('Return notifications that were triggered by actions in this folder.'),
            v.metadata({ examples: ['MyFolder'] }),
          ),
          query_message: v.pipe(
            v.string(),
            v.description('Error message associated with the request, if any.'),
            v.metadata({ examples: ['Connection Refused'] }),
          ),
          query_path: v.pipe(
            v.string(),
            v.description(
              'Return notifications that were triggered by actions on this specific path.',
            ),
            v.metadata({ examples: ['MyFile.txt'] }),
          ),
          query_request_method: v.pipe(
            v.string(),
            v.description('The HTTP request method used by the webhook.'),
            v.metadata({ examples: ['GET'] }),
          ),
          query_request_url: v.pipe(
            v.string(),
            v.description('The target webhook URL.'),
            v.metadata({ examples: ['http://example.com/webhook'] }),
          ),
          query_status: v.pipe(
            v.string(),
            v.description(
              'The HTTP status returned from the server in response to the webhook request.',
            ),
            v.metadata({ examples: ['200'] }),
          ),
          query_success: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'true if the webhook request succeeded (i.e. returned a 200 or 204 response status). false otherwise.',
            ),
            v.metadata({ examples: [true] }),
          ),
          start_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Start date/time of export range.'),
            v.metadata({ examples: ['2000-01-01T01:00:00Z'] }),
          ),
          user_id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description(
              "User ID.  Provide a value of `0` to operate the current session's user.",
            ),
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
            'application/json': { schema: resolver(ActionNotificationExportEntitySchema) },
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
