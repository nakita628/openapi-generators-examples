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

export const CreateEcommerceCustomerResponseSchema = z
  .object({
    data: UnifiedIdSchema,
    operation: z.string().meta({ description: 'Operation performed', examples: ['add'] }),
    resource: z
      .string()
      .meta({ description: 'Unified API resource name', examples: ['customers'] }),
    service: z
      .string()
      .meta({ description: 'Apideck ID of service provider', examples: ['shopify'] }),
    status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
  })
  .meta({ ref: 'CreateEcommerceCustomerResponse' })

export type CreateEcommerceCustomerResponse = z.infer<typeof CreateEcommerceCustomerResponseSchema>

export const CreateEcommerceOrderResponseSchema = z
  .object({
    data: UnifiedIdSchema,
    operation: z.string().meta({ description: 'Operation performed', examples: ['add'] }),
    resource: z.string().meta({ description: 'Unified API resource name', examples: ['orders'] }),
    service: z
      .string()
      .meta({ description: 'Apideck ID of service provider', examples: ['shopify'] }),
    status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
  })
  .meta({ ref: 'CreateEcommerceOrderResponse' })

export type CreateEcommerceOrderResponse = z.infer<typeof CreateEcommerceOrderResponseSchema>

export const CreateProductResponseSchema = z
  .object({
    data: UnifiedIdSchema,
    operation: z.string().meta({ description: 'Operation performed', examples: ['add'] }),
    resource: z.string().meta({ description: 'Unified API resource name', examples: ['products'] }),
    service: z
      .string()
      .meta({ description: 'Apideck ID of service provider', examples: ['shopify'] }),
    status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
  })
  .meta({ ref: 'CreateProductResponse' })

export type CreateProductResponse = z.infer<typeof CreateProductResponseSchema>

export const CreatedAtSchema = z.iso
  .datetime({ offset: true })
  .meta({
    description: 'The date and time when the object was created.',
    examples: ['2020-09-30T07:43:32.000Z'],
    readOnly: true,
  })
  .meta({ ref: 'CreatedAt' })

export type CreatedAt = z.infer<typeof CreatedAtSchema>

export const CreatedBySchema = z
  .string()
  .nullable()
  .meta({ description: 'The user who created the object.', examples: ['12345'], readOnly: true })
  .meta({ ref: 'CreatedBy' })

export type CreatedBy = z.infer<typeof CreatedBySchema>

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

export const DeleteEcommerceCustomerResponseSchema = z
  .object({
    data: UnifiedIdSchema,
    operation: z.string().meta({ description: 'Operation performed', examples: ['delete'] }),
    resource: z
      .string()
      .meta({ description: 'Unified API resource name', examples: ['customers'] }),
    service: z
      .string()
      .meta({ description: 'Apideck ID of service provider', examples: ['shopify'] }),
    status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
  })
  .meta({ ref: 'DeleteEcommerceCustomerResponse' })

export type DeleteEcommerceCustomerResponse = z.infer<typeof DeleteEcommerceCustomerResponseSchema>

export const DeleteEcommerceOrderResponseSchema = z
  .object({
    data: UnifiedIdSchema,
    operation: z.string().meta({ description: 'Operation performed', examples: ['delete'] }),
    resource: z.string().meta({ description: 'Unified API resource name', examples: ['orders'] }),
    service: z
      .string()
      .meta({ description: 'Apideck ID of service provider', examples: ['shopify'] }),
    status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
  })
  .meta({ ref: 'DeleteEcommerceOrderResponse' })

export type DeleteEcommerceOrderResponse = z.infer<typeof DeleteEcommerceOrderResponseSchema>

export const DeleteProductResponseSchema = z
  .object({
    data: UnifiedIdSchema,
    operation: z.string().meta({ description: 'Operation performed', examples: ['delete'] }),
    resource: z.string().meta({ description: 'Unified API resource name', examples: ['products'] }),
    service: z
      .string()
      .meta({ description: 'Apideck ID of service provider', examples: ['shopify'] }),
    status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
  })
  .meta({ ref: 'DeleteProductResponse' })

export type DeleteProductResponse = z.infer<typeof DeleteProductResponseSchema>

export const IdSchema = z
  .string()
  .meta({ description: 'A unique identifier for an object.', examples: ['12345'], readOnly: true })
  .meta({ ref: 'Id' })

export type Id = z.infer<typeof IdSchema>

export const UpdatedAtSchema = z.iso
  .datetime({ offset: true })
  .nullable()
  .meta({
    description: 'The date and time when the object was last updated.',
    examples: ['2020-09-30T07:43:32.000Z'],
    readOnly: true,
  })
  .meta({ ref: 'UpdatedAt' })

export type UpdatedAt = z.infer<typeof UpdatedAtSchema>

