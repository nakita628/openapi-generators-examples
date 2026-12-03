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

export const FirstNameSchema = z
  .string()
  .nullable()
  .meta({ description: 'The first name of the person.', examples: ['Elon'] })
  .meta({ ref: 'FirstName' })

export type FirstName = z.infer<typeof FirstNameSchema>

export const LastNameSchema = z
  .string()
  .nullable()
  .meta({ description: 'The last name of the person.', examples: ['Musk'] })
  .meta({ ref: 'LastName' })

export type LastName = z.infer<typeof LastNameSchema>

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

export const CompanySchema = z
  .strictObject({
    abn_branch: z
      .string()
      .nullable()
      .meta({
        description:
          'An ABN Branch (also known as a GST Branch) is used if part of your business needs to account for GST separately from its parent entity.',
        examples: ['123'],
      })
      .exactOptional(),
    abn_or_tfn: z
      .string()
      .nullable()
      .meta({
        description:
          'An ABN is necessary for operating a business, while a TFN (Tax File Number) is required for any person working in Australia.',
        examples: ['46 115 614 695'],
      })
      .exactOptional(),
    acn: z
      .string()
      .nullable()
      .meta({
        description:
          'The Australian Company Number (ACN) is a nine digit number with the last digit being a check digit calculated using a modified modulus 10 calculation. ASIC has adopted a convention of always printing and displaying the ACN in the format XXX XXX XXX; three blocks of three characters, each block separated by a blank.',
        examples: ['XXX XXX XXX'],
      })
      .exactOptional(),
    addresses: z.array(AddressSchema).exactOptional(),
    annual_revenue: z
      .string()
      .nullable()
      .meta({ description: 'Annual revenue', examples: ['+$35m'] })
      .exactOptional(),
    bank_accounts: z.array(BankAccountSchema).exactOptional(),
    birthday: z.iso
      .date()
      .nullable()
      .meta({ description: 'The date of birth of the person.', examples: ['2000-08-12'] })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true })
      .exactOptional(),
    created_by: z
      .string()
      .nullable()
      .meta({ examples: ['12345'], readOnly: true })
      .exactOptional(),
    currency: CurrencySchema.exactOptional(),
    custom_fields: z.array(CustomFieldSchema).exactOptional(),
    deleted: z
      .boolean()
      .meta({ examples: [false], readOnly: true })
      .exactOptional(),
    description: z
      .string()
      .nullable()
      .meta({
        examples: [
          'Space Exploration Technologies Corp. is an American aerospace manufacturer, space transportation services and communications company headquartered in Hawthorne, California.',
        ],
      })
      .exactOptional(),
    emails: z.array(EmailSchema).exactOptional(),
    fax: z
      .string()
      .nullable()
      .meta({ examples: ['+12129876543'] })
      .exactOptional(),
    first_name: FirstNameSchema.exactOptional(),
    id: z
      .string()
      .meta({ examples: ['12345'], readOnly: true })
      .exactOptional(),
    image: z
      .string()
      .nullable()
      .meta({ examples: ['https://www.spacex.com/static/images/share.jpg'] })
      .exactOptional(),
    industry: z
      .string()
      .nullable()
      .meta({ description: 'Industry', examples: ['Apparel'] })
      .exactOptional(),
    interaction_count: z
      .int()
      .nullable()
      .meta({ examples: [1], readOnly: true })
      .exactOptional(),
    last_activity_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true })
      .exactOptional(),
    last_name: LastNameSchema.exactOptional(),
    name: z
      .string()
      .min(1)
      .meta({ examples: ['SpaceX'] }),
    number_of_employees: z
      .string()
      .nullable()
      .meta({ description: 'Number of employees', examples: ['500-1000'] })
      .exactOptional(),
    owner_id: z
      .string()
      .meta({ examples: ['12345'] })
      .exactOptional(),
    ownership: z
      .string()
      .nullable()
      .meta({ description: 'Ownership', examples: ['Public'] })
      .exactOptional(),
    parent_id: z
      .string()
      .meta({ description: 'Parent ID', examples: ['22345'], readOnly: true })
      .exactOptional(),
    payee_number: z
      .string()
      .nullable()
      .meta({ examples: ['78932EN'] })
      .exactOptional(),
    phone_numbers: z.array(PhoneNumberSchema).exactOptional(),
    read_only: z
      .boolean()
      .nullable()
      .meta({ examples: [false] })
      .exactOptional(),
    row_type: z
      .object({
        id: z
          .string()
          .meta({ examples: ['12345'] })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Customer Account'] })
          .exactOptional(),
      })
      .exactOptional(),
    sales_tax_number: z
      .string()
      .nullable()
      .meta({ examples: ['12456EN'] })
      .exactOptional(),
    salutation: z
      .string()
      .nullable()
      .meta({
        description: "A formal salutation for the person. For example, 'Mr', 'Mrs'",
        examples: ['Mr'],
      })
      .exactOptional(),
    social_links: z.array(SocialLinkSchema).exactOptional(),
    status: z
      .string()
      .nullable()
      .meta({ examples: ['Open'] })
      .exactOptional(),
    tags: TagsSchema.exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true })
      .exactOptional(),
    updated_by: z
      .string()
      .nullable()
      .meta({ examples: ['12345'], readOnly: true })
      .exactOptional(),
    vat_number: z
      .string()
      .nullable()
      .meta({ description: 'VAT number', examples: ['BE0689615164'] })
      .exactOptional(),
    websites: z.array(WebsiteSchema).exactOptional(),
  })
  .meta({ ref: 'Company' })

