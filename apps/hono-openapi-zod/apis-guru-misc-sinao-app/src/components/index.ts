import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const EstablishmentIdentitySchema = z
  .object({
    emails: z.array(z.email()).exactOptional(),
    id: z
      .int()
      .nullable()
      .meta({
        description:
          'The identifier of the establishment can be absent if the data comes from the INSEE database. In this case, it is not editable',
      })
      .exactOptional(),
    name: z.string().meta({ description: 'Establishment name' }).exactOptional(),
    nic: z
      .string()
      .regex(/\/^[0-9]{5}$\/i/)
      .nullable()
      .meta({ description: 'Establishment number (french NIC)' })
      .exactOptional(),
    phones: z.array(z.string()).exactOptional(),
    place: z
      .object({
        administrative_area_level1: z.string().exactOptional(),
        administrative_area_level2: z.string().exactOptional(),
        administrative_area_level3: z.string().exactOptional(),
        country: z.string().exactOptional(),
        countryiso2: z.string().exactOptional(),
        formatted_address: z
          .string()
          .meta({
            description:
              'When obtaining data, the formatted address is automatically composed from the other properties of the object. When updating data, the formatted address can be used to automatically hydrate the other properties from Google Maps',
          })
          .exactOptional(),
        id: z.int().exactOptional(),
        latitude: z.int().exactOptional(),
        locality: z.string().exactOptional(),
        longitude: z.int().exactOptional(),
        postal_code: z.string().exactOptional(),
        route: z.string().exactOptional(),
        route2: z.string().exactOptional(),
        street_number: z.string().exactOptional(),
        sublocality: z.string().exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ description: 'A card for an establishment contact informations' })
  .meta({ ref: 'EstablishmentIdentity' })

export type EstablishmentIdentity = z.infer<typeof EstablishmentIdentitySchema>

export const PersonIdentitySchema = z
  .object({
    civility: z
      .string()
      .nullable()
      .meta({ description: 'Civility is the lastname prefix' })
      .exactOptional(),
    establishments: z.array(EstablishmentIdentitySchema).exactOptional(),
    firstname: z.string().exactOptional(),
    id: z.int().meta({ readOnly: true }).exactOptional(),
    image: z.url().exactOptional(),
    lastname: z.string().exactOptional(),
    metadata: z.array(z.any()).nullable().exactOptional(),
  })
  .meta({ ref: 'PersonIdentity' })

export type PersonIdentity = z.infer<typeof PersonIdentitySchema>

export const UserSchema = z
  .intersection(
    PersonIdentitySchema,
    z.object({
      created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
      email: z.email().meta({ description: 'Email used as login', readOnly: true }).exactOptional(),
      id: z.int().meta({ readOnly: true }).exactOptional(),
      last_access_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
      metadata: z.array(z.any()).nullable().exactOptional(),
      password: z.string().min(8).meta({ writeOnly: true }).exactOptional(),
      password_is_undefined: z.boolean().meta({ readOnly: true }).exactOptional(),
      updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    }),
  )
  .meta({ ref: 'User' })

export type User = z.infer<typeof UserSchema>

export const OrganizationIdentitySchema = z
  .object({
    billing_name: z.string().meta({ description: 'Company name for billing' }).exactOptional(),
    capital: z.int().meta({ description: 'Capital in cents' }).exactOptional(),
    closeaccounting_period: z.string().exactOptional(),
    code_naf: z
      .string()
      .regex(/\/^[0-9]{4}[a-z]$\/i/)
      .meta({ description: 'French NAF Code' })
      .exactOptional(),
    country_iso2: z.string().exactOptional(),
    dissolution_date: z.iso.date().exactOptional(),
    establishments: z
      .array(EstablishmentIdentitySchema)
      .meta({
        description:
          'List of contact establishments. Some establishments come from the public database (INSEE), they cannot be edited and have no ID',
      })
      .exactOptional(),
    founding_date: z.iso.date().exactOptional(),
    founding_location: z.string().exactOptional(),
    greffe: z.string().meta({ description: 'French. Tribunal de commerce' }).exactOptional(),
    id: z.int().exactOptional(),
    legal_form: z.string().exactOptional(),
    logo: z.url().exactOptional(),
    name: z.string().meta({ description: 'Company name visible on the app' }).exactOptional(),
    national_id: z
      .string()
      .meta({
        description:
          'Unique National Id, format by country. **In France : [0-9]{9} with last number as security key.**',
      })
      .exactOptional(),
    number_of_employees: z.string().exactOptional(),
    rcs: z
      .string()
      .meta({ description: 'French. Registre du Commerce et des Sociétés' })
      .exactOptional(),
    slogan: z.string().meta({ description: 'Free variable' }).exactOptional(),
    tax_id: z.string().meta({ description: 'International Tax Id' }).exactOptional(),
    vat_id: z
      .string()
      .meta({ description: 'European VAT Id. **In France : FR [0-9]{2} [0-9]{9}**' })
      .exactOptional(),
    vat_system: z.string().exactOptional(),
  })
  .meta({ ref: 'OrganizationIdentity' })

export type OrganizationIdentity = z.infer<typeof OrganizationIdentitySchema>

export const PolicyProfileSchema = z
  .object({
    description: z.string().exactOptional(),
    homepage: z.url().exactOptional(),
    name: z.string().exactOptional(),
    restricted: z.boolean().exactOptional(),
    rights: z.array(z.string()).meta({ description: 'Routes list' }).exactOptional(),
    visible: z.int().exactOptional(),
  })
  .meta({ ref: 'PolicyProfile' })

export type PolicyProfile = z.infer<typeof PolicyProfileSchema>

export const SubscriptionSchema = z
  .object({
    access_level: z
      .enum(['full', 'start', 'pro', 'restricted'])
      .meta({ readOnly: true })
      .exactOptional(),
    id: z.int().meta({ readOnly: true }).exactOptional(),
    payment_card: z.string().meta({ readOnly: true }).exactOptional(),
    payment_failed_count: z.int().meta({ readOnly: true }).exactOptional(),
    period_ending_date: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    period_remaining_days: z.int().meta({ readOnly: true }).exactOptional(),
    period_starting_date: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    plan_color: z.string().meta({ readOnly: true }).exactOptional(),
    plan_name: z.string().meta({ readOnly: true }).exactOptional(),
    status: z.string().meta({ readOnly: true }).exactOptional(),
    stripe_customer_id: z.string().meta({ readOnly: true }).exactOptional(),
    stripe_plan_id: z.string().meta({ readOnly: true }).exactOptional(),
    stripe_subscription_id: z.string().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'Subscription' })

export type Subscription = z.infer<typeof SubscriptionSchema>

type AppType = {
  admin?: z.infer<typeof UserSchema>
  config?: { [key: string]: unknown }[]
  hostname_alias?: string | null
  id?: number
  last_access_at?: string
  last_user?: z.infer<typeof UserSchema>
  organization?: z.infer<typeof SinaoOrganizationSchema>
  policies?: z.infer<typeof UserPolicySchema>[]
  subscription?: z.infer<typeof SubscriptionSchema>
  url?: string
}

export const AppSchema: z.ZodType<AppType> = z
  .object({
    admin: UserSchema.exactOptional(),
    config: z.array(z.any()).exactOptional(),
    hostname_alias: z
      .hostname()
      .nullable()
      .meta({ description: 'Specific hostname for this app. To use default URI, null this param' })
      .exactOptional(),
    id: z.int().meta({ readOnly: true }).exactOptional(),
    last_access_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    last_user: UserSchema.exactOptional(),
    organization: z.lazy(() => SinaoOrganizationSchema).exactOptional(),
    policies: z.array(z.lazy(() => UserPolicySchema)).exactOptional(),
    subscription: SubscriptionSchema.exactOptional(),
    url: z
      .url()
      .meta({
        description: 'URI to this app. Can be overwrited by hostname_alias param',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'App' })

export type App = z.infer<typeof AppSchema>

type SinaoOrganizationType = z.infer<typeof OrganizationIdentitySchema> & {
  app?: z.infer<typeof AppSchema>
}

export const SinaoOrganizationSchema: z.ZodType<SinaoOrganizationType> = z
  .intersection(
    OrganizationIdentitySchema,
    z.object({ app: z.lazy(() => AppSchema).exactOptional() }),
  )
  .meta({ ref: 'SinaoOrganization' })

export type SinaoOrganization = z.infer<typeof SinaoOrganizationSchema>

type UserPolicyType = {
  app?: z.infer<typeof AppSchema>
  policy_profile?: z.infer<typeof PolicyProfileSchema>
  user?: z.infer<typeof UserSchema>
}

export const UserPolicySchema: z.ZodType<UserPolicyType> = z
  .object({
    app: z.lazy(() => AppSchema).exactOptional(),
    policy_profile: PolicyProfileSchema.exactOptional(),
    user: UserSchema.exactOptional(),
  })
  .meta({ ref: 'UserPolicy' })

export type UserPolicy = z.infer<typeof UserPolicySchema>

export const AccessInvitationSchema = z
  .object({
    app: AppSchema.exactOptional(),
    id: z.int().exactOptional(),
    profile: PolicyProfileSchema.exactOptional(),
    recipient_user: UserSchema.exactOptional(),
    sender_user: UserSchema.exactOptional(),
    used_at: z.iso.datetime({ offset: true }).exactOptional(),
    validity: z.iso.datetime({ offset: true }).exactOptional(),
  })
  .meta({ ref: 'AccessInvitation' })

export type AccessInvitation = z.infer<typeof AccessInvitationSchema>

export const AccountSchema = z
  .object({
    accounting_number: z.string().exactOptional(),
    description: z.string().exactOptional(),
    editable: z.boolean().exactOptional(),
    id: z.int().exactOptional(),
    is_associate: z.boolean().exactOptional(),
    is_cashflow: z.boolean().exactOptional(),
    is_purchase: z.boolean().exactOptional(),
    is_sales: z.boolean().exactOptional(),
    is_various: z.boolean().exactOptional(),
    journalcode: z.string().exactOptional(),
    keywords: z.string().meta({ description: 'keywords comma separated' }).exactOptional(),
    name: z.string().exactOptional(),
    need_charge: z.boolean().exactOptional(),
    need_employee: z.boolean().exactOptional(),
    need_invoice: z.boolean().exactOptional(),
    technical_name: z.string().exactOptional(),
  })
  .meta({ ref: 'Account' })

export type Account = z.infer<typeof AccountSchema>

export const AccountCategorySchema = z
  .object({
    description: z.string().exactOptional(),
    id: z.int().exactOptional(),
    name: z.string().exactOptional(),
    type: z.string().exactOptional(),
  })
  .meta({ ref: 'AccountCategory' })

export type AccountCategory = z.infer<typeof AccountCategorySchema>

export const ApiResponseSchema = z
  .object({
    code: z.int().exactOptional(),
    message: z.string().exactOptional(),
    type: z.string().exactOptional(),
  })
  .meta({ ref: 'ApiResponse' })

export type ApiResponse = z.infer<typeof ApiResponseSchema>

export const AttachmentSchema = z
  .object({
    attachable_id: z.string().exactOptional(),
    attachable_type: z.string().exactOptional(),
    file_url: z.string().exactOptional(),
    id: z.int().exactOptional(),
    name: z.string().exactOptional(),
  })
  .meta({ ref: 'Attachment' })

export type Attachment = z.infer<typeof AttachmentSchema>

export const BalanceSchema = z
  .object({
    completed: z.boolean().exactOptional(),
    due: z.int().meta({ description: 'Initial balance total due' }).exactOptional(),
    meaning: z.enum(['completed', 'remaining', 'overpaid']).exactOptional(),
    paid: z.int().exactOptional(),
    remaining: z.int().exactOptional(),
  })
  .meta({ ref: 'Balance' })

export type Balance = z.infer<typeof BalanceSchema>

export const BankDetailsSchema = z
  .object({
    bic: z.string().exactOptional(),
    iban: z.string().exactOptional(),
    id: z.int().exactOptional(),
    name: z.string().exactOptional(),
  })
  .meta({ ref: 'BankDetails' })

export type BankDetails = z.infer<typeof BankDetailsSchema>

type CashflowSourceType = {
  account_type?: string
  balance_amount?: number
  created_at?: string
  disabled?: number
  id?: number
  identifiant?: string
  name?: string
  parent_cashflow_source?: CashflowSourceType
  status?: string
  type?: string
  updated_at?: string
}

export const CashflowSourceSchema: z.ZodType<CashflowSourceType> = z
  .object({
    account_type: z.string().exactOptional(),
    balance_amount: z.int().exactOptional(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    disabled: z.int().exactOptional(),
    id: z.int().exactOptional(),
    identifiant: z.string().exactOptional(),
    name: z.string().exactOptional(),
    parent_cashflow_source: z.lazy(() => CashflowSourceSchema).exactOptional(),
    status: z.string().exactOptional(),
    type: z.string().exactOptional(),
    updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'CashflowSource' })

export type CashflowSource = z.infer<typeof CashflowSourceSchema>

export const ContactOrganizationSchema = OrganizationIdentitySchema

export type ContactOrganization = z.infer<typeof ContactOrganizationSchema>

export const ContactPersonSchema = PersonIdentitySchema

export type ContactPerson = z.infer<typeof ContactPersonSchema>

export const ExportEntitySchema = z
  .object({
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    entries_count: z.int().exactOptional(),
    id: z.int().exactOptional(),
    period_end: z.iso.datetime({ offset: true }).exactOptional(),
    period_start: z.iso.datetime({ offset: true }).exactOptional(),
    status: z.string().exactOptional(),
    total_credit: z.int().exactOptional(),
    total_debit: z.int().exactOptional(),
    updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'ExportEntity' })

export type ExportEntity = z.infer<typeof ExportEntitySchema>

export const ExportFileSchema = z
  .object({
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    downloaded_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    entries_count: z.int().exactOptional(),
    file_size: z.int().exactOptional(),
    file_url: z.string().exactOptional(),
    format: z.string().exactOptional(),
    id: z.int().exactOptional(),
    period_end: z.iso.datetime({ offset: true }).exactOptional(),
    period_start: z.iso.datetime({ offset: true }).exactOptional(),
    status: z.string().exactOptional(),
    updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'ExportFile' })

export type ExportFile = z.infer<typeof ExportFileSchema>

type ProductType = {
  accounting_number?: string
  amount_accurately?: number
  category?: z.infer<typeof ProductCategorySchema>
  currency?: string
  description?: string
  id?: number
  image?: string | string
  intangible?: boolean
  lifetime?: number
  metadata?: { [key: string]: unknown }[] | null
  name?: string
  quantity_name?: string
  reference?: string
  tags?: string[]
  unity?: string
  vat_percent?: number
}

export const ProductSchema: z.ZodType<ProductType> = z
  .object({
    accounting_number: z.string().exactOptional(),
    amount_accurately: z
      .int()
      .meta({ description: 'Price without taxes in milli-cents' })
      .exactOptional(),
    category: z.lazy(() => ProductCategorySchema).exactOptional(),
    currency: z.string().exactOptional(),
    description: z.string().exactOptional(),
    id: z.int().meta({ readOnly: true }).exactOptional(),
    image: z.xor([z.file(), z.url()]).exactOptional(),
    intangible: z.boolean().meta({ description: 'Is a service or a product ?' }).exactOptional(),
    lifetime: z.int().meta({ description: 'Product life time in seconds' }).exactOptional(),
    metadata: z.array(z.any()).nullable().exactOptional(),
    name: z.string().exactOptional(),
    quantity_name: z
      .string()
      .meta({ description: 'Name of the quantity: days, liters, m2, m3...' })
      .exactOptional(),
    reference: z.string().exactOptional(),
    tags: z.array(z.string()).exactOptional(),
    unity: z.string().meta({ description: 'Unity, hours, days, meters, liters..' }).exactOptional(),
    vat_percent: z.int().meta({ description: 'VAT rate in cents' }).exactOptional(),
  })
  .meta({ ref: 'Product' })

export type Product = z.infer<typeof ProductSchema>

type ProductCategoryType = {
  id?: number
  image?: string | string
  name?: string
  parent?: ProductCategoryType
  products?: z.infer<typeof ProductSchema>
}

export const ProductCategorySchema: z.ZodType<ProductCategoryType> = z
  .object({
    id: z.int().meta({ readOnly: true }).exactOptional(),
    image: z.xor([z.file(), z.url()]).exactOptional(),
    name: z.string().exactOptional(),
    parent: z.lazy(() => ProductCategorySchema).exactOptional(),
    products: z.lazy(() => ProductSchema).exactOptional(),
  })
  .meta({ ref: 'ProductCategory' })

export type ProductCategory = z.infer<typeof ProductCategorySchema>

export const PurchaseSchema = z
  .object({
    account: AccountSchema.exactOptional(),
    accounted_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date on which the accounting entries were generated' })
      .exactOptional(),
    amount: z.int().meta({ description: 'Amount without taxes in cents' }).exactOptional(),
    amount_net_foreign_currency: z
      .int()
      .meta({ description: 'Amount without taxes in cents', readOnly: true })
      .exactOptional(),
    amount_tax: z.int().meta({ description: 'Amount of taxes in cents' }).exactOptional(),
    balance: BalanceSchema.exactOptional(),
    billed_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date of invoice' })
      .exactOptional(),
    comment: z.string().meta({ description: 'free field' }).exactOptional(),
    completed_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Date on which the account, supplier, amount and billed_at fields were completed',
      })
      .exactOptional(),
    foreign_currency: z
      .string()
      .meta({ description: 'Amount of taxes in cents', readOnly: true })
      .exactOptional(),
    id: z.int().exactOptional(),
    is_late: z
      .boolean()
      .meta({
        description: 'The payment deadline has passed and full payment has not been received',
      })
      .exactOptional(),
    md5: z.string().meta({ description: 'Md5 hash of the initial file sent' }).exactOptional(),
    paid_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date on which the invoice was fully paid' })
      .exactOptional(),
    payment_account_number: z
      .string()
      .meta({ description: 'Payment Account number' })
      .exactOptional(),
    payment_deadline_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Payment deadline' })
      .exactOptional(),
    payment_iban: z.string().meta({ description: 'Payment IBAN' }).exactOptional(),
    payment_routing_number: z
      .string()
      .meta({ description: 'Payment Routing number' })
      .exactOptional(),
    payment_swift: z.string().meta({ description: 'Payment SWIFT' }).exactOptional(),
    picture: z.string().meta({ description: 'Purchase picture' }).exactOptional(),
    status: z.enum(['new', 'completed', 'paid']).exactOptional(),
    supplier: ContactOrganizationSchema.exactOptional(),
    supplier_name: z.string().exactOptional(),
    tags: z.array(z.string()).exactOptional(),
    title: z
      .string()
      .meta({ description: 'Name visible on the accounting entries of the purchase' })
      .exactOptional(),
    vat_detail: z.object({}).meta({ description: 'VAT breakdown' }).exactOptional(),
    vat_repayment: z
      .enum(['payment', 'billing'])
      .meta({
        description:
          'In France, depending on the type of purchase (product or service), VAT is not payable at the same time. VAT on products is due on the date of the invoice, while VAT on services is due on the date of payment thereof',
      })
      .exactOptional(),
    will_be_late_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date the payment will be late. Is `false` if payment has been made' })
      .exactOptional(),
  })
  .meta({ ref: 'Purchase' })

export type Purchase = z.infer<typeof PurchaseSchema>

type InvoiceType = z.infer<typeof SalesDocumentContractSchema> & {
  avoid_of?: InvoiceType
  delivered_at?: string | null
  downpayments?: InvoiceType[]
  invoice_of?: z.infer<typeof QuoteSchema>
  paid_at?: string
  payment_methods?: string
  payment_period?: number
  related_recurring_invoice?: z.infer<typeof RecurringInvoiceSchema>
  sepa_direct_debit_exported_at?: string | null
  status?: 'draft' | 'final' | 'paid'
}

export const InvoiceSchema: z.ZodType<InvoiceType> = z
  .intersection(
    z.lazy(() => SalesDocumentContractSchema),
    z.object({
      avoid_of: z.lazy(() => InvoiceSchema).exactOptional(),
      delivered_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
      downpayments: z.array(z.lazy(() => InvoiceSchema)).exactOptional(),
      invoice_of: z.lazy(() => QuoteSchema).exactOptional(),
      paid_at: z.iso.datetime({ offset: true }).exactOptional(),
      payment_methods: z
        .string()
        .meta({
          description: 'Accepted methods of payment for this invoice. Methods comma separated',
        })
        .exactOptional(),
      payment_period: z
        .int()
        .meta({ description: 'Days count before considere this invoice as late' })
        .exactOptional(),
      related_recurring_invoice: z.lazy(() => RecurringInvoiceSchema).exactOptional(),
      sepa_direct_debit_exported_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
      status: z.enum(['draft', 'final', 'paid']).exactOptional(),
    }),
  )
  .meta({ ref: 'Invoice' })

export type Invoice = z.infer<typeof InvoiceSchema>

type SalesDocumentContractType = {
  attachments?: string[]
  author?: z.infer<typeof UserSchema>
  balance?: z.infer<typeof BalanceSchema>
  bank_detail?: z.infer<typeof BankDetailsSchema>
  columns?: {
    amount?: string
    designation?: string
    discount?: string
    due?: string
    info_total_quantity?: string
    quantity?: string
    quantity_name?: string
    subtotal?: string
    vat_percent?: string
  }
  contact_infos?: {
    address?: string
    address2?: string
    details?: string
    id?: number
    location?: string
    name?: string
    type?: 'organization' | 'person'
  }
  content?: z.infer<typeof SalesLineSchema>[]
  currency?: string
  customer?: z.infer<typeof ContactPersonSchema> | z.infer<typeof ContactOrganizationSchema>
  discount?: { amount?: number; name?: string; percent?: number; value?: number }
  downpayment_request?: { amount?: number; percent?: number }
  email_sent_at?: string | null
  id?: number
  imported_at?: string | null
  legal_notice?: string
  metadata?: { [key: string]: unknown }[] | null
  note?: string | null
  number?: string
  reference?: string
  tags?: { [key: string]: unknown }[]
  third_account?: {
    address?: string
    id?: number
    location?: string
    name?: string
    type?: 'organization' | 'person'
  }
  title?: string
  totals?: {
    due?: number
    subtotal?: {
      by_account?: { [key: string]: unknown }[]
      by_vat?: { [key: string]: unknown }[]
      total?: number
    }
    taxes?: {
      total?: number
      vat?: {
        by_account?: { [key: string]: unknown }[]
        by_vat?: { [key: string]: unknown }[]
        total?: number
      }
    }
  }
  validated_at?: string | null
  vat_exemption?: { article?: string; exempted?: boolean; reason?: string }
  written_at?: string
}

export const SalesDocumentContractSchema: z.ZodType<SalesDocumentContractType> = z
  .object({
    attachments: z.array(z.url()).exactOptional(),
    author: UserSchema.exactOptional(),
    balance: BalanceSchema.exactOptional(),
    bank_detail: BankDetailsSchema.exactOptional(),
    columns: z
      .object({
        amount: z.string().exactOptional(),
        designation: z.string().exactOptional(),
        discount: z.string().exactOptional(),
        due: z.string().exactOptional(),
        info_total_quantity: z.string().exactOptional(),
        quantity: z.string().exactOptional(),
        quantity_name: z.string().exactOptional(),
        subtotal: z.string().exactOptional(),
        vat_percent: z.string().exactOptional(),
      })
      .meta({ description: 'Columns titles. Remove or NULL a property to hide a column' })
      .exactOptional(),
    contact_infos: z
      .object({
        address: z
          .string()
          .meta({
            description:
              'Customer addresss (street number and address) obtained from customer object or set manually',
          })
          .exactOptional(),
        address2: z
          .string()
          .meta({
            description: 'Customer address subline obtained from customer object or set manually',
          })
          .exactOptional(),
        details: z.string().exactOptional(),
        id: z.int().exactOptional(),
        location: z
          .string()
          .meta({
            description:
              'Customer address location (city, postal code and country) obtained from customer object or set manually',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Customer name obtained from customer object or set manually' })
          .exactOptional(),
        type: z.enum(['organization', 'person']).exactOptional(),
      })
      .exactOptional(),
    content: z.array(z.lazy(() => SalesLineSchema)).exactOptional(),
    currency: z.string().exactOptional(),
    customer: z.xor([ContactPersonSchema, ContactOrganizationSchema]).exactOptional(),
    discount: z
      .object({
        amount: z.int().exactOptional(),
        name: z.string().exactOptional(),
        percent: z.int().exactOptional(),
        value: z
          .int()
          .meta({ description: 'Value calculated by amount and percent' })
          .exactOptional(),
      })
      .exactOptional(),
    downpayment_request: z
      .object({ amount: z.int().exactOptional(), percent: z.int().exactOptional() })
      .meta({
        description:
          'Amount of deposit required on the quote. On an invoice, this deposit represents a cash advance to be deducted from the payment but not from the amount of the invoice',
      })
      .exactOptional(),
    email_sent_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    id: z.int().exactOptional(),
    imported_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    legal_notice: z.string().meta({ description: 'Legal mentions' }).exactOptional(),
    metadata: z.array(z.any()).nullable().exactOptional(),
    note: z.string().nullable().meta({ description: 'Private note' }).exactOptional(),
    number: z.string().meta({ readOnly: true }).exactOptional(),
    reference: z
      .string()
      .meta({ description: 'Free variable not display in document' })
      .exactOptional(),
    tags: z.array(z.any()).exactOptional(),
    third_account: z
      .object({
        address: z
          .string()
          .meta({
            description:
              'Third account addresss (street number and address) obtained from customer object or set manually',
          })
          .exactOptional(),
        id: z.int().exactOptional(),
        location: z
          .string()
          .meta({
            description:
              'Third account address location (city, postal code and country) obtained from customer object or set manually',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Third account name obtained from customer object or set manually' })
          .exactOptional(),
        type: z.enum(['organization', 'person']).exactOptional(),
      })
      .exactOptional(),
    title: z.string().exactOptional(),
    totals: z
      .object({
        due: z.int().exactOptional(),
        subtotal: z
          .object({
            by_account: z.array(z.object({})).exactOptional(),
            by_vat: z.array(z.object({})).exactOptional(),
            total: z.int().exactOptional(),
          })
          .exactOptional(),
        taxes: z
          .object({
            total: z.int().exactOptional(),
            vat: z
              .object({
                by_account: z.array(z.object({})).exactOptional(),
                by_vat: z.array(z.object({})).exactOptional(),
                total: z.int().exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
      })
      .exactOptional(),
    validated_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    vat_exemption: z
      .object({
        article: z.string().exactOptional(),
        exempted: z.boolean().exactOptional(),
        reason: z.string().exactOptional(),
      })
      .exactOptional(),
    written_at: z.iso.datetime({ offset: true }).exactOptional(),
  })
  .meta({ ref: 'SalesDocumentContract' })

export type SalesDocumentContract = z.infer<typeof SalesDocumentContractSchema>

type SalesLineType = {
  account?: { [key: string]: unknown }
  action?: 'sell' | 'rent'
  amount?: number
  amount_accurately?: number
  amount_with_taxes?: boolean
  detail?: string
  discount?: { amount?: number; percent?: number }
  document?: z.infer<typeof InvoiceSchema> | z.infer<typeof QuoteSchema>
  id?: number
  metadata?: { [key: string]: unknown }[] | null
  product?: z.infer<typeof ProductSchema>
  quantity?: number
  stock?: z.infer<typeof ProductStockSchema>
  style?: { position?: number; section_id?: number; type?: 'section' | 'description' | 'product' }
  total_quantity?: string
  totals?: { due?: number; subtotal?: number; taxes?: number }
  unity?: string
  vat_percent?: number
}

export const SalesLineSchema: z.ZodType<SalesLineType> = z
  .object({
    account: z.object({}).exactOptional(),
    action: z.enum(['sell', 'rent']).exactOptional(),
    amount: z.int().meta({ description: 'Price without taxes in cents' }).exactOptional(),
    amount_accurately: z
      .int()
      .meta({
        description:
          'Price without taxes in cents + 3 decimales, example : 9899000 = 98,99€ || 1 = 0,00001€',
      })
      .exactOptional(),
    amount_with_taxes: z
      .boolean()
      .meta({
        description:
          'Used when there is a difference of 1 cent when starting from the amount with taxes',
      })
      .exactOptional(),
    detail: z
      .string()
      .meta({ description: 'Description of the product or service' })
      .exactOptional(),
    discount: z
      .object({
        amount: z
          .int()
          .meta({ description: 'Use discount value for fix discount' })
          .exactOptional(),
        percent: z
          .int()
          .meta({ description: 'Use discount percent for variable discount' })
          .exactOptional(),
      })
      .exactOptional(),
    document: z.xor([z.lazy(() => InvoiceSchema), z.lazy(() => QuoteSchema)]).exactOptional(),
    id: z.int().exactOptional(),
    metadata: z.array(z.any()).nullable().exactOptional(),
    product: ProductSchema.exactOptional(),
    quantity: z.number().meta({ description: 'Quantity of product or service' }).exactOptional(),
    stock: z.lazy(() => ProductStockSchema).exactOptional(),
    style: z
      .object({
        position: z.int().exactOptional(),
        section_id: z
          .int()
          .meta({ description: 'Section is an Order with a position like SectionId' })
          .exactOptional(),
        type: z.enum(['section', 'description', 'product']).exactOptional(),
      })
      .exactOptional(),
    total_quantity: z
      .string()
      .meta({ description: 'Information about total quantity to sell, only for display' })
      .exactOptional(),
    totals: z
      .object({
        due: z.int().exactOptional(),
        subtotal: z.int().exactOptional(),
        taxes: z.int().exactOptional(),
      })
      .exactOptional(),
    unity: z.string().meta({ description: 'Unity, hours, days, meters, liters..' }).exactOptional(),
    vat_percent: z.int().meta({ description: 'VAT rate in cents' }).exactOptional(),
  })
  .meta({ ref: 'SalesLine' })

export type SalesLine = z.infer<typeof SalesLineSchema>

type QuoteType = z.infer<typeof SalesDocumentContractSchema> & {
  commercialvalidity_deadline?: string | null
  status?: 'draft' | 'waiting' | 'goodforagreement' | 'refused' | 'transformed' | 'deleted'
}

export const QuoteSchema: z.ZodType<QuoteType> = z
  .intersection(
    z.lazy(() => SalesDocumentContractSchema),
    z.object({
      commercialvalidity_deadline: z.iso.datetime({ offset: true }).nullable().exactOptional(),
      status: z
        .enum(['draft', 'waiting', 'goodforagreement', 'refused', 'transformed', 'deleted'])
        .exactOptional(),
    }),
  )
  .meta({ ref: 'Quote' })

export type Quote = z.infer<typeof QuoteSchema>

type ProductStockType = {
  bar_code?: number
  cost_amount?: number
  entered_at?: number
  expired_at?: number
  id?: number
  initial_quantity?: number
  location?: number
  product?: z.infer<typeof ProductSchema>
  product_stocks_movements?: z.infer<typeof ProductStocksMovementSchema>[]
  purchase?: z.infer<typeof PurchaseSchema>
  quantity_in?: number
  quantity_out?: number
  sales_lines?: z.infer<typeof SalesLineSchema>[]
  use_duration?: number
}

export const ProductStockSchema: z.ZodType<ProductStockType> = z
  .object({
    bar_code: z.int().exactOptional(),
    cost_amount: z.int().exactOptional(),
    entered_at: z.int().exactOptional(),
    expired_at: z.int().exactOptional(),
    id: z.int().meta({ readOnly: true }).exactOptional(),
    initial_quantity: z.int().meta({ readOnly: true }).exactOptional(),
    location: z.int().exactOptional(),
    product: ProductSchema.exactOptional(),
    product_stocks_movements: z.array(z.lazy(() => ProductStocksMovementSchema)).exactOptional(),
    purchase: PurchaseSchema.exactOptional(),
    quantity_in: z.int().meta({ readOnly: true }).exactOptional(),
    quantity_out: z.int().meta({ readOnly: true }).exactOptional(),
    sales_lines: z.array(z.lazy(() => SalesLineSchema)).exactOptional(),
    use_duration: z.int().exactOptional(),
  })
  .meta({ ref: 'ProductStock' })

export type ProductStock = z.infer<typeof ProductStockSchema>

type ProductStocksMovementType = {
  description?: string
  future_return_date?: string
  id?: number
  invoice?: z.infer<typeof InvoiceSchema>
  moved_at?: string
  product_stock?: z.infer<typeof ProductStockSchema>
  quantity?: number
  type?: 'buy' | 'sell' | 'back' | 'temporaryexit' | 'destruct'
  use_duration?: number
}

export const ProductStocksMovementSchema: z.ZodType<ProductStocksMovementType> = z
  .object({
    description: z.string().exactOptional(),
    future_return_date: z.iso.datetime({ offset: true }).exactOptional(),
    id: z.int().meta({ readOnly: true }).exactOptional(),
    invoice: z.lazy(() => InvoiceSchema).exactOptional(),
    moved_at: z.iso.datetime({ offset: true }).exactOptional(),
    product_stock: z.lazy(() => ProductStockSchema).exactOptional(),
    quantity: z.int().meta({ readOnly: true }).exactOptional(),
    type: z
      .enum(['buy', 'sell', 'back', 'temporaryexit', 'destruct'])
      .meta({ readOnly: true })
      .exactOptional(),
    use_duration: z
      .int()
      .meta({ description: 'Usage duration in seconds', readOnly: true })
      .exactOptional(),
  })
  .meta({ ref: 'ProductStocksMovement' })

export type ProductStocksMovement = z.infer<typeof ProductStocksMovementSchema>

type RecurringInvoiceType = z.infer<typeof SalesDocumentContractSchema> & {
  content?: z.infer<typeof SalesLineSchema>[]
  discount?: number
  discount_end_at?: string | null
  discount_mode?: string
  discount_start_at?: string | null
  end_at?: string | null
  frequency_count?: number
  frequency_duration?: string
  id?: number
  next_invoice_at?: string | null
  orders_plan?: { end_at?: string | null; model?: number }[]
  saving_status?: string
}

export const RecurringInvoiceSchema: z.ZodType<RecurringInvoiceType> = z
  .intersection(
    z.lazy(() => SalesDocumentContractSchema),
    z.object({
      content: z.array(z.lazy(() => SalesLineSchema)).exactOptional(),
      discount: z.int().exactOptional(),
      discount_end_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
      discount_mode: z.string().exactOptional(),
      discount_start_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
      end_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
      frequency_count: z.int().exactOptional(),
      frequency_duration: z.string().exactOptional(),
      id: z.int().exactOptional(),
      next_invoice_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
      orders_plan: z
        .array(
          z.object({
            end_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
            model: z.int().exactOptional(),
          }),
        )
        .exactOptional(),
      saving_status: z.string().exactOptional(),
    }),
  )
  .meta({ ref: 'RecurringInvoice' })

export type RecurringInvoice = z.infer<typeof RecurringInvoiceSchema>

export const JsonWebTokenSchema = z
  .object({
    access_token: z.string().exactOptional(),
    expires_in: z.int().exactOptional(),
    token_type: z.string().exactOptional(),
  })
  .meta({ ref: 'JsonWebToken' })

export type JsonWebToken = z.infer<typeof JsonWebTokenSchema>

export const TransactionSchema = z
  .object({
    amount: z.int().exactOptional(),
    author: UserSchema.exactOptional(),
    cashflow_source: CashflowSourceSchema.exactOptional(),
    contact: z.xor([ContactPersonSchema, ContactOrganizationSchema]).exactOptional(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    deleted_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    details: z.int().exactOptional(),
    id: z.int().exactOptional(),
    label: z.int().exactOptional(),
    lettered_at: z.iso.datetime({ offset: true }).exactOptional(),
    metadata: z.array(z.any()).nullable().exactOptional(),
    method: z.int().exactOptional(),
    received_at: z.iso.datetime({ offset: true }).exactOptional(),
    updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'Transaction' })

export type Transaction = z.infer<typeof TransactionSchema>

export const PaymentSchema = z
  .object({
    amount: z.int().exactOptional(),
    date: z.iso.datetime({ offset: true }).exactOptional(),
    document: z.xor([InvoiceSchema, PurchaseSchema]).exactOptional(),
    document_type: z.enum(['sales', 'purchase']).exactOptional(),
    id: z.int().exactOptional(),
    source: z.enum(['bank', 'cashdesk', 'creditnote']).exactOptional(),
    transaction: TransactionSchema.exactOptional(),
  })
  .meta({ ref: 'Payment' })

export type Payment = z.infer<typeof PaymentSchema>

export const PurchaseLineSchema = z
  .object({
    account: AccountSchema.exactOptional(),
    amount: z.int().exactOptional(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    id: z.int().exactOptional(),
    product: ProductSchema.exactOptional(),
    title: z.string().exactOptional(),
    updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'PurchaseLine' })

export type PurchaseLine = z.infer<typeof PurchaseLineSchema>

export const ReconciliationSchema = z
  .object({
    id: z.int().meta({ description: 'transaction id' }).exactOptional(),
    movements: z
      .array(
        z.object({
          amount: z.int().meta({ description: 'amount of the transaction' }).exactOptional(),
          id: z.int().meta({ description: 'account id' }).exactOptional(),
          type: z.literal('account').exactOptional(),
        }),
      )
      .exactOptional(),
    replace_all: z.boolean().exactOptional(),
    type: z.literal('transaction').exactOptional(),
  })
  .meta({ ref: 'Reconciliation' })

export type Reconciliation = z.infer<typeof ReconciliationSchema>

export const RelationshipSchema = z
  .object({
    accounting_infos: z
      .object({
        balance_initial_amount: z.int().exactOptional(),
        customer_id: z.string().meta({ readOnly: true }).exactOptional(),
        reference: z.string().nullable().exactOptional(),
        supplier_id: z.string().meta({ readOnly: true }).exactOptional(),
      })
      .exactOptional(),
    id: z.int().exactOptional(),
    importance_level: z.int().nullable().exactOptional(),
    is_customer: z.boolean().exactOptional(),
    is_notifying: z.boolean().exactOptional(),
    is_prospect: z.boolean().exactOptional(),
    is_supplier: z.boolean().exactOptional(),
    metadata: z.array(z.any()).nullable().exactOptional(),
    note: z.string().nullable().exactOptional(),
    rating: z.int().nullable().exactOptional(),
  })
  .meta({ ref: 'Relationship' })

export type Relationship = z.infer<typeof RelationshipSchema>

export const RuleSchema = z
  .object({
    conditions: z
      .array(z.array(z.string()).meta({ description: '[property, comparator, value]' }))
      .meta({ description: '[ [property, comparator, value], ... ]' })
      .exactOptional(),
    id: z.int().exactOptional(),
    on_event: z.string().exactOptional(),
    parameter: z.string().exactOptional(),
    priority: z.int().exactOptional(),
    value: z.string().exactOptional(),
  })
  .meta({ ref: 'Rule' })

export type Rule = z.infer<typeof RuleSchema>

export const SEPAMandateSchema = z
  .object({
    author: UserSchema.exactOptional(),
    bic: z.string().exactOptional(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    customer: z.xor([ContactPersonSchema, ContactOrganizationSchema]).exactOptional(),
    customer_name: z.string().exactOptional(),
    electronic_signature: z.string().exactOptional(),
    iban: z.string().exactOptional(),
    id: z.int().exactOptional(),
    is_first: z.int().exactOptional(),
    last_debit_amount: z.int().exactOptional(),
    last_debit_at: z.iso.datetime({ offset: true }).exactOptional(),
    last_debit_id: z.int().exactOptional(),
    logs_sepa_direct_debits: z.string().exactOptional(),
    mandate_id: z.int().exactOptional(),
    old_mandate_id: z.int().exactOptional(),
    signed_at: z.iso.datetime({ offset: true }).exactOptional(),
    updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'SEPAMandate' })

export type SEPAMandate = z.infer<typeof SEPAMandateSchema>

export const SalesDocumentModelSchema = z
  .object({
    id: z.int().exactOptional(),
    json: z.array(SalesLineSchema).exactOptional(),
    name: z.string().exactOptional(),
    title: z.string().exactOptional(),
  })
  .meta({ ref: 'SalesDocumentModel' })

export type SalesDocumentModel = z.infer<typeof SalesDocumentModelSchema>

export const URSSAFMandateSchema = z
  .object({
    bic: z.string().exactOptional(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    iban: z.string().exactOptional(),
    id: z.int().exactOptional(),
    updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'URSSAFMandate' })

export type URSSAFMandate = z.infer<typeof URSSAFMandateSchema>

export const AppIdParamsSchema = resolver(
  z.preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  ),
)
export const EstablishmentsParamsSchema = resolver(
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z.array(
      z.object({
        email: z.string().meta({ description: 'Add one email' }).exactOptional(),
        emails: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ description: 'Replace all emails' })
          .exactOptional(),
        name: z.string().exactOptional(),
        nic: z
          .string()
          .regex(/\/^[0-9]{5}$\/i/)
          .meta({ description: 'Establishment number (french NIC)' })
          .exactOptional(),
        phone: z.string().meta({ description: 'Add one phone' }).exactOptional(),
        phones: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ description: 'Replace all phones' })
          .exactOptional(),
        place: z
          .object({
            administrative_area_level1: z.string().exactOptional(),
            administrative_area_level2: z.string().exactOptional(),
            administrative_area_level3: z.string().exactOptional(),
            country: z.string().exactOptional(),
            countryiso2: z.string().exactOptional(),
            formatted_address: z
              .string()
              .meta({ description: 'Address formatted for intelligent analysis by google maps' })
              .exactOptional(),
            latitude: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .exactOptional(),
            locality: z.string().exactOptional(),
            longitude: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .exactOptional(),
            postal_code: z.string().exactOptional(),
            route: z.string().exactOptional(),
            route2: z.string().exactOptional(),
            street_number: z.string().exactOptional(),
            sublocality: z.string().exactOptional(),
          })
          .exactOptional(),
      }),
    ),
  ),
)
export const FiltersParamsSchema = resolver(
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z.array(
      z.object({
        comparator: z
          .enum(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX'])
          .exactOptional(),
        name: z.string().exactOptional(),
        value: z.string().exactOptional(),
      }),
    ),
  ),
)
export const HeadquartersParamsSchema = resolver(
  z.object({
    email: z.string().meta({ description: 'Add one email' }).exactOptional(),
    emails: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({ description: 'Replace all emails' })
      .exactOptional(),
    name: z.string().exactOptional(),
    nic: z
      .string()
      .regex(/\/^[0-9]{5}$\/i/)
      .meta({ description: 'Establishment number (french NIC)' })
      .exactOptional(),
    phone: z.string().meta({ description: 'Add one phone' }).exactOptional(),
    phones: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({ description: 'Replace all phones' })
      .exactOptional(),
    place: z
      .object({
        administrative_area_level1: z.string().exactOptional(),
        administrative_area_level2: z.string().exactOptional(),
        administrative_area_level3: z.string().exactOptional(),
        country: z.string().exactOptional(),
        countryiso2: z.string().exactOptional(),
        formatted_address: z
          .string()
          .meta({ description: 'Address formatted for intelligent analysis by google maps' })
          .exactOptional(),
        latitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        locality: z.string().exactOptional(),
        longitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        postal_code: z.string().exactOptional(),
        route: z.string().exactOptional(),
        route2: z.string().exactOptional(),
        street_number: z.string().exactOptional(),
        sublocality: z.string().exactOptional(),
      })
      .exactOptional(),
  }),
)
export const LimitParamsSchema = resolver(
  z
    .preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(10000),
    )
    .default(10),
)
export const OffsetParamsSchema = resolver(
  z.preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int().min(0),
  ),
)
export const OrderParamsSchema = resolver(
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z.array(
      z.object({
        direction: z.enum(['asc', 'desc']).exactOptional(),
        name: z.string().exactOptional(),
      }),
    ),
  ),
)
export const RelationshipParamsSchema = resolver(
  z.preprocess((val) => (val === 'null' ? null : val), z.object({}).nullable()),
)
export const SearchParamsSchema = resolver(z.string())

export const AlwaysAllowedSecurityScheme = { scheme: 'basic', type: 'http' }
export const ApiKeySecurityScheme = { scheme: 'bearer', type: 'http' }
export const IsAdminSecurityScheme = { scheme: 'basic', type: 'http' }
