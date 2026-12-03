import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const IdSchema = type('string').describe('Object id.').configure({ ref: 'id' })

export type Id = typeof IdSchema.infer

export const TokenSchema = type('string')
  .describe('Authentication token')
  .configure({ ref: 'token' })

export type Token = typeof TokenSchema.infer

export const NameSchema = type('string')
  .describe('Custom name for the resource')
  .configure({ ref: 'name' })

export type Name = typeof NameSchema.infer

export const APIKeySchema = type({ 'id?': IdSchema, 'key?': TokenSchema, 'name?': NameSchema })
  .describe('API Key object')
  .configure({ ref: 'APIKey' })

export type APIKey = typeof APIKeySchema.infer

export const AccountAutoCollectionSchema = type("'on' | 'off'")
  .describe('Collection for the next billing period is autommatic/manual')
  .configure({ ref: 'accountAutoCollection' })

export type AccountAutoCollection = typeof AccountAutoCollectionSchema.infer

export const AccountBalanceSchema = type('number.integer')
  .describe('Account balance in cents')
  .configure({ ref: 'accountBalance' })

export type AccountBalance = typeof AccountBalanceSchema.infer

export const CurrencyCodeSchema = type('string')
  .describe('3 letter currency code')
  .configure({ ref: 'currencyCode' })

export type CurrencyCode = typeof CurrencyCodeSchema.infer

export const FreeTargetQuantitySchema = type('number.integer')
  .describe('Number of free targets')
  .configure({ ref: 'freeTargetQuantity' })

export type FreeTargetQuantity = typeof FreeTargetQuantitySchema.infer

export const HasUsedTrialSchema = type('boolean')
  .describe("Has account used up it's trial")
  .configure({ ref: 'hasUsedTrial' })

export type HasUsedTrial = typeof HasUsedTrialSchema.infer

export const AccountNextBillingAtSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
)
  .describe('Date of next billing')
  .configure({ ref: 'accountNextBillingAt' })

export type AccountNextBillingAt = typeof AccountNextBillingAtSchema.infer

export const PlanAllowedScanProfilesSchema = type('string[]')
  .describe('List of scan profiles allowed by the plan')
  .configure({ ref: 'planAllowedScanProfiles' })

export type PlanAllowedScanProfiles = typeof PlanAllowedScanProfilesSchema.infer

export const PlanChargeModelSchema = type("'per_unit' | 'flat_fee'")
  .describe(
    '* per_unit - each target is paid independently\n* flat_fee - targets are paid as a pool\n',
  )
  .configure({ ref: 'planChargeModel' })

export type PlanChargeModel = typeof PlanChargeModelSchema.infer

export const DescSchema = type('string')
  .describe('Custom description for the resource')
  .configure({ ref: 'desc' })

export type Desc = typeof DescSchema.infer

export const PlanIsTrialSchema = type('boolean')
  .describe('Is this a trial plan')
  .configure({ ref: 'planIsTrial' })

export type PlanIsTrial = typeof PlanIsTrialSchema.infer

export const BillingPeriodSchema = type('string')
  .describe('Number of of period unit between charges')
  .configure({ ref: 'billingPeriod' })

export type BillingPeriod = typeof BillingPeriodSchema.infer

export const BillingPeriodUnitSchema = type("'month' | 'year'")
  .describe('Unit of billing period')
  .configure({ ref: 'billingPeriodUnit' })

export type BillingPeriodUnit = typeof BillingPeriodUnitSchema.infer

export const PriceSchema = type('number.integer')
  .describe('Price in cents')
  .configure({ ref: 'price' })

export type Price = typeof PriceSchema.infer

export const PlanSchema = type({
  'allowed_scan_profiles?': PlanAllowedScanProfilesSchema,
  'charge_model?': PlanChargeModelSchema,
  'currency_code?': CurrencyCodeSchema,
  'description?': DescSchema,
  'id?': IdSchema,
  'is_trial?': PlanIsTrialSchema,
  'name?': NameSchema,
  'period?': BillingPeriodSchema,
  'period_unit?': BillingPeriodUnitSchema,
  'price?': PriceSchema,
}).configure({ ref: 'Plan' })

export type Plan = typeof PlanSchema.infer

export const PlanTargetQuantitySchema = type('number.integer')
  .describe('Number of subscribed targets')
  .configure({ ref: 'planTargetQuantity' })

export type PlanTargetQuantity = typeof PlanTargetQuantitySchema.infer

export const PoolSizeSchema = type('number.integer')
  .describe('Maximum number of subscribed target for pool plans')
  .configure({ ref: 'poolSize' })

export type PoolSize = typeof PoolSizeSchema.infer

export const AccountStatusSchema = type("'active' | 'trial_ended' | 'canceled'")
  .describe(
    '* active - active subscription, either trial or paying\n* trial_ended - trial ended and subscription was discontinued\n* canceled - subscription canceled\n',
  )
  .configure({ ref: 'accountStatus' })

export type AccountStatus = typeof AccountStatusSchema.infer

export const TrialEndSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)
  .describe('Trial termination date')
  .configure({ ref: 'trialEnd' })

export type TrialEnd = typeof TrialEndSchema.infer

export const AccountSchema = type({
  'auto_collection?': AccountAutoCollectionSchema,
  'balance?': AccountBalanceSchema,
  'balance_currency_code?': CurrencyCodeSchema,
  'free_target_quantity?': FreeTargetQuantitySchema,
  'has_used_trial?': HasUsedTrialSchema,
  'heroku?': type('boolean').describe('Heroku accounts (for future use)'),
  'next_billing_at?': AccountNextBillingAtSchema,
  'plan?': PlanSchema,
  'plan_target_quantity?': PlanTargetQuantitySchema,
  'pool_size?': PoolSizeSchema,
  'status?': AccountStatusSchema,
  'trialEnd?': TrialEndSchema,
}).configure({ ref: 'Account' })

export type Account = typeof AccountSchema.infer

export const ActionSchema = type({
  'action?': type("null | 'trial' | 'plan' | 'subscribe'").describe(
    'Action to enable targets:\n* null - no action required\n* trial - start a trial\n* plan - select a plan to subscribe\n* subscribe - add target to subscribed plan\n',
  ),
}).configure({ ref: 'Action' })

export type Action = typeof ActionSchema.infer

export const ActionsSchema = type(
  type({
    'action?': type(
      "'edit' | 'delete' | 'trial' | 'plan' | 'subscribe' | 'unsubscribe' | 'archive' | 'activate'",
    ).describe(
      'Actions are:\n* edit - edit target\n* delete - delete target\n* trial - start a trial with this target\n* plan - select a subscipition plan with this target\n* subscribe - add target to subscribed plan\n* unsubscribe - remove target from subscription\n* archive - archive target\n* activate - unarchive target\n',
    ),
    'label?': type('string').describe('Label or the action'),
  }),
)
  .array()
  .configure({ ref: 'Actions' })

export type Actions = typeof ActionsSchema.infer

export const ChangedSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)
  .describe('Date time of the last change')
  .configure({ ref: 'changed' })

export type Changed = typeof ChangedSchema.infer

export const UserEmailSchema = type('string')
  .describe("User's email (changing this resets the user's password and revokes existing tokens)")
  .configure({ ref: 'userEmail' })

export type UserEmail = typeof UserEmailSchema.infer

export const UserIdSchema = type('string').describe("User's id").configure({ ref: 'userId' })

export type UserId = typeof UserIdSchema.infer

export const UserNameSchema = type('string').describe("User's name").configure({ ref: 'userName' })

export type UserName = typeof UserNameSchema.infer

export const ChangedBySchema = type({
  'email?': UserEmailSchema,
  'id?': UserIdSchema,
  'name?': UserNameSchema,
})
  .describe('User that last modified the object')
  .configure({ ref: 'ChangedBy' })

export type ChangedBy = typeof ChangedBySchema.infer

export const ActivitySchema = type({
  'change?': type("'created' | 'comment' | 'found' | 'changed'").describe(
    'Type of change:\n  * created - First time the issue is found\n  * comment - User left a comment in the timeline\n  * found - Found again in a later scan\n  * changed - One of the parameters of the finding was changed\n   (e.g. severity)\n',
  ),
  'changed?': ChangedSchema,
  'changed_by?': ChangedBySchema,
  'field?': type('string').describe('Field that was changed'),
  'old_value?': type('string').describe('Previous value'),
  'value?': type('string').describe('New value'),
}).configure({ ref: 'Activity' })

export type Activity = typeof ActivitySchema.infer

