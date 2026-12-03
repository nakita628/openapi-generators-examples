import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const ErrorThrottledSchema = Schema.Struct({
  detail: Schema.String.annotate({
    description: 'Additional information about the error',
    jsonSchemaExamples: ['Please wait, then retry your request'],
  }),
  instance: Schema.String.annotate({
    description: 'Internal Trace ID',
    jsonSchemaExamples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'],
  }),
  title: Schema.String.annotate({
    description: 'Generic error message',
    jsonSchemaExamples: ['Rate Limit Hit'],
  }),
  type: Schema.String.annotate({
    description: 'Link to error / remediation options',
    jsonSchemaExamples: ['https://developer.vonage.com/api-errors/verify#rate-limit'],
  }),
})

export type ErrorThrottled = Schema.Schema.Type<typeof ErrorThrottledSchema>

export const ApiKeySchema = Schema.String.annotate({
  description: 'You can find your API key in your [account dashboard](https://dashboard.nexmo.com)',
  jsonSchemaExamples: ['abcd1234'],
})

export type ApiKey = Schema.Schema.Type<typeof ApiKeySchema>

export const ApiSecretSchema = Schema.String.annotate({
  description:
    'You can find your API secret in your [account dashboard](https://dashboard.nexmo.com)',
  jsonSchemaExamples: ['Sup3rS3cr3t!!'],
})

export type ApiSecret = Schema.Schema.Type<typeof ApiSecretSchema>

export const CheckErrorResponseSchema = Schema.Struct({
  error_text: Schema.optionalKey(
    Schema.String.annotate({
      description: 'If the `status` is non-zero, this explains the error encountered.',
      jsonSchemaExamples: ['The code inserted does not match the expected value'],
    }),
  ),
  request_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `request_id` that you received in the response to the Verify request and used in the Verify check request.',
      jsonSchemaExamples: ['abcdef0123456789abcdef0123456789'],
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['0', '1', '2', '3', '4', '5', '6', '16', '17']).annotate({
      description:
        'Code | Text | Description\n-- | -- | --\n0 | Success | The request was successfully accepted by Vonage.\n1 | Throttled | You are trying to send more than the maximum of 30 requests per second.\n2 | Your request is incomplete and missing the mandatory parameter `$parameter` | The stated parameter is missing.\n3 | Invalid value for parameter `$parameter` | Invalid value for parameter. If you see Facility not allowed in the error text, check that you are using the correct Base URL in your request.\n4 | Invalid credentials were provided | The supplied API key or secret in the request is either invalid or disabled.\n5 | Internal Error | An error occurred processing this request in the Cloud Communications Platform.\n6 | The Vonage platform was unable to process this message for the following reason: `$reason` | The request could not be routed.\n16 | The code inserted does not match the expected value |\n17 | The wrong code was provided too many times | You can run Verify check on a specific `request_id` up to three times unless a new verification code is generated. If you check a request more than three times, it is set to FAILED and you cannot check it again.\n',
      jsonSchemaExamples: ['16'],
    }),
  ),
}).annotate({ description: 'Error' })

export type CheckErrorResponse = Schema.Schema.Type<typeof CheckErrorResponseSchema>

export const CheckRequestSchema = Schema.Struct({
  api_key: ApiKeySchema,
  api_secret: ApiSecretSchema,
  code: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 4, {
      expected: 'a string of at least 4 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 6, {
      expected: 'a string of at most 6 characters',
    }),
  ).annotate({
    description: 'The verification code entered by your user.',
    jsonSchemaExamples: ['1234'],
  }),
  ip_address: Schema.optionalKey(
    Schema.String.annotate({
      description: '(This field is no longer used)',
      jsonSchemaExamples: ['123.0.0.255'],
      jsonSchemaDeprecated: true,
    }),
  ),
  request_id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 32, {
      expected: 'a string of at most 32 characters',
    }),
  ).annotate({
    description:
      'The Verify request to check. This is the `request_id` you received in the response to the Verify request.',
    jsonSchemaExamples: ['abcdef0123456789abcdef0123456789'],
  }),
})

export type CheckRequest = Schema.Schema.Type<typeof CheckRequestSchema>

export const EstimatedPriceMessagesSentSchema = Schema.String.annotate({
  description:
    'This field may not be present, depending on your pricing model. The\nvalue indicates the cost (in EUR) of the calls made and messages sent\nfor the verification process. This value may be updated during and\nshortly after the request completes because user input events can\noverlap with message/call events. When this field is present, the total\ncost of the verification is the sum of this field and the `price` field.\n',
  jsonSchemaExamples: ['0.03330000'],
})

