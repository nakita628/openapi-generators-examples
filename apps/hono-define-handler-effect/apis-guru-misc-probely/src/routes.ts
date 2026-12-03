import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const IdSchema = Schema.String.annotate({
  description: 'Object id.',
  jsonSchemaExamples: ['jMXUw-BE_2vd'],
  readOnly: true,
})

export type Id = Schema.Schema.Type<typeof IdSchema>

export const TokenSchema = Schema.String.annotate({
  description: 'Authentication token',
  jsonSchemaExamples: [
    'eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJqdGkiOiJKR3ZRSTkzSTJhc0oiLCJ0ZW5hbnQiOiJwcm9iZWx5IiwidXNlcm5hbWUiOiJxd2VAZGVmbnVsbC5ldSJ9.7KtUn-Oy8aevOCv2lAnDroAJojLXmm7m2A4CX5cjwAk',
  ],
  readOnly: true,
})

export type Token = Schema.Schema.Type<typeof TokenSchema>

export const NameSchema = Schema.String.pipe(
  Schema.withDecodingDefault(Effect.succeed('')),
).annotate({ description: 'Custom name for the resource', jsonSchemaExamples: ['Object name'] })

export type Name = Schema.Schema.Type<typeof NameSchema>

export const APIKeySchema = Schema.Struct({
  id: Schema.optionalKey(IdSchema),
  key: Schema.optionalKey(TokenSchema),
  name: Schema.optionalKey(NameSchema),
}).annotate({ description: 'API Key object' })

export type APIKey = Schema.Schema.Type<typeof APIKeySchema>

export const AccountAutoCollectionSchema = Schema.Literals(['on', 'off']).annotate({
  description: 'Collection for the next billing period is autommatic/manual',
  jsonSchemaExamples: ['on'],
  readOnly: true,
})

export type AccountAutoCollection = Schema.Schema.Type<typeof AccountAutoCollectionSchema>

export const AccountBalanceSchema = Schema.Number.check(Schema.isInt()).annotate({
  description: 'Account balance in cents',
  jsonSchemaExamples: [0],
})

export type AccountBalance = Schema.Schema.Type<typeof AccountBalanceSchema>

export const CurrencyCodeSchema = Schema.String.annotate({
  description: '3 letter currency code',
  jsonSchemaExamples: ['EUR'],
})

export type CurrencyCode = Schema.Schema.Type<typeof CurrencyCodeSchema>

export const FreeTargetQuantitySchema = Schema.Number.check(Schema.isInt()).annotate({
  description: 'Number of free targets',
  jsonSchemaExamples: [3],
})

export type FreeTargetQuantity = Schema.Schema.Type<typeof FreeTargetQuantitySchema>

export const HasUsedTrialSchema = Schema.Boolean.annotate({
  description: "Has account used up it's trial",
  jsonSchemaExamples: [true],
})

export type HasUsedTrial = Schema.Schema.Type<typeof HasUsedTrialSchema>

export const AccountNextBillingAtSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
).annotate({
  description: 'Date of next billing',
  jsonSchemaExamples: ['2018-01-31T16:32:17.238553Z'],
  readOnly: true,
})

export type AccountNextBillingAt = Schema.Schema.Type<typeof AccountNextBillingAtSchema>

export const PlanAllowedScanProfilesSchema = Schema.Array(
  Schema.String.annotate({ jsonSchemaExamples: ['normal'] }),
).annotate({ description: 'List of scan profiles allowed by the plan' })

export type PlanAllowedScanProfiles = Schema.Schema.Type<typeof PlanAllowedScanProfilesSchema>

export const PlanChargeModelSchema = Schema.Literals(['per_unit', 'flat_fee']).annotate({
  description:
    '* per_unit - each target is paid independently\n* flat_fee - targets are paid as a pool\n',
  jsonSchemaExamples: ['per_unit'],
  readOnly: true,
})

export type PlanChargeModel = Schema.Schema.Type<typeof PlanChargeModelSchema>

export const DescSchema = Schema.String.pipe(
  Schema.withDecodingDefault(Effect.succeed('')),
).annotate({
  description: 'Custom description for the resource',
  jsonSchemaExamples: ['Object description'],
})

export type Desc = Schema.Schema.Type<typeof DescSchema>

export const PlanIsTrialSchema = Schema.Boolean.annotate({
  description: 'Is this a trial plan',
  jsonSchemaExamples: [false],
})

export type PlanIsTrial = Schema.Schema.Type<typeof PlanIsTrialSchema>

export const BillingPeriodSchema = Schema.String.annotate({
  description: 'Number of of period unit between charges',
  jsonSchemaExamples: [1],
})

export type BillingPeriod = Schema.Schema.Type<typeof BillingPeriodSchema>

export const BillingPeriodUnitSchema = Schema.Literals(['month', 'year']).annotate({
  description: 'Unit of billing period',
})

export type BillingPeriodUnit = Schema.Schema.Type<typeof BillingPeriodUnitSchema>

export const PriceSchema = Schema.Number.check(Schema.isInt()).annotate({
  description: 'Price in cents',
  jsonSchemaExamples: [5000],
})

export type Price = Schema.Schema.Type<typeof PriceSchema>

export const PlanSchema = Schema.Struct({
  allowed_scan_profiles: Schema.optionalKey(PlanAllowedScanProfilesSchema),
  charge_model: Schema.optionalKey(PlanChargeModelSchema),
  currency_code: Schema.optionalKey(CurrencyCodeSchema),
  description: Schema.optionalKey(DescSchema),
  id: Schema.optionalKey(IdSchema),
  is_trial: Schema.optionalKey(PlanIsTrialSchema),
  name: Schema.optionalKey(NameSchema),
  period: Schema.optionalKey(BillingPeriodSchema),
  period_unit: Schema.optionalKey(BillingPeriodUnitSchema),
  price: Schema.optionalKey(PriceSchema),
})

export type Plan = Schema.Schema.Type<typeof PlanSchema>

export const PlanTargetQuantitySchema = Schema.Number.check(Schema.isInt()).annotate({
  description: 'Number of subscribed targets',
  jsonSchemaExamples: [3],
})

export type PlanTargetQuantity = Schema.Schema.Type<typeof PlanTargetQuantitySchema>

export const PoolSizeSchema = Schema.Number.check(Schema.isInt()).annotate({
  description: 'Maximum number of subscribed target for pool plans',
  jsonSchemaExamples: [5],
})

export type PoolSize = Schema.Schema.Type<typeof PoolSizeSchema>

export const AccountStatusSchema = Schema.Literals(['active', 'trial_ended', 'canceled']).annotate({
  description:
    '* active - active subscription, either trial or paying\n* trial_ended - trial ended and subscription was discontinued\n* canceled - subscription canceled\n',
  jsonSchemaExamples: ['active'],
  readOnly: true,
})

export type AccountStatus = Schema.Schema.Type<typeof AccountStatusSchema>

export const TrialEndSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).annotate({
  description: 'Trial termination date',
  jsonSchemaExamples: ['2018-01-31T16:32:52.226652Z'],
})

export type TrialEnd = Schema.Schema.Type<typeof TrialEndSchema>

export const AccountSchema = Schema.Struct({
  auto_collection: Schema.optionalKey(AccountAutoCollectionSchema),
  balance: Schema.optionalKey(AccountBalanceSchema),
  balance_currency_code: Schema.optionalKey(CurrencyCodeSchema),
  free_target_quantity: Schema.optionalKey(FreeTargetQuantitySchema),
  has_used_trial: Schema.optionalKey(HasUsedTrialSchema),
  heroku: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Heroku accounts (for future use)' }),
  ),
  next_billing_at: Schema.optionalKey(AccountNextBillingAtSchema),
  plan: Schema.optionalKey(PlanSchema),
  plan_target_quantity: Schema.optionalKey(PlanTargetQuantitySchema),
  pool_size: Schema.optionalKey(PoolSizeSchema),
  status: Schema.optionalKey(AccountStatusSchema),
  trialEnd: Schema.optionalKey(TrialEndSchema),
})

export type Account = Schema.Schema.Type<typeof AccountSchema>

export const ActionSchema = Schema.Struct({
  action: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['trial', 'plan', 'subscribe'])).annotate({
      description:
        'Action to enable targets:\n* null - no action required\n* trial - start a trial\n* plan - select a plan to subscribe\n* subscribe - add target to subscribed plan\n',
    }),
  ),
})

export type Action = Schema.Schema.Type<typeof ActionSchema>

export const ActionsSchema = Schema.Array(
  Schema.Struct({
    action: Schema.optionalKey(
      Schema.Literals([
        'edit',
        'delete',
        'trial',
        'plan',
        'subscribe',
        'unsubscribe',
        'archive',
        'activate',
      ]).annotate({
        description:
          'Actions are:\n* edit - edit target\n* delete - delete target\n* trial - start a trial with this target\n* plan - select a subscipition plan with this target\n* subscribe - add target to subscribed plan\n* unsubscribe - remove target from subscription\n* archive - archive target\n* activate - unarchive target\n',
      }),
    ),
    label: Schema.optionalKey(Schema.String.annotate({ description: 'Label or the action' })),
  }),
)

export type Actions = Schema.Schema.Type<typeof ActionsSchema>

export const ChangedSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).annotate({
  description: 'Date time of the last change',
  jsonSchemaExamples: ['2018-01-31T16:32:17.238553Z'],
  readOnly: true,
})

export type Changed = Schema.Schema.Type<typeof ChangedSchema>

export const UserEmailSchema = Schema.String.annotate({
  description:
    "User's email (changing this resets the user's password and revokes existing tokens)",
  jsonSchemaExamples: ['example@probely.com'],
})

export type UserEmail = Schema.Schema.Type<typeof UserEmailSchema>

export const UserIdSchema = Schema.String.annotate({
  description: "User's id",
  jsonSchemaExamples: ['jMXUw-BE_2vd'],
})

export type UserId = Schema.Schema.Type<typeof UserIdSchema>

export const UserNameSchema = Schema.String.annotate({
  description: "User's name",
  jsonSchemaExamples: ['Henrique Cimento'],
})

export type UserName = Schema.Schema.Type<typeof UserNameSchema>

export const ChangedBySchema = Schema.Struct({
  email: Schema.optionalKey(UserEmailSchema),
  id: Schema.optionalKey(UserIdSchema),
  name: Schema.optionalKey(UserNameSchema),
}).annotate({ description: 'User that last modified the object', readOnly: true })

export type ChangedBy = Schema.Schema.Type<typeof ChangedBySchema>

export const ActivitySchema = Schema.Struct({
  change: Schema.optionalKey(
    Schema.Literals(['created', 'comment', 'found', 'changed']).annotate({
      description:
        'Type of change:\n  * created - First time the issue is found\n  * comment - User left a comment in the timeline\n  * found - Found again in a later scan\n  * changed - One of the parameters of the finding was changed\n   (e.g. severity)\n',
    }),
  ),
  changed: Schema.optionalKey(ChangedSchema),
  changed_by: Schema.optionalKey(ChangedBySchema),
  field: Schema.optionalKey(Schema.String.annotate({ description: 'Field that was changed' })),
  old_value: Schema.optionalKey(Schema.String.annotate({ description: 'Previous value' })),
  value: Schema.optionalKey(Schema.String.annotate({ description: 'New value' })),
})

export type Activity = Schema.Schema.Type<typeof ActivitySchema>

export const CookiesSchema = Schema.Array(
  Schema.Struct({
    name: Schema.optionalKey(
      Schema.String.annotate({ description: 'Cookie name.', jsonSchemaExamples: ['cookie_1'] }),
    ),
    value: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Cookie value.',
        jsonSchemaExamples: ['cookie_value'],
      }),
    ),
  }),
).annotate({ description: 'Custom cookies name/value pairs' })

export type Cookies = Schema.Schema.Type<typeof CookiesSchema>

export const HeadersSchema = Schema.Array(
  Schema.Struct({
    name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Header name.',
        jsonSchemaExamples: ['X-Custom-Header'],
      }),
    ),
    value: Schema.optionalKey(
      Schema.String.annotate({ description: 'Header value.', jsonSchemaExamples: ['XXXXX'] }),
    ),
  }),
).annotate({ description: 'Custom headers name value pairs' })

export type Headers = Schema.Schema.Type<typeof HeadersSchema>

export const HostSchema = Schema.String.annotate({ description: 'Fully qualified hostname' })

export type Host = Schema.Schema.Type<typeof HostSchema>

export const IncludeSchema = Schema.Boolean.annotate({ description: 'Use this asset in scans.' })

export type Include = Schema.Schema.Type<typeof IncludeSchema>

export const FrameworkNamesSchema = Schema.String.annotate({
  description: 'Framework/Software name.',
  jsonSchemaExamples: ['nginx'],
})

export type FrameworkNames = Schema.Schema.Type<typeof FrameworkNamesSchema>

export const StackSchema = Schema.Array(FrameworkNamesSchema).annotate({
  description: 'List of frameworks detected on this resource',
  readOnly: true,
})

export type Stack = Schema.Schema.Type<typeof StackSchema>

export const VerificationDateSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).annotate({
  description: 'Verification date time',
  jsonSchemaExamples: ['2018-01-31T16:32:52.226652Z'],
  readOnly: true,
})

export type VerificationDate = Schema.Schema.Type<typeof VerificationDateSchema>

export const VerificationLastErrorSchema = Schema.String.annotate({
  description: 'Reason for last verification failure.',
  readOnly: true,
})

export type VerificationLastError = Schema.Schema.Type<typeof VerificationLastErrorSchema>

export const VerificationMethodSchema = Schema.Literals(['dns', 'file']).annotate({
  description:
    'Type of verification:\n* dns - we look or a TXT record on the host you registered containing\n`Probely=<verification_token>`\n* file - on the root of the path you registered we look for a file\nnamed `<verification token>` containing `Probely`.\n',
  readOnly: true,
})

export type VerificationMethod = Schema.Schema.Type<typeof VerificationMethodSchema>

export const VerificationTokenSchema = Schema.String.annotate({
  description: 'Token used to verify',
  jsonSchemaExamples: ['a38351cb-ede8-4dc8-9366-80d3a7042d9a'],
  readOnly: true,
})

export type VerificationToken = Schema.Schema.Type<typeof VerificationTokenSchema>

export const VerifiedSchema = Schema.Boolean.pipe(
  Schema.withDecodingDefault(Effect.succeed(false)),
).annotate({ description: 'Has resource ownership been verified', readOnly: true })

export type Verified = Schema.Schema.Type<typeof VerifiedSchema>

