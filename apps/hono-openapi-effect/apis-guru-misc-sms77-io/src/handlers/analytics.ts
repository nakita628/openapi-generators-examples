import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const analyticsHandler = new Hono().get(
  '/analytics',
  describeRoute({
    operationId: 'Analytics',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  date: Schema.optionalKey(Schema.String),
                  direct: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  economy: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  hlr: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  inbound: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  mnp: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  usage_eur: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isBetween({
                        minimum: -3.4028234663852886e38,
                        maximum: 3.4028234663852886e38,
                      }),
                    ),
                  ),
                  voice: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                }),
              ),
            ),
          },
        },
        description: 'OK',
      },
    },
    tags: ['analytics'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        start: Schema.optionalKey(Schema.String),
        end: Schema.optionalKey(Schema.String),
        label: Schema.optionalKey(Schema.String),
        subaccounts: Schema.optionalKey(Schema.String),
        group_by: Schema.optionalKey(Schema.Literals(['date', 'label', 'subaccount', 'country'])),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
