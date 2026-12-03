import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ErrorThrottledSchema = type({
  detail: type('string').describe('Additional information about the error'),
  instance: type('string').describe('Internal Trace ID'),
  title: type('string').describe('Generic error message'),
  type: type('string').describe('Link to error / remediation options'),
})

export type ErrorThrottled = typeof ErrorThrottledSchema.infer

export const ApiKeySchema = type('string').describe(
  'You can find your API key in your [account dashboard](https://dashboard.nexmo.com)',
)

export type ApiKey = typeof ApiKeySchema.infer

export const ApiSecretSchema = type('string').describe(
  'You can find your API secret in your [account dashboard](https://dashboard.nexmo.com)',
)

export type ApiSecret = typeof ApiSecretSchema.infer

export const CheckErrorResponseSchema = type({
  'error_text?': type('string').describe(
    'If the `status` is non-zero, this explains the error encountered.',
  ),
  'request_id?': type('string').describe(
    'The `request_id` that you received in the response to the Verify request and used in the Verify check request.',
  ),
  'status?': type("'0' | '1' | '2' | '3' | '4' | '5' | '6' | '16' | '17'").describe(
    'Code | Text | Description\n-- | -- | --\n0 | Success | The request was successfully accepted by Vonage.\n1 | Throttled | You are trying to send more than the maximum of 30 requests per second.\n2 | Your request is incomplete and missing the mandatory parameter `$parameter` | The stated parameter is missing.\n3 | Invalid value for parameter `$parameter` | Invalid value for parameter. If you see Facility not allowed in the error text, check that you are using the correct Base URL in your request.\n4 | Invalid credentials were provided | The supplied API key or secret in the request is either invalid or disabled.\n5 | Internal Error | An error occurred processing this request in the Cloud Communications Platform.\n6 | The Vonage platform was unable to process this message for the following reason: `$reason` | The request could not be routed.\n16 | The code inserted does not match the expected value |\n17 | The wrong code was provided too many times | You can run Verify check on a specific `request_id` up to three times unless a new verification code is generated. If you check a request more than three times, it is set to FAILED and you cannot check it again.\n',
  ),
}).describe('Error')

export type CheckErrorResponse = typeof CheckErrorResponseSchema.infer

export const CheckRequestSchema = type({
  api_key: ApiKeySchema,
  api_secret: ApiSecretSchema,
  code: type('string')
    .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
    .narrow((data, ctx) => [...data].length <= 6 || ctx.mustBe('at most 6 characters'))
    .describe('The verification code entered by your user.'),
  'ip_address?': type('string').describe('(This field is no longer used)'),
  request_id: type('string')
    .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
    .describe(
      'The Verify request to check. This is the `request_id` you received in the response to the Verify request.',
    ),
})

export type CheckRequest = typeof CheckRequestSchema.infer

export const EstimatedPriceMessagesSentSchema = type('string').describe(
  'This field may not be present, depending on your pricing model. The\nvalue indicates the cost (in EUR) of the calls made and messages sent\nfor the verification process. This value may be updated during and\nshortly after the request completes because user input events can\noverlap with message/call events. When this field is present, the total\ncost of the verification is the sum of this field and the `price` field.\n',
)

export type EstimatedPriceMessagesSent = typeof EstimatedPriceMessagesSentSchema.infer

export const CheckResponseSchema = type({
  'currency?': type('string').describe('The currency code.'),
  'estimated_price_messages_sent?': EstimatedPriceMessagesSentSchema,
  'event_id?': type('string').describe(
    'The ID of the verification event, such as an SMS or TTS call.',
  ),
  'price?': type('string').describe('The cost incurred for this request.'),
  'request_id?': type('string').describe(
    'The `request_id` that you received in the response to the Verify request and used in the Verify check request.',
  ),
  'status?': type('string').describe(
    'A value of `0` indicates that your user entered the correct code. If it is non-zero, check the `error_text`.',
  ),
}).describe('Success')

export type CheckResponse = typeof CheckResponseSchema.infer

