import { t, type UnwrapSchema } from 'elysia'
import { RequestErrorResponseSchema, RequestResponseSchema } from '../../components/schemas'

export const RootModel = {
  verifyRequestParams: t.Object({ format: t.UnionEnum(['json', 'xml'], { default: undefined }) }),
  verifyRequestBody: t.Object({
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
    brand: t.String({
      maxLength: 18,
      example: 'Acme Inc',
      description:
        'An 18-character alphanumeric string you can use to personalize the verification request SMS body, to help users identify your company or application name. For example: "Your `Acme Inc` PIN is ..."',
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
          'ar-xa',
          'cs-cz',
          'cy-cy',
          'cy-gb',
          'da-dk',
          'de-de',
          'el-gr',
          'en-au',
          'en-gb',
          'en-in',
          'en-us',
          'es-es',
          'es-mx',
          'es-us',
          'fi-fi',
          'fil-ph',
          'fr-ca',
          'fr-fr',
          'hi-in',
          'hu-hu',
          'id-id',
          'is-is',
          'it-it',
          'ja-jp',
          'ko-kr',
          'nb-no',
          'nl-nl',
          'pl-pl',
          'pt-br',
          'pt-pt',
          'ro-ro',
          'ru-ru',
          'sv-se',
          'th-th',
          'tr-tr',
          'vi-vn',
          'yue-cn',
          'zh-cn',
          'zh-tw',
        ],
        {
          example: 'en-us',
          description:
            'By default, the SMS or text-to-speech (TTS) message is generated in the locale that matches the `number`. For example, the text message or TTS message for a `33*` number is sent in French. Use this parameter to explicitly control the language used for the Verify request. A list of languages is available: <https://developer.nexmo.com/verify/guides/verify-languages>',
          default: 'en-us',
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
    pin_code: t.Optional(
      t.String({
        example: 'AKFG-3424',
        description:
          'A custom PIN to send to the user. If a PIN is not provided, Verify will generate a random PIN for you. <b>This feature is not enabled by default</b> - please discuss with your Account Manager if you would like it enabled. If this feature is not enabled on your account, error status `20` will be returned.',
      }),
    ),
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
    sender_id: t.Optional(
      t.String({
        maxLength: 11,
        example: 'ACME',
        description:
          'An 11-character alphanumeric string that represents the [identity of the sender](https://developer.nexmo.com/messaging/sms/guides/custom-sender-id) of the verification request. Depending on the destination of the phone number you are sending the verification SMS to, restrictions might apply.',
        default: 'VERIFY',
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
  verifyRequestResponse200: t.Union([RequestResponseSchema, RequestErrorResponseSchema]),
} as const

export type RootModel = { [k in keyof typeof RootModel]: UnwrapSchema<(typeof RootModel)[k]> }
