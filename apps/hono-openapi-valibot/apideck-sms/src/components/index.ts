import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const BadRequestResponseSchema = v.pipe(
  v.partial(
    v.object({
      detail: v.pipe(
        v.union([
          v.pipe(v.string(), v.metadata({ examples: ['Missing property foobar'] })),
          v.pipe(v.object({}), v.metadata({ examples: [{ missing: [{ foobar: 'required' }] }] })),
        ]),
        v.description(
          'Contains parameter or domain specific information related to the error and why it occurred.',
        ),
      ),
      error: v.pipe(
        v.string(),
        v.description(
          'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
        ),
        v.metadata({ examples: ['Bad Request'] }),
      ),
      message: v.pipe(
        v.string(),
        v.description('A human-readable message providing more details about the error.'),
        v.metadata({ examples: ['Invalid Params'] }),
      ),
      ref: v.pipe(
        v.string(),
        v.description('Link to documentation of error type'),
        v.metadata({ examples: ['https://developers.apideck.com/errors#requestvalidationerror'] }),
      ),
      status_code: v.pipe(
        v.number(),
        v.description('HTTP status code'),
        v.metadata({ examples: [400] }),
      ),
      type_name: v.pipe(
        v.string(),
        v.description('The type of error returned'),
        v.metadata({ examples: ['RequestValidationError'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'BadRequestResponse' }),
)

export type BadRequestResponse = v.InferOutput<typeof BadRequestResponseSchema>

export const UnifiedIdSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The unique identifier of the resource'),
      v.metadata({ examples: ['12345'], readOnly: true }),
    ),
  }),
  v.metadata({ ref: 'UnifiedId' }),
)

export type UnifiedId = v.InferOutput<typeof UnifiedIdSchema>

export const CreateMessageResponseSchema = v.pipe(
  v.object({
    data: UnifiedIdSchema,
    operation: v.pipe(
      v.string(),
      v.description('Operation performed'),
      v.metadata({ examples: ['add'] }),
    ),
    resource: v.pipe(
      v.string(),
      v.description('Unified API resource name'),
      v.metadata({ examples: ['Messages'] }),
    ),
    service: v.pipe(
      v.string(),
      v.description('Apideck ID of service provider'),
      v.metadata({ examples: ['twilio'] }),
    ),
    status: v.pipe(
      v.string(),
      v.description('HTTP Response Status'),
      v.metadata({ examples: ['OK'] }),
    ),
    status_code: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('HTTP Response Status Code'),
      v.metadata({ examples: [200] }),
    ),
  }),
  v.metadata({ ref: 'CreateMessageResponse' }),
)

export type CreateMessageResponse = v.InferOutput<typeof CreateMessageResponseSchema>

