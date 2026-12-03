import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const ErrorThrottledSchema = Type.Object(
  {
    detail: Type.String({
      description: 'Additional information about the error',
      examples: ['Please wait, then retry your request'],
    }),
    instance: Type.String({
      description: 'Internal Trace ID',
      examples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'],
    }),
    title: Type.String({ description: 'Generic error message', examples: ['Rate Limit Hit'] }),
    type: Type.String({
      description: 'Link to error / remediation options',
      examples: ['https://developer.vonage.com/api-errors/verify#rate-limit'],
    }),
  },
  { ref: 'ErrorThrottled' },
)

export type ErrorThrottled = Static<typeof ErrorThrottledSchema>

export const ApiKeySchema = Type.String({
  ref: 'api_key',
  description: 'You can find your API key in your [account dashboard](https://dashboard.nexmo.com)',
  examples: ['abcd1234'],
})

export type ApiKey = Static<typeof ApiKeySchema>

export const ApiSecretSchema = Type.String({
  ref: 'api_secret',
  description:
    'You can find your API secret in your [account dashboard](https://dashboard.nexmo.com)',
  examples: ['Sup3rS3cr3t!!'],
})

export type ApiSecret = Static<typeof ApiSecretSchema>

export const CheckErrorResponseSchema = Type.Object(
  {
    error_text: Type.Optional(
      Type.String({
        description: 'If the `status` is non-zero, this explains the error encountered.',
        examples: ['The code inserted does not match the expected value'],
      }),
    ),
    request_id: Type.Optional(
      Type.String({
        description:
          'The `request_id` that you received in the response to the Verify request and used in the Verify check request.',
        examples: ['abcdef0123456789abcdef0123456789'],
      }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('0'),
          Type.Literal('1'),
          Type.Literal('2'),
          Type.Literal('3'),
          Type.Literal('4'),
          Type.Literal('5'),
          Type.Literal('6'),
          Type.Literal('16'),
          Type.Literal('17'),
        ],
        {
          description:
            'Code | Text | Description\n-- | -- | --\n0 | Success | The request was successfully accepted by Vonage.\n1 | Throttled | You are trying to send more than the maximum of 30 requests per second.\n2 | Your request is incomplete and missing the mandatory parameter `$parameter` | The stated parameter is missing.\n3 | Invalid value for parameter `$parameter` | Invalid value for parameter. If you see Facility not allowed in the error text, check that you are using the correct Base URL in your request.\n4 | Invalid credentials were provided | The supplied API key or secret in the request is either invalid or disabled.\n5 | Internal Error | An error occurred processing this request in the Cloud Communications Platform.\n6 | The Vonage platform was unable to process this message for the following reason: `$reason` | The request could not be routed.\n16 | The code inserted does not match the expected value |\n17 | The wrong code was provided too many times | You can run Verify check on a specific `request_id` up to three times unless a new verification code is generated. If you check a request more than three times, it is set to FAILED and you cannot check it again.\n',
          examples: ['16'],
        },
      ),
    ),
  },
  { ref: 'checkErrorResponse', description: 'Error' },
)

export type CheckErrorResponse = Static<typeof CheckErrorResponseSchema>

export const CheckRequestSchema = Type.Object(
  {
    api_key: ApiKeySchema,
    api_secret: ApiSecretSchema,
    code: Type.String({
      minLength: 4,
      maxLength: 6,
      description: 'The verification code entered by your user.',
      examples: ['1234'],
    }),
    ip_address: Type.Optional(
      Type.String({
        description: '(This field is no longer used)',
        examples: ['123.0.0.255'],
        deprecated: true,
      }),
    ),
    request_id: Type.String({
      maxLength: 32,
      description:
        'The Verify request to check. This is the `request_id` you received in the response to the Verify request.',
      examples: ['abcdef0123456789abcdef0123456789'],
    }),
  },
  { ref: 'checkRequest' },
)

export type CheckRequest = Static<typeof CheckRequestSchema>

