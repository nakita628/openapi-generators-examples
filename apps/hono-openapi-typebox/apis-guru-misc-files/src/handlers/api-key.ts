import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ApiKeyEntitySchema } from '../components'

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

export const apiKeyHandler = new Hono()
  .get(
    '/api_key',
    describeRoute({
      description:
        'Show information about current API key.  (Requires current API connection to be using an API key.)',
      operationId: 'ApiKeyFindCurrent',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiKeyEntitySchema)) },
          },
          description: 'The ApiKey object.',
          'x-ms-summary': 'The ApiKey object.',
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
      summary:
        'Show information about current API key.  (Requires current API connection to be using an API key.)',
      tags: ['api_key'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api_key',
    describeRoute({
      description:
        'Delete current API key.  (Requires current API connection to be using an API key.)',
      operationId: 'ApiKeyDeleteCurrent',
      responses: {
        '204': { description: 'No body.', 'x-ms-summary': 'No body.' },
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
      summary: 'Delete current API key.  (Requires current API connection to be using an API key.)',
      tags: ['api_key'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api_key',
    describeRoute({
      description:
        'Update current API key.  (Requires current API connection to be using an API key.)',
      operationId: 'ApiKeyUpdateCurrent',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiKeyEntitySchema)) },
          },
          description: 'The ApiKey object.',
          'x-ms-summary': 'The ApiKey object.',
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
      summary: 'Update current API key.  (Requires current API connection to be using an API key.)',
      tags: ['api_key'],
    }),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          expires_at: Type.Optional(
            Type.String({
              format: 'date-time',
              description: 'API Key expiration date',
              examples: ['2000-01-01T01:00:00Z'],
            }),
          ),
          name: Type.Optional(
            Type.String({
              description: 'Internal name for the API Key.  For your use.',
              examples: ['My Main API Key'],
            }),
          ),
          permission_set: Type.Optional(
            Type.Union(
              [
                Type.Literal('none'),
                Type.Literal('full'),
                Type.Literal('desktop_app'),
                Type.Literal('sync_app'),
                Type.Literal('office_integration'),
                Type.Literal('mobile_app'),
              ],
              {
                description:
                  'Permissions for this API Key.  Keys with the `desktop_app` permission set only have the ability to do the functions provided in our Desktop App (File and Share Link operations).  Additional permission sets may become available in the future, such as for a Site Admin to give a key with no administrator privileges.  If you have ideas for permission sets, please let us know.',
                examples: ['full'],
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
