import { t } from 'elysia'

export const AddressSchema = t.Object(
  {
    city: t.Optional(t.String({ description: 'The third line of the address, or city' })),
    country: t.Optional(t.String({ description: 'The country for the address' })),
    line1: t.Optional(t.String({ description: 'The first line of the address' })),
    line2: t.Optional(t.String({ description: 'The second line of the address' })),
    postalCode: t.Optional(t.String({ description: 'The postal (or zip) code for the address' })),
    region: t.Optional(t.String({ description: 'The fourth line of the address, or region' })),
    type: t.Optional(t.Unknown()),
  },
  { title: 'Address' },
)

export const PhoneNumberSchema = t.Object(
  {
    number: t.Union([
      t.String({
        examples: ['+44 25691 154789', '(877) 492-8687', '01224 658 999'],
        description: 'A phone number.',
      }),
      t.Null(),
    ]),
    type: t.Unknown(),
  },
  { title: 'Phone' },
)

export const DateTimeSchema = t.String({
  example: '2022-10-23T00:00:00Z',
  title: 'Date time',
  description:
    'In Codat\'s data model, dates and times are represented using the <a class="external" href="https://en.wikipedia.org/wiki/ISO_8601" target="_blank">ISO 8601 standard</a>. Date and time fields are formatted as strings; for example:\n\n```\n2020-10-08T22:40:50Z\n2021-01-01T00:00:00\n```\n\n\n\nWhen syncing data that contains `DateTime` fields from Codat, make sure you support the following cases when reading time information:\n\n- Coordinated Universal Time (UTC): `2021-11-15T06:00:00Z`\n- Unqualified local time: `2021-11-15T01:00:00`\n- UTC time offsets: `2021-11-15T01:00:00-05:00`\n\n> Time zones\n> \n> Not all dates from Codat will contain information about time zones.  \n> Where it is not available from the underlying platform, Codat will return these as times local to the business whose data has been synced.',
})

export const CreatedDateSchema = t.Object({ createdDate: t.Optional(DateTimeSchema) })

export const ModifiedDatesSchema = t.Intersect([
  t.Object({ modifiedDate: t.Optional(DateTimeSchema) }, { title: 'ModifiedDate' }),
  t.Object({ sourceModifiedDate: t.Optional(DateTimeSchema) }, { title: 'Source Modified Date' }),
])

export const CompanyInfoSchema = t.Intersect(
  [
    t.Object({
      accountBalances: t.Optional(
        t.Array(t.Unknown(), {
          description: "The available and current cash balances for the company's accounts",
        }),
      ),
      addresses: t.Optional(
        t.Array(AddressSchema, { description: 'Addresses associated with the company' }),
      ),
      baseCurrency: t.Optional(t.Unknown()),
      commercePlatformRef: t.Optional(
        t.String({
          description: 'Identifier or reference for the company in the commerce platform',
        }),
      ),
      companyLegalName: t.Optional(
        t.String({ example: 'Codat Limited', description: 'The full legal name of the company' }),
      ),
      companyName: t.Optional(
        t.String({ example: 'Codat', description: 'The name of the company' }),
      ),
      phoneNumbers: t.Optional(
        t.Array(PhoneNumberSchema, { description: 'Phone numbers associated with the company' }),
      ),
      registrationNumber: t.Optional(
        t.String({ examples: [10480375], description: 'The registration number of the company' }),
      ),
      sourceUrls: t.Optional(
        t.Record(t.String(), t.String(), {
          example: {
            url1: 'https://connect.sandbox.com/v2/customers',
            url2: 'https://connect.sandbox.com/v2/disputes',
          },
          description:
            "URL addresses for the originating system. For example, potential use cases include 'deeplinking' to the originating system",
        }),
      ),
      webLinks: t.Optional(
        t.Array(
          t.Object(
            {
              type: t.Optional(
                t.UnionEnum(['Website', 'Social', 'Unknown'], {
                  description: 'The type of the weblink.',
                  default: undefined,
                }),
              ),
              url: t.Optional(
                t.String({ format: 'url', description: 'The full URL for the weblink.' }),
              ),
            },
            {
              example: { type: 'Website', url: 'https://codat.io' },
              title: 'Weblink',
              description: 'Weblink associated with the company.',
            },
          ),
          { description: 'Weblinks associated with the company' },
        ),
      ),
    }),
    CreatedDateSchema,
    ModifiedDatesSchema,
  ],
  {
    title: 'Company Info',
    description:
      'In the Codat system, company information includes standard commercial details about \na linked company, such as their address, phone number, and company registration.\n\nExplore our [data coverage](https://knowledge.codat.io/supported-features/commerce?view=tab-by-data-type&dataType=companyInfo) for this data type.\n',
  },
)

