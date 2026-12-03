import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const RowVersionSchema = v.pipe(
  v.pipe(
    v.nullable(v.string()),
    v.description(
      'A binary value used to detect updates to a object and prevent data conflicts. It is incremented each time an update is made to the object.',
    ),
    v.metadata({ examples: ['1-12345'] }),
  ),
  v.metadata({ ref: 'RowVersion' }),
)

export type RowVersion = v.InferOutput<typeof RowVersionSchema>

export const AddressSchema = v.pipe(
  v.partial(
    v.strictObject({
      city: v.pipe(
        v.nullable(v.string()),
        v.description('Name of city.'),
        v.metadata({ examples: ['San Francisco'] }),
      ),
      contact_name: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Elon Musk'] })),
      country: v.pipe(
        v.nullable(v.string()),
        v.description('country code according to ISO 3166-1 alpha-2.'),
        v.metadata({ examples: ['US'] }),
      ),
      county: v.pipe(
        v.nullable(v.string()),
        v.description('Address field that holds a sublocality, such as a county'),
        v.metadata({ examples: ['Santa Clara'] }),
      ),
      email: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['elon@musk.com'] })),
      fax: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['122-111-1111'] })),
      id: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['123'] })),
      latitude: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['40.759211'] })),
      line1: v.pipe(
        v.nullable(v.string()),
        v.description('Line 1 of the address e.g. number, street, suite, apt #, etc.'),
        v.metadata({ examples: ['Main street'] }),
      ),
      line2: v.pipe(
        v.nullable(v.string()),
        v.description('Line 2 of the address'),
        v.metadata({ examples: ['apt #'] }),
      ),
      line3: v.pipe(
        v.nullable(v.string()),
        v.description('Line 3 of the address'),
        v.metadata({ examples: ['Suite #'] }),
      ),
      line4: v.pipe(
        v.nullable(v.string()),
        v.description('Line 4 of the address'),
        v.metadata({ examples: ['delivery instructions'] }),
      ),
      longitude: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['-73.984638'] })),
      name: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['HQ US'] })),
      phone_number: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['111-111-1111'] })),
      postal_code: v.pipe(
        v.nullable(v.string()),
        v.description('Zip code or equivalent.'),
        v.metadata({ examples: ['94104'] }),
      ),
      row_version: RowVersionSchema,
      salutation: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Mr'] })),
      state: v.pipe(
        v.nullable(v.string()),
        v.description('Name of state'),
        v.metadata({ examples: ['CA'] }),
      ),
      street_number: v.pipe(
        v.nullable(v.string()),
        v.description('Street number'),
        v.metadata({ examples: ['25'] }),
      ),
      string: v.pipe(
        v.nullable(v.string()),
        v.metadata({ examples: ['25 Spring Street, Blackburn, VIC 3130'] }),
      ),
      type: v.pipe(
        v.picklist(['primary', 'secondary', 'home', 'office', 'shipping', 'billing', 'other']),
        v.metadata({ examples: ['primary'] }),
      ),
      website: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['https://elonmusk.com'] })),
    }),
  ),
  v.metadata({ ref: 'Address' }),
)

export type Address = v.InferOutput<typeof AddressSchema>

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

export const BankAccountSchema = v.pipe(
  v.partial(
    v.strictObject({
      account_name: v.pipe(
        v.nullable(v.string()),
        v.description('The name which you used in opening your bank account.'),
        v.metadata({ examples: ['SPACEX LLC'] }),
      ),
      account_number: v.pipe(
        v.nullable(v.string()),
        v.description(
          'A bank account number is a number that is tied to your bank account. If you have several bank accounts, such as personal, joint, business (and so on), each account will have a different account number.',
        ),
        v.metadata({ examples: ['123465'] }),
      ),
      account_type: v.pipe(
        v.nullable(v.picklist(['bank_account', 'credit_card', 'other'])),
        v.description('The type of bank account.'),
        v.metadata({ examples: ['credit_card'] }),
      ),
      bank_code: v.pipe(
        v.nullable(v.string()),
        v.description(
          'A bank code is a code assigned by a central bank, a bank supervisory body or a Bankers Association in a country to all its licensed member banks or financial institutions.',
        ),
        v.metadata({ examples: ['BNH'] }),
      ),
      bic: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['AUDSCHGGXXX'] })),
      branch_identifier: v.pipe(
        v.nullable(v.string()),
        v.description(
          'A branch identifier is a unique identifier for a branch of a bank or financial institution.',
        ),
        v.metadata({ examples: ['001'] }),
      ),
      bsb_number: v.pipe(
        v.nullable(v.string()),
        v.description(
          'A BSB is a 6 digit numeric code used for identifying the branch of an Australian or New Zealand bank or financial institution.',
        ),
        v.metadata({ examples: ['062-001'] }),
      ),
      currency: CurrencySchema,
      iban: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['CH2989144532982975332'] })),
    }),
  ),
  v.metadata({ ref: 'BankAccount' }),
)

