import { t } from 'elysia'

export const EstablishmentIdentitySchema = t.Object(
  {
    emails: t.Optional(t.Array(t.String({ format: 'email' }))),
    id: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description:
            'The identifier of the establishment can be absent if the data comes from the INSEE database. In this case, it is not editable',
        }),
        t.Null(),
      ]),
    ),
    name: t.Optional(t.String({ description: 'Establishment name' })),
    nic: t.Optional(
      t.Union([
        t.String({ pattern: '/^[0-9]{5}$/i', description: 'Establishment number (french NIC)' }),
        t.Null(),
      ]),
    ),
    phones: t.Optional(t.Array(t.String())),
    place: t.Optional(
      t.Object({
        administrative_area_level1: t.Optional(t.String()),
        administrative_area_level2: t.Optional(t.String()),
        administrative_area_level3: t.Optional(t.String()),
        country: t.Optional(t.String()),
        countryiso2: t.Optional(t.String()),
        formatted_address: t.Optional(
          t.String({
            description:
              'When obtaining data, the formatted address is automatically composed from the other properties of the object. When updating data, the formatted address can be used to automatically hydrate the other properties from Google Maps',
          }),
        ),
        id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        latitude: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        locality: t.Optional(t.String()),
        longitude: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        postal_code: t.Optional(t.String()),
        route: t.Optional(t.String()),
        route2: t.Optional(t.String()),
        street_number: t.Optional(t.String()),
        sublocality: t.Optional(t.String()),
      }),
    ),
  },
  { description: 'A card for an establishment contact informations' },
)

export const PersonIdentitySchema = t.Object({
  civility: t.Optional(
    t.Union([t.String({ description: 'Civility is the lastname prefix' }), t.Null()]),
  ),
  establishments: t.Optional(t.Array(EstablishmentIdentitySchema)),
  firstname: t.Optional(t.String()),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, readOnly: true })),
  image: t.Optional(t.String({ format: 'uri' })),
  lastname: t.Optional(t.String()),
  metadata: t.Optional(t.Union([t.Array(t.Unknown()), t.Null()])),
})

export const UserSchema = t.Intersect([
  PersonIdentitySchema,
  t.Object({
    created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
    email: t.ReadonlyOptional(
      t.String({ format: 'email', description: 'Email used as login', readOnly: true }),
    ),
    id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, readOnly: true })),
    last_access_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
    metadata: t.Optional(t.Union([t.Array(t.Unknown()), t.Null()])),
    password: t.Optional(t.String({ minLength: 8, writeOnly: true })),
    password_is_undefined: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
    updated_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  }),
])

export const OrganizationIdentitySchema = t.Object({
  billing_name: t.Optional(t.String({ description: 'Company name for billing' })),
  capital: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Capital in cents' })),
  closeaccounting_period: t.Optional(t.String()),
  code_naf: t.Optional(t.String({ pattern: '/^[0-9]{4}[a-z]$/i', description: 'French NAF Code' })),
  country_iso2: t.Optional(t.String()),
  dissolution_date: t.Optional(t.Date()),
  establishments: t.Optional(
    t.Array(EstablishmentIdentitySchema, {
      description:
        'List of contact establishments. Some establishments come from the public database (INSEE), they cannot be edited and have no ID',
    }),
  ),
  founding_date: t.Optional(t.Date()),
  founding_location: t.Optional(t.String()),
  greffe: t.Optional(t.String({ description: 'French. Tribunal de commerce' })),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  legal_form: t.Optional(t.String()),
  logo: t.Optional(t.String({ format: 'uri' })),
  name: t.Optional(t.String({ description: 'Company name visible on the app' })),
  national_id: t.Optional(
    t.String({
      description:
        'Unique National Id, format by country. **In France : [0-9]{9} with last number as security key.**',
    }),
  ),
  number_of_employees: t.Optional(t.String()),
  rcs: t.Optional(t.String({ description: 'French. Registre du Commerce et des Sociétés' })),
  slogan: t.Optional(t.String({ description: 'Free variable' })),
  tax_id: t.Optional(t.String({ description: 'International Tax Id' })),
  vat_id: t.Optional(
    t.String({ description: 'European VAT Id. **In France : FR [0-9]{2} [0-9]{9}**' }),
  ),
  vat_system: t.Optional(t.String()),
})

