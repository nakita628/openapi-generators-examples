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

export const rootHandler = new Hono().get(
  '/',
  describeRoute({
    description: 'Check if an IP address is proxy',
    responses: {
      '200': {
        content: {
          'text/html; charset=UTF-8': {
            examples: {
              '0': {
                value:
                  '{"response": "","countryCode": "","countryName": "","regionName": "","cityName": "","isp": "","domain": "","usageType":"","asn":"","as": "","lastSeen": "","proxyType":"","isProxy": "","threat": "","provider": ""}',
              },
            },
            schema: resolver(toStandardSchemaV1(Type.String())),
          },
        },
        description: 'Get response from IP2Proxy',
      },
    },
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        package: Type.Optional(Type.String()),
        ip: Type.String(),
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xml')])),
        key: Type.String(),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