export type Company = z.infer<typeof CompanySchema>

export const CompanyNameSchema = z
  .string()
  .nullable()
  .meta({ description: 'The name of the company.', examples: ['SpaceX'] })
  .meta({ ref: 'CompanyName' })

export type CompanyName = z.infer<typeof CompanyNameSchema>

export const ContactSchema = z
  .strictObject({
    active: z
      .boolean()
      .nullable()
      .meta({ examples: [true] })
      .exactOptional(),
    addresses: z.array(AddressSchema).exactOptional(),
    birthday: z
      .string()
      .nullable()
      .meta({ examples: ['2000-08-12'] })
      .exactOptional(),
    company_id: z
      .string()
      .nullable()
      .meta({ examples: ['23456'] })
      .exactOptional(),
    company_name: z
      .string()
      .nullable()
      .meta({ examples: ['23456'] })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2017-08-12T20:43:21.291Z'], readOnly: true })
      .exactOptional(),
    current_balance: z
      .number()
      .nullable()
      .meta({ examples: [10.5] })
      .exactOptional(),
    custom_fields: z.array(CustomFieldSchema).exactOptional(),
    department: z
      .string()
      .nullable()
      .meta({ examples: ['Engineering'] })
      .exactOptional(),
    description: z
      .string()
      .nullable()
      .meta({ examples: ['Internal champion'] })
      .exactOptional(),
    email_domain: z
      .string()
      .nullable()
      .meta({ examples: ['gmail.com'] })
      .exactOptional(),
    emails: z.array(EmailSchema).exactOptional(),
    fax: z
      .string()
      .nullable()
      .meta({ examples: ['+12129876543'] })
      .exactOptional(),
    first_call_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true })
      .exactOptional(),
    first_email_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true })
      .exactOptional(),
    first_name: z
      .string()
      .nullable()
      .meta({ examples: ['Elon'] })
      .exactOptional(),
    gender: z
      .enum(['male', 'female', 'unisex'])
      .nullable()
      .meta({ examples: ['female'] })
      .exactOptional(),
    id: z
      .string()
      .meta({ examples: ['12345'], readOnly: true })
      .exactOptional(),
    image: z
      .string()
      .nullable()
      .meta({ examples: ['https://unavatar.io/elon-musk'], deprecated: true })
      .exactOptional(),
    language: z
      .string()
      .nullable()
      .meta({
        description: 'language code according to ISO 639-1. For the United States - EN',
        examples: ['EN'],
      })
      .exactOptional(),
    last_activity_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true })
      .exactOptional(),
    last_name: z
      .string()
      .nullable()
      .meta({ examples: ['Musk'] })
      .exactOptional(),
    lead_id: z
      .string()
      .nullable()
      .meta({ examples: ['34567'] })
      .exactOptional(),
    lead_source: z
      .string()
      .nullable()
      .meta({ examples: ['Cold Call'] })
      .exactOptional(),
    middle_name: z
      .string()
      .nullable()
      .meta({ examples: ['D.'] })
      .exactOptional(),
    name: z
      .string()
      .min(1)
      .meta({ examples: ['Elon Musk'] }),
    owner_id: z
      .string()
      .nullable()
      .meta({ examples: ['54321'] })
      .exactOptional(),
    phone_numbers: z.array(PhoneNumberSchema).exactOptional(),
    photo_url: z
      .string()
      .nullable()
      .meta({
        description: 'The URL of the photo of a person.',
        examples: ['https://unavatar.io/elon-musk'],
      })
      .exactOptional(),
    prefix: z
      .string()
      .nullable()
      .meta({ examples: ['Mr.'] })
      .exactOptional(),
    social_links: z.array(SocialLinkSchema).exactOptional(),
    status: z
      .string()
      .nullable()
      .meta({ examples: ['open'] })
      .exactOptional(),
    suffix: z
      .string()
      .nullable()
      .meta({ examples: ['PhD'] })
      .exactOptional(),
    tags: TagsSchema.exactOptional(),
    title: z
      .string()
      .nullable()
      .meta({ examples: ['CEO'] })
      .exactOptional(),
    type: z
      .enum(['customer', 'supplier', 'employee', 'personal'])
      .nullable()
      .meta({ examples: ['personal'] })
      .exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2017-08-12T20:43:21.291Z'], readOnly: true })
      .exactOptional(),
    websites: z.array(WebsiteSchema).exactOptional(),
  })
  .meta({ ref: 'Contact' })

