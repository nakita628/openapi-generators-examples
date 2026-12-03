import { resolver } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const EstablishmentIdentitySchema = Schema.Struct({
  emails: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
    ),
  ),
  id: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'The identifier of the establishment can be absent if the data comes from the INSEE database. In this case, it is not editable',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Establishment name' })),
  nic: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isPattern(/\/^[0-9]{5}$\/i/))).annotate({
      description: 'Establishment number (french NIC)',
    }),
  ),
  phones: Schema.optionalKey(Schema.Array(Schema.String)),
  place: Schema.optionalKey(
    Schema.Struct({
      administrative_area_level1: Schema.optionalKey(Schema.String),
      administrative_area_level2: Schema.optionalKey(Schema.String),
      administrative_area_level3: Schema.optionalKey(Schema.String),
      country: Schema.optionalKey(Schema.String),
      countryiso2: Schema.optionalKey(Schema.String),
      formatted_address: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'When obtaining data, the formatted address is automatically composed from the other properties of the object. When updating data, the formatted address can be used to automatically hydrate the other properties from Google Maps',
        }),
      ),
      id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      latitude: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      locality: Schema.optionalKey(Schema.String),
      longitude: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      postal_code: Schema.optionalKey(Schema.String),
      route: Schema.optionalKey(Schema.String),
      route2: Schema.optionalKey(Schema.String),
      street_number: Schema.optionalKey(Schema.String),
      sublocality: Schema.optionalKey(Schema.String),
    }),
  ),
})
  .annotate({ description: 'A card for an establishment contact informations' })
  .annotate({ identifier: 'EstablishmentIdentity' })

export type EstablishmentIdentity = Schema.Schema.Type<typeof EstablishmentIdentitySchema>

export const PersonIdentitySchema = Schema.Struct({
  civility: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Civility is the lastname prefix' }),
  ),
  establishments: Schema.optionalKey(Schema.Array(EstablishmentIdentitySchema)),
  firstname: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  image: Schema.optionalKey(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  lastname: Schema.optionalKey(Schema.String),
  metadata: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.Unknown))),
}).annotate({ identifier: 'PersonIdentity' })

export type PersonIdentity = Schema.Schema.Type<typeof PersonIdentitySchema>

export const UserSchema = (() => {
  const M0 = PersonIdentitySchema
  const M1 = Schema.Struct({
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ readOnly: true }),
    ),
    email: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      ).annotate({ description: 'Email used as login', readOnly: true }),
    ),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
    last_access_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ readOnly: true }),
    ),
    metadata: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.Unknown))),
    password: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 8, {
          expected: 'a string of at least 8 characters',
        }),
      ).annotate({ writeOnly: true }),
    ),
    password_is_undefined: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
    updated_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ readOnly: true }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'User' })

export type User = Schema.Schema.Type<typeof UserSchema>

export const OrganizationIdentitySchema = Schema.Struct({
  billing_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Company name for billing' }),
  ),
  capital: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Capital in cents' }),
  ),
  closeaccounting_period: Schema.optionalKey(Schema.String),
  code_naf: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/\/^[0-9]{4}[a-z]$\/i/)).annotate({
      description: 'French NAF Code',
    }),
  ),
  country_iso2: Schema.optionalKey(Schema.String),
  dissolution_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  establishments: Schema.optionalKey(
    Schema.Array(EstablishmentIdentitySchema).annotate({
      description:
        'List of contact establishments. Some establishments come from the public database (INSEE), they cannot be edited and have no ID',
    }),
  ),
  founding_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  founding_location: Schema.optionalKey(Schema.String),
  greffe: Schema.optionalKey(
    Schema.String.annotate({ description: 'French. Tribunal de commerce' }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  legal_form: Schema.optionalKey(Schema.String),
  logo: Schema.optionalKey(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Company name visible on the app' }),
  ),
  national_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Unique National Id, format by country. **In France : [0-9]{9} with last number as security key.**',
    }),
  ),
  number_of_employees: Schema.optionalKey(Schema.String),
  rcs: Schema.optionalKey(
    Schema.String.annotate({ description: 'French. Registre du Commerce et des Sociétés' }),
  ),
  slogan: Schema.optionalKey(Schema.String.annotate({ description: 'Free variable' })),
  tax_id: Schema.optionalKey(Schema.String.annotate({ description: 'International Tax Id' })),
  vat_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'European VAT Id. **In France : FR [0-9]{2} [0-9]{9}**',
    }),
  ),
  vat_system: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'OrganizationIdentity' })

export type OrganizationIdentity = Schema.Schema.Type<typeof OrganizationIdentitySchema>

export const PolicyProfileSchema = Schema.Struct({
  description: Schema.optionalKey(Schema.String),
  homepage: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  name: Schema.optionalKey(Schema.String),
  restricted: Schema.optionalKey(Schema.Boolean),
  rights: Schema.optionalKey(Schema.Array(Schema.String).annotate({ description: 'Routes list' })),
  visible: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'PolicyProfile' })

export type PolicyProfile = Schema.Schema.Type<typeof PolicyProfileSchema>

