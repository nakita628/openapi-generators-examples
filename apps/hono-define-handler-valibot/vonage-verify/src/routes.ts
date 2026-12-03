import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ErrorThrottledSchema = v.object({
  detail: v.pipe(
    v.string(),
    v.description('Additional information about the error'),
    v.metadata({ examples: ['Please wait, then retry your request'] }),
  ),
  instance: v.pipe(
    v.string(),
    v.description('Internal Trace ID'),
    v.metadata({ examples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'] }),
  ),
  title: v.pipe(
    v.string(),
    v.description('Generic error message'),
    v.metadata({ examples: ['Rate Limit Hit'] }),
  ),
  type: v.pipe(
    v.string(),
    v.description('Link to error / remediation options'),
    v.metadata({ examples: ['https://developer.vonage.com/api-errors/verify#rate-limit'] }),
  ),
})

export type ErrorThrottled = v.InferOutput<typeof ErrorThrottledSchema>

export const ApiKeySchema = v.pipe(
  v.string(),
  v.description(
    'You can find your API key in your [account dashboard](https://dashboard.nexmo.com)',
  ),
  v.metadata({ examples: ['abcd1234'] }),
)

export type ApiKey = v.InferOutput<typeof ApiKeySchema>

export const ApiSecretSchema = v.pipe(
  v.string(),
  v.description(
    'You can find your API secret in your [account dashboard](https://dashboard.nexmo.com)',
  ),
  v.metadata({ examples: ['Sup3rS3cr3t!!'] }),
)

export type ApiSecret = v.InferOutput<typeof ApiSecretSchema>

export const CheckErrorResponseSchema = v.pipe(
  v.partial(
    v.object({
      error_text: v.pipe(
        v.string(),
        v.description('If the `status` is non-zero, this explains the error encountered.'),
        v.metadata({ examples: ['The code inserted does not match the expected value'] }),
      ),
      request_id: v.pipe(
        v.string(),
        v.description(
          'The `request_id` that you received in the response to the Verify request and used in the Verify check request.',
        ),
        v.metadata({ examples: ['abcdef0123456789abcdef0123456789'] }),
      ),
      status: v.pipe(
        v.picklist(['0', '1', '2', '3', '4', '5', '6', '16', '17']),
        v.description(
          'Code | Text | Description\n-- | -- | --\n0 | Success | The request was successfully accepted by Vonage.\n1 | Throttled | You are trying to send more than the maximum of 30 requests per second.\n2 | Your request is incomplete and missing the mandatory parameter `$parameter` | The stated parameter is missing.\n3 | Invalid value for parameter `$parameter` | Invalid value for parameter. If you see Facility not allowed in the error text, check that you are using the correct Base URL in your request.\n4 | Invalid credentials were provided | The supplied API key or secret in the request is either invalid or disabled.\n5 | Internal Error | An error occurred processing this request in the Cloud Communications Platform.\n6 | The Vonage platform was unable to process this message for the following reason: `$reason` | The request could not be routed.\n16 | The code inserted does not match the expected value |\n17 | The wrong code was provided too many times | You can run Verify check on a specific `request_id` up to three times unless a new verification code is generated. If you check a request more than three times, it is set to FAILED and you cannot check it again.\n',
        ),
        v.metadata({ examples: ['16'] }),
      ),
    }),
  ),
  v.description('Error'),
)

export type CheckErrorResponse = v.InferOutput<typeof CheckErrorResponseSchema>

export const CheckRequestSchema = v.object({
  api_key: ApiKeySchema,
  api_secret: ApiSecretSchema,
  code: v.pipe(
    v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(6)),
    v.description('The verification code entered by your user.'),
    v.metadata({ examples: ['1234'] }),
  ),
  ip_address: v.optional(
    v.pipe(
      v.string(),
      v.description('(This field is no longer used)'),
      v.metadata({ examples: ['123.0.0.255'], deprecated: true }),
    ),
  ),
  request_id: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(32)),
    v.description(
      'The Verify request to check. This is the `request_id` you received in the response to the Verify request.',
    ),
    v.metadata({ examples: ['abcdef0123456789abcdef0123456789'] }),
  ),
})

