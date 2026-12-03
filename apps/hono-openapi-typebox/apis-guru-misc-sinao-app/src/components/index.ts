import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const EstablishmentIdentitySchema = Type.Object(
  {
    emails: Type.Optional(Type.Array(Type.String({ format: 'email' }))),
    id: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'The identifier of the establishment can be absent if the data comes from the INSEE database. In this case, it is not editable',
        }),
        Type.Null(),
      ]),
    ),
    name: Type.Optional(Type.String({ description: 'Establishment name' })),
    nic: Type.Optional(
      Type.Union([
        Type.String({ pattern: '/^[0-9]{5}$/i', description: 'Establishment number (french NIC)' }),
        Type.Null(),
      ]),
    ),
    phones: Type.Optional(Type.Array(Type.String())),
    place: Type.Optional(
      Type.Object({
        administrative_area_level1: Type.Optional(Type.String()),
        administrative_area_level2: Type.Optional(Type.String()),
        administrative_area_level3: Type.Optional(Type.String()),
        country: Type.Optional(Type.String()),
        countryiso2: Type.Optional(Type.String()),
        formatted_address: Type.Optional(
          Type.String({
            description:
              'When obtaining data, the formatted address is automatically composed from the other properties of the object. When updating data, the formatted address can be used to automatically hydrate the other properties from Google Maps',
          }),
        ),
        id: Type.Optional(Type.Integer()),
        latitude: Type.Optional(Type.Integer()),
        locality: Type.Optional(Type.String()),
        longitude: Type.Optional(Type.Integer()),
        postal_code: Type.Optional(Type.String()),
        route: Type.Optional(Type.String()),
        route2: Type.Optional(Type.String()),
        street_number: Type.Optional(Type.String()),
        sublocality: Type.Optional(Type.String()),
      }),
    ),
  },
  { ref: 'EstablishmentIdentity', description: 'A card for an establishment contact informations' },
)

export type EstablishmentIdentity = Static<typeof EstablishmentIdentitySchema>

export const PersonIdentitySchema = Type.Object(
  {
    civility: Type.Optional(
      Type.Union([Type.String({ description: 'Civility is the lastname prefix' }), Type.Null()]),
    ),
    establishments: Type.Optional(Type.Array(EstablishmentIdentitySchema)),
    firstname: Type.Optional(Type.String()),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    image: Type.Optional(Type.String({ format: 'uri' })),
    lastname: Type.Optional(Type.String()),
    metadata: Type.Optional(Type.Union([Type.Array(Type.Any()), Type.Null()])),
  },
  { ref: 'PersonIdentity' },
)

export type PersonIdentity = Static<typeof PersonIdentitySchema>

export const UserSchema = Type.Intersect(
  [
    PersonIdentitySchema,
    Type.Object({
      created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
      email: Type.Optional(
        Type.String({ format: 'email', description: 'Email used as login', readOnly: true }),
      ),
      id: Type.Optional(Type.Integer({ readOnly: true })),
      last_access_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
      metadata: Type.Optional(Type.Union([Type.Array(Type.Any()), Type.Null()])),
      password: Type.Optional(Type.String({ minLength: 8, writeOnly: true })),
      password_is_undefined: Type.Optional(Type.Boolean({ readOnly: true })),
      updated_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    }),
  ],
  { ref: 'User' },
)

export type User = Static<typeof UserSchema>

export const OrganizationIdentitySchema = Type.Object(
  {
    billing_name: Type.Optional(Type.String({ description: 'Company name for billing' })),
    capital: Type.Optional(Type.Integer({ description: 'Capital in cents' })),
    closeaccounting_period: Type.Optional(Type.String()),
    code_naf: Type.Optional(
      Type.String({ pattern: '/^[0-9]{4}[a-z]$/i', description: 'French NAF Code' }),
    ),
    country_iso2: Type.Optional(Type.String()),
    dissolution_date: Type.Optional(Type.String({ format: 'date' })),
    establishments: Type.Optional(
      Type.Array(EstablishmentIdentitySchema, {
        description:
          'List of contact establishments. Some establishments come from the public database (INSEE), they cannot be edited and have no ID',
      }),
    ),
    founding_date: Type.Optional(Type.String({ format: 'date' })),
    founding_location: Type.Optional(Type.String()),
    greffe: Type.Optional(Type.String({ description: 'French. Tribunal de commerce' })),
    id: Type.Optional(Type.Integer()),
    legal_form: Type.Optional(Type.String()),
    logo: Type.Optional(Type.String({ format: 'uri' })),
    name: Type.Optional(Type.String({ description: 'Company name visible on the app' })),
    national_id: Type.Optional(
      Type.String({
        description:
          'Unique National Id, format by country. **In France : [0-9]{9} with last number as security key.**',
      }),
    ),
    number_of_employees: Type.Optional(Type.String()),
    rcs: Type.Optional(
      Type.String({ description: 'French. Registre du Commerce et des Sociétés' }),
    ),
    slogan: Type.Optional(Type.String({ description: 'Free variable' })),
    tax_id: Type.Optional(Type.String({ description: 'International Tax Id' })),
    vat_id: Type.Optional(
      Type.String({ description: 'European VAT Id. **In France : FR [0-9]{2} [0-9]{9}**' }),
    ),
    vat_system: Type.Optional(Type.String()),
  },
  { ref: 'OrganizationIdentity' },
)

export type OrganizationIdentity = Static<typeof OrganizationIdentitySchema>

export const PolicyProfileSchema = Type.Object(
  {
    description: Type.Optional(Type.String()),
    homepage: Type.Optional(Type.String({ format: 'uri' })),
    name: Type.Optional(Type.String()),
    restricted: Type.Optional(Type.Boolean()),
    rights: Type.Optional(Type.Array(Type.String(), { description: 'Routes list' })),
    visible: Type.Optional(Type.Integer()),
  },
  { ref: 'PolicyProfile' },
)

export type PolicyProfile = Static<typeof PolicyProfileSchema>

export const SubscriptionSchema = Type.Object(
  {
    access_level: Type.Optional(
      Type.Union(
        [
          Type.Literal('full'),
          Type.Literal('start'),
          Type.Literal('pro'),
          Type.Literal('restricted'),
        ],
        { readOnly: true },
      ),
    ),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    payment_card: Type.Optional(Type.String({ readOnly: true })),
    payment_failed_count: Type.Optional(Type.Integer({ readOnly: true })),
    period_ending_date: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    period_remaining_days: Type.Optional(Type.Integer({ readOnly: true })),
    period_starting_date: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    plan_color: Type.Optional(Type.String({ readOnly: true })),
    plan_name: Type.Optional(Type.String({ readOnly: true })),
    status: Type.Optional(Type.String({ readOnly: true })),
    stripe_customer_id: Type.Optional(Type.String({ readOnly: true })),
    stripe_plan_id: Type.Optional(Type.String({ readOnly: true })),
    stripe_subscription_id: Type.Optional(Type.String({ readOnly: true })),
  },
  { ref: 'Subscription' },
)

export type Subscription = Static<typeof SubscriptionSchema>

export const AppSchema = Type.Cyclic(
  {
    SinaoOrganizationSchema: Type.Intersect([
      OrganizationIdentitySchema,
      Type.Object({ app: Type.Optional(Type.Ref('AppSchema')) }),
    ]),
    UserPolicySchema: Type.Object({
      app: Type.Optional(Type.Ref('AppSchema')),
      policy_profile: Type.Optional(PolicyProfileSchema),
      user: Type.Optional(UserSchema),
    }),
    AppSchema: Type.Object({
      admin: Type.Optional(UserSchema),
      config: Type.Optional(Type.Array(Type.Any())),
      hostname_alias: Type.Optional(
        Type.Union([
          Type.String({
            description: 'Specific hostname for this app. To use default URI, null this param',
          }),
          Type.Null(),
        ]),
      ),
      id: Type.Optional(Type.Integer({ readOnly: true })),
      last_access_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
      last_user: Type.Optional(UserSchema),
      organization: Type.Optional(Type.Ref('SinaoOrganizationSchema')),
      policies: Type.Optional(Type.Array(Type.Ref('UserPolicySchema'))),
      subscription: Type.Optional(SubscriptionSchema),
      url: Type.Optional(
        Type.String({
          format: 'uri',
          description: 'URI to this app. Can be overwrited by hostname_alias param',
          readOnly: true,
        }),
      ),
    }),
  },
  'AppSchema',
  { ref: 'App' },
)

export type App = Static<typeof AppSchema>

export const SinaoOrganizationSchema = Type.Cyclic(
  {
    UserPolicySchema: Type.Object({
      app: Type.Optional(Type.Ref('AppSchema')),
      policy_profile: Type.Optional(PolicyProfileSchema),
      user: Type.Optional(UserSchema),
    }),
    AppSchema: Type.Object({
      admin: Type.Optional(UserSchema),
      config: Type.Optional(Type.Array(Type.Any())),
      hostname_alias: Type.Optional(
        Type.Union([
          Type.String({
            description: 'Specific hostname for this app. To use default URI, null this param',
          }),
          Type.Null(),
        ]),
      ),
      id: Type.Optional(Type.Integer({ readOnly: true })),
      last_access_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
      last_user: Type.Optional(UserSchema),
      organization: Type.Optional(Type.Ref('SinaoOrganizationSchema')),
      policies: Type.Optional(Type.Array(Type.Ref('UserPolicySchema'))),
      subscription: Type.Optional(SubscriptionSchema),
      url: Type.Optional(
        Type.String({
          format: 'uri',
          description: 'URI to this app. Can be overwrited by hostname_alias param',
          readOnly: true,
        }),
      ),
    }),
    SinaoOrganizationSchema: Type.Intersect([
      OrganizationIdentitySchema,
      Type.Object({ app: Type.Optional(Type.Ref('AppSchema')) }),
    ]),
  },
  'SinaoOrganizationSchema',
  { ref: 'SinaoOrganization' },
)

export type SinaoOrganization = Static<typeof SinaoOrganizationSchema>

export const UserPolicySchema = Type.Cyclic(
  {
    SinaoOrganizationSchema: Type.Intersect([
      OrganizationIdentitySchema,
      Type.Object({ app: Type.Optional(Type.Ref('AppSchema')) }),
    ]),
    AppSchema: Type.Object({
      admin: Type.Optional(UserSchema),
      config: Type.Optional(Type.Array(Type.Any())),
      hostname_alias: Type.Optional(
        Type.Union([
          Type.String({
            description: 'Specific hostname for this app. To use default URI, null this param',
          }),
          Type.Null(),
        ]),
      ),
      id: Type.Optional(Type.Integer({ readOnly: true })),
      last_access_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
      last_user: Type.Optional(UserSchema),
      organization: Type.Optional(Type.Ref('SinaoOrganizationSchema')),
      policies: Type.Optional(Type.Array(Type.Ref('UserPolicySchema'))),
      subscription: Type.Optional(SubscriptionSchema),
      url: Type.Optional(
        Type.String({
          format: 'uri',
          description: 'URI to this app. Can be overwrited by hostname_alias param',
          readOnly: true,
        }),
      ),
    }),
    UserPolicySchema: Type.Object({
      app: Type.Optional(Type.Ref('AppSchema')),
      policy_profile: Type.Optional(PolicyProfileSchema),
      user: Type.Optional(UserSchema),
    }),
  },
  'UserPolicySchema',
  { ref: 'UserPolicy' },
)

export type UserPolicy = Static<typeof UserPolicySchema>

export const AccessInvitationSchema = Type.Object(
  {
    app: Type.Optional(AppSchema),
    id: Type.Optional(Type.Integer()),
    profile: Type.Optional(PolicyProfileSchema),
    recipient_user: Type.Optional(UserSchema),
    sender_user: Type.Optional(UserSchema),
    used_at: Type.Optional(Type.String({ format: 'date-time' })),
    validity: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'AccessInvitation' },
)

export type AccessInvitation = Static<typeof AccessInvitationSchema>

export const AccountSchema = Type.Object(
  {
    accounting_number: Type.Optional(Type.String()),
    description: Type.Optional(Type.String()),
    editable: Type.Optional(Type.Boolean()),
    id: Type.Optional(Type.Integer()),
    is_associate: Type.Optional(Type.Boolean()),
    is_cashflow: Type.Optional(Type.Boolean()),
    is_purchase: Type.Optional(Type.Boolean()),
    is_sales: Type.Optional(Type.Boolean()),
    is_various: Type.Optional(Type.Boolean()),
    journalcode: Type.Optional(Type.String()),
    keywords: Type.Optional(Type.String({ description: 'keywords comma separated' })),
    name: Type.Optional(Type.String()),
    need_charge: Type.Optional(Type.Boolean()),
    need_employee: Type.Optional(Type.Boolean()),
    need_invoice: Type.Optional(Type.Boolean()),
    technical_name: Type.Optional(Type.String()),
  },
  { ref: 'Account' },
)

export type Account = Static<typeof AccountSchema>

export const AccountCategorySchema = Type.Object(
  {
    description: Type.Optional(Type.String()),
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.String()),
    type: Type.Optional(Type.String()),
  },
  { ref: 'AccountCategory' },
)

export type AccountCategory = Static<typeof AccountCategorySchema>

export const ApiResponseSchema = Type.Object(
  {
    code: Type.Optional(Type.Integer()),
    message: Type.Optional(Type.String()),
    type: Type.Optional(Type.String()),
  },
  { ref: 'ApiResponse' },
)

export type ApiResponse = Static<typeof ApiResponseSchema>

export const AttachmentSchema = Type.Object(
  {
    attachable_id: Type.Optional(Type.String()),
    attachable_type: Type.Optional(Type.String()),
    file_url: Type.Optional(Type.String()),
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.String()),
  },
  { ref: 'Attachment' },
)

export type Attachment = Static<typeof AttachmentSchema>

export const BalanceSchema = Type.Object(
  {
    completed: Type.Optional(Type.Boolean()),
    due: Type.Optional(Type.Integer({ description: 'Initial balance total due' })),
    meaning: Type.Optional(
      Type.Union([Type.Literal('completed'), Type.Literal('remaining'), Type.Literal('overpaid')]),
    ),
    paid: Type.Optional(Type.Integer()),
    remaining: Type.Optional(Type.Integer()),
  },
  { ref: 'Balance' },
)

export type Balance = Static<typeof BalanceSchema>

export const BankDetailsSchema = Type.Object(
  {
    bic: Type.Optional(Type.String()),
    iban: Type.Optional(Type.String()),
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.String()),
  },
  { ref: 'BankDetails' },
)

