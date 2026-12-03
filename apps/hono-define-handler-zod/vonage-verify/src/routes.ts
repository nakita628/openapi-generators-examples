import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ErrorThrottledSchema = z.object({
  detail: z
    .string()
    .meta({
      description: 'Additional information about the error',
      examples: ['Please wait, then retry your request'],
    }),
  instance: z
    .string()
    .meta({ description: 'Internal Trace ID', examples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'] }),
  title: z.string().meta({ description: 'Generic error message', examples: ['Rate Limit Hit'] }),
  type: z
    .string()
    .meta({
      description: 'Link to error / remediation options',
      examples: ['https://developer.vonage.com/api-errors/verify#rate-limit'],
    }),
})

export type ErrorThrottled = z.infer<typeof ErrorThrottledSchema>

export const ApiKeySchema = z
  .string()
  .meta({
    description:
      'You can find your API key in your [account dashboard](https://dashboard.nexmo.com)',
    examples: ['abcd1234'],
  })

export type ApiKey = z.infer<typeof ApiKeySchema>

export const ApiSecretSchema = z
  .string()
  .meta({
    description:
      'You can find your API secret in your [account dashboard](https://dashboard.nexmo.com)',
    examples: ['Sup3rS3cr3t!!'],
  })

export type ApiSecret = z.infer<typeof ApiSecretSchema>

export const CheckErrorResponseSchema = z
  .object({
    error_text: z
      .string()
      .meta({
        description: 'If the `status` is non-zero, this explains the error encountered.',
        examples: ['The code inserted does not match the expected value'],
      })
      .exactOptional(),
    request_id: z
      .string()
      .meta({
        description:
          'The `request_id` that you received in the response to the Verify request and used in the Verify check request.',
        examples: ['abcdef0123456789abcdef0123456789'],
      })
      .exactOptional(),
    status: z
      .enum(['0', '1', '2', '3', '4', '5', '6', '16', '17'])
      .meta({
        description:
          'Code | Text | Description\n-- | -- | --\n0 | Success | The request was successfully accepted by Vonage.\n1 | Throttled | You are trying to send more than the maximum of 30 requests per second.\n2 | Your request is incomplete and missing the mandatory parameter `$parameter` | The stated parameter is missing.\n3 | Invalid value for parameter `$parameter` | Invalid value for parameter. If you see Facility not allowed in the error text, check that you are using the correct Base URL in your request.\n4 | Invalid credentials were provided | The supplied API key or secret in the request is either invalid or disabled.\n5 | Internal Error | An error occurred processing this request in the Cloud Communications Platform.\n6 | The Vonage platform was unable to process this message for the following reason: `$reason` | The request could not be routed.\n16 | The code inserted does not match the expected value |\n17 | The wrong code was provided too many times | You can run Verify check on a specific `request_id` up to three times unless a new verification code is generated. If you check a request more than three times, it is set to FAILED and you cannot check it again.\n',
        examples: ['16'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Error' })

export type CheckErrorResponse = z.infer<typeof CheckErrorResponseSchema>

export const CheckRequestSchema = z.object({
  api_key: ApiKeySchema,
  api_secret: ApiSecretSchema,
  code: z
    .string()
    .min(4)
    .max(6)
    .meta({ description: 'The verification code entered by your user.', examples: ['1234'] }),
  ip_address: z
    .string()
    .meta({
      description: '(This field is no longer used)',
      examples: ['123.0.0.255'],
      deprecated: true,
    })
    .exactOptional(),
  request_id: z
    .string()
    .max(32)
    .meta({
      description:
        'The Verify request to check. This is the `request_id` you received in the response to the Verify request.',
      examples: ['abcdef0123456789abcdef0123456789'],
    }),
})

export type CheckRequest = z.infer<typeof CheckRequestSchema>

export const EstimatedPriceMessagesSentSchema = z
  .string()
  .meta({
    description:
      'This field may not be present, depending on your pricing model. The\nvalue indicates the cost (in EUR) of the calls made and messages sent\nfor the verification process. This value may be updated during and\nshortly after the request completes because user input events can\noverlap with message/call events. When this field is present, the total\ncost of the verification is the sum of this field and the `price` field.\n',
    examples: ['0.03330000'],
  })

export type EstimatedPriceMessagesSent = z.infer<typeof EstimatedPriceMessagesSentSchema>

export const CheckResponseSchema = z
  .object({
    currency: z
      .string()
      .meta({ description: 'The currency code.', examples: ['EUR'] })
      .exactOptional(),
    estimated_price_messages_sent: EstimatedPriceMessagesSentSchema.exactOptional(),
    event_id: z
      .string()
      .meta({
        description: 'The ID of the verification event, such as an SMS or TTS call.',
        examples: ['0A00000012345678'],
      })
      .exactOptional(),
    price: z
      .string()
      .meta({ description: 'The cost incurred for this request.', examples: ['0.10000000'] })
      .exactOptional(),
    request_id: z
      .string()
      .meta({
        description:
          'The `request_id` that you received in the response to the Verify request and used in the Verify check request.',
        examples: ['abcdef0123456789abcdef0123456789'],
      })
      .exactOptional(),
    status: z
      .string()
      .meta({
        description:
          'A value of `0` indicates that your user entered the correct code. If it is non-zero, check the `error_text`.',
        examples: ['0'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Success' })

export type CheckResponse = z.infer<typeof CheckResponseSchema>

export const ControlErrorResponseSchema = z
  .object({
    error_text: z
      .string()
      .meta({
        description: 'If the `status` is non-zero, this explains the error encountered.',
        examples: [
          "The requestId 'abcdef0123456789abcdef' does not exist or its no longer active.",
        ],
      })
      .exactOptional(),
    status: z
      .enum(['0', '1', '2', '3', '4', '5', '6', '8', '9', '19'])
      .meta({
        description:
          'Code | Text | Description\n-- | -- | --\n0 | Success | The request was successfully accepted by Vonage.\n1 | Throttled | You are trying to send more than the maximum of 30 requests per second.\n2 | Your request is incomplete and missing the mandatory parameter `$parameter` | The stated parameter is missing.\n3 | Invalid value for parameter `$parameter` | Invalid value for parameter. If you see Facility not allowed in the error text, check that you are using the correct Base URL in your request.\n4 | Invalid credentials were provided | The supplied API key or secret in the request is either invalid or disabled.\n5 | Internal Error | An error occurred processing this request in the Cloud Communications Platform.\n6 | The Vonage platform was unable to process this message for the following reason: `$reason` | The request could not be routed.\n8 | The api_key you supplied is for an account that has been barred from submitting messages. |\n9 | Partner quota exceeded | Your account does not have sufficient credit to process this request.\n19 | For `cancel`: Either you have not waited at least 30 secs after sending a Verify request before cancelling or Verify has made too many attempts to deliver the verification code for this request and you must now wait for the process to complete. For `trigger_next_event`: All attempts to deliver the verification code for this request have completed and there are no remaining events to advance to.\n',
        examples: ['6'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Error' })

export type ControlErrorResponse = z.infer<typeof ControlErrorResponseSchema>

export const ControlRequestSchema = z.object({
  api_key: ApiKeySchema,
  api_secret: ApiSecretSchema,
  cmd: z
    .enum(['cancel', 'trigger_next_event'])
    .meta({
      description:
        'The possible commands are `cancel` to request cancellation of the verification process, or `trigger_next_event` to advance  to the next verification event (if any). Cancellation is only possible 30 seconds after the start of the verification request and before the second event (either TTS or SMS) has taken place.',
      examples: ['cancel'],
    }),
  request_id: z
    .string()
    .meta({
      description: 'The `request_id` you received in the response to the Verify request.',
      examples: ['abcdef0123456789abcdef0123456789'],
    }),
})

export type ControlRequest = z.infer<typeof ControlRequestSchema>

export const ControlResponseSchema = z
  .object({
    command: z
      .enum(['cancel', 'trigger_next_event'])
      .meta({ description: 'The `cmd` you sent in the request.', examples: ['cancel'] })
      .exactOptional(),
    status: z
      .string()
      .meta({
        description: '`cmd` | Code | Description\n-- | -- | --\nAny | 0 | Success\n',
        examples: ['0'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Success' })

export type ControlResponse = z.infer<typeof ControlResponseSchema>

export const NetworkUnblockSchema = z.object({
  network: z
    .string()
    .meta({ description: 'The Network code', examples: [32526] })
    .exactOptional(),
  unblock_duration: z
    .int()
    .min(0)
    .max(86400)
    .default(3600)
    .meta({
      description: 'An optional duration the unblock will be applied for in seconds',
      examples: ['3600'],
    })
    .exactOptional(),
})

export type NetworkUnblock = z.infer<typeof NetworkUnblockSchema>

export const NetworkUnblockResponseForbiddenSchema = z
  .object({
    detail: z
      .string()
      .meta({
        description: 'Verbose description of the server error.',
        examples: ['Your account does not have permission to perform this action.'],
      })
      .exactOptional(),
    instance: z
      .string()
      .meta({ description: 'The Instance ID', examples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'] })
      .exactOptional(),
    title: z
      .string()
      .meta({ description: 'Full string text of the HTTP error code.', examples: ['Forbidden'] })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description: 'A URL link to the API documentation for this type of error.',
        examples: ['https://developer.vonage.com/api-errors#forbidden'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Forbidden' })

export type NetworkUnblockResponseForbidden = z.infer<typeof NetworkUnblockResponseForbiddenSchema>

export const NetworkUnblockResponseInvalidDurationSchema = z
  .object({
    detail: z
      .string()
      .meta({
        description: 'Verbose description of the server error.',
        examples: ['Unblock duration is invalid.'],
      })
      .exactOptional(),
    instance: z
      .string()
      .meta({ description: 'The Instance ID', examples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'] })
      .exactOptional(),
    invalid_parameters: z
      .array(
        z.object({
          name: z
            .string()
            .meta({ description: 'The name of the parameter.', examples: ['network'] })
            .exactOptional(),
          reason: z
            .string()
            .meta({
              description: 'The reason for the parameter error.',
              examples: ['Network not found'],
            })
            .exactOptional(),
        }),
      )
      .meta({ description: 'Detailed payload of errors.' })
      .exactOptional(),
    title: z
      .string()
      .meta({
        description: 'Full string text of the HTTP error code.',
        examples: ['Invalid unblock_duration parameter'],
      })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description: 'A URL link to the API documentation for this type of error.',
        examples: ['https://developer.vonage.com/api-errors#invalid-paramater'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Invalid Duration' })

export type NetworkUnblockResponseInvalidDuration = z.infer<
  typeof NetworkUnblockResponseInvalidDurationSchema
>

export const NetworkUnblockResponseNotFoundSchema = z
  .object({
    detail: z
      .string()
      .meta({
        description: 'Verbose description of the server error.',
        examples: ['The network you provided does not have an active block.'],
      })
      .exactOptional(),
    instance: z
      .string()
      .meta({ description: 'InstanceID', examples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'] })
      .exactOptional(),
    title: z
      .string()
      .meta({ description: 'Full string text of the HTTP error code.', examples: ['Not Found'] })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description: 'A URL link to the API documentation for this type of error.',
        examples: ['https://developer.vonage.com/api-errors#bad-request'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Not Found' })

export type NetworkUnblockResponseNotFound = z.infer<typeof NetworkUnblockResponseNotFoundSchema>

export const NetworkUnblockResponseOkSchema = z
  .object({
    network: z
      .string()
      .meta({ description: 'The unique network ID', examples: ['23410'] })
      .exactOptional(),
    unblocked_until: z
      .string()
      .meta({
        description: 'Gives the DateTime when the unblock will expire.',
        examples: ['2024-04-22T08:34:58Z'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Success' })

export type NetworkUnblockResponseOk = z.infer<typeof NetworkUnblockResponseOkSchema>

export const NetworkUnblockResponseUnprocessableNetworkSchema = z
  .object({
    detail: z
      .string()
      .meta({
        description: 'Verbose description of the server error.',
        examples: ['Network is not in the request.'],
      })
      .exactOptional(),
    instance: z
      .string()
      .meta({ description: 'The Instance ID', examples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'] })
      .exactOptional(),
    invalid_parameters: z
      .array(
        z.object({
          name: z
            .string()
            .meta({ description: 'The name of the parameter.', examples: ['network'] })
            .exactOptional(),
          reason: z
            .string()
            .meta({
              description: 'The reason for the parameter error.',
              examples: ['Network not found'],
            })
            .exactOptional(),
        }),
      )
      .meta({ description: 'Detailed payload of errors.' })
      .exactOptional(),
    title: z
      .string()
      .meta({
        description: 'Full string text of the HTTP error code.',
        examples: ['Network not found.'],
      })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description: 'A URL link to the API documentation for this type of error.',
        examples: ['https://developer.vonage.com/api-errors#invalid-paramater'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Invalid Network' })

export type NetworkUnblockResponseUnprocessableNetwork = z.infer<
  typeof NetworkUnblockResponseUnprocessableNetworkSchema
>

export const Psd2RequestSchema = z.object({
  amount: z
    .float32()
    .meta({
      description: 'The decimal amount of the payment to be confirmed, in Euros',
      examples: ['48.00'],
    }),
  api_key: ApiKeySchema,
  api_secret: ApiSecretSchema,
  code_length: z
    .union([z.literal(4), z.literal(6)])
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
    .int()
    .min(60)
    .max(900)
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
    .int()
    .min(60)
    .max(3600)
    .default(300)
    .meta({
      description:
        'How long the generated verification code is valid for, in seconds. When you specify both `pin_expiry` and `next_event_wait` then `pin_expiry` must be an integer multiple of `next_event_wait` otherwise `pin_expiry` is defaulted to equal next_event_wait. See [changing the event timings](https://developer.nexmo.com/verify/guides/changing-default-timings).',
      examples: [240],
    })
    .exactOptional(),
  workflow_id: z
    .union([
      z.literal(1),
      z.literal(2),
      z.literal(3),
      z.literal(4),
      z.literal(5),
      z.literal(6),
      z.literal(7),
    ])
    .default(1)
    .meta({
      description:
        'Selects the predefined sequence of SMS and TTS (Text To Speech) actions to use in order to convey the PIN to your user. For example, an id of 1 identifies the workflow SMS - TTS - TTS. For a list of all workflows and their associated ids, please visit the [developer portal](https://developer.nexmo.com/verify/guides/workflows-and-events).',
      examples: [4],
    })
    .exactOptional(),
})

export type Psd2Request = z.infer<typeof Psd2RequestSchema>

export const RequestErrorResponseSchema = z
  .object({
    error_text: z
      .string()
      .meta({
        description: 'If `status` is non-zero, this explains the error encountered.',
        examples: ['Your request is incomplete and missing the mandatory parameter `number`'],
      })
      .exactOptional(),
    network: z
      .string()
      .meta({
        description: 'The Network ID of the blocking network, if relevant to the error.',
        examples: ['244523'],
      })
      .exactOptional(),
    request_id: z
      .string()
      .max(32)
      .meta({
        description:
          'The unique ID of the Verify request. This may be blank in an error situation.',
        examples: [''],
      })
      .exactOptional(),
    status: z
      .enum(['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '15', '20', '29'])
      .meta({
        description:
          'Code | Text | Description\n-- | -- | --\n0 | Success | The request was successfully accepted by Vonage.\n1 | Throttled | You are trying to send more than the maximum of 30 requests per second.\n2 | Your request is incomplete and missing the mandatory parameter `$parameter` | The stated parameter is missing.\n3 | Invalid value for parameter `$parameter` | Invalid value for parameter. If you see Facility not allowed in the error text, check that you are using the correct Base URL in your request.\n4 | Invalid credentials were provided | The supplied API key or secret in the request is either invalid or disabled.\n5 | Internal Error | An error occurred processing this request in the Cloud Communications Platform.\n6 | The Vonage platform was unable to process this message for the following reason: `$reason` | The request could not be routed.\n7 | The number you are trying to verify is blacklisted for verification. | Returns a `network` property but no `request_id` will be present in the response.\n8 | The api_key you supplied is for an account that has been barred from submitting messages. |\n9 | Partner quota exceeded | Your account does not have sufficient credit to process this request.\n10 | Concurrent verifications to the same number are not allowed. | This will return a `request_id`.\n15 | The destination number is not in a supported network | The request has been rejected. Find out more about this error in the [Knowledge Base](https://help.nexmo.com/hc/en-us/articles/360018406532-Verify-On-demand-Service-to-High-Risk-Countries)\n20 | This account does not support the parameter: pin_code. | Only certain accounts have the ability to set the `pin_code`. Please contact your account manager for more information.\n29 | Non-Permitted Destination | Your Vonage account is still in demo mode. While in demo mode you must add target numbers to the approved list for your account. Add funds to your account to remove this limitation.\n',
        examples: ['2'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Error' })

export type RequestErrorResponse = z.infer<typeof RequestErrorResponseSchema>

export const RequestResponseSchema = z
  .object({
    request_id: z
      .string()
      .max(32)
      .meta({
        description:
          'The unique ID of the Verify request. You need this `request_id` for the Verify check.',
        examples: ['abcdef0123456789abcdef0123456789'],
      })
      .exactOptional(),
    status: z
      .string()
      .meta({
        description: 'Indicates the outcome of the request; zero is success',
        examples: ['0'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Success' })

export type RequestResponse = z.infer<typeof RequestResponseSchema>

export const SearchErrorResponseSchema = z
  .object({
    error_text: z
      .string()
      .meta({
        description: 'If `status` is not `SUCCESS`, this message explains the issue encountered.',
        examples: ['No response found'],
      })
      .exactOptional(),
    request_id: z
      .string()
      .meta({
        description:
          'The `request_id` that you received in the response to the Verify request and used in the Verify search request. May be empty in an error situation.',
        examples: ['abcdef0123456789abcdef0123456789'],
      })
      .exactOptional(),
    status: z
      .enum(['IN PROGRESS', 'FAILED', 'EXPIRED', 'CANCELLED', '101'])
      .meta({
        description:
          'Code | Description\n-- | --\nIN PROGRESS | The search is still in progress.\nSUCCESS | Your user entered a correct verification code.\nFAILED | Your user entered an incorrect code more than three times.\nEXPIRED | Your user did not enter a code before the `pin_expiry` time elapsed.\nCANCELLED | The verification process was cancelled by a Verify control request.\n101 | You supplied an invalid `request_id`, or the data is not available. Note that for recently-completed requests, there can be a delay of up to 1 minute before the results are available in search.\n',
        examples: ['IN PROGRESS'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Error' })

export type SearchErrorResponse = z.infer<typeof SearchErrorResponseSchema>

export const SearchResponseSchema = z
  .object({
    account_id: z
      .string()
      .meta({ description: 'The Vonage account ID the request was for.', examples: ['abcdef01'] })
      .exactOptional(),
    checks: z
      .array(
        z.object({
          code: z
            .string()
            .meta({
              description: 'The code supplied with this check request',
              examples: ['987654'],
            })
            .exactOptional(),
          date_received: z
            .string()
            .meta({
              description:
                'The date and time this check was received (in the format YYYY-MM-DD HH:MM:SS)',
              examples: ['2020-01-01 12:00:00'],
            })
            .exactOptional(),
          ip_address: z
            .string()
            .meta({
              description: 'The IP address, if available (this field is no longer used).',
              examples: ['123.0.0.255'],
              deprecated: true,
            })
            .exactOptional(),
          status: z.enum(['VALID', 'INVALID']).exactOptional(),
        }),
      )
      .meta({ description: 'The list of checks made for this verification and their outcomes.' })
      .exactOptional(),
    currency: z
      .string()
      .meta({ description: 'The currency code.', examples: ['EUR'] })
      .exactOptional(),
    date_finalized: z
      .string()
      .meta({
        description:
          'The date and time the verification request was completed. This response parameter is in the following format YYYY-MM-DD HH:MM:SS.',
        examples: ['2020-01-01 12:00:00'],
      })
      .exactOptional(),
    date_submitted: z
      .string()
      .meta({
        description:
          'The date and time the verification request was submitted, in the following format YYYY-MM-DD HH:MM:SS.',
        examples: ['2020-01-01 12:00:00'],
      })
      .exactOptional(),
    estimated_price_messages_sent: EstimatedPriceMessagesSentSchema.exactOptional(),
    events: z
      .array(
        z.object({ id: z.string().exactOptional(), type: z.enum(['tts', 'sms']).exactOptional() }),
      )
      .meta({
        description:
          'The events that have taken place to verify this number, and their unique identifiers.',
      })
      .exactOptional(),
    first_event_date: z
      .string()
      .meta({
        description:
          'The time the first verification attempt was made, in the following format YYYY-MM-DD HH:MM:SS.',
        examples: ['2020-01-01 12:00:00'],
      })
      .exactOptional(),
    last_event_date: z
      .string()
      .meta({
        description:
          'The time the last verification attempt was made, in the following format YYYY-MM-DD HH:MM:SS.',
        examples: ['2020-01-01 12:00:00'],
      })
      .exactOptional(),
    number: z
      .string()
      .meta({
        description: 'The phone number this verification request was used for.',
        examples: ['447700900000'],
      })
      .exactOptional(),
    price: z
      .string()
      .meta({
        description: 'The cost incurred for this verification request.',
        examples: ['0.10000000'],
      })
      .exactOptional(),
    request_id: z
      .string()
      .meta({
        description:
          'The `request_id` that you received in the response to the Verify request and used in the Verify search request.',
        examples: ['abcdef0123456789abcdef0123456789'],
      })
      .exactOptional(),
    sender_id: z
      .string()
      .default('verify')
      .meta({
        description: 'The `sender_id` you provided in the Verify request.',
        examples: ['mySenderId'],
      })
      .exactOptional(),
    status: z
      .enum(['IN PROGRESS', 'SUCCESS', 'FAILED', 'EXPIRED', 'CANCELLED'])
      .meta({
        description:
          'Code | Description\n-- | --\nIN PROGRESS | The search is still in progress.\nSUCCESS | Your user entered a correct verification code.\nFAILED | Your user entered an incorrect code more than three times.\nEXPIRED | Your user did not enter a code before the `pin_expiry` time elapsed.\nCANCELLED | The verification process was cancelled by a Verify control request.\n',
        examples: ['IN PROGRESS'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Success' })

export type SearchResponse = z.infer<typeof SearchResponseSchema>

export const VerifyRequestSchema = z.object({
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
    .union([z.literal(4), z.literal(6)])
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
    .int()
    .min(60)
    .max(900)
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
    .int()
    .min(60)
    .max(3600)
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
    .union([
      z.literal(1),
      z.literal(2),
      z.literal(3),
      z.literal(4),
      z.literal(5),
      z.literal(6),
      z.literal(7),
    ])
    .default(1)
    .meta({
      description:
        'Selects the predefined sequence of SMS and TTS (Text To Speech) actions to use in order to convey the PIN to your user. For example, an id of 1 identifies the workflow SMS - TTS - TTS. For a list of all workflows and their associated ids, please visit the [developer portal](https://developer.nexmo.com/verify/guides/workflows-and-events).',
      examples: [4],
    })
    .exactOptional(),
})

export type VerifyRequest = z.infer<typeof VerifyRequestSchema>

export const ApiKeyParamsSchema = ApiKeySchema
export const ApiSecretParamsSchema = ApiSecretSchema
export const FormatParamsSchema = z.enum(['json', 'xml'])

export const postCheckFormatHandler = defineHandler({
  param: z.object({ format: z.enum(['json', 'xml']) }),
  form: CheckRequestSchema,
  response: z.xor([CheckResponseSchema, CheckErrorResponseSchema]),
})

export const postControlFormatHandler = defineHandler({
  param: z.object({ format: z.enum(['json', 'xml']) }),
  form: ControlRequestSchema,
  response: z.xor([ControlResponseSchema, ControlErrorResponseSchema]),
})

export const postNetworkUnblockHandler = defineHandler({
  json: NetworkUnblockSchema,
  response: NetworkUnblockResponseOkSchema,
})

export const postPsd2FormatHandler = defineHandler({
  param: z.object({ format: z.enum(['json', 'xml']) }),
  form: z.object({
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
  response: z.xor([RequestResponseSchema, RequestErrorResponseSchema]),
})

export const getSearchFormatHandler = defineHandler({
  param: z.object({ format: z.enum(['json', 'xml']) }),
  query: z.object({
    api_key: ApiKeySchema,
    api_secret: ApiSecretSchema,
    request_id: z.string(),
    request_ids: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().meta({ examples: ['abcdef0123456789abcdef0123456789'] })).max(10),
      )
      .exactOptional(),
  }),
  response: z.xor([SearchResponseSchema, SearchErrorResponseSchema]),
})

export const postFormatHandler = defineHandler({
  param: z.object({ format: z.enum(['json', 'xml']) }),
  form: z.object({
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
  response: z.xor([RequestResponseSchema, RequestErrorResponseSchema]),
})
