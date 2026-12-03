import { resolver } from 'hono-openapi'
import { type, scope } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const EstablishmentIdentitySchema = type({
  'emails?': 'string.email[]',
  'id?': type('number.integer | null').describe(
    'The identifier of the establishment can be absent if the data comes from the INSEE database. In this case, it is not editable',
  ),
  'name?': type('string').describe('Establishment name'),
  'nic?': type(type('string').and(/\/^[0-9]{5}$\/i/))
    .or('null')
    .describe('Establishment number (french NIC)'),
  'phones?': 'string[]',
  'place?': type({
    'administrative_area_level1?': 'string',
    'administrative_area_level2?': 'string',
    'administrative_area_level3?': 'string',
    'country?': 'string',
    'countryiso2?': 'string',
    'formatted_address?': type('string').describe(
      'When obtaining data, the formatted address is automatically composed from the other properties of the object. When updating data, the formatted address can be used to automatically hydrate the other properties from Google Maps',
    ),
    'id?': 'number.integer',
    'latitude?': 'number.integer',
    'locality?': 'string',
    'longitude?': 'number.integer',
    'postal_code?': 'string',
    'route?': 'string',
    'route2?': 'string',
    'street_number?': 'string',
    'sublocality?': 'string',
  }),
})
  .describe('A card for an establishment contact informations')
  .configure({ ref: 'EstablishmentIdentity' })

export type EstablishmentIdentity = typeof EstablishmentIdentitySchema.infer

export const PersonIdentitySchema = type({
  'civility?': type('string | null').describe('Civility is the lastname prefix'),
  'establishments?': type(EstablishmentIdentitySchema).array(),
  'firstname?': 'string',
  'id?': 'number.integer',
  'image?': 'string.url',
  'lastname?': 'string',
  'metadata?': 'unknown[] | null',
}).configure({ ref: 'PersonIdentity' })

export type PersonIdentity = typeof PersonIdentitySchema.infer

export const UserSchema = type(PersonIdentitySchema)
  .and(
    type({
      'created_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'email?': type('string.email').describe('Email used as login'),
      'id?': 'number.integer',
      'last_access_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'metadata?': 'unknown[] | null',
      'password?': type('string').narrow(
        (data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'),
      ),
      'password_is_undefined?': 'boolean',
      'updated_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    }),
  )
  .configure({ ref: 'User' })

export type User = typeof UserSchema.infer

export const OrganizationIdentitySchema = type({
  'billing_name?': type('string').describe('Company name for billing'),
  'capital?': type('number.integer').describe('Capital in cents'),
  'closeaccounting_period?': 'string',
  'code_naf?': type('string')
    .and(/\/^[0-9]{4}[a-z]$\/i/)
    .describe('French NAF Code'),
  'country_iso2?': 'string',
  'dissolution_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'establishments?': type(EstablishmentIdentitySchema)
    .array()
    .describe(
      'List of contact establishments. Some establishments come from the public database (INSEE), they cannot be edited and have no ID',
    ),
  'founding_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'founding_location?': 'string',
  'greffe?': type('string').describe('French. Tribunal de commerce'),
  'id?': 'number.integer',
  'legal_form?': 'string',
  'logo?': 'string.url',
  'name?': type('string').describe('Company name visible on the app'),
  'national_id?': type('string').describe(
    'Unique National Id, format by country. **In France : [0-9]{9} with last number as security key.**',
  ),
  'number_of_employees?': 'string',
  'rcs?': type('string').describe('French. Registre du Commerce et des Sociétés'),
  'slogan?': type('string').describe('Free variable'),
  'tax_id?': type('string').describe('International Tax Id'),
  'vat_id?': type('string').describe('European VAT Id. **In France : FR [0-9]{2} [0-9]{9}**'),
  'vat_system?': 'string',
}).configure({ ref: 'OrganizationIdentity' })

export type OrganizationIdentity = typeof OrganizationIdentitySchema.infer

export const PolicyProfileSchema = type({
  'description?': 'string',
  'homepage?': 'string.url',
  'name?': 'string',
  'restricted?': 'boolean',
  'rights?': type('string[]').describe('Routes list'),
  'visible?': 'number.integer',
}).configure({ ref: 'PolicyProfile' })

export type PolicyProfile = typeof PolicyProfileSchema.infer

export const SubscriptionSchema = type({
  'access_level?': "'full' | 'start' | 'pro' | 'restricted'",
  'id?': 'number.integer',
  'payment_card?': 'string',
  'payment_failed_count?': 'number.integer',
  'period_ending_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'period_remaining_days?': 'number.integer',
  'period_starting_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'plan_color?': 'string',
  'plan_name?': 'string',
  'status?': 'string',
  'stripe_customer_id?': 'string',
  'stripe_plan_id?': 'string',
  'stripe_subscription_id?': 'string',
}).configure({ ref: 'Subscription' })

export type Subscription = typeof SubscriptionSchema.infer

export const AppSchema = scope({
  UserSchema: UserSchema,
  SubscriptionSchema: SubscriptionSchema,
  OrganizationIdentitySchema: OrganizationIdentitySchema,
  PolicyProfileSchema: PolicyProfileSchema,
  SinaoOrganizationSchema: ['OrganizationIdentitySchema', '&', { 'app?': 'AppSchema' }],
  UserPolicySchema: {
    'app?': 'AppSchema',
    'policy_profile?': 'PolicyProfileSchema',
    'user?': 'UserSchema',
  },
  AppSchema: {
    'admin?': 'UserSchema',
    'config?': 'unknown[]',
    'hostname_alias?': type(
      type(
        /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
      ),
    )
      .or('null')
      .describe('Specific hostname for this app. To use default URI, null this param'),
    'id?': 'number.integer',
    'last_access_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'last_user?': 'UserSchema',
    'organization?': 'SinaoOrganizationSchema',
    'policies?': 'UserPolicySchema[]',
    'subscription?': 'SubscriptionSchema',
    'url?': ['string.url', '@', 'URI to this app. Can be overwrited by hostname_alias param'],
  },
})
  .export()
  .AppSchema.configure({ ref: 'App' })

export type App = typeof AppSchema.infer

export const SinaoOrganizationSchema = scope({
  UserSchema: UserSchema,
  SubscriptionSchema: SubscriptionSchema,
  OrganizationIdentitySchema: OrganizationIdentitySchema,
  PolicyProfileSchema: PolicyProfileSchema,
  SinaoOrganizationSchema: ['OrganizationIdentitySchema', '&', { 'app?': 'AppSchema' }],
  UserPolicySchema: {
    'app?': 'AppSchema',
    'policy_profile?': 'PolicyProfileSchema',
    'user?': 'UserSchema',
  },
  AppSchema: {
    'admin?': 'UserSchema',
    'config?': 'unknown[]',
    'hostname_alias?': type(
      type(
        /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
      ),
    )
      .or('null')
      .describe('Specific hostname for this app. To use default URI, null this param'),
    'id?': 'number.integer',
    'last_access_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'last_user?': 'UserSchema',
    'organization?': 'SinaoOrganizationSchema',
    'policies?': 'UserPolicySchema[]',
    'subscription?': 'SubscriptionSchema',
    'url?': ['string.url', '@', 'URI to this app. Can be overwrited by hostname_alias param'],
  },
})
  .export()
  .SinaoOrganizationSchema.configure({ ref: 'SinaoOrganization' })

export type SinaoOrganization = typeof SinaoOrganizationSchema.infer

export const UserPolicySchema = scope({
  UserSchema: UserSchema,
  SubscriptionSchema: SubscriptionSchema,
  OrganizationIdentitySchema: OrganizationIdentitySchema,
  PolicyProfileSchema: PolicyProfileSchema,
  SinaoOrganizationSchema: ['OrganizationIdentitySchema', '&', { 'app?': 'AppSchema' }],
  UserPolicySchema: {
    'app?': 'AppSchema',
    'policy_profile?': 'PolicyProfileSchema',
    'user?': 'UserSchema',
  },
  AppSchema: {
    'admin?': 'UserSchema',
    'config?': 'unknown[]',
    'hostname_alias?': type(
      type(
        /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
      ),
    )
      .or('null')
      .describe('Specific hostname for this app. To use default URI, null this param'),
    'id?': 'number.integer',
    'last_access_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'last_user?': 'UserSchema',
    'organization?': 'SinaoOrganizationSchema',
    'policies?': 'UserPolicySchema[]',
    'subscription?': 'SubscriptionSchema',
    'url?': ['string.url', '@', 'URI to this app. Can be overwrited by hostname_alias param'],
  },
})
  .export()
  .UserPolicySchema.configure({ ref: 'UserPolicy' })

export type UserPolicy = typeof UserPolicySchema.infer

export const AccessInvitationSchema = type({
  'app?': AppSchema,
  'id?': 'number.integer',
  'profile?': PolicyProfileSchema,
  'recipient_user?': UserSchema,
  'sender_user?': UserSchema,
  'used_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'validity?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).configure({ ref: 'AccessInvitation' })

export type AccessInvitation = typeof AccessInvitationSchema.infer

export const AccountSchema = type({
  'accounting_number?': 'string',
  'description?': 'string',
  'editable?': 'boolean',
  'id?': 'number.integer',
  'is_associate?': 'boolean',
  'is_cashflow?': 'boolean',
  'is_purchase?': 'boolean',
  'is_sales?': 'boolean',
  'is_various?': 'boolean',
  'journalcode?': 'string',
  'keywords?': type('string').describe('keywords comma separated'),
  'name?': 'string',
  'need_charge?': 'boolean',
  'need_employee?': 'boolean',
  'need_invoice?': 'boolean',
  'technical_name?': 'string',
}).configure({ ref: 'Account' })

export type Account = typeof AccountSchema.infer

export const AccountCategorySchema = type({
  'description?': 'string',
  'id?': 'number.integer',
  'name?': 'string',
  'type?': 'string',
}).configure({ ref: 'AccountCategory' })

export type AccountCategory = typeof AccountCategorySchema.infer

export const ApiResponseSchema = type({
  'code?': 'number.integer',
  'message?': 'string',
  'type?': 'string',
}).configure({ ref: 'ApiResponse' })

export type ApiResponse = typeof ApiResponseSchema.infer

export const AttachmentSchema = type({
  'attachable_id?': 'string',
  'attachable_type?': 'string',
  'file_url?': 'string',
  'id?': 'number.integer',
  'name?': 'string',
}).configure({ ref: 'Attachment' })

export type Attachment = typeof AttachmentSchema.infer

export const BalanceSchema = type({
  'completed?': 'boolean',
  'due?': type('number.integer').describe('Initial balance total due'),
  'meaning?': "'completed' | 'remaining' | 'overpaid'",
  'paid?': 'number.integer',
  'remaining?': 'number.integer',
}).configure({ ref: 'Balance' })

export type Balance = typeof BalanceSchema.infer

export const BankDetailsSchema = type({
  'bic?': 'string',
  'iban?': 'string',
  'id?': 'number.integer',
  'name?': 'string',
}).configure({ ref: 'BankDetails' })

export type BankDetails = typeof BankDetailsSchema.infer

export const CashflowSourceSchema = scope({
  CashflowSourceSchema: {
    'account_type?': 'string',
    'balance_amount?': 'number.integer',
    'created_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'disabled?': 'number.integer',
    'id?': 'number.integer',
    'identifiant?': 'string',
    'name?': 'string',
    'parent_cashflow_source?': 'CashflowSourceSchema',
    'status?': 'string',
    'type?': 'string',
    'updated_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  },
})
  .export()
  .CashflowSourceSchema.configure({ ref: 'CashflowSource' })

export type CashflowSource = typeof CashflowSourceSchema.infer

export const ContactOrganizationSchema = OrganizationIdentitySchema

export type ContactOrganization = typeof ContactOrganizationSchema.infer

export const ContactPersonSchema = PersonIdentitySchema

export type ContactPerson = typeof ContactPersonSchema.infer

export const ExportEntitySchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'entries_count?': 'number.integer',
  'id?': 'number.integer',
  'period_end?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'period_start?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'status?': 'string',
  'total_credit?': 'number.integer',
  'total_debit?': 'number.integer',
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).configure({ ref: 'ExportEntity' })

export type ExportEntity = typeof ExportEntitySchema.infer

export const ExportFileSchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'downloaded_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'entries_count?': 'number.integer',
  'file_size?': 'number.integer',
  'file_url?': 'string',
  'format?': 'string',
  'id?': 'number.integer',
  'period_end?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'period_start?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'status?': 'string',
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).configure({ ref: 'ExportFile' })

export type ExportFile = typeof ExportFileSchema.infer

export const ProductSchema = scope({
  ProductSchema: {
    'accounting_number?': 'string',
    'amount_accurately?': ['number.integer', '@', 'Price without taxes in milli-cents'],
    'category?': 'ProductCategorySchema',
    'currency?': 'string',
    'description?': 'string',
    'id?': 'number.integer',
    'image?': 'File | string.url',
    'intangible?': ['boolean', '@', 'Is a service or a product ?'],
    'lifetime?': ['number.integer', '@', 'Product life time in seconds'],
    'metadata?': 'unknown[] | null',
    'name?': 'string',
    'quantity_name?': ['string', '@', 'Name of the quantity: days, liters, m2, m3...'],
    'reference?': 'string',
    'tags?': 'string[]',
    'unity?': ['string', '@', 'Unity, hours, days, meters, liters..'],
    'vat_percent?': ['number.integer', '@', 'VAT rate in cents'],
  },
  ProductCategorySchema: {
    'id?': 'number.integer',
    'image?': 'File | string.url',
    'name?': 'string',
    'parent?': 'ProductCategorySchema',
    'products?': 'ProductSchema',
  },
})
  .export()
  .ProductSchema.configure({ ref: 'Product' })

export type Product = typeof ProductSchema.infer

export const ProductCategorySchema = scope({
  ProductSchema: {
    'accounting_number?': 'string',
    'amount_accurately?': ['number.integer', '@', 'Price without taxes in milli-cents'],
    'category?': 'ProductCategorySchema',
    'currency?': 'string',
    'description?': 'string',
    'id?': 'number.integer',
    'image?': 'File | string.url',
    'intangible?': ['boolean', '@', 'Is a service or a product ?'],
    'lifetime?': ['number.integer', '@', 'Product life time in seconds'],
    'metadata?': 'unknown[] | null',
    'name?': 'string',
    'quantity_name?': ['string', '@', 'Name of the quantity: days, liters, m2, m3...'],
    'reference?': 'string',
    'tags?': 'string[]',
    'unity?': ['string', '@', 'Unity, hours, days, meters, liters..'],
    'vat_percent?': ['number.integer', '@', 'VAT rate in cents'],
  },
  ProductCategorySchema: {
    'id?': 'number.integer',
    'image?': 'File | string.url',
    'name?': 'string',
    'parent?': 'ProductCategorySchema',
    'products?': 'ProductSchema',
  },
})
  .export()
  .ProductCategorySchema.configure({ ref: 'ProductCategory' })

export type ProductCategory = typeof ProductCategorySchema.infer

export const PurchaseSchema = type({
  'account?': AccountSchema,
  'accounted_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date on which the accounting entries were generated'),
  'amount?': type('number.integer').describe('Amount without taxes in cents'),
  'amount_net_foreign_currency?': type('number.integer').describe('Amount without taxes in cents'),
  'amount_tax?': type('number.integer').describe('Amount of taxes in cents'),
  'balance?': BalanceSchema,
  'billed_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date of invoice'),
  'comment?': type('string').describe('free field'),
  'completed_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date on which the account, supplier, amount and billed_at fields were completed'),
  'foreign_currency?': type('string').describe('Amount of taxes in cents'),
  'id?': 'number.integer',
  'is_late?': type('boolean').describe(
    'The payment deadline has passed and full payment has not been received',
  ),
  'md5?': type('string').describe('Md5 hash of the initial file sent'),
  'paid_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date on which the invoice was fully paid'),
  'payment_account_number?': type('string').describe('Payment Account number'),
  'payment_deadline_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Payment deadline'),
  'payment_iban?': type('string').describe('Payment IBAN'),
  'payment_routing_number?': type('string').describe('Payment Routing number'),
  'payment_swift?': type('string').describe('Payment SWIFT'),
  'picture?': type('string').describe('Purchase picture'),
  'status?': "'new' | 'completed' | 'paid'",
  'supplier?': ContactOrganizationSchema,
  'supplier_name?': 'string',
  'tags?': 'string[]',
  'title?': type('string').describe('Name visible on the accounting entries of the purchase'),
  'vat_detail?': type({}).describe('VAT breakdown'),
  'vat_repayment?': type("'payment' | 'billing'").describe(
    'In France, depending on the type of purchase (product or service), VAT is not payable at the same time. VAT on products is due on the date of the invoice, while VAT on services is due on the date of payment thereof',
  ),
  'will_be_late_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date the payment will be late. Is `false` if payment has been made'),
}).configure({ ref: 'Purchase' })