export const CookiesSchema = type(
  type({
    'name?': type('string').describe('Cookie name.'),
    'value?': type('string').describe('Cookie value.'),
  }),
)
  .array()
  .describe('Custom cookies name/value pairs')
  .configure({ ref: 'Cookies' })

export type Cookies = typeof CookiesSchema.infer

export const HeadersSchema = type(
  type({
    'name?': type('string').describe('Header name.'),
    'value?': type('string').describe('Header value.'),
  }),
)
  .array()
  .describe('Custom headers name value pairs')
  .configure({ ref: 'Headers' })

export type Headers = typeof HeadersSchema.infer

export const HostSchema = type('string')
  .describe('Fully qualified hostname')
  .configure({ ref: 'host' })

export type Host = typeof HostSchema.infer

export const IncludeSchema = type('boolean')
  .describe('Use this asset in scans.')
  .configure({ ref: 'include' })

export type Include = typeof IncludeSchema.infer

export const FrameworkNamesSchema = type('string')
  .describe('Framework/Software name.')
  .configure({ ref: 'frameworkNames' })

export type FrameworkNames = typeof FrameworkNamesSchema.infer

export const StackSchema = type(FrameworkNamesSchema)
  .array()
  .describe('List of frameworks detected on this resource')
  .configure({ ref: 'Stack' })

export type Stack = typeof StackSchema.infer

export const VerificationDateSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)
  .describe('Verification date time')
  .configure({ ref: 'verificationDate' })

export type VerificationDate = typeof VerificationDateSchema.infer

export const VerificationLastErrorSchema = type('string')
  .describe('Reason for last verification failure.')
  .configure({ ref: 'verificationLastError' })

export type VerificationLastError = typeof VerificationLastErrorSchema.infer

export const VerificationMethodSchema = type("'dns' | 'file'")
  .describe(
    'Type of verification:\n* dns - we look or a TXT record on the host you registered containing\n`Probely=<verification_token>`\n* file - on the root of the path you registered we look for a file\nnamed `<verification token>` containing `Probely`.\n',
  )
  .configure({ ref: 'verificationMethod' })

export type VerificationMethod = typeof VerificationMethodSchema.infer

export const VerificationTokenSchema = type('string')
  .describe('Token used to verify')
  .configure({ ref: 'verificationToken' })

export type VerificationToken = typeof VerificationTokenSchema.infer

export const VerifiedSchema = type('boolean')
  .describe('Has resource ownership been verified')
  .configure({ ref: 'verified' })

export type Verified = typeof VerifiedSchema.infer

export const AssetSchema = type({
  'changed?': ChangedSchema,
  'changed_by?': ChangedBySchema,
  'cookies?': CookiesSchema,
  'desc?': DescSchema,
  'headers?': HeadersSchema,
  'host?': HostSchema,
  'id?': IdSchema,
  'include?': IncludeSchema,
  'name?': NameSchema,
  'stack?': StackSchema,
  'verification_date?': VerificationDateSchema,
  'verification_last_error?': VerificationLastErrorSchema,
  'verification_method?': VerificationMethodSchema,
  'verification_token?': VerificationTokenSchema,
  'verified?': VerifiedSchema,
})
  .describe('Secondary domain of a target')
  .configure({ ref: 'Asset' })

export type Asset = typeof AssetSchema.infer

export const AssigneeSchema = type({
  'email?': UserEmailSchema,
  'id?': UserIdSchema,
  'name?': UserNameSchema,
})
  .describe('Assigned user')
  .configure({ ref: 'Assignee' })

export type Assignee = typeof AssigneeSchema.infer

export const PasswordSchema = type('string').configure({ ref: 'password' })

export type Password = typeof PasswordSchema.infer

export const BasicAuthUsernameSchema = type('string')
  .describe('Username')
  .configure({ ref: 'basicAuthUsername' })

export type BasicAuthUsername = typeof BasicAuthUsernameSchema.infer

export const BasicAuthSchema = type({
  'password?': PasswordSchema,
  'username?': BasicAuthUsernameSchema,
})
  .describe('Basic authentication credentials')
  .configure({ ref: 'BasicAuth' })

export type BasicAuth = typeof BasicAuthSchema.infer

export const AddressSchema = type('string').describe('Address').configure({ ref: 'address' })

export type Address = typeof AddressSchema.infer

export const CitySchema = type('string').describe('City').configure({ ref: 'city' })

export type City = typeof CitySchema.infer

export const CountrySchema = type('string')
  .describe('ISO 3166 alpha-2 country code')
  .configure({ ref: 'country' })

export type Country = typeof CountrySchema.infer

export const EmailSchema = type('string').describe('Contact email').configure({ ref: 'email' })

export type Email = typeof EmailSchema.infer

export const FirstNameSchema = type('string').describe('First name').configure({ ref: 'firstName' })

export type FirstName = typeof FirstNameSchema.infer

export const LastNameSchema = type('string').describe('Last name').configure({ ref: 'lastName' })

export type LastName = typeof LastNameSchema.infer

export const RegistrationNumberSchema = type('string')
  .describe('Company registration number')
  .configure({ ref: 'registrationNumber' })

export type RegistrationNumber = typeof RegistrationNumberSchema.infer

export const VatSchema = type('string')
  .describe('Company VAT registration number')
  .configure({ ref: 'vat' })

export type Vat = typeof VatSchema.infer

export const ZipCodeSchema = type('string')
  .describe('Address ZIP code')
  .configure({ ref: 'zipCode' })

export type ZipCode = typeof ZipCodeSchema.infer

export const BillingSchema = type({
  address: AddressSchema,
  city: CitySchema,
  country: CountrySchema,
  email: EmailSchema,
  first_name: FirstNameSchema,
  last_name: LastNameSchema,
  'other?': type('string').describe('Extra data'),
  'reg_number?': RegistrationNumberSchema,
  vat_number: VatSchema,
  zip: ZipCodeSchema,
}).configure({ ref: 'Billing' })

export type Billing = typeof BillingSchema.infer

export const CreatedBySchema = type({
  'email?': UserEmailSchema,
  'id?': UserIdSchema,
  'name?': UserNameSchema,
})
  .describe('User that created the object')
  .configure({ ref: 'CreatedBy' })

export type CreatedBy = typeof CreatedBySchema.infer

export const DefinitionSchema = type({
  'desc?': type('string').describe('Vulnerability definition description.'),
  'id?': type('string').describe('Vulnerability definition id.'),
  'name?': type('string').describe('Vulnerability definition name.'),
}).configure({ ref: 'Definition' })

export type Definition = typeof DefinitionSchema.infer

export const UserIsActiveSchema = type('boolean')
  .describe('Deleted users are marked as not active')
  .configure({ ref: 'userIsActive' })

export type UserIsActive = typeof UserIsActiveSchema.infer

export const UserIsAdminSchema = type('boolean')
  .describe('Account admin')
  .configure({ ref: 'userIsAdmin' })

export type UserIsAdmin = typeof UserIsAdminSchema.infer

export const UserIsBillingAdminSchema = type('boolean')
  .describe('Billing contact for the account')
  .configure({ ref: 'userIsBillingAdmin' })

export type UserIsBillingAdmin = typeof UserIsBillingAdminSchema.infer

export const UserTitleSchema = type(
  "'ceo' | 'cto' | 'cso' | 'seceng' | 'dev' | 'devop' | 'manager' | 'other'",
).configure({ ref: 'userTitle' })

export type UserTitle = typeof UserTitleSchema.infer

export const UserSchema = type({
  'changed?': ChangedSchema,
  'changed_by?': ChangedBySchema,
  'email?': UserEmailSchema,
  'id?': IdSchema,
  'is_active?': UserIsActiveSchema,
  'is_admin?': UserIsAdminSchema,
  'is_billing_admin?': UserIsBillingAdminSchema,
  'name?': UserNameSchema,
  'title?': UserTitleSchema,
}).configure({ ref: 'User' })

export type User = typeof UserSchema.infer

export const ScanProfileSchema = type("'safe' | 'normal' | 'full' | 'lightning'")
  .describe(
    "* lightning - fast simple scan\n* normal - default profile\n* full - does everything the default profile does and adds boolean based\nSQL injection tests\n* safe - doesn't use any content changing methods (no POST, DELETE, etc)\nand tries fewer payloads for SQL injection tests\n",
  )
  .configure({ ref: 'scanProfile' })

export type ScanProfile = typeof ScanProfileSchema.infer

export const ConnectedTargetSchema = type('string')
  .describe('Id of the connected target in a multi-environment targets.\n')
  .configure({ ref: 'connectedTarget' })

export type ConnectedTarget = typeof ConnectedTargetSchema.infer