export type EstimatedPriceMessagesSent = Schema.Schema.Type<typeof EstimatedPriceMessagesSentSchema>

export const CheckResponseSchema = Schema.Struct({
  currency: Schema.optionalKey(
    Schema.String.annotate({ description: 'The currency code.', jsonSchemaExamples: ['EUR'] }),
  ),
  estimated_price_messages_sent: Schema.optionalKey(EstimatedPriceMessagesSentSchema),
  event_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the verification event, such as an SMS or TTS call.',
      jsonSchemaExamples: ['0A00000012345678'],
    }),
  ),
  price: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The cost incurred for this request.',
      jsonSchemaExamples: ['0.10000000'],
    }),
  ),
  request_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `request_id` that you received in the response to the Verify request and used in the Verify check request.',
      jsonSchemaExamples: ['abcdef0123456789abcdef0123456789'],
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A value of `0` indicates that your user entered the correct code. If it is non-zero, check the `error_text`.',
      jsonSchemaExamples: ['0'],
    }),
  ),
}).annotate({ description: 'Success' })

export type CheckResponse = Schema.Schema.Type<typeof CheckResponseSchema>

export const ControlErrorResponseSchema = Schema.Struct({
  error_text: Schema.optionalKey(
    Schema.String.annotate({
      description: 'If the `status` is non-zero, this explains the error encountered.',
      jsonSchemaExamples: [
        "The requestId 'abcdef0123456789abcdef' does not exist or its no longer active.",
      ],
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['0', '1', '2', '3', '4', '5', '6', '8', '9', '19']).annotate({
      description:
        'Code | Text | Description\n-- | -- | --\n0 | Success | The request was successfully accepted by Vonage.\n1 | Throttled | You are trying to send more than the maximum of 30 requests per second.\n2 | Your request is incomplete and missing the mandatory parameter `$parameter` | The stated parameter is missing.\n3 | Invalid value for parameter `$parameter` | Invalid value for parameter. If you see Facility not allowed in the error text, check that you are using the correct Base URL in your request.\n4 | Invalid credentials were provided | The supplied API key or secret in the request is either invalid or disabled.\n5 | Internal Error | An error occurred processing this request in the Cloud Communications Platform.\n6 | The Vonage platform was unable to process this message for the following reason: `$reason` | The request could not be routed.\n8 | The api_key you supplied is for an account that has been barred from submitting messages. |\n9 | Partner quota exceeded | Your account does not have sufficient credit to process this request.\n19 | For `cancel`: Either you have not waited at least 30 secs after sending a Verify request before cancelling or Verify has made too many attempts to deliver the verification code for this request and you must now wait for the process to complete. For `trigger_next_event`: All attempts to deliver the verification code for this request have completed and there are no remaining events to advance to.\n',
      jsonSchemaExamples: ['6'],
    }),
  ),
}).annotate({ description: 'Error' })

export type ControlErrorResponse = Schema.Schema.Type<typeof ControlErrorResponseSchema>

export const ControlRequestSchema = Schema.Struct({
  api_key: ApiKeySchema,
  api_secret: ApiSecretSchema,
  cmd: Schema.Literals(['cancel', 'trigger_next_event']).annotate({
    description:
      'The possible commands are `cancel` to request cancellation of the verification process, or `trigger_next_event` to advance  to the next verification event (if any). Cancellation is only possible 30 seconds after the start of the verification request and before the second event (either TTS or SMS) has taken place.',
    jsonSchemaExamples: ['cancel'],
  }),
  request_id: Schema.String.annotate({
    description: 'The `request_id` you received in the response to the Verify request.',
    jsonSchemaExamples: ['abcdef0123456789abcdef0123456789'],
  }),
})

export type ControlRequest = Schema.Schema.Type<typeof ControlRequestSchema>

export const ControlResponseSchema = Schema.Struct({
  command: Schema.optionalKey(
    Schema.Literals(['cancel', 'trigger_next_event']).annotate({
      description: 'The `cmd` you sent in the request.',
      jsonSchemaExamples: ['cancel'],
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: '`cmd` | Code | Description\n-- | -- | --\nAny | 0 | Success\n',
      jsonSchemaExamples: ['0'],
    }),
  ),
}).annotate({ description: 'Success' })

export type ControlResponse = Schema.Schema.Type<typeof ControlResponseSchema>

export const NetworkUnblockSchema = Schema.Struct({
  network: Schema.optionalKey(
    Schema.String.annotate({ description: 'The Network code', jsonSchemaExamples: [32526] }),
  ),
  unblock_duration: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(86400),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(3600)))
    .annotate({
      description: 'An optional duration the unblock will be applied for in seconds',
      jsonSchemaExamples: ['3600'],
    }),
})

