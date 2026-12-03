import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { GetTransactionsSchema, GetTransactionsRequestSchema } from '../components'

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

export const getTransactionsHandler = new Hono().post(
  '/getTransactions',
  describeRoute({
    deprecated: false,
    description:
      'Returns information like confirmations, token contract address, amount, gas price and more of a given transaction.',
    operationId: 'getTransactions',
    responses: {
      '200': {
        content: {
          'application/json': {
            example: {
              ok: true,
              transactions: [
                {
                  amount: '10',
                  block_number: '6432816',
                  contract_address: '0x9E2B71e87d9304c4773674584EB9D0c838643568',
                  from: '0x8dF9654c7D81c850FDd35D93292B2fC60e666bF0',
                  gas: '90000',
                  gas_price: '9',
                  to: '0xbee9422f1b65687d0cb923bbd1fc5ccb9307e861',
                  token_decimals: '18',
                  token_name: 'Shopiblock',
                  token_supply: '1000000000',
                  token_symbol: 'SHB',
                  txid: '0x8ab5543bc103bdd908681da501d03c2c495afd7fde5ed104935ba97b1550d65b',
                  type: 'ERC20',
                },
              ],
            },
            schema: resolver(toStandardSchemaV1(GetTransactionsSchema)),
          },
        },
        description: '',
        headers: {},
      },
    },
    security: [],
    summary: 'getTransactions',
    tags: ['Info Requests'],
  }),
  validator(
    'header',
    toStandardSchemaV1(
      Type.Object({
        authorization: Type.String({ examples: ['q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m'] }),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(GetTransactionsRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
