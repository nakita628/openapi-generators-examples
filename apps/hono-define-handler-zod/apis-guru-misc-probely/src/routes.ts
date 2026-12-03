import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const IdSchema = z
  .string()
  .meta({ description: 'Object id.', examples: ['jMXUw-BE_2vd'], readOnly: true })

export type Id = z.infer<typeof IdSchema>

export const TokenSchema = z
  .string()
  .meta({
    description: 'Authentication token',
    examples: [
      'eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJqdGkiOiJKR3ZRSTkzSTJhc0oiLCJ0ZW5hbnQiOiJwcm9iZWx5IiwidXNlcm5hbWUiOiJxd2VAZGVmbnVsbC5ldSJ9.7KtUn-Oy8aevOCv2lAnDroAJojLXmm7m2A4CX5cjwAk',
    ],
    readOnly: true,
  })

export type Token = z.infer<typeof TokenSchema>

export const NameSchema = z
  .string()
  .default('')
  .meta({ description: 'Custom name for the resource', examples: ['Object name'] })

export type Name = z.infer<typeof NameSchema>

export const APIKeySchema = z
  .object({
    id: IdSchema.exactOptional(),
    key: TokenSchema.exactOptional(),
    name: NameSchema.exactOptional(),
  })
  .meta({ description: 'API Key object' })

export type APIKey = z.infer<typeof APIKeySchema>

export const AccountAutoCollectionSchema = z
  .enum(['on', 'off'])
  .meta({
    description: 'Collection for the next billing period is autommatic/manual',
    examples: ['on'],
    readOnly: true,
  })

export type AccountAutoCollection = z.infer<typeof AccountAutoCollectionSchema>

export const AccountBalanceSchema = z
  .int()
  .meta({ description: 'Account balance in cents', examples: [0] })

export type AccountBalance = z.infer<typeof AccountBalanceSchema>

export const CurrencyCodeSchema = z
  .string()
  .meta({ description: '3 letter currency code', examples: ['EUR'] })

export type CurrencyCode = z.infer<typeof CurrencyCodeSchema>

export const FreeTargetQuantitySchema = z
  .int()
  .meta({ description: 'Number of free targets', examples: [3] })

export type FreeTargetQuantity = z.infer<typeof FreeTargetQuantitySchema>

export const HasUsedTrialSchema = z
  .boolean()
  .meta({ description: "Has account used up it's trial", examples: [true] })

export type HasUsedTrial = z.infer<typeof HasUsedTrialSchema>

export const AccountNextBillingAtSchema = z.iso
  .date()
  .meta({
    description: 'Date of next billing',
    examples: ['2018-01-31T16:32:17.238553Z'],
    readOnly: true,
  })

export type AccountNextBillingAt = z.infer<typeof AccountNextBillingAtSchema>

export const PlanAllowedScanProfilesSchema = z
  .array(z.string().meta({ examples: ['normal'] }))
  .meta({ description: 'List of scan profiles allowed by the plan' })

export type PlanAllowedScanProfiles = z.infer<typeof PlanAllowedScanProfilesSchema>

export const PlanChargeModelSchema = z
  .enum(['per_unit', 'flat_fee'])
  .meta({
    description:
      '* per_unit - each target is paid independently\n* flat_fee - targets are paid as a pool\n',
    examples: ['per_unit'],
    readOnly: true,
  })

export type PlanChargeModel = z.infer<typeof PlanChargeModelSchema>

export const DescSchema = z
  .string()
  .default('')
  .meta({ description: 'Custom description for the resource', examples: ['Object description'] })

export type Desc = z.infer<typeof DescSchema>

export const PlanIsTrialSchema = z
  .boolean()
  .meta({ description: 'Is this a trial plan', examples: [false] })

export type PlanIsTrial = z.infer<typeof PlanIsTrialSchema>

export const BillingPeriodSchema = z
  .string()
  .meta({ description: 'Number of of period unit between charges', examples: [1] })

export type BillingPeriod = z.infer<typeof BillingPeriodSchema>

export const BillingPeriodUnitSchema = z
  .enum(['month', 'year'])
  .meta({ description: 'Unit of billing period' })

export type BillingPeriodUnit = z.infer<typeof BillingPeriodUnitSchema>

export const PriceSchema = z.int().meta({ description: 'Price in cents', examples: [5000] })

export type Price = z.infer<typeof PriceSchema>

export const PlanSchema = z.object({
  allowed_scan_profiles: PlanAllowedScanProfilesSchema.exactOptional(),
  charge_model: PlanChargeModelSchema.exactOptional(),
  currency_code: CurrencyCodeSchema.exactOptional(),
  description: DescSchema.exactOptional(),
  id: IdSchema.exactOptional(),
  is_trial: PlanIsTrialSchema.exactOptional(),
  name: NameSchema.exactOptional(),
  period: BillingPeriodSchema.exactOptional(),
  period_unit: BillingPeriodUnitSchema.exactOptional(),
  price: PriceSchema.exactOptional(),
})

export type Plan = z.infer<typeof PlanSchema>

export const PlanTargetQuantitySchema = z
  .int()
  .meta({ description: 'Number of subscribed targets', examples: [3] })

export type PlanTargetQuantity = z.infer<typeof PlanTargetQuantitySchema>

export const PoolSizeSchema = z
  .int()
  .meta({ description: 'Maximum number of subscribed target for pool plans', examples: [5] })

export type PoolSize = z.infer<typeof PoolSizeSchema>

export const AccountStatusSchema = z
  .enum(['active', 'trial_ended', 'canceled'])
  .meta({
    description:
      '* active - active subscription, either trial or paying\n* trial_ended - trial ended and subscription was discontinued\n* canceled - subscription canceled\n',
    examples: ['active'],
    readOnly: true,
  })

export type AccountStatus = z.infer<typeof AccountStatusSchema>

export const TrialEndSchema = z.iso
  .datetime({ offset: true })
  .meta({ description: 'Trial termination date', examples: ['2018-01-31T16:32:52.226652Z'] })

export type TrialEnd = z.infer<typeof TrialEndSchema>

export const AccountSchema = z.object({
  auto_collection: AccountAutoCollectionSchema.exactOptional(),
  balance: AccountBalanceSchema.exactOptional(),
  balance_currency_code: CurrencyCodeSchema.exactOptional(),
  free_target_quantity: FreeTargetQuantitySchema.exactOptional(),
  has_used_trial: HasUsedTrialSchema.exactOptional(),
  heroku: z.boolean().meta({ description: 'Heroku accounts (for future use)' }).exactOptional(),
  next_billing_at: AccountNextBillingAtSchema.exactOptional(),
  plan: PlanSchema.exactOptional(),
  plan_target_quantity: PlanTargetQuantitySchema.exactOptional(),
  pool_size: PoolSizeSchema.exactOptional(),
  status: AccountStatusSchema.exactOptional(),
  trialEnd: TrialEndSchema.exactOptional(),
})

export type Account = z.infer<typeof AccountSchema>

export const ActionSchema = z.object({
  action: z
    .union([z.literal(null), z.literal('trial'), z.literal('plan'), z.literal('subscribe')])
    .meta({
      description:
        'Action to enable targets:\n* null - no action required\n* trial - start a trial\n* plan - select a plan to subscribe\n* subscribe - add target to subscribed plan\n',
    })
    .exactOptional(),
})

export type Action = z.infer<typeof ActionSchema>

export const ActionsSchema = z.array(
  z.object({
    action: z
      .enum(['edit', 'delete', 'trial', 'plan', 'subscribe', 'unsubscribe', 'archive', 'activate'])
      .meta({
        description:
          'Actions are:\n* edit - edit target\n* delete - delete target\n* trial - start a trial with this target\n* plan - select a subscipition plan with this target\n* subscribe - add target to subscribed plan\n* unsubscribe - remove target from subscription\n* archive - archive target\n* activate - unarchive target\n',
      })
      .exactOptional(),
    label: z.string().meta({ description: 'Label or the action' }).exactOptional(),
  }),
)

export type Actions = z.infer<typeof ActionsSchema>

export const ChangedSchema = z.iso
  .datetime({ offset: true })
  .meta({
    description: 'Date time of the last change',
    examples: ['2018-01-31T16:32:17.238553Z'],
    readOnly: true,
  })

export type Changed = z.infer<typeof ChangedSchema>

export const UserEmailSchema = z
  .string()
  .meta({
    description:
      "User's email (changing this resets the user's password and revokes existing tokens)",
    examples: ['example@probely.com'],
  })

export type UserEmail = z.infer<typeof UserEmailSchema>

export const UserIdSchema = z
  .string()
  .meta({ description: "User's id", examples: ['jMXUw-BE_2vd'] })

export type UserId = z.infer<typeof UserIdSchema>

export const UserNameSchema = z
  .string()
  .meta({ description: "User's name", examples: ['Henrique Cimento'] })

export type UserName = z.infer<typeof UserNameSchema>

export const ChangedBySchema = z
  .object({
    email: UserEmailSchema.exactOptional(),
    id: UserIdSchema.exactOptional(),
    name: UserNameSchema.exactOptional(),
  })
  .meta({ description: 'User that last modified the object', readOnly: true })

export type ChangedBy = z.infer<typeof ChangedBySchema>

export const ActivitySchema = z.object({
  change: z
    .union([z.literal('created'), z.literal('comment'), z.literal('found'), z.literal('changed')])
    .meta({
      description:
        'Type of change:\n  * created - First time the issue is found\n  * comment - User left a comment in the timeline\n  * found - Found again in a later scan\n  * changed - One of the parameters of the finding was changed\n   (e.g. severity)\n',
    })
    .exactOptional(),
  changed: ChangedSchema.exactOptional(),
  changed_by: ChangedBySchema.exactOptional(),
  field: z.string().meta({ description: 'Field that was changed' }).exactOptional(),
  old_value: z.string().meta({ description: 'Previous value' }).exactOptional(),
  value: z.string().meta({ description: 'New value' }).exactOptional(),
})

export type Activity = z.infer<typeof ActivitySchema>

export const CookiesSchema = z
  .array(
    z.object({
      name: z
        .string()
        .meta({ description: 'Cookie name.', examples: ['cookie_1'] })
        .exactOptional(),
      value: z
        .string()
        .meta({ description: 'Cookie value.', examples: ['cookie_value'] })
        .exactOptional(),
    }),
  )
  .meta({ description: 'Custom cookies name/value pairs' })

export type Cookies = z.infer<typeof CookiesSchema>

export const HeadersSchema = z
  .array(
    z.object({
      name: z
        .string()
        .meta({ description: 'Header name.', examples: ['X-Custom-Header'] })
        .exactOptional(),
      value: z
        .string()
        .meta({ description: 'Header value.', examples: ['XXXXX'] })
        .exactOptional(),
    }),
  )
  .meta({ description: 'Custom headers name value pairs' })

export type Headers = z.infer<typeof HeadersSchema>

export const HostSchema = z.string().meta({ description: 'Fully qualified hostname' })

export type Host = z.infer<typeof HostSchema>

export const IncludeSchema = z.boolean().meta({ description: 'Use this asset in scans.' })

export type Include = z.infer<typeof IncludeSchema>

export const FrameworkNamesSchema = z
  .string()
  .meta({ description: 'Framework/Software name.', examples: ['nginx'] })

export type FrameworkNames = z.infer<typeof FrameworkNamesSchema>

export const StackSchema = z
  .array(FrameworkNamesSchema)
  .meta({ description: 'List of frameworks detected on this resource', readOnly: true })

export type Stack = z.infer<typeof StackSchema>

export const VerificationDateSchema = z.iso
  .datetime({ offset: true })
  .meta({
    description: 'Verification date time',
    examples: ['2018-01-31T16:32:52.226652Z'],
    readOnly: true,
  })

export type VerificationDate = z.infer<typeof VerificationDateSchema>

export const VerificationLastErrorSchema = z
  .string()
  .meta({ description: 'Reason for last verification failure.', readOnly: true })

export type VerificationLastError = z.infer<typeof VerificationLastErrorSchema>

export const VerificationMethodSchema = z
  .enum(['dns', 'file'])
  .meta({
    description:
      'Type of verification:\n* dns - we look or a TXT record on the host you registered containing\n`Probely=<verification_token>`\n* file - on the root of the path you registered we look for a file\nnamed `<verification token>` containing `Probely`.\n',
    readOnly: true,
  })

export type VerificationMethod = z.infer<typeof VerificationMethodSchema>

export const VerificationTokenSchema = z
  .string()
  .meta({
    description: 'Token used to verify',
    examples: ['a38351cb-ede8-4dc8-9366-80d3a7042d9a'],
    readOnly: true,
  })

export type VerificationToken = z.infer<typeof VerificationTokenSchema>

export const VerifiedSchema = z
  .boolean()
  .default(false)
  .meta({ description: 'Has resource ownership been verified', readOnly: true })

export type Verified = z.infer<typeof VerifiedSchema>

export const AssetSchema = z
  .object({
    changed: ChangedSchema.exactOptional(),
    changed_by: ChangedBySchema.exactOptional(),
    cookies: CookiesSchema.exactOptional(),
    desc: DescSchema.exactOptional(),
    headers: HeadersSchema.exactOptional(),
    host: HostSchema.exactOptional(),
    id: IdSchema.exactOptional(),
    include: IncludeSchema.exactOptional(),
    name: NameSchema.exactOptional(),
    stack: StackSchema.exactOptional(),
    verification_date: VerificationDateSchema.exactOptional(),
    verification_last_error: VerificationLastErrorSchema.exactOptional(),
    verification_method: VerificationMethodSchema.exactOptional(),
    verification_token: VerificationTokenSchema.exactOptional(),
    verified: VerifiedSchema.exactOptional(),
  })
  .meta({ description: 'Secondary domain of a target' })

export type Asset = z.infer<typeof AssetSchema>

export const AssigneeSchema = z
  .object({
    email: UserEmailSchema.exactOptional(),
    id: UserIdSchema.exactOptional(),
    name: UserNameSchema.exactOptional(),
  })
  .meta({ description: 'Assigned user' })

export type Assignee = z.infer<typeof AssigneeSchema>