export type BankAccount = v.InferOutput<typeof BankAccountSchema>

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

export const CreateLeadResponseSchema = v.pipe(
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
      v.metadata({ examples: ['companies'] }),
    ),
    service: v.pipe(
      v.string(),
      v.description('Apideck ID of service provider'),
      v.metadata({ examples: ['zoho-crm'] }),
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
  v.metadata({ ref: 'CreateLeadResponse' }),
)

export type CreateLeadResponse = v.InferOutput<typeof CreateLeadResponseSchema>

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

export const DeleteLeadResponseSchema = v.pipe(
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
      v.metadata({ examples: ['companies'] }),
    ),
    service: v.pipe(
      v.string(),
      v.description('Apideck ID of service provider'),
      v.metadata({ examples: ['zoho-crm'] }),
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
  v.metadata({ ref: 'DeleteLeadResponse' }),
)

export type DeleteLeadResponse = v.InferOutput<typeof DeleteLeadResponseSchema>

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

export const PhoneNumberSchema = v.pipe(
  v.strictObject({
    area_code: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['323'] }))),
    country_code: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['1'] }))),
    extension: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['105'] }))),
    id: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['12345'] }))),
    number: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.metadata({ examples: ['111-111-1111'] }),
    ),
    type: v.optional(
      v.pipe(
        v.picklist([
          'primary',
          'secondary',
          'home',
          'work',
          'office',
          'mobile',
          'assistant',
          'fax',
          'direct-dial-in',
          'personal',
          'other',
        ]),
        v.metadata({ examples: ['primary'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'PhoneNumber' }),
)

export type PhoneNumber = v.InferOutput<typeof PhoneNumberSchema>

export const SocialLinkSchema = v.pipe(
  v.strictObject({
    id: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['12345'] }))),
    type: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['twitter'] }))),
    url: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.metadata({ examples: ['https://www.twitter.com/apideck-io'] }),
    ),
  }),
  v.metadata({ ref: 'SocialLink' }),
)

export type SocialLink = v.InferOutput<typeof SocialLinkSchema>

export const TagsSchema = v.pipe(
  v.pipe(v.array(v.string()), v.metadata({ examples: [['New']] })),
  v.metadata({ ref: 'Tags' }),
)

export type Tags = v.InferOutput<typeof TagsSchema>

export const WebsiteSchema = v.pipe(
  v.strictObject({
    id: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['12345'] }))),
    type: v.optional(
      v.pipe(
        v.picklist(['primary', 'secondary', 'work', 'personal', 'other']),
        v.metadata({ examples: ['primary'] }),
      ),
    ),
    url: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.metadata({ examples: ['http://example.com'] }),
    ),
  }),
  v.metadata({ ref: 'Website' }),
)

export type Website = v.InferOutput<typeof WebsiteSchema>