export const AssetSchema = Schema.Struct({
  changed: Schema.optionalKey(ChangedSchema),
  changed_by: Schema.optionalKey(ChangedBySchema),
  cookies: Schema.optionalKey(CookiesSchema),
  desc: Schema.optionalKey(DescSchema),
  headers: Schema.optionalKey(HeadersSchema),
  host: Schema.optionalKey(HostSchema),
  id: Schema.optionalKey(IdSchema),
  include: Schema.optionalKey(IncludeSchema),
  name: Schema.optionalKey(NameSchema),
  stack: Schema.optionalKey(StackSchema),
  verification_date: Schema.optionalKey(VerificationDateSchema),
  verification_last_error: Schema.optionalKey(VerificationLastErrorSchema),
  verification_method: Schema.optionalKey(VerificationMethodSchema),
  verification_token: Schema.optionalKey(VerificationTokenSchema),
  verified: Schema.optionalKey(VerifiedSchema),
}).annotate({ description: 'Secondary domain of a target' })

export type Asset = Schema.Schema.Type<typeof AssetSchema>

export const AssigneeSchema = Schema.Struct({
  email: Schema.optionalKey(UserEmailSchema),
  id: Schema.optionalKey(UserIdSchema),
  name: Schema.optionalKey(UserNameSchema),
}).annotate({ description: 'Assigned user' })

export type Assignee = Schema.Schema.Type<typeof AssigneeSchema>

export const PasswordSchema = Schema.String.annotate({ jsonSchemaExamples: ['dolphins'] })

export type Password = Schema.Schema.Type<typeof PasswordSchema>

export const BasicAuthUsernameSchema = Schema.String.annotate({
  description: 'Username',
  jsonSchemaExamples: ['probely'],
})

export type BasicAuthUsername = Schema.Schema.Type<typeof BasicAuthUsernameSchema>

export const BasicAuthSchema = Schema.Struct({
  password: Schema.optionalKey(PasswordSchema),
  username: Schema.optionalKey(BasicAuthUsernameSchema),
}).annotate({ description: 'Basic authentication credentials' })

export type BasicAuth = Schema.Schema.Type<typeof BasicAuthSchema>

export const AddressSchema = Schema.String.annotate({ description: 'Address' })

export type Address = Schema.Schema.Type<typeof AddressSchema>

export const CitySchema = Schema.String.annotate({
  description: 'City',
  jsonSchemaExamples: ['Munich'],
})

export type City = Schema.Schema.Type<typeof CitySchema>

export const CountrySchema = Schema.String.annotate({
  description: 'ISO 3166 alpha-2 country code',
  jsonSchemaExamples: ['DE'],
})

export type Country = Schema.Schema.Type<typeof CountrySchema>

export const EmailSchema = Schema.String.annotate({ description: 'Contact email' })

export type Email = Schema.Schema.Type<typeof EmailSchema>

export const FirstNameSchema = Schema.String.annotate({ description: 'First name' })

export type FirstName = Schema.Schema.Type<typeof FirstNameSchema>

export const LastNameSchema = Schema.String.annotate({ description: 'Last name' })

export type LastName = Schema.Schema.Type<typeof LastNameSchema>

export const RegistrationNumberSchema = Schema.String.annotate({
  description: 'Company registration number',
})

export type RegistrationNumber = Schema.Schema.Type<typeof RegistrationNumberSchema>

export const VatSchema = Schema.String.annotate({ description: 'Company VAT registration number' })

export type Vat = Schema.Schema.Type<typeof VatSchema>

export const ZipCodeSchema = Schema.String.annotate({ description: 'Address ZIP code' })

export type ZipCode = Schema.Schema.Type<typeof ZipCodeSchema>

export const BillingSchema = Schema.Struct({
  address: AddressSchema,
  city: CitySchema,
  country: CountrySchema,
  email: EmailSchema,
  first_name: FirstNameSchema,
  last_name: LastNameSchema,
  other: Schema.optionalKey(Schema.String.annotate({ description: 'Extra data' })),
  reg_number: Schema.optionalKey(RegistrationNumberSchema),
  vat_number: VatSchema,
  zip: ZipCodeSchema,
})

export type Billing = Schema.Schema.Type<typeof BillingSchema>

export const CreatedBySchema = Schema.Struct({
  email: Schema.optionalKey(UserEmailSchema),
  id: Schema.optionalKey(UserIdSchema),
  name: Schema.optionalKey(UserNameSchema),
}).annotate({ description: 'User that created the object', readOnly: true })

export type CreatedBy = Schema.Schema.Type<typeof CreatedBySchema>

export const DefinitionSchema = Schema.Struct({
  desc: Schema.optionalKey(
    Schema.String.annotate({ description: 'Vulnerability definition description.' }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'Vulnerability definition id.' })),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Vulnerability definition name.' }),
  ),
}).annotate({ readOnly: true })

export type Definition = Schema.Schema.Type<typeof DefinitionSchema>

export const UserIsActiveSchema = Schema.Boolean.annotate({
  description: 'Deleted users are marked as not active',
})

export type UserIsActive = Schema.Schema.Type<typeof UserIsActiveSchema>

export const UserIsAdminSchema = Schema.Boolean.annotate({
  description: 'Account admin',
  readOnly: true,
})

export type UserIsAdmin = Schema.Schema.Type<typeof UserIsAdminSchema>

export const UserIsBillingAdminSchema = Schema.Boolean.annotate({
  description: 'Billing contact for the account',
})

export type UserIsBillingAdmin = Schema.Schema.Type<typeof UserIsBillingAdminSchema>

export const UserTitleSchema = Schema.Literals([
  'ceo',
  'cto',
  'cso',
  'seceng',
  'dev',
  'devop',
  'manager',
  'other',
])

export type UserTitle = Schema.Schema.Type<typeof UserTitleSchema>

export const UserSchema = Schema.Struct({
  changed: Schema.optionalKey(ChangedSchema),
  changed_by: Schema.optionalKey(ChangedBySchema),
  email: Schema.optionalKey(UserEmailSchema),
  id: Schema.optionalKey(IdSchema),
  is_active: Schema.optionalKey(UserIsActiveSchema),
  is_admin: Schema.optionalKey(UserIsAdminSchema),
  is_billing_admin: Schema.optionalKey(UserIsBillingAdminSchema),
  name: Schema.optionalKey(UserNameSchema),
  title: Schema.optionalKey(UserTitleSchema),
})

export type User = Schema.Schema.Type<typeof UserSchema>

export const ScanProfileSchema = Schema.Literals(['safe', 'normal', 'full', 'lightning'])
  .pipe(Schema.withDecodingDefault(Effect.succeed('normal')))
  .annotate({
    description:
      "* lightning - fast simple scan\n* normal - default profile\n* full - does everything the default profile does and adds boolean based\nSQL injection tests\n* safe - doesn't use any content changing methods (no POST, DELETE, etc)\nand tries fewer payloads for SQL injection tests\n",
    jsonSchemaExamples: ['normal'],
  })

export type ScanProfile = Schema.Schema.Type<typeof ScanProfileSchema>

export const ConnectedTargetSchema = Schema.String.annotate({
  description: 'Id of the connected target in a multi-environment targets.\n',
})

export type ConnectedTarget = Schema.Schema.Type<typeof ConnectedTargetSchema>

export const EnabledSchema = Schema.Boolean.annotate({
  description:
    "Certain operations (e.g. changing a target's `type`) may require going through billing. Until the change is reverted or the billing is settled.\n",
  readOnly: true,
})

export type Enabled = Schema.Schema.Type<typeof EnabledSchema>

export const EnvironmentSchema = Schema.Literals(['testing', 'production'])
  .pipe(Schema.withDecodingDefault(Effect.succeed('testing')))
  .annotate({
    description: 'Multi-environment targets can identify environments using this property.\n',
  })

export type Environment = Schema.Schema.Type<typeof EnvironmentSchema>

export const ReportTypeSchema = Schema.Literals(['default', 'owasp', 'pci']).annotate({
  description:
    '* default - default report, no extra information added\n* owasp - adds table on OWASP Top 10 most critical web application risks\n* pci - adds table on PCI requirements\n',
})

export type ReportType = Schema.Schema.Type<typeof ReportTypeSchema>

export const FormLoginSchema = Schema.Array(
  Schema.Struct({
    name: Schema.optionalKey(
      Schema.String.annotate({ description: 'Field name/id', jsonSchemaExamples: ['username'] }),
    ),
    value: Schema.optionalKey(
      Schema.String.annotate({ description: 'Field input', jsonSchemaExamples: ['probely'] }),
    ),
  }),
).annotate({ description: 'Form login field name, field input pairs' })

export type FormLogin = Schema.Schema.Type<typeof FormLoginSchema>

export const FormLoginCheckPatternSchema = Schema.String.pipe(
  Schema.withDecodingDefault(Effect.succeed('')),
).annotate({ description: 'Pattern to check successful authentication (not used)' })

export type FormLoginCheckPattern = Schema.Schema.Type<typeof FormLoginCheckPatternSchema>

export const FormLoginUrlSchema = Schema.String.pipe(
  Schema.withDecodingDefault(Effect.succeed('')),
).annotate({
  description: 'URL for the form login',
  jsonSchemaExamples: ['https://app.probely.com/'],
})

export type FormLoginUrl = Schema.Schema.Type<typeof FormLoginUrlSchema>

export const HasBasicAuthSchema = Schema.Boolean.pipe(
  Schema.withDecodingDefault(Effect.succeed(false)),
).annotate({ description: 'Use basic authentication in scan', jsonSchemaExamples: [true] })

export type HasBasicAuth = Schema.Schema.Type<typeof HasBasicAuthSchema>

export const HasFormLoginSchema = Schema.Boolean.pipe(
  Schema.withDecodingDefault(Effect.succeed(false)),
).annotate({ description: 'Does the resource use form login', jsonSchemaExamples: [true] })

export type HasFormLogin = Schema.Schema.Type<typeof HasFormLoginSchema>

export const SiteHostSchema = Schema.String.pipe(
  Schema.withDecodingDefault(Effect.succeed('')),
).annotate({ description: 'Site host', jsonSchemaExamples: ['app.probely.com'], readOnly: true })

export type SiteHost = Schema.Schema.Type<typeof SiteHostSchema>

export const SiteUrlSchema = Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))
  .pipe(Schema.withDecodingDefault(Effect.succeed('')))
  .annotate({
    description:
      'Site URL, it should include the path if the site is not located at the root. This URL can only be set once.\n',
    jsonSchemaExamples: ['https://app.probely.com'],
  })

export type SiteUrl = Schema.Schema.Type<typeof SiteUrlSchema>

export const WhitelistSchema = Schema.Array(
  Schema.String.annotate({
    description: 'Paths that the spider should visit that are not directly accessible\n',
    jsonSchemaExamples: ['/private/path/'],
  }),
)

export type Whitelist = Schema.Schema.Type<typeof WhitelistSchema>

export const SiteSchema = Schema.Struct({
  basic_auth: Schema.optionalKey(BasicAuthSchema),
  changed: Schema.optionalKey(ChangedSchema),
  changed_by: Schema.optionalKey(ChangedBySchema),
  cookies: Schema.optionalKey(CookiesSchema),
  desc: Schema.optionalKey(DescSchema),
  form_login: Schema.optionalKey(FormLoginSchema),
  form_login_check_pattern: Schema.optionalKey(FormLoginCheckPatternSchema),
  form_login_url: Schema.optionalKey(FormLoginUrlSchema),
  has_basic_auth: Schema.optionalKey(HasBasicAuthSchema),
  has_form_login: Schema.optionalKey(HasFormLoginSchema),
  headers: Schema.optionalKey(HeadersSchema),
  host: Schema.optionalKey(SiteHostSchema),
  id: Schema.optionalKey(IdSchema),
  name: Schema.optionalKey(NameSchema),
  stack: Schema.optionalKey(StackSchema),
  url: Schema.optionalKey(SiteUrlSchema),
  verification_date: Schema.optionalKey(VerificationDateSchema),
  verification_last_error: Schema.optionalKey(VerificationLastErrorSchema),
  verification_method: Schema.optionalKey(VerificationMethodSchema),
  verification_token: Schema.optionalKey(VerificationTokenSchema),
  verified: Schema.optionalKey(VerifiedSchema),
  whitelist: Schema.optionalKey(WhitelistSchema),
}).annotate({ description: 'Main resource associated with a target' })

export type Site = Schema.Schema.Type<typeof SiteSchema>

export const TargetTypeSchema = Schema.Literals(['free', 'single', 'multi'])
  .pipe(Schema.withDecodingDefault(Effect.succeed('single')))
  .annotate({
    description:
      'The type of a target determines what the limitations imposed on a\ntarget.\n* free - Every account is allowed to have 5 free targets, these targets\ndo not need to be verified but can only perform lightning\nscans.\n* single - Single environment targets need to be verified but are\nallowed to run any type of scan allowed by the plan.\n* multi - Multi environment targets are used when you want\nto scan the same application in different environments.\n',
  })

export type TargetType = Schema.Schema.Type<typeof TargetTypeSchema>

export const TargetSchema = Schema.Struct({
  allowed_scan_profiles: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        id: Schema.optionalKey(ScanProfileSchema),
        name: Schema.optionalKey(
          Schema.String.annotate({ description: 'Name of the scan profile.' }),
        ),
      }),
    ).annotate({ description: 'Valid scan profiles for the target.', readOnly: true }),
  ),
  assets: Schema.optionalKey(
    Schema.Array(AssetSchema).annotate({
      description: 'Secondary domains that should be scanned',
      readOnly: true,
    }),
  ),
  changed: Schema.optionalKey(ChangedSchema),
  changed_by: Schema.optionalKey(ChangedBySchema),
  connected_target: Schema.optionalKey(ConnectedTargetSchema),
  enabled: Schema.optionalKey(EnabledSchema),
  environment: Schema.optionalKey(EnvironmentSchema),
  id: Schema.optionalKey(IdSchema),
  labels: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'User labels for the scope. (This feature is currently only available for certain accounts,\nplease contact our support if you are interested in using it)\n',
    }),
  ),
  name: Schema.optionalKey(NameSchema),
  report_type: Schema.optionalKey(ReportTypeSchema),
  scan_profile: Schema.optionalKey(ScanProfileSchema),
  site: Schema.optionalKey(SiteSchema),
  type: Schema.optionalKey(TargetTypeSchema),
})

export type Target = Schema.Schema.Type<typeof TargetSchema>

export const ScanCompletedSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).annotate({
  description: 'Date time of scan completion',
  jsonSchemaExamples: ['2018-01-31T16:32:17.238553Z'],
  readOnly: true,
})

export type ScanCompleted = Schema.Schema.Type<typeof ScanCompletedSchema>

export const CreatedSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).annotate({
  description: 'Date time of creation',
  jsonSchemaExamples: ['2018-01-31T16:32:17.238553Z'],
  readOnly: true,
})

export type Created = Schema.Schema.Type<typeof CreatedSchema>

export const ScanStartedSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).annotate({
  description: 'Date time of scan start',
  jsonSchemaExamples: ['2018-01-31T16:32:17.238553Z'],
  readOnly: true,
})