export type Purchase = typeof PurchaseSchema.infer

export const InvoiceSchema = scope({
  UserSchema: UserSchema,
  BalanceSchema: BalanceSchema,
  BankDetailsSchema: BankDetailsSchema,
  ContactPersonSchema: ContactPersonSchema,
  ContactOrganizationSchema: ContactOrganizationSchema,
  ProductSchema: ProductSchema,
  PurchaseSchema: PurchaseSchema,
  ProductStocksMovementSchema: {
    'description?': 'string',
    'future_return_date?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'id?': 'number.integer',
    'invoice?': 'InvoiceSchema',
    'moved_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'product_stock?': 'ProductStockSchema',
    'quantity?': 'number.integer',
    'type?': "'buy' | 'sell' | 'back' | 'temporaryexit' | 'destruct'",
    'use_duration?': ['number.integer', '@', 'Usage duration in seconds'],
  },
  ProductStockSchema: {
    'bar_code?': 'number.integer',
    'cost_amount?': 'number.integer',
    'entered_at?': 'number.integer',
    'expired_at?': 'number.integer',
    'id?': 'number.integer',
    'initial_quantity?': 'number.integer',
    'location?': 'number.integer',
    'product?': 'ProductSchema',
    'product_stocks_movements?': 'ProductStocksMovementSchema[]',
    'purchase?': 'PurchaseSchema',
    'quantity_in?': 'number.integer',
    'quantity_out?': 'number.integer',
    'sales_lines?': 'SalesLineSchema[]',
    'use_duration?': 'number.integer',
  },
  SalesLineSchema: {
    'account?': {},
    'action?': "'sell' | 'rent'",
    'amount?': ['number.integer', '@', 'Price without taxes in cents'],
    'amount_accurately?': [
      'number.integer',
      '@',
      'Price without taxes in cents + 3 decimales, example : 9899000 = 98,99€ || 1 = 0,00001€',
    ],
    'amount_with_taxes?': [
      'boolean',
      '@',
      'Used when there is a difference of 1 cent when starting from the amount with taxes',
    ],
    'detail?': ['string', '@', 'Description of the product or service'],
    'discount?': {
      'amount?': ['number.integer', '@', 'Use discount value for fix discount'],
      'percent?': ['number.integer', '@', 'Use discount percent for variable discount'],
    },
    'document?': 'InvoiceSchema | QuoteSchema',
    'id?': 'number.integer',
    'metadata?': 'unknown[] | null',
    'product?': 'ProductSchema',
    'quantity?': ['number', '@', 'Quantity of product or service'],
    'stock?': 'ProductStockSchema',
    'style?': {
      'position?': 'number.integer',
      'section_id?': ['number.integer', '@', 'Section is an Order with a position like SectionId'],
      'type?': "'section' | 'description' | 'product'",
    },
    'total_quantity?': [
      'string',
      '@',
      'Information about total quantity to sell, only for display',
    ],
    'totals?': {
      'due?': 'number.integer',
      'subtotal?': 'number.integer',
      'taxes?': 'number.integer',
    },
    'unity?': ['string', '@', 'Unity, hours, days, meters, liters..'],
    'vat_percent?': ['number.integer', '@', 'VAT rate in cents'],
  },
  SalesDocumentContractSchema: {
    'attachments?': 'string.url[]',
    'author?': 'UserSchema',
    'balance?': 'BalanceSchema',
    'bank_detail?': 'BankDetailsSchema',
    'columns?': [
      {
        'amount?': 'string',
        'designation?': 'string',
        'discount?': 'string',
        'due?': 'string',
        'info_total_quantity?': 'string',
        'quantity?': 'string',
        'quantity_name?': 'string',
        'subtotal?': 'string',
        'vat_percent?': 'string',
      },
      '@',
      'Columns titles. Remove or NULL a property to hide a column',
    ],
    'contact_infos?': {
      'address?': [
        'string',
        '@',
        'Customer addresss (street number and address) obtained from customer object or set manually',
      ],
      'address2?': [
        'string',
        '@',
        'Customer address subline obtained from customer object or set manually',
      ],
      'details?': 'string',
      'id?': 'number.integer',
      'location?': [
        'string',
        '@',
        'Customer address location (city, postal code and country) obtained from customer object or set manually',
      ],
      'name?': ['string', '@', 'Customer name obtained from customer object or set manually'],
      'type?': "'organization' | 'person'",
    },
    'content?': 'SalesLineSchema[]',
    'currency?': 'string',
    'customer?': 'ContactPersonSchema | ContactOrganizationSchema',
    'discount?': {
      'amount?': 'number.integer',
      'name?': 'string',
      'percent?': 'number.integer',
      'value?': ['number.integer', '@', 'Value calculated by amount and percent'],
    },
    'downpayment_request?': [
      { 'amount?': 'number.integer', 'percent?': 'number.integer' },
      '@',
      'Amount of deposit required on the quote. On an invoice, this deposit represents a cash advance to be deducted from the payment but not from the amount of the invoice',
    ],
    'email_sent_at?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).or('null'),
    'id?': 'number.integer',
    'imported_at?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).or('null'),
    'legal_notice?': ['string', '@', 'Legal mentions'],
    'metadata?': 'unknown[] | null',
    'note?': ['string | null', '@', 'Private note'],
    'number?': 'string',
    'reference?': ['string', '@', 'Free variable not display in document'],
    'tags?': 'unknown[]',
    'third_account?': {
      'address?': [
        'string',
        '@',
        'Third account addresss (street number and address) obtained from customer object or set manually',
      ],
      'id?': 'number.integer',
      'location?': [
        'string',
        '@',
        'Third account address location (city, postal code and country) obtained from customer object or set manually',
      ],
      'name?': ['string', '@', 'Third account name obtained from customer object or set manually'],
      'type?': "'organization' | 'person'",
    },
    'title?': 'string',
    'totals?': {
      'due?': 'number.integer',
      'subtotal?': { 'by_account?': [{}, '[]'], 'by_vat?': [{}, '[]'], 'total?': 'number.integer' },
      'taxes?': {
        'total?': 'number.integer',
        'vat?': { 'by_account?': [{}, '[]'], 'by_vat?': [{}, '[]'], 'total?': 'number.integer' },
      },
    },
    'validated_at?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).or('null'),
    'vat_exemption?': { 'article?': 'string', 'exempted?': 'boolean', 'reason?': 'string' },
    'written_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  },
  QuoteSchema: [
    'SalesDocumentContractSchema',
    '&',
    {
      'commercialvalidity_deadline?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'status?': "'draft' | 'waiting' | 'goodforagreement' | 'refused' | 'transformed' | 'deleted'",
    },
  ],
  RecurringInvoiceSchema: [
    'SalesDocumentContractSchema',
    '&',
    {
      'content?': 'SalesLineSchema[]',
      'discount?': 'number.integer',
      'discount_end_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'discount_mode?': 'string',
      'discount_start_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'end_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'frequency_count?': 'number.integer',
      'frequency_duration?': 'string',
      'id?': 'number.integer',
      'next_invoice_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'orders_plan?': [
        {
          'end_at?': type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).or('null'),
          'model?': 'number.integer',
        },
        '[]',
      ],
      'saving_status?': 'string',
    },
  ],
  InvoiceSchema: [
    'SalesDocumentContractSchema',
    '&',
    {
      'avoid_of?': 'InvoiceSchema',
      'delivered_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'downpayments?': 'InvoiceSchema[]',
      'invoice_of?': 'QuoteSchema',
      'paid_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'payment_methods?': [
        'string',
        '@',
        'Accepted methods of payment for this invoice. Methods comma separated',
      ],
      'payment_period?': [
        'number.integer',
        '@',
        'Days count before considere this invoice as late',
      ],
      'related_recurring_invoice?': 'RecurringInvoiceSchema',
      'sepa_direct_debit_exported_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'status?': "'draft' | 'final' | 'paid'",
    },
  ],
})
  .export()
  .InvoiceSchema.configure({ ref: 'Invoice' })

