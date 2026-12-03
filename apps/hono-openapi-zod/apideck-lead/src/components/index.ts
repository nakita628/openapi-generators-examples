import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const RowVersionSchema = z
  .string()
  .nullable()
  .meta({
    description:
      'A binary value used to detect updates to a object and prevent data conflicts. It is incremented each time an update is made to the object.',
    examples: ['1-12345'],
  })
  .meta({ ref: 'RowVersion' })

export type RowVersion = z.infer<typeof RowVersionSchema>

export const AddressSchema = z
  .strictObject({
    city: z
      .string()
      .nullable()
      .meta({ description: 'Name of city.', examples: ['San Francisco'] })
      .exactOptional(),
    contact_name: z
      .string()
      .nullable()
      .meta({ examples: ['Elon Musk'] })
      .exactOptional(),
    country: z
      .string()
      .nullable()
      .meta({ description: 'country code according to ISO 3166-1 alpha-2.', examples: ['US'] })
      .exactOptional(),
    county: z
      .string()
      .nullable()
      .meta({
        description: 'Address field that holds a sublocality, such as a county',
        examples: ['Santa Clara'],
      })
      .exactOptional(),
    email: z
      .string()
      .nullable()
      .meta({ examples: ['elon@musk.com'] })
      .exactOptional(),
    fax: z
      .string()
      .nullable()
      .meta({ examples: ['122-111-1111'] })
      .exactOptional(),
    id: z
      .string()
      .nullable()
      .meta({ examples: ['123'] })
      .exactOptional(),
    latitude: z
      .string()
      .nullable()
      .meta({ examples: ['40.759211'] })
      .exactOptional(),
    line1: z
      .string()
      .nullable()
      .meta({
        description: 'Line 1 of the address e.g. number, street, suite, apt #, etc.',
        examples: ['Main street'],
      })
      .exactOptional(),
    line2: z
      .string()
      .nullable()
      .meta({ description: 'Line 2 of the address', examples: ['apt #'] })
      .exactOptional(),
    line3: z
      .string()
      .nullable()
      .meta({ description: 'Line 3 of the address', examples: ['Suite #'] })
      .exactOptional(),
    line4: z
      .string()
      .nullable()
      .meta({ description: 'Line 4 of the address', examples: ['delivery instructions'] })
      .exactOptional(),
    longitude: z
      .string()
      .nullable()
      .meta({ examples: ['-73.984638'] })
      .exactOptional(),
    name: z
      .string()
      .nullable()
      .meta({ examples: ['HQ US'] })
      .exactOptional(),
    phone_number: z
      .string()
      .nullable()
      .meta({ examples: ['111-111-1111'] })
      .exactOptional(),
    postal_code: z
      .string()
      .nullable()
      .meta({ description: 'Zip code or equivalent.', examples: ['94104'] })
      .exactOptional(),
    row_version: RowVersionSchema.exactOptional(),
    salutation: z
      .string()
      .nullable()
      .meta({ examples: ['Mr'] })
      .exactOptional(),
    state: z
      .string()
      .nullable()
      .meta({ description: 'Name of state', examples: ['CA'] })
      .exactOptional(),
    street_number: z
      .string()
      .nullable()
      .meta({ description: 'Street number', examples: ['25'] })
      .exactOptional(),
    string: z
      .string()
      .nullable()
      .meta({ examples: ['25 Spring Street, Blackburn, VIC 3130'] })
      .exactOptional(),
    type: z
      .enum(['primary', 'secondary', 'home', 'office', 'shipping', 'billing', 'other'])
      .meta({ examples: ['primary'] })
      .exactOptional(),
    website: z
      .string()
      .nullable()
      .meta({ examples: ['https://elonmusk.com'] })
      .exactOptional(),
  })
  .meta({ ref: 'Address' })

export type Address = z.infer<typeof AddressSchema>

export const BadRequestResponseSchema = z
  .object({
    detail: z
      .union([
        z.string().meta({ examples: ['Missing property foobar'] }),
        z.object({}).meta({ examples: [{ missing: [{ foobar: 'required' }] }] }),
      ])
      .meta({
        description:
          'Contains parameter or domain specific information related to the error and why it occurred.',
      })
      .exactOptional(),
    error: z
      .string()
      .meta({
        description:
          'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
        examples: ['Bad Request'],
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description: 'A human-readable message providing more details about the error.',
        examples: ['Invalid Params'],
      })
      .exactOptional(),
    ref: z
      .string()
      .meta({
        description: 'Link to documentation of error type',
        examples: ['https://developers.apideck.com/errors#requestvalidationerror'],
      })
      .exactOptional(),
    status_code: z
      .number()
      .meta({ description: 'HTTP status code', examples: [400] })
      .exactOptional(),
    type_name: z
      .string()
      .meta({ description: 'The type of error returned', examples: ['RequestValidationError'] })
      .exactOptional(),
  })
  .meta({ ref: 'BadRequestResponse' })

