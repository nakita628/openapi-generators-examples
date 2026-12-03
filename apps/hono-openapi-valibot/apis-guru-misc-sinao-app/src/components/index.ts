import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const EstablishmentIdentitySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        emails: v.array(v.pipe(v.string(), v.email())),
        id: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description(
            'The identifier of the establishment can be absent if the data comes from the INSEE database. In this case, it is not editable',
          ),
        ),
        name: v.pipe(v.string(), v.description('Establishment name')),
        nic: v.pipe(
          v.nullable(v.pipe(v.string(), v.regex(/\/^[0-9]{5}$\/i/))),
          v.description('Establishment number (french NIC)'),
        ),
        phones: v.array(v.string()),
        place: v.partial(
          v.object({
            administrative_area_level1: v.string(),
            administrative_area_level2: v.string(),
            administrative_area_level3: v.string(),
            country: v.string(),
            countryiso2: v.string(),
            formatted_address: v.pipe(
              v.string(),
              v.description(
                'When obtaining data, the formatted address is automatically composed from the other properties of the object. When updating data, the formatted address can be used to automatically hydrate the other properties from Google Maps',
              ),
            ),
            id: v.pipe(v.number(), v.integer()),
            latitude: v.pipe(v.number(), v.integer()),
            locality: v.string(),
            longitude: v.pipe(v.number(), v.integer()),
            postal_code: v.string(),
            route: v.string(),
            route2: v.string(),
            street_number: v.string(),
            sublocality: v.string(),
          }),
        ),
      }),
    ),
    v.description('A card for an establishment contact informations'),
  ),
  v.metadata({ ref: 'EstablishmentIdentity' }),
)

export type EstablishmentIdentity = v.InferOutput<typeof EstablishmentIdentitySchema>

export const PersonIdentitySchema = v.pipe(
  v.partial(
    v.object({
      civility: v.pipe(v.nullable(v.string()), v.description('Civility is the lastname prefix')),
      establishments: v.array(EstablishmentIdentitySchema),
      firstname: v.string(),
      id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
      image: v.pipe(v.string(), v.url()),
      lastname: v.string(),
      metadata: v.nullable(v.array(v.any())),
    }),
  ),
  v.metadata({ ref: 'PersonIdentity' }),
)

export type PersonIdentity = v.InferOutput<typeof PersonIdentitySchema>