export type ScanStarted = Schema.Schema.Type<typeof ScanStartedSchema>

export const ScanStatusSchema = Schema.Literals([
  'queued',
  'started',
  'under_review',
  'completed',
  'completed_with_errors',
  'failed',
  'canceled',
  'canceling',
]).annotate({
  description:
    'Current scan status:\n  * queued - Scan queued to start\n  * started - Scan currently running\n  * under_review - Scan is complete but we need to verify some findings\n  * completed - Scan complete\n  * completed_with_errors - Scan complete with error(s) in non essential modules\n  * failed - Something went seriously wrong during the scan\n  * canceled - Scan was canceled\n  * canceling - Stopping scan\n',
})

export type ScanStatus = Schema.Schema.Type<typeof ScanStatusSchema>

export const TargetSimpleSchema = Schema.Struct({
  desc: Schema.optionalKey(DescSchema),
  id: Schema.optionalKey(IdSchema),
  name: Schema.optionalKey(NameSchema),
  stack: Schema.optionalKey(StackSchema),
  url: Schema.optionalKey(Schema.String.annotate({ description: "Target's site URL" })),
}).annotate({ readOnly: true })

export type TargetSimple = Schema.Schema.Type<typeof TargetSimpleSchema>

export const ScanSchema = Schema.Struct({
  changed: Schema.optionalKey(ChangedSchema),
  changed_by: Schema.optionalKey(ChangedBySchema),
  completed: Schema.optionalKey(ScanCompletedSchema),
  crawler: Schema.optionalKey(
    Schema.Struct({
      error: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: 'List of possible errors from the crawler',
        }),
      ),
      state: Schema.optionalKey(
        Schema.Literals(['started', 'ended']).annotate({
          description: 'The current state of the crawler',
        }),
      ),
      status: Schema.optionalKey(
        Schema.Struct({
          '0': Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of crawled URLs' }),
          ),
          '1': Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Total number of URLs in the queue',
            }),
          ),
        }).annotate({
          description: 'The number of crawled URLs and total number of URLs in the queue',
        }),
      ),
      warning: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: 'List of possible warnings from the crawler',
        }),
      ),
    }).annotate({
      description: 'Information on the status of the crawling step of the scanning process',
    }),
  ),
  created: Schema.optionalKey(CreatedSchema),
  created_by: Schema.optionalKey(CreatedBySchema),
  fingerprinter: Schema.optionalKey(
    Schema.Struct({
      count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'The number of detected frameworks/software on the target',
        }),
      ),
      error: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: 'List of possible errors from the fingerprinter',
        }),
      ),
      state: Schema.optionalKey(
        Schema.Literals(['started', 'ended']).annotate({
          description: 'The current state of the fingerprinter',
        }),
      ),
      warning: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: 'List of possible warnings from the fingerprinter',
        }),
      ),
    }).annotate({
      description: 'Information on the status of the crawling step of the scanning process',
    }),
  ),
  highs: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of high severity findings in this scan',
    }),
  ),
  id: Schema.optionalKey(IdSchema),
  lows: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of low severity findings in this scan',
    }),
  ),
  mediums: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of medium severity findings in this scan',
    }),
  ),
  scan_profile: Schema.optionalKey(ScanProfileSchema),
  scanner: Schema.optionalKey(
    Schema.Struct({
      error: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: 'List of possible errors from the scanner',
        }),
      ),
      state: Schema.optionalKey(
        Schema.Literals(['started', 'ended']).annotate({
          description: 'The current state of the scanner',
        }),
      ),
      status: Schema.optionalKey(
        Schema.Struct({
          '0': Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of completed tasks',
            }),
          ),
          '1': Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Total number of tasks in the queue',
            }),
          ),
        }).annotate({
          description:
            'The number of scanner tasks completed and total number of tasks in the queue',
        }),
      ),
      warning: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: 'List of possible warnings from the scanner',
        }),
      ),
    }).annotate({
      description:
        'Information on the status of the search for vulnerabilities of the scanning process',
    }),
  ),
  started: Schema.optionalKey(ScanStartedSchema),
  status: Schema.optionalKey(ScanStatusSchema),
  target: Schema.optionalKey(TargetSimpleSchema),
})

export type Scan = Schema.Schema.Type<typeof ScanSchema>

export const FindingCVSSScoreSchema = Schema.Number.check(
  Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
).annotate({ description: 'CVSS score', jsonSchemaExamples: [6.5], readOnly: true })

export type FindingCVSSScore = Schema.Schema.Type<typeof FindingCVSSScoreSchema>

export const FindingCVSSVectorSchema = Schema.String.annotate({
  description: 'CVSS vector',
  jsonSchemaExamples: ['CVSS:3.0/AV:N/AC:L/PR:N/UI:N/S:U/C:L/I:L/A:N'],
  readOnly: true,
})

export type FindingCVSSVector = Schema.Schema.Type<typeof FindingCVSSVectorSchema>

export const FindingInsertionPointSchema = Schema.Literals([
  'cookie',
  'header',
  'parameter',
  'arbitrary_url_param_name',
  'url_path_folder',
  '',
]).annotate({
  description:
    'An insertion point is the place in the HTTP request where the\nmalicious payload is injected to exploit the vulnerability.\n  * cookie - Payload injected into the value of an HTTP cookie\n  * header - Payload injected into the header of an HTTP request\n  * parameter - Payload injected into the value of a query string\n  parameter\n  * arbitrary_url_param - Payload injected into the value of an\n  arbitrarily added query string parameter\n  * url_filename - Payload injected into the URL filename part\n  * url_folder - Payload injected into the URL folder part\n  * multipart_parameter - Payload is inserted into the value of a\n  parameter attribute within a multi-part message body (such as\n  the name of an uploaded file).\n  * <empty> - No payload to inject.\n',
  readOnly: true,
})

export type FindingInsertionPoint = Schema.Schema.Type<typeof FindingInsertionPointSchema>

export const MethodSchema = Schema.Literals([
  'GET',
  'OPTIONS',
  'POST',
  'PUT',
  'PATCH',
  'DELETE',
  'HEAD',
]).annotate({ description: 'HTTP method', readOnly: true })

export type Method = Schema.Schema.Type<typeof MethodSchema>

export const ReporterSchema = Schema.Struct({
  email: Schema.optionalKey(UserEmailSchema),
  id: Schema.optionalKey(UserIdSchema),
  name: Schema.optionalKey(UserNameSchema),
}).annotate({ description: 'Reporting user', readOnly: true })

export type Reporter = Schema.Schema.Type<typeof ReporterSchema>

export const RequestsSchema = Schema.Array(
  Schema.Struct({
    request: Schema.optionalKey(Schema.String),
    response: Schema.optionalKey(Schema.String),
  }),
).annotate({ description: 'Request response pairs that produced the finding', readOnly: true })

export type Requests = Schema.Schema.Type<typeof RequestsSchema>

export const FindingSeveritySchema = Schema.Literals([10, 20, 30]).annotate({
  description:
    'Severity, how serious the issue is considered:\n  * 10 - low\n  * 20 - medium\n  * 30 - high\n',
})

export type FindingSeverity = Schema.Schema.Type<typeof FindingSeveritySchema>

export const FindingStateSchema = Schema.Literals([
  'notfixed',
  'invalid',
  'accepted',
  'fixed',
]).annotate({
  description:
    'Finding state:\n  * notfixed - Issue can still be exploited\n  * invalid - Issue determined to be a false positive\n  * accepted - Issue will not be solved and the risk was accepted\n  * fixed - No problem here anymore\n',
})

export type FindingState = Schema.Schema.Type<typeof FindingStateSchema>

export const FindingSchema = Schema.Struct({
  assignee: Schema.optionalKey(AssigneeSchema),
  changed: Schema.optionalKey(ChangedSchema),
  changed_by: Schema.optionalKey(ChangedBySchema),
  comment: Schema.optionalKey(
    Schema.String.annotate({ description: 'User comment left on the finding.' }),
  ),
  cvss_score: Schema.optionalKey(FindingCVSSScoreSchema),
  cvss_vector: Schema.optionalKey(FindingCVSSVectorSchema),
  definition: Schema.optionalKey(DefinitionSchema),
  evidence: Schema.optionalKey(
    Schema.String.annotate({ description: 'Evidence for the finding.', readOnly: true }),
  ),
  extra: Schema.optionalKey(
    Schema.String.annotate({ description: 'Extra data for the finding.', readOnly: true }),
  ),
  fix: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Fix sugestion for the vulnerability and framework',
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(IdSchema),
  insertion_point: Schema.optionalKey(FindingInsertionPointSchema),
  labels: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'User labels for the finding.' }),
  ),
  last_found: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Date time of the last time the vulnerability was found.',
      jsonSchemaExamples: ['2018-02-19T18:58:50.906015Z'],
      readOnly: true,
    }),
  ),
  method: Schema.optionalKey(MethodSchema),
  parameter: Schema.optionalKey(
    Schema.String.annotate({ description: 'Vulnerable paramenter.', readOnly: true }),
  ),
  params: Schema.optionalKey(
    Schema.String.annotate({ description: 'Request parameters', readOnly: true }),
  ),
  path: Schema.optionalKey(
    Schema.String.annotate({ description: 'Finding path.', readOnly: true }),
  ),
  reporter: Schema.optionalKey(ReporterSchema),
  requests: Schema.optionalKey(RequestsSchema),
  scans: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Scan ids where this finding was present.',
      readOnly: true,
    }),
  ),
  severity: Schema.optionalKey(FindingSeveritySchema),
  state: Schema.optionalKey(FindingStateSchema),
  target: Schema.optionalKey(TargetSimpleSchema),
  url: Schema.optionalKey(
    Schema.String.annotate({ description: 'Full finding URL', readOnly: true }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'Value for parameter.', readOnly: true }),
  ),
})

export type Finding = Schema.Schema.Type<typeof FindingSchema>

export const EventContentSchema = Schema.Union([
  UserSchema,
  TargetSchema,
  ScanSchema,
  FindingSchema,
]).annotate({ description: 'Event object.', readOnly: true })

export type EventContent = Schema.Schema.Type<typeof EventContentSchema>

export const EventTypeSchema = Schema.Literals([
  'user_created',
  'user_deleted',
  'target_created',
  'target_deleted',
  'target_verified',
  'target_verification_failed',
  'scan_started',
  'scan_canceled',
  'scan_completed',
  'scan_failed',
  'finding_detected',
  'finding_fixed',
]).annotate({
  description:
    'Event type:\n- `user_created` new user added to account\n- `user_deleted` user deleted from account\n- `target_created` new target added to account\n- `target_deleted` target deleted from account\n- `target_verified` target ownership verified\n- `target_verification_failed` target ownership verification failed\n- `scan_started` scan started on target\n- `scan_canceled` scan on target canceled\n- `scan_completed` scan finished with successfuly\n- `scan_failed` scan finished unsuccessfuly\n- `finding_detected` new finding detected (not found before)\n- `finding_fixed` finding was fixed\n',
  jsonSchemaExamples: ['scan_started'],
  readOnly: true,
})

export type EventType = Schema.Schema.Type<typeof EventTypeSchema>

export const EventObjectTypeSchema = Schema.Literals([
  'user',
  'target',
  'scan',
  'finding',
]).annotate({ description: 'Type of object in the event content.\n', readOnly: true })

export type EventObjectType = Schema.Schema.Type<typeof EventObjectTypeSchema>

export const EventOccurredAtSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).annotate({
  description: 'Date time of when the event occurred',
  jsonSchemaExamples: ['2018-01-31T16:32:17.238553Z'],
  readOnly: true,
})

export type EventOccurredAt = Schema.Schema.Type<typeof EventOccurredAtSchema>

export const WebhookApiVersionSchema = Schema.Literal('v1').annotate({
  description: 'API version for the webhook',
})

export type WebhookApiVersion = Schema.Schema.Type<typeof WebhookApiVersionSchema>

export const WebhookCheckCertSchema = Schema.Boolean.annotate({
  description: 'Verify webhook URL HTTPS certificate',
})

export type WebhookCheckCert = Schema.Schema.Type<typeof WebhookCheckCertSchema>

export const WebhookURLSchema = Schema.String.annotate({
  description: 'URL to post events to (must be https)',
})

export type WebhookURL = Schema.Schema.Type<typeof WebhookURLSchema>

export const WebhookSchema = Schema.Struct({
  api_version: Schema.optionalKey(WebhookApiVersionSchema),
  changed: Schema.optionalKey(ChangedSchema),
  changed_by: Schema.optionalKey(ChangedBySchema),
  check_cert: Schema.optionalKey(WebhookCheckCertSchema),
  created: Schema.optionalKey(ChangedSchema),
  created_by: Schema.optionalKey(ChangedBySchema),
  id: Schema.optionalKey(IdSchema),
  name: Schema.optionalKey(NameSchema),
  url: WebhookURLSchema,
})

export type Webhook = Schema.Schema.Type<typeof WebhookSchema>

export const WebhookListSchema = Schema.Array(WebhookSchema)

export type WebhookList = Schema.Schema.Type<typeof WebhookListSchema>

export const EventSchema = Schema.Struct({
  content: Schema.optionalKey(EventContentSchema),
  event_type: Schema.optionalKey(EventTypeSchema),
  id: Schema.optionalKey(IdSchema),
  object_type: Schema.optionalKey(EventObjectTypeSchema),
  ocurred_at: Schema.optionalKey(EventOccurredAtSchema),
  webhooks: Schema.optionalKey(WebhookListSchema),
}).annotate({ readOnly: true })

export type Event = Schema.Schema.Type<typeof EventSchema>

export const FindingBulkIdsSchema = Schema.Struct({
  ids: Schema.Array(Schema.String).annotate({ description: 'Array of finding ids' }),
})

export type FindingBulkIds = Schema.Schema.Type<typeof FindingBulkIdsSchema>

export const FindingBulkRetestSchema = (() => {
  const M0 = FindingBulkIdsSchema
  const M1 = Schema.Struct({ scan_profile: Schema.optionalKey(ScanProfileSchema) })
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
})()

export type FindingBulkRetest = Schema.Schema.Type<typeof FindingBulkRetestSchema>

