import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { SendEthereumSchema, SendEthereumRequestSchema } from '../components'

export const sendEthereumHandler = new Hono().post(
  '/sendEthereum',
  describeRoute({
    deprecated: false,
    description:
      'Sends ethereum from an address controlled by the account to a specified receiver address.',
    operationId: 'sendEthereum',
    responses: {
      '200': {
        content: {
          'application/json': {
            example: {
              amount: '0.010000000000000000',
              from: '0x3a32c4c31fe8d2a89976af5d284a94a040b44aa8',
              ok: true,
              to: '0xef4943d727e34280a2efa0b3352dfd61f508ee48',
              txid: '0xcff06775098019d18f7bab6a350c18e86f89399db63cbce5269104e6c9a79499',
            },
            schema: resolver(Schema.toStandardSchemaV1(SendEthereumSchema)),
          },
        },
        description: '',
        headers: {},
      },
    },
    security: [],
    summary: 'sendEthereum',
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
  validator('json', Schema.toStandardSchemaV1(SendEthereumRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
