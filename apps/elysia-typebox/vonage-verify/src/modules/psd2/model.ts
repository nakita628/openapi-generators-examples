import { t, type UnwrapSchema } from 'elysia'
import { RequestErrorResponseSchema, RequestResponseSchema } from '../../components/schemas'

export const Psd2Model = {
  verifyRequestWithPSD2Params: t.Object({
    format: t.UnionEnum(['json', 'xml'], { default: undefined }),
  }),
  verifyRequestWithPSD2Body: t.Object({
    amount: t.Numeric({
      format: 'float',
      example: '48.00',
      description: 'The decimal amount of the payment to be confirmed, in Euros',
    }),
    api_key: t.String({
      example: 'abcd1234',
      description:
        'You can find your API key in your [account dashboard](https://dashboard.nexmo.com)',
    }),
    api_secret: t.String({
      example: 'Sup3rS3cr3t!!',
      description:
        'You can find your API secret in your [account dashboard](https://dashboard.nexmo.com)',
    }),
    code_length: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([t.Literal('4'), t.Literal('6')]),
            t.UnionEnum([4, 6], {
              example: 6,
              description: 'The length of the verification code.',
              default: 4,
            }),
          ]),
        )
        .Decode((v): 4 | 6 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    country: t.Optional(
      t.String({
        example: 'GB',
        description:
          'If you do not provide `number` in international format or you are not sure if `number` is correctly formatted, specify the two-character country code in `country`. Verify will then format the number for you.',
      }),
    ),
    lg: t.Optional(
      t.UnionEnum(
        [
          'en-gb',
          'bg-bg',
          'cs-cz',
          'da-dk',
          'de-de',
          'ee-et',
          'el-gr',
          'es-es',
          'fi-fi',
          'fr-fr',
          'ga-ie',
          'hu-hu',
          'it-it',
          'lv-lv',
          'lt-lt',
          'mt-mt',
          'nl-nl',
          'pl-pl',
          'sk-sk',
          'sl-si',
          'sv-se',
        ],
        {
          example: 'es-es',
          description:
            'By default, the SMS or text-to-speech (TTS) message is generated in the locale that matches the `number`. For example, the text message or TTS message for a `33*` number is sent in French. Use this parameter to explicitly control the language used.\n*Note: Voice calls in English for `bg-bg`, `ee-et`, `ga-ie`, `lv-lv`, `lt-lt`, `mt-mt`, `sk-sk`, `sk-si`',
          default: 'en-gb',
        },
      ),
    ),
    next_event_wait: t.Optional(
      t.Integer({
        minimum: 60,
        maximum: 900,
        example: 120,
        description:
          'Specifies the wait time in seconds between attempts to deliver the verification code.',
        default: 300,
      }),
    ),
    number: t.String({
      example: '447700900000',
      description:
        'The mobile or landline phone number to verify. Unless you are setting `country` explicitly, this number must be in [E.164](https://en.wikipedia.org/wiki/E.164) format.',
    }),
    payee: t.String({
      maxLength: 18,
      example: 'Acme Inc',
      description:
        'An alphanumeric string to indicate to the user the name of the recipient that they are confirming a payment to.',
    }),
    pin_expiry: t.Optional(
      t.Integer({
        minimum: 60,
        maximum: 3600,
        example: 240,
        description:
          'How long the generated verification code is valid for, in seconds. When you specify both `pin_expiry` and `next_event_wait` then `pin_expiry` must be an integer multiple of `next_event_wait` otherwise `pin_expiry` is defaulted to equal next_event_wait. See [changing the event timings](https://developer.nexmo.com/verify/guides/changing-default-timings).',
        default: 300,
      }),
    ),
    workflow_id: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([
              t.Literal('1'),
              t.Literal('2'),
              t.Literal('3'),
              t.Literal('4'),
              t.Literal('5'),
              t.Literal('6'),
              t.Literal('7'),
            ]),
            t.UnionEnum([1, 2, 3, 4, 5, 6, 7], {
              example: 4,
              description:
                'Selects the predefined sequence of SMS and TTS (Text To Speech) actions to use in order to convey the PIN to your user. For example, an id of 1 identifies the workflow SMS - TTS - TTS. For a list of all workflows and their associated ids, please visit the [developer portal](https://developer.nexmo.com/verify/guides/workflows-and-events).',
              default: 1,
            }),
          ]),
        )
        .Decode((v): 1 | 2 | 3 | 4 | 5 | 6 | 7 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
  }),
  verifyRequestWithPSD2Response200: t.Union([RequestResponseSchema, RequestErrorResponseSchema]),
} as const

export type Psd2Model = { [k in keyof typeof Psd2Model]: UnwrapSchema<(typeof Psd2Model)[k]> }