export type BankDetails = Static<typeof BankDetailsSchema>

export const CashflowSourceSchema = Type.Cyclic(
  {
    CashflowSourceSchema: Type.Object({
      account_type: Type.Optional(Type.String()),
      balance_amount: Type.Optional(Type.Integer()),
      created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
      disabled: Type.Optional(Type.Integer()),
      id: Type.Optional(Type.Integer()),
      identifiant: Type.Optional(Type.String()),
      name: Type.Optional(Type.String()),
      parent_cashflow_source: Type.Optional(Type.Ref('CashflowSourceSchema')),
      status: Type.Optional(Type.String()),
      type: Type.Optional(Type.String()),
      updated_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    }),
  },
  'CashflowSourceSchema',
  { ref: 'CashflowSource' },
)

export type CashflowSource = Static<typeof CashflowSourceSchema>

export const ContactOrganizationSchema = OrganizationIdentitySchema

export type ContactOrganization = Static<typeof ContactOrganizationSchema>

export const ContactPersonSchema = PersonIdentitySchema

export type ContactPerson = Static<typeof ContactPersonSchema>

export const ExportEntitySchema = Type.Object(
  {
    created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    entries_count: Type.Optional(Type.Integer()),
    id: Type.Optional(Type.Integer()),
    period_end: Type.Optional(Type.String({ format: 'date-time' })),
    period_start: Type.Optional(Type.String({ format: 'date-time' })),
    status: Type.Optional(Type.String()),
    total_credit: Type.Optional(Type.Integer()),
    total_debit: Type.Optional(Type.Integer()),
    updated_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
  },
  { ref: 'ExportEntity' },
)

export type ExportEntity = Static<typeof ExportEntitySchema>

export const ExportFileSchema = Type.Object(
  {
    created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    downloaded_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    entries_count: Type.Optional(Type.Integer()),
    file_size: Type.Optional(Type.Integer()),
    file_url: Type.Optional(Type.String()),
    format: Type.Optional(Type.String()),
    id: Type.Optional(Type.Integer()),
    period_end: Type.Optional(Type.String({ format: 'date-time' })),
    period_start: Type.Optional(Type.String({ format: 'date-time' })),
    status: Type.Optional(Type.String()),
    updated_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
  },
  { ref: 'ExportFile' },
)

export type ExportFile = Static<typeof ExportFileSchema>

export const ProductSchema = Type.Cyclic(
  {
    ProductCategorySchema: Type.Object({
      id: Type.Optional(Type.Integer({ readOnly: true })),
      image: Type.Optional(Type.Union([Type.String(), Type.String({ format: 'uri' })])),
      name: Type.Optional(Type.String()),
      parent: Type.Optional(Type.Ref('ProductCategorySchema')),
      products: Type.Optional(Type.Ref('ProductSchema')),
    }),
    ProductSchema: Type.Object({
      accounting_number: Type.Optional(Type.String()),
      amount_accurately: Type.Optional(
        Type.Integer({ description: 'Price without taxes in milli-cents' }),
      ),
      category: Type.Optional(Type.Ref('ProductCategorySchema')),
      currency: Type.Optional(Type.String()),
      description: Type.Optional(Type.String()),
      id: Type.Optional(Type.Integer({ readOnly: true })),
      image: Type.Optional(Type.Union([Type.String(), Type.String({ format: 'uri' })])),
      intangible: Type.Optional(Type.Boolean({ description: 'Is a service or a product ?' })),
      lifetime: Type.Optional(Type.Integer({ description: 'Product life time in seconds' })),
      metadata: Type.Optional(Type.Union([Type.Array(Type.Any()), Type.Null()])),
      name: Type.Optional(Type.String()),
      quantity_name: Type.Optional(
        Type.String({ description: 'Name of the quantity: days, liters, m2, m3...' }),
      ),
      reference: Type.Optional(Type.String()),
      tags: Type.Optional(Type.Array(Type.String())),
      unity: Type.Optional(Type.String({ description: 'Unity, hours, days, meters, liters..' })),
      vat_percent: Type.Optional(Type.Integer({ description: 'VAT rate in cents' })),
    }),
  },
  'ProductSchema',
  { ref: 'Product' },
)

export type Product = Static<typeof ProductSchema>

export const ProductCategorySchema = Type.Cyclic(
  {
    ProductSchema: Type.Object({
      accounting_number: Type.Optional(Type.String()),
      amount_accurately: Type.Optional(
        Type.Integer({ description: 'Price without taxes in milli-cents' }),
      ),
      category: Type.Optional(Type.Ref('ProductCategorySchema')),
      currency: Type.Optional(Type.String()),
      description: Type.Optional(Type.String()),
      id: Type.Optional(Type.Integer({ readOnly: true })),
      image: Type.Optional(Type.Union([Type.String(), Type.String({ format: 'uri' })])),
      intangible: Type.Optional(Type.Boolean({ description: 'Is a service or a product ?' })),
      lifetime: Type.Optional(Type.Integer({ description: 'Product life time in seconds' })),
      metadata: Type.Optional(Type.Union([Type.Array(Type.Any()), Type.Null()])),
      name: Type.Optional(Type.String()),
      quantity_name: Type.Optional(
        Type.String({ description: 'Name of the quantity: days, liters, m2, m3...' }),
      ),
      reference: Type.Optional(Type.String()),
      tags: Type.Optional(Type.Array(Type.String())),
      unity: Type.Optional(Type.String({ description: 'Unity, hours, days, meters, liters..' })),
      vat_percent: Type.Optional(Type.Integer({ description: 'VAT rate in cents' })),
    }),
    ProductCategorySchema: Type.Object({
      id: Type.Optional(Type.Integer({ readOnly: true })),
      image: Type.Optional(Type.Union([Type.String(), Type.String({ format: 'uri' })])),
      name: Type.Optional(Type.String()),
      parent: Type.Optional(Type.Ref('ProductCategorySchema')),
      products: Type.Optional(Type.Ref('ProductSchema')),
    }),
  },
  'ProductCategorySchema',
  { ref: 'ProductCategory' },
)

export type ProductCategory = Static<typeof ProductCategorySchema>

export const PurchaseSchema = Type.Object(
  {
    account: Type.Optional(AccountSchema),
    accounted_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Date on which the accounting entries were generated',
      }),
    ),
    amount: Type.Optional(Type.Integer({ description: 'Amount without taxes in cents' })),
    amount_net_foreign_currency: Type.Optional(
      Type.Integer({ description: 'Amount without taxes in cents', readOnly: true }),
    ),
    amount_tax: Type.Optional(Type.Integer({ description: 'Amount of taxes in cents' })),
    balance: Type.Optional(BalanceSchema),
    billed_at: Type.Optional(Type.String({ format: 'date-time', description: 'Date of invoice' })),
    comment: Type.Optional(Type.String({ description: 'free field' })),
    completed_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Date on which the account, supplier, amount and billed_at fields were completed',
      }),
    ),
    foreign_currency: Type.Optional(
      Type.String({ description: 'Amount of taxes in cents', readOnly: true }),
    ),
    id: Type.Optional(Type.Integer()),
    is_late: Type.Optional(
      Type.Boolean({
        description: 'The payment deadline has passed and full payment has not been received',
      }),
    ),
    md5: Type.Optional(Type.String({ description: 'Md5 hash of the initial file sent' })),
    paid_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'Date on which the invoice was fully paid' }),
    ),
    payment_account_number: Type.Optional(Type.String({ description: 'Payment Account number' })),
    payment_deadline_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'Payment deadline' }),
    ),
    payment_iban: Type.Optional(Type.String({ description: 'Payment IBAN' })),
    payment_routing_number: Type.Optional(Type.String({ description: 'Payment Routing number' })),
    payment_swift: Type.Optional(Type.String({ description: 'Payment SWIFT' })),
    picture: Type.Optional(Type.String({ description: 'Purchase picture' })),
    status: Type.Optional(
      Type.Union([Type.Literal('new'), Type.Literal('completed'), Type.Literal('paid')]),
    ),
    supplier: Type.Optional(ContactOrganizationSchema),
    supplier_name: Type.Optional(Type.String()),
    tags: Type.Optional(Type.Array(Type.String())),
    title: Type.Optional(
      Type.String({ description: 'Name visible on the accounting entries of the purchase' }),
    ),
    vat_detail: Type.Optional(Type.Object({}, { description: 'VAT breakdown' })),
    vat_repayment: Type.Optional(
      Type.Union([Type.Literal('payment'), Type.Literal('billing')], {
        description:
          'In France, depending on the type of purchase (product or service), VAT is not payable at the same time. VAT on products is due on the date of the invoice, while VAT on services is due on the date of payment thereof',
      }),
    ),
    will_be_late_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Date the payment will be late. Is `false` if payment has been made',
      }),
    ),
  },
  { ref: 'Purchase' },
)

export type Purchase = Static<typeof PurchaseSchema>

