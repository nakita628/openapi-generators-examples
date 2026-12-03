import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { FormShowSchema, FormsIndexSchema } from '../components'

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

export const formsHandler = new Hono()
  .get(
    '/forms',
    describeRoute({
      description:
        'Returns an index of all available VA forms. Optionally, pass a query parameter to filter forms by form number or title.',
      operationId: 'findForms',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ data: Type.Array(FormsIndexSchema) })),
              ),
            },
          },
          description: 'VA Forms index response',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    message: Type.Optional(
                      Type.String({ examples: ['Invalid authentication credentials'] }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Unauthorized',
        },
        '429': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    message: Type.Optional(Type.String({ examples: ['API rate limit exceeded'] })),
                  }),
                ),
              ),
            },
          },
          description: 'Too many requests',
        },
      },
      security: [{ apikey: [] }],
      summary: 'Returns all VA Forms and their last revision date',
      tags: ['Forms'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ query: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/forms/:form_name',
    describeRoute({
      description: 'Returns a single form and the full revision history',
      operationId: 'findFormByFormName',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Object({ data: FormShowSchema }))),
            },
          },
          description: 'VA Form Show response',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    message: Type.Optional(
                      Type.String({ examples: ['Invalid authentication credentials'] }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Unauthorized',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    errors: Type.Array(
                      Type.Object({
                        message: Type.Optional(Type.String({ examples: ['Form not found'] })),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Not Found',
        },
        '429': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    message: Type.Optional(Type.String({ examples: ['API rate limit exceeded'] })),
                  }),
                ),
              ),
            },
          },
          description: 'Too many requests',
        },
      },
      security: [{ apikey: [] }],
      summary: 'Find form by form name',
      tags: ['Forms'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ form_name: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