export const EnabledSchema = type('boolean')
  .describe(
    "Certain operations (e.g. changing a target's `type`) may require going through billing. Until the change is reverted or the billing is settled.\n",
  )
  .configure({ ref: 'enabled' })

export type Enabled = typeof EnabledSchema.infer

export const EnvironmentSchema = type("'testing' | 'production'")
  .describe('Multi-environment targets can identify environments using this property.\n')
  .configure({ ref: 'environment' })

export type Environment = typeof EnvironmentSchema.infer

export const ReportTypeSchema = type("'default' | 'owasp' | 'pci'")
  .describe(
    '* default - default report, no extra information added\n* owasp - adds table on OWASP Top 10 most critical web application risks\n* pci - adds table on PCI requirements\n',
  )
  .configure({ ref: 'reportType' })

export type ReportType = typeof ReportTypeSchema.infer

export const FormLoginSchema = type(
  type({
    'name?': type('string').describe('Field name/id'),
    'value?': type('string').describe('Field input'),
  }),
)
  .array()
  .describe('Form login field name, field input pairs')
  .configure({ ref: 'FormLogin' })

export type FormLogin = typeof FormLoginSchema.infer

export const FormLoginCheckPatternSchema = type('string')
  .describe('Pattern to check successful authentication (not used)')
  .configure({ ref: 'formLoginCheckPattern' })

export type FormLoginCheckPattern = typeof FormLoginCheckPatternSchema.infer

export const FormLoginUrlSchema = type('string')
  .describe('URL for the form login')
  .configure({ ref: 'formLoginUrl' })

export type FormLoginUrl = typeof FormLoginUrlSchema.infer

export const HasBasicAuthSchema = type('boolean')
  .describe('Use basic authentication in scan')
  .configure({ ref: 'hasBasicAuth' })

export type HasBasicAuth = typeof HasBasicAuthSchema.infer

export const HasFormLoginSchema = type('boolean')
  .describe('Does the resource use form login')
  .configure({ ref: 'hasFormLogin' })

export type HasFormLogin = typeof HasFormLoginSchema.infer

export const SiteHostSchema = type('string').describe('Site host').configure({ ref: 'siteHost' })

export type SiteHost = typeof SiteHostSchema.infer

export const SiteUrlSchema = type('string.url')
  .describe(
    'Site URL, it should include the path if the site is not located at the root. This URL can only be set once.\n',
  )
  .configure({ ref: 'siteUrl' })

export type SiteUrl = typeof SiteUrlSchema.infer

export const WhitelistSchema = type(
  type('string').describe('Paths that the spider should visit that are not directly accessible\n'),
)
  .array()
  .configure({ ref: 'Whitelist' })

export type Whitelist = typeof WhitelistSchema.infer

export const SiteSchema = type({
  'basic_auth?': BasicAuthSchema,
  'changed?': ChangedSchema,
  'changed_by?': ChangedBySchema,
  'cookies?': CookiesSchema,
  'desc?': DescSchema,
  'form_login?': FormLoginSchema,
  'form_login_check_pattern?': FormLoginCheckPatternSchema,
  'form_login_url?': FormLoginUrlSchema,
  'has_basic_auth?': HasBasicAuthSchema,
  'has_form_login?': HasFormLoginSchema,
  'headers?': HeadersSchema,
  'host?': SiteHostSchema,
  'id?': IdSchema,
  'name?': NameSchema,
  'stack?': StackSchema,
  'url?': SiteUrlSchema,
  'verification_date?': VerificationDateSchema,
  'verification_last_error?': VerificationLastErrorSchema,
  'verification_method?': VerificationMethodSchema,
  'verification_token?': VerificationTokenSchema,
  'verified?': VerifiedSchema,
  'whitelist?': WhitelistSchema,
})
  .describe('Main resource associated with a target')
  .configure({ ref: 'Site' })

export type Site = typeof SiteSchema.infer

export const TargetTypeSchema = type("'free' | 'single' | 'multi'")
  .describe(
    'The type of a target determines what the limitations imposed on a\ntarget.\n* free - Every account is allowed to have 5 free targets, these targets\ndo not need to be verified but can only perform lightning\nscans.\n* single - Single environment targets need to be verified but are\nallowed to run any type of scan allowed by the plan.\n* multi - Multi environment targets are used when you want\nto scan the same application in different environments.\n',
  )
  .configure({ ref: 'targetType' })

export type TargetType = typeof TargetTypeSchema.infer

export const TargetSchema = type({
  'allowed_scan_profiles?': type(
    type({
      'id?': ScanProfileSchema,
      'name?': type('string').describe('Name of the scan profile.'),
    }),
  )
    .array()
    .describe('Valid scan profiles for the target.'),
  'assets?': type(AssetSchema).array().describe('Secondary domains that should be scanned'),
  'changed?': ChangedSchema,
  'changed_by?': ChangedBySchema,
  'connected_target?': ConnectedTargetSchema,
  'enabled?': EnabledSchema,
  'environment?': EnvironmentSchema,
  'id?': IdSchema,
  'labels?': type('string[]').describe(
    'User labels for the scope. (This feature is currently only available for certain accounts,\nplease contact our support if you are interested in using it)\n',
  ),
  'name?': NameSchema,
  'report_type?': ReportTypeSchema,
  'scan_profile?': ScanProfileSchema,
  'site?': SiteSchema,
  'type?': TargetTypeSchema,
}).configure({ ref: 'Target' })

export type Target = typeof TargetSchema.infer

export const ScanCompletedSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)
  .describe('Date time of scan completion')
  .configure({ ref: 'scanCompleted' })

export type ScanCompleted = typeof ScanCompletedSchema.infer

export const CreatedSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)
  .describe('Date time of creation')
  .configure({ ref: 'created' })

export type Created = typeof CreatedSchema.infer

export const ScanStartedSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)
  .describe('Date time of scan start')
  .configure({ ref: 'scanStarted' })

export type ScanStarted = typeof ScanStartedSchema.infer

export const ScanStatusSchema = type(
  "'queued' | 'started' | 'under_review' | 'completed' | 'completed_with_errors' | 'failed' | 'canceled' | 'canceling'",
)
  .describe(
    'Current scan status:\n  * queued - Scan queued to start\n  * started - Scan currently running\n  * under_review - Scan is complete but we need to verify some findings\n  * completed - Scan complete\n  * completed_with_errors - Scan complete with error(s) in non essential modules\n  * failed - Something went seriously wrong during the scan\n  * canceled - Scan was canceled\n  * canceling - Stopping scan\n',
  )
  .configure({ ref: 'scanStatus' })

export type ScanStatus = typeof ScanStatusSchema.infer

export const TargetSimpleSchema = type({
  'desc?': DescSchema,
  'id?': IdSchema,
  'name?': NameSchema,
  'stack?': StackSchema,
  'url?': type('string').describe("Target's site URL"),
}).configure({ ref: 'TargetSimple' })

export type TargetSimple = typeof TargetSimpleSchema.infer

export const ScanSchema = type({
  'changed?': ChangedSchema,
  'changed_by?': ChangedBySchema,
  'completed?': ScanCompletedSchema,
  'crawler?': type({
    'error?': type('string[]').describe('List of possible errors from the crawler'),
    'state?': type("'started' | 'ended'").describe('The current state of the crawler'),
    'status?': type({
      '0?': type('number.integer').describe('Number of crawled URLs'),
      '1?': type('number.integer').describe('Total number of URLs in the queue'),
    }).describe('The number of crawled URLs and total number of URLs in the queue'),
    'warning?': type('string[]').describe('List of possible warnings from the crawler'),
  }).describe('Information on the status of the crawling step of the scanning process'),
  'created?': CreatedSchema,
  'created_by?': CreatedBySchema,
  'fingerprinter?': type({
    'count?': type('number.integer').describe(
      'The number of detected frameworks/software on the target',
    ),
    'error?': type('string[]').describe('List of possible errors from the fingerprinter'),
    'state?': type("'started' | 'ended'").describe('The current state of the fingerprinter'),
    'warning?': type('string[]').describe('List of possible warnings from the fingerprinter'),
  }).describe('Information on the status of the crawling step of the scanning process'),
  'highs?': type('number.integer').describe('Number of high severity findings in this scan'),
  'id?': IdSchema,
  'lows?': type('number.integer').describe('Number of low severity findings in this scan'),
  'mediums?': type('number.integer').describe('Number of medium severity findings in this scan'),
  'scan_profile?': ScanProfileSchema,
  'scanner?': type({
    'error?': type('string[]').describe('List of possible errors from the scanner'),
    'state?': type("'started' | 'ended'").describe('The current state of the scanner'),
    'status?': type({
      '0?': type('number.integer').describe('Number of completed tasks'),
      '1?': type('number.integer').describe('Total number of tasks in the queue'),
    }).describe('The number of scanner tasks completed and total number of tasks in the queue'),
    'warning?': type('string[]').describe('List of possible warnings from the scanner'),
  }).describe(
    'Information on the status of the search for vulnerabilities of the scanning process',
  ),
  'started?': ScanStartedSchema,
  'status?': ScanStatusSchema,
  'target?': TargetSimpleSchema,
}).configure({ ref: 'Scan' })

