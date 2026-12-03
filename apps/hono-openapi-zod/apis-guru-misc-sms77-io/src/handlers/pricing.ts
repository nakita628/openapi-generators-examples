import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
                    z.object({
                      countCountries: z
                        .int()
                        .meta({ description: 'The number if countries in total.' })
                        .exactOptional(),
                      countNetworks: z
                        .int()
                        .meta({ description: 'The number of total networks.' })
                        .exactOptional(),
                      countries: z
                        .array(
                          z.object({
                            countryCode: z
                              .string()
                              .meta({ description: 'The countries ISO code.' })
                              .exactOptional(),
                            countryName: z
                              .string()
                              .meta({ description: 'The countries full name.' })
                              .exactOptional(),
                            countryPrefix: z
                              .string()
                              .meta({ description: 'The countries number prefix.' })
                              .exactOptional(),
                            networks: z
                              .array(
                                z.object({
                                  comment: z
                                    .string()
                                    .meta({
                                      description: 'Any information which might be of interest.',
                                    })
                                    .exactOptional(),
                                  features: z
                                    .array(z.string())
                                    .meta({
                                      description: 'The features supported by this network.',
                                    })
                                    .exactOptional(),
                                  mcc: z
                                    .string()
                                    .meta({ description: 'The mobile country code.' })
                                    .exactOptional(),
                                  mncs: z
                                    .array(z.string())
                                    .meta({ description: 'The mobile network code(s).' })
                                    .exactOptional(),
                                  networkName: z
                                    .string()
                                    .meta({ description: 'The full name of the carrier.' })
                                    .exactOptional(),
                                  price: z.float32().exactOptional(),
                                }),
                              )
                              .exactOptional(),
                          }),
                        )
                        .exactOptional(),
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
  validator(
    'query',
    z.object({ country: z.string().exactOptional(), format: z.string().exactOptional() }),
  ),
  (c) => { throw new Error('Not implemented') },
)