export const PolicyProfileSchema = t.Object({
  description: t.Optional(t.String()),
  homepage: t.Optional(t.String({ format: 'uri' })),
  name: t.Optional(t.String()),
  restricted: t.Optional(t.Boolean()),
  rights: t.Optional(t.Array(t.String(), { description: 'Routes list' })),
  visible: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const SubscriptionSchema = t.Object({
  access_level: t.ReadonlyOptional(
    t.UnionEnum(['full', 'start', 'pro', 'restricted'], { readOnly: true, default: undefined }),
  ),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, readOnly: true })),
  payment_card: t.ReadonlyOptional(t.String({ readOnly: true })),
  payment_failed_count: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, readOnly: true }),
  ),
  period_ending_date: t.ReadonlyOptional(t.Date({ readOnly: true })),
  period_remaining_days: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, readOnly: true }),
  ),
  period_starting_date: t.ReadonlyOptional(t.Date({ readOnly: true })),
  plan_color: t.ReadonlyOptional(t.String({ readOnly: true })),
  plan_name: t.ReadonlyOptional(t.String({ readOnly: true })),
  status: t.ReadonlyOptional(t.String({ readOnly: true })),
  stripe_customer_id: t.ReadonlyOptional(t.String({ readOnly: true })),
  stripe_plan_id: t.ReadonlyOptional(t.String({ readOnly: true })),
  stripe_subscription_id: t.ReadonlyOptional(t.String({ readOnly: true })),
})

