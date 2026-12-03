import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { NewAddressSchema, NewAddressRequestSchema } from '../components'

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

export const newAddressHandler = new Hono().post(
  '/newAddress',
  describeRoute({
    deprecated: false,
    description:
      "Generates a new ethereum addresses you can use to send or receive funds. Do not lose the password! We can't restore access to an address if you lose it.",
    operationId: 'newAddress',
    responses: {
      '200': {
        content: {
          'application/json': {
            example: {
              ethereumaddress: '0x71892889ed4d79d88ab6ea3783b571b8ece9bef4',
              ok: true,
              password: 'padN39QkRA2hJ',
            },
            schema: resolver(toStandardSchemaV1(NewAddressSchema)),
          },
        },
        description: '',
        headers: {},
      },
    },
    security: [],
    summary: 'newAddress',
    tags: ['Address Requests'],
  }),
  validator(
    'header',
    toStandardSchemaV1(
      Type.Object({
        authorization: Type.String({ examples: ['q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m'] }),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(NewAddressRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
