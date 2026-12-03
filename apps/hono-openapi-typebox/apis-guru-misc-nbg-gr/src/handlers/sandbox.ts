import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ErrorResponseSchema, SandboxSchema, SandboxRequestSchema } from '../components'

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

export const sandboxHandler = new Hono()
  .put(
    '/sandbox',
    describeRoute({
      description: 'Import Sandbox',
      responses: {
        '204': {
          description: 'No Content',
          headers: {
            'x-fapi-interaction-id': {
              description: 'An RFC4122 UID used as a correlation id',
              schema: {
                description: 'An RFC4122 UID used as a correlation id',
                format: '',
                type: 'string',
              },
            },
          },
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
            'application/json; charset=utf-8': {
              schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Bad request',
          headers: {
            'x-fapi-interaction-id': {
              description: 'An RFC4122 UID used as a correlation id',
              schema: {
                description: 'An RFC4122 UID used as a correlation id',
                format: '',
                type: 'string',
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          headers: {
            'x-fapi-interaction-id': {
              description: 'An RFC4122 UID used as a correlation id',
              schema: {
                description: 'An RFC4122 UID used as a correlation id',
                format: '',
                type: 'string',
              },
            },
          },
        },
        '403': {
          description: 'Forbidden',
          headers: {
            'x-fapi-interaction-id': {
              description: 'An RFC4122 UID used as a correlation id',
              schema: {
                description: 'An RFC4122 UID used as a correlation id',
                format: '',
                type: 'string',
              },
            },
          },
        },
        '404': {
          description: 'Not Found',
          headers: {
            'x-fapi-interaction-id': {
              description: 'An RFC4122 UID used as a correlation id',
              schema: {
                description: 'An RFC4122 UID used as a correlation id',
                format: '',
                type: 'string',
              },
            },
          },
        },
        '405': {
          description: 'Method Not Allowed',
          headers: {
            'x-fapi-interaction-id': {
              description: 'An RFC4122 UID used as a correlation id',
              schema: {
                description: 'An RFC4122 UID used as a correlation id',
                format: '',
                type: 'string',
              },
            },
          },
        },
        '406': {
          description: 'Not Acceptable',
          headers: {
            'x-fapi-interaction-id': {
              description: 'An RFC4122 UID used as a correlation id',
              schema: {
                description: 'An RFC4122 UID used as a correlation id',
                format: '',
                type: 'string',
              },
            },
          },
        },
        '415': {
          description: 'Unsupported Media Type',
          headers: {
            'x-fapi-interaction-id': {
              description: 'An RFC4122 UID used as a correlation id',
              schema: {
                description: 'An RFC4122 UID used as a correlation id',
                format: '',
                type: 'string',
              },
            },
          },
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
            'application/json; charset=utf-8': {
              schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Internal Server Error',
          headers: {
            'x-fapi-interaction-id': {
              description: 'An RFC4122 UID used as a correlation id',
              schema: {
                description: 'An RFC4122 UID used as a correlation id',
                format: '',
                type: 'string',
              },
            },
          },
        },
      },
      security: [
        {
          'Authorization-Code-Token': [
            'sandbox-uk-account-info-api-v1 offline_access',
            'accounts offline_access',
          ],
          'Client-Id': [],
        },
      ],
      summary: 'Import Sandbox',
      tags: ['Sandbox'],
    }),
    validator('json', toStandardSchemaV1(SandboxSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox',
    describeRoute({
      description: 'Create Sandbox',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SandboxSchema)) },
            'application/json; charset=utf-8': {
              schema: resolver(toStandardSchemaV1(SandboxSchema)),
            },
          },
          description: 'Created',
          headers: {
            'x-fapi-interaction-id': {
              description: 'An RFC4122 UID used as a correlation id',
              schema: {
                description: 'An RFC4122 UID used as a correlation id',
                format: '',
                type: 'string',
              },
            },
          },
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
            'application/json; charset=utf-8': {
              schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Bad request',
          headers: {
            'x-fapi-interaction-id': {
              description: 'An RFC4122 UID used as a correlation id',
              schema: {
                description: 'An RFC4122 UID used as a correlation id',
                format: '',
                type: 'string',
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          headers: {
            'x-fapi-interaction-id': {
              description: 'An RFC4122 UID used as a correlation id',
              schema: {
                description: 'An RFC4122 UID used as a correlation id',
                format: '',
                type: 'string',
              },
            },
          },
        },
        '403': {
          description: 'Forbidden',
          headers: {
            'x-fapi-interaction-id': {
              description: 'An RFC4122 UID used as a correlation id',
              schema: {
                description: 'An RFC4122 UID used as a correlation id',
                format: '',
                type: 'string',
              },
            },
          },
        },
        '404': {
          description: 'Not Found',
          headers: {
            'x-fapi-interaction-id': {
              description: 'An RFC4122 UID used as a correlation id',
              schema: {
                description: 'An RFC4122 UID used as a correlation id',
                format: '',
                type: 'string',
              },
            },
          },
        },
        '405': {
          description: 'Method Not Allowed',
          headers: {
            'x-fapi-interaction-id': {
              description: 'An RFC4122 UID used as a correlation id',
              schema: {
                description: 'An RFC4122 UID used as a correlation id',
                format: '',
                type: 'string',
              },
            },
          },
        },
        '406': {
          description: 'Not Acceptable',
          headers: {
            'x-fapi-interaction-id': {
              description: 'An RFC4122 UID used as a correlation id',
              schema: {
                description: 'An RFC4122 UID used as a correlation id',
                format: '',
                type: 'string',
              },
            },
          },
        },
        '415': {
          description: 'Unsupported Media Type',
          headers: {
            'x-fapi-interaction-id': {
              description: 'An RFC4122 UID used as a correlation id',
              schema: {
                description: 'An RFC4122 UID used as a correlation id',
                format: '',
                type: 'string',
              },
            },
          },
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
            'application/json; charset=utf-8': {
              schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Internal Server Error',
          headers: {
            'x-fapi-interaction-id': {
              description: 'An RFC4122 UID used as a correlation id',
              schema: {
                description: 'An RFC4122 UID used as a correlation id',
                format: '',
                type: 'string',
              },
            },
          },
        },
      },
      security: [
        {
          'Authorization-Code-Token': [
            'sandbox-uk-account-info-api-v1 offline_access',
            'accounts offline_access',
          ],
          'Client-Id': [],
        },
      ],
      summary: 'Create Sandbox',
      tags: ['Sandbox'],
    }),
    validator('json', toStandardSchemaV1(SandboxRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sandbox/:sandboxId',
    describeRoute({
      description: 'Export Sandbox',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SandboxSchema)) },
            'application/json; charset=utf-8': {
              schema: resolver(toStandardSchemaV1(SandboxSchema)),
            },
          },
          description: 'OK',
          headers: {
            'x-fapi-interaction-id': {
              description: 'An RFC4122 UID used as a correlation id',
              schema: {
                description: 'An RFC4122 UID used as a correlation id',
                format: '',
                type: 'string',
              },
            },
          },
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
            'application/json; charset=utf-8': {
              schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Bad request',
          headers: {
            'x-fapi-interaction-id': {
              description: 'An RFC4122 UID used as a correlation id',
              schema: {
                description: 'An RFC4122 UID used as a correlation id',
                format: '',
                type: 'string',
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          headers: {
            'x-fapi-interaction-id': {
              description: 'An RFC4122 UID used as a correlation id',
              schema: {
                description: 'An RFC4122 UID used as a correlation id',
                format: '',
                type: 'string',
              },
            },
          },
        },
        '403': {
          description: 'Forbidden',
          headers: {
            'x-fapi-interaction-id': {
              description: 'An RFC4122 UID used as a correlation id',
              schema: {
                description: 'An RFC4122 UID used as a correlation id',
                format: '',
                type: 'string',
              },
            },
          },
        },
        '404': {
          description: 'Not Found',
          headers: {
            'x-fapi-interaction-id': {
              description: 'An RFC4122 UID used as a correlation id',
              schema: {
                description: 'An RFC4122 UID used as a correlation id',
                format: '',
                type: 'string',
              },
            },
          },
        },
        '405': {
          description: 'Method Not Allowed',
          headers: {
            'x-fapi-interaction-id': {
              description: 'An RFC4122 UID used as a correlation id',
              schema: {
                description: 'An RFC4122 UID used as a correlation id',
                format: '',
                type: 'string',
              },
            },
          },
        },
        '406': {
          description: 'Not Acceptable',
          headers: {
            'x-fapi-interaction-id': {
              description: 'An RFC4122 UID used as a correlation id',
              schema: {
                description: 'An RFC4122 UID used as a correlation id',
                format: '',
                type: 'string',
              },
            },
          },
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
            'application/json; charset=utf-8': {
              schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Internal Server Error',
          headers: {
            'x-fapi-interaction-id': {
              description: 'An RFC4122 UID used as a correlation id',
              schema: {
                description: 'An RFC4122 UID used as a correlation id',
                format: '',
                type: 'string',
              },
            },
          },
        },
      },
      security: [
        {
          'Authorization-Code-Token': [
            'sandbox-uk-account-info-api-v1 offline_access',
            'accounts offline_access',
          ],
          'Client-Id': [],
        },
      ],
      summary: 'Export Sandbox',
      tags: ['Sandbox'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          sandboxId: Type.Union([Type.String({ description: 'Sandbox Id' }), Type.Null()]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sandbox/:sandboxId',
    describeRoute({
      description: 'Delete Sandbox',
      responses: {
        '204': {
          description: 'No Content',
          headers: {
            'x-fapi-interaction-id': {
              description: 'An RFC4122 UID used as a correlation id',
              schema: {
                description: 'An RFC4122 UID used as a correlation id',
                format: '',
                type: 'string',
              },
            },
          },
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
            'application/json; charset=utf-8': {
              schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Bad request',
          headers: {
            'x-fapi-interaction-id': {
              description: 'An RFC4122 UID used as a correlation id',
              schema: {
                description: 'An RFC4122 UID used as a correlation id',
                format: '',
                type: 'string',
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          headers: {
            'x-fapi-interaction-id': {
              description: 'An RFC4122 UID used as a correlation id',
              schema: {
                description: 'An RFC4122 UID used as a correlation id',
                format: '',
                type: 'string',
              },
            },
          },
        },
        '403': {
          description: 'Forbidden',
          headers: {
            'x-fapi-interaction-id': {
              description: 'An RFC4122 UID used as a correlation id',
              schema: {
                description: 'An RFC4122 UID used as a correlation id',
                format: '',
                type: 'string',
              },
            },
          },
        },
        '404': {
          description: 'Not Found',
          headers: {
            'x-fapi-interaction-id': {
              description: 'An RFC4122 UID used as a correlation id',
              schema: {
                description: 'An RFC4122 UID used as a correlation id',
                format: '',
                type: 'string',
              },
            },
          },
        },
        '405': {
          description: 'Method Not Allowed',
          headers: {
            'x-fapi-interaction-id': {
              description: 'An RFC4122 UID used as a correlation id',
              schema: {
                description: 'An RFC4122 UID used as a correlation id',
                format: '',
                type: 'string',
              },
            },
          },
        },
        '406': {
          description: 'Not Acceptable',
          headers: {
            'x-fapi-interaction-id': {
              description: 'An RFC4122 UID used as a correlation id',
              schema: {
                description: 'An RFC4122 UID used as a correlation id',
                format: '',
                type: 'string',
              },
            },
          },
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
            'application/json; charset=utf-8': {
              schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Internal Server Error',
          headers: {
            'x-fapi-interaction-id': {
              description: 'An RFC4122 UID used as a correlation id',
              schema: {
                description: 'An RFC4122 UID used as a correlation id',
                format: '',
                type: 'string',
              },
            },
          },
        },
      },
      security: [
        {
          'Authorization-Code-Token': [
            'sandbox-uk-account-info-api-v1 offline_access',
            'accounts offline_access',
          ],
          'Client-Id': [],
        },
      ],
      summary: 'Delete Sandbox',
      tags: ['Sandbox'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          sandboxId: Type.Union([Type.String({ description: 'Sandbox Id' }), Type.Null()]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
