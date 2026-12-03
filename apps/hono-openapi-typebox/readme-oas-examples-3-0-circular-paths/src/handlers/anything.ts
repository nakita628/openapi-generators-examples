import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { OffsetSchema, SalesLineSchema } from '../components'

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
    '/anything',
    describeRoute({
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    dateTime: Type.Optional(Type.String({ format: 'date-time' })),
                    offsetAfter: Type.Optional(OffsetSchema),
                    offsetBefore: Type.Optional(OffsetSchema),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/anything',
    describeRoute({
      description:
        'This operation is different because it has a circular ref array as a parameter and in its response, but not its request body.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(SalesLineSchema))),
            },
          },
        },
        '201': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SalesLineSchema)) },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ content: Type.Optional(Type.Array(SalesLineSchema)) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything',
    describeRoute({ responses: { '200': { description: 'OK' } } }),
    validator('json', toStandardSchemaV1(Type.Object({ circular: Type.Optional(OffsetSchema) }))),
    (c) => { throw new Error('Not implemented') },
  )
