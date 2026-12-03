import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
            schema: resolver(type(RequestResponseSchema).or(RequestErrorResponseSchema)),
          },
        },
        description: 'OK',
      },
    },
    summary: 'PSD2 (Payment Services Directive 2) Request',
  }),
  validator('param', type({ format: "'json' | 'xml'" })),
  validator(
    'form',
    type({
      amount: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
        .describe('The decimal amount of the payment to be confirmed, in Euros'),
      api_key: ApiKeySchema,
      api_secret: ApiSecretSchema,
      'code_length?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('4 | 6')
        .describe('The length of the verification code.'),
      'country?': type('string').describe(
        'If you do not provide `number` in international format or you are not sure if `number` is correctly formatted, specify the two-character country code in `country`. Verify will then format the number for you.',
      ),
      'lg?': type
        .enumerated(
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
        )
        .describe(
          'By default, the SMS or text-to-speech (TTS) message is generated in the locale that matches the `number`. For example, the text message or TTS message for a `33*` number is sent in French. Use this parameter to explicitly control the language used.\n*Note: Voice calls in English for `bg-bg`, `ee-et`, `ga-ie`, `lv-lv`, `lt-lt`, `mt-mt`, `sk-sk`, `sk-si`',
        ),
      'next_event_wait?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 60 & number.integer <= 900')
        .describe(
          'Specifies the wait time in seconds between attempts to deliver the verification code.',
        ),
      number: type('string').describe(
        'The mobile or landline phone number to verify. Unless you are setting `country` explicitly, this number must be in [E.164](https://en.wikipedia.org/wiki/E.164) format.',
      ),
      payee: type('string')
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters'))
        .describe(
          'An alphanumeric string to indicate to the user the name of the recipient that they are confirming a payment to.',
        ),
      'pin_expiry?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 60 & number.integer <= 3600')
        .describe(
          'How long the generated verification code is valid for, in seconds. When you specify both `pin_expiry` and `next_event_wait` then `pin_expiry` must be an integer multiple of `next_event_wait` otherwise `pin_expiry` is defaulted to equal next_event_wait. See [changing the event timings](https://developer.nexmo.com/verify/guides/changing-default-timings).',
        ),
      'workflow_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('1 | 2 | 3 | 4 | 5 | 6 | 7')
        .describe(
          'Selects the predefined sequence of SMS and TTS (Text To Speech) actions to use in order to convey the PIN to your user. For example, an id of 1 identifies the workflow SMS - TTS - TTS. For a list of all workflows and their associated ids, please visit the [developer portal](https://developer.nexmo.com/verify/guides/workflows-and-events).',
        ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