export const UserSchema = v.pipe(
  v.intersect([
    PersonIdentitySchema,
    v.partial(
      v.object({
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        email: v.pipe(
          v.pipe(v.string(), v.email()),
          v.description('Email used as login'),
          v.metadata({ readOnly: true }),
        ),
        id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        last_access_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        metadata: v.nullable(v.array(v.any())),
        password: v.pipe(v.pipe(v.string(), v.minCodePoints(8)), v.metadata({ writeOnly: true })),
        password_is_undefined: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
        updated_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'User' }),
)

export type User = v.InferOutput<typeof UserSchema>

export const OrganizationIdentitySchema = v.pipe(
  v.partial(
    v.object({
      billing_name: v.pipe(v.string(), v.description('Company name for billing')),
      capital: v.pipe(v.pipe(v.number(), v.integer()), v.description('Capital in cents')),
      closeaccounting_period: v.string(),
      code_naf: v.pipe(
        v.pipe(v.string(), v.regex(/\/^[0-9]{4}[a-z]$\/i/)),
        v.description('French NAF Code'),
      ),
      country_iso2: v.string(),
      dissolution_date: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      establishments: v.pipe(
        v.array(EstablishmentIdentitySchema),
        v.description(
          'List of contact establishments. Some establishments come from the public database (INSEE), they cannot be edited and have no ID',
        ),
      ),
      founding_date: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      founding_location: v.string(),
      greffe: v.pipe(v.string(), v.description('French. Tribunal de commerce')),
      id: v.pipe(v.number(), v.integer()),
      legal_form: v.string(),
      logo: v.pipe(v.string(), v.url()),
      name: v.pipe(v.string(), v.description('Company name visible on the app')),
      national_id: v.pipe(
        v.string(),
        v.description(
          'Unique National Id, format by country. **In France : [0-9]{9} with last number as security key.**',
        ),
      ),
      number_of_employees: v.string(),
      rcs: v.pipe(v.string(), v.description('French. Registre du Commerce et des Sociétés')),
      slogan: v.pipe(v.string(), v.description('Free variable')),
      tax_id: v.pipe(v.string(), v.description('International Tax Id')),
      vat_id: v.pipe(
        v.string(),
        v.description('European VAT Id. **In France : FR [0-9]{2} [0-9]{9}**'),
      ),
      vat_system: v.string(),
    }),
  ),
  v.metadata({ ref: 'OrganizationIdentity' }),
)

export type OrganizationIdentity = v.InferOutput<typeof OrganizationIdentitySchema>

export const PolicyProfileSchema = v.pipe(
  v.partial(
    v.object({
      description: v.string(),
      homepage: v.pipe(v.string(), v.url()),
      name: v.string(),
      restricted: v.boolean(),
      rights: v.pipe(v.array(v.string()), v.description('Routes list')),
      visible: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.metadata({ ref: 'PolicyProfile' }),
)

export type PolicyProfile = v.InferOutput<typeof PolicyProfileSchema>

export const SubscriptionSchema = v.pipe(
  v.partial(
    v.object({
      access_level: v.pipe(
        v.picklist(['full', 'start', 'pro', 'restricted']),
        v.metadata({ readOnly: true }),
      ),
      id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
      payment_card: v.pipe(v.string(), v.metadata({ readOnly: true })),
      payment_failed_count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
      period_ending_date: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      period_remaining_days: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.metadata({ readOnly: true }),
      ),
      period_starting_date: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      plan_color: v.pipe(v.string(), v.metadata({ readOnly: true })),
      plan_name: v.pipe(v.string(), v.metadata({ readOnly: true })),
      status: v.pipe(v.string(), v.metadata({ readOnly: true })),
      stripe_customer_id: v.pipe(v.string(), v.metadata({ readOnly: true })),
      stripe_plan_id: v.pipe(v.string(), v.metadata({ readOnly: true })),
      stripe_subscription_id: v.pipe(v.string(), v.metadata({ readOnly: true })),
    }),
  ),
  v.metadata({ ref: 'Subscription' }),
)

export type Subscription = v.InferOutput<typeof SubscriptionSchema>

type AppType = {
  admin?: v.InferOutput<typeof UserSchema> | undefined
  config?: { [key: string]: unknown }[] | undefined
  hostname_alias?: (string | null) | undefined
  id?: number | undefined
  last_access_at?: string | undefined
  last_user?: v.InferOutput<typeof UserSchema> | undefined
  organization?: v.InferOutput<typeof SinaoOrganizationSchema> | undefined
  policies?: v.InferOutput<typeof UserPolicySchema>[] | undefined
  subscription?: v.InferOutput<typeof SubscriptionSchema> | undefined
  url?: string | undefined
}

export const AppSchema: v.GenericSchema<AppType> = v.pipe(
  v.partial(
    v.object({
      admin: UserSchema,
      config: v.array(v.any()),
      hostname_alias: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
            ),
          ),
        ),
        v.description('Specific hostname for this app. To use default URI, null this param'),
      ),
      id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
      last_access_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      last_user: UserSchema,
      organization: v.lazy(() => SinaoOrganizationSchema),
      policies: v.array(v.lazy(() => UserPolicySchema)),
      subscription: SubscriptionSchema,
      url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('URI to this app. Can be overwrited by hostname_alias param'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'App' }),
)

export type App = v.InferOutput<typeof AppSchema>

type SinaoOrganizationType = v.InferOutput<typeof OrganizationIdentitySchema> & {
  app?: v.InferOutput<typeof AppSchema> | undefined
}

export const SinaoOrganizationSchema: v.GenericSchema<SinaoOrganizationType> = v.pipe(
  v.intersect([OrganizationIdentitySchema, v.partial(v.object({ app: v.lazy(() => AppSchema) }))]),
  v.metadata({ ref: 'SinaoOrganization' }),
)

export type SinaoOrganization = v.InferOutput<typeof SinaoOrganizationSchema>

type UserPolicyType = {
  app?: v.InferOutput<typeof AppSchema> | undefined
  policy_profile?: v.InferOutput<typeof PolicyProfileSchema> | undefined
  user?: v.InferOutput<typeof UserSchema> | undefined
}

export const UserPolicySchema: v.GenericSchema<UserPolicyType> = v.pipe(
  v.partial(
    v.object({
      app: v.lazy(() => AppSchema),
      policy_profile: PolicyProfileSchema,
      user: UserSchema,
    }),
  ),
  v.metadata({ ref: 'UserPolicy' }),
)

export type UserPolicy = v.InferOutput<typeof UserPolicySchema>

export const AccessInvitationSchema = v.pipe(
  v.partial(
    v.object({
      app: AppSchema,
      id: v.pipe(v.number(), v.integer()),
      profile: PolicyProfileSchema,
      recipient_user: UserSchema,
      sender_user: UserSchema,
      used_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      validity: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'AccessInvitation' }),
)

export type AccessInvitation = v.InferOutput<typeof AccessInvitationSchema>

export const AccountSchema = v.pipe(
  v.partial(
    v.object({
      accounting_number: v.string(),
      description: v.string(),
      editable: v.boolean(),
      id: v.pipe(v.number(), v.integer()),
      is_associate: v.boolean(),
      is_cashflow: v.boolean(),
      is_purchase: v.boolean(),
      is_sales: v.boolean(),
      is_various: v.boolean(),
      journalcode: v.string(),
      keywords: v.pipe(v.string(), v.description('keywords comma separated')),
      name: v.string(),
      need_charge: v.boolean(),
      need_employee: v.boolean(),
      need_invoice: v.boolean(),
      technical_name: v.string(),
    }),
  ),
  v.metadata({ ref: 'Account' }),
)

export type Account = v.InferOutput<typeof AccountSchema>

export const AccountCategorySchema = v.pipe(
  v.partial(
    v.object({
      description: v.string(),
      id: v.pipe(v.number(), v.integer()),
      name: v.string(),
      type: v.string(),
    }),
  ),
  v.metadata({ ref: 'AccountCategory' }),
)

export type AccountCategory = v.InferOutput<typeof AccountCategorySchema>

export const ApiResponseSchema = v.pipe(
  v.partial(
    v.object({ code: v.pipe(v.number(), v.integer()), message: v.string(), type: v.string() }),
  ),
  v.metadata({ ref: 'ApiResponse' }),
)

export type ApiResponse = v.InferOutput<typeof ApiResponseSchema>

export const AttachmentSchema = v.pipe(
  v.partial(
    v.object({
      attachable_id: v.string(),
      attachable_type: v.string(),
      file_url: v.string(),
      id: v.pipe(v.number(), v.integer()),
      name: v.string(),
    }),
  ),
  v.metadata({ ref: 'Attachment' }),
)

export type Attachment = v.InferOutput<typeof AttachmentSchema>

export const BalanceSchema = v.pipe(
  v.partial(
    v.object({
      completed: v.boolean(),
      due: v.pipe(v.pipe(v.number(), v.integer()), v.description('Initial balance total due')),
      meaning: v.picklist(['completed', 'remaining', 'overpaid']),
      paid: v.pipe(v.number(), v.integer()),
      remaining: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.metadata({ ref: 'Balance' }),
)

export type Balance = v.InferOutput<typeof BalanceSchema>

export const BankDetailsSchema = v.pipe(
  v.partial(
    v.object({
      bic: v.string(),
      iban: v.string(),
      id: v.pipe(v.number(), v.integer()),
      name: v.string(),
    }),
  ),
  v.metadata({ ref: 'BankDetails' }),
)

export type BankDetails = v.InferOutput<typeof BankDetailsSchema>

type CashflowSourceType = {
  account_type?: string | undefined
  balance_amount?: number | undefined
  created_at?: string | undefined
  disabled?: number | undefined
  id?: number | undefined
  identifiant?: string | undefined
  name?: string | undefined
  parent_cashflow_source?: CashflowSourceType | undefined
  status?: string | undefined
  type?: string | undefined
  updated_at?: string | undefined
}

export const CashflowSourceSchema: v.GenericSchema<CashflowSourceType> = v.pipe(
  v.partial(
    v.object({
      account_type: v.string(),
      balance_amount: v.pipe(v.number(), v.integer()),
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      disabled: v.pipe(v.number(), v.integer()),
      id: v.pipe(v.number(), v.integer()),
      identifiant: v.string(),
      name: v.string(),
      parent_cashflow_source: v.lazy(() => CashflowSourceSchema),
      status: v.string(),
      type: v.string(),
      updated_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'CashflowSource' }),
)

export type CashflowSource = v.InferOutput<typeof CashflowSourceSchema>

export const ContactOrganizationSchema = OrganizationIdentitySchema

export type ContactOrganization = v.InferOutput<typeof ContactOrganizationSchema>

export const ContactPersonSchema = PersonIdentitySchema

export type ContactPerson = v.InferOutput<typeof ContactPersonSchema>

export const ExportEntitySchema = v.pipe(
  v.partial(
    v.object({
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      entries_count: v.pipe(v.number(), v.integer()),
      id: v.pipe(v.number(), v.integer()),
      period_end: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      period_start: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      status: v.string(),
      total_credit: v.pipe(v.number(), v.integer()),
      total_debit: v.pipe(v.number(), v.integer()),
      updated_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'ExportEntity' }),
)

export type ExportEntity = v.InferOutput<typeof ExportEntitySchema>

export const ExportFileSchema = v.pipe(
  v.partial(
    v.object({
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      downloaded_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      entries_count: v.pipe(v.number(), v.integer()),
      file_size: v.pipe(v.number(), v.integer()),
      file_url: v.string(),
      format: v.string(),
      id: v.pipe(v.number(), v.integer()),
      period_end: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      period_start: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      status: v.string(),
      updated_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'ExportFile' }),
)

export type ExportFile = v.InferOutput<typeof ExportFileSchema>

type ProductType = {
  accounting_number?: string | undefined
  amount_accurately?: number | undefined
  category?: v.InferOutput<typeof ProductCategorySchema> | undefined
  currency?: string | undefined
  description?: string | undefined
  id?: number | undefined
  image?: (string | string) | undefined
  intangible?: boolean | undefined
  lifetime?: number | undefined
  metadata?: ({ [key: string]: unknown }[] | null) | undefined
  name?: string | undefined
  quantity_name?: string | undefined
  reference?: string | undefined
  tags?: string[] | undefined
  unity?: string | undefined
  vat_percent?: number | undefined
}

export const ProductSchema: v.GenericSchema<ProductType> = v.pipe(
  v.partial(
    v.object({
      accounting_number: v.string(),
      amount_accurately: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Price without taxes in milli-cents'),
      ),
      category: v.lazy(() => ProductCategorySchema),
      currency: v.string(),
      description: v.string(),
      id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
      image: v.union([v.file(), v.pipe(v.string(), v.url())]),
      intangible: v.pipe(v.boolean(), v.description('Is a service or a product ?')),
      lifetime: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Product life time in seconds'),
      ),
      metadata: v.nullable(v.array(v.any())),
      name: v.string(),
      quantity_name: v.pipe(
        v.string(),
        v.description('Name of the quantity: days, liters, m2, m3...'),
      ),
      reference: v.string(),
      tags: v.array(v.string()),
      unity: v.pipe(v.string(), v.description('Unity, hours, days, meters, liters..')),
      vat_percent: v.pipe(v.pipe(v.number(), v.integer()), v.description('VAT rate in cents')),
    }),
  ),
  v.metadata({ ref: 'Product' }),
)

export type Product = v.InferOutput<typeof ProductSchema>

type ProductCategoryType = {
  id?: number | undefined
  image?: (string | string) | undefined
  name?: string | undefined
  parent?: ProductCategoryType | undefined
  products?: v.InferOutput<typeof ProductSchema> | undefined
}

export const ProductCategorySchema: v.GenericSchema<ProductCategoryType> = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
      image: v.union([v.file(), v.pipe(v.string(), v.url())]),
      name: v.string(),
      parent: v.lazy(() => ProductCategorySchema),
      products: v.lazy(() => ProductSchema),
    }),
  ),
  v.metadata({ ref: 'ProductCategory' }),
)

export type ProductCategory = v.InferOutput<typeof ProductCategorySchema>

export const PurchaseSchema = v.pipe(
  v.partial(
    v.object({
      account: AccountSchema,
      accounted_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Date on which the accounting entries were generated'),
      ),
      amount: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Amount without taxes in cents'),
      ),
      amount_net_foreign_currency: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Amount without taxes in cents'),
        v.metadata({ readOnly: true }),
      ),
      amount_tax: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Amount of taxes in cents'),
      ),
      balance: BalanceSchema,
      billed_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Date of invoice'),
      ),
      comment: v.pipe(v.string(), v.description('free field')),
      completed_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Date on which the account, supplier, amount and billed_at fields were completed',
        ),
      ),
      foreign_currency: v.pipe(
        v.string(),
        v.description('Amount of taxes in cents'),
        v.metadata({ readOnly: true }),
      ),
      id: v.pipe(v.number(), v.integer()),
      is_late: v.pipe(
        v.boolean(),
        v.description('The payment deadline has passed and full payment has not been received'),
      ),
      md5: v.pipe(v.string(), v.description('Md5 hash of the initial file sent')),
      paid_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Date on which the invoice was fully paid'),
      ),
      payment_account_number: v.pipe(v.string(), v.description('Payment Account number')),
      payment_deadline_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Payment deadline'),
      ),
      payment_iban: v.pipe(v.string(), v.description('Payment IBAN')),
      payment_routing_number: v.pipe(v.string(), v.description('Payment Routing number')),
      payment_swift: v.pipe(v.string(), v.description('Payment SWIFT')),
      picture: v.pipe(v.string(), v.description('Purchase picture')),
      status: v.picklist(['new', 'completed', 'paid']),
      supplier: ContactOrganizationSchema,
      supplier_name: v.string(),
      tags: v.array(v.string()),
      title: v.pipe(
        v.string(),
        v.description('Name visible on the accounting entries of the purchase'),
      ),
      vat_detail: v.pipe(v.object({}), v.description('VAT breakdown')),
      vat_repayment: v.pipe(
        v.picklist(['payment', 'billing']),
        v.description(
          'In France, depending on the type of purchase (product or service), VAT is not payable at the same time. VAT on products is due on the date of the invoice, while VAT on services is due on the date of payment thereof',
        ),
      ),
      will_be_late_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Date the payment will be late. Is `false` if payment has been made'),
      ),
    }),
  ),
  v.metadata({ ref: 'Purchase' }),
)

