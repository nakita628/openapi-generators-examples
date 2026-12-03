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
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      Complete: Type.Optional(Type.Boolean()),
                      ConId: Type.Optional(Type.Number()),
                      mapping: Type.Optional(
                        Type.Array(
                          Type.Object({
                            bit: Type.Optional(Type.Number()),
                            code: Type.Optional(Type.String()),
                            exchange: Type.Optional(Type.String()),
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
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      Bid: Type.Optional(
                        Type.Object({
                          market: Type.Optional(Type.Number()),
                          price: Type.Optional(Type.Number()),
                          size: Type.Optional(Type.Number()),
                        }),
                      ),
                      Closing: Type.Optional(Type.Object({ price: Type.Optional(Type.Number()) })),
                      Complete: Type.Optional(Type.Boolean()),
                      Conid: Type.Optional(Type.String()),
                      Offer: Type.Optional(
                        Type.Object({
                          market: Type.Optional(Type.Number()),
                          price: Type.Optional(Type.Number()),
                          size: Type.Optional(Type.Number()),
                        }),
                      ),
                      Temporality: Type.Optional(
                        Type.Union([Type.Literal(0), Type.Literal(1)], {
                          description: '0 = Real time data\n1 = Delayed data\n',
                        }),
                      ),
                      Trade: Type.Optional(
                        Type.Object({
                          market: Type.Optional(Type.Number()),
                          price: Type.Optional(Type.Number()),
                          size: Type.Optional(Type.Number()),
                          time: Type.Optional(Type.Number()),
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
      toStandardSchemaV1(
        Type.Array(
          Type.Object({
            conid: Type.Optional(
              Type.Number({
                description:
                  'The internal IB identifier for the trading product specified as an integer.',
              }),
            ),
            currency: Type.Optional(
              Type.String({ description: 'The currency in which the given pair trades.' }),
            ),
            exchange: Type.Optional(
              Type.String({
                description:
                  'The exchange on which the trading product is listed (required for type=STK).',
              }),
            ),
            symbol: Type.Optional(
              Type.String({ description: 'The symbol that identifies the trading product.' }),
            ),
            type: Type.Optional(
              Type.String({ description: 'The instrument type of the contract (CASH).' }),
            ),
          }),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
