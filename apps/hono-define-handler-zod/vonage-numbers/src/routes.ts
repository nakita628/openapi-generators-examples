import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AccountUnauthorizedSchema = z.object({
  'error-code': z
    .string()
    .meta({
      description: 'The status code of the response. `200` indicates a successful request.',
      examples: ['401'],
    })
    .exactOptional(),
  'error-code-label': z
    .string()
    .meta({ description: 'The status code description', examples: ['authentication failed'] })
    .exactOptional(),
})

export type AccountUnauthorized = z.infer<typeof AccountUnauthorizedSchema>

export const CountrySchema = z
  .string()
  .length(2)
  .meta({
    description: 'The two character country code in ISO 3166-1 alpha-2 format',
    examples: ['GB'],
  })

export type Country = z.infer<typeof CountrySchema>

export const AvailablenumberSchema = z.object({
  cost: z
    .string()
    .meta({ description: 'The monthly rental cost for this number, in Euros', examples: ['1.25'] })
    .exactOptional(),
  country: CountrySchema.exactOptional(),
  features: z
    .array(z.string())
    .meta({
      description:
        'The capabilities of the number: `SMS` or `VOICE` or `SMS,VOICE` or `SMS,MMS` or `VOICE,MMS` or `SMS,MMS,VOICE`',
      examples: [['VOICE', 'SMS', 'MMS']],
    })
    .exactOptional(),
  msisdn: z
    .string()
    .meta({ description: 'An available inbound virtual number.', examples: ['447700900000'] })
    .exactOptional(),
  type: z
    .string()
    .meta({
      description: 'The type of number: `landline`, `landline-toll-free` or `mobile-lvn`',
      examples: ['mobile-lvn'],
    })
    .exactOptional(),
})

export type Availablenumber = z.infer<typeof AvailablenumberSchema>

export const AvailableNumbersSchema = z.object({
  count: z
    .int()
    .meta({ description: 'The total amount of numbers available in the pool.', examples: [1234] })
    .exactOptional(),
  numbers: z
    .array(AvailablenumberSchema)
    .meta({ description: 'A paginated array of available numbers and their details.' })
    .exactOptional(),
})

export type AvailableNumbers = z.infer<typeof AvailableNumbersSchema>