export type Contact = z.infer<typeof ContactSchema>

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

export const CreateCustomerSupportCustomerResponseSchema = z
  .object({
    data: UnifiedIdSchema,
    operation: z.string().meta({ description: 'Operation performed', examples: ['add'] }),
    resource: z
      .string()
      .meta({ description: 'Unified API resource name', examples: ['customers'] }),
    service: z
      .string()
      .meta({ description: 'Apideck ID of service provider', examples: ['kustomer'] }),
    status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
  })
  .meta({ ref: 'CreateCustomerSupportCustomerResponse' })

export type CreateCustomerSupportCustomerResponse = z.infer<
  typeof CreateCustomerSupportCustomerResponseSchema
>

export const CustomerSupportCustomerSchema = z
  .strictObject({
    addresses: z.array(AddressSchema).exactOptional(),
    bank_accounts: BankAccountSchema.exactOptional(),
    company_name: CompanyNameSchema.exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the object was created.',
        examples: ['2020-09-30T07:43:32.000Z'],
        readOnly: true,
      })
      .exactOptional(),
    created_by: z
      .string()
      .nullable()
      .meta({
        description: 'The user who created the object.',
        examples: ['12345'],
        readOnly: true,
      })
      .exactOptional(),
    currency: CurrencySchema.exactOptional(),
    emails: z.array(EmailSchema).exactOptional(),
    first_name: FirstNameSchema.exactOptional(),
    id: z
      .string()
      .meta({
        description: 'A unique identifier for an object.',
        examples: ['12345'],
        readOnly: true,
      })
      .exactOptional(),
    individual: z
      .boolean()
      .nullable()
      .meta({ examples: [true] })
      .exactOptional(),
    last_name: LastNameSchema.exactOptional(),
    notes: z
      .string()
      .nullable()
      .meta({ examples: ['Some notes about this customer'] })
      .exactOptional(),
    phone_numbers: z.array(PhoneNumberSchema).exactOptional(),
    status: z
      .enum(['active', 'archived', 'gdpr-erasure-request', 'unknown'])
      .nullable()
      .meta({ description: 'Customer status', examples: ['active'] })
      .exactOptional(),
    tax_number: z
      .string()
      .nullable()
      .meta({ examples: ['US123945459'] })
      .exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description: 'The date and time when the object was last updated.',
        examples: ['2020-09-30T07:43:32.000Z'],
        readOnly: true,
      })
      .exactOptional(),
    updated_by: z
      .string()
      .nullable()
      .meta({
        description: 'The user who last updated the object.',
        examples: ['12345'],
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'CustomerSupportCustomer' })