export const UpdatedBySchema = z
  .string()
  .nullable()
  .meta({
    description: 'The user who last updated the object.',
    examples: ['12345'],
    readOnly: true,
  })
  .meta({ ref: 'UpdatedBy' })

export type UpdatedBy = z.infer<typeof UpdatedBySchema>

export const DepartmentSchema = z
  .strictObject({
    code: z
      .string()
      .nullable()
      .meta({ examples: ['2'] })
      .exactOptional(),
    created_at: CreatedAtSchema.exactOptional(),
    created_by: CreatedBySchema.exactOptional(),
    description: z
      .string()
      .nullable()
      .meta({ examples: ['R&D'] })
      .exactOptional(),
    id: IdSchema.exactOptional(),
    name: z
      .string()
      .nullable()
      .meta({ description: 'Department name', examples: ['R&D'] })
      .exactOptional(),
    parent_id: z
      .string()
      .meta({ description: 'Parent ID', examples: ['22345'], readOnly: true })
      .exactOptional(),
    updated_at: UpdatedAtSchema.exactOptional(),
    updated_by: UpdatedBySchema.exactOptional(),
  })
  .meta({ ref: 'Department' })

export type Department = z.infer<typeof DepartmentSchema>

export const DescriptionSchema = z
  .string()
  .nullable()
  .meta({ description: 'A description of the object.', examples: ['A description'] })
  .meta({ ref: 'Description' })

export type Description = z.infer<typeof DescriptionSchema>

export const DivisionSchema = z
  .string()
  .nullable()
  .meta({
    description:
      'The division the person is currently in. Usually a collection of departments or teams or regions.',
    examples: ['Europe'],
  })
  .meta({ ref: 'Division' })

export type Division = z.infer<typeof DivisionSchema>

export const EcommerceAddressSchema = z
  .object({
    city: z
      .string()
      .meta({ description: 'City of the billing address.', examples: ['New York'] })
      .exactOptional(),
    company_name: z
      .string()
      .meta({ description: 'Company name of the customer', examples: ['Acme Inc.'] })
      .exactOptional(),
    country: z
      .string()
      .max(2)
      .meta({ description: 'Country of the billing address.', examples: ['US'] })
      .exactOptional(),
    line1: z
      .string()
      .meta({
        description: 'Address line 1 of the billing address.',
        examples: ['123 Main Street'],
      })
      .exactOptional(),
    line2: z
      .string()
      .meta({ description: 'Address line 2 of the billing address.', examples: ['Apt 1'] })
      .exactOptional(),
    postal_code: z
      .string()
      .meta({ description: 'Postal/ZIP code of the billing address.', examples: ['10001'] })
      .exactOptional(),
    state: z
      .string()
      .meta({ description: 'State/province of the billing address.', examples: ['NY'] })
      .exactOptional(),
  })
  .meta({ description: 'An object representing a shipping or billing address.' })
  .meta({ ref: 'EcommerceAddress' })

export type EcommerceAddress = z.infer<typeof EcommerceAddressSchema>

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

export const EcommerceOrderStatusSchema = z
  .enum(['active', 'completed', 'cancelled', 'archived', 'unknown'])
  .meta({ description: 'Current status of the order.', examples: ['active'] })
  .meta({ ref: 'EcommerceOrderStatus' })

export type EcommerceOrderStatus = z.infer<typeof EcommerceOrderStatusSchema>

export const LinkedEcommerceOrderSchema = z
  .strictObject({
    id: IdSchema.exactOptional(),
    status: EcommerceOrderStatusSchema.exactOptional(),
    total: z
      .string()
      .meta({ description: 'The total amount of the order.', examples: ['199.99'] })
      .exactOptional(),
  })
  .meta({ description: 'The order this entity is linked to.' })
  .meta({ ref: 'LinkedEcommerceOrder' })

export type LinkedEcommerceOrder = z.infer<typeof LinkedEcommerceOrderSchema>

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

