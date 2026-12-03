import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ErrorSchema, ShippingOptionSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const answerShippingQueryHandler = new Hono().post(
  '/answerShippingQuery',
  describeRoute({
    description:
      'If you sent an invoice requesting a shipping address and the parameter *is\\_flexible* was specified, the Bot API will send an [Update](https://core.telegram.org/bots/api/#update) with a *shipping\\_query* field to the bot. Use this method to reply to shipping queries. On success, True is returned.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#answershippingquery' },
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  ok: Type.Optional(Type.Boolean({ default: true })),
                  result: Type.Optional(Type.Boolean({ default: true })),
                }),
              ),
            ),
          },
        },
        description: '',
      },
      default: {
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        description: '',
      },
    },
  }),
  validator(
    'json',
    toStandardSchemaV1(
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
  ),
  validator(
    'form',
    toStandardSchemaV1(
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
  ),
  (c) => { throw new Error('Not implemented') },
)