export const CustomerSchema = t.Intersect(
  [
    t.Unknown(),
    t.Object({
      addresses: t.Optional(t.Array(AddressSchema, { description: 'Addresses of the customer' })),
      customerName: t.Optional(
        t.String({ example: 'Fred Smith', description: 'Name of the customer' }),
      ),
      defaultCurrency: t.Optional(t.Intersect([t.Unknown(), t.Unknown()])),
      emailAddress: t.Optional(
        t.String({
          example: 'fred.smith@myCompany.com',
          description: 'Email address of the customer',
        }),
      ),
      note: t.Optional(t.String({ description: 'Any additional information about the customer' })),
      phone: t.Optional(t.Unknown()),
    }),
    CreatedDateSchema,
    ModifiedDatesSchema,
  ],
  {
    examples: [
      {
        customers: [
          {
            addresses: [
              {
                city: 'London',
                country: 'United Kingdom',
                line1: '301 Duck Pond',
                line2: '28 Green Street',
                postalCode: 'WX1X 0BE',
                region: 'England',
                type: 'billing',
              },
              {
                city: 'Paris',
                country: 'France',
                line1: 'Bread Street',
                line2: 'Bird Avenue',
                postalCode: 'WDF 123',
                region: 'France',
                type: 'delivery',
              },
            ],
            createdDate: '0001-01-01T00:00:00',
            customerName: 'Daffy Duck',
            defaultCurrency: 'GBP',
            emailAddress: 'd.duck@warnerbros.com',
            id: '15',
            modifiedDate: null,
            note: 'Regular customer',
            phone: '(877) 492-8687',
            sourceModifiedDate: '2020-09-15T23:52:28',
          },
          {
            addresses: [
              {
                city: 'London',
                country: 'United Kingdom',
                line1: '101 Fire Rooms',
                line2: 'Engine Street',
                postalCode: 'WC1X 0BE',
                region: 'England',
                type: 'billing',
              },
            ],
            createdDate: '0001-01-01T00:00:00',
            customerName: 'Tasmanian Devil',
            defaultCurrency: 'GBP',
            emailAddress: 't.devil@warnerbros.com',
            id: '18',
            modifiedDate: null,
            note: 'Handle with care',
            phone: '+1-202-555-0181',
            sourceModifiedDate: '2020-04-16T02:41:52',
          },
          {
            addresses: [
              {
                city: 'Yorkshire',
                country: 'United Kingdom',
                line1: '301 Carrot Street',
                line2: 'Orange Town',
                postalCode: 'WF1X 0BE',
                region: 'England',
                type: 'billing',
              },
              {
                city: 'Paris',
                country: 'France',
                line1: '424 Field Street',
                line2: 'The Meadow',
                postalCode: 'WDF 123',
                region: 'France',
                type: 'delivery',
              },
            ],
            createdDate: '0001-01-01T00:00:00',
            customerName: 'Bugs Bunny',
            defaultCurrency: 'GBP',
            emailAddress: 'b.bunny@warnerbros.com',
            id: 'a99f5e0c-a4db-452f-8d2c-8fd15482b384',
            modifiedDate: null,
            note: 'Regular customer',
            phone: '',
            sourceModifiedDate: '2020-08-12T14:37:37',
          },
        ],
      },
    ],
    title: 'Customer',
    description:
      'When a customer places an order with the connected commerce store their details are added to the Customers dataset. You can use the data from the Customers endpoints to calculate key metrics, such as customer churn.\n\nExplore our [data coverage](https://knowledge.codat.io/supported-features/commerce?view=tab-by-data-type&dataType=commerce-customers) for this data type.',
  },
)