export const AppSchema = t.Recursive((Self) =>
  t.Object({
    admin: t.Optional(UserSchema),
    config: t.Optional(t.Array(t.Unknown())),
    hostname_alias: t.Optional(
      t.Union([
        t.String({
          format: 'hostname',
          description: 'Specific hostname for this app. To use default URI, null this param',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, readOnly: true })),
    last_access_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
    last_user: t.Optional(UserSchema),
    organization: t.Optional(
      t.Intersect([OrganizationIdentitySchema, t.Object({ app: t.Optional(Self) })]),
    ),
    policies: t.Optional(
      t.Array(
        t.Object({
          app: t.Optional(Self),
          policy_profile: t.Optional(PolicyProfileSchema),
          user: t.Optional(UserSchema),
        }),
      ),
    ),
    subscription: t.Optional(SubscriptionSchema),
    url: t.ReadonlyOptional(
      t.String({
        format: 'uri',
        description: 'URI to this app. Can be overwrited by hostname_alias param',
        readOnly: true,
      }),
    ),
  }),
)

export const UserPolicySchema = t.Object({
  app: t.Optional(AppSchema),
  policy_profile: t.Optional(PolicyProfileSchema),
  user: t.Optional(UserSchema),
})

export const SinaoOrganizationSchema = t.Intersect([
  OrganizationIdentitySchema,
  t.Object({ app: t.Optional(AppSchema) }),
])

export const AccessInvitationSchema = t.Object({
  app: t.Optional(AppSchema),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  profile: t.Optional(PolicyProfileSchema),
  recipient_user: t.Optional(UserSchema),
  sender_user: t.Optional(UserSchema),
  used_at: t.Optional(t.Date()),
  validity: t.Optional(t.Date()),
})

export const AccountSchema = t.Object({
  accounting_number: t.Optional(t.String()),
  description: t.Optional(t.String()),
  editable: t.Optional(t.Boolean()),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  is_associate: t.Optional(t.Boolean()),
  is_cashflow: t.Optional(t.Boolean()),
  is_purchase: t.Optional(t.Boolean()),
  is_sales: t.Optional(t.Boolean()),
  is_various: t.Optional(t.Boolean()),
  journalcode: t.Optional(t.String()),
  keywords: t.Optional(t.String({ description: 'keywords comma separated' })),
  name: t.Optional(t.String()),
  need_charge: t.Optional(t.Boolean()),
  need_employee: t.Optional(t.Boolean()),
  need_invoice: t.Optional(t.Boolean()),
  technical_name: t.Optional(t.String()),
})

export const AccountCategorySchema = t.Object({
  description: t.Optional(t.String()),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  name: t.Optional(t.String()),
  type: t.Optional(t.String()),
})

export const ApiResponseSchema = t.Object({
  code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  message: t.Optional(t.String()),
  type: t.Optional(t.String()),
})

export const AttachmentSchema = t.Object({
  attachable_id: t.Optional(t.String()),
  attachable_type: t.Optional(t.String()),
  file_url: t.Optional(t.String()),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  name: t.Optional(t.String()),
})

export const BalanceSchema = t.Object({
  completed: t.Optional(t.Boolean()),
  due: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'Initial balance total due' }),
  ),
  meaning: t.Optional(t.UnionEnum(['completed', 'remaining', 'overpaid'], { default: undefined })),
  paid: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  remaining: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const BankDetailsSchema = t.Object({
  bic: t.Optional(t.String()),
  iban: t.Optional(t.String()),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  name: t.Optional(t.String()),
})

export const CashflowSourceSchema = t.Recursive((Self) =>
  t.Object({
    account_type: t.Optional(t.String()),
    balance_amount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
    disabled: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    identifiant: t.Optional(t.String()),
    name: t.Optional(t.String()),
    parent_cashflow_source: t.Optional(Self),
    status: t.Optional(t.String()),
    type: t.Optional(t.String()),
    updated_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  }),
)

export const ContactOrganizationSchema = OrganizationIdentitySchema

export const ContactPersonSchema = PersonIdentitySchema

export const ExportEntitySchema = t.Object({
  created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  entries_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  period_end: t.Optional(t.Date()),
  period_start: t.Optional(t.Date()),
  status: t.Optional(t.String()),
  total_credit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  total_debit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  updated_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
})

export const ExportFileSchema = t.Object({
  created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  downloaded_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  entries_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  file_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  file_url: t.Optional(t.String()),
  format: t.Optional(t.String()),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  period_end: t.Optional(t.Date()),
  period_start: t.Optional(t.Date()),
  status: t.Optional(t.String()),
  updated_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
})

export const ProductCategorySchema = t.Recursive((Self) =>
  t.Object({
    id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, readOnly: true })),
    image: t.Optional(t.Union([t.File(), t.String({ format: 'uri' })])),
    name: t.Optional(t.String()),
    parent: t.Optional(Self),
    products: t.Optional(
      t.Object({
        accounting_number: t.Optional(t.String()),
        amount_accurately: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'Price without taxes in milli-cents',
          }),
        ),
        category: t.Optional(Self),
        currency: t.Optional(t.String()),
        description: t.Optional(t.String()),
        id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, readOnly: true })),
        image: t.Optional(t.Union([t.File(), t.String({ format: 'uri' })])),
        intangible: t.Optional(t.Boolean({ description: 'Is a service or a product ?' })),
        lifetime: t.Optional(
          t.Integer({ maximum: 9007199254740991, description: 'Product life time in seconds' }),
        ),
        metadata: t.Optional(t.Union([t.Array(t.Unknown()), t.Null()])),
        name: t.Optional(t.String()),
        quantity_name: t.Optional(
          t.String({ description: 'Name of the quantity: days, liters, m2, m3...' }),
        ),
        reference: t.Optional(t.String()),
        tags: t.Optional(t.Array(t.String())),
        unity: t.Optional(t.String({ description: 'Unity, hours, days, meters, liters..' })),
        vat_percent: t.Optional(
          t.Integer({ maximum: 9007199254740991, description: 'VAT rate in cents' }),
        ),
      }),
    ),
  }),
)

export const ProductSchema = t.Object({
  accounting_number: t.Optional(t.String()),
  amount_accurately: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'Price without taxes in milli-cents' }),
  ),
  category: t.Optional(ProductCategorySchema),
  currency: t.Optional(t.String()),
  description: t.Optional(t.String()),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, readOnly: true })),
  image: t.Optional(t.Union([t.File(), t.String({ format: 'uri' })])),
  intangible: t.Optional(t.Boolean({ description: 'Is a service or a product ?' })),
  lifetime: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'Product life time in seconds' }),
  ),
  metadata: t.Optional(t.Union([t.Array(t.Unknown()), t.Null()])),
  name: t.Optional(t.String()),
  quantity_name: t.Optional(
    t.String({ description: 'Name of the quantity: days, liters, m2, m3...' }),
  ),
  reference: t.Optional(t.String()),
  tags: t.Optional(t.Array(t.String())),
  unity: t.Optional(t.String({ description: 'Unity, hours, days, meters, liters..' })),
  vat_percent: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'VAT rate in cents' }),
  ),
})

