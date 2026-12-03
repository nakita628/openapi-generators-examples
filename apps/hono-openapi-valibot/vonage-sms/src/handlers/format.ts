import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ErrorSchema, ErrorXmlSchema, SMSSchema, SMSXmlSchema } from '../components'

export const formatHandler = new Hono().post(
  '/:format',
  describeRoute({
    description: 'Send an outbound SMS from your Vonage account',
    operationId: 'send-an-sms',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(v.union([SMSSchema, ErrorSchema])) },
          'text/xml': { schema: resolver(v.union([SMSXmlSchema, ErrorXmlSchema])) },
        },
        description: 'Success',
      },
    },
    summary: 'Send an SMS',
  }),
  validator(
    'param',
    v.object({
      format: v.pipe(
        v.optional(v.picklist(['json', 'xml']), 'json'),
        v.metadata({ examples: ['json'] }),
      ),
    }),
  ),
  validator(
    'form',
    v.object({
      'account-ref': v.optional(
        v.pipe(
          v.string(),
          v.description(
            '**Advanced**: An optional string used to identify separate accounts using the SMS endpoint for billing purposes. To use this feature, please email [support@nexmo.com](mailto:support@nexmo.com)',
          ),
          v.metadata({ examples: ['customer1234'] }),
        ),
      ),
      api_key: v.pipe(
        v.pipe(v.string(), v.codePoints(8)),
        v.description('Your API key'),
        v.metadata({ examples: ['abcd1234'] }),
      ),
      api_secret: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(6), v.maxCodePoints(32)),
          v.description('Your API secret. Required unless `sig` is provided'),
          v.metadata({ examples: ['abcdef0123456789'] }),
        ),
      ),
      body: v.optional(
        v.pipe(
          v.string(),
          v.description(
            '**Advanced**: Hex encoded binary data. Depends on `type` parameter having the value `binary`.',
          ),
          v.metadata({ examples: ['0011223344556677'] }),
        ),
      ),
      callback: v.optional(
        v.pipe(
          v.string(),
          v.description(
            '**Advanced**: The webhook endpoint the delivery receipt for this sms is sent to. This parameter overrides the webhook endpoint you set in Dashboard. Max 100 characters.',
          ),
          v.metadata({ examples: ['https://example.com/sms-dlr'] }),
        ),
      ),
      'client-ref': v.optional(
        v.pipe(
          v.string(),
          v.description(
            '**Advanced**: You can optionally include your own reference of up to 100 characters.',
          ),
          v.metadata({ examples: ['my-personal-reference'] }),
        ),
      ),
      'content-id': v.optional(
        v.pipe(
          v.string(),
          v.description(
            '**Advanced**: A string parameter that satisfies regulatory requirements when sending an SMS to specific countries. For more information please refer to the [Country-Specific Outbound SMS Features](https://help.nexmo.com/hc/en-us/articles/115011781468)',
          ),
          v.metadata({ examples: ['1107457532145798767'] }),
        ),
      ),
      'entity-id': v.optional(
        v.pipe(
          v.string(),
          v.description(
            '**Advanced**: A string parameter that satisfies regulatory requirements when sending an SMS to specific countries. For more information please refer to the [Country-Specific Outbound SMS Features](https://help.nexmo.com/hc/en-us/articles/115011781468)',
          ),
          v.metadata({ examples: ['1101456324675322134'] }),
        ),
      ),
      from: v.pipe(
        v.string(),
        v.description(
          "The name or number the message should be sent from. Alphanumeric senderID's are not supported in all countries, see [Global Messaging](/messaging/sms/guides/global-messaging#country-specific-features) for more details. If alphanumeric, spaces will be ignored. Numbers are specified in E.164 format.",
        ),
        v.metadata({ examples: ['AcmeInc'] }),
      ),
      'message-class': v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', enum: [0, 1, 2, 3] }),
            v.transform((input) => Number(input)),
            v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3)]),
          ),
          v.description('**Advanced**: The Data Coding Scheme value of the message'),
        ),
      ),
      'protocol-id': v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description(
            '**Advanced**: The value of the [protocol identifier](https://en.wikipedia.org/wiki/GSM_03.40#Protocol_Identifier) to use. Ensure that the value is aligned with `udh`.',
          ),
          v.metadata({ examples: [127] }),
        ),
      ),
      sig: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(16), v.maxCodePoints(60)),
          v.description(
            'The hash of the request parameters in alphabetical order, a timestamp and the signature secret. See [Signing Requests](/concepts/guides/signing-messages) for more details.',
          ),
        ),
      ),
      'status-report-req': v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        v.description(
          '**Advanced**: Boolean indicating if you like to receive a [Delivery Receipt](/messaging/sms/building-blocks/receive-a-delivery-receipt).',
        ),
        v.metadata({ examples: [false] }),
      ),
      text: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The body of the message being sent. If your message contains characters that can be encoded according to the GSM Standard and Extended tables then you can set the `type` to `text`. If your message contains characters outside this range, then you will need to set the `type` to `unicode`.',
          ),
          v.metadata({ examples: ['Hello World!'] }),
        ),
      ),
      to: v.pipe(
        v.pipe(v.string(), v.regex(/\d{7,15}/), v.minCodePoints(7), v.maxCodePoints(15)),
        v.description(
          'The number that the message should be sent to. Numbers are specified in E.164 format.',
        ),
        v.metadata({ examples: ['447700900000'] }),
      ),
      ttl: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 20000, maximum: 604800000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(20000),
            v.maxValue(604800000),
          ),
          '259200000',
        ),
        v.description(
          '**Advanced**: The duration in milliseconds the delivery of an SMS will be attempted.§§ By default Vonage attempts delivery for 72 hours, however the maximum effective value depends on the operator and is typically 24 - 48 hours. We recommend this value should be kept at its default or at least 30 minutes.',
        ),
        v.metadata({ examples: [900000], default: 259200000 }),
      ),
      type: v.pipe(
        v.optional(v.picklist(['text', 'binary', 'unicode']), 'text'),
        v.description('**Advanced**: The format of the message body'),
        v.metadata({ examples: ['text'] }),
      ),
      udh: v.optional(
        v.pipe(
          v.string(),
          v.description(
            '**Advanced**: Your custom Hex encoded [User Data Header](https://en.wikipedia.org/wiki/User_Data_Header). Depends on `type` parameter having the value `binary`.',
          ),
          v.metadata({ examples: ['06050415811581'] }),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