export const ControlErrorResponseSchema = type({
  'error_text?': type('string').describe(
    'If the `status` is non-zero, this explains the error encountered.',
  ),
  'status?': type("'0' | '1' | '2' | '3' | '4' | '5' | '6' | '8' | '9' | '19'").describe(
    'Code | Text | Description\n-- | -- | --\n0 | Success | The request was successfully accepted by Vonage.\n1 | Throttled | You are trying to send more than the maximum of 30 requests per second.\n2 | Your request is incomplete and missing the mandatory parameter `$parameter` | The stated parameter is missing.\n3 | Invalid value for parameter `$parameter` | Invalid value for parameter. If you see Facility not allowed in the error text, check that you are using the correct Base URL in your request.\n4 | Invalid credentials were provided | The supplied API key or secret in the request is either invalid or disabled.\n5 | Internal Error | An error occurred processing this request in the Cloud Communications Platform.\n6 | The Vonage platform was unable to process this message for the following reason: `$reason` | The request could not be routed.\n8 | The api_key you supplied is for an account that has been barred from submitting messages. |\n9 | Partner quota exceeded | Your account does not have sufficient credit to process this request.\n19 | For `cancel`: Either you have not waited at least 30 secs after sending a Verify request before cancelling or Verify has made too many attempts to deliver the verification code for this request and you must now wait for the process to complete. For `trigger_next_event`: All attempts to deliver the verification code for this request have completed and there are no remaining events to advance to.\n',
  ),
}).describe('Error')

export type ControlErrorResponse = typeof ControlErrorResponseSchema.infer

export const ControlRequestSchema = type({
  api_key: ApiKeySchema,
  api_secret: ApiSecretSchema,
  cmd: type("'cancel' | 'trigger_next_event'").describe(
    'The possible commands are `cancel` to request cancellation of the verification process, or `trigger_next_event` to advance  to the next verification event (if any). Cancellation is only possible 30 seconds after the start of the verification request and before the second event (either TTS or SMS) has taken place.',
  ),
  request_id: type('string').describe(
    'The `request_id` you received in the response to the Verify request.',
  ),
})

export type ControlRequest = typeof ControlRequestSchema.infer

export const ControlResponseSchema = type({
  'command?': type("'cancel' | 'trigger_next_event'").describe(
    'The `cmd` you sent in the request.',
  ),
  'status?': type('string').describe(
    '`cmd` | Code | Description\n-- | -- | --\nAny | 0 | Success\n',
  ),
}).describe('Success')

export type ControlResponse = typeof ControlResponseSchema.infer

export const NetworkUnblockSchema = type({
  'network?': type('string').describe('The Network code'),
  'unblock_duration?': type('number.integer >= 0 & number.integer <= 86400').describe(
    'An optional duration the unblock will be applied for in seconds',
  ),
})

export type NetworkUnblock = typeof NetworkUnblockSchema.infer

export const NetworkUnblockResponseForbiddenSchema = type({
  'detail?': type('string').describe('Verbose description of the server error.'),
  'instance?': type('string').describe('The Instance ID'),
  'title?': type('string').describe('Full string text of the HTTP error code.'),
  'type?': type('string').describe('A URL link to the API documentation for this type of error.'),
}).describe('Forbidden')

export type NetworkUnblockResponseForbidden = typeof NetworkUnblockResponseForbiddenSchema.infer

export const NetworkUnblockResponseInvalidDurationSchema = type({
  'detail?': type('string').describe('Verbose description of the server error.'),
  'instance?': type('string').describe('The Instance ID'),
  'invalid_parameters?': type(
    type({
      'name?': type('string').describe('The name of the parameter.'),
      'reason?': type('string').describe('The reason for the parameter error.'),
    }),
  )
    .array()
    .describe('Detailed payload of errors.'),
  'title?': type('string').describe('Full string text of the HTTP error code.'),
  'type?': type('string').describe('A URL link to the API documentation for this type of error.'),
}).describe('Invalid Duration')

export type NetworkUnblockResponseInvalidDuration =
  typeof NetworkUnblockResponseInvalidDurationSchema.infer

export const NetworkUnblockResponseNotFoundSchema = type({
  'detail?': type('string').describe('Verbose description of the server error.'),
  'instance?': type('string').describe('InstanceID'),
  'title?': type('string').describe('Full string text of the HTTP error code.'),
  'type?': type('string').describe('A URL link to the API documentation for this type of error.'),
}).describe('Not Found')

export type NetworkUnblockResponseNotFound = typeof NetworkUnblockResponseNotFoundSchema.infer