export const LeadSchema = v.pipe(
  v.strictObject({
    addresses: v.optional(v.array(AddressSchema)),
    company_id: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['2'] }))),
    company_name: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Spacex'] })),
    contact_id: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['2'] }))),
    created_at: v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true })),
    ),
    currency: v.optional(CurrencySchema),
    custom_fields: v.optional(v.array(CustomFieldSchema)),
    description: v.optional(
      v.pipe(v.nullable(v.string()), v.metadata({ examples: ['A thinker'] })),
    ),
    emails: v.optional(v.array(EmailSchema)),
    fax: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['+12129876543'] }))),
    first_name: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Elon'] }))),
    id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['12345'], readOnly: true }))),
    language: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('language code according to ISO 639-1. For the United States - EN'),
        v.metadata({ examples: ['EN'] }),
      ),
    ),
    last_name: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Musk'] }))),
    lead_source: v.optional(
      v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Cold Call'] })),
    ),
    monetary_amount: v.optional(v.pipe(v.nullable(v.number()), v.metadata({ examples: [75000] }))),
    name: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ examples: ['Elon Musk'] })),
    owner_id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['54321'] }))),
    phone_numbers: v.optional(v.array(PhoneNumberSchema)),
    prefix: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Sir'] }))),
    social_links: v.optional(v.array(SocialLinkSchema)),
    status: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['New'] }))),
    tags: v.optional(TagsSchema),
    title: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['CEO'] }))),
    updated_at: v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true })),
    ),
    websites: v.optional(v.array(WebsiteSchema)),
  }),
  v.metadata({ ref: 'Lead' }),
)

export type Lead = v.InferOutput<typeof LeadSchema>

export const GetLeadResponseSchema = v.pipe(
  v.object({
    data: LeadSchema,
    operation: v.pipe(
      v.string(),
      v.description('Operation performed'),
      v.metadata({ examples: ['one'] }),
    ),
    resource: v.pipe(
      v.string(),
      v.description('Unified API resource name'),
      v.metadata({ examples: ['companies'] }),
    ),
    service: v.pipe(
      v.string(),
      v.description('Apideck ID of service provider'),
      v.metadata({ examples: ['zoho-crm'] }),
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
  v.metadata({ ref: 'GetLeadResponse' }),
)

export type GetLeadResponse = v.InferOutput<typeof GetLeadResponseSchema>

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

export const GetLeadsResponseSchema = v.pipe(
  v.object({
    data: v.array(LeadSchema),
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
      v.metadata({ examples: ['companies'] }),
    ),
    service: v.pipe(
      v.string(),
      v.description('Apideck ID of service provider'),
      v.metadata({ examples: ['zoho-crm'] }),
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
  v.metadata({ ref: 'GetLeadsResponse' }),
)

export type GetLeadsResponse = v.InferOutput<typeof GetLeadsResponseSchema>

export const LeadEventTypeSchema = v.pipe(
  v.pipe(
    v.picklist(['*', 'lead.lead.created', 'lead.lead.updated', 'lead.lead.deleted']),
    v.metadata({ examples: ['lead.lead.created'] }),
  ),
  v.metadata({ ref: 'LeadEventType' }),
)

export type LeadEventType = v.InferOutput<typeof LeadEventTypeSchema>

export const LeadWebhookEventSchema = v.pipe(
  v.intersect([
    v.partial(
      v.object({
        entity_id: v.pipe(
          v.string(),
          v.description("The service provider's ID of the entity that triggered this event"),
          v.metadata({ examples: ['123456ASDF'] }),
        ),
        entity_type: v.pipe(
          v.string(),
          v.description('The type entity that triggered this event'),
          v.metadata({ examples: ['Company'] }),
        ),
        entity_url: v.pipe(
          v.string(),
          v.description('The url to retrieve entity detail.'),
          v.metadata({ examples: ['https://unify.apideck.com/crm/contacts/123456'] }),
        ),
        event_id: v.pipe(
          v.string(),
          v.description('Unique reference to this request event'),
          v.metadata({ examples: ['9755c355-56c3-4a2f-a2da-86ff4411fccb'] }),
        ),
        execution_attempt: v.pipe(
          v.number(),
          v.description('The current count this request event has been attempted'),
          v.metadata({ examples: [2] }),
        ),
        occurred_at: v.pipe(
          v.string(),
          v.description('ISO Datetime for when the original event occurred'),
          v.metadata({ examples: ['2021-10-01T03:14:55.419Z'] }),
        ),
        service_id: v.pipe(
          v.string(),
          v.description('Service provider identifier'),
          v.metadata({ examples: ['close'] }),
        ),
      }),
    ),
    v.partial(v.object({ event_type: LeadEventTypeSchema })),
  ]),
  v.metadata({ ref: 'LeadWebhookEvent' }),
)

export type LeadWebhookEvent = v.InferOutput<typeof LeadWebhookEventSchema>

export const LeadsFilterSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        email: v.pipe(
          v.string(),
          v.description('E-mail of the lead to filter on'),
          v.metadata({ examples: ['elon@tesla.com'] }),
        ),
        first_name: v.pipe(
          v.string(),
          v.description('First name of the lead to filter on'),
          v.metadata({ examples: ['Elon'] }),
        ),
        last_name: v.pipe(
          v.string(),
          v.description('Last name of the lead to filter on'),
          v.metadata({ examples: ['Musk'] }),
        ),
        name: v.pipe(
          v.string(),
          v.description('Name of the lead to filter on'),
          v.metadata({ examples: ['Elon Musk'] }),
        ),
      }),
    ),
    v.metadata({ examples: [{ email: 'elon@tesla.com', first_name: 'Elon', last_name: 'Musk' }] }),
  ),
  v.metadata({ ref: 'LeadsFilter' }),
)