export type BadRequestResponse = z.infer<typeof BadRequestResponseSchema>

export const CurrencySchema = z
  .enum([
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
  ])
  .nullable()
  .meta({
    description:
      'Indicates the associated currency for an amount of money. Values correspond to [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217).',
    examples: ['USD'],
  })
  .meta({ ref: 'Currency' })

export type Currency = z.infer<typeof CurrencySchema>

export const BankAccountSchema = z
  .strictObject({
    account_name: z
      .string()
      .nullable()
      .meta({
        description: 'The name which you used in opening your bank account.',
        examples: ['SPACEX LLC'],
      })
      .exactOptional(),
    account_number: z
      .string()
      .nullable()
      .meta({
        description:
          'A bank account number is a number that is tied to your bank account. If you have several bank accounts, such as personal, joint, business (and so on), each account will have a different account number.',
        examples: ['123465'],
      })
      .exactOptional(),
    account_type: z
      .enum(['bank_account', 'credit_card', 'other'])
      .nullable()
      .meta({ description: 'The type of bank account.', examples: ['credit_card'] })
      .exactOptional(),
    bank_code: z
      .string()
      .nullable()
      .meta({
        description:
          'A bank code is a code assigned by a central bank, a bank supervisory body or a Bankers Association in a country to all its licensed member banks or financial institutions.',
        examples: ['BNH'],
      })
      .exactOptional(),
    bic: z
      .string()
      .nullable()
      .meta({ examples: ['AUDSCHGGXXX'] })
      .exactOptional(),
    branch_identifier: z
      .string()
      .nullable()
      .meta({
        description:
          'A branch identifier is a unique identifier for a branch of a bank or financial institution.',
        examples: ['001'],
      })
      .exactOptional(),
    bsb_number: z
      .string()
      .nullable()
      .meta({
        description:
          'A BSB is a 6 digit numeric code used for identifying the branch of an Australian or New Zealand bank or financial institution.',
        examples: ['062-001'],
      })
      .exactOptional(),
    currency: CurrencySchema.exactOptional(),
    iban: z
      .string()
      .nullable()
      .meta({ examples: ['CH2989144532982975332'] })
      .exactOptional(),
  })
  .meta({ ref: 'BankAccount' })

export type BankAccount = z.infer<typeof BankAccountSchema>

export const UnifiedIdSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The unique identifier of the resource',
        examples: ['12345'],
        readOnly: true,
      }),
  })
  .meta({ ref: 'UnifiedId' })

export type UnifiedId = z.infer<typeof UnifiedIdSchema>

export const CreateLeadResponseSchema = z
  .object({
    data: UnifiedIdSchema,
    operation: z.string().meta({ description: 'Operation performed', examples: ['add'] }),
    resource: z
      .string()
      .meta({ description: 'Unified API resource name', examples: ['companies'] }),
    service: z
      .string()
      .meta({ description: 'Apideck ID of service provider', examples: ['zoho-crm'] }),
    status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
  })
  .meta({ ref: 'CreateLeadResponse' })

export type CreateLeadResponse = z.infer<typeof CreateLeadResponseSchema>

export const CustomFieldSchema = z
  .strictObject({
    description: z
      .string()
      .meta({
        description: 'More information about the custom field',
        examples: ['Employee Level'],
      })
      .exactOptional(),
    id: z.string().meta({ examples: ['2389328923893298'] }),
    name: z
      .string()
      .meta({ description: 'Name of the custom field.', examples: ['employee_level'] })
      .exactOptional(),
    value: z
      .union([
        z
          .string()
          .nullable()
          .meta({ examples: ['Uses Salesforce and Marketo'] }),
        z
          .number()
          .nullable()
          .meta({ examples: [10] }),
        z
          .boolean()
          .nullable()
          .meta({ examples: [true] }),
        z.array(z.string()),
      ])
      .exactOptional(),
  })
  .meta({ ref: 'CustomField' })