export const SubscriptionSchema = Schema.Struct({
  access_level: Schema.optionalKey(
    Schema.Literals(['full', 'start', 'pro', 'restricted']).annotate({ readOnly: true }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  payment_card: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  payment_failed_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  period_ending_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  period_remaining_days: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  period_starting_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  plan_color: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  plan_name: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  status: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  stripe_customer_id: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  stripe_plan_id: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  stripe_subscription_id: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
}).annotate({ identifier: 'Subscription' })

export type Subscription = Schema.Schema.Type<typeof SubscriptionSchema>

type AppType = {
  admin?: Schema.Schema.Type<typeof UserSchema>
  config?: readonly { [key: string]: unknown }[]
  hostname_alias?: string | null
  id?: number
  last_access_at?: string
  last_user?: Schema.Schema.Type<typeof UserSchema>
  organization?: Schema.Schema.Type<typeof SinaoOrganizationSchema>
  policies?: readonly Schema.Schema.Type<typeof UserPolicySchema>[]
  subscription?: Schema.Schema.Type<typeof SubscriptionSchema>
  url?: string
}

export const AppSchema: Schema.Codec<AppType, unknown> = Schema.Struct({
  admin: Schema.optionalKey(UserSchema),
  config: Schema.optionalKey(Schema.Array(Schema.Unknown)),
  hostname_alias: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
        ),
      ),
    ).annotate({
      description: 'Specific hostname for this app. To use default URI, null this param',
    }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  last_access_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  last_user: Schema.optionalKey(UserSchema),
  organization: Schema.optionalKey(Schema.suspend(() => SinaoOrganizationSchema)),
  policies: Schema.optionalKey(Schema.Array(Schema.suspend(() => UserPolicySchema))),
  subscription: Schema.optionalKey(SubscriptionSchema),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'URI to this app. Can be overwrited by hostname_alias param',
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'App' })

export type App = Schema.Schema.Type<typeof AppSchema>

type SinaoOrganizationType = Schema.Schema.Type<typeof OrganizationIdentitySchema> & {
  app?: Schema.Schema.Type<typeof AppSchema>
}

export const SinaoOrganizationSchema: Schema.Codec<SinaoOrganizationType, unknown> = (() => {
  const M0 = OrganizationIdentitySchema
  const M1 = Schema.Struct({ app: Schema.optionalKey(Schema.suspend(() => AppSchema)) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'SinaoOrganization' })

export type SinaoOrganization = Schema.Schema.Type<typeof SinaoOrganizationSchema>

type UserPolicyType = {
  app?: Schema.Schema.Type<typeof AppSchema>
  policy_profile?: Schema.Schema.Type<typeof PolicyProfileSchema>
  user?: Schema.Schema.Type<typeof UserSchema>
}

export const UserPolicySchema: Schema.Codec<UserPolicyType, unknown> = Schema.Struct({
  app: Schema.optionalKey(Schema.suspend(() => AppSchema)),
  policy_profile: Schema.optionalKey(PolicyProfileSchema),
  user: Schema.optionalKey(UserSchema),
}).annotate({ identifier: 'UserPolicy' })

export type UserPolicy = Schema.Schema.Type<typeof UserPolicySchema>

export const AccessInvitationSchema = Schema.Struct({
  app: Schema.optionalKey(AppSchema),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  profile: Schema.optionalKey(PolicyProfileSchema),
  recipient_user: Schema.optionalKey(UserSchema),
  sender_user: Schema.optionalKey(UserSchema),
  used_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  validity: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
}).annotate({ identifier: 'AccessInvitation' })

export type AccessInvitation = Schema.Schema.Type<typeof AccessInvitationSchema>

export const AccountSchema = Schema.Struct({
  accounting_number: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(Schema.String),
  editable: Schema.optionalKey(Schema.Boolean),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  is_associate: Schema.optionalKey(Schema.Boolean),
  is_cashflow: Schema.optionalKey(Schema.Boolean),
  is_purchase: Schema.optionalKey(Schema.Boolean),
  is_sales: Schema.optionalKey(Schema.Boolean),
  is_various: Schema.optionalKey(Schema.Boolean),
  journalcode: Schema.optionalKey(Schema.String),
  keywords: Schema.optionalKey(Schema.String.annotate({ description: 'keywords comma separated' })),
  name: Schema.optionalKey(Schema.String),
  need_charge: Schema.optionalKey(Schema.Boolean),
  need_employee: Schema.optionalKey(Schema.Boolean),
  need_invoice: Schema.optionalKey(Schema.Boolean),
  technical_name: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'Account' })

export type Account = Schema.Schema.Type<typeof AccountSchema>

export const AccountCategorySchema = Schema.Struct({
  description: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  name: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'AccountCategory' })

export type AccountCategory = Schema.Schema.Type<typeof AccountCategorySchema>

export const ApiResponseSchema = Schema.Struct({
  code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  message: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'ApiResponse' })

export type ApiResponse = Schema.Schema.Type<typeof ApiResponseSchema>

export const AttachmentSchema = Schema.Struct({
  attachable_id: Schema.optionalKey(Schema.String),
  attachable_type: Schema.optionalKey(Schema.String),
  file_url: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  name: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'Attachment' })

export type Attachment = Schema.Schema.Type<typeof AttachmentSchema>

export const BalanceSchema = Schema.Struct({
  completed: Schema.optionalKey(Schema.Boolean),
  due: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Initial balance total due' }),
  ),
  meaning: Schema.optionalKey(Schema.Literals(['completed', 'remaining', 'overpaid'])),
  paid: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  remaining: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'Balance' })

export type Balance = Schema.Schema.Type<typeof BalanceSchema>

export const BankDetailsSchema = Schema.Struct({
  bic: Schema.optionalKey(Schema.String),
  iban: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  name: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'BankDetails' })

export type BankDetails = Schema.Schema.Type<typeof BankDetailsSchema>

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

export const CashflowSourceSchema: Schema.Codec<CashflowSourceType, unknown> = Schema.Struct({
  account_type: Schema.optionalKey(Schema.String),
  balance_amount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  disabled: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  identifiant: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  parent_cashflow_source: Schema.optionalKey(Schema.suspend(() => CashflowSourceSchema)),
  status: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.String),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
}).annotate({ identifier: 'CashflowSource' })