export type NetworkUnblock = Schema.Schema.Type<typeof NetworkUnblockSchema>

export const NetworkUnblockResponseForbiddenSchema = Schema.Struct({
  detail: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Verbose description of the server error.',
      jsonSchemaExamples: ['Your account does not have permission to perform this action.'],
    }),
  ),
  instance: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The Instance ID',
      jsonSchemaExamples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'],
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Full string text of the HTTP error code.',
      jsonSchemaExamples: ['Forbidden'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A URL link to the API documentation for this type of error.',
      jsonSchemaExamples: ['https://developer.vonage.com/api-errors#forbidden'],
    }),
  ),
}).annotate({ description: 'Forbidden' })

export type NetworkUnblockResponseForbidden = Schema.Schema.Type<
  typeof NetworkUnblockResponseForbiddenSchema
>

export const NetworkUnblockResponseInvalidDurationSchema = Schema.Struct({
  detail: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Verbose description of the server error.',
      jsonSchemaExamples: ['Unblock duration is invalid.'],
    }),
  ),
  instance: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The Instance ID',
      jsonSchemaExamples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'],
    }),
  ),
  invalid_parameters: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        name: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The name of the parameter.',
            jsonSchemaExamples: ['network'],
          }),
        ),
        reason: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The reason for the parameter error.',
            jsonSchemaExamples: ['Network not found'],
          }),
        ),
      }),
    ).annotate({ description: 'Detailed payload of errors.' }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Full string text of the HTTP error code.',
      jsonSchemaExamples: ['Invalid unblock_duration parameter'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A URL link to the API documentation for this type of error.',
      jsonSchemaExamples: ['https://developer.vonage.com/api-errors#invalid-paramater'],
    }),
  ),
}).annotate({ description: 'Invalid Duration' })

export type NetworkUnblockResponseInvalidDuration = Schema.Schema.Type<
  typeof NetworkUnblockResponseInvalidDurationSchema
>

export const NetworkUnblockResponseNotFoundSchema = Schema.Struct({
  detail: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Verbose description of the server error.',
      jsonSchemaExamples: ['The network you provided does not have an active block.'],
    }),
  ),
  instance: Schema.optionalKey(
    Schema.String.annotate({
      description: 'InstanceID',
      jsonSchemaExamples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'],
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Full string text of the HTTP error code.',
      jsonSchemaExamples: ['Not Found'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A URL link to the API documentation for this type of error.',
      jsonSchemaExamples: ['https://developer.vonage.com/api-errors#bad-request'],
    }),
  ),
}).annotate({ description: 'Not Found' })

export type NetworkUnblockResponseNotFound = Schema.Schema.Type<
  typeof NetworkUnblockResponseNotFoundSchema
>

export const NetworkUnblockResponseOkSchema = Schema.Struct({
  network: Schema.optionalKey(
    Schema.String.annotate({ description: 'The unique network ID', jsonSchemaExamples: ['23410'] }),
  ),
  unblocked_until: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Gives the DateTime when the unblock will expire.',
      jsonSchemaExamples: ['2024-04-22T08:34:58Z'],
    }),
  ),
}).annotate({ description: 'Success' })

export type NetworkUnblockResponseOk = Schema.Schema.Type<typeof NetworkUnblockResponseOkSchema>

export const NetworkUnblockResponseUnprocessableNetworkSchema = Schema.Struct({
  detail: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Verbose description of the server error.',
      jsonSchemaExamples: ['Network is not in the request.'],
    }),
  ),
  instance: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The Instance ID',
      jsonSchemaExamples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'],
    }),
  ),
  invalid_parameters: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        name: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The name of the parameter.',
            jsonSchemaExamples: ['network'],
          }),
        ),
        reason: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The reason for the parameter error.',
            jsonSchemaExamples: ['Network not found'],
          }),
        ),
      }),
    ).annotate({ description: 'Detailed payload of errors.' }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Full string text of the HTTP error code.',
      jsonSchemaExamples: ['Network not found.'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A URL link to the API documentation for this type of error.',
      jsonSchemaExamples: ['https://developer.vonage.com/api-errors#invalid-paramater'],
    }),
  ),
}).annotate({ description: 'Invalid Network' })

export type NetworkUnblockResponseUnprocessableNetwork = Schema.Schema.Type<
  typeof NetworkUnblockResponseUnprocessableNetworkSchema
>