export const EstimatedPriceMessagesSentSchema = Type.String({
  ref: 'estimated_price_messages_sent',
  description:
    'This field may not be present, depending on your pricing model. The\nvalue indicates the cost (in EUR) of the calls made and messages sent\nfor the verification process. This value may be updated during and\nshortly after the request completes because user input events can\noverlap with message/call events. When this field is present, the total\ncost of the verification is the sum of this field and the `price` field.\n',
  examples: ['0.03330000'],
})

export type EstimatedPriceMessagesSent = Static<typeof EstimatedPriceMessagesSentSchema>

export const CheckResponseSchema = Type.Object(
  {
    currency: Type.Optional(Type.String({ description: 'The currency code.', examples: ['EUR'] })),
    estimated_price_messages_sent: Type.Optional(EstimatedPriceMessagesSentSchema),
    event_id: Type.Optional(
      Type.String({
        description: 'The ID of the verification event, such as an SMS or TTS call.',
        examples: ['0A00000012345678'],
      }),
    ),
    price: Type.Optional(
      Type.String({ description: 'The cost incurred for this request.', examples: ['0.10000000'] }),
    ),
    request_id: Type.Optional(
      Type.String({
        description:
          'The `request_id` that you received in the response to the Verify request and used in the Verify check request.',
        examples: ['abcdef0123456789abcdef0123456789'],
      }),
    ),
    status: Type.Optional(
      Type.String({
        description:
          'A value of `0` indicates that your user entered the correct code. If it is non-zero, check the `error_text`.',
        examples: ['0'],
      }),
    ),
  },
  { ref: 'checkResponse', description: 'Success' },
)

export type CheckResponse = Static<typeof CheckResponseSchema>

export const ControlErrorResponseSchema = Type.Object(
  {
    error_text: Type.Optional(
      Type.String({
        description: 'If the `status` is non-zero, this explains the error encountered.',
        examples: [
          "The requestId 'abcdef0123456789abcdef' does not exist or its no longer active.",
        ],
      }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('0'),
          Type.Literal('1'),
          Type.Literal('2'),
          Type.Literal('3'),
          Type.Literal('4'),
          Type.Literal('5'),
          Type.Literal('6'),
          Type.Literal('8'),
          Type.Literal('9'),
          Type.Literal('19'),
        ],
        {
          description:
            'Code | Text | Description\n-- | -- | --\n0 | Success | The request was successfully accepted by Vonage.\n1 | Throttled | You are trying to send more than the maximum of 30 requests per second.\n2 | Your request is incomplete and missing the mandatory parameter `$parameter` | The stated parameter is missing.\n3 | Invalid value for parameter `$parameter` | Invalid value for parameter. If you see Facility not allowed in the error text, check that you are using the correct Base URL in your request.\n4 | Invalid credentials were provided | The supplied API key or secret in the request is either invalid or disabled.\n5 | Internal Error | An error occurred processing this request in the Cloud Communications Platform.\n6 | The Vonage platform was unable to process this message for the following reason: `$reason` | The request could not be routed.\n8 | The api_key you supplied is for an account that has been barred from submitting messages. |\n9 | Partner quota exceeded | Your account does not have sufficient credit to process this request.\n19 | For `cancel`: Either you have not waited at least 30 secs after sending a Verify request before cancelling or Verify has made too many attempts to deliver the verification code for this request and you must now wait for the process to complete. For `trigger_next_event`: All attempts to deliver the verification code for this request have completed and there are no remaining events to advance to.\n',
          examples: ['6'],
        },
      ),
    ),
  },
  { ref: 'controlErrorResponse', description: 'Error' },
)

export type ControlErrorResponse = Static<typeof ControlErrorResponseSchema>

export const ControlRequestSchema = Type.Object(
  {
    api_key: ApiKeySchema,
    api_secret: ApiSecretSchema,
    cmd: Type.Union([Type.Literal('cancel'), Type.Literal('trigger_next_event')], {
      description:
        'The possible commands are `cancel` to request cancellation of the verification process, or `trigger_next_event` to advance  to the next verification event (if any). Cancellation is only possible 30 seconds after the start of the verification request and before the second event (either TTS or SMS) has taken place.',
      examples: ['cancel'],
    }),
    request_id: Type.String({
      description: 'The `request_id` you received in the response to the Verify request.',
      examples: ['abcdef0123456789abcdef0123456789'],
    }),
  },
  { ref: 'controlRequest' },
)

