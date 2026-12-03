import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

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
                    type({
                      'countCountries?': type('number.integer').describe(
                        'The number if countries in total.',
                      ),
                      'countNetworks?': type('number.integer').describe(
                        'The number of total networks.',
                      ),
                      'countries?': type(
                        type({
                          'countryCode?': type('string').describe('The countries ISO code.'),
                          'countryName?': type('string').describe('The countries full name.'),
                          'countryPrefix?': type('string').describe('The countries number prefix.'),
                          'networks?': type(
                            type({
                              'comment?': type('string').describe(
                                'Any information which might be of interest.',
                              ),
                              'features?': type('string[]').describe(
                                'The features supported by this network.',
                              ),
                              'mcc?': type('string').describe('The mobile country code.'),
                              'mncs?': type('string[]').describe('The mobile network code(s).'),
                              'networkName?': type('string').describe(
                                'The full name of the carrier.',
                              ),
                              'price?': type('number')
                                .atLeast(-3.4028234663852886e38)
                                .atMost(3.4028234663852886e38),
                            }),
                          ).array(),
                        }),
                      ).array(),
                    }),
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
  validator('query', type({ 'country?': 'string', 'format?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
