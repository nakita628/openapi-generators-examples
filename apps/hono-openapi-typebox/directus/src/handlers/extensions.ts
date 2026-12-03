import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ExtensionsSchema, NotFoundErrorResponse, UnauthorizedErrorResponse } from '../components'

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

export const extensionsHandler = new Hono()
  .get(
    '/extensions',
    describeRoute({
      summary: 'List Extensions',
      description: 'List the installed extensions and their configuration in the project.',
      operationId: 'listExtensions',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ data: Type.Optional(Type.Array(ExtensionsSchema)) }),
                ),
              ),
            },
          },
          description: 'Successful request',
        },
        '401': UnauthorizedErrorResponse,
      },
      tags: ['Extensions'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/extensions/:name',
    describeRoute({
      summary: 'Update an Extension',
      description: 'Update an existing extension.',
      operationId: 'updateExtensions',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ data: Type.Optional(ExtensionsSchema) })),
              ),
            },
          },
          description: 'Successful request',
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      tags: ['Extensions'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          meta: Type.Optional(
            Type.Object(
              {
                enabled: Type.Optional(
                  Type.Boolean({
                    description: 'Whether or not the extension is enabled.',
                    examples: [true],
                  }),
                ),
              },
              {
                description:
                  'Directus metadata for the extension. Where the configuration for the extension in the current project is stored.',
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/extensions/:bundle/:name',
    describeRoute({
      summary: 'Update an Extension',
      description: 'Update an existing extension.',
      operationId: 'updateExtensionBundle',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ data: Type.Optional(ExtensionsSchema) })),
              ),
            },
          },
          description: 'Successful request',
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      tags: ['Extensions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ bundle: Type.String(), name: Type.String() })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          meta: Type.Optional(
            Type.Object(
              {
                enabled: Type.Optional(
                  Type.Boolean({
                    description: 'Whether or not the extension is enabled.',
                    examples: [true],
                  }),
                ),
              },
              {
                description:
                  'Directus metadata for the extension. Where the configuration for the extension in the current project is stored.',
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
