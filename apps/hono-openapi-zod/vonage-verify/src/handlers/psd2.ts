import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ApiKeySchema,
  ApiSecretSchema,
  RequestErrorResponseSchema,
  RequestResponseSchema,
} from '../components'

export const psd2Handler = new Hono().post(
  '/psd2/:format',
  describeRoute({
    description:
      'Use Verify request to generate and send a PIN to your user to authorize a payment:\n1. Create a request to send a verification code to your user.\n2. Check the `status` field in the response to ensure that your request was successful (zero is success).\n3. Use the `request_id` field in the response for the Verify check.\n(Please note that XML format is not supported for the Payment Services Directive endpoint at this time.)',
    operationId: 'verifyRequestWithPSD2',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(z.xor([RequestResponseSchema, RequestErrorResponseSchema])),
          },
        },
        description: 'OK',
      },
    },
    summary: 'PSD2 (Payment Services Directive 2) Request',
  }),
  validator('param', z.object({ format: z.enum(['json', 'xml']) })),
  validator(
    'form',
    z.object({
      amount: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32(),
        )
        .meta({
          description: 'The decimal amount of the payment to be confirmed, in Euros',
          examples: ['48.00'],
        }),
      api_key: ApiKeySchema,
      api_secret: ApiSecretSchema,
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
        ])
        .default('en-gb')
        .meta({
          description:
            'By default, the SMS or text-to-speech (TTS) message is generated in the locale that matches the `number`. For example, the text message or TTS message for a `33*` number is sent in French. Use this parameter to explicitly control the language used.\n*Note: Voice calls in English for `bg-bg`, `ee-et`, `ga-ie`, `lv-lv`, `lt-lt`, `mt-mt`, `sk-sk`, `sk-si`',
          examples: ['es-es'],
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
      payee: z
        .string()
        .max(18)
        .meta({
          description:
            'An alphanumeric string to indicate to the user the name of the recipient that they are confirming a payment to.',
          examples: ['Acme Inc'],
        }),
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