export type ControlRequest = Static<typeof ControlRequestSchema>

export const ControlResponseSchema = Type.Object(
  {
    command: Type.Optional(
      Type.Union([Type.Literal('cancel'), Type.Literal('trigger_next_event')], {
        description: 'The `cmd` you sent in the request.',
        examples: ['cancel'],
      }),
    ),
    status: Type.Optional(
      Type.String({
        description: '`cmd` | Code | Description\n-- | -- | --\nAny | 0 | Success\n',
        examples: ['0'],
      }),
    ),
  },
  { ref: 'controlResponse', description: 'Success' },
)

export type ControlResponse = Static<typeof ControlResponseSchema>

export const NetworkUnblockSchema = Type.Object(
  {
    network: Type.Optional(Type.String({ description: 'The Network code', examples: [32526] })),
    unblock_duration: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 86400,
        description: 'An optional duration the unblock will be applied for in seconds',
        examples: ['3600'],
        default: 3600,
      }),
    ),
  },
  { ref: 'networkUnblock' },
)

export type NetworkUnblock = Static<typeof NetworkUnblockSchema>

export const NetworkUnblockResponseForbiddenSchema = Type.Object(
  {
    detail: Type.Optional(
      Type.String({
        description: 'Verbose description of the server error.',
        examples: ['Your account does not have permission to perform this action.'],
      }),
    ),
    instance: Type.Optional(
      Type.String({
        description: 'The Instance ID',
        examples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'],
      }),
    ),
    title: Type.Optional(
      Type.String({
        description: 'Full string text of the HTTP error code.',
        examples: ['Forbidden'],
      }),
    ),
    type: Type.Optional(
      Type.String({
        description: 'A URL link to the API documentation for this type of error.',
        examples: ['https://developer.vonage.com/api-errors#forbidden'],
      }),
    ),
  },
  { ref: 'networkUnblockResponseForbidden', description: 'Forbidden' },
)

export type NetworkUnblockResponseForbidden = Static<typeof NetworkUnblockResponseForbiddenSchema>

export const NetworkUnblockResponseInvalidDurationSchema = Type.Object(
  {
    detail: Type.Optional(
      Type.String({
        description: 'Verbose description of the server error.',
        examples: ['Unblock duration is invalid.'],
      }),
    ),
    instance: Type.Optional(
      Type.String({
        description: 'The Instance ID',
        examples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'],
      }),
    ),
    invalid_parameters: Type.Optional(
      Type.Array(
        Type.Object({
          name: Type.Optional(
            Type.String({ description: 'The name of the parameter.', examples: ['network'] }),
          ),
          reason: Type.Optional(
            Type.String({
              description: 'The reason for the parameter error.',
              examples: ['Network not found'],
            }),
          ),
        }),
        { description: 'Detailed payload of errors.' },
      ),
    ),
    title: Type.Optional(
      Type.String({
        description: 'Full string text of the HTTP error code.',
        examples: ['Invalid unblock_duration parameter'],
      }),
    ),
    type: Type.Optional(
      Type.String({
        description: 'A URL link to the API documentation for this type of error.',
        examples: ['https://developer.vonage.com/api-errors#invalid-paramater'],
      }),
    ),
  },
  { ref: 'networkUnblockResponseInvalidDuration', description: 'Invalid Duration' },
)

export type NetworkUnblockResponseInvalidDuration = Static<
  typeof NetworkUnblockResponseInvalidDurationSchema
>