export const PurchaseSchema = t.Object({
  account: t.Optional(AccountSchema),
  accounted_at: t.Optional(
    t.Date({ description: 'Date on which the accounting entries were generated' }),
  ),
  amount: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'Amount without taxes in cents' }),
  ),
  amount_net_foreign_currency: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Amount without taxes in cents',
      readOnly: true,
    }),
  ),
  amount_tax: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'Amount of taxes in cents' }),
  ),
  balance: t.Optional(BalanceSchema),
  billed_at: t.Optional(t.Date({ description: 'Date of invoice' })),
  comment: t.Optional(t.String({ description: 'free field' })),
  completed_at: t.Optional(
    t.Date({
      description:
        'Date on which the account, supplier, amount and billed_at fields were completed',
    }),
  ),
  foreign_currency: t.ReadonlyOptional(
    t.String({ description: 'Amount of taxes in cents', readOnly: true }),
  ),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  is_late: t.Optional(
    t.Boolean({
      description: 'The payment deadline has passed and full payment has not been received',
    }),
  ),
  md5: t.Optional(t.String({ description: 'Md5 hash of the initial file sent' })),
  paid_at: t.Optional(t.Date({ description: 'Date on which the invoice was fully paid' })),
  payment_account_number: t.Optional(t.String({ description: 'Payment Account number' })),
  payment_deadline_at: t.Optional(t.Date({ description: 'Payment deadline' })),
  payment_iban: t.Optional(t.String({ description: 'Payment IBAN' })),
  payment_routing_number: t.Optional(t.String({ description: 'Payment Routing number' })),
  payment_swift: t.Optional(t.String({ description: 'Payment SWIFT' })),
  picture: t.Optional(t.String({ description: 'Purchase picture' })),
  status: t.Optional(t.UnionEnum(['new', 'completed', 'paid'], { default: undefined })),
  supplier: t.Optional(ContactOrganizationSchema),
  supplier_name: t.Optional(t.String()),
  tags: t.Optional(t.Array(t.String())),
  title: t.Optional(
    t.String({ description: 'Name visible on the accounting entries of the purchase' }),
  ),
  vat_detail: t.Optional(t.Object({}, { description: 'VAT breakdown' })),
  vat_repayment: t.Optional(
    t.UnionEnum(['payment', 'billing'], {
      description:
        'In France, depending on the type of purchase (product or service), VAT is not payable at the same time. VAT on products is due on the date of the invoice, while VAT on services is due on the date of payment thereof',
      default: undefined,
    }),
  ),
  will_be_late_at: t.Optional(
    t.Date({ description: 'Date the payment will be late. Is `false` if payment has been made' }),
  ),
})

