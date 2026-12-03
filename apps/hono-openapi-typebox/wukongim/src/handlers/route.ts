import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { IMAddressResponseSchema, BatchIMAddressResponseSchema } from '../components'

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

export const routeHandler = new Hono()
  .get(
    '/route',
    describeRoute({
      summary: 'Get User IM Address',
      description: 'Get the IM connection address for users',
      tags: ['Route'],
      responses: {
        '200': {
          description: 'IM connection addresses',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(IMAddressResponseSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          intranet: Type.Optional(Type.Union([Type.Literal(0), Type.Literal(1)], { default: 0 })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/route/batch',
    describeRoute({
      summary: 'Batch Get User IM Addresses',
      description: 'Get IM connection addresses for multiple users',
      tags: ['Route'],
      responses: {
        '200': {
          description: 'Batch IM connection addresses',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(BatchIMAddressResponseSchema))),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          intranet: Type.Optional(Type.Union([Type.Literal(0), Type.Literal(1)], { default: 0 })),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(Type.Array(Type.String(), { examples: [['user1', 'user2', 'user3']] })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