export type CheckRequest = v.InferOutput<typeof CheckRequestSchema>

export const EstimatedPriceMessagesSentSchema = v.pipe(
  v.string(),
  v.description(
    'This field may not be present, depending on your pricing model. The\nvalue indicates the cost (in EUR) of the calls made and messages sent\nfor the verification process. This value may be updated during and\nshortly after the request completes because user input events can\noverlap with message/call events. When this field is present, the total\ncost of the verification is the sum of this field and the `price` field.\n',
  ),
  v.metadata({ examples: ['0.03330000'] }),
)

export type EstimatedPriceMessagesSent = v.InferOutput<typeof EstimatedPriceMessagesSentSchema>

export const CheckResponseSchema = v.pipe(
  v.partial(
    v.object({
      currency: v.pipe(
        v.string(),
        v.description('The currency code.'),
        v.metadata({ examples: ['EUR'] }),
      ),
      estimated_price_messages_sent: EstimatedPriceMessagesSentSchema,
      event_id: v.pipe(
        v.string(),
        v.description('The ID of the verification event, such as an SMS or TTS call.'),
        v.metadata({ examples: ['0A00000012345678'] }),
      ),
      price: v.pipe(
        v.string(),
        v.description('The cost incurred for this request.'),
        v.metadata({ examples: ['0.10000000'] }),
      ),
      request_id: v.pipe(
        v.string(),
        v.description(
          'The `request_id` that you received in the response to the Verify request and used in the Verify check request.',
        ),
        v.metadata({ examples: ['abcdef0123456789abcdef0123456789'] }),
      ),
      status: v.pipe(
        v.string(),
        v.description(
          'A value of `0` indicates that your user entered the correct code. If it is non-zero, check the `error_text`.',
        ),
        v.metadata({ examples: ['0'] }),
      ),
    }),
  ),
  v.description('Success'),
)

export type CheckResponse = v.InferOutput<typeof CheckResponseSchema>

export const ControlErrorResponseSchema = v.pipe(
  v.partial(
    v.object({
      error_text: v.pipe(
        v.string(),
        v.description('If the `status` is non-zero, this explains the error encountered.'),
        v.metadata({
          examples: [
            "The requestId 'abcdef0123456789abcdef' does not exist or its no longer active.",
          ],
        }),
      ),
      status: v.pipe(
        v.picklist(['0', '1', '2', '3', '4', '5', '6', '8', '9', '19']),
        v.description(
          'Code | Text | Description\n-- | -- | --\n0 | Success | The request was successfully accepted by Vonage.\n1 | Throttled | You are trying to send more than the maximum of 30 requests per second.\n2 | Your request is incomplete and missing the mandatory parameter `$parameter` | The stated parameter is missing.\n3 | Invalid value for parameter `$parameter` | Invalid value for parameter. If you see Facility not allowed in the error text, check that you are using the correct Base URL in your request.\n4 | Invalid credentials were provided | The supplied API key or secret in the request is either invalid or disabled.\n5 | Internal Error | An error occurred processing this request in the Cloud Communications Platform.\n6 | The Vonage platform was unable to process this message for the following reason: `$reason` | The request could not be routed.\n8 | The api_key you supplied is for an account that has been barred from submitting messages. |\n9 | Partner quota exceeded | Your account does not have sufficient credit to process this request.\n19 | For `cancel`: Either you have not waited at least 30 secs after sending a Verify request before cancelling or Verify has made too many attempts to deliver the verification code for this request and you must now wait for the process to complete. For `trigger_next_event`: All attempts to deliver the verification code for this request have completed and there are no remaining events to advance to.\n',
        ),
        v.metadata({ examples: ['6'] }),
      ),
    }),
  ),
  v.description('Error'),
)

export type ControlErrorResponse = v.InferOutput<typeof ControlErrorResponseSchema>

