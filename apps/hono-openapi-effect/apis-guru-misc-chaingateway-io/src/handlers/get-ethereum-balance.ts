import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { GetEthereumBalanceSchema, GetEthereumBalanceRequestSchema } from '../components'

export const getEthereumBalanceHandler = new Hono().post(
  '/getEthereumBalance',
  describeRoute({
    deprecated: false,
    description: 'Returns the ethereum balance of a given address.',
    operationId: 'getEthereumBalance',
    responses: {
      '200': {
        content: {
          'application/json': {
            example: {
              balance: 0.009956019840987648,
              ethereumaddress: '0xa1f36016221d48ce7f15cde7b826a4fbe09bacce',
              ok: true,
            },
            schema: resolver(Schema.toStandardSchemaV1(GetEthereumBalanceSchema)),
          },
        },
        description: '',
        headers: {},
      },
    },
    security: [],
    summary: 'getEthereumBalance',
    tags: ['Info Requests'],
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
  validator('json', Schema.toStandardSchemaV1(GetEthereumBalanceRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
