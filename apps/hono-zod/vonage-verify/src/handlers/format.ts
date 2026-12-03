import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ApiKeySchema, ApiSecretSchema } from '../components'

export const formatHandler = new Hono().post(
  '/:format',
  sValidator('param', z.object({ format: z.enum(['json', 'xml']) })),
  sValidator(
    'form',
    z.object({
      api_key: ApiKeySchema,
      api_secret: ApiSecretSchema,
      brand: z
        .string()
        .max(18)
        .meta({
          description:
            'An 18-character alphanumeric string you can use to personalize the verification request SMS body, to help users identify your company or application name. For example: "Your `Acme Inc` PIN is ..."',
          examples: ['Acme Inc'],
        }),
      code_length: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([z.literal(4), z.literal(6)]),
        )
        .default(4)
        .meta({ description: 'The length of the verification code.', examples: [6] })
        .exactOptional(),
      country: z
        .string()
        .meta({
          description:
            'If you do not provide `number` in international format or you are not sure if `number` is correctly formatted, specify the two-character country code in `country`. Verify will then format the number for you.',
          examples: ['GB'],
        })
        .exactOptional(),
      lg: z
        .enum([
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
        ])
        .default('en-us')
        .meta({
          description:
            'By default, the SMS or text-to-speech (TTS) message is generated in the locale that matches the `number`. For example, the text message or TTS message for a `33*` number is sent in French. Use this parameter to explicitly control the language used for the Verify request. A list of languages is available: <https://developer.nexmo.com/verify/guides/verify-languages>',
          examples: ['en-us'],
        })
        .exactOptional(),
      next_event_wait: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(60).max(900),
        )
        .default(300)
        .meta({
          description:
            'Specifies the wait time in seconds between attempts to deliver the verification code.',
          examples: [120],
        })
        .exactOptional(),
      number: z
        .string()
        .meta({
          description:
            'The mobile or landline phone number to verify. Unless you are setting `country` explicitly, this number must be in [E.164](https://en.wikipedia.org/wiki/E.164) format.',
          examples: ['447700900000'],
        }),
      pin_code: z
        .string()
        .meta({
          description:
            'A custom PIN to send to the user. If a PIN is not provided, Verify will generate a random PIN for you. <b>This feature is not enabled by default</b> - please discuss with your Account Manager if you would like it enabled. If this feature is not enabled on your account, error status `20` will be returned.',
          examples: ['AKFG-3424'],
        })
        .exactOptional(),
      pin_expiry: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(60).max(3600),
        )
        .default(300)
        .meta({
          description:
            'How long the generated verification code is valid for, in seconds. When you specify both `pin_expiry` and `next_event_wait` then `pin_expiry` must be an integer multiple of `next_event_wait` otherwise `pin_expiry` is defaulted to equal next_event_wait. See [changing the event timings](https://developer.nexmo.com/verify/guides/changing-default-timings).',
          examples: [240],
        })
        .exactOptional(),
      sender_id: z
        .string()
        .max(11)
        .default('VERIFY')
        .meta({
          description:
            'An 11-character alphanumeric string that represents the [identity of the sender](https://developer.nexmo.com/messaging/sms/guides/custom-sender-id) of the verification request. Depending on the destination of the phone number you are sending the verification SMS to, restrictions might apply.',
          examples: ['ACME'],
        })
        .exactOptional(),
      workflow_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([
            z.literal(1),
            z.literal(2),
            z.literal(3),
            z.literal(4),
            z.literal(5),
            z.literal(6),
            z.literal(7),
          ]),
        )
        .default(1)
        .meta({
          description:
            'Selects the predefined sequence of SMS and TTS (Text To Speech) actions to use in order to convey the PIN to your user. For example, an id of 1 identifies the workflow SMS - TTS - TTS. For a list of all workflows and their associated ids, please visit the [developer portal](https://developer.nexmo.com/verify/guides/workflows-and-events).',
          examples: [4],
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