export type Invoice = typeof InvoiceSchema.infer

export const SalesDocumentContractSchema = scope({
  UserSchema: UserSchema,
  BalanceSchema: BalanceSchema,
  BankDetailsSchema: BankDetailsSchema,
  ContactPersonSchema: ContactPersonSchema,
  ContactOrganizationSchema: ContactOrganizationSchema,
  ProductSchema: ProductSchema,
  PurchaseSchema: PurchaseSchema,
  ProductStocksMovementSchema: {
    'description?': 'string',
    'future_return_date?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'id?': 'number.integer',
    'invoice?': 'InvoiceSchema',
    'moved_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'product_stock?': 'ProductStockSchema',
    'quantity?': 'number.integer',
    'type?': "'buy' | 'sell' | 'back' | 'temporaryexit' | 'destruct'",
    'use_duration?': ['number.integer', '@', 'Usage duration in seconds'],
  },
  ProductStockSchema: {
    'bar_code?': 'number.integer',
    'cost_amount?': 'number.integer',
    'entered_at?': 'number.integer',
    'expired_at?': 'number.integer',
    'id?': 'number.integer',
    'initial_quantity?': 'number.integer',
    'location?': 'number.integer',
    'product?': 'ProductSchema',
    'product_stocks_movements?': 'ProductStocksMovementSchema[]',
    'purchase?': 'PurchaseSchema',
    'quantity_in?': 'number.integer',
    'quantity_out?': 'number.integer',
    'sales_lines?': 'SalesLineSchema[]',
    'use_duration?': 'number.integer',
  },
  SalesLineSchema: {
    'account?': {},
    'action?': "'sell' | 'rent'",
    'amount?': ['number.integer', '@', 'Price without taxes in cents'],
    'amount_accurately?': [
      'number.integer',
      '@',
      'Price without taxes in cents + 3 decimales, example : 9899000 = 98,99€ || 1 = 0,00001€',
    ],
    'amount_with_taxes?': [
      'boolean',
      '@',
      'Used when there is a difference of 1 cent when starting from the amount with taxes',
    ],
    'detail?': ['string', '@', 'Description of the product or service'],
    'discount?': {
      'amount?': ['number.integer', '@', 'Use discount value for fix discount'],
      'percent?': ['number.integer', '@', 'Use discount percent for variable discount'],
    },
    'document?': 'InvoiceSchema | QuoteSchema',
    'id?': 'number.integer',
    'metadata?': 'unknown[] | null',
    'product?': 'ProductSchema',
    'quantity?': ['number', '@', 'Quantity of product or service'],
    'stock?': 'ProductStockSchema',
    'style?': {
      'position?': 'number.integer',
      'section_id?': ['number.integer', '@', 'Section is an Order with a position like SectionId'],
      'type?': "'section' | 'description' | 'product'",
    },
    'total_quantity?': [
      'string',
      '@',
      'Information about total quantity to sell, only for display',
    ],
    'totals?': {
      'due?': 'number.integer',
      'subtotal?': 'number.integer',
      'taxes?': 'number.integer',
    },
    'unity?': ['string', '@', 'Unity, hours, days, meters, liters..'],
    'vat_percent?': ['number.integer', '@', 'VAT rate in cents'],
  },
  SalesDocumentContractSchema: {
    'attachments?': 'string.url[]',
    'author?': 'UserSchema',
    'balance?': 'BalanceSchema',
    'bank_detail?': 'BankDetailsSchema',
    'columns?': [
      {
        'amount?': 'string',
        'designation?': 'string',
        'discount?': 'string',
        'due?': 'string',
        'info_total_quantity?': 'string',
        'quantity?': 'string',
        'quantity_name?': 'string',
        'subtotal?': 'string',
        'vat_percent?': 'string',
      },
      '@',
      'Columns titles. Remove or NULL a property to hide a column',
    ],
    'contact_infos?': {
      'address?': [
        'string',
        '@',
        'Customer addresss (street number and address) obtained from customer object or set manually',
      ],
      'address2?': [
        'string',
        '@',
        'Customer address subline obtained from customer object or set manually',
      ],
      'details?': 'string',
      'id?': 'number.integer',
      'location?': [
        'string',
        '@',
        'Customer address location (city, postal code and country) obtained from customer object or set manually',
      ],
      'name?': ['string', '@', 'Customer name obtained from customer object or set manually'],
      'type?': "'organization' | 'person'",
    },
    'content?': 'SalesLineSchema[]',
    'currency?': 'string',
    'customer?': 'ContactPersonSchema | ContactOrganizationSchema',
    'discount?': {
      'amount?': 'number.integer',
      'name?': 'string',
      'percent?': 'number.integer',
      'value?': ['number.integer', '@', 'Value calculated by amount and percent'],
    },
    'downpayment_request?': [
      { 'amount?': 'number.integer', 'percent?': 'number.integer' },
      '@',
      'Amount of deposit required on the quote. On an invoice, this deposit represents a cash advance to be deducted from the payment but not from the amount of the invoice',
    ],
    'email_sent_at?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).or('null'),
    'id?': 'number.integer',
    'imported_at?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).or('null'),
    'legal_notice?': ['string', '@', 'Legal mentions'],
    'metadata?': 'unknown[] | null',
    'note?': ['string | null', '@', 'Private note'],
    'number?': 'string',
    'reference?': ['string', '@', 'Free variable not display in document'],
    'tags?': 'unknown[]',
    'third_account?': {
      'address?': [
        'string',
        '@',
        'Third account addresss (street number and address) obtained from customer object or set manually',
      ],
      'id?': 'number.integer',
      'location?': [
        'string',
        '@',
        'Third account address location (city, postal code and country) obtained from customer object or set manually',
      ],
      'name?': ['string', '@', 'Third account name obtained from customer object or set manually'],
      'type?': "'organization' | 'person'",
    },
    'title?': 'string',
    'totals?': {
      'due?': 'number.integer',
      'subtotal?': { 'by_account?': [{}, '[]'], 'by_vat?': [{}, '[]'], 'total?': 'number.integer' },
      'taxes?': {
        'total?': 'number.integer',
        'vat?': { 'by_account?': [{}, '[]'], 'by_vat?': [{}, '[]'], 'total?': 'number.integer' },
      },
    },
    'validated_at?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).or('null'),
    'vat_exemption?': { 'article?': 'string', 'exempted?': 'boolean', 'reason?': 'string' },
    'written_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  },
  QuoteSchema: [
    'SalesDocumentContractSchema',
    '&',
    {
      'commercialvalidity_deadline?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'status?': "'draft' | 'waiting' | 'goodforagreement' | 'refused' | 'transformed' | 'deleted'",
    },
  ],
  RecurringInvoiceSchema: [
    'SalesDocumentContractSchema',
    '&',
    {
      'content?': 'SalesLineSchema[]',
      'discount?': 'number.integer',
      'discount_end_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'discount_mode?': 'string',
      'discount_start_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'end_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'frequency_count?': 'number.integer',
      'frequency_duration?': 'string',
      'id?': 'number.integer',
      'next_invoice_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'orders_plan?': [
        {
          'end_at?': type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).or('null'),
          'model?': 'number.integer',
        },
        '[]',
      ],
      'saving_status?': 'string',
    },
  ],
  InvoiceSchema: [
    'SalesDocumentContractSchema',
    '&',
    {
      'avoid_of?': 'InvoiceSchema',
      'delivered_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'downpayments?': 'InvoiceSchema[]',
      'invoice_of?': 'QuoteSchema',
      'paid_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'payment_methods?': [
        'string',
        '@',
        'Accepted methods of payment for this invoice. Methods comma separated',
      ],
      'payment_period?': [
        'number.integer',
        '@',
        'Days count before considere this invoice as late',
      ],
      'related_recurring_invoice?': 'RecurringInvoiceSchema',
      'sepa_direct_debit_exported_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'status?': "'draft' | 'final' | 'paid'",
    },
  ],
})
  .export()
  .SalesDocumentContractSchema.configure({ ref: 'SalesDocumentContract' })