export const OwnednumberSchema = z.object({
  country: CountrySchema.exactOptional(),
  features: z
    .array(z.string())
    .meta({
      description:
        'The capabilities of the number: `SMS` or `VOICE` or `SMS,VOICE` or `SMS,MMS` or `VOICE,MMS` or `SMS,MMS,VOICE`',
      examples: [['VOICE', 'SMS', 'MMS']],
    })
    .exactOptional(),
  messagesCallbackType: z
    .string()
    .meta({ description: 'The messages webhook type: always `app`', examples: ['app'] })
    .exactOptional(),
  messagesCallbackValue: z
    .string()
    .meta({ description: 'An Application ID', examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'] })
    .exactOptional(),
  moHttpUrl: z
    .url()
    .meta({
      description: 'The URL of the webhook endpoint that handles inbound messages',
      examples: ['https://example.com/webhooks/inbound-sms'],
    })
    .exactOptional(),
  msisdn: z
    .string()
    .meta({ description: 'An available inbound virtual number.', examples: ['447700900000'] })
    .exactOptional(),
  type: z
    .string()
    .meta({
      description: 'The type of number: `landline`, `landline-toll-free` or `mobile-lvn`',
      examples: ['mobile-lvn'],
    })
    .exactOptional(),
  voiceCallbackType: z
    .string()
    .meta({ description: 'The voice webhook type: `sip`, `tel`, or `app`', examples: ['app'] })
    .exactOptional(),
  voiceCallbackValue: z
    .string()
    .meta({
      description: 'A SIP URI, telephone number or Application ID',
      examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'],
    })
    .exactOptional(),
})

export type Ownednumber = z.infer<typeof OwnednumberSchema>

export const InboundNumbersSchema = z.object({
  count: z
    .int()
    .meta({ description: 'The total amount of numbers owned by the account', examples: [1] })
    .exactOptional(),
  numbers: z
    .array(OwnednumberSchema)
    .meta({ description: 'A paginated array of numbers and their details' })
    .exactOptional(),
})

export type InboundNumbers = z.infer<typeof InboundNumbersSchema>

export const NumberDetailsSchema = z.object({
  country: CountrySchema,
  msisdn: z
    .string()
    .meta({ description: 'An available inbound virtual number.', examples: ['447700900000'] }),
  target_api_key: z
    .string()
    .meta({
      description:
        'If you’d like to perform an action on a subaccount, provide the `api_key` of that account here. If you’d like to perform an action on your own account, you do not need to provide this field.',
      examples: ['1a2345b7'],
    })
    .exactOptional(),
})

export type NumberDetails = z.infer<typeof NumberDetailsSchema>

export const NumberDetailsUpdateSchema = z.object({
  app_id: z
    .string()
    .meta({
      description: 'The Application that will handle inbound traffic to this number.',
      examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789abc'],
    })
    .exactOptional(),
  country: CountrySchema,
  messagesCallbackType: z
    .literal('app')
    .meta({
      description:
        '<strong>DEPRECATED</strong> - We recommend that you use `app_id` instead.\n\nSpecifies the Messages webhook type (always `app`) associated with this\nnumber and must be used with the `messagesCallbackValue` parameter.\n',
      examples: ['app'],
      deprecated: true,
    })
    .exactOptional(),
  messagesCallbackValue: z
    .string()
    .meta({
      description:
        '<strong>DEPRECATED</strong> - We recommend that you use `app_id` instead.\n\nSpecifies the Application ID of your Messages application.\nIt must be used with the `messagesCallbackType` parameter.\n',
      examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'],
      deprecated: true,
    })
    .exactOptional(),
  moHttpUrl: z
    .string()
    .meta({
      description:
        "An URL-encoded URI to the webhook endpoint that handles inbound messages. Your webhook endpoint must be active before you make this request. Vonage makes a `GET` request to the endpoint and checks that it returns a `200 OK` response. Set this parameter's value to an empty string to remove the webhook.",
      examples: ['https://example.com/webhooks/inbound-sms'],
    })
    .exactOptional(),
  moSmppSysType: z
    .string()
    .meta({ description: 'The associated system type for your SMPP client', examples: ['inbound'] })
    .exactOptional(),
  msisdn: z
    .string()
    .meta({ description: 'An available inbound virtual number.', examples: ['447700900000'] }),
  voiceCallbackType: z
    .enum(['sip', 'tel', 'app'])
    .meta({
      description:
        'Specify whether inbound voice calls on your number are forwarded\nto a SIP or a telephone number.  This must be used with the\n`voiceCallbackValue` parameter. If set, `sip` or `tel` are\nprioritized over the Voice capability in your Application.\n\n*Note: The `app` value is deprecated and will be removed in future.*\n',
      examples: ['tel'],
    })
    .exactOptional(),
  voiceCallbackValue: z
    .string()
    .meta({
      description:
        'A SIP URI or telephone number. Must be used with the `voiceCallbackType` parameter.',
      examples: ['447700900000'],
    })
    .exactOptional(),
  voiceStatusCallback: z
    .string()
    .meta({
      description: 'A webhook URI for Vonage to send a request to when a call ends',
      examples: ['https://example.com/webhooks/status'],
    })
    .exactOptional(),
})

export type NumberDetailsUpdate = z.infer<typeof NumberDetailsUpdateSchema>

export const ResponseSchema = z.object({
  'error-code': z
    .string()
    .meta({
      description: 'The status code of the response. `200` indicates a successful request.',
      examples: ['200'],
    })
    .exactOptional(),
  'error-code-label': z
    .string()
    .meta({ description: 'The status code description', examples: ['success'] })
    .exactOptional(),
})

export type Response = z.infer<typeof ResponseSchema>

export const Response420Schema = z.object({
  'error-code': z
    .string()
    .meta({
      description: 'The status code of the response. `200` indicates a successful request.',
      examples: ['420'],
    })
    .exactOptional(),
  'error-code-label': z
    .string()
    .meta({
      description:
        'More detail about what happened. For example you may need to request the number via the dashboard, or you may already own this number.',
      examples: [
        'Numbers from this country can be requested from the Dashboard (https://dashboard.nexmo.com/buy-numbers) as they require a valid local address to be provided before being purchased.',
      ],
    })
    .exactOptional(),
})

export type Response420 = z.infer<typeof Response420Schema>

export const UnauthorizedSchema = z.object({
  'error-code': z
    .string()
    .meta({
      description: 'The status code of the response. `200` indicates a successful request.',
      examples: ['401'],
    })
    .exactOptional(),
  'error-code-label': z
    .string()
    .meta({ description: 'The status code description', examples: ['authentication failed'] })
    .exactOptional(),
})

export type Unauthorized = z.infer<typeof UnauthorizedSchema>

export const ApplicationIdParamsSchema = z.string()
export const CountryParamsSchema = CountrySchema
export const HasApplicationParamsSchema = z.stringbool()
export const IndexParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  )
  .default(1)
export const MsisdnParamsSchema = z.string()
export const PatternParamsSchema = z.string()
export const SearchPatternParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.union([z.literal(0), z.literal(1), z.literal(2)]),
  )
  .default(0)