export const EcommerceCustomerSchema = z
  .strictObject({
    addresses: z
      .array(
        z.strictObject({
          city: z
            .string()
            .meta({ description: 'City of the customer', examples: ['Anytown'] })
            .exactOptional(),
          country: z
            .string()
            .meta({ description: 'Country of the customer', examples: ['US'] })
            .exactOptional(),
          id: IdSchema.exactOptional(),
          line1: z
            .string()
            .meta({
              description: 'First line of the street address of the customer',
              examples: ['Main street'],
            })
            .exactOptional(),
          line2: z
            .string()
            .meta({
              description: 'Second line of the street address of the customer',
              examples: ['apt #'],
            })
            .exactOptional(),
          postal_code: z
            .string()
            .meta({ description: 'Postal code of the customer', examples: ['12345'] })
            .exactOptional(),
          state: z
            .string()
            .meta({ description: 'State of the customer', examples: ['Ohio'] })
            .exactOptional(),
          type: z
            .enum(['billing', 'shipping', 'other'])
            .meta({ examples: ['billing'] })
            .exactOptional(),
        }),
      )
      .meta({ description: 'An array of addresses for the customer.' })
      .exactOptional(),
    company_name: z
      .string()
      .meta({ description: 'Company name of the customer', examples: ['Acme Inc.'] })
      .exactOptional(),
    created_at: CreatedAtSchema.exactOptional(),
    currency: CurrencySchema.exactOptional(),
    emails: z
      .array(EmailSchema)
      .meta({ description: 'An array of email addresses for the customer.' })
      .exactOptional(),
    first_name: z
      .string()
      .meta({ description: 'First name of the customer', examples: ['John'] })
      .exactOptional(),
    id: IdSchema,
    last_name: z
      .string()
      .meta({ description: 'Last name of the customer', examples: ['Doe'] })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Full name of the customer', examples: ['John Doe'] })
      .exactOptional(),
    orders: z.array(LinkedEcommerceOrderSchema).exactOptional(),
    phone_numbers: z
      .array(PhoneNumberSchema)
      .meta({ description: 'An array of phone numbers for the customer.' })
      .exactOptional(),
    status: z
      .enum(['active', 'archived'])
      .meta({ description: 'The current status of the customer', examples: ['active'] })
      .exactOptional(),
    updated_at: UpdatedAtSchema.exactOptional(),
  })
  .meta({ ref: 'EcommerceCustomer' })

export type EcommerceCustomer = z.infer<typeof EcommerceCustomerSchema>

export const EcommerceCustomersFilterSchema = z
  .strictObject({
    email: z
      .string()
      .meta({ description: 'Customer email address to filter on', examples: ['elon@musk.com'] })
      .exactOptional(),
    phone_number: z
      .string()
      .meta({ description: 'Customer phone number to filter on', examples: ['111-111-1111'] })
      .exactOptional(),
  })
  .meta({ examples: [{ email: 'elon@musk.com', phone_number: '111-111-1111' }] })
  .meta({ ref: 'EcommerceCustomersFilter' })

export type EcommerceCustomersFilter = z.infer<typeof EcommerceCustomersFilterSchema>

export const EcommerceDiscountSchema = z
  .object({
    amount: z
      .string()
      .meta({ description: 'The fixed amount of the discount.', examples: ['5.99'] })
      .exactOptional(),
    code: z
      .string()
      .meta({ description: 'The code used to apply the discount.', examples: ['SUMMER20'] })
      .exactOptional(),
    percentage: z
      .string()
      .meta({ description: 'The percentage of the discount.', examples: ['0.1'] })
      .exactOptional(),
  })
  .meta({
    description: 'An object representing a discount applied to an ecommerce order or product.',
  })
  .meta({ ref: 'EcommerceDiscount' })

export type EcommerceDiscount = z.infer<typeof EcommerceDiscountSchema>

export const LinkedEcommerceCustomerSchema = z
  .strictObject({
    company_name: z
      .string()
      .meta({ description: 'Company name of the customer', examples: ['Acme Inc.'] })
      .exactOptional(),
    emails: z.array(EmailSchema).exactOptional(),
    first_name: z
      .string()
      .meta({ description: 'First name of the customer', examples: ['John'] })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description: 'The ID of the customer this entity is linked to.',
        examples: ['12345'],
      }),
    last_name: z
      .string()
      .meta({ description: 'Last name of the customer', examples: ['Doe'] })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Full name of the customer', examples: ['John Doe'] })
      .exactOptional(),
    phone_numbers: z.array(PhoneNumberSchema).exactOptional(),
  })
  .meta({ description: 'The customer this entity is linked to.' })
  .meta({ ref: 'LinkedEcommerceCustomer' })

export type LinkedEcommerceCustomer = z.infer<typeof LinkedEcommerceCustomerSchema>