export type SalesDocumentContract = typeof SalesDocumentContractSchema.infer

export const SalesLineSchema = scope({
  UserSchema: UserSchema,
  BalanceSchema: BalanceSchema,
  BankDetailsSchema: BankDetailsSchema,
  ContactPersonSchema: ContactPersonSchema,
  ContactOrganizationSchema: ContactOrganizationSchema,
  ProductSchema: ProductSchema,
  PurchaseSchema: PurchaseSchema,
  ProductStocksMovementSchema: {
    'description?': 'string',
    'future_return_date?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'id?': 'number.integer',
    'invoice?': 'InvoiceSchema',
    'moved_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'product_stock?': 'ProductStockSchema',
    'quantity?': 'number.integer',
    'type?': "'buy' | 'sell' | 'back' | 'temporaryexit' | 'destruct'",
    'use_duration?': ['number.integer', '@', 'Usage duration in seconds'],
  },
  ProductStockSchema: {
    'bar_code?': 'number.integer',
    'cost_amount?': 'number.integer',
    'entered_at?': 'number.integer',
    'expired_at?': 'number.integer',
    'id?': 'number.integer',
    'initial_quantity?': 'number.integer',
    'location?': 'number.integer',
    'product?': 'ProductSchema',
    'product_stocks_movements?': 'ProductStocksMovementSchema[]',
    'purchase?': 'PurchaseSchema',
    'quantity_in?': 'number.integer',
    'quantity_out?': 'number.integer',
    'sales_lines?': 'SalesLineSchema[]',
    'use_duration?': 'number.integer',
  },
  SalesLineSchema: {
    'account?': {},
    'action?': "'sell' | 'rent'",
    'amount?': ['number.integer', '@', 'Price without taxes in cents'],
    'amount_accurately?': [
      'number.integer',
      '@',
      'Price without taxes in cents + 3 decimales, example : 9899000 = 98,99€ || 1 = 0,00001€',
    ],
    'amount_with_taxes?': [
      'boolean',
      '@',
      'Used when there is a difference of 1 cent when starting from the amount with taxes',
    ],
    'detail?': ['string', '@', 'Description of the product or service'],
    'discount?': {
      'amount?': ['number.integer', '@', 'Use discount value for fix discount'],
      'percent?': ['number.integer', '@', 'Use discount percent for variable discount'],
    },
    'document?': 'InvoiceSchema | QuoteSchema',
    'id?': 'number.integer',
    'metadata?': 'unknown[] | null',
    'product?': 'ProductSchema',
    'quantity?': ['number', '@', 'Quantity of product or service'],
    'stock?': 'ProductStockSchema',
    'style?': {
      'position?': 'number.integer',
      'section_id?': ['number.integer', '@', 'Section is an Order with a position like SectionId'],
      'type?': "'section' | 'description' | 'product'",
    },
    'total_quantity?': [
      'string',
      '@',
      'Information about total quantity to sell, only for display',
    ],
    'totals?': {
      'due?': 'number.integer',
      'subtotal?': 'number.integer',
      'taxes?': 'number.integer',
    },
    'unity?': ['string', '@', 'Unity, hours, days, meters, liters..'],
    'vat_percent?': ['number.integer', '@', 'VAT rate in cents'],
  },
  SalesDocumentContractSchema: {
    'attachments?': 'string.url[]',
    'author?': 'UserSchema',
    'balance?': 'BalanceSchema',
    'bank_detail?': 'BankDetailsSchema',
    'columns?': [
      {
        'amount?': 'string',
        'designation?': 'string',
        'discount?': 'string',
        'due?': 'string',
        'info_total_quantity?': 'string',
        'quantity?': 'string',
        'quantity_name?': 'string',
        'subtotal?': 'string',
        'vat_percent?': 'string',
      },
      '@',
      'Columns titles. Remove or NULL a property to hide a column',
    ],
    'contact_infos?': {
      'address?': [
        'string',
        '@',
        'Customer addresss (street number and address) obtained from customer object or set manually',
      ],
      'address2?': [
        'string',
        '@',
        'Customer address subline obtained from customer object or set manually',
      ],
      'details?': 'string',
      'id?': 'number.integer',
      'location?': [
        'string',
        '@',
        'Customer address location (city, postal code and country) obtained from customer object or set manually',
      ],
      'name?': ['string', '@', 'Customer name obtained from customer object or set manually'],
      'type?': "'organization' | 'person'",
    },
    'content?': 'SalesLineSchema[]',
    'currency?': 'string',
    'customer?': 'ContactPersonSchema | ContactOrganizationSchema',
    'discount?': {
      'amount?': 'number.integer',
      'name?': 'string',
      'percent?': 'number.integer',
      'value?': ['number.integer', '@', 'Value calculated by amount and percent'],
    },
    'downpayment_request?': [
      { 'amount?': 'number.integer', 'percent?': 'number.integer' },
      '@',
      'Amount of deposit required on the quote. On an invoice, this deposit represents a cash advance to be deducted from the payment but not from the amount of the invoice',
    ],
    'email_sent_at?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).or('null'),
    'id?': 'number.integer',
    'imported_at?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).or('null'),
    'legal_notice?': ['string', '@', 'Legal mentions'],
    'metadata?': 'unknown[] | null',
    'note?': ['string | null', '@', 'Private note'],
    'number?': 'string',
    'reference?': ['string', '@', 'Free variable not display in document'],
    'tags?': 'unknown[]',
    'third_account?': {
      'address?': [
        'string',
        '@',
        'Third account addresss (street number and address) obtained from customer object or set manually',
      ],
      'id?': 'number.integer',
      'location?': [
        'string',
        '@',
        'Third account address location (city, postal code and country) obtained from customer object or set manually',
      ],
      'name?': ['string', '@', 'Third account name obtained from customer object or set manually'],
      'type?': "'organization' | 'person'",
    },
    'title?': 'string',
    'totals?': {
      'due?': 'number.integer',
      'subtotal?': { 'by_account?': [{}, '[]'], 'by_vat?': [{}, '[]'], 'total?': 'number.integer' },
      'taxes?': {
        'total?': 'number.integer',
        'vat?': { 'by_account?': [{}, '[]'], 'by_vat?': [{}, '[]'], 'total?': 'number.integer' },
      },
    },
    'validated_at?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).or('null'),
    'vat_exemption?': { 'article?': 'string', 'exempted?': 'boolean', 'reason?': 'string' },
    'written_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  },
  QuoteSchema: [
    'SalesDocumentContractSchema',
    '&',
    {
      'commercialvalidity_deadline?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'status?': "'draft' | 'waiting' | 'goodforagreement' | 'refused' | 'transformed' | 'deleted'",
    },
  ],
  RecurringInvoiceSchema: [
    'SalesDocumentContractSchema',
    '&',
    {
      'content?': 'SalesLineSchema[]',
      'discount?': 'number.integer',
      'discount_end_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'discount_mode?': 'string',
      'discount_start_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'end_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'frequency_count?': 'number.integer',
      'frequency_duration?': 'string',
      'id?': 'number.integer',
      'next_invoice_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'orders_plan?': [
        {
          'end_at?': type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).or('null'),
          'model?': 'number.integer',
        },
        '[]',
      ],
      'saving_status?': 'string',
    },
  ],
  InvoiceSchema: [
    'SalesDocumentContractSchema',
    '&',
    {
      'avoid_of?': 'InvoiceSchema',
      'delivered_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'downpayments?': 'InvoiceSchema[]',
      'invoice_of?': 'QuoteSchema',
      'paid_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'payment_methods?': [
        'string',
        '@',
        'Accepted methods of payment for this invoice. Methods comma separated',
      ],
      'payment_period?': [
        'number.integer',
        '@',
        'Days count before considere this invoice as late',
      ],
      'related_recurring_invoice?': 'RecurringInvoiceSchema',
      'sepa_direct_debit_exported_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'status?': "'draft' | 'final' | 'paid'",
    },
  ],
})
  .export()
  .SalesLineSchema.configure({ ref: 'SalesLine' })

