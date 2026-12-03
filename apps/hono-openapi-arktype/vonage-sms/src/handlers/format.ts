import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ErrorSchema, ErrorXmlSchema, SMSSchema, SMSXmlSchema } from '../components'

export const formatHandler = new Hono().post(
  '/:format',
  describeRoute({
    description: 'Send an outbound SMS from your Vonage account',
    operationId: 'send-an-sms',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(type(SMSSchema).or(ErrorSchema)) },
          'text/xml': { schema: resolver(type(SMSXmlSchema).or(ErrorXmlSchema)) },
        },
        description: 'Success',
      },
    },
    summary: 'Send an SMS',
  }),
  validator('param', type({ format: "'json' | 'xml'" })),
  validator(
    'form',
    type({
      'account-ref?': type('string').describe(
        '**Advanced**: An optional string used to identify separate accounts using the SMS endpoint for billing purposes. To use this feature, please email [support@nexmo.com](mailto:support@nexmo.com)',
      ),
      api_key: type('string')
        .narrow((data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'))
        .describe('Your API key'),
      'api_secret?': type('string')
        .narrow((data, ctx) => [...data].length >= 6 || ctx.mustBe('at least 6 characters'))
        .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
        .describe('Your API secret. Required unless `sig` is provided'),
      'body?': type('string').describe(
        '**Advanced**: Hex encoded binary data. Depends on `type` parameter having the value `binary`.',
      ),
      'callback?': type('string').describe(
        '**Advanced**: The webhook endpoint the delivery receipt for this sms is sent to. This parameter overrides the webhook endpoint you set in Dashboard. Max 100 characters.',
      ),
      'client-ref?': type('string').describe(
        '**Advanced**: You can optionally include your own reference of up to 100 characters.',
      ),
      'content-id?': type('string').describe(
        '**Advanced**: A string parameter that satisfies regulatory requirements when sending an SMS to specific countries. For more information please refer to the [Country-Specific Outbound SMS Features](https://help.nexmo.com/hc/en-us/articles/115011781468)',
      ),
      'entity-id?': type('string').describe(
        '**Advanced**: A string parameter that satisfies regulatory requirements when sending an SMS to specific countries. For more information please refer to the [Country-Specific Outbound SMS Features](https://help.nexmo.com/hc/en-us/articles/115011781468)',
      ),
      from: type('string').describe(
        "The name or number the message should be sent from. Alphanumeric senderID's are not supported in all countries, see [Global Messaging](/messaging/sms/guides/global-messaging#country-specific-features) for more details. If alphanumeric, spaces will be ignored. Numbers are specified in E.164 format.",
      ),
      'message-class?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1 | 2 | 3')
        .describe('**Advanced**: The Data Coding Scheme value of the message'),
      'protocol-id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(
          '**Advanced**: The value of the [protocol identifier](https://en.wikipedia.org/wiki/GSM_03.40#Protocol_Identifier) to use. Ensure that the value is aligned with `udh`.',
        ),
      'sig?': type('string')
        .narrow((data, ctx) => [...data].length >= 16 || ctx.mustBe('at least 16 characters'))
        .narrow((data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters'))
        .describe(
          'The hash of the request parameters in alphabetical order, a timestamp and the signature secret. See [Signing Requests](/concepts/guides/signing-messages) for more details.',
        ),
      'status-report-req?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          '**Advanced**: Boolean indicating if you like to receive a [Delivery Receipt](/messaging/sms/building-blocks/receive-a-delivery-receipt).',
        ),
      'text?': type('string').describe(
        'The body of the message being sent. If your message contains characters that can be encoded according to the GSM Standard and Extended tables then you can set the `type` to `text`. If your message contains characters outside this range, then you will need to set the `type` to `unicode`.',
      ),
      to: type('string')
        .and(/\d{7,15}/)
        .narrow((data, ctx) => [...data].length >= 7 || ctx.mustBe('at least 7 characters'))
        .narrow((data, ctx) => [...data].length <= 15 || ctx.mustBe('at most 15 characters'))
        .describe(
          'The number that the message should be sent to. Numbers are specified in E.164 format.',
        ),
      'ttl?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 20000 & number.integer <= 604800000')
        .describe(
          '**Advanced**: The duration in milliseconds the delivery of an SMS will be attempted.§§ By default Vonage attempts delivery for 72 hours, however the maximum effective value depends on the operator and is typically 24 - 48 hours. We recommend this value should be kept at its default or at least 30 minutes.',
        ),
      'type?': type("'text' | 'binary' | 'unicode'").describe(
        '**Advanced**: The format of the message body',
      ),
      'udh?': type('string').describe(
        '**Advanced**: Your custom Hex encoded [User Data Header](https://en.wikipedia.org/wiki/User_Data_Header). Depends on `type` parameter having the value `binary`.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
