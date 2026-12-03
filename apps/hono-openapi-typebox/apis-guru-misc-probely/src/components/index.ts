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

export const IdSchema = Type.String({
  ref: 'id',
  description: 'Object id.',
  examples: ['jMXUw-BE_2vd'],
  readOnly: true,
})

export type Id = Static<typeof IdSchema>

export const TokenSchema = Type.String({
  ref: 'token',
  description: 'Authentication token',
  examples: [
    'eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJqdGkiOiJKR3ZRSTkzSTJhc0oiLCJ0ZW5hbnQiOiJwcm9iZWx5IiwidXNlcm5hbWUiOiJxd2VAZGVmbnVsbC5ldSJ9.7KtUn-Oy8aevOCv2lAnDroAJojLXmm7m2A4CX5cjwAk',
  ],
  readOnly: true,
})

export type Token = Static<typeof TokenSchema>

export const NameSchema = Type.Optional(
  Type.String({
    ref: 'name',
    description: 'Custom name for the resource',
    examples: ['Object name'],
    default: '',
  }),
)

export type Name = Static<typeof NameSchema>

export const APIKeySchema = Type.Object(
  { id: Type.Optional(IdSchema), key: Type.Optional(TokenSchema), name: Type.Optional(NameSchema) },
  { ref: 'APIKey', description: 'API Key object' },
)

export type APIKey = Static<typeof APIKeySchema>

export const AccountAutoCollectionSchema = Type.Union([Type.Literal('on'), Type.Literal('off')], {
  ref: 'accountAutoCollection',
  description: 'Collection for the next billing period is autommatic/manual',
  examples: ['on'],
  readOnly: true,
})

export type AccountAutoCollection = Static<typeof AccountAutoCollectionSchema>

export const AccountBalanceSchema = Type.Integer({
  ref: 'accountBalance',
  description: 'Account balance in cents',
  examples: [0],
})

export type AccountBalance = Static<typeof AccountBalanceSchema>

export const CurrencyCodeSchema = Type.String({
  ref: 'currencyCode',
  description: '3 letter currency code',
  examples: ['EUR'],
})

export type CurrencyCode = Static<typeof CurrencyCodeSchema>

export const FreeTargetQuantitySchema = Type.Integer({
  ref: 'freeTargetQuantity',
  description: 'Number of free targets',
  examples: [3],
})

export type FreeTargetQuantity = Static<typeof FreeTargetQuantitySchema>

export const HasUsedTrialSchema = Type.Boolean({
  ref: 'hasUsedTrial',
  description: "Has account used up it's trial",
  examples: [true],
})

export type HasUsedTrial = Static<typeof HasUsedTrialSchema>

export const AccountNextBillingAtSchema = Type.String({
  ref: 'accountNextBillingAt',
  format: 'date',
  description: 'Date of next billing',
  examples: ['2018-01-31T16:32:17.238553Z'],
  readOnly: true,
})

export type AccountNextBillingAt = Static<typeof AccountNextBillingAtSchema>

export const PlanAllowedScanProfilesSchema = Type.Array(Type.String({ examples: ['normal'] }), {
  ref: 'planAllowedScanProfiles',
  description: 'List of scan profiles allowed by the plan',
})

export type PlanAllowedScanProfiles = Static<typeof PlanAllowedScanProfilesSchema>

export const PlanChargeModelSchema = Type.Union(
  [Type.Literal('per_unit'), Type.Literal('flat_fee')],
  {
    ref: 'planChargeModel',
    description:
      '* per_unit - each target is paid independently\n* flat_fee - targets are paid as a pool\n',
    examples: ['per_unit'],
    readOnly: true,
  },
)

export type PlanChargeModel = Static<typeof PlanChargeModelSchema>

export const DescSchema = Type.Optional(
  Type.String({
    ref: 'desc',
    description: 'Custom description for the resource',
    examples: ['Object description'],
    default: '',
  }),
)

export type Desc = Static<typeof DescSchema>

export const PlanIsTrialSchema = Type.Boolean({
  ref: 'planIsTrial',
  description: 'Is this a trial plan',
  examples: [false],
})

export type PlanIsTrial = Static<typeof PlanIsTrialSchema>

export const BillingPeriodSchema = Type.String({
  ref: 'billingPeriod',
  description: 'Number of of period unit between charges',
  examples: [1],
})

export type BillingPeriod = Static<typeof BillingPeriodSchema>

export const BillingPeriodUnitSchema = Type.Union([Type.Literal('month'), Type.Literal('year')], {
  ref: 'billingPeriodUnit',
  description: 'Unit of billing period',
})

export type BillingPeriodUnit = Static<typeof BillingPeriodUnitSchema>

export const PriceSchema = Type.Integer({
  ref: 'price',
  description: 'Price in cents',
  examples: [5000],
})

export type Price = Static<typeof PriceSchema>

export const PlanSchema = Type.Object(
  {
    allowed_scan_profiles: Type.Optional(PlanAllowedScanProfilesSchema),
    charge_model: Type.Optional(PlanChargeModelSchema),
    currency_code: Type.Optional(CurrencyCodeSchema),
    description: Type.Optional(DescSchema),
    id: Type.Optional(IdSchema),
    is_trial: Type.Optional(PlanIsTrialSchema),
    name: Type.Optional(NameSchema),
    period: Type.Optional(BillingPeriodSchema),
    period_unit: Type.Optional(BillingPeriodUnitSchema),
    price: Type.Optional(PriceSchema),
  },
  { ref: 'Plan' },
)

export type Plan = Static<typeof PlanSchema>

export const PlanTargetQuantitySchema = Type.Integer({
  ref: 'planTargetQuantity',
  description: 'Number of subscribed targets',
  examples: [3],
})

export type PlanTargetQuantity = Static<typeof PlanTargetQuantitySchema>

export const PoolSizeSchema = Type.Integer({
  ref: 'poolSize',
  description: 'Maximum number of subscribed target for pool plans',
  examples: [5],
})

export type PoolSize = Static<typeof PoolSizeSchema>

export const AccountStatusSchema = Type.Union(
  [Type.Literal('active'), Type.Literal('trial_ended'), Type.Literal('canceled')],
  {
    ref: 'accountStatus',
    description:
      '* active - active subscription, either trial or paying\n* trial_ended - trial ended and subscription was discontinued\n* canceled - subscription canceled\n',
    examples: ['active'],
    readOnly: true,
  },
)

export type AccountStatus = Static<typeof AccountStatusSchema>

export const TrialEndSchema = Type.String({
  ref: 'trialEnd',
  format: 'date-time',
  description: 'Trial termination date',
  examples: ['2018-01-31T16:32:52.226652Z'],
})

export type TrialEnd = Static<typeof TrialEndSchema>

export const AccountSchema = Type.Object(
  {
    auto_collection: Type.Optional(AccountAutoCollectionSchema),
    balance: Type.Optional(AccountBalanceSchema),
    balance_currency_code: Type.Optional(CurrencyCodeSchema),
    free_target_quantity: Type.Optional(FreeTargetQuantitySchema),
    has_used_trial: Type.Optional(HasUsedTrialSchema),
    heroku: Type.Optional(Type.Boolean({ description: 'Heroku accounts (for future use)' })),
    next_billing_at: Type.Optional(AccountNextBillingAtSchema),
    plan: Type.Optional(PlanSchema),
    plan_target_quantity: Type.Optional(PlanTargetQuantitySchema),
    pool_size: Type.Optional(PoolSizeSchema),
    status: Type.Optional(AccountStatusSchema),
    trialEnd: Type.Optional(TrialEndSchema),
  },
  { ref: 'Account' },
)

export type Account = Static<typeof AccountSchema>

export const ActionSchema = Type.Object(
  {
    action: Type.Optional(
      Type.Union(
        [Type.Null(), Type.Literal('trial'), Type.Literal('plan'), Type.Literal('subscribe')],
        {
          description:
            'Action to enable targets:\n* null - no action required\n* trial - start a trial\n* plan - select a plan to subscribe\n* subscribe - add target to subscribed plan\n',
        },
      ),
    ),
  },
  { ref: 'Action' },
)

export type Action = Static<typeof ActionSchema>

export const ActionsSchema = Type.Array(
  Type.Object({
    action: Type.Optional(
      Type.Union(
        [
          Type.Literal('edit'),
          Type.Literal('delete'),
          Type.Literal('trial'),
          Type.Literal('plan'),
          Type.Literal('subscribe'),
          Type.Literal('unsubscribe'),
          Type.Literal('archive'),
          Type.Literal('activate'),
        ],
        {
          description:
            'Actions are:\n* edit - edit target\n* delete - delete target\n* trial - start a trial with this target\n* plan - select a subscipition plan with this target\n* subscribe - add target to subscribed plan\n* unsubscribe - remove target from subscription\n* archive - archive target\n* activate - unarchive target\n',
        },
      ),
    ),
    label: Type.Optional(Type.String({ description: 'Label or the action' })),
  }),
  { ref: 'Actions' },
)

export type Actions = Static<typeof ActionsSchema>

export const ChangedSchema = Type.String({
  ref: 'changed',
  format: 'date-time',
  description: 'Date time of the last change',
  examples: ['2018-01-31T16:32:17.238553Z'],
  readOnly: true,
})

export type Changed = Static<typeof ChangedSchema>

export const UserEmailSchema = Type.String({
  ref: 'userEmail',
  description:
    "User's email (changing this resets the user's password and revokes existing tokens)",
  examples: ['example@probely.com'],
})

export type UserEmail = Static<typeof UserEmailSchema>

export const UserIdSchema = Type.String({
  ref: 'userId',
  description: "User's id",
  examples: ['jMXUw-BE_2vd'],
})

export type UserId = Static<typeof UserIdSchema>

export const UserNameSchema = Type.String({
  ref: 'userName',
  description: "User's name",
  examples: ['Henrique Cimento'],
})

export type UserName = Static<typeof UserNameSchema>

export const ChangedBySchema = Type.Object(
  {
    email: Type.Optional(UserEmailSchema),
    id: Type.Optional(UserIdSchema),
    name: Type.Optional(UserNameSchema),
  },
  { ref: 'ChangedBy', description: 'User that last modified the object', readOnly: true },
)

export type ChangedBy = Static<typeof ChangedBySchema>

