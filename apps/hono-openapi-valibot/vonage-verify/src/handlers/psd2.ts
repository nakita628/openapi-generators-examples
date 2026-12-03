import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
            schema: resolver(v.union([RequestResponseSchema, RequestErrorResponseSchema])),
          },
        },
        description: 'OK',
      },
    },
    summary: 'PSD2 (Payment Services Directive 2) Request',
  }),
  validator('param', v.object({ format: v.picklist(['json', 'xml']) })),
  validator(
    'form',
    v.object({
      amount: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({
            type: 'number',
            minimum: -3.4028234663852886e38,
            maximum: 3.4028234663852886e38,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
        v.description('The decimal amount of the payment to be confirmed, in Euros'),
        v.metadata({ examples: ['48.00'] }),
      ),
      api_key: ApiKeySchema,
      api_secret: ApiSecretSchema,
      code_length: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', enum: [4, 6] }),
            v.transform((input) => Number(input)),
            v.union([v.literal(4), v.literal(6)]),
          ),
          '4',
        ),
        v.description('The length of the verification code.'),
        v.metadata({ examples: [6], default: 4 }),
      ),
      country: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'If you do not provide `number` in international format or you are not sure if `number` is correctly formatted, specify the two-character country code in `country`. Verify will then format the number for you.',
          ),
          v.metadata({ examples: ['GB'] }),
        ),
      ),
      lg: v.pipe(
        v.optional(
          v.picklist([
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
          ]),
          'en-gb',
        ),
        v.description(
          'By default, the SMS or text-to-speech (TTS) message is generated in the locale that matches the `number`. For example, the text message or TTS message for a `33*` number is sent in French. Use this parameter to explicitly control the language used.\n*Note: Voice calls in English for `bg-bg`, `ee-et`, `ga-ie`, `lv-lv`, `lt-lt`, `mt-mt`, `sk-sk`, `sk-si`',
        ),
        v.metadata({ examples: ['es-es'] }),
      ),
      next_event_wait: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 60, maximum: 900 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(60),
            v.maxValue(900),
          ),
          '300',
        ),
        v.description(
          'Specifies the wait time in seconds between attempts to deliver the verification code.',
        ),
        v.metadata({ examples: [120], default: 300 }),
      ),
      number: v.pipe(
        v.string(),
        v.description(
          'The mobile or landline phone number to verify. Unless you are setting `country` explicitly, this number must be in [E.164](https://en.wikipedia.org/wiki/E.164) format.',
        ),
        v.metadata({ examples: ['447700900000'] }),
      ),
      payee: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(18)),
        v.description(
          'An alphanumeric string to indicate to the user the name of the recipient that they are confirming a payment to.',
        ),
        v.metadata({ examples: ['Acme Inc'] }),
      ),
      pin_expiry: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 60, maximum: 3600 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(60),
            v.maxValue(3600),
          ),
          '300',
        ),
        v.description(
          'How long the generated verification code is valid for, in seconds. When you specify both `pin_expiry` and `next_event_wait` then `pin_expiry` must be an integer multiple of `next_event_wait` otherwise `pin_expiry` is defaulted to equal next_event_wait. See [changing the event timings](https://developer.nexmo.com/verify/guides/changing-default-timings).',
        ),
        v.metadata({ examples: [240], default: 300 }),
      ),
      workflow_id: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', enum: [1, 2, 3, 4, 5, 6, 7] }),
            v.transform((input) => Number(input)),
            v.union([
              v.literal(1),
              v.literal(2),
              v.literal(3),
              v.literal(4),
              v.literal(5),
              v.literal(6),
              v.literal(7),
            ]),
          ),
          '1',
        ),
        v.description(
          'Selects the predefined sequence of SMS and TTS (Text To Speech) actions to use in order to convey the PIN to your user. For example, an id of 1 identifies the workflow SMS - TTS - TTS. For a list of all workflows and their associated ids, please visit the [developer portal](https://developer.nexmo.com/verify/guides/workflows-and-events).',
        ),
        v.metadata({ examples: [4], default: 1 }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
