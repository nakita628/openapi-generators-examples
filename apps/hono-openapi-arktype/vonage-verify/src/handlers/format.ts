import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ApiKeySchema,
  ApiSecretSchema,
  RequestErrorResponseSchema,
  RequestResponseSchema,
} from '../components'

export const formatHandler = new Hono().post(
  '/:format',
  describeRoute({
    description:
      'Use Verify request to generate and send a PIN to your user:\n\n1. Create a request to send a verification code to your user.\n\n2. Check the `status` field in the response to ensure that your request was successful (zero is success).\n\n3. Use the `request_id` field in the response for the Verify check.\n\n*Note that this endpoint is available by `GET` request as well as `POST`.*',
    operationId: 'verifyRequest',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              'account-disabled': {
                summary: 'Account is barred',
                value: {
                  error_text:
                    'The api_key you supplied is for an account that has been barred from submitting messages.',
                  status: '8',
                },
              },
              blacklist: {
                summary: 'Blacklisted number',
                value: {
                  error_text:
                    'The number you are trying to verify is blacklisted for verification.',
                  status: '7',
                },
              },
              'cannot-process': {
                summary: 'Unable to process message',
                value: {
                  error_text:
                    'The Vonage platform was unable to process this message for the following reason: The request could not be routed.',
                  status: '6',
                },
              },
              concurrent: {
                summary: 'Concurrent verifications',
                value: {
                  error_text: 'Concurrent verifications to the same number are not allowed',
                  request_id: 'abcdef0123456789abcdef0123456789',
                  status: '10',
                },
              },
              'internal-error': {
                summary: 'Internal Error',
                value: { error_text: 'Internal Error', status: '5' },
              },
              'invalid-creds': {
                summary: 'Invalid credentials',
                value: { error_text: 'Invalid credentials were provided', status: '4' },
              },
              'invalid-param': {
                summary: 'Invalid parameter',
                value: { error_text: 'Invalid value for number', status: '3' },
              },
              'missing-param': {
                summary: 'Missing a parameter',
                value: { error_text: 'Missing api_key', status: '2' },
              },
              'not-permitted': {
                summary: 'Non-Permitted Destination',
                value: {
                  error_text:
                    'Your Vonage account is still in demo mode. While in demo mode you must add target numbers to the approved list for your account. Add funds to your account to remove this limitation.',
                  status: '29',
                },
              },
              'quota-exceeded': {
                summary: 'Quota exceeded',
                value: { error_text: 'Partner quota exceeded', status: '9' },
              },
              rejected: {
                summary: 'Rejected',
                value: {
                  error_text: 'The destination number is not in a supported network',
                  status: '15',
                },
              },
              success: {
                summary: 'Request was started',
                value: { request_id: 'abcdef0123456789abcdef0123456789', status: '0' },
              },
              throttled: {
                summary: 'Request limit exceeded',
                value: { error_text: 'Throttled', status: '1' },
              },
            },
            schema: resolver(type(RequestResponseSchema).or(RequestErrorResponseSchema)),
          },
          'text/xml': {
            schema: resolver(type(RequestResponseSchema).or(RequestErrorResponseSchema)),
          },
        },
        description: 'OK',
      },
    },
    summary: 'Request a Verification',
    tags: ['Requests'],
  }),
  validator('param', type({ format: "'json' | 'xml'" })),
  validator(
    'form',
    type({
      api_key: ApiKeySchema,
      api_secret: ApiSecretSchema,
      brand: type('string')
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters'))
        .describe(
          'An 18-character alphanumeric string you can use to personalize the verification request SMS body, to help users identify your company or application name. For example: "Your `Acme Inc` PIN is ..."',
        ),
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
        )
        .describe(
          'By default, the SMS or text-to-speech (TTS) message is generated in the locale that matches the `number`. For example, the text message or TTS message for a `33*` number is sent in French. Use this parameter to explicitly control the language used for the Verify request. A list of languages is available: <https://developer.nexmo.com/verify/guides/verify-languages>',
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
      'pin_code?': type('string').describe(
        'A custom PIN to send to the user. If a PIN is not provided, Verify will generate a random PIN for you. <b>This feature is not enabled by default</b> - please discuss with your Account Manager if you would like it enabled. If this feature is not enabled on your account, error status `20` will be returned.',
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
      'sender_id?': type('string')
        .narrow((data, ctx) => [...data].length <= 11 || ctx.mustBe('at most 11 characters'))
        .describe(
          'An 11-character alphanumeric string that represents the [identity of the sender](https://developer.nexmo.com/messaging/sms/guides/custom-sender-id) of the verification request. Depending on the destination of the phone number you are sending the verification SMS to, restrictions might apply.',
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
