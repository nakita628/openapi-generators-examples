import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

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
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Schema.Struct({
                      Complete: Schema.optionalKey(Schema.Boolean),
                      ConId: Schema.optionalKey(Schema.Number),
                      mapping: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            bit: Schema.optionalKey(Schema.Number),
                            code: Schema.optionalKey(Schema.String),
                            exchange: Schema.optionalKey(Schema.String),
                          }),
                        ),
                      ),
                    }),
                  ),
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
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Schema.Struct({
                      Bid: Schema.optionalKey(
                        Schema.Struct({
                          market: Schema.optionalKey(Schema.Number),
                          price: Schema.optionalKey(Schema.Number),
                          size: Schema.optionalKey(Schema.Number),
                        }),
                      ),
                      Closing: Schema.optionalKey(
                        Schema.Struct({ price: Schema.optionalKey(Schema.Number) }),
                      ),
                      Complete: Schema.optionalKey(Schema.Boolean),
                      Conid: Schema.optionalKey(Schema.String),
                      Offer: Schema.optionalKey(
                        Schema.Struct({
                          market: Schema.optionalKey(Schema.Number),
                          price: Schema.optionalKey(Schema.Number),
                          size: Schema.optionalKey(Schema.Number),
                        }),
                      ),
                      Temporality: Schema.optionalKey(
                        Schema.Literals([0, 1]).annotate({
                          description: '0 = Real time data\n1 = Delayed data\n',
                        }),
                      ),
                      Trade: Schema.optionalKey(
                        Schema.Struct({
                          market: Schema.optionalKey(Schema.Number),
                          price: Schema.optionalKey(Schema.Number),
                          size: Schema.optionalKey(Schema.Number),
                          time: Schema.optionalKey(Schema.Number),
                        }),
                      ),
                    }),
                  ),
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
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            conid: Schema.optionalKey(
              Schema.Number.annotate({
                description:
                  'The internal IB identifier for the trading product specified as an integer.',
              }),
            ),
            currency: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The currency in which the given pair trades.',
              }),
            ),
            exchange: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The exchange on which the trading product is listed (required for type=STK).',
              }),
            ),
            symbol: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The symbol that identifies the trading product.',
              }),
            ),
            type: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The instrument type of the contract (CASH).',
              }),
            ),
          }),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