export const CurrencySchema = v.pipe(
  v.pipe(
    v.nullable(
      v.picklist([
        'UNKNOWN_CURRENCY',
        'AED',
        'AFN',
        'ALL',
        'AMD',
        'ANG',
        'AOA',
        'ARS',
        'AUD',
        'AWG',
        'AZN',
        'BAM',
        'BBD',
        'BDT',
        'BGN',
        'BHD',
        'BIF',
        'BMD',
        'BND',
        'BOB',
        'BOV',
        'BRL',
        'BSD',
        'BTN',
        'BWP',
        'BYR',
        'BZD',
        'CAD',
        'CDF',
        'CHE',
        'CHF',
        'CHW',
        'CLF',
        'CLP',
        'CNY',
        'COP',
        'COU',
        'CRC',
        'CUC',
        'CUP',
        'CVE',
        'CZK',
        'DJF',
        'DKK',
        'DOP',
        'DZD',
        'EGP',
        'ERN',
        'ETB',
        'EUR',
        'FJD',
        'FKP',
        'GBP',
        'GEL',
        'GHS',
        'GIP',
        'GMD',
        'GNF',
        'GTQ',
        'GYD',
        'HKD',
        'HNL',
        'HRK',
        'HTG',
        'HUF',
        'IDR',
        'ILS',
        'INR',
        'IQD',
        'IRR',
        'ISK',
        'JMD',
        'JOD',
        'JPY',
        'KES',
        'KGS',
        'KHR',
        'KMF',
        'KPW',
        'KRW',
        'KWD',
        'KYD',
        'KZT',
        'LAK',
        'LBP',
        'LKR',
        'LRD',
        'LSL',
        'LTL',
        'LVL',
        'LYD',
        'MAD',
        'MDL',
        'MGA',
        'MKD',
        'MMK',
        'MNT',
        'MOP',
        'MRO',
        'MUR',
        'MVR',
        'MWK',
        'MXN',
        'MXV',
        'MYR',
        'MZN',
        'NAD',
        'NGN',
        'NIO',
        'NOK',
        'NPR',
        'NZD',
        'OMR',
        'PAB',
        'PEN',
        'PGK',
        'PHP',
        'PKR',
        'PLN',
        'PYG',
        'QAR',
        'RON',
        'RSD',
        'RUB',
        'RWF',
        'SAR',
        'SBD',
        'SCR',
        'SDG',
        'SEK',
        'SGD',
        'SHP',
        'SLL',
        'SOS',
        'SRD',
        'SSP',
        'STD',
        'SVC',
        'SYP',
        'SZL',
        'THB',
        'TJS',
        'TMT',
        'TND',
        'TOP',
        'TRC',
        'TRY',
        'TTD',
        'TWD',
        'TZS',
        'UAH',
        'UGX',
        'USD',
        'USN',
        'USS',
        'UYI',
        'UYU',
        'UZS',
        'VEF',
        'VND',
        'VUV',
        'WST',
        'XAF',
        'XAG',
        'XAU',
        'XBA',
        'XBB',
        'XBC',
        'XBD',
        'XCD',
        'XDR',
        'XOF',
        'XPD',
        'XPF',
        'XPT',
        'XTS',
        'XXX',
        'YER',
        'ZAR',
        'ZMK',
        'ZMW',
        'BTC',
        'ETH',
      ]),
    ),
    v.description(
      'Indicates the associated currency for an amount of money. Values correspond to [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217).',
    ),
    v.metadata({ examples: ['USD'] }),
  ),
  v.metadata({ ref: 'Currency' }),
)

export type Currency = v.InferOutput<typeof CurrencySchema>

export const CustomFieldSchema = v.pipe(
  v.strictObject({
    description: v.optional(
      v.pipe(
        v.string(),
        v.description('More information about the custom field'),
        v.metadata({ examples: ['Employee Level'] }),
      ),
    ),
    id: v.pipe(v.string(), v.metadata({ examples: ['2389328923893298'] })),
    name: v.optional(
      v.pipe(
        v.string(),
        v.description('Name of the custom field.'),
        v.metadata({ examples: ['employee_level'] }),
      ),
    ),
    value: v.optional(
      v.union([
        v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Uses Salesforce and Marketo'] })),
        v.pipe(v.nullable(v.number()), v.metadata({ examples: [10] })),
        v.pipe(v.nullable(v.boolean()), v.metadata({ examples: [true] })),
        v.array(v.string()),
      ]),
    ),
  }),
  v.metadata({ ref: 'CustomField' }),
)

export type CustomField = v.InferOutput<typeof CustomFieldSchema>

export const DeleteMessageResponseSchema = v.pipe(
  v.object({
    data: UnifiedIdSchema,
    operation: v.pipe(
      v.string(),
      v.description('Operation performed'),
      v.metadata({ examples: ['delete'] }),
    ),
    resource: v.pipe(
      v.string(),
      v.description('Unified API resource name'),
      v.metadata({ examples: ['Messages'] }),
    ),
    service: v.pipe(
      v.string(),
      v.description('Apideck ID of service provider'),
      v.metadata({ examples: ['twilio'] }),
    ),
    status: v.pipe(
      v.string(),
      v.description('HTTP Response Status'),
      v.metadata({ examples: ['OK'] }),
    ),
    status_code: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('HTTP Response Status Code'),
      v.metadata({ examples: [200] }),
    ),
  }),
  v.metadata({ ref: 'DeleteMessageResponse' }),
)