export type Purchase = v.InferOutput<typeof PurchaseSchema>

type InvoiceType = v.InferOutput<typeof SalesDocumentContractSchema> & {
  avoid_of?: InvoiceType | undefined
  delivered_at?: (string | null) | undefined
  downpayments?: InvoiceType[] | undefined
  invoice_of?: v.InferOutput<typeof QuoteSchema> | undefined
  paid_at?: string | undefined
  payment_methods?: string | undefined
  payment_period?: number | undefined
  related_recurring_invoice?: v.InferOutput<typeof RecurringInvoiceSchema> | undefined
  sepa_direct_debit_exported_at?: (string | null) | undefined
  status?: 'draft' | 'final' | 'paid' | undefined
}

export const InvoiceSchema: v.GenericSchema<InvoiceType> = v.pipe(
  v.intersect([
    v.lazy(() => SalesDocumentContractSchema),
    v.partial(
      v.object({
        avoid_of: v.lazy(() => InvoiceSchema),
        delivered_at: v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        downpayments: v.array(v.lazy(() => InvoiceSchema)),
        invoice_of: v.lazy(() => QuoteSchema),
        paid_at: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        payment_methods: v.pipe(
          v.string(),
          v.description('Accepted methods of payment for this invoice. Methods comma separated'),
        ),
        payment_period: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Days count before considere this invoice as late'),
        ),
        related_recurring_invoice: v.lazy(() => RecurringInvoiceSchema),
        sepa_direct_debit_exported_at: v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        status: v.picklist(['draft', 'final', 'paid']),
      }),
    ),
  ]),
  v.metadata({ ref: 'Invoice' }),
)