export const ActivitySchema = Type.Object(
  {
    change: Type.Optional(
      Type.Union(
        [
          Type.Literal('created'),
          Type.Literal('comment'),
          Type.Literal('found'),
          Type.Literal('changed'),
        ],
        {
          description:
            'Type of change:\n  * created - First time the issue is found\n  * comment - User left a comment in the timeline\n  * found - Found again in a later scan\n  * changed - One of the parameters of the finding was changed\n   (e.g. severity)\n',
        },
      ),
    ),
    changed: Type.Optional(ChangedSchema),
    changed_by: Type.Optional(ChangedBySchema),
    field: Type.Optional(Type.String({ description: 'Field that was changed' })),
    old_value: Type.Optional(Type.String({ description: 'Previous value' })),
    value: Type.Optional(Type.String({ description: 'New value' })),
  },
  { ref: 'Activity' },
)

export type Activity = Static<typeof ActivitySchema>

export const CookiesSchema = Type.Array(
  Type.Object({
    name: Type.Optional(Type.String({ description: 'Cookie name.', examples: ['cookie_1'] })),
    value: Type.Optional(Type.String({ description: 'Cookie value.', examples: ['cookie_value'] })),
  }),
  { ref: 'Cookies', description: 'Custom cookies name/value pairs' },
)

export type Cookies = Static<typeof CookiesSchema>

export const HeadersSchema = Type.Array(
  Type.Object({
    name: Type.Optional(
      Type.String({ description: 'Header name.', examples: ['X-Custom-Header'] }),
    ),
    value: Type.Optional(Type.String({ description: 'Header value.', examples: ['XXXXX'] })),
  }),
  { ref: 'Headers', description: 'Custom headers name value pairs' },
)

export type Headers = Static<typeof HeadersSchema>

export const HostSchema = Type.String({ ref: 'host', description: 'Fully qualified hostname' })

export type Host = Static<typeof HostSchema>

export const IncludeSchema = Type.Boolean({
  ref: 'include',
  description: 'Use this asset in scans.',
})

export type Include = Static<typeof IncludeSchema>

export const FrameworkNamesSchema = Type.String({
  ref: 'frameworkNames',
  description: 'Framework/Software name.',
  examples: ['nginx'],
})

export type FrameworkNames = Static<typeof FrameworkNamesSchema>

export const StackSchema = Type.Array(FrameworkNamesSchema, {
  ref: 'Stack',
  description: 'List of frameworks detected on this resource',
  readOnly: true,
})

export type Stack = Static<typeof StackSchema>

export const VerificationDateSchema = Type.String({
  ref: 'verificationDate',
  format: 'date-time',
  description: 'Verification date time',
  examples: ['2018-01-31T16:32:52.226652Z'],
  readOnly: true,
})

export type VerificationDate = Static<typeof VerificationDateSchema>

export const VerificationLastErrorSchema = Type.String({
  ref: 'verificationLastError',
  description: 'Reason for last verification failure.',
  readOnly: true,
})

export type VerificationLastError = Static<typeof VerificationLastErrorSchema>

export const VerificationMethodSchema = Type.Union([Type.Literal('dns'), Type.Literal('file')], {
  ref: 'verificationMethod',
  description:
    'Type of verification:\n* dns - we look or a TXT record on the host you registered containing\n`Probely=<verification_token>`\n* file - on the root of the path you registered we look for a file\nnamed `<verification token>` containing `Probely`.\n',
  readOnly: true,
})

export type VerificationMethod = Static<typeof VerificationMethodSchema>

export const VerificationTokenSchema = Type.String({
  ref: 'verificationToken',
  description: 'Token used to verify',
  examples: ['a38351cb-ede8-4dc8-9366-80d3a7042d9a'],
  readOnly: true,
})

export type VerificationToken = Static<typeof VerificationTokenSchema>

export const VerifiedSchema = Type.Optional(
  Type.Boolean({
    ref: 'verified',
    description: 'Has resource ownership been verified',
    readOnly: true,
    default: false,
  }),
)

export type Verified = Static<typeof VerifiedSchema>

export const AssetSchema = Type.Object(
  {
    changed: Type.Optional(ChangedSchema),
    changed_by: Type.Optional(ChangedBySchema),
    cookies: Type.Optional(CookiesSchema),
    desc: Type.Optional(DescSchema),
    headers: Type.Optional(HeadersSchema),
    host: Type.Optional(HostSchema),
    id: Type.Optional(IdSchema),
    include: Type.Optional(IncludeSchema),
    name: Type.Optional(NameSchema),
    stack: Type.Optional(StackSchema),
    verification_date: Type.Optional(VerificationDateSchema),
    verification_last_error: Type.Optional(VerificationLastErrorSchema),
    verification_method: Type.Optional(VerificationMethodSchema),
    verification_token: Type.Optional(VerificationTokenSchema),
    verified: Type.Optional(VerifiedSchema),
  },
  { ref: 'Asset', description: 'Secondary domain of a target' },
)

export type Asset = Static<typeof AssetSchema>

export const AssigneeSchema = Type.Object(
  {
    email: Type.Optional(UserEmailSchema),
    id: Type.Optional(UserIdSchema),
    name: Type.Optional(UserNameSchema),
  },
  { ref: 'Assignee', description: 'Assigned user' },
)

export type Assignee = Static<typeof AssigneeSchema>

export const PasswordSchema = Type.String({ ref: 'password', examples: ['dolphins'] })

export type Password = Static<typeof PasswordSchema>

export const BasicAuthUsernameSchema = Type.String({
  ref: 'basicAuthUsername',
  description: 'Username',
  examples: ['probely'],
})

export type BasicAuthUsername = Static<typeof BasicAuthUsernameSchema>

export const BasicAuthSchema = Type.Object(
  { password: Type.Optional(PasswordSchema), username: Type.Optional(BasicAuthUsernameSchema) },
  { ref: 'BasicAuth', description: 'Basic authentication credentials' },
)

export type BasicAuth = Static<typeof BasicAuthSchema>

export const AddressSchema = Type.String({ ref: 'address', description: 'Address' })

export type Address = Static<typeof AddressSchema>

export const CitySchema = Type.String({ ref: 'city', description: 'City', examples: ['Munich'] })

export type City = Static<typeof CitySchema>

export const CountrySchema = Type.String({
  ref: 'country',
  description: 'ISO 3166 alpha-2 country code',
  examples: ['DE'],
})

export type Country = Static<typeof CountrySchema>

export const EmailSchema = Type.String({ ref: 'email', description: 'Contact email' })

export type Email = Static<typeof EmailSchema>

export const FirstNameSchema = Type.String({ ref: 'firstName', description: 'First name' })

export type FirstName = Static<typeof FirstNameSchema>

export const LastNameSchema = Type.String({ ref: 'lastName', description: 'Last name' })

export type LastName = Static<typeof LastNameSchema>

export const RegistrationNumberSchema = Type.String({
  ref: 'registrationNumber',
  description: 'Company registration number',
})

export type RegistrationNumber = Static<typeof RegistrationNumberSchema>

export const VatSchema = Type.String({ ref: 'vat', description: 'Company VAT registration number' })

export type Vat = Static<typeof VatSchema>

export const ZipCodeSchema = Type.String({ ref: 'zipCode', description: 'Address ZIP code' })

export type ZipCode = Static<typeof ZipCodeSchema>

export const BillingSchema = Type.Object(
  {
    address: AddressSchema,
    city: CitySchema,
    country: CountrySchema,
    email: EmailSchema,
    first_name: FirstNameSchema,
    last_name: LastNameSchema,
    other: Type.Optional(Type.String({ description: 'Extra data' })),
    reg_number: Type.Optional(RegistrationNumberSchema),
    vat_number: VatSchema,
    zip: ZipCodeSchema,
  },
  { ref: 'Billing' },
)

export type Billing = Static<typeof BillingSchema>

export const CreatedBySchema = Type.Object(
  {
    email: Type.Optional(UserEmailSchema),
    id: Type.Optional(UserIdSchema),
    name: Type.Optional(UserNameSchema),
  },
  { ref: 'CreatedBy', description: 'User that created the object', readOnly: true },
)

export type CreatedBy = Static<typeof CreatedBySchema>

export const DefinitionSchema = Type.Object(
  {
    desc: Type.Optional(Type.String({ description: 'Vulnerability definition description.' })),
    id: Type.Optional(Type.String({ description: 'Vulnerability definition id.' })),
    name: Type.Optional(Type.String({ description: 'Vulnerability definition name.' })),
  },
  { ref: 'Definition', readOnly: true },
)

export type Definition = Static<typeof DefinitionSchema>

export const UserIsActiveSchema = Type.Boolean({
  ref: 'userIsActive',
  description: 'Deleted users are marked as not active',
})

export type UserIsActive = Static<typeof UserIsActiveSchema>

export const UserIsAdminSchema = Type.Boolean({
  ref: 'userIsAdmin',
  description: 'Account admin',
  readOnly: true,
})

export type UserIsAdmin = Static<typeof UserIsAdminSchema>

export const UserIsBillingAdminSchema = Type.Boolean({
  ref: 'userIsBillingAdmin',
  description: 'Billing contact for the account',
})

export type UserIsBillingAdmin = Static<typeof UserIsBillingAdminSchema>

export const UserTitleSchema = Type.Union(
  [
    Type.Literal('ceo'),
    Type.Literal('cto'),
    Type.Literal('cso'),
    Type.Literal('seceng'),
    Type.Literal('dev'),
    Type.Literal('devop'),
    Type.Literal('manager'),
    Type.Literal('other'),
  ],
  { ref: 'userTitle' },
)

export type UserTitle = Static<typeof UserTitleSchema>

export const UserSchema = Type.Object(
  {
    changed: Type.Optional(ChangedSchema),
    changed_by: Type.Optional(ChangedBySchema),
    email: Type.Optional(UserEmailSchema),
    id: Type.Optional(IdSchema),
    is_active: Type.Optional(UserIsActiveSchema),
    is_admin: Type.Optional(UserIsAdminSchema),
    is_billing_admin: Type.Optional(UserIsBillingAdminSchema),
    name: Type.Optional(UserNameSchema),
    title: Type.Optional(UserTitleSchema),
  },
  { ref: 'User' },
)

export type User = Static<typeof UserSchema>