export const FindingUpdateSchema = Schema.Struct({
  assignee: Schema.optionalKey(AssigneeSchema),
  changed: Schema.optionalKey(ChangedSchema),
  changed_by: Schema.optionalKey(ChangedBySchema),
  comment: Schema.optionalKey(
    Schema.String.annotate({ description: 'User comment left on the finding.' }),
  ),
  cvss_score: Schema.optionalKey(FindingCVSSScoreSchema),
  cvss_vector: Schema.optionalKey(FindingCVSSVectorSchema),
  definition: Schema.optionalKey(DefinitionSchema),
  evidence: Schema.optionalKey(
    Schema.String.annotate({ description: 'Evidence for the finding.', readOnly: true }),
  ),
  extra: Schema.optionalKey(
    Schema.String.annotate({ description: 'Extra data for the finding.', readOnly: true }),
  ),
  fix: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Fix sugestion for the vulnerability and framework',
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(IdSchema),
  insertion_point: Schema.optionalKey(FindingInsertionPointSchema),
  labels: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'User labels for the finding.' }),
  ),
  last_found: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Date time of the last time the vulnerability was found.',
      jsonSchemaExamples: ['2018-02-19T18:58:50.906015Z'],
      readOnly: true,
    }),
  ),
  method: Schema.optionalKey(MethodSchema),
  parameter: Schema.optionalKey(
    Schema.String.annotate({ description: 'Vulnerable paramenter.', readOnly: true }),
  ),
  params: Schema.optionalKey(
    Schema.String.annotate({ description: 'Request parameters', readOnly: true }),
  ),
  path: Schema.optionalKey(
    Schema.String.annotate({ description: 'Finding path.', readOnly: true }),
  ),
  reporter: Schema.optionalKey(ReporterSchema),
  requests: Schema.optionalKey(RequestsSchema),
  scans: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Scan ids where this finding was present.',
      readOnly: true,
    }),
  ),
  severity: Schema.optionalKey(FindingSeveritySchema),
  state: Schema.optionalKey(FindingStateSchema),
  target: Schema.optionalKey(TargetSimpleSchema),
  url: Schema.optionalKey(
    Schema.String.annotate({ description: 'Full finding URL', readOnly: true }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'Value for parameter.', readOnly: true }),
  ),
})

export type FindingUpdate = Schema.Schema.Type<typeof FindingUpdateSchema>

export const FindingBulkUpdateSchema = (() => {
  const M0 = FindingBulkIdsSchema
  const M1 = FindingUpdateSchema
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
})()

export type FindingBulkUpdate = Schema.Schema.Type<typeof FindingBulkUpdateSchema>

export const FrameworkSchema = Schema.Struct({
  desc: Schema.optionalKey(Schema.String.annotate({ description: 'Framework description' })),
  id: Schema.optionalKey(IdSchema),
  name: Schema.optionalKey(IdSchema),
})

export type Framework = Schema.Schema.Type<typeof FrameworkSchema>

export const IntegrationFieldsSchema = Schema.Struct({
  heroku: Schema.optionalKey(Schema.Boolean),
  jira_cloud: Schema.optionalKey(Schema.Boolean),
  jira_server: Schema.optionalKey(Schema.Boolean),
  slack: Schema.optionalKey(Schema.Boolean),
})

export type IntegrationFields = Schema.Schema.Type<typeof IntegrationFieldsSchema>

export const IntegrationsSchema = Schema.Struct({
  available: Schema.optionalKey(IntegrationFieldsSchema),
  installed: Schema.optionalKey(IntegrationFieldsSchema),
}).annotate({ description: 'Available and installed integrations' })

export type Integrations = Schema.Schema.Type<typeof IntegrationsSchema>

export const AccountPlanIdSchema = Schema.String.annotate({
  description: 'Current plan id',
  jsonSchemaExamples: ['jMXUw-BE_2vd'],
  readOnly: true,
})

export type AccountPlanId = Schema.Schema.Type<typeof AccountPlanIdSchema>

export const InvoiceSchema = Schema.Struct({
  amount_due: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Amount remaining to pay in cents',
    }),
  ),
  amount_paid: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Amount already paid in cents' }),
  ),
  currency_code: Schema.optionalKey(CurrencyCodeSchema),
  discounts: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        amount: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Discounted amount in cents',
          }),
        ),
        description: Schema.optionalKey(
          Schema.String.annotate({ description: 'Discount description' }),
        ),
      }),
    ),
  ),
  line_items: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        amount: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: 'Total amount in cents' }),
        ),
        description: Schema.optionalKey(
          Schema.String.annotate({ description: 'Charge description' }),
        ),
        discount_amount: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: 'Discount amount in cents' }),
        ),
        quantity: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: 'Units charged' }),
        ),
        tax_amount: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: 'Tax amount in cents' }),
        ),
        unit_amount: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: 'Price per unit in cents' }),
        ),
      }),
    ),
  ),
  plan: Schema.optionalKey(Schema.String.annotate({ description: 'Plan name' })),
  plan_id: Schema.optionalKey(AccountPlanIdSchema),
  sub_total: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Price before taxes in cents' }),
  ),
  taxes: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        tax_amount: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: 'Amount of tax in cents' }),
        ),
        tax_name: Schema.optionalKey(
          Schema.String.annotate({ description: 'Name of applied tax' }),
        ),
        tax_rate: Schema.optionalKey(
          Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ).annotate({ description: 'Tax rate' }),
        ),
      }),
    ),
  ),
  total: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Price after taxes in cents' }),
  ),
})

export type Invoice = Schema.Schema.Type<typeof InvoiceSchema>

export const JiraIssueIdSchema = Schema.String.annotate({
  description: 'Jira issue id connected to this finding',
})

export type JiraIssueId = Schema.Schema.Type<typeof JiraIssueIdSchema>

export const JiraSelectiveSyncSchema = Schema.Boolean.annotate({
  description: 'Selective sync active for this finding.',
})

export type JiraSelectiveSync = Schema.Schema.Type<typeof JiraSelectiveSyncSchema>

export const JiraFindingSchema = Schema.Struct({
  issue_id: Schema.optionalKey(JiraIssueIdSchema),
  selective_sync: Schema.optionalKey(JiraSelectiveSyncSchema),
})

export type JiraFinding = Schema.Schema.Type<typeof JiraFindingSchema>

export const JiraIssuePrioritySchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Jira issue priority id', jsonSchemaExamples: ['3'] }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Jira issue priority name',
      jsonSchemaExamples: ['Medium'],
    }),
  ),
}).annotate({ description: 'Jira issue priority.' })

export type JiraIssuePriority = Schema.Schema.Type<typeof JiraIssuePrioritySchema>

export const JiraIssueStatusSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Jira issue status id', jsonSchemaExamples: ['10003'] }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Jira issue status name',
      jsonSchemaExamples: ['Backlog'],
    }),
  ),
}).annotate({ description: 'Jira issue status.' })

export type JiraIssueStatus = Schema.Schema.Type<typeof JiraIssueStatusSchema>

export const JiraIssueTypeSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Jira issue type id', jsonSchemaExamples: ['10003'] }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Jira issue type name', jsonSchemaExamples: ['Story'] }),
  ),
}).annotate({ description: 'Jira issue type.' })

export type JiraIssueType = Schema.Schema.Type<typeof JiraIssueTypeSchema>

export const JiraProjectSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Jira project id', jsonSchemaExamples: ['10001'] }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Jira project name', jsonSchemaExamples: ['Project'] }),
  ),
}).annotate({ description: 'Jira project.' })

export type JiraProject = Schema.Schema.Type<typeof JiraProjectSchema>

export const JiraAllowJiraSchema = Schema.Boolean.annotate({
  description: 'Is this target allowed Jira integration.',
})

export type JiraAllowJira = Schema.Schema.Type<typeof JiraAllowJiraSchema>

export const JiraAutoSyncSchema = Schema.Boolean.annotate({
  description: 'Automatically synchronise all findings to Jira issues.',
})

export type JiraAutoSync = Schema.Schema.Type<typeof JiraAutoSyncSchema>

export const JiraIssueTypeIdSchema = Schema.String.annotate({
  description: 'Id of the issue type to be created in Jira.',
})

export type JiraIssueTypeId = Schema.Schema.Type<typeof JiraIssueTypeIdSchema>

export const JiraPriorityMappingSchema = Schema.Struct({
  '10': Schema.optionalKey(
    Schema.String.annotate({
      description: 'Id of the Jira priority that low severity findings should be mapped to.',
    }),
  ),
  '20': Schema.optionalKey(
    Schema.String.annotate({
      description: 'Id of the Jira priority that medium severity findings should be mapped to.',
    }),
  ),
  '30': Schema.optionalKey(
    Schema.String.annotate({
      description: 'Id of the Jira status that high severity findings should be mapped to.',
    }),
  ),
})

export type JiraPriorityMapping = Schema.Schema.Type<typeof JiraPriorityMappingSchema>

export const JiraProjectIdSchema = Schema.String.annotate({
  description: 'Id of the Jira project where issues for this target will be created.',
})

export type JiraProjectId = Schema.Schema.Type<typeof JiraProjectIdSchema>

export const JiraStatusMappingSchema = Schema.Struct({
  accepted: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Id of the Jira status that `accepted` findings should be mapped to.',
    }),
  ),
  fixed: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Id of the Jira status that `fixed` findings should be mapped to.',
    }),
  ),
  invalid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Id of the Jira status that `invalid` findings should be mapped to.',
    }),
  ),
  notfixed: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Id of the Jira status that `notfixed` findings should be mapped to.',
    }),
  ),
})

export type JiraStatusMapping = Schema.Schema.Type<typeof JiraStatusMappingSchema>

export const JiraScopeSchema = Schema.Struct({
  allow_jira: Schema.optionalKey(JiraAllowJiraSchema),
  auto_sync: Schema.optionalKey(JiraAutoSyncSchema),
  issue_type_id: Schema.optionalKey(JiraIssueTypeIdSchema),
  priority_mapping: Schema.optionalKey(JiraPriorityMappingSchema),
  project_id: Schema.optionalKey(JiraProjectIdSchema),
  status_mapping: Schema.optionalKey(JiraStatusMappingSchema),
})

export type JiraScope = Schema.Schema.Type<typeof JiraScopeSchema>

export const KeySchema = Schema.Struct({
  id: Schema.optionalKey(IdSchema),
  key: Schema.optionalKey(TokenSchema),
  name: Schema.optionalKey(IdSchema),
})

export type Key = Schema.Schema.Type<typeof KeySchema>

export const LabelSchema = Schema.Struct({
  id: Schema.optionalKey(IdSchema),
  name: Schema.optionalKey(NameSchema),
})

export type Label = Schema.Schema.Type<typeof LabelSchema>

export const UsernameSchema = Schema.String.annotate({
  jsonSchemaExamples: ['example@probely.com'],
})

export type Username = Schema.Schema.Type<typeof UsernameSchema>

export const LoginSchema = Schema.Struct({ password: PasswordSchema, username: UsernameSchema })

export type Login = Schema.Schema.Type<typeof LoginSchema>

export const ScanDateTimeSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).annotate({ description: 'Date time of next scan' })

export type ScanDateTime = Schema.Schema.Type<typeof ScanDateTimeSchema>

export const RecurrenceSchema = Schema.Literals(['d', 'w', 'm', 'q', '']).annotate({
  description:
    "Scan recurrence:\n  * d - daily\n  * w - weekly\n  * m - monthly\n  * q - quarterly\n  * '' - no recurrence\n",
})

export type Recurrence = Schema.Schema.Type<typeof RecurrenceSchema>

export const ScheduledSchema = Schema.Struct({
  changed: Schema.optionalKey(ChangedSchema),
  changed_by: Schema.optionalKey(ChangedBySchema),
  date_time: Schema.optionalKey(ScanDateTimeSchema),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Scheduled object id',
      jsonSchemaExamples: ['QJxMvgPebu0e'],
    }),
  ),
  recurrence: Schema.optionalKey(RecurrenceSchema),
  target: Schema.optionalKey(TargetSimpleSchema),
})

export type Scheduled = Schema.Schema.Type<typeof ScheduledSchema>

export const SlackSchema = Schema.Struct({
  notify_finding_fixed: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({ description: 'Notify of fixed findings.' }),
  notify_high_findings: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({ description: 'Notify of new high severity findings.' }),
  notify_low_findings: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({ description: 'Notify of new low severity findings.' }),
  notify_medium_findings: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({ description: 'Notify of new medium severity findings.' }),
  notify_scan_completed: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({ description: 'Notify of completed scans.' }),
  notify_scan_started: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({ description: 'Notify of started scans.' }),
  webhook_url: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description: 'Slack notification webhook url.',
  }),
}).annotate({ description: 'Options for slack notifications' })

export type Slack = Schema.Schema.Type<typeof SlackSchema>

export const CouponsSchema = Schema.Array(Schema.String).annotate({
  description: 'Coupon ids',
  writeOnly: true,
})

export type Coupons = Schema.Schema.Type<typeof CouponsSchema>

export const TargetIdsSchema = Schema.Array(IdSchema)

export type TargetIds = Schema.Schema.Type<typeof TargetIdsSchema>

export const SubscriptionSchema = Schema.Struct({
  coupon_ids: Schema.optionalKey(CouponsSchema),
  plan_id: Schema.optionalKey(AccountPlanIdSchema),
  target_ids: Schema.optionalKey(TargetIdsSchema),
})

export type Subscription = Schema.Schema.Type<typeof SubscriptionSchema>

export const VulnerabilityDefinitionSchema = Schema.Struct({
  changed: Schema.optionalKey(ChangedSchema),
  desc: Schema.optionalKey(DescSchema),
  id: Schema.optionalKey(IdSchema),
  name: Schema.optionalKey(NameSchema),
}).annotate({ readOnly: true })

export type VulnerabilityDefinition = Schema.Schema.Type<typeof VulnerabilityDefinitionSchema>

export const EmailTokenSchema = Schema.String.annotate({
  description: 'Reset token received in the user email',
  jsonSchemaExamples: [
    'KJUUCY2VIVEHO5KJGVHQ====-PJZXGNKSGNQVSODFPJGQ====-GYZDKOI=-8065bfbf8a0192774f3f/',
  ],
})

export type EmailToken = Schema.Schema.Type<typeof EmailTokenSchema>

export const PaginationCountSchema = Schema.Number.check(Schema.isInt()).annotate({
  description: 'Number of objects in the response.',
  jsonSchemaExamples: [6],
})

export type PaginationCount = Schema.Schema.Type<typeof PaginationCountSchema>

export const PaginationLengthSchema = Schema.Number.check(Schema.isInt())
  .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
  .annotate({ description: 'Number of objects per page.', jsonSchemaExamples: [10] })

export type PaginationLength = Schema.Schema.Type<typeof PaginationLengthSchema>

export const PaginationPageSchema = Schema.Number.check(Schema.isInt())
  .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
  .annotate({ description: 'Current page.', jsonSchemaExamples: [1] })

export type PaginationPage = Schema.Schema.Type<typeof PaginationPageSchema>

export const PaginationPageTotalSchema = Schema.Number.check(Schema.isInt()).annotate({
  description: 'Number of pages.',
  jsonSchemaExamples: [1],
})

export type PaginationPageTotal = Schema.Schema.Type<typeof PaginationPageTotalSchema>

export const TokenBodySchema = Schema.String.annotate({
  description: 'Authentication token',
  jsonSchemaExamples: [
    'eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJqdGkiOiJKR3ZRSTkzSTJhc0oiLCJ0ZW5hbnQiOiJwcm9iZWx5IiwidXNlcm5hbWUiOiJxd2VAZGVmbnVsbC5ldSJ9.7KtUn-Oy8aevOCv2lAnDroAJojLXmm7m2A4CX5cjwAk',
  ],
})

