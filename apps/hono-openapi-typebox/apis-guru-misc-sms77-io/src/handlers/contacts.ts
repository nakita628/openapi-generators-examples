import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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

export const contactsHandler = new Hono()
  .get(
    '/contacts',
    describeRoute({
      operationId: 'ContactsGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.String({ examples: ['"1";"Tommy Tester";"0049179876543210"'] }),
                ),
              ),
            },
            'text/csv': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.String({ examples: ['"1";"Tommy Tester";"0049179876543210"'] }),
                ),
              ),
            },
          },
          description: 'OK (CSV)',
        },
      },
      tags: ['contacts'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          action: Type.Literal('read'),
          json: Type.Optional(Type.Union([Type.Literal(0), Type.Literal(1)], { default: 0 })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contacts',
    describeRoute({
      operationId: 'ContactsPOST',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.String({ examples: [152] }))),
            },
            'text/plain': {
              schema: resolver(toStandardSchemaV1(Type.String({ examples: [152] }))),
            },
          },
          description: 'OK',
        },
      },
      tags: ['contacts'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          action: Type.Union([Type.Literal('del'), Type.Literal('write')]),
          json: Type.Optional(Type.Union([Type.Literal(0), Type.Literal(1)], { default: 0 })),
          id: Type.Optional(Type.String()),
          nick: Type.Optional(Type.String()),
          empfaenger: Type.Optional(Type.String()),
          email: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