export type CashflowSource = Schema.Schema.Type<typeof CashflowSourceSchema>

export const ContactOrganizationSchema = OrganizationIdentitySchema

export type ContactOrganization = Schema.Schema.Type<typeof ContactOrganizationSchema>

export const ContactPersonSchema = PersonIdentitySchema

export type ContactPerson = Schema.Schema.Type<typeof ContactPersonSchema>

export const ExportEntitySchema = Schema.Struct({
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  entries_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  period_end: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  period_start: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  status: Schema.optionalKey(Schema.String),
  total_credit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  total_debit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
}).annotate({ identifier: 'ExportEntity' })

export type ExportEntity = Schema.Schema.Type<typeof ExportEntitySchema>

export const ExportFileSchema = Schema.Struct({
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  downloaded_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  entries_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  file_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  file_url: Schema.optionalKey(Schema.String),
  format: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  period_end: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  period_start: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  status: Schema.optionalKey(Schema.String),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
}).annotate({ identifier: 'ExportFile' })

export type ExportFile = Schema.Schema.Type<typeof ExportFileSchema>

type ProductType = {
  accounting_number?: string
  amount_accurately?: number
  category?: Schema.Schema.Type<typeof ProductCategorySchema>
  currency?: string
  description?: string
  id?: number
  image?: string | string
  intangible?: boolean
  lifetime?: number
  metadata?: readonly { [key: string]: unknown }[] | null
  name?: string
  quantity_name?: string
  reference?: string
  tags?: readonly string[]
  unity?: string
  vat_percent?: number
}

export const ProductSchema: Schema.Codec<ProductType, unknown> = Schema.Struct({
  accounting_number: Schema.optionalKey(Schema.String),
  amount_accurately: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Price without taxes in milli-cents',
    }),
  ),
  category: Schema.optionalKey(Schema.suspend(() => ProductCategorySchema)),
  currency: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  image: Schema.optionalKey(
    Schema.Union([
      Schema.instanceOf(File),
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
    ]),
  ),
  intangible: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Is a service or a product ?' }),
  ),
  lifetime: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Product life time in seconds' }),
  ),
  metadata: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.Unknown))),
  name: Schema.optionalKey(Schema.String),
  quantity_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of the quantity: days, liters, m2, m3...' }),
  ),
  reference: Schema.optionalKey(Schema.String),
  tags: Schema.optionalKey(Schema.Array(Schema.String)),
  unity: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unity, hours, days, meters, liters..' }),
  ),
  vat_percent: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'VAT rate in cents' }),
  ),
}).annotate({ identifier: 'Product' })

export type Product = Schema.Schema.Type<typeof ProductSchema>

type ProductCategoryType = {
  id?: number
  image?: string | string
  name?: string
  parent?: ProductCategoryType
  products?: Schema.Schema.Type<typeof ProductSchema>
}

export const ProductCategorySchema: Schema.Codec<ProductCategoryType, unknown> = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  image: Schema.optionalKey(
    Schema.Union([
      Schema.instanceOf(File),
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
    ]),
  ),
  name: Schema.optionalKey(Schema.String),
  parent: Schema.optionalKey(Schema.suspend(() => ProductCategorySchema)),
  products: Schema.optionalKey(Schema.suspend(() => ProductSchema)),
}).annotate({ identifier: 'ProductCategory' })

export type ProductCategory = Schema.Schema.Type<typeof ProductCategorySchema>