export const NetworkUnblockResponseNotFoundSchema = Type.Object(
  {
    detail: Type.Optional(
      Type.String({
        description: 'Verbose description of the server error.',
        examples: ['The network you provided does not have an active block.'],
      }),
    ),
    instance: Type.Optional(
      Type.String({ description: 'InstanceID', examples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'] }),
    ),
    title: Type.Optional(
      Type.String({
        description: 'Full string text of the HTTP error code.',
        examples: ['Not Found'],
      }),
    ),
    type: Type.Optional(
      Type.String({
        description: 'A URL link to the API documentation for this type of error.',
        examples: ['https://developer.vonage.com/api-errors#bad-request'],
      }),
    ),
  },
  { ref: 'networkUnblockResponseNotFound', description: 'Not Found' },
)

export type NetworkUnblockResponseNotFound = Static<typeof NetworkUnblockResponseNotFoundSchema>

export const NetworkUnblockResponseOkSchema = Type.Object(
  {
    network: Type.Optional(
      Type.String({ description: 'The unique network ID', examples: ['23410'] }),
    ),
    unblocked_until: Type.Optional(
      Type.String({
        description: 'Gives the DateTime when the unblock will expire.',
        examples: ['2024-04-22T08:34:58Z'],
      }),
    ),
  },
  { ref: 'networkUnblockResponseOk', description: 'Success' },
)

export type NetworkUnblockResponseOk = Static<typeof NetworkUnblockResponseOkSchema>

export const NetworkUnblockResponseUnprocessableNetworkSchema = Type.Object(
  {
    detail: Type.Optional(
      Type.String({
        description: 'Verbose description of the server error.',
        examples: ['Network is not in the request.'],
      }),
    ),
    instance: Type.Optional(
      Type.String({
        description: 'The Instance ID',
        examples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'],
      }),
    ),
    invalid_parameters: Type.Optional(
      Type.Array(
        Type.Object({
          name: Type.Optional(
            Type.String({ description: 'The name of the parameter.', examples: ['network'] }),
          ),
          reason: Type.Optional(
            Type.String({
              description: 'The reason for the parameter error.',
              examples: ['Network not found'],
            }),
          ),
        }),
        { description: 'Detailed payload of errors.' },
      ),
    ),
    title: Type.Optional(
      Type.String({
        description: 'Full string text of the HTTP error code.',
        examples: ['Network not found.'],
      }),
    ),
    type: Type.Optional(
      Type.String({
        description: 'A URL link to the API documentation for this type of error.',
        examples: ['https://developer.vonage.com/api-errors#invalid-paramater'],
      }),
    ),
  },
  { ref: 'networkUnblockResponseUnprocessableNetwork', description: 'Invalid Network' },
)

export type NetworkUnblockResponseUnprocessableNetwork = Static<
  typeof NetworkUnblockResponseUnprocessableNetworkSchema
>

export const Psd2RequestSchema = Type.Object(
  {
    amount: Type.Number({
      description: 'The decimal amount of the payment to be confirmed, in Euros',
      examples: ['48.00'],
    }),
    api_key: ApiKeySchema,
    api_secret: ApiSecretSchema,
    code_length: Type.Optional(
      Type.Union([Type.Literal(4), Type.Literal(6)], {
        description: 'The length of the verification code.',
        examples: [6],
        default: 4,
      }),
    ),
    country: Type.Optional(
      Type.String({
        description:
          'If you do not provide `number` in international format or you are not sure if `number` is correctly formatted, specify the two-character country code in `country`. Verify will then format the number for you.',
        examples: ['GB'],
      }),
    ),
    lg: Type.Optional(
      Type.Union(
        [
          Type.Literal('en-gb'),
          Type.Literal('bg-bg'),
          Type.Literal('cs-cz'),
          Type.Literal('da-dk'),
          Type.Literal('de-de'),
          Type.Literal('ee-et'),
          Type.Literal('el-gr'),
          Type.Literal('es-es'),
          Type.Literal('fi-fi'),
          Type.Literal('fr-fr'),
          Type.Literal('ga-ie'),
          Type.Literal('hu-hu'),
          Type.Literal('it-it'),
          Type.Literal('lv-lv'),
          Type.Literal('lt-lt'),
          Type.Literal('mt-mt'),
          Type.Literal('nl-nl'),
          Type.Literal('pl-pl'),
          Type.Literal('sk-sk'),
          Type.Literal('sl-si'),
          Type.Literal('sv-se'),
        ],
        {
          description:
            'By default, the SMS or text-to-speech (TTS) message is generated in the locale that matches the `number`. For example, the text message or TTS message for a `33*` number is sent in French. Use this parameter to explicitly control the language used.\n*Note: Voice calls in English for `bg-bg`, `ee-et`, `ga-ie`, `lv-lv`, `lt-lt`, `mt-mt`, `sk-sk`, `sk-si`',
          examples: ['es-es'],
          default: 'en-gb',
        },
      ),
    ),
    next_event_wait: Type.Optional(
      Type.Integer({
        minimum: 60,
        maximum: 900,
        description:
          'Specifies the wait time in seconds between attempts to deliver the verification code.',
        examples: [120],
        default: 300,
      }),
    ),
    number: Type.String({
      description:
        'The mobile or landline phone number to verify. Unless you are setting `country` explicitly, this number must be in [E.164](https://en.wikipedia.org/wiki/E.164) format.',
      examples: ['447700900000'],
    }),
    payee: Type.String({
      maxLength: 18,
      description:
        'An alphanumeric string to indicate to the user the name of the recipient that they are confirming a payment to.',
      examples: ['Acme Inc'],
    }),
    pin_expiry: Type.Optional(
      Type.Integer({
        minimum: 60,
        maximum: 3600,
        description:
          'How long the generated verification code is valid for, in seconds. When you specify both `pin_expiry` and `next_event_wait` then `pin_expiry` must be an integer multiple of `next_event_wait` otherwise `pin_expiry` is defaulted to equal next_event_wait. See [changing the event timings](https://developer.nexmo.com/verify/guides/changing-default-timings).',
        examples: [240],
        default: 300,
      }),
    ),
    workflow_id: Type.Optional(
      Type.Union(
        [
          Type.Literal(1),
          Type.Literal(2),
          Type.Literal(3),
          Type.Literal(4),
          Type.Literal(5),
          Type.Literal(6),
          Type.Literal(7),
        ],
        {
          description:
            'Selects the predefined sequence of SMS and TTS (Text To Speech) actions to use in order to convey the PIN to your user. For example, an id of 1 identifies the workflow SMS - TTS - TTS. For a list of all workflows and their associated ids, please visit the [developer portal](https://developer.nexmo.com/verify/guides/workflows-and-events).',
          examples: [4],
          default: 1,
        },
      ),
    ),
  },
  { ref: 'psd2Request' },
)

export type Psd2Request = Static<typeof Psd2RequestSchema>

export const RequestErrorResponseSchema = Type.Object(
  {
    error_text: Type.Optional(
      Type.String({
        description: 'If `status` is non-zero, this explains the error encountered.',
        examples: ['Your request is incomplete and missing the mandatory parameter `number`'],
      }),
    ),
    network: Type.Optional(
      Type.String({
        description: 'The Network ID of the blocking network, if relevant to the error.',
        examples: ['244523'],
      }),
    ),
    request_id: Type.Optional(
      Type.String({
        maxLength: 32,
        description:
          'The unique ID of the Verify request. This may be blank in an error situation.',
        examples: [''],
      }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('0'),
          Type.Literal('1'),
          Type.Literal('2'),
          Type.Literal('3'),
          Type.Literal('4'),
          Type.Literal('5'),
          Type.Literal('6'),
          Type.Literal('7'),
          Type.Literal('8'),
          Type.Literal('9'),
          Type.Literal('10'),
          Type.Literal('15'),
          Type.Literal('20'),
          Type.Literal('29'),
        ],
        {
          description:
            'Code | Text | Description\n-- | -- | --\n0 | Success | The request was successfully accepted by Vonage.\n1 | Throttled | You are trying to send more than the maximum of 30 requests per second.\n2 | Your request is incomplete and missing the mandatory parameter `$parameter` | The stated parameter is missing.\n3 | Invalid value for parameter `$parameter` | Invalid value for parameter. If you see Facility not allowed in the error text, check that you are using the correct Base URL in your request.\n4 | Invalid credentials were provided | The supplied API key or secret in the request is either invalid or disabled.\n5 | Internal Error | An error occurred processing this request in the Cloud Communications Platform.\n6 | The Vonage platform was unable to process this message for the following reason: `$reason` | The request could not be routed.\n7 | The number you are trying to verify is blacklisted for verification. | Returns a `network` property but no `request_id` will be present in the response.\n8 | The api_key you supplied is for an account that has been barred from submitting messages. |\n9 | Partner quota exceeded | Your account does not have sufficient credit to process this request.\n10 | Concurrent verifications to the same number are not allowed. | This will return a `request_id`.\n15 | The destination number is not in a supported network | The request has been rejected. Find out more about this error in the [Knowledge Base](https://help.nexmo.com/hc/en-us/articles/360018406532-Verify-On-demand-Service-to-High-Risk-Countries)\n20 | This account does not support the parameter: pin_code. | Only certain accounts have the ability to set the `pin_code`. Please contact your account manager for more information.\n29 | Non-Permitted Destination | Your Vonage account is still in demo mode. While in demo mode you must add target numbers to the approved list for your account. Add funds to your account to remove this limitation.\n',
          examples: ['2'],
        },
      ),
    ),
  },
  { ref: 'requestErrorResponse', description: 'Error' },
)

export type RequestErrorResponse = Static<typeof RequestErrorResponseSchema>

export const RequestResponseSchema = Type.Object(
  {
    request_id: Type.Optional(
      Type.String({
        maxLength: 32,
        description:
          'The unique ID of the Verify request. You need this `request_id` for the Verify check.',
        examples: ['abcdef0123456789abcdef0123456789'],
      }),
    ),
    status: Type.Optional(
      Type.String({
        description: 'Indicates the outcome of the request; zero is success',
        examples: ['0'],
      }),
    ),
  },
  { ref: 'requestResponse', description: 'Success' },
)

export type RequestResponse = Static<typeof RequestResponseSchema>

export const SearchErrorResponseSchema = Type.Object(
  {
    error_text: Type.Optional(
      Type.String({
        description: 'If `status` is not `SUCCESS`, this message explains the issue encountered.',
        examples: ['No response found'],
      }),
    ),
    request_id: Type.Optional(
      Type.String({
        description:
          'The `request_id` that you received in the response to the Verify request and used in the Verify search request. May be empty in an error situation.',
        examples: ['abcdef0123456789abcdef0123456789'],
      }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('IN PROGRESS'),
          Type.Literal('FAILED'),
          Type.Literal('EXPIRED'),
          Type.Literal('CANCELLED'),
          Type.Literal('101'),
        ],
        {
          description:
            'Code | Description\n-- | --\nIN PROGRESS | The search is still in progress.\nSUCCESS | Your user entered a correct verification code.\nFAILED | Your user entered an incorrect code more than three times.\nEXPIRED | Your user did not enter a code before the `pin_expiry` time elapsed.\nCANCELLED | The verification process was cancelled by a Verify control request.\n101 | You supplied an invalid `request_id`, or the data is not available. Note that for recently-completed requests, there can be a delay of up to 1 minute before the results are available in search.\n',
          examples: ['IN PROGRESS'],
        },
      ),
    ),
  },
  { ref: 'searchErrorResponse', description: 'Error' },
)

