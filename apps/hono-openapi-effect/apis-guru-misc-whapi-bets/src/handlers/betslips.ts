import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { BetSlipRequestSchema, BetSlipResponseSchema } from '../components'

export const betslipsHandler = new Hono().post(
  '/betslips',
  describeRoute({
    description:
      'Organises the betslip when one or more selections are made. It returns a bet slip structure organised by betting opportunities.',
    operationId: 'validateBetslip',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: '{\n "betslip" : [\n {\n number: 1, \n numLines: 1\n ...\n }\n ]\n}\n',
              },
            },
            schema: resolver(Schema.toStandardSchemaV1(BetSlipResponseSchema)),
          },
        },
        description: '',
      },
    },
    tags: ['Bets'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ expanded: Schema.optionalKey(Schema.String) })),
  ),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        apikey: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{19,50}$/)),
        apisecret: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{19,50}$/)),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(BetSlipRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