export const ControlRequestSchema = v.object({
  api_key: ApiKeySchema,
  api_secret: ApiSecretSchema,
  cmd: v.pipe(
    v.picklist(['cancel', 'trigger_next_event']),
    v.description(
      'The possible commands are `cancel` to request cancellation of the verification process, or `trigger_next_event` to advance  to the next verification event (if any). Cancellation is only possible 30 seconds after the start of the verification request and before the second event (either TTS or SMS) has taken place.',
    ),
    v.metadata({ examples: ['cancel'] }),
  ),
  request_id: v.pipe(
    v.string(),
    v.description('The `request_id` you received in the response to the Verify request.'),
    v.metadata({ examples: ['abcdef0123456789abcdef0123456789'] }),
  ),
})

export type ControlRequest = v.InferOutput<typeof ControlRequestSchema>

export const ControlResponseSchema = v.pipe(
  v.partial(
    v.object({
      command: v.pipe(
        v.picklist(['cancel', 'trigger_next_event']),
        v.description('The `cmd` you sent in the request.'),
        v.metadata({ examples: ['cancel'] }),
      ),
      status: v.pipe(
        v.string(),
        v.description('`cmd` | Code | Description\n-- | -- | --\nAny | 0 | Success\n'),
        v.metadata({ examples: ['0'] }),
      ),
    }),
  ),
  v.description('Success'),
)

export type ControlResponse = v.InferOutput<typeof ControlResponseSchema>

export const NetworkUnblockSchema = v.object({
  network: v.optional(
    v.pipe(v.string(), v.description('The Network code'), v.metadata({ examples: [32526] })),
  ),
  unblock_duration: v.pipe(
    v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(86400)), 3600),
    v.description('An optional duration the unblock will be applied for in seconds'),
    v.metadata({ examples: ['3600'] }),
  ),
})

export type NetworkUnblock = v.InferOutput<typeof NetworkUnblockSchema>