export const PurchaseSchema = Schema.Struct({
  account: Schema.optionalKey(AccountSchema),
  accounted_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date on which the accounting entries were generated' }),
  ),
  amount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Amount without taxes in cents' }),
  ),
  amount_net_foreign_currency: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Amount without taxes in cents',
      readOnly: true,
    }),
  ),
  amount_tax: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Amount of taxes in cents' }),
  ),
  balance: Schema.optionalKey(BalanceSchema),
  billed_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date of invoice' }),
  ),
  comment: Schema.optionalKey(Schema.String.annotate({ description: 'free field' })),
  completed_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Date on which the account, supplier, amount and billed_at fields were completed',
    }),
  ),
  foreign_currency: Schema.optionalKey(
    Schema.String.annotate({ description: 'Amount of taxes in cents', readOnly: true }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  is_late: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'The payment deadline has passed and full payment has not been received',
    }),
  ),
  md5: Schema.optionalKey(
    Schema.String.annotate({ description: 'Md5 hash of the initial file sent' }),
  ),
  paid_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date on which the invoice was fully paid' }),
  ),
  payment_account_number: Schema.optionalKey(
    Schema.String.annotate({ description: 'Payment Account number' }),
  ),
  payment_deadline_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Payment deadline' }),
  ),
  payment_iban: Schema.optionalKey(Schema.String.annotate({ description: 'Payment IBAN' })),
  payment_routing_number: Schema.optionalKey(
    Schema.String.annotate({ description: 'Payment Routing number' }),
  ),
  payment_swift: Schema.optionalKey(Schema.String.annotate({ description: 'Payment SWIFT' })),
  picture: Schema.optionalKey(Schema.String.annotate({ description: 'Purchase picture' })),
  status: Schema.optionalKey(Schema.Literals(['new', 'completed', 'paid'])),
  supplier: Schema.optionalKey(ContactOrganizationSchema),
  supplier_name: Schema.optionalKey(Schema.String),
  tags: Schema.optionalKey(Schema.Array(Schema.String)),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name visible on the accounting entries of the purchase',
    }),
  ),
  vat_detail: Schema.optionalKey(Schema.Struct({}).annotate({ description: 'VAT breakdown' })),
  vat_repayment: Schema.optionalKey(
    Schema.Literals(['payment', 'billing']).annotate({
      description:
        'In France, depending on the type of purchase (product or service), VAT is not payable at the same time. VAT on products is due on the date of the invoice, while VAT on services is due on the date of payment thereof',
    }),
  ),
  will_be_late_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Date the payment will be late. Is `false` if payment has been made',
    }),
  ),
}).annotate({ identifier: 'Purchase' })

export type Purchase = Schema.Schema.Type<typeof PurchaseSchema>

type InvoiceType = Schema.Schema.Type<typeof SalesDocumentContractSchema> & {
  avoid_of?: InvoiceType
  delivered_at?: string | null
  downpayments?: readonly InvoiceType[]
  invoice_of?: Schema.Schema.Type<typeof QuoteSchema>
  paid_at?: string
  payment_methods?: string
  payment_period?: number
  related_recurring_invoice?: Schema.Schema.Type<typeof RecurringInvoiceSchema>
  sepa_direct_debit_exported_at?: string | null
  status?: 'draft' | 'final' | 'paid'
}

export const InvoiceSchema: Schema.Codec<InvoiceType, unknown> = (() => {
  const M0 = Schema.suspend(() => SalesDocumentContractSchema)
  const M1 = Schema.Struct({
    avoid_of: Schema.optionalKey(Schema.suspend(() => InvoiceSchema)),
    delivered_at: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    downpayments: Schema.optionalKey(Schema.Array(Schema.suspend(() => InvoiceSchema))),
    invoice_of: Schema.optionalKey(Schema.suspend(() => QuoteSchema)),
    paid_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    payment_methods: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Accepted methods of payment for this invoice. Methods comma separated',
      }),
    ),
    payment_period: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'Days count before considere this invoice as late',
      }),
    ),
    related_recurring_invoice: Schema.optionalKey(Schema.suspend(() => RecurringInvoiceSchema)),
    sepa_direct_debit_exported_at: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    status: Schema.optionalKey(Schema.Literals(['draft', 'final', 'paid'])),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'Invoice' })

export type Invoice = Schema.Schema.Type<typeof InvoiceSchema>

type SalesDocumentContractType = {
  attachments?: readonly string[]
  author?: Schema.Schema.Type<typeof UserSchema>
  balance?: Schema.Schema.Type<typeof BalanceSchema>
  bank_detail?: Schema.Schema.Type<typeof BankDetailsSchema>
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
  content?: readonly Schema.Schema.Type<typeof SalesLineSchema>[]
  currency?: string
  customer?:
    | Schema.Schema.Type<typeof ContactPersonSchema>
    | Schema.Schema.Type<typeof ContactOrganizationSchema>
  discount?: { amount?: number; name?: string; percent?: number; value?: number }
  downpayment_request?: { amount?: number; percent?: number }
  email_sent_at?: string | null
  id?: number
  imported_at?: string | null
  legal_notice?: string
  metadata?: readonly { [key: string]: unknown }[] | null
  note?: string | null
  number?: string
  reference?: string
  tags?: readonly { [key: string]: unknown }[]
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
      by_account?: readonly { [key: string]: unknown }[]
      by_vat?: readonly { [key: string]: unknown }[]
      total?: number
    }
    taxes?: {
      total?: number
      vat?: {
        by_account?: readonly { [key: string]: unknown }[]
        by_vat?: readonly { [key: string]: unknown }[]
        total?: number
      }
    }
  }
  validated_at?: string | null
  vat_exemption?: { article?: string; exempted?: boolean; reason?: string }
  written_at?: string
}

