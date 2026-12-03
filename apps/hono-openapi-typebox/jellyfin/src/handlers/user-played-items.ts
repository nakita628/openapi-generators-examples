import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ProblemDetailsSchema, UserItemDataDtoSchema } from '../components'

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

export const userPlayedItemsHandler = new Hono()
  .post(
    '/UserPlayedItems/:itemId',
    describeRoute({
      tags: ['UserData'],
      summary: 'Marks an item as played for user.',
      operationId: 'MarkPlayedItem',
      responses: {
        '200': {
          description: 'Item marked as played.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UserItemDataDtoSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(UserItemDataDtoSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(UserItemDataDtoSchema)),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          description: 'Item not found.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
        },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ itemId: Type.String({ format: 'uuid' }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          userId: Type.Optional(Type.String({ format: 'uuid' })),
          datePlayed: Type.Optional(Type.String({ format: 'date-time' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/UserPlayedItems/:itemId',
    describeRoute({
      tags: ['UserData'],
      summary: 'Marks an item as unplayed for user.',
      operationId: 'MarkUnplayedItem',
      responses: {
        '200': {
          description: 'Item marked as unplayed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UserItemDataDtoSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(UserItemDataDtoSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(UserItemDataDtoSchema)),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          description: 'Item not found.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
        },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ itemId: Type.String({ format: 'uuid' }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ userId: Type.Optional(Type.String({ format: 'uuid' })) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
