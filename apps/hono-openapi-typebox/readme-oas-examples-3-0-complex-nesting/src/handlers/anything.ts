import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ObjectOfEverythingSchema, ArrayOfFlatObjectsSchema, FlatObjectSchema } from '../components'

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
  .put(
    '/anything/top-level-array',
    describeRoute({
      summary: 'Array of Everything',
      description:
        'This payload is an array containing a complex payload of arrays, objects, and primitives.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(ObjectOfEverythingSchema))),
            },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(Type.Array(ObjectOfEverythingSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/top-level-array',
    describeRoute({
      summary: 'Simple Array',
      description: 'This payload is an array containing a simple flat object.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ArrayOfFlatObjectsSchema)) },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(ArrayOfFlatObjectsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/top-level-object/simple',
    describeRoute({
      summary: 'Simple Object',
      description: 'This payload is an object comprised of simple flat objects.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ nestedObject: Type.Optional(FlatObjectSchema) })),
              ),
            },
          },
        },
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          nestedObject_1: Type.Optional(FlatObjectSchema),
          nestedObject_2: Type.Optional(FlatObjectSchema),
          nestedObject_3: Type.Optional(FlatObjectSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