export const ScanProfileSchema = Type.Optional(
  Type.Union(
    [Type.Literal('safe'), Type.Literal('normal'), Type.Literal('full'), Type.Literal('lightning')],
    {
      ref: 'scanProfile',
      description:
        "* lightning - fast simple scan\n* normal - default profile\n* full - does everything the default profile does and adds boolean based\nSQL injection tests\n* safe - doesn't use any content changing methods (no POST, DELETE, etc)\nand tries fewer payloads for SQL injection tests\n",
      examples: ['normal'],
      default: 'normal',
    },
  ),
)

export type ScanProfile = Static<typeof ScanProfileSchema>

export const ConnectedTargetSchema = Type.String({
  ref: 'connectedTarget',
  description: 'Id of the connected target in a multi-environment targets.\n',
})

export type ConnectedTarget = Static<typeof ConnectedTargetSchema>

export const EnabledSchema = Type.Boolean({
  ref: 'enabled',
  description:
    "Certain operations (e.g. changing a target's `type`) may require going through billing. Until the change is reverted or the billing is settled.\n",
  readOnly: true,
})

export type Enabled = Static<typeof EnabledSchema>

export const EnvironmentSchema = Type.Optional(
  Type.Union([Type.Literal('testing'), Type.Literal('production')], {
    ref: 'environment',
    description: 'Multi-environment targets can identify environments using this property.\n',
    default: 'testing',
  }),
)

export type Environment = Static<typeof EnvironmentSchema>

export const ReportTypeSchema = Type.Union(
  [Type.Literal('default'), Type.Literal('owasp'), Type.Literal('pci')],
  {
    ref: 'reportType',
    description:
      '* default - default report, no extra information added\n* owasp - adds table on OWASP Top 10 most critical web application risks\n* pci - adds table on PCI requirements\n',
  },
)

export type ReportType = Static<typeof ReportTypeSchema>

export const FormLoginSchema = Type.Array(
  Type.Object({
    name: Type.Optional(Type.String({ description: 'Field name/id', examples: ['username'] })),
    value: Type.Optional(Type.String({ description: 'Field input', examples: ['probely'] })),
  }),
  { ref: 'FormLogin', description: 'Form login field name, field input pairs' },
)

export type FormLogin = Static<typeof FormLoginSchema>

export const FormLoginCheckPatternSchema = Type.Optional(
  Type.String({
    ref: 'formLoginCheckPattern',
    description: 'Pattern to check successful authentication (not used)',
    default: '',
  }),
)

export type FormLoginCheckPattern = Static<typeof FormLoginCheckPatternSchema>

export const FormLoginUrlSchema = Type.Optional(
  Type.String({
    ref: 'formLoginUrl',
    description: 'URL for the form login',
    examples: ['https://app.probely.com/'],
    default: '',
  }),
)

export type FormLoginUrl = Static<typeof FormLoginUrlSchema>

export const HasBasicAuthSchema = Type.Optional(
  Type.Boolean({
    ref: 'hasBasicAuth',
    description: 'Use basic authentication in scan',
    examples: [true],
    default: false,
  }),
)

export type HasBasicAuth = Static<typeof HasBasicAuthSchema>

export const HasFormLoginSchema = Type.Optional(
  Type.Boolean({
    ref: 'hasFormLogin',
    description: 'Does the resource use form login',
    examples: [true],
    default: false,
  }),
)

export type HasFormLogin = Static<typeof HasFormLoginSchema>

export const SiteHostSchema = Type.Optional(
  Type.String({
    ref: 'siteHost',
    description: 'Site host',
    examples: ['app.probely.com'],
    readOnly: true,
    default: '',
  }),
)

export type SiteHost = Static<typeof SiteHostSchema>

export const SiteUrlSchema = Type.Optional(
  Type.String({
    ref: 'siteUrl',
    description:
      'Site URL, it should include the path if the site is not located at the root. This URL can only be set once.\n',
    examples: ['https://app.probely.com'],
    default: '',
  }),
)

export type SiteUrl = Static<typeof SiteUrlSchema>

export const WhitelistSchema = Type.Array(
  Type.String({
    description: 'Paths that the spider should visit that are not directly accessible\n',
    examples: ['/private/path/'],
  }),
  { ref: 'Whitelist' },
)

export type Whitelist = Static<typeof WhitelistSchema>

export const SiteSchema = Type.Object(
  {
    basic_auth: Type.Optional(BasicAuthSchema),
    changed: Type.Optional(ChangedSchema),
    changed_by: Type.Optional(ChangedBySchema),
    cookies: Type.Optional(CookiesSchema),
    desc: Type.Optional(DescSchema),
    form_login: Type.Optional(FormLoginSchema),
    form_login_check_pattern: Type.Optional(FormLoginCheckPatternSchema),
    form_login_url: Type.Optional(FormLoginUrlSchema),
    has_basic_auth: Type.Optional(HasBasicAuthSchema),
    has_form_login: Type.Optional(HasFormLoginSchema),
    headers: Type.Optional(HeadersSchema),
    host: Type.Optional(SiteHostSchema),
    id: Type.Optional(IdSchema),
    name: Type.Optional(NameSchema),
    stack: Type.Optional(StackSchema),
    url: Type.Optional(SiteUrlSchema),
    verification_date: Type.Optional(VerificationDateSchema),
    verification_last_error: Type.Optional(VerificationLastErrorSchema),
    verification_method: Type.Optional(VerificationMethodSchema),
    verification_token: Type.Optional(VerificationTokenSchema),
    verified: Type.Optional(VerifiedSchema),
    whitelist: Type.Optional(WhitelistSchema),
  },
  { ref: 'Site', description: 'Main resource associated with a target' },
)

export type Site = Static<typeof SiteSchema>

export const TargetTypeSchema = Type.Optional(
  Type.Union([Type.Literal('free'), Type.Literal('single'), Type.Literal('multi')], {
    ref: 'targetType',
    description:
      'The type of a target determines what the limitations imposed on a\ntarget.\n* free - Every account is allowed to have 5 free targets, these targets\ndo not need to be verified but can only perform lightning\nscans.\n* single - Single environment targets need to be verified but are\nallowed to run any type of scan allowed by the plan.\n* multi - Multi environment targets are used when you want\nto scan the same application in different environments.\n',
    default: 'single',
  }),
)

export type TargetType = Static<typeof TargetTypeSchema>

export const TargetSchema = Type.Object(
  {
    allowed_scan_profiles: Type.Optional(
      Type.Array(
        Type.Object({
          id: Type.Optional(ScanProfileSchema),
          name: Type.Optional(Type.String({ description: 'Name of the scan profile.' })),
        }),
        { description: 'Valid scan profiles for the target.', readOnly: true },
      ),
    ),
    assets: Type.Optional(
      Type.Array(AssetSchema, {
        description: 'Secondary domains that should be scanned',
        readOnly: true,
      }),
    ),
    changed: Type.Optional(ChangedSchema),
    changed_by: Type.Optional(ChangedBySchema),
    connected_target: Type.Optional(ConnectedTargetSchema),
    enabled: Type.Optional(EnabledSchema),
    environment: Type.Optional(EnvironmentSchema),
    id: Type.Optional(IdSchema),
    labels: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'User labels for the scope. (This feature is currently only available for certain accounts,\nplease contact our support if you are interested in using it)\n',
      }),
    ),
    name: Type.Optional(NameSchema),
    report_type: Type.Optional(ReportTypeSchema),
    scan_profile: Type.Optional(ScanProfileSchema),
    site: Type.Optional(SiteSchema),
    type: Type.Optional(TargetTypeSchema),
  },
  { ref: 'Target' },
)

export type Target = Static<typeof TargetSchema>

export const ScanCompletedSchema = Type.String({
  ref: 'scanCompleted',
  format: 'date-time',
  description: 'Date time of scan completion',
  examples: ['2018-01-31T16:32:17.238553Z'],
  readOnly: true,
})

export type ScanCompleted = Static<typeof ScanCompletedSchema>

export const CreatedSchema = Type.String({
  ref: 'created',
  format: 'date-time',
  description: 'Date time of creation',
  examples: ['2018-01-31T16:32:17.238553Z'],
  readOnly: true,
})

export type Created = Static<typeof CreatedSchema>

export const ScanStartedSchema = Type.String({
  ref: 'scanStarted',
  format: 'date-time',
  description: 'Date time of scan start',
  examples: ['2018-01-31T16:32:17.238553Z'],
  readOnly: true,
})

export type ScanStarted = Static<typeof ScanStartedSchema>

export const ScanStatusSchema = Type.Union(
  [
    Type.Literal('queued'),
    Type.Literal('started'),
    Type.Literal('under_review'),
    Type.Literal('completed'),
    Type.Literal('completed_with_errors'),
    Type.Literal('failed'),
    Type.Literal('canceled'),
    Type.Literal('canceling'),
  ],
  {
    ref: 'scanStatus',
    description:
      'Current scan status:\n  * queued - Scan queued to start\n  * started - Scan currently running\n  * under_review - Scan is complete but we need to verify some findings\n  * completed - Scan complete\n  * completed_with_errors - Scan complete with error(s) in non essential modules\n  * failed - Something went seriously wrong during the scan\n  * canceled - Scan was canceled\n  * canceling - Stopping scan\n',
  },
)

export type ScanStatus = Static<typeof ScanStatusSchema>

export const TargetSimpleSchema = Type.Object(
  {
    desc: Type.Optional(DescSchema),
    id: Type.Optional(IdSchema),
    name: Type.Optional(NameSchema),
    stack: Type.Optional(StackSchema),
    url: Type.Optional(Type.String({ description: "Target's site URL" })),
  },
  { ref: 'TargetSimple', readOnly: true },
)

export type TargetSimple = Static<typeof TargetSimpleSchema>

