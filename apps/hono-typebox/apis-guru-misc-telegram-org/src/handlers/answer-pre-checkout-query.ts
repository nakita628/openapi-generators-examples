import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const answerPreCheckoutQueryHandler = new Hono().post(
  '/answerPreCheckoutQuery',
  tbValidator(
    'json',
    Type.Object({
      error_message: Type.Optional(
        Type.String({
          description:
            'Required if *ok* is *False*. Error message in human readable form that explains the reason for failure to proceed with the checkout (e.g. "Sorry, somebody just bought the last of our amazing black T-shirts while you were busy filling out your payment details. Please choose a different color or garment!"). Telegram will display this message to the user.',
        }),
      ),
      ok: Type.Boolean({
        description:
          'Specify *True* if everything is alright (goods are available, etc.) and the bot is ready to proceed with the order. Use *False* if there are any problems.',
      }),
      pre_checkout_query_id: Type.String({
        description: 'Unique identifier for the query to be answered',
      }),
    }),
  ),
  tbValidator(
    'form',
    Type.Object({
      error_message: Type.Optional(
        Type.String({
          description:
            'Required if *ok* is *False*. Error message in human readable form that explains the reason for failure to proceed with the checkout (e.g. "Sorry, somebody just bought the last of our amazing black T-shirts while you were busy filling out your payment details. Please choose a different color or garment!"). Telegram will display this message to the user.',
        }),
      ),
      ok: Codec(
        Type.String({
          pattern:
            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
        }),
      )
        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
        .Encode((value) => (value ? 'true' : 'false')),
      pre_checkout_query_id: Type.String({
        description: 'Unique identifier for the query to be answered',
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