export type Scan = typeof ScanSchema.infer

export const FindingCVSSScoreSchema = type('number')
  .atLeast(-3.4028234663852886e38)
  .atMost(3.4028234663852886e38)
  .describe('CVSS score')
  .configure({ ref: 'findingCVSSScore' })

export type FindingCVSSScore = typeof FindingCVSSScoreSchema.infer

export const FindingCVSSVectorSchema = type('string')
  .describe('CVSS vector')
  .configure({ ref: 'findingCVSSVector' })

export type FindingCVSSVector = typeof FindingCVSSVectorSchema.infer

export const FindingInsertionPointSchema = type(
  "'cookie' | 'header' | 'parameter' | 'arbitrary_url_param_name' | 'url_path_folder' | ''",
)
  .describe(
    'An insertion point is the place in the HTTP request where the\nmalicious payload is injected to exploit the vulnerability.\n  * cookie - Payload injected into the value of an HTTP cookie\n  * header - Payload injected into the header of an HTTP request\n  * parameter - Payload injected into the value of a query string\n  parameter\n  * arbitrary_url_param - Payload injected into the value of an\n  arbitrarily added query string parameter\n  * url_filename - Payload injected into the URL filename part\n  * url_folder - Payload injected into the URL folder part\n  * multipart_parameter - Payload is inserted into the value of a\n  parameter attribute within a multi-part message body (such as\n  the name of an uploaded file).\n  * <empty> - No payload to inject.\n',
  )
  .configure({ ref: 'findingInsertionPoint' })

export type FindingInsertionPoint = typeof FindingInsertionPointSchema.infer

export const MethodSchema = type("'GET' | 'OPTIONS' | 'POST' | 'PUT' | 'PATCH' | 'DELETE' | 'HEAD'")
  .describe('HTTP method')
  .configure({ ref: 'method' })

export type Method = typeof MethodSchema.infer

export const ReporterSchema = type({
  'email?': UserEmailSchema,
  'id?': UserIdSchema,
  'name?': UserNameSchema,
})
  .describe('Reporting user')
  .configure({ ref: 'Reporter' })

export type Reporter = typeof ReporterSchema.infer

export const RequestsSchema = type(type({ 'request?': 'string', 'response?': 'string' }))
  .array()
  .describe('Request response pairs that produced the finding')
  .configure({ ref: 'Requests' })

export type Requests = typeof RequestsSchema.infer

export const FindingSeveritySchema = type('10 | 20 | 30')
  .describe(
    'Severity, how serious the issue is considered:\n  * 10 - low\n  * 20 - medium\n  * 30 - high\n',
  )
  .configure({ ref: 'findingSeverity' })

export type FindingSeverity = typeof FindingSeveritySchema.infer

export const FindingStateSchema = type("'notfixed' | 'invalid' | 'accepted' | 'fixed'")
  .describe(
    'Finding state:\n  * notfixed - Issue can still be exploited\n  * invalid - Issue determined to be a false positive\n  * accepted - Issue will not be solved and the risk was accepted\n  * fixed - No problem here anymore\n',
  )
  .configure({ ref: 'findingState' })

export type FindingState = typeof FindingStateSchema.infer

export const FindingSchema = type({
  'assignee?': AssigneeSchema,
  'changed?': ChangedSchema,
  'changed_by?': ChangedBySchema,
  'comment?': type('string').describe('User comment left on the finding.'),
  'cvss_score?': FindingCVSSScoreSchema,
  'cvss_vector?': FindingCVSSVectorSchema,
  'definition?': DefinitionSchema,
  'evidence?': type('string').describe('Evidence for the finding.'),
  'extra?': type('string').describe('Extra data for the finding.'),
  'fix?': type('string').describe('Fix sugestion for the vulnerability and framework'),
  'id?': IdSchema,
  'insertion_point?': FindingInsertionPointSchema,
  'labels?': type('string[]').describe('User labels for the finding.'),
  'last_found?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date time of the last time the vulnerability was found.'),
  'method?': MethodSchema,
  'parameter?': type('string').describe('Vulnerable paramenter.'),
  'params?': type('string').describe('Request parameters'),
  'path?': type('string').describe('Finding path.'),
  'reporter?': ReporterSchema,
  'requests?': RequestsSchema,
  'scans?': type('string[]').describe('Scan ids where this finding was present.'),
  'severity?': FindingSeveritySchema,
  'state?': FindingStateSchema,
  'target?': TargetSimpleSchema,
  'url?': type('string').describe('Full finding URL'),
  'value?': type('string').describe('Value for parameter.'),
}).configure({ ref: 'Finding' })

export type Finding = typeof FindingSchema.infer

export const EventContentSchema = type(type(type(UserSchema).or(TargetSchema)).or(ScanSchema))
  .or(FindingSchema)
  .describe('Event object.')
  .configure({ ref: 'EventContent' })

export type EventContent = typeof EventContentSchema.infer

export const EventTypeSchema = type(
  "'user_created' | 'user_deleted' | 'target_created' | 'target_deleted' | 'target_verified' | 'target_verification_failed' | 'scan_started' | 'scan_canceled' | 'scan_completed' | 'scan_failed' | 'finding_detected' | 'finding_fixed'",
)
  .describe(
    'Event type:\n- `user_created` new user added to account\n- `user_deleted` user deleted from account\n- `target_created` new target added to account\n- `target_deleted` target deleted from account\n- `target_verified` target ownership verified\n- `target_verification_failed` target ownership verification failed\n- `scan_started` scan started on target\n- `scan_canceled` scan on target canceled\n- `scan_completed` scan finished with successfuly\n- `scan_failed` scan finished unsuccessfuly\n- `finding_detected` new finding detected (not found before)\n- `finding_fixed` finding was fixed\n',
  )
  .configure({ ref: 'eventType' })

export type EventType = typeof EventTypeSchema.infer

export const EventObjectTypeSchema = type("'user' | 'target' | 'scan' | 'finding'")
  .describe('Type of object in the event content.\n')
  .configure({ ref: 'eventObjectType' })

export type EventObjectType = typeof EventObjectTypeSchema.infer

export const EventOccurredAtSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)
  .describe('Date time of when the event occurred')
  .configure({ ref: 'eventOccurredAt' })

export type EventOccurredAt = typeof EventOccurredAtSchema.infer

export const WebhookApiVersionSchema = type("'v1'")
  .describe('API version for the webhook')
  .configure({ ref: 'webhookApiVersion' })

export type WebhookApiVersion = typeof WebhookApiVersionSchema.infer

export const WebhookCheckCertSchema = type('boolean')
  .describe('Verify webhook URL HTTPS certificate')
  .configure({ ref: 'webhookCheckCert' })

export type WebhookCheckCert = typeof WebhookCheckCertSchema.infer

export const WebhookURLSchema = type('string')
  .describe('URL to post events to (must be https)')
  .configure({ ref: 'webhookURL' })

export type WebhookURL = typeof WebhookURLSchema.infer

export const WebhookSchema = type({
  'api_version?': WebhookApiVersionSchema,
  'changed?': ChangedSchema,
  'changed_by?': ChangedBySchema,
  'check_cert?': WebhookCheckCertSchema,
  'created?': ChangedSchema,
  'created_by?': ChangedBySchema,
  'id?': IdSchema,
  'name?': NameSchema,
  url: WebhookURLSchema,
}).configure({ ref: 'Webhook' })

export type Webhook = typeof WebhookSchema.infer

export const WebhookListSchema = type(WebhookSchema).array().configure({ ref: 'WebhookList' })

export type WebhookList = typeof WebhookListSchema.infer

export const EventSchema = type({
  'content?': EventContentSchema,
  'event_type?': EventTypeSchema,
  'id?': IdSchema,
  'object_type?': EventObjectTypeSchema,
  'ocurred_at?': EventOccurredAtSchema,
  'webhooks?': WebhookListSchema,
}).configure({ ref: 'Event' })

export type Event = typeof EventSchema.infer