export const Psd2RequestSchema = Schema.Struct({
  amount: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).annotate({
    description: 'The decimal amount of the payment to be confirmed, in Euros',
    jsonSchemaExamples: ['48.00'],
  }),
  api_key: ApiKeySchema,
  api_secret: ApiSecretSchema,
  code_length: Schema.Literals([4, 6])
    .pipe(Schema.withDecodingDefault(Effect.succeed(4)))
    .annotate({ description: 'The length of the verification code.', jsonSchemaExamples: [6] }),
  country: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If you do not provide `number` in international format or you are not sure if `number` is correctly formatted, specify the two-character country code in `country`. Verify will then format the number for you.',
      jsonSchemaExamples: ['GB'],
    }),
  ),
  lg: Schema.Literals([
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
    .pipe(Schema.withDecodingDefault(Effect.succeed('en-gb')))
    .annotate({
      description:
        'By default, the SMS or text-to-speech (TTS) message is generated in the locale that matches the `number`. For example, the text message or TTS message for a `33*` number is sent in French. Use this parameter to explicitly control the language used.\n*Note: Voice calls in English for `bg-bg`, `ee-et`, `ga-ie`, `lv-lv`, `lt-lt`, `mt-mt`, `sk-sk`, `sk-si`',
      jsonSchemaExamples: ['es-es'],
    }),
  next_event_wait: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(60),
    Schema.isLessThanOrEqualTo(900),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(300)))
    .annotate({
      description:
        'Specifies the wait time in seconds between attempts to deliver the verification code.',
      jsonSchemaExamples: [120],
    }),
  number: Schema.String.annotate({
    description:
      'The mobile or landline phone number to verify. Unless you are setting `country` explicitly, this number must be in [E.164](https://en.wikipedia.org/wiki/E.164) format.',
    jsonSchemaExamples: ['447700900000'],
  }),
  payee: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 18, {
      expected: 'a string of at most 18 characters',
    }),
  ).annotate({
    description:
      'An alphanumeric string to indicate to the user the name of the recipient that they are confirming a payment to.',
    jsonSchemaExamples: ['Acme Inc'],
  }),
  pin_expiry: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(60),
    Schema.isLessThanOrEqualTo(3600),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(300)))
    .annotate({
      description:
        'How long the generated verification code is valid for, in seconds. When you specify both `pin_expiry` and `next_event_wait` then `pin_expiry` must be an integer multiple of `next_event_wait` otherwise `pin_expiry` is defaulted to equal next_event_wait. See [changing the event timings](https://developer.nexmo.com/verify/guides/changing-default-timings).',
      jsonSchemaExamples: [240],
    }),
  workflow_id: Schema.Literals([1, 2, 3, 4, 5, 6, 7])
    .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
    .annotate({
      description:
        'Selects the predefined sequence of SMS and TTS (Text To Speech) actions to use in order to convey the PIN to your user. For example, an id of 1 identifies the workflow SMS - TTS - TTS. For a list of all workflows and their associated ids, please visit the [developer portal](https://developer.nexmo.com/verify/guides/workflows-and-events).',
      jsonSchemaExamples: [4],
    }),
})

export type Psd2Request = Schema.Schema.Type<typeof Psd2RequestSchema>

export const RequestErrorResponseSchema = Schema.Struct({
  error_text: Schema.optionalKey(
    Schema.String.annotate({
      description: 'If `status` is non-zero, this explains the error encountered.',
      jsonSchemaExamples: [
        'Your request is incomplete and missing the mandatory parameter `number`',
      ],
    }),
  ),
  network: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The Network ID of the blocking network, if relevant to the error.',
      jsonSchemaExamples: ['244523'],
    }),
  ),
  request_id: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 32, {
        expected: 'a string of at most 32 characters',
      }),
    ).annotate({
      description: 'The unique ID of the Verify request. This may be blank in an error situation.',
      jsonSchemaExamples: [''],
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals([
      '0',
      '1',
      '2',
      '3',
      '4',
      '5',
      '6',
      '7',
      '8',
      '9',
      '10',
      '15',
      '20',
      '29',
    ]).annotate({
      description:
        'Code | Text | Description\n-- | -- | --\n0 | Success | The request was successfully accepted by Vonage.\n1 | Throttled | You are trying to send more than the maximum of 30 requests per second.\n2 | Your request is incomplete and missing the mandatory parameter `$parameter` | The stated parameter is missing.\n3 | Invalid value for parameter `$parameter` | Invalid value for parameter. If you see Facility not allowed in the error text, check that you are using the correct Base URL in your request.\n4 | Invalid credentials were provided | The supplied API key or secret in the request is either invalid or disabled.\n5 | Internal Error | An error occurred processing this request in the Cloud Communications Platform.\n6 | The Vonage platform was unable to process this message for the following reason: `$reason` | The request could not be routed.\n7 | The number you are trying to verify is blacklisted for verification. | Returns a `network` property but no `request_id` will be present in the response.\n8 | The api_key you supplied is for an account that has been barred from submitting messages. |\n9 | Partner quota exceeded | Your account does not have sufficient credit to process this request.\n10 | Concurrent verifications to the same number are not allowed. | This will return a `request_id`.\n15 | The destination number is not in a supported network | The request has been rejected. Find out more about this error in the [Knowledge Base](https://help.nexmo.com/hc/en-us/articles/360018406532-Verify-On-demand-Service-to-High-Risk-Countries)\n20 | This account does not support the parameter: pin_code. | Only certain accounts have the ability to set the `pin_code`. Please contact your account manager for more information.\n29 | Non-Permitted Destination | Your Vonage account is still in demo mode. While in demo mode you must add target numbers to the approved list for your account. Add funds to your account to remove this limitation.\n',
      jsonSchemaExamples: ['2'],
    }),
  ),
}).annotate({ description: 'Error' })