export const SalesDocumentContractSchema: Schema.Codec<SalesDocumentContractType, unknown> =
  Schema.Struct({
    attachments: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
    ),
    author: Schema.optionalKey(UserSchema),
    balance: Schema.optionalKey(BalanceSchema),
    bank_detail: Schema.optionalKey(BankDetailsSchema),
    columns: Schema.optionalKey(
      Schema.Struct({
        amount: Schema.optionalKey(Schema.String),
        designation: Schema.optionalKey(Schema.String),
        discount: Schema.optionalKey(Schema.String),
        due: Schema.optionalKey(Schema.String),
        info_total_quantity: Schema.optionalKey(Schema.String),
        quantity: Schema.optionalKey(Schema.String),
        quantity_name: Schema.optionalKey(Schema.String),
        subtotal: Schema.optionalKey(Schema.String),
        vat_percent: Schema.optionalKey(Schema.String),
      }).annotate({ description: 'Columns titles. Remove or NULL a property to hide a column' }),
    ),
    contact_infos: Schema.optionalKey(
      Schema.Struct({
        address: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Customer addresss (street number and address) obtained from customer object or set manually',
          }),
        ),
        address2: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Customer address subline obtained from customer object or set manually',
          }),
        ),
        details: Schema.optionalKey(Schema.String),
        id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        location: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Customer address location (city, postal code and country) obtained from customer object or set manually',
          }),
        ),
        name: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Customer name obtained from customer object or set manually',
          }),
        ),
        type: Schema.optionalKey(Schema.Literals(['organization', 'person'])),
      }),
    ),
    content: Schema.optionalKey(Schema.Array(Schema.suspend(() => SalesLineSchema))),
    currency: Schema.optionalKey(Schema.String),
    customer: Schema.optionalKey(Schema.Union([ContactPersonSchema, ContactOrganizationSchema])),
    discount: Schema.optionalKey(
      Schema.Struct({
        amount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        name: Schema.optionalKey(Schema.String),
        percent: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        value: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Value calculated by amount and percent',
          }),
        ),
      }),
    ),
    downpayment_request: Schema.optionalKey(
      Schema.Struct({
        amount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        percent: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      }).annotate({
        description:
          'Amount of deposit required on the quote. On an invoice, this deposit represents a cash advance to be deducted from the payment but not from the amount of the invoice',
      }),
    ),
    email_sent_at: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    imported_at: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    legal_notice: Schema.optionalKey(Schema.String.annotate({ description: 'Legal mentions' })),
    metadata: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.Unknown))),
    note: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Private note' }),
    ),
    number: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
    reference: Schema.optionalKey(
      Schema.String.annotate({ description: 'Free variable not display in document' }),
    ),
    tags: Schema.optionalKey(Schema.Array(Schema.Unknown)),
    third_account: Schema.optionalKey(
      Schema.Struct({
        address: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Third account addresss (street number and address) obtained from customer object or set manually',
          }),
        ),
        id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        location: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Third account address location (city, postal code and country) obtained from customer object or set manually',
          }),
        ),
        name: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Third account name obtained from customer object or set manually',
          }),
        ),
        type: Schema.optionalKey(Schema.Literals(['organization', 'person'])),
      }),
    ),
    title: Schema.optionalKey(Schema.String),
    totals: Schema.optionalKey(
      Schema.Struct({
        due: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        subtotal: Schema.optionalKey(
          Schema.Struct({
            by_account: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
            by_vat: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
            total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          }),
        ),
        taxes: Schema.optionalKey(
          Schema.Struct({
            total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            vat: Schema.optionalKey(
              Schema.Struct({
                by_account: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                by_vat: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              }),
            ),
          }),
        ),
      }),
    ),
    validated_at: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    vat_exemption: Schema.optionalKey(
      Schema.Struct({
        article: Schema.optionalKey(Schema.String),
        exempted: Schema.optionalKey(Schema.Boolean),
        reason: Schema.optionalKey(Schema.String),
      }),
    ),
    written_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }).annotate({ identifier: 'SalesDocumentContract' })

export type SalesDocumentContract = Schema.Schema.Type<typeof SalesDocumentContractSchema>

type SalesLineType = {
  account?: { [key: string]: unknown }
  action?: 'sell' | 'rent'
  amount?: number
  amount_accurately?: number
  amount_with_taxes?: boolean
  detail?: string
  discount?: { amount?: number; percent?: number }
  document?: Schema.Schema.Type<typeof InvoiceSchema> | Schema.Schema.Type<typeof QuoteSchema>
  id?: number
  metadata?: readonly { [key: string]: unknown }[] | null
  product?: Schema.Schema.Type<typeof ProductSchema>
  quantity?: number
  stock?: Schema.Schema.Type<typeof ProductStockSchema>
  style?: { position?: number; section_id?: number; type?: 'section' | 'description' | 'product' }
  total_quantity?: string
  totals?: { due?: number; subtotal?: number; taxes?: number }
  unity?: string
  vat_percent?: number
}