export const FindingBulkIdsSchema = type({
  ids: type('string[]').describe('Array of finding ids'),
}).configure({ ref: 'FindingBulkIds' })

export type FindingBulkIds = typeof FindingBulkIdsSchema.infer

export const FindingBulkRetestSchema = type(FindingBulkIdsSchema)
  .and(type({ 'scan_profile?': ScanProfileSchema }))
  .configure({ ref: 'FindingBulkRetest' })

export type FindingBulkRetest = typeof FindingBulkRetestSchema.infer

export const FindingUpdateSchema = type({
  'assignee?': AssigneeSchema,
  'changed?': ChangedSchema,
  'changed_by?': ChangedBySchema,
  'comment?': type('string').describe('User comment left on the finding.'),
  'cvss_score?': FindingCVSSScoreSchema,
  'cvss_vector?': FindingCVSSVectorSchema,
  'definition?': DefinitionSchema,
  'evidence?': type('string').describe('Evidence for the finding.'),
  'extra?': type('string').describe('Extra data for the finding.'),
  'fix?': type('string').describe('Fix sugestion for the vulnerability and framework'),
  'id?': IdSchema,
  'insertion_point?': FindingInsertionPointSchema,
  'labels?': type('string[]').describe('User labels for the finding.'),
  'last_found?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date time of the last time the vulnerability was found.'),
  'method?': MethodSchema,
  'parameter?': type('string').describe('Vulnerable paramenter.'),
  'params?': type('string').describe('Request parameters'),
  'path?': type('string').describe('Finding path.'),
  'reporter?': ReporterSchema,
  'requests?': RequestsSchema,
  'scans?': type('string[]').describe('Scan ids where this finding was present.'),
  'severity?': FindingSeveritySchema,
  'state?': FindingStateSchema,
  'target?': TargetSimpleSchema,
  'url?': type('string').describe('Full finding URL'),
  'value?': type('string').describe('Value for parameter.'),
}).configure({ ref: 'FindingUpdate' })

export type FindingUpdate = typeof FindingUpdateSchema.infer

export const FindingBulkUpdateSchema = type(FindingBulkIdsSchema)
  .and(FindingUpdateSchema)
  .configure({ ref: 'FindingBulkUpdate' })

export type FindingBulkUpdate = typeof FindingBulkUpdateSchema.infer

export const FrameworkSchema = type({
  'desc?': type('string').describe('Framework description'),
  'id?': IdSchema,
  'name?': IdSchema,
}).configure({ ref: 'Framework' })

export type Framework = typeof FrameworkSchema.infer

export const IntegrationFieldsSchema = type({
  'heroku?': 'boolean',
  'jira_cloud?': 'boolean',
  'jira_server?': 'boolean',
  'slack?': 'boolean',
}).configure({ ref: 'IntegrationFields' })

export type IntegrationFields = typeof IntegrationFieldsSchema.infer

export const IntegrationsSchema = type({
  'available?': IntegrationFieldsSchema,
  'installed?': IntegrationFieldsSchema,
})
  .describe('Available and installed integrations')
  .configure({ ref: 'Integrations' })

export type Integrations = typeof IntegrationsSchema.infer

export const AccountPlanIdSchema = type('string')
  .describe('Current plan id')
  .configure({ ref: 'accountPlanId' })

export type AccountPlanId = typeof AccountPlanIdSchema.infer

export const InvoiceSchema = type({
  'amount_due?': type('number.integer').describe('Amount remaining to pay in cents'),
  'amount_paid?': type('number.integer').describe('Amount already paid in cents'),
  'currency_code?': CurrencyCodeSchema,
  'discounts?': type(
    type({
      'amount?': type('number.integer').describe('Discounted amount in cents'),
      'description?': type('string').describe('Discount description'),
    }),
  ).array(),
  'line_items?': type(
    type({
      'amount?': type('number.integer').describe('Total amount in cents'),
      'description?': type('string').describe('Charge description'),
      'discount_amount?': type('number.integer').describe('Discount amount in cents'),
      'quantity?': type('number.integer').describe('Units charged'),
      'tax_amount?': type('number.integer').describe('Tax amount in cents'),
      'unit_amount?': type('number.integer').describe('Price per unit in cents'),
    }),
  ).array(),
  'plan?': type('string').describe('Plan name'),
  'plan_id?': AccountPlanIdSchema,
  'sub_total?': type('number.integer').describe('Price before taxes in cents'),
  'taxes?': type(
    type({
      'tax_amount?': type('number.integer').describe('Amount of tax in cents'),
      'tax_name?': type('string').describe('Name of applied tax'),
      'tax_rate?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('Tax rate'),
    }),
  ).array(),
  'total?': type('number.integer').describe('Price after taxes in cents'),
}).configure({ ref: 'Invoice' })

export type Invoice = typeof InvoiceSchema.infer

export const JiraIssueIdSchema = type('string')
  .describe('Jira issue id connected to this finding')
  .configure({ ref: 'jira_issue_id' })

export type JiraIssueId = typeof JiraIssueIdSchema.infer

export const JiraSelectiveSyncSchema = type('boolean')
  .describe('Selective sync active for this finding.')
  .configure({ ref: 'jira_selective_sync' })

export type JiraSelectiveSync = typeof JiraSelectiveSyncSchema.infer

export const JiraFindingSchema = type({
  'issue_id?': JiraIssueIdSchema,
  'selective_sync?': JiraSelectiveSyncSchema,
}).configure({ ref: 'JiraFinding' })

export type JiraFinding = typeof JiraFindingSchema.infer

export const JiraIssuePrioritySchema = type({
  'id?': type('string').describe('Jira issue priority id'),
  'name?': type('string').describe('Jira issue priority name'),
})
  .describe('Jira issue priority.')
  .configure({ ref: 'JiraIssuePriority' })

export type JiraIssuePriority = typeof JiraIssuePrioritySchema.infer

export const JiraIssueStatusSchema = type({
  'id?': type('string').describe('Jira issue status id'),
  'name?': type('string').describe('Jira issue status name'),
})
  .describe('Jira issue status.')
  .configure({ ref: 'JiraIssueStatus' })

export type JiraIssueStatus = typeof JiraIssueStatusSchema.infer

export const JiraIssueTypeSchema = type({
  'id?': type('string').describe('Jira issue type id'),
  'name?': type('string').describe('Jira issue type name'),
})
  .describe('Jira issue type.')
  .configure({ ref: 'JiraIssueType' })

export type JiraIssueType = typeof JiraIssueTypeSchema.infer

export const JiraProjectSchema = type({
  'id?': type('string').describe('Jira project id'),
  'name?': type('string').describe('Jira project name'),
})
  .describe('Jira project.')
  .configure({ ref: 'JiraProject' })

export type JiraProject = typeof JiraProjectSchema.infer

export const JiraAllowJiraSchema = type('boolean')
  .describe('Is this target allowed Jira integration.')
  .configure({ ref: 'jira_allow_jira' })

export type JiraAllowJira = typeof JiraAllowJiraSchema.infer

export const JiraAutoSyncSchema = type('boolean')
  .describe('Automatically synchronise all findings to Jira issues.')
  .configure({ ref: 'jira_auto_sync' })

export type JiraAutoSync = typeof JiraAutoSyncSchema.infer

export const JiraIssueTypeIdSchema = type('string')
  .describe('Id of the issue type to be created in Jira.')
  .configure({ ref: 'jira_issue_type_id' })

export type JiraIssueTypeId = typeof JiraIssueTypeIdSchema.infer

export const JiraPriorityMappingSchema = type({
  '10?': type('string').describe(
    'Id of the Jira priority that low severity findings should be mapped to.',
  ),
  '20?': type('string').describe(
    'Id of the Jira priority that medium severity findings should be mapped to.',
  ),
  '30?': type('string').describe(
    'Id of the Jira status that high severity findings should be mapped to.',
  ),
}).configure({ ref: 'jira_priority_mapping' })

export type JiraPriorityMapping = typeof JiraPriorityMappingSchema.infer

export const JiraProjectIdSchema = type('string')
  .describe('Id of the Jira project where issues for this target will be created.')
  .configure({ ref: 'jira_project_id' })

export type JiraProjectId = typeof JiraProjectIdSchema.infer

export const JiraStatusMappingSchema = type({
  'accepted?': type('string').describe(
    'Id of the Jira status that `accepted` findings should be mapped to.',
  ),
  'fixed?': type('string').describe(
    'Id of the Jira status that `fixed` findings should be mapped to.',
  ),
  'invalid?': type('string').describe(
    'Id of the Jira status that `invalid` findings should be mapped to.',
  ),
  'notfixed?': type('string').describe(
    'Id of the Jira status that `notfixed` findings should be mapped to.',
  ),
}).configure({ ref: 'jira_status_mapping' })