export const PasswordSchema = z.string().meta({ examples: ['dolphins'] })

export type Password = z.infer<typeof PasswordSchema>

export const BasicAuthUsernameSchema = z
  .string()
  .meta({ description: 'Username', examples: ['probely'] })

export type BasicAuthUsername = z.infer<typeof BasicAuthUsernameSchema>

export const BasicAuthSchema = z
  .object({
    password: PasswordSchema.exactOptional(),
    username: BasicAuthUsernameSchema.exactOptional(),
  })
  .meta({ description: 'Basic authentication credentials' })

export type BasicAuth = z.infer<typeof BasicAuthSchema>

export const AddressSchema = z.string().meta({ description: 'Address' })

export type Address = z.infer<typeof AddressSchema>

export const CitySchema = z.string().meta({ description: 'City', examples: ['Munich'] })

export type City = z.infer<typeof CitySchema>

export const CountrySchema = z
  .string()
  .meta({ description: 'ISO 3166 alpha-2 country code', examples: ['DE'] })

export type Country = z.infer<typeof CountrySchema>

export const EmailSchema = z.string().meta({ description: 'Contact email' })

export type Email = z.infer<typeof EmailSchema>

export const FirstNameSchema = z.string().meta({ description: 'First name' })

export type FirstName = z.infer<typeof FirstNameSchema>

export const LastNameSchema = z.string().meta({ description: 'Last name' })

export type LastName = z.infer<typeof LastNameSchema>

export const RegistrationNumberSchema = z
  .string()
  .meta({ description: 'Company registration number' })

export type RegistrationNumber = z.infer<typeof RegistrationNumberSchema>

export const VatSchema = z.string().meta({ description: 'Company VAT registration number' })

export type Vat = z.infer<typeof VatSchema>

export const ZipCodeSchema = z.string().meta({ description: 'Address ZIP code' })

export type ZipCode = z.infer<typeof ZipCodeSchema>

export const BillingSchema = z.object({
  address: AddressSchema,
  city: CitySchema,
  country: CountrySchema,
  email: EmailSchema,
  first_name: FirstNameSchema,
  last_name: LastNameSchema,
  other: z.string().meta({ description: 'Extra data' }).exactOptional(),
  reg_number: RegistrationNumberSchema.exactOptional(),
  vat_number: VatSchema,
  zip: ZipCodeSchema,
})

export type Billing = z.infer<typeof BillingSchema>

export const CreatedBySchema = z
  .object({
    email: UserEmailSchema.exactOptional(),
    id: UserIdSchema.exactOptional(),
    name: UserNameSchema.exactOptional(),
  })
  .meta({ description: 'User that created the object', readOnly: true })

export type CreatedBy = z.infer<typeof CreatedBySchema>

export const DefinitionSchema = z
  .object({
    desc: z.string().meta({ description: 'Vulnerability definition description.' }).exactOptional(),
    id: z.string().meta({ description: 'Vulnerability definition id.' }).exactOptional(),
    name: z.string().meta({ description: 'Vulnerability definition name.' }).exactOptional(),
  })
  .meta({ readOnly: true })

export type Definition = z.infer<typeof DefinitionSchema>

export const UserIsActiveSchema = z
  .boolean()
  .meta({ description: 'Deleted users are marked as not active' })

export type UserIsActive = z.infer<typeof UserIsActiveSchema>

export const UserIsAdminSchema = z.boolean().meta({ description: 'Account admin', readOnly: true })

export type UserIsAdmin = z.infer<typeof UserIsAdminSchema>

export const UserIsBillingAdminSchema = z
  .boolean()
  .meta({ description: 'Billing contact for the account' })

export type UserIsBillingAdmin = z.infer<typeof UserIsBillingAdminSchema>

export const UserTitleSchema = z.enum([
  'ceo',
  'cto',
  'cso',
  'seceng',
  'dev',
  'devop',
  'manager',
  'other',
])

export type UserTitle = z.infer<typeof UserTitleSchema>

export const UserSchema = z.object({
  changed: ChangedSchema.exactOptional(),
  changed_by: ChangedBySchema.exactOptional(),
  email: UserEmailSchema.exactOptional(),
  id: IdSchema.exactOptional(),
  is_active: UserIsActiveSchema.exactOptional(),
  is_admin: UserIsAdminSchema.exactOptional(),
  is_billing_admin: UserIsBillingAdminSchema.exactOptional(),
  name: UserNameSchema.exactOptional(),
  title: UserTitleSchema.exactOptional(),
})

export type User = z.infer<typeof UserSchema>

export const ScanProfileSchema = z
  .enum(['safe', 'normal', 'full', 'lightning'])
  .default('normal')
  .meta({
    description:
      "* lightning - fast simple scan\n* normal - default profile\n* full - does everything the default profile does and adds boolean based\nSQL injection tests\n* safe - doesn't use any content changing methods (no POST, DELETE, etc)\nand tries fewer payloads for SQL injection tests\n",
    examples: ['normal'],
  })

export type ScanProfile = z.infer<typeof ScanProfileSchema>

export const ConnectedTargetSchema = z
  .string()
  .meta({ description: 'Id of the connected target in a multi-environment targets.\n' })

export type ConnectedTarget = z.infer<typeof ConnectedTargetSchema>

export const EnabledSchema = z
  .boolean()
  .meta({
    description:
      "Certain operations (e.g. changing a target's `type`) may require going through billing. Until the change is reverted or the billing is settled.\n",
    readOnly: true,
  })

export type Enabled = z.infer<typeof EnabledSchema>

export const EnvironmentSchema = z
  .enum(['testing', 'production'])
  .default('testing')
  .meta({
    description: 'Multi-environment targets can identify environments using this property.\n',
  })

export type Environment = z.infer<typeof EnvironmentSchema>

export const ReportTypeSchema = z
  .enum(['default', 'owasp', 'pci'])
  .meta({
    description:
      '* default - default report, no extra information added\n* owasp - adds table on OWASP Top 10 most critical web application risks\n* pci - adds table on PCI requirements\n',
  })

export type ReportType = z.infer<typeof ReportTypeSchema>

export const FormLoginSchema = z
  .array(
    z.object({
      name: z
        .string()
        .meta({ description: 'Field name/id', examples: ['username'] })
        .exactOptional(),
      value: z
        .string()
        .meta({ description: 'Field input', examples: ['probely'] })
        .exactOptional(),
    }),
  )
  .meta({ description: 'Form login field name, field input pairs' })

export type FormLogin = z.infer<typeof FormLoginSchema>

export const FormLoginCheckPatternSchema = z
  .string()
  .default('')
  .meta({ description: 'Pattern to check successful authentication (not used)' })

export type FormLoginCheckPattern = z.infer<typeof FormLoginCheckPatternSchema>

export const FormLoginUrlSchema = z
  .string()
  .default('')
  .meta({ description: 'URL for the form login', examples: ['https://app.probely.com/'] })

export type FormLoginUrl = z.infer<typeof FormLoginUrlSchema>

export const HasBasicAuthSchema = z
  .boolean()
  .default(false)
  .meta({ description: 'Use basic authentication in scan', examples: [true] })

export type HasBasicAuth = z.infer<typeof HasBasicAuthSchema>

export const HasFormLoginSchema = z
  .boolean()
  .default(false)
  .meta({ description: 'Does the resource use form login', examples: [true] })

export type HasFormLogin = z.infer<typeof HasFormLoginSchema>

export const SiteHostSchema = z
  .string()
  .default('')
  .meta({ description: 'Site host', examples: ['app.probely.com'], readOnly: true })

export type SiteHost = z.infer<typeof SiteHostSchema>

export const SiteUrlSchema = z
  .url()
  .default('')
  .meta({
    description:
      'Site URL, it should include the path if the site is not located at the root. This URL can only be set once.\n',
    examples: ['https://app.probely.com'],
  })

export type SiteUrl = z.infer<typeof SiteUrlSchema>

export const WhitelistSchema = z.array(
  z
    .string()
    .meta({
      description: 'Paths that the spider should visit that are not directly accessible\n',
      examples: ['/private/path/'],
    }),
)

export type Whitelist = z.infer<typeof WhitelistSchema>

export const SiteSchema = z
  .object({
    basic_auth: BasicAuthSchema.exactOptional(),
    changed: ChangedSchema.exactOptional(),
    changed_by: ChangedBySchema.exactOptional(),
    cookies: CookiesSchema.exactOptional(),
    desc: DescSchema.exactOptional(),
    form_login: FormLoginSchema.exactOptional(),
    form_login_check_pattern: FormLoginCheckPatternSchema.exactOptional(),
    form_login_url: FormLoginUrlSchema.exactOptional(),
    has_basic_auth: HasBasicAuthSchema.exactOptional(),
    has_form_login: HasFormLoginSchema.exactOptional(),
    headers: HeadersSchema.exactOptional(),
    host: SiteHostSchema.exactOptional(),
    id: IdSchema.exactOptional(),
    name: NameSchema.exactOptional(),
    stack: StackSchema.exactOptional(),
    url: SiteUrlSchema.exactOptional(),
    verification_date: VerificationDateSchema.exactOptional(),
    verification_last_error: VerificationLastErrorSchema.exactOptional(),
    verification_method: VerificationMethodSchema.exactOptional(),
    verification_token: VerificationTokenSchema.exactOptional(),
    verified: VerifiedSchema.exactOptional(),
    whitelist: WhitelistSchema.exactOptional(),
  })
  .meta({ description: 'Main resource associated with a target' })

export type Site = z.infer<typeof SiteSchema>

export const TargetTypeSchema = z
  .enum(['free', 'single', 'multi'])
  .default('single')
  .meta({
    description:
      'The type of a target determines what the limitations imposed on a\ntarget.\n* free - Every account is allowed to have 5 free targets, these targets\ndo not need to be verified but can only perform lightning\nscans.\n* single - Single environment targets need to be verified but are\nallowed to run any type of scan allowed by the plan.\n* multi - Multi environment targets are used when you want\nto scan the same application in different environments.\n',
  })

export type TargetType = z.infer<typeof TargetTypeSchema>

export const TargetSchema = z.object({
  allowed_scan_profiles: z
    .array(
      z.object({
        id: ScanProfileSchema.exactOptional(),
        name: z.string().meta({ description: 'Name of the scan profile.' }).exactOptional(),
      }),
    )
    .meta({ description: 'Valid scan profiles for the target.', readOnly: true })
    .exactOptional(),
  assets: z
    .array(AssetSchema)
    .meta({ description: 'Secondary domains that should be scanned', readOnly: true })
    .exactOptional(),
  changed: ChangedSchema.exactOptional(),
  changed_by: ChangedBySchema.exactOptional(),
  connected_target: ConnectedTargetSchema.exactOptional(),
  enabled: EnabledSchema.exactOptional(),
  environment: EnvironmentSchema.exactOptional(),
  id: IdSchema.exactOptional(),
  labels: z
    .array(z.string())
    .meta({
      description:
        'User labels for the scope. (This feature is currently only available for certain accounts,\nplease contact our support if you are interested in using it)\n',
    })
    .exactOptional(),
  name: NameSchema.exactOptional(),
  report_type: ReportTypeSchema.exactOptional(),
  scan_profile: ScanProfileSchema.exactOptional(),
  site: SiteSchema.exactOptional(),
  type: TargetTypeSchema.exactOptional(),
})

export type Target = z.infer<typeof TargetSchema>

export const ScanCompletedSchema = z.iso
  .datetime({ offset: true })
  .meta({
    description: 'Date time of scan completion',
    examples: ['2018-01-31T16:32:17.238553Z'],
    readOnly: true,
  })

export type ScanCompleted = z.infer<typeof ScanCompletedSchema>

export const CreatedSchema = z.iso
  .datetime({ offset: true })
  .meta({
    description: 'Date time of creation',
    examples: ['2018-01-31T16:32:17.238553Z'],
    readOnly: true,
  })

export type Created = z.infer<typeof CreatedSchema>

export const ScanStartedSchema = z.iso
  .datetime({ offset: true })
  .meta({
    description: 'Date time of scan start',
    examples: ['2018-01-31T16:32:17.238553Z'],
    readOnly: true,
  })

export type ScanStarted = z.infer<typeof ScanStartedSchema>

export const ScanStatusSchema = z
  .enum([
    'queued',
    'started',
    'under_review',
    'completed',
    'completed_with_errors',
    'failed',
    'canceled',
    'canceling',
  ])
  .meta({
    description:
      'Current scan status:\n  * queued - Scan queued to start\n  * started - Scan currently running\n  * under_review - Scan is complete but we need to verify some findings\n  * completed - Scan complete\n  * completed_with_errors - Scan complete with error(s) in non essential modules\n  * failed - Something went seriously wrong during the scan\n  * canceled - Scan was canceled\n  * canceling - Stopping scan\n',
  })

export type ScanStatus = z.infer<typeof ScanStatusSchema>

export const TargetSimpleSchema = z
  .object({
    desc: DescSchema.exactOptional(),
    id: IdSchema.exactOptional(),
    name: NameSchema.exactOptional(),
    stack: StackSchema.exactOptional(),
    url: z.string().meta({ description: "Target's site URL" }).exactOptional(),
  })
  .meta({ readOnly: true })

export type TargetSimple = z.infer<typeof TargetSimpleSchema>