const RecurringInvoiceModule = t.Module({
  RecurringInvoice: t.Intersect([
    t.Ref('SalesDocumentContract'),
    t.Object({
      content: t.Optional(t.Array(t.Ref('SalesLine'))),
      discount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      discount_end_at: t.Optional(t.Union([t.Date(), t.Null()])),
      discount_mode: t.Optional(t.String()),
      discount_start_at: t.Optional(t.Union([t.Date(), t.Null()])),
      end_at: t.Optional(t.Union([t.Date(), t.Null()])),
      frequency_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      frequency_duration: t.Optional(t.String()),
      id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      next_invoice_at: t.Optional(t.Union([t.Date(), t.Null()])),
      orders_plan: t.Optional(
        t.Array(
          t.Object({
            end_at: t.Optional(t.Union([t.Date(), t.Null()])),
            model: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          }),
        ),
      ),
      saving_status: t.Optional(t.String()),
    }),
  ]),
  ProductStocksMovement: t.Object({
    description: t.Optional(t.String()),
    future_return_date: t.Optional(t.Date()),
    id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, readOnly: true })),
    invoice: t.Optional(t.Ref('Invoice')),
    moved_at: t.Optional(t.Date()),
    product_stock: t.Optional(t.Ref('ProductStock')),
    quantity: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, readOnly: true })),
    type: t.ReadonlyOptional(
      t.UnionEnum(['buy', 'sell', 'back', 'temporaryexit', 'destruct'], {
        readOnly: true,
        default: undefined,
      }),
    ),
    use_duration: t.ReadonlyOptional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Usage duration in seconds',
        readOnly: true,
      }),
    ),
  }),
  ProductStock: t.Object({
    bar_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    cost_amount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    entered_at: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    expired_at: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, readOnly: true })),
    initial_quantity: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, readOnly: true })),
    location: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    product: t.Optional(ProductSchema),
    product_stocks_movements: t.Optional(t.Array(t.Ref('ProductStocksMovement'))),
    purchase: t.Optional(PurchaseSchema),
    quantity_in: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, readOnly: true })),
    quantity_out: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, readOnly: true })),
    sales_lines: t.Optional(t.Array(t.Ref('SalesLine'))),
    use_duration: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  Quote: t.Intersect([
    t.Ref('SalesDocumentContract'),
    t.Object({
      commercialvalidity_deadline: t.Optional(t.Union([t.Date(), t.Null()])),
      status: t.Optional(
        t.UnionEnum(['draft', 'waiting', 'goodforagreement', 'refused', 'transformed', 'deleted'], {
          default: undefined,
        }),
      ),
    }),
  ]),
  SalesLine: t.Object({
    account: t.Optional(t.Object({})),
    action: t.Optional(t.UnionEnum(['sell', 'rent'], { default: undefined })),
    amount: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Price without taxes in cents' }),
    ),
    amount_accurately: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Price without taxes in cents + 3 decimales, example : 9899000 = 98,99€ || 1 = 0,00001€',
      }),
    ),
    amount_with_taxes: t.Optional(
      t.Boolean({
        description:
          'Used when there is a difference of 1 cent when starting from the amount with taxes',
      }),
    ),
    detail: t.Optional(t.String({ description: 'Description of the product or service' })),
    discount: t.Optional(
      t.Object({
        amount: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'Use discount value for fix discount',
          }),
        ),
        percent: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'Use discount percent for variable discount',
          }),
        ),
      }),
    ),
    document: t.Optional(t.Union([t.Ref('Invoice'), t.Ref('Quote')])),
    id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    metadata: t.Optional(t.Union([t.Array(t.Unknown()), t.Null()])),
    product: t.Optional(ProductSchema),
    quantity: t.Optional(
      t.Number({ format: 'double', description: 'Quantity of product or service' }),
    ),
    stock: t.Optional(t.Ref('ProductStock')),
    style: t.Optional(
      t.Object({
        position: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        section_id: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'Section is an Order with a position like SectionId',
          }),
        ),
        type: t.Optional(
          t.UnionEnum(['section', 'description', 'product'], { default: undefined }),
        ),
      }),
    ),
    total_quantity: t.Optional(
      t.String({ description: 'Information about total quantity to sell, only for display' }),
    ),
    totals: t.Optional(
      t.Object({
        due: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        subtotal: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        taxes: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      }),
    ),
    unity: t.Optional(t.String({ description: 'Unity, hours, days, meters, liters..' })),
    vat_percent: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'VAT rate in cents' }),
    ),
  }),
  SalesDocumentContract: t.Object({
    attachments: t.Optional(t.Array(t.String({ format: 'uri' }))),
    author: t.Optional(UserSchema),
    balance: t.Optional(BalanceSchema),
    bank_detail: t.Optional(BankDetailsSchema),
    columns: t.Optional(
      t.Object(
        {
          amount: t.Optional(t.String()),
          designation: t.Optional(t.String()),
          discount: t.Optional(t.String()),
          due: t.Optional(t.String()),
          info_total_quantity: t.Optional(t.String()),
          quantity: t.Optional(t.String()),
          quantity_name: t.Optional(t.String()),
          subtotal: t.Optional(t.String()),
          vat_percent: t.Optional(t.String()),
        },
        { description: 'Columns titles. Remove or NULL a property to hide a column' },
      ),
    ),
    contact_infos: t.Optional(
      t.Object({
        address: t.Optional(
          t.String({
            description:
              'Customer addresss (street number and address) obtained from customer object or set manually',
          }),
        ),
        address2: t.Optional(
          t.String({
            description: 'Customer address subline obtained from customer object or set manually',
          }),
        ),
        details: t.Optional(t.String()),
        id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        location: t.Optional(
          t.String({
            description:
              'Customer address location (city, postal code and country) obtained from customer object or set manually',
          }),
        ),
        name: t.Optional(
          t.String({ description: 'Customer name obtained from customer object or set manually' }),
        ),
        type: t.Optional(t.UnionEnum(['organization', 'person'], { default: undefined })),
      }),
    ),
    content: t.Optional(t.Array(t.Ref('SalesLine'))),
    currency: t.Optional(t.String()),
    customer: t.Optional(t.Union([ContactPersonSchema, ContactOrganizationSchema])),
    discount: t.Optional(
      t.Object({
        amount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        name: t.Optional(t.String()),
        percent: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        value: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'Value calculated by amount and percent',
          }),
        ),
      }),
    ),
    downpayment_request: t.Optional(
      t.Object(
        {
          amount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          percent: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        },
        {
          description:
            'Amount of deposit required on the quote. On an invoice, this deposit represents a cash advance to be deducted from the payment but not from the amount of the invoice',
        },
      ),
    ),
    email_sent_at: t.Optional(t.Union([t.Date(), t.Null()])),
    id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    imported_at: t.Optional(t.Union([t.Date(), t.Null()])),
    legal_notice: t.Optional(t.String({ description: 'Legal mentions' })),
    metadata: t.Optional(t.Union([t.Array(t.Unknown()), t.Null()])),
    note: t.Optional(t.Union([t.String({ description: 'Private note' }), t.Null()])),
    number: t.ReadonlyOptional(t.String({ readOnly: true })),
    reference: t.Optional(t.String({ description: 'Free variable not display in document' })),
    tags: t.Optional(t.Array(t.Unknown())),
    third_account: t.Optional(
      t.Object({
        address: t.Optional(
          t.String({
            description:
              'Third account addresss (street number and address) obtained from customer object or set manually',
          }),
        ),
        id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        location: t.Optional(
          t.String({
            description:
              'Third account address location (city, postal code and country) obtained from customer object or set manually',
          }),
        ),
        name: t.Optional(
          t.String({
            description: 'Third account name obtained from customer object or set manually',
          }),
        ),
        type: t.Optional(t.UnionEnum(['organization', 'person'], { default: undefined })),
      }),
    ),
    title: t.Optional(t.String()),
    totals: t.Optional(
      t.Object({
        due: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        subtotal: t.Optional(
          t.Object({
            by_account: t.Optional(t.Array(t.Object({}))),
            by_vat: t.Optional(t.Array(t.Object({}))),
            total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          }),
        ),
        taxes: t.Optional(
          t.Object({
            total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            vat: t.Optional(
              t.Object({
                by_account: t.Optional(t.Array(t.Object({}))),
                by_vat: t.Optional(t.Array(t.Object({}))),
                total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              }),
            ),
          }),
        ),
      }),
    ),
    validated_at: t.Optional(t.Union([t.Date(), t.Null()])),
    vat_exemption: t.Optional(
      t.Object({
        article: t.Optional(t.String()),
        exempted: t.Optional(t.Boolean()),
        reason: t.Optional(t.String()),
      }),
    ),
    written_at: t.Optional(t.Date()),
  }),
  Invoice: t.Intersect([
    t.Ref('SalesDocumentContract'),
    t.Object({
      avoid_of: t.Optional(t.Ref('Invoice')),
      delivered_at: t.Optional(t.Union([t.Date(), t.Null()])),
      downpayments: t.Optional(t.Array(t.Ref('Invoice'))),
      invoice_of: t.Optional(t.Ref('Quote')),
      paid_at: t.Optional(t.Date()),
      payment_methods: t.Optional(
        t.String({
          description: 'Accepted methods of payment for this invoice. Methods comma separated',
        }),
      ),
      payment_period: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'Days count before considere this invoice as late',
        }),
      ),
      related_recurring_invoice: t.Optional(t.Ref('RecurringInvoice')),
      sepa_direct_debit_exported_at: t.Optional(t.Union([t.Date(), t.Null()])),
      status: t.Optional(t.UnionEnum(['draft', 'final', 'paid'], { default: undefined })),
    }),
  ]),
})

