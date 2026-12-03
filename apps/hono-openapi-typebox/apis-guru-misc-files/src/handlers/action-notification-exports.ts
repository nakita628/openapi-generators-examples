import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ActionNotificationExportEntitySchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
              schema: resolver(toStandardSchemaV1(ActionNotificationExportEntitySchema)),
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
      toStandardSchemaV1(
        Type.Object({
          end_at: Type.Optional(
            Type.String({
              format: 'date-time',
              description: 'End date/time of export range.',
              examples: ['2000-01-01T01:00:00Z'],
            }),
          ),
          query_folder: Type.Optional(
            Type.String({
              description: 'Return notifications that were triggered by actions in this folder.',
              examples: ['MyFolder'],
            }),
          ),
          query_message: Type.Optional(
            Type.String({
              description: 'Error message associated with the request, if any.',
              examples: ['Connection Refused'],
            }),
          ),
          query_path: Type.Optional(
            Type.String({
              description:
                'Return notifications that were triggered by actions on this specific path.',
              examples: ['MyFile.txt'],
            }),
          ),
          query_request_method: Type.Optional(
            Type.String({
              description: 'The HTTP request method used by the webhook.',
              examples: ['GET'],
            }),
          ),
          query_request_url: Type.Optional(
            Type.String({
              description: 'The target webhook URL.',
              examples: ['http://example.com/webhook'],
            }),
          ),
          query_status: Type.Optional(
            Type.String({
              description:
                'The HTTP status returned from the server in response to the webhook request.',
              examples: ['200'],
            }),
          ),
          query_success: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          start_at: Type.Optional(
            Type.String({
              format: 'date-time',
              description: 'Start date/time of export range.',
              examples: ['2000-01-01T01:00:00Z'],
            }),
          ),
          user_id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
              schema: resolver(toStandardSchemaV1(ActionNotificationExportEntitySchema)),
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
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
