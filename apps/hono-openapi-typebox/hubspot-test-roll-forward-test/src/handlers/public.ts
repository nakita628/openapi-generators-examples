import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { TestListWidgetResponseSchema, ErrorResponse } from '../components'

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

export const publicHandler = new Hono()
  .get(
    '/public/api/versioning/test/2026-09/widgets',
    describeRoute({
      tags: ['Basic'],
      operationId: 'get-/public/api/versioning/test/2026-09/widgets',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TestListWidgetResponseSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/public/api/versioning/test/2026-09/widgets',
    describeRoute({
      tags: ['Basic'],
      operationId: 'post-/public/api/versioning/test/2026-09/widgets',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.String({ examples: [null] }))),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [],
    }),
    validator('json', toStandardSchemaV1(Type.String({ examples: [null] }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/api/versioning/test/2026-09/widgets/:widgetId',
    describeRoute({
      tags: ['Basic'],
      operationId: 'get-/public/api/versioning/test/2026-09/widgets/{widgetId}',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.String({ examples: [null] }))),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ widgetId: Type.String({ examples: [null] }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/public/api/versioning/test/2026-09/widgets/:widgetId',
    describeRoute({
      tags: ['Basic'],
      operationId: 'put-/public/api/versioning/test/2026-09/widgets/{widgetId}',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.String({ examples: [null] }))),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ widgetId: Type.String({ examples: [null] }) })),
    ),
    validator('json', toStandardSchemaV1(Type.String({ examples: [null] }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/public/api/versioning/test/2026-09/widgets/:widgetId',
    describeRoute({
      tags: ['Basic'],
      operationId: 'delete-/public/api/versioning/test/2026-09/widgets/{widgetId}',
      responses: { '204': { description: 'No content', content: {} }, default: ErrorResponse },
      security: [],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ widgetId: Type.String({ examples: [null] }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
