import { Elysia, t } from 'elysia'
import {
  AddressSchema,
  AddressCitySchema,
  AddressCreateSchema,
  AddressDescriptionSchema,
  AddressFirstLineSchema,
  AddressIdSchema,
  AddressPostalCodeSchema,
  AddressRegionSchema,
  AddressSecondLineSchema,
  AddressUpdateSchema,
  ApiErrorSchema,
  BusinessSchema,
  BusinessContactsItemSchema,
  BusinessCreateSchema,
  BusinessIdSchema,
  BusinessUpdateSchema,
  CardSchema,
  CardCardholderNameSchema,
  CardExpiryMonthSchema,
  CardExpiryYearSchema,
  CardLast4Schema,
  CardTypeSchema,
  ContactsCreateSchema,
  CountryCodeSchema,
  CountryCodeNonSupportedSchema,
  CountryCodeSupportedSchema,
  CreatedAtSchema,
  CreditBalanceSchema,
  CurrencyCodeSchema,
  CustomDataSchema,
  CustomerSchema,
  CustomerAuthTokenSchema,
  CustomerAuthenticationTokenSchema,
  CustomerBalanceSchema,
  CustomerCreateSchema,
  CustomerIdSchema,
  CustomerIncludesSchema,
  CustomerPaymentMethodSchema,
  CustomerPaymentMethodOriginSchema,
  CustomerPaymentMethodTypeSchema,
  CustomerPortalSessionSchema,
  CustomerPortalSessionCreateSchema,
  CustomerPortalSessionIdSchema,
  CustomerPortalSessionUrlsSchema,
  CustomerPortalSessionUrlsGeneralSchema,
  CustomerPortalSessionUrlsSubscriptionsItemSchema,
  CustomerUpdateSchema,
  EmailSchema,
  ErrorItemSchema,
  ErrorResponseSchema,
  ErrorResponseTypeSchema,
  ExternalIdSchema,
  ImportMetaSchema,
  KoreaLocalUnderlyingDetailsSchema,
  KoreaLocalUnderlyingPaymentMethodTypeSchema,
  MetaSchema,
  NameSchema,
  PaginatedMetaSchema,
  PaginationSchema,
  PaymentMethodIdSchema,
  PaypalSchema,
  SavedAtSchema,
  SouthKoreaLocalCardSchema,
  SouthKoreaLocalCardTypeSchema,
  StatusSchema,
  SubscriptionIdSchema,
  TimestampSchema,
  UnderlyingDetailsSchema,
  UpdatedAtSchema,
} from '../../components/schemas'
import { CustomersModel } from './model'