export type DeleteMessageResponse = v.InferOutput<typeof DeleteMessageResponseSchema>

export const EmailSchema = v.pipe(
  v.strictObject({
    email: v.pipe(
      v.pipe(v.string(), v.email(), v.minCodePoints(1)),
      v.metadata({ examples: ['elon@musk.com'] }),
    ),
    id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['123'] }))),
    type: v.optional(
      v.pipe(
        v.picklist(['primary', 'secondary', 'work', 'personal', 'billing', 'other']),
        v.metadata({ examples: ['primary'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'Email' }),
)

export type Email = v.InferOutput<typeof EmailSchema>

export const MessageSchema = v.pipe(
  v.strictObject({
    body: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(1600)),
      v.description('The message text.'),
      v.metadata({ examples: ['Hi! How are you doing?'] }),
    ),
    created_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time when the object was created.'),
        v.metadata({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
      ),
    ),
    created_by: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('The user who created the object.'),
        v.metadata({ examples: ['12345'], readOnly: true }),
      ),
    ),
    direction: v.optional(
      v.pipe(
        v.picklist(['inbound', 'outbound-api', 'outbound-call', 'outbound-reply', 'unknown']),
        v.description('The direction of the message.'),
        v.metadata({ examples: ['outbound-api'], readOnly: true }),
      ),
    ),
    error: v.optional(
      v.pipe(
        v.partial(
          v.object({
            code: v.pipe(
              v.string(),
              v.description(
                'The error_code provides more information about the failure. If the message was successful, this value is null',
              ),
              v.metadata({ examples: ['X1'], readOnly: true }),
            ),
            message: v.pipe(
              v.string(),
              v.metadata({ examples: ['Something went wrong'], readOnly: true }),
            ),
          }),
        ),
        v.description('The error returned if your message status is failed or undelivered.'),
        v.metadata({ examples: [{ code: 'X1', message: 'Something went wrong' }], readOnly: true }),
      ),
    ),
    from: v.pipe(
      v.string(),
      v.description('The phone number that initiated the message.'),
      v.metadata({ examples: ['+15017122661'] }),
    ),
    id: v.optional(
      v.pipe(
        v.string(),
        v.description('A unique identifier for an object.'),
        v.metadata({ examples: ['12345'], readOnly: true }),
      ),
    ),
    messaging_service_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The ID of the Messaging Service used with the message. In case of Plivo this links to the Powerpack ID.',
        ),
        v.metadata({ examples: ['123456'] }),
      ),
    ),
    number_of_media_files: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The number of media files associated with the message.'),
        v.metadata({ examples: [1], readOnly: true }),
      ),
    ),
    number_of_units: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The number of units that make up the complete message. Messages can be split up due to the constraints of the message size.',
        ),
        v.metadata({ examples: [1], readOnly: true }),
      ),
    ),
    price: v.optional(
      v.pipe(
        v.partial(
          v.object({
            currency: CurrencySchema,
            per_unit: v.pipe(
              v.string(),
              v.description(''),
              v.metadata({ examples: ['0.01'], readOnly: true }),
            ),
            total_amount: v.pipe(
              v.string(),
              v.description(''),
              v.metadata({ examples: ['0.01'], readOnly: true }),
            ),
          }),
        ),
        v.description('Price of the message.'),
        v.metadata({
          examples: [{ currency: 'USD', per_unit: '0.01', total_amount: '0.01' }],
          readOnly: true,
        }),
      ),
    ),
    reference: v.optional(
      v.pipe(
        v.string(),
        v.description('A client reference.'),
        v.metadata({ examples: ['CUST001'] }),
      ),
    ),
    scheduled_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The scheduled date and time of the message.'),
        v.metadata({ examples: ['2020-09-30T07:43:32.000Z'] }),
      ),
    ),
    sent_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time that the message was sent'),
        v.metadata({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
      ),
    ),
    status: v.optional(
      v.pipe(
        v.picklist([
          'accepted',
          'scheduled',
          'canceled',
          'queued',
          'sending',
          'sent',
          'failed',
          'delivered',
          'undelivered',
          'receiving',
          'received',
          'read',
        ]),
        v.description('Status of the delivery of the message.'),
        v.metadata({ examples: ['sent'], readOnly: true }),
      ),
    ),
    subject: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Picture'] }))),
    to: v.pipe(
      v.string(),
      v.description('The phone number that received the message.'),
      v.metadata({ examples: ['+15017122662'] }),
    ),
    type: v.optional(
      v.pipe(
        v.picklist(['sms', 'mms']),
        v.description('Set to sms for SMS messages and mms for MMS messages.'),
        v.metadata({ examples: ['sms'] }),
      ),
    ),
    updated_at: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('The date and time when the object was last updated.'),
        v.metadata({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
      ),
    ),
    updated_by: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('The user who last updated the object.'),
        v.metadata({ examples: ['12345'], readOnly: true }),
      ),
    ),
    webhook_url: v.optional(
      v.pipe(
        v.string(),
        v.description('Define a webhook to receive delivery notifications.'),
        v.metadata({
          examples: ['https://unify.apideck.com/webhook/webhooks/eyz329dkffdl4949/x/sms'],
        }),
      ),
    ),
  }),
  v.metadata({ ref: 'Message' }),
)