export const ScanSchema = z.object({
  changed: ChangedSchema.exactOptional(),
  changed_by: ChangedBySchema.exactOptional(),
  completed: ScanCompletedSchema.exactOptional(),
  crawler: z
    .object({
      error: z
        .array(z.string())
        .meta({ description: 'List of possible errors from the crawler' })
        .exactOptional(),
      state: z
        .enum(['started', 'ended'])
        .meta({ description: 'The current state of the crawler' })
        .exactOptional(),
      status: z
        .object({
          '0': z.int().meta({ description: 'Number of crawled URLs' }).exactOptional(),
          '1': z.int().meta({ description: 'Total number of URLs in the queue' }).exactOptional(),
        })
        .meta({ description: 'The number of crawled URLs and total number of URLs in the queue' })
        .exactOptional(),
      warning: z
        .array(z.string())
        .meta({ description: 'List of possible warnings from the crawler' })
        .exactOptional(),
    })
    .meta({ description: 'Information on the status of the crawling step of the scanning process' })
    .exactOptional(),
  created: CreatedSchema.exactOptional(),
  created_by: CreatedBySchema.exactOptional(),
  fingerprinter: z
    .object({
      count: z
        .int()
        .meta({ description: 'The number of detected frameworks/software on the target' })
        .exactOptional(),
      error: z
        .array(z.string())
        .meta({ description: 'List of possible errors from the fingerprinter' })
        .exactOptional(),
      state: z
        .enum(['started', 'ended'])
        .meta({ description: 'The current state of the fingerprinter' })
        .exactOptional(),
      warning: z
        .array(z.string())
        .meta({ description: 'List of possible warnings from the fingerprinter' })
        .exactOptional(),
    })
    .meta({ description: 'Information on the status of the crawling step of the scanning process' })
    .exactOptional(),
  highs: z
    .int()
    .meta({ description: 'Number of high severity findings in this scan' })
    .exactOptional(),
  id: IdSchema.exactOptional(),
  lows: z
    .int()
    .meta({ description: 'Number of low severity findings in this scan' })
    .exactOptional(),
  mediums: z
    .int()
    .meta({ description: 'Number of medium severity findings in this scan' })
    .exactOptional(),
  scan_profile: ScanProfileSchema.exactOptional(),
  scanner: z
    .object({
      error: z
        .array(z.string())
        .meta({ description: 'List of possible errors from the scanner' })
        .exactOptional(),
      state: z
        .enum(['started', 'ended'])
        .meta({ description: 'The current state of the scanner' })
        .exactOptional(),
      status: z
        .object({
          '0': z.int().meta({ description: 'Number of completed tasks' }).exactOptional(),
          '1': z.int().meta({ description: 'Total number of tasks in the queue' }).exactOptional(),
        })
        .meta({
          description:
            'The number of scanner tasks completed and total number of tasks in the queue',
        })
        .exactOptional(),
      warning: z
        .array(z.string())
        .meta({ description: 'List of possible warnings from the scanner' })
        .exactOptional(),
    })
    .meta({
      description:
        'Information on the status of the search for vulnerabilities of the scanning process',
    })
    .exactOptional(),
  started: ScanStartedSchema.exactOptional(),
  status: ScanStatusSchema.exactOptional(),
  target: TargetSimpleSchema.exactOptional(),
})

export type Scan = z.infer<typeof ScanSchema>

export const FindingCVSSScoreSchema = z
  .float32()
  .meta({ description: 'CVSS score', examples: [6.5], readOnly: true })

export type FindingCVSSScore = z.infer<typeof FindingCVSSScoreSchema>

export const FindingCVSSVectorSchema = z
  .string()
  .meta({
    description: 'CVSS vector',
    examples: ['CVSS:3.0/AV:N/AC:L/PR:N/UI:N/S:U/C:L/I:L/A:N'],
    readOnly: true,
  })

export type FindingCVSSVector = z.infer<typeof FindingCVSSVectorSchema>

export const FindingInsertionPointSchema = z
  .enum(['cookie', 'header', 'parameter', 'arbitrary_url_param_name', 'url_path_folder', ''])
  .meta({
    description:
      'An insertion point is the place in the HTTP request where the\nmalicious payload is injected to exploit the vulnerability.\n  * cookie - Payload injected into the value of an HTTP cookie\n  * header - Payload injected into the header of an HTTP request\n  * parameter - Payload injected into the value of a query string\n  parameter\n  * arbitrary_url_param - Payload injected into the value of an\n  arbitrarily added query string parameter\n  * url_filename - Payload injected into the URL filename part\n  * url_folder - Payload injected into the URL folder part\n  * multipart_parameter - Payload is inserted into the value of a\n  parameter attribute within a multi-part message body (such as\n  the name of an uploaded file).\n  * <empty> - No payload to inject.\n',
    readOnly: true,
  })

export type FindingInsertionPoint = z.infer<typeof FindingInsertionPointSchema>

export const MethodSchema = z
  .enum(['GET', 'OPTIONS', 'POST', 'PUT', 'PATCH', 'DELETE', 'HEAD'])
  .meta({ description: 'HTTP method', readOnly: true })

export type Method = z.infer<typeof MethodSchema>

export const ReporterSchema = z
  .object({
    email: UserEmailSchema.exactOptional(),
    id: UserIdSchema.exactOptional(),
    name: UserNameSchema.exactOptional(),
  })
  .meta({ description: 'Reporting user', readOnly: true })

export type Reporter = z.infer<typeof ReporterSchema>

export const RequestsSchema = z
  .array(z.object({ request: z.string().exactOptional(), response: z.string().exactOptional() }))
  .meta({ description: 'Request response pairs that produced the finding', readOnly: true })

export type Requests = z.infer<typeof RequestsSchema>

export const FindingSeveritySchema = z
  .union([z.literal(10), z.literal(20), z.literal(30)])
  .meta({
    description:
      'Severity, how serious the issue is considered:\n  * 10 - low\n  * 20 - medium\n  * 30 - high\n',
  })

export type FindingSeverity = z.infer<typeof FindingSeveritySchema>

export const FindingStateSchema = z
  .enum(['notfixed', 'invalid', 'accepted', 'fixed'])
  .meta({
    description:
      'Finding state:\n  * notfixed - Issue can still be exploited\n  * invalid - Issue determined to be a false positive\n  * accepted - Issue will not be solved and the risk was accepted\n  * fixed - No problem here anymore\n',
  })

export type FindingState = z.infer<typeof FindingStateSchema>

export const FindingSchema = z.object({
  assignee: AssigneeSchema.exactOptional(),
  changed: ChangedSchema.exactOptional(),
  changed_by: ChangedBySchema.exactOptional(),
  comment: z.string().meta({ description: 'User comment left on the finding.' }).exactOptional(),
  cvss_score: FindingCVSSScoreSchema.exactOptional(),
  cvss_vector: FindingCVSSVectorSchema.exactOptional(),
  definition: DefinitionSchema.exactOptional(),
  evidence: z
    .string()
    .meta({ description: 'Evidence for the finding.', readOnly: true })
    .exactOptional(),
  extra: z
    .string()
    .meta({ description: 'Extra data for the finding.', readOnly: true })
    .exactOptional(),
  fix: z
    .string()
    .meta({ description: 'Fix sugestion for the vulnerability and framework', readOnly: true })
    .exactOptional(),
  id: IdSchema.exactOptional(),
  insertion_point: FindingInsertionPointSchema.exactOptional(),
  labels: z.array(z.string()).meta({ description: 'User labels for the finding.' }).exactOptional(),
  last_found: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'Date time of the last time the vulnerability was found.',
      examples: ['2018-02-19T18:58:50.906015Z'],
      readOnly: true,
    })
    .exactOptional(),
  method: MethodSchema.exactOptional(),
  parameter: z
    .string()
    .meta({ description: 'Vulnerable paramenter.', readOnly: true })
    .exactOptional(),
  params: z.string().meta({ description: 'Request parameters', readOnly: true }).exactOptional(),
  path: z.string().meta({ description: 'Finding path.', readOnly: true }).exactOptional(),
  reporter: ReporterSchema.exactOptional(),
  requests: RequestsSchema.exactOptional(),
  scans: z
    .array(z.string())
    .meta({ description: 'Scan ids where this finding was present.', readOnly: true })
    .exactOptional(),
  severity: FindingSeveritySchema.exactOptional(),
  state: FindingStateSchema.exactOptional(),
  target: TargetSimpleSchema.exactOptional(),
  url: z.string().meta({ description: 'Full finding URL', readOnly: true }).exactOptional(),
  value: z.string().meta({ description: 'Value for parameter.', readOnly: true }).exactOptional(),
})

export type Finding = z.infer<typeof FindingSchema>

export const EventContentSchema = z
  .xor([UserSchema, TargetSchema, ScanSchema, FindingSchema])
  .meta({ description: 'Event object.', readOnly: true })

export type EventContent = z.infer<typeof EventContentSchema>

export const EventTypeSchema = z
  .enum([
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
  ])
  .meta({
    description:
      'Event type:\n- `user_created` new user added to account\n- `user_deleted` user deleted from account\n- `target_created` new target added to account\n- `target_deleted` target deleted from account\n- `target_verified` target ownership verified\n- `target_verification_failed` target ownership verification failed\n- `scan_started` scan started on target\n- `scan_canceled` scan on target canceled\n- `scan_completed` scan finished with successfuly\n- `scan_failed` scan finished unsuccessfuly\n- `finding_detected` new finding detected (not found before)\n- `finding_fixed` finding was fixed\n',
    examples: ['scan_started'],
    readOnly: true,
  })

export type EventType = z.infer<typeof EventTypeSchema>

export const EventObjectTypeSchema = z
  .enum(['user', 'target', 'scan', 'finding'])
  .meta({ description: 'Type of object in the event content.\n', readOnly: true })

export type EventObjectType = z.infer<typeof EventObjectTypeSchema>

export const EventOccurredAtSchema = z.iso
  .datetime({ offset: true })
  .meta({
    description: 'Date time of when the event occurred',
    examples: ['2018-01-31T16:32:17.238553Z'],
    readOnly: true,
  })

export type EventOccurredAt = z.infer<typeof EventOccurredAtSchema>

export const WebhookApiVersionSchema = z
  .literal('v1')
  .meta({ description: 'API version for the webhook' })

export type WebhookApiVersion = z.infer<typeof WebhookApiVersionSchema>

export const WebhookCheckCertSchema = z
  .boolean()
  .meta({ description: 'Verify webhook URL HTTPS certificate' })

export type WebhookCheckCert = z.infer<typeof WebhookCheckCertSchema>

export const WebhookURLSchema = z
  .string()
  .meta({ description: 'URL to post events to (must be https)' })

export type WebhookURL = z.infer<typeof WebhookURLSchema>

export const WebhookSchema = z.object({
  api_version: WebhookApiVersionSchema.exactOptional(),
  changed: ChangedSchema.exactOptional(),
  changed_by: ChangedBySchema.exactOptional(),
  check_cert: WebhookCheckCertSchema.exactOptional(),
  created: ChangedSchema.exactOptional(),
  created_by: ChangedBySchema.exactOptional(),
  id: IdSchema.exactOptional(),
  name: NameSchema.exactOptional(),
  url: WebhookURLSchema,
})

export type Webhook = z.infer<typeof WebhookSchema>

export const WebhookListSchema = z.array(WebhookSchema)

export type WebhookList = z.infer<typeof WebhookListSchema>

export const EventSchema = z
  .object({
    content: EventContentSchema.exactOptional(),
    event_type: EventTypeSchema.exactOptional(),
    id: IdSchema.exactOptional(),
    object_type: EventObjectTypeSchema.exactOptional(),
    ocurred_at: EventOccurredAtSchema.exactOptional(),
    webhooks: WebhookListSchema.exactOptional(),
  })
  .meta({ readOnly: true })

export type Event = z.infer<typeof EventSchema>

export const FindingBulkIdsSchema = z.object({
  ids: z.array(z.string()).meta({ description: 'Array of finding ids' }),
})

export type FindingBulkIds = z.infer<typeof FindingBulkIdsSchema>

export const FindingBulkRetestSchema = z.intersection(
  FindingBulkIdsSchema,
  z.object({ scan_profile: ScanProfileSchema.exactOptional() }),
)

export type FindingBulkRetest = z.infer<typeof FindingBulkRetestSchema>

export const FindingUpdateSchema = z.object({
  assignee: AssigneeSchema.exactOptional(),
  changed: ChangedSchema.exactOptional(),
  changed_by: ChangedBySchema.exactOptional(),
  comment: z.string().meta({ description: 'User comment left on the finding.' }).exactOptional(),
  cvss_score: FindingCVSSScoreSchema.exactOptional(),
  cvss_vector: FindingCVSSVectorSchema.exactOptional(),
  definition: DefinitionSchema.exactOptional(),
  evidence: z
    .string()
    .meta({ description: 'Evidence for the finding.', readOnly: true })
    .exactOptional(),
  extra: z
    .string()
    .meta({ description: 'Extra data for the finding.', readOnly: true })
    .exactOptional(),
  fix: z
    .string()
    .meta({ description: 'Fix sugestion for the vulnerability and framework', readOnly: true })
    .exactOptional(),
  id: IdSchema.exactOptional(),
  insertion_point: FindingInsertionPointSchema.exactOptional(),
  labels: z.array(z.string()).meta({ description: 'User labels for the finding.' }).exactOptional(),
  last_found: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'Date time of the last time the vulnerability was found.',
      examples: ['2018-02-19T18:58:50.906015Z'],
      readOnly: true,
    })
    .exactOptional(),
  method: MethodSchema.exactOptional(),
  parameter: z
    .string()
    .meta({ description: 'Vulnerable paramenter.', readOnly: true })
    .exactOptional(),
  params: z.string().meta({ description: 'Request parameters', readOnly: true }).exactOptional(),
  path: z.string().meta({ description: 'Finding path.', readOnly: true }).exactOptional(),
  reporter: ReporterSchema.exactOptional(),
  requests: RequestsSchema.exactOptional(),
  scans: z
    .array(z.string())
    .meta({ description: 'Scan ids where this finding was present.', readOnly: true })
    .exactOptional(),
  severity: FindingSeveritySchema.exactOptional(),
  state: FindingStateSchema.exactOptional(),
  target: TargetSimpleSchema.exactOptional(),
  url: z.string().meta({ description: 'Full finding URL', readOnly: true }).exactOptional(),
  value: z.string().meta({ description: 'Value for parameter.', readOnly: true }).exactOptional(),
})

export type FindingUpdate = z.infer<typeof FindingUpdateSchema>

export const FindingBulkUpdateSchema = z.intersection(FindingBulkIdsSchema, FindingUpdateSchema)

export type FindingBulkUpdate = z.infer<typeof FindingBulkUpdateSchema>

