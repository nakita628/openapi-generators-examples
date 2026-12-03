import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { CurrencySchema } from '../components'

export const rateHandler = new Hono().get(
  '/rate',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        from: CurrencySchema,
        amount: Schema.String.check(
          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
        to: CurrencySchema,
      }),
    ),
  ),
  sValidator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.annotate({
          jsonSchemaExamples: [
            'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
          ],
        }),
        'revolut-api-timestamp': Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
        ),
        'revolut-api-signature': Schema.optionalKey(
          Schema.String.annotate({
            jsonSchemaExamples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
