import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { SendTokenSchema, SendTokenRequestSchema } from '../components'

export const sendTokenHandler = new Hono().post(
  '/sendToken',
  describeRoute({
    deprecated: false,
    description:
      'Sends ERC20 tokens from an address controlled by the account to a specified receiver address. The token contract address is needed to specify the token. The use of the identifier parameter is recommend and awaits an unique string. Whenever a transaction is beeing sent, the identifier is checked and the transaction gets dropped if there is one with that identifier already.',
    operationId: 'sendToken',
    responses: {
      '200': {
        content: {
          'application/json': {
            example: {
              amount: 5,
              contractaddress: '0xdac17f958d2ee523a2206206994597c13d831ec7',
              from: '0x3a32c4c31fe8d2a89976af5d284a94a040b44aa8',
              identifier: 'CN562',
              ok: true,
              to: '0xef4943d727e34280a2efa0b3352dfd61f508ee48',
              txid: '0xcff06775098019d18f7bab6a350c18e86f89399db63cbce5269104e6c9a79499',
            },
            schema: resolver(Schema.toStandardSchemaV1(SendTokenSchema)),
          },
        },
        description: '',
        headers: {},
      },
    },
    security: [],
    summary: 'sendToken',
    tags: ['Transaction Requests'],
  }),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.annotate({
          jsonSchemaExamples: ['q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m'],
        }),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(SendTokenRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