export const InvoiceSchema = Type.Cyclic(
  {
    ProductStocksMovementSchema: Type.Object({
      description: Type.Optional(Type.String()),
      future_return_date: Type.Optional(Type.String({ format: 'date-time' })),
      id: Type.Optional(Type.Integer({ readOnly: true })),
      invoice: Type.Optional(Type.Ref('InvoiceSchema')),
      moved_at: Type.Optional(Type.String({ format: 'date-time' })),
      product_stock: Type.Optional(Type.Ref('ProductStockSchema')),
      quantity: Type.Optional(Type.Integer({ readOnly: true })),
      type: Type.Optional(
        Type.Union(
          [
            Type.Literal('buy'),
            Type.Literal('sell'),
            Type.Literal('back'),
            Type.Literal('temporaryexit'),
            Type.Literal('destruct'),
          ],
          { readOnly: true },
        ),
      ),
      use_duration: Type.Optional(
        Type.Integer({ description: 'Usage duration in seconds', readOnly: true }),
      ),
    }),
    ProductStockSchema: Type.Object({
      bar_code: Type.Optional(Type.Integer()),
      cost_amount: Type.Optional(Type.Integer()),
      entered_at: Type.Optional(Type.Integer()),
      expired_at: Type.Optional(Type.Integer()),
      id: Type.Optional(Type.Integer({ readOnly: true })),
      initial_quantity: Type.Optional(Type.Integer({ readOnly: true })),
      location: Type.Optional(Type.Integer()),
      product: Type.Optional(ProductSchema),
      product_stocks_movements: Type.Optional(Type.Array(Type.Ref('ProductStocksMovementSchema'))),
      purchase: Type.Optional(PurchaseSchema),
      quantity_in: Type.Optional(Type.Integer({ readOnly: true })),
      quantity_out: Type.Optional(Type.Integer({ readOnly: true })),
      sales_lines: Type.Optional(Type.Array(Type.Ref('SalesLineSchema'))),
      use_duration: Type.Optional(Type.Integer()),
    }),
    SalesLineSchema: Type.Object({
      account: Type.Optional(Type.Object({})),
      action: Type.Optional(Type.Union([Type.Literal('sell'), Type.Literal('rent')])),
      amount: Type.Optional(Type.Integer({ description: 'Price without taxes in cents' })),
      amount_accurately: Type.Optional(
        Type.Integer({
          description:
            'Price without taxes in cents + 3 decimales, example : 9899000 = 98,99€ || 1 = 0,00001€',
        }),
      ),
      amount_with_taxes: Type.Optional(
        Type.Boolean({
          description:
            'Used when there is a difference of 1 cent when starting from the amount with taxes',
        }),
      ),
      detail: Type.Optional(Type.String({ description: 'Description of the product or service' })),
      discount: Type.Optional(
        Type.Object({
          amount: Type.Optional(
            Type.Integer({ description: 'Use discount value for fix discount' }),
          ),
          percent: Type.Optional(
            Type.Integer({ description: 'Use discount percent for variable discount' }),
          ),
        }),
      ),
      document: Type.Optional(Type.Union([Type.Ref('InvoiceSchema'), Type.Ref('QuoteSchema')])),
      id: Type.Optional(Type.Integer()),
      metadata: Type.Optional(Type.Union([Type.Array(Type.Any()), Type.Null()])),
      product: Type.Optional(ProductSchema),
      quantity: Type.Optional(Type.Number({ description: 'Quantity of product or service' })),
      stock: Type.Optional(Type.Ref('ProductStockSchema')),
      style: Type.Optional(
        Type.Object({
          position: Type.Optional(Type.Integer()),
          section_id: Type.Optional(
            Type.Integer({ description: 'Section is an Order with a position like SectionId' }),
          ),
          type: Type.Optional(
            Type.Union([
              Type.Literal('section'),
              Type.Literal('description'),
              Type.Literal('product'),
            ]),
          ),
        }),
      ),
      total_quantity: Type.Optional(
        Type.String({ description: 'Information about total quantity to sell, only for display' }),
      ),
      totals: Type.Optional(
        Type.Object({
          due: Type.Optional(Type.Integer()),
          subtotal: Type.Optional(Type.Integer()),
          taxes: Type.Optional(Type.Integer()),
        }),
      ),
      unity: Type.Optional(Type.String({ description: 'Unity, hours, days, meters, liters..' })),
      vat_percent: Type.Optional(Type.Integer({ description: 'VAT rate in cents' })),
    }),
    SalesDocumentContractSchema: Type.Object({
      attachments: Type.Optional(Type.Array(Type.String({ format: 'uri' }))),
      author: Type.Optional(UserSchema),
      balance: Type.Optional(BalanceSchema),
      bank_detail: Type.Optional(BankDetailsSchema),
      columns: Type.Optional(
        Type.Object(
          {
            amount: Type.Optional(Type.String()),
            designation: Type.Optional(Type.String()),
            discount: Type.Optional(Type.String()),
            due: Type.Optional(Type.String()),
            info_total_quantity: Type.Optional(Type.String()),
            quantity: Type.Optional(Type.String()),
            quantity_name: Type.Optional(Type.String()),
            subtotal: Type.Optional(Type.String()),
            vat_percent: Type.Optional(Type.String()),
          },
          { description: 'Columns titles. Remove or NULL a property to hide a column' },
        ),
      ),
      contact_infos: Type.Optional(
        Type.Object({
          address: Type.Optional(
            Type.String({
              description:
                'Customer addresss (street number and address) obtained from customer object or set manually',
            }),
          ),
          address2: Type.Optional(
            Type.String({
              description: 'Customer address subline obtained from customer object or set manually',
            }),
          ),
          details: Type.Optional(Type.String()),
          id: Type.Optional(Type.Integer()),
          location: Type.Optional(
            Type.String({
              description:
                'Customer address location (city, postal code and country) obtained from customer object or set manually',
            }),
          ),
          name: Type.Optional(
            Type.String({
              description: 'Customer name obtained from customer object or set manually',
            }),
          ),
          type: Type.Optional(Type.Union([Type.Literal('organization'), Type.Literal('person')])),
        }),
      ),
      content: Type.Optional(Type.Array(Type.Ref('SalesLineSchema'))),
      currency: Type.Optional(Type.String()),
      customer: Type.Optional(Type.Union([ContactPersonSchema, ContactOrganizationSchema])),
      discount: Type.Optional(
        Type.Object({
          amount: Type.Optional(Type.Integer()),
          name: Type.Optional(Type.String()),
          percent: Type.Optional(Type.Integer()),
          value: Type.Optional(
            Type.Integer({ description: 'Value calculated by amount and percent' }),
          ),
        }),
      ),
      downpayment_request: Type.Optional(
        Type.Object(
          { amount: Type.Optional(Type.Integer()), percent: Type.Optional(Type.Integer()) },
          {
            description:
              'Amount of deposit required on the quote. On an invoice, this deposit represents a cash advance to be deducted from the payment but not from the amount of the invoice',
          },
        ),
      ),
      email_sent_at: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
      id: Type.Optional(Type.Integer()),
      imported_at: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
      legal_notice: Type.Optional(Type.String({ description: 'Legal mentions' })),
      metadata: Type.Optional(Type.Union([Type.Array(Type.Any()), Type.Null()])),
      note: Type.Optional(Type.Union([Type.String({ description: 'Private note' }), Type.Null()])),
      number: Type.Optional(Type.String({ readOnly: true })),
      reference: Type.Optional(
        Type.String({ description: 'Free variable not display in document' }),
      ),
      tags: Type.Optional(Type.Array(Type.Any())),
      third_account: Type.Optional(
        Type.Object({
          address: Type.Optional(
            Type.String({
              description:
                'Third account addresss (street number and address) obtained from customer object or set manually',
            }),
          ),
          id: Type.Optional(Type.Integer()),
          location: Type.Optional(
            Type.String({
              description:
                'Third account address location (city, postal code and country) obtained from customer object or set manually',
            }),
          ),
          name: Type.Optional(
            Type.String({
              description: 'Third account name obtained from customer object or set manually',
            }),
          ),
          type: Type.Optional(Type.Union([Type.Literal('organization'), Type.Literal('person')])),
        }),
      ),
      title: Type.Optional(Type.String()),
      totals: Type.Optional(
        Type.Object({
          due: Type.Optional(Type.Integer()),
          subtotal: Type.Optional(
            Type.Object({
              by_account: Type.Optional(Type.Array(Type.Object({}))),
              by_vat: Type.Optional(Type.Array(Type.Object({}))),
              total: Type.Optional(Type.Integer()),
            }),
          ),
          taxes: Type.Optional(
            Type.Object({
              total: Type.Optional(Type.Integer()),
              vat: Type.Optional(
                Type.Object({
                  by_account: Type.Optional(Type.Array(Type.Object({}))),
                  by_vat: Type.Optional(Type.Array(Type.Object({}))),
                  total: Type.Optional(Type.Integer()),
                }),
              ),
            }),
          ),
        }),
      ),
      validated_at: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
      vat_exemption: Type.Optional(
        Type.Object({
          article: Type.Optional(Type.String()),
          exempted: Type.Optional(Type.Boolean()),
          reason: Type.Optional(Type.String()),
        }),
      ),
      written_at: Type.Optional(Type.String({ format: 'date-time' })),
    }),
    QuoteSchema: Type.Intersect([
      Type.Ref('SalesDocumentContractSchema'),
      Type.Object({
        commercialvalidity_deadline: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        ),
        status: Type.Optional(
          Type.Union([
            Type.Literal('draft'),
            Type.Literal('waiting'),
            Type.Literal('goodforagreement'),
            Type.Literal('refused'),
            Type.Literal('transformed'),
            Type.Literal('deleted'),
          ]),
        ),
      }),
    ]),
    RecurringInvoiceSchema: Type.Intersect([
      Type.Ref('SalesDocumentContractSchema'),
      Type.Object({
        content: Type.Optional(Type.Array(Type.Ref('SalesLineSchema'))),
        discount: Type.Optional(Type.Integer()),
        discount_end_at: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        ),
        discount_mode: Type.Optional(Type.String()),
        discount_start_at: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        ),
        end_at: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
        frequency_count: Type.Optional(Type.Integer()),
        frequency_duration: Type.Optional(Type.String()),
        id: Type.Optional(Type.Integer()),
        next_invoice_at: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        ),
        orders_plan: Type.Optional(
          Type.Array(
            Type.Object({
              end_at: Type.Optional(
                Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
              ),
              model: Type.Optional(Type.Integer()),
            }),
          ),
        ),
        saving_status: Type.Optional(Type.String()),
      }),
    ]),
    InvoiceSchema: Type.Intersect([
      Type.Ref('SalesDocumentContractSchema'),
      Type.Object({
        avoid_of: Type.Optional(Type.Ref('InvoiceSchema')),
        delivered_at: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        ),
        downpayments: Type.Optional(Type.Array(Type.Ref('InvoiceSchema'))),
        invoice_of: Type.Optional(Type.Ref('QuoteSchema')),
        paid_at: Type.Optional(Type.String({ format: 'date-time' })),
        payment_methods: Type.Optional(
          Type.String({
            description: 'Accepted methods of payment for this invoice. Methods comma separated',
          }),
        ),
        payment_period: Type.Optional(
          Type.Integer({ description: 'Days count before considere this invoice as late' }),
        ),
        related_recurring_invoice: Type.Optional(Type.Ref('RecurringInvoiceSchema')),
        sepa_direct_debit_exported_at: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        ),
        status: Type.Optional(
          Type.Union([Type.Literal('draft'), Type.Literal('final'), Type.Literal('paid')]),
        ),
      }),
    ]),
  },
  'InvoiceSchema',
  { ref: 'Invoice' },
)

export type Invoice = Static<typeof InvoiceSchema>

export const SalesDocumentContractSchema = Type.Cyclic(
  {
    ProductStocksMovementSchema: Type.Object({
      description: Type.Optional(Type.String()),
      future_return_date: Type.Optional(Type.String({ format: 'date-time' })),
      id: Type.Optional(Type.Integer({ readOnly: true })),
      invoice: Type.Optional(Type.Ref('InvoiceSchema')),
      moved_at: Type.Optional(Type.String({ format: 'date-time' })),
      product_stock: Type.Optional(Type.Ref('ProductStockSchema')),
      quantity: Type.Optional(Type.Integer({ readOnly: true })),
      type: Type.Optional(
        Type.Union(
          [
            Type.Literal('buy'),
            Type.Literal('sell'),
            Type.Literal('back'),
            Type.Literal('temporaryexit'),
            Type.Literal('destruct'),
          ],
          { readOnly: true },
        ),
      ),
      use_duration: Type.Optional(
        Type.Integer({ description: 'Usage duration in seconds', readOnly: true }),
      ),
    }),
    ProductStockSchema: Type.Object({
      bar_code: Type.Optional(Type.Integer()),
      cost_amount: Type.Optional(Type.Integer()),
      entered_at: Type.Optional(Type.Integer()),
      expired_at: Type.Optional(Type.Integer()),
      id: Type.Optional(Type.Integer({ readOnly: true })),
      initial_quantity: Type.Optional(Type.Integer({ readOnly: true })),
      location: Type.Optional(Type.Integer()),
      product: Type.Optional(ProductSchema),
      product_stocks_movements: Type.Optional(Type.Array(Type.Ref('ProductStocksMovementSchema'))),
      purchase: Type.Optional(PurchaseSchema),
      quantity_in: Type.Optional(Type.Integer({ readOnly: true })),
      quantity_out: Type.Optional(Type.Integer({ readOnly: true })),
      sales_lines: Type.Optional(Type.Array(Type.Ref('SalesLineSchema'))),
      use_duration: Type.Optional(Type.Integer()),
    }),
    SalesLineSchema: Type.Object({
      account: Type.Optional(Type.Object({})),
      action: Type.Optional(Type.Union([Type.Literal('sell'), Type.Literal('rent')])),
      amount: Type.Optional(Type.Integer({ description: 'Price without taxes in cents' })),
      amount_accurately: Type.Optional(
        Type.Integer({
          description:
            'Price without taxes in cents + 3 decimales, example : 9899000 = 98,99€ || 1 = 0,00001€',
        }),
      ),
      amount_with_taxes: Type.Optional(
        Type.Boolean({
          description:
            'Used when there is a difference of 1 cent when starting from the amount with taxes',
        }),
      ),
      detail: Type.Optional(Type.String({ description: 'Description of the product or service' })),
      discount: Type.Optional(
        Type.Object({
          amount: Type.Optional(
            Type.Integer({ description: 'Use discount value for fix discount' }),
          ),
          percent: Type.Optional(
            Type.Integer({ description: 'Use discount percent for variable discount' }),
          ),
        }),
      ),
      document: Type.Optional(Type.Union([Type.Ref('InvoiceSchema'), Type.Ref('QuoteSchema')])),
      id: Type.Optional(Type.Integer()),
      metadata: Type.Optional(Type.Union([Type.Array(Type.Any()), Type.Null()])),
      product: Type.Optional(ProductSchema),
      quantity: Type.Optional(Type.Number({ description: 'Quantity of product or service' })),
      stock: Type.Optional(Type.Ref('ProductStockSchema')),
      style: Type.Optional(
        Type.Object({
          position: Type.Optional(Type.Integer()),
          section_id: Type.Optional(
            Type.Integer({ description: 'Section is an Order with a position like SectionId' }),
          ),
          type: Type.Optional(
            Type.Union([
              Type.Literal('section'),
              Type.Literal('description'),
              Type.Literal('product'),
            ]),
          ),
        }),
      ),
      total_quantity: Type.Optional(
        Type.String({ description: 'Information about total quantity to sell, only for display' }),
      ),
      totals: Type.Optional(
        Type.Object({
          due: Type.Optional(Type.Integer()),
          subtotal: Type.Optional(Type.Integer()),
          taxes: Type.Optional(Type.Integer()),
        }),
      ),
      unity: Type.Optional(Type.String({ description: 'Unity, hours, days, meters, liters..' })),
      vat_percent: Type.Optional(Type.Integer({ description: 'VAT rate in cents' })),
    }),
    QuoteSchema: Type.Intersect([
      Type.Ref('SalesDocumentContractSchema'),
      Type.Object({
        commercialvalidity_deadline: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        ),
        status: Type.Optional(
          Type.Union([
            Type.Literal('draft'),
            Type.Literal('waiting'),
            Type.Literal('goodforagreement'),
            Type.Literal('refused'),
            Type.Literal('transformed'),
            Type.Literal('deleted'),
          ]),
        ),
      }),
    ]),
    RecurringInvoiceSchema: Type.Intersect([
      Type.Ref('SalesDocumentContractSchema'),
      Type.Object({
        content: Type.Optional(Type.Array(Type.Ref('SalesLineSchema'))),
        discount: Type.Optional(Type.Integer()),
        discount_end_at: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        ),
        discount_mode: Type.Optional(Type.String()),
        discount_start_at: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        ),
        end_at: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
        frequency_count: Type.Optional(Type.Integer()),
        frequency_duration: Type.Optional(Type.String()),
        id: Type.Optional(Type.Integer()),
        next_invoice_at: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        ),
        orders_plan: Type.Optional(
          Type.Array(
            Type.Object({
              end_at: Type.Optional(
                Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
              ),
              model: Type.Optional(Type.Integer()),
            }),
          ),
        ),
        saving_status: Type.Optional(Type.String()),
      }),
    ]),
    InvoiceSchema: Type.Intersect([
      Type.Ref('SalesDocumentContractSchema'),
      Type.Object({
        avoid_of: Type.Optional(Type.Ref('InvoiceSchema')),
        delivered_at: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        ),
        downpayments: Type.Optional(Type.Array(Type.Ref('InvoiceSchema'))),
        invoice_of: Type.Optional(Type.Ref('QuoteSchema')),
        paid_at: Type.Optional(Type.String({ format: 'date-time' })),
        payment_methods: Type.Optional(
          Type.String({
            description: 'Accepted methods of payment for this invoice. Methods comma separated',
          }),
        ),
        payment_period: Type.Optional(
          Type.Integer({ description: 'Days count before considere this invoice as late' }),
        ),
        related_recurring_invoice: Type.Optional(Type.Ref('RecurringInvoiceSchema')),
        sepa_direct_debit_exported_at: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        ),
        status: Type.Optional(
          Type.Union([Type.Literal('draft'), Type.Literal('final'), Type.Literal('paid')]),
        ),
      }),
    ]),
    SalesDocumentContractSchema: Type.Object({
      attachments: Type.Optional(Type.Array(Type.String({ format: 'uri' }))),
      author: Type.Optional(UserSchema),
      balance: Type.Optional(BalanceSchema),
      bank_detail: Type.Optional(BankDetailsSchema),
      columns: Type.Optional(
        Type.Object(
          {
            amount: Type.Optional(Type.String()),
            designation: Type.Optional(Type.String()),
            discount: Type.Optional(Type.String()),
            due: Type.Optional(Type.String()),
            info_total_quantity: Type.Optional(Type.String()),
            quantity: Type.Optional(Type.String()),
            quantity_name: Type.Optional(Type.String()),
            subtotal: Type.Optional(Type.String()),
            vat_percent: Type.Optional(Type.String()),
          },
          { description: 'Columns titles. Remove or NULL a property to hide a column' },
        ),
      ),
      contact_infos: Type.Optional(
        Type.Object({
          address: Type.Optional(
            Type.String({
              description:
                'Customer addresss (street number and address) obtained from customer object or set manually',
            }),
          ),
          address2: Type.Optional(
            Type.String({
              description: 'Customer address subline obtained from customer object or set manually',
            }),
          ),
          details: Type.Optional(Type.String()),
          id: Type.Optional(Type.Integer()),
          location: Type.Optional(
            Type.String({
              description:
                'Customer address location (city, postal code and country) obtained from customer object or set manually',
            }),
          ),
          name: Type.Optional(
            Type.String({
              description: 'Customer name obtained from customer object or set manually',
            }),
          ),
          type: Type.Optional(Type.Union([Type.Literal('organization'), Type.Literal('person')])),
        }),
      ),
      content: Type.Optional(Type.Array(Type.Ref('SalesLineSchema'))),
      currency: Type.Optional(Type.String()),
      customer: Type.Optional(Type.Union([ContactPersonSchema, ContactOrganizationSchema])),
      discount: Type.Optional(
        Type.Object({
          amount: Type.Optional(Type.Integer()),
          name: Type.Optional(Type.String()),
          percent: Type.Optional(Type.Integer()),
          value: Type.Optional(
            Type.Integer({ description: 'Value calculated by amount and percent' }),
          ),
        }),
      ),
      downpayment_request: Type.Optional(
        Type.Object(
          { amount: Type.Optional(Type.Integer()), percent: Type.Optional(Type.Integer()) },
          {
            description:
              'Amount of deposit required on the quote. On an invoice, this deposit represents a cash advance to be deducted from the payment but not from the amount of the invoice',
          },
        ),
      ),
      email_sent_at: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
      id: Type.Optional(Type.Integer()),
      imported_at: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
      legal_notice: Type.Optional(Type.String({ description: 'Legal mentions' })),
      metadata: Type.Optional(Type.Union([Type.Array(Type.Any()), Type.Null()])),
      note: Type.Optional(Type.Union([Type.String({ description: 'Private note' }), Type.Null()])),
      number: Type.Optional(Type.String({ readOnly: true })),
      reference: Type.Optional(
        Type.String({ description: 'Free variable not display in document' }),
      ),
      tags: Type.Optional(Type.Array(Type.Any())),
      third_account: Type.Optional(
        Type.Object({
          address: Type.Optional(
            Type.String({
              description:
                'Third account addresss (street number and address) obtained from customer object or set manually',
            }),
          ),
          id: Type.Optional(Type.Integer()),
          location: Type.Optional(
            Type.String({
              description:
                'Third account address location (city, postal code and country) obtained from customer object or set manually',
            }),
          ),
          name: Type.Optional(
            Type.String({
              description: 'Third account name obtained from customer object or set manually',
            }),
          ),
          type: Type.Optional(Type.Union([Type.Literal('organization'), Type.Literal('person')])),
        }),
      ),
      title: Type.Optional(Type.String()),
      totals: Type.Optional(
        Type.Object({
          due: Type.Optional(Type.Integer()),
          subtotal: Type.Optional(
            Type.Object({
              by_account: Type.Optional(Type.Array(Type.Object({}))),
              by_vat: Type.Optional(Type.Array(Type.Object({}))),
              total: Type.Optional(Type.Integer()),
            }),
          ),
          taxes: Type.Optional(
            Type.Object({
              total: Type.Optional(Type.Integer()),
              vat: Type.Optional(
                Type.Object({
                  by_account: Type.Optional(Type.Array(Type.Object({}))),
                  by_vat: Type.Optional(Type.Array(Type.Object({}))),
                  total: Type.Optional(Type.Integer()),
                }),
              ),
            }),
          ),
        }),
      ),
      validated_at: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
      vat_exemption: Type.Optional(
        Type.Object({
          article: Type.Optional(Type.String()),
          exempted: Type.Optional(Type.Boolean()),
          reason: Type.Optional(Type.String()),
        }),
      ),
      written_at: Type.Optional(Type.String({ format: 'date-time' })),
    }),
  },
  'SalesDocumentContractSchema',
  { ref: 'SalesDocumentContract' },
)

