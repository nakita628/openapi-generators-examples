import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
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

export const versionHandler = new Hono().get(
  '/:version',
  describeRoute({
    description: '',
    operationId: 'Retrieve the Entry Point on Version',
    responses: {
      '200': {
        content: {
          'application/vnd.siren+json': {
            examples: {
              response: {
                value: {
                  links: {
                    accounts: 'https://api.ecota.co/v2/accounts',
                    addresses: 'https://api.ecota.co/v2/addresses',
                    catchement_areas: 'https://api.ecota.co/v2/catchement_areas',
                    products: 'https://api.ecota.co/v2/products',
                    promotional_codes: 'https://api.ecota.co/v2/promotional_codes',
                    rides: 'https://api.ecota.co/v2/rides',
                    self: 'https://api.ecota.co/v2',
                  },
                },
              },
            },
          },
        },
        description: 'OK',
        headers: {},
      },
    },
    summary: 'Retrieve the Entry Point on Version',
    tags: ['EcoTa.co API Root'],
  }),
  validator('param', toStandardSchemaV1(Type.Object({ version: Type.String() }))),
  (c) => { throw new Error('Not implemented') },
)
