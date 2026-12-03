import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { CalculatediscountsandtaxesBundlesRequestSchema } from '../components'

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

export const pubHandler = new Hono().post(
  '/pub/bundles',
  describeRoute({
    deprecated: false,
    description: 'Calculate discounts and taxes',
    operationId: 'Calculatediscountsandtaxes(Bundles)',
    responses: { '200': { description: 'OK' } },
    servers: [
      {
        url: 'http://example.com/.{environment}.com.br/api/rnb',
        variables: { environment: { default: 'vtexcommercestable' } },
      },
    ],
    summary: 'Calculate discounts and taxes (Bundles)',
    tags: ['Bundles'],
  }),
  validator(
    'header',
    toStandardSchemaV1(
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(CalculatediscountsandtaxesBundlesRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