export type JiraStatusMapping = typeof JiraStatusMappingSchema.infer

export const JiraScopeSchema = type({
  'allow_jira?': JiraAllowJiraSchema,
  'auto_sync?': JiraAutoSyncSchema,
  'issue_type_id?': JiraIssueTypeIdSchema,
  'priority_mapping?': JiraPriorityMappingSchema,
  'project_id?': JiraProjectIdSchema,
  'status_mapping?': JiraStatusMappingSchema,
}).configure({ ref: 'JiraScope' })

export type JiraScope = typeof JiraScopeSchema.infer

export const KeySchema = type({
  'id?': IdSchema,
  'key?': TokenSchema,
  'name?': IdSchema,
}).configure({ ref: 'Key' })

export type Key = typeof KeySchema.infer

export const LabelSchema = type({ 'id?': IdSchema, 'name?': NameSchema }).configure({
  ref: 'Label',
})

export type Label = typeof LabelSchema.infer

export const UsernameSchema = type('string').configure({ ref: 'username' })

export type Username = typeof UsernameSchema.infer

export const LoginSchema = type({ password: PasswordSchema, username: UsernameSchema }).configure({
  ref: 'Login',
})

export type Login = typeof LoginSchema.infer

export const ScanDateTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)
  .describe('Date time of next scan')
  .configure({ ref: 'scanDateTime' })

export type ScanDateTime = typeof ScanDateTimeSchema.infer

export const RecurrenceSchema = type("'d' | 'w' | 'm' | 'q' | ''")
  .describe(
    "Scan recurrence:\n  * d - daily\n  * w - weekly\n  * m - monthly\n  * q - quarterly\n  * '' - no recurrence\n",
  )
  .configure({ ref: 'recurrence' })

export type Recurrence = typeof RecurrenceSchema.infer

export const ScheduledSchema = type({
  'changed?': ChangedSchema,
  'changed_by?': ChangedBySchema,
  'date_time?': ScanDateTimeSchema,
  'id?': type('string').describe('Scheduled object id'),
  'recurrence?': RecurrenceSchema,
  'target?': TargetSimpleSchema,
}).configure({ ref: 'Scheduled' })

export type Scheduled = typeof ScheduledSchema.infer

export const SlackSchema = type({
  'notify_finding_fixed?': type('boolean').describe('Notify of fixed findings.'),
  'notify_high_findings?': type('boolean').describe('Notify of new high severity findings.'),
  'notify_low_findings?': type('boolean').describe('Notify of new low severity findings.'),
  'notify_medium_findings?': type('boolean').describe('Notify of new medium severity findings.'),
  'notify_scan_completed?': type('boolean').describe('Notify of completed scans.'),
  'notify_scan_started?': type('boolean').describe('Notify of started scans.'),
  'webhook_url?': type('string').describe('Slack notification webhook url.'),
})
  .describe('Options for slack notifications')
  .configure({ ref: 'Slack' })

export type Slack = typeof SlackSchema.infer

export const CouponsSchema = type('string[]').describe('Coupon ids').configure({ ref: 'coupons' })

export type Coupons = typeof CouponsSchema.infer

export const TargetIdsSchema = type(IdSchema).array().configure({ ref: 'targetIds' })

export type TargetIds = typeof TargetIdsSchema.infer

export const SubscriptionSchema = type({
  'coupon_ids?': CouponsSchema,
  'plan_id?': AccountPlanIdSchema,
  'target_ids?': TargetIdsSchema,
}).configure({ ref: 'Subscription' })

export type Subscription = typeof SubscriptionSchema.infer

export const VulnerabilityDefinitionSchema = type({
  'changed?': ChangedSchema,
  'desc?': DescSchema,
  'id?': IdSchema,
  'name?': NameSchema,
}).configure({ ref: 'VulnerabilityDefinition' })

export type VulnerabilityDefinition = typeof VulnerabilityDefinitionSchema.infer

export const EmailTokenSchema = type('string')
  .describe('Reset token received in the user email')
  .configure({ ref: 'emailToken' })

export type EmailToken = typeof EmailTokenSchema.infer

export const PaginationCountSchema = type('number.integer')
  .describe('Number of objects in the response.')
  .configure({ ref: 'paginationCount' })

export type PaginationCount = typeof PaginationCountSchema.infer

export const PaginationLengthSchema = type('number.integer')
  .describe('Number of objects per page.')
  .configure({ ref: 'paginationLength' })

export type PaginationLength = typeof PaginationLengthSchema.infer

export const PaginationPageSchema = type('number.integer')
  .describe('Current page.')
  .configure({ ref: 'paginationPage' })

export type PaginationPage = typeof PaginationPageSchema.infer

export const PaginationPageTotalSchema = type('number.integer')
  .describe('Number of pages.')
  .configure({ ref: 'paginationPageTotal' })

export type PaginationPageTotal = typeof PaginationPageTotalSchema.infer

export const TokenBodySchema = type('string')
  .describe('Authentication token')
  .configure({ ref: 'tokenBody' })

export type TokenBody = typeof TokenBodySchema.infer

export const TtlSchema = type('number.integer')
  .describe('Token time to live in seconds')
  .configure({ ref: 'ttl' })

export type Ttl = typeof TtlSchema.infer

export const VerificationTypeSchema = type("'dns' | 'file'")
  .describe(
    'Type of verification:\n* dns - we look or a TXT record on the host you registered containing\n`Probely=<verification_token>`\n* file - on the root of the path you registered we look for a file\nnamed `<verification token>` containing `Probely`.\n',
  )
  .configure({ ref: 'verificationType' })

export type VerificationType = typeof VerificationTypeSchema.infer

export const AssigneeParamsSchema = resolver(
  type('unknown')
    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
    .to('string[]'),
)
export const FindingBulkReportParamsSchema = resolver(type('string'))
export const FindingSeverityParamsSchema = resolver(FindingSeveritySchema)
export const FindingStateParamsSchema = resolver(FindingStateSchema)
export const IdParamsSchema = resolver(IdSchema)
export const JiraIssueTypeIdParamsSchema = resolver(type('string'))
export const JiraProjectIdParamsSchema = resolver(type('string'))
export const LabelParamsSchema = resolver(
  type('unknown')
    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
    .to('string[]'),
)
export const OrderingParamsSchema = resolver(type('string'))
export const PageParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  }),
)
export const PageLengthParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  }),
)
export const ScanDateParamsSchema = resolver(
  type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
)
export const ScanIdParamsSchema = resolver(
  type('unknown')
    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
    .to('string[]'),
)
export const ScanStartedParamsSchema = resolver(
  type('unknown').pipe(
    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
    type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).array(),
  ),
)
export const ScanStatusParamsSchema = resolver(ScanStatusSchema)
export const SearchParamsSchema = resolver(type('string'))
export const TargetIdParamsSchema = resolver(IdSchema)

export const JwtAuthSecurityScheme = { bearerFormat: 'JWT', scheme: 'bearer', type: 'http' }