export const NetworkUnblockResponseForbiddenSchema = v.pipe(
  v.partial(
    v.object({
      detail: v.pipe(
        v.string(),
        v.description('Verbose description of the server error.'),
        v.metadata({ examples: ['Your account does not have permission to perform this action.'] }),
      ),
      instance: v.pipe(
        v.string(),
        v.description('The Instance ID'),
        v.metadata({ examples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'] }),
      ),
      title: v.pipe(
        v.string(),
        v.description('Full string text of the HTTP error code.'),
        v.metadata({ examples: ['Forbidden'] }),
      ),
      type: v.pipe(
        v.string(),
        v.description('A URL link to the API documentation for this type of error.'),
        v.metadata({ examples: ['https://developer.vonage.com/api-errors#forbidden'] }),
      ),
    }),
  ),
  v.description('Forbidden'),
)

export type NetworkUnblockResponseForbidden = v.InferOutput<
  typeof NetworkUnblockResponseForbiddenSchema
>

export const NetworkUnblockResponseInvalidDurationSchema = v.pipe(
  v.partial(
    v.object({
      detail: v.pipe(
        v.string(),
        v.description('Verbose description of the server error.'),
        v.metadata({ examples: ['Unblock duration is invalid.'] }),
      ),
      instance: v.pipe(
        v.string(),
        v.description('The Instance ID'),
        v.metadata({ examples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'] }),
      ),
      invalid_parameters: v.pipe(
        v.array(
          v.partial(
            v.object({
              name: v.pipe(
                v.string(),
                v.description('The name of the parameter.'),
                v.metadata({ examples: ['network'] }),
              ),
              reason: v.pipe(
                v.string(),
                v.description('The reason for the parameter error.'),
                v.metadata({ examples: ['Network not found'] }),
              ),
            }),
          ),
        ),
        v.description('Detailed payload of errors.'),
      ),
      title: v.pipe(
        v.string(),
        v.description('Full string text of the HTTP error code.'),
        v.metadata({ examples: ['Invalid unblock_duration parameter'] }),
      ),
      type: v.pipe(
        v.string(),
        v.description('A URL link to the API documentation for this type of error.'),
        v.metadata({ examples: ['https://developer.vonage.com/api-errors#invalid-paramater'] }),
      ),
    }),
  ),
  v.description('Invalid Duration'),
)

export type NetworkUnblockResponseInvalidDuration = v.InferOutput<
  typeof NetworkUnblockResponseInvalidDurationSchema
>

export const NetworkUnblockResponseNotFoundSchema = v.pipe(
  v.partial(
    v.object({
      detail: v.pipe(
        v.string(),
        v.description('Verbose description of the server error.'),
        v.metadata({ examples: ['The network you provided does not have an active block.'] }),
      ),
      instance: v.pipe(
        v.string(),
        v.description('InstanceID'),
        v.metadata({ examples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'] }),
      ),
      title: v.pipe(
        v.string(),
        v.description('Full string text of the HTTP error code.'),
        v.metadata({ examples: ['Not Found'] }),
      ),
      type: v.pipe(
        v.string(),
        v.description('A URL link to the API documentation for this type of error.'),
        v.metadata({ examples: ['https://developer.vonage.com/api-errors#bad-request'] }),
      ),
    }),
  ),
  v.description('Not Found'),
)

export type NetworkUnblockResponseNotFound = v.InferOutput<
  typeof NetworkUnblockResponseNotFoundSchema
>

export const NetworkUnblockResponseOkSchema = v.pipe(
  v.partial(
    v.object({
      network: v.pipe(
        v.string(),
        v.description('The unique network ID'),
        v.metadata({ examples: ['23410'] }),
      ),
      unblocked_until: v.pipe(
        v.string(),
        v.description('Gives the DateTime when the unblock will expire.'),
        v.metadata({ examples: ['2024-04-22T08:34:58Z'] }),
      ),
    }),
  ),
  v.description('Success'),
)

export type NetworkUnblockResponseOk = v.InferOutput<typeof NetworkUnblockResponseOkSchema>

export const NetworkUnblockResponseUnprocessableNetworkSchema = v.pipe(
  v.partial(
    v.object({
      detail: v.pipe(
        v.string(),
        v.description('Verbose description of the server error.'),
        v.metadata({ examples: ['Network is not in the request.'] }),
      ),
      instance: v.pipe(
        v.string(),
        v.description('The Instance ID'),
        v.metadata({ examples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'] }),
      ),
      invalid_parameters: v.pipe(
        v.array(
          v.partial(
            v.object({
              name: v.pipe(
                v.string(),
                v.description('The name of the parameter.'),
                v.metadata({ examples: ['network'] }),
              ),
              reason: v.pipe(
                v.string(),
                v.description('The reason for the parameter error.'),
                v.metadata({ examples: ['Network not found'] }),
              ),
            }),
          ),
        ),
        v.description('Detailed payload of errors.'),
      ),
      title: v.pipe(
        v.string(),
        v.description('Full string text of the HTTP error code.'),
        v.metadata({ examples: ['Network not found.'] }),
      ),
      type: v.pipe(
        v.string(),
        v.description('A URL link to the API documentation for this type of error.'),
        v.metadata({ examples: ['https://developer.vonage.com/api-errors#invalid-paramater'] }),
      ),
    }),
  ),
  v.description('Invalid Network'),
)

export type NetworkUnblockResponseUnprocessableNetwork = v.InferOutput<
  typeof NetworkUnblockResponseUnprocessableNetworkSchema
>

export const Psd2RequestSchema = v.object({
  amount: v.pipe(
    v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
    v.description('The decimal amount of the payment to be confirmed, in Euros'),
    v.metadata({ examples: ['48.00'] }),
  ),
  api_key: ApiKeySchema,
  api_secret: ApiSecretSchema,
  code_length: v.pipe(
    v.optional(v.union([v.literal(4), v.literal(6)]), 4),
    v.description('The length of the verification code.'),
    v.metadata({ examples: [6] }),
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
    v.optional(v.pipe(v.number(), v.integer(), v.minValue(60), v.maxValue(900)), 300),
    v.description(
      'Specifies the wait time in seconds between attempts to deliver the verification code.',
    ),
    v.metadata({ examples: [120] }),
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
    v.optional(v.pipe(v.number(), v.integer(), v.minValue(60), v.maxValue(3600)), 300),
    v.description(
      'How long the generated verification code is valid for, in seconds. When you specify both `pin_expiry` and `next_event_wait` then `pin_expiry` must be an integer multiple of `next_event_wait` otherwise `pin_expiry` is defaulted to equal next_event_wait. See [changing the event timings](https://developer.nexmo.com/verify/guides/changing-default-timings).',
    ),
    v.metadata({ examples: [240] }),
  ),
  workflow_id: v.pipe(
    v.optional(
      v.union([
        v.literal(1),
        v.literal(2),
        v.literal(3),
        v.literal(4),
        v.literal(5),
        v.literal(6),
        v.literal(7),
      ]),
      1,
    ),
    v.description(
      'Selects the predefined sequence of SMS and TTS (Text To Speech) actions to use in order to convey the PIN to your user. For example, an id of 1 identifies the workflow SMS - TTS - TTS. For a list of all workflows and their associated ids, please visit the [developer portal](https://developer.nexmo.com/verify/guides/workflows-and-events).',
    ),
    v.metadata({ examples: [4] }),
  ),
})

export type Psd2Request = v.InferOutput<typeof Psd2RequestSchema>

export const RequestErrorResponseSchema = v.pipe(
  v.partial(
    v.object({
      error_text: v.pipe(
        v.string(),
        v.description('If `status` is non-zero, this explains the error encountered.'),
        v.metadata({
          examples: ['Your request is incomplete and missing the mandatory parameter `number`'],
        }),
      ),
      network: v.pipe(
        v.string(),
        v.description('The Network ID of the blocking network, if relevant to the error.'),
        v.metadata({ examples: ['244523'] }),
      ),
      request_id: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(32)),
        v.description(
          'The unique ID of the Verify request. This may be blank in an error situation.',
        ),
        v.metadata({ examples: [''] }),
      ),
      status: v.pipe(
        v.picklist(['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '15', '20', '29']),
        v.description(
          'Code | Text | Description\n-- | -- | --\n0 | Success | The request was successfully accepted by Vonage.\n1 | Throttled | You are trying to send more than the maximum of 30 requests per second.\n2 | Your request is incomplete and missing the mandatory parameter `$parameter` | The stated parameter is missing.\n3 | Invalid value for parameter `$parameter` | Invalid value for parameter. If you see Facility not allowed in the error text, check that you are using the correct Base URL in your request.\n4 | Invalid credentials were provided | The supplied API key or secret in the request is either invalid or disabled.\n5 | Internal Error | An error occurred processing this request in the Cloud Communications Platform.\n6 | The Vonage platform was unable to process this message for the following reason: `$reason` | The request could not be routed.\n7 | The number you are trying to verify is blacklisted for verification. | Returns a `network` property but no `request_id` will be present in the response.\n8 | The api_key you supplied is for an account that has been barred from submitting messages. |\n9 | Partner quota exceeded | Your account does not have sufficient credit to process this request.\n10 | Concurrent verifications to the same number are not allowed. | This will return a `request_id`.\n15 | The destination number is not in a supported network | The request has been rejected. Find out more about this error in the [Knowledge Base](https://help.nexmo.com/hc/en-us/articles/360018406532-Verify-On-demand-Service-to-High-Risk-Countries)\n20 | This account does not support the parameter: pin_code. | Only certain accounts have the ability to set the `pin_code`. Please contact your account manager for more information.\n29 | Non-Permitted Destination | Your Vonage account is still in demo mode. While in demo mode you must add target numbers to the approved list for your account. Add funds to your account to remove this limitation.\n',
        ),
        v.metadata({ examples: ['2'] }),
      ),
    }),
  ),
  v.description('Error'),
)

export type RequestErrorResponse = v.InferOutput<typeof RequestErrorResponseSchema>

export const RequestResponseSchema = v.pipe(
  v.partial(
    v.object({
      request_id: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(32)),
        v.description(
          'The unique ID of the Verify request. You need this `request_id` for the Verify check.',
        ),
        v.metadata({ examples: ['abcdef0123456789abcdef0123456789'] }),
      ),
      status: v.pipe(
        v.string(),
        v.description('Indicates the outcome of the request; zero is success'),
        v.metadata({ examples: ['0'] }),
      ),
    }),
  ),
  v.description('Success'),
)

export type RequestResponse = v.InferOutput<typeof RequestResponseSchema>

export const SearchErrorResponseSchema = v.pipe(
  v.partial(
    v.object({
      error_text: v.pipe(
        v.string(),
        v.description('If `status` is not `SUCCESS`, this message explains the issue encountered.'),
        v.metadata({ examples: ['No response found'] }),
      ),
      request_id: v.pipe(
        v.string(),
        v.description(
          'The `request_id` that you received in the response to the Verify request and used in the Verify search request. May be empty in an error situation.',
        ),
        v.metadata({ examples: ['abcdef0123456789abcdef0123456789'] }),
      ),
      status: v.pipe(
        v.picklist(['IN PROGRESS', 'FAILED', 'EXPIRED', 'CANCELLED', '101']),
        v.description(
          'Code | Description\n-- | --\nIN PROGRESS | The search is still in progress.\nSUCCESS | Your user entered a correct verification code.\nFAILED | Your user entered an incorrect code more than three times.\nEXPIRED | Your user did not enter a code before the `pin_expiry` time elapsed.\nCANCELLED | The verification process was cancelled by a Verify control request.\n101 | You supplied an invalid `request_id`, or the data is not available. Note that for recently-completed requests, there can be a delay of up to 1 minute before the results are available in search.\n',
        ),
        v.metadata({ examples: ['IN PROGRESS'] }),
      ),
    }),
  ),
  v.description('Error'),
)

export type SearchErrorResponse = v.InferOutput<typeof SearchErrorResponseSchema>

export const SearchResponseSchema = v.pipe(
  v.object({
    account_id: v.optional(
      v.pipe(
        v.string(),
        v.description('The Vonage account ID the request was for.'),
        v.metadata({ examples: ['abcdef01'] }),
      ),
    ),
    checks: v.optional(
      v.pipe(
        v.array(
          v.partial(
            v.object({
              code: v.pipe(
                v.string(),
                v.description('The code supplied with this check request'),
                v.metadata({ examples: ['987654'] }),
              ),
              date_received: v.pipe(
                v.string(),
                v.description(
                  'The date and time this check was received (in the format YYYY-MM-DD HH:MM:SS)',
                ),
                v.metadata({ examples: ['2020-01-01 12:00:00'] }),
              ),
              ip_address: v.pipe(
                v.string(),
                v.description('The IP address, if available (this field is no longer used).'),
                v.metadata({ examples: ['123.0.0.255'], deprecated: true }),
              ),
              status: v.picklist(['VALID', 'INVALID']),
            }),
          ),
        ),
        v.description('The list of checks made for this verification and their outcomes.'),
      ),
    ),
    currency: v.optional(
      v.pipe(v.string(), v.description('The currency code.'), v.metadata({ examples: ['EUR'] })),
    ),
    date_finalized: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The date and time the verification request was completed. This response parameter is in the following format YYYY-MM-DD HH:MM:SS.',
        ),
        v.metadata({ examples: ['2020-01-01 12:00:00'] }),
      ),
    ),
    date_submitted: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The date and time the verification request was submitted, in the following format YYYY-MM-DD HH:MM:SS.',
        ),
        v.metadata({ examples: ['2020-01-01 12:00:00'] }),
      ),
    ),
    estimated_price_messages_sent: v.optional(EstimatedPriceMessagesSentSchema),
    events: v.optional(
      v.pipe(
        v.array(v.partial(v.object({ id: v.string(), type: v.picklist(['tts', 'sms']) }))),
        v.description(
          'The events that have taken place to verify this number, and their unique identifiers.',
        ),
      ),
    ),
    first_event_date: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The time the first verification attempt was made, in the following format YYYY-MM-DD HH:MM:SS.',
        ),
        v.metadata({ examples: ['2020-01-01 12:00:00'] }),
      ),
    ),
    last_event_date: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The time the last verification attempt was made, in the following format YYYY-MM-DD HH:MM:SS.',
        ),
        v.metadata({ examples: ['2020-01-01 12:00:00'] }),
      ),
    ),
    number: v.optional(
      v.pipe(
        v.string(),
        v.description('The phone number this verification request was used for.'),
        v.metadata({ examples: ['447700900000'] }),
      ),
    ),
    price: v.optional(
      v.pipe(
        v.string(),
        v.description('The cost incurred for this verification request.'),
        v.metadata({ examples: ['0.10000000'] }),
      ),
    ),
    request_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The `request_id` that you received in the response to the Verify request and used in the Verify search request.',
        ),
        v.metadata({ examples: ['abcdef0123456789abcdef0123456789'] }),
      ),
    ),
    sender_id: v.pipe(
      v.optional(v.string(), 'verify'),
      v.description('The `sender_id` you provided in the Verify request.'),
      v.metadata({ examples: ['mySenderId'] }),
    ),
    status: v.optional(
      v.pipe(
        v.picklist(['IN PROGRESS', 'SUCCESS', 'FAILED', 'EXPIRED', 'CANCELLED']),
        v.description(
          'Code | Description\n-- | --\nIN PROGRESS | The search is still in progress.\nSUCCESS | Your user entered a correct verification code.\nFAILED | Your user entered an incorrect code more than three times.\nEXPIRED | Your user did not enter a code before the `pin_expiry` time elapsed.\nCANCELLED | The verification process was cancelled by a Verify control request.\n',
        ),
        v.metadata({ examples: ['IN PROGRESS'] }),
      ),
    ),
  }),
  v.description('Success'),
)