export type LeadsFilter = v.InferOutput<typeof LeadsFilterSchema>

export const SortDirectionSchema = v.pipe(
  v.pipe(
    v.optional(v.picklist(['asc', 'desc']), 'asc'),
    v.description('The direction in which to sort the results'),
  ),
  v.metadata({ ref: 'SortDirection' }),
)

export type SortDirection = v.InferOutput<typeof SortDirectionSchema>

export const LeadsSortSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        by: v.pipe(
          v.picklist(['created_at', 'updated_at', 'name', 'first_name', 'last_name', 'email']),
          v.description('The field on which to sort the Leads'),
          v.metadata({ examples: ['created_at'] }),
        ),
        direction: SortDirectionSchema,
      }),
    ),
    v.metadata({ examples: [{ by: 'created_at', direction: 'desc' }] }),
  ),
  v.metadata({ ref: 'LeadsSort' }),
)

export type LeadsSort = v.InferOutput<typeof LeadsSortSchema>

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

export const UpdateLeadResponseSchema = v.pipe(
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
      v.metadata({ examples: ['companies'] }),
    ),
    service: v.pipe(
      v.string(),
      v.description('Apideck ID of service provider'),
      v.metadata({ examples: ['zoho-crm'] }),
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
  v.metadata({ ref: 'UpdateLeadResponse' }),
)

export type UpdateLeadResponse = v.InferOutput<typeof UpdateLeadResponseSchema>

export const ApplicationIdParamsSchema = resolver(v.string())
export const ConsumerIdParamsSchema = resolver(v.string())
export const CursorParamsSchema = resolver(v.nullable(v.string()))
export const FieldsParamsSchema = resolver(v.nullable(v.string()))
export const IdParamsSchema = resolver(v.string())
export const LeadsFilterParamsSchema = resolver(LeadsFilterSchema)
export const LeadsSortParamsSchema = resolver(LeadsSortSchema)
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
export const ApplicationIdSecurityScheme = {
  description: 'The ID of your Unify application',
  in: 'header',
  name: 'x-apideck-app-id',
  type: 'apiKey',
}
export const ConsumerIdSecurityScheme = {
  description: 'The ID of the consumer which you want to get or push data from',
  in: 'header',
  name: 'x-apideck-consumer-id',
  type: 'apiKey',
}

export const BadRequestResponseResponse = {
  content: { 'application/json': { schema: resolver(BadRequestResponseSchema) } },
  description: 'Bad Request',
}
export const CreateLeadResponseResponse = {
  content: { 'application/json': { schema: resolver(CreateLeadResponseSchema) } },
  description: 'Lead created',
}
export const DeleteLeadResponseResponse = {
  content: { 'application/json': { schema: resolver(DeleteLeadResponseSchema) } },
  description: 'Lead deleted',
}
export const GetLeadResponseResponse = {
  content: { 'application/json': { schema: resolver(GetLeadResponseSchema) } },
  description: 'Lead',
}
export const GetLeadsResponseResponse = {
  content: { 'application/json': { schema: resolver(GetLeadsResponseSchema) } },
  description: 'Leads',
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
export const UpdateLeadResponseResponse = {
  content: { 'application/json': { schema: resolver(UpdateLeadResponseSchema) } },
  description: 'Lead updated',
}
