import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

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
                    Schema.toStandardSchemaV1(
                      Schema.Struct({
                        countCountries: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description: 'The number if countries in total.',
                          }),
                        ),
                        countNetworks: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description: 'The number of total networks.',
                          }),
                        ),
                        countries: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              countryCode: Schema.optionalKey(
                                Schema.String.annotate({ description: 'The countries ISO code.' }),
                              ),
                              countryName: Schema.optionalKey(
                                Schema.String.annotate({ description: 'The countries full name.' }),
                              ),
                              countryPrefix: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'The countries number prefix.',
                                }),
                              ),
                              networks: Schema.optionalKey(
                                Schema.Array(
                                  Schema.Struct({
                                    comment: Schema.optionalKey(
                                      Schema.String.annotate({
                                        description: 'Any information which might be of interest.',
                                      }),
                                    ),
                                    features: Schema.optionalKey(
                                      Schema.Array(Schema.String).annotate({
                                        description: 'The features supported by this network.',
                                      }),
                                    ),
                                    mcc: Schema.optionalKey(
                                      Schema.String.annotate({
                                        description: 'The mobile country code.',
                                      }),
                                    ),
                                    mncs: Schema.optionalKey(
                                      Schema.Array(Schema.String).annotate({
                                        description: 'The mobile network code(s).',
                                      }),
                                    ),
                                    networkName: Schema.optionalKey(
                                      Schema.String.annotate({
                                        description: 'The full name of the carrier.',
                                      }),
                                    ),
                                    price: Schema.optionalKey(
                                      Schema.Number.check(
                                        Schema.isBetween({
                                          minimum: -3.4028234663852886e38,
                                          maximum: 3.4028234663852886e38,
                                        }),
                                      ),
                                    ),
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
    Schema.toStandardSchemaV1(
      Schema.Struct({
        country: Schema.optionalKey(Schema.String),
        format: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