export const HRefSchema = t.Object(
  { href: t.Optional(t.String({ format: 'uri-reference' })) },
  { title: 'Hypertext reference' },
)

export const LinksSchema = t.Object(
  {
    current: HRefSchema,
    next: t.Optional(HRefSchema),
    previous: t.Optional(HRefSchema),
    self: HRefSchema,
  },
  {
    examples: [
      {
        current: { href: '/companies/{id}/data/{dataType}?page=1&pageSize=10' },
        self: { href: '/companies/{id}/data/{dataType}' },
      },
    ],
  },
)

export const PagingInfoSchema = t.Object(
  {
    _links: LinksSchema,
    pageNumber: t.Integer({ maximum: 9007199254740991 }),
    pageSize: t.Integer({ maximum: 9007199254740991 }),
    totalResults: t.Integer({ maximum: 9007199254740991 }),
  },
  {
    examples: [
      {
        _links: {
          current: { href: '/companies/{id}/data/{dataType}?page=1&pageSize=10' },
          pageNumber: 1,
          pageSize: 10,
          self: { href: '/companies/{id}/data/{dataType}' },
          totalResults: 1,
        },
      },
    ],
  },
)

export const CustomersSchema = t.Intersect([
  t.Object({ results: t.Optional(t.Array(CustomerSchema)) }),
  PagingInfoSchema,
])

export const DisputeSchema = t.Intersect(
  [
    t.Unknown(),
    t.Object({
      currency: t.Unknown(),
      disputedTransactions: t.Optional(t.Unknown()),
      dueDate: t.Optional(DateTimeSchema),
      reason: t.Optional(
        t.String({ examples: ['Unhappy with product'], description: 'Reason for the dispute' }),
      ),
      status: t.Optional(t.Unknown()),
      totalAmount: t.Optional(
        t.Number({
          examples: [194.12, -283.56, 0],
          description: 'Total transaction amount that is under dispute.',
        }),
      ),
    }),
    CreatedDateSchema,
    ModifiedDatesSchema,
  ],
  {
    examples: [
      {
        createdDate: '2021-03-22T14:39:55',
        currency: 'GBP',
        disputedTransactions: [{ id: 'e63ad857-7e12-4e64-9185-cdfd7c45d09d', type: 'Order' }],
        dueDate: '2021-03-29T14:39:55',
        id: '03e608e3-bd1c-454f-8c2b-fb0133e43b95',
        modifiedDate: '2022-02-02T11:02:45Z',
        reason: 'Unhappy with product',
        sourceModifiedDate: '2021-03-22T14:39:55',
        status: 'InquiryEvidenceRequired',
        totalAmount: -47.66,
      },
    ],
    title: 'Dispute',
    description:
      "A customer may file a payment dispute with their bank or other card issuer when they're unsatisfied with their purchase or believe they have been charged incorrectly. For example:  \n- They didn't receive an order.  \n- The product they received was different to the commerce store's description.  \n- They've been the victim of online fraud.  \n\nYou can use data from the Disputes endpoints to calculate key metrics, such as the number of chargebacks.\n\nExplore our [data coverage](https://knowledge.codat.io/supported-features/commerce?view=tab-by-data-type&dataType=commerce-disputes) for this data type.",
  },
)

export const DisputesSchema = t.Intersect([
  t.Object({ results: t.Optional(t.Array(DisputeSchema)) }),
  PagingInfoSchema,
])

