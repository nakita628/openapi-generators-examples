import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ConfigExternalPriceSourceRequestSchema } from '../components'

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

export const configHandler = new Hono().put(
  '/config',
  describeRoute({
    description:
      'This route facilitates setting up an external price source in Pricing Hub. It also allows you to activate or deactivate that source in a given account. \r\n\r\n>ℹ️ This feature is in closed beta, available only for selected customers. If you have any questions, contact our [Support](https://support.vtex.com/hc/en-us/requests). ',
    operationId: 'ConfigExternalPriceSource',
    responses: { '200': { description: 'OK' } },
    summary: 'Configure External Price Source',
    tags: ['Pricing Hub Prices'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({ an: Type.Optional(Type.String({ examples: ['apiexamples'] })) }),
    ),
  ),
  validator(
    'header',
    toStandardSchemaV1(
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/json' })),
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        'x-vtex-api-appkey': Type.Optional(Type.String({ default: '{{X-VTEX-API-AppKey}}' })),
        'x-vtex-api-apptoken': Type.Optional(Type.String({ default: '{{X-VTEX-API-AppToken}}' })),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(ConfigExternalPriceSourceRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
