import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ErrorSchema, ErrorXmlSchema, SMSSchema, SMSXmlSchema } from '../components'

export const formatHandler = new Hono().post(
  '/:format',
  describeRoute({
    description: 'Send an outbound SMS from your Vonage account',
    operationId: 'send-an-sms',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(z.xor([SMSSchema, ErrorSchema])) },
          'text/xml': { schema: resolver(z.xor([SMSXmlSchema, ErrorXmlSchema])) },
        },
        description: 'Success',
      },
    },
    summary: 'Send an SMS',
  }),
  validator(
    'param',
    z.object({
      format: z
        .enum(['json', 'xml'])
        .default('json')
        .meta({ examples: ['json'] }),
    }),
  ),
  validator(
    'form',
    z.object({
      'account-ref': z
        .string()
        .meta({
          description:
            '**Advanced**: An optional string used to identify separate accounts using the SMS endpoint for billing purposes. To use this feature, please email [support@nexmo.com](mailto:support@nexmo.com)',
          examples: ['customer1234'],
        })
        .exactOptional(),
      api_key: z
        .string()
        .length(8)
        .meta({ description: 'Your API key', examples: ['abcd1234'] }),
      api_secret: z
        .string()
        .min(6)
        .max(32)
        .meta({
          description: 'Your API secret. Required unless `sig` is provided',
          examples: ['abcdef0123456789'],
        })
        .exactOptional(),
      body: z
        .string()
        .meta({
          description:
            '**Advanced**: Hex encoded binary data. Depends on `type` parameter having the value `binary`.',
          examples: ['0011223344556677'],
        })
        .exactOptional(),
      callback: z
        .string()
        .meta({
          description:
            '**Advanced**: The webhook endpoint the delivery receipt for this sms is sent to. This parameter overrides the webhook endpoint you set in Dashboard. Max 100 characters.',
          examples: ['https://example.com/sms-dlr'],
        })
        .exactOptional(),
      'client-ref': z
        .string()
        .meta({
          description:
            '**Advanced**: You can optionally include your own reference of up to 100 characters.',
          examples: ['my-personal-reference'],
        })
        .exactOptional(),
      'content-id': z
        .string()
        .meta({
          description:
            '**Advanced**: A string parameter that satisfies regulatory requirements when sending an SMS to specific countries. For more information please refer to the [Country-Specific Outbound SMS Features](https://help.nexmo.com/hc/en-us/articles/115011781468)',
          examples: ['1107457532145798767'],
        })
        .exactOptional(),
      'entity-id': z
        .string()
        .meta({
          description:
            '**Advanced**: A string parameter that satisfies regulatory requirements when sending an SMS to specific countries. For more information please refer to the [Country-Specific Outbound SMS Features](https://help.nexmo.com/hc/en-us/articles/115011781468)',
          examples: ['1101456324675322134'],
        })
        .exactOptional(),
      from: z
        .string()
        .meta({
          description:
            "The name or number the message should be sent from. Alphanumeric senderID's are not supported in all countries, see [Global Messaging](/messaging/sms/guides/global-messaging#country-specific-features) for more details. If alphanumeric, spaces will be ignored. Numbers are specified in E.164 format.",
          examples: ['AcmeInc'],
        }),
      'message-class': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3)]),
        )
        .meta({ description: '**Advanced**: The Data Coding Scheme value of the message' })
        .exactOptional(),
      'protocol-id': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({
          description:
            '**Advanced**: The value of the [protocol identifier](https://en.wikipedia.org/wiki/GSM_03.40#Protocol_Identifier) to use. Ensure that the value is aligned with `udh`.',
          examples: [127],
        })
        .exactOptional(),
      sig: z
        .string()
        .min(16)
        .max(60)
        .meta({
          description:
            'The hash of the request parameters in alphabetical order, a timestamp and the signature secret. See [Signing Requests](/concepts/guides/signing-messages) for more details.',
        })
        .exactOptional(),
      'status-report-req': z
        .stringbool()
        .default(true)
        .meta({
          description:
            '**Advanced**: Boolean indicating if you like to receive a [Delivery Receipt](/messaging/sms/building-blocks/receive-a-delivery-receipt).',
          examples: [false],
        })
        .exactOptional(),
      text: z
        .string()
        .meta({
          description:
            'The body of the message being sent. If your message contains characters that can be encoded according to the GSM Standard and Extended tables then you can set the `type` to `text`. If your message contains characters outside this range, then you will need to set the `type` to `unicode`.',
          examples: ['Hello World!'],
        })
        .exactOptional(),
      to: z
        .string()
        .regex(/\d{7,15}/)
        .min(7)
        .max(15)
        .meta({
          description:
            'The number that the message should be sent to. Numbers are specified in E.164 format.',
          examples: ['447700900000'],
        }),
      ttl: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(20000).max(604800000),
        )
        .default(259200000)
        .meta({
          description:
            '**Advanced**: The duration in milliseconds the delivery of an SMS will be attempted.§§ By default Vonage attempts delivery for 72 hours, however the maximum effective value depends on the operator and is typically 24 - 48 hours. We recommend this value should be kept at its default or at least 30 minutes.',
          examples: [900000],
        })
        .exactOptional(),
      type: z
        .enum(['text', 'binary', 'unicode'])
        .default('text')
        .meta({ description: '**Advanced**: The format of the message body', examples: ['text'] })
        .exactOptional(),
      udh: z
        .string()
        .meta({
          description:
            '**Advanced**: Your custom Hex encoded [User Data Header](https://en.wikipedia.org/wiki/User_Data_Header). Depends on `type` parameter having the value `binary`.',
          examples: ['06050415811581'],
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