export const LocationsSchema = t.Intersect(
  [
    t.Unknown(),
    t.Object({
      address: t.Optional(AddressSchema),
      name: t.Optional(t.String({ description: 'Name of this location' })),
    }),
    ModifiedDatesSchema,
  ],
  {
    examples: [
      {
        address: {
          city: 'London',
          country: 'United Kingdom',
          line1: 'Warner House',
          line2: "98 Theobald's Road",
          postalCode: 'WC1X 8WB',
          region: '',
          type: 'Inventory',
        },
        id: '15',
        modifiedDate: '2020-08-12T14:37:37',
        name: 'London Warehouse',
        sourceModifiedDate: '2020-08-12T14:37:37',
      },
    ],
    title: 'Locations',
    description:
      'The Locations datatype holds information on geographic locations at which stocks of products may be held, as referenced in the Products data type.\n\nLocations also holds information on geographic locations where orders were placed, as referenced in the Orders data type.\n\nExplore our [data coverage](https://knowledge.codat.io/supported-features/commerce?view=tab-by-data-type&dataType=commerce-locations) for this data type.',
  },
)

export const LocationsResponseSchema = t.Intersect([
  t.Object({ results: t.Optional(t.Array(LocationsSchema)) }),
  PagingInfoSchema,
])

export const OrderSchema = t.Intersect(
  [
    t.Object({
      id: t.String({
        examples: [
          '13d946f0-c5d5-42bc-b092-97ece17923ab',
          '9wg4lep4ush5cxs79pl8sozmsndbaukll3ind4g7buqbm1h2',
          7110701885,
          'EILBDVJVNUAGVKRQ',
        ],
        description: 'A unique, persistent identifier for this record',
      }),
    }),
    t.Object({
      closedDate: t.Optional(DateTimeSchema),
      country: t.Optional(
        t.String({
          examples: ['GBR', 'USA', 'ABW'],
          description:
            'The Codat country property is returned as it was provided in the underlying platform by the company without any formatting on our part.\n\nDepending on the platform the value of this property will either be an <a href="https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes" target="_blank">ISO 3166</a> code (2-alpha or 3-alpha) or free-form text returned as a string name in our model. \n\nFor POST operations against platforms that demand a specific format for the country code, we have documented accepted values in the [options](https://docs.codat.io/codat-api#/operations/get-companies-companyId-connections-connectionId-push) endpoint.',
        }),
      ),
      currency: t.Optional(t.Intersect([t.Unknown(), t.Unknown()])),
      customerRef: t.Optional(t.Unknown()),
      locationRef: t.Optional(t.Unknown()),
      orderLineItems: t.Optional(t.Array(t.Unknown())),
      orderNumber: t.Optional(
        t.String({
          description:
            'Friendly reference for the order in the commerce or point of sale platform.',
        }),
      ),
      payments: t.Optional(t.Array(t.Unknown())),
      serviceCharges: t.Optional(t.Array(t.Unknown())),
      totalAmount: t.Optional(
        t.Number({
          description:
            'Total amount of the order, including tax, net of any discounts and refunds.',
        }),
      ),
      totalDiscount: t.Optional(
        t.Number({ description: 'Total amount of discount applied to the order.' }),
      ),
      totalGratuity: t.Optional(t.Number({ description: 'Extra amount added to a bill.' })),
      totalRefund: t.Optional(
        t.Number({
          description:
            'Total amount refunded issued by a merchant on an order (always a negative value).',
        }),
      ),
      totalTaxAmount: t.Optional(
        t.Number({ description: 'Total amount of tax applied to the order.' }),
      ),
    }),
    CreatedDateSchema,
    ModifiedDatesSchema,
  ],
  {
    examples: [
      {
        country: 'CAN',
        createdDate: '2021-03-28T03:00:14',
        currency: 'CAD',
        customerRef: { id: '2634d180-7205-43f0-a73d-84af6443a005', name: 'Emmy Roberts' },
        id: '01e63721-1205-478e-8503-9d8bf8a93f44',
        locationRef: { id: '47bbffc7-c045-4b0f-a3bb-ecf1f669edfa' },
        modifiedDate: '2022-02-02T11:02:45Z',
        orderLineItems: [
          {
            discountAllocations: [],
            id: '116113a6-54d3-4624-ba73-26a77a5ffd51',
            productRef: {
              id: 'ac186646-41f2-4280-afea-1012c59459ab',
              name: 'Intelligent Concrete Salad',
            },
            productVariantRef: {
              id: 'f9ca9de5-9e31-460d-ac81-368f4e7c8fc0',
              name: 'Small Incredible Wooden Soap',
            },
            quantity: 1,
            taxPercentage: 20,
            taxes: [
              { taxAmount: '', taxComponentRef: { id: '72', name: 'Sales Tax' } },
              { taxAmount: '', taxComponentRef: { id: '72', name: 'City Tax' } },
            ],
            totalAmount: 12,
            totalTaxAmount: 2,
            unitPrice: 10,
          },
        ],
        orderNumber: '99123956',
        payments: [
          {
            amount: 12,
            createdDate: '2021-03-28T03:00:14',
            currency: 'CAD',
            dueDate: '2021-04-04T03:00:14',
            id: 'defdceb6-83a3-4b7d-a74e-e9ef947d5f48',
            modifiedDate: '2022-02-02T11:02:45',
            status: 'Unknown',
            type: 'Paypal',
          },
        ],
        serviceCharges: [
          {
            description: 'Service Charge',
            quantity: 1,
            taxAmount: 0.2,
            taxPercentage: 20,
            taxes: [{ taxAmount: '', taxComponentRef: { id: '72', name: 'Service Tax' } }],
            totalAmount: 1.2,
            type: 'Generic',
          },
        ],
        sourceModifiedDate: '2021-03-28T03:00:14',
        totalAmount: 12,
        totalDiscount: 0,
        totalGratuity: 1,
        totalRefund: 0,
        totalTaxAmount: 2,
      },
    ],
    title: 'Order',
    description:
      'Orders contain the transaction details for all products sold by the company, and include details of any payments, service charges, or refunds related to each order. You can use data from the Orders endpoints to calculate key metrics, such as gross sales values and monthly recurring revenue (MRR).\n\nExplore our [data coverage](https://knowledge.codat.io/supported-features/commerce?view=tab-by-data-type&dataType=commerce-orders) for this data type.\n',
  },
)