export type Invoice = v.InferOutput<typeof InvoiceSchema>

type SalesDocumentContractType = {
  attachments?: string[] | undefined
  author?: v.InferOutput<typeof UserSchema> | undefined
  balance?: v.InferOutput<typeof BalanceSchema> | undefined
  bank_detail?: v.InferOutput<typeof BankDetailsSchema> | undefined
  columns?:
    | {
        amount?: string | undefined
        designation?: string | undefined
        discount?: string | undefined
        due?: string | undefined
        info_total_quantity?: string | undefined
        quantity?: string | undefined
        quantity_name?: string | undefined
        subtotal?: string | undefined
        vat_percent?: string | undefined
      }
    | undefined
  contact_infos?:
    | {
        address?: string | undefined
        address2?: string | undefined
        details?: string | undefined
        id?: number | undefined
        location?: string | undefined
        name?: string | undefined
        type?: 'organization' | 'person' | undefined
      }
    | undefined
  content?: v.InferOutput<typeof SalesLineSchema>[] | undefined
  currency?: string | undefined
  customer?:
    | (v.InferOutput<typeof ContactPersonSchema> | v.InferOutput<typeof ContactOrganizationSchema>)
    | undefined
  discount?:
    | {
        amount?: number | undefined
        name?: string | undefined
        percent?: number | undefined
        value?: number | undefined
      }
    | undefined
  downpayment_request?: { amount?: number | undefined; percent?: number | undefined } | undefined
  email_sent_at?: (string | null) | undefined
  id?: number | undefined
  imported_at?: (string | null) | undefined
  legal_notice?: string | undefined
  metadata?: ({ [key: string]: unknown }[] | null) | undefined
  note?: (string | null) | undefined
  number?: string | undefined
  reference?: string | undefined
  tags?: { [key: string]: unknown }[] | undefined
  third_account?:
    | {
        address?: string | undefined
        id?: number | undefined
        location?: string | undefined
        name?: string | undefined
        type?: 'organization' | 'person' | undefined
      }
    | undefined
  title?: string | undefined
  totals?:
    | {
        due?: number | undefined
        subtotal?:
          | {
              by_account?: { [key: string]: unknown }[] | undefined
              by_vat?: { [key: string]: unknown }[] | undefined
              total?: number | undefined
            }
          | undefined
        taxes?:
          | {
              total?: number | undefined
              vat?:
                | {
                    by_account?: { [key: string]: unknown }[] | undefined
                    by_vat?: { [key: string]: unknown }[] | undefined
                    total?: number | undefined
                  }
                | undefined
            }
          | undefined
      }
    | undefined
  validated_at?: (string | null) | undefined
  vat_exemption?:
    | { article?: string | undefined; exempted?: boolean | undefined; reason?: string | undefined }
    | undefined
  written_at?: string | undefined
}