export type SalesDocumentContract = Static<typeof SalesDocumentContractSchema>

export const SalesLineSchema = Type.Cyclic(
  {
    ProductStocksMovementSchema: Type.Object({
      description: Type.Optional(Type.String()),
      future_return_date: Type.Optional(Type.String({ format: 'date-time' })),
      id: Type.Optional(Type.Integer({ readOnly: true })),
      invoice: Type.Optional(Type.Ref('InvoiceSchema')),
      moved_at: Type.Optional(Type.String({ format: 'date-time' })),
      product_stock: Type.Optional(Type.Ref('ProductStockSchema')),
      quantity: Type.Optional(Type.Integer({ readOnly: true })),
      type: Type.Optional(
        Type.Union(
          [
            Type.Literal('buy'),
            Type.Literal('sell'),
            Type.Literal('back'),
            Type.Literal('temporaryexit'),
            Type.Literal('destruct'),
          ],
          { readOnly: true },
        ),
      ),
      use_duration: Type.Optional(
        Type.Integer({ description: 'Usage duration in seconds', readOnly: true }),
      ),
    }),
    ProductStockSchema: Type.Object({
      bar_code: Type.Optional(Type.Integer()),
      cost_amount: Type.Optional(Type.Integer()),
      entered_at: Type.Optional(Type.Integer()),
      expired_at: Type.Optional(Type.Integer()),
      id: Type.Optional(Type.Integer({ readOnly: true })),
      initial_quantity: Type.Optional(Type.Integer({ readOnly: true })),
      location: Type.Optional(Type.Integer()),
      product: Type.Optional(ProductSchema),
      product_stocks_movements: Type.Optional(Type.Array(Type.Ref('ProductStocksMovementSchema'))),
      purchase: Type.Optional(PurchaseSchema),
      quantity_in: Type.Optional(Type.Integer({ readOnly: true })),
      quantity_out: Type.Optional(Type.Integer({ readOnly: true })),
      sales_lines: Type.Optional(Type.Array(Type.Ref('SalesLineSchema'))),
      use_duration: Type.Optional(Type.Integer()),
    }),
    SalesDocumentContractSchema: Type.Object({
      attachments: Type.Optional(Type.Array(Type.String({ format: 'uri' }))),
      author: Type.Optional(UserSchema),
      balance: Type.Optional(BalanceSchema),
      bank_detail: Type.Optional(BankDetailsSchema),
      columns: Type.Optional(
        Type.Object(
          {
            amount: Type.Optional(Type.String()),
            designation: Type.Optional(Type.String()),
            discount: Type.Optional(Type.String()),
            due: Type.Optional(Type.String()),
            info_total_quantity: Type.Optional(Type.String()),
            quantity: Type.Optional(Type.String()),
            quantity_name: Type.Optional(Type.String()),
            subtotal: Type.Optional(Type.String()),
            vat_percent: Type.Optional(Type.String()),
          },
          { description: 'Columns titles. Remove or NULL a property to hide a column' },
        ),
      ),
      contact_infos: Type.Optional(
        Type.Object({
          address: Type.Optional(
            Type.String({
              description:
                'Customer addresss (street number and address) obtained from customer object or set manually',
            }),
          ),
          address2: Type.Optional(
            Type.String({
              description: 'Customer address subline obtained from customer object or set manually',
            }),
          ),
          details: Type.Optional(Type.String()),
          id: Type.Optional(Type.Integer()),
          location: Type.Optional(
            Type.String({
              description:
                'Customer address location (city, postal code and country) obtained from customer object or set manually',
            }),
          ),
          name: Type.Optional(
            Type.String({
              description: 'Customer name obtained from customer object or set manually',
            }),
          ),
          type: Type.Optional(Type.Union([Type.Literal('organization'), Type.Literal('person')])),
        }),
      ),
      content: Type.Optional(Type.Array(Type.Ref('SalesLineSchema'))),
      currency: Type.Optional(Type.String()),
      customer: Type.Optional(Type.Union([ContactPersonSchema, ContactOrganizationSchema])),
      discount: Type.Optional(
        Type.Object({
          amount: Type.Optional(Type.Integer()),
          name: Type.Optional(Type.String()),
          percent: Type.Optional(Type.Integer()),
          value: Type.Optional(
            Type.Integer({ description: 'Value calculated by amount and percent' }),
          ),
        }),
      ),
      downpayment_request: Type.Optional(
        Type.Object(
          { amount: Type.Optional(Type.Integer()), percent: Type.Optional(Type.Integer()) },
          {
            description:
              'Amount of deposit required on the quote. On an invoice, this deposit represents a cash advance to be deducted from the payment but not from the amount of the invoice',
          },
        ),
      ),
      email_sent_at: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
      id: Type.Optional(Type.Integer()),
      imported_at: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
      legal_notice: Type.Optional(Type.String({ description: 'Legal mentions' })),
      metadata: Type.Optional(Type.Union([Type.Array(Type.Any()), Type.Null()])),
      note: Type.Optional(Type.Union([Type.String({ description: 'Private note' }), Type.Null()])),
      number: Type.Optional(Type.String({ readOnly: true })),
      reference: Type.Optional(
        Type.String({ description: 'Free variable not display in document' }),
      ),
      tags: Type.Optional(Type.Array(Type.Any())),
      third_account: Type.Optional(
        Type.Object({
          address: Type.Optional(
            Type.String({
              description:
                'Third account addresss (street number and address) obtained from customer object or set manually',
            }),
          ),
          id: Type.Optional(Type.Integer()),
          location: Type.Optional(
            Type.String({
              description:
                'Third account address location (city, postal code and country) obtained from customer object or set manually',
            }),
          ),
          name: Type.Optional(
            Type.String({
              description: 'Third account name obtained from customer object or set manually',
            }),
          ),
          type: Type.Optional(Type.Union([Type.Literal('organization'), Type.Literal('person')])),
        }),
      ),
      title: Type.Optional(Type.String()),
      totals: Type.Optional(
        Type.Object({
          due: Type.Optional(Type.Integer()),
          subtotal: Type.Optional(
            Type.Object({
              by_account: Type.Optional(Type.Array(Type.Object({}))),
              by_vat: Type.Optional(Type.Array(Type.Object({}))),
              total: Type.Optional(Type.Integer()),
            }),
          ),
          taxes: Type.Optional(
            Type.Object({
              total: Type.Optional(Type.Integer()),
              vat: Type.Optional(
                Type.Object({
                  by_account: Type.Optional(Type.Array(Type.Object({}))),
                  by_vat: Type.Optional(Type.Array(Type.Object({}))),
                  total: Type.Optional(Type.Integer()),
                }),
              ),
            }),
          ),
        }),
      ),
      validated_at: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
      vat_exemption: Type.Optional(
        Type.Object({
          article: Type.Optional(Type.String()),
          exempted: Type.Optional(Type.Boolean()),
          reason: Type.Optional(Type.String()),
        }),
      ),
      written_at: Type.Optional(Type.String({ format: 'date-time' })),
    }),
    QuoteSchema: Type.Intersect([
      Type.Ref('SalesDocumentContractSchema'),
      Type.Object({
        commercialvalidity_deadline: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        ),
        status: Type.Optional(
          Type.Union([
            Type.Literal('draft'),
            Type.Literal('waiting'),
            Type.Literal('goodforagreement'),
            Type.Literal('refused'),
            Type.Literal('transformed'),
            Type.Literal('deleted'),
          ]),
        ),
      }),
    ]),
    RecurringInvoiceSchema: Type.Intersect([
      Type.Ref('SalesDocumentContractSchema'),
      Type.Object({
        content: Type.Optional(Type.Array(Type.Ref('SalesLineSchema'))),
        discount: Type.Optional(Type.Integer()),
        discount_end_at: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        ),
        discount_mode: Type.Optional(Type.String()),
        discount_start_at: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        ),
        end_at: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
        frequency_count: Type.Optional(Type.Integer()),
        frequency_duration: Type.Optional(Type.String()),
        id: Type.Optional(Type.Integer()),
        next_invoice_at: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        ),
        orders_plan: Type.Optional(
          Type.Array(
            Type.Object({
              end_at: Type.Optional(
                Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
              ),
              model: Type.Optional(Type.Integer()),
            }),
          ),
        ),
        saving_status: Type.Optional(Type.String()),
      }),
    ]),
    InvoiceSchema: Type.Intersect([
      Type.Ref('SalesDocumentContractSchema'),
      Type.Object({
        avoid_of: Type.Optional(Type.Ref('InvoiceSchema')),
        delivered_at: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        ),
        downpayments: Type.Optional(Type.Array(Type.Ref('InvoiceSchema'))),
        invoice_of: Type.Optional(Type.Ref('QuoteSchema')),
        paid_at: Type.Optional(Type.String({ format: 'date-time' })),
        payment_methods: Type.Optional(
          Type.String({
            description: 'Accepted methods of payment for this invoice. Methods comma separated',
          }),
        ),
        payment_period: Type.Optional(
          Type.Integer({ description: 'Days count before considere this invoice as late' }),
        ),
        related_recurring_invoice: Type.Optional(Type.Ref('RecurringInvoiceSchema')),
        sepa_direct_debit_exported_at: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        ),
        status: Type.Optional(
          Type.Union([Type.Literal('draft'), Type.Literal('final'), Type.Literal('paid')]),
        ),
      }),
    ]),
    SalesLineSchema: Type.Object({
      account: Type.Optional(Type.Object({})),
      action: Type.Optional(Type.Union([Type.Literal('sell'), Type.Literal('rent')])),
      amount: Type.Optional(Type.Integer({ description: 'Price without taxes in cents' })),
      amount_accurately: Type.Optional(
        Type.Integer({
          description:
            'Price without taxes in cents + 3 decimales, example : 9899000 = 98,99€ || 1 = 0,00001€',
        }),
      ),
      amount_with_taxes: Type.Optional(
        Type.Boolean({
          description:
            'Used when there is a difference of 1 cent when starting from the amount with taxes',
        }),
      ),
      detail: Type.Optional(Type.String({ description: 'Description of the product or service' })),
      discount: Type.Optional(
        Type.Object({
          amount: Type.Optional(
            Type.Integer({ description: 'Use discount value for fix discount' }),
          ),
          percent: Type.Optional(
            Type.Integer({ description: 'Use discount percent for variable discount' }),
          ),
        }),
      ),
      document: Type.Optional(Type.Union([Type.Ref('InvoiceSchema'), Type.Ref('QuoteSchema')])),
      id: Type.Optional(Type.Integer()),
      metadata: Type.Optional(Type.Union([Type.Array(Type.Any()), Type.Null()])),
      product: Type.Optional(ProductSchema),
      quantity: Type.Optional(Type.Number({ description: 'Quantity of product or service' })),
      stock: Type.Optional(Type.Ref('ProductStockSchema')),
      style: Type.Optional(
        Type.Object({
          position: Type.Optional(Type.Integer()),
          section_id: Type.Optional(
            Type.Integer({ description: 'Section is an Order with a position like SectionId' }),
          ),
          type: Type.Optional(
            Type.Union([
              Type.Literal('section'),
              Type.Literal('description'),
              Type.Literal('product'),
            ]),
          ),
        }),
      ),
      total_quantity: Type.Optional(
        Type.String({ description: 'Information about total quantity to sell, only for display' }),
      ),
      totals: Type.Optional(
        Type.Object({
          due: Type.Optional(Type.Integer()),
          subtotal: Type.Optional(Type.Integer()),
          taxes: Type.Optional(Type.Integer()),
        }),
      ),
      unity: Type.Optional(Type.String({ description: 'Unity, hours, days, meters, liters..' })),
      vat_percent: Type.Optional(Type.Integer({ description: 'VAT rate in cents' })),
    }),
  },
  'SalesLineSchema',
  { ref: 'SalesLine' },
)