export const OrdersSchema = t.Intersect([
  t.Object({ results: t.Optional(t.Array(OrderSchema)) }),
  PagingInfoSchema,
])

export const PaymentSchema = t.Intersect(
  [
    t.Unknown(),
    t.Object({
      amount: t.Optional(
        t.Number({
          examples: [194.12, -283.56, 0],
          description: 'Payment Amount (including gratuity)',
        }),
      ),
      currency: t.Optional(t.Unknown()),
      dueDate: t.Optional(DateTimeSchema),
      paymentMethodRef: t.Optional(t.Unknown()),
      paymentProvider: t.Optional(
        t.String({
          examples: ['Amazon Pay', 'Checkout.com', 'SagePay'],
          description: 'Service provider of the payment, if applicable.',
        }),
      ),
      status: t.Optional(t.Unknown()),
    }),
    CreatedDateSchema,
    ModifiedDatesSchema,
  ],
  {
    title: 'Payment',
    description:
      'Payments contain details of all payments made by customers to a company, including: amounts, currency used, payment method, payment provider, and payment status.\n\nRefunds are recorded as separate, negative payments. Note that a refund can only occur in relation to a payment that has been completed (i.e. has a status of `Paid`). When a customer cancels an order _before_ a payment has been completed, the payment shows as `Cancelled`.\n\nYou can use data from the Payments endpoints to calculate key metrics, such as gross sales and monthly recurring revenue (MRR).\n\nExplore our [data coverage](https://knowledge.codat.io/supported-features/commerce?view=tab-by-data-type&dataType=commerce-payments) for this data type.',
  },
)

export const PaymentMethodSchema = t.Intersect(
  [
    t.Unknown(),
    t.Object({
      name: t.Optional(
        t.String({ example: 'Alipay', description: 'The name of the PaymentMethod' }),
      ),
      status: t.Optional(t.Unknown()),
    }),
    ModifiedDatesSchema,
  ],
  {
    title: 'Payment Method',
    description:
      'A Payment Method represents the payment method(s) used to make payments.\n\nExplore our [data coverage](https://knowledge.codat.io/supported-features/commerce?view=tab-by-data-type&dataType=commerce-paymentMethods) for this data type.',
  },
)