export type CustomField = z.infer<typeof CustomFieldSchema>

export const DeleteLeadResponseSchema = z
  .object({
    data: UnifiedIdSchema,
    operation: z.string().meta({ description: 'Operation performed', examples: ['delete'] }),
    resource: z
      .string()
      .meta({ description: 'Unified API resource name', examples: ['companies'] }),
    service: z
      .string()
      .meta({ description: 'Apideck ID of service provider', examples: ['zoho-crm'] }),
    status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
  })
  .meta({ ref: 'DeleteLeadResponse' })

export type DeleteLeadResponse = z.infer<typeof DeleteLeadResponseSchema>

export const EmailSchema = z
  .strictObject({
    email: z
      .email()
      .min(1)
      .meta({ examples: ['elon@musk.com'] }),
    id: z
      .string()
      .meta({ examples: ['123'] })
      .exactOptional(),
    type: z
      .enum(['primary', 'secondary', 'work', 'personal', 'billing', 'other'])
      .meta({ examples: ['primary'] })
      .exactOptional(),
  })
  .meta({ ref: 'Email' })

export type Email = z.infer<typeof EmailSchema>

export const PhoneNumberSchema = z
  .strictObject({
    area_code: z
      .string()
      .nullable()
      .meta({ examples: ['323'] })
      .exactOptional(),
    country_code: z
      .string()
      .nullable()
      .meta({ examples: ['1'] })
      .exactOptional(),
    extension: z
      .string()
      .nullable()
      .meta({ examples: ['105'] })
      .exactOptional(),
    id: z
      .string()
      .nullable()
      .meta({ examples: ['12345'] })
      .exactOptional(),
    number: z
      .string()
      .min(1)
      .meta({ examples: ['111-111-1111'] }),
    type: z
      .enum([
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
      ])
      .meta({ examples: ['primary'] })
      .exactOptional(),
  })
  .meta({ ref: 'PhoneNumber' })

export type PhoneNumber = z.infer<typeof PhoneNumberSchema>

export const SocialLinkSchema = z
  .strictObject({
    id: z
      .string()
      .nullable()
      .meta({ examples: ['12345'] })
      .exactOptional(),
    type: z
      .string()
      .nullable()
      .meta({ examples: ['twitter'] })
      .exactOptional(),
    url: z
      .string()
      .min(1)
      .meta({ examples: ['https://www.twitter.com/apideck-io'] }),
  })
  .meta({ ref: 'SocialLink' })

export type SocialLink = z.infer<typeof SocialLinkSchema>

export const TagsSchema = z
  .array(z.string())
  .meta({ examples: [['New']] })
  .meta({ ref: 'Tags' })

export type Tags = z.infer<typeof TagsSchema>

export const WebsiteSchema = z
  .strictObject({
    id: z
      .string()
      .nullable()
      .meta({ examples: ['12345'] })
      .exactOptional(),
    type: z
      .enum(['primary', 'secondary', 'work', 'personal', 'other'])
      .meta({ examples: ['primary'] })
      .exactOptional(),
    url: z
      .string()
      .min(1)
      .meta({ examples: ['http://example.com'] }),
  })
  .meta({ ref: 'Website' })

export type Website = z.infer<typeof WebsiteSchema>