export const EcommerceOrderLineItemSchema = z
  .object({
    description: z
      .string()
      .meta({
        description: 'The description of the product or variant associated with the line item.',
        examples: [
          'Powerful and portable, the MacBook Pro is perfect for professionals and creatives.',
        ],
      })
      .exactOptional(),
    discounts: z.array(EcommerceDiscountSchema).exactOptional(),
    id: IdSchema.exactOptional(),
    name: z
      .string()
      .meta({
        description: 'The name of the product or variant associated with the line item.',
        examples: ['Midnight 16inch MacBook Pro'],
      }),
    options: z
      .array(
        z.object({
          id: z
            .string()
            .meta({ description: 'A unique identifier for the option.', examples: ['jkl012'] })
            .exactOptional(),
          name: z
            .string()
            .meta({ description: 'The name of the option.', examples: ['Color'] })
            .exactOptional(),
          value: z
            .string()
            .meta({ description: 'The value of the option.', examples: ['Silver'] })
            .exactOptional(),
        }),
      )
      .exactOptional(),
    product_id: z
      .string()
      .meta({
        description: 'A unique identifier for the product associated with the line item.',
        examples: ['def456'],
      })
      .exactOptional(),
    quantity: z
      .string()
      .meta({
        description: 'The quantity of the product or variant associated with the line item.',
        examples: ['2'],
      }),
    sku: z
      .string()
      .meta({
        description: 'The SKU of the product or variant associated with the line item.',
        examples: ['MBP123-16GB-SILVER-13'],
      })
      .exactOptional(),
    tax_amount: z
      .string()
      .meta({
        description:
          'The total tax amount applied to the product or variant associated with the line item.',
        examples: ['1.6'],
      })
      .exactOptional(),
    tax_rate: z
      .string()
      .meta({
        description:
          'The tax rate applied to the product or variant associated with the line item.',
        examples: ['0.08'],
      })
      .exactOptional(),
    total_amount: z
      .string()
      .meta({
        description:
          'The total amount for the product(s) or variant associated with the line item, including taxes and discounts.',
        examples: ['43.18'],
      }),
    unit_price: z
      .string()
      .meta({
        description: 'The unit price of the product or variant associated with the line item.',
        examples: ['19.99'],
      })
      .exactOptional(),
    variant_id: z
      .string()
      .meta({
        description:
          'A unique identifier for the variant of the product associated with the line item, if applicable.',
        examples: ['ghi789'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A single line item of an ecommerce order, representing a product or variant with associated options, quantity, and pricing information.',
  })
  .meta({ ref: 'EcommerceOrderLineItem' })

export type EcommerceOrderLineItem = z.infer<typeof EcommerceOrderLineItemSchema>

export const TrackingItemSchema = z
  .object({
    number: z
      .string()
      .nullable()
      .meta({
        description:
          ' The tracking number associated with the shipment, which can be used to track the progress of the delivery.',
        examples: ['1Z9999999999999999'],
      }),
    provider: z
      .string()
      .nullable()
      .meta({
        description:
          'The name or code of the carrier or shipping company that is handling the shipment.',
        examples: ['UPS'],
      }),
    updated_at: UpdatedAtSchema.exactOptional(),
    url: z
      .string()
      .nullable()
      .meta({
        description:
          "The URL of the carrier's tracking page, which can be used to view detailed information about the shipment's progress.",
        examples: ['https://www.ups.com/track?tracknum=1Z9999999999999999'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents the tracking information associated with an ecommerce order.' })
  .meta({ ref: 'TrackingItem' })

export type TrackingItem = z.infer<typeof TrackingItemSchema>

export const EcommerceOrderSchema = z
  .strictObject({
    billing_address: EcommerceAddressSchema.exactOptional(),
    created_at: CreatedAtSchema.exactOptional(),
    currency: CurrencySchema.exactOptional(),
    customer: LinkedEcommerceCustomerSchema.exactOptional(),
    discounts: z.array(EcommerceDiscountSchema).exactOptional(),
    fulfillment_status: z
      .enum(['pending', 'shipped', 'partial', 'delivered', 'cancelled', 'returned', 'unknown'])
      .meta({ description: 'Current fulfillment status of the order.', examples: ['shipped'] })
      .exactOptional(),
    id: IdSchema,
    line_items: z.array(EcommerceOrderLineItemSchema).exactOptional(),
    note: z
      .string()
      .meta({ description: 'Note for the order.', examples: ['Special instructions for delivery'] })
      .exactOptional(),
    order_number: z
      .string()
      .meta({ description: 'Order number, if any.', examples: ['123456789'] })
      .exactOptional(),
    payment_method: z
      .string()
      .meta({ description: 'Payment method used for this order.', examples: ['credit_card'] })
      .exactOptional(),
    payment_status: z
      .enum(['pending', 'authorized', 'paid', 'partial', 'refunded', 'voided', 'unknown'])
      .meta({ description: 'Current payment status of the order.', examples: ['paid'] })
      .exactOptional(),
    shipping_address: EcommerceAddressSchema.exactOptional(),
    shipping_cost: z
      .string()
      .meta({ description: 'Shipping cost, if any.', examples: ['5.17'] })
      .exactOptional(),
    status: EcommerceOrderStatusSchema.exactOptional(),
    sub_total: z
      .string()
      .meta({ description: 'Sub-total amount, normally before tax.', examples: ['45.17'] })
      .exactOptional(),
    total_amount: z
      .string()
      .meta({ description: 'Total amount due.', examples: ['50.17'] })
      .exactOptional(),
    total_discount: z
      .string()
      .meta({ description: 'Total discount, if any.', examples: ['5.5'] })
      .exactOptional(),
    total_tax: z
      .string()
      .meta({ description: 'Total tax, if any.', examples: ['5.16'] })
      .exactOptional(),
    tracking: z.array(TrackingItemSchema).exactOptional(),
    updated_at: UpdatedAtSchema.exactOptional(),
  })
  .meta({ ref: 'EcommerceOrder' })

export type EcommerceOrder = z.infer<typeof EcommerceOrderSchema>

export const EcommerceOrdersFilterSchema = z
  .strictObject({
    email: z
      .string()
      .meta({ description: 'Customer email address to filter on', examples: ['elon@musk.com'] })
      .exactOptional(),
  })
  .meta({ examples: [{ email: 'elon@musk.com' }] })
  .meta({ ref: 'EcommerceOrdersFilter' })

export type EcommerceOrdersFilter = z.infer<typeof EcommerceOrdersFilterSchema>

export const EcommerceProductSchema = z
  .strictObject({
    categories: z
      .array(
        z.object({
          id: IdSchema.exactOptional(),
          name: z
            .string()
            .meta({ description: 'The name of the category.', examples: ['Laptops'] })
            .exactOptional(),
        }),
      )
      .meta({
        description: 'An array of categories for the product, used for organization and searching.',
      })
      .exactOptional(),
    created_at: CreatedAtSchema.exactOptional(),
    description: z
      .string()
      .meta({
        description: 'A detailed description of the product.',
        examples: [
          'Powerful and portable, the MacBook Pro is perfect for professionals and creatives.',
        ],
      })
      .exactOptional(),
    id: IdSchema,
    images: z
      .array(
        z.object({
          id: IdSchema.exactOptional(),
          url: z
            .string()
            .meta({
              description: 'The URL of an image of the product.',
              examples: ['https://example.com/macbook-pro.jpg'],
            })
            .exactOptional(),
        }),
      )
      .meta({ description: 'An array of image URLs for the product.' })
      .exactOptional(),
    inventory_quantity: z
      .string()
      .meta({ description: 'The quantity of the product in stock.', examples: ['10'] })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'The name of the product as it should be displayed to customers.',
        examples: ['MacBook Pro'],
      })
      .exactOptional(),
    options: z
      .array(
        z.object({
          id: z
            .string()
            .meta({
              description: 'A unique identifier for the option of the product.',
              examples: ['1'],
            })
            .exactOptional(),
          name: z
            .string()
            .meta({ description: 'The name of the option for the product.', examples: ['Color'] })
            .exactOptional(),
          values: z
            .array(
              z
                .string()
                .meta({
                  description: 'The possible values of the option for the product.',
                  examples: ['Red'],
                }),
            )
            .exactOptional(),
        }),
      )
      .meta({ description: 'An array of options for the product.' })
      .exactOptional(),
    price: z
      .string()
      .meta({ description: 'The price of the product.', examples: ['1999.99'] })
      .exactOptional(),
    sku: z
      .string()
      .meta({ description: 'The stock keeping unit of the product.', examples: ['MBP123'] })
      .exactOptional(),
    status: z
      .enum(['active', 'archived'])
      .meta({
        description: 'The current status of the product (active or archived).',
        examples: ['active'],
      })
      .exactOptional(),
    tags: z
      .array(z.string().meta({ examples: ['Apple'] }))
      .meta({
        description: 'An array of tags for the product, used for organization and searching.',
      })
      .exactOptional(),
    updated_at: UpdatedAtSchema.exactOptional(),
    variants: z
      .array(
        z.object({
          id: z
            .string()
            .meta({
              description: 'A unique identifier for the variant of the product.',
              examples: ['1'],
            })
            .exactOptional(),
          images: z
            .array(
              z.object({
                id: IdSchema.exactOptional(),
                url: z
                  .string()
                  .meta({
                    description: 'The URL of an image of the variant.',
                    examples: ['https://example.com/macbook-pro.jpg'],
                  })
                  .exactOptional(),
              }),
            )
            .exactOptional(),
          inventory_quantity: z
            .string()
            .meta({ description: 'The quantity of the variant in stock.', examples: ['5'] })
            .exactOptional(),
          name: z
            .string()
            .meta({
              description: 'The name for the variant, used for displaying to customers.',
              examples: ['Midnight 16inch MacBook Pro'],
            })
            .exactOptional(),
          options: z
            .array(
              z.object({
                id: z
                  .string()
                  .meta({
                    description: 'A unique identifier for the option of the variant.',
                    examples: ['1'],
                  })
                  .exactOptional(),
                name: z
                  .string()
                  .meta({
                    description: 'The name of the option for the variant.',
                    examples: ['Color'],
                  })
                  .exactOptional(),
                value: z
                  .string()
                  .meta({
                    description: 'The value of the option for the variant.',
                    examples: ['Silver'],
                  })
                  .exactOptional(),
              }),
            )
            .exactOptional(),
          price: z
            .string()
            .meta({ description: 'The price of the variant.', examples: ['1999.99'] })
            .exactOptional(),
          sku: z
            .string()
            .meta({
              description: 'The stock keeping unit of the variant.',
              examples: ['MBP123-16GB-SILVER-13'],
            })
            .exactOptional(),
          weight: z
            .string()
            .meta({ description: 'The weight of the variant.', examples: ['1.25'] })
            .exactOptional(),
          weight_unit: z
            .string()
            .meta({
              description: 'The unit of measurement for the weight of the variant.',
              examples: ['lb'],
            })
            .exactOptional(),
        }),
      )
      .exactOptional(),
    weight: z
      .string()
      .meta({ description: 'The weight of the product.', examples: ['1.25'] })
      .exactOptional(),
    weight_unit: z
      .string()
      .meta({
        description: 'The unit of measurement for the weight of the product.',
        examples: ['lb'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'EcommerceProduct' })

export type EcommerceProduct = z.infer<typeof EcommerceProductSchema>

export const EcommerceStoreSchema = z
  .strictObject({
    admin_url: z
      .url()
      .regex(/^https?:\/\//)
      .meta({ description: "The store's admin login URL", examples: ['https://mybrand.com/admin'] })
      .exactOptional(),
    created_at: CreatedAtSchema.exactOptional(),
    id: IdSchema,
    name: z
      .string()
      .meta({ description: "The store's name", examples: ['My Store'] })
      .exactOptional(),
    store_url: z
      .url()
      .regex(/^https?:\/\//)
      .meta({ description: "The store's website URL", examples: ['https://mybrand.com/shop'] })
      .exactOptional(),
    updated_at: UpdatedAtSchema.exactOptional(),
  })
  .meta({ ref: 'EcommerceStore' })

export type EcommerceStore = z.infer<typeof EcommerceStoreSchema>

export const FirstNameSchema = z
  .string()
  .nullable()
  .meta({ description: 'The first name of the person.', examples: ['Elon'] })
  .meta({ ref: 'FirstName' })

export type FirstName = z.infer<typeof FirstNameSchema>

export const GenderSchema = z
  .enum(['male', 'female', 'unisex', 'other', 'not_specified'])
  .nullable()
  .meta({
    description: 'The gender represents the gender identity of a person.',
    examples: ['male'],
  })
  .meta({ ref: 'Gender' })

export type Gender = z.infer<typeof GenderSchema>

export const GetEcommerceCustomerResponseSchema = z
  .object({
    data: EcommerceCustomerSchema,
    operation: z.string().meta({ description: 'Operation performed', examples: ['one'] }),
    resource: z
      .string()
      .meta({ description: 'Unified API resource name', examples: ['customers'] }),
    service: z
      .string()
      .meta({ description: 'Apideck ID of service provider', examples: ['shopify'] }),
    status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
  })
  .meta({ ref: 'GetEcommerceCustomerResponse' })

export type GetEcommerceCustomerResponse = z.infer<typeof GetEcommerceCustomerResponseSchema>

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

export const GetEcommerceCustomersResponseSchema = z
  .object({
    data: z.array(EcommerceCustomerSchema),
    links: LinksSchema.exactOptional(),
    meta: MetaSchema.exactOptional(),
    operation: z.string().meta({ description: 'Operation performed', examples: ['all'] }),
    resource: z
      .string()
      .meta({ description: 'Unified API resource name', examples: ['customers'] }),
    service: z
      .string()
      .meta({ description: 'Apideck ID of service provider', examples: ['shopify'] }),
    status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
  })
  .meta({ ref: 'GetEcommerceCustomersResponse' })

export type GetEcommerceCustomersResponse = z.infer<typeof GetEcommerceCustomersResponseSchema>

export const GetEcommerceOrderResponseSchema = z
  .object({
    data: EcommerceOrderSchema,
    operation: z.string().meta({ description: 'Operation performed', examples: ['one'] }),
    resource: z.string().meta({ description: 'Unified API resource name', examples: ['orders'] }),
    service: z
      .string()
      .meta({ description: 'Apideck ID of service provider', examples: ['shopify'] }),
    status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
  })
  .meta({ ref: 'GetEcommerceOrderResponse' })

export type GetEcommerceOrderResponse = z.infer<typeof GetEcommerceOrderResponseSchema>

export const GetEcommerceOrdersResponseSchema = z
  .object({
    data: z.array(EcommerceOrderSchema),
    links: LinksSchema.exactOptional(),
    meta: MetaSchema.exactOptional(),
    operation: z.string().meta({ description: 'Operation performed', examples: ['all'] }),
    resource: z.string().meta({ description: 'Unified API resource name', examples: ['orders'] }),
    service: z
      .string()
      .meta({ description: 'Apideck ID of service provider', examples: ['shopify'] }),
    status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
  })
  .meta({ ref: 'GetEcommerceOrdersResponse' })

export type GetEcommerceOrdersResponse = z.infer<typeof GetEcommerceOrdersResponseSchema>

export const GetProductResponseSchema = z
  .object({
    data: EcommerceProductSchema,
    operation: z.string().meta({ description: 'Operation performed', examples: ['one'] }),
    resource: z.string().meta({ description: 'Unified API resource name', examples: ['products'] }),
    service: z
      .string()
      .meta({ description: 'Apideck ID of service provider', examples: ['shopify'] }),
    status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
  })
  .meta({ ref: 'GetProductResponse' })

export type GetProductResponse = z.infer<typeof GetProductResponseSchema>

export const GetProductsResponseSchema = z
  .object({
    data: z.array(EcommerceProductSchema),
    links: LinksSchema.exactOptional(),
    meta: MetaSchema.exactOptional(),
    operation: z.string().meta({ description: 'Operation performed', examples: ['all'] }),
    resource: z.string().meta({ description: 'Unified API resource name', examples: ['products'] }),
    service: z
      .string()
      .meta({ description: 'Apideck ID of service provider', examples: ['shopify'] }),
    status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
  })
  .meta({ ref: 'GetProductsResponse' })

export type GetProductsResponse = z.infer<typeof GetProductsResponseSchema>

export const GetStoreResponseSchema = z
  .object({
    data: EcommerceStoreSchema,
    operation: z.string().meta({ description: 'Operation performed', examples: ['one'] }),
    resource: z.string().meta({ description: 'Unified API resource name', examples: ['stores'] }),
    service: z
      .string()
      .meta({ description: 'Apideck ID of service provider', examples: ['shopify'] }),
    status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
  })
  .meta({ ref: 'GetStoreResponse' })

export type GetStoreResponse = z.infer<typeof GetStoreResponseSchema>

export const GetStoresResponseSchema = z
  .object({
    data: z.array(EcommerceStoreSchema),
    links: LinksSchema.exactOptional(),
    meta: MetaSchema.exactOptional(),
    operation: z.string().meta({ description: 'Operation performed', examples: ['all'] }),
    resource: z.string().meta({ description: 'Unified API resource name', examples: ['stores'] }),
    service: z
      .string()
      .meta({ description: 'Apideck ID of service provider', examples: ['shopify'] }),
    status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
  })
  .meta({ ref: 'GetStoresResponse' })

export type GetStoresResponse = z.infer<typeof GetStoresResponseSchema>

export const LanguageSchema = z
  .string()
  .nullable()
  .meta({
    description: 'language code according to ISO 639-1. For the United States - EN',
    examples: ['EN'],
  })
  .meta({ ref: 'Language' })

export type Language = z.infer<typeof LanguageSchema>

export const LastNameSchema = z
  .string()
  .nullable()
  .meta({ description: 'The last name of the person.', examples: ['Musk'] })
  .meta({ ref: 'LastName' })

export type LastName = z.infer<typeof LastNameSchema>

export const MiddleNameSchema = z
  .string()
  .nullable()
  .meta({ description: 'Middle name of the person.', examples: ['D.'] })
  .meta({ ref: 'MiddleName' })

export type MiddleName = z.infer<typeof MiddleNameSchema>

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

export const PaymentUnitSchema = z
  .enum(['hour', 'week', 'month', 'year', 'paycheck'])
  .meta({ description: 'Unit of measurement for employee compensation.', examples: ['year'] })
  .meta({ ref: 'PaymentUnit' })

export type PaymentUnit = z.infer<typeof PaymentUnitSchema>

export const PhotoUrlSchema = z
  .string()
  .nullable()
  .meta({
    description: 'The URL of the photo of a person.',
    examples: ['https://unavatar.io/elon-musk'],
  })
  .meta({ ref: 'PhotoUrl' })

export type PhotoUrl = z.infer<typeof PhotoUrlSchema>

export const TitleSchema = z
  .string()
  .nullable()
  .meta({ description: 'The job title of the person.', examples: ['CEO'] })
  .meta({ ref: 'Title' })

export type Title = z.infer<typeof TitleSchema>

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

export const UpdateEcommerceCustomerResponseSchema = z
  .object({
    data: UnifiedIdSchema,
    operation: z.string().meta({ description: 'Operation performed', examples: ['update'] }),
    resource: z
      .string()
      .meta({ description: 'Unified API resource name', examples: ['customers'] }),
    service: z
      .string()
      .meta({ description: 'Apideck ID of service provider', examples: ['shopify'] }),
    status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
  })
  .meta({ ref: 'UpdateEcommerceCustomerResponse' })

export type UpdateEcommerceCustomerResponse = z.infer<typeof UpdateEcommerceCustomerResponseSchema>

export const UpdateEcommerceOrderResponseSchema = z
  .object({
    data: UnifiedIdSchema,
    operation: z.string().meta({ description: 'Operation performed', examples: ['update'] }),
    resource: z.string().meta({ description: 'Unified API resource name', examples: ['orders'] }),
    service: z
      .string()
      .meta({ description: 'Apideck ID of service provider', examples: ['shopify'] }),
    status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
  })
  .meta({ ref: 'UpdateEcommerceOrderResponse' })

export type UpdateEcommerceOrderResponse = z.infer<typeof UpdateEcommerceOrderResponseSchema>

export const UpdateProductResponseSchema = z
  .object({
    data: UnifiedIdSchema,
    operation: z.string().meta({ description: 'Operation performed', examples: ['update'] }),
    resource: z.string().meta({ description: 'Unified API resource name', examples: ['products'] }),
    service: z
      .string()
      .meta({ description: 'Apideck ID of service provider', examples: ['shopify'] }),
    status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
  })
  .meta({ ref: 'UpdateProductResponse' })

export type UpdateProductResponse = z.infer<typeof UpdateProductResponseSchema>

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

export const ApplicationIdParamsSchema = resolver(z.string())
export const ConsumerIdParamsSchema = resolver(z.string())
export const CursorParamsSchema = resolver(z.string().nullable())
export const CustomersFilterParamsSchema = resolver(EcommerceCustomersFilterSchema)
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
export const OrdersFilterParamsSchema = resolver(EcommerceOrdersFilterSchema)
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
export const CreateEcommerceCustomerResponseResponse = {
  content: { 'application/json': { schema: resolver(CreateEcommerceCustomerResponseSchema) } },
  description: 'Customers',
}
export const CreateEcommerceOrderResponseResponse = {
  content: { 'application/json': { schema: resolver(CreateEcommerceOrderResponseSchema) } },
  description: 'Orders',
}
export const CreateProductResponseResponse = {
  content: { 'application/json': { schema: resolver(CreateProductResponseSchema) } },
  description: 'Products',
}
export const DeleteEcommerceCustomerResponseResponse = {
  content: { 'application/json': { schema: resolver(DeleteEcommerceCustomerResponseSchema) } },
  description: 'Customers',
}
export const DeleteEcommerceOrderResponseResponse = {
  content: { 'application/json': { schema: resolver(DeleteEcommerceOrderResponseSchema) } },
  description: 'Orders',
}
export const DeleteProductResponseResponse = {
  content: { 'application/json': { schema: resolver(DeleteProductResponseSchema) } },
  description: 'Products',
}
export const GetEcommerceCustomerResponseResponse = {
  content: { 'application/json': { schema: resolver(GetEcommerceCustomerResponseSchema) } },
  description: 'Customers',
}
export const GetEcommerceCustomersResponseResponse = {
  content: { 'application/json': { schema: resolver(GetEcommerceCustomersResponseSchema) } },
  description: 'Customers',
}
export const GetEcommerceOrderResponseResponse = {
  content: { 'application/json': { schema: resolver(GetEcommerceOrderResponseSchema) } },
  description: 'Orders',
}
export const GetEcommerceOrdersResponseResponse = {
  content: { 'application/json': { schema: resolver(GetEcommerceOrdersResponseSchema) } },
  description: 'Orders',
}
export const GetProductResponseResponse = {
  content: { 'application/json': { schema: resolver(GetProductResponseSchema) } },
  description: 'Products',
}
export const GetProductsResponseResponse = {
  content: { 'application/json': { schema: resolver(GetProductsResponseSchema) } },
  description: 'Products',
}
export const GetStoreResponseResponse = {
  content: { 'application/json': { schema: resolver(GetStoreResponseSchema) } },
  description: 'Stores',
}
export const GetStoresResponseResponse = {
  content: { 'application/json': { schema: resolver(GetStoresResponseSchema) } },
  description: 'Stores',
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
export const UpdateEcommerceCustomerResponseResponse = {
  content: { 'application/json': { schema: resolver(UpdateEcommerceCustomerResponseSchema) } },
  description: 'Customers',
}
export const UpdateEcommerceOrderResponseResponse = {
  content: { 'application/json': { schema: resolver(UpdateEcommerceOrderResponseSchema) } },
  description: 'Orders',
}
export const UpdateProductResponseResponse = {
  content: { 'application/json': { schema: resolver(UpdateProductResponseSchema) } },
  description: 'Products',
}