export type SearchErrorResponse = Static<typeof SearchErrorResponseSchema>

export const SearchResponseSchema = Type.Object(
  {
    account_id: Type.Optional(
      Type.String({
        description: 'The Vonage account ID the request was for.',
        examples: ['abcdef01'],
      }),
    ),
    checks: Type.Optional(
      Type.Array(
        Type.Object({
          code: Type.Optional(
            Type.String({
              description: 'The code supplied with this check request',
              examples: ['987654'],
            }),
          ),
          date_received: Type.Optional(
            Type.String({
              description:
                'The date and time this check was received (in the format YYYY-MM-DD HH:MM:SS)',
              examples: ['2020-01-01 12:00:00'],
            }),
          ),
          ip_address: Type.Optional(
            Type.String({
              description: 'The IP address, if available (this field is no longer used).',
              examples: ['123.0.0.255'],
              deprecated: true,
            }),
          ),
          status: Type.Optional(Type.Union([Type.Literal('VALID'), Type.Literal('INVALID')])),
        }),
        { description: 'The list of checks made for this verification and their outcomes.' },
      ),
    ),
    currency: Type.Optional(Type.String({ description: 'The currency code.', examples: ['EUR'] })),
    date_finalized: Type.Optional(
      Type.String({
        description:
          'The date and time the verification request was completed. This response parameter is in the following format YYYY-MM-DD HH:MM:SS.',
        examples: ['2020-01-01 12:00:00'],
      }),
    ),
    date_submitted: Type.Optional(
      Type.String({
        description:
          'The date and time the verification request was submitted, in the following format YYYY-MM-DD HH:MM:SS.',
        examples: ['2020-01-01 12:00:00'],
      }),
    ),
    estimated_price_messages_sent: Type.Optional(EstimatedPriceMessagesSentSchema),
    events: Type.Optional(
      Type.Array(
        Type.Object({
          id: Type.Optional(Type.String()),
          type: Type.Optional(Type.Union([Type.Literal('tts'), Type.Literal('sms')])),
        }),
        {
          description:
            'The events that have taken place to verify this number, and their unique identifiers.',
        },
      ),
    ),
    first_event_date: Type.Optional(
      Type.String({
        description:
          'The time the first verification attempt was made, in the following format YYYY-MM-DD HH:MM:SS.',
        examples: ['2020-01-01 12:00:00'],
      }),
    ),
    last_event_date: Type.Optional(
      Type.String({
        description:
          'The time the last verification attempt was made, in the following format YYYY-MM-DD HH:MM:SS.',
        examples: ['2020-01-01 12:00:00'],
      }),
    ),
    number: Type.Optional(
      Type.String({
        description: 'The phone number this verification request was used for.',
        examples: ['447700900000'],
      }),
    ),
    price: Type.Optional(
      Type.String({
        description: 'The cost incurred for this verification request.',
        examples: ['0.10000000'],
      }),
    ),
    request_id: Type.Optional(
      Type.String({
        description:
          'The `request_id` that you received in the response to the Verify request and used in the Verify search request.',
        examples: ['abcdef0123456789abcdef0123456789'],
      }),
    ),
    sender_id: Type.Optional(
      Type.String({
        description: 'The `sender_id` you provided in the Verify request.',
        examples: ['mySenderId'],
        default: 'verify',
      }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('IN PROGRESS'),
          Type.Literal('SUCCESS'),
          Type.Literal('FAILED'),
          Type.Literal('EXPIRED'),
          Type.Literal('CANCELLED'),
        ],
        {
          description:
            'Code | Description\n-- | --\nIN PROGRESS | The search is still in progress.\nSUCCESS | Your user entered a correct verification code.\nFAILED | Your user entered an incorrect code more than three times.\nEXPIRED | Your user did not enter a code before the `pin_expiry` time elapsed.\nCANCELLED | The verification process was cancelled by a Verify control request.\n',
          examples: ['IN PROGRESS'],
        },
      ),
    ),
  },
  { ref: 'searchResponse', description: 'Success' },
)

