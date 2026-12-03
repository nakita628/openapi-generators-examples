import { t } from 'elysia'

export const ErrorThrottledSchema = t.Object({
  detail: t.String({
    example: 'Please wait, then retry your request',
    description: 'Additional information about the error',
  }),
  instance: t.String({
    example: 'bf0ca0bf927b3b52e3cb03217e1a1ddf',
    description: 'Internal Trace ID',
  }),
  title: t.String({ example: 'Rate Limit Hit', description: 'Generic error message' }),
  type: t.String({
    example: 'https://developer.vonage.com/api-errors/verify#rate-limit',
    description: 'Link to error / remediation options',
  }),
})

export const ApiKeySchema = t.String({
  example: 'abcd1234',
  description: 'You can find your API key in your [account dashboard](https://dashboard.nexmo.com)',
})

export const ApiSecretSchema = t.String({
  example: 'Sup3rS3cr3t!!',
  description:
    'You can find your API secret in your [account dashboard](https://dashboard.nexmo.com)',
})

export const CheckErrorResponseSchema = t.Object(
  {
    error_text: t.Optional(
      t.String({
        example: 'The code inserted does not match the expected value',
        description: 'If the `status` is non-zero, this explains the error encountered.',
      }),
    ),
    request_id: t.Optional(
      t.String({
        example: 'abcdef0123456789abcdef0123456789',
        description:
          'The `request_id` that you received in the response to the Verify request and used in the Verify check request.',
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['0', '1', '2', '3', '4', '5', '6', '16', '17'], {
        example: '16',
        description:
          'Code | Text | Description\n-- | -- | --\n0 | Success | The request was successfully accepted by Vonage.\n1 | Throttled | You are trying to send more than the maximum of 30 requests per second.\n2 | Your request is incomplete and missing the mandatory parameter `$parameter` | The stated parameter is missing.\n3 | Invalid value for parameter `$parameter` | Invalid value for parameter. If you see Facility not allowed in the error text, check that you are using the correct Base URL in your request.\n4 | Invalid credentials were provided | The supplied API key or secret in the request is either invalid or disabled.\n5 | Internal Error | An error occurred processing this request in the Cloud Communications Platform.\n6 | The Vonage platform was unable to process this message for the following reason: `$reason` | The request could not be routed.\n16 | The code inserted does not match the expected value |\n17 | The wrong code was provided too many times | You can run Verify check on a specific `request_id` up to three times unless a new verification code is generated. If you check a request more than three times, it is set to FAILED and you cannot check it again.\n',
        default: undefined,
      }),
    ),
  },
  { description: 'Error' },
)

export const CheckRequestSchema = t.Object({
  api_key: ApiKeySchema,
  api_secret: ApiSecretSchema,
  code: t.String({
    minLength: 4,
    maxLength: 6,
    example: '1234',
    description: 'The verification code entered by your user.',
  }),
  ip_address: t.Optional(
    t.String({
      example: '123.0.0.255',
      description: '(This field is no longer used)',
      deprecated: true,
    }),
  ),
  request_id: t.String({
    maxLength: 32,
    example: 'abcdef0123456789abcdef0123456789',
    description:
      'The Verify request to check. This is the `request_id` you received in the response to the Verify request.',
  }),
})

export const EstimatedPriceMessagesSentSchema = t.String({
  example: '0.03330000',
  description:
    'This field may not be present, depending on your pricing model. The\nvalue indicates the cost (in EUR) of the calls made and messages sent\nfor the verification process. This value may be updated during and\nshortly after the request completes because user input events can\noverlap with message/call events. When this field is present, the total\ncost of the verification is the sum of this field and the `price` field.\n',
})

export const CheckResponseSchema = t.Object(
  {
    currency: t.Optional(t.String({ example: 'EUR', description: 'The currency code.' })),
    estimated_price_messages_sent: t.Optional(EstimatedPriceMessagesSentSchema),
    event_id: t.Optional(
      t.String({
        example: '0A00000012345678',
        description: 'The ID of the verification event, such as an SMS or TTS call.',
      }),
    ),
    price: t.Optional(
      t.String({ example: '0.10000000', description: 'The cost incurred for this request.' }),
    ),
    request_id: t.Optional(
      t.String({
        example: 'abcdef0123456789abcdef0123456789',
        description:
          'The `request_id` that you received in the response to the Verify request and used in the Verify check request.',
      }),
    ),
    status: t.Optional(
      t.String({
        example: '0',
        description:
          'A value of `0` indicates that your user entered the correct code. If it is non-zero, check the `error_text`.',
      }),
    ),
  },
  { description: 'Success' },
)

export const ControlErrorResponseSchema = t.Object(
  {
    error_text: t.Optional(
      t.String({
        example: "The requestId 'abcdef0123456789abcdef' does not exist or its no longer active.",
        description: 'If the `status` is non-zero, this explains the error encountered.',
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['0', '1', '2', '3', '4', '5', '6', '8', '9', '19'], {
        example: '6',
        description:
          'Code | Text | Description\n-- | -- | --\n0 | Success | The request was successfully accepted by Vonage.\n1 | Throttled | You are trying to send more than the maximum of 30 requests per second.\n2 | Your request is incomplete and missing the mandatory parameter `$parameter` | The stated parameter is missing.\n3 | Invalid value for parameter `$parameter` | Invalid value for parameter. If you see Facility not allowed in the error text, check that you are using the correct Base URL in your request.\n4 | Invalid credentials were provided | The supplied API key or secret in the request is either invalid or disabled.\n5 | Internal Error | An error occurred processing this request in the Cloud Communications Platform.\n6 | The Vonage platform was unable to process this message for the following reason: `$reason` | The request could not be routed.\n8 | The api_key you supplied is for an account that has been barred from submitting messages. |\n9 | Partner quota exceeded | Your account does not have sufficient credit to process this request.\n19 | For `cancel`: Either you have not waited at least 30 secs after sending a Verify request before cancelling or Verify has made too many attempts to deliver the verification code for this request and you must now wait for the process to complete. For `trigger_next_event`: All attempts to deliver the verification code for this request have completed and there are no remaining events to advance to.\n',
        default: undefined,
      }),
    ),
  },
  { description: 'Error' },
)

export const ControlRequestSchema = t.Object({
  api_key: ApiKeySchema,
  api_secret: ApiSecretSchema,
  cmd: t.UnionEnum(['cancel', 'trigger_next_event'], {
    example: 'cancel',
    description:
      'The possible commands are `cancel` to request cancellation of the verification process, or `trigger_next_event` to advance  to the next verification event (if any). Cancellation is only possible 30 seconds after the start of the verification request and before the second event (either TTS or SMS) has taken place.',
    default: undefined,
  }),
  request_id: t.String({
    example: 'abcdef0123456789abcdef0123456789',
    description: 'The `request_id` you received in the response to the Verify request.',
  }),
})

export const ControlResponseSchema = t.Object(
  {
    command: t.Optional(
      t.UnionEnum(['cancel', 'trigger_next_event'], {
        example: 'cancel',
        description: 'The `cmd` you sent in the request.',
        default: undefined,
      }),
    ),
    status: t.Optional(
      t.String({
        example: '0',
        description: '`cmd` | Code | Description\n-- | -- | --\nAny | 0 | Success\n',
      }),
    ),
  },
  { description: 'Success' },
)

export const NetworkUnblockSchema = t.Object({
  network: t.Optional(t.String({ example: 32526, description: 'The Network code' })),
  unblock_duration: t.Optional(
    t.Integer({
      minimum: 0,
      maximum: 86400,
      example: '3600',
      description: 'An optional duration the unblock will be applied for in seconds',
      default: 3600,
    }),
  ),
})

export const NetworkUnblockResponseForbiddenSchema = t.Object(
  {
    detail: t.Optional(
      t.String({
        example: 'Your account does not have permission to perform this action.',
        description: 'Verbose description of the server error.',
      }),
    ),
    instance: t.Optional(
      t.String({ example: 'bf0ca0bf927b3b52e3cb03217e1a1ddf', description: 'The Instance ID' }),
    ),
    title: t.Optional(
      t.String({ example: 'Forbidden', description: 'Full string text of the HTTP error code.' }),
    ),
    type: t.Optional(
      t.String({
        example: 'https://developer.vonage.com/api-errors#forbidden',
        description: 'A URL link to the API documentation for this type of error.',
      }),
    ),
  },
  { description: 'Forbidden' },
)

export const NetworkUnblockResponseInvalidDurationSchema = t.Object(
  {
    detail: t.Optional(
      t.String({
        example: 'Unblock duration is invalid.',
        description: 'Verbose description of the server error.',
      }),
    ),
    instance: t.Optional(
      t.String({ example: 'bf0ca0bf927b3b52e3cb03217e1a1ddf', description: 'The Instance ID' }),
    ),
    invalid_parameters: t.Optional(
      t.Array(
        t.Object({
          name: t.Optional(
            t.String({ example: 'network', description: 'The name of the parameter.' }),
          ),
          reason: t.Optional(
            t.String({
              example: 'Network not found',
              description: 'The reason for the parameter error.',
            }),
          ),
        }),
        { description: 'Detailed payload of errors.' },
      ),
    ),
    title: t.Optional(
      t.String({
        example: 'Invalid unblock_duration parameter',
        description: 'Full string text of the HTTP error code.',
      }),
    ),
    type: t.Optional(
      t.String({
        example: 'https://developer.vonage.com/api-errors#invalid-paramater',
        description: 'A URL link to the API documentation for this type of error.',
      }),
    ),
  },
  { description: 'Invalid Duration' },
)

export const NetworkUnblockResponseNotFoundSchema = t.Object(
  {
    detail: t.Optional(
      t.String({
        example: 'The network you provided does not have an active block.',
        description: 'Verbose description of the server error.',
      }),
    ),
    instance: t.Optional(
      t.String({ example: 'bf0ca0bf927b3b52e3cb03217e1a1ddf', description: 'InstanceID' }),
    ),
    title: t.Optional(
      t.String({ example: 'Not Found', description: 'Full string text of the HTTP error code.' }),
    ),
    type: t.Optional(
      t.String({
        example: 'https://developer.vonage.com/api-errors#bad-request',
        description: 'A URL link to the API documentation for this type of error.',
      }),
    ),
  },
  { description: 'Not Found' },
)

export const NetworkUnblockResponseOkSchema = t.Object(
  {
    network: t.Optional(t.String({ example: '23410', description: 'The unique network ID' })),
    unblocked_until: t.Optional(
      t.String({
        example: '2024-04-22T08:34:58Z',
        description: 'Gives the DateTime when the unblock will expire.',
      }),
    ),
  },
  { description: 'Success' },
)

export const NetworkUnblockResponseUnprocessableNetworkSchema = t.Object(
  {
    detail: t.Optional(
      t.String({
        example: 'Network is not in the request.',
        description: 'Verbose description of the server error.',
      }),
    ),
    instance: t.Optional(
      t.String({ example: 'bf0ca0bf927b3b52e3cb03217e1a1ddf', description: 'The Instance ID' }),
    ),
    invalid_parameters: t.Optional(
      t.Array(
        t.Object({
          name: t.Optional(
            t.String({ example: 'network', description: 'The name of the parameter.' }),
          ),
          reason: t.Optional(
            t.String({
              example: 'Network not found',
              description: 'The reason for the parameter error.',
            }),
          ),
        }),
        { description: 'Detailed payload of errors.' },
      ),
    ),
    title: t.Optional(
      t.String({
        example: 'Network not found.',
        description: 'Full string text of the HTTP error code.',
      }),
    ),
    type: t.Optional(
      t.String({
        example: 'https://developer.vonage.com/api-errors#invalid-paramater',
        description: 'A URL link to the API documentation for this type of error.',
      }),
    ),
  },
  { description: 'Invalid Network' },
)

export const Psd2RequestSchema = t.Object({
  amount: t.Number({
    format: 'float',
    example: '48.00',
    description: 'The decimal amount of the payment to be confirmed, in Euros',
  }),
  api_key: ApiKeySchema,
  api_secret: ApiSecretSchema,
  code_length: t.Optional(
    t.UnionEnum([4, 6], {
      example: 6,
      description: 'The length of the verification code.',
      default: 4,
    }),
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
    t.UnionEnum([1, 2, 3, 4, 5, 6, 7], {
      example: 4,
      description:
        'Selects the predefined sequence of SMS and TTS (Text To Speech) actions to use in order to convey the PIN to your user. For example, an id of 1 identifies the workflow SMS - TTS - TTS. For a list of all workflows and their associated ids, please visit the [developer portal](https://developer.nexmo.com/verify/guides/workflows-and-events).',
      default: 1,
    }),
  ),
})

export const RequestErrorResponseSchema = t.Object(
  {
    error_text: t.Optional(
      t.String({
        example: 'Your request is incomplete and missing the mandatory parameter `number`',
        description: 'If `status` is non-zero, this explains the error encountered.',
      }),
    ),
    network: t.Optional(
      t.String({
        example: '244523',
        description: 'The Network ID of the blocking network, if relevant to the error.',
      }),
    ),
    request_id: t.Optional(
      t.String({
        maxLength: 32,
        example: '',
        description:
          'The unique ID of the Verify request. This may be blank in an error situation.',
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '15', '20', '29'], {
        example: '2',
        description:
          'Code | Text | Description\n-- | -- | --\n0 | Success | The request was successfully accepted by Vonage.\n1 | Throttled | You are trying to send more than the maximum of 30 requests per second.\n2 | Your request is incomplete and missing the mandatory parameter `$parameter` | The stated parameter is missing.\n3 | Invalid value for parameter `$parameter` | Invalid value for parameter. If you see Facility not allowed in the error text, check that you are using the correct Base URL in your request.\n4 | Invalid credentials were provided | The supplied API key or secret in the request is either invalid or disabled.\n5 | Internal Error | An error occurred processing this request in the Cloud Communications Platform.\n6 | The Vonage platform was unable to process this message for the following reason: `$reason` | The request could not be routed.\n7 | The number you are trying to verify is blacklisted for verification. | Returns a `network` property but no `request_id` will be present in the response.\n8 | The api_key you supplied is for an account that has been barred from submitting messages. |\n9 | Partner quota exceeded | Your account does not have sufficient credit to process this request.\n10 | Concurrent verifications to the same number are not allowed. | This will return a `request_id`.\n15 | The destination number is not in a supported network | The request has been rejected. Find out more about this error in the [Knowledge Base](https://help.nexmo.com/hc/en-us/articles/360018406532-Verify-On-demand-Service-to-High-Risk-Countries)\n20 | This account does not support the parameter: pin_code. | Only certain accounts have the ability to set the `pin_code`. Please contact your account manager for more information.\n29 | Non-Permitted Destination | Your Vonage account is still in demo mode. While in demo mode you must add target numbers to the approved list for your account. Add funds to your account to remove this limitation.\n',
        default: undefined,
      }),
    ),
  },
  { description: 'Error' },
)

export const RequestResponseSchema = t.Object(
  {
    request_id: t.Optional(
      t.String({
        maxLength: 32,
        example: 'abcdef0123456789abcdef0123456789',
        description:
          'The unique ID of the Verify request. You need this `request_id` for the Verify check.',
      }),
    ),
    status: t.Optional(
      t.String({
        example: '0',
        description: 'Indicates the outcome of the request; zero is success',
      }),
    ),
  },
  { description: 'Success' },
)

export const SearchErrorResponseSchema = t.Object(
  {
    error_text: t.Optional(
      t.String({
        example: 'No response found',
        description: 'If `status` is not `SUCCESS`, this message explains the issue encountered.',
      }),
    ),
    request_id: t.Optional(
      t.String({
        example: 'abcdef0123456789abcdef0123456789',
        description:
          'The `request_id` that you received in the response to the Verify request and used in the Verify search request. May be empty in an error situation.',
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['IN PROGRESS', 'FAILED', 'EXPIRED', 'CANCELLED', '101'], {
        example: 'IN PROGRESS',
        description:
          'Code | Description\n-- | --\nIN PROGRESS | The search is still in progress.\nSUCCESS | Your user entered a correct verification code.\nFAILED | Your user entered an incorrect code more than three times.\nEXPIRED | Your user did not enter a code before the `pin_expiry` time elapsed.\nCANCELLED | The verification process was cancelled by a Verify control request.\n101 | You supplied an invalid `request_id`, or the data is not available. Note that for recently-completed requests, there can be a delay of up to 1 minute before the results are available in search.\n',
        default: undefined,
      }),
    ),
  },
  { description: 'Error' },
)

export const SearchResponseSchema = t.Object(
  {
    account_id: t.Optional(
      t.String({ example: 'abcdef01', description: 'The Vonage account ID the request was for.' }),
    ),
    checks: t.Optional(
      t.Array(
        t.Object({
          code: t.Optional(
            t.String({
              example: '987654',
              description: 'The code supplied with this check request',
            }),
          ),
          date_received: t.Optional(
            t.String({
              example: '2020-01-01 12:00:00',
              description:
                'The date and time this check was received (in the format YYYY-MM-DD HH:MM:SS)',
            }),
          ),
          ip_address: t.Optional(
            t.String({
              example: '123.0.0.255',
              description: 'The IP address, if available (this field is no longer used).',
              deprecated: true,
            }),
          ),
          status: t.Optional(t.UnionEnum(['VALID', 'INVALID'], { default: undefined })),
        }),
        { description: 'The list of checks made for this verification and their outcomes.' },
      ),
    ),
    currency: t.Optional(t.String({ example: 'EUR', description: 'The currency code.' })),
    date_finalized: t.Optional(
      t.String({
        example: '2020-01-01 12:00:00',
        description:
          'The date and time the verification request was completed. This response parameter is in the following format YYYY-MM-DD HH:MM:SS.',
      }),
    ),
    date_submitted: t.Optional(
      t.String({
        example: '2020-01-01 12:00:00',
        description:
          'The date and time the verification request was submitted, in the following format YYYY-MM-DD HH:MM:SS.',
      }),
    ),
    estimated_price_messages_sent: t.Optional(EstimatedPriceMessagesSentSchema),
    events: t.Optional(
      t.Array(
        t.Object({
          id: t.Optional(t.String()),
          type: t.Optional(t.UnionEnum(['tts', 'sms'], { default: undefined })),
        }),
        {
          description:
            'The events that have taken place to verify this number, and their unique identifiers.',
        },
      ),
    ),
    first_event_date: t.Optional(
      t.String({
        example: '2020-01-01 12:00:00',
        description:
          'The time the first verification attempt was made, in the following format YYYY-MM-DD HH:MM:SS.',
      }),
    ),
    last_event_date: t.Optional(
      t.String({
        example: '2020-01-01 12:00:00',
        description:
          'The time the last verification attempt was made, in the following format YYYY-MM-DD HH:MM:SS.',
      }),
    ),
    number: t.Optional(
      t.String({
        example: '447700900000',
        description: 'The phone number this verification request was used for.',
      }),
    ),
    price: t.Optional(
      t.String({
        example: '0.10000000',
        description: 'The cost incurred for this verification request.',
      }),
    ),
    request_id: t.Optional(
      t.String({
        example: 'abcdef0123456789abcdef0123456789',
        description:
          'The `request_id` that you received in the response to the Verify request and used in the Verify search request.',
      }),
    ),
    sender_id: t.Optional(
      t.String({
        example: 'mySenderId',
        description: 'The `sender_id` you provided in the Verify request.',
        default: 'verify',
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['IN PROGRESS', 'SUCCESS', 'FAILED', 'EXPIRED', 'CANCELLED'], {
        example: 'IN PROGRESS',
        description:
          'Code | Description\n-- | --\nIN PROGRESS | The search is still in progress.\nSUCCESS | Your user entered a correct verification code.\nFAILED | Your user entered an incorrect code more than three times.\nEXPIRED | Your user did not enter a code before the `pin_expiry` time elapsed.\nCANCELLED | The verification process was cancelled by a Verify control request.\n',
        default: undefined,
      }),
    ),
  },
  { description: 'Success' },
)

export const VerifyRequestSchema = t.Object({
  api_key: ApiKeySchema,
  api_secret: ApiSecretSchema,
  brand: t.String({
    maxLength: 18,
    example: 'Acme Inc',
    description:
      'An 18-character alphanumeric string you can use to personalize the verification request SMS body, to help users identify your company or application name. For example: "Your `Acme Inc` PIN is ..."',
  }),
  code_length: t.Optional(
    t.UnionEnum([4, 6], {
      example: 6,
      description: 'The length of the verification code.',
      default: 4,
    }),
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
    t.UnionEnum([1, 2, 3, 4, 5, 6, 7], {
      example: 4,
      description:
        'Selects the predefined sequence of SMS and TTS (Text To Speech) actions to use in order to convey the PIN to your user. For example, an id of 1 identifies the workflow SMS - TTS - TTS. For a list of all workflows and their associated ids, please visit the [developer portal](https://developer.nexmo.com/verify/guides/workflows-and-events).',
      default: 1,
    }),
  ),
})