export type SalesLine = Static<typeof SalesLineSchema>

export const QuoteSchema = Type.Cyclic(
  {
    ProductStocksMovementSchema: Type.Object({
      description: Type.Optional(Type.String()),
      future_return_date: Type.Optional(Type.String({ format: 'date-time' })),
      id: Type.Optional(Type.Integer({ readOnly: true })),
      invoice: Type.Optional(Type.Ref('InvoiceSchema')),
      moved_at: Type.Optional(Type.String({ format: 'date-time' })),
      product_stock: Type.Optional(Type.Ref('ProductStockSchema')),
      quantity: Type.Optional(Type.Integer({ readOnly: true })),
      type: Type.Optional(
        Type.Union(
          [
            Type.Literal('buy'),
            Type.Literal('sell'),
            Type.Literal('back'),
            Type.Literal('temporaryexit'),
            Type.Literal('destruct'),
          ],
          { readOnly: true },
        ),
      ),
      use_duration: Type.Optional(
        Type.Integer({ description: 'Usage duration in seconds', readOnly: true }),
      ),
    }),
    ProductStockSchema: Type.Object({
      bar_code: Type.Optional(Type.Integer()),
      cost_amount: Type.Optional(Type.Integer()),
      entered_at: Type.Optional(Type.Integer()),
      expired_at: Type.Optional(Type.Integer()),
      id: Type.Optional(Type.Integer({ readOnly: true })),
      initial_quantity: Type.Optional(Type.Integer({ readOnly: true })),
      location: Type.Optional(Type.Integer()),
      product: Type.Optional(ProductSchema),
      product_stocks_movements: Type.Optional(Type.Array(Type.Ref('ProductStocksMovementSchema'))),
      purchase: Type.Optional(PurchaseSchema),
      quantity_in: Type.Optional(Type.Integer({ readOnly: true })),
      quantity_out: Type.Optional(Type.Integer({ readOnly: true })),
      sales_lines: Type.Optional(Type.Array(Type.Ref('SalesLineSchema'))),
      use_duration: Type.Optional(Type.Integer()),
    }),
    SalesLineSchema: Type.Object({
      account: Type.Optional(Type.Object({})),
      action: Type.Optional(Type.Union([Type.Literal('sell'), Type.Literal('rent')])),
      amount: Type.Optional(Type.Integer({ description: 'Price without taxes in cents' })),
      amount_accurately: Type.Optional(
        Type.Integer({
          description:
            'Price without taxes in cents + 3 decimales, example : 9899000 = 98,99€ || 1 = 0,00001€',
        }),
      ),
      amount_with_taxes: Type.Optional(
        Type.Boolean({
          description:
            'Used when there is a difference of 1 cent when starting from the amount with taxes',
        }),
      ),
      detail: Type.Optional(Type.String({ description: 'Description of the product or service' })),
      discount: Type.Optional(
        Type.Object({
          amount: Type.Optional(
            Type.Integer({ description: 'Use discount value for fix discount' }),
          ),
          percent: Type.Optional(
            Type.Integer({ description: 'Use discount percent for variable discount' }),
          ),
        }),
      ),
      document: Type.Optional(Type.Union([Type.Ref('InvoiceSchema'), Type.Ref('QuoteSchema')])),
      id: Type.Optional(Type.Integer()),
      metadata: Type.Optional(Type.Union([Type.Array(Type.Any()), Type.Null()])),
      product: Type.Optional(ProductSchema),
      quantity: Type.Optional(Type.Number({ description: 'Quantity of product or service' })),
      stock: Type.Optional(Type.Ref('ProductStockSchema')),
      style: Type.Optional(
        Type.Object({
          position: Type.Optional(Type.Integer()),
          section_id: Type.Optional(
            Type.Integer({ description: 'Section is an Order with a position like SectionId' }),
          ),
          type: Type.Optional(
            Type.Union([
              Type.Literal('section'),
              Type.Literal('description'),
              Type.Literal('product'),
            ]),
          ),
        }),
      ),
      total_quantity: Type.Optional(
        Type.String({ description: 'Information about total quantity to sell, only for display' }),
      ),
      totals: Type.Optional(
        Type.Object({
          due: Type.Optional(Type.Integer()),
          subtotal: Type.Optional(Type.Integer()),
          taxes: Type.Optional(Type.Integer()),
        }),
      ),
      unity: Type.Optional(Type.String({ description: 'Unity, hours, days, meters, liters..' })),
      vat_percent: Type.Optional(Type.Integer({ description: 'VAT rate in cents' })),
    }),
    SalesDocumentContractSchema: Type.Object({
      attachments: Type.Optional(Type.Array(Type.String({ format: 'uri' }))),
      author: Type.Optional(UserSchema),
      balance: Type.Optional(BalanceSchema),
      bank_detail: Type.Optional(BankDetailsSchema),
      columns: Type.Optional(
        Type.Object(
          {
            amount: Type.Optional(Type.String()),
            designation: Type.Optional(Type.String()),
            discount: Type.Optional(Type.String()),
            due: Type.Optional(Type.String()),
            info_total_quantity: Type.Optional(Type.String()),
            quantity: Type.Optional(Type.String()),
            quantity_name: Type.Optional(Type.String()),
            subtotal: Type.Optional(Type.String()),
            vat_percent: Type.Optional(Type.String()),
          },
          { description: 'Columns titles. Remove or NULL a property to hide a column' },
        ),
      ),
      contact_infos: Type.Optional(
        Type.Object({
          address: Type.Optional(
            Type.String({
              description:
                'Customer addresss (street number and address) obtained from customer object or set manually',
            }),
          ),
          address2: Type.Optional(
            Type.String({
              description: 'Customer address subline obtained from customer object or set manually',
            }),
          ),
          details: Type.Optional(Type.String()),
          id: Type.Optional(Type.Integer()),
          location: Type.Optional(
            Type.String({
              description:
                'Customer address location (city, postal code and country) obtained from customer object or set manually',
            }),
          ),
          name: Type.Optional(
            Type.String({
              description: 'Customer name obtained from customer object or set manually',
            }),
          ),
          type: Type.Optional(Type.Union([Type.Literal('organization'), Type.Literal('person')])),
        }),
      ),
      content: Type.Optional(Type.Array(Type.Ref('SalesLineSchema'))),
      currency: Type.Optional(Type.String()),
      customer: Type.Optional(Type.Union([ContactPersonSchema, ContactOrganizationSchema])),
      discount: Type.Optional(
        Type.Object({
          amount: Type.Optional(Type.Integer()),
          name: Type.Optional(Type.String()),
          percent: Type.Optional(Type.Integer()),
          value: Type.Optional(
            Type.Integer({ description: 'Value calculated by amount and percent' }),
          ),
        }),
      ),
      downpayment_request: Type.Optional(
        Type.Object(
          { amount: Type.Optional(Type.Integer()), percent: Type.Optional(Type.Integer()) },
          {
            description:
              'Amount of deposit required on the quote. On an invoice, this deposit represents a cash advance to be deducted from the payment but not from the amount of the invoice',
          },
        ),
      ),
      email_sent_at: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
      id: Type.Optional(Type.Integer()),
      imported_at: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
      legal_notice: Type.Optional(Type.String({ description: 'Legal mentions' })),
      metadata: Type.Optional(Type.Union([Type.Array(Type.Any()), Type.Null()])),
      note: Type.Optional(Type.Union([Type.String({ description: 'Private note' }), Type.Null()])),
      number: Type.Optional(Type.String({ readOnly: true })),
      reference: Type.Optional(
        Type.String({ description: 'Free variable not display in document' }),
      ),
      tags: Type.Optional(Type.Array(Type.Any())),
      third_account: Type.Optional(
        Type.Object({
          address: Type.Optional(
            Type.String({
              description:
                'Third account addresss (street number and address) obtained from customer object or set manually',
            }),
          ),
          id: Type.Optional(Type.Integer()),
          location: Type.Optional(
            Type.String({
              description:
                'Third account address location (city, postal code and country) obtained from customer object or set manually',
            }),
          ),
          name: Type.Optional(
            Type.String({
              description: 'Third account name obtained from customer object or set manually',
            }),
          ),
          type: Type.Optional(Type.Union([Type.Literal('organization'), Type.Literal('person')])),
        }),
      ),
      title: Type.Optional(Type.String()),
      totals: Type.Optional(
        Type.Object({
          due: Type.Optional(Type.Integer()),
          subtotal: Type.Optional(
            Type.Object({
              by_account: Type.Optional(Type.Array(Type.Object({}))),
              by_vat: Type.Optional(Type.Array(Type.Object({}))),
              total: Type.Optional(Type.Integer()),
            }),
          ),
          taxes: Type.Optional(
            Type.Object({
              total: Type.Optional(Type.Integer()),
              vat: Type.Optional(
                Type.Object({
                  by_account: Type.Optional(Type.Array(Type.Object({}))),
                  by_vat: Type.Optional(Type.Array(Type.Object({}))),
                  total: Type.Optional(Type.Integer()),
                }),
              ),
            }),
          ),
        }),
      ),
      validated_at: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
      vat_exemption: Type.Optional(
        Type.Object({
          article: Type.Optional(Type.String()),
          exempted: Type.Optional(Type.Boolean()),
          reason: Type.Optional(Type.String()),
        }),
      ),
      written_at: Type.Optional(Type.String({ format: 'date-time' })),
    }),
    RecurringInvoiceSchema: Type.Intersect([
      Type.Ref('SalesDocumentContractSchema'),
      Type.Object({
        content: Type.Optional(Type.Array(Type.Ref('SalesLineSchema'))),
        discount: Type.Optional(Type.Integer()),
        discount_end_at: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        ),
        discount_mode: Type.Optional(Type.String()),
        discount_start_at: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        ),
        end_at: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
        frequency_count: Type.Optional(Type.Integer()),
        frequency_duration: Type.Optional(Type.String()),
        id: Type.Optional(Type.Integer()),
        next_invoice_at: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        ),
        orders_plan: Type.Optional(
          Type.Array(
            Type.Object({
              end_at: Type.Optional(
                Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
              ),
              model: Type.Optional(Type.Integer()),
            }),
          ),
        ),
        saving_status: Type.Optional(Type.String()),
      }),
    ]),
    InvoiceSchema: Type.Intersect([
      Type.Ref('SalesDocumentContractSchema'),
      Type.Object({
        avoid_of: Type.Optional(Type.Ref('InvoiceSchema')),
        delivered_at: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        ),
        downpayments: Type.Optional(Type.Array(Type.Ref('InvoiceSchema'))),
        invoice_of: Type.Optional(Type.Ref('QuoteSchema')),
        paid_at: Type.Optional(Type.String({ format: 'date-time' })),
        payment_methods: Type.Optional(
          Type.String({
            description: 'Accepted methods of payment for this invoice. Methods comma separated',
          }),
        ),
        payment_period: Type.Optional(
          Type.Integer({ description: 'Days count before considere this invoice as late' }),
        ),
        related_recurring_invoice: Type.Optional(Type.Ref('RecurringInvoiceSchema')),
        sepa_direct_debit_exported_at: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        ),
        status: Type.Optional(
          Type.Union([Type.Literal('draft'), Type.Literal('final'), Type.Literal('paid')]),
        ),
      }),
    ]),
    QuoteSchema: Type.Intersect([
      Type.Ref('SalesDocumentContractSchema'),
      Type.Object({
        commercialvalidity_deadline: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        ),
        status: Type.Optional(
          Type.Union([
            Type.Literal('draft'),
            Type.Literal('waiting'),
            Type.Literal('goodforagreement'),
            Type.Literal('refused'),
            Type.Literal('transformed'),
            Type.Literal('deleted'),
          ]),
        ),
      }),
    ]),
  },
  'QuoteSchema',
  { ref: 'Quote' },
)

export type Quote = Static<typeof QuoteSchema>