export type SalesLine = typeof SalesLineSchema.infer

export const QuoteSchema = scope({
  UserSchema: UserSchema,
  BalanceSchema: BalanceSchema,
  BankDetailsSchema: BankDetailsSchema,
  ContactPersonSchema: ContactPersonSchema,
  ContactOrganizationSchema: ContactOrganizationSchema,
  ProductSchema: ProductSchema,
  PurchaseSchema: PurchaseSchema,
  ProductStocksMovementSchema: {
    'description?': 'string',
    'future_return_date?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'id?': 'number.integer',
    'invoice?': 'InvoiceSchema',
    'moved_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'product_stock?': 'ProductStockSchema',
    'quantity?': 'number.integer',
    'type?': "'buy' | 'sell' | 'back' | 'temporaryexit' | 'destruct'",
    'use_duration?': ['number.integer', '@', 'Usage duration in seconds'],
  },
  ProductStockSchema: {
    'bar_code?': 'number.integer',
    'cost_amount?': 'number.integer',
    'entered_at?': 'number.integer',
    'expired_at?': 'number.integer',
    'id?': 'number.integer',
    'initial_quantity?': 'number.integer',
    'location?': 'number.integer',
    'product?': 'ProductSchema',
    'product_stocks_movements?': 'ProductStocksMovementSchema[]',
    'purchase?': 'PurchaseSchema',
    'quantity_in?': 'number.integer',
    'quantity_out?': 'number.integer',
    'sales_lines?': 'SalesLineSchema[]',
    'use_duration?': 'number.integer',
  },
  SalesLineSchema: {
    'account?': {},
    'action?': "'sell' | 'rent'",
    'amount?': ['number.integer', '@', 'Price without taxes in cents'],
    'amount_accurately?': [
      'number.integer',
      '@',
      'Price without taxes in cents + 3 decimales, example : 9899000 = 98,99€ || 1 = 0,00001€',
    ],
    'amount_with_taxes?': [
      'boolean',
      '@',
      'Used when there is a difference of 1 cent when starting from the amount with taxes',
    ],
    'detail?': ['string', '@', 'Description of the product or service'],
    'discount?': {
      'amount?': ['number.integer', '@', 'Use discount value for fix discount'],
      'percent?': ['number.integer', '@', 'Use discount percent for variable discount'],
    },
    'document?': 'InvoiceSchema | QuoteSchema',
    'id?': 'number.integer',
    'metadata?': 'unknown[] | null',
    'product?': 'ProductSchema',
    'quantity?': ['number', '@', 'Quantity of product or service'],
    'stock?': 'ProductStockSchema',
    'style?': {
      'position?': 'number.integer',
      'section_id?': ['number.integer', '@', 'Section is an Order with a position like SectionId'],
      'type?': "'section' | 'description' | 'product'",
    },
    'total_quantity?': [
      'string',
      '@',
      'Information about total quantity to sell, only for display',
    ],
    'totals?': {
      'due?': 'number.integer',
      'subtotal?': 'number.integer',
      'taxes?': 'number.integer',
    },
    'unity?': ['string', '@', 'Unity, hours, days, meters, liters..'],
    'vat_percent?': ['number.integer', '@', 'VAT rate in cents'],
  },
  SalesDocumentContractSchema: {
    'attachments?': 'string.url[]',
    'author?': 'UserSchema',
    'balance?': 'BalanceSchema',
    'bank_detail?': 'BankDetailsSchema',
    'columns?': [
      {
        'amount?': 'string',
        'designation?': 'string',
        'discount?': 'string',
        'due?': 'string',
        'info_total_quantity?': 'string',
        'quantity?': 'string',
        'quantity_name?': 'string',
        'subtotal?': 'string',
        'vat_percent?': 'string',
      },
      '@',
      'Columns titles. Remove or NULL a property to hide a column',
    ],
    'contact_infos?': {
      'address?': [
        'string',
        '@',
        'Customer addresss (street number and address) obtained from customer object or set manually',
      ],
      'address2?': [
        'string',
        '@',
        'Customer address subline obtained from customer object or set manually',
      ],
      'details?': 'string',
      'id?': 'number.integer',
      'location?': [
        'string',
        '@',
        'Customer address location (city, postal code and country) obtained from customer object or set manually',
      ],
      'name?': ['string', '@', 'Customer name obtained from customer object or set manually'],
      'type?': "'organization' | 'person'",
    },
    'content?': 'SalesLineSchema[]',
    'currency?': 'string',
    'customer?': 'ContactPersonSchema | ContactOrganizationSchema',
    'discount?': {
      'amount?': 'number.integer',
      'name?': 'string',
      'percent?': 'number.integer',
      'value?': ['number.integer', '@', 'Value calculated by amount and percent'],
    },
    'downpayment_request?': [
      { 'amount?': 'number.integer', 'percent?': 'number.integer' },
      '@',
      'Amount of deposit required on the quote. On an invoice, this deposit represents a cash advance to be deducted from the payment but not from the amount of the invoice',
    ],
    'email_sent_at?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).or('null'),
    'id?': 'number.integer',
    'imported_at?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).or('null'),
    'legal_notice?': ['string', '@', 'Legal mentions'],
    'metadata?': 'unknown[] | null',
    'note?': ['string | null', '@', 'Private note'],
    'number?': 'string',
    'reference?': ['string', '@', 'Free variable not display in document'],
    'tags?': 'unknown[]',
    'third_account?': {
      'address?': [
        'string',
        '@',
        'Third account addresss (street number and address) obtained from customer object or set manually',
      ],
      'id?': 'number.integer',
      'location?': [
        'string',
        '@',
        'Third account address location (city, postal code and country) obtained from customer object or set manually',
      ],
      'name?': ['string', '@', 'Third account name obtained from customer object or set manually'],
      'type?': "'organization' | 'person'",
    },
    'title?': 'string',
    'totals?': {
      'due?': 'number.integer',
      'subtotal?': { 'by_account?': [{}, '[]'], 'by_vat?': [{}, '[]'], 'total?': 'number.integer' },
      'taxes?': {
        'total?': 'number.integer',
        'vat?': { 'by_account?': [{}, '[]'], 'by_vat?': [{}, '[]'], 'total?': 'number.integer' },
      },
    },
    'validated_at?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).or('null'),
    'vat_exemption?': { 'article?': 'string', 'exempted?': 'boolean', 'reason?': 'string' },
    'written_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  },
  QuoteSchema: [
    'SalesDocumentContractSchema',
    '&',
    {
      'commercialvalidity_deadline?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'status?': "'draft' | 'waiting' | 'goodforagreement' | 'refused' | 'transformed' | 'deleted'",
    },
  ],
  RecurringInvoiceSchema: [
    'SalesDocumentContractSchema',
    '&',
    {
      'content?': 'SalesLineSchema[]',
      'discount?': 'number.integer',
      'discount_end_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'discount_mode?': 'string',
      'discount_start_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'end_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'frequency_count?': 'number.integer',
      'frequency_duration?': 'string',
      'id?': 'number.integer',
      'next_invoice_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'orders_plan?': [
        {
          'end_at?': type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).or('null'),
          'model?': 'number.integer',
        },
        '[]',
      ],
      'saving_status?': 'string',
    },
  ],
  InvoiceSchema: [
    'SalesDocumentContractSchema',
    '&',
    {
      'avoid_of?': 'InvoiceSchema',
      'delivered_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'downpayments?': 'InvoiceSchema[]',
      'invoice_of?': 'QuoteSchema',
      'paid_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'payment_methods?': [
        'string',
        '@',
        'Accepted methods of payment for this invoice. Methods comma separated',
      ],
      'payment_period?': [
        'number.integer',
        '@',
        'Days count before considere this invoice as late',
      ],
      'related_recurring_invoice?': 'RecurringInvoiceSchema',
      'sepa_direct_debit_exported_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'status?': "'draft' | 'final' | 'paid'",
    },
  ],
})
  .export()
  .QuoteSchema.configure({ ref: 'Quote' })

export type Quote = typeof QuoteSchema.infer

