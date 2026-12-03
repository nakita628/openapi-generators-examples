import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AddressIdSchema,
  AddressSchema,
  BusinessIdSchema,
  BusinessSchema,
  ContactsCreateSchema,
  CountryCodeSchema,
  CreditBalanceSchema,
  CustomDataSchema,
  CustomerAuthenticationTokenSchema,
  CustomerCreateSchema,
  CustomerIdSchema,
  CustomerIncludesSchema,
  CustomerPaymentMethodSchema,
  CustomerPortalSessionSchema,
  CustomerSchema,
  EmailSchema,
  ImportMetaSchema,
  MetaSchema,
  NameSchema,
  PaginatedMetaSchema,
  StatusQuerySchema,
  StatusSchema,
  SubscriptionIdSchema,
} from '../components'

const t = initTRPC.create()

export const customersRouter = t.router({
  getCustomersCustomerIdAddresses: t.procedure
    .input(
      type({
        'id?': 'string[]',
        'after?': 'string',
        'per_page?': 'number.integer <= 200',
        'order_by?': 'string',
        'status?': type(StatusQuerySchema).array(),
        'search?': type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
        customer_id: CustomerIdSchema,
      }),
    )
    .output(type({ data: type(AddressSchema).array(), meta: PaginatedMetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomersCustomerIdAddresses: t.procedure
    .input(
      type({
        customer_id: CustomerIdSchema,
        'id?': AddressIdSchema,
        'description?': type('string | null').describe('Memorable description for this address.'),
        'first_line?': type('string | null').describe('First line of this address.'),
        'second_line?': type('string | null').describe('Second line of this address.'),
        'city?': type('string | null').describe('City of this address.'),
        'postal_code?': type('string | null').describe(
          'ZIP or postal code of this address. Required for some countries.',
        ),
        'region?': type('string | null').describe('State, county, or region of this address.'),
        country_code: CountryCodeSchema.describe(
          'Supported two-letter ISO 3166-1 alpha-2 country code for this address.',
        ),
        'custom_data?': type(CustomDataSchema)
          .or('null')
          .describe('Your own structured key-value data.'),
        'import_meta?': type(ImportMetaSchema)
          .or('null')
          .describe('Import information for this entity. `null` if this entity is not imported.'),
      }),
    )
    .output(type({ data: AddressSchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomersCustomerIdAddressesAddressId: t.procedure
    .input(type({ address_id: 'string', customer_id: CustomerIdSchema }))
    .output(type({ data: AddressSchema, meta: MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCustomersCustomerIdAddressesAddressId: t.procedure
    .input(
      type({
        address_id: 'string',
        customer_id: CustomerIdSchema,
        'description?': type('string | null').describe('Memorable description for this address.'),
        'first_line?': type('string | null').describe('First line of this address.'),
        'second_line?': type('string | null').describe('Second line of this address.'),
        'city?': type('string | null').describe('City of this address.'),
        'postal_code?': type('string | null').describe(
          'ZIP or postal code of this address. Required for some countries.',
        ),
        'region?': type('string | null').describe('State, county, or region of this address.'),
        'country_code?': CountryCodeSchema.describe(
          'Supported two-letter ISO 3166-1 alpha-2 country code for this address.',
        ),
        'custom_data?': type(CustomDataSchema)
          .or('null')
          .describe('Your own structured key-value data.'),
        'status?': StatusSchema,
      }),
    )
    .output(type({ data: AddressSchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomersCustomerIdBusinesses: t.procedure
    .input(
      type({
        'id?': 'string[]',
        'after?': 'string',
        'per_page?': 'number.integer <= 200',
        'order_by?': 'string',
        'status?': type(StatusQuerySchema).array(),
        'search?': type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
        customer_id: CustomerIdSchema,
      }),
    )
    .output(type({ data: type(BusinessSchema).array(), meta: PaginatedMetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomersCustomerIdBusinesses: t.procedure
    .input(
      type({
        customer_id: CustomerIdSchema,
        'id?': BusinessIdSchema,
        name: NameSchema.describe('Name of this business.'),
        'company_number?': type('string | null').describe('Company number for this business.'),
        'tax_identifier?': type('string | null').describe('Tax or VAT Number for this business.'),
        'contacts?': type(type(ContactsCreateSchema).array())
          .or('null')
          .describe(
            'List of contacts related to this business, typically used for sending invoices.',
          ),
        'custom_data?': type(CustomDataSchema)
          .or('null')
          .describe('Your own structured key-value data.'),
        'import_meta?': type(ImportMetaSchema)
          .or('null')
          .describe('Import information for this entity. `null` if this entity is not imported.'),
      }),
    )
    .output(type({ data: BusinessSchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomersCustomerIdBusinessesBusinessId: t.procedure
    .input(type({ business_id: 'string', customer_id: CustomerIdSchema }))
    .output(type({ data: BusinessSchema, meta: MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCustomersCustomerIdBusinessesBusinessId: t.procedure
    .input(
      type({
        business_id: 'string',
        customer_id: CustomerIdSchema,
        'name?': NameSchema.describe('Name of this business.'),
        'company_number?': type('string | null').describe('Company number for this business.'),
        'tax_identifier?': type('string | null').describe('Tax or VAT Number for this business.'),
        'status?': StatusSchema,
        'contacts?': type(type(ContactsCreateSchema).array())
          .or('null')
          .describe(
            'List of contacts related to this business, typically used for sending invoices.',
          ),
        'custom_data?': type(CustomDataSchema)
          .or('null')
          .describe('Your own structured key-value data.'),
      }),
    )
    .output(type({ data: BusinessSchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomers: t.procedure
    .input(
      type({
        'id?': 'string[]',
        'after?': 'string',
        'per_page?': 'number.integer <= 200',
        'email?': type('string[]').and(type('unknown[] <= 100')),
        'order_by?': 'string',
        'status?': type(StatusQuerySchema).array(),
        'search?': type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
      }),
    )
    .output(type({ data: type(CustomerSchema).array(), meta: PaginatedMetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomers: t.procedure
    .input(CustomerCreateSchema)
    .output(type({ data: CustomerSchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomersCustomerId: t.procedure
    .input(type({ customer_id: CustomerIdSchema }))
    .output(type({ data: CustomerIncludesSchema, meta: MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCustomersCustomerId: t.procedure
    .input(
      type({
        customer_id: CustomerIdSchema,
        'name?': type(NameSchema)
          .or('null')
          .describe(
            'Full name of this customer. Required when creating transactions where `collection_mode` is `manual` (invoices).',
          ),
        'email?': EmailSchema.describe('Email address for this customer.'),
        'marketing_consent?': type('boolean').describe(
          'Whether this customer opted into marketing from you. `false` unless customers check the marketing consent box\nwhen using Paddle Checkout. Set automatically by Paddle.',
        ),
        'status?': StatusSchema,
        'custom_data?': type(CustomDataSchema)
          .or('null')
          .describe('Your own structured key-value data.'),
        'locale?': type('string').describe('Valid IETF BCP 47 short form locale tag.'),
        'import_meta?': type(ImportMetaSchema)
          .or('null')
          .describe('Import information for this entity. `null` if this entity is not imported.'),
      }),
    )
    .output(type({ data: CustomerSchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomersCustomerIdCreditBalances: t.procedure
    .input(type({ customer_id: CustomerIdSchema, 'currency_code?': 'string[]' }))
    .output(type({ data: type(CreditBalanceSchema).array(), meta: MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomersCustomerIdAuthToken: t.procedure
    .input(type({ customer_id: CustomerIdSchema }))
    .output(type({ data: CustomerAuthenticationTokenSchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomersCustomerIdPortalSessions: t.procedure
    .input(
      type({
        customer_id: CustomerIdSchema,
        'subscription_ids?': type(type(SubscriptionIdSchema).array())
          .and(type('unknown[] <= 25'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe(
            'List of subscriptions to create authenticated customer portal deep links for.',
          ),
      }),
    )
    .output(type({ data: CustomerPortalSessionSchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomersCustomerIdPaymentMethods: t.procedure
    .input(
      type({
        customer_id: CustomerIdSchema,
        'after?': 'string',
        'per_page?': 'number.integer <= 200',
        'address_id?': 'string[]',
        'order_by?': 'string',
        'supports_checkout?': 'boolean',
      }),
    )
    .output(type({ data: type(CustomerPaymentMethodSchema).array(), meta: PaginatedMetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomersCustomerIdPaymentMethodsPaymentMethodId: t.procedure
    .input(type({ customer_id: CustomerIdSchema, payment_method_id: 'string' }))
    .output(type({ data: CustomerPaymentMethodSchema, meta: MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCustomersCustomerIdPaymentMethodsPaymentMethodId: t.procedure
    .input(type({ customer_id: CustomerIdSchema, payment_method_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