export const customers = new Elysia()
  .model({
    Address: AddressSchema,
    AddressCity: AddressCitySchema,
    AddressCreate: AddressCreateSchema,
    AddressDescription: AddressDescriptionSchema,
    AddressFirstLine: AddressFirstLineSchema,
    AddressId: AddressIdSchema,
    AddressPostalCode: AddressPostalCodeSchema,
    AddressRegion: AddressRegionSchema,
    AddressSecondLine: AddressSecondLineSchema,
    AddressUpdate: AddressUpdateSchema,
    ApiError: ApiErrorSchema,
    Business: BusinessSchema,
    BusinessContactsItem: BusinessContactsItemSchema,
    BusinessCreate: BusinessCreateSchema,
    BusinessId: BusinessIdSchema,
    BusinessUpdate: BusinessUpdateSchema,
    Card: CardSchema,
    CardCardholderName: CardCardholderNameSchema,
    CardExpiryMonth: CardExpiryMonthSchema,
    CardExpiryYear: CardExpiryYearSchema,
    CardLast4: CardLast4Schema,
    CardType: CardTypeSchema,
    ContactsCreate: ContactsCreateSchema,
    CountryCode: CountryCodeSchema,
    CountryCodeNonSupported: CountryCodeNonSupportedSchema,
    CountryCodeSupported: CountryCodeSupportedSchema,
    CreatedAt: CreatedAtSchema,
    CreditBalance: CreditBalanceSchema,
    CurrencyCode: CurrencyCodeSchema,
    CustomData: CustomDataSchema,
    Customer: CustomerSchema,
    CustomerAuthToken: CustomerAuthTokenSchema,
    CustomerAuthenticationToken: CustomerAuthenticationTokenSchema,
    CustomerBalance: CustomerBalanceSchema,
    CustomerCreate: CustomerCreateSchema,
    CustomerId: CustomerIdSchema,
    CustomerIncludes: CustomerIncludesSchema,
    CustomerPaymentMethod: CustomerPaymentMethodSchema,
    CustomerPaymentMethodOrigin: CustomerPaymentMethodOriginSchema,
    CustomerPaymentMethodType: CustomerPaymentMethodTypeSchema,
    CustomerPortalSession: CustomerPortalSessionSchema,
    CustomerPortalSessionCreate: CustomerPortalSessionCreateSchema,
    CustomerPortalSessionId: CustomerPortalSessionIdSchema,
    CustomerPortalSessionUrls: CustomerPortalSessionUrlsSchema,
    CustomerPortalSessionUrlsGeneral: CustomerPortalSessionUrlsGeneralSchema,
    CustomerPortalSessionUrlsSubscriptionsItem: CustomerPortalSessionUrlsSubscriptionsItemSchema,
    CustomerUpdate: CustomerUpdateSchema,
    Email: EmailSchema,
    ErrorItem: ErrorItemSchema,
    ErrorResponse: ErrorResponseSchema,
    ErrorResponseType: ErrorResponseTypeSchema,
    ExternalId: ExternalIdSchema,
    ImportMeta: ImportMetaSchema,
    KoreaLocalUnderlyingDetails: KoreaLocalUnderlyingDetailsSchema,
    KoreaLocalUnderlyingPaymentMethodType: KoreaLocalUnderlyingPaymentMethodTypeSchema,
    Meta: MetaSchema,
    Name: NameSchema,
    PaginatedMeta: PaginatedMetaSchema,
    Pagination: PaginationSchema,
    PaymentMethodId: PaymentMethodIdSchema,
    Paypal: PaypalSchema,
    SavedAt: SavedAtSchema,
    SouthKoreaLocalCard: SouthKoreaLocalCardSchema,
    SouthKoreaLocalCardType: SouthKoreaLocalCardTypeSchema,
    Status: StatusSchema,
    SubscriptionId: SubscriptionIdSchema,
    Timestamp: TimestampSchema,
    UnderlyingDetails: UnderlyingDetailsSchema,
    UpdatedAt: UpdatedAtSchema,
  })
  .get('/customers/:customer_id/addresses', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: CustomersModel.listAddressesParams,
    query: CustomersModel.listAddressesQuery,
    headers: CustomersModel.listAddressesHeaders,
    response: { 200: CustomersModel.listAddressesResponse200, default: 'ErrorResponse' },
    detail: {
      tags: ['Addresses'],
      summary: 'List addresses for a customer',
      description:
        'Returns a paginated list of addresses for a customer. Use the query parameters to page through results.\n\nBy default, Paddle returns addresses that are `active`. Use the `status` query parameter to return addresses that are archived.',
      operationId: 'list-addresses',
    },
  })
  .post('/customers/:customer_id/addresses', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CustomersModel.createAddressParams,
    body: 'AddressCreate',
    response: { 201: CustomersModel.createAddressResponse201, default: 'ErrorResponse' },
    detail: {
      tags: ['Addresses'],
      summary: 'Create an address for a customer',
      description:
        'Creates a new address for a customer.\n\nFor tax calculation, fraud prevention, and compliance purposes, you must include a `postal_code` when creating addresses for some countries. For example, ZIP codes in the USA and postcodes in the UK. See: [Supported countries](https://developer.paddle.com/concepts/sell/supported-countries-locales)\n\nIf successful, your response includes a copy of the new address entity.',
      operationId: 'create-address',
    },
  })
  .get('/customers/:customer_id/addresses/:address_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: CustomersModel.getAddressParams,
    response: { 200: CustomersModel.getAddressResponse200, default: 'ErrorResponse' },
    detail: {
      tags: ['Addresses'],
      summary: 'Get an address for a customer',
      description: 'Returns an address for a customer using its ID and related customer ID.',
      operationId: 'get-address',
    },
  })
  .patch('/customers/:customer_id/addresses/:address_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CustomersModel.updateAddressParams,
    body: 'AddressUpdate',
    response: { 200: CustomersModel.updateAddressResponse200, default: 'ErrorResponse' },
    detail: {
      tags: ['Addresses'],
      summary: 'Update an address for a customer',
      description:
        'Updates an address for a customer using its ID and related customer ID.\n\nIf successful, your response includes a copy of the updated address entity.',
      operationId: 'update-address',
    },
  })
  .get('/customers/:customer_id/businesses', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: CustomersModel.listBusinessesParams,
    query: CustomersModel.listBusinessesQuery,
    headers: CustomersModel.listBusinessesHeaders,
    response: { 200: CustomersModel.listBusinessesResponse200, default: 'ErrorResponse' },
    detail: {
      tags: ['Businesses'],
      summary: 'List businesses for a customer',
      description:
        'Returns a paginated list of businesses for a customer. Use the query parameters to page through results.\n\nBy default, Paddle returns businesses that are `active`. Use the `status` query parameter to return businesses that are archived.',
      operationId: 'list-businesses',
    },
  })
  .post('/customers/:customer_id/businesses', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CustomersModel.createBusinessParams,
    body: 'BusinessCreate',
    response: { 201: CustomersModel.createBusinessResponse201, default: 'ErrorResponse' },
    detail: {
      tags: ['Businesses'],
      summary: 'Create a business for a customer',
      description:
        'Creates a new business for a customer.\n\nIf successful, your response includes a copy of the new business entity.',
      operationId: 'create-business',
    },
  })
  .get('/customers/:customer_id/businesses/:business_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: CustomersModel.getBusinessParams,
    response: { 200: CustomersModel.getBusinessResponse200, default: 'ErrorResponse' },
    detail: {
      tags: ['Businesses'],
      summary: 'Get a business for a customer',
      description: 'Returns a business for a customer using its ID and related customer ID.',
      operationId: 'get-business',
    },
  })
  .patch('/customers/:customer_id/businesses/:business_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CustomersModel.updateBusinessParams,
    body: 'BusinessUpdate',
    response: { 200: CustomersModel.updateBusinessResponse200, default: 'ErrorResponse' },
    detail: {
      tags: ['Businesses'],
      summary: 'Update a business for a customer',
      description:
        'Updates a business for a customer using its ID and related customer ID.\n\nIf successful, your response includes a copy of the updated business entity.',
      operationId: 'update-business',
    },
  })
  .get('/customers', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: CustomersModel.listCustomersQuery,
    headers: CustomersModel.listCustomersHeaders,
    response: { 200: CustomersModel.listCustomersResponse200, default: 'ErrorResponse' },
    detail: {
      tags: ['Customers'],
      summary: 'List customers',
      description:
        'Returns a paginated list of customers. Use the query parameters to page through results.\n\nBy default, Paddle returns customers that are `active`. Use the `status` query parameter to return customers that are archived.',
      operationId: 'list-customers',
    },
  })
  .post('/customers', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CustomerCreate',
    response: { 201: CustomersModel.createCustomerResponse201, default: 'ErrorResponse' },
    detail: {
      tags: ['Customers'],
      summary: 'Create a customer',
      description:
        'Creates a new customer.\n\nIf successful, your response includes a copy of the new customer entity.',
      operationId: 'create-customer',
    },
  })
  .get('/customers/:customer_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: CustomersModel.getCustomerParams,
    response: { 200: CustomersModel.getCustomerResponse200, default: 'ErrorResponse' },
    detail: {
      tags: ['Customers'],
      summary: 'Get a customer',
      description: 'Returns a customer using its ID.',
      operationId: 'get-customer',
    },
  })
  .patch('/customers/:customer_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CustomersModel.updateCustomerParams,
    body: 'CustomerUpdate',
    response: { 200: CustomersModel.updateCustomerResponse200, default: 'ErrorResponse' },
    detail: {
      tags: ['Customers'],
      summary: 'Update a customer',
      description:
        'Updates a customer using its ID.\n\nIf successful, your response includes a copy of the updated customer entity.',
      operationId: 'update-customer',
    },
  })
  .get('/customers/:customer_id/credit-balances', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CustomersModel.listCreditBalancesParams,
    query: CustomersModel.listCreditBalancesQuery,
    response: { 200: CustomersModel.listCreditBalancesResponse200, default: 'ErrorResponse' },
    detail: {
      tags: ['Customers'],
      summary: 'List credit balances for a customer',
      description:
        "Returns a list of credit balances for each currency for a customer. Each balance has three totals:\n\n* `available`: total available to use.\n* `reserved`: total temporarily reserved for billed transactions.\n* `used`: total amount of credit used.\n\nCredit is added to the `available` total initially. When used, it moves to the `used` total.\n\nThe `reserved` total is used when a credit balance is applied to a transaction that's marked as `billed`, like when working with an issued invoice. It's not available for other transactions at this point, but isn't considered `used` until the transaction is completed. If a `billed` transaction is `canceled`, any reserved credit moves back to `available`.\n\nCredit balances are created automatically by Paddle when you take an action that results in Paddle creating a credit for a customer, like making prorated changes to a subscription. An empty `data` array is returned where a customer has no credit balances.\n\nThe response is not paginated.",
      operationId: 'list-credit-balances',
    },
  })
  .post('/customers/:customer_id/auth-token', ({ params }) => { throw new Error('Not implemented') }, {
    params: CustomersModel.generateCustomerAuthenticationTokenParams,
    response: {
      200: CustomersModel.generateCustomerAuthenticationTokenResponse200,
      default: 'ErrorResponse',
    },
    detail: {
      tags: ['Customers'],
      summary: 'Generate an authentication token for a customer',
      description:
        "Generates an authentication token for a customer. You can pass a generated authentication token to Paddle.js when opening a checkout to let customers work with saved payment methods.\n\nAuthentication tokens are temporary and shouldn't be cached. They're valid until the `expires_at` date returned in the response.",
      operationId: 'generate-customer-authentication-token',
    },
  })
  .post('/customers/:customer_id/portal-sessions', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CustomersModel.createCustomerPortalSessionParams,
    body: 'CustomerPortalSessionCreate',
    response: {
      201: CustomersModel.createCustomerPortalSessionResponse201,
      default: 'ErrorResponse',
    },
    detail: {
      tags: ['Customer portals'],
      summary: 'Create a customer portal session',
      description:
        "Creates a customer portal session for a customer.\n\nThe [customer portal](https://developer.paddle.com/concepts/customer-portal) is a secure, Paddle-hosted site that allows\ncustomers to manage their own subscriptions, payments, and account information without you having to build custom billing screens.\n\nCustomers can:\n\n* View transaction history\n* Download invoices\n* Update payment methods\n* Manage their subscriptions including making changes or cancellations\n* Revise details on completed transactions\n\nYou can create a customer portal session to generate authenticated links for a customer\nso that they're automatically signed in to the portal. It's typically used when linking to\nthe customer portal from your app where customers are already authenticated.\n\nYou can include an array of `subscription_ids` to generate authenticated portal links that let customers make\nchanges to their subscriptions. You can use these links as part of subscription management workflows rather than\nbuilding your own billing screens.\n\nCustomer portal sessions are temporary and shouldn't be cached.\n\nThe customer portal is fully hosted by Paddle. For security and the best customer experience, don't embed the customer\nportal in an iframe.",
      operationId: 'create-customer-portal-session',
    },
  })
  .get('/customers/:customer_id/payment-methods', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: CustomersModel.listCustomerPaymentMethodsParams,
    query: CustomersModel.listCustomerPaymentMethodsQuery,
    headers: CustomersModel.listCustomerPaymentMethodsHeaders,
    response: {
      200: CustomersModel.listCustomerPaymentMethodsResponse200,
      default: 'ErrorResponse',
    },
    detail: {
      tags: ['Payment methods'],
      summary: 'List payment methods for a customer',
      description:
        'Returns a paginated list of payment methods that a customer has saved.  Use the query parameters to page through results.\n\nCustomers can choose to save payment methods when purchasing one-time items and subscriptions by checking a box when completing checkout. You can present customers with their saved payment methods when they make a purchase in the future.\n\nReturns an empty list where customers have not saved any payment methods, or have deleted all previously saved payment methods.',
      operationId: 'list-customer-payment-methods',
    },
  })
  .get('/customers/:customer_id/payment-methods/:payment_method_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: CustomersModel.getCustomerPaymentMethodParams,
    response: { 200: CustomersModel.getCustomerPaymentMethodResponse200, default: 'ErrorResponse' },
    detail: {
      tags: ['Payment methods'],
      summary: 'Get a payment method for a customer',
      description: 'Returns a payment method for a customer using its ID and related customer ID.',
      operationId: 'get-customer-payment-method',
    },
  })
  .delete('/customers/:customer_id/payment-methods/:payment_method_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: CustomersModel.deleteCustomerPaymentMethodParams,
    response: { 204: t.Void(), default: 'ErrorResponse' },
    detail: {
      tags: ['Payment methods'],
      summary: 'Delete a payment method for a customer',
      description:
        "Deletes a customer payment method using its ID.\n\nDeleted payment methods are no longer saved and presented to the customer for future purchases.\n\nSaved payment methods can't be deleted if tied to an `active`, `trialing`, `paused`, or `past_due` subscription. Update the subscription's payment method first, then delete the saved payment method.\n\nThere's no way to recover a deleted saved payment method. It's permanently removed from that customer.",
      operationId: 'delete-customer-payment-method',
    },
  })