export const SalesLineSchema: Schema.Codec<SalesLineType, unknown> = Schema.Struct({
  account: Schema.optionalKey(Schema.Struct({})),
  action: Schema.optionalKey(Schema.Literals(['sell', 'rent'])),
  amount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Price without taxes in cents' }),
  ),
  amount_accurately: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Price without taxes in cents + 3 decimales, example : 9899000 = 98,99€ || 1 = 0,00001€',
    }),
  ),
  amount_with_taxes: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Used when there is a difference of 1 cent when starting from the amount with taxes',
    }),
  ),
  detail: Schema.optionalKey(
    Schema.String.annotate({ description: 'Description of the product or service' }),
  ),
  discount: Schema.optionalKey(
    Schema.Struct({
      amount: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Use discount value for fix discount',
        }),
      ),
      percent: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Use discount percent for variable discount',
        }),
      ),
    }),
  ),
  document: Schema.optionalKey(
    Schema.Union([Schema.suspend(() => InvoiceSchema), Schema.suspend(() => QuoteSchema)]),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  metadata: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.Unknown))),
  product: Schema.optionalKey(ProductSchema),
  quantity: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Quantity of product or service' }),
  ),
  stock: Schema.optionalKey(Schema.suspend(() => ProductStockSchema)),
  style: Schema.optionalKey(
    Schema.Struct({
      position: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      section_id: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Section is an Order with a position like SectionId',
        }),
      ),
      type: Schema.optionalKey(Schema.Literals(['section', 'description', 'product'])),
    }),
  ),
  total_quantity: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Information about total quantity to sell, only for display',
    }),
  ),
  totals: Schema.optionalKey(
    Schema.Struct({
      due: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      subtotal: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      taxes: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    }),
  ),
  unity: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unity, hours, days, meters, liters..' }),
  ),
  vat_percent: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'VAT rate in cents' }),
  ),
}).annotate({ identifier: 'SalesLine' })

export type SalesLine = Schema.Schema.Type<typeof SalesLineSchema>

type QuoteType = Schema.Schema.Type<typeof SalesDocumentContractSchema> & {
  commercialvalidity_deadline?: string | null
  status?: 'draft' | 'waiting' | 'goodforagreement' | 'refused' | 'transformed' | 'deleted'
}

export const QuoteSchema: Schema.Codec<QuoteType, unknown> = (() => {
  const M0 = Schema.suspend(() => SalesDocumentContractSchema)
  const M1 = Schema.Struct({
    commercialvalidity_deadline: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    status: Schema.optionalKey(
      Schema.Literals([
        'draft',
        'waiting',
        'goodforagreement',
        'refused',
        'transformed',
        'deleted',
      ]),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'Quote' })

export type Quote = Schema.Schema.Type<typeof QuoteSchema>

type ProductStockType = {
  bar_code?: number
  cost_amount?: number
  entered_at?: number
  expired_at?: number
  id?: number
  initial_quantity?: number
  location?: number
  product?: Schema.Schema.Type<typeof ProductSchema>
  product_stocks_movements?: readonly Schema.Schema.Type<typeof ProductStocksMovementSchema>[]
  purchase?: Schema.Schema.Type<typeof PurchaseSchema>
  quantity_in?: number
  quantity_out?: number
  sales_lines?: readonly Schema.Schema.Type<typeof SalesLineSchema>[]
  use_duration?: number
}

export const ProductStockSchema: Schema.Codec<ProductStockType, unknown> = Schema.Struct({
  bar_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  cost_amount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  entered_at: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  expired_at: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  initial_quantity: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  location: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  product: Schema.optionalKey(ProductSchema),
  product_stocks_movements: Schema.optionalKey(
    Schema.Array(Schema.suspend(() => ProductStocksMovementSchema)),
  ),
  purchase: Schema.optionalKey(PurchaseSchema),
  quantity_in: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  quantity_out: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  sales_lines: Schema.optionalKey(Schema.Array(Schema.suspend(() => SalesLineSchema))),
  use_duration: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'ProductStock' })

export type ProductStock = Schema.Schema.Type<typeof ProductStockSchema>

type ProductStocksMovementType = {
  description?: string
  future_return_date?: string
  id?: number
  invoice?: Schema.Schema.Type<typeof InvoiceSchema>
  moved_at?: string
  product_stock?: Schema.Schema.Type<typeof ProductStockSchema>
  quantity?: number
  type?: 'buy' | 'sell' | 'back' | 'temporaryexit' | 'destruct'
  use_duration?: number
}

export const ProductStocksMovementSchema: Schema.Codec<ProductStocksMovementType, unknown> =
  Schema.Struct({
    description: Schema.optionalKey(Schema.String),
    future_return_date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
    invoice: Schema.optionalKey(Schema.suspend(() => InvoiceSchema)),
    moved_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    product_stock: Schema.optionalKey(Schema.suspend(() => ProductStockSchema)),
    quantity: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
    type: Schema.optionalKey(
      Schema.Literals(['buy', 'sell', 'back', 'temporaryexit', 'destruct']).annotate({
        readOnly: true,
      }),
    ),
    use_duration: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'Usage duration in seconds',
        readOnly: true,
      }),
    ),
  }).annotate({ identifier: 'ProductStocksMovement' })

export type ProductStocksMovement = Schema.Schema.Type<typeof ProductStocksMovementSchema>

