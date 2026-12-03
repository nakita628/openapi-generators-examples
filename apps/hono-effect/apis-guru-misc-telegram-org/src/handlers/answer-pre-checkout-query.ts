import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const answerPreCheckoutQueryHandler = new Hono().post(
  '/answerPreCheckoutQuery',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        error_message: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Required if *ok* is *False*. Error message in human readable form that explains the reason for failure to proceed with the checkout (e.g. "Sorry, somebody just bought the last of our amazing black T-shirts while you were busy filling out your payment details. Please choose a different color or garment!"). Telegram will display this message to the user.',
          }),
        ),
        ok: Schema.Boolean.annotate({
          description:
            'Specify *True* if everything is alright (goods are available, etc.) and the bot is ready to proceed with the order. Use *False* if there are any problems.',
        }),
        pre_checkout_query_id: Schema.String.annotate({
          description: 'Unique identifier for the query to be answered',
        }),
      }),
    ),
  ),
  sValidator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        error_message: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Required if *ok* is *False*. Error message in human readable form that explains the reason for failure to proceed with the checkout (e.g. "Sorry, somebody just bought the last of our amazing black T-shirts while you were busy filling out your payment details. Please choose a different color or garment!"). Telegram will display this message to the user.',
          }),
        ),
        ok: Schema.String.check(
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
          .annotate({
            description:
              'Specify *True* if everything is alright (goods are available, etc.) and the bot is ready to proceed with the order. Use *False* if there are any problems.',
          }),
        pre_checkout_query_id: Schema.String.annotate({
          description: 'Unique identifier for the query to be answered',
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