export const ProductStockSchema = scope({
  UserSchema: UserSchema,
  BalanceSchema: BalanceSchema,
  BankDetailsSchema: BankDetailsSchema,
  ContactPersonSchema: ContactPersonSchema,
  ContactOrganizationSchema: ContactOrganizationSchema,
  ProductSchema: ProductSchema,
  PurchaseSchema: PurchaseSchema,
  ProductStocksMovementSchema: {
    'description?': 'string',
    'future_return_date?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'id?': 'number.integer',
    'invoice?': 'InvoiceSchema',
    'moved_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'product_stock?': 'ProductStockSchema',
    'quantity?': 'number.integer',
    'type?': "'buy' | 'sell' | 'back' | 'temporaryexit' | 'destruct'",
    'use_duration?': ['number.integer', '@', 'Usage duration in seconds'],
  },
  ProductStockSchema: {
    'bar_code?': 'number.integer',
    'cost_amount?': 'number.integer',
    'entered_at?': 'number.integer',
    'expired_at?': 'number.integer',
    'id?': 'number.integer',
    'initial_quantity?': 'number.integer',
    'location?': 'number.integer',
    'product?': 'ProductSchema',
    'product_stocks_movements?': 'ProductStocksMovementSchema[]',
    'purchase?': 'PurchaseSchema',
    'quantity_in?': 'number.integer',
    'quantity_out?': 'number.integer',
    'sales_lines?': 'SalesLineSchema[]',
    'use_duration?': 'number.integer',
  },
  SalesLineSchema: {
    'account?': {},
    'action?': "'sell' | 'rent'",
    'amount?': ['number.integer', '@', 'Price without taxes in cents'],
    'amount_accurately?': [
      'number.integer',
      '@',
      'Price without taxes in cents + 3 decimales, example : 9899000 = 98,99€ || 1 = 0,00001€',
    ],
    'amount_with_taxes?': [
      'boolean',
      '@',
      'Used when there is a difference of 1 cent when starting from the amount with taxes',
    ],
    'detail?': ['string', '@', 'Description of the product or service'],
    'discount?': {
      'amount?': ['number.integer', '@', 'Use discount value for fix discount'],
      'percent?': ['number.integer', '@', 'Use discount percent for variable discount'],
    },
    'document?': 'InvoiceSchema | QuoteSchema',
    'id?': 'number.integer',
    'metadata?': 'unknown[] | null',
    'product?': 'ProductSchema',
    'quantity?': ['number', '@', 'Quantity of product or service'],
    'stock?': 'ProductStockSchema',
    'style?': {
      'position?': 'number.integer',
      'section_id?': ['number.integer', '@', 'Section is an Order with a position like SectionId'],
      'type?': "'section' | 'description' | 'product'",
    },
    'total_quantity?': [
      'string',
      '@',
      'Information about total quantity to sell, only for display',
    ],
    'totals?': {
      'due?': 'number.integer',
      'subtotal?': 'number.integer',
      'taxes?': 'number.integer',
    },
    'unity?': ['string', '@', 'Unity, hours, days, meters, liters..'],
    'vat_percent?': ['number.integer', '@', 'VAT rate in cents'],
  },
  SalesDocumentContractSchema: {
    'attachments?': 'string.url[]',
    'author?': 'UserSchema',
    'balance?': 'BalanceSchema',
    'bank_detail?': 'BankDetailsSchema',
    'columns?': [
      {
        'amount?': 'string',
        'designation?': 'string',
        'discount?': 'string',
        'due?': 'string',
        'info_total_quantity?': 'string',
        'quantity?': 'string',
        'quantity_name?': 'string',
        'subtotal?': 'string',
        'vat_percent?': 'string',
      },
      '@',
      'Columns titles. Remove or NULL a property to hide a column',
    ],
    'contact_infos?': {
      'address?': [
        'string',
        '@',
        'Customer addresss (street number and address) obtained from customer object or set manually',
      ],
      'address2?': [
        'string',
        '@',
        'Customer address subline obtained from customer object or set manually',
      ],
      'details?': 'string',
      'id?': 'number.integer',
      'location?': [
        'string',
        '@',
        'Customer address location (city, postal code and country) obtained from customer object or set manually',
      ],
      'name?': ['string', '@', 'Customer name obtained from customer object or set manually'],
      'type?': "'organization' | 'person'",
    },
    'content?': 'SalesLineSchema[]',
    'currency?': 'string',
    'customer?': 'ContactPersonSchema | ContactOrganizationSchema',
    'discount?': {
      'amount?': 'number.integer',
      'name?': 'string',
      'percent?': 'number.integer',
      'value?': ['number.integer', '@', 'Value calculated by amount and percent'],
    },
    'downpayment_request?': [
      { 'amount?': 'number.integer', 'percent?': 'number.integer' },
      '@',
      'Amount of deposit required on the quote. On an invoice, this deposit represents a cash advance to be deducted from the payment but not from the amount of the invoice',
    ],
    'email_sent_at?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).or('null'),
    'id?': 'number.integer',
    'imported_at?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).or('null'),
    'legal_notice?': ['string', '@', 'Legal mentions'],
    'metadata?': 'unknown[] | null',
    'note?': ['string | null', '@', 'Private note'],
    'number?': 'string',
    'reference?': ['string', '@', 'Free variable not display in document'],
    'tags?': 'unknown[]',
    'third_account?': {
      'address?': [
        'string',
        '@',
        'Third account addresss (street number and address) obtained from customer object or set manually',
      ],
      'id?': 'number.integer',
      'location?': [
        'string',
        '@',
        'Third account address location (city, postal code and country) obtained from customer object or set manually',
      ],
      'name?': ['string', '@', 'Third account name obtained from customer object or set manually'],
      'type?': "'organization' | 'person'",
    },
    'title?': 'string',
    'totals?': {
      'due?': 'number.integer',
      'subtotal?': { 'by_account?': [{}, '[]'], 'by_vat?': [{}, '[]'], 'total?': 'number.integer' },
      'taxes?': {
        'total?': 'number.integer',
        'vat?': { 'by_account?': [{}, '[]'], 'by_vat?': [{}, '[]'], 'total?': 'number.integer' },
      },
    },
    'validated_at?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).or('null'),
    'vat_exemption?': { 'article?': 'string', 'exempted?': 'boolean', 'reason?': 'string' },
    'written_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  },
  QuoteSchema: [
    'SalesDocumentContractSchema',
    '&',
    {
      'commercialvalidity_deadline?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'status?': "'draft' | 'waiting' | 'goodforagreement' | 'refused' | 'transformed' | 'deleted'",
    },
  ],
  RecurringInvoiceSchema: [
    'SalesDocumentContractSchema',
    '&',
    {
      'content?': 'SalesLineSchema[]',
      'discount?': 'number.integer',
      'discount_end_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'discount_mode?': 'string',
      'discount_start_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'end_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'frequency_count?': 'number.integer',
      'frequency_duration?': 'string',
      'id?': 'number.integer',
      'next_invoice_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'orders_plan?': [
        {
          'end_at?': type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).or('null'),
          'model?': 'number.integer',
        },
        '[]',
      ],
      'saving_status?': 'string',
    },
  ],
  InvoiceSchema: [
    'SalesDocumentContractSchema',
    '&',
    {
      'avoid_of?': 'InvoiceSchema',
      'delivered_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'downpayments?': 'InvoiceSchema[]',
      'invoice_of?': 'QuoteSchema',
      'paid_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'payment_methods?': [
        'string',
        '@',
        'Accepted methods of payment for this invoice. Methods comma separated',
      ],
      'payment_period?': [
        'number.integer',
        '@',
        'Days count before considere this invoice as late',
      ],
      'related_recurring_invoice?': 'RecurringInvoiceSchema',
      'sepa_direct_debit_exported_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'status?': "'draft' | 'final' | 'paid'",
    },
  ],
})
  .export()
  .ProductStockSchema.configure({ ref: 'ProductStock' })

export type ProductStock = typeof ProductStockSchema.infer