export type TokenBody = Schema.Schema.Type<typeof TokenBodySchema>

export const TtlSchema = Schema.Number.check(Schema.isInt()).annotate({
  description: 'Token time to live in seconds',
  jsonSchemaExamples: [31536000],
})

export type Ttl = Schema.Schema.Type<typeof TtlSchema>

export const VerificationTypeSchema = Schema.Literals(['dns', 'file']).annotate({
  description:
    'Type of verification:\n* dns - we look or a TXT record on the host you registered containing\n`Probely=<verification_token>`\n* file - on the root of the path you registered we look for a file\nnamed `<verification token>` containing `Probely`.\n',
})

export type VerificationType = Schema.Schema.Type<typeof VerificationTypeSchema>

export const AssigneeParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(Schema.Array(Schema.String)),
)
export const FindingBulkReportParamsSchema = Schema.String
export const FindingSeverityParamsSchema = FindingSeveritySchema
export const FindingStateParamsSchema = FindingStateSchema
export const IdParamsSchema = IdSchema
export const JiraIssueTypeIdParamsSchema = Schema.String.annotate({
  jsonSchemaExamples: ['10003'],
  readOnly: true,
})
export const JiraProjectIdParamsSchema = Schema.String.annotate({
  jsonSchemaExamples: ['10001'],
  readOnly: true,
})
export const LabelParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(Schema.Array(Schema.String)),
)
export const OrderingParamsSchema = Schema.String.annotate({ jsonSchemaExamples: ['-changed'] })
export const PageParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())
  .annotate({ jsonSchemaExamples: [1] })
export const PageLengthParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
export const ScanDateParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
)
export const ScanIdParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(Schema.Array(Schema.String)),
)
export const ScanStartedParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.Array(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
  ),
)
export const ScanStatusParamsSchema = ScanStatusSchema
export const SearchParamsSchema = Schema.String
export const TargetIdParamsSchema = IdSchema

export const JwtAuthSecurityScheme = { bearerFormat: 'JWT', scheme: 'bearer', type: 'http' }

export const APIKeyRequestBody = {
  content: { 'application/json': { schema: APIKeySchema } },
  required: true,
}
export const AssetRequestBody = {
  content: { 'application/json': { schema: AssetSchema } },
  required: true,
}
export const BillingRequestBody = {
  content: { 'application/json': { schema: BillingSchema } },
  required: true,
}
export const EmailRequestBody = {
  content: { 'application/json': { schema: Schema.Struct({ email: UsernameSchema }) } },
  required: true,
}
export const EmailTokenRequestBody = {
  content: { 'application/json': { schema: Schema.Struct({ token: EmailTokenSchema }) } },
  required: true,
}
export const FindingRequestBody = {
  content: { 'application/json': { schema: FindingUpdateSchema } },
  required: true,
}
export const FindingBulkIdsRequestBody = {
  content: { 'application/json': { schema: FindingBulkIdsSchema } },
  required: true,
}
export const FindingBulkRetestRequestBody = {
  content: { 'application/json': { schema: FindingBulkRetestSchema } },
  required: true,
}
export const FindingBulkUpdateRequestBody = {
  content: { 'application/json': { schema: FindingBulkUpdateSchema } },
  required: true,
}
export const JiraCloudFindingRequestBody = {
  content: { 'application/json': { schema: JiraFindingSchema } },
  required: true,
}
export const JiraCloudScopeRequestBody = {
  content: { 'application/json': { schema: JiraScopeSchema } },
  required: true,
}
export const JiraServerFindingRequestBody = {
  content: { 'application/json': { schema: JiraFindingSchema } },
  required: true,
}
export const JiraServerScopeRequestBody = {
  content: { 'application/json': { schema: JiraScopeSchema } },
  required: true,
}
export const LabelRequestBody = {
  content: { 'application/json': { schema: LabelSchema } },
  required: true,
}
export const LoginRequestBody = {
  content: { 'application/json': { schema: LoginSchema } },
  required: true,
}
export const PasswordChangeRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        confpassword: (() => {
          const M0 = Schema.Unknown.annotate({ description: 'New user password (confirmation)' })
          const M1 = PasswordSchema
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
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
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
        })(),
        current_password: (() => {
          const M0 = Schema.Unknown.annotate({ description: 'Current user password' })
          const M1 = PasswordSchema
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
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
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
        })(),
        password: (() => {
          const M0 = Schema.Unknown.annotate({ description: 'New user password' })
          const M1 = PasswordSchema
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
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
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
        })(),
      }),
    },
  },
  required: true,
}
export const PasswordSetRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        confpassword: (() => {
          const M0 = Schema.Unknown.annotate({ description: 'New user password (confirmation)' })
          const M1 = PasswordSchema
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
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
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
        })(),
        password: (() => {
          const M0 = Schema.Unknown.annotate({ description: 'New user password' })
          const M1 = PasswordSchema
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
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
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
        })(),
        token: EmailTokenSchema,
      }),
    },
  },
  required: true,
}
export const ScanOptionsRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        scan_profile: Schema.optionalKey(
          Schema.Literals(['safe', 'normal', 'full', 'lightning']).annotate({
            description: "Override the target's `scan_profile`.\n",
          }),
        ),
      }),
    },
  },
  required: false,
}
export const ScheduledRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        date_time: ScanDateTimeSchema,
        recurrence: Schema.optionalKey(RecurrenceSchema),
      }),
    },
  },
  required: true,
}
export const SiteRequestBody = {
  content: { 'application/json': { schema: SiteSchema } },
  required: true,
}
export const SiteVerifyRequestBody = {
  content: { 'application/json': { schema: Schema.Struct({ type: VerificationTypeSchema }) } },
  required: true,
}
export const SlackRequestBody = {
  content: { 'application/json': { schema: SlackSchema } },
  required: true,
}
export const SubscriptionRequestBody = {
  content: { 'application/json': { schema: SubscriptionSchema } },
  required: true,
}
export const TargetRequestBody = {
  content: { 'application/json': { schema: TargetSchema } },
  required: false,
}
export const TargetIdsRequestBody = {
  content: { 'application/json': { schema: TargetIdsSchema } },
  required: true,
}
export const TokenRequestBody = {
  content: {
    'application/json': { schema: Schema.Struct({ token: Schema.optionalKey(TokenBodySchema) }) },
  },
  required: true,
}
export const UserRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        email: UserEmailSchema,
        is_admin: Schema.optionalKey(UserIsAdminSchema),
        name: UserNameSchema,
        title: Schema.optionalKey(UserTitleSchema),
      }),
    },
  },
  required: true,
}
export const WebhookRequestBody = {
  content: { 'application/json': { schema: WebhookSchema } },
  required: true,
}

