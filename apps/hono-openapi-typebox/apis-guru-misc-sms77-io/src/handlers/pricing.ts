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

export const pricingHandler = new Hono().get(
  '/pricing',
  describeRoute({
    operationId: 'Pricing',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  schema: resolver(
                    toStandardSchemaV1(
                      Type.Object({
                        countCountries: Type.Optional(
                          Type.Integer({ description: 'The number if countries in total.' }),
                        ),
                        countNetworks: Type.Optional(
                          Type.Integer({ description: 'The number of total networks.' }),
                        ),
                        countries: Type.Optional(
                          Type.Array(
                            Type.Object({
                              countryCode: Type.Optional(
                                Type.String({ description: 'The countries ISO code.' }),
                              ),
                              countryName: Type.Optional(
                                Type.String({ description: 'The countries full name.' }),
                              ),
                              countryPrefix: Type.Optional(
                                Type.String({ description: 'The countries number prefix.' }),
                              ),
                              networks: Type.Optional(
                                Type.Array(
                                  Type.Object({
                                    comment: Type.Optional(
                                      Type.String({
                                        description: 'Any information which might be of interest.',
                                      }),
                                    ),
                                    features: Type.Optional(
                                      Type.Array(Type.String(), {
                                        description: 'The features supported by this network.',
                                      }),
                                    ),
                                    mcc: Type.Optional(
                                      Type.String({ description: 'The mobile country code.' }),
                                    ),
                                    mncs: Type.Optional(
                                      Type.Array(Type.String(), {
                                        description: 'The mobile network code(s).',
                                      }),
                                    ),
                                    networkName: Type.Optional(
                                      Type.String({ description: 'The full name of the carrier.' }),
                                    ),
                                    price: Type.Optional(Type.Number()),
                                  }),
                                ),
                              ),
                            }),
                          ),
                        ),
                      }),
                    ),
                  ),
                },
              },
            },
          },
          'text/csv': {
            examples: {
              response: {
                value:
                  'countryCode,countryName,countryPrefix,mcc,mncs,networkName,price,features,comment "DE";"Germany";"49";"262";"15";" (Airdata)";"0.075";"";""\n',
              },
            },
          },
        },
        description: 'OK',
      },
    },
    tags: ['pricing'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({ country: Type.Optional(Type.String()), format: Type.Optional(Type.String()) }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