export const SizeParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int().max(100),
  )
  .default(10)
export const TypeParamsSchema = z.enum(['landline', 'mobile-lvn', 'landline-toll-free'])

export const ApiKeySecurityScheme = {
  description:
    'You can find your API key in the [developer dashboard](https://dashboard.nexmo.com)',
  in: 'query',
  name: 'api_key',
  type: 'apiKey',
}
export const ApiSecretSecurityScheme = {
  description:
    'You can find your API secret in the [developer dashboard](https://dashboard.nexmo.com)',
  in: 'query',
  name: 'api_secret',
  type: 'apiKey',
}

export const getAccountNumbersHandler = defineHandler({
  query: z.object({
    application_id: z.string().exactOptional(),
    has_application: z.stringbool().exactOptional(),
    country: CountrySchema.exactOptional(),
    pattern: z.string().exactOptional(),
    search_pattern: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([z.literal(0), z.literal(1), z.literal(2)]),
      )
      .default(0)
      .exactOptional(),
    size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(100),
      )
      .default(10)
      .exactOptional(),
    index: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(1)
      .exactOptional(),
  }),
  response: InboundNumbersSchema,
})

export const postNumberBuyHandler = defineHandler({
  form: NumberDetailsSchema,
  response: ResponseSchema,
})

export const postNumberCancelHandler = defineHandler({
  form: NumberDetailsSchema,
  response: ResponseSchema,
})

export const getNumberSearchHandler = defineHandler({
  query: z.object({
    country: CountrySchema,
    type: z.enum(['landline', 'mobile-lvn', 'landline-toll-free']).exactOptional(),
    pattern: z.string().exactOptional(),
    search_pattern: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([z.literal(0), z.literal(1), z.literal(2)]),
      )
      .default(0)
      .exactOptional(),
    features: z
      .enum(['SMS', 'VOICE', 'SMS,VOICE', 'MMS', 'SMS,MMS', 'VOICE,MMS', 'SMS,MMS,VOICE'])
      .exactOptional(),
    size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(100),
      )
      .default(10)
      .exactOptional(),
    index: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(1)
      .exactOptional(),
  }),
  response: AvailableNumbersSchema,
})

export const postNumberUpdateHandler = defineHandler({
  form: NumberDetailsUpdateSchema,
  response: ResponseSchema,
})