export type Message = v.InferOutput<typeof MessageSchema>

export const GetMessageResponseSchema = v.pipe(
  v.object({
    data: MessageSchema,
    operation: v.pipe(
      v.string(),
      v.description('Operation performed'),
      v.metadata({ examples: ['one'] }),
    ),
    resource: v.pipe(
      v.string(),
      v.description('Unified API resource name'),
      v.metadata({ examples: ['Messages'] }),
    ),
    service: v.pipe(
      v.string(),
      v.description('Apideck ID of service provider'),
      v.metadata({ examples: ['twilio'] }),
    ),
    status: v.pipe(
      v.string(),
      v.description('HTTP Response Status'),
      v.metadata({ examples: ['OK'] }),
    ),
    status_code: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('HTTP Response Status Code'),
      v.metadata({ examples: [200] }),
    ),
  }),
  v.metadata({ ref: 'GetMessageResponse' }),
)

export type GetMessageResponse = v.InferOutput<typeof GetMessageResponseSchema>

export const LinksSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        current: v.pipe(
          v.string(),
          v.description('Link to navigate to the current page through the API'),
          v.metadata({ examples: ['https://unify.apideck.com/crm/companies'] }),
        ),
        next: v.pipe(
          v.nullable(v.string()),
          v.description('Link to navigate to the previous page through the API'),
          v.metadata({
            examples: ['https://unify.apideck.com/crm/companies?cursor=em9oby1jcm06OnBhZ2U6OjM'],
          }),
        ),
        previous: v.pipe(
          v.nullable(v.string()),
          v.description('Link to navigate to the previous page through the API'),
          v.metadata({
            examples: ['https://unify.apideck.com/crm/companies?cursor=em9oby1jcm06OnBhZ2U6OjE%3D'],
          }),
        ),
      }),
    ),
    v.description('Links to navigate to previous or next pages through the API'),
  ),
  v.metadata({ ref: 'Links' }),
)

export type Links = v.InferOutput<typeof LinksSchema>