export const ProductStockSchema = Type.Cyclic(
  {
    ProductStocksMovementSchema: Type.Object({
      description: Type.Optional(Type.String()),
      future_return_date: Type.Optional(Type.String({ format: 'date-time' })),
      id: Type.Optional(Type.Integer({ readOnly: true })),
      invoice: Type.Optional(Type.Ref('InvoiceSchema')),
      moved_at: Type.Optional(Type.String({ format: 'date-time' })),
      product_stock: Type.Optional(Type.Ref('ProductStockSchema')),
      quantity: Type.Optional(Type.Integer({ readOnly: true })),
      type: Type.Optional(
        Type.Union(
          [
            Type.Literal('buy'),
            Type.Literal('sell'),
            Type.Literal('back'),
            Type.Literal('temporaryexit'),
            Type.Literal('destruct'),
          ],
          { readOnly: true },
        ),
      ),
      use_duration: Type.Optional(
        Type.Integer({ description: 'Usage duration in seconds', readOnly: true }),
      ),
    }),
    SalesLineSchema: Type.Object({
      account: Type.Optional(Type.Object({})),
      action: Type.Optional(Type.Union([Type.Literal('sell'), Type.Literal('rent')])),
      amount: Type.Optional(Type.Integer({ description: 'Price without taxes in cents' })),
      amount_accurately: Type.Optional(
        Type.Integer({
          description:
            'Price without taxes in cents + 3 decimales, example : 9899000 = 98,99€ || 1 = 0,00001€',
        }),
      ),
      amount_with_taxes: Type.Optional(
        Type.Boolean({
          description:
            'Used when there is a difference of 1 cent when starting from the amount with taxes',
        }),
      ),
      detail: Type.Optional(Type.String({ description: 'Description of the product or service' })),
      discount: Type.Optional(
        Type.Object({
          amount: Type.Optional(
            Type.Integer({ description: 'Use discount value for fix discount' }),
          ),
          percent: Type.Optional(
            Type.Integer({ description: 'Use discount percent for variable discount' }),
          ),
        }),
      ),
      document: Type.Optional(Type.Union([Type.Ref('InvoiceSchema'), Type.Ref('QuoteSchema')])),
      id: Type.Optional(Type.Integer()),
      metadata: Type.Optional(Type.Union([Type.Array(Type.Any()), Type.Null()])),
      product: Type.Optional(ProductSchema),
      quantity: Type.Optional(Type.Number({ description: 'Quantity of product or service' })),
      stock: Type.Optional(Type.Ref('ProductStockSchema')),
      style: Type.Optional(
        Type.Object({
          position: Type.Optional(Type.Integer()),
          section_id: Type.Optional(
            Type.Integer({ description: 'Section is an Order with a position like SectionId' }),
          ),
          type: Type.Optional(
            Type.Union([
              Type.Literal('section'),
              Type.Literal('description'),
              Type.Literal('product'),
            ]),
          ),
        }),
      ),
      total_quantity: Type.Optional(
        Type.String({ description: 'Information about total quantity to sell, only for display' }),
      ),
      totals: Type.Optional(
        Type.Object({
          due: Type.Optional(Type.Integer()),
          subtotal: Type.Optional(Type.Integer()),
          taxes: Type.Optional(Type.Integer()),
        }),
      ),
      unity: Type.Optional(Type.String({ description: 'Unity, hours, days, meters, liters..' })),
      vat_percent: Type.Optional(Type.Integer({ description: 'VAT rate in cents' })),
    }),
    SalesDocumentContractSchema: Type.Object({
      attachments: Type.Optional(Type.Array(Type.String({ format: 'uri' }))),
      author: Type.Optional(UserSchema),
      balance: Type.Optional(BalanceSchema),
      bank_detail: Type.Optional(BankDetailsSchema),
      columns: Type.Optional(
        Type.Object(
          {
            amount: Type.Optional(Type.String()),
            designation: Type.Optional(Type.String()),
            discount: Type.Optional(Type.String()),
            due: Type.Optional(Type.String()),
            info_total_quantity: Type.Optional(Type.String()),
            quantity: Type.Optional(Type.String()),
            quantity_name: Type.Optional(Type.String()),
            subtotal: Type.Optional(Type.String()),
            vat_percent: Type.Optional(Type.String()),
          },
          { description: 'Columns titles. Remove or NULL a property to hide a column' },
        ),
      ),
      contact_infos: Type.Optional(
        Type.Object({
          address: Type.Optional(
            Type.String({
              description:
                'Customer addresss (street number and address) obtained from customer object or set manually',
            }),
          ),
          address2: Type.Optional(
            Type.String({
              description: 'Customer address subline obtained from customer object or set manually',
            }),
          ),
          details: Type.Optional(Type.String()),
          id: Type.Optional(Type.Integer()),
          location: Type.Optional(
            Type.String({
              description:
                'Customer address location (city, postal code and country) obtained from customer object or set manually',
            }),
          ),
          name: Type.Optional(
            Type.String({
              description: 'Customer name obtained from customer object or set manually',
            }),
          ),
          type: Type.Optional(Type.Union([Type.Literal('organization'), Type.Literal('person')])),
        }),
      ),
      content: Type.Optional(Type.Array(Type.Ref('SalesLineSchema'))),
      currency: Type.Optional(Type.String()),
      customer: Type.Optional(Type.Union([ContactPersonSchema, ContactOrganizationSchema])),
      discount: Type.Optional(
        Type.Object({
          amount: Type.Optional(Type.Integer()),
          name: Type.Optional(Type.String()),
          percent: Type.Optional(Type.Integer()),
          value: Type.Optional(
            Type.Integer({ description: 'Value calculated by amount and percent' }),
          ),
        }),
      ),
      downpayment_request: Type.Optional(
        Type.Object(
          { amount: Type.Optional(Type.Integer()), percent: Type.Optional(Type.Integer()) },
          {
            description:
              'Amount of deposit required on the quote. On an invoice, this deposit represents a cash advance to be deducted from the payment but not from the amount of the invoice',
          },
        ),
      ),
      email_sent_at: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
      id: Type.Optional(Type.Integer()),
      imported_at: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
      legal_notice: Type.Optional(Type.String({ description: 'Legal mentions' })),
      metadata: Type.Optional(Type.Union([Type.Array(Type.Any()), Type.Null()])),
      note: Type.Optional(Type.Union([Type.String({ description: 'Private note' }), Type.Null()])),
      number: Type.Optional(Type.String({ readOnly: true })),
      reference: Type.Optional(
        Type.String({ description: 'Free variable not display in document' }),
      ),
      tags: Type.Optional(Type.Array(Type.Any())),
      third_account: Type.Optional(
        Type.Object({
          address: Type.Optional(
            Type.String({
              description:
                'Third account addresss (street number and address) obtained from customer object or set manually',
            }),
          ),
          id: Type.Optional(Type.Integer()),
          location: Type.Optional(
            Type.String({
              description:
                'Third account address location (city, postal code and country) obtained from customer object or set manually',
            }),
          ),
          name: Type.Optional(
            Type.String({
              description: 'Third account name obtained from customer object or set manually',
            }),
          ),
          type: Type.Optional(Type.Union([Type.Literal('organization'), Type.Literal('person')])),
        }),
      ),
      title: Type.Optional(Type.String()),
      totals: Type.Optional(
        Type.Object({
          due: Type.Optional(Type.Integer()),
          subtotal: Type.Optional(
            Type.Object({
              by_account: Type.Optional(Type.Array(Type.Object({}))),
              by_vat: Type.Optional(Type.Array(Type.Object({}))),
              total: Type.Optional(Type.Integer()),
            }),
          ),
          taxes: Type.Optional(
            Type.Object({
              total: Type.Optional(Type.Integer()),
              vat: Type.Optional(
                Type.Object({
                  by_account: Type.Optional(Type.Array(Type.Object({}))),
                  by_vat: Type.Optional(Type.Array(Type.Object({}))),
                  total: Type.Optional(Type.Integer()),
                }),
              ),
            }),
          ),
        }),
      ),
      validated_at: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
      vat_exemption: Type.Optional(
        Type.Object({
          article: Type.Optional(Type.String()),
          exempted: Type.Optional(Type.Boolean()),
          reason: Type.Optional(Type.String()),
        }),
      ),
      written_at: Type.Optional(Type.String({ format: 'date-time' })),
    }),
    QuoteSchema: Type.Intersect([
      Type.Ref('SalesDocumentContractSchema'),
      Type.Object({
        commercialvalidity_deadline: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        ),
        status: Type.Optional(
          Type.Union([
            Type.Literal('draft'),
            Type.Literal('waiting'),
            Type.Literal('goodforagreement'),
            Type.Literal('refused'),
            Type.Literal('transformed'),
            Type.Literal('deleted'),
          ]),
        ),
      }),
    ]),
    RecurringInvoiceSchema: Type.Intersect([
      Type.Ref('SalesDocumentContractSchema'),
      Type.Object({
        content: Type.Optional(Type.Array(Type.Ref('SalesLineSchema'))),
        discount: Type.Optional(Type.Integer()),
        discount_end_at: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        ),
        discount_mode: Type.Optional(Type.String()),
        discount_start_at: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        ),
        end_at: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
        frequency_count: Type.Optional(Type.Integer()),
        frequency_duration: Type.Optional(Type.String()),
        id: Type.Optional(Type.Integer()),
        next_invoice_at: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        ),
        orders_plan: Type.Optional(
          Type.Array(
            Type.Object({
              end_at: Type.Optional(
                Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
              ),
              model: Type.Optional(Type.Integer()),
            }),
          ),
        ),
        saving_status: Type.Optional(Type.String()),
      }),
    ]),
    InvoiceSchema: Type.Intersect([
      Type.Ref('SalesDocumentContractSchema'),
      Type.Object({
        avoid_of: Type.Optional(Type.Ref('InvoiceSchema')),
        delivered_at: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        ),
        downpayments: Type.Optional(Type.Array(Type.Ref('InvoiceSchema'))),
        invoice_of: Type.Optional(Type.Ref('QuoteSchema')),
        paid_at: Type.Optional(Type.String({ format: 'date-time' })),
        payment_methods: Type.Optional(
          Type.String({
            description: 'Accepted methods of payment for this invoice. Methods comma separated',
          }),
        ),
        payment_period: Type.Optional(
          Type.Integer({ description: 'Days count before considere this invoice as late' }),
        ),
        related_recurring_invoice: Type.Optional(Type.Ref('RecurringInvoiceSchema')),
        sepa_direct_debit_exported_at: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        ),
        status: Type.Optional(
          Type.Union([Type.Literal('draft'), Type.Literal('final'), Type.Literal('paid')]),
        ),
      }),
    ]),
    ProductStockSchema: Type.Object({
      bar_code: Type.Optional(Type.Integer()),
      cost_amount: Type.Optional(Type.Integer()),
      entered_at: Type.Optional(Type.Integer()),
      expired_at: Type.Optional(Type.Integer()),
      id: Type.Optional(Type.Integer({ readOnly: true })),
      initial_quantity: Type.Optional(Type.Integer({ readOnly: true })),
      location: Type.Optional(Type.Integer()),
      product: Type.Optional(ProductSchema),
      product_stocks_movements: Type.Optional(Type.Array(Type.Ref('ProductStocksMovementSchema'))),
      purchase: Type.Optional(PurchaseSchema),
      quantity_in: Type.Optional(Type.Integer({ readOnly: true })),
      quantity_out: Type.Optional(Type.Integer({ readOnly: true })),
      sales_lines: Type.Optional(Type.Array(Type.Ref('SalesLineSchema'))),
      use_duration: Type.Optional(Type.Integer()),
    }),
  },
  'ProductStockSchema',
  { ref: 'ProductStock' },
)

export type ProductStock = Static<typeof ProductStockSchema>