export const SalesDocumentContractSchema: v.GenericSchema<SalesDocumentContractType> = v.pipe(
  v.partial(
    v.object({
      attachments: v.array(v.pipe(v.string(), v.url())),
      author: UserSchema,
      balance: BalanceSchema,
      bank_detail: BankDetailsSchema,
      columns: v.pipe(
        v.partial(
          v.object({
            amount: v.string(),
            designation: v.string(),
            discount: v.string(),
            due: v.string(),
            info_total_quantity: v.string(),
            quantity: v.string(),
            quantity_name: v.string(),
            subtotal: v.string(),
            vat_percent: v.string(),
          }),
        ),
        v.description('Columns titles. Remove or NULL a property to hide a column'),
      ),
      contact_infos: v.partial(
        v.object({
          address: v.pipe(
            v.string(),
            v.description(
              'Customer addresss (street number and address) obtained from customer object or set manually',
            ),
          ),
          address2: v.pipe(
            v.string(),
            v.description('Customer address subline obtained from customer object or set manually'),
          ),
          details: v.string(),
          id: v.pipe(v.number(), v.integer()),
          location: v.pipe(
            v.string(),
            v.description(
              'Customer address location (city, postal code and country) obtained from customer object or set manually',
            ),
          ),
          name: v.pipe(
            v.string(),
            v.description('Customer name obtained from customer object or set manually'),
          ),
          type: v.picklist(['organization', 'person']),
        }),
      ),
      content: v.array(v.lazy(() => SalesLineSchema)),
      currency: v.string(),
      customer: v.union([ContactPersonSchema, ContactOrganizationSchema]),
      discount: v.partial(
        v.object({
          amount: v.pipe(v.number(), v.integer()),
          name: v.string(),
          percent: v.pipe(v.number(), v.integer()),
          value: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Value calculated by amount and percent'),
          ),
        }),
      ),
      downpayment_request: v.pipe(
        v.partial(
          v.object({
            amount: v.pipe(v.number(), v.integer()),
            percent: v.pipe(v.number(), v.integer()),
          }),
        ),
        v.description(
          'Amount of deposit required on the quote. On an invoice, this deposit represents a cash advance to be deducted from the payment but not from the amount of the invoice',
        ),
      ),
      email_sent_at: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      id: v.pipe(v.number(), v.integer()),
      imported_at: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      legal_notice: v.pipe(v.string(), v.description('Legal mentions')),
      metadata: v.nullable(v.array(v.any())),
      note: v.pipe(v.nullable(v.string()), v.description('Private note')),
      number: v.pipe(v.string(), v.metadata({ readOnly: true })),
      reference: v.pipe(v.string(), v.description('Free variable not display in document')),
      tags: v.array(v.any()),
      third_account: v.partial(
        v.object({
          address: v.pipe(
            v.string(),
            v.description(
              'Third account addresss (street number and address) obtained from customer object or set manually',
            ),
          ),
          id: v.pipe(v.number(), v.integer()),
          location: v.pipe(
            v.string(),
            v.description(
              'Third account address location (city, postal code and country) obtained from customer object or set manually',
            ),
          ),
          name: v.pipe(
            v.string(),
            v.description('Third account name obtained from customer object or set manually'),
          ),
          type: v.picklist(['organization', 'person']),
        }),
      ),
      title: v.string(),
      totals: v.partial(
        v.object({
          due: v.pipe(v.number(), v.integer()),
          subtotal: v.partial(
            v.object({
              by_account: v.array(v.object({})),
              by_vat: v.array(v.object({})),
              total: v.pipe(v.number(), v.integer()),
            }),
          ),
          taxes: v.partial(
            v.object({
              total: v.pipe(v.number(), v.integer()),
              vat: v.partial(
                v.object({
                  by_account: v.array(v.object({})),
                  by_vat: v.array(v.object({})),
                  total: v.pipe(v.number(), v.integer()),
                }),
              ),
            }),
          ),
        }),
      ),
      validated_at: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      vat_exemption: v.partial(
        v.object({ article: v.string(), exempted: v.boolean(), reason: v.string() }),
      ),
      written_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'SalesDocumentContract' }),
)

export type SalesDocumentContract = v.InferOutput<typeof SalesDocumentContractSchema>

type SalesLineType = {
  account?: { [key: string]: unknown } | undefined
  action?: 'sell' | 'rent' | undefined
  amount?: number | undefined
  amount_accurately?: number | undefined
  amount_with_taxes?: boolean | undefined
  detail?: string | undefined
  discount?: { amount?: number | undefined; percent?: number | undefined } | undefined
  document?: (v.InferOutput<typeof InvoiceSchema> | v.InferOutput<typeof QuoteSchema>) | undefined
  id?: number | undefined
  metadata?: ({ [key: string]: unknown }[] | null) | undefined
  product?: v.InferOutput<typeof ProductSchema> | undefined
  quantity?: number | undefined
  stock?: v.InferOutput<typeof ProductStockSchema> | undefined
  style?:
    | {
        position?: number | undefined
        section_id?: number | undefined
        type?: 'section' | 'description' | 'product' | undefined
      }
    | undefined
  total_quantity?: string | undefined
  totals?:
    | { due?: number | undefined; subtotal?: number | undefined; taxes?: number | undefined }
    | undefined
  unity?: string | undefined
  vat_percent?: number | undefined
}