export type SearchResponse = v.InferOutput<typeof SearchResponseSchema>

export const VerifyRequestSchema = v.object({
  api_key: ApiKeySchema,
  api_secret: ApiSecretSchema,
  brand: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(18)),
    v.description(
      'An 18-character alphanumeric string you can use to personalize the verification request SMS body, to help users identify your company or application name. For example: "Your `Acme Inc` PIN is ..."',
    ),
    v.metadata({ examples: ['Acme Inc'] }),
  ),
  code_length: v.pipe(
    v.optional(v.union([v.literal(4), v.literal(6)]), 4),
    v.description('The length of the verification code.'),
    v.metadata({ examples: [6] }),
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
      ]),
      'en-us',
    ),
    v.description(
      'By default, the SMS or text-to-speech (TTS) message is generated in the locale that matches the `number`. For example, the text message or TTS message for a `33*` number is sent in French. Use this parameter to explicitly control the language used for the Verify request. A list of languages is available: <https://developer.nexmo.com/verify/guides/verify-languages>',
    ),
    v.metadata({ examples: ['en-us'] }),
  ),
  next_event_wait: v.pipe(
    v.optional(v.pipe(v.number(), v.integer(), v.minValue(60), v.maxValue(900)), 300),
    v.description(
      'Specifies the wait time in seconds between attempts to deliver the verification code.',
    ),
    v.metadata({ examples: [120] }),
  ),
  number: v.pipe(
    v.string(),
    v.description(
      'The mobile or landline phone number to verify. Unless you are setting `country` explicitly, this number must be in [E.164](https://en.wikipedia.org/wiki/E.164) format.',
    ),
    v.metadata({ examples: ['447700900000'] }),
  ),
  pin_code: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'A custom PIN to send to the user. If a PIN is not provided, Verify will generate a random PIN for you. <b>This feature is not enabled by default</b> - please discuss with your Account Manager if you would like it enabled. If this feature is not enabled on your account, error status `20` will be returned.',
      ),
      v.metadata({ examples: ['AKFG-3424'] }),
    ),
  ),
  pin_expiry: v.pipe(
    v.optional(v.pipe(v.number(), v.integer(), v.minValue(60), v.maxValue(3600)), 300),
    v.description(
      'How long the generated verification code is valid for, in seconds. When you specify both `pin_expiry` and `next_event_wait` then `pin_expiry` must be an integer multiple of `next_event_wait` otherwise `pin_expiry` is defaulted to equal next_event_wait. See [changing the event timings](https://developer.nexmo.com/verify/guides/changing-default-timings).',
    ),
    v.metadata({ examples: [240] }),
  ),
  sender_id: v.pipe(
    v.optional(v.pipe(v.string(), v.maxCodePoints(11)), 'VERIFY'),
    v.description(
      'An 11-character alphanumeric string that represents the [identity of the sender](https://developer.nexmo.com/messaging/sms/guides/custom-sender-id) of the verification request. Depending on the destination of the phone number you are sending the verification SMS to, restrictions might apply.',
    ),
    v.metadata({ examples: ['ACME'] }),
  ),
  workflow_id: v.pipe(
    v.optional(
      v.union([
        v.literal(1),
        v.literal(2),
        v.literal(3),
        v.literal(4),
        v.literal(5),
        v.literal(6),
        v.literal(7),
      ]),
      1,
    ),
    v.description(
      'Selects the predefined sequence of SMS and TTS (Text To Speech) actions to use in order to convey the PIN to your user. For example, an id of 1 identifies the workflow SMS - TTS - TTS. For a list of all workflows and their associated ids, please visit the [developer portal](https://developer.nexmo.com/verify/guides/workflows-and-events).',
    ),
    v.metadata({ examples: [4] }),
  ),
})