export const ScanSchema = Type.Object(
  {
    changed: Type.Optional(ChangedSchema),
    changed_by: Type.Optional(ChangedBySchema),
    completed: Type.Optional(ScanCompletedSchema),
    crawler: Type.Optional(
      Type.Object(
        {
          error: Type.Optional(
            Type.Array(Type.String(), { description: 'List of possible errors from the crawler' }),
          ),
          state: Type.Optional(
            Type.Union([Type.Literal('started'), Type.Literal('ended')], {
              description: 'The current state of the crawler',
            }),
          ),
          status: Type.Optional(
            Type.Object(
              {
                '0': Type.Optional(Type.Integer({ description: 'Number of crawled URLs' })),
                '1': Type.Optional(
                  Type.Integer({ description: 'Total number of URLs in the queue' }),
                ),
              },
              { description: 'The number of crawled URLs and total number of URLs in the queue' },
            ),
          ),
          warning: Type.Optional(
            Type.Array(Type.String(), {
              description: 'List of possible warnings from the crawler',
            }),
          ),
        },
        { description: 'Information on the status of the crawling step of the scanning process' },
      ),
    ),
    created: Type.Optional(CreatedSchema),
    created_by: Type.Optional(CreatedBySchema),
    fingerprinter: Type.Optional(
      Type.Object(
        {
          count: Type.Optional(
            Type.Integer({
              description: 'The number of detected frameworks/software on the target',
            }),
          ),
          error: Type.Optional(
            Type.Array(Type.String(), {
              description: 'List of possible errors from the fingerprinter',
            }),
          ),
          state: Type.Optional(
            Type.Union([Type.Literal('started'), Type.Literal('ended')], {
              description: 'The current state of the fingerprinter',
            }),
          ),
          warning: Type.Optional(
            Type.Array(Type.String(), {
              description: 'List of possible warnings from the fingerprinter',
            }),
          ),
        },
        { description: 'Information on the status of the crawling step of the scanning process' },
      ),
    ),
    highs: Type.Optional(
      Type.Integer({ description: 'Number of high severity findings in this scan' }),
    ),
    id: Type.Optional(IdSchema),
    lows: Type.Optional(
      Type.Integer({ description: 'Number of low severity findings in this scan' }),
    ),
    mediums: Type.Optional(
      Type.Integer({ description: 'Number of medium severity findings in this scan' }),
    ),
    scan_profile: Type.Optional(ScanProfileSchema),
    scanner: Type.Optional(
      Type.Object(
        {
          error: Type.Optional(
            Type.Array(Type.String(), { description: 'List of possible errors from the scanner' }),
          ),
          state: Type.Optional(
            Type.Union([Type.Literal('started'), Type.Literal('ended')], {
              description: 'The current state of the scanner',
            }),
          ),
          status: Type.Optional(
            Type.Object(
              {
                '0': Type.Optional(Type.Integer({ description: 'Number of completed tasks' })),
                '1': Type.Optional(
                  Type.Integer({ description: 'Total number of tasks in the queue' }),
                ),
              },
              {
                description:
                  'The number of scanner tasks completed and total number of tasks in the queue',
              },
            ),
          ),
          warning: Type.Optional(
            Type.Array(Type.String(), {
              description: 'List of possible warnings from the scanner',
            }),
          ),
        },
        {
          description:
            'Information on the status of the search for vulnerabilities of the scanning process',
        },
      ),
    ),
    started: Type.Optional(ScanStartedSchema),
    status: Type.Optional(ScanStatusSchema),
    target: Type.Optional(TargetSimpleSchema),
  },
  { ref: 'Scan' },
)

export type Scan = Static<typeof ScanSchema>

export const FindingCVSSScoreSchema = Type.Number({
  ref: 'findingCVSSScore',
  description: 'CVSS score',
  examples: [6.5],
  readOnly: true,
})

export type FindingCVSSScore = Static<typeof FindingCVSSScoreSchema>

export const FindingCVSSVectorSchema = Type.String({
  ref: 'findingCVSSVector',
  description: 'CVSS vector',
  examples: ['CVSS:3.0/AV:N/AC:L/PR:N/UI:N/S:U/C:L/I:L/A:N'],
  readOnly: true,
})

export type FindingCVSSVector = Static<typeof FindingCVSSVectorSchema>

export const FindingInsertionPointSchema = Type.Union(
  [
    Type.Literal('cookie'),
    Type.Literal('header'),
    Type.Literal('parameter'),
    Type.Literal('arbitrary_url_param_name'),
    Type.Literal('url_path_folder'),
    Type.Literal(''),
  ],
  {
    ref: 'findingInsertionPoint',
    description:
      'An insertion point is the place in the HTTP request where the\nmalicious payload is injected to exploit the vulnerability.\n  * cookie - Payload injected into the value of an HTTP cookie\n  * header - Payload injected into the header of an HTTP request\n  * parameter - Payload injected into the value of a query string\n  parameter\n  * arbitrary_url_param - Payload injected into the value of an\n  arbitrarily added query string parameter\n  * url_filename - Payload injected into the URL filename part\n  * url_folder - Payload injected into the URL folder part\n  * multipart_parameter - Payload is inserted into the value of a\n  parameter attribute within a multi-part message body (such as\n  the name of an uploaded file).\n  * <empty> - No payload to inject.\n',
    readOnly: true,
  },
)

export type FindingInsertionPoint = Static<typeof FindingInsertionPointSchema>

export const MethodSchema = Type.Union(
  [
    Type.Literal('GET'),
    Type.Literal('OPTIONS'),
    Type.Literal('POST'),
    Type.Literal('PUT'),
    Type.Literal('PATCH'),
    Type.Literal('DELETE'),
    Type.Literal('HEAD'),
  ],
  { ref: 'method', description: 'HTTP method', readOnly: true },
)

export type Method = Static<typeof MethodSchema>

export const ReporterSchema = Type.Object(
  {
    email: Type.Optional(UserEmailSchema),
    id: Type.Optional(UserIdSchema),
    name: Type.Optional(UserNameSchema),
  },
  { ref: 'Reporter', description: 'Reporting user', readOnly: true },
)

export type Reporter = Static<typeof ReporterSchema>

export const RequestsSchema = Type.Array(
  Type.Object({ request: Type.Optional(Type.String()), response: Type.Optional(Type.String()) }),
  {
    ref: 'Requests',
    description: 'Request response pairs that produced the finding',
    readOnly: true,
  },
)

export type Requests = Static<typeof RequestsSchema>

export const FindingSeveritySchema = Type.Union(
  [Type.Literal(10), Type.Literal(20), Type.Literal(30)],
  {
    ref: 'findingSeverity',
    description:
      'Severity, how serious the issue is considered:\n  * 10 - low\n  * 20 - medium\n  * 30 - high\n',
  },
)

export type FindingSeverity = Static<typeof FindingSeveritySchema>

export const FindingStateSchema = Type.Union(
  [
    Type.Literal('notfixed'),
    Type.Literal('invalid'),
    Type.Literal('accepted'),
    Type.Literal('fixed'),
  ],
  {
    ref: 'findingState',
    description:
      'Finding state:\n  * notfixed - Issue can still be exploited\n  * invalid - Issue determined to be a false positive\n  * accepted - Issue will not be solved and the risk was accepted\n  * fixed - No problem here anymore\n',
  },
)

export type FindingState = Static<typeof FindingStateSchema>

export const FindingSchema = Type.Object(
  {
    assignee: Type.Optional(AssigneeSchema),
    changed: Type.Optional(ChangedSchema),
    changed_by: Type.Optional(ChangedBySchema),
    comment: Type.Optional(Type.String({ description: 'User comment left on the finding.' })),
    cvss_score: Type.Optional(FindingCVSSScoreSchema),
    cvss_vector: Type.Optional(FindingCVSSVectorSchema),
    definition: Type.Optional(DefinitionSchema),
    evidence: Type.Optional(
      Type.String({ description: 'Evidence for the finding.', readOnly: true }),
    ),
    extra: Type.Optional(
      Type.String({ description: 'Extra data for the finding.', readOnly: true }),
    ),
    fix: Type.Optional(
      Type.String({
        description: 'Fix sugestion for the vulnerability and framework',
        readOnly: true,
      }),
    ),
    id: Type.Optional(IdSchema),
    insertion_point: Type.Optional(FindingInsertionPointSchema),
    labels: Type.Optional(
      Type.Array(Type.String(), { description: 'User labels for the finding.' }),
    ),
    last_found: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Date time of the last time the vulnerability was found.',
        examples: ['2018-02-19T18:58:50.906015Z'],
        readOnly: true,
      }),
    ),
    method: Type.Optional(MethodSchema),
    parameter: Type.Optional(
      Type.String({ description: 'Vulnerable paramenter.', readOnly: true }),
    ),
    params: Type.Optional(Type.String({ description: 'Request parameters', readOnly: true })),
    path: Type.Optional(Type.String({ description: 'Finding path.', readOnly: true })),
    reporter: Type.Optional(ReporterSchema),
    requests: Type.Optional(RequestsSchema),
    scans: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Scan ids where this finding was present.',
        readOnly: true,
      }),
    ),
    severity: Type.Optional(FindingSeveritySchema),
    state: Type.Optional(FindingStateSchema),
    target: Type.Optional(TargetSimpleSchema),
    url: Type.Optional(Type.String({ description: 'Full finding URL', readOnly: true })),
    value: Type.Optional(Type.String({ description: 'Value for parameter.', readOnly: true })),
  },
  { ref: 'Finding' },
)

export type Finding = Static<typeof FindingSchema>

export const EventContentSchema = Type.Union(
  [UserSchema, TargetSchema, ScanSchema, FindingSchema],
  { ref: 'EventContent', description: 'Event object.', readOnly: true },
)

export type EventContent = Static<typeof EventContentSchema>

export const EventTypeSchema = Type.Union(
  [
    Type.Literal('user_created'),
    Type.Literal('user_deleted'),
    Type.Literal('target_created'),
    Type.Literal('target_deleted'),
    Type.Literal('target_verified'),
    Type.Literal('target_verification_failed'),
    Type.Literal('scan_started'),
    Type.Literal('scan_canceled'),
    Type.Literal('scan_completed'),
    Type.Literal('scan_failed'),
    Type.Literal('finding_detected'),
    Type.Literal('finding_fixed'),
  ],
  {
    ref: 'eventType',
    description:
      'Event type:\n- `user_created` new user added to account\n- `user_deleted` user deleted from account\n- `target_created` new target added to account\n- `target_deleted` target deleted from account\n- `target_verified` target ownership verified\n- `target_verification_failed` target ownership verification failed\n- `scan_started` scan started on target\n- `scan_canceled` scan on target canceled\n- `scan_completed` scan finished with successfuly\n- `scan_failed` scan finished unsuccessfuly\n- `finding_detected` new finding detected (not found before)\n- `finding_fixed` finding was fixed\n',
    examples: ['scan_started'],
    readOnly: true,
  },
)

export type EventType = Static<typeof EventTypeSchema>