export const SalesLineSchema: v.GenericSchema<SalesLineType> = v.pipe(
  v.partial(
    v.object({
      account: v.object({}),
      action: v.picklist(['sell', 'rent']),
      amount: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Price without taxes in cents'),
      ),
      amount_accurately: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Price without taxes in cents + 3 decimales, example : 9899000 = 98,99€ || 1 = 0,00001€',
        ),
      ),
      amount_with_taxes: v.pipe(
        v.boolean(),
        v.description(
          'Used when there is a difference of 1 cent when starting from the amount with taxes',
        ),
      ),
      detail: v.pipe(v.string(), v.description('Description of the product or service')),
      discount: v.partial(
        v.object({
          amount: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Use discount value for fix discount'),
          ),
          percent: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Use discount percent for variable discount'),
          ),
        }),
      ),
      document: v.union([v.lazy(() => InvoiceSchema), v.lazy(() => QuoteSchema)]),
      id: v.pipe(v.number(), v.integer()),
      metadata: v.nullable(v.array(v.any())),
      product: ProductSchema,
      quantity: v.pipe(v.number(), v.description('Quantity of product or service')),
      stock: v.lazy(() => ProductStockSchema),
      style: v.partial(
        v.object({
          position: v.pipe(v.number(), v.integer()),
          section_id: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Section is an Order with a position like SectionId'),
          ),
          type: v.picklist(['section', 'description', 'product']),
        }),
      ),
      total_quantity: v.pipe(
        v.string(),
        v.description('Information about total quantity to sell, only for display'),
      ),
      totals: v.partial(
        v.object({
          due: v.pipe(v.number(), v.integer()),
          subtotal: v.pipe(v.number(), v.integer()),
          taxes: v.pipe(v.number(), v.integer()),
        }),
      ),
      unity: v.pipe(v.string(), v.description('Unity, hours, days, meters, liters..')),
      vat_percent: v.pipe(v.pipe(v.number(), v.integer()), v.description('VAT rate in cents')),
    }),
  ),
  v.metadata({ ref: 'SalesLine' }),
)

export type SalesLine = v.InferOutput<typeof SalesLineSchema>

type QuoteType = v.InferOutput<typeof SalesDocumentContractSchema> & {
  commercialvalidity_deadline?: (string | null) | undefined
  status?:
    | 'draft'
    | 'waiting'
    | 'goodforagreement'
    | 'refused'
    | 'transformed'
    | 'deleted'
    | undefined
}

export const QuoteSchema: v.GenericSchema<QuoteType> = v.pipe(
  v.intersect([
    v.lazy(() => SalesDocumentContractSchema),
    v.partial(
      v.object({
        commercialvalidity_deadline: v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        status: v.picklist([
          'draft',
          'waiting',
          'goodforagreement',
          'refused',
          'transformed',
          'deleted',
        ]),
      }),
    ),
  ]),
  v.metadata({ ref: 'Quote' }),
)

export type Quote = v.InferOutput<typeof QuoteSchema>

type ProductStockType = {
  bar_code?: number | undefined
  cost_amount?: number | undefined
  entered_at?: number | undefined
  expired_at?: number | undefined
  id?: number | undefined
  initial_quantity?: number | undefined
  location?: number | undefined
  product?: v.InferOutput<typeof ProductSchema> | undefined
  product_stocks_movements?: v.InferOutput<typeof ProductStocksMovementSchema>[] | undefined
  purchase?: v.InferOutput<typeof PurchaseSchema> | undefined
  quantity_in?: number | undefined
  quantity_out?: number | undefined
  sales_lines?: v.InferOutput<typeof SalesLineSchema>[] | undefined
  use_duration?: number | undefined
}

