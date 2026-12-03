import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { PetSchema } from '../components'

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

export const anythingHandler = new Hono().post(
  '/anything',
  describeRoute({
    description:
      'https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#operationObject',
    deprecated: true,
    responses: {
      '200': {
        description: 'successful operation',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(PetSchema))) },
        },
      },
      '400': { description: 'Invalid status value' },
    },
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        filter: Type.Optional(Type.Union([Type.Literal('active'), Type.Literal('inactive')])),
        filterLegacy: Type.Optional(Type.Union([Type.Literal('active'), Type.Literal('inactive')])),
        status: Type.Array(
          Type.Optional(
            Type.Union([Type.Literal('available'), Type.Literal('pending'), Type.Literal('sold')], {
              deprecated: true,
              default: 'available',
            }),
          ),
        ),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(PetSchema)),
  (c) => { throw new Error('Not implemented') },
)
