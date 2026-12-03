import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const creditCardsHandler = new Hono()
  .get(
    '/credit_cards',
    describeRoute({
      description: '',
      operationId: 'List all CreditCards for the current User',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'List all CreditCards for the current User',
      tags: ['CreditCards'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.optionalKey(Schema.String),
          'accept-language': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/credit_cards/:id',
    describeRoute({
      description: '',
      operationId: 'Get a CreditCard',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'Get a CreditCard',
      tags: ['CreditCards'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
