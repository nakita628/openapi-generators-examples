import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { GetTokenBalanceSchema, GetTokenBalanceRequestSchema } from '../components'

export const getTokenBalanceHandler = new Hono().post(
  '/getTokenBalance',
  describeRoute({
    deprecated: false,
    description: 'Returns the token balance of a given address.',
    operationId: 'getTokenBalance',
    responses: {
      '200': {
        content: {
          'application/json': {
            example: {
              balance: 9980,
              contractaddress: '0x5b86a33f0c232fe909eb4602a9d039072869d915',
              ethereumaddress: '0xa1f36016221d48ce7f15cde7b826a4fbe09bacce',
              ok: true,
            },
            schema: resolver(Schema.toStandardSchemaV1(GetTokenBalanceSchema)),
          },
        },
        description: '',
        headers: {},
      },
    },
    security: [],
    summary: 'getTokenBalance',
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
  validator('json', Schema.toStandardSchemaV1(GetTokenBalanceRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