export const EventObjectTypeSchema = Type.Union(
  [Type.Literal('user'), Type.Literal('target'), Type.Literal('scan'), Type.Literal('finding')],
  { ref: 'eventObjectType', description: 'Type of object in the event content.\n', readOnly: true },
)

export type EventObjectType = Static<typeof EventObjectTypeSchema>

export const EventOccurredAtSchema = Type.String({
  ref: 'eventOccurredAt',
  format: 'date-time',
  description: 'Date time of when the event occurred',
  examples: ['2018-01-31T16:32:17.238553Z'],
  readOnly: true,
})

export type EventOccurredAt = Static<typeof EventOccurredAtSchema>

export const WebhookApiVersionSchema = Type.Literal('v1', {
  ref: 'webhookApiVersion',
  description: 'API version for the webhook',
})

export type WebhookApiVersion = Static<typeof WebhookApiVersionSchema>

export const WebhookCheckCertSchema = Type.Boolean({
  ref: 'webhookCheckCert',
  description: 'Verify webhook URL HTTPS certificate',
})

export type WebhookCheckCert = Static<typeof WebhookCheckCertSchema>

export const WebhookURLSchema = Type.String({
  ref: 'webhookURL',
  description: 'URL to post events to (must be https)',
})

export type WebhookURL = Static<typeof WebhookURLSchema>

export const WebhookSchema = Type.Object(
  {
    api_version: Type.Optional(WebhookApiVersionSchema),
    changed: Type.Optional(ChangedSchema),
    changed_by: Type.Optional(ChangedBySchema),
    check_cert: Type.Optional(WebhookCheckCertSchema),
    created: Type.Optional(ChangedSchema),
    created_by: Type.Optional(ChangedBySchema),
    id: Type.Optional(IdSchema),
    name: Type.Optional(NameSchema),
    url: WebhookURLSchema,
  },
  { ref: 'Webhook' },
)

export type Webhook = Static<typeof WebhookSchema>

export const WebhookListSchema = Type.Array(WebhookSchema, { ref: 'WebhookList' })

export type WebhookList = Static<typeof WebhookListSchema>

export const EventSchema = Type.Object(
  {
    content: Type.Optional(EventContentSchema),
    event_type: Type.Optional(EventTypeSchema),
    id: Type.Optional(IdSchema),
    object_type: Type.Optional(EventObjectTypeSchema),
    ocurred_at: Type.Optional(EventOccurredAtSchema),
    webhooks: Type.Optional(WebhookListSchema),
  },
  { ref: 'Event', readOnly: true },
)

export type Event = Static<typeof EventSchema>

export const FindingBulkIdsSchema = Type.Object(
  { ids: Type.Array(Type.String(), { description: 'Array of finding ids' }) },
  { ref: 'FindingBulkIds' },
)

export type FindingBulkIds = Static<typeof FindingBulkIdsSchema>

export const FindingBulkRetestSchema = Type.Intersect(
  [FindingBulkIdsSchema, Type.Object({ scan_profile: Type.Optional(ScanProfileSchema) })],
  { ref: 'FindingBulkRetest' },
)

export type FindingBulkRetest = Static<typeof FindingBulkRetestSchema>

export const FindingUpdateSchema = Type.Object(
  {
    assignee: Type.Optional(AssigneeSchema),
    changed: Type.Optional(ChangedSchema),
    changed_by: Type.Optional(ChangedBySchema),
    comment: Type.Optional(Type.String({ description: 'User comment left on the finding.' })),
    cvss_score: Type.Optional(FindingCVSSScoreSchema),
    cvss_vector: Type.Optional(FindingCVSSVectorSchema),
    definition: Type.Optional(DefinitionSchema),
    evidence: Type.Optional(
      Type.String({ description: 'Evidence for the finding.', readOnly: true }),
    ),
    extra: Type.Optional(
      Type.String({ description: 'Extra data for the finding.', readOnly: true }),
    ),
    fix: Type.Optional(
      Type.String({
        description: 'Fix sugestion for the vulnerability and framework',
        readOnly: true,
      }),
    ),
    id: Type.Optional(IdSchema),
    insertion_point: Type.Optional(FindingInsertionPointSchema),
    labels: Type.Optional(
      Type.Array(Type.String(), { description: 'User labels for the finding.' }),
    ),
    last_found: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Date time of the last time the vulnerability was found.',
        examples: ['2018-02-19T18:58:50.906015Z'],
        readOnly: true,
      }),
    ),
    method: Type.Optional(MethodSchema),
    parameter: Type.Optional(
      Type.String({ description: 'Vulnerable paramenter.', readOnly: true }),
    ),
    params: Type.Optional(Type.String({ description: 'Request parameters', readOnly: true })),
    path: Type.Optional(Type.String({ description: 'Finding path.', readOnly: true })),
    reporter: Type.Optional(ReporterSchema),
    requests: Type.Optional(RequestsSchema),
    scans: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Scan ids where this finding was present.',
        readOnly: true,
      }),
    ),
    severity: Type.Optional(FindingSeveritySchema),
    state: Type.Optional(FindingStateSchema),
    target: Type.Optional(TargetSimpleSchema),
    url: Type.Optional(Type.String({ description: 'Full finding URL', readOnly: true })),
    value: Type.Optional(Type.String({ description: 'Value for parameter.', readOnly: true })),
  },
  { ref: 'FindingUpdate' },
)

export type FindingUpdate = Static<typeof FindingUpdateSchema>

export const FindingBulkUpdateSchema = Type.Intersect([FindingBulkIdsSchema, FindingUpdateSchema], {
  ref: 'FindingBulkUpdate',
})

export type FindingBulkUpdate = Static<typeof FindingBulkUpdateSchema>

export const FrameworkSchema = Type.Object(
  {
    desc: Type.Optional(Type.String({ description: 'Framework description' })),
    id: Type.Optional(IdSchema),
    name: Type.Optional(IdSchema),
  },
  { ref: 'Framework' },
)

export type Framework = Static<typeof FrameworkSchema>

export const IntegrationFieldsSchema = Type.Object(
  {
    heroku: Type.Optional(Type.Boolean()),
    jira_cloud: Type.Optional(Type.Boolean()),
    jira_server: Type.Optional(Type.Boolean()),
    slack: Type.Optional(Type.Boolean()),
  },
  { ref: 'IntegrationFields' },
)

export type IntegrationFields = Static<typeof IntegrationFieldsSchema>

export const IntegrationsSchema = Type.Object(
  {
    available: Type.Optional(IntegrationFieldsSchema),
    installed: Type.Optional(IntegrationFieldsSchema),
  },
  { ref: 'Integrations', description: 'Available and installed integrations' },
)

export type Integrations = Static<typeof IntegrationsSchema>

export const AccountPlanIdSchema = Type.String({
  ref: 'accountPlanId',
  description: 'Current plan id',
  examples: ['jMXUw-BE_2vd'],
  readOnly: true,
})

export type AccountPlanId = Static<typeof AccountPlanIdSchema>

export const InvoiceSchema = Type.Object(
  {
    amount_due: Type.Optional(Type.Integer({ description: 'Amount remaining to pay in cents' })),
    amount_paid: Type.Optional(Type.Integer({ description: 'Amount already paid in cents' })),
    currency_code: Type.Optional(CurrencyCodeSchema),
    discounts: Type.Optional(
      Type.Array(
        Type.Object({
          amount: Type.Optional(Type.Integer({ description: 'Discounted amount in cents' })),
          description: Type.Optional(Type.String({ description: 'Discount description' })),
        }),
      ),
    ),
    line_items: Type.Optional(
      Type.Array(
        Type.Object({
          amount: Type.Optional(Type.Integer({ description: 'Total amount in cents' })),
          description: Type.Optional(Type.String({ description: 'Charge description' })),
          discount_amount: Type.Optional(Type.Integer({ description: 'Discount amount in cents' })),
          quantity: Type.Optional(Type.Integer({ description: 'Units charged' })),
          tax_amount: Type.Optional(Type.Integer({ description: 'Tax amount in cents' })),
          unit_amount: Type.Optional(Type.Integer({ description: 'Price per unit in cents' })),
        }),
      ),
    ),
    plan: Type.Optional(Type.String({ description: 'Plan name' })),
    plan_id: Type.Optional(AccountPlanIdSchema),
    sub_total: Type.Optional(Type.Integer({ description: 'Price before taxes in cents' })),
    taxes: Type.Optional(
      Type.Array(
        Type.Object({
          tax_amount: Type.Optional(Type.Integer({ description: 'Amount of tax in cents' })),
          tax_name: Type.Optional(Type.String({ description: 'Name of applied tax' })),
          tax_rate: Type.Optional(Type.Number({ description: 'Tax rate' })),
        }),
      ),
    ),
    total: Type.Optional(Type.Integer({ description: 'Price after taxes in cents' })),
  },
  { ref: 'Invoice' },
)

export type Invoice = Static<typeof InvoiceSchema>

export const JiraIssueIdSchema = Type.String({
  ref: 'jira_issue_id',
  description: 'Jira issue id connected to this finding',
})

export type JiraIssueId = Static<typeof JiraIssueIdSchema>

export const JiraSelectiveSyncSchema = Type.Boolean({
  ref: 'jira_selective_sync',
  description: 'Selective sync active for this finding.',
})

export type JiraSelectiveSync = Static<typeof JiraSelectiveSyncSchema>

export const JiraFindingSchema = Type.Object(
  {
    issue_id: Type.Optional(JiraIssueIdSchema),
    selective_sync: Type.Optional(JiraSelectiveSyncSchema),
  },
  { ref: 'JiraFinding' },
)

export type JiraFinding = Static<typeof JiraFindingSchema>

export const JiraIssuePrioritySchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'Jira issue priority id', examples: ['3'] })),
    name: Type.Optional(
      Type.String({ description: 'Jira issue priority name', examples: ['Medium'] }),
    ),
  },
  { ref: 'JiraIssuePriority', description: 'Jira issue priority.' },
)

export type JiraIssuePriority = Static<typeof JiraIssuePrioritySchema>

export const JiraIssueStatusSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'Jira issue status id', examples: ['10003'] })),
    name: Type.Optional(
      Type.String({ description: 'Jira issue status name', examples: ['Backlog'] }),
    ),
  },
  { ref: 'JiraIssueStatus', description: 'Jira issue status.' },
)