export const ProductStocksMovementSchema = scope({
  UserSchema: UserSchema,
  BalanceSchema: BalanceSchema,
  BankDetailsSchema: BankDetailsSchema,
  ContactPersonSchema: ContactPersonSchema,
  ContactOrganizationSchema: ContactOrganizationSchema,
  ProductSchema: ProductSchema,
  PurchaseSchema: PurchaseSchema,
  ProductStocksMovementSchema: {
    'description?': 'string',
    'future_return_date?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'id?': 'number.integer',
    'invoice?': 'InvoiceSchema',
    'moved_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'product_stock?': 'ProductStockSchema',
    'quantity?': 'number.integer',
    'type?': "'buy' | 'sell' | 'back' | 'temporaryexit' | 'destruct'",
    'use_duration?': ['number.integer', '@', 'Usage duration in seconds'],
  },
  ProductStockSchema: {
    'bar_code?': 'number.integer',
    'cost_amount?': 'number.integer',
    'entered_at?': 'number.integer',
    'expired_at?': 'number.integer',
    'id?': 'number.integer',
    'initial_quantity?': 'number.integer',
    'location?': 'number.integer',
    'product?': 'ProductSchema',
    'product_stocks_movements?': 'ProductStocksMovementSchema[]',
    'purchase?': 'PurchaseSchema',
    'quantity_in?': 'number.integer',
    'quantity_out?': 'number.integer',
    'sales_lines?': 'SalesLineSchema[]',
    'use_duration?': 'number.integer',
  },
  SalesLineSchema: {
    'account?': {},
    'action?': "'sell' | 'rent'",
    'amount?': ['number.integer', '@', 'Price without taxes in cents'],
    'amount_accurately?': [
      'number.integer',
      '@',
      'Price without taxes in cents + 3 decimales, example : 9899000 = 98,99€ || 1 = 0,00001€',
    ],
    'amount_with_taxes?': [
      'boolean',
      '@',
      'Used when there is a difference of 1 cent when starting from the amount with taxes',
    ],
    'detail?': ['string', '@', 'Description of the product or service'],
    'discount?': {
      'amount?': ['number.integer', '@', 'Use discount value for fix discount'],
      'percent?': ['number.integer', '@', 'Use discount percent for variable discount'],
    },
    'document?': 'InvoiceSchema | QuoteSchema',
    'id?': 'number.integer',
    'metadata?': 'unknown[] | null',
    'product?': 'ProductSchema',
    'quantity?': ['number', '@', 'Quantity of product or service'],
    'stock?': 'ProductStockSchema',
    'style?': {
      'position?': 'number.integer',
      'section_id?': ['number.integer', '@', 'Section is an Order with a position like SectionId'],
      'type?': "'section' | 'description' | 'product'",
    },
    'total_quantity?': [
      'string',
      '@',
      'Information about total quantity to sell, only for display',
    ],
    'totals?': {
      'due?': 'number.integer',
      'subtotal?': 'number.integer',
      'taxes?': 'number.integer',
    },
    'unity?': ['string', '@', 'Unity, hours, days, meters, liters..'],
    'vat_percent?': ['number.integer', '@', 'VAT rate in cents'],
  },
  SalesDocumentContractSchema: {
    'attachments?': 'string.url[]',
    'author?': 'UserSchema',
    'balance?': 'BalanceSchema',
    'bank_detail?': 'BankDetailsSchema',
    'columns?': [
      {
        'amount?': 'string',
        'designation?': 'string',
        'discount?': 'string',
        'due?': 'string',
        'info_total_quantity?': 'string',
        'quantity?': 'string',
        'quantity_name?': 'string',
        'subtotal?': 'string',
        'vat_percent?': 'string',
      },
      '@',
      'Columns titles. Remove or NULL a property to hide a column',
    ],
    'contact_infos?': {
      'address?': [
        'string',
        '@',
        'Customer addresss (street number and address) obtained from customer object or set manually',
      ],
      'address2?': [
        'string',
        '@',
        'Customer address subline obtained from customer object or set manually',
      ],
      'details?': 'string',
      'id?': 'number.integer',
      'location?': [
        'string',
        '@',
        'Customer address location (city, postal code and country) obtained from customer object or set manually',
      ],
      'name?': ['string', '@', 'Customer name obtained from customer object or set manually'],
      'type?': "'organization' | 'person'",
    },
    'content?': 'SalesLineSchema[]',
    'currency?': 'string',
    'customer?': 'ContactPersonSchema | ContactOrganizationSchema',
    'discount?': {
      'amount?': 'number.integer',
      'name?': 'string',
      'percent?': 'number.integer',
      'value?': ['number.integer', '@', 'Value calculated by amount and percent'],
    },
    'downpayment_request?': [
      { 'amount?': 'number.integer', 'percent?': 'number.integer' },
      '@',
      'Amount of deposit required on the quote. On an invoice, this deposit represents a cash advance to be deducted from the payment but not from the amount of the invoice',
    ],
    'email_sent_at?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).or('null'),
    'id?': 'number.integer',
    'imported_at?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).or('null'),
    'legal_notice?': ['string', '@', 'Legal mentions'],
    'metadata?': 'unknown[] | null',
    'note?': ['string | null', '@', 'Private note'],
    'number?': 'string',
    'reference?': ['string', '@', 'Free variable not display in document'],
    'tags?': 'unknown[]',
    'third_account?': {
      'address?': [
        'string',
        '@',
        'Third account addresss (street number and address) obtained from customer object or set manually',
      ],
      'id?': 'number.integer',
      'location?': [
        'string',
        '@',
        'Third account address location (city, postal code and country) obtained from customer object or set manually',
      ],
      'name?': ['string', '@', 'Third account name obtained from customer object or set manually'],
      'type?': "'organization' | 'person'",
    },
    'title?': 'string',
    'totals?': {
      'due?': 'number.integer',
      'subtotal?': { 'by_account?': [{}, '[]'], 'by_vat?': [{}, '[]'], 'total?': 'number.integer' },
      'taxes?': {
        'total?': 'number.integer',
        'vat?': { 'by_account?': [{}, '[]'], 'by_vat?': [{}, '[]'], 'total?': 'number.integer' },
      },
    },
    'validated_at?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).or('null'),
    'vat_exemption?': { 'article?': 'string', 'exempted?': 'boolean', 'reason?': 'string' },
    'written_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  },
  QuoteSchema: [
    'SalesDocumentContractSchema',
    '&',
    {
      'commercialvalidity_deadline?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'status?': "'draft' | 'waiting' | 'goodforagreement' | 'refused' | 'transformed' | 'deleted'",
    },
  ],
  RecurringInvoiceSchema: [
    'SalesDocumentContractSchema',
    '&',
    {
      'content?': 'SalesLineSchema[]',
      'discount?': 'number.integer',
      'discount_end_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'discount_mode?': 'string',
      'discount_start_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'end_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'frequency_count?': 'number.integer',
      'frequency_duration?': 'string',
      'id?': 'number.integer',
      'next_invoice_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'orders_plan?': [
        {
          'end_at?': type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).or('null'),
          'model?': 'number.integer',
        },
        '[]',
      ],
      'saving_status?': 'string',
    },
  ],
  InvoiceSchema: [
    'SalesDocumentContractSchema',
    '&',
    {
      'avoid_of?': 'InvoiceSchema',
      'delivered_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'downpayments?': 'InvoiceSchema[]',
      'invoice_of?': 'QuoteSchema',
      'paid_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'payment_methods?': [
        'string',
        '@',
        'Accepted methods of payment for this invoice. Methods comma separated',
      ],
      'payment_period?': [
        'number.integer',
        '@',
        'Days count before considere this invoice as late',
      ],
      'related_recurring_invoice?': 'RecurringInvoiceSchema',
      'sepa_direct_debit_exported_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'status?': "'draft' | 'final' | 'paid'",
    },
  ],
})
  .export()
  .ProductStocksMovementSchema.configure({ ref: 'ProductStocksMovement' })

export type ProductStocksMovement = typeof ProductStocksMovementSchema.infer

export const RecurringInvoiceSchema = scope({
  UserSchema: UserSchema,
  BalanceSchema: BalanceSchema,
  BankDetailsSchema: BankDetailsSchema,
  ContactPersonSchema: ContactPersonSchema,
  ContactOrganizationSchema: ContactOrganizationSchema,
  ProductSchema: ProductSchema,
  PurchaseSchema: PurchaseSchema,
  ProductStocksMovementSchema: {
    'description?': 'string',
    'future_return_date?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'id?': 'number.integer',
    'invoice?': 'InvoiceSchema',
    'moved_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'product_stock?': 'ProductStockSchema',
    'quantity?': 'number.integer',
    'type?': "'buy' | 'sell' | 'back' | 'temporaryexit' | 'destruct'",
    'use_duration?': ['number.integer', '@', 'Usage duration in seconds'],
  },
  ProductStockSchema: {
    'bar_code?': 'number.integer',
    'cost_amount?': 'number.integer',
    'entered_at?': 'number.integer',
    'expired_at?': 'number.integer',
    'id?': 'number.integer',
    'initial_quantity?': 'number.integer',
    'location?': 'number.integer',
    'product?': 'ProductSchema',
    'product_stocks_movements?': 'ProductStocksMovementSchema[]',
    'purchase?': 'PurchaseSchema',
    'quantity_in?': 'number.integer',
    'quantity_out?': 'number.integer',
    'sales_lines?': 'SalesLineSchema[]',
    'use_duration?': 'number.integer',
  },
  SalesLineSchema: {
    'account?': {},
    'action?': "'sell' | 'rent'",
    'amount?': ['number.integer', '@', 'Price without taxes in cents'],
    'amount_accurately?': [
      'number.integer',
      '@',
      'Price without taxes in cents + 3 decimales, example : 9899000 = 98,99€ || 1 = 0,00001€',
    ],
    'amount_with_taxes?': [
      'boolean',
      '@',
      'Used when there is a difference of 1 cent when starting from the amount with taxes',
    ],
    'detail?': ['string', '@', 'Description of the product or service'],
    'discount?': {
      'amount?': ['number.integer', '@', 'Use discount value for fix discount'],
      'percent?': ['number.integer', '@', 'Use discount percent for variable discount'],
    },
    'document?': 'InvoiceSchema | QuoteSchema',
    'id?': 'number.integer',
    'metadata?': 'unknown[] | null',
    'product?': 'ProductSchema',
    'quantity?': ['number', '@', 'Quantity of product or service'],
    'stock?': 'ProductStockSchema',
    'style?': {
      'position?': 'number.integer',
      'section_id?': ['number.integer', '@', 'Section is an Order with a position like SectionId'],
      'type?': "'section' | 'description' | 'product'",
    },
    'total_quantity?': [
      'string',
      '@',
      'Information about total quantity to sell, only for display',
    ],
    'totals?': {
      'due?': 'number.integer',
      'subtotal?': 'number.integer',
      'taxes?': 'number.integer',
    },
    'unity?': ['string', '@', 'Unity, hours, days, meters, liters..'],
    'vat_percent?': ['number.integer', '@', 'VAT rate in cents'],
  },
  SalesDocumentContractSchema: {
    'attachments?': 'string.url[]',
    'author?': 'UserSchema',
    'balance?': 'BalanceSchema',
    'bank_detail?': 'BankDetailsSchema',
    'columns?': [
      {
        'amount?': 'string',
        'designation?': 'string',
        'discount?': 'string',
        'due?': 'string',
        'info_total_quantity?': 'string',
        'quantity?': 'string',
        'quantity_name?': 'string',
        'subtotal?': 'string',
        'vat_percent?': 'string',
      },
      '@',
      'Columns titles. Remove or NULL a property to hide a column',
    ],
    'contact_infos?': {
      'address?': [
        'string',
        '@',
        'Customer addresss (street number and address) obtained from customer object or set manually',
      ],
      'address2?': [
        'string',
        '@',
        'Customer address subline obtained from customer object or set manually',
      ],
      'details?': 'string',
      'id?': 'number.integer',
      'location?': [
        'string',
        '@',
        'Customer address location (city, postal code and country) obtained from customer object or set manually',
      ],
      'name?': ['string', '@', 'Customer name obtained from customer object or set manually'],
      'type?': "'organization' | 'person'",
    },
    'content?': 'SalesLineSchema[]',
    'currency?': 'string',
    'customer?': 'ContactPersonSchema | ContactOrganizationSchema',
    'discount?': {
      'amount?': 'number.integer',
      'name?': 'string',
      'percent?': 'number.integer',
      'value?': ['number.integer', '@', 'Value calculated by amount and percent'],
    },
    'downpayment_request?': [
      { 'amount?': 'number.integer', 'percent?': 'number.integer' },
      '@',
      'Amount of deposit required on the quote. On an invoice, this deposit represents a cash advance to be deducted from the payment but not from the amount of the invoice',
    ],
    'email_sent_at?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).or('null'),
    'id?': 'number.integer',
    'imported_at?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).or('null'),
    'legal_notice?': ['string', '@', 'Legal mentions'],
    'metadata?': 'unknown[] | null',
    'note?': ['string | null', '@', 'Private note'],
    'number?': 'string',
    'reference?': ['string', '@', 'Free variable not display in document'],
    'tags?': 'unknown[]',
    'third_account?': {
      'address?': [
        'string',
        '@',
        'Third account addresss (street number and address) obtained from customer object or set manually',
      ],
      'id?': 'number.integer',
      'location?': [
        'string',
        '@',
        'Third account address location (city, postal code and country) obtained from customer object or set manually',
      ],
      'name?': ['string', '@', 'Third account name obtained from customer object or set manually'],
      'type?': "'organization' | 'person'",
    },
    'title?': 'string',
    'totals?': {
      'due?': 'number.integer',
      'subtotal?': { 'by_account?': [{}, '[]'], 'by_vat?': [{}, '[]'], 'total?': 'number.integer' },
      'taxes?': {
        'total?': 'number.integer',
        'vat?': { 'by_account?': [{}, '[]'], 'by_vat?': [{}, '[]'], 'total?': 'number.integer' },
      },
    },
    'validated_at?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).or('null'),
    'vat_exemption?': { 'article?': 'string', 'exempted?': 'boolean', 'reason?': 'string' },
    'written_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  },
  QuoteSchema: [
    'SalesDocumentContractSchema',
    '&',
    {
      'commercialvalidity_deadline?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'status?': "'draft' | 'waiting' | 'goodforagreement' | 'refused' | 'transformed' | 'deleted'",
    },
  ],
  RecurringInvoiceSchema: [
    'SalesDocumentContractSchema',
    '&',
    {
      'content?': 'SalesLineSchema[]',
      'discount?': 'number.integer',
      'discount_end_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'discount_mode?': 'string',
      'discount_start_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'end_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'frequency_count?': 'number.integer',
      'frequency_duration?': 'string',
      'id?': 'number.integer',
      'next_invoice_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'orders_plan?': [
        {
          'end_at?': type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).or('null'),
          'model?': 'number.integer',
        },
        '[]',
      ],
      'saving_status?': 'string',
    },
  ],
  InvoiceSchema: [
    'SalesDocumentContractSchema',
    '&',
    {
      'avoid_of?': 'InvoiceSchema',
      'delivered_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'downpayments?': 'InvoiceSchema[]',
      'invoice_of?': 'QuoteSchema',
      'paid_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'payment_methods?': [
        'string',
        '@',
        'Accepted methods of payment for this invoice. Methods comma separated',
      ],
      'payment_period?': [
        'number.integer',
        '@',
        'Days count before considere this invoice as late',
      ],
      'related_recurring_invoice?': 'RecurringInvoiceSchema',
      'sepa_direct_debit_exported_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'status?': "'draft' | 'final' | 'paid'",
    },
  ],
})
  .export()
  .RecurringInvoiceSchema.configure({ ref: 'RecurringInvoice' })

