import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
                    v.partial(
                      v.object({
                        countCountries: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('The number if countries in total.'),
                        ),
                        countNetworks: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('The number of total networks.'),
                        ),
                        countries: v.array(
                          v.partial(
                            v.object({
                              countryCode: v.pipe(
                                v.string(),
                                v.description('The countries ISO code.'),
                              ),
                              countryName: v.pipe(
                                v.string(),
                                v.description('The countries full name.'),
                              ),
                              countryPrefix: v.pipe(
                                v.string(),
                                v.description('The countries number prefix.'),
                              ),
                              networks: v.array(
                                v.partial(
                                  v.object({
                                    comment: v.pipe(
                                      v.string(),
                                      v.description('Any information which might be of interest.'),
                                    ),
                                    features: v.pipe(
                                      v.array(v.string()),
                                      v.description('The features supported by this network.'),
                                    ),
                                    mcc: v.pipe(
                                      v.string(),
                                      v.description('The mobile country code.'),
                                    ),
                                    mncs: v.pipe(
                                      v.array(v.string()),
                                      v.description('The mobile network code(s).'),
                                    ),
                                    networkName: v.pipe(
                                      v.string(),
                                      v.description('The full name of the carrier.'),
                                    ),
                                    price: v.pipe(
                                      v.number(),
                                      v.minValue(-3.4028234663852886e38),
                                      v.maxValue(3.4028234663852886e38),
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
  validator('query', v.partial(v.object({ country: v.string(), format: v.string() }))),
  (c) => { throw new Error('Not implemented') },
)
