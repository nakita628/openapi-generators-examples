import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const marketdataHandler = new Hono()
  .get(
    '/marketdata/exchange_components',
    describeRoute({
      description:
        "This endpoint provides a bit mapping for the bid/ask/last 'market' values in the snapshot response. ",
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.array(
                  z.object({
                    Complete: z.boolean().exactOptional(),
                    ConId: z.number().exactOptional(),
                    mapping: z
                      .array(
                        z.object({
                          bit: z.number().exactOptional(),
                          code: z.string().exactOptional(),
                          exchange: z.string().exactOptional(),
                        }),
                      )
                      .exactOptional(),
                  }),
                ),
              ),
            },
          },
          description: 'Exchange Components',
        },
        '400': { description: 'Unsuccessfull response' },
        '401': { description: 'Unsuccessfull response' },
        '403': { description: 'Unsuccessfull response' },
        '408': { description: 'Unsuccessfull response' },
      },
      summary: 'Exchange Components',
      tags: ['Market Data'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketdata/snapshot',
    describeRoute({
      description:
        "This endpoint allows the consumer to request a market data snapshot for one or more trading products. \nConsumers need to provide unique identifiers (conids) for the products in the IB product database (retrievable using the /secdef endpoint). The 'market' values are integers whose bits indicate the exchange(s) making up the quote. \n\nThe mapping of bit to exchange is obtained from the marketdata/exchange_component endpoint. For example, if a bid has a 'market' value of 5 and the exchange_component result has the map \n0 => NYSE, 1 => ISLAND, 2 => ARCA then the exchanges contributing to the bid size are NYSE and ARCA. \n\nSimilarly, if market=2, then only ISLAND is contributing.\n",
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.array(
                  z.object({
                    Bid: z
                      .object({
                        market: z.number().exactOptional(),
                        price: z.number().exactOptional(),
                        size: z.number().exactOptional(),
                      })
                      .exactOptional(),
                    Closing: z.object({ price: z.number().exactOptional() }).exactOptional(),
                    Complete: z.boolean().exactOptional(),
                    Conid: z.string().exactOptional(),
                    Offer: z
                      .object({
                        market: z.number().exactOptional(),
                        price: z.number().exactOptional(),
                        size: z.number().exactOptional(),
                      })
                      .exactOptional(),
                    Temporality: z
                      .union([z.literal(0), z.literal(1)])
                      .meta({ description: '0 = Real time data\n1 = Delayed data\n' })
                      .exactOptional(),
                    Trade: z
                      .object({
                        market: z.number().exactOptional(),
                        price: z.number().exactOptional(),
                        size: z.number().exactOptional(),
                        time: z.number().exactOptional(),
                      })
                      .exactOptional(),
                  }),
                ),
              ),
            },
          },
          description: 'Financial Instrument Definition',
        },
        '400': { description: 'Unsuccessfull response' },
        '401': { description: 'Unsuccessfull response' },
        '403': { description: 'Unsuccessfull response' },
        '408': { description: 'Unsuccessfull response' },
      },
      summary: 'Market Data Snapshot',
      tags: ['Market Data'],
    }),
    validator(
      'json',
      z.array(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