type RecurringInvoiceType = Schema.Schema.Type<typeof SalesDocumentContractSchema> & {
  content?: readonly Schema.Schema.Type<typeof SalesLineSchema>[]
  discount?: number
  discount_end_at?: string | null
  discount_mode?: string
  discount_start_at?: string | null
  end_at?: string | null
  frequency_count?: number
  frequency_duration?: string
  id?: number
  next_invoice_at?: string | null
  orders_plan?: readonly { end_at?: string | null; model?: number }[]
  saving_status?: string
}

export const RecurringInvoiceSchema: Schema.Codec<RecurringInvoiceType, unknown> = (() => {
  const M0 = Schema.suspend(() => SalesDocumentContractSchema)
  const M1 = Schema.Struct({
    content: Schema.optionalKey(Schema.Array(Schema.suspend(() => SalesLineSchema))),
    discount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    discount_end_at: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    discount_mode: Schema.optionalKey(Schema.String),
    discount_start_at: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    end_at: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    frequency_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    frequency_duration: Schema.optionalKey(Schema.String),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    next_invoice_at: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    orders_plan: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          end_at: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          model: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    ),
    saving_status: Schema.optionalKey(Schema.String),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'RecurringInvoice' })

export type RecurringInvoice = Schema.Schema.Type<typeof RecurringInvoiceSchema>

export const JsonWebTokenSchema = Schema.Struct({
  access_token: Schema.optionalKey(Schema.String),
  expires_in: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  token_type: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'JsonWebToken' })

export type JsonWebToken = Schema.Schema.Type<typeof JsonWebTokenSchema>

export const TransactionSchema = Schema.Struct({
  amount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  author: Schema.optionalKey(UserSchema),
  cashflow_source: Schema.optionalKey(CashflowSourceSchema),
  contact: Schema.optionalKey(Schema.Union([ContactPersonSchema, ContactOrganizationSchema])),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  deleted_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  details: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  label: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  lettered_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  metadata: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.Unknown))),
  method: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  received_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
}).annotate({ identifier: 'Transaction' })

export type Transaction = Schema.Schema.Type<typeof TransactionSchema>

export const PaymentSchema = Schema.Struct({
  amount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  document: Schema.optionalKey(Schema.Union([InvoiceSchema, PurchaseSchema])),
  document_type: Schema.optionalKey(Schema.Literals(['sales', 'purchase'])),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  source: Schema.optionalKey(Schema.Literals(['bank', 'cashdesk', 'creditnote'])),
  transaction: Schema.optionalKey(TransactionSchema),
}).annotate({ identifier: 'Payment' })

export type Payment = Schema.Schema.Type<typeof PaymentSchema>

export const PurchaseLineSchema = Schema.Struct({
  account: Schema.optionalKey(AccountSchema),
  amount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  product: Schema.optionalKey(ProductSchema),
  title: Schema.optionalKey(Schema.String),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
}).annotate({ identifier: 'PurchaseLine' })

export type PurchaseLine = Schema.Schema.Type<typeof PurchaseLineSchema>

export const ReconciliationSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'transaction id' }),
  ),
  movements: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        amount: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'amount of the transaction',
          }),
        ),
        id: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: 'account id' }),
        ),
        type: Schema.optionalKey(Schema.Literal('account')),
      }),
    ),
  ),
  replace_all: Schema.optionalKey(Schema.Boolean),
  type: Schema.optionalKey(Schema.Literal('transaction')),
}).annotate({ identifier: 'Reconciliation' })

export type Reconciliation = Schema.Schema.Type<typeof ReconciliationSchema>

export const RelationshipSchema = Schema.Struct({
  accounting_infos: Schema.optionalKey(
    Schema.Struct({
      balance_initial_amount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      customer_id: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
      reference: Schema.optionalKey(Schema.NullOr(Schema.String)),
      supplier_id: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
    }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  importance_level: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  is_customer: Schema.optionalKey(Schema.Boolean),
  is_notifying: Schema.optionalKey(Schema.Boolean),
  is_prospect: Schema.optionalKey(Schema.Boolean),
  is_supplier: Schema.optionalKey(Schema.Boolean),
  metadata: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.Unknown))),
  note: Schema.optionalKey(Schema.NullOr(Schema.String)),
  rating: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
}).annotate({ identifier: 'Relationship' })

export type Relationship = Schema.Schema.Type<typeof RelationshipSchema>

export const RuleSchema = Schema.Struct({
  conditions: Schema.optionalKey(
    Schema.Array(
      Schema.Array(Schema.String).annotate({ description: '[property, comparator, value]' }),
    ).annotate({ description: '[ [property, comparator, value], ... ]' }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  on_event: Schema.optionalKey(Schema.String),
  parameter: Schema.optionalKey(Schema.String),
  priority: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  value: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'Rule' })

export type Rule = Schema.Schema.Type<typeof RuleSchema>

export const SEPAMandateSchema = Schema.Struct({
  author: Schema.optionalKey(UserSchema),
  bic: Schema.optionalKey(Schema.String),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  customer: Schema.optionalKey(Schema.Union([ContactPersonSchema, ContactOrganizationSchema])),
  customer_name: Schema.optionalKey(Schema.String),
  electronic_signature: Schema.optionalKey(Schema.String),
  iban: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  is_first: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  last_debit_amount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  last_debit_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  last_debit_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  logs_sepa_direct_debits: Schema.optionalKey(Schema.String),
  mandate_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  old_mandate_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  signed_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
}).annotate({ identifier: 'SEPAMandate' })

export type SEPAMandate = Schema.Schema.Type<typeof SEPAMandateSchema>

export const SalesDocumentModelSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  json: Schema.optionalKey(Schema.Array(SalesLineSchema)),
  name: Schema.optionalKey(Schema.String),
  title: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'SalesDocumentModel' })