export const PaymentMethodsSchema = t.Intersect([
  t.Object({ results: t.Optional(t.Array(PaymentMethodSchema)) }),
  PagingInfoSchema,
])

export const PaymentsSchema = t.Intersect([
  t.Object({ results: t.Optional(t.Array(PaymentSchema)) }),
  PagingInfoSchema,
])

export const ProductSchema = t.Intersect(
  [
    t.Unknown(),
    t.Object({
      categorization: t.Optional(
        t.String({
          examples: ['Hardware', 'Software', 'Support Services'],
          description: 'Retail category that the product is assigned to',
        }),
      ),
      description: t.Optional(
        t.String({
          examples: [
            '1tb Western Digital Hard Drive',
            'Install of Windows 11 (Professional Edition)',
            '1 hour of support from an agent (phone or remote)',
          ],
          description:
            'Description of the product recorded in the commerce or point of sale platform.',
        }),
      ),
      isGiftCard: t.Optional(
        t.Boolean({
          description:
            'Whether the product represents a gift card or voucher that\ncan be redeemed in the commerce or POS platform\n',
        }),
      ),
      name: t.Optional(
        t.String({
          examples: ['Hard Drive', 'Windows Installation', 'Software Support (Hourly)'],
          description: 'Name of the product in the commerce or POS system',
        }),
      ),
      variants: t.Optional(t.Array(t.Unknown())),
    }),
  ],
  {
    title: 'Product',
    description:
      "A Product is an item in the company's inventory, and includes information about the price and quantity of all products, and variants thereof, available for sale.\n\nExplore our [data coverage](https://knowledge.codat.io/supported-features/commerce?view=tab-by-data-type&dataType=commerce-products) for this data type.\n",
  },
)

export const RecordRefSchema = t.Object(
  {
    id: t.String({
      examples: [
        '13d946f0-c5d5-42bc-b092-97ece17923ab',
        '9wg4lep4ush5cxs79pl8sozmsndbaukll3ind4g7buqbm1h2',
        7110701885,
        'EILBDVJVNUAGVKRQ',
      ],
      description: 'The unique identitifer of the record being referenced',
    }),
    type: t.String({ description: 'The type of record being referenced.' }),
  },
  { title: 'Record Ref', description: '' },
)

export const ProductCategorySchema = t.Intersect(
  [
    t.Object({
      ancestorRefs: t.Optional(
        t.Array(RecordRefSchema, {
          description:
            'A collection of parent product categories implicitly ordered with the immediate parent last in the list.',
        }),
      ),
      hasChildren: t.Optional(
        t.Boolean({
          description:
            'A boolean indicating whether there are other product categories beneath this one in the hierarchy.',
        }),
      ),
      id: t.Optional(
        t.String({
          example: '"102"',
          description: 'The unique identifier of the product category',
        }),
      ),
      name: t.Optional(
        t.String({ example: 'Entertainment', description: 'The name of the product category' }),
      ),
    }),
    ModifiedDatesSchema,
  ],
  {
    examples: [
      {
        productCategories: [
          {
            ancestorRefs: [],
            hasChildren: true,
            id: '100',
            modifiedDate: '2022-01-01T12:00:00Z',
            name: 'Entertainment',
            sourceModifiedDate: '2021-10-01T12:53:21Z',
          },
          {
            ancestorRefs: [{ id: '100', name: 'Entertainment' }],
            hasChildren: true,
            id: '101',
            modifiedDate: '2022-01-01T12:00:00Z',
            name: 'Cinema',
            sourceModifiedDate: '2021-10-01T12:55:02Z',
          },
          {
            ancestorRefs: [
              { id: '100', name: 'Entertainment' },
              { id: '101', name: 'Cinema' },
            ],
            hasChildren: false,
            id: '102',
            modifiedDate: '2022-01-01T12:00:00Z',
            name: 'Movie',
            sourceModifiedDate: '2021-12-25T12:00:00Z',
          },
        ],
      },
    ],
    title: 'Product Category',
    description:
      'Product categories are used to classify a group of products together, either by type (e.g. "Furniture"), or sometimes by tax profile.\n\nExplore our [data coverage](https://knowledge.codat.io/supported-features/commerce?view=tab-by-data-type&dataType=commerce-productCategories) for this data type.',
  },
)