export const FrameworkSchema = z.object({
  desc: z.string().meta({ description: 'Framework description' }).exactOptional(),
  id: IdSchema.exactOptional(),
  name: IdSchema.exactOptional(),
})

export type Framework = z.infer<typeof FrameworkSchema>

export const IntegrationFieldsSchema = z.object({
  heroku: z.boolean().exactOptional(),
  jira_cloud: z.boolean().exactOptional(),
  jira_server: z.boolean().exactOptional(),
  slack: z.boolean().exactOptional(),
})

export type IntegrationFields = z.infer<typeof IntegrationFieldsSchema>

export const IntegrationsSchema = z
  .object({
    available: IntegrationFieldsSchema.exactOptional(),
    installed: IntegrationFieldsSchema.exactOptional(),
  })
  .meta({ description: 'Available and installed integrations' })

export type Integrations = z.infer<typeof IntegrationsSchema>

export const AccountPlanIdSchema = z
  .string()
  .meta({ description: 'Current plan id', examples: ['jMXUw-BE_2vd'], readOnly: true })

export type AccountPlanId = z.infer<typeof AccountPlanIdSchema>

export const InvoiceSchema = z.object({
  amount_due: z.int().meta({ description: 'Amount remaining to pay in cents' }).exactOptional(),
  amount_paid: z.int().meta({ description: 'Amount already paid in cents' }).exactOptional(),
  currency_code: CurrencyCodeSchema.exactOptional(),
  discounts: z
    .array(
      z.object({
        amount: z.int().meta({ description: 'Discounted amount in cents' }).exactOptional(),
        description: z.string().meta({ description: 'Discount description' }).exactOptional(),
      }),
    )
    .exactOptional(),
  line_items: z
    .array(
      z.object({
        amount: z.int().meta({ description: 'Total amount in cents' }).exactOptional(),
        description: z.string().meta({ description: 'Charge description' }).exactOptional(),
        discount_amount: z.int().meta({ description: 'Discount amount in cents' }).exactOptional(),
        quantity: z.int().meta({ description: 'Units charged' }).exactOptional(),
        tax_amount: z.int().meta({ description: 'Tax amount in cents' }).exactOptional(),
        unit_amount: z.int().meta({ description: 'Price per unit in cents' }).exactOptional(),
      }),
    )
    .exactOptional(),
  plan: z.string().meta({ description: 'Plan name' }).exactOptional(),
  plan_id: AccountPlanIdSchema.exactOptional(),
  sub_total: z.int().meta({ description: 'Price before taxes in cents' }).exactOptional(),
  taxes: z
    .array(
      z.object({
        tax_amount: z.int().meta({ description: 'Amount of tax in cents' }).exactOptional(),
        tax_name: z.string().meta({ description: 'Name of applied tax' }).exactOptional(),
        tax_rate: z.float32().meta({ description: 'Tax rate' }).exactOptional(),
      }),
    )
    .exactOptional(),
  total: z.int().meta({ description: 'Price after taxes in cents' }).exactOptional(),
})

export type Invoice = z.infer<typeof InvoiceSchema>

export const JiraIssueIdSchema = z
  .string()
  .meta({ description: 'Jira issue id connected to this finding' })

export type JiraIssueId = z.infer<typeof JiraIssueIdSchema>

export const JiraSelectiveSyncSchema = z
  .boolean()
  .meta({ description: 'Selective sync active for this finding.' })

export type JiraSelectiveSync = z.infer<typeof JiraSelectiveSyncSchema>

export const JiraFindingSchema = z.object({
  issue_id: JiraIssueIdSchema.exactOptional(),
  selective_sync: JiraSelectiveSyncSchema.exactOptional(),
})

export type JiraFinding = z.infer<typeof JiraFindingSchema>

export const JiraIssuePrioritySchema = z
  .object({
    id: z
      .string()
      .meta({ description: 'Jira issue priority id', examples: ['3'] })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Jira issue priority name', examples: ['Medium'] })
      .exactOptional(),
  })
  .meta({ description: 'Jira issue priority.' })

export type JiraIssuePriority = z.infer<typeof JiraIssuePrioritySchema>

export const JiraIssueStatusSchema = z
  .object({
    id: z
      .string()
      .meta({ description: 'Jira issue status id', examples: ['10003'] })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Jira issue status name', examples: ['Backlog'] })
      .exactOptional(),
  })
  .meta({ description: 'Jira issue status.' })

export type JiraIssueStatus = z.infer<typeof JiraIssueStatusSchema>

export const JiraIssueTypeSchema = z
  .object({
    id: z
      .string()
      .meta({ description: 'Jira issue type id', examples: ['10003'] })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Jira issue type name', examples: ['Story'] })
      .exactOptional(),
  })
  .meta({ description: 'Jira issue type.' })

export type JiraIssueType = z.infer<typeof JiraIssueTypeSchema>

export const JiraProjectSchema = z
  .object({
    id: z
      .string()
      .meta({ description: 'Jira project id', examples: ['10001'] })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Jira project name', examples: ['Project'] })
      .exactOptional(),
  })
  .meta({ description: 'Jira project.' })

export type JiraProject = z.infer<typeof JiraProjectSchema>

export const JiraAllowJiraSchema = z
  .boolean()
  .meta({ description: 'Is this target allowed Jira integration.' })

export type JiraAllowJira = z.infer<typeof JiraAllowJiraSchema>

export const JiraAutoSyncSchema = z
  .boolean()
  .meta({ description: 'Automatically synchronise all findings to Jira issues.' })

export type JiraAutoSync = z.infer<typeof JiraAutoSyncSchema>

export const JiraIssueTypeIdSchema = z
  .string()
  .meta({ description: 'Id of the issue type to be created in Jira.' })

export type JiraIssueTypeId = z.infer<typeof JiraIssueTypeIdSchema>

export const JiraPriorityMappingSchema = z.object({
  '10': z
    .string()
    .meta({
      description: 'Id of the Jira priority that low severity findings should be mapped to.',
    })
    .exactOptional(),
  '20': z
    .string()
    .meta({
      description: 'Id of the Jira priority that medium severity findings should be mapped to.',
    })
    .exactOptional(),
  '30': z
    .string()
    .meta({ description: 'Id of the Jira status that high severity findings should be mapped to.' })
    .exactOptional(),
})

export type JiraPriorityMapping = z.infer<typeof JiraPriorityMappingSchema>

export const JiraProjectIdSchema = z
  .string()
  .meta({ description: 'Id of the Jira project where issues for this target will be created.' })

export type JiraProjectId = z.infer<typeof JiraProjectIdSchema>

export const JiraStatusMappingSchema = z.object({
  accepted: z
    .string()
    .meta({ description: 'Id of the Jira status that `accepted` findings should be mapped to.' })
    .exactOptional(),
  fixed: z
    .string()
    .meta({ description: 'Id of the Jira status that `fixed` findings should be mapped to.' })
    .exactOptional(),
  invalid: z
    .string()
    .meta({ description: 'Id of the Jira status that `invalid` findings should be mapped to.' })
    .exactOptional(),
  notfixed: z
    .string()
    .meta({ description: 'Id of the Jira status that `notfixed` findings should be mapped to.' })
    .exactOptional(),
})

export type JiraStatusMapping = z.infer<typeof JiraStatusMappingSchema>

export const JiraScopeSchema = z.object({
  allow_jira: JiraAllowJiraSchema.exactOptional(),
  auto_sync: JiraAutoSyncSchema.exactOptional(),
  issue_type_id: JiraIssueTypeIdSchema.exactOptional(),
  priority_mapping: JiraPriorityMappingSchema.exactOptional(),
  project_id: JiraProjectIdSchema.exactOptional(),
  status_mapping: JiraStatusMappingSchema.exactOptional(),
})

export type JiraScope = z.infer<typeof JiraScopeSchema>

export const KeySchema = z.object({
  id: IdSchema.exactOptional(),
  key: TokenSchema.exactOptional(),
  name: IdSchema.exactOptional(),
})

export type Key = z.infer<typeof KeySchema>

export const LabelSchema = z.object({
  id: IdSchema.exactOptional(),
  name: NameSchema.exactOptional(),
})

export type Label = z.infer<typeof LabelSchema>

export const UsernameSchema = z.string().meta({ examples: ['example@probely.com'] })

export type Username = z.infer<typeof UsernameSchema>

export const LoginSchema = z.object({ password: PasswordSchema, username: UsernameSchema })

export type Login = z.infer<typeof LoginSchema>

export const ScanDateTimeSchema = z.iso
  .datetime({ offset: true })
  .meta({ description: 'Date time of next scan' })

export type ScanDateTime = z.infer<typeof ScanDateTimeSchema>

export const RecurrenceSchema = z
  .enum(['d', 'w', 'm', 'q', ''])
  .meta({
    description:
      "Scan recurrence:\n  * d - daily\n  * w - weekly\n  * m - monthly\n  * q - quarterly\n  * '' - no recurrence\n",
  })

export type Recurrence = z.infer<typeof RecurrenceSchema>

export const ScheduledSchema = z.object({
  changed: ChangedSchema.exactOptional(),
  changed_by: ChangedBySchema.exactOptional(),
  date_time: ScanDateTimeSchema.exactOptional(),
  id: z
    .string()
    .meta({ description: 'Scheduled object id', examples: ['QJxMvgPebu0e'] })
    .exactOptional(),
  recurrence: RecurrenceSchema.exactOptional(),
  target: TargetSimpleSchema.exactOptional(),
})

export type Scheduled = z.infer<typeof ScheduledSchema>

export const SlackSchema = z
  .object({
    notify_finding_fixed: z
      .boolean()
      .default(false)
      .meta({ description: 'Notify of fixed findings.' })
      .exactOptional(),
    notify_high_findings: z
      .boolean()
      .default(false)
      .meta({ description: 'Notify of new high severity findings.' })
      .exactOptional(),
    notify_low_findings: z
      .boolean()
      .default(false)
      .meta({ description: 'Notify of new low severity findings.' })
      .exactOptional(),
    notify_medium_findings: z
      .boolean()
      .default(false)
      .meta({ description: 'Notify of new medium severity findings.' })
      .exactOptional(),
    notify_scan_completed: z
      .boolean()
      .default(false)
      .meta({ description: 'Notify of completed scans.' })
      .exactOptional(),
    notify_scan_started: z
      .boolean()
      .default(false)
      .meta({ description: 'Notify of started scans.' })
      .exactOptional(),
    webhook_url: z
      .string()
      .default('')
      .meta({ description: 'Slack notification webhook url.' })
      .exactOptional(),
  })
  .meta({ description: 'Options for slack notifications' })

export type Slack = z.infer<typeof SlackSchema>

export const CouponsSchema = z
  .array(z.string())
  .meta({ description: 'Coupon ids', writeOnly: true })

export type Coupons = z.infer<typeof CouponsSchema>

export const TargetIdsSchema = z.array(IdSchema)

export type TargetIds = z.infer<typeof TargetIdsSchema>

export const SubscriptionSchema = z.object({
  coupon_ids: CouponsSchema.exactOptional(),
  plan_id: AccountPlanIdSchema.exactOptional(),
  target_ids: TargetIdsSchema.exactOptional(),
})

export type Subscription = z.infer<typeof SubscriptionSchema>

export const VulnerabilityDefinitionSchema = z
  .object({
    changed: ChangedSchema.exactOptional(),
    desc: DescSchema.exactOptional(),
    id: IdSchema.exactOptional(),
    name: NameSchema.exactOptional(),
  })
  .meta({ readOnly: true })

export type VulnerabilityDefinition = z.infer<typeof VulnerabilityDefinitionSchema>

export const EmailTokenSchema = z
  .string()
  .meta({
    description: 'Reset token received in the user email',
    examples: ['KJUUCY2VIVEHO5KJGVHQ====-PJZXGNKSGNQVSODFPJGQ====-GYZDKOI=-8065bfbf8a0192774f3f/'],
  })

export type EmailToken = z.infer<typeof EmailTokenSchema>

export const PaginationCountSchema = z
  .int()
  .meta({ description: 'Number of objects in the response.', examples: [6] })

export type PaginationCount = z.infer<typeof PaginationCountSchema>

export const PaginationLengthSchema = z
  .int()
  .default(10)
  .meta({ description: 'Number of objects per page.', examples: [10] })

export type PaginationLength = z.infer<typeof PaginationLengthSchema>

export const PaginationPageSchema = z
  .int()
  .default(1)
  .meta({ description: 'Current page.', examples: [1] })

export type PaginationPage = z.infer<typeof PaginationPageSchema>

export const PaginationPageTotalSchema = z
  .int()
  .meta({ description: 'Number of pages.', examples: [1] })

export type PaginationPageTotal = z.infer<typeof PaginationPageTotalSchema>

export const TokenBodySchema = z
  .string()
  .meta({
    description: 'Authentication token',
    examples: [
      'eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJqdGkiOiJKR3ZRSTkzSTJhc0oiLCJ0ZW5hbnQiOiJwcm9iZWx5IiwidXNlcm5hbWUiOiJxd2VAZGVmbnVsbC5ldSJ9.7KtUn-Oy8aevOCv2lAnDroAJojLXmm7m2A4CX5cjwAk',
    ],
  })

export type TokenBody = z.infer<typeof TokenBodySchema>

export const TtlSchema = z
  .int()
  .meta({ description: 'Token time to live in seconds', examples: [31536000] })

export type Ttl = z.infer<typeof TtlSchema>

export const VerificationTypeSchema = z
  .enum(['dns', 'file'])
  .meta({
    description:
      'Type of verification:\n* dns - we look or a TXT record on the host you registered containing\n`Probely=<verification_token>`\n* file - on the root of the path you registered we look for a file\nnamed `<verification token>` containing `Probely`.\n',
  })

export type VerificationType = z.infer<typeof VerificationTypeSchema>