export const MetaSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        cursors: v.pipe(
          v.partial(
            v.object({
              current: v.pipe(
                v.nullable(v.string()),
                v.description('Cursor to navigate to the current page of results through the API'),
                v.metadata({ examples: ['em9oby1jcm06OnBhZ2U6OjI='] }),
              ),
              next: v.pipe(
                v.nullable(v.string()),
                v.description('Cursor to navigate to the next page of results through the API'),
                v.metadata({ examples: ['em9oby1jcm06OnBhZ2U6OjM='] }),
              ),
              previous: v.pipe(
                v.nullable(v.string()),
                v.description('Cursor to navigate to the previous page of results through the API'),
                v.metadata({ examples: ['em9oby1jcm06OnBhZ2U6OjE='] }),
              ),
            }),
          ),
          v.description('Cursors to navigate to previous or next pages through the API'),
        ),
        items_on_page: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Number of items returned in the data property of the response'),
          v.metadata({ examples: [50] }),
        ),
      }),
    ),
    v.description('Response metadata'),
  ),
  v.metadata({ ref: 'Meta' }),
)

export type Meta = v.InferOutput<typeof MetaSchema>

export const GetMessagesResponseSchema = v.pipe(
  v.object({
    data: v.array(MessageSchema),
    links: v.optional(LinksSchema),
    meta: v.optional(MetaSchema),
    operation: v.pipe(
      v.string(),
      v.description('Operation performed'),
      v.metadata({ examples: ['all'] }),
    ),
    resource: v.pipe(
      v.string(),
      v.description('Unified API resource name'),
      v.metadata({ examples: ['Messages'] }),
    ),
    service: v.pipe(
      v.string(),
      v.description('Apideck ID of service provider'),
      v.metadata({ examples: ['twilio'] }),
    ),
    status: v.pipe(
      v.string(),
      v.description('HTTP Response Status'),
      v.metadata({ examples: ['OK'] }),
    ),
    status_code: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('HTTP Response Status Code'),
      v.metadata({ examples: [200] }),
    ),
  }),
  v.metadata({ ref: 'GetMessagesResponse' }),
)

export type GetMessagesResponse = v.InferOutput<typeof GetMessagesResponseSchema>

