import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { NodeSchema, ObjectSchema, PetSchema } from '../components'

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

export const anythingHandler = new Hono()
  .get(
    '/anything/array-of-primitives',
    describeRoute({
      summary: 'Array of primitives',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anything/object',
    describeRoute({
      summary: 'Object (also demonstrates readonly/writeonly)',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ObjectSchema)) } },
        },
      },
    }),
    validator('json', toStandardSchemaV1(ObjectSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anything/markdown',
    describeRoute({
      summary: 'Markdown',
      responses: {
        '200': {
          description: 'Test\n - Bullet one\n - Bullet two\n *italics*',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ObjectSchema)) } },
        },
        '400': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ObjectSchema)) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anything/array-of-objects',
    describeRoute({
      summary: 'Array of objects',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(ObjectSchema))) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anything/polymorphism',
    describeRoute({
      summary: 'Polymorphism',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Union([Type.String(), PetSchema, Type.String()])),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anything/recursive',
    describeRoute({
      summary: 'Recursive $ref lookup',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(NodeSchema))) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anything/returns-as-json-but-is-actually-string',
    describeRoute({
      summary: 'Returns as JSON, but is actually a simple string',
      description:
        "This example is to ensure that we don't hard fail out on attempting to parse a non-JSON string as JSON, and instead fallback to the standard syntax highlighter.",
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.String({ format: 'uuid' }))),
              examples: { response: { value: '96fab4bb-ff68-43e2-94d8-7046f3173d9c' } },
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