export type RequestErrorResponse = Schema.Schema.Type<typeof RequestErrorResponseSchema>

export const RequestResponseSchema = Schema.Struct({
  request_id: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 32, {
        expected: 'a string of at most 32 characters',
      }),
    ).annotate({
      description:
        'The unique ID of the Verify request. You need this `request_id` for the Verify check.',
      jsonSchemaExamples: ['abcdef0123456789abcdef0123456789'],
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Indicates the outcome of the request; zero is success',
      jsonSchemaExamples: ['0'],
    }),
  ),
}).annotate({ description: 'Success' })

export type RequestResponse = Schema.Schema.Type<typeof RequestResponseSchema>

export const SearchErrorResponseSchema = Schema.Struct({
  error_text: Schema.optionalKey(
    Schema.String.annotate({
      description: 'If `status` is not `SUCCESS`, this message explains the issue encountered.',
      jsonSchemaExamples: ['No response found'],
    }),
  ),
  request_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `request_id` that you received in the response to the Verify request and used in the Verify search request. May be empty in an error situation.',
      jsonSchemaExamples: ['abcdef0123456789abcdef0123456789'],
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['IN PROGRESS', 'FAILED', 'EXPIRED', 'CANCELLED', '101']).annotate({
      description:
        'Code | Description\n-- | --\nIN PROGRESS | The search is still in progress.\nSUCCESS | Your user entered a correct verification code.\nFAILED | Your user entered an incorrect code more than three times.\nEXPIRED | Your user did not enter a code before the `pin_expiry` time elapsed.\nCANCELLED | The verification process was cancelled by a Verify control request.\n101 | You supplied an invalid `request_id`, or the data is not available. Note that for recently-completed requests, there can be a delay of up to 1 minute before the results are available in search.\n',
      jsonSchemaExamples: ['IN PROGRESS'],
    }),
  ),
}).annotate({ description: 'Error' })

export type SearchErrorResponse = Schema.Schema.Type<typeof SearchErrorResponseSchema>

