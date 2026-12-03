import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        end_at: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'End date/time of export range.',
            examples: ['2000-01-01T01:00:00Z'],
          })
          .exactOptional(),
        query_folder: z
          .string()
          .meta({
            description: 'Return notifications that were triggered by actions in this folder.',
            examples: ['MyFolder'],
          })
          .exactOptional(),
        query_message: z
          .string()
          .meta({
            description: 'Error message associated with the request, if any.',
            examples: ['Connection Refused'],
          })
          .exactOptional(),
        query_path: z
          .string()
          .meta({
            description:
              'Return notifications that were triggered by actions on this specific path.',
            examples: ['MyFile.txt'],
          })
          .exactOptional(),
        query_request_method: z
          .string()
          .meta({ description: 'The HTTP request method used by the webhook.', examples: ['GET'] })
          .exactOptional(),
        query_request_url: z
          .string()
          .meta({
            description: 'The target webhook URL.',
            examples: ['http://example.com/webhook'],
          })
          .exactOptional(),
        query_status: z
          .string()
          .meta({
            description:
              'The HTTP status returned from the server in response to the webhook request.',
            examples: ['200'],
          })
          .exactOptional(),
        query_success: z
          .stringbool()
          .meta({
            description:
              'true if the webhook request succeeded (i.e. returned a 200 or 204 response status). false otherwise.',
            examples: [true],
          })
          .exactOptional(),
        start_at: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'Start date/time of export range.',
            examples: ['2000-01-01T01:00:00Z'],
          })
          .exactOptional(),
        user_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({
            description: "User ID.  Provide a value of `0` to operate the current session's user.",
          })
          .exactOptional(),
      }),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