export const ProductCategoriesSchema = t.Intersect([
  t.Object({ results: t.Optional(t.Array(ProductCategorySchema)) }),
  PagingInfoSchema,
])

export const ProductsSchema = t.Intersect([
  t.Object({ results: t.Optional(t.Array(ProductSchema)) }),
  PagingInfoSchema,
])

export const TaxComponentSchema = t.Intersect(
  [
    t.Unknown(),
    t.Object({
      isCompound: t.Optional(
        t.Boolean({
          examples: [true, false],
          description:
            'The Boolean flag to indicate when a Tax Rate Component compounds on a sale.',
        }),
      ),
      name: t.Optional(
        t.String({
          example: 'Sales Tax',
          description: 'Name of the Tax Rate Component in the source commerce platform.',
        }),
      ),
      rate: t.Optional(
        t.Number({
          format: 'float',
          examples: [0.15, 0.2],
          description:
            'Rate of taxation represented as a fraction of the net price (typically in the range 0.00 - 1.00).',
        }),
      ),
    }),
    ModifiedDatesSchema,
  ],
  {
    examples: [
      {
        id: '13d946f0-c5d5-42bc-b092-97ece17923ab',
        isCompound: true,
        modifiedDate: '2022-10-23T00:00:00Z',
        name: 'Sales Tax (15%)',
        rate: 0.15,
        sourceModifiedDate: '2022-10-23T00:00:00Z',
      },
    ],
    title: 'Tax Component',
    description:
      'The Tax Components endpoints return tax rates data from the commerce platform, including tax rate names and values. This is to support the mapping of tax rates from the commerce platform to those in the accounting platform.\n\nExplore our [data coverage](https://knowledge.codat.io/supported-features/commerce?view=tab-by-data-type&dataType=commerce-disputes) for this data type.',
  },
)

export const TaxComponentsSchema = t.Object({
  taxComponents: t.Optional(t.Array(TaxComponentSchema)),
})

export const TransactionSchema = t.Intersect(
  [
    t.Unknown(),
    t.Object({
      currency: t.Optional(
        t.String({
          examples: ['GBP', 'USD', 'EUR'],
          title: 'Currency',
          description:
            'The currency data type in Codat is the [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code, e.g. _GBP_.\n\n## Unknown currencies\n\nIn line with the ISO 4217 specification, the code _XXX_ is used when the data source does not return a currency for a transaction. \n\nThere are only a very small number of edge cases where this currency code is returned by the Codat system.',
        }),
      ),
      subType: t.Optional(
        t.String({
          examples: ['CardPayment', 'Invoice payment'],
          description: 'Non-standardised transaction type data from the commerce platform',
        }),
      ),
      totalAmount: t.Optional(
        t.Number({ examples: [194.12, -283.56, 0], description: 'The total transaction amount' }),
      ),
      transactionSourceRef: t.Optional(t.Unknown()),
      type: t.Optional(t.Unknown()),
    }),
    t.Intersect([
      t.Intersect([CreatedDateSchema, t.Object({ sourceCreatedDate: t.Optional(DateTimeSchema) })]),
      ModifiedDatesSchema,
    ]),
  ],
  {
    examples: [],
    title: 'Transaction',
    description:
      'Details of all financial transactions recorded in the commerce or point of sale system are added to the Transactions data type. For example, payments, service charges, and fees.\n\nYou can use data from the Transactions endpoints to calculate key metrics, such as:  \n- Transaction volumes  \n- Average transaction volume  \n- Average transaction value  \n- Returns  \n- Payouts\n\nExplore our [data coverage](https://knowledge.codat.io/supported-features/commerce?view=tab-by-data-type&dataType=commerce-transactions) for this data type.',
  },
)

export const TransactionsSchema = t.Intersect([
  t.Object({ results: t.Optional(t.Array(TransactionSchema)) }),
  PagingInfoSchema,
])