export const SearchResponseSchema = Schema.Struct({
  account_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The Vonage account ID the request was for.',
      jsonSchemaExamples: ['abcdef01'],
    }),
  ),
  checks: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        code: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The code supplied with this check request',
            jsonSchemaExamples: ['987654'],
          }),
        ),
        date_received: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The date and time this check was received (in the format YYYY-MM-DD HH:MM:SS)',
            jsonSchemaExamples: ['2020-01-01 12:00:00'],
          }),
        ),
        ip_address: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The IP address, if available (this field is no longer used).',
            jsonSchemaExamples: ['123.0.0.255'],
            jsonSchemaDeprecated: true,
          }),
        ),
        status: Schema.optionalKey(Schema.Literals(['VALID', 'INVALID'])),
      }),
    ).annotate({
      description: 'The list of checks made for this verification and their outcomes.',
    }),
  ),
  currency: Schema.optionalKey(
    Schema.String.annotate({ description: 'The currency code.', jsonSchemaExamples: ['EUR'] }),
  ),
  date_finalized: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date and time the verification request was completed. This response parameter is in the following format YYYY-MM-DD HH:MM:SS.',
      jsonSchemaExamples: ['2020-01-01 12:00:00'],
    }),
  ),
  date_submitted: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date and time the verification request was submitted, in the following format YYYY-MM-DD HH:MM:SS.',
      jsonSchemaExamples: ['2020-01-01 12:00:00'],
    }),
  ),
  estimated_price_messages_sent: Schema.optionalKey(EstimatedPriceMessagesSentSchema),
  events: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        id: Schema.optionalKey(Schema.String),
        type: Schema.optionalKey(Schema.Literals(['tts', 'sms'])),
      }),
    ).annotate({
      description:
        'The events that have taken place to verify this number, and their unique identifiers.',
    }),
  ),
  first_event_date: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The time the first verification attempt was made, in the following format YYYY-MM-DD HH:MM:SS.',
      jsonSchemaExamples: ['2020-01-01 12:00:00'],
    }),
  ),
  last_event_date: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The time the last verification attempt was made, in the following format YYYY-MM-DD HH:MM:SS.',
      jsonSchemaExamples: ['2020-01-01 12:00:00'],
    }),
  ),
  number: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The phone number this verification request was used for.',
      jsonSchemaExamples: ['447700900000'],
    }),
  ),
  price: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The cost incurred for this verification request.',
      jsonSchemaExamples: ['0.10000000'],
    }),
  ),
  request_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `request_id` that you received in the response to the Verify request and used in the Verify search request.',
      jsonSchemaExamples: ['abcdef0123456789abcdef0123456789'],
    }),
  ),
  sender_id: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('verify'))).annotate({
    description: 'The `sender_id` you provided in the Verify request.',
    jsonSchemaExamples: ['mySenderId'],
  }),
  status: Schema.optionalKey(
    Schema.Literals(['IN PROGRESS', 'SUCCESS', 'FAILED', 'EXPIRED', 'CANCELLED']).annotate({
      description:
        'Code | Description\n-- | --\nIN PROGRESS | The search is still in progress.\nSUCCESS | Your user entered a correct verification code.\nFAILED | Your user entered an incorrect code more than three times.\nEXPIRED | Your user did not enter a code before the `pin_expiry` time elapsed.\nCANCELLED | The verification process was cancelled by a Verify control request.\n',
      jsonSchemaExamples: ['IN PROGRESS'],
    }),
  ),
}).annotate({ description: 'Success' })

export type SearchResponse = Schema.Schema.Type<typeof SearchResponseSchema>

export const VerifyRequestSchema = Schema.Struct({
  api_key: ApiKeySchema,
  api_secret: ApiSecretSchema,
  brand: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 18, {
      expected: 'a string of at most 18 characters',
    }),
  ).annotate({
    description:
      'An 18-character alphanumeric string you can use to personalize the verification request SMS body, to help users identify your company or application name. For example: "Your `Acme Inc` PIN is ..."',
    jsonSchemaExamples: ['Acme Inc'],
  }),
  code_length: Schema.Literals([4, 6])
    .pipe(Schema.withDecodingDefault(Effect.succeed(4)))
    .annotate({ description: 'The length of the verification code.', jsonSchemaExamples: [6] }),
  country: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If you do not provide `number` in international format or you are not sure if `number` is correctly formatted, specify the two-character country code in `country`. Verify will then format the number for you.',
      jsonSchemaExamples: ['GB'],
    }),
  ),
  lg: Schema.Literals([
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
    .pipe(Schema.withDecodingDefault(Effect.succeed('en-us')))
    .annotate({
      description:
        'By default, the SMS or text-to-speech (TTS) message is generated in the locale that matches the `number`. For example, the text message or TTS message for a `33*` number is sent in French. Use this parameter to explicitly control the language used for the Verify request. A list of languages is available: <https://developer.nexmo.com/verify/guides/verify-languages>',
      jsonSchemaExamples: ['en-us'],
    }),
  next_event_wait: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(60),
    Schema.isLessThanOrEqualTo(900),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(300)))
    .annotate({
      description:
        'Specifies the wait time in seconds between attempts to deliver the verification code.',
      jsonSchemaExamples: [120],
    }),
  number: Schema.String.annotate({
    description:
      'The mobile or landline phone number to verify. Unless you are setting `country` explicitly, this number must be in [E.164](https://en.wikipedia.org/wiki/E.164) format.',
    jsonSchemaExamples: ['447700900000'],
  }),
  pin_code: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A custom PIN to send to the user. If a PIN is not provided, Verify will generate a random PIN for you. <b>This feature is not enabled by default</b> - please discuss with your Account Manager if you would like it enabled. If this feature is not enabled on your account, error status `20` will be returned.',
      jsonSchemaExamples: ['AKFG-3424'],
    }),
  ),
  pin_expiry: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(60),
    Schema.isLessThanOrEqualTo(3600),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(300)))
    .annotate({
      description:
        'How long the generated verification code is valid for, in seconds. When you specify both `pin_expiry` and `next_event_wait` then `pin_expiry` must be an integer multiple of `next_event_wait` otherwise `pin_expiry` is defaulted to equal next_event_wait. See [changing the event timings](https://developer.nexmo.com/verify/guides/changing-default-timings).',
      jsonSchemaExamples: [240],
    }),
  sender_id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 11, {
      expected: 'a string of at most 11 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('VERIFY')))
    .annotate({
      description:
        'An 11-character alphanumeric string that represents the [identity of the sender](https://developer.nexmo.com/messaging/sms/guides/custom-sender-id) of the verification request. Depending on the destination of the phone number you are sending the verification SMS to, restrictions might apply.',
      jsonSchemaExamples: ['ACME'],
    }),
  workflow_id: Schema.Literals([1, 2, 3, 4, 5, 6, 7])
    .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
    .annotate({
      description:
        'Selects the predefined sequence of SMS and TTS (Text To Speech) actions to use in order to convey the PIN to your user. For example, an id of 1 identifies the workflow SMS - TTS - TTS. For a list of all workflows and their associated ids, please visit the [developer portal](https://developer.nexmo.com/verify/guides/workflows-and-events).',
      jsonSchemaExamples: [4],
    }),
})