export const ProductStocksMovementSchema = Type.Cyclic(
  {
    ProductStockSchema: Type.Object({
      bar_code: Type.Optional(Type.Integer()),
      cost_amount: Type.Optional(Type.Integer()),
      entered_at: Type.Optional(Type.Integer()),
      expired_at: Type.Optional(Type.Integer()),
      id: Type.Optional(Type.Integer({ readOnly: true })),
      initial_quantity: Type.Optional(Type.Integer({ readOnly: true })),
      location: Type.Optional(Type.Integer()),
      product: Type.Optional(ProductSchema),
      product_stocks_movements: Type.Optional(Type.Array(Type.Ref('ProductStocksMovementSchema'))),
      purchase: Type.Optional(PurchaseSchema),
      quantity_in: Type.Optional(Type.Integer({ readOnly: true })),
      quantity_out: Type.Optional(Type.Integer({ readOnly: true })),
      sales_lines: Type.Optional(Type.Array(Type.Ref('SalesLineSchema'))),
      use_duration: Type.Optional(Type.Integer()),
    }),
    SalesLineSchema: Type.Object({
      account: Type.Optional(Type.Object({})),
      action: Type.Optional(Type.Union([Type.Literal('sell'), Type.Literal('rent')])),
      amount: Type.Optional(Type.Integer({ description: 'Price without taxes in cents' })),
      amount_accurately: Type.Optional(
        Type.Integer({
          description:
            'Price without taxes in cents + 3 decimales, example : 9899000 = 98,99€ || 1 = 0,00001€',
        }),
      ),
      amount_with_taxes: Type.Optional(
        Type.Boolean({
          description:
            'Used when there is a difference of 1 cent when starting from the amount with taxes',
        }),
      ),
      detail: Type.Optional(Type.String({ description: 'Description of the product or service' })),
      discount: Type.Optional(
        Type.Object({
          amount: Type.Optional(
            Type.Integer({ description: 'Use discount value for fix discount' }),
          ),
          percent: Type.Optional(
            Type.Integer({ description: 'Use discount percent for variable discount' }),
          ),
        }),
      ),
      document: Type.Optional(Type.Union([Type.Ref('InvoiceSchema'), Type.Ref('QuoteSchema')])),
      id: Type.Optional(Type.Integer()),
      metadata: Type.Optional(Type.Union([Type.Array(Type.Any()), Type.Null()])),
      product: Type.Optional(ProductSchema),
      quantity: Type.Optional(Type.Number({ description: 'Quantity of product or service' })),
      stock: Type.Optional(Type.Ref('ProductStockSchema')),
      style: Type.Optional(
        Type.Object({
          position: Type.Optional(Type.Integer()),
          section_id: Type.Optional(
            Type.Integer({ description: 'Section is an Order with a position like SectionId' }),
          ),
          type: Type.Optional(
            Type.Union([
              Type.Literal('section'),
              Type.Literal('description'),
              Type.Literal('product'),
            ]),
          ),
        }),
      ),
      total_quantity: Type.Optional(
        Type.String({ description: 'Information about total quantity to sell, only for display' }),
      ),
      totals: Type.Optional(
        Type.Object({
          due: Type.Optional(Type.Integer()),
          subtotal: Type.Optional(Type.Integer()),
          taxes: Type.Optional(Type.Integer()),
        }),
      ),
      unity: Type.Optional(Type.String({ description: 'Unity, hours, days, meters, liters..' })),
      vat_percent: Type.Optional(Type.Integer({ description: 'VAT rate in cents' })),
    }),
    SalesDocumentContractSchema: Type.Object({
      attachments: Type.Optional(Type.Array(Type.String({ format: 'uri' }))),
      author: Type.Optional(UserSchema),
      balance: Type.Optional(BalanceSchema),
      bank_detail: Type.Optional(BankDetailsSchema),
      columns: Type.Optional(
        Type.Object(
          {
            amount: Type.Optional(Type.String()),
            designation: Type.Optional(Type.String()),
            discount: Type.Optional(Type.String()),
            due: Type.Optional(Type.String()),
            info_total_quantity: Type.Optional(Type.String()),
            quantity: Type.Optional(Type.String()),
            quantity_name: Type.Optional(Type.String()),
            subtotal: Type.Optional(Type.String()),
            vat_percent: Type.Optional(Type.String()),
          },
          { description: 'Columns titles. Remove or NULL a property to hide a column' },
        ),
      ),
      contact_infos: Type.Optional(
        Type.Object({
          address: Type.Optional(
            Type.String({
              description:
                'Customer addresss (street number and address) obtained from customer object or set manually',
            }),
          ),
          address2: Type.Optional(
            Type.String({
              description: 'Customer address subline obtained from customer object or set manually',
            }),
          ),
          details: Type.Optional(Type.String()),
          id: Type.Optional(Type.Integer()),
          location: Type.Optional(
            Type.String({
              description:
                'Customer address location (city, postal code and country) obtained from customer object or set manually',
            }),
          ),
          name: Type.Optional(
            Type.String({
              description: 'Customer name obtained from customer object or set manually',
            }),
          ),
          type: Type.Optional(Type.Union([Type.Literal('organization'), Type.Literal('person')])),
        }),
      ),
      content: Type.Optional(Type.Array(Type.Ref('SalesLineSchema'))),
      currency: Type.Optional(Type.String()),
      customer: Type.Optional(Type.Union([ContactPersonSchema, ContactOrganizationSchema])),
      discount: Type.Optional(
        Type.Object({
          amount: Type.Optional(Type.Integer()),
          name: Type.Optional(Type.String()),
          percent: Type.Optional(Type.Integer()),
          value: Type.Optional(
            Type.Integer({ description: 'Value calculated by amount and percent' }),
          ),
        }),
      ),
      downpayment_request: Type.Optional(
        Type.Object(
          { amount: Type.Optional(Type.Integer()), percent: Type.Optional(Type.Integer()) },
          {
            description:
              'Amount of deposit required on the quote. On an invoice, this deposit represents a cash advance to be deducted from the payment but not from the amount of the invoice',
          },
        ),
      ),
      email_sent_at: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
      id: Type.Optional(Type.Integer()),
      imported_at: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
      legal_notice: Type.Optional(Type.String({ description: 'Legal mentions' })),
      metadata: Type.Optional(Type.Union([Type.Array(Type.Any()), Type.Null()])),
      note: Type.Optional(Type.Union([Type.String({ description: 'Private note' }), Type.Null()])),
      number: Type.Optional(Type.String({ readOnly: true })),
      reference: Type.Optional(
        Type.String({ description: 'Free variable not display in document' }),
      ),
      tags: Type.Optional(Type.Array(Type.Any())),
      third_account: Type.Optional(
        Type.Object({
          address: Type.Optional(
            Type.String({
              description:
                'Third account addresss (street number and address) obtained from customer object or set manually',
            }),
          ),
          id: Type.Optional(Type.Integer()),
          location: Type.Optional(
            Type.String({
              description:
                'Third account address location (city, postal code and country) obtained from customer object or set manually',
            }),
          ),
          name: Type.Optional(
            Type.String({
              description: 'Third account name obtained from customer object or set manually',
            }),
          ),
          type: Type.Optional(Type.Union([Type.Literal('organization'), Type.Literal('person')])),
        }),
      ),
      title: Type.Optional(Type.String()),
      totals: Type.Optional(
        Type.Object({
          due: Type.Optional(Type.Integer()),
          subtotal: Type.Optional(
            Type.Object({
              by_account: Type.Optional(Type.Array(Type.Object({}))),
              by_vat: Type.Optional(Type.Array(Type.Object({}))),
              total: Type.Optional(Type.Integer()),
            }),
          ),
          taxes: Type.Optional(
            Type.Object({
              total: Type.Optional(Type.Integer()),
              vat: Type.Optional(
                Type.Object({
                  by_account: Type.Optional(Type.Array(Type.Object({}))),
                  by_vat: Type.Optional(Type.Array(Type.Object({}))),
                  total: Type.Optional(Type.Integer()),
                }),
              ),
            }),
          ),
        }),
      ),
      validated_at: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
      vat_exemption: Type.Optional(
        Type.Object({
          article: Type.Optional(Type.String()),
          exempted: Type.Optional(Type.Boolean()),
          reason: Type.Optional(Type.String()),
        }),
      ),
      written_at: Type.Optional(Type.String({ format: 'date-time' })),
    }),
    QuoteSchema: Type.Intersect([
      Type.Ref('SalesDocumentContractSchema'),
      Type.Object({
        commercialvalidity_deadline: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        ),
        status: Type.Optional(
          Type.Union([
            Type.Literal('draft'),
            Type.Literal('waiting'),
            Type.Literal('goodforagreement'),
            Type.Literal('refused'),
            Type.Literal('transformed'),
            Type.Literal('deleted'),
          ]),
        ),
      }),
    ]),
    RecurringInvoiceSchema: Type.Intersect([
      Type.Ref('SalesDocumentContractSchema'),
      Type.Object({
        content: Type.Optional(Type.Array(Type.Ref('SalesLineSchema'))),
        discount: Type.Optional(Type.Integer()),
        discount_end_at: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        ),
        discount_mode: Type.Optional(Type.String()),
        discount_start_at: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        ),
        end_at: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
        frequency_count: Type.Optional(Type.Integer()),
        frequency_duration: Type.Optional(Type.String()),
        id: Type.Optional(Type.Integer()),
        next_invoice_at: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        ),
        orders_plan: Type.Optional(
          Type.Array(
            Type.Object({
              end_at: Type.Optional(
                Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
              ),
              model: Type.Optional(Type.Integer()),
            }),
          ),
        ),
        saving_status: Type.Optional(Type.String()),
      }),
    ]),
    InvoiceSchema: Type.Intersect([
      Type.Ref('SalesDocumentContractSchema'),
      Type.Object({
        avoid_of: Type.Optional(Type.Ref('InvoiceSchema')),
        delivered_at: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        ),
        downpayments: Type.Optional(Type.Array(Type.Ref('InvoiceSchema'))),
        invoice_of: Type.Optional(Type.Ref('QuoteSchema')),
        paid_at: Type.Optional(Type.String({ format: 'date-time' })),
        payment_methods: Type.Optional(
          Type.String({
            description: 'Accepted methods of payment for this invoice. Methods comma separated',
          }),
        ),
        payment_period: Type.Optional(
          Type.Integer({ description: 'Days count before considere this invoice as late' }),
        ),
        related_recurring_invoice: Type.Optional(Type.Ref('RecurringInvoiceSchema')),
        sepa_direct_debit_exported_at: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        ),
        status: Type.Optional(
          Type.Union([Type.Literal('draft'), Type.Literal('final'), Type.Literal('paid')]),
        ),
      }),
    ]),
    ProductStocksMovementSchema: Type.Object({
      description: Type.Optional(Type.String()),
      future_return_date: Type.Optional(Type.String({ format: 'date-time' })),
      id: Type.Optional(Type.Integer({ readOnly: true })),
      invoice: Type.Optional(Type.Ref('InvoiceSchema')),
      moved_at: Type.Optional(Type.String({ format: 'date-time' })),
      product_stock: Type.Optional(Type.Ref('ProductStockSchema')),
      quantity: Type.Optional(Type.Integer({ readOnly: true })),
      type: Type.Optional(
        Type.Union(
          [
            Type.Literal('buy'),
            Type.Literal('sell'),
            Type.Literal('back'),
            Type.Literal('temporaryexit'),
            Type.Literal('destruct'),
          ],
          { readOnly: true },
        ),
      ),
      use_duration: Type.Optional(
        Type.Integer({ description: 'Usage duration in seconds', readOnly: true }),
      ),
    }),
  },
  'ProductStocksMovementSchema',
  { ref: 'ProductStocksMovement' },
)

export type ProductStocksMovement = Static<typeof ProductStocksMovementSchema>

export const RecurringInvoiceSchema = Type.Cyclic(
  {
    ProductStocksMovementSchema: Type.Object({
      description: Type.Optional(Type.String()),
      future_return_date: Type.Optional(Type.String({ format: 'date-time' })),
      id: Type.Optional(Type.Integer({ readOnly: true })),
      invoice: Type.Optional(Type.Ref('InvoiceSchema')),
      moved_at: Type.Optional(Type.String({ format: 'date-time' })),
      product_stock: Type.Optional(Type.Ref('ProductStockSchema')),
      quantity: Type.Optional(Type.Integer({ readOnly: true })),
      type: Type.Optional(
        Type.Union(
          [
            Type.Literal('buy'),
            Type.Literal('sell'),
            Type.Literal('back'),
            Type.Literal('temporaryexit'),
            Type.Literal('destruct'),
          ],
          { readOnly: true },
        ),
      ),
      use_duration: Type.Optional(
        Type.Integer({ description: 'Usage duration in seconds', readOnly: true }),
      ),
    }),
    ProductStockSchema: Type.Object({
      bar_code: Type.Optional(Type.Integer()),
      cost_amount: Type.Optional(Type.Integer()),
      entered_at: Type.Optional(Type.Integer()),
      expired_at: Type.Optional(Type.Integer()),
      id: Type.Optional(Type.Integer({ readOnly: true })),
      initial_quantity: Type.Optional(Type.Integer({ readOnly: true })),
      location: Type.Optional(Type.Integer()),
      product: Type.Optional(ProductSchema),
      product_stocks_movements: Type.Optional(Type.Array(Type.Ref('ProductStocksMovementSchema'))),
      purchase: Type.Optional(PurchaseSchema),
      quantity_in: Type.Optional(Type.Integer({ readOnly: true })),
      quantity_out: Type.Optional(Type.Integer({ readOnly: true })),
      sales_lines: Type.Optional(Type.Array(Type.Ref('SalesLineSchema'))),
      use_duration: Type.Optional(Type.Integer()),
    }),
    SalesLineSchema: Type.Object({
      account: Type.Optional(Type.Object({})),
      action: Type.Optional(Type.Union([Type.Literal('sell'), Type.Literal('rent')])),
      amount: Type.Optional(Type.Integer({ description: 'Price without taxes in cents' })),
      amount_accurately: Type.Optional(
        Type.Integer({
          description:
            'Price without taxes in cents + 3 decimales, example : 9899000 = 98,99€ || 1 = 0,00001€',
        }),
      ),
      amount_with_taxes: Type.Optional(
        Type.Boolean({
          description:
            'Used when there is a difference of 1 cent when starting from the amount with taxes',
        }),
      ),
      detail: Type.Optional(Type.String({ description: 'Description of the product or service' })),
      discount: Type.Optional(
        Type.Object({
          amount: Type.Optional(
            Type.Integer({ description: 'Use discount value for fix discount' }),
          ),
          percent: Type.Optional(
            Type.Integer({ description: 'Use discount percent for variable discount' }),
          ),
        }),
      ),
      document: Type.Optional(Type.Union([Type.Ref('InvoiceSchema'), Type.Ref('QuoteSchema')])),
      id: Type.Optional(Type.Integer()),
      metadata: Type.Optional(Type.Union([Type.Array(Type.Any()), Type.Null()])),
      product: Type.Optional(ProductSchema),
      quantity: Type.Optional(Type.Number({ description: 'Quantity of product or service' })),
      stock: Type.Optional(Type.Ref('ProductStockSchema')),
      style: Type.Optional(
        Type.Object({
          position: Type.Optional(Type.Integer()),
          section_id: Type.Optional(
            Type.Integer({ description: 'Section is an Order with a position like SectionId' }),
          ),
          type: Type.Optional(
            Type.Union([
              Type.Literal('section'),
              Type.Literal('description'),
              Type.Literal('product'),
            ]),
          ),
        }),
      ),
      total_quantity: Type.Optional(
        Type.String({ description: 'Information about total quantity to sell, only for display' }),
      ),
      totals: Type.Optional(
        Type.Object({
          due: Type.Optional(Type.Integer()),
          subtotal: Type.Optional(Type.Integer()),
          taxes: Type.Optional(Type.Integer()),
        }),
      ),
      unity: Type.Optional(Type.String({ description: 'Unity, hours, days, meters, liters..' })),
      vat_percent: Type.Optional(Type.Integer({ description: 'VAT rate in cents' })),
    }),
    SalesDocumentContractSchema: Type.Object({
      attachments: Type.Optional(Type.Array(Type.String({ format: 'uri' }))),
      author: Type.Optional(UserSchema),
      balance: Type.Optional(BalanceSchema),
      bank_detail: Type.Optional(BankDetailsSchema),
      columns: Type.Optional(
        Type.Object(
          {
            amount: Type.Optional(Type.String()),
            designation: Type.Optional(Type.String()),
            discount: Type.Optional(Type.String()),
            due: Type.Optional(Type.String()),
            info_total_quantity: Type.Optional(Type.String()),
            quantity: Type.Optional(Type.String()),
            quantity_name: Type.Optional(Type.String()),
            subtotal: Type.Optional(Type.String()),
            vat_percent: Type.Optional(Type.String()),
          },
          { description: 'Columns titles. Remove or NULL a property to hide a column' },
        ),
      ),
      contact_infos: Type.Optional(
        Type.Object({
          address: Type.Optional(
            Type.String({
              description:
                'Customer addresss (street number and address) obtained from customer object or set manually',
            }),
          ),
          address2: Type.Optional(
            Type.String({
              description: 'Customer address subline obtained from customer object or set manually',
            }),
          ),
          details: Type.Optional(Type.String()),
          id: Type.Optional(Type.Integer()),
          location: Type.Optional(
            Type.String({
              description:
                'Customer address location (city, postal code and country) obtained from customer object or set manually',
            }),
          ),
          name: Type.Optional(
            Type.String({
              description: 'Customer name obtained from customer object or set manually',
            }),
          ),
          type: Type.Optional(Type.Union([Type.Literal('organization'), Type.Literal('person')])),
        }),
      ),
      content: Type.Optional(Type.Array(Type.Ref('SalesLineSchema'))),
      currency: Type.Optional(Type.String()),
      customer: Type.Optional(Type.Union([ContactPersonSchema, ContactOrganizationSchema])),
      discount: Type.Optional(
        Type.Object({
          amount: Type.Optional(Type.Integer()),
          name: Type.Optional(Type.String()),
          percent: Type.Optional(Type.Integer()),
          value: Type.Optional(
            Type.Integer({ description: 'Value calculated by amount and percent' }),
          ),
        }),
      ),
      downpayment_request: Type.Optional(
        Type.Object(
          { amount: Type.Optional(Type.Integer()), percent: Type.Optional(Type.Integer()) },
          {
            description:
              'Amount of deposit required on the quote. On an invoice, this deposit represents a cash advance to be deducted from the payment but not from the amount of the invoice',
          },
        ),
      ),
      email_sent_at: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
      id: Type.Optional(Type.Integer()),
      imported_at: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
      legal_notice: Type.Optional(Type.String({ description: 'Legal mentions' })),
      metadata: Type.Optional(Type.Union([Type.Array(Type.Any()), Type.Null()])),
      note: Type.Optional(Type.Union([Type.String({ description: 'Private note' }), Type.Null()])),
      number: Type.Optional(Type.String({ readOnly: true })),
      reference: Type.Optional(
        Type.String({ description: 'Free variable not display in document' }),
      ),
      tags: Type.Optional(Type.Array(Type.Any())),
      third_account: Type.Optional(
        Type.Object({
          address: Type.Optional(
            Type.String({
              description:
                'Third account addresss (street number and address) obtained from customer object or set manually',
            }),
          ),
          id: Type.Optional(Type.Integer()),
          location: Type.Optional(
            Type.String({
              description:
                'Third account address location (city, postal code and country) obtained from customer object or set manually',
            }),
          ),
          name: Type.Optional(
            Type.String({
              description: 'Third account name obtained from customer object or set manually',
            }),
          ),
          type: Type.Optional(Type.Union([Type.Literal('organization'), Type.Literal('person')])),
        }),
      ),
      title: Type.Optional(Type.String()),
      totals: Type.Optional(
        Type.Object({
          due: Type.Optional(Type.Integer()),
          subtotal: Type.Optional(
            Type.Object({
              by_account: Type.Optional(Type.Array(Type.Object({}))),
              by_vat: Type.Optional(Type.Array(Type.Object({}))),
              total: Type.Optional(Type.Integer()),
            }),
          ),
          taxes: Type.Optional(
            Type.Object({
              total: Type.Optional(Type.Integer()),
              vat: Type.Optional(
                Type.Object({
                  by_account: Type.Optional(Type.Array(Type.Object({}))),
                  by_vat: Type.Optional(Type.Array(Type.Object({}))),
                  total: Type.Optional(Type.Integer()),
                }),
              ),
            }),
          ),
        }),
      ),
      validated_at: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
      vat_exemption: Type.Optional(
        Type.Object({
          article: Type.Optional(Type.String()),
          exempted: Type.Optional(Type.Boolean()),
          reason: Type.Optional(Type.String()),
        }),
      ),
      written_at: Type.Optional(Type.String({ format: 'date-time' })),
    }),
    QuoteSchema: Type.Intersect([
      Type.Ref('SalesDocumentContractSchema'),
      Type.Object({
        commercialvalidity_deadline: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        ),
        status: Type.Optional(
          Type.Union([
            Type.Literal('draft'),
            Type.Literal('waiting'),
            Type.Literal('goodforagreement'),
            Type.Literal('refused'),
            Type.Literal('transformed'),
            Type.Literal('deleted'),
          ]),
        ),
      }),
    ]),
    InvoiceSchema: Type.Intersect([
      Type.Ref('SalesDocumentContractSchema'),
      Type.Object({
        avoid_of: Type.Optional(Type.Ref('InvoiceSchema')),
        delivered_at: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        ),
        downpayments: Type.Optional(Type.Array(Type.Ref('InvoiceSchema'))),
        invoice_of: Type.Optional(Type.Ref('QuoteSchema')),
        paid_at: Type.Optional(Type.String({ format: 'date-time' })),
        payment_methods: Type.Optional(
          Type.String({
            description: 'Accepted methods of payment for this invoice. Methods comma separated',
          }),
        ),
        payment_period: Type.Optional(
          Type.Integer({ description: 'Days count before considere this invoice as late' }),
        ),
        related_recurring_invoice: Type.Optional(Type.Ref('RecurringInvoiceSchema')),
        sepa_direct_debit_exported_at: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        ),
        status: Type.Optional(
          Type.Union([Type.Literal('draft'), Type.Literal('final'), Type.Literal('paid')]),
        ),
      }),
    ]),
    RecurringInvoiceSchema: Type.Intersect([
      Type.Ref('SalesDocumentContractSchema'),
      Type.Object({
        content: Type.Optional(Type.Array(Type.Ref('SalesLineSchema'))),
        discount: Type.Optional(Type.Integer()),
        discount_end_at: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        ),
        discount_mode: Type.Optional(Type.String()),
        discount_start_at: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        ),
        end_at: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
        frequency_count: Type.Optional(Type.Integer()),
        frequency_duration: Type.Optional(Type.String()),
        id: Type.Optional(Type.Integer()),
        next_invoice_at: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        ),
        orders_plan: Type.Optional(
          Type.Array(
            Type.Object({
              end_at: Type.Optional(
                Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
              ),
              model: Type.Optional(Type.Integer()),
            }),
          ),
        ),
        saving_status: Type.Optional(Type.String()),
      }),
    ]),
  },
  'RecurringInvoiceSchema',
  { ref: 'RecurringInvoice' },
)