export const APIKeyResponse = {
  content: { 'application/json': { schema: APIKeySchema } },
  description: 'API Key object',
}
export const APIKeyListResponse = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        count: Schema.optionalKey(PaginationCountSchema),
        length: Schema.optionalKey(PaginationLengthSchema),
        page: Schema.optionalKey(PaginationPageSchema),
        page_total: Schema.optionalKey(PaginationPageTotalSchema),
        results: Schema.optionalKey(
          Schema.Array(KeySchema).annotate({ description: 'API key objects' }),
        ),
      }),
    },
  },
  description: 'API Key list',
}
export const AccountResponse = {
  content: { 'application/json': { schema: AccountSchema } },
  description: 'Account data',
}
export const ActionResponse = {
  content: { 'application/json': { schema: ActionSchema } },
  description: 'Required action to enable targets',
}
export const ActionsResponse = {
  content: { 'application/json': { schema: ActionsSchema } },
  description: 'Available actions for targets',
}
export const ActivityResponse = {
  content: { 'application/json': { schema: Schema.Array(ActivitySchema) } },
  description: 'Finding activity log',
}
export const AssetResponse = {
  content: { 'application/json': { schema: AssetSchema } },
  description: 'Asset object',
}
export const AssetListResponse = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        count: Schema.optionalKey(PaginationCountSchema),
        length: Schema.optionalKey(PaginationLengthSchema),
        page: Schema.optionalKey(PaginationPageSchema),
        page_total: Schema.optionalKey(PaginationPageTotalSchema),
        results: Schema.optionalKey(
          Schema.Array(AssetSchema).annotate({ description: 'Asset objects.' }),
        ),
      }),
    },
  },
  description: 'Asset list',
}
export const AverageFixTimeResponse = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        results: Schema.optionalKey(
          Schema.Struct({
            high: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Average fix time in seconds for high severity findings',
                jsonSchemaExamples: [2],
              }),
            ),
            low: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Average fix time in seconds for low severity findings',
                jsonSchemaExamples: [3],
              }),
            ),
            medium: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Average fix time in seconds for medium severity findings',
                jsonSchemaExamples: [5],
              }),
            ),
          }),
        ),
      }),
    },
  },
  description: 'Average fix time plot data',
}
export const BadRequestErrorResponse = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        '<field name>': Schema.optionalKey(
          Schema.Array(Schema.String.annotate({ description: 'Error message' })),
        ),
        non_field_errors: Schema.optionalKey(
          Schema.Array(Schema.String.annotate({ description: 'Error message' })),
        ),
      }),
    },
  },
  description: 'Bad Request',
}
export const BadRequestErrorMessageResponse = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        error: Schema.optionalKey(Schema.String.annotate({ description: 'Error message' })),
      }),
    },
  },
  description: 'Bad Request',
}
export const BillingResponse = {
  content: { 'application/json': { schema: BillingSchema } },
  description: 'Billing information',
}
export const DatePageResponse = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        page: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: 'Page number' }),
        ),
      }),
    },
  },
  description: 'Page number for supplied date',
}
export const EndpointCSVResponse = {
  content: { 'application/csv': { schema: Schema.instanceOf(File) } },
  description: 'Endpoint list CSV file',
}
export const EventResponse = {
  content: { 'application/json': { schema: EventSchema } },
  description: 'A Probely event',
}
export const EventListResponse = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        count: Schema.optionalKey(PaginationCountSchema),
        length: Schema.optionalKey(PaginationLengthSchema),
        page: Schema.optionalKey(PaginationPageSchema),
        page_total: Schema.optionalKey(PaginationPageTotalSchema),
        results: Schema.optionalKey(
          Schema.Array(EventSchema).annotate({ description: 'Event objects' }),
        ),
      }),
    },
  },
  description: 'Event list',
}
export const FindingResponse = {
  content: { 'application/json': { schema: FindingSchema } },
  description: 'Finding object',
}
export const FindingListResponse = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        count: Schema.optionalKey(PaginationCountSchema),
        length: Schema.optionalKey(PaginationLengthSchema),
        page: Schema.optionalKey(PaginationPageSchema),
        page_total: Schema.optionalKey(PaginationPageTotalSchema),
        results: Schema.optionalKey(
          Schema.Array(FindingSchema).annotate({ description: 'Finding objects.' }),
        ),
      }),
    },
  },
  description: 'Finding list',
}
export const ForbiddenErrorResponse = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        detail: Schema.optionalKey(Schema.String.annotate({ description: 'Error message.' })),
      }),
    },
  },
  description: 'Not allowed to perform operation',
}
export const FrameworkResponse = {
  content: { 'application/json': { schema: FrameworkSchema } },
  description: 'Framework object',
}
export const FrameworkListResponse = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        count: Schema.optionalKey(PaginationCountSchema),
        length: Schema.optionalKey(PaginationLengthSchema),
        page: Schema.optionalKey(PaginationPageSchema),
        page_total: Schema.optionalKey(PaginationPageTotalSchema),
        results: Schema.optionalKey(
          Schema.Array(FrameworkSchema).annotate({ description: 'Framework objects' }),
        ),
      }),
    },
  },
  description: 'Framework list',
}
export const IntegrationsAccountResponse = {
  content: { 'application/json': { schema: IntegrationsSchema } },
  description: 'Available and installed integrations in the account',
}
export const IntegrationsTargetResponse = {
  content: { 'application/json': { schema: IntegrationsSchema } },
  description: 'Available and installed integrations for the target',
}
export const InternalServerErrorResponse = {
  content: {
    'application/json': {
      schema: Schema.Struct({ detail: Schema.optionalKey(Schema.String) }).annotate({
        jsonSchemaExamples: [{ detail: 'Internal server error.' }],
      }),
    },
  },
  description: 'Internal server error',
}
export const InvoiceResponse = {
  content: { 'application/json': { schema: InvoiceSchema } },
  description: 'Charges',
}
export const JiraCloudFindingResponse = {
  content: { 'application/json': { schema: JiraFindingSchema } },
  description: 'Jira Cloud Finding configuration',
}
export const JiraCloudScopeResponse = {
  content: { 'application/json': { schema: JiraScopeSchema } },
  description: 'Jira Cloud Target configuration',
}
export const JiraIssuePriorityListResponse = {
  content: { 'application/json': { schema: Schema.Array(JiraIssuePrioritySchema) } },
  description: 'Jira issue priorities',
}
export const JiraIssueStatusListResponse = {
  content: { 'application/json': { schema: Schema.Array(JiraIssueStatusSchema) } },
  description: 'Jira issue statuses',
}
export const JiraIssueTypeListResponse = {
  content: { 'application/json': { schema: Schema.Array(JiraIssueTypeSchema) } },
  description: 'Jira issue types available in project',
}
export const JiraProjectListResponse = {
  content: { 'application/json': { schema: Schema.Array(JiraProjectSchema) } },
  description: 'Jira projects',
}
export const JiraServerFindingResponse = {
  content: { 'application/json': { schema: JiraFindingSchema } },
  description: 'Jira Server finding configuration',
}
export const JiraServerScopeResponse = {
  content: { 'application/json': { schema: JiraScopeSchema } },
  description: 'Jira Server target configuration',
}
export const LabelResponse = {
  content: { 'application/json': { schema: LabelSchema } },
  description: 'Label object',
}
export const LabelListResponse = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        count: Schema.optionalKey(PaginationCountSchema),
        length: Schema.optionalKey(PaginationLengthSchema),
        page: Schema.optionalKey(PaginationPageSchema),
        page_total: Schema.optionalKey(PaginationPageTotalSchema),
        results: Schema.optionalKey(
          Schema.Array(LabelSchema).annotate({ description: 'label objects.' }),
        ),
      }),
    },
  },
  description: 'Label list',
}
export const NeedsAttentionPieResponse = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        '0': Schema.Struct({
          '0': Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('needing attention')),
          ).annotate({ description: 'needing attention' }),
          '1': Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of targets' }),
          ),
          '2': Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('needs_atention')),
          ).annotate({ description: 'needs_atention' }),
        }).annotate({
          description:
            'These are arrays, they are being displayed as objects with numerical indexes due to limitations of the framework.\n',
        }),
        '1': Schema.Struct({
          '0': Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('no issues found')),
          ).annotate({ description: 'no issues found' }),
          '1': Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of targets' }),
          ),
          '2': Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('no_issues_found')),
          ).annotate({ description: 'no_issues_found' }),
        }).annotate({
          description:
            'These are arrays, they are being displayed as objects with numerical indexes due to limitations of the framework.\n',
        }),
      }),
    },
  },
  description: 'Success',
}
export const NeedsAttentionTopResponse = {
  content: {
    'application/json': {
      schema: Schema.Array(
        Schema.Struct({
          highs: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of high severity findings',
              jsonSchemaExamples: [3],
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Target id',
              jsonSchemaExamples: ['QJxMvgPebu0e'],
            }),
          ),
          lows: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of low severity findings',
              jsonSchemaExamples: [4],
            }),
          ),
          mediums: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of medium severity findings',
              jsonSchemaExamples: [8],
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Name', jsonSchemaExamples: ['Probely'] }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({
              description: "Target's site URL",
              jsonSchemaExamples: ['https://probely.com'],
            }),
          ),
        }),
      ),
    },
  },
  description: 'Success',
}
export const NoContentResponse = { description: 'Success' }
export const NotFoundErrorResponse = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        detail: Schema.optionalKey(Schema.String.annotate({ description: 'Not found.' })),
      }),
    },
  },
  description: 'Not found',
}
export const PlanListResponse = {
  content: { 'application/json': { schema: Schema.Array(PlanSchema) } },
  description: 'Plan list',
}
export const ReportResponse = {
  content: { 'application/pdf': { schema: Schema.instanceOf(File) } },
  description: 'Scan report PDF',
}
export const RiskTrendResponse = {
  content: {
    'application/json': {
      schema: Schema.Array(
        Schema.Struct({
          '0': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Date time' }),
          ),
          '1': Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Risk score' }),
          ),
        }),
      ),
    },
  },
  description: 'Risk trend plot data',
}
export const ScanResponse = {
  content: { 'application/json': { schema: ScanSchema } },
  description: 'Scan object',
}
export const ScanDatesResponse = {
  content: {
    'application/json': {
      schema: Schema.Array(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ).annotate({
        description: 'Dates for which there are scans',
        jsonSchemaExamples: [['2017-06-12', '2017-06-22']],
      }),
    },
  },
  description: 'Dates for which there are scans',
}
export const ScanListResponse = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        count: Schema.optionalKey(PaginationCountSchema),
        length: Schema.optionalKey(PaginationLengthSchema),
        page: Schema.optionalKey(PaginationPageSchema),
        page_total: Schema.optionalKey(PaginationPageTotalSchema),
        results: Schema.optionalKey(
          Schema.Array(ScanSchema).annotate({ description: 'Scan objects' }),
        ),
      }),
    },
  },
  description: 'Scan list',
}
export const ScheduledResponse = {
  content: { 'application/json': { schema: ScheduledSchema } },
  description: 'Scheduled scan object',
}
export const ScheduledArrayResponse = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        results: Schema.optionalKey(
          Schema.Array(ScheduledSchema).annotate({ description: 'Scheduled scan objects' }),
        ),
      }),
    },
  },
  description: 'Next scheduled scans',
}
export const ScheduledListResponse = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        count: Schema.optionalKey(PaginationCountSchema),
        length: Schema.optionalKey(PaginationLengthSchema),
        page: Schema.optionalKey(PaginationPageSchema),
        page_total: Schema.optionalKey(PaginationPageTotalSchema),
        results: Schema.optionalKey(
          Schema.Array(ScheduledSchema).annotate({ description: 'Scheduled scan objects' }),
        ),
      }),
    },
  },
  description: 'Scheduled scan list',
}
export const SeverityTrendResponse = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        results: Schema.optionalKey(
          Schema.Struct({
            high: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  '0': Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).annotate({ description: 'Date time' }),
                  ),
                  '1': Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({ description: 'Risk score' }),
                  ),
                }),
              ),
            ),
            low: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  '0': Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).annotate({ description: 'Date time' }),
                  ),
                  '1': Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({ description: 'Risk score' }),
                  ),
                }),
              ),
            ),
            medium: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  '0': Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).annotate({ description: 'Date time' }),
                  ),
                  '1': Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({ description: 'Risk score' }),
                  ),
                }),
              ),
            ),
          }),
        ),
        step: Schema.optionalKey(
          Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ).annotate({ description: '', jsonSchemaExamples: [86400] }),
        ),
      }),
    },
  },
  description: 'Severity trend plot data',
}
export const SiteResponse = {
  content: { 'application/json': { schema: SiteSchema } },
  description: 'Site object',
}
export const SlackResponse = {
  content: { 'application/json': { schema: SlackSchema } },
  description: 'Slack integration',
}
export const SuccessResponse = { description: 'Success' }
export const SuccessMessageResponse = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        message: Schema.optionalKey(Schema.String.annotate({ description: 'Message' })),
      }),
    },
  },
  description: 'Success',
}
export const TargetResponse = {
  content: { 'application/json': { schema: TargetSchema } },
  description: 'Target object',
}
export const TargetIdsResponse = {
  content: { 'application/json': { schema: TargetIdsSchema } },
  description: 'Target id list',
}
export const TargetListResponse = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        length: Schema.optionalKey(PaginationLengthSchema),
        page: Schema.optionalKey(PaginationPageSchema),
        page_total: Schema.optionalKey(PaginationPageTotalSchema),
        pagination_count: Schema.optionalKey(PaginationCountSchema),
        results: Schema.optionalKey(
          Schema.Array(TargetSchema).annotate({ description: 'Target objects' }),
        ),
      }),
    },
  },
  description: 'List of targets',
}
export const TokenResponse = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        token: Schema.optionalKey(TokenSchema),
        ttl: Schema.optionalKey(TtlSchema),
      }),
    },
  },
  description: 'Token and respective time to live',
}
export const TopVulnsResponse = {
  content: {
    'application/json': {
      schema: Schema.Array(
        Schema.Struct({
          '0': Schema.optionalKey(Schema.String.annotate({ description: 'Vulnerability name' })),
          '1': Schema.optionalKey(Schema.String.annotate({ description: 'Vulnerability count' })),
        }),
      ),
    },
  },
  description: 'Top vulnerabilities plot data',
}
export const UnauthorizedErrorResponse = {
  content: {
    'application/json': {
      schema: Schema.Struct({ detail: Schema.optionalKey(Schema.String) }).annotate({
        jsonSchemaExamples: [{ detail: 'Authentication credentials were not provided.' }],
      }),
    },
  },
  description: 'Access token is missing or invalid',
}
export const UserResponse = {
  content: { 'application/json': { schema: UserSchema } },
  description: 'User object',
}
export const UserListResponse = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        count: Schema.optionalKey(PaginationCountSchema),
        length: Schema.optionalKey(PaginationLengthSchema),
        page: Schema.optionalKey(PaginationPageSchema),
        page_total: Schema.optionalKey(PaginationPageTotalSchema),
        results: Schema.optionalKey(
          Schema.Array(UserSchema).annotate({ description: 'User objects' }),
        ),
      }),
    },
  },
  description: 'User list',
}
export const VulnerabilityDefinitionResponse = {
  content: { 'application/json': { schema: VulnerabilityDefinitionSchema } },
  description: 'Vulnerability definition object',
}
export const VulnerabilityDefinitionListResponse = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        count: Schema.optionalKey(PaginationCountSchema),
        length: Schema.optionalKey(PaginationLengthSchema),
        page: Schema.optionalKey(PaginationPageSchema),
        page_total: Schema.optionalKey(PaginationPageTotalSchema),
        results: Schema.optionalKey(
          Schema.Array(VulnerabilityDefinitionSchema).annotate({
            description: 'Vulnerability definition objects.',
          }),
        ),
      }),
    },
  },
  description: 'Vulnerability defitions list',
}
export const WebhookResponse = {
  content: { 'application/json': { schema: WebhookSchema } },
  description: 'Webhooks',
}
export const WebhookListResponse = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        count: Schema.optionalKey(PaginationCountSchema),
        length: Schema.optionalKey(PaginationLengthSchema),
        page: Schema.optionalKey(PaginationPageSchema),
        page_total: Schema.optionalKey(PaginationPageTotalSchema),
        results: Schema.optionalKey(
          Schema.Array(WebhookSchema).annotate({ description: 'Webhook objects' }),
        ),
      }),
    },
  },
  description: 'Webhook list',
}

export const getAccountIndexHandler = defineHandler({
  response: Schema.toStandardSchemaV1(AccountSchema),
})

export const postAuthObtainIndexHandler = defineHandler({
  json: Schema.toStandardSchemaV1(LoginSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ token: Schema.optionalKey(TokenSchema), ttl: Schema.optionalKey(TtlSchema) }),
  ),
})

export const postAuthRefreshIndexHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(TokenBodySchema) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ token: Schema.optionalKey(TokenSchema), ttl: Schema.optionalKey(TtlSchema) }),
  ),
})

export const postAuthRevokeIndexHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(TokenBodySchema) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ token: Schema.optionalKey(TokenSchema), ttl: Schema.optionalKey(TtlSchema) }),
  ),
})

export const postAuthVerifyIndexHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(TokenBodySchema) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ token: Schema.optionalKey(TokenSchema), ttl: Schema.optionalKey(TtlSchema) }),
  ),
})

export const getBillingIndexHandler = defineHandler({
  response: Schema.toStandardSchemaV1(BillingSchema),
})

export const putBillingIndexHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BillingSchema),
  response: Schema.toStandardSchemaV1(BillingSchema),
})

export const patchBillingIndexHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BillingSchema),
  response: Schema.toStandardSchemaV1(BillingSchema),
})

export const postBillingActionsIndexHandler = defineHandler({
  json: Schema.toStandardSchemaV1(TargetIdsSchema),
  response: Schema.toStandardSchemaV1(ActionSchema),
})

export const postBillingEstimateIndexHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SubscriptionSchema),
  response: Schema.toStandardSchemaV1(InvoiceSchema),
})

export const postBillingSubscribeIndexHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SubscriptionSchema),
  response: Schema.toStandardSchemaV1(InvoiceSchema),
})

export const postCheckIndexHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Struct({ token: EmailTokenSchema })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      message: Schema.optionalKey(Schema.String.annotate({ description: 'Message' })),
    }),
  ),
})

export const postEnterpriseAuthObtainIndexHandler = defineHandler({
  json: Schema.toStandardSchemaV1(LoginSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ token: Schema.optionalKey(TokenSchema), ttl: Schema.optionalKey(TtlSchema) }),
  ),
})

export const postEnterpriseAuthRefreshIndexHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(TokenBodySchema) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ token: Schema.optionalKey(TokenSchema), ttl: Schema.optionalKey(TtlSchema) }),
  ),
})

export const postEnterpriseAuthRevokeIndexHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(TokenBodySchema) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ token: Schema.optionalKey(TokenSchema), ttl: Schema.optionalKey(TtlSchema) }),
  ),
})

export const postEnterpriseAuthVerifyIndexHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(TokenBodySchema) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ token: Schema.optionalKey(TokenSchema), ttl: Schema.optionalKey(TtlSchema) }),
  ),
})

export const getEventsIndexHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.optionalKey(PaginationCountSchema),
      length: Schema.optionalKey(PaginationLengthSchema),
      page: Schema.optionalKey(PaginationPageSchema),
      page_total: Schema.optionalKey(PaginationPageTotalSchema),
      results: Schema.optionalKey(
        Schema.Array(EventSchema).annotate({ description: 'Event objects' }),
      ),
    }),
  ),
})

export const getEventsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: IdSchema })),
  response: Schema.toStandardSchemaV1(EventSchema),
})

export const getFrameworksIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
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
          .check(Schema.isInt())
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      length: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      ordering: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['-changed'] })),
      search: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.optionalKey(PaginationCountSchema),
      length: Schema.optionalKey(PaginationLengthSchema),
      page: Schema.optionalKey(PaginationPageSchema),
      page_total: Schema.optionalKey(PaginationPageTotalSchema),
      results: Schema.optionalKey(
        Schema.Array(FrameworkSchema).annotate({ description: 'Framework objects' }),
      ),
    }),
  ),
})

export const getFrameworksIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: IdSchema })),
  response: Schema.toStandardSchemaV1(FrameworkSchema),
})

export const getIntegrationsIndexHandler = defineHandler({
  response: Schema.toStandardSchemaV1(IntegrationsSchema),
})

export const getIntegrationsJiraCloudProjectsIndexHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(JiraProjectSchema)),
})

export const getIntegrationsJiraCloudProjectsProjectIdIssueTypesIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      project_id: Schema.String.annotate({ jsonSchemaExamples: ['10001'], readOnly: true }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(JiraIssueTypeSchema)),
})

export const getIntegrationsJiraCloudProjectsProjectIdIssueTypesIssueTypeIdPrioritiesIndexHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        project_id: Schema.String.annotate({ jsonSchemaExamples: ['10001'], readOnly: true }),
        issue_type_id: Schema.String.annotate({ jsonSchemaExamples: ['10003'], readOnly: true }),
      }),
    ),
    response: Schema.toStandardSchemaV1(Schema.Array(JiraIssuePrioritySchema)),
  })

export const getIntegrationsJiraCloudProjectsProjectIdIssueTypesIssueTypeIdStatusIndexHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        project_id: Schema.String.annotate({ jsonSchemaExamples: ['10001'], readOnly: true }),
        issue_type_id: Schema.String.annotate({ jsonSchemaExamples: ['10003'], readOnly: true }),
      }),
    ),
    response: Schema.toStandardSchemaV1(Schema.Array(JiraIssueStatusSchema)),
  })

export const getIntegrationsJiraServerProjectsIndexHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(JiraProjectSchema)),
})

export const getIntegrationsJiraServerProjectsProjectIdIssueTypesIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      project_id: Schema.String.annotate({ jsonSchemaExamples: ['10001'], readOnly: true }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(JiraIssueTypeSchema)),
})

export const getIntegrationsJiraServerProjectsProjectIdIssueTypesIssueTypeIdPrioritiesIndexHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        project_id: Schema.String.annotate({ jsonSchemaExamples: ['10001'], readOnly: true }),
        issue_type_id: Schema.String.annotate({ jsonSchemaExamples: ['10003'], readOnly: true }),
      }),
    ),
    response: Schema.toStandardSchemaV1(Schema.Array(JiraIssuePrioritySchema)),
  })

export const getIntegrationsJiraServerProjectsProjectIdIssueTypesIssueTypeIdStatusIndexHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        project_id: Schema.String.annotate({ jsonSchemaExamples: ['10001'], readOnly: true }),
        issue_type_id: Schema.String.annotate({ jsonSchemaExamples: ['10003'], readOnly: true }),
      }),
    ),
    response: Schema.toStandardSchemaV1(Schema.Array(JiraIssueStatusSchema)),
  })