export type VerifyRequest = v.InferOutput<typeof VerifyRequestSchema>

export const ApiKeyParamsSchema = ApiKeySchema
export const ApiSecretParamsSchema = ApiSecretSchema
export const FormatParamsSchema = v.picklist(['json', 'xml'])

export const postCheckFormatHandler = defineHandler({
  param: v.object({ format: v.picklist(['json', 'xml']) }),
  form: CheckRequestSchema,
  response: v.union([CheckResponseSchema, CheckErrorResponseSchema]),
})

export const postControlFormatHandler = defineHandler({
  param: v.object({ format: v.picklist(['json', 'xml']) }),
  form: ControlRequestSchema,
  response: v.union([ControlResponseSchema, ControlErrorResponseSchema]),
})

export const postNetworkUnblockHandler = defineHandler({
  json: NetworkUnblockSchema,
  response: NetworkUnblockResponseOkSchema,
})

export const postPsd2FormatHandler = defineHandler({
  param: v.object({ format: v.picklist(['json', 'xml']) }),
  form: v.object({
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
  response: v.union([RequestResponseSchema, RequestErrorResponseSchema]),
})

export const getSearchFormatHandler = defineHandler({
  param: v.object({ format: v.picklist(['json', 'xml']) }),
  query: v.object({
    api_key: ApiKeySchema,
    api_secret: ApiSecretSchema,
    request_id: v.string(),
    request_ids: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.pipe(v.string(), v.metadata({ examples: ['abcdef0123456789abcdef0123456789'] }))),
        v.maxLength(10),
      ),
    ),
  }),
  response: v.union([SearchResponseSchema, SearchErrorResponseSchema]),
})