export type RecurringInvoice = typeof RecurringInvoiceSchema.infer

export const JsonWebTokenSchema = type({
  'access_token?': 'string',
  'expires_in?': 'number.integer',
  'token_type?': 'string',
}).configure({ ref: 'JsonWebToken' })

export type JsonWebToken = typeof JsonWebTokenSchema.infer

export const TransactionSchema = type({
  'amount?': 'number.integer',
  'author?': UserSchema,
  'cashflow_source?': CashflowSourceSchema,
  'contact?': type(ContactPersonSchema).or(ContactOrganizationSchema),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'deleted_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'details?': 'number.integer',
  'id?': 'number.integer',
  'label?': 'number.integer',
  'lettered_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'metadata?': 'unknown[] | null',
  'method?': 'number.integer',
  'received_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).configure({ ref: 'Transaction' })

export type Transaction = typeof TransactionSchema.infer

export const PaymentSchema = type({
  'amount?': 'number.integer',
  'date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'document?': type(InvoiceSchema).or(PurchaseSchema),
  'document_type?': "'sales' | 'purchase'",
  'id?': 'number.integer',
  'source?': "'bank' | 'cashdesk' | 'creditnote'",
  'transaction?': TransactionSchema,
}).configure({ ref: 'Payment' })

export type Payment = typeof PaymentSchema.infer

export const PurchaseLineSchema = type({
  'account?': AccountSchema,
  'amount?': 'number.integer',
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'id?': 'number.integer',
  'product?': ProductSchema,
  'title?': 'string',
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).configure({ ref: 'PurchaseLine' })

export type PurchaseLine = typeof PurchaseLineSchema.infer

export const ReconciliationSchema = type({
  'id?': type('number.integer').describe('transaction id'),
  'movements?': type(
    type({
      'amount?': type('number.integer').describe('amount of the transaction'),
      'id?': type('number.integer').describe('account id'),
      'type?': "'account'",
    }),
  ).array(),
  'replace_all?': 'boolean',
  'type?': "'transaction'",
}).configure({ ref: 'Reconciliation' })

export type Reconciliation = typeof ReconciliationSchema.infer

export const RelationshipSchema = type({
  'accounting_infos?': type({
    'balance_initial_amount?': 'number.integer',
    'customer_id?': 'string',
    'reference?': 'string | null',
    'supplier_id?': 'string',
  }),
  'id?': 'number.integer',
  'importance_level?': 'number.integer | null',
  'is_customer?': 'boolean',
  'is_notifying?': 'boolean',
  'is_prospect?': 'boolean',
  'is_supplier?': 'boolean',
  'metadata?': 'unknown[] | null',
  'note?': 'string | null',
  'rating?': 'number.integer | null',
}).configure({ ref: 'Relationship' })

export type Relationship = typeof RelationshipSchema.infer

export const RuleSchema = type({
  'conditions?': type(type('string[]').describe('[property, comparator, value]'))
    .array()
    .describe('[ [property, comparator, value], ... ]'),
  'id?': 'number.integer',
  'on_event?': 'string',
  'parameter?': 'string',
  'priority?': 'number.integer',
  'value?': 'string',
}).configure({ ref: 'Rule' })

export type Rule = typeof RuleSchema.infer

export const SEPAMandateSchema = type({
  'author?': UserSchema,
  'bic?': 'string',
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'customer?': type(ContactPersonSchema).or(ContactOrganizationSchema),
  'customer_name?': 'string',
  'electronic_signature?': 'string',
  'iban?': 'string',
  'id?': 'number.integer',
  'is_first?': 'number.integer',
  'last_debit_amount?': 'number.integer',
  'last_debit_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'last_debit_id?': 'number.integer',
  'logs_sepa_direct_debits?': 'string',
  'mandate_id?': 'number.integer',
  'old_mandate_id?': 'number.integer',
  'signed_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).configure({ ref: 'SEPAMandate' })

export type SEPAMandate = typeof SEPAMandateSchema.infer

export const SalesDocumentModelSchema = type({
  'id?': 'number.integer',
  'json?': type(SalesLineSchema).array(),
  'name?': 'string',
  'title?': 'string',
}).configure({ ref: 'SalesDocumentModel' })

export type SalesDocumentModel = typeof SalesDocumentModelSchema.infer

export const URSSAFMandateSchema = type({
  'bic?': 'string',
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'iban?': 'string',
  'id?': 'number.integer',
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).configure({ ref: 'URSSAFMandate' })

export type URSSAFMandate = typeof URSSAFMandateSchema.infer

export const AppIdParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  }),
)
export const EstablishmentsParamsSchema = resolver(
  type('unknown').pipe(
    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
    type(
      type({
        'email?': type('string').describe('Add one email'),
        'emails?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]')
          .describe('Replace all emails'),
        'name?': 'string',
        'nic?': type('string')
          .and(/\/^[0-9]{5}$\/i/)
          .describe('Establishment number (french NIC)'),
        'phone?': type('string').describe('Add one phone'),
        'phones?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]')
          .describe('Replace all phones'),
        'place?': type({
          'administrative_area_level1?': 'string',
          'administrative_area_level2?': 'string',
          'administrative_area_level3?': 'string',
          'country?': 'string',
          'countryiso2?': 'string',
          'formatted_address?': type('string').describe(
            'Address formatted for intelligent analysis by google maps',
          ),
          'latitude?': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'locality?': 'string',
          'longitude?': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'postal_code?': 'string',
          'route?': 'string',
          'route2?': 'string',
          'street_number?': 'string',
          'sublocality?': 'string',
        }),
      }),
    ).array(),
  ),
)
export const FiltersParamsSchema = resolver(
  type('unknown').pipe(
    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
    type(
      type({
        'comparator?': "'=' | '<' | '>' | '<=' | '>=' | '!=' | 'LIKE' | 'IN' | 'REGEX'",
        'name?': 'string',
        'value?': 'string',
      }),
    ).array(),
  ),
)
export const HeadquartersParamsSchema = resolver(
  type({
    'email?': type('string').describe('Add one email'),
    'emails?': type('unknown')
      .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
      .to('string[]')
      .describe('Replace all emails'),
    'name?': 'string',
    'nic?': type('string')
      .and(/\/^[0-9]{5}$\/i/)
      .describe('Establishment number (french NIC)'),
    'phone?': type('string').describe('Add one phone'),
    'phones?': type('unknown')
      .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
      .to('string[]')
      .describe('Replace all phones'),
    'place?': type({
      'administrative_area_level1?': 'string',
      'administrative_area_level2?': 'string',
      'administrative_area_level3?': 'string',
      'country?': 'string',
      'countryiso2?': 'string',
      'formatted_address?': type('string').describe(
        'Address formatted for intelligent analysis by google maps',
      ),
      'latitude?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'locality?': 'string',
      'longitude?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'postal_code?': 'string',
      'route?': 'string',
      'route2?': 'string',
      'street_number?': 'string',
      'sublocality?': 'string',
    }),
  }),
)
export const LimitParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
    })
    .to('number.integer >= 1 & number.integer <= 10000'),
)
export const OffsetParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
    })
    .to('number.integer >= 0'),
)
export const OrderParamsSchema = resolver(
  type('unknown').pipe(
    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
    type(type({ 'direction?': "'asc' | 'desc'", 'name?': 'string' })).array(),
  ),
)
export const RelationshipParamsSchema = resolver(
  type('unknown').pipe((data) => (data === 'null' ? null : data), type(type({})).or('null')),
)
export const SearchParamsSchema = resolver(type('string'))

export const AlwaysAllowedSecurityScheme = { scheme: 'basic', type: 'http' }
export const ApiKeySecurityScheme = { scheme: 'bearer', type: 'http' }
export const IsAdminSecurityScheme = { scheme: 'basic', type: 'http' }