export const AssigneeParamsSchema = z.preprocess(
  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
  z.array(z.string()),
)
export const FindingBulkReportParamsSchema = z.string()
export const FindingSeverityParamsSchema = FindingSeveritySchema
export const FindingStateParamsSchema = FindingStateSchema
export const IdParamsSchema = IdSchema
export const JiraIssueTypeIdParamsSchema = z.string().meta({ examples: ['10003'], readOnly: true })
export const JiraProjectIdParamsSchema = z.string().meta({ examples: ['10001'], readOnly: true })
export const LabelParamsSchema = z.preprocess(
  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
  z.array(z.string()),
)
export const OrderingParamsSchema = z.string().meta({ examples: ['-changed'] })
export const PageParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  )
  .meta({ examples: [1] })
export const PageLengthParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  )
  .default(10)
export const ScanDateParamsSchema = z.iso.date()
export const ScanIdParamsSchema = z.preprocess(
  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
  z.array(z.string()),
)
export const ScanStartedParamsSchema = z.preprocess(
  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
  z.array(z.iso.date()),
)
export const ScanStatusParamsSchema = ScanStatusSchema
export const SearchParamsSchema = z.string()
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
  content: { 'application/json': { schema: z.object({ email: UsernameSchema }) } },
  required: true,
}
export const EmailTokenRequestBody = {
  content: { 'application/json': { schema: z.object({ token: EmailTokenSchema }) } },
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
      schema: z.object({
        confpassword: z.intersection(
          z.any().meta({ description: 'New user password (confirmation)' }),
          PasswordSchema,
        ),
        current_password: z.intersection(
          z.any().meta({ description: 'Current user password' }),
          PasswordSchema,
        ),
        password: z.intersection(
          z.any().meta({ description: 'New user password' }),
          PasswordSchema,
        ),
      }),
    },
  },
  required: true,
}
export const PasswordSetRequestBody = {
  content: {
    'application/json': {
      schema: z.object({
        confpassword: z.intersection(
          z.any().meta({ description: 'New user password (confirmation)' }),
          PasswordSchema,
        ),
        password: z.intersection(
          z.any().meta({ description: 'New user password' }),
          PasswordSchema,
        ),
        token: EmailTokenSchema,
      }),
    },
  },
  required: true,
}
export const ScanOptionsRequestBody = {
  content: {
    'application/json': {
      schema: z.object({
        scan_profile: z
          .enum(['safe', 'normal', 'full', 'lightning'])
          .meta({ description: "Override the target's `scan_profile`.\n" })
          .exactOptional(),
      }),
    },
  },
  required: false,
}
export const ScheduledRequestBody = {
  content: {
    'application/json': {
      schema: z.object({
        date_time: ScanDateTimeSchema,
        recurrence: RecurrenceSchema.exactOptional(),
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
  content: { 'application/json': { schema: z.object({ type: VerificationTypeSchema }) } },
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
  content: { 'application/json': { schema: z.object({ token: TokenBodySchema.exactOptional() }) } },
  required: true,
}
export const UserRequestBody = {
  content: {
    'application/json': {
      schema: z.object({
        email: UserEmailSchema,
        is_admin: UserIsAdminSchema.exactOptional(),
        name: UserNameSchema,
        title: UserTitleSchema.exactOptional(),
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
      schema: z.object({
        count: PaginationCountSchema.exactOptional(),
        length: PaginationLengthSchema.exactOptional(),
        page: PaginationPageSchema.exactOptional(),
        page_total: PaginationPageTotalSchema.exactOptional(),
        results: z.array(KeySchema).meta({ description: 'API key objects' }).exactOptional(),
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
  content: { 'application/json': { schema: z.array(ActivitySchema) } },
  description: 'Finding activity log',
}
export const AssetResponse = {
  content: { 'application/json': { schema: AssetSchema } },
  description: 'Asset object',
}
export const AssetListResponse = {
  content: {
    'application/json': {
      schema: z.object({
        count: PaginationCountSchema.exactOptional(),
        length: PaginationLengthSchema.exactOptional(),
        page: PaginationPageSchema.exactOptional(),
        page_total: PaginationPageTotalSchema.exactOptional(),
        results: z.array(AssetSchema).meta({ description: 'Asset objects.' }).exactOptional(),
      }),
    },
  },
  description: 'Asset list',
}
export const AverageFixTimeResponse = {
  content: {
    'application/json': {
      schema: z.object({
        results: z
          .object({
            high: z
              .int()
              .meta({
                description: 'Average fix time in seconds for high severity findings',
                examples: [2],
              })
              .exactOptional(),
            low: z
              .int()
              .meta({
                description: 'Average fix time in seconds for low severity findings',
                examples: [3],
              })
              .exactOptional(),
            medium: z
              .int()
              .meta({
                description: 'Average fix time in seconds for medium severity findings',
                examples: [5],
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    },
  },
  description: 'Average fix time plot data',
}
export const BadRequestErrorResponse = {
  content: {
    'application/json': {
      schema: z.object({
        '<field name>': z.array(z.string().meta({ description: 'Error message' })).exactOptional(),
        non_field_errors: z
          .array(z.string().meta({ description: 'Error message' }))
          .exactOptional(),
      }),
    },
  },
  description: 'Bad Request',
}
export const BadRequestErrorMessageResponse = {
  content: {
    'application/json': {
      schema: z.object({
        error: z.string().meta({ description: 'Error message' }).exactOptional(),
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
      schema: z.object({ page: z.int().meta({ description: 'Page number' }).exactOptional() }),
    },
  },
  description: 'Page number for supplied date',
}
export const EndpointCSVResponse = {
  content: { 'application/csv': { schema: z.file() } },
  description: 'Endpoint list CSV file',
}
export const EventResponse = {
  content: { 'application/json': { schema: EventSchema } },
  description: 'A Probely event',
}
export const EventListResponse = {
  content: {
    'application/json': {
      schema: z.object({
        count: PaginationCountSchema.exactOptional(),
        length: PaginationLengthSchema.exactOptional(),
        page: PaginationPageSchema.exactOptional(),
        page_total: PaginationPageTotalSchema.exactOptional(),
        results: z.array(EventSchema).meta({ description: 'Event objects' }).exactOptional(),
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
      schema: z.object({
        count: PaginationCountSchema.exactOptional(),
        length: PaginationLengthSchema.exactOptional(),
        page: PaginationPageSchema.exactOptional(),
        page_total: PaginationPageTotalSchema.exactOptional(),
        results: z.array(FindingSchema).meta({ description: 'Finding objects.' }).exactOptional(),
      }),
    },
  },
  description: 'Finding list',
}
export const ForbiddenErrorResponse = {
  content: {
    'application/json': {
      schema: z.object({
        detail: z.string().meta({ description: 'Error message.' }).exactOptional(),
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
      schema: z.object({
        count: PaginationCountSchema.exactOptional(),
        length: PaginationLengthSchema.exactOptional(),
        page: PaginationPageSchema.exactOptional(),
        page_total: PaginationPageTotalSchema.exactOptional(),
        results: z
          .array(FrameworkSchema)
          .meta({ description: 'Framework objects' })
          .exactOptional(),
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
      schema: z
        .object({ detail: z.string().exactOptional() })
        .meta({ examples: [{ detail: 'Internal server error.' }] }),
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
  content: { 'application/json': { schema: z.array(JiraIssuePrioritySchema) } },
  description: 'Jira issue priorities',
}
export const JiraIssueStatusListResponse = {
  content: { 'application/json': { schema: z.array(JiraIssueStatusSchema) } },
  description: 'Jira issue statuses',
}
export const JiraIssueTypeListResponse = {
  content: { 'application/json': { schema: z.array(JiraIssueTypeSchema) } },
  description: 'Jira issue types available in project',
}
export const JiraProjectListResponse = {
  content: { 'application/json': { schema: z.array(JiraProjectSchema) } },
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
      schema: z.object({
        count: PaginationCountSchema.exactOptional(),
        length: PaginationLengthSchema.exactOptional(),
        page: PaginationPageSchema.exactOptional(),
        page_total: PaginationPageTotalSchema.exactOptional(),
        results: z.array(LabelSchema).meta({ description: 'label objects.' }).exactOptional(),
      }),
    },
  },
  description: 'Label list',
}
export const NeedsAttentionPieResponse = {
  content: {
    'application/json': {
      schema: z.object({
        '0': z
          .object({
            '0': z
              .string()
              .default('needing attention')
              .meta({ description: 'needing attention' })
              .exactOptional(),
            '1': z.int().meta({ description: 'Number of targets' }).exactOptional(),
            '2': z
              .string()
              .default('needs_atention')
              .meta({ description: 'needs_atention' })
              .exactOptional(),
          })
          .meta({
            description:
              'These are arrays, they are being displayed as objects with numerical indexes due to limitations of the framework.\n',
          })
          .exactOptional(),
        '1': z
          .object({
            '0': z
              .string()
              .default('no issues found')
              .meta({ description: 'no issues found' })
              .exactOptional(),
            '1': z.int().meta({ description: 'Number of targets' }).exactOptional(),
            '2': z
              .string()
              .default('no_issues_found')
              .meta({ description: 'no_issues_found' })
              .exactOptional(),
          })
          .meta({
            description:
              'These are arrays, they are being displayed as objects with numerical indexes due to limitations of the framework.\n',
          })
          .exactOptional(),
      }),
    },
  },
  description: 'Success',
}
export const NeedsAttentionTopResponse = {
  content: {
    'application/json': {
      schema: z.array(
        z.object({
          highs: z
            .int()
            .meta({ description: 'Number of high severity findings', examples: [3] })
            .exactOptional(),
          id: z
            .string()
            .meta({ description: 'Target id', examples: ['QJxMvgPebu0e'] })
            .exactOptional(),
          lows: z
            .int()
            .meta({ description: 'Number of low severity findings', examples: [4] })
            .exactOptional(),
          mediums: z
            .int()
            .meta({ description: 'Number of medium severity findings', examples: [8] })
            .exactOptional(),
          name: z
            .string()
            .meta({ description: 'Name', examples: ['Probely'] })
            .exactOptional(),
          url: z
            .string()
            .meta({ description: "Target's site URL", examples: ['https://probely.com'] })
            .exactOptional(),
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
      schema: z.object({ detail: z.string().meta({ description: 'Not found.' }).exactOptional() }),
    },
  },
  description: 'Not found',
}
export const PlanListResponse = {
  content: { 'application/json': { schema: z.array(PlanSchema) } },
  description: 'Plan list',
}
export const ReportResponse = {
  content: { 'application/pdf': { schema: z.file() } },
  description: 'Scan report PDF',
}
export const RiskTrendResponse = {
  content: {
    'application/json': {
      schema: z.array(
        z.object({
          '0': z.iso.datetime({ offset: true }).meta({ description: 'Date time' }).exactOptional(),
          '1': z.int().meta({ description: 'Risk score' }).exactOptional(),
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
      schema: z
        .array(z.iso.date())
        .meta({
          description: 'Dates for which there are scans',
          examples: [['2017-06-12', '2017-06-22']],
        }),
    },
  },
  description: 'Dates for which there are scans',
}
export const ScanListResponse = {
  content: {
    'application/json': {
      schema: z.object({
        count: PaginationCountSchema.exactOptional(),
        length: PaginationLengthSchema.exactOptional(),
        page: PaginationPageSchema.exactOptional(),
        page_total: PaginationPageTotalSchema.exactOptional(),
        results: z.array(ScanSchema).meta({ description: 'Scan objects' }).exactOptional(),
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
      schema: z.object({
        results: z
          .array(ScheduledSchema)
          .meta({ description: 'Scheduled scan objects' })
          .exactOptional(),
      }),
    },
  },
  description: 'Next scheduled scans',
}
export const ScheduledListResponse = {
  content: {
    'application/json': {
      schema: z.object({
        count: PaginationCountSchema.exactOptional(),
        length: PaginationLengthSchema.exactOptional(),
        page: PaginationPageSchema.exactOptional(),
        page_total: PaginationPageTotalSchema.exactOptional(),
        results: z
          .array(ScheduledSchema)
          .meta({ description: 'Scheduled scan objects' })
          .exactOptional(),
      }),
    },
  },
  description: 'Scheduled scan list',
}
export const SeverityTrendResponse = {
  content: {
    'application/json': {
      schema: z.object({
        results: z
          .object({
            high: z
              .array(
                z.object({
                  '0': z.iso
                    .datetime({ offset: true })
                    .meta({ description: 'Date time' })
                    .exactOptional(),
                  '1': z.int().meta({ description: 'Risk score' }).exactOptional(),
                }),
              )
              .exactOptional(),
            low: z
              .array(
                z.object({
                  '0': z.iso
                    .datetime({ offset: true })
                    .meta({ description: 'Date time' })
                    .exactOptional(),
                  '1': z.int().meta({ description: 'Risk score' }).exactOptional(),
                }),
              )
              .exactOptional(),
            medium: z
              .array(
                z.object({
                  '0': z.iso
                    .datetime({ offset: true })
                    .meta({ description: 'Date time' })
                    .exactOptional(),
                  '1': z.int().meta({ description: 'Risk score' }).exactOptional(),
                }),
              )
              .exactOptional(),
          })
          .exactOptional(),
        step: z
          .float32()
          .meta({ description: '', examples: [86400] })
          .exactOptional(),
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
      schema: z.object({ message: z.string().meta({ description: 'Message' }).exactOptional() }),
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
      schema: z.object({
        length: PaginationLengthSchema.exactOptional(),
        page: PaginationPageSchema.exactOptional(),
        page_total: PaginationPageTotalSchema.exactOptional(),
        pagination_count: PaginationCountSchema.exactOptional(),
        results: z.array(TargetSchema).meta({ description: 'Target objects' }).exactOptional(),
      }),
    },
  },
  description: 'List of targets',
}
export const TokenResponse = {
  content: {
    'application/json': {
      schema: z.object({ token: TokenSchema.exactOptional(), ttl: TtlSchema.exactOptional() }),
    },
  },
  description: 'Token and respective time to live',
}
export const TopVulnsResponse = {
  content: {
    'application/json': {
      schema: z.array(
        z.object({
          '0': z.string().meta({ description: 'Vulnerability name' }).exactOptional(),
          '1': z.string().meta({ description: 'Vulnerability count' }).exactOptional(),
        }),
      ),
    },
  },
  description: 'Top vulnerabilities plot data',
}
export const UnauthorizedErrorResponse = {
  content: {
    'application/json': {
      schema: z
        .object({ detail: z.string().exactOptional() })
        .meta({ examples: [{ detail: 'Authentication credentials were not provided.' }] }),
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
      schema: z.object({
        count: PaginationCountSchema.exactOptional(),
        length: PaginationLengthSchema.exactOptional(),
        page: PaginationPageSchema.exactOptional(),
        page_total: PaginationPageTotalSchema.exactOptional(),
        results: z.array(UserSchema).meta({ description: 'User objects' }).exactOptional(),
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
      schema: z.object({
        count: PaginationCountSchema.exactOptional(),
        length: PaginationLengthSchema.exactOptional(),
        page: PaginationPageSchema.exactOptional(),
        page_total: PaginationPageTotalSchema.exactOptional(),
        results: z
          .array(VulnerabilityDefinitionSchema)
          .meta({ description: 'Vulnerability definition objects.' })
          .exactOptional(),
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
      schema: z.object({
        count: PaginationCountSchema.exactOptional(),
        length: PaginationLengthSchema.exactOptional(),
        page: PaginationPageSchema.exactOptional(),
        page_total: PaginationPageTotalSchema.exactOptional(),
        results: z.array(WebhookSchema).meta({ description: 'Webhook objects' }).exactOptional(),
      }),
    },
  },
  description: 'Webhook list',
}

export const getAccountIndexHandler = defineHandler({ response: AccountSchema })

export const postAuthObtainIndexHandler = defineHandler({
  json: LoginSchema,
  response: z.object({ token: TokenSchema.exactOptional(), ttl: TtlSchema.exactOptional() }),
})

export const postAuthRefreshIndexHandler = defineHandler({
  json: z.object({ token: TokenBodySchema.exactOptional() }),
  response: z.object({ token: TokenSchema.exactOptional(), ttl: TtlSchema.exactOptional() }),
})

export const postAuthRevokeIndexHandler = defineHandler({
  json: z.object({ token: TokenBodySchema.exactOptional() }),
  response: z.object({ token: TokenSchema.exactOptional(), ttl: TtlSchema.exactOptional() }),
})

export const postAuthVerifyIndexHandler = defineHandler({
  json: z.object({ token: TokenBodySchema.exactOptional() }),
  response: z.object({ token: TokenSchema.exactOptional(), ttl: TtlSchema.exactOptional() }),
})

export const getBillingIndexHandler = defineHandler({ response: BillingSchema })

export const putBillingIndexHandler = defineHandler({
  json: BillingSchema,
  response: BillingSchema,
})

export const patchBillingIndexHandler = defineHandler({
  json: BillingSchema,
  response: BillingSchema,
})

export const postBillingActionsIndexHandler = defineHandler({
  json: TargetIdsSchema,
  response: ActionSchema,
})

export const postBillingEstimateIndexHandler = defineHandler({
  json: SubscriptionSchema,
  response: InvoiceSchema,
})

export const postBillingSubscribeIndexHandler = defineHandler({
  json: SubscriptionSchema,
  response: InvoiceSchema,
})

export const postCheckIndexHandler = defineHandler({
  json: z.object({ token: EmailTokenSchema }),
  response: z.object({ message: z.string().meta({ description: 'Message' }).exactOptional() }),
})

export const postEnterpriseAuthObtainIndexHandler = defineHandler({
  json: LoginSchema,
  response: z.object({ token: TokenSchema.exactOptional(), ttl: TtlSchema.exactOptional() }),
})

export const postEnterpriseAuthRefreshIndexHandler = defineHandler({
  json: z.object({ token: TokenBodySchema.exactOptional() }),
  response: z.object({ token: TokenSchema.exactOptional(), ttl: TtlSchema.exactOptional() }),
})

export const postEnterpriseAuthRevokeIndexHandler = defineHandler({
  json: z.object({ token: TokenBodySchema.exactOptional() }),
  response: z.object({ token: TokenSchema.exactOptional(), ttl: TtlSchema.exactOptional() }),
})

export const postEnterpriseAuthVerifyIndexHandler = defineHandler({
  json: z.object({ token: TokenBodySchema.exactOptional() }),
  response: z.object({ token: TokenSchema.exactOptional(), ttl: TtlSchema.exactOptional() }),
})

export const getEventsIndexHandler = defineHandler({
  response: z.object({
    count: PaginationCountSchema.exactOptional(),
    length: PaginationLengthSchema.exactOptional(),
    page: PaginationPageSchema.exactOptional(),
    page_total: PaginationPageTotalSchema.exactOptional(),
    results: z.array(EventSchema).meta({ description: 'Event objects' }).exactOptional(),
  }),
})

export const getEventsIdIndexHandler = defineHandler({
  param: z.object({ id: IdSchema }),
  response: EventSchema,
})

export const getFrameworksIndexHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    length: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(10)
      .exactOptional(),
    ordering: z
      .string()
      .meta({ examples: ['-changed'] })
      .exactOptional(),
    search: z.string().exactOptional(),
  }),
  response: z.object({
    count: PaginationCountSchema.exactOptional(),
    length: PaginationLengthSchema.exactOptional(),
    page: PaginationPageSchema.exactOptional(),
    page_total: PaginationPageTotalSchema.exactOptional(),
    results: z.array(FrameworkSchema).meta({ description: 'Framework objects' }).exactOptional(),
  }),
})

export const getFrameworksIdIndexHandler = defineHandler({
  param: z.object({ id: IdSchema }),
  response: FrameworkSchema,
})

export const getIntegrationsIndexHandler = defineHandler({ response: IntegrationsSchema })

export const getIntegrationsJiraCloudProjectsIndexHandler = defineHandler({
  response: z.array(JiraProjectSchema),
})

export const getIntegrationsJiraCloudProjectsProjectIdIssueTypesIndexHandler = defineHandler({
  param: z.object({ project_id: z.string().meta({ examples: ['10001'], readOnly: true }) }),
  response: z.array(JiraIssueTypeSchema),
})

export const getIntegrationsJiraCloudProjectsProjectIdIssueTypesIssueTypeIdPrioritiesIndexHandler =
  defineHandler({
    param: z.object({
      project_id: z.string().meta({ examples: ['10001'], readOnly: true }),
      issue_type_id: z.string().meta({ examples: ['10003'], readOnly: true }),
    }),
    response: z.array(JiraIssuePrioritySchema),
  })

export const getIntegrationsJiraCloudProjectsProjectIdIssueTypesIssueTypeIdStatusIndexHandler =
  defineHandler({
    param: z.object({
      project_id: z.string().meta({ examples: ['10001'], readOnly: true }),
      issue_type_id: z.string().meta({ examples: ['10003'], readOnly: true }),
    }),
    response: z.array(JiraIssueStatusSchema),
  })

export const getIntegrationsJiraServerProjectsIndexHandler = defineHandler({
  response: z.array(JiraProjectSchema),
})

export const getIntegrationsJiraServerProjectsProjectIdIssueTypesIndexHandler = defineHandler({
  param: z.object({ project_id: z.string().meta({ examples: ['10001'], readOnly: true }) }),
  response: z.array(JiraIssueTypeSchema),
})

export const getIntegrationsJiraServerProjectsProjectIdIssueTypesIssueTypeIdPrioritiesIndexHandler =
  defineHandler({
    param: z.object({
      project_id: z.string().meta({ examples: ['10001'], readOnly: true }),
      issue_type_id: z.string().meta({ examples: ['10003'], readOnly: true }),
    }),
    response: z.array(JiraIssuePrioritySchema),
  })

export const getIntegrationsJiraServerProjectsProjectIdIssueTypesIssueTypeIdStatusIndexHandler =
  defineHandler({
    param: z.object({
      project_id: z.string().meta({ examples: ['10001'], readOnly: true }),
      issue_type_id: z.string().meta({ examples: ['10003'], readOnly: true }),
    }),
    response: z.array(JiraIssueStatusSchema),
  })

export const getKeysIndexHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    length: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(10)
      .exactOptional(),
    ordering: z
      .string()
      .meta({ examples: ['-changed'] })
      .exactOptional(),
    search: z.string().exactOptional(),
  }),
  response: z.object({
    count: PaginationCountSchema.exactOptional(),
    length: PaginationLengthSchema.exactOptional(),
    page: PaginationPageSchema.exactOptional(),
    page_total: PaginationPageTotalSchema.exactOptional(),
    results: z.array(KeySchema).meta({ description: 'API key objects' }).exactOptional(),
  }),
})

export const postKeysIndexHandler = defineHandler({ json: APIKeySchema, response: APIKeySchema })

export const getKeysIdIndexHandler = defineHandler({
  param: z.object({ id: IdSchema }),
  response: APIKeySchema,
})

export const deleteKeysIdIndexHandler = defineHandler({ param: z.object({ id: IdSchema }) })

export const getLabelsIndexHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    length: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(10)
      .exactOptional(),
    ordering: z
      .string()
      .meta({ examples: ['-changed'] })
      .exactOptional(),
    search: z.string().exactOptional(),
  }),
  response: z.object({
    count: PaginationCountSchema.exactOptional(),
    length: PaginationLengthSchema.exactOptional(),
    page: PaginationPageSchema.exactOptional(),
    page_total: PaginationPageTotalSchema.exactOptional(),
    results: z.array(LabelSchema).meta({ description: 'label objects.' }).exactOptional(),
  }),
})

export const postLabelsIndexHandler = defineHandler({ json: LabelSchema, response: LabelSchema })

export const getLabelsIdIndexHandler = defineHandler({
  param: z.object({ id: IdSchema }),
  response: LabelSchema,
})

export const putLabelsIdIndexHandler = defineHandler({
  param: z.object({ id: IdSchema }),
  json: LabelSchema,
  response: LabelSchema,
})

export const deleteLabelsIdIndexHandler = defineHandler({ param: z.object({ id: IdSchema }) })

export const patchLabelsIdIndexHandler = defineHandler({
  param: z.object({ id: IdSchema }),
  json: LabelSchema,
  response: LabelSchema,
})

export const getPlansIndexHandler = defineHandler({ response: z.array(PlanSchema) })

export const getProfileIndexHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    length: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(10)
      .exactOptional(),
    ordering: z
      .string()
      .meta({ examples: ['-changed'] })
      .exactOptional(),
    search: z.string().exactOptional(),
  }),
  response: UserSchema,
})

export const postProfileChangePasswordIndexHandler = defineHandler({
  json: z.object({
    confpassword: z.intersection(
      z.any().meta({ description: 'New user password (confirmation)' }),
      PasswordSchema,
    ),
    current_password: z.intersection(
      z.any().meta({ description: 'Current user password' }),
      PasswordSchema,
    ),
    password: z.intersection(z.any().meta({ description: 'New user password' }), PasswordSchema),
  }),
  response: z.object({ message: z.string().meta({ description: 'Message' }).exactOptional() }),
})

export const postResetIndexHandler = defineHandler({
  json: z.object({ email: UsernameSchema }),
  response: z.object({ message: z.string().meta({ description: 'Message' }).exactOptional() }),
})

export const postSetpasswordIndexHandler = defineHandler({
  json: z.object({
    confpassword: z.intersection(
      z.any().meta({ description: 'New user password (confirmation)' }),
      PasswordSchema,
    ),
    password: z.intersection(z.any().meta({ description: 'New user password' }), PasswordSchema),
    token: EmailTokenSchema,
  }),
  response: z.object({ message: z.string().meta({ description: 'Message' }).exactOptional() }),
})

export const postTargetActionsIndexHandler = defineHandler({
  json: TargetIdsSchema,
  response: ActionsSchema,
})

export const getTargetsIndexHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    length: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(10)
      .exactOptional(),
    ordering: z
      .string()
      .meta({ examples: ['-changed'] })
      .exactOptional(),
    search: z.string().exactOptional(),
  }),
  response: z.object({
    length: PaginationLengthSchema.exactOptional(),
    page: PaginationPageSchema.exactOptional(),
    page_total: PaginationPageTotalSchema.exactOptional(),
    pagination_count: PaginationCountSchema.exactOptional(),
    results: z.array(TargetSchema).meta({ description: 'Target objects' }).exactOptional(),
  }),
})

export const postTargetsIndexHandler = defineHandler({ json: TargetSchema, response: TargetSchema })

export const postTargetsActivateIndexHandler = defineHandler({
  json: TargetIdsSchema,
  response: TargetIdsSchema,
})

export const getTargetsAllAverageFixTimeIndexHandler = defineHandler({
  response: z.object({
    results: z
      .object({
        high: z
          .int()
          .meta({
            description: 'Average fix time in seconds for high severity findings',
            examples: [2],
          })
          .exactOptional(),
        low: z
          .int()
          .meta({
            description: 'Average fix time in seconds for low severity findings',
            examples: [3],
          })
          .exactOptional(),
        medium: z
          .int()
          .meta({
            description: 'Average fix time in seconds for medium severity findings',
            examples: [5],
          })
          .exactOptional(),
      })
      .exactOptional(),
  }),
})

export const getTargetsAllNeedsAttentionPieIndexHandler = defineHandler({
  response: z.object({
    '0': z
      .object({
        '0': z
          .string()
          .default('needing attention')
          .meta({ description: 'needing attention' })
          .exactOptional(),
        '1': z.int().meta({ description: 'Number of targets' }).exactOptional(),
        '2': z
          .string()
          .default('needs_atention')
          .meta({ description: 'needs_atention' })
          .exactOptional(),
      })
      .meta({
        description:
          'These are arrays, they are being displayed as objects with numerical indexes due to limitations of the framework.\n',
      })
      .exactOptional(),
    '1': z
      .object({
        '0': z
          .string()
          .default('no issues found')
          .meta({ description: 'no issues found' })
          .exactOptional(),
        '1': z.int().meta({ description: 'Number of targets' }).exactOptional(),
        '2': z
          .string()
          .default('no_issues_found')
          .meta({ description: 'no_issues_found' })
          .exactOptional(),
      })
      .meta({
        description:
          'These are arrays, they are being displayed as objects with numerical indexes due to limitations of the framework.\n',
      })
      .exactOptional(),
  }),
})

export const getTargetsAllNeedsAttentionTopIndexHandler = defineHandler({
  response: z.array(
    z.object({
      highs: z
        .int()
        .meta({ description: 'Number of high severity findings', examples: [3] })
        .exactOptional(),
      id: z
        .string()
        .meta({ description: 'Target id', examples: ['QJxMvgPebu0e'] })
        .exactOptional(),
      lows: z
        .int()
        .meta({ description: 'Number of low severity findings', examples: [4] })
        .exactOptional(),
      mediums: z
        .int()
        .meta({ description: 'Number of medium severity findings', examples: [8] })
        .exactOptional(),
      name: z
        .string()
        .meta({ description: 'Name', examples: ['Probely'] })
        .exactOptional(),
      url: z
        .string()
        .meta({ description: "Target's site URL", examples: ['https://probely.com'] })
        .exactOptional(),
    }),
  ),
})

export const getTargetsAllRiskTrendIndexHandler = defineHandler({
  response: z.array(
    z.object({
      '0': z.iso.datetime({ offset: true }).meta({ description: 'Date time' }).exactOptional(),
      '1': z.int().meta({ description: 'Risk score' }).exactOptional(),
    }),
  ),
})

export const getTargetsAllScansIndexHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    length: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(10)
      .exactOptional(),
    ordering: z
      .string()
      .meta({ examples: ['-changed'] })
      .exactOptional(),
    search: z.string().exactOptional(),
    started: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.iso.date()),
      )
      .exactOptional(),
    status: ScanStatusSchema.exactOptional(),
  }),
  response: z.object({
    count: PaginationCountSchema.exactOptional(),
    length: PaginationLengthSchema.exactOptional(),
    page: PaginationPageSchema.exactOptional(),
    page_total: PaginationPageTotalSchema.exactOptional(),
    results: z.array(ScanSchema).meta({ description: 'Scan objects' }).exactOptional(),
  }),
})

export const getTargetsAllScheduledscansExpandedIndexHandler = defineHandler({
  query: z.object({
    length: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(10)
      .exactOptional(),
  }),
  response: z.object({
    results: z
      .array(ScheduledSchema)
      .meta({ description: 'Scheduled scan objects' })
      .exactOptional(),
  }),
})

export const getTargetsAllSeverityTrendIndexHandler = defineHandler({
  response: z.object({
    results: z
      .object({
        high: z
          .array(
            z.object({
              '0': z.iso
                .datetime({ offset: true })
                .meta({ description: 'Date time' })
                .exactOptional(),
              '1': z.int().meta({ description: 'Risk score' }).exactOptional(),
            }),
          )
          .exactOptional(),
        low: z
          .array(
            z.object({
              '0': z.iso
                .datetime({ offset: true })
                .meta({ description: 'Date time' })
                .exactOptional(),
              '1': z.int().meta({ description: 'Risk score' }).exactOptional(),
            }),
          )
          .exactOptional(),
        medium: z
          .array(
            z.object({
              '0': z.iso
                .datetime({ offset: true })
                .meta({ description: 'Date time' })
                .exactOptional(),
              '1': z.int().meta({ description: 'Risk score' }).exactOptional(),
            }),
          )
          .exactOptional(),
      })
      .exactOptional(),
    step: z
      .float32()
      .meta({ description: '', examples: [86400] })
      .exactOptional(),
  }),
})

export const getTargetsAllTopVulnsIndexHandler = defineHandler({
  response: z.array(
    z.object({
      '0': z.string().meta({ description: 'Vulnerability name' }).exactOptional(),
      '1': z.string().meta({ description: 'Vulnerability count' }).exactOptional(),
    }),
  ),
})

export const postTargetsArchiveIndexHandler = defineHandler({
  json: TargetIdsSchema,
  response: TargetIdsSchema,
})

export const postTargetsArchivedIndexHandler = defineHandler({
  json: TargetIdsSchema,
  response: z.object({
    length: PaginationLengthSchema.exactOptional(),
    page: PaginationPageSchema.exactOptional(),
    page_total: PaginationPageTotalSchema.exactOptional(),
    pagination_count: PaginationCountSchema.exactOptional(),
    results: z.array(TargetSchema).meta({ description: 'Target objects' }).exactOptional(),
  }),
})

export const getTargetsIdIndexHandler = defineHandler({
  param: z.object({ id: IdSchema }),
  response: TargetSchema,
})

export const putTargetsIdIndexHandler = defineHandler({
  param: z.object({ id: IdSchema }),
  json: TargetSchema,
  response: TargetSchema,
})

export const deleteTargetsIdIndexHandler = defineHandler({ param: z.object({ id: IdSchema }) })

export const patchTargetsIdIndexHandler = defineHandler({
  param: z.object({ id: IdSchema }),
  json: TargetSchema,
  response: TargetSchema,
})

export const getTargetsTargetIdAssetsIndexHandler = defineHandler({
  param: z.object({ target_id: IdSchema }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    length: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(10)
      .exactOptional(),
    ordering: z
      .string()
      .meta({ examples: ['-changed'] })
      .exactOptional(),
    search: z.string().exactOptional(),
  }),
  response: z.object({
    count: PaginationCountSchema.exactOptional(),
    length: PaginationLengthSchema.exactOptional(),
    page: PaginationPageSchema.exactOptional(),
    page_total: PaginationPageTotalSchema.exactOptional(),
    results: z.array(AssetSchema).meta({ description: 'Asset objects.' }).exactOptional(),
  }),
})

export const postTargetsTargetIdAssetsIndexHandler = defineHandler({
  param: z.object({ target_id: IdSchema }),
  json: AssetSchema,
  response: AssetSchema,
})

export const getTargetsTargetIdAssetsIdIndexHandler = defineHandler({
  param: z.object({ target_id: IdSchema, id: IdSchema }),
  response: AssetSchema,
})

export const putTargetsTargetIdAssetsIdIndexHandler = defineHandler({
  param: z.object({ target_id: IdSchema, id: IdSchema }),
  json: AssetSchema,
  response: AssetSchema,
})

export const deleteTargetsTargetIdAssetsIdIndexHandler = defineHandler({
  param: z.object({ target_id: IdSchema, id: IdSchema }),
})

export const patchTargetsTargetIdAssetsIdIndexHandler = defineHandler({
  param: z.object({ target_id: IdSchema, id: IdSchema }),
  json: AssetSchema,
  response: AssetSchema,
})

export const postTargetsTargetIdAssetsIdVerifyIndexHandler = defineHandler({
  param: z.object({ target_id: IdSchema, id: IdSchema }),
  json: z.object({ type: VerificationTypeSchema }),
  response: z.object({ message: z.string().meta({ description: 'Message' }).exactOptional() }),
})

export const getTargetsTargetIdAverageFixTimeIndexHandler = defineHandler({
  param: z.object({ target_id: IdSchema }),
  response: z.object({
    results: z
      .object({
        high: z
          .int()
          .meta({
            description: 'Average fix time in seconds for high severity findings',
            examples: [2],
          })
          .exactOptional(),
        low: z
          .int()
          .meta({
            description: 'Average fix time in seconds for low severity findings',
            examples: [3],
          })
          .exactOptional(),
        medium: z
          .int()
          .meta({
            description: 'Average fix time in seconds for medium severity findings',
            examples: [5],
          })
          .exactOptional(),
      })
      .exactOptional(),
  }),
})

export const getTargetsTargetIdEventsIndexHandler = defineHandler({
  param: z.object({ target_id: IdSchema }),
  response: z.object({
    count: PaginationCountSchema.exactOptional(),
    length: PaginationLengthSchema.exactOptional(),
    page: PaginationPageSchema.exactOptional(),
    page_total: PaginationPageTotalSchema.exactOptional(),
    results: z.array(EventSchema).meta({ description: 'Event objects' }).exactOptional(),
  }),
})

export const getTargetsTargetIdEventsIdIndexHandler = defineHandler({
  param: z.object({ target_id: IdSchema, id: IdSchema }),
  response: EventSchema,
})

export const getTargetsTargetIdFindingsIndexHandler = defineHandler({
  param: z.object({ target_id: IdSchema }),
  query: z.object({
    scan: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    severity: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([z.literal(10), z.literal(20), z.literal(30)]),
      )
      .meta({
        description:
          'Severity, how serious the issue is considered:\n  * 10 - low\n  * 20 - medium\n  * 30 - high\n',
      })
      .exactOptional(),
    state: FindingStateSchema.exactOptional(),
    assignee: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    label: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    length: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(10)
      .exactOptional(),
    ordering: z
      .string()
      .meta({ examples: ['-changed'] })
      .exactOptional(),
    search: z.string().exactOptional(),
  }),
  response: z.object({
    count: PaginationCountSchema.exactOptional(),
    length: PaginationLengthSchema.exactOptional(),
    page: PaginationPageSchema.exactOptional(),
    page_total: PaginationPageTotalSchema.exactOptional(),
    results: z.array(FindingSchema).meta({ description: 'Finding objects.' }).exactOptional(),
  }),
})

export const postTargetsTargetIdFindingsBulkReportIndexHandler = defineHandler({
  param: z.object({ target_id: IdSchema }),
  json: FindingBulkIdsSchema,
})

export const postTargetsTargetIdFindingsBulkRetestIndexHandler = defineHandler({
  param: z.object({ target_id: IdSchema }),
  json: FindingBulkRetestSchema,
})

export const patchTargetsTargetIdFindingsBulkUpdateIndexHandler = defineHandler({
  param: z.object({ target_id: IdSchema }),
  json: FindingBulkUpdateSchema,
})

export const getTargetsTargetIdFindingsReportIndexHandler = defineHandler({
  param: z.object({ target_id: IdSchema }),
  query: z.object({ token: z.string() }),
})

export const getTargetsTargetIdFindingsIdIndexHandler = defineHandler({
  param: z.object({ target_id: IdSchema, id: IdSchema }),
  response: FindingSchema,
})

export const putTargetsTargetIdFindingsIdIndexHandler = defineHandler({
  param: z.object({ target_id: IdSchema, id: IdSchema }),
  json: FindingUpdateSchema,
  response: FindingSchema,
})

export const patchTargetsTargetIdFindingsIdIndexHandler = defineHandler({
  param: z.object({ target_id: IdSchema, id: IdSchema }),
  json: FindingUpdateSchema,
  response: FindingSchema,
})

export const getTargetsTargetIdFindingsIdIntegrationsJiraCloudIndexHandler = defineHandler({
  param: z.object({ target_id: IdSchema, id: IdSchema }),
  response: JiraFindingSchema,
})

export const putTargetsTargetIdFindingsIdIntegrationsJiraCloudIndexHandler = defineHandler({
  param: z.object({ target_id: IdSchema, id: IdSchema }),
  json: JiraFindingSchema,
  response: JiraFindingSchema,
})

export const patchTargetsTargetIdFindingsIdIntegrationsJiraCloudIndexHandler = defineHandler({
  param: z.object({ target_id: IdSchema, id: IdSchema }),
  json: JiraFindingSchema,
  response: JiraFindingSchema,
})

export const getTargetsTargetIdFindingsIdIntegrationsJiraServerIndexHandler = defineHandler({
  param: z.object({ target_id: IdSchema, id: IdSchema }),
  response: JiraFindingSchema,
})

export const putTargetsTargetIdFindingsIdIntegrationsJiraServerIndexHandler = defineHandler({
  param: z.object({ target_id: IdSchema, id: IdSchema }),
  json: JiraFindingSchema,
  response: JiraFindingSchema,
})

export const patchTargetsTargetIdFindingsIdIntegrationsJiraServerIndexHandler = defineHandler({
  param: z.object({ target_id: IdSchema, id: IdSchema }),
  json: JiraFindingSchema,
  response: JiraFindingSchema,
})

export const getTargetsTargetIdFindingsIdLogIndexHandler = defineHandler({
  param: z.object({ target_id: IdSchema, id: IdSchema }),
  response: z.array(ActivitySchema),
})

export const postTargetsTargetIdFindingsIdRetestIndexHandler = defineHandler({
  param: z.object({ target_id: IdSchema, id: IdSchema }),
  response: ScanSchema,
})

export const getTargetsTargetIdIntegrationsIndexHandler = defineHandler({
  param: z.object({ target_id: IdSchema }),
  response: IntegrationsSchema,
})

export const getTargetsTargetIdIntegrationsJiraCloudIndexHandler = defineHandler({
  param: z.object({ target_id: IdSchema }),
  response: JiraScopeSchema,
})

export const putTargetsTargetIdIntegrationsJiraCloudIndexHandler = defineHandler({
  param: z.object({ target_id: IdSchema }),
  json: JiraScopeSchema,
  response: JiraScopeSchema,
})

export const patchTargetsTargetIdIntegrationsJiraCloudIndexHandler = defineHandler({
  param: z.object({ target_id: IdSchema }),
  json: JiraScopeSchema,
  response: JiraScopeSchema,
})

export const getTargetsTargetIdIntegrationsJiraServerIndexHandler = defineHandler({
  param: z.object({ target_id: IdSchema }),
  response: JiraScopeSchema,
})

export const putTargetsTargetIdIntegrationsJiraServerIndexHandler = defineHandler({
  param: z.object({ target_id: IdSchema }),
  json: JiraScopeSchema,
  response: JiraScopeSchema,
})

export const patchTargetsTargetIdIntegrationsJiraServerIndexHandler = defineHandler({
  param: z.object({ target_id: IdSchema }),
  json: JiraScopeSchema,
  response: JiraScopeSchema,
})

export const getTargetsTargetIdIntegrationsSlackIndexHandler = defineHandler({
  param: z.object({ target_id: IdSchema }),
  response: SlackSchema,
})

export const putTargetsTargetIdIntegrationsSlackIndexHandler = defineHandler({
  param: z.object({ target_id: IdSchema }),
  json: SlackSchema,
  response: SlackSchema,
})

export const patchTargetsTargetIdIntegrationsSlackIndexHandler = defineHandler({
  param: z.object({ target_id: IdSchema }),
  json: SlackSchema,
  response: SlackSchema,
})

export const getTargetsTargetIdKeysIndexHandler = defineHandler({
  param: z.object({ target_id: IdSchema }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    length: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(10)
      .exactOptional(),
    ordering: z
      .string()
      .meta({ examples: ['-changed'] })
      .exactOptional(),
    search: z.string().exactOptional(),
  }),
  response: z.object({
    count: PaginationCountSchema.exactOptional(),
    length: PaginationLengthSchema.exactOptional(),
    page: PaginationPageSchema.exactOptional(),
    page_total: PaginationPageTotalSchema.exactOptional(),
    results: z.array(KeySchema).meta({ description: 'API key objects' }).exactOptional(),
  }),
})

export const postTargetsTargetIdKeysIndexHandler = defineHandler({
  param: z.object({ target_id: IdSchema }),
  json: APIKeySchema,
  response: APIKeySchema,
})

export const getTargetsTargetIdKeysIdIndexHandler = defineHandler({
  param: z.object({ target_id: IdSchema, id: IdSchema }),
  response: APIKeySchema,
})

export const deleteTargetsTargetIdKeysIdIndexHandler = defineHandler({
  param: z.object({ target_id: IdSchema, id: IdSchema }),
})

export const getTargetsTargetIdRiskTrendIndexHandler = defineHandler({
  param: z.object({ target_id: IdSchema }),
  response: z.array(
    z.object({
      '0': z.iso.datetime({ offset: true }).meta({ description: 'Date time' }).exactOptional(),
      '1': z.int().meta({ description: 'Risk score' }).exactOptional(),
    }),
  ),
})

export const postTargetsTargetIdScanNowIndexHandler = defineHandler({
  param: z.object({ target_id: IdSchema }),
  json: z.object({
    scan_profile: z
      .enum(['safe', 'normal', 'full', 'lightning'])
      .meta({ description: "Override the target's `scan_profile`.\n" })
      .exactOptional(),
  }),
  response: ScanSchema,
})

export const getTargetsTargetIdScansIndexHandler = defineHandler({
  param: z.object({ target_id: IdSchema }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    length: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(10)
      .exactOptional(),
    ordering: z
      .string()
      .meta({ examples: ['-changed'] })
      .exactOptional(),
    search: z.string().exactOptional(),
    started: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.iso.date()),
      )
      .exactOptional(),
    status: ScanStatusSchema.exactOptional(),
  }),
  response: z.object({
    count: PaginationCountSchema.exactOptional(),
    length: PaginationLengthSchema.exactOptional(),
    page: PaginationPageSchema.exactOptional(),
    page_total: PaginationPageTotalSchema.exactOptional(),
    results: z.array(ScanSchema).meta({ description: 'Scan objects' }).exactOptional(),
  }),
})

export const getTargetsTargetIdScansDatesIndexHandler = defineHandler({
  param: z.object({ target_id: IdSchema }),
  response: z
    .array(z.iso.date())
    .meta({
      description: 'Dates for which there are scans',
      examples: [['2017-06-12', '2017-06-22']],
    }),
})

export const getTargetsTargetIdScansRetrievePageIndexHandler = defineHandler({
  param: z.object({ target_id: IdSchema }),
  query: z.object({
    length: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(10)
      .exactOptional(),
    date: z.iso.date(),
  }),
  response: z.object({ page: z.int().meta({ description: 'Page number' }).exactOptional() }),
})

export const getTargetsTargetIdScansIdIndexHandler = defineHandler({
  param: z.object({ target_id: IdSchema, id: IdSchema }),
  response: ScanSchema,
})

export const postTargetsTargetIdScansIdCancelIndexHandler = defineHandler({
  param: z.object({ target_id: IdSchema, id: IdSchema }),
  response: ScanSchema,
})

export const getTargetsTargetIdScansIdEndpointsIndexHandler = defineHandler({
  param: z.object({ target_id: IdSchema, id: IdSchema }),
})

export const getTargetsTargetIdScansIdReportIndexHandler = defineHandler({
  param: z.object({ target_id: IdSchema, id: IdSchema }),
})

export const getTargetsTargetIdScansIdReportDefaultIndexHandler = defineHandler({
  param: z.object({ target_id: IdSchema, id: IdSchema }),
})

export const getTargetsTargetIdScansIdReportOwaspIndexHandler = defineHandler({
  param: z.object({ target_id: IdSchema, id: IdSchema }),
})

export const getTargetsTargetIdScansIdReportPciIndexHandler = defineHandler({
  param: z.object({ target_id: IdSchema, id: IdSchema }),
})

export const getTargetsTargetIdScheduledscansIndexHandler = defineHandler({
  param: z.object({ target_id: IdSchema }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    length: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(10)
      .exactOptional(),
    ordering: z
      .string()
      .meta({ examples: ['-changed'] })
      .exactOptional(),
    search: z.string().exactOptional(),
  }),
  response: z.object({
    count: PaginationCountSchema.exactOptional(),
    length: PaginationLengthSchema.exactOptional(),
    page: PaginationPageSchema.exactOptional(),
    page_total: PaginationPageTotalSchema.exactOptional(),
    results: z
      .array(ScheduledSchema)
      .meta({ description: 'Scheduled scan objects' })
      .exactOptional(),
  }),
})

export const postTargetsTargetIdScheduledscansIndexHandler = defineHandler({
  param: z.object({ target_id: IdSchema }),
  json: z.object({ date_time: ScanDateTimeSchema, recurrence: RecurrenceSchema.exactOptional() }),
  response: ScheduledSchema,
})

export const getTargetsTargetIdScheduledscansExpandedIndexHandler = defineHandler({
  param: z.object({ target_id: IdSchema }),
  query: z.object({
    length: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(10)
      .exactOptional(),
  }),
  response: z.object({
    results: z
      .array(ScheduledSchema)
      .meta({ description: 'Scheduled scan objects' })
      .exactOptional(),
  }),
})

export const getTargetsTargetIdScheduledscansIdIndexHandler = defineHandler({
  param: z.object({ target_id: IdSchema, id: IdSchema }),
  response: ScheduledSchema,
})

export const putTargetsTargetIdScheduledscansIdIndexHandler = defineHandler({
  param: z.object({ target_id: IdSchema, id: IdSchema }),
  json: z.object({ date_time: ScanDateTimeSchema, recurrence: RecurrenceSchema.exactOptional() }),
  response: ScheduledSchema,
})

export const deleteTargetsTargetIdScheduledscansIdIndexHandler = defineHandler({
  param: z.object({ target_id: IdSchema, id: IdSchema }),
})

export const patchTargetsTargetIdScheduledscansIdIndexHandler = defineHandler({
  param: z.object({ target_id: IdSchema, id: IdSchema }),
  json: z.object({ date_time: ScanDateTimeSchema, recurrence: RecurrenceSchema.exactOptional() }),
  response: ScheduledSchema,
})

export const getTargetsTargetIdSeverityTrendIndexHandler = defineHandler({
  param: z.object({ target_id: IdSchema }),
  response: z.object({
    results: z
      .object({
        high: z
          .array(
            z.object({
              '0': z.iso
                .datetime({ offset: true })
                .meta({ description: 'Date time' })
                .exactOptional(),
              '1': z.int().meta({ description: 'Risk score' }).exactOptional(),
            }),
          )
          .exactOptional(),
        low: z
          .array(
            z.object({
              '0': z.iso
                .datetime({ offset: true })
                .meta({ description: 'Date time' })
                .exactOptional(),
              '1': z.int().meta({ description: 'Risk score' }).exactOptional(),
            }),
          )
          .exactOptional(),
        medium: z
          .array(
            z.object({
              '0': z.iso
                .datetime({ offset: true })
                .meta({ description: 'Date time' })
                .exactOptional(),
              '1': z.int().meta({ description: 'Risk score' }).exactOptional(),
            }),
          )
          .exactOptional(),
      })
      .exactOptional(),
    step: z
      .float32()
      .meta({ description: '', examples: [86400] })
      .exactOptional(),
  }),
})

export const getTargetsTargetIdSiteIndexHandler = defineHandler({
  param: z.object({ target_id: IdSchema }),
  response: SiteSchema,
})

export const putTargetsTargetIdSiteIndexHandler = defineHandler({
  param: z.object({ target_id: IdSchema }),
  json: SiteSchema,
  response: SiteSchema,
})

export const patchTargetsTargetIdSiteIndexHandler = defineHandler({
  param: z.object({ target_id: IdSchema }),
  json: SiteSchema,
  response: SiteSchema,
})

export const postTargetsTargetIdSiteVerifyIndexHandler = defineHandler({
  param: z.object({ target_id: IdSchema }),
  json: z.object({ type: VerificationTypeSchema }),
  response: z.object({ message: z.string().meta({ description: 'Message' }).exactOptional() }),
})

export const getTargetsTargetIdTopVulnsIndexHandler = defineHandler({
  param: z.object({ target_id: IdSchema }),
  response: z.array(
    z.object({
      '0': z.string().meta({ description: 'Vulnerability name' }).exactOptional(),
      '1': z.string().meta({ description: 'Vulnerability count' }).exactOptional(),
    }),
  ),
})

export const getTargetsTargetIdWebhooksIndexHandler = defineHandler({
  param: z.object({ target_id: IdSchema }),
  response: z.object({
    count: PaginationCountSchema.exactOptional(),
    length: PaginationLengthSchema.exactOptional(),
    page: PaginationPageSchema.exactOptional(),
    page_total: PaginationPageTotalSchema.exactOptional(),
    results: z.array(WebhookSchema).meta({ description: 'Webhook objects' }).exactOptional(),
  }),
})

export const postTargetsTargetIdWebhooksIndexHandler = defineHandler({
  param: z.object({ target_id: IdSchema }),
  json: WebhookSchema,
  response: WebhookSchema,
})

export const getTargetsTargetIdWebhooksIdIndexHandler = defineHandler({
  param: z.object({ target_id: IdSchema, id: IdSchema }),
  response: WebhookSchema,
})

export const putTargetsTargetIdWebhooksIdIndexHandler = defineHandler({
  param: z.object({ target_id: IdSchema, id: IdSchema }),
  json: WebhookSchema,
  response: WebhookSchema,
})

export const deleteTargetsTargetIdWebhooksIdIndexHandler = defineHandler({
  param: z.object({ target_id: IdSchema, id: IdSchema }),
})

export const patchTargetsTargetIdWebhooksIdIndexHandler = defineHandler({
  param: z.object({ target_id: IdSchema, id: IdSchema }),
  json: WebhookSchema,
  response: WebhookSchema,
})

export const getUsersIndexHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    length: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(10)
      .exactOptional(),
    ordering: z
      .string()
      .meta({ examples: ['-changed'] })
      .exactOptional(),
    search: z.string().exactOptional(),
  }),
  response: z.object({
    count: PaginationCountSchema.exactOptional(),
    length: PaginationLengthSchema.exactOptional(),
    page: PaginationPageSchema.exactOptional(),
    page_total: PaginationPageTotalSchema.exactOptional(),
    results: z.array(UserSchema).meta({ description: 'User objects' }).exactOptional(),
  }),
})

export const postUsersIndexHandler = defineHandler({
  json: z.object({
    email: UserEmailSchema,
    is_admin: UserIsAdminSchema.exactOptional(),
    name: UserNameSchema,
    title: UserTitleSchema.exactOptional(),
  }),
  response: UserSchema,
})

export const getUsersIdIndexHandler = defineHandler({
  param: z.object({ id: IdSchema }),
  response: UserSchema,
})

export const putUsersIdIndexHandler = defineHandler({
  param: z.object({ id: IdSchema }),
  json: z.object({
    email: UserEmailSchema,
    is_admin: UserIsAdminSchema.exactOptional(),
    name: UserNameSchema,
    title: UserTitleSchema.exactOptional(),
  }),
  response: UserSchema,
})

export const deleteUsersIdIndexHandler = defineHandler({ param: z.object({ id: IdSchema }) })

export const patchUsersIdIndexHandler = defineHandler({
  param: z.object({ id: IdSchema }),
  json: z.object({
    email: UserEmailSchema,
    is_admin: UserIsAdminSchema.exactOptional(),
    name: UserNameSchema,
    title: UserTitleSchema.exactOptional(),
  }),
  response: UserSchema,
})

export const getVulnerabilityDefinitionsIndexHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    length: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(10)
      .exactOptional(),
    ordering: z
      .string()
      .meta({ examples: ['-changed'] })
      .exactOptional(),
    search: z.string().exactOptional(),
  }),
  response: z.object({
    count: PaginationCountSchema.exactOptional(),
    length: PaginationLengthSchema.exactOptional(),
    page: PaginationPageSchema.exactOptional(),
    page_total: PaginationPageTotalSchema.exactOptional(),
    results: z
      .array(VulnerabilityDefinitionSchema)
      .meta({ description: 'Vulnerability definition objects.' })
      .exactOptional(),
  }),
})