export const LeadSchema = z
  .strictObject({
    addresses: z.array(AddressSchema).exactOptional(),
    company_id: z
      .string()
      .nullable()
      .meta({ examples: ['2'] })
      .exactOptional(),
    company_name: z
      .string()
      .nullable()
      .meta({ examples: ['Spacex'] }),
    contact_id: z
      .string()
      .nullable()
      .meta({ examples: ['2'] })
      .exactOptional(),
    created_at: z
      .string()
      .meta({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true })
      .exactOptional(),
    currency: CurrencySchema.exactOptional(),
    custom_fields: z.array(CustomFieldSchema).exactOptional(),
    description: z
      .string()
      .nullable()
      .meta({ examples: ['A thinker'] })
      .exactOptional(),
    emails: z.array(EmailSchema).exactOptional(),
    fax: z
      .string()
      .nullable()
      .meta({ examples: ['+12129876543'] })
      .exactOptional(),
    first_name: z
      .string()
      .nullable()
      .meta({ examples: ['Elon'] })
      .exactOptional(),
    id: z
      .string()
      .meta({ examples: ['12345'], readOnly: true })
      .exactOptional(),
    language: z
      .string()
      .nullable()
      .meta({
        description: 'language code according to ISO 639-1. For the United States - EN',
        examples: ['EN'],
      })
      .exactOptional(),
    last_name: z
      .string()
      .nullable()
      .meta({ examples: ['Musk'] })
      .exactOptional(),
    lead_source: z
      .string()
      .nullable()
      .meta({ examples: ['Cold Call'] })
      .exactOptional(),
    monetary_amount: z
      .number()
      .nullable()
      .meta({ examples: [75000] })
      .exactOptional(),
    name: z
      .string()
      .min(1)
      .meta({ examples: ['Elon Musk'] }),
    owner_id: z
      .string()
      .meta({ examples: ['54321'] })
      .exactOptional(),
    phone_numbers: z.array(PhoneNumberSchema).exactOptional(),
    prefix: z
      .string()
      .nullable()
      .meta({ examples: ['Sir'] })
      .exactOptional(),
    social_links: z.array(SocialLinkSchema).exactOptional(),
    status: z
      .string()
      .nullable()
      .meta({ examples: ['New'] })
      .exactOptional(),
    tags: TagsSchema.exactOptional(),
    title: z
      .string()
      .nullable()
      .meta({ examples: ['CEO'] })
      .exactOptional(),
    updated_at: z
      .string()
      .meta({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true })
      .exactOptional(),
    websites: z.array(WebsiteSchema).exactOptional(),
  })
  .meta({ ref: 'Lead' })

export type Lead = z.infer<typeof LeadSchema>

export const GetLeadResponseSchema = z
  .object({
    data: LeadSchema,
    operation: z.string().meta({ description: 'Operation performed', examples: ['one'] }),
    resource: z
      .string()
      .meta({ description: 'Unified API resource name', examples: ['companies'] }),
    service: z
      .string()
      .meta({ description: 'Apideck ID of service provider', examples: ['zoho-crm'] }),
    status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
  })
  .meta({ ref: 'GetLeadResponse' })

export type GetLeadResponse = z.infer<typeof GetLeadResponseSchema>