export const ProductStockSchema: v.GenericSchema<ProductStockType> = v.pipe(
  v.partial(
    v.object({
      bar_code: v.pipe(v.number(), v.integer()),
      cost_amount: v.pipe(v.number(), v.integer()),
      entered_at: v.pipe(v.number(), v.integer()),
      expired_at: v.pipe(v.number(), v.integer()),
      id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
      initial_quantity: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
      location: v.pipe(v.number(), v.integer()),
      product: ProductSchema,
      product_stocks_movements: v.array(v.lazy(() => ProductStocksMovementSchema)),
      purchase: PurchaseSchema,
      quantity_in: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
      quantity_out: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
      sales_lines: v.array(v.lazy(() => SalesLineSchema)),
      use_duration: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.metadata({ ref: 'ProductStock' }),
)

export type ProductStock = v.InferOutput<typeof ProductStockSchema>

type ProductStocksMovementType = {
  description?: string | undefined
  future_return_date?: string | undefined
  id?: number | undefined
  invoice?: v.InferOutput<typeof InvoiceSchema> | undefined
  moved_at?: string | undefined
  product_stock?: v.InferOutput<typeof ProductStockSchema> | undefined
  quantity?: number | undefined
  type?: 'buy' | 'sell' | 'back' | 'temporaryexit' | 'destruct' | undefined
  use_duration?: number | undefined
}

export const ProductStocksMovementSchema: v.GenericSchema<ProductStocksMovementType> = v.pipe(
  v.partial(
    v.object({
      description: v.string(),
      future_return_date: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
      invoice: v.lazy(() => InvoiceSchema),
      moved_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      product_stock: v.lazy(() => ProductStockSchema),
      quantity: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
      type: v.pipe(
        v.picklist(['buy', 'sell', 'back', 'temporaryexit', 'destruct']),
        v.metadata({ readOnly: true }),
      ),
      use_duration: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Usage duration in seconds'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'ProductStocksMovement' }),
)

export type ProductStocksMovement = v.InferOutput<typeof ProductStocksMovementSchema>

type RecurringInvoiceType = v.InferOutput<typeof SalesDocumentContractSchema> & {
  content?: v.InferOutput<typeof SalesLineSchema>[] | undefined
  discount?: number | undefined
  discount_end_at?: (string | null) | undefined
  discount_mode?: string | undefined
  discount_start_at?: (string | null) | undefined
  end_at?: (string | null) | undefined
  frequency_count?: number | undefined
  frequency_duration?: string | undefined
  id?: number | undefined
  next_invoice_at?: (string | null) | undefined
  orders_plan?: { end_at?: (string | null) | undefined; model?: number | undefined }[] | undefined
  saving_status?: string | undefined
}

export const RecurringInvoiceSchema: v.GenericSchema<RecurringInvoiceType> = v.pipe(
  v.intersect([
    v.lazy(() => SalesDocumentContractSchema),
    v.partial(
      v.object({
        content: v.array(v.lazy(() => SalesLineSchema)),
        discount: v.pipe(v.number(), v.integer()),
        discount_end_at: v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        discount_mode: v.string(),
        discount_start_at: v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        end_at: v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        frequency_count: v.pipe(v.number(), v.integer()),
        frequency_duration: v.string(),
        id: v.pipe(v.number(), v.integer()),
        next_invoice_at: v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        orders_plan: v.array(
          v.partial(
            v.object({
              end_at: v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              model: v.pipe(v.number(), v.integer()),
            }),
          ),
        ),
        saving_status: v.string(),
      }),
    ),
  ]),
  v.metadata({ ref: 'RecurringInvoice' }),
)

export type RecurringInvoice = v.InferOutput<typeof RecurringInvoiceSchema>

export const JsonWebTokenSchema = v.pipe(
  v.partial(
    v.object({
      access_token: v.string(),
      expires_in: v.pipe(v.number(), v.integer()),
      token_type: v.string(),
    }),
  ),
  v.metadata({ ref: 'JsonWebToken' }),
)

export type JsonWebToken = v.InferOutput<typeof JsonWebTokenSchema>

export const TransactionSchema = v.pipe(
  v.partial(
    v.object({
      amount: v.pipe(v.number(), v.integer()),
      author: UserSchema,
      cashflow_source: CashflowSourceSchema,
      contact: v.union([ContactPersonSchema, ContactOrganizationSchema]),
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      deleted_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      details: v.pipe(v.number(), v.integer()),
      id: v.pipe(v.number(), v.integer()),
      label: v.pipe(v.number(), v.integer()),
      lettered_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      metadata: v.nullable(v.array(v.any())),
      method: v.pipe(v.number(), v.integer()),
      received_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      updated_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'Transaction' }),
)

export type Transaction = v.InferOutput<typeof TransactionSchema>

export const PaymentSchema = v.pipe(
  v.partial(
    v.object({
      amount: v.pipe(v.number(), v.integer()),
      date: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      document: v.union([InvoiceSchema, PurchaseSchema]),
      document_type: v.picklist(['sales', 'purchase']),
      id: v.pipe(v.number(), v.integer()),
      source: v.picklist(['bank', 'cashdesk', 'creditnote']),
      transaction: TransactionSchema,
    }),
  ),
  v.metadata({ ref: 'Payment' }),
)

export type Payment = v.InferOutput<typeof PaymentSchema>

export const PurchaseLineSchema = v.pipe(
  v.partial(
    v.object({
      account: AccountSchema,
      amount: v.pipe(v.number(), v.integer()),
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      id: v.pipe(v.number(), v.integer()),
      product: ProductSchema,
      title: v.string(),
      updated_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'PurchaseLine' }),
)

export type PurchaseLine = v.InferOutput<typeof PurchaseLineSchema>

export const ReconciliationSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.pipe(v.number(), v.integer()), v.description('transaction id')),
      movements: v.array(
        v.partial(
          v.object({
            amount: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('amount of the transaction'),
            ),
            id: v.pipe(v.pipe(v.number(), v.integer()), v.description('account id')),
            type: v.literal('account'),
          }),
        ),
      ),
      replace_all: v.boolean(),
      type: v.literal('transaction'),
    }),
  ),
  v.metadata({ ref: 'Reconciliation' }),
)

export type Reconciliation = v.InferOutput<typeof ReconciliationSchema>

export const RelationshipSchema = v.pipe(
  v.partial(
    v.object({
      accounting_infos: v.partial(
        v.object({
          balance_initial_amount: v.pipe(v.number(), v.integer()),
          customer_id: v.pipe(v.string(), v.metadata({ readOnly: true })),
          reference: v.nullable(v.string()),
          supplier_id: v.pipe(v.string(), v.metadata({ readOnly: true })),
        }),
      ),
      id: v.pipe(v.number(), v.integer()),
      importance_level: v.nullable(v.pipe(v.number(), v.integer())),
      is_customer: v.boolean(),
      is_notifying: v.boolean(),
      is_prospect: v.boolean(),
      is_supplier: v.boolean(),
      metadata: v.nullable(v.array(v.any())),
      note: v.nullable(v.string()),
      rating: v.nullable(v.pipe(v.number(), v.integer())),
    }),
  ),
  v.metadata({ ref: 'Relationship' }),
)

export type Relationship = v.InferOutput<typeof RelationshipSchema>

export const RuleSchema = v.pipe(
  v.partial(
    v.object({
      conditions: v.pipe(
        v.array(v.pipe(v.array(v.string()), v.description('[property, comparator, value]'))),
        v.description('[ [property, comparator, value], ... ]'),
      ),
      id: v.pipe(v.number(), v.integer()),
      on_event: v.string(),
      parameter: v.string(),
      priority: v.pipe(v.number(), v.integer()),
      value: v.string(),
    }),
  ),
  v.metadata({ ref: 'Rule' }),
)

export type Rule = v.InferOutput<typeof RuleSchema>

export const SEPAMandateSchema = v.pipe(
  v.partial(
    v.object({
      author: UserSchema,
      bic: v.string(),
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      customer: v.union([ContactPersonSchema, ContactOrganizationSchema]),
      customer_name: v.string(),
      electronic_signature: v.string(),
      iban: v.string(),
      id: v.pipe(v.number(), v.integer()),
      is_first: v.pipe(v.number(), v.integer()),
      last_debit_amount: v.pipe(v.number(), v.integer()),
      last_debit_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      last_debit_id: v.pipe(v.number(), v.integer()),
      logs_sepa_direct_debits: v.string(),
      mandate_id: v.pipe(v.number(), v.integer()),
      old_mandate_id: v.pipe(v.number(), v.integer()),
      signed_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      updated_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'SEPAMandate' }),
)

export type SEPAMandate = v.InferOutput<typeof SEPAMandateSchema>

export const SalesDocumentModelSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.number(), v.integer()),
      json: v.array(SalesLineSchema),
      name: v.string(),
      title: v.string(),
    }),
  ),
  v.metadata({ ref: 'SalesDocumentModel' }),
)