export const RecurringInvoiceSchema = RecurringInvoiceModule.Import('RecurringInvoice')

export const ProductStocksMovementSchema = RecurringInvoiceModule.Import('ProductStocksMovement')

export const ProductStockSchema = RecurringInvoiceModule.Import('ProductStock')

export const QuoteSchema = RecurringInvoiceModule.Import('Quote')

export const SalesLineSchema = RecurringInvoiceModule.Import('SalesLine')

export const SalesDocumentContractSchema = RecurringInvoiceModule.Import('SalesDocumentContract')

export const InvoiceSchema = RecurringInvoiceModule.Import('Invoice')

export const JsonWebTokenSchema = t.Object({
  access_token: t.Optional(t.String()),
  expires_in: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  token_type: t.Optional(t.String()),
})

export const TransactionSchema = t.Object({
  amount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  author: t.Optional(UserSchema),
  cashflow_source: t.Optional(CashflowSourceSchema),
  contact: t.Optional(t.Union([ContactPersonSchema, ContactOrganizationSchema])),
  created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  deleted_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  details: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  label: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  lettered_at: t.Optional(t.Date()),
  metadata: t.Optional(t.Union([t.Array(t.Unknown()), t.Null()])),
  method: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  received_at: t.Optional(t.Date()),
  updated_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
})