export type VerifyRequest = Schema.Schema.Type<typeof VerifyRequestSchema>

export const ApiKeyParamsSchema = ApiKeySchema
export const ApiSecretParamsSchema = ApiSecretSchema
export const FormatParamsSchema = Schema.Literals(['json', 'xml'])

export const postCheckFormatHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ format: Schema.Literals(['json', 'xml']) })),
  form: Schema.toStandardSchemaV1(CheckRequestSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Union([CheckResponseSchema, CheckErrorResponseSchema]),
  ),
})

export const postControlFormatHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ format: Schema.Literals(['json', 'xml']) })),
  form: Schema.toStandardSchemaV1(ControlRequestSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Union([ControlResponseSchema, ControlErrorResponseSchema]),
  ),
})

export const postNetworkUnblockHandler = defineHandler({
  json: Schema.toStandardSchemaV1(NetworkUnblockSchema),
  response: Schema.toStandardSchemaV1(NetworkUnblockResponseOkSchema),
})

export const postPsd2FormatHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ format: Schema.Literals(['json', 'xml']) })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      amount: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        )
        .annotate({
          description: 'The decimal amount of the payment to be confirmed, in Euros',
          jsonSchemaExamples: ['48.00'],
        }),
      api_key: ApiKeySchema,
      api_secret: ApiSecretSchema,
      code_length: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.decodeTo(Schema.Literals([4, 6])))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(4)))
        .annotate({ description: 'The length of the verification code.', jsonSchemaExamples: [6] }),
      country: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'If you do not provide `number` in international format or you are not sure if `number` is correctly formatted, specify the two-character country code in `country`. Verify will then format the number for you.',
          jsonSchemaExamples: ['GB'],
        }),
      ),
      lg: Schema.Literals([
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('en-gb')))
        .annotate({
          description:
            'By default, the SMS or text-to-speech (TTS) message is generated in the locale that matches the `number`. For example, the text message or TTS message for a `33*` number is sent in French. Use this parameter to explicitly control the language used.\n*Note: Voice calls in English for `bg-bg`, `ee-et`, `ga-ie`, `lv-lv`, `lt-lt`, `mt-mt`, `sk-sk`, `sk-si`',
          jsonSchemaExamples: ['es-es'],
        }),
      next_event_wait: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(60), Schema.isLessThanOrEqualTo(900))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(300)))
        .annotate({
          description:
            'Specifies the wait time in seconds between attempts to deliver the verification code.',
          jsonSchemaExamples: [120],
        }),
      number: Schema.String.annotate({
        description:
          'The mobile or landline phone number to verify. Unless you are setting `country` explicitly, this number must be in [E.164](https://en.wikipedia.org/wiki/E.164) format.',
        jsonSchemaExamples: ['447700900000'],
      }),
      payee: Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 18, {
          expected: 'a string of at most 18 characters',
        }),
      ).annotate({
        description:
          'An alphanumeric string to indicate to the user the name of the recipient that they are confirming a payment to.',
        jsonSchemaExamples: ['Acme Inc'],
      }),
      pin_expiry: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(60), Schema.isLessThanOrEqualTo(3600))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(300)))
        .annotate({
          description:
            'How long the generated verification code is valid for, in seconds. When you specify both `pin_expiry` and `next_event_wait` then `pin_expiry` must be an integer multiple of `next_event_wait` otherwise `pin_expiry` is defaulted to equal next_event_wait. See [changing the event timings](https://developer.nexmo.com/verify/guides/changing-default-timings).',
          jsonSchemaExamples: [240],
        }),
      workflow_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.decodeTo(Schema.Literals([1, 2, 3, 4, 5, 6, 7])))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
        .annotate({
          description:
            'Selects the predefined sequence of SMS and TTS (Text To Speech) actions to use in order to convey the PIN to your user. For example, an id of 1 identifies the workflow SMS - TTS - TTS. For a list of all workflows and their associated ids, please visit the [developer portal](https://developer.nexmo.com/verify/guides/workflows-and-events).',
          jsonSchemaExamples: [4],
        }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([RequestResponseSchema, RequestErrorResponseSchema]),
  ),
})

