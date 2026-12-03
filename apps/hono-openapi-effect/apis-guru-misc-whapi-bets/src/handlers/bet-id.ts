import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { CashInResponseSchema, ErrorsSchema } from '../components'

export const betIdHandler = new Hono().put(
  '/:betId/cashin',
  describeRoute({
    description:
      'Allows a trusted application to cash in a bet (take a return on a bet) on behalf of the customer. If the customers monitor bets they can cash in a bet at any point before the event ends.',
    operationId: 'cashin',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(CashInResponseSchema)) },
        },
        description: 'Success',
      },
      '400': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
        },
        description: 'Errors',
      },
      '409': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
        },
        description: 'Errors',
      },
    },
    summary:
      'Allows a trusted application to cash in a bet (take a return on a bet) on behalf of the customer',
    tags: ['Bets'],
  }),
  validator('param', Schema.toStandardSchemaV1(Schema.Struct({ betId: Schema.String }))),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        cashInValue: Schema.String.check(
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
        cashinBetDelayId: Schema.String,
      }),
    ),
  ),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        apikey: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{19,50}$/)),
        apisecret: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{19,50}$/)),
        apiticket: Schema.String.check(Schema.isPattern(/^[a-zA-Z][a-zA-Z0-9-]{39,100}$/)),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