export type RecurringInvoice = Static<typeof RecurringInvoiceSchema>

export const JsonWebTokenSchema = Type.Object(
  {
    access_token: Type.Optional(Type.String()),
    expires_in: Type.Optional(Type.Integer()),
    token_type: Type.Optional(Type.String()),
  },
  { ref: 'JsonWebToken' },
)

export type JsonWebToken = Static<typeof JsonWebTokenSchema>

export const TransactionSchema = Type.Object(
  {
    amount: Type.Optional(Type.Integer()),
    author: Type.Optional(UserSchema),
    cashflow_source: Type.Optional(CashflowSourceSchema),
    contact: Type.Optional(Type.Union([ContactPersonSchema, ContactOrganizationSchema])),
    created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    deleted_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    details: Type.Optional(Type.Integer()),
    id: Type.Optional(Type.Integer()),
    label: Type.Optional(Type.Integer()),
    lettered_at: Type.Optional(Type.String({ format: 'date-time' })),
    metadata: Type.Optional(Type.Union([Type.Array(Type.Any()), Type.Null()])),
    method: Type.Optional(Type.Integer()),
    received_at: Type.Optional(Type.String({ format: 'date-time' })),
    updated_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
  },
  { ref: 'Transaction' },
)

export type Transaction = Static<typeof TransactionSchema>

export const PaymentSchema = Type.Object(
  {
    amount: Type.Optional(Type.Integer()),
    date: Type.Optional(Type.String({ format: 'date-time' })),
    document: Type.Optional(Type.Union([InvoiceSchema, PurchaseSchema])),
    document_type: Type.Optional(Type.Union([Type.Literal('sales'), Type.Literal('purchase')])),
    id: Type.Optional(Type.Integer()),
    source: Type.Optional(
      Type.Union([Type.Literal('bank'), Type.Literal('cashdesk'), Type.Literal('creditnote')]),
    ),
    transaction: Type.Optional(TransactionSchema),
  },
  { ref: 'Payment' },
)

export type Payment = Static<typeof PaymentSchema>

export const PurchaseLineSchema = Type.Object(
  {
    account: Type.Optional(AccountSchema),
    amount: Type.Optional(Type.Integer()),
    created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    id: Type.Optional(Type.Integer()),
    product: Type.Optional(ProductSchema),
    title: Type.Optional(Type.String()),
    updated_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
  },
  { ref: 'PurchaseLine' },
)

export type PurchaseLine = Static<typeof PurchaseLineSchema>

export const ReconciliationSchema = Type.Object({
  id: Type.Optional(Type.Integer({ description: 'transaction id' })),
  movements: Type.Optional(
    Type.Array(
      Type.Object({
        amount: Type.Optional(Type.Integer({ description: 'amount of the transaction' })),
        id: Type.Optional(Type.Integer({ description: 'account id' })),
        type: Type.Optional(Type.Literal('account')),
      }),
    ),
  ),
  replace_all: Type.Optional(Type.Boolean()),
  type: Type.Optional(Type.Literal('transaction')),
})

export type Reconciliation = Static<typeof ReconciliationSchema>

export const RelationshipSchema = Type.Object(
  {
    accounting_infos: Type.Optional(
      Type.Object({
        balance_initial_amount: Type.Optional(Type.Integer()),
        customer_id: Type.Optional(Type.String({ readOnly: true })),
        reference: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        supplier_id: Type.Optional(Type.String({ readOnly: true })),
      }),
    ),
    id: Type.Optional(Type.Integer()),
    importance_level: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    is_customer: Type.Optional(Type.Boolean()),
    is_notifying: Type.Optional(Type.Boolean()),
    is_prospect: Type.Optional(Type.Boolean()),
    is_supplier: Type.Optional(Type.Boolean()),
    metadata: Type.Optional(Type.Union([Type.Array(Type.Any()), Type.Null()])),
    note: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    rating: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  { ref: 'Relationship' },
)

export type Relationship = Static<typeof RelationshipSchema>

export const RuleSchema = Type.Object(
  {
    conditions: Type.Optional(
      Type.Array(Type.Array(Type.String(), { description: '[property, comparator, value]' }), {
        description: '[ [property, comparator, value], ... ]',
      }),
    ),
    id: Type.Optional(Type.Integer()),
    on_event: Type.Optional(Type.String()),
    parameter: Type.Optional(Type.String()),
    priority: Type.Optional(Type.Integer()),
    value: Type.Optional(Type.String()),
  },
  { ref: 'Rule' },
)

export type Rule = Static<typeof RuleSchema>

export const SEPAMandateSchema = Type.Object(
  {
    author: Type.Optional(UserSchema),
    bic: Type.Optional(Type.String()),
    created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    customer: Type.Optional(Type.Union([ContactPersonSchema, ContactOrganizationSchema])),
    customer_name: Type.Optional(Type.String()),
    electronic_signature: Type.Optional(Type.String()),
    iban: Type.Optional(Type.String()),
    id: Type.Optional(Type.Integer()),
    is_first: Type.Optional(Type.Integer()),
    last_debit_amount: Type.Optional(Type.Integer()),
    last_debit_at: Type.Optional(Type.String({ format: 'date-time' })),
    last_debit_id: Type.Optional(Type.Integer()),
    logs_sepa_direct_debits: Type.Optional(Type.String()),
    mandate_id: Type.Optional(Type.Integer()),
    old_mandate_id: Type.Optional(Type.Integer()),
    signed_at: Type.Optional(Type.String({ format: 'date-time' })),
    updated_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
  },
  { ref: 'SEPAMandate' },
)

export type SEPAMandate = Static<typeof SEPAMandateSchema>

export const SalesDocumentModelSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    json: Type.Optional(Type.Array(SalesLineSchema)),
    name: Type.Optional(Type.String()),
    title: Type.Optional(Type.String()),
  },
  { ref: 'SalesDocumentModel' },
)

export type SalesDocumentModel = Static<typeof SalesDocumentModelSchema>

export const URSSAFMandateSchema = Type.Object(
  {
    bic: Type.Optional(Type.String()),
    created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    iban: Type.Optional(Type.String()),
    id: Type.Optional(Type.Integer()),
    updated_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
  },
  { ref: 'URSSAFMandate' },
)

export type URSSAFMandate = Static<typeof URSSAFMandateSchema>

export const AppIdParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const EstablishmentsParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Array(
      Type.Object({
        email: Type.Optional(Type.String({ description: 'Add one email' })),
        emails: Type.Optional(Type.Array(Type.String(), { description: 'Replace all emails' })),
        name: Type.Optional(Type.String()),
        nic: Type.Optional(
          Type.String({
            pattern: '/^[0-9]{5}$/i',
            description: 'Establishment number (french NIC)',
          }),
        ),
        phone: Type.Optional(Type.String({ description: 'Add one phone' })),
        phones: Type.Optional(Type.Array(Type.String(), { description: 'Replace all phones' })),
        place: Type.Optional(
          Type.Object({
            administrative_area_level1: Type.Optional(Type.String()),
            administrative_area_level2: Type.Optional(Type.String()),
            administrative_area_level3: Type.Optional(Type.String()),
            country: Type.Optional(Type.String()),
            countryiso2: Type.Optional(Type.String()),
            formatted_address: Type.Optional(
              Type.String({
                description: 'Address formatted for intelligent analysis by google maps',
              }),
            ),
            latitude: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            locality: Type.Optional(Type.String()),
            longitude: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            postal_code: Type.Optional(Type.String()),
            route: Type.Optional(Type.String()),
            route2: Type.Optional(Type.String()),
            street_number: Type.Optional(Type.String()),
            sublocality: Type.Optional(Type.String()),
          }),
        ),
      }),
    ),
  ),
)
export const FiltersParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Array(
      Type.Object({
        comparator: Type.Optional(
          Type.Union([
            Type.Literal('='),
            Type.Literal('<'),
            Type.Literal('>'),
            Type.Literal('<='),
            Type.Literal('>='),
            Type.Literal('!='),
            Type.Literal('LIKE'),
            Type.Literal('IN'),
            Type.Literal('REGEX'),
          ]),
        ),
        name: Type.Optional(Type.String()),
        value: Type.Optional(Type.String()),
      }),
    ),
  ),
)
export const HeadquartersParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Object({
      email: Type.Optional(Type.String({ description: 'Add one email' })),
      emails: Type.Optional(Type.Array(Type.String(), { description: 'Replace all emails' })),
      name: Type.Optional(Type.String()),
      nic: Type.Optional(
        Type.String({ pattern: '/^[0-9]{5}$/i', description: 'Establishment number (french NIC)' }),
      ),
      phone: Type.Optional(Type.String({ description: 'Add one phone' })),
      phones: Type.Optional(Type.Array(Type.String(), { description: 'Replace all phones' })),
      place: Type.Optional(
        Type.Object({
          administrative_area_level1: Type.Optional(Type.String()),
          administrative_area_level2: Type.Optional(Type.String()),
          administrative_area_level3: Type.Optional(Type.String()),
          country: Type.Optional(Type.String()),
          countryiso2: Type.Optional(Type.String()),
          formatted_address: Type.Optional(
            Type.String({
              description: 'Address formatted for intelligent analysis by google maps',
            }),
          ),
          latitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          locality: Type.Optional(Type.String()),
          longitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          postal_code: Type.Optional(Type.String()),
          route: Type.Optional(Type.String()),
          route2: Type.Optional(Type.String()),
          street_number: Type.Optional(Type.String()),
          sublocality: Type.Optional(Type.String()),
        }),
      ),
    }),
  ),
)
export const LimitParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) >= 1,
            () => 'must be >= 1',
          ),
          (value) => Number(value) <= 10000,
          () => 'must be <= 10000',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const OffsetParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.Refine(
          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
          (value) => Number.isSafeInteger(Number(value)),
          () => 'must be a safe integer',
        ),
        (value) => Number(value) >= 0,
        () => 'must be >= 0',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const OrderParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Array(
      Type.Object({
        direction: Type.Optional(Type.Union([Type.Literal('asc'), Type.Literal('desc')])),
        name: Type.Optional(Type.String()),
      }),
    ),
  ),
)
export const RelationshipParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Object({}), Type.Null()])),
)
export const SearchParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const AlwaysAllowedSecurityScheme = { scheme: 'basic', type: 'http' }
export const ApiKeySecurityScheme = { scheme: 'bearer', type: 'http' }
export const IsAdminSecurityScheme = { scheme: 'basic', type: 'http' }