export type JiraIssueStatus = Static<typeof JiraIssueStatusSchema>

export const JiraIssueTypeSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'Jira issue type id', examples: ['10003'] })),
    name: Type.Optional(Type.String({ description: 'Jira issue type name', examples: ['Story'] })),
  },
  { ref: 'JiraIssueType', description: 'Jira issue type.' },
)

export type JiraIssueType = Static<typeof JiraIssueTypeSchema>

export const JiraProjectSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'Jira project id', examples: ['10001'] })),
    name: Type.Optional(Type.String({ description: 'Jira project name', examples: ['Project'] })),
  },
  { ref: 'JiraProject', description: 'Jira project.' },
)

export type JiraProject = Static<typeof JiraProjectSchema>

export const JiraAllowJiraSchema = Type.Boolean({
  ref: 'jira_allow_jira',
  description: 'Is this target allowed Jira integration.',
})

export type JiraAllowJira = Static<typeof JiraAllowJiraSchema>

export const JiraAutoSyncSchema = Type.Boolean({
  ref: 'jira_auto_sync',
  description: 'Automatically synchronise all findings to Jira issues.',
})

export type JiraAutoSync = Static<typeof JiraAutoSyncSchema>

export const JiraIssueTypeIdSchema = Type.String({
  ref: 'jira_issue_type_id',
  description: 'Id of the issue type to be created in Jira.',
})

export type JiraIssueTypeId = Static<typeof JiraIssueTypeIdSchema>

export const JiraPriorityMappingSchema = Type.Object(
  {
    '10': Type.Optional(
      Type.String({
        description: 'Id of the Jira priority that low severity findings should be mapped to.',
      }),
    ),
    '20': Type.Optional(
      Type.String({
        description: 'Id of the Jira priority that medium severity findings should be mapped to.',
      }),
    ),
    '30': Type.Optional(
      Type.String({
        description: 'Id of the Jira status that high severity findings should be mapped to.',
      }),
    ),
  },
  { ref: 'jira_priority_mapping' },
)

export type JiraPriorityMapping = Static<typeof JiraPriorityMappingSchema>

export const JiraProjectIdSchema = Type.String({
  ref: 'jira_project_id',
  description: 'Id of the Jira project where issues for this target will be created.',
})

export type JiraProjectId = Static<typeof JiraProjectIdSchema>

export const JiraStatusMappingSchema = Type.Object(
  {
    accepted: Type.Optional(
      Type.String({
        description: 'Id of the Jira status that `accepted` findings should be mapped to.',
      }),
    ),
    fixed: Type.Optional(
      Type.String({
        description: 'Id of the Jira status that `fixed` findings should be mapped to.',
      }),
    ),
    invalid: Type.Optional(
      Type.String({
        description: 'Id of the Jira status that `invalid` findings should be mapped to.',
      }),
    ),
    notfixed: Type.Optional(
      Type.String({
        description: 'Id of the Jira status that `notfixed` findings should be mapped to.',
      }),
    ),
  },
  { ref: 'jira_status_mapping' },
)

export type JiraStatusMapping = Static<typeof JiraStatusMappingSchema>

export const JiraScopeSchema = Type.Object(
  {
    allow_jira: Type.Optional(JiraAllowJiraSchema),
    auto_sync: Type.Optional(JiraAutoSyncSchema),
    issue_type_id: Type.Optional(JiraIssueTypeIdSchema),
    priority_mapping: Type.Optional(JiraPriorityMappingSchema),
    project_id: Type.Optional(JiraProjectIdSchema),
    status_mapping: Type.Optional(JiraStatusMappingSchema),
  },
  { ref: 'JiraScope' },
)

export type JiraScope = Static<typeof JiraScopeSchema>

export const KeySchema = Type.Object(
  { id: Type.Optional(IdSchema), key: Type.Optional(TokenSchema), name: Type.Optional(IdSchema) },
  { ref: 'Key' },
)

export type Key = Static<typeof KeySchema>

export const LabelSchema = Type.Object(
  { id: Type.Optional(IdSchema), name: Type.Optional(NameSchema) },
  { ref: 'Label' },
)

export type Label = Static<typeof LabelSchema>

export const UsernameSchema = Type.String({ ref: 'username', examples: ['example@probely.com'] })

export type Username = Static<typeof UsernameSchema>

export const LoginSchema = Type.Object(
  { password: PasswordSchema, username: UsernameSchema },
  { ref: 'Login' },
)

export type Login = Static<typeof LoginSchema>

export const ScanDateTimeSchema = Type.String({
  ref: 'scanDateTime',
  format: 'date-time',
  description: 'Date time of next scan',
})

export type ScanDateTime = Static<typeof ScanDateTimeSchema>

export const RecurrenceSchema = Type.Union(
  [Type.Literal('d'), Type.Literal('w'), Type.Literal('m'), Type.Literal('q'), Type.Literal('')],
  {
    ref: 'recurrence',
    description:
      "Scan recurrence:\n  * d - daily\n  * w - weekly\n  * m - monthly\n  * q - quarterly\n  * '' - no recurrence\n",
  },
)

export type Recurrence = Static<typeof RecurrenceSchema>

export const ScheduledSchema = Type.Object(
  {
    changed: Type.Optional(ChangedSchema),
    changed_by: Type.Optional(ChangedBySchema),
    date_time: Type.Optional(ScanDateTimeSchema),
    id: Type.Optional(
      Type.String({ description: 'Scheduled object id', examples: ['QJxMvgPebu0e'] }),
    ),
    recurrence: Type.Optional(RecurrenceSchema),
    target: Type.Optional(TargetSimpleSchema),
  },
  { ref: 'Scheduled' },
)

export type Scheduled = Static<typeof ScheduledSchema>

export const SlackSchema = Type.Object(
  {
    notify_finding_fixed: Type.Optional(
      Type.Boolean({ description: 'Notify of fixed findings.', default: false }),
    ),
    notify_high_findings: Type.Optional(
      Type.Boolean({ description: 'Notify of new high severity findings.', default: false }),
    ),
    notify_low_findings: Type.Optional(
      Type.Boolean({ description: 'Notify of new low severity findings.', default: false }),
    ),
    notify_medium_findings: Type.Optional(
      Type.Boolean({ description: 'Notify of new medium severity findings.', default: false }),
    ),
    notify_scan_completed: Type.Optional(
      Type.Boolean({ description: 'Notify of completed scans.', default: false }),
    ),
    notify_scan_started: Type.Optional(
      Type.Boolean({ description: 'Notify of started scans.', default: false }),
    ),
    webhook_url: Type.Optional(
      Type.String({ description: 'Slack notification webhook url.', default: '' }),
    ),
  },
  { ref: 'Slack', description: 'Options for slack notifications' },
)

export type Slack = Static<typeof SlackSchema>

export const CouponsSchema = Type.Array(Type.String(), {
  ref: 'coupons',
  description: 'Coupon ids',
  writeOnly: true,
})

export type Coupons = Static<typeof CouponsSchema>

export const TargetIdsSchema = Type.Array(IdSchema, { ref: 'targetIds' })

export type TargetIds = Static<typeof TargetIdsSchema>

export const SubscriptionSchema = Type.Object(
  {
    coupon_ids: Type.Optional(CouponsSchema),
    plan_id: Type.Optional(AccountPlanIdSchema),
    target_ids: Type.Optional(TargetIdsSchema),
  },
  { ref: 'Subscription' },
)

export type Subscription = Static<typeof SubscriptionSchema>

export const VulnerabilityDefinitionSchema = Type.Object(
  {
    changed: Type.Optional(ChangedSchema),
    desc: Type.Optional(DescSchema),
    id: Type.Optional(IdSchema),
    name: Type.Optional(NameSchema),
  },
  { ref: 'VulnerabilityDefinition', readOnly: true },
)

export type VulnerabilityDefinition = Static<typeof VulnerabilityDefinitionSchema>

export const EmailTokenSchema = Type.String({
  ref: 'emailToken',
  description: 'Reset token received in the user email',
  examples: ['KJUUCY2VIVEHO5KJGVHQ====-PJZXGNKSGNQVSODFPJGQ====-GYZDKOI=-8065bfbf8a0192774f3f/'],
})

export type EmailToken = Static<typeof EmailTokenSchema>

export const PaginationCountSchema = Type.Integer({
  ref: 'paginationCount',
  description: 'Number of objects in the response.',
  examples: [6],
})

export type PaginationCount = Static<typeof PaginationCountSchema>

export const PaginationLengthSchema = Type.Optional(
  Type.Integer({
    ref: 'paginationLength',
    description: 'Number of objects per page.',
    examples: [10],
    default: 10,
  }),
)

export type PaginationLength = Static<typeof PaginationLengthSchema>

export const PaginationPageSchema = Type.Optional(
  Type.Integer({ ref: 'paginationPage', description: 'Current page.', examples: [1], default: 1 }),
)

export type PaginationPage = Static<typeof PaginationPageSchema>

export const PaginationPageTotalSchema = Type.Integer({
  ref: 'paginationPageTotal',
  description: 'Number of pages.',
  examples: [1],
})

export type PaginationPageTotal = Static<typeof PaginationPageTotalSchema>

export const TokenBodySchema = Type.String({
  ref: 'tokenBody',
  description: 'Authentication token',
  examples: [
    'eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJqdGkiOiJKR3ZRSTkzSTJhc0oiLCJ0ZW5hbnQiOiJwcm9iZWx5IiwidXNlcm5hbWUiOiJxd2VAZGVmbnVsbC5ldSJ9.7KtUn-Oy8aevOCv2lAnDroAJojLXmm7m2A4CX5cjwAk',
  ],
})

export type TokenBody = Static<typeof TokenBodySchema>

export const TtlSchema = Type.Integer({
  ref: 'ttl',
  description: 'Token time to live in seconds',
  examples: [31536000],
})

export type Ttl = Static<typeof TtlSchema>

export const VerificationTypeSchema = Type.Union([Type.Literal('dns'), Type.Literal('file')], {
  ref: 'verificationType',
  description:
    'Type of verification:\n* dns - we look or a TXT record on the host you registered containing\n`Probely=<verification_token>`\n* file - on the root of the path you registered we look for a file\nnamed `<verification token>` containing `Probely`.\n',
})

export type VerificationType = Static<typeof VerificationTypeSchema>