export const getSearchFormatHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ format: Schema.Literals(['json', 'xml']) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      api_key: ApiKeySchema,
      api_secret: ApiSecretSchema,
      request_id: Schema.String,
      request_ids: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.annotate({ jsonSchemaExamples: ['abcdef0123456789abcdef0123456789'] }),
            ).check(Schema.isMaxLength(10)),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([SearchResponseSchema, SearchErrorResponseSchema]),
  ),
})

export const postFormatHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ format: Schema.Literals(['json', 'xml']) })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      api_key: ApiKeySchema,
      api_secret: ApiSecretSchema,
      brand: Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 18, {
          expected: 'a string of at most 18 characters',
        }),
      ).annotate({
        description:
          'An 18-character alphanumeric string you can use to personalize the verification request SMS body, to help users identify your company or application name. For example: "Your `Acme Inc` PIN is ..."',
        jsonSchemaExamples: ['Acme Inc'],
      }),
      code_length: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.decodeTo(Schema.Literals([4, 6])))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(4)))
        .annotate({ description: 'The length of the verification code.', jsonSchemaExamples: [6] }),
      country: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'If you do not provide `number` in international format or you are not sure if `number` is correctly formatted, specify the two-character country code in `country`. Verify will then format the number for you.',
          jsonSchemaExamples: ['GB'],
        }),
      ),
      lg: Schema.Literals([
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('en-us')))
        .annotate({
          description:
            'By default, the SMS or text-to-speech (TTS) message is generated in the locale that matches the `number`. For example, the text message or TTS message for a `33*` number is sent in French. Use this parameter to explicitly control the language used for the Verify request. A list of languages is available: <https://developer.nexmo.com/verify/guides/verify-languages>',
          jsonSchemaExamples: ['en-us'],
        }),
      next_event_wait: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(60), Schema.isLessThanOrEqualTo(900))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(300)))
        .annotate({
          description:
            'Specifies the wait time in seconds between attempts to deliver the verification code.',
          jsonSchemaExamples: [120],
        }),
      number: Schema.String.annotate({
        description:
          'The mobile or landline phone number to verify. Unless you are setting `country` explicitly, this number must be in [E.164](https://en.wikipedia.org/wiki/E.164) format.',
        jsonSchemaExamples: ['447700900000'],
      }),
      pin_code: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'A custom PIN to send to the user. If a PIN is not provided, Verify will generate a random PIN for you. <b>This feature is not enabled by default</b> - please discuss with your Account Manager if you would like it enabled. If this feature is not enabled on your account, error status `20` will be returned.',
          jsonSchemaExamples: ['AKFG-3424'],
        }),
      ),
      pin_expiry: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(60), Schema.isLessThanOrEqualTo(3600))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(300)))
        .annotate({
          description:
            'How long the generated verification code is valid for, in seconds. When you specify both `pin_expiry` and `next_event_wait` then `pin_expiry` must be an integer multiple of `next_event_wait` otherwise `pin_expiry` is defaulted to equal next_event_wait. See [changing the event timings](https://developer.nexmo.com/verify/guides/changing-default-timings).',
          jsonSchemaExamples: [240],
        }),
      sender_id: Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 11, {
          expected: 'a string of at most 11 characters',
        }),
      )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('VERIFY')))
        .annotate({
          description:
            'An 11-character alphanumeric string that represents the [identity of the sender](https://developer.nexmo.com/messaging/sms/guides/custom-sender-id) of the verification request. Depending on the destination of the phone number you are sending the verification SMS to, restrictions might apply.',
          jsonSchemaExamples: ['ACME'],
        }),
      workflow_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.decodeTo(Schema.Literals([1, 2, 3, 4, 5, 6, 7])))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
        .annotate({
          description:
            'Selects the predefined sequence of SMS and TTS (Text To Speech) actions to use in order to convey the PIN to your user. For example, an id of 1 identifies the workflow SMS - TTS - TTS. For a list of all workflows and their associated ids, please visit the [developer portal](https://developer.nexmo.com/verify/guides/workflows-and-events).',
          jsonSchemaExamples: [4],
        }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([RequestResponseSchema, RequestErrorResponseSchema]),
  ),
})