export const LinksSchema = z
  .object({
    current: z
      .string()
      .meta({
        description: 'Link to navigate to the current page through the API',
        examples: ['https://unify.apideck.com/crm/companies'],
      })
      .exactOptional(),
    next: z
      .string()
      .nullable()
      .meta({
        description: 'Link to navigate to the previous page through the API',
        examples: ['https://unify.apideck.com/crm/companies?cursor=em9oby1jcm06OnBhZ2U6OjM'],
      })
      .exactOptional(),
    previous: z
      .string()
      .nullable()
      .meta({
        description: 'Link to navigate to the previous page through the API',
        examples: ['https://unify.apideck.com/crm/companies?cursor=em9oby1jcm06OnBhZ2U6OjE%3D'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Links to navigate to previous or next pages through the API' })
  .meta({ ref: 'Links' })

export type Links = z.infer<typeof LinksSchema>

export const MetaSchema = z
  .object({
    cursors: z
      .object({
        current: z
          .string()
          .nullable()
          .meta({
            description: 'Cursor to navigate to the current page of results through the API',
            examples: ['em9oby1jcm06OnBhZ2U6OjI='],
          })
          .exactOptional(),
        next: z
          .string()
          .nullable()
          .meta({
            description: 'Cursor to navigate to the next page of results through the API',
            examples: ['em9oby1jcm06OnBhZ2U6OjM='],
          })
          .exactOptional(),
        previous: z
          .string()
          .nullable()
          .meta({
            description: 'Cursor to navigate to the previous page of results through the API',
            examples: ['em9oby1jcm06OnBhZ2U6OjE='],
          })
          .exactOptional(),
      })
      .meta({ description: 'Cursors to navigate to previous or next pages through the API' })
      .exactOptional(),
    items_on_page: z
      .int()
      .meta({
        description: 'Number of items returned in the data property of the response',
        examples: [50],
      })
      .exactOptional(),
  })
  .meta({ description: 'Response metadata' })
  .meta({ ref: 'Meta' })

export type Meta = z.infer<typeof MetaSchema>

export const GetLeadsResponseSchema = z
  .object({
    data: z.array(LeadSchema),
    links: LinksSchema.exactOptional(),
    meta: MetaSchema.exactOptional(),
    operation: z.string().meta({ description: 'Operation performed', examples: ['all'] }),
    resource: z
      .string()
      .meta({ description: 'Unified API resource name', examples: ['companies'] }),
    service: z
      .string()
      .meta({ description: 'Apideck ID of service provider', examples: ['zoho-crm'] }),
    status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
  })
  .meta({ ref: 'GetLeadsResponse' })

export type GetLeadsResponse = z.infer<typeof GetLeadsResponseSchema>

export const LeadEventTypeSchema = z
  .enum(['*', 'lead.lead.created', 'lead.lead.updated', 'lead.lead.deleted'])
  .meta({ examples: ['lead.lead.created'] })
  .meta({ ref: 'LeadEventType' })

export type LeadEventType = z.infer<typeof LeadEventTypeSchema>

export const LeadWebhookEventSchema = z
  .intersection(
    z.object({
      entity_id: z
        .string()
        .meta({
          description: "The service provider's ID of the entity that triggered this event",
          examples: ['123456ASDF'],
        })
        .exactOptional(),
      entity_type: z
        .string()
        .meta({ description: 'The type entity that triggered this event', examples: ['Company'] })
        .exactOptional(),
      entity_url: z
        .string()
        .meta({
          description: 'The url to retrieve entity detail.',
          examples: ['https://unify.apideck.com/crm/contacts/123456'],
        })
        .exactOptional(),
      event_id: z
        .string()
        .meta({
          description: 'Unique reference to this request event',
          examples: ['9755c355-56c3-4a2f-a2da-86ff4411fccb'],
        })
        .exactOptional(),
      execution_attempt: z
        .number()
        .meta({
          description: 'The current count this request event has been attempted',
          examples: [2],
        })
        .exactOptional(),
      occurred_at: z
        .string()
        .meta({
          description: 'ISO Datetime for when the original event occurred',
          examples: ['2021-10-01T03:14:55.419Z'],
        })
        .exactOptional(),
      service_id: z
        .string()
        .meta({ description: 'Service provider identifier', examples: ['close'] })
        .exactOptional(),
    }),
    z.object({ event_type: LeadEventTypeSchema.exactOptional() }),
  )
  .meta({ ref: 'LeadWebhookEvent' })

export type LeadWebhookEvent = z.infer<typeof LeadWebhookEventSchema>

export const LeadsFilterSchema = z
  .strictObject({
    email: z
      .string()
      .meta({ description: 'E-mail of the lead to filter on', examples: ['elon@tesla.com'] })
      .exactOptional(),
    first_name: z
      .string()
      .meta({ description: 'First name of the lead to filter on', examples: ['Elon'] })
      .exactOptional(),
    last_name: z
      .string()
      .meta({ description: 'Last name of the lead to filter on', examples: ['Musk'] })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Name of the lead to filter on', examples: ['Elon Musk'] })
      .exactOptional(),
  })
  .meta({ examples: [{ email: 'elon@tesla.com', first_name: 'Elon', last_name: 'Musk' }] })
  .meta({ ref: 'LeadsFilter' })

export type LeadsFilter = z.infer<typeof LeadsFilterSchema>

export const SortDirectionSchema = z
  .enum(['asc', 'desc'])
  .default('asc')
  .meta({ description: 'The direction in which to sort the results' })
  .meta({ ref: 'SortDirection' })

export type SortDirection = z.infer<typeof SortDirectionSchema>

export const LeadsSortSchema = z
  .strictObject({
    by: z
      .enum(['created_at', 'updated_at', 'name', 'first_name', 'last_name', 'email'])
      .meta({ description: 'The field on which to sort the Leads', examples: ['created_at'] })
      .exactOptional(),
    direction: SortDirectionSchema.exactOptional(),
  })
  .meta({ examples: [{ by: 'created_at', direction: 'desc' }] })
  .meta({ ref: 'LeadsSort' })

export type LeadsSort = z.infer<typeof LeadsSortSchema>

export const NotFoundResponseSchema = z
  .object({
    detail: z
      .union([
        z.string().meta({ examples: ["Could not find widget with id: '123'"] }),
        z.object({}).meta({ examples: [{ not_found: { entity: 'widget', id: '123' } }] }),
      ])
      .meta({
        description:
          'Contains parameter or domain specific information related to the error and why it occurred.',
      })
      .exactOptional(),
    error: z
      .string()
      .meta({
        description:
          'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
        examples: ['Not Found'],
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description: 'A human-readable message providing more details about the error.',
        examples: ['Unknown Widget'],
      })
      .exactOptional(),
    ref: z
      .string()
      .meta({
        description: 'Link to documentation of error type',
        examples: ['https://developers.apideck.com/errors#entitynotfounderror'],
      })
      .exactOptional(),
    status_code: z
      .number()
      .meta({ description: 'HTTP status code', examples: [404] })
      .exactOptional(),
    type_name: z
      .string()
      .meta({ description: 'The type of error returned', examples: ['EntityNotFoundError'] })
      .exactOptional(),
  })
  .meta({ ref: 'NotFoundResponse' })

export type NotFoundResponse = z.infer<typeof NotFoundResponseSchema>

export const NotImplementedResponseSchema = z
  .object({
    detail: z
      .union([
        z
          .string()
          .meta({
            examples: [
              "Failed to retrieve Widget tokenUrl from 'components.securitySchemes.OAuth2.flows'",
            ],
          }),
        z.object({}),
      ])
      .meta({
        description:
          'Contains parameter or domain specific information related to the error and why it occurred.',
      })
      .exactOptional(),
    error: z
      .string()
      .meta({
        description:
          'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
        examples: ['Not Implemented'],
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description: 'A human-readable message providing more details about the error.',
        examples: ['Unmapped Attribute'],
      })
      .exactOptional(),
    ref: z
      .string()
      .meta({
        description: 'Link to documentation of error type',
        examples: ['https://developers.apideck.com/errors#mappingerror'],
      })
      .exactOptional(),
    status_code: z
      .number()
      .meta({ description: 'HTTP status code', examples: [501] })
      .exactOptional(),
    type_name: z
      .string()
      .meta({ description: 'The type of error returned', examples: ['MappingError'] })
      .exactOptional(),
  })
  .meta({ ref: 'NotImplementedResponse' })

export type NotImplementedResponse = z.infer<typeof NotImplementedResponseSchema>

export const PaymentRequiredResponseSchema = z
  .object({
    detail: z
      .string()
      .meta({
        description:
          'Contains parameter or domain specific information related to the error and why it occurred.',
        examples: ['You have reached your limit of 2000'],
      })
      .exactOptional(),
    error: z
      .string()
      .meta({
        description:
          'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
        examples: ['Payment Required'],
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description: 'A human-readable message providing more details about the error.',
        examples: ['Request Limit Reached'],
      })
      .exactOptional(),
    ref: z
      .string()
      .meta({
        description: 'Link to documentation of error type',
        examples: ['https://developers.apideck.com/errors#requestlimiterror'],
      })
      .exactOptional(),
    status_code: z
      .number()
      .meta({ description: 'HTTP status code', examples: [402] })
      .exactOptional(),
    type_name: z
      .string()
      .meta({ description: 'The type of error returned', examples: ['RequestLimitError'] })
      .exactOptional(),
  })
  .meta({ ref: 'PaymentRequiredResponse' })

export type PaymentRequiredResponse = z.infer<typeof PaymentRequiredResponseSchema>

export const TooManyRequestsResponseSchema = z
  .object({
    detail: z
      .object({ context: z.string().exactOptional(), error: z.any().exactOptional() })
      .exactOptional(),
    error: z
      .string()
      .meta({
        description:
          'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 6585)',
        examples: ['Too Many Requests'],
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description: 'A human-readable message providing more details about the error.',
        examples: ['Connector Rate Limit Error'],
      })
      .exactOptional(),
    ref: z
      .string()
      .meta({
        description: 'Link to documentation of error type',
        examples: ['https://developers.apideck.com/errors#connectorratelimiterror'],
      })
      .exactOptional(),
    status_code: z
      .number()
      .meta({ description: 'HTTP status code', examples: [429] })
      .exactOptional(),
    type_name: z
      .string()
      .meta({ description: 'The type of error returned', examples: ['ConnectorRateLimitError'] })
      .exactOptional(),
  })
  .meta({ ref: 'TooManyRequestsResponse' })

export type TooManyRequestsResponse = z.infer<typeof TooManyRequestsResponseSchema>

export const UnauthorizedResponseSchema = z
  .object({
    detail: z
      .string()
      .meta({
        description:
          'Contains parameter or domain specific information related to the error and why it occurred.',
        examples: ['Failed to generate valid JWT Session. Verify applicationId is correct'],
      })
      .exactOptional(),
    error: z
      .string()
      .meta({
        description:
          'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
        examples: ['Unauthorized'],
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description: 'A human-readable message providing more details about the error.',
        examples: ['Unauthorized Request'],
      })
      .exactOptional(),
    ref: z
      .string()
      .meta({
        description: 'Link to documentation of error type',
        examples: ['https://developers.apideck.com/errors#unauthorizederror'],
      })
      .exactOptional(),
    status_code: z
      .number()
      .meta({ description: 'HTTP status code', examples: [401] })
      .exactOptional(),
    type_name: z
      .string()
      .meta({ description: 'The type of error returned', examples: ['UnauthorizedError'] })
      .exactOptional(),
  })
  .meta({ ref: 'UnauthorizedResponse' })

export type UnauthorizedResponse = z.infer<typeof UnauthorizedResponseSchema>

export const UnexpectedErrorResponseSchema = z
  .object({
    detail: z
      .union([
        z.string().meta({ examples: ['Missing Header: x-apideck-consumer-id'] }),
        z.object({}).meta({ examples: [{ missing: [{ 'x-apideck-consumer-id': 'required' }] }] }),
      ])
      .meta({
        description:
          'Contains parameter or domain specific information related to the error and why it occurred.',
      })
      .exactOptional(),
    error: z
      .string()
      .meta({
        description:
          'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
        examples: ['Bad Request'],
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description: 'A human-readable message providing more details about the error.',
        examples: ['Invalid Params'],
      })
      .exactOptional(),
    ref: z
      .string()
      .meta({
        description: 'Link to documentation of error type',
        examples: ['https://developers.apideck.com/errors#unauthorizederror'],
      })
      .exactOptional(),
    status_code: z
      .number()
      .meta({ description: 'HTTP status code', examples: [400] })
      .exactOptional(),
    type_name: z
      .string()
      .meta({
        description: 'The type of error returned',
        examples: ['RequestHeadersValidationError'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'UnexpectedErrorResponse' })

export type UnexpectedErrorResponse = z.infer<typeof UnexpectedErrorResponseSchema>

export const UnprocessableResponseSchema = z
  .object({
    detail: z
      .string()
      .meta({
        description:
          'Contains parameter or domain specific information related to the error and why it occurred.',
        examples: ['Unprocessable request, please verify your request headers and body.'],
      })
      .exactOptional(),
    error: z
      .string()
      .meta({
        description:
          'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
        examples: ['Unprocessable Entity'],
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description: 'A human-readable message providing more details about the error.',
        examples: ['Invalid State'],
      })
      .exactOptional(),
    ref: z
      .string()
      .meta({
        description: 'Link to documentation of error type',
        examples: ['https://developers.apideck.com/errors#invalidstateerror'],
      })
      .exactOptional(),
    status_code: z
      .number()
      .meta({ description: 'HTTP status code', examples: [422] })
      .exactOptional(),
    type_name: z
      .string()
      .meta({ description: 'The type of error returned', examples: ['InvalidStateError'] })
      .exactOptional(),
  })
  .meta({ ref: 'UnprocessableResponse' })

export type UnprocessableResponse = z.infer<typeof UnprocessableResponseSchema>

export const UpdateLeadResponseSchema = z
  .object({
    data: UnifiedIdSchema,
    operation: z.string().meta({ description: 'Operation performed', examples: ['update'] }),
    resource: z
      .string()
      .meta({ description: 'Unified API resource name', examples: ['companies'] }),
    service: z
      .string()
      .meta({ description: 'Apideck ID of service provider', examples: ['zoho-crm'] }),
    status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
  })
  .meta({ ref: 'UpdateLeadResponse' })

export type UpdateLeadResponse = z.infer<typeof UpdateLeadResponseSchema>

export const ApplicationIdParamsSchema = resolver(z.string())
export const ConsumerIdParamsSchema = resolver(z.string())
export const CursorParamsSchema = resolver(z.string().nullable())
export const FieldsParamsSchema = resolver(z.string().nullable())
export const IdParamsSchema = resolver(z.string())
export const LeadsFilterParamsSchema = resolver(LeadsFilterSchema)
export const LeadsSortParamsSchema = resolver(LeadsSortSchema)
export const LimitParamsSchema = resolver(
  z
    .preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(200),
    )
    .default(20),
)
export const RawParamsSchema = resolver(z.stringbool().default(false))
export const ServiceIdParamsSchema = resolver(z.string())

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
