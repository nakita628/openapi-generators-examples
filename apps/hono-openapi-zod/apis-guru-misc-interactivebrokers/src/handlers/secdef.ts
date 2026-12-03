import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const secdefHandler = new Hono().get(
  '/secdef',
  describeRoute({
    description:
      'Fields that compose security definition. Allowed combinations,\n(1) type and symbol and currency, or\n(2) type, symbol, exchange, and currency, or\n(3) conid\n',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              z.array(
                z.object({
                  CompanyName: z.string().exactOptional(),
                  ContractId: z.number().exactOptional(),
                  Currency: z.string().exactOptional(),
                  Exchange: z.string().exactOptional(),
                  SecurityType: z.string().exactOptional(),
                  Ticker: z.string().exactOptional(),
                }),
              ),
            ),
          },
        },
        description: 'Financial Instrument Definition',
      },
      '202': { description: 'Unsuccessfull response' },
      '204': { description: 'Unsuccessfull response' },
      '400': { description: 'Unsuccessfull response' },
      '401': { description: 'Unsuccessfull response' },
      '403': { description: 'Unsuccessfull response' },
      '408': { description: 'Unsuccessfull response' },
    },
    summary: 'Get security definition',
    tags: ['Financial Instrument Definitions'],
  }),
  validator(
    'json',
    z.object({
      conid: z
        .number()
        .meta({
          description:
            'The internal IB identifier for the trading product specified as an integer.',
        })
        .exactOptional(),
      currency: z
        .string()
        .meta({ description: 'The currency in which the given pair trades.' })
        .exactOptional(),
      exchange: z
        .string()
        .meta({
          description:
            'The exchange on which the trading product is listed (required for type=STK).',
        })
        .exactOptional(),
      symbol: z
        .string()
        .meta({ description: 'The symbol that identifies the trading product.' })
        .exactOptional(),
      type: z
        .string()
        .meta({ description: 'The instrument type of the contract (CASH).' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