export type CustomerSupportCustomer = z.infer<typeof CustomerSupportCustomerSchema>

export const DeleteCustomerSupportCustomerResponseSchema = z
  .object({
    data: UnifiedIdSchema,
    operation: z.string().meta({ description: 'Operation performed', examples: ['delete'] }),
    resource: z
      .string()
      .meta({ description: 'Unified API resource name', examples: ['customers'] }),
    service: z
      .string()
      .meta({ description: 'Apideck ID of service provider', examples: ['kustomer'] }),
    status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
  })
  .meta({ ref: 'DeleteCustomerSupportCustomerResponse' })

export type DeleteCustomerSupportCustomerResponse = z.infer<
  typeof DeleteCustomerSupportCustomerResponseSchema
>

export const GetCustomerSupportCustomerResponseSchema = z
  .object({
    data: CustomerSupportCustomerSchema,
    operation: z.string().meta({ description: 'Operation performed', examples: ['one'] }),
    resource: z
      .string()
      .meta({ description: 'Unified API resource name', examples: ['customers'] }),
    service: z
      .string()
      .meta({ description: 'Apideck ID of service provider', examples: ['kustomer'] }),
    status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
  })
  .meta({ ref: 'GetCustomerSupportCustomerResponse' })

export type GetCustomerSupportCustomerResponse = z.infer<
  typeof GetCustomerSupportCustomerResponseSchema
>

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

export const GetCustomerSupportCustomersResponseSchema = z
  .object({
    data: z.array(CustomerSupportCustomerSchema),
    links: LinksSchema.exactOptional(),
    meta: MetaSchema.exactOptional(),
    operation: z.string().meta({ description: 'Operation performed', examples: ['all'] }),
    resource: z
      .string()
      .meta({ description: 'Unified API resource name', examples: ['customers'] }),
    service: z
      .string()
      .meta({ description: 'Apideck ID of service provider', examples: ['kustomer'] }),
    status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
  })
  .meta({ ref: 'GetCustomerSupportCustomersResponse' })

export type GetCustomerSupportCustomersResponse = z.infer<
  typeof GetCustomerSupportCustomersResponseSchema
>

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