export const getKeysIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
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
          .check(Schema.isInt())
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      length: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      ordering: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['-changed'] })),
      search: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.optionalKey(PaginationCountSchema),
      length: Schema.optionalKey(PaginationLengthSchema),
      page: Schema.optionalKey(PaginationPageSchema),
      page_total: Schema.optionalKey(PaginationPageTotalSchema),
      results: Schema.optionalKey(
        Schema.Array(KeySchema).annotate({ description: 'API key objects' }),
      ),
    }),
  ),
})

export const postKeysIndexHandler = defineHandler({
  json: Schema.toStandardSchemaV1(APIKeySchema),
  response: Schema.toStandardSchemaV1(APIKeySchema),
})

export const getKeysIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: IdSchema })),
  response: Schema.toStandardSchemaV1(APIKeySchema),
})

export const deleteKeysIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: IdSchema })),
})

export const getLabelsIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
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
          .check(Schema.isInt())
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      length: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      ordering: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['-changed'] })),
      search: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.optionalKey(PaginationCountSchema),
      length: Schema.optionalKey(PaginationLengthSchema),
      page: Schema.optionalKey(PaginationPageSchema),
      page_total: Schema.optionalKey(PaginationPageTotalSchema),
      results: Schema.optionalKey(
        Schema.Array(LabelSchema).annotate({ description: 'label objects.' }),
      ),
    }),
  ),
})

export const postLabelsIndexHandler = defineHandler({
  json: Schema.toStandardSchemaV1(LabelSchema),
  response: Schema.toStandardSchemaV1(LabelSchema),
})

export const getLabelsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: IdSchema })),
  response: Schema.toStandardSchemaV1(LabelSchema),
})

export const putLabelsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: IdSchema })),
  json: Schema.toStandardSchemaV1(LabelSchema),
  response: Schema.toStandardSchemaV1(LabelSchema),
})

export const deleteLabelsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: IdSchema })),
})

export const patchLabelsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: IdSchema })),
  json: Schema.toStandardSchemaV1(LabelSchema),
  response: Schema.toStandardSchemaV1(LabelSchema),
})

export const getPlansIndexHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(PlanSchema)),
})

export const getProfileIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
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
          .check(Schema.isInt())
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      length: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      ordering: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['-changed'] })),
      search: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const postProfileChangePasswordIndexHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      confpassword: (() => {
        const M0 = Schema.Unknown.annotate({ description: 'New user password (confirmation)' })
        const M1 = PasswordSchema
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
      })(),
      current_password: (() => {
        const M0 = Schema.Unknown.annotate({ description: 'Current user password' })
        const M1 = PasswordSchema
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
      })(),
      password: (() => {
        const M0 = Schema.Unknown.annotate({ description: 'New user password' })
        const M1 = PasswordSchema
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
      })(),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      message: Schema.optionalKey(Schema.String.annotate({ description: 'Message' })),
    }),
  ),
})

export const postResetIndexHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Struct({ email: UsernameSchema })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      message: Schema.optionalKey(Schema.String.annotate({ description: 'Message' })),
    }),
  ),
})

export const postSetpasswordIndexHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      confpassword: (() => {
        const M0 = Schema.Unknown.annotate({ description: 'New user password (confirmation)' })
        const M1 = PasswordSchema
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
      })(),
      password: (() => {
        const M0 = Schema.Unknown.annotate({ description: 'New user password' })
        const M1 = PasswordSchema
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
      })(),
      token: EmailTokenSchema,
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      message: Schema.optionalKey(Schema.String.annotate({ description: 'Message' })),
    }),
  ),
})

export const postTargetActionsIndexHandler = defineHandler({
  json: Schema.toStandardSchemaV1(TargetIdsSchema),
  response: Schema.toStandardSchemaV1(ActionsSchema),
})

export const getTargetsIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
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
          .check(Schema.isInt())
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      length: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      ordering: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['-changed'] })),
      search: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      length: Schema.optionalKey(PaginationLengthSchema),
      page: Schema.optionalKey(PaginationPageSchema),
      page_total: Schema.optionalKey(PaginationPageTotalSchema),
      pagination_count: Schema.optionalKey(PaginationCountSchema),
      results: Schema.optionalKey(
        Schema.Array(TargetSchema).annotate({ description: 'Target objects' }),
      ),
    }),
  ),
})

export const postTargetsIndexHandler = defineHandler({
  json: Schema.toStandardSchemaV1(TargetSchema),
  response: Schema.toStandardSchemaV1(TargetSchema),
})

export const postTargetsActivateIndexHandler = defineHandler({
  json: Schema.toStandardSchemaV1(TargetIdsSchema),
  response: Schema.toStandardSchemaV1(TargetIdsSchema),
})

export const getTargetsAllAverageFixTimeIndexHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      results: Schema.optionalKey(
        Schema.Struct({
          high: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Average fix time in seconds for high severity findings',
              jsonSchemaExamples: [2],
            }),
          ),
          low: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Average fix time in seconds for low severity findings',
              jsonSchemaExamples: [3],
            }),
          ),
          medium: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Average fix time in seconds for medium severity findings',
              jsonSchemaExamples: [5],
            }),
          ),
        }),
      ),
    }),
  ),
})

export const getTargetsAllNeedsAttentionPieIndexHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      '0': Schema.Struct({
        '0': Schema.String.pipe(
          Schema.withDecodingDefault(Effect.succeed('needing attention')),
        ).annotate({ description: 'needing attention' }),
        '1': Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of targets' }),
        ),
        '2': Schema.String.pipe(
          Schema.withDecodingDefault(Effect.succeed('needs_atention')),
        ).annotate({ description: 'needs_atention' }),
      }).annotate({
        description:
          'These are arrays, they are being displayed as objects with numerical indexes due to limitations of the framework.\n',
      }),
      '1': Schema.Struct({
        '0': Schema.String.pipe(
          Schema.withDecodingDefault(Effect.succeed('no issues found')),
        ).annotate({ description: 'no issues found' }),
        '1': Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of targets' }),
        ),
        '2': Schema.String.pipe(
          Schema.withDecodingDefault(Effect.succeed('no_issues_found')),
        ).annotate({ description: 'no_issues_found' }),
      }).annotate({
        description:
          'These are arrays, they are being displayed as objects with numerical indexes due to limitations of the framework.\n',
      }),
    }),
  ),
})

export const getTargetsAllNeedsAttentionTopIndexHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        highs: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Number of high severity findings',
            jsonSchemaExamples: [3],
          }),
        ),
        id: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Target id',
            jsonSchemaExamples: ['QJxMvgPebu0e'],
          }),
        ),
        lows: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Number of low severity findings',
            jsonSchemaExamples: [4],
          }),
        ),
        mediums: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Number of medium severity findings',
            jsonSchemaExamples: [8],
          }),
        ),
        name: Schema.optionalKey(
          Schema.String.annotate({ description: 'Name', jsonSchemaExamples: ['Probely'] }),
        ),
        url: Schema.optionalKey(
          Schema.String.annotate({
            description: "Target's site URL",
            jsonSchemaExamples: ['https://probely.com'],
          }),
        ),
      }),
    ),
  ),
})

export const getTargetsAllRiskTrendIndexHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        '0': Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'Date time' }),
        ),
        '1': Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: 'Risk score' }),
        ),
      }),
    ),
  ),
})

export const getTargetsAllScansIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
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
          .check(Schema.isInt())
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      length: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      ordering: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['-changed'] })),
      search: Schema.optionalKey(Schema.String),
      started: Schema.optionalKey(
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
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
          ),
        ),
      ),
      status: Schema.optionalKey(ScanStatusSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.optionalKey(PaginationCountSchema),
      length: Schema.optionalKey(PaginationLengthSchema),
      page: Schema.optionalKey(PaginationPageSchema),
      page_total: Schema.optionalKey(PaginationPageTotalSchema),
      results: Schema.optionalKey(
        Schema.Array(ScanSchema).annotate({ description: 'Scan objects' }),
      ),
    }),
  ),
})

export const getTargetsAllScheduledscansExpandedIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      length: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      results: Schema.optionalKey(
        Schema.Array(ScheduledSchema).annotate({ description: 'Scheduled scan objects' }),
      ),
    }),
  ),
})

export const getTargetsAllSeverityTrendIndexHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      results: Schema.optionalKey(
        Schema.Struct({
          high: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                '0': Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({ description: 'Date time' }),
                ),
                '1': Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({ description: 'Risk score' }),
                ),
              }),
            ),
          ),
          low: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                '0': Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({ description: 'Date time' }),
                ),
                '1': Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({ description: 'Risk score' }),
                ),
              }),
            ),
          ),
          medium: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                '0': Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({ description: 'Date time' }),
                ),
                '1': Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({ description: 'Risk score' }),
                ),
              }),
            ),
          ),
        }),
      ),
      step: Schema.optionalKey(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ).annotate({ description: '', jsonSchemaExamples: [86400] }),
      ),
    }),
  ),
})

export const getTargetsAllTopVulnsIndexHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        '0': Schema.optionalKey(Schema.String.annotate({ description: 'Vulnerability name' })),
        '1': Schema.optionalKey(Schema.String.annotate({ description: 'Vulnerability count' })),
      }),
    ),
  ),
})

export const postTargetsArchiveIndexHandler = defineHandler({
  json: Schema.toStandardSchemaV1(TargetIdsSchema),
  response: Schema.toStandardSchemaV1(TargetIdsSchema),
})

export const postTargetsArchivedIndexHandler = defineHandler({
  json: Schema.toStandardSchemaV1(TargetIdsSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      length: Schema.optionalKey(PaginationLengthSchema),
      page: Schema.optionalKey(PaginationPageSchema),
      page_total: Schema.optionalKey(PaginationPageTotalSchema),
      pagination_count: Schema.optionalKey(PaginationCountSchema),
      results: Schema.optionalKey(
        Schema.Array(TargetSchema).annotate({ description: 'Target objects' }),
      ),
    }),
  ),
})

export const getTargetsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: IdSchema })),
  response: Schema.toStandardSchemaV1(TargetSchema),
})

export const putTargetsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: IdSchema })),
  json: Schema.toStandardSchemaV1(TargetSchema),
  response: Schema.toStandardSchemaV1(TargetSchema),
})

export const deleteTargetsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: IdSchema })),
})

export const patchTargetsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: IdSchema })),
  json: Schema.toStandardSchemaV1(TargetSchema),
  response: Schema.toStandardSchemaV1(TargetSchema),
})

export const getTargetsTargetIdAssetsIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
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
          .check(Schema.isInt())
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      length: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      ordering: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['-changed'] })),
      search: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.optionalKey(PaginationCountSchema),
      length: Schema.optionalKey(PaginationLengthSchema),
      page: Schema.optionalKey(PaginationPageSchema),
      page_total: Schema.optionalKey(PaginationPageTotalSchema),
      results: Schema.optionalKey(
        Schema.Array(AssetSchema).annotate({ description: 'Asset objects.' }),
      ),
    }),
  ),
})

export const postTargetsTargetIdAssetsIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema })),
  json: Schema.toStandardSchemaV1(AssetSchema),
  response: Schema.toStandardSchemaV1(AssetSchema),
})

export const getTargetsTargetIdAssetsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema, id: IdSchema })),
  response: Schema.toStandardSchemaV1(AssetSchema),
})

export const putTargetsTargetIdAssetsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema, id: IdSchema })),
  json: Schema.toStandardSchemaV1(AssetSchema),
  response: Schema.toStandardSchemaV1(AssetSchema),
})

export const deleteTargetsTargetIdAssetsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema, id: IdSchema })),
})

export const patchTargetsTargetIdAssetsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema, id: IdSchema })),
  json: Schema.toStandardSchemaV1(AssetSchema),
  response: Schema.toStandardSchemaV1(AssetSchema),
})

export const postTargetsTargetIdAssetsIdVerifyIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema, id: IdSchema })),
  json: Schema.toStandardSchemaV1(Schema.Struct({ type: VerificationTypeSchema })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      message: Schema.optionalKey(Schema.String.annotate({ description: 'Message' })),
    }),
  ),
})

export const getTargetsTargetIdAverageFixTimeIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      results: Schema.optionalKey(
        Schema.Struct({
          high: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Average fix time in seconds for high severity findings',
              jsonSchemaExamples: [2],
            }),
          ),
          low: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Average fix time in seconds for low severity findings',
              jsonSchemaExamples: [3],
            }),
          ),
          medium: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Average fix time in seconds for medium severity findings',
              jsonSchemaExamples: [5],
            }),
          ),
        }),
      ),
    }),
  ),
})

export const getTargetsTargetIdEventsIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.optionalKey(PaginationCountSchema),
      length: Schema.optionalKey(PaginationLengthSchema),
      page: Schema.optionalKey(PaginationPageSchema),
      page_total: Schema.optionalKey(PaginationPageTotalSchema),
      results: Schema.optionalKey(
        Schema.Array(EventSchema).annotate({ description: 'Event objects' }),
      ),
    }),
  ),
})

export const getTargetsTargetIdEventsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema, id: IdSchema })),
  response: Schema.toStandardSchemaV1(EventSchema),
})

export const getTargetsTargetIdFindingsIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      scan: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      severity: Schema.optionalKey(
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
          .pipe(Schema.decodeTo(Schema.Literals([10, 20, 30])))
          .annotate({
            description:
              'Severity, how serious the issue is considered:\n  * 10 - low\n  * 20 - medium\n  * 30 - high\n',
          }),
      ),
      state: Schema.optionalKey(FindingStateSchema),
      assignee: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      label: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      page: Schema.optionalKey(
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
          .check(Schema.isInt())
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      length: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      ordering: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['-changed'] })),
      search: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.optionalKey(PaginationCountSchema),
      length: Schema.optionalKey(PaginationLengthSchema),
      page: Schema.optionalKey(PaginationPageSchema),
      page_total: Schema.optionalKey(PaginationPageTotalSchema),
      results: Schema.optionalKey(
        Schema.Array(FindingSchema).annotate({ description: 'Finding objects.' }),
      ),
    }),
  ),
})

export const postTargetsTargetIdFindingsBulkReportIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema })),
  json: Schema.toStandardSchemaV1(FindingBulkIdsSchema),
})

export const postTargetsTargetIdFindingsBulkRetestIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema })),
  json: Schema.toStandardSchemaV1(FindingBulkRetestSchema),
})

export const patchTargetsTargetIdFindingsBulkUpdateIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema })),
  json: Schema.toStandardSchemaV1(FindingBulkUpdateSchema),
})

export const getTargetsTargetIdFindingsReportIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
})

export const getTargetsTargetIdFindingsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema, id: IdSchema })),
  response: Schema.toStandardSchemaV1(FindingSchema),
})

export const putTargetsTargetIdFindingsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema, id: IdSchema })),
  json: Schema.toStandardSchemaV1(FindingUpdateSchema),
  response: Schema.toStandardSchemaV1(FindingSchema),
})

export const patchTargetsTargetIdFindingsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema, id: IdSchema })),
  json: Schema.toStandardSchemaV1(FindingUpdateSchema),
  response: Schema.toStandardSchemaV1(FindingSchema),
})

export const getTargetsTargetIdFindingsIdIntegrationsJiraCloudIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema, id: IdSchema })),
  response: Schema.toStandardSchemaV1(JiraFindingSchema),
})

export const putTargetsTargetIdFindingsIdIntegrationsJiraCloudIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema, id: IdSchema })),
  json: Schema.toStandardSchemaV1(JiraFindingSchema),
  response: Schema.toStandardSchemaV1(JiraFindingSchema),
})

export const patchTargetsTargetIdFindingsIdIntegrationsJiraCloudIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema, id: IdSchema })),
  json: Schema.toStandardSchemaV1(JiraFindingSchema),
  response: Schema.toStandardSchemaV1(JiraFindingSchema),
})

export const getTargetsTargetIdFindingsIdIntegrationsJiraServerIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema, id: IdSchema })),
  response: Schema.toStandardSchemaV1(JiraFindingSchema),
})

export const putTargetsTargetIdFindingsIdIntegrationsJiraServerIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema, id: IdSchema })),
  json: Schema.toStandardSchemaV1(JiraFindingSchema),
  response: Schema.toStandardSchemaV1(JiraFindingSchema),
})

export const patchTargetsTargetIdFindingsIdIntegrationsJiraServerIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema, id: IdSchema })),
  json: Schema.toStandardSchemaV1(JiraFindingSchema),
  response: Schema.toStandardSchemaV1(JiraFindingSchema),
})

export const getTargetsTargetIdFindingsIdLogIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema, id: IdSchema })),
  response: Schema.toStandardSchemaV1(Schema.Array(ActivitySchema)),
})

export const postTargetsTargetIdFindingsIdRetestIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema, id: IdSchema })),
  response: Schema.toStandardSchemaV1(ScanSchema),
})

export const getTargetsTargetIdIntegrationsIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema })),
  response: Schema.toStandardSchemaV1(IntegrationsSchema),
})

export const getTargetsTargetIdIntegrationsJiraCloudIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema })),
  response: Schema.toStandardSchemaV1(JiraScopeSchema),
})

export const putTargetsTargetIdIntegrationsJiraCloudIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema })),
  json: Schema.toStandardSchemaV1(JiraScopeSchema),
  response: Schema.toStandardSchemaV1(JiraScopeSchema),
})

export const patchTargetsTargetIdIntegrationsJiraCloudIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema })),
  json: Schema.toStandardSchemaV1(JiraScopeSchema),
  response: Schema.toStandardSchemaV1(JiraScopeSchema),
})

export const getTargetsTargetIdIntegrationsJiraServerIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema })),
  response: Schema.toStandardSchemaV1(JiraScopeSchema),
})

export const putTargetsTargetIdIntegrationsJiraServerIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema })),
  json: Schema.toStandardSchemaV1(JiraScopeSchema),
  response: Schema.toStandardSchemaV1(JiraScopeSchema),
})

export const patchTargetsTargetIdIntegrationsJiraServerIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema })),
  json: Schema.toStandardSchemaV1(JiraScopeSchema),
  response: Schema.toStandardSchemaV1(JiraScopeSchema),
})

export const getTargetsTargetIdIntegrationsSlackIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema })),
  response: Schema.toStandardSchemaV1(SlackSchema),
})

export const putTargetsTargetIdIntegrationsSlackIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema })),
  json: Schema.toStandardSchemaV1(SlackSchema),
  response: Schema.toStandardSchemaV1(SlackSchema),
})

export const patchTargetsTargetIdIntegrationsSlackIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema })),
  json: Schema.toStandardSchemaV1(SlackSchema),
  response: Schema.toStandardSchemaV1(SlackSchema),
})

export const getTargetsTargetIdKeysIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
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
          .check(Schema.isInt())
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      length: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      ordering: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['-changed'] })),
      search: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.optionalKey(PaginationCountSchema),
      length: Schema.optionalKey(PaginationLengthSchema),
      page: Schema.optionalKey(PaginationPageSchema),
      page_total: Schema.optionalKey(PaginationPageTotalSchema),
      results: Schema.optionalKey(
        Schema.Array(KeySchema).annotate({ description: 'API key objects' }),
      ),
    }),
  ),
})

export const postTargetsTargetIdKeysIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema })),
  json: Schema.toStandardSchemaV1(APIKeySchema),
  response: Schema.toStandardSchemaV1(APIKeySchema),
})

export const getTargetsTargetIdKeysIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema, id: IdSchema })),
  response: Schema.toStandardSchemaV1(APIKeySchema),
})

export const deleteTargetsTargetIdKeysIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema, id: IdSchema })),
})

export const getTargetsTargetIdRiskTrendIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema })),
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        '0': Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'Date time' }),
        ),
        '1': Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: 'Risk score' }),
        ),
      }),
    ),
  ),
})

export const postTargetsTargetIdScanNowIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      scan_profile: Schema.optionalKey(
        Schema.Literals(['safe', 'normal', 'full', 'lightning']).annotate({
          description: "Override the target's `scan_profile`.\n",
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ScanSchema),
})

export const getTargetsTargetIdScansIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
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
          .check(Schema.isInt())
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      length: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      ordering: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['-changed'] })),
      search: Schema.optionalKey(Schema.String),
      started: Schema.optionalKey(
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
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
          ),
        ),
      ),
      status: Schema.optionalKey(ScanStatusSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.optionalKey(PaginationCountSchema),
      length: Schema.optionalKey(PaginationLengthSchema),
      page: Schema.optionalKey(PaginationPageSchema),
      page_total: Schema.optionalKey(PaginationPageTotalSchema),
      results: Schema.optionalKey(
        Schema.Array(ScanSchema).annotate({ description: 'Scan objects' }),
      ),
    }),
  ),
})

export const getTargetsTargetIdScansDatesIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema })),
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({
      description: 'Dates for which there are scans',
      jsonSchemaExamples: [['2017-06-12', '2017-06-22']],
    }),
  ),
})

export const getTargetsTargetIdScansRetrievePageIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      length: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      date: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'Page number' }),
      ),
    }),
  ),
})

export const getTargetsTargetIdScansIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema, id: IdSchema })),
  response: Schema.toStandardSchemaV1(ScanSchema),
})

export const postTargetsTargetIdScansIdCancelIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema, id: IdSchema })),
  response: Schema.toStandardSchemaV1(ScanSchema),
})

export const getTargetsTargetIdScansIdEndpointsIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema, id: IdSchema })),
})

export const getTargetsTargetIdScansIdReportIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema, id: IdSchema })),
})

export const getTargetsTargetIdScansIdReportDefaultIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema, id: IdSchema })),
})

export const getTargetsTargetIdScansIdReportOwaspIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema, id: IdSchema })),
})

export const getTargetsTargetIdScansIdReportPciIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema, id: IdSchema })),
})

export const getTargetsTargetIdScheduledscansIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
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
          .check(Schema.isInt())
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      length: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      ordering: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['-changed'] })),
      search: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.optionalKey(PaginationCountSchema),
      length: Schema.optionalKey(PaginationLengthSchema),
      page: Schema.optionalKey(PaginationPageSchema),
      page_total: Schema.optionalKey(PaginationPageTotalSchema),
      results: Schema.optionalKey(
        Schema.Array(ScheduledSchema).annotate({ description: 'Scheduled scan objects' }),
      ),
    }),
  ),
})

export const postTargetsTargetIdScheduledscansIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      date_time: ScanDateTimeSchema,
      recurrence: Schema.optionalKey(RecurrenceSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(ScheduledSchema),
})

export const getTargetsTargetIdScheduledscansExpandedIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      length: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      results: Schema.optionalKey(
        Schema.Array(ScheduledSchema).annotate({ description: 'Scheduled scan objects' }),
      ),
    }),
  ),
})

export const getTargetsTargetIdScheduledscansIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema, id: IdSchema })),
  response: Schema.toStandardSchemaV1(ScheduledSchema),
})

export const putTargetsTargetIdScheduledscansIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema, id: IdSchema })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      date_time: ScanDateTimeSchema,
      recurrence: Schema.optionalKey(RecurrenceSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(ScheduledSchema),
})

export const deleteTargetsTargetIdScheduledscansIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema, id: IdSchema })),
})

export const patchTargetsTargetIdScheduledscansIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema, id: IdSchema })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      date_time: ScanDateTimeSchema,
      recurrence: Schema.optionalKey(RecurrenceSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(ScheduledSchema),
})

export const getTargetsTargetIdSeverityTrendIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      results: Schema.optionalKey(
        Schema.Struct({
          high: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                '0': Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({ description: 'Date time' }),
                ),
                '1': Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({ description: 'Risk score' }),
                ),
              }),
            ),
          ),
          low: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                '0': Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({ description: 'Date time' }),
                ),
                '1': Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({ description: 'Risk score' }),
                ),
              }),
            ),
          ),
          medium: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                '0': Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({ description: 'Date time' }),
                ),
                '1': Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({ description: 'Risk score' }),
                ),
              }),
            ),
          ),
        }),
      ),
      step: Schema.optionalKey(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ).annotate({ description: '', jsonSchemaExamples: [86400] }),
      ),
    }),
  ),
})

export const getTargetsTargetIdSiteIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema })),
  response: Schema.toStandardSchemaV1(SiteSchema),
})

export const putTargetsTargetIdSiteIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema })),
  json: Schema.toStandardSchemaV1(SiteSchema),
  response: Schema.toStandardSchemaV1(SiteSchema),
})

export const patchTargetsTargetIdSiteIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema })),
  json: Schema.toStandardSchemaV1(SiteSchema),
  response: Schema.toStandardSchemaV1(SiteSchema),
})

export const postTargetsTargetIdSiteVerifyIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema })),
  json: Schema.toStandardSchemaV1(Schema.Struct({ type: VerificationTypeSchema })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      message: Schema.optionalKey(Schema.String.annotate({ description: 'Message' })),
    }),
  ),
})

export const getTargetsTargetIdTopVulnsIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema })),
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        '0': Schema.optionalKey(Schema.String.annotate({ description: 'Vulnerability name' })),
        '1': Schema.optionalKey(Schema.String.annotate({ description: 'Vulnerability count' })),
      }),
    ),
  ),
})

export const getTargetsTargetIdWebhooksIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.optionalKey(PaginationCountSchema),
      length: Schema.optionalKey(PaginationLengthSchema),
      page: Schema.optionalKey(PaginationPageSchema),
      page_total: Schema.optionalKey(PaginationPageTotalSchema),
      results: Schema.optionalKey(
        Schema.Array(WebhookSchema).annotate({ description: 'Webhook objects' }),
      ),
    }),
  ),
})

export const postTargetsTargetIdWebhooksIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema })),
  json: Schema.toStandardSchemaV1(WebhookSchema),
  response: Schema.toStandardSchemaV1(WebhookSchema),
})

export const getTargetsTargetIdWebhooksIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema, id: IdSchema })),
  response: Schema.toStandardSchemaV1(WebhookSchema),
})

export const putTargetsTargetIdWebhooksIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema, id: IdSchema })),
  json: Schema.toStandardSchemaV1(WebhookSchema),
  response: Schema.toStandardSchemaV1(WebhookSchema),
})

export const deleteTargetsTargetIdWebhooksIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema, id: IdSchema })),
})

export const patchTargetsTargetIdWebhooksIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema, id: IdSchema })),
  json: Schema.toStandardSchemaV1(WebhookSchema),
  response: Schema.toStandardSchemaV1(WebhookSchema),
})

export const getUsersIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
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
          .check(Schema.isInt())
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      length: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      ordering: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['-changed'] })),
      search: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.optionalKey(PaginationCountSchema),
      length: Schema.optionalKey(PaginationLengthSchema),
      page: Schema.optionalKey(PaginationPageSchema),
      page_total: Schema.optionalKey(PaginationPageTotalSchema),
      results: Schema.optionalKey(
        Schema.Array(UserSchema).annotate({ description: 'User objects' }),
      ),
    }),
  ),
})

export const postUsersIndexHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      email: UserEmailSchema,
      is_admin: Schema.optionalKey(UserIsAdminSchema),
      name: UserNameSchema,
      title: Schema.optionalKey(UserTitleSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const getUsersIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: IdSchema })),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const putUsersIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: IdSchema })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      email: UserEmailSchema,
      is_admin: Schema.optionalKey(UserIsAdminSchema),
      name: UserNameSchema,
      title: Schema.optionalKey(UserTitleSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const deleteUsersIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: IdSchema })),
})

export const patchUsersIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: IdSchema })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      email: UserEmailSchema,
      is_admin: Schema.optionalKey(UserIsAdminSchema),
      name: UserNameSchema,
      title: Schema.optionalKey(UserTitleSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const getVulnerabilityDefinitionsIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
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
          .check(Schema.isInt())
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      length: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      ordering: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['-changed'] })),
      search: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.optionalKey(PaginationCountSchema),
      length: Schema.optionalKey(PaginationLengthSchema),
      page: Schema.optionalKey(PaginationPageSchema),
      page_total: Schema.optionalKey(PaginationPageTotalSchema),
      results: Schema.optionalKey(
        Schema.Array(VulnerabilityDefinitionSchema).annotate({
          description: 'Vulnerability definition objects.',
        }),
      ),
    }),
  ),
})

export const getVulnerabilityDefinitionsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: IdSchema })),
  response: Schema.toStandardSchemaV1(VulnerabilityDefinitionSchema),
})

export const getWebhooksIndexHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.optionalKey(PaginationCountSchema),
      length: Schema.optionalKey(PaginationLengthSchema),
      page: Schema.optionalKey(PaginationPageSchema),
      page_total: Schema.optionalKey(PaginationPageTotalSchema),
      results: Schema.optionalKey(
        Schema.Array(WebhookSchema).annotate({ description: 'Webhook objects' }),
      ),
    }),
  ),
})

export const postWebhooksIndexHandler = defineHandler({
  json: Schema.toStandardSchemaV1(WebhookSchema),
  response: Schema.toStandardSchemaV1(WebhookSchema),
})

export const getWebhooksIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: IdSchema })),
  response: Schema.toStandardSchemaV1(WebhookSchema),
})

export const putWebhooksIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: IdSchema })),
  json: Schema.toStandardSchemaV1(WebhookSchema),
  response: Schema.toStandardSchemaV1(WebhookSchema),
})

export const deleteWebhooksIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: IdSchema })),
})

export const patchWebhooksIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: IdSchema })),
  json: Schema.toStandardSchemaV1(WebhookSchema),
  response: Schema.toStandardSchemaV1(WebhookSchema),
})