export const PaymentSchema = t.Object({
  amount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  date: t.Optional(t.Date()),
  document: t.Optional(t.Union([InvoiceSchema, PurchaseSchema])),
  document_type: t.Optional(t.UnionEnum(['sales', 'purchase'], { default: undefined })),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  source: t.Optional(t.UnionEnum(['bank', 'cashdesk', 'creditnote'], { default: undefined })),
  transaction: t.Optional(TransactionSchema),
})

export const PurchaseLineSchema = t.Object({
  account: t.Optional(AccountSchema),
  amount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  product: t.Optional(ProductSchema),
  title: t.Optional(t.String()),
  updated_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
})

export const ReconciliationSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'transaction id' })),
  movements: t.Optional(
    t.Array(
      t.Object({
        amount: t.Optional(
          t.Integer({ maximum: 9007199254740991, description: 'amount of the transaction' }),
        ),
        id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'account id' })),
        type: t.Optional(t.Literal('account')),
      }),
    ),
  ),
  replace_all: t.Optional(t.Boolean()),
  type: t.Optional(t.Literal('transaction')),
})

export const RelationshipSchema = t.Object({
  accounting_infos: t.Optional(
    t.Object({
      balance_initial_amount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      customer_id: t.ReadonlyOptional(t.String({ readOnly: true })),
      reference: t.Optional(t.Union([t.String(), t.Null()])),
      supplier_id: t.ReadonlyOptional(t.String({ readOnly: true })),
    }),
  ),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  importance_level: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  is_customer: t.Optional(t.Boolean()),
  is_notifying: t.Optional(t.Boolean()),
  is_prospect: t.Optional(t.Boolean()),
  is_supplier: t.Optional(t.Boolean()),
  metadata: t.Optional(t.Union([t.Array(t.Unknown()), t.Null()])),
  note: t.Optional(t.Union([t.String(), t.Null()])),
  rating: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
})

export const RuleSchema = t.Object({
  conditions: t.Optional(
    t.Array(t.Array(t.String(), { description: '[property, comparator, value]' }), {
      description: '[ [property, comparator, value], ... ]',
    }),
  ),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  on_event: t.Optional(t.String()),
  parameter: t.Optional(t.String()),
  priority: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  value: t.Optional(t.String()),
})

export const SEPAMandateSchema = t.Object({
  author: t.Optional(UserSchema),
  bic: t.Optional(t.String()),
  created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  customer: t.Optional(t.Union([ContactPersonSchema, ContactOrganizationSchema])),
  customer_name: t.Optional(t.String()),
  electronic_signature: t.Optional(t.String()),
  iban: t.Optional(t.String()),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  is_first: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  last_debit_amount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  last_debit_at: t.Optional(t.Date()),
  last_debit_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  logs_sepa_direct_debits: t.Optional(t.String()),
  mandate_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  old_mandate_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  signed_at: t.Optional(t.Date()),
  updated_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
})

export const SalesDocumentModelSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  json: t.Optional(t.Array(SalesLineSchema)),
  name: t.Optional(t.String()),
  title: t.Optional(t.String()),
})

export const URSSAFMandateSchema = t.Object({
  bic: t.Optional(t.String()),
  created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  iban: t.Optional(t.String()),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  updated_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
})