export const OpportunitySchema = z
  .strictObject({
    close_date: z.iso
      .date()
      .nullable()
      .meta({
        description:
          'The actual closing date for the opportunity. If close_date is null, the opportunity is not closed yet.',
        examples: ['2020-10-30'],
      })
      .exactOptional(),
    company_id: z
      .string()
      .nullable()
      .meta({
        description: 'The unique identifier of the company associated with the opportunity.',
        examples: ['12345'],
      })
      .exactOptional(),
    company_name: z
      .string()
      .nullable()
      .meta({
        description: 'The name of the company associated with the opportunity.',
        examples: ['Copper'],
      })
      .exactOptional(),
    contact_id: z
      .string()
      .nullable()
      .meta({
        description: 'The unique identifier of the contact associated with the opportunity.',
        examples: ['12345'],
      })
      .exactOptional(),
    contact_ids: z
      .array(z.string().meta({ examples: ['12345'] }))
      .meta({
        description:
          'An array of unique identifiers of all contacts associated with the opportunity.',
      })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the opportunity was created.',
        examples: ['2020-09-30T07:43:32.000Z'],
        readOnly: true,
      })
      .exactOptional(),
    created_by: z
      .string()
      .nullable()
      .meta({
        description: 'The unique identifier of the user who created the opportunity.',
        examples: ['12345'],
        readOnly: true,
      })
      .exactOptional(),
    currency: CurrencySchema.exactOptional(),
    custom_fields: z.array(CustomFieldSchema).exactOptional(),
    date_last_contacted: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description: 'The date and time when the opportunity was last contacted.',
        examples: ['2020-09-30T00:00:00.000Z'],
        readOnly: true,
      })
      .exactOptional(),
    date_lead_created: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description: 'The date and time when the lead associated with the opportunity was created.',
        examples: ['2020-09-30T00:00:00.000Z'],
        readOnly: true,
      })
      .exactOptional(),
    date_stage_changed: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description: 'The date and time when the stage of the opportunity was last changed.',
        examples: ['2020-09-30T00:00:00.000Z'],
        readOnly: true,
      })
      .exactOptional(),
    deleted: z
      .boolean()
      .meta({
        description: 'Indicates whether the opportunity has been deleted.',
        examples: [false],
        readOnly: true,
      })
      .exactOptional(),
    description: z
      .string()
      .nullable()
      .meta({
        description: 'A description of the opportunity.',
        examples: [
          'Opportunities are created for People and Companies that are interested in buying your products or services. Create Opportunities for People and Companies to move them through one of your Pipelines.',
        ],
      })
      .exactOptional(),
    expected_revenue: z
      .number()
      .nullable()
      .meta({
        description: 'The expected revenue from the opportunity',
        examples: [75000],
        readOnly: true,
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description: 'A unique identifier for the opportunity.',
        examples: ['12345'],
        readOnly: true,
      })
      .exactOptional(),
    interaction_count: z
      .number()
      .nullable()
      .meta({
        description: 'The number of interactions with the opportunity.',
        examples: [0],
        readOnly: true,
      })
      .exactOptional(),
    last_activity_at: z
      .string()
      .nullable()
      .meta({
        description: 'The date and time of the last activity associated with the opportunity.',
        examples: ['2020-09-30T07:43:32.000Z'],
        readOnly: true,
      })
      .exactOptional(),
    lead_id: z
      .string()
      .nullable()
      .meta({
        description: 'The unique identifier of the lead associated with the opportunity.',
        examples: ['12345'],
      })
      .exactOptional(),
    lead_source: z
      .string()
      .nullable()
      .meta({
        description: 'The source of the lead associated with the opportunity.',
        examples: ['Website'],
      })
      .exactOptional(),
    loss_reason: z
      .string()
      .nullable()
      .meta({ description: 'The reason why the opportunity was lost.', examples: ['No budget'] })
      .exactOptional(),
    loss_reason_id: z
      .string()
      .nullable()
      .meta({
        description: 'The unique identifier of the reason why the opportunity was lost.',
        examples: ['12345'],
      })
      .exactOptional(),
    monetary_amount: z
      .number()
      .nullable()
      .meta({
        description: 'The monetary value associated with the opportunity',
        examples: [75000],
      })
      .exactOptional(),
    owner_id: z
      .string()
      .nullable()
      .meta({
        description: 'The unique identifier of the user who owns the opportunity.',
        examples: ['12345'],
      })
      .exactOptional(),
    pipeline_id: z
      .string()
      .nullable()
      .meta({
        description: 'The unique identifier of the pipeline associated with the opportunity',
        examples: ['12345'],
      })
      .exactOptional(),
    pipeline_stage_id: z
      .string()
      .nullable()
      .meta({
        description:
          'The unique identifier of the stage in the pipeline associated with the opportunity.',
        examples: ['12345'],
      })
      .exactOptional(),
    primary_contact_id: z
      .string()
      .nullable()
      .meta({
        description:
          'The unique identifier of the primary contact associated with the opportunity.',
        examples: ['12345'],
      }),
    priority: z
      .string()
      .nullable()
      .meta({ description: 'The priority level of the opportunity.', examples: ['None'] })
      .exactOptional(),
    source_id: z
      .string()
      .nullable()
      .meta({
        description: 'The unique identifier of the source of the opportunity.',
        examples: ['12345'],
      })
      .exactOptional(),
    stage_last_changed_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description: 'The date and time when the stage of the opportunity was last changed.',
        examples: ['2020-09-30T07:43:32.000Z'],
      })
      .exactOptional(),
    status: z
      .string()
      .nullable()
      .meta({ description: 'The current status of the opportunity.', examples: ['Open'] })
      .exactOptional(),
    status_id: z
      .string()
      .nullable()
      .meta({
        description: 'The unique identifier of the current status of the opportunity.',
        examples: ['12345'],
      })
      .exactOptional(),
    tags: TagsSchema.exactOptional(),
    title: z
      .string()
      .min(1)
      .meta({ description: 'The title or name of the opportunity.', examples: ['New Rocket'] }),
    type: z
      .string()
      .nullable()
      .meta({
        description: 'The type of the opportunity',
        examples: ['Existing Customer - Upgrade'],
      })
      .exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the opportunity was last updated.',
        examples: ['2020-09-30T07:43:32.000Z'],
        readOnly: true,
      })
      .exactOptional(),
    updated_by: z
      .string()
      .nullable()
      .meta({
        description: 'The unique identifier of the user who last updated the opportunity.',
        examples: ['12345'],
        readOnly: true,
      })
      .exactOptional(),
    win_probability: z
      .number()
      .nullable()
      .meta({
        description: 'The probability of winning the opportunity, expressed as a percentage.',
        examples: [40],
      })
      .exactOptional(),
    won_reason: z
      .string()
      .nullable()
      .meta({ description: 'The reason why the opportunity was won.', examples: ['Best pitch'] })
      .exactOptional(),
    won_reason_id: z
      .string()
      .nullable()
      .meta({
        description: 'The unique identifier of the reason why the opportunity was won.',
        examples: ['12345'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'Opportunity' })

export type Opportunity = z.infer<typeof OpportunitySchema>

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

export const UpdateCustomerSupportCustomerResponseSchema = z
  .object({
    data: UnifiedIdSchema,
    operation: z.string().meta({ description: 'Operation performed', examples: ['update'] }),
    resource: z
      .string()
      .meta({ description: 'Unified API resource name', examples: ['customers'] }),
    service: z
      .string()
      .meta({ description: 'Apideck ID of service provider', examples: ['kustomer'] }),
    status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
  })
  .meta({ ref: 'UpdateCustomerSupportCustomerResponse' })

export type UpdateCustomerSupportCustomerResponse = z.infer<
  typeof UpdateCustomerSupportCustomerResponseSchema
>

export const ApplicationIdParamsSchema = resolver(z.string())
export const ConsumerIdParamsSchema = resolver(z.string())
export const CursorParamsSchema = resolver(z.string().nullable())
export const FieldsParamsSchema = resolver(z.string().nullable())
export const IdParamsSchema = resolver(z.string())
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

export const BadRequestResponseResponse = {
  content: { 'application/json': { schema: resolver(BadRequestResponseSchema) } },
  description: 'Bad Request',
}
export const CreateCustomerSupportCustomerResponseResponse = {
  content: {
    'application/json': { schema: resolver(CreateCustomerSupportCustomerResponseSchema) },
  },
  description: 'CustomerSupportCustomers',
}
export const DeleteCustomerSupportCustomerResponseResponse = {
  content: {
    'application/json': { schema: resolver(DeleteCustomerSupportCustomerResponseSchema) },
  },
  description: 'CustomerSupportCustomers',
}
export const GetCustomerSupportCustomerResponseResponse = {
  content: { 'application/json': { schema: resolver(GetCustomerSupportCustomerResponseSchema) } },
  description: 'CustomerSupportCustomers',
}
export const GetCustomerSupportCustomersResponseResponse = {
  content: { 'application/json': { schema: resolver(GetCustomerSupportCustomersResponseSchema) } },
  description: 'CustomerSupportCustomers',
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
export const UpdateCustomerSupportCustomerResponseResponse = {
  content: {
    'application/json': { schema: resolver(UpdateCustomerSupportCustomerResponseSchema) },
  },
  description: 'CustomerSupportCustomers',
}
