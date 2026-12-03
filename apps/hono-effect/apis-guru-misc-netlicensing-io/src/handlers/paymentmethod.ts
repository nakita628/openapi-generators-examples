import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const paymentmethodHandler = new Hono()
  .get('/paymentmethod', (c) => { throw new Error('Not implemented') })
  .get(
    '/paymentmethod/:paymentMethodNumber',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ paymentMethodNumber: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/paymentmethod/:paymentMethodNumber',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ paymentMethodNumber: Schema.String })),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          active: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ description: "If set to 'false', the Payment Method is disabled." }),
          ),
          'paypal.subject': Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The e-mail address of the PayPal account for which you are making the API calls.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