export const APIKeyRequestBody = {
  content: { 'application/json': { schema: resolver(APIKeySchema) } },
  required: true,
}
export const AssetRequestBody = {
  content: { 'application/json': { schema: resolver(AssetSchema) } },
  required: true,
}
export const BillingRequestBody = {
  content: { 'application/json': { schema: resolver(BillingSchema) } },
  required: true,
}
export const EmailRequestBody = {
  content: { 'application/json': { schema: resolver(type({ email: UsernameSchema })) } },
  required: true,
}
export const EmailTokenRequestBody = {
  content: { 'application/json': { schema: resolver(type({ token: EmailTokenSchema })) } },
  required: true,
}
export const FindingRequestBody = {
  content: { 'application/json': { schema: resolver(FindingUpdateSchema) } },
  required: true,
}
export const FindingBulkIdsRequestBody = {
  content: { 'application/json': { schema: resolver(FindingBulkIdsSchema) } },
  required: true,
}
export const FindingBulkRetestRequestBody = {
  content: { 'application/json': { schema: resolver(FindingBulkRetestSchema) } },
  required: true,
}
export const FindingBulkUpdateRequestBody = {
  content: { 'application/json': { schema: resolver(FindingBulkUpdateSchema) } },
  required: true,
}
export const JiraCloudFindingRequestBody = {
  content: { 'application/json': { schema: resolver(JiraFindingSchema) } },
  required: true,
}
export const JiraCloudScopeRequestBody = {
  content: { 'application/json': { schema: resolver(JiraScopeSchema) } },
  required: true,
}
export const JiraServerFindingRequestBody = {
  content: { 'application/json': { schema: resolver(JiraFindingSchema) } },
  required: true,
}
export const JiraServerScopeRequestBody = {
  content: { 'application/json': { schema: resolver(JiraScopeSchema) } },
  required: true,
}
export const LabelRequestBody = {
  content: { 'application/json': { schema: resolver(LabelSchema) } },
  required: true,
}
export const LoginRequestBody = {
  content: { 'application/json': { schema: resolver(LoginSchema) } },
  required: true,
}
export const PasswordChangeRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        type({
          confpassword: type(type('unknown').describe('New user password (confirmation)')).and(
            PasswordSchema,
          ),
          current_password: type(type('unknown').describe('Current user password')).and(
            PasswordSchema,
          ),
          password: type(type('unknown').describe('New user password')).and(PasswordSchema),
        }),
      ),
    },
  },
  required: true,
}
export const PasswordSetRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        type({
          confpassword: type(type('unknown').describe('New user password (confirmation)')).and(
            PasswordSchema,
          ),
          password: type(type('unknown').describe('New user password')).and(PasswordSchema),
          token: EmailTokenSchema,
        }),
      ),
    },
  },
  required: true,
}
export const ScanOptionsRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        type({
          'scan_profile?': type("'safe' | 'normal' | 'full' | 'lightning'").describe(
            "Override the target's `scan_profile`.\n",
          ),
        }),
      ),
    },
  },
  required: false,
}
export const ScheduledRequestBody = {
  content: {
    'application/json': {
      schema: resolver(type({ date_time: ScanDateTimeSchema, 'recurrence?': RecurrenceSchema })),
    },
  },
  required: true,
}
export const SiteRequestBody = {
  content: { 'application/json': { schema: resolver(SiteSchema) } },
  required: true,
}
export const SiteVerifyRequestBody = {
  content: { 'application/json': { schema: resolver(type({ type: VerificationTypeSchema })) } },
  required: true,
}
export const SlackRequestBody = {
  content: { 'application/json': { schema: resolver(SlackSchema) } },
  required: true,
}
export const SubscriptionRequestBody = {
  content: { 'application/json': { schema: resolver(SubscriptionSchema) } },
  required: true,
}
export const TargetRequestBody = {
  content: { 'application/json': { schema: resolver(TargetSchema) } },
  required: false,
}
export const TargetIdsRequestBody = {
  content: { 'application/json': { schema: resolver(TargetIdsSchema) } },
  required: true,
}
export const TokenRequestBody = {
  content: { 'application/json': { schema: resolver(type({ 'token?': TokenBodySchema })) } },
  required: true,
}
export const UserRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        type({
          email: UserEmailSchema,
          'is_admin?': UserIsAdminSchema,
          name: UserNameSchema,
          'title?': UserTitleSchema,
        }),
      ),
    },
  },
  required: true,
}
export const WebhookRequestBody = {
  content: { 'application/json': { schema: resolver(WebhookSchema) } },
  required: true,
}