export const postFormatHandler = defineHandler({
  param: v.object({ format: v.picklist(['json', 'xml']) }),
  form: v.object({
    api_key: ApiKeySchema,
    api_secret: ApiSecretSchema,
    brand: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(18)),
      v.description(
        'An 18-character alphanumeric string you can use to personalize the verification request SMS body, to help users identify your company or application name. For example: "Your `Acme Inc` PIN is ..."',
      ),
      v.metadata({ examples: ['Acme Inc'] }),
    ),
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
        ]),
        'en-us',
      ),
      v.description(
        'By default, the SMS or text-to-speech (TTS) message is generated in the locale that matches the `number`. For example, the text message or TTS message for a `33*` number is sent in French. Use this parameter to explicitly control the language used for the Verify request. A list of languages is available: <https://developer.nexmo.com/verify/guides/verify-languages>',
      ),
      v.metadata({ examples: ['en-us'] }),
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
    pin_code: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A custom PIN to send to the user. If a PIN is not provided, Verify will generate a random PIN for you. <b>This feature is not enabled by default</b> - please discuss with your Account Manager if you would like it enabled. If this feature is not enabled on your account, error status `20` will be returned.',
        ),
        v.metadata({ examples: ['AKFG-3424'] }),
      ),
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
    sender_id: v.pipe(
      v.optional(v.pipe(v.string(), v.maxCodePoints(11)), 'VERIFY'),
      v.description(
        'An 11-character alphanumeric string that represents the [identity of the sender](https://developer.nexmo.com/messaging/sms/guides/custom-sender-id) of the verification request. Depending on the destination of the phone number you are sending the verification SMS to, restrictions might apply.',
      ),
      v.metadata({ examples: ['ACME'] }),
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
  response: v.union([RequestResponseSchema, RequestErrorResponseSchema]),
})