export type SalesDocumentModel = Schema.Schema.Type<typeof SalesDocumentModelSchema>

export const URSSAFMandateSchema = Schema.Struct({
  bic: Schema.optionalKey(Schema.String),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  iban: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
}).annotate({ identifier: 'URSSAFMandate' })

export type URSSAFMandate = Schema.Schema.Type<typeof URSSAFMandateSchema>

export const AppIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
      .pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      )
      .check(Schema.isInt()),
  ),
)
export const EstablishmentsParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(
        Schema.Array(
          Schema.Struct({
            email: Schema.optionalKey(Schema.String.annotate({ description: 'Add one email' })),
            emails: Schema.optionalKey(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(Schema.String)),
              ).annotate({ description: 'Replace all emails' }),
            ),
            name: Schema.optionalKey(Schema.String),
            nic: Schema.optionalKey(
              Schema.String.check(Schema.isPattern(/\/^[0-9]{5}$\/i/)).annotate({
                description: 'Establishment number (french NIC)',
              }),
            ),
            phone: Schema.optionalKey(Schema.String.annotate({ description: 'Add one phone' })),
            phones: Schema.optionalKey(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(Schema.String)),
              ).annotate({ description: 'Replace all phones' }),
            ),
            place: Schema.optionalKey(
              Schema.Struct({
                administrative_area_level1: Schema.optionalKey(Schema.String),
                administrative_area_level2: Schema.optionalKey(Schema.String),
                administrative_area_level3: Schema.optionalKey(Schema.String),
                country: Schema.optionalKey(Schema.String),
                countryiso2: Schema.optionalKey(Schema.String),
                formatted_address: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Address formatted for intelligent analysis by google maps',
                  }),
                ),
                latitude: Schema.optionalKey(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt()),
                ),
                locality: Schema.optionalKey(Schema.String),
                longitude: Schema.optionalKey(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt()),
                ),
                postal_code: Schema.optionalKey(Schema.String),
                route: Schema.optionalKey(Schema.String),
                route2: Schema.optionalKey(Schema.String),
                street_number: Schema.optionalKey(Schema.String),
                sublocality: Schema.optionalKey(Schema.String),
              }),
            ),
          }),
        ),
      ),
    ),
  ),
)
export const FiltersParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(
        Schema.Array(
          Schema.Struct({
            comparator: Schema.optionalKey(
              Schema.Literals(['=', '<', '>', '<=', '>=', '!=', 'LIKE', 'IN', 'REGEX']),
            ),
            name: Schema.optionalKey(Schema.String),
            value: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
    ),
  ),
)
export const HeadquartersParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Struct({
      email: Schema.optionalKey(Schema.String.annotate({ description: 'Add one email' })),
      emails: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ).annotate({ description: 'Replace all emails' }),
      ),
      name: Schema.optionalKey(Schema.String),
      nic: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/\/^[0-9]{5}$\/i/)).annotate({
          description: 'Establishment number (french NIC)',
        }),
      ),
      phone: Schema.optionalKey(Schema.String.annotate({ description: 'Add one phone' })),
      phones: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ).annotate({ description: 'Replace all phones' }),
      ),
      place: Schema.optionalKey(
        Schema.Struct({
          administrative_area_level1: Schema.optionalKey(Schema.String),
          administrative_area_level2: Schema.optionalKey(Schema.String),
          administrative_area_level3: Schema.optionalKey(Schema.String),
          country: Schema.optionalKey(Schema.String),
          countryiso2: Schema.optionalKey(Schema.String),
          formatted_address: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Address formatted for intelligent analysis by google maps',
            }),
          ),
          latitude: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          locality: Schema.optionalKey(Schema.String),
          longitude: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          postal_code: Schema.optionalKey(Schema.String),
          route: Schema.optionalKey(Schema.String),
          route2: Schema.optionalKey(Schema.String),
          street_number: Schema.optionalKey(Schema.String),
          sublocality: Schema.optionalKey(Schema.String),
        }),
      ),
    }),
  ),
)
export const LimitParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
      .pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      )
      .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(10000))
      .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
  ),
)
export const OffsetParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
      .pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      )
      .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  ),
)
export const OrderParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(
        Schema.Array(
          Schema.Struct({
            direction: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
            name: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
    ),
  ),
)
export const RelationshipParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === 'null' ? null : input),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(Schema.NullOr(Schema.Struct({}))),
    ),
  ),
)
export const SearchParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))

export const AlwaysAllowedSecurityScheme = { scheme: 'basic', type: 'http' }
export const ApiKeySecurityScheme = { scheme: 'bearer', type: 'http' }
export const IsAdminSecurityScheme = { scheme: 'basic', type: 'http' }
