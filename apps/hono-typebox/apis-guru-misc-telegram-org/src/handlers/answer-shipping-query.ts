import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { ShippingOptionSchema } from '../components'

export const answerShippingQueryHandler = new Hono().post(
  '/answerShippingQuery',
  tbValidator(
    'json',
    Type.Object({
      error_message: Type.Optional(
        Type.String({
          description:
            'Required if *ok* is False. Error message in human readable form that explains why it is impossible to complete the order (e.g. "Sorry, delivery to your desired address is unavailable\'). Telegram will display this message to the user.',
        }),
      ),
      ok: Type.Boolean({
        description:
          'Specify True if delivery to the specified address is possible and False if there are any problems (for example, if delivery to the specified address is not possible)',
      }),
      shipping_options: Type.Optional(
        Type.Array(ShippingOptionSchema, {
          description:
            'Required if *ok* is True. A JSON-serialized array of available shipping options.',
        }),
      ),
      shipping_query_id: Type.String({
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
            'Required if *ok* is False. Error message in human readable form that explains why it is impossible to complete the order (e.g. "Sorry, delivery to your desired address is unavailable\'). Telegram will display this message to the user.',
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
      shipping_options: Type.Optional(
        Type.Array(
          Type.Object(
            {
              id: Type.String({ description: 'Shipping option identifier' }),
              prices: Type.Array(
                Type.Object(
                  {
                    amount: Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    label: Type.String({ description: 'Portion label' }),
                  },
                  {
                    description:
                      'This object represents a portion of the price for goods or services.',
                    externalDocs: { url: 'https://core.telegram.org/bots/api/#labeledprice' },
                  },
                ),
                { description: 'List of price portions' },
              ),
              title: Type.String({ description: 'Option title' }),
            },
            {
              description: 'This object represents one shipping option.',
              externalDocs: { url: 'https://core.telegram.org/bots/api/#shippingoption' },
            },
          ),
          {
            description:
              'Required if *ok* is True. A JSON-serialized array of available shipping options.',
          },
        ),
      ),
      shipping_query_id: Type.String({
        description: 'Unique identifier for the query to be answered',
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