export const AssigneeParamsSchema = resolver(toStandardSchemaV1(Type.Array(Type.String())))
export const FindingBulkReportParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FindingSeverityParamsSchema = resolver(toStandardSchemaV1(FindingSeveritySchema))
export const FindingStateParamsSchema = resolver(toStandardSchemaV1(FindingStateSchema))
export const IdParamsSchema = resolver(toStandardSchemaV1(IdSchema))
export const JiraIssueTypeIdParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['10003'], readOnly: true })),
)
export const JiraProjectIdParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['10001'], readOnly: true })),
)
export const LabelParamsSchema = resolver(toStandardSchemaV1(Type.Array(Type.String())))
export const OrderingParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['-changed'] })),
)
export const PageParamsSchema = resolver(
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
export const PageLengthParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
          (value) => Number.isSafeInteger(Number(value)),
          () => 'must be a safe integer',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const ScanDateParamsSchema = resolver(toStandardSchemaV1(Type.String({ format: 'date' })))
export const ScanIdParamsSchema = resolver(toStandardSchemaV1(Type.Array(Type.String())))
export const ScanStartedParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(Type.String({ format: 'date' }))),
)
export const ScanStatusParamsSchema = resolver(toStandardSchemaV1(ScanStatusSchema))
export const SearchParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const TargetIdParamsSchema = resolver(toStandardSchemaV1(IdSchema))

export const JwtAuthSecurityScheme = { bearerFormat: 'JWT', scheme: 'bearer', type: 'http' }

export const APIKeyRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(APIKeySchema)) } },
  required: true,
}
export const AssetRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(AssetSchema)) } },
  required: true,
}
export const BillingRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(BillingSchema)) } },
  required: true,
}
export const EmailRequestBody = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(Type.Object({ email: UsernameSchema }))),
    },
  },
  required: true,
}
export const EmailTokenRequestBody = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(Type.Object({ token: EmailTokenSchema }))),
    },
  },
  required: true,
}
export const FindingRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(FindingUpdateSchema)) } },
  required: true,
}
export const FindingBulkIdsRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(FindingBulkIdsSchema)) } },
  required: true,
}
export const FindingBulkRetestRequestBody = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(FindingBulkRetestSchema)) },
  },
  required: true,
}
export const FindingBulkUpdateRequestBody = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(FindingBulkUpdateSchema)) },
  },
  required: true,
}
export const JiraCloudFindingRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(JiraFindingSchema)) } },
  required: true,
}
export const JiraCloudScopeRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(JiraScopeSchema)) } },
  required: true,
}
export const JiraServerFindingRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(JiraFindingSchema)) } },
  required: true,
}
export const JiraServerScopeRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(JiraScopeSchema)) } },
  required: true,
}
export const LabelRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(LabelSchema)) } },
  required: true,
}
export const LoginRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(LoginSchema)) } },
  required: true,
}
export const PasswordChangeRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            confpassword: Type.Intersect([
              Type.Any({ description: 'New user password (confirmation)' }),
              PasswordSchema,
            ]),
            current_password: Type.Intersect([
              Type.Any({ description: 'Current user password' }),
              PasswordSchema,
            ]),
            password: Type.Intersect([
              Type.Any({ description: 'New user password' }),
              PasswordSchema,
            ]),
          }),
        ),
      ),
    },
  },
  required: true,
}
export const PasswordSetRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            confpassword: Type.Intersect([
              Type.Any({ description: 'New user password (confirmation)' }),
              PasswordSchema,
            ]),
            password: Type.Intersect([
              Type.Any({ description: 'New user password' }),
              PasswordSchema,
            ]),
            token: EmailTokenSchema,
          }),
        ),
      ),
    },
  },
  required: true,
}
export const ScanOptionsRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            scan_profile: Type.Optional(
              Type.Union(
                [
                  Type.Literal('safe'),
                  Type.Literal('normal'),
                  Type.Literal('full'),
                  Type.Literal('lightning'),
                ],
                { description: "Override the target's `scan_profile`.\n" },
              ),
            ),
          }),
        ),
      ),
    },
  },
  required: false,
}
export const ScheduledRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            date_time: ScanDateTimeSchema,
            recurrence: Type.Optional(RecurrenceSchema),
          }),
        ),
      ),
    },
  },
  required: true,
}
export const SiteRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(SiteSchema)) } },
  required: true,
}
export const SiteVerifyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(Type.Object({ type: VerificationTypeSchema }))),
    },
  },
  required: true,
}
export const SlackRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(SlackSchema)) } },
  required: true,
}
export const SubscriptionRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(SubscriptionSchema)) } },
  required: true,
}
export const TargetRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(TargetSchema)) } },
  required: false,
}
export const TargetIdsRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(TargetIdsSchema)) } },
  required: true,
}
export const TokenRequestBody = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(Type.Object({ token: Type.Optional(TokenBodySchema) }))),
    },
  },
  required: true,
}
export const UserRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            email: UserEmailSchema,
            is_admin: Type.Optional(UserIsAdminSchema),
            name: UserNameSchema,
            title: Type.Optional(UserTitleSchema),
          }),
        ),
      ),
    },
  },
  required: true,
}
export const WebhookRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(WebhookSchema)) } },
  required: true,
}