export const APIKeyResponse = {
  content: { 'application/json': { schema: resolver(APIKeySchema) } },
  description: 'API Key object',
}
export const APIKeyListResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type({
          'count?': PaginationCountSchema,
          'length?': PaginationLengthSchema,
          'page?': PaginationPageSchema,
          'page_total?': PaginationPageTotalSchema,
          'results?': type(KeySchema).array().describe('API key objects'),
        }),
      ),
    },
  },
  description: 'API Key list',
}
export const AccountResponse = {
  content: { 'application/json': { schema: resolver(AccountSchema) } },
  description: 'Account data',
}
export const ActionResponse = {
  content: { 'application/json': { schema: resolver(ActionSchema) } },
  description: 'Required action to enable targets',
}
export const ActionsResponse = {
  content: { 'application/json': { schema: resolver(ActionsSchema) } },
  description: 'Available actions for targets',
}
export const ActivityResponse = {
  content: { 'application/json': { schema: resolver(type(ActivitySchema).array()) } },
  description: 'Finding activity log',
}
export const AssetResponse = {
  content: { 'application/json': { schema: resolver(AssetSchema) } },
  description: 'Asset object',
}
export const AssetListResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type({
          'count?': PaginationCountSchema,
          'length?': PaginationLengthSchema,
          'page?': PaginationPageSchema,
          'page_total?': PaginationPageTotalSchema,
          'results?': type(AssetSchema).array().describe('Asset objects.'),
        }),
      ),
    },
  },
  description: 'Asset list',
}
export const AverageFixTimeResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type({
          'results?': type({
            'high?': type('number.integer').describe(
              'Average fix time in seconds for high severity findings',
            ),
            'low?': type('number.integer').describe(
              'Average fix time in seconds for low severity findings',
            ),
            'medium?': type('number.integer').describe(
              'Average fix time in seconds for medium severity findings',
            ),
          }),
        }),
      ),
    },
  },
  description: 'Average fix time plot data',
}
export const BadRequestErrorResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type({
          '<field name>?': type(type('string').describe('Error message')).array(),
          'non_field_errors?': type(type('string').describe('Error message')).array(),
        }),
      ),
    },
  },
  description: 'Bad Request',
}
export const BadRequestErrorMessageResponse = {
  content: {
    'application/json': {
      schema: resolver(type({ 'error?': type('string').describe('Error message') })),
    },
  },
  description: 'Bad Request',
}
export const BillingResponse = {
  content: { 'application/json': { schema: resolver(BillingSchema) } },
  description: 'Billing information',
}
export const DatePageResponse = {
  content: {
    'application/json': {
      schema: resolver(type({ 'page?': type('number.integer').describe('Page number') })),
    },
  },
  description: 'Page number for supplied date',
}
export const EndpointCSVResponse = {
  content: { 'application/csv': { schema: resolver(type('File')) } },
  description: 'Endpoint list CSV file',
}
export const EventResponse = {
  content: { 'application/json': { schema: resolver(EventSchema) } },
  description: 'A Probely event',
}
export const EventListResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type({
          'count?': PaginationCountSchema,
          'length?': PaginationLengthSchema,
          'page?': PaginationPageSchema,
          'page_total?': PaginationPageTotalSchema,
          'results?': type(EventSchema).array().describe('Event objects'),
        }),
      ),
    },
  },
  description: 'Event list',
}
export const FindingResponse = {
  content: { 'application/json': { schema: resolver(FindingSchema) } },
  description: 'Finding object',
}
export const FindingListResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type({
          'count?': PaginationCountSchema,
          'length?': PaginationLengthSchema,
          'page?': PaginationPageSchema,
          'page_total?': PaginationPageTotalSchema,
          'results?': type(FindingSchema).array().describe('Finding objects.'),
        }),
      ),
    },
  },
  description: 'Finding list',
}
export const ForbiddenErrorResponse = {
  content: {
    'application/json': {
      schema: resolver(type({ 'detail?': type('string').describe('Error message.') })),
    },
  },
  description: 'Not allowed to perform operation',
}
export const FrameworkResponse = {
  content: { 'application/json': { schema: resolver(FrameworkSchema) } },
  description: 'Framework object',
}
export const FrameworkListResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type({
          'count?': PaginationCountSchema,
          'length?': PaginationLengthSchema,
          'page?': PaginationPageSchema,
          'page_total?': PaginationPageTotalSchema,
          'results?': type(FrameworkSchema).array().describe('Framework objects'),
        }),
      ),
    },
  },
  description: 'Framework list',
}
export const IntegrationsAccountResponse = {
  content: { 'application/json': { schema: resolver(IntegrationsSchema) } },
  description: 'Available and installed integrations in the account',
}
export const IntegrationsTargetResponse = {
  content: { 'application/json': { schema: resolver(IntegrationsSchema) } },
  description: 'Available and installed integrations for the target',
}
export const InternalServerErrorResponse = {
  content: { 'application/json': { schema: resolver(type({ 'detail?': 'string' })) } },
  description: 'Internal server error',
}
export const InvoiceResponse = {
  content: { 'application/json': { schema: resolver(InvoiceSchema) } },
  description: 'Charges',
}
export const JiraCloudFindingResponse = {
  content: { 'application/json': { schema: resolver(JiraFindingSchema) } },
  description: 'Jira Cloud Finding configuration',
}
export const JiraCloudScopeResponse = {
  content: { 'application/json': { schema: resolver(JiraScopeSchema) } },
  description: 'Jira Cloud Target configuration',
}
export const JiraIssuePriorityListResponse = {
  content: { 'application/json': { schema: resolver(type(JiraIssuePrioritySchema).array()) } },
  description: 'Jira issue priorities',
}
export const JiraIssueStatusListResponse = {
  content: { 'application/json': { schema: resolver(type(JiraIssueStatusSchema).array()) } },
  description: 'Jira issue statuses',
}
export const JiraIssueTypeListResponse = {
  content: { 'application/json': { schema: resolver(type(JiraIssueTypeSchema).array()) } },
  description: 'Jira issue types available in project',
}
export const JiraProjectListResponse = {
  content: { 'application/json': { schema: resolver(type(JiraProjectSchema).array()) } },
  description: 'Jira projects',
}
export const JiraServerFindingResponse = {
  content: { 'application/json': { schema: resolver(JiraFindingSchema) } },
  description: 'Jira Server finding configuration',
}
export const JiraServerScopeResponse = {
  content: { 'application/json': { schema: resolver(JiraScopeSchema) } },
  description: 'Jira Server target configuration',
}
export const LabelResponse = {
  content: { 'application/json': { schema: resolver(LabelSchema) } },
  description: 'Label object',
}
export const LabelListResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type({
          'count?': PaginationCountSchema,
          'length?': PaginationLengthSchema,
          'page?': PaginationPageSchema,
          'page_total?': PaginationPageTotalSchema,
          'results?': type(LabelSchema).array().describe('label objects.'),
        }),
      ),
    },
  },
  description: 'Label list',
}
export const NeedsAttentionPieResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type({
          '0?': type({
            '0?': type('string').describe('needing attention'),
            '1?': type('number.integer').describe('Number of targets'),
            '2?': type('string').describe('needs_atention'),
          }).describe(
            'These are arrays, they are being displayed as objects with numerical indexes due to limitations of the framework.\n',
          ),
          '1?': type({
            '0?': type('string').describe('no issues found'),
            '1?': type('number.integer').describe('Number of targets'),
            '2?': type('string').describe('no_issues_found'),
          }).describe(
            'These are arrays, they are being displayed as objects with numerical indexes due to limitations of the framework.\n',
          ),
        }),
      ),
    },
  },
  description: 'Success',
}
export const NeedsAttentionTopResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type(
          type({
            'highs?': type('number.integer').describe('Number of high severity findings'),
            'id?': type('string').describe('Target id'),
            'lows?': type('number.integer').describe('Number of low severity findings'),
            'mediums?': type('number.integer').describe('Number of medium severity findings'),
            'name?': type('string').describe('Name'),
            'url?': type('string').describe("Target's site URL"),
          }),
        ).array(),
      ),
    },
  },
  description: 'Success',
}
export const NoContentResponse = { description: 'Success' }
export const NotFoundErrorResponse = {
  content: {
    'application/json': {
      schema: resolver(type({ 'detail?': type('string').describe('Not found.') })),
    },
  },
  description: 'Not found',
}
export const PlanListResponse = {
  content: { 'application/json': { schema: resolver(type(PlanSchema).array()) } },
  description: 'Plan list',
}
export const ReportResponse = {
  content: { 'application/pdf': { schema: resolver(type('File')) } },
  description: 'Scan report PDF',
}
export const RiskTrendResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type(
          type({
            '0?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('Date time'),
            '1?': type('number.integer').describe('Risk score'),
          }),
        ).array(),
      ),
    },
  },
  description: 'Risk trend plot data',
}
export const ScanResponse = {
  content: { 'application/json': { schema: resolver(ScanSchema) } },
  description: 'Scan object',
}
export const ScanDatesResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        )
          .array()
          .describe('Dates for which there are scans'),
      ),
    },
  },
  description: 'Dates for which there are scans',
}
export const ScanListResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type({
          'count?': PaginationCountSchema,
          'length?': PaginationLengthSchema,
          'page?': PaginationPageSchema,
          'page_total?': PaginationPageTotalSchema,
          'results?': type(ScanSchema).array().describe('Scan objects'),
        }),
      ),
    },
  },
  description: 'Scan list',
}
export const ScheduledResponse = {
  content: { 'application/json': { schema: resolver(ScheduledSchema) } },
  description: 'Scheduled scan object',
}
export const ScheduledArrayResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type({ 'results?': type(ScheduledSchema).array().describe('Scheduled scan objects') }),
      ),
    },
  },
  description: 'Next scheduled scans',
}
export const ScheduledListResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type({
          'count?': PaginationCountSchema,
          'length?': PaginationLengthSchema,
          'page?': PaginationPageSchema,
          'page_total?': PaginationPageTotalSchema,
          'results?': type(ScheduledSchema).array().describe('Scheduled scan objects'),
        }),
      ),
    },
  },
  description: 'Scheduled scan list',
}
export const SeverityTrendResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type({
          'results?': type({
            'high?': type(
              type({
                '0?': type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ).describe('Date time'),
                '1?': type('number.integer').describe('Risk score'),
              }),
            ).array(),
            'low?': type(
              type({
                '0?': type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ).describe('Date time'),
                '1?': type('number.integer').describe('Risk score'),
              }),
            ).array(),
            'medium?': type(
              type({
                '0?': type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ).describe('Date time'),
                '1?': type('number.integer').describe('Risk score'),
              }),
            ).array(),
          }),
          'step?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe(''),
        }),
      ),
    },
  },
  description: 'Severity trend plot data',
}
export const SiteResponse = {
  content: { 'application/json': { schema: resolver(SiteSchema) } },
  description: 'Site object',
}
export const SlackResponse = {
  content: { 'application/json': { schema: resolver(SlackSchema) } },
  description: 'Slack integration',
}
export const SuccessResponse = { description: 'Success' }
export const SuccessMessageResponse = {
  content: {
    'application/json': {
      schema: resolver(type({ 'message?': type('string').describe('Message') })),
    },
  },
  description: 'Success',
}
export const TargetResponse = {
  content: { 'application/json': { schema: resolver(TargetSchema) } },
  description: 'Target object',
}
export const TargetIdsResponse = {
  content: { 'application/json': { schema: resolver(TargetIdsSchema) } },
  description: 'Target id list',
}
export const TargetListResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type({
          'length?': PaginationLengthSchema,
          'page?': PaginationPageSchema,
          'page_total?': PaginationPageTotalSchema,
          'pagination_count?': PaginationCountSchema,
          'results?': type(TargetSchema).array().describe('Target objects'),
        }),
      ),
    },
  },
  description: 'List of targets',
}
export const TokenResponse = {
  content: {
    'application/json': { schema: resolver(type({ 'token?': TokenSchema, 'ttl?': TtlSchema })) },
  },
  description: 'Token and respective time to live',
}
export const TopVulnsResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type(
          type({
            '0?': type('string').describe('Vulnerability name'),
            '1?': type('string').describe('Vulnerability count'),
          }),
        ).array(),
      ),
    },
  },
  description: 'Top vulnerabilities plot data',
}
export const UnauthorizedErrorResponse = {
  content: { 'application/json': { schema: resolver(type({ 'detail?': 'string' })) } },
  description: 'Access token is missing or invalid',
}
export const UserResponse = {
  content: { 'application/json': { schema: resolver(UserSchema) } },
  description: 'User object',
}
export const UserListResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type({
          'count?': PaginationCountSchema,
          'length?': PaginationLengthSchema,
          'page?': PaginationPageSchema,
          'page_total?': PaginationPageTotalSchema,
          'results?': type(UserSchema).array().describe('User objects'),
        }),
      ),
    },
  },
  description: 'User list',
}
export const VulnerabilityDefinitionResponse = {
  content: { 'application/json': { schema: resolver(VulnerabilityDefinitionSchema) } },
  description: 'Vulnerability definition object',
}
export const VulnerabilityDefinitionListResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type({
          'count?': PaginationCountSchema,
          'length?': PaginationLengthSchema,
          'page?': PaginationPageSchema,
          'page_total?': PaginationPageTotalSchema,
          'results?': type(VulnerabilityDefinitionSchema)
            .array()
            .describe('Vulnerability definition objects.'),
        }),
      ),
    },
  },
  description: 'Vulnerability defitions list',
}
export const WebhookResponse = {
  content: { 'application/json': { schema: resolver(WebhookSchema) } },
  description: 'Webhooks',
}
export const WebhookListResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type({
          'count?': PaginationCountSchema,
          'length?': PaginationLengthSchema,
          'page?': PaginationPageSchema,
          'page_total?': PaginationPageTotalSchema,
          'results?': type(WebhookSchema).array().describe('Webhook objects'),
        }),
      ),
    },
  },
  description: 'Webhook list',
}
