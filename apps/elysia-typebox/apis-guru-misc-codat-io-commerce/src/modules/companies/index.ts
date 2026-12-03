import { Elysia } from 'elysia'
import {
  AddressSchema,
  CompanyInfoSchema,
  CreatedDateSchema,
  CustomerSchema,
  CustomersSchema,
  DateTimeSchema,
  DisputeSchema,
  DisputesSchema,
  HRefSchema,
  LinksSchema,
  LocationsSchema,
  LocationsResponseSchema,
  ModifiedDatesSchema,
  OrderSchema,
  OrdersSchema,
  PagingInfoSchema,
  PaymentSchema,
  PaymentMethodSchema,
  PaymentMethodsSchema,
  PaymentsSchema,
  PhoneNumberSchema,
  ProductSchema,
  ProductCategoriesSchema,
  ProductCategorySchema,
  ProductsSchema,
  RecordRefSchema,
  TaxComponentSchema,
  TaxComponentsSchema,
  TransactionSchema,
  TransactionsSchema,
} from '../../components/schemas'
import { CompaniesModel } from './model'

export const companies = new Elysia()
  .model({
    Address: AddressSchema,
    CompanyInfo: CompanyInfoSchema,
    CreatedDate: CreatedDateSchema,
    Customer: CustomerSchema,
    Customers: CustomersSchema,
    DateTime: DateTimeSchema,
    Dispute: DisputeSchema,
    Disputes: DisputesSchema,
    HRef: HRefSchema,
    Links: LinksSchema,
    Locations: LocationsSchema,
    LocationsResponse: LocationsResponseSchema,
    ModifiedDates: ModifiedDatesSchema,
    Order: OrderSchema,
    Orders: OrdersSchema,
    PagingInfo: PagingInfoSchema,
    Payment: PaymentSchema,
    PaymentMethod: PaymentMethodSchema,
    PaymentMethods: PaymentMethodsSchema,
    Payments: PaymentsSchema,
    PhoneNumber: PhoneNumberSchema,
    Product: ProductSchema,
    ProductCategories: ProductCategoriesSchema,
    ProductCategory: ProductCategorySchema,
    Products: ProductsSchema,
    RecordRef: RecordRefSchema,
    TaxComponent: TaxComponentSchema,
    TaxComponents: TaxComponentsSchema,
    Transaction: TransactionSchema,
    Transactions: TransactionsSchema,
  })
  .get(
    '/companies/:companyId/connections/:connectionId/data/commerce-customers',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: CompaniesModel.listCustomersParams,
      query: CompaniesModel.listCustomersQuery,
      response: { 200: 'Customers' },
      detail: {
        tags: ['Customers'],
        summary: 'List customers',
        description: 'List all commerce customers for the given company and data connection',
        operationId: 'list-customers',
      },
    },
  )
  .get(
    '/companies/:companyId/connections/:connectionId/data/commerce-disputes',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: CompaniesModel.listDisputesParams,
      query: CompaniesModel.listDisputesQuery,
      response: { 200: 'Disputes' },
      detail: {
        tags: ['Disputes'],
        summary: 'List disputes',
        description: 'List commerce disputes',
        operationId: 'list-disputes',
      },
    },
  )
  .get('/companies/:companyId/connections/:connectionId/data/commerce-info', ({ params }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.getCompanyInfoParams,
    response: { 200: 'CompanyInfo' },
    detail: {
      tags: ['Company info'],
      summary: 'Get company info',
      description:
        'Retrieve information about the company, as seen in the commerce platform.\n\nThis may include information like addresses, tax registration details and social media or website information.',
      operationId: 'get-company-info',
    },
  })
  .get(
    '/companies/:companyId/connections/:connectionId/data/commerce-locations',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: CompaniesModel.listLocationsParams,
      response: { 200: 'LocationsResponse' },
      detail: {
        tags: ['Locations'],
        summary: 'List locations',
        description:
          'Retrieve a list of locations as seen in the commerce platform.\n\nA `location` is a geographic place at which stocks of products may be held, or from where orders were placed.',
        operationId: 'list-locations',
      },
    },
  )
  .get(
    '/companies/:companyId/connections/:connectionId/data/commerce-orders',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: CompaniesModel.listOrdersParams,
      query: CompaniesModel.listOrdersQuery,
      response: { 200: 'Orders' },
      detail: {
        tags: ['Orders'],
        summary: 'List orders',
        description: 'Get a list of orders placed or held on the linked commerce platform',
        operationId: 'list-orders',
      },
    },
  )
  .get(
    '/companies/:companyId/connections/:connectionId/data/commerce-paymentMethods',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: CompaniesModel.listPaymentMethodsParams,
      query: CompaniesModel.listPaymentMethodsQuery,
      response: { 200: 'PaymentMethods' },
      detail: {
        tags: ['Payments'],
        summary: 'List payment methods',
        description:
          'Retrieve a list of payment methods, such as card, cash or other online payment methods, as held in the linked commerce platform.',
        operationId: 'list-payment-methods',
      },
    },
  )
  .get(
    '/companies/:companyId/connections/:connectionId/data/commerce-payments',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: CompaniesModel.listPaymentsParams,
      query: CompaniesModel.listPaymentsQuery,
      response: { 200: 'Payments' },
      detail: {
        tags: ['Payments'],
        summary: 'List payments',
        description: 'List commerce payments for the given company & data connection.',
        operationId: 'list-payments',
      },
    },
  )
  .get(
    '/companies/:companyId/connections/:connectionId/data/commerce-productCategories',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: CompaniesModel.listProductCategoriesParams,
      query: CompaniesModel.listProductCategoriesQuery,
      response: { 200: 'ProductCategories' },
      detail: {
        tags: ['Products'],
        summary: 'List product categories',
        description:
          'Product categories are used to classify a group of products together, either by type (eg "Furniture"), or sometimes by tax profile.',
        operationId: 'list-product-categories',
      },
    },
  )
  .get(
    '/companies/:companyId/connections/:connectionId/data/commerce-products',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: CompaniesModel.listProductsParams,
      query: CompaniesModel.listProductsQuery,
      response: { 200: 'Products' },
      detail: {
        tags: ['Products'],
        summary: 'List products',
        description:
          "The Products data type provides the company's product inventory, and includes the price and quantity of all products, and product variants, available for sale.",
        operationId: 'list-products',
      },
    },
  )
  .get(
    '/companies/:companyId/connections/:connectionId/data/commerce-taxComponents',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: CompaniesModel.getTaxComponentsParams,
      response: { 200: 'TaxComponents' },
      detail: {
        tags: ['Tax components'],
        summary: 'List tax components',
        description:
          'This endpoint returns a lits of tax rates from the commerce platform, including tax rate names and values. This supports the mapping of tax rates from the commerce platform to the accounting platform.',
        operationId: 'get-tax-components',
      },
    },
  )
  .get(
    '/companies/:companyId/connections/:connectionId/data/commerce-transactions',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: CompaniesModel.listTransactionsParams,
      query: CompaniesModel.listTransactionsQuery,
      response: { 200: 'Transactions' },
      detail: {
        tags: ['Transactions'],
        summary: 'List transactions',
        description:
          'Details of all financial transactions recorded in the commerce or point of sale system are added to the Transactions data type. For example, payments, service charges, and fees.',
        operationId: 'list-transactions',
      },
    },
  )