export const getVulnerabilityDefinitionsIdIndexHandler = defineHandler({
  param: z.object({ id: IdSchema }),
  response: VulnerabilityDefinitionSchema,
})

export const getWebhooksIndexHandler = defineHandler({
  response: z.object({
    count: PaginationCountSchema.exactOptional(),
    length: PaginationLengthSchema.exactOptional(),
    page: PaginationPageSchema.exactOptional(),
    page_total: PaginationPageTotalSchema.exactOptional(),
    results: z.array(WebhookSchema).meta({ description: 'Webhook objects' }).exactOptional(),
  }),
})

export const postWebhooksIndexHandler = defineHandler({
  json: WebhookSchema,
  response: WebhookSchema,
})

export const getWebhooksIdIndexHandler = defineHandler({
  param: z.object({ id: IdSchema }),
  response: WebhookSchema,
})

export const putWebhooksIdIndexHandler = defineHandler({
  param: z.object({ id: IdSchema }),
  json: WebhookSchema,
  response: WebhookSchema,
})

export const deleteWebhooksIdIndexHandler = defineHandler({ param: z.object({ id: IdSchema }) })

export const patchWebhooksIdIndexHandler = defineHandler({
  param: z.object({ id: IdSchema }),
  json: WebhookSchema,
  response: WebhookSchema,
})