export type SearchResponse = Static<typeof SearchResponseSchema>

export const VerifyRequestSchema = Type.Object(
  {
    api_key: ApiKeySchema,
    api_secret: ApiSecretSchema,
    brand: Type.String({
      maxLength: 18,
      description:
        'An 18-character alphanumeric string you can use to personalize the verification request SMS body, to help users identify your company or application name. For example: "Your `Acme Inc` PIN is ..."',
      examples: ['Acme Inc'],
    }),
    code_length: Type.Optional(
      Type.Union([Type.Literal(4), Type.Literal(6)], {
        description: 'The length of the verification code.',
        examples: [6],
        default: 4,
      }),
    ),
    country: Type.Optional(
      Type.String({
        description:
          'If you do not provide `number` in international format or you are not sure if `number` is correctly formatted, specify the two-character country code in `country`. Verify will then format the number for you.',
        examples: ['GB'],
      }),
    ),
    lg: Type.Optional(
      Type.Union(
        [
          Type.Literal('ar-xa'),
          Type.Literal('cs-cz'),
          Type.Literal('cy-cy'),
          Type.Literal('cy-gb'),
          Type.Literal('da-dk'),
          Type.Literal('de-de'),
          Type.Literal('el-gr'),
          Type.Literal('en-au'),
          Type.Literal('en-gb'),
          Type.Literal('en-in'),
          Type.Literal('en-us'),
          Type.Literal('es-es'),
          Type.Literal('es-mx'),
          Type.Literal('es-us'),
          Type.Literal('fi-fi'),
          Type.Literal('fil-ph'),
          Type.Literal('fr-ca'),
          Type.Literal('fr-fr'),
          Type.Literal('hi-in'),
          Type.Literal('hu-hu'),
          Type.Literal('id-id'),
          Type.Literal('is-is'),
          Type.Literal('it-it'),
          Type.Literal('ja-jp'),
          Type.Literal('ko-kr'),
          Type.Literal('nb-no'),
          Type.Literal('nl-nl'),
          Type.Literal('pl-pl'),
          Type.Literal('pt-br'),
          Type.Literal('pt-pt'),
          Type.Literal('ro-ro'),
          Type.Literal('ru-ru'),
          Type.Literal('sv-se'),
          Type.Literal('th-th'),
          Type.Literal('tr-tr'),
          Type.Literal('vi-vn'),
          Type.Literal('yue-cn'),
          Type.Literal('zh-cn'),
          Type.Literal('zh-tw'),
        ],
        {
          description:
            'By default, the SMS or text-to-speech (TTS) message is generated in the locale that matches the `number`. For example, the text message or TTS message for a `33*` number is sent in French. Use this parameter to explicitly control the language used for the Verify request. A list of languages is available: <https://developer.nexmo.com/verify/guides/verify-languages>',
          examples: ['en-us'],
          default: 'en-us',
        },
      ),
    ),
    next_event_wait: Type.Optional(
      Type.Integer({
        minimum: 60,
        maximum: 900,
        description:
          'Specifies the wait time in seconds between attempts to deliver the verification code.',
        examples: [120],
        default: 300,
      }),
    ),
    number: Type.String({
      description:
        'The mobile or landline phone number to verify. Unless you are setting `country` explicitly, this number must be in [E.164](https://en.wikipedia.org/wiki/E.164) format.',
      examples: ['447700900000'],
    }),
    pin_code: Type.Optional(
      Type.String({
        description:
          'A custom PIN to send to the user. If a PIN is not provided, Verify will generate a random PIN for you. <b>This feature is not enabled by default</b> - please discuss with your Account Manager if you would like it enabled. If this feature is not enabled on your account, error status `20` will be returned.',
        examples: ['AKFG-3424'],
      }),
    ),
    pin_expiry: Type.Optional(
      Type.Integer({
        minimum: 60,
        maximum: 3600,
        description:
          'How long the generated verification code is valid for, in seconds. When you specify both `pin_expiry` and `next_event_wait` then `pin_expiry` must be an integer multiple of `next_event_wait` otherwise `pin_expiry` is defaulted to equal next_event_wait. See [changing the event timings](https://developer.nexmo.com/verify/guides/changing-default-timings).',
        examples: [240],
        default: 300,
      }),
    ),
    sender_id: Type.Optional(
      Type.String({
        maxLength: 11,
        description:
          'An 11-character alphanumeric string that represents the [identity of the sender](https://developer.nexmo.com/messaging/sms/guides/custom-sender-id) of the verification request. Depending on the destination of the phone number you are sending the verification SMS to, restrictions might apply.',
        examples: ['ACME'],
        default: 'VERIFY',
      }),
    ),
    workflow_id: Type.Optional(
      Type.Union(
        [
          Type.Literal(1),
          Type.Literal(2),
          Type.Literal(3),
          Type.Literal(4),
          Type.Literal(5),
          Type.Literal(6),
          Type.Literal(7),
        ],
        {
          description:
            'Selects the predefined sequence of SMS and TTS (Text To Speech) actions to use in order to convey the PIN to your user. For example, an id of 1 identifies the workflow SMS - TTS - TTS. For a list of all workflows and their associated ids, please visit the [developer portal](https://developer.nexmo.com/verify/guides/workflows-and-events).',
          examples: [4],
          default: 1,
        },
      ),
    ),
  },
  { ref: 'verifyRequest' },
)

export type VerifyRequest = Static<typeof VerifyRequestSchema>

export const ApiKeyParamsSchema = resolver(toStandardSchemaV1(ApiKeySchema))
export const ApiSecretParamsSchema = resolver(toStandardSchemaV1(ApiSecretSchema))
export const FormatParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('json'), Type.Literal('xml')])),
)
