import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { GetGasPriceSchema } from '../components'

export const getGasPriceHandler = new Hono().post(
  '/getGasPrice',
  describeRoute({
    deprecated: false,
    description: 'Returns the current gas price in GWEI.',
    operationId: 'getGasPrice',
    responses: {
      '200': {
        content: {
          'application/json': {
            example: { gasprice: 70, ok: true },
            schema: resolver(Schema.toStandardSchemaV1(GetGasPriceSchema)),
          },
        },
        description: '',
        headers: {},
      },
    },
    security: [],
    summary: 'getGasPrice',
    tags: ['Info Requests'],
  }),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        authorization: Schema.String.annotate({
          jsonSchemaExamples: ['q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m'],
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