export type SalesDocumentModel = v.InferOutput<typeof SalesDocumentModelSchema>

export const URSSAFMandateSchema = v.pipe(
  v.partial(
    v.object({
      bic: v.string(),
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      iban: v.string(),
      id: v.pipe(v.number(), v.integer()),
      updated_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'URSSAFMandate' }),
)

export type URSSAFMandate = v.InferOutput<typeof URSSAFMandateSchema>

export const AppIdParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({ type: 'integer' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.safeInteger(),
  ),
)
export const EstablishmentsParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(
      v.partial(
        v.object({
          email: v.pipe(v.string(), v.description('Add one email')),
          emails: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.description('Replace all emails'),
          ),
          name: v.string(),
          nic: v.pipe(
            v.pipe(v.string(), v.regex(/\/^[0-9]{5}$\/i/)),
            v.description('Establishment number (french NIC)'),
          ),
          phone: v.pipe(v.string(), v.description('Add one phone')),
          phones: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.description('Replace all phones'),
          ),
          place: v.partial(
            v.object({
              administrative_area_level1: v.string(),
              administrative_area_level2: v.string(),
              administrative_area_level3: v.string(),
              country: v.string(),
              countryiso2: v.string(),
              formatted_address: v.pipe(
                v.string(),
                v.description('Address formatted for intelligent analysis by google maps'),
              ),
              latitude: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              locality: v.string(),
              longitude: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              postal_code: v.string(),
              route: v.string(),
              route2: v.string(),
              street_number: v.string(),
              sublocality: v.string(),
            }),
          ),
        }),
      ),
    ),
  ),
)
export const FiltersParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(
      v.partial(
        v.object({
          comparator: v.picklist(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX']),
          name: v.string(),
          value: v.string(),
        }),
      ),
    ),
  ),
)
export const HeadquartersParamsSchema = resolver(
  v.partial(
    v.object({
      email: v.pipe(v.string(), v.description('Add one email')),
      emails: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        v.description('Replace all emails'),
      ),
      name: v.string(),
      nic: v.pipe(
        v.pipe(v.string(), v.regex(/\/^[0-9]{5}$\/i/)),
        v.description('Establishment number (french NIC)'),
      ),
      phone: v.pipe(v.string(), v.description('Add one phone')),
      phones: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        v.description('Replace all phones'),
      ),
      place: v.partial(
        v.object({
          administrative_area_level1: v.string(),
          administrative_area_level2: v.string(),
          administrative_area_level3: v.string(),
          country: v.string(),
          countryiso2: v.string(),
          formatted_address: v.pipe(
            v.string(),
            v.description('Address formatted for intelligent analysis by google maps'),
          ),
          latitude: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          locality: v.string(),
          longitude: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          postal_code: v.string(),
          route: v.string(),
          route2: v.string(),
          street_number: v.string(),
          sublocality: v.string(),
        }),
      ),
    }),
  ),
)
export const LimitParamsSchema = resolver(
  v.pipe(
    v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 10000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(10000),
      ),
      '10',
    ),
    v.metadata({ default: 10 }),
  ),
)
export const OffsetParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({ type: 'integer', minimum: 0 }),
    v.transform((input) => Number(input)),
    v.number(),
    v.safeInteger(),
    v.minValue(0),
  ),
)
export const OrderParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.partial(v.object({ direction: v.picklist(['asc', 'desc']), name: v.string() }))),
  ),
)
export const RelationshipParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => (input === 'null' ? null : input)),
    v.nullable(v.object({})),
  ),
)
export const SearchParamsSchema = resolver(v.string())

export const AlwaysAllowedSecurityScheme = { scheme: 'basic', type: 'http' }
export const ApiKeySecurityScheme = { scheme: 'bearer', type: 'http' }
export const IsAdminSecurityScheme = { scheme: 'basic', type: 'http' }