export const APIKeyResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(APIKeySchema)) } },
  description: 'API Key object',
}
export const APIKeyListResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            count: Type.Optional(PaginationCountSchema),
            length: Type.Optional(PaginationLengthSchema),
            page: Type.Optional(PaginationPageSchema),
            page_total: Type.Optional(PaginationPageTotalSchema),
            results: Type.Optional(Type.Array(KeySchema, { description: 'API key objects' })),
          }),
        ),
      ),
    },
  },
  description: 'API Key list',
}
export const AccountResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(AccountSchema)) } },
  description: 'Account data',
}
export const ActionResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ActionSchema)) } },
  description: 'Required action to enable targets',
}
export const ActionsResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ActionsSchema)) } },
  description: 'Available actions for targets',
}
export const ActivityResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(ActivitySchema))) },
  },
  description: 'Finding activity log',
}
export const AssetResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(AssetSchema)) } },
  description: 'Asset object',
}
export const AssetListResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            count: Type.Optional(PaginationCountSchema),
            length: Type.Optional(PaginationLengthSchema),
            page: Type.Optional(PaginationPageSchema),
            page_total: Type.Optional(PaginationPageTotalSchema),
            results: Type.Optional(Type.Array(AssetSchema, { description: 'Asset objects.' })),
          }),
        ),
      ),
    },
  },
  description: 'Asset list',
}
export const AverageFixTimeResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            results: Type.Optional(
              Type.Object({
                high: Type.Optional(
                  Type.Integer({
                    description: 'Average fix time in seconds for high severity findings',
                    examples: [2],
                  }),
                ),
                low: Type.Optional(
                  Type.Integer({
                    description: 'Average fix time in seconds for low severity findings',
                    examples: [3],
                  }),
                ),
                medium: Type.Optional(
                  Type.Integer({
                    description: 'Average fix time in seconds for medium severity findings',
                    examples: [5],
                  }),
                ),
              }),
            ),
          }),
        ),
      ),
    },
  },
  description: 'Average fix time plot data',
}
export const BadRequestErrorResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            '<field name>': Type.Optional(
              Type.Array(Type.String({ description: 'Error message' })),
            ),
            non_field_errors: Type.Optional(
              Type.Array(Type.String({ description: 'Error message' })),
            ),
          }),
        ),
      ),
    },
  },
  description: 'Bad Request',
}
export const BadRequestErrorMessageResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({ error: Type.Optional(Type.String({ description: 'Error message' })) }),
        ),
      ),
    },
  },
  description: 'Bad Request',
}
export const BillingResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(BillingSchema)) } },
  description: 'Billing information',
}
export const DatePageResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({ page: Type.Optional(Type.Integer({ description: 'Page number' })) }),
        ),
      ),
    },
  },
  description: 'Page number for supplied date',
}
export const EndpointCSVResponse = {
  content: { 'application/csv': { schema: resolver(toStandardSchemaV1(Type.String())) } },
  description: 'Endpoint list CSV file',
}
export const EventResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(EventSchema)) } },
  description: 'A Probely event',
}
export const EventListResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            count: Type.Optional(PaginationCountSchema),
            length: Type.Optional(PaginationLengthSchema),
            page: Type.Optional(PaginationPageSchema),
            page_total: Type.Optional(PaginationPageTotalSchema),
            results: Type.Optional(Type.Array(EventSchema, { description: 'Event objects' })),
          }),
        ),
      ),
    },
  },
  description: 'Event list',
}
export const FindingResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(FindingSchema)) } },
  description: 'Finding object',
}
export const FindingListResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            count: Type.Optional(PaginationCountSchema),
            length: Type.Optional(PaginationLengthSchema),
            page: Type.Optional(PaginationPageSchema),
            page_total: Type.Optional(PaginationPageTotalSchema),
            results: Type.Optional(Type.Array(FindingSchema, { description: 'Finding objects.' })),
          }),
        ),
      ),
    },
  },
  description: 'Finding list',
}
export const ForbiddenErrorResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({ detail: Type.Optional(Type.String({ description: 'Error message.' })) }),
        ),
      ),
    },
  },
  description: 'Not allowed to perform operation',
}
export const FrameworkResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(FrameworkSchema)) } },
  description: 'Framework object',
}
export const FrameworkListResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            count: Type.Optional(PaginationCountSchema),
            length: Type.Optional(PaginationLengthSchema),
            page: Type.Optional(PaginationPageSchema),
            page_total: Type.Optional(PaginationPageTotalSchema),
            results: Type.Optional(
              Type.Array(FrameworkSchema, { description: 'Framework objects' }),
            ),
          }),
        ),
      ),
    },
  },
  description: 'Framework list',
}
export const IntegrationsAccountResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(IntegrationsSchema)) } },
  description: 'Available and installed integrations in the account',
}
export const IntegrationsTargetResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(IntegrationsSchema)) } },
  description: 'Available and installed integrations for the target',
}
export const InternalServerErrorResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object(
            { detail: Type.Optional(Type.String()) },
            { examples: [{ detail: 'Internal server error.' }] },
          ),
        ),
      ),
    },
  },
  description: 'Internal server error',
}
export const InvoiceResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(InvoiceSchema)) } },
  description: 'Charges',
}
export const JiraCloudFindingResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(JiraFindingSchema)) } },
  description: 'Jira Cloud Finding configuration',
}
export const JiraCloudScopeResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(JiraScopeSchema)) } },
  description: 'Jira Cloud Target configuration',
}
export const JiraIssuePriorityListResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(Type.Array(JiraIssuePrioritySchema))),
    },
  },
  description: 'Jira issue priorities',
}
export const JiraIssueStatusListResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(JiraIssueStatusSchema))) },
  },
  description: 'Jira issue statuses',
}
export const JiraIssueTypeListResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(JiraIssueTypeSchema))) },
  },
  description: 'Jira issue types available in project',
}
export const JiraProjectListResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(JiraProjectSchema))) },
  },
  description: 'Jira projects',
}
export const JiraServerFindingResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(JiraFindingSchema)) } },
  description: 'Jira Server finding configuration',
}
export const JiraServerScopeResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(JiraScopeSchema)) } },
  description: 'Jira Server target configuration',
}
export const LabelResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(LabelSchema)) } },
  description: 'Label object',
}
export const LabelListResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            count: Type.Optional(PaginationCountSchema),
            length: Type.Optional(PaginationLengthSchema),
            page: Type.Optional(PaginationPageSchema),
            page_total: Type.Optional(PaginationPageTotalSchema),
            results: Type.Optional(Type.Array(LabelSchema, { description: 'label objects.' })),
          }),
        ),
      ),
    },
  },
  description: 'Label list',
}
export const NeedsAttentionPieResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            '0': Type.Optional(
              Type.Object(
                {
                  '0': Type.Optional(
                    Type.String({ description: 'needing attention', default: 'needing attention' }),
                  ),
                  '1': Type.Optional(Type.Integer({ description: 'Number of targets' })),
                  '2': Type.Optional(
                    Type.String({ description: 'needs_atention', default: 'needs_atention' }),
                  ),
                },
                {
                  description:
                    'These are arrays, they are being displayed as objects with numerical indexes due to limitations of the framework.\n',
                },
              ),
            ),
            '1': Type.Optional(
              Type.Object(
                {
                  '0': Type.Optional(
                    Type.String({ description: 'no issues found', default: 'no issues found' }),
                  ),
                  '1': Type.Optional(Type.Integer({ description: 'Number of targets' })),
                  '2': Type.Optional(
                    Type.String({ description: 'no_issues_found', default: 'no_issues_found' }),
                  ),
                },
                {
                  description:
                    'These are arrays, they are being displayed as objects with numerical indexes due to limitations of the framework.\n',
                },
              ),
            ),
          }),
        ),
      ),
    },
  },
  description: 'Success',
}
export const NeedsAttentionTopResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Array(
            Type.Object({
              highs: Type.Optional(
                Type.Integer({ description: 'Number of high severity findings', examples: [3] }),
              ),
              id: Type.Optional(
                Type.String({ description: 'Target id', examples: ['QJxMvgPebu0e'] }),
              ),
              lows: Type.Optional(
                Type.Integer({ description: 'Number of low severity findings', examples: [4] }),
              ),
              mediums: Type.Optional(
                Type.Integer({ description: 'Number of medium severity findings', examples: [8] }),
              ),
              name: Type.Optional(Type.String({ description: 'Name', examples: ['Probely'] })),
              url: Type.Optional(
                Type.String({
                  description: "Target's site URL",
                  examples: ['https://probely.com'],
                }),
              ),
            }),
          ),
        ),
      ),
    },
  },
  description: 'Success',
}
export const NoContentResponse = { description: 'Success' }
export const NotFoundErrorResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({ detail: Type.Optional(Type.String({ description: 'Not found.' })) }),
        ),
      ),
    },
  },
  description: 'Not found',
}
export const PlanListResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(PlanSchema))) } },
  description: 'Plan list',
}
export const ReportResponse = {
  content: { 'application/pdf': { schema: resolver(toStandardSchemaV1(Type.String())) } },
  description: 'Scan report PDF',
}
export const RiskTrendResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Array(
            Type.Object({
              '0': Type.Optional(Type.String({ format: 'date-time', description: 'Date time' })),
              '1': Type.Optional(Type.Integer({ description: 'Risk score' })),
            }),
          ),
        ),
      ),
    },
  },
  description: 'Risk trend plot data',
}
export const ScanResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ScanSchema)) } },
  description: 'Scan object',
}
export const ScanDatesResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Array(Type.String({ format: 'date' }), {
            description: 'Dates for which there are scans',
            examples: [['2017-06-12', '2017-06-22']],
          }),
        ),
      ),
    },
  },
  description: 'Dates for which there are scans',
}
export const ScanListResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            count: Type.Optional(PaginationCountSchema),
            length: Type.Optional(PaginationLengthSchema),
            page: Type.Optional(PaginationPageSchema),
            page_total: Type.Optional(PaginationPageTotalSchema),
            results: Type.Optional(Type.Array(ScanSchema, { description: 'Scan objects' })),
          }),
        ),
      ),
    },
  },
  description: 'Scan list',
}
export const ScheduledResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ScheduledSchema)) } },
  description: 'Scheduled scan object',
}
export const ScheduledArrayResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            results: Type.Optional(
              Type.Array(ScheduledSchema, { description: 'Scheduled scan objects' }),
            ),
          }),
        ),
      ),
    },
  },
  description: 'Next scheduled scans',
}
export const ScheduledListResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            count: Type.Optional(PaginationCountSchema),
            length: Type.Optional(PaginationLengthSchema),
            page: Type.Optional(PaginationPageSchema),
            page_total: Type.Optional(PaginationPageTotalSchema),
            results: Type.Optional(
              Type.Array(ScheduledSchema, { description: 'Scheduled scan objects' }),
            ),
          }),
        ),
      ),
    },
  },
  description: 'Scheduled scan list',
}
export const SeverityTrendResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            results: Type.Optional(
              Type.Object({
                high: Type.Optional(
                  Type.Array(
                    Type.Object({
                      '0': Type.Optional(
                        Type.String({ format: 'date-time', description: 'Date time' }),
                      ),
                      '1': Type.Optional(Type.Integer({ description: 'Risk score' })),
                    }),
                  ),
                ),
                low: Type.Optional(
                  Type.Array(
                    Type.Object({
                      '0': Type.Optional(
                        Type.String({ format: 'date-time', description: 'Date time' }),
                      ),
                      '1': Type.Optional(Type.Integer({ description: 'Risk score' })),
                    }),
                  ),
                ),
                medium: Type.Optional(
                  Type.Array(
                    Type.Object({
                      '0': Type.Optional(
                        Type.String({ format: 'date-time', description: 'Date time' }),
                      ),
                      '1': Type.Optional(Type.Integer({ description: 'Risk score' })),
                    }),
                  ),
                ),
              }),
            ),
            step: Type.Optional(Type.Number({ description: '', examples: [86400] })),
          }),
        ),
      ),
    },
  },
  description: 'Severity trend plot data',
}
export const SiteResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(SiteSchema)) } },
  description: 'Site object',
}
export const SlackResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(SlackSchema)) } },
  description: 'Slack integration',
}
export const SuccessResponse = { description: 'Success' }
export const SuccessMessageResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({ message: Type.Optional(Type.String({ description: 'Message' })) }),
        ),
      ),
    },
  },
  description: 'Success',
}
export const TargetResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(TargetSchema)) } },
  description: 'Target object',
}
export const TargetIdsResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(TargetIdsSchema)) } },
  description: 'Target id list',
}
export const TargetListResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            length: Type.Optional(PaginationLengthSchema),
            page: Type.Optional(PaginationPageSchema),
            page_total: Type.Optional(PaginationPageTotalSchema),
            pagination_count: Type.Optional(PaginationCountSchema),
            results: Type.Optional(Type.Array(TargetSchema, { description: 'Target objects' })),
          }),
        ),
      ),
    },
  },
  description: 'List of targets',
}
export const TokenResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({ token: Type.Optional(TokenSchema), ttl: Type.Optional(TtlSchema) }),
        ),
      ),
    },
  },
  description: 'Token and respective time to live',
}
export const TopVulnsResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Array(
            Type.Object({
              '0': Type.Optional(Type.String({ description: 'Vulnerability name' })),
              '1': Type.Optional(Type.String({ description: 'Vulnerability count' })),
            }),
          ),
        ),
      ),
    },
  },
  description: 'Top vulnerabilities plot data',
}
export const UnauthorizedErrorResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object(
            { detail: Type.Optional(Type.String()) },
            { examples: [{ detail: 'Authentication credentials were not provided.' }] },
          ),
        ),
      ),
    },
  },
  description: 'Access token is missing or invalid',
}
export const UserResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(UserSchema)) } },
  description: 'User object',
}
export const UserListResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            count: Type.Optional(PaginationCountSchema),
            length: Type.Optional(PaginationLengthSchema),
            page: Type.Optional(PaginationPageSchema),
            page_total: Type.Optional(PaginationPageTotalSchema),
            results: Type.Optional(Type.Array(UserSchema, { description: 'User objects' })),
          }),
        ),
      ),
    },
  },
  description: 'User list',
}
export const VulnerabilityDefinitionResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(VulnerabilityDefinitionSchema)) },
  },
  description: 'Vulnerability definition object',
}
export const VulnerabilityDefinitionListResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            count: Type.Optional(PaginationCountSchema),
            length: Type.Optional(PaginationLengthSchema),
            page: Type.Optional(PaginationPageSchema),
            page_total: Type.Optional(PaginationPageTotalSchema),
            results: Type.Optional(
              Type.Array(VulnerabilityDefinitionSchema, {
                description: 'Vulnerability definition objects.',
              }),
            ),
          }),
        ),
      ),
    },
  },
  description: 'Vulnerability defitions list',
}
export const WebhookResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(WebhookSchema)) } },
  description: 'Webhooks',
}
export const WebhookListResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            count: Type.Optional(PaginationCountSchema),
            length: Type.Optional(PaginationLengthSchema),
            page: Type.Optional(PaginationPageSchema),
            page_total: Type.Optional(PaginationPageTotalSchema),
            results: Type.Optional(Type.Array(WebhookSchema, { description: 'Webhook objects' })),
          }),
        ),
      ),
    },
  },
  description: 'Webhook list',
}