export const NetworkUnblockResponseOkSchema = type({
  'network?': type('string').describe('The unique network ID'),
  'unblocked_until?': type('string').describe('Gives the DateTime when the unblock will expire.'),
}).describe('Success')

export type NetworkUnblockResponseOk = typeof NetworkUnblockResponseOkSchema.infer

export const NetworkUnblockResponseUnprocessableNetworkSchema = type({
  'detail?': type('string').describe('Verbose description of the server error.'),
  'instance?': type('string').describe('The Instance ID'),
  'invalid_parameters?': type(
    type({
      'name?': type('string').describe('The name of the parameter.'),
      'reason?': type('string').describe('The reason for the parameter error.'),
    }),
  )
    .array()
    .describe('Detailed payload of errors.'),
  'title?': type('string').describe('Full string text of the HTTP error code.'),
  'type?': type('string').describe('A URL link to the API documentation for this type of error.'),
}).describe('Invalid Network')

export type NetworkUnblockResponseUnprocessableNetwork =
  typeof NetworkUnblockResponseUnprocessableNetworkSchema.infer

export const Psd2RequestSchema = type({
  amount: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The decimal amount of the payment to be confirmed, in Euros'),
  api_key: ApiKeySchema,
  api_secret: ApiSecretSchema,
  'code_length?': type('4 | 6').describe('The length of the verification code.'),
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
  'next_event_wait?': type('number.integer >= 60 & number.integer <= 900').describe(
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
  'pin_expiry?': type('number.integer >= 60 & number.integer <= 3600').describe(
    'How long the generated verification code is valid for, in seconds. When you specify both `pin_expiry` and `next_event_wait` then `pin_expiry` must be an integer multiple of `next_event_wait` otherwise `pin_expiry` is defaulted to equal next_event_wait. See [changing the event timings](https://developer.nexmo.com/verify/guides/changing-default-timings).',
  ),
  'workflow_id?': type('1 | 2 | 3 | 4 | 5 | 6 | 7').describe(
    'Selects the predefined sequence of SMS and TTS (Text To Speech) actions to use in order to convey the PIN to your user. For example, an id of 1 identifies the workflow SMS - TTS - TTS. For a list of all workflows and their associated ids, please visit the [developer portal](https://developer.nexmo.com/verify/guides/workflows-and-events).',
  ),
})

export type Psd2Request = typeof Psd2RequestSchema.infer

export const RequestErrorResponseSchema = type({
  'error_text?': type('string').describe(
    'If `status` is non-zero, this explains the error encountered.',
  ),
  'network?': type('string').describe(
    'The Network ID of the blocking network, if relevant to the error.',
  ),
  'request_id?': type('string')
    .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
    .describe('The unique ID of the Verify request. This may be blank in an error situation.'),
  'status?': type(
    "'0' | '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9' | '10' | '15' | '20' | '29'",
  ).describe(
    'Code | Text | Description\n-- | -- | --\n0 | Success | The request was successfully accepted by Vonage.\n1 | Throttled | You are trying to send more than the maximum of 30 requests per second.\n2 | Your request is incomplete and missing the mandatory parameter `$parameter` | The stated parameter is missing.\n3 | Invalid value for parameter `$parameter` | Invalid value for parameter. If you see Facility not allowed in the error text, check that you are using the correct Base URL in your request.\n4 | Invalid credentials were provided | The supplied API key or secret in the request is either invalid or disabled.\n5 | Internal Error | An error occurred processing this request in the Cloud Communications Platform.\n6 | The Vonage platform was unable to process this message for the following reason: `$reason` | The request could not be routed.\n7 | The number you are trying to verify is blacklisted for verification. | Returns a `network` property but no `request_id` will be present in the response.\n8 | The api_key you supplied is for an account that has been barred from submitting messages. |\n9 | Partner quota exceeded | Your account does not have sufficient credit to process this request.\n10 | Concurrent verifications to the same number are not allowed. | This will return a `request_id`.\n15 | The destination number is not in a supported network | The request has been rejected. Find out more about this error in the [Knowledge Base](https://help.nexmo.com/hc/en-us/articles/360018406532-Verify-On-demand-Service-to-High-Risk-Countries)\n20 | This account does not support the parameter: pin_code. | Only certain accounts have the ability to set the `pin_code`. Please contact your account manager for more information.\n29 | Non-Permitted Destination | Your Vonage account is still in demo mode. While in demo mode you must add target numbers to the approved list for your account. Add funds to your account to remove this limitation.\n',
  ),
}).describe('Error')

export type RequestErrorResponse = typeof RequestErrorResponseSchema.infer

export const RequestResponseSchema = type({
  'request_id?': type('string')
    .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
    .describe(
      'The unique ID of the Verify request. You need this `request_id` for the Verify check.',
    ),
  'status?': type('string').describe('Indicates the outcome of the request; zero is success'),
}).describe('Success')

export type RequestResponse = typeof RequestResponseSchema.infer

export const SearchErrorResponseSchema = type({
  'error_text?': type('string').describe(
    'If `status` is not `SUCCESS`, this message explains the issue encountered.',
  ),
  'request_id?': type('string').describe(
    'The `request_id` that you received in the response to the Verify request and used in the Verify search request. May be empty in an error situation.',
  ),
  'status?': type("'IN PROGRESS' | 'FAILED' | 'EXPIRED' | 'CANCELLED' | '101'").describe(
    'Code | Description\n-- | --\nIN PROGRESS | The search is still in progress.\nSUCCESS | Your user entered a correct verification code.\nFAILED | Your user entered an incorrect code more than three times.\nEXPIRED | Your user did not enter a code before the `pin_expiry` time elapsed.\nCANCELLED | The verification process was cancelled by a Verify control request.\n101 | You supplied an invalid `request_id`, or the data is not available. Note that for recently-completed requests, there can be a delay of up to 1 minute before the results are available in search.\n',
  ),
}).describe('Error')

export type SearchErrorResponse = typeof SearchErrorResponseSchema.infer

export const SearchResponseSchema = type({
  'account_id?': type('string').describe('The Vonage account ID the request was for.'),
  'checks?': type(
    type({
      'code?': type('string').describe('The code supplied with this check request'),
      'date_received?': type('string').describe(
        'The date and time this check was received (in the format YYYY-MM-DD HH:MM:SS)',
      ),
      'ip_address?': type('string').describe(
        'The IP address, if available (this field is no longer used).',
      ),
      'status?': "'VALID' | 'INVALID'",
    }),
  )
    .array()
    .describe('The list of checks made for this verification and their outcomes.'),
  'currency?': type('string').describe('The currency code.'),
  'date_finalized?': type('string').describe(
    'The date and time the verification request was completed. This response parameter is in the following format YYYY-MM-DD HH:MM:SS.',
  ),
  'date_submitted?': type('string').describe(
    'The date and time the verification request was submitted, in the following format YYYY-MM-DD HH:MM:SS.',
  ),
  'estimated_price_messages_sent?': EstimatedPriceMessagesSentSchema,
  'events?': type(type({ 'id?': 'string', 'type?': "'tts' | 'sms'" }))
    .array()
    .describe(
      'The events that have taken place to verify this number, and their unique identifiers.',
    ),
  'first_event_date?': type('string').describe(
    'The time the first verification attempt was made, in the following format YYYY-MM-DD HH:MM:SS.',
  ),
  'last_event_date?': type('string').describe(
    'The time the last verification attempt was made, in the following format YYYY-MM-DD HH:MM:SS.',
  ),
  'number?': type('string').describe('The phone number this verification request was used for.'),
  'price?': type('string').describe('The cost incurred for this verification request.'),
  'request_id?': type('string').describe(
    'The `request_id` that you received in the response to the Verify request and used in the Verify search request.',
  ),
  'sender_id?': type('string').describe('The `sender_id` you provided in the Verify request.'),
  'status?': type("'IN PROGRESS' | 'SUCCESS' | 'FAILED' | 'EXPIRED' | 'CANCELLED'").describe(
    'Code | Description\n-- | --\nIN PROGRESS | The search is still in progress.\nSUCCESS | Your user entered a correct verification code.\nFAILED | Your user entered an incorrect code more than three times.\nEXPIRED | Your user did not enter a code before the `pin_expiry` time elapsed.\nCANCELLED | The verification process was cancelled by a Verify control request.\n',
  ),
}).describe('Success')

export type SearchResponse = typeof SearchResponseSchema.infer

export const VerifyRequestSchema = type({
  api_key: ApiKeySchema,
  api_secret: ApiSecretSchema,
  brand: type('string')
    .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters'))
    .describe(
      'An 18-character alphanumeric string you can use to personalize the verification request SMS body, to help users identify your company or application name. For example: "Your `Acme Inc` PIN is ..."',
    ),
  'code_length?': type('4 | 6').describe('The length of the verification code.'),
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
  'next_event_wait?': type('number.integer >= 60 & number.integer <= 900').describe(
    'Specifies the wait time in seconds between attempts to deliver the verification code.',
  ),
  number: type('string').describe(
    'The mobile or landline phone number to verify. Unless you are setting `country` explicitly, this number must be in [E.164](https://en.wikipedia.org/wiki/E.164) format.',
  ),
  'pin_code?': type('string').describe(
    'A custom PIN to send to the user. If a PIN is not provided, Verify will generate a random PIN for you. <b>This feature is not enabled by default</b> - please discuss with your Account Manager if you would like it enabled. If this feature is not enabled on your account, error status `20` will be returned.',
  ),
  'pin_expiry?': type('number.integer >= 60 & number.integer <= 3600').describe(
    'How long the generated verification code is valid for, in seconds. When you specify both `pin_expiry` and `next_event_wait` then `pin_expiry` must be an integer multiple of `next_event_wait` otherwise `pin_expiry` is defaulted to equal next_event_wait. See [changing the event timings](https://developer.nexmo.com/verify/guides/changing-default-timings).',
  ),
  'sender_id?': type('string')
    .narrow((data, ctx) => [...data].length <= 11 || ctx.mustBe('at most 11 characters'))
    .describe(
      'An 11-character alphanumeric string that represents the [identity of the sender](https://developer.nexmo.com/messaging/sms/guides/custom-sender-id) of the verification request. Depending on the destination of the phone number you are sending the verification SMS to, restrictions might apply.',
    ),
  'workflow_id?': type('1 | 2 | 3 | 4 | 5 | 6 | 7').describe(
    'Selects the predefined sequence of SMS and TTS (Text To Speech) actions to use in order to convey the PIN to your user. For example, an id of 1 identifies the workflow SMS - TTS - TTS. For a list of all workflows and their associated ids, please visit the [developer portal](https://developer.nexmo.com/verify/guides/workflows-and-events).',
  ),
})

export type VerifyRequest = typeof VerifyRequestSchema.infer

export const ApiKeyParamsSchema = ApiKeySchema
export const ApiSecretParamsSchema = ApiSecretSchema
export const FormatParamsSchema = type("'json' | 'xml'")

export const postCheckFormatHandler = defineHandler({
  param: { '~standard': type({ format: "'json' | 'xml'" })['~standard'] },
  form: { '~standard': CheckRequestSchema['~standard'] },
  response: { '~standard': type(CheckResponseSchema).or(CheckErrorResponseSchema)['~standard'] },
})

export const postControlFormatHandler = defineHandler({
  param: { '~standard': type({ format: "'json' | 'xml'" })['~standard'] },
  form: { '~standard': ControlRequestSchema['~standard'] },
  response: {
    '~standard': type(ControlResponseSchema).or(ControlErrorResponseSchema)['~standard'],
  },
})

export const postNetworkUnblockHandler = defineHandler({
  json: { '~standard': NetworkUnblockSchema['~standard'] },
  response: { '~standard': NetworkUnblockResponseOkSchema['~standard'] },
})

export const postPsd2FormatHandler = defineHandler({
  param: { '~standard': type({ format: "'json' | 'xml'" })['~standard'] },
  form: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type(RequestResponseSchema).or(RequestErrorResponseSchema)['~standard'],
  },
})

export const getSearchFormatHandler = defineHandler({
  param: { '~standard': type({ format: "'json' | 'xml'" })['~standard'] },
  query: {
    '~standard': type({
      api_key: ApiKeySchema,
      api_secret: ApiSecretSchema,
      request_id: 'string',
      'request_ids?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').and(type('unknown[] <= 10')),
      ),
    })['~standard'],
  },
  response: { '~standard': type(SearchResponseSchema).or(SearchErrorResponseSchema)['~standard'] },
})

export const postFormatHandler = defineHandler({
  param: { '~standard': type({ format: "'json' | 'xml'" })['~standard'] },
  form: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type(RequestResponseSchema).or(RequestErrorResponseSchema)['~standard'],
  },
})