export const NotFoundResponseSchema = v.pipe(
  v.partial(
    v.object({
      detail: v.pipe(
        v.union([
          v.pipe(v.string(), v.metadata({ examples: ["Could not find widget with id: '123'"] })),
          v.pipe(
            v.object({}),
            v.metadata({ examples: [{ not_found: { entity: 'widget', id: '123' } }] }),
          ),
        ]),
        v.description(
          'Contains parameter or domain specific information related to the error and why it occurred.',
        ),
      ),
      error: v.pipe(
        v.string(),
        v.description(
          'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
        ),
        v.metadata({ examples: ['Not Found'] }),
      ),
      message: v.pipe(
        v.string(),
        v.description('A human-readable message providing more details about the error.'),
        v.metadata({ examples: ['Unknown Widget'] }),
      ),
      ref: v.pipe(
        v.string(),
        v.description('Link to documentation of error type'),
        v.metadata({ examples: ['https://developers.apideck.com/errors#entitynotfounderror'] }),
      ),
      status_code: v.pipe(
        v.number(),
        v.description('HTTP status code'),
        v.metadata({ examples: [404] }),
      ),
      type_name: v.pipe(
        v.string(),
        v.description('The type of error returned'),
        v.metadata({ examples: ['EntityNotFoundError'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'NotFoundResponse' }),
)

export type NotFoundResponse = v.InferOutput<typeof NotFoundResponseSchema>

export const NotImplementedResponseSchema = v.pipe(
  v.partial(
    v.object({
      detail: v.pipe(
        v.union([
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                "Failed to retrieve Widget tokenUrl from 'components.securitySchemes.OAuth2.flows'",
              ],
            }),
          ),
          v.object({}),
        ]),
        v.description(
          'Contains parameter or domain specific information related to the error and why it occurred.',
        ),
      ),
      error: v.pipe(
        v.string(),
        v.description(
          'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
        ),
        v.metadata({ examples: ['Not Implemented'] }),
      ),
      message: v.pipe(
        v.string(),
        v.description('A human-readable message providing more details about the error.'),
        v.metadata({ examples: ['Unmapped Attribute'] }),
      ),
      ref: v.pipe(
        v.string(),
        v.description('Link to documentation of error type'),
        v.metadata({ examples: ['https://developers.apideck.com/errors#mappingerror'] }),
      ),
      status_code: v.pipe(
        v.number(),
        v.description('HTTP status code'),
        v.metadata({ examples: [501] }),
      ),
      type_name: v.pipe(
        v.string(),
        v.description('The type of error returned'),
        v.metadata({ examples: ['MappingError'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'NotImplementedResponse' }),
)

export type NotImplementedResponse = v.InferOutput<typeof NotImplementedResponseSchema>

export const PaymentRequiredResponseSchema = v.pipe(
  v.partial(
    v.object({
      detail: v.pipe(
        v.string(),
        v.description(
          'Contains parameter or domain specific information related to the error and why it occurred.',
        ),
        v.metadata({ examples: ['You have reached your limit of 2000'] }),
      ),
      error: v.pipe(
        v.string(),
        v.description(
          'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
        ),
        v.metadata({ examples: ['Payment Required'] }),
      ),
      message: v.pipe(
        v.string(),
        v.description('A human-readable message providing more details about the error.'),
        v.metadata({ examples: ['Request Limit Reached'] }),
      ),
      ref: v.pipe(
        v.string(),
        v.description('Link to documentation of error type'),
        v.metadata({ examples: ['https://developers.apideck.com/errors#requestlimiterror'] }),
      ),
      status_code: v.pipe(
        v.number(),
        v.description('HTTP status code'),
        v.metadata({ examples: [402] }),
      ),
      type_name: v.pipe(
        v.string(),
        v.description('The type of error returned'),
        v.metadata({ examples: ['RequestLimitError'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'PaymentRequiredResponse' }),
)

export type PaymentRequiredResponse = v.InferOutput<typeof PaymentRequiredResponseSchema>

export const TagsSchema = v.pipe(
  v.pipe(v.array(v.string()), v.metadata({ examples: [['New']] })),
  v.metadata({ ref: 'Tags' }),
)

export type Tags = v.InferOutput<typeof TagsSchema>

export const TooManyRequestsResponseSchema = v.pipe(
  v.partial(
    v.object({
      detail: v.partial(v.object({ context: v.string(), error: v.any() })),
      error: v.pipe(
        v.string(),
        v.description(
          'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 6585)',
        ),
        v.metadata({ examples: ['Too Many Requests'] }),
      ),
      message: v.pipe(
        v.string(),
        v.description('A human-readable message providing more details about the error.'),
        v.metadata({ examples: ['Connector Rate Limit Error'] }),
      ),
      ref: v.pipe(
        v.string(),
        v.description('Link to documentation of error type'),
        v.metadata({ examples: ['https://developers.apideck.com/errors#connectorratelimiterror'] }),
      ),
      status_code: v.pipe(
        v.number(),
        v.description('HTTP status code'),
        v.metadata({ examples: [429] }),
      ),
      type_name: v.pipe(
        v.string(),
        v.description('The type of error returned'),
        v.metadata({ examples: ['ConnectorRateLimitError'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'TooManyRequestsResponse' }),
)

export type TooManyRequestsResponse = v.InferOutput<typeof TooManyRequestsResponseSchema>

export const UnauthorizedResponseSchema = v.pipe(
  v.partial(
    v.object({
      detail: v.pipe(
        v.string(),
        v.description(
          'Contains parameter or domain specific information related to the error and why it occurred.',
        ),
        v.metadata({
          examples: ['Failed to generate valid JWT Session. Verify applicationId is correct'],
        }),
      ),
      error: v.pipe(
        v.string(),
        v.description(
          'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
        ),
        v.metadata({ examples: ['Unauthorized'] }),
      ),
      message: v.pipe(
        v.string(),
        v.description('A human-readable message providing more details about the error.'),
        v.metadata({ examples: ['Unauthorized Request'] }),
      ),
      ref: v.pipe(
        v.string(),
        v.description('Link to documentation of error type'),
        v.metadata({ examples: ['https://developers.apideck.com/errors#unauthorizederror'] }),
      ),
      status_code: v.pipe(
        v.number(),
        v.description('HTTP status code'),
        v.metadata({ examples: [401] }),
      ),
      type_name: v.pipe(
        v.string(),
        v.description('The type of error returned'),
        v.metadata({ examples: ['UnauthorizedError'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'UnauthorizedResponse' }),
)

export type UnauthorizedResponse = v.InferOutput<typeof UnauthorizedResponseSchema>

export const UnexpectedErrorResponseSchema = v.pipe(
  v.partial(
    v.object({
      detail: v.pipe(
        v.union([
          v.pipe(v.string(), v.metadata({ examples: ['Missing Header: x-apideck-consumer-id'] })),
          v.pipe(
            v.object({}),
            v.metadata({ examples: [{ missing: [{ 'x-apideck-consumer-id': 'required' }] }] }),
          ),
        ]),
        v.description(
          'Contains parameter or domain specific information related to the error and why it occurred.',
        ),
      ),
      error: v.pipe(
        v.string(),
        v.description(
          'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
        ),
        v.metadata({ examples: ['Bad Request'] }),
      ),
      message: v.pipe(
        v.string(),
        v.description('A human-readable message providing more details about the error.'),
        v.metadata({ examples: ['Invalid Params'] }),
      ),
      ref: v.pipe(
        v.string(),
        v.description('Link to documentation of error type'),
        v.metadata({ examples: ['https://developers.apideck.com/errors#unauthorizederror'] }),
      ),
      status_code: v.pipe(
        v.number(),
        v.description('HTTP status code'),
        v.metadata({ examples: [400] }),
      ),
      type_name: v.pipe(
        v.string(),
        v.description('The type of error returned'),
        v.metadata({ examples: ['RequestHeadersValidationError'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'UnexpectedErrorResponse' }),
)

export type UnexpectedErrorResponse = v.InferOutput<typeof UnexpectedErrorResponseSchema>

export const UnprocessableResponseSchema = v.pipe(
  v.partial(
    v.object({
      detail: v.pipe(
        v.string(),
        v.description(
          'Contains parameter or domain specific information related to the error and why it occurred.',
        ),
        v.metadata({
          examples: ['Unprocessable request, please verify your request headers and body.'],
        }),
      ),
      error: v.pipe(
        v.string(),
        v.description(
          'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
        ),
        v.metadata({ examples: ['Unprocessable Entity'] }),
      ),
      message: v.pipe(
        v.string(),
        v.description('A human-readable message providing more details about the error.'),
        v.metadata({ examples: ['Invalid State'] }),
      ),
      ref: v.pipe(
        v.string(),
        v.description('Link to documentation of error type'),
        v.metadata({ examples: ['https://developers.apideck.com/errors#invalidstateerror'] }),
      ),
      status_code: v.pipe(
        v.number(),
        v.description('HTTP status code'),
        v.metadata({ examples: [422] }),
      ),
      type_name: v.pipe(
        v.string(),
        v.description('The type of error returned'),
        v.metadata({ examples: ['InvalidStateError'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'UnprocessableResponse' }),
)

export type UnprocessableResponse = v.InferOutput<typeof UnprocessableResponseSchema>

export const UpdateMessageResponseSchema = v.pipe(
  v.object({
    data: UnifiedIdSchema,
    operation: v.pipe(
      v.string(),
      v.description('Operation performed'),
      v.metadata({ examples: ['update'] }),
    ),
    resource: v.pipe(
      v.string(),
      v.description('Unified API resource name'),
      v.metadata({ examples: ['Messages'] }),
    ),
    service: v.pipe(
      v.string(),
      v.description('Apideck ID of service provider'),
      v.metadata({ examples: ['twilio'] }),
    ),
    status: v.pipe(
      v.string(),
      v.description('HTTP Response Status'),
      v.metadata({ examples: ['OK'] }),
    ),
    status_code: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('HTTP Response Status Code'),
      v.metadata({ examples: [200] }),
    ),
  }),
  v.metadata({ ref: 'UpdateMessageResponse' }),
)

export type UpdateMessageResponse = v.InferOutput<typeof UpdateMessageResponseSchema>

export const ApplicationIdParamsSchema = resolver(v.string())
export const ConsumerIdParamsSchema = resolver(v.string())
export const CursorParamsSchema = resolver(v.nullable(v.string()))
export const FieldsParamsSchema = resolver(v.nullable(v.string()))
export const IdParamsSchema = resolver(v.string())
export const LimitParamsSchema = resolver(
  v.pipe(
    v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(200),
      ),
      '20',
    ),
    v.metadata({ default: 20 }),
  ),
)
export const RawParamsSchema = resolver(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
    'false',
  ),
)
export const ServiceIdParamsSchema = resolver(v.string())

export const ApiKeySecurityScheme = {
  description:
    'To use API you have to sign up and get your own API key. Unify API accounts have sandbox mode and live mode API keys. \nTo change modes just use the appropriate key to get a live or test object. You can find your API keys on the unify settings of your Apideck app.\nYour Apideck application_id can also be found on the same page.\n\nAuthenticate your API requests by including your test or live secret API key in the request header. \n\n- Bearer authorization header: `Authorization: Bearer <your-apideck-api-key>`\n- Application id header: `x-apideck-app-id: <your-apideck-app-id>`\n\nYou should use the public keys on the SDKs and the secret keys to authenticate API requests.\n\n**Do not share or include your secret API keys on client side code.** Your API keys carry significant privileges. Please ensure to keep them 100% secure and be sure to not share your secret API keys in areas that are publicly accessible like GitHub.\n\nLearn how to set the Authorization header inside Postman https://learning.postman.com/docs/postman/sending-api-requests/authorization/#api-key\n\nGo to Unify to grab your API KEY https://app.apideck.com/unify/api-keys\n',
  in: 'header',
  name: 'Authorization',
  type: 'apiKey',
}

export const BadRequestResponseResponse = {
  content: { 'application/json': { schema: resolver(BadRequestResponseSchema) } },
  description: 'Bad Request',
}
export const CreateMessageResponseResponse = {
  content: { 'application/json': { schema: resolver(CreateMessageResponseSchema) } },
  description: 'Messages',
}
export const DeleteMessageResponseResponse = {
  content: { 'application/json': { schema: resolver(DeleteMessageResponseSchema) } },
  description: 'Messages',
}
export const GetMessageResponseResponse = {
  content: { 'application/json': { schema: resolver(GetMessageResponseSchema) } },
  description: 'Messages',
}
export const GetMessagesResponseResponse = {
  content: { 'application/json': { schema: resolver(GetMessagesResponseSchema) } },
  description: 'Messages',
}
export const NotFoundResponseResponse = {
  content: { 'application/json': { schema: resolver(NotFoundResponseSchema) } },
  description: 'The specified resource was not found',
}
export const NotImplementedResponseResponse = {
  content: { 'application/json': { schema: resolver(NotImplementedResponseSchema) } },
  description: 'Not Implemented',
}
export const PaymentRequiredResponseResponse = {
  content: { 'application/json': { schema: resolver(PaymentRequiredResponseSchema) } },
  description: 'Payment Required',
}
export const TooManyRequestsResponseResponse = {
  content: { 'application/json': { schema: resolver(TooManyRequestsResponseSchema) } },
  description: 'Too Many Requests',
}
export const UnauthorizedResponseResponse = {
  content: { 'application/json': { schema: resolver(UnauthorizedResponseSchema) } },
  description: 'Unauthorized',
}
export const UnexpectedErrorResponseResponse = {
  content: { 'application/json': { schema: resolver(UnexpectedErrorResponseSchema) } },
  description: 'Unexpected error',
}
export const UnprocessableResponseResponse = {
  content: { 'application/json': { schema: resolver(UnprocessableResponseSchema) } },
  description: 'Unprocessable',
}
export const UpdateMessageResponseResponse = {
  content: { 'application/json': { schema: resolver(UpdateMessageResponseSchema) } },
  description: 'Messages',
}
