import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const IdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('Object id.'),
    v.metadata({ examples: ['jMXUw-BE_2vd'], readOnly: true }),
  ),
  v.metadata({ ref: 'id' }),
)

export type Id = v.InferOutput<typeof IdSchema>

export const TokenSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('Authentication token'),
    v.metadata({
      examples: [
        'eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJqdGkiOiJKR3ZRSTkzSTJhc0oiLCJ0ZW5hbnQiOiJwcm9iZWx5IiwidXNlcm5hbWUiOiJxd2VAZGVmbnVsbC5ldSJ9.7KtUn-Oy8aevOCv2lAnDroAJojLXmm7m2A4CX5cjwAk',
      ],
      readOnly: true,
    }),
  ),
  v.metadata({ ref: 'token' }),
)

export type Token = v.InferOutput<typeof TokenSchema>

export const NameSchema = v.pipe(
  v.pipe(
    v.optional(v.string(), ''),
    v.description('Custom name for the resource'),
    v.metadata({ examples: ['Object name'] }),
  ),
  v.metadata({ ref: 'name' }),
)

export type Name = v.InferOutput<typeof NameSchema>

export const APIKeySchema = v.pipe(
  v.pipe(
    v.partial(v.object({ id: IdSchema, key: TokenSchema, name: NameSchema })),
    v.description('API Key object'),
  ),
  v.metadata({ ref: 'APIKey' }),
)

export type APIKey = v.InferOutput<typeof APIKeySchema>

export const AccountAutoCollectionSchema = v.pipe(
  v.pipe(
    v.picklist(['on', 'off']),
    v.description('Collection for the next billing period is autommatic/manual'),
    v.metadata({ examples: ['on'], readOnly: true }),
  ),
  v.metadata({ ref: 'accountAutoCollection' }),
)

export type AccountAutoCollection = v.InferOutput<typeof AccountAutoCollectionSchema>

export const AccountBalanceSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Account balance in cents'),
    v.metadata({ examples: [0] }),
  ),
  v.metadata({ ref: 'accountBalance' }),
)

export type AccountBalance = v.InferOutput<typeof AccountBalanceSchema>

export const CurrencyCodeSchema = v.pipe(
  v.pipe(v.string(), v.description('3 letter currency code'), v.metadata({ examples: ['EUR'] })),
  v.metadata({ ref: 'currencyCode' }),
)

export type CurrencyCode = v.InferOutput<typeof CurrencyCodeSchema>

export const FreeTargetQuantitySchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Number of free targets'),
    v.metadata({ examples: [3] }),
  ),
  v.metadata({ ref: 'freeTargetQuantity' }),
)

export type FreeTargetQuantity = v.InferOutput<typeof FreeTargetQuantitySchema>

export const HasUsedTrialSchema = v.pipe(
  v.pipe(
    v.boolean(),
    v.description("Has account used up it's trial"),
    v.metadata({ examples: [true] }),
  ),
  v.metadata({ ref: 'hasUsedTrial' }),
)

export type HasUsedTrial = v.InferOutput<typeof HasUsedTrialSchema>

export const AccountNextBillingAtSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    v.description('Date of next billing'),
    v.metadata({ examples: ['2018-01-31T16:32:17.238553Z'], readOnly: true }),
  ),
  v.metadata({ ref: 'accountNextBillingAt' }),
)

export type AccountNextBillingAt = v.InferOutput<typeof AccountNextBillingAtSchema>

export const PlanAllowedScanProfilesSchema = v.pipe(
  v.pipe(
    v.array(v.pipe(v.string(), v.metadata({ examples: ['normal'] }))),
    v.description('List of scan profiles allowed by the plan'),
  ),
  v.metadata({ ref: 'planAllowedScanProfiles' }),
)

export type PlanAllowedScanProfiles = v.InferOutput<typeof PlanAllowedScanProfilesSchema>

export const PlanChargeModelSchema = v.pipe(
  v.pipe(
    v.picklist(['per_unit', 'flat_fee']),
    v.description(
      '* per_unit - each target is paid independently\n* flat_fee - targets are paid as a pool\n',
    ),
    v.metadata({ examples: ['per_unit'], readOnly: true }),
  ),
  v.metadata({ ref: 'planChargeModel' }),
)

export type PlanChargeModel = v.InferOutput<typeof PlanChargeModelSchema>

export const DescSchema = v.pipe(
  v.pipe(
    v.optional(v.string(), ''),
    v.description('Custom description for the resource'),
    v.metadata({ examples: ['Object description'] }),
  ),
  v.metadata({ ref: 'desc' }),
)

export type Desc = v.InferOutput<typeof DescSchema>

export const PlanIsTrialSchema = v.pipe(
  v.pipe(v.boolean(), v.description('Is this a trial plan'), v.metadata({ examples: [false] })),
  v.metadata({ ref: 'planIsTrial' }),
)

export type PlanIsTrial = v.InferOutput<typeof PlanIsTrialSchema>

export const BillingPeriodSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('Number of of period unit between charges'),
    v.metadata({ examples: [1] }),
  ),
  v.metadata({ ref: 'billingPeriod' }),
)

export type BillingPeriod = v.InferOutput<typeof BillingPeriodSchema>

export const BillingPeriodUnitSchema = v.pipe(
  v.pipe(v.picklist(['month', 'year']), v.description('Unit of billing period')),
  v.metadata({ ref: 'billingPeriodUnit' }),
)

export type BillingPeriodUnit = v.InferOutput<typeof BillingPeriodUnitSchema>

export const PriceSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Price in cents'),
    v.metadata({ examples: [5000] }),
  ),
  v.metadata({ ref: 'price' }),
)

export type Price = v.InferOutput<typeof PriceSchema>

export const PlanSchema = v.pipe(
  v.partial(
    v.object({
      allowed_scan_profiles: PlanAllowedScanProfilesSchema,
      charge_model: PlanChargeModelSchema,
      currency_code: CurrencyCodeSchema,
      description: DescSchema,
      id: IdSchema,
      is_trial: PlanIsTrialSchema,
      name: NameSchema,
      period: BillingPeriodSchema,
      period_unit: BillingPeriodUnitSchema,
      price: PriceSchema,
    }),
  ),
  v.metadata({ ref: 'Plan' }),
)

export type Plan = v.InferOutput<typeof PlanSchema>

export const PlanTargetQuantitySchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Number of subscribed targets'),
    v.metadata({ examples: [3] }),
  ),
  v.metadata({ ref: 'planTargetQuantity' }),
)

export type PlanTargetQuantity = v.InferOutput<typeof PlanTargetQuantitySchema>

export const PoolSizeSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Maximum number of subscribed target for pool plans'),
    v.metadata({ examples: [5] }),
  ),
  v.metadata({ ref: 'poolSize' }),
)

export type PoolSize = v.InferOutput<typeof PoolSizeSchema>

export const AccountStatusSchema = v.pipe(
  v.pipe(
    v.picklist(['active', 'trial_ended', 'canceled']),
    v.description(
      '* active - active subscription, either trial or paying\n* trial_ended - trial ended and subscription was discontinued\n* canceled - subscription canceled\n',
    ),
    v.metadata({ examples: ['active'], readOnly: true }),
  ),
  v.metadata({ ref: 'accountStatus' }),
)

export type AccountStatus = v.InferOutput<typeof AccountStatusSchema>

export const TrialEndSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Trial termination date'),
    v.metadata({ examples: ['2018-01-31T16:32:52.226652Z'] }),
  ),
  v.metadata({ ref: 'trialEnd' }),
)

export type TrialEnd = v.InferOutput<typeof TrialEndSchema>

export const AccountSchema = v.pipe(
  v.partial(
    v.object({
      auto_collection: AccountAutoCollectionSchema,
      balance: AccountBalanceSchema,
      balance_currency_code: CurrencyCodeSchema,
      free_target_quantity: FreeTargetQuantitySchema,
      has_used_trial: HasUsedTrialSchema,
      heroku: v.pipe(v.boolean(), v.description('Heroku accounts (for future use)')),
      next_billing_at: AccountNextBillingAtSchema,
      plan: PlanSchema,
      plan_target_quantity: PlanTargetQuantitySchema,
      pool_size: PoolSizeSchema,
      status: AccountStatusSchema,
      trialEnd: TrialEndSchema,
    }),
  ),
  v.metadata({ ref: 'Account' }),
)

export type Account = v.InferOutput<typeof AccountSchema>

export const ActionSchema = v.pipe(
  v.partial(
    v.object({
      action: v.pipe(
        v.union([v.null(), v.literal('trial'), v.literal('plan'), v.literal('subscribe')]),
        v.description(
          'Action to enable targets:\n* null - no action required\n* trial - start a trial\n* plan - select a plan to subscribe\n* subscribe - add target to subscribed plan\n',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'Action' }),
)

export type Action = v.InferOutput<typeof ActionSchema>

export const ActionsSchema = v.pipe(
  v.array(
    v.partial(
      v.object({
        action: v.pipe(
          v.picklist([
            'edit',
            'delete',
            'trial',
            'plan',
            'subscribe',
            'unsubscribe',
            'archive',
            'activate',
          ]),
          v.description(
            'Actions are:\n* edit - edit target\n* delete - delete target\n* trial - start a trial with this target\n* plan - select a subscipition plan with this target\n* subscribe - add target to subscribed plan\n* unsubscribe - remove target from subscription\n* archive - archive target\n* activate - unarchive target\n',
          ),
        ),
        label: v.pipe(v.string(), v.description('Label or the action')),
      }),
    ),
  ),
  v.metadata({ ref: 'Actions' }),
)

export type Actions = v.InferOutput<typeof ActionsSchema>

export const ChangedSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Date time of the last change'),
    v.metadata({ examples: ['2018-01-31T16:32:17.238553Z'], readOnly: true }),
  ),
  v.metadata({ ref: 'changed' }),
)

export type Changed = v.InferOutput<typeof ChangedSchema>

export const UserEmailSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      "User's email (changing this resets the user's password and revokes existing tokens)",
    ),
    v.metadata({ examples: ['example@probely.com'] }),
  ),
  v.metadata({ ref: 'userEmail' }),
)

export type UserEmail = v.InferOutput<typeof UserEmailSchema>

export const UserIdSchema = v.pipe(
  v.pipe(v.string(), v.description("User's id"), v.metadata({ examples: ['jMXUw-BE_2vd'] })),
  v.metadata({ ref: 'userId' }),
)

export type UserId = v.InferOutput<typeof UserIdSchema>

export const UserNameSchema = v.pipe(
  v.pipe(v.string(), v.description("User's name"), v.metadata({ examples: ['Henrique Cimento'] })),
  v.metadata({ ref: 'userName' }),
)

export type UserName = v.InferOutput<typeof UserNameSchema>

export const ChangedBySchema = v.pipe(
  v.pipe(
    v.partial(v.object({ email: UserEmailSchema, id: UserIdSchema, name: UserNameSchema })),
    v.description('User that last modified the object'),
    v.metadata({ readOnly: true }),
  ),
  v.metadata({ ref: 'ChangedBy' }),
)

export type ChangedBy = v.InferOutput<typeof ChangedBySchema>

export const ActivitySchema = v.pipe(
  v.partial(
    v.object({
      change: v.pipe(
        v.union([
          v.literal('created'),
          v.literal('comment'),
          v.literal('found'),
          v.literal('changed'),
        ]),
        v.description(
          'Type of change:\n  * created - First time the issue is found\n  * comment - User left a comment in the timeline\n  * found - Found again in a later scan\n  * changed - One of the parameters of the finding was changed\n   (e.g. severity)\n',
        ),
      ),
      changed: ChangedSchema,
      changed_by: ChangedBySchema,
      field: v.pipe(v.string(), v.description('Field that was changed')),
      old_value: v.pipe(v.string(), v.description('Previous value')),
      value: v.pipe(v.string(), v.description('New value')),
    }),
  ),
  v.metadata({ ref: 'Activity' }),
)

export type Activity = v.InferOutput<typeof ActivitySchema>

export const CookiesSchema = v.pipe(
  v.pipe(
    v.array(
      v.partial(
        v.object({
          name: v.pipe(
            v.string(),
            v.description('Cookie name.'),
            v.metadata({ examples: ['cookie_1'] }),
          ),
          value: v.pipe(
            v.string(),
            v.description('Cookie value.'),
            v.metadata({ examples: ['cookie_value'] }),
          ),
        }),
      ),
    ),
    v.description('Custom cookies name/value pairs'),
  ),
  v.metadata({ ref: 'Cookies' }),
)

export type Cookies = v.InferOutput<typeof CookiesSchema>

export const HeadersSchema = v.pipe(
  v.pipe(
    v.array(
      v.partial(
        v.object({
          name: v.pipe(
            v.string(),
            v.description('Header name.'),
            v.metadata({ examples: ['X-Custom-Header'] }),
          ),
          value: v.pipe(
            v.string(),
            v.description('Header value.'),
            v.metadata({ examples: ['XXXXX'] }),
          ),
        }),
      ),
    ),
    v.description('Custom headers name value pairs'),
  ),
  v.metadata({ ref: 'Headers' }),
)

export type Headers = v.InferOutput<typeof HeadersSchema>

export const HostSchema = v.pipe(
  v.pipe(v.string(), v.description('Fully qualified hostname')),
  v.metadata({ ref: 'host' }),
)

export type Host = v.InferOutput<typeof HostSchema>

export const IncludeSchema = v.pipe(
  v.pipe(v.boolean(), v.description('Use this asset in scans.')),
  v.metadata({ ref: 'include' }),
)

export type Include = v.InferOutput<typeof IncludeSchema>

export const FrameworkNamesSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('Framework/Software name.'),
    v.metadata({ examples: ['nginx'] }),
  ),
  v.metadata({ ref: 'frameworkNames' }),
)

export type FrameworkNames = v.InferOutput<typeof FrameworkNamesSchema>

export const StackSchema = v.pipe(
  v.pipe(
    v.array(FrameworkNamesSchema),
    v.description('List of frameworks detected on this resource'),
    v.metadata({ readOnly: true }),
  ),
  v.metadata({ ref: 'Stack' }),
)

export type Stack = v.InferOutput<typeof StackSchema>

export const VerificationDateSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Verification date time'),
    v.metadata({ examples: ['2018-01-31T16:32:52.226652Z'], readOnly: true }),
  ),
  v.metadata({ ref: 'verificationDate' }),
)

export type VerificationDate = v.InferOutput<typeof VerificationDateSchema>

export const VerificationLastErrorSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('Reason for last verification failure.'),
    v.metadata({ readOnly: true }),
  ),
  v.metadata({ ref: 'verificationLastError' }),
)

export type VerificationLastError = v.InferOutput<typeof VerificationLastErrorSchema>

export const VerificationMethodSchema = v.pipe(
  v.pipe(
    v.picklist(['dns', 'file']),
    v.description(
      'Type of verification:\n* dns - we look or a TXT record on the host you registered containing\n`Probely=<verification_token>`\n* file - on the root of the path you registered we look for a file\nnamed `<verification token>` containing `Probely`.\n',
    ),
    v.metadata({ readOnly: true }),
  ),
  v.metadata({ ref: 'verificationMethod' }),
)

export type VerificationMethod = v.InferOutput<typeof VerificationMethodSchema>

export const VerificationTokenSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('Token used to verify'),
    v.metadata({ examples: ['a38351cb-ede8-4dc8-9366-80d3a7042d9a'], readOnly: true }),
  ),
  v.metadata({ ref: 'verificationToken' }),
)

export type VerificationToken = v.InferOutput<typeof VerificationTokenSchema>

export const VerifiedSchema = v.pipe(
  v.pipe(
    v.optional(v.boolean(), false),
    v.description('Has resource ownership been verified'),
    v.metadata({ readOnly: true }),
  ),
  v.metadata({ ref: 'verified' }),
)

export type Verified = v.InferOutput<typeof VerifiedSchema>

export const AssetSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        changed: ChangedSchema,
        changed_by: ChangedBySchema,
        cookies: CookiesSchema,
        desc: DescSchema,
        headers: HeadersSchema,
        host: HostSchema,
        id: IdSchema,
        include: IncludeSchema,
        name: NameSchema,
        stack: StackSchema,
        verification_date: VerificationDateSchema,
        verification_last_error: VerificationLastErrorSchema,
        verification_method: VerificationMethodSchema,
        verification_token: VerificationTokenSchema,
        verified: VerifiedSchema,
      }),
    ),
    v.description('Secondary domain of a target'),
  ),
  v.metadata({ ref: 'Asset' }),
)

export type Asset = v.InferOutput<typeof AssetSchema>

export const AssigneeSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ email: UserEmailSchema, id: UserIdSchema, name: UserNameSchema })),
    v.description('Assigned user'),
  ),
  v.metadata({ ref: 'Assignee' }),
)

export type Assignee = v.InferOutput<typeof AssigneeSchema>

export const PasswordSchema = v.pipe(
  v.pipe(v.string(), v.metadata({ examples: ['dolphins'] })),
  v.metadata({ ref: 'password' }),
)

export type Password = v.InferOutput<typeof PasswordSchema>

export const BasicAuthUsernameSchema = v.pipe(
  v.pipe(v.string(), v.description('Username'), v.metadata({ examples: ['probely'] })),
  v.metadata({ ref: 'basicAuthUsername' }),
)

export type BasicAuthUsername = v.InferOutput<typeof BasicAuthUsernameSchema>

export const BasicAuthSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ password: PasswordSchema, username: BasicAuthUsernameSchema })),
    v.description('Basic authentication credentials'),
  ),
  v.metadata({ ref: 'BasicAuth' }),
)

export type BasicAuth = v.InferOutput<typeof BasicAuthSchema>

export const AddressSchema = v.pipe(
  v.pipe(v.string(), v.description('Address')),
  v.metadata({ ref: 'address' }),
)

export type Address = v.InferOutput<typeof AddressSchema>

export const CitySchema = v.pipe(
  v.pipe(v.string(), v.description('City'), v.metadata({ examples: ['Munich'] })),
  v.metadata({ ref: 'city' }),
)

export type City = v.InferOutput<typeof CitySchema>

export const CountrySchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('ISO 3166 alpha-2 country code'),
    v.metadata({ examples: ['DE'] }),
  ),
  v.metadata({ ref: 'country' }),
)

export type Country = v.InferOutput<typeof CountrySchema>

export const EmailSchema = v.pipe(
  v.pipe(v.string(), v.description('Contact email')),
  v.metadata({ ref: 'email' }),
)

export type Email = v.InferOutput<typeof EmailSchema>

export const FirstNameSchema = v.pipe(
  v.pipe(v.string(), v.description('First name')),
  v.metadata({ ref: 'firstName' }),
)

export type FirstName = v.InferOutput<typeof FirstNameSchema>

export const LastNameSchema = v.pipe(
  v.pipe(v.string(), v.description('Last name')),
  v.metadata({ ref: 'lastName' }),
)

export type LastName = v.InferOutput<typeof LastNameSchema>

export const RegistrationNumberSchema = v.pipe(
  v.pipe(v.string(), v.description('Company registration number')),
  v.metadata({ ref: 'registrationNumber' }),
)

export type RegistrationNumber = v.InferOutput<typeof RegistrationNumberSchema>

export const VatSchema = v.pipe(
  v.pipe(v.string(), v.description('Company VAT registration number')),
  v.metadata({ ref: 'vat' }),
)

export type Vat = v.InferOutput<typeof VatSchema>

export const ZipCodeSchema = v.pipe(
  v.pipe(v.string(), v.description('Address ZIP code')),
  v.metadata({ ref: 'zipCode' }),
)

export type ZipCode = v.InferOutput<typeof ZipCodeSchema>

export const BillingSchema = v.pipe(
  v.object({
    address: AddressSchema,
    city: CitySchema,
    country: CountrySchema,
    email: EmailSchema,
    first_name: FirstNameSchema,
    last_name: LastNameSchema,
    other: v.optional(v.pipe(v.string(), v.description('Extra data'))),
    reg_number: v.optional(RegistrationNumberSchema),
    vat_number: VatSchema,
    zip: ZipCodeSchema,
  }),
  v.metadata({ ref: 'Billing' }),
)

export type Billing = v.InferOutput<typeof BillingSchema>

export const CreatedBySchema = v.pipe(
  v.pipe(
    v.partial(v.object({ email: UserEmailSchema, id: UserIdSchema, name: UserNameSchema })),
    v.description('User that created the object'),
    v.metadata({ readOnly: true }),
  ),
  v.metadata({ ref: 'CreatedBy' }),
)

export type CreatedBy = v.InferOutput<typeof CreatedBySchema>

export const DefinitionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        desc: v.pipe(v.string(), v.description('Vulnerability definition description.')),
        id: v.pipe(v.string(), v.description('Vulnerability definition id.')),
        name: v.pipe(v.string(), v.description('Vulnerability definition name.')),
      }),
    ),
    v.metadata({ readOnly: true }),
  ),
  v.metadata({ ref: 'Definition' }),
)

export type Definition = v.InferOutput<typeof DefinitionSchema>

export const UserIsActiveSchema = v.pipe(
  v.pipe(v.boolean(), v.description('Deleted users are marked as not active')),
  v.metadata({ ref: 'userIsActive' }),
)

export type UserIsActive = v.InferOutput<typeof UserIsActiveSchema>

export const UserIsAdminSchema = v.pipe(
  v.pipe(v.boolean(), v.description('Account admin'), v.metadata({ readOnly: true })),
  v.metadata({ ref: 'userIsAdmin' }),
)

export type UserIsAdmin = v.InferOutput<typeof UserIsAdminSchema>

export const UserIsBillingAdminSchema = v.pipe(
  v.pipe(v.boolean(), v.description('Billing contact for the account')),
  v.metadata({ ref: 'userIsBillingAdmin' }),
)

export type UserIsBillingAdmin = v.InferOutput<typeof UserIsBillingAdminSchema>

export const UserTitleSchema = v.pipe(
  v.picklist(['ceo', 'cto', 'cso', 'seceng', 'dev', 'devop', 'manager', 'other']),
  v.metadata({ ref: 'userTitle' }),
)

export type UserTitle = v.InferOutput<typeof UserTitleSchema>

export const UserSchema = v.pipe(
  v.partial(
    v.object({
      changed: ChangedSchema,
      changed_by: ChangedBySchema,
      email: UserEmailSchema,
      id: IdSchema,
      is_active: UserIsActiveSchema,
      is_admin: UserIsAdminSchema,
      is_billing_admin: UserIsBillingAdminSchema,
      name: UserNameSchema,
      title: UserTitleSchema,
    }),
  ),
  v.metadata({ ref: 'User' }),
)

export type User = v.InferOutput<typeof UserSchema>

export const ScanProfileSchema = v.pipe(
  v.pipe(
    v.optional(v.picklist(['safe', 'normal', 'full', 'lightning']), 'normal'),
    v.description(
      "* lightning - fast simple scan\n* normal - default profile\n* full - does everything the default profile does and adds boolean based\nSQL injection tests\n* safe - doesn't use any content changing methods (no POST, DELETE, etc)\nand tries fewer payloads for SQL injection tests\n",
    ),
    v.metadata({ examples: ['normal'] }),
  ),
  v.metadata({ ref: 'scanProfile' }),
)

export type ScanProfile = v.InferOutput<typeof ScanProfileSchema>

export const ConnectedTargetSchema = v.pipe(
  v.pipe(v.string(), v.description('Id of the connected target in a multi-environment targets.\n')),
  v.metadata({ ref: 'connectedTarget' }),
)

export type ConnectedTarget = v.InferOutput<typeof ConnectedTargetSchema>

export const EnabledSchema = v.pipe(
  v.pipe(
    v.boolean(),
    v.description(
      "Certain operations (e.g. changing a target's `type`) may require going through billing. Until the change is reverted or the billing is settled.\n",
    ),
    v.metadata({ readOnly: true }),
  ),
  v.metadata({ ref: 'enabled' }),
)

export type Enabled = v.InferOutput<typeof EnabledSchema>

export const EnvironmentSchema = v.pipe(
  v.pipe(
    v.optional(v.picklist(['testing', 'production']), 'testing'),
    v.description('Multi-environment targets can identify environments using this property.\n'),
  ),
  v.metadata({ ref: 'environment' }),
)

export type Environment = v.InferOutput<typeof EnvironmentSchema>

export const ReportTypeSchema = v.pipe(
  v.pipe(
    v.picklist(['default', 'owasp', 'pci']),
    v.description(
      '* default - default report, no extra information added\n* owasp - adds table on OWASP Top 10 most critical web application risks\n* pci - adds table on PCI requirements\n',
    ),
  ),
  v.metadata({ ref: 'reportType' }),
)

export type ReportType = v.InferOutput<typeof ReportTypeSchema>

export const FormLoginSchema = v.pipe(
  v.pipe(
    v.array(
      v.partial(
        v.object({
          name: v.pipe(
            v.string(),
            v.description('Field name/id'),
            v.metadata({ examples: ['username'] }),
          ),
          value: v.pipe(
            v.string(),
            v.description('Field input'),
            v.metadata({ examples: ['probely'] }),
          ),
        }),
      ),
    ),
    v.description('Form login field name, field input pairs'),
  ),
  v.metadata({ ref: 'FormLogin' }),
)

export type FormLogin = v.InferOutput<typeof FormLoginSchema>

export const FormLoginCheckPatternSchema = v.pipe(
  v.pipe(
    v.optional(v.string(), ''),
    v.description('Pattern to check successful authentication (not used)'),
  ),
  v.metadata({ ref: 'formLoginCheckPattern' }),
)

export type FormLoginCheckPattern = v.InferOutput<typeof FormLoginCheckPatternSchema>

export const FormLoginUrlSchema = v.pipe(
  v.pipe(
    v.optional(v.string(), ''),
    v.description('URL for the form login'),
    v.metadata({ examples: ['https://app.probely.com/'] }),
  ),
  v.metadata({ ref: 'formLoginUrl' }),
)

export type FormLoginUrl = v.InferOutput<typeof FormLoginUrlSchema>

export const HasBasicAuthSchema = v.pipe(
  v.pipe(
    v.optional(v.boolean(), false),
    v.description('Use basic authentication in scan'),
    v.metadata({ examples: [true] }),
  ),
  v.metadata({ ref: 'hasBasicAuth' }),
)

export type HasBasicAuth = v.InferOutput<typeof HasBasicAuthSchema>

export const HasFormLoginSchema = v.pipe(
  v.pipe(
    v.optional(v.boolean(), false),
    v.description('Does the resource use form login'),
    v.metadata({ examples: [true] }),
  ),
  v.metadata({ ref: 'hasFormLogin' }),
)

export type HasFormLogin = v.InferOutput<typeof HasFormLoginSchema>

export const SiteHostSchema = v.pipe(
  v.pipe(
    v.optional(v.string(), ''),
    v.description('Site host'),
    v.metadata({ examples: ['app.probely.com'], readOnly: true }),
  ),
  v.metadata({ ref: 'siteHost' }),
)

export type SiteHost = v.InferOutput<typeof SiteHostSchema>

export const SiteUrlSchema = v.pipe(
  v.pipe(
    v.optional(v.pipe(v.string(), v.url()), ''),
    v.description(
      'Site URL, it should include the path if the site is not located at the root. This URL can only be set once.\n',
    ),
    v.metadata({ examples: ['https://app.probely.com'] }),
  ),
  v.metadata({ ref: 'siteUrl' }),
)

export type SiteUrl = v.InferOutput<typeof SiteUrlSchema>

export const WhitelistSchema = v.pipe(
  v.array(
    v.pipe(
      v.string(),
      v.description('Paths that the spider should visit that are not directly accessible\n'),
      v.metadata({ examples: ['/private/path/'] }),
    ),
  ),
  v.metadata({ ref: 'Whitelist' }),
)

export type Whitelist = v.InferOutput<typeof WhitelistSchema>

export const SiteSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        basic_auth: BasicAuthSchema,
        changed: ChangedSchema,
        changed_by: ChangedBySchema,
        cookies: CookiesSchema,
        desc: DescSchema,
        form_login: FormLoginSchema,
        form_login_check_pattern: FormLoginCheckPatternSchema,
        form_login_url: FormLoginUrlSchema,
        has_basic_auth: HasBasicAuthSchema,
        has_form_login: HasFormLoginSchema,
        headers: HeadersSchema,
        host: SiteHostSchema,
        id: IdSchema,
        name: NameSchema,
        stack: StackSchema,
        url: SiteUrlSchema,
        verification_date: VerificationDateSchema,
        verification_last_error: VerificationLastErrorSchema,
        verification_method: VerificationMethodSchema,
        verification_token: VerificationTokenSchema,
        verified: VerifiedSchema,
        whitelist: WhitelistSchema,
      }),
    ),
    v.description('Main resource associated with a target'),
  ),
  v.metadata({ ref: 'Site' }),
)

export type Site = v.InferOutput<typeof SiteSchema>

export const TargetTypeSchema = v.pipe(
  v.pipe(
    v.optional(v.picklist(['free', 'single', 'multi']), 'single'),
    v.description(
      'The type of a target determines what the limitations imposed on a\ntarget.\n* free - Every account is allowed to have 5 free targets, these targets\ndo not need to be verified but can only perform lightning\nscans.\n* single - Single environment targets need to be verified but are\nallowed to run any type of scan allowed by the plan.\n* multi - Multi environment targets are used when you want\nto scan the same application in different environments.\n',
    ),
  ),
  v.metadata({ ref: 'targetType' }),
)

export type TargetType = v.InferOutput<typeof TargetTypeSchema>

export const TargetSchema = v.pipe(
  v.partial(
    v.object({
      allowed_scan_profiles: v.pipe(
        v.array(
          v.partial(
            v.object({
              id: ScanProfileSchema,
              name: v.pipe(v.string(), v.description('Name of the scan profile.')),
            }),
          ),
        ),
        v.description('Valid scan profiles for the target.'),
        v.metadata({ readOnly: true }),
      ),
      assets: v.pipe(
        v.array(AssetSchema),
        v.description('Secondary domains that should be scanned'),
        v.metadata({ readOnly: true }),
      ),
      changed: ChangedSchema,
      changed_by: ChangedBySchema,
      connected_target: ConnectedTargetSchema,
      enabled: EnabledSchema,
      environment: EnvironmentSchema,
      id: IdSchema,
      labels: v.pipe(
        v.array(v.string()),
        v.description(
          'User labels for the scope. (This feature is currently only available for certain accounts,\nplease contact our support if you are interested in using it)\n',
        ),
      ),
      name: NameSchema,
      report_type: ReportTypeSchema,
      scan_profile: ScanProfileSchema,
      site: SiteSchema,
      type: TargetTypeSchema,
    }),
  ),
  v.metadata({ ref: 'Target' }),
)

export type Target = v.InferOutput<typeof TargetSchema>

export const ScanCompletedSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Date time of scan completion'),
    v.metadata({ examples: ['2018-01-31T16:32:17.238553Z'], readOnly: true }),
  ),
  v.metadata({ ref: 'scanCompleted' }),
)

export type ScanCompleted = v.InferOutput<typeof ScanCompletedSchema>

export const CreatedSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Date time of creation'),
    v.metadata({ examples: ['2018-01-31T16:32:17.238553Z'], readOnly: true }),
  ),
  v.metadata({ ref: 'created' }),
)

export type Created = v.InferOutput<typeof CreatedSchema>

export const ScanStartedSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Date time of scan start'),
    v.metadata({ examples: ['2018-01-31T16:32:17.238553Z'], readOnly: true }),
  ),
  v.metadata({ ref: 'scanStarted' }),
)

export type ScanStarted = v.InferOutput<typeof ScanStartedSchema>

export const ScanStatusSchema = v.pipe(
  v.pipe(
    v.picklist([
      'queued',
      'started',
      'under_review',
      'completed',
      'completed_with_errors',
      'failed',
      'canceled',
      'canceling',
    ]),
    v.description(
      'Current scan status:\n  * queued - Scan queued to start\n  * started - Scan currently running\n  * under_review - Scan is complete but we need to verify some findings\n  * completed - Scan complete\n  * completed_with_errors - Scan complete with error(s) in non essential modules\n  * failed - Something went seriously wrong during the scan\n  * canceled - Scan was canceled\n  * canceling - Stopping scan\n',
    ),
  ),
  v.metadata({ ref: 'scanStatus' }),
)

export type ScanStatus = v.InferOutput<typeof ScanStatusSchema>

export const TargetSimpleSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        desc: DescSchema,
        id: IdSchema,
        name: NameSchema,
        stack: StackSchema,
        url: v.pipe(v.string(), v.description("Target's site URL")),
      }),
    ),
    v.metadata({ readOnly: true }),
  ),
  v.metadata({ ref: 'TargetSimple' }),
)

export type TargetSimple = v.InferOutput<typeof TargetSimpleSchema>

export const ScanSchema = v.pipe(
  v.partial(
    v.object({
      changed: ChangedSchema,
      changed_by: ChangedBySchema,
      completed: ScanCompletedSchema,
      crawler: v.pipe(
        v.partial(
          v.object({
            error: v.pipe(
              v.array(v.string()),
              v.description('List of possible errors from the crawler'),
            ),
            state: v.pipe(
              v.picklist(['started', 'ended']),
              v.description('The current state of the crawler'),
            ),
            status: v.pipe(
              v.partial(
                v.object({
                  '0': v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Number of crawled URLs'),
                  ),
                  '1': v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Total number of URLs in the queue'),
                  ),
                }),
              ),
              v.description('The number of crawled URLs and total number of URLs in the queue'),
            ),
            warning: v.pipe(
              v.array(v.string()),
              v.description('List of possible warnings from the crawler'),
            ),
          }),
        ),
        v.description('Information on the status of the crawling step of the scanning process'),
      ),
      created: CreatedSchema,
      created_by: CreatedBySchema,
      fingerprinter: v.pipe(
        v.partial(
          v.object({
            count: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The number of detected frameworks/software on the target'),
            ),
            error: v.pipe(
              v.array(v.string()),
              v.description('List of possible errors from the fingerprinter'),
            ),
            state: v.pipe(
              v.picklist(['started', 'ended']),
              v.description('The current state of the fingerprinter'),
            ),
            warning: v.pipe(
              v.array(v.string()),
              v.description('List of possible warnings from the fingerprinter'),
            ),
          }),
        ),
        v.description('Information on the status of the crawling step of the scanning process'),
      ),
      highs: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of high severity findings in this scan'),
      ),
      id: IdSchema,
      lows: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of low severity findings in this scan'),
      ),
      mediums: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of medium severity findings in this scan'),
      ),
      scan_profile: ScanProfileSchema,
      scanner: v.pipe(
        v.partial(
          v.object({
            error: v.pipe(
              v.array(v.string()),
              v.description('List of possible errors from the scanner'),
            ),
            state: v.pipe(
              v.picklist(['started', 'ended']),
              v.description('The current state of the scanner'),
            ),
            status: v.pipe(
              v.partial(
                v.object({
                  '0': v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Number of completed tasks'),
                  ),
                  '1': v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Total number of tasks in the queue'),
                  ),
                }),
              ),
              v.description(
                'The number of scanner tasks completed and total number of tasks in the queue',
              ),
            ),
            warning: v.pipe(
              v.array(v.string()),
              v.description('List of possible warnings from the scanner'),
            ),
          }),
        ),
        v.description(
          'Information on the status of the search for vulnerabilities of the scanning process',
        ),
      ),
      started: ScanStartedSchema,
      status: ScanStatusSchema,
      target: TargetSimpleSchema,
    }),
  ),
  v.metadata({ ref: 'Scan' }),
)

export type Scan = v.InferOutput<typeof ScanSchema>

export const FindingCVSSScoreSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
    v.description('CVSS score'),
    v.metadata({ examples: [6.5], readOnly: true }),
  ),
  v.metadata({ ref: 'findingCVSSScore' }),
)

export type FindingCVSSScore = v.InferOutput<typeof FindingCVSSScoreSchema>

export const FindingCVSSVectorSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('CVSS vector'),
    v.metadata({ examples: ['CVSS:3.0/AV:N/AC:L/PR:N/UI:N/S:U/C:L/I:L/A:N'], readOnly: true }),
  ),
  v.metadata({ ref: 'findingCVSSVector' }),
)

export type FindingCVSSVector = v.InferOutput<typeof FindingCVSSVectorSchema>

export const FindingInsertionPointSchema = v.pipe(
  v.pipe(
    v.picklist([
      'cookie',
      'header',
      'parameter',
      'arbitrary_url_param_name',
      'url_path_folder',
      '',
    ]),
    v.description(
      'An insertion point is the place in the HTTP request where the\nmalicious payload is injected to exploit the vulnerability.\n  * cookie - Payload injected into the value of an HTTP cookie\n  * header - Payload injected into the header of an HTTP request\n  * parameter - Payload injected into the value of a query string\n  parameter\n  * arbitrary_url_param - Payload injected into the value of an\n  arbitrarily added query string parameter\n  * url_filename - Payload injected into the URL filename part\n  * url_folder - Payload injected into the URL folder part\n  * multipart_parameter - Payload is inserted into the value of a\n  parameter attribute within a multi-part message body (such as\n  the name of an uploaded file).\n  * <empty> - No payload to inject.\n',
    ),
    v.metadata({ readOnly: true }),
  ),
  v.metadata({ ref: 'findingInsertionPoint' }),
)

export type FindingInsertionPoint = v.InferOutput<typeof FindingInsertionPointSchema>

export const MethodSchema = v.pipe(
  v.pipe(
    v.picklist(['GET', 'OPTIONS', 'POST', 'PUT', 'PATCH', 'DELETE', 'HEAD']),
    v.description('HTTP method'),
    v.metadata({ readOnly: true }),
  ),
  v.metadata({ ref: 'method' }),
)

export type Method = v.InferOutput<typeof MethodSchema>

export const ReporterSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ email: UserEmailSchema, id: UserIdSchema, name: UserNameSchema })),
    v.description('Reporting user'),
    v.metadata({ readOnly: true }),
  ),
  v.metadata({ ref: 'Reporter' }),
)

export type Reporter = v.InferOutput<typeof ReporterSchema>

export const RequestsSchema = v.pipe(
  v.pipe(
    v.array(v.partial(v.object({ request: v.string(), response: v.string() }))),
    v.description('Request response pairs that produced the finding'),
    v.metadata({ readOnly: true }),
  ),
  v.metadata({ ref: 'Requests' }),
)

export type Requests = v.InferOutput<typeof RequestsSchema>

export const FindingSeveritySchema = v.pipe(
  v.pipe(
    v.union([v.literal(10), v.literal(20), v.literal(30)]),
    v.description(
      'Severity, how serious the issue is considered:\n  * 10 - low\n  * 20 - medium\n  * 30 - high\n',
    ),
  ),
  v.metadata({ ref: 'findingSeverity' }),
)

export type FindingSeverity = v.InferOutput<typeof FindingSeveritySchema>

export const FindingStateSchema = v.pipe(
  v.pipe(
    v.picklist(['notfixed', 'invalid', 'accepted', 'fixed']),
    v.description(
      'Finding state:\n  * notfixed - Issue can still be exploited\n  * invalid - Issue determined to be a false positive\n  * accepted - Issue will not be solved and the risk was accepted\n  * fixed - No problem here anymore\n',
    ),
  ),
  v.metadata({ ref: 'findingState' }),
)

export type FindingState = v.InferOutput<typeof FindingStateSchema>

export const FindingSchema = v.pipe(
  v.partial(
    v.object({
      assignee: AssigneeSchema,
      changed: ChangedSchema,
      changed_by: ChangedBySchema,
      comment: v.pipe(v.string(), v.description('User comment left on the finding.')),
      cvss_score: FindingCVSSScoreSchema,
      cvss_vector: FindingCVSSVectorSchema,
      definition: DefinitionSchema,
      evidence: v.pipe(
        v.string(),
        v.description('Evidence for the finding.'),
        v.metadata({ readOnly: true }),
      ),
      extra: v.pipe(
        v.string(),
        v.description('Extra data for the finding.'),
        v.metadata({ readOnly: true }),
      ),
      fix: v.pipe(
        v.string(),
        v.description('Fix sugestion for the vulnerability and framework'),
        v.metadata({ readOnly: true }),
      ),
      id: IdSchema,
      insertion_point: FindingInsertionPointSchema,
      labels: v.pipe(v.array(v.string()), v.description('User labels for the finding.')),
      last_found: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Date time of the last time the vulnerability was found.'),
        v.metadata({ examples: ['2018-02-19T18:58:50.906015Z'], readOnly: true }),
      ),
      method: MethodSchema,
      parameter: v.pipe(
        v.string(),
        v.description('Vulnerable paramenter.'),
        v.metadata({ readOnly: true }),
      ),
      params: v.pipe(
        v.string(),
        v.description('Request parameters'),
        v.metadata({ readOnly: true }),
      ),
      path: v.pipe(v.string(), v.description('Finding path.'), v.metadata({ readOnly: true })),
      reporter: ReporterSchema,
      requests: RequestsSchema,
      scans: v.pipe(
        v.array(v.string()),
        v.description('Scan ids where this finding was present.'),
        v.metadata({ readOnly: true }),
      ),
      severity: FindingSeveritySchema,
      state: FindingStateSchema,
      target: TargetSimpleSchema,
      url: v.pipe(v.string(), v.description('Full finding URL'), v.metadata({ readOnly: true })),
      value: v.pipe(
        v.string(),
        v.description('Value for parameter.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'Finding' }),
)

export type Finding = v.InferOutput<typeof FindingSchema>

export const EventContentSchema = v.pipe(
  v.pipe(
    v.union([UserSchema, TargetSchema, ScanSchema, FindingSchema]),
    v.description('Event object.'),
    v.metadata({ readOnly: true }),
  ),
  v.metadata({ ref: 'EventContent' }),
)

export type EventContent = v.InferOutput<typeof EventContentSchema>

export const EventTypeSchema = v.pipe(
  v.pipe(
    v.picklist([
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
    ]),
    v.description(
      'Event type:\n- `user_created` new user added to account\n- `user_deleted` user deleted from account\n- `target_created` new target added to account\n- `target_deleted` target deleted from account\n- `target_verified` target ownership verified\n- `target_verification_failed` target ownership verification failed\n- `scan_started` scan started on target\n- `scan_canceled` scan on target canceled\n- `scan_completed` scan finished with successfuly\n- `scan_failed` scan finished unsuccessfuly\n- `finding_detected` new finding detected (not found before)\n- `finding_fixed` finding was fixed\n',
    ),
    v.metadata({ examples: ['scan_started'], readOnly: true }),
  ),
  v.metadata({ ref: 'eventType' }),
)

export type EventType = v.InferOutput<typeof EventTypeSchema>

export const EventObjectTypeSchema = v.pipe(
  v.pipe(
    v.picklist(['user', 'target', 'scan', 'finding']),
    v.description('Type of object in the event content.\n'),
    v.metadata({ readOnly: true }),
  ),
  v.metadata({ ref: 'eventObjectType' }),
)

export type EventObjectType = v.InferOutput<typeof EventObjectTypeSchema>

export const EventOccurredAtSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Date time of when the event occurred'),
    v.metadata({ examples: ['2018-01-31T16:32:17.238553Z'], readOnly: true }),
  ),
  v.metadata({ ref: 'eventOccurredAt' }),
)

export type EventOccurredAt = v.InferOutput<typeof EventOccurredAtSchema>

export const WebhookApiVersionSchema = v.pipe(
  v.pipe(v.literal('v1'), v.description('API version for the webhook')),
  v.metadata({ ref: 'webhookApiVersion' }),
)

export type WebhookApiVersion = v.InferOutput<typeof WebhookApiVersionSchema>

export const WebhookCheckCertSchema = v.pipe(
  v.pipe(v.boolean(), v.description('Verify webhook URL HTTPS certificate')),
  v.metadata({ ref: 'webhookCheckCert' }),
)

export type WebhookCheckCert = v.InferOutput<typeof WebhookCheckCertSchema>

export const WebhookURLSchema = v.pipe(
  v.pipe(v.string(), v.description('URL to post events to (must be https)')),
  v.metadata({ ref: 'webhookURL' }),
)

export type WebhookURL = v.InferOutput<typeof WebhookURLSchema>

export const WebhookSchema = v.pipe(
  v.object({
    api_version: v.optional(WebhookApiVersionSchema),
    changed: v.optional(ChangedSchema),
    changed_by: v.optional(ChangedBySchema),
    check_cert: v.optional(WebhookCheckCertSchema),
    created: v.optional(ChangedSchema),
    created_by: v.optional(ChangedBySchema),
    id: v.optional(IdSchema),
    name: v.optional(NameSchema),
    url: WebhookURLSchema,
  }),
  v.metadata({ ref: 'Webhook' }),
)

export type Webhook = v.InferOutput<typeof WebhookSchema>

export const WebhookListSchema = v.pipe(v.array(WebhookSchema), v.metadata({ ref: 'WebhookList' }))

export type WebhookList = v.InferOutput<typeof WebhookListSchema>

export const EventSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        content: EventContentSchema,
        event_type: EventTypeSchema,
        id: IdSchema,
        object_type: EventObjectTypeSchema,
        ocurred_at: EventOccurredAtSchema,
        webhooks: WebhookListSchema,
      }),
    ),
    v.metadata({ readOnly: true }),
  ),
  v.metadata({ ref: 'Event' }),
)

export type Event = v.InferOutput<typeof EventSchema>

export const FindingBulkIdsSchema = v.pipe(
  v.object({ ids: v.pipe(v.array(v.string()), v.description('Array of finding ids')) }),
  v.metadata({ ref: 'FindingBulkIds' }),
)

export type FindingBulkIds = v.InferOutput<typeof FindingBulkIdsSchema>

export const FindingBulkRetestSchema = v.pipe(
  v.intersect([FindingBulkIdsSchema, v.partial(v.object({ scan_profile: ScanProfileSchema }))]),
  v.metadata({ ref: 'FindingBulkRetest' }),
)

export type FindingBulkRetest = v.InferOutput<typeof FindingBulkRetestSchema>

export const FindingUpdateSchema = v.pipe(
  v.partial(
    v.object({
      assignee: AssigneeSchema,
      changed: ChangedSchema,
      changed_by: ChangedBySchema,
      comment: v.pipe(v.string(), v.description('User comment left on the finding.')),
      cvss_score: FindingCVSSScoreSchema,
      cvss_vector: FindingCVSSVectorSchema,
      definition: DefinitionSchema,
      evidence: v.pipe(
        v.string(),
        v.description('Evidence for the finding.'),
        v.metadata({ readOnly: true }),
      ),
      extra: v.pipe(
        v.string(),
        v.description('Extra data for the finding.'),
        v.metadata({ readOnly: true }),
      ),
      fix: v.pipe(
        v.string(),
        v.description('Fix sugestion for the vulnerability and framework'),
        v.metadata({ readOnly: true }),
      ),
      id: IdSchema,
      insertion_point: FindingInsertionPointSchema,
      labels: v.pipe(v.array(v.string()), v.description('User labels for the finding.')),
      last_found: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Date time of the last time the vulnerability was found.'),
        v.metadata({ examples: ['2018-02-19T18:58:50.906015Z'], readOnly: true }),
      ),
      method: MethodSchema,
      parameter: v.pipe(
        v.string(),
        v.description('Vulnerable paramenter.'),
        v.metadata({ readOnly: true }),
      ),
      params: v.pipe(
        v.string(),
        v.description('Request parameters'),
        v.metadata({ readOnly: true }),
      ),
      path: v.pipe(v.string(), v.description('Finding path.'), v.metadata({ readOnly: true })),
      reporter: ReporterSchema,
      requests: RequestsSchema,
      scans: v.pipe(
        v.array(v.string()),
        v.description('Scan ids where this finding was present.'),
        v.metadata({ readOnly: true }),
      ),
      severity: FindingSeveritySchema,
      state: FindingStateSchema,
      target: TargetSimpleSchema,
      url: v.pipe(v.string(), v.description('Full finding URL'), v.metadata({ readOnly: true })),
      value: v.pipe(
        v.string(),
        v.description('Value for parameter.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'FindingUpdate' }),
)

export type FindingUpdate = v.InferOutput<typeof FindingUpdateSchema>

export const FindingBulkUpdateSchema = v.pipe(
  v.intersect([FindingBulkIdsSchema, FindingUpdateSchema]),
  v.metadata({ ref: 'FindingBulkUpdate' }),
)

export type FindingBulkUpdate = v.InferOutput<typeof FindingBulkUpdateSchema>

export const FrameworkSchema = v.pipe(
  v.partial(
    v.object({
      desc: v.pipe(v.string(), v.description('Framework description')),
      id: IdSchema,
      name: IdSchema,
    }),
  ),
  v.metadata({ ref: 'Framework' }),
)

export type Framework = v.InferOutput<typeof FrameworkSchema>

export const IntegrationFieldsSchema = v.pipe(
  v.partial(
    v.object({
      heroku: v.boolean(),
      jira_cloud: v.boolean(),
      jira_server: v.boolean(),
      slack: v.boolean(),
    }),
  ),
  v.metadata({ ref: 'IntegrationFields' }),
)

export type IntegrationFields = v.InferOutput<typeof IntegrationFieldsSchema>

export const IntegrationsSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ available: IntegrationFieldsSchema, installed: IntegrationFieldsSchema })),
    v.description('Available and installed integrations'),
  ),
  v.metadata({ ref: 'Integrations' }),
)

export type Integrations = v.InferOutput<typeof IntegrationsSchema>

export const AccountPlanIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('Current plan id'),
    v.metadata({ examples: ['jMXUw-BE_2vd'], readOnly: true }),
  ),
  v.metadata({ ref: 'accountPlanId' }),
)

export type AccountPlanId = v.InferOutput<typeof AccountPlanIdSchema>

export const InvoiceSchema = v.pipe(
  v.partial(
    v.object({
      amount_due: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Amount remaining to pay in cents'),
      ),
      amount_paid: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Amount already paid in cents'),
      ),
      currency_code: CurrencyCodeSchema,
      discounts: v.array(
        v.partial(
          v.object({
            amount: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Discounted amount in cents'),
            ),
            description: v.pipe(v.string(), v.description('Discount description')),
          }),
        ),
      ),
      line_items: v.array(
        v.partial(
          v.object({
            amount: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total amount in cents')),
            description: v.pipe(v.string(), v.description('Charge description')),
            discount_amount: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Discount amount in cents'),
            ),
            quantity: v.pipe(v.pipe(v.number(), v.integer()), v.description('Units charged')),
            tax_amount: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Tax amount in cents'),
            ),
            unit_amount: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Price per unit in cents'),
            ),
          }),
        ),
      ),
      plan: v.pipe(v.string(), v.description('Plan name')),
      plan_id: AccountPlanIdSchema,
      sub_total: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Price before taxes in cents'),
      ),
      taxes: v.array(
        v.partial(
          v.object({
            tax_amount: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Amount of tax in cents'),
            ),
            tax_name: v.pipe(v.string(), v.description('Name of applied tax')),
            tax_rate: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.description('Tax rate'),
            ),
          }),
        ),
      ),
      total: v.pipe(v.pipe(v.number(), v.integer()), v.description('Price after taxes in cents')),
    }),
  ),
  v.metadata({ ref: 'Invoice' }),
)

export type Invoice = v.InferOutput<typeof InvoiceSchema>

export const JiraIssueIdSchema = v.pipe(
  v.pipe(v.string(), v.description('Jira issue id connected to this finding')),
  v.metadata({ ref: 'jira_issue_id' }),
)

export type JiraIssueId = v.InferOutput<typeof JiraIssueIdSchema>

export const JiraSelectiveSyncSchema = v.pipe(
  v.pipe(v.boolean(), v.description('Selective sync active for this finding.')),
  v.metadata({ ref: 'jira_selective_sync' }),
)

export type JiraSelectiveSync = v.InferOutput<typeof JiraSelectiveSyncSchema>

export const JiraFindingSchema = v.pipe(
  v.partial(v.object({ issue_id: JiraIssueIdSchema, selective_sync: JiraSelectiveSyncSchema })),
  v.metadata({ ref: 'JiraFinding' }),
)

export type JiraFinding = v.InferOutput<typeof JiraFindingSchema>

export const JiraIssuePrioritySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(
          v.string(),
          v.description('Jira issue priority id'),
          v.metadata({ examples: ['3'] }),
        ),
        name: v.pipe(
          v.string(),
          v.description('Jira issue priority name'),
          v.metadata({ examples: ['Medium'] }),
        ),
      }),
    ),
    v.description('Jira issue priority.'),
  ),
  v.metadata({ ref: 'JiraIssuePriority' }),
)

export type JiraIssuePriority = v.InferOutput<typeof JiraIssuePrioritySchema>

export const JiraIssueStatusSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(
          v.string(),
          v.description('Jira issue status id'),
          v.metadata({ examples: ['10003'] }),
        ),
        name: v.pipe(
          v.string(),
          v.description('Jira issue status name'),
          v.metadata({ examples: ['Backlog'] }),
        ),
      }),
    ),
    v.description('Jira issue status.'),
  ),
  v.metadata({ ref: 'JiraIssueStatus' }),
)

export type JiraIssueStatus = v.InferOutput<typeof JiraIssueStatusSchema>

export const JiraIssueTypeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(
          v.string(),
          v.description('Jira issue type id'),
          v.metadata({ examples: ['10003'] }),
        ),
        name: v.pipe(
          v.string(),
          v.description('Jira issue type name'),
          v.metadata({ examples: ['Story'] }),
        ),
      }),
    ),
    v.description('Jira issue type.'),
  ),
  v.metadata({ ref: 'JiraIssueType' }),
)

export type JiraIssueType = v.InferOutput<typeof JiraIssueTypeSchema>

export const JiraProjectSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(
          v.string(),
          v.description('Jira project id'),
          v.metadata({ examples: ['10001'] }),
        ),
        name: v.pipe(
          v.string(),
          v.description('Jira project name'),
          v.metadata({ examples: ['Project'] }),
        ),
      }),
    ),
    v.description('Jira project.'),
  ),
  v.metadata({ ref: 'JiraProject' }),
)

export type JiraProject = v.InferOutput<typeof JiraProjectSchema>

export const JiraAllowJiraSchema = v.pipe(
  v.pipe(v.boolean(), v.description('Is this target allowed Jira integration.')),
  v.metadata({ ref: 'jira_allow_jira' }),
)

export type JiraAllowJira = v.InferOutput<typeof JiraAllowJiraSchema>

export const JiraAutoSyncSchema = v.pipe(
  v.pipe(v.boolean(), v.description('Automatically synchronise all findings to Jira issues.')),
  v.metadata({ ref: 'jira_auto_sync' }),
)

export type JiraAutoSync = v.InferOutput<typeof JiraAutoSyncSchema>

export const JiraIssueTypeIdSchema = v.pipe(
  v.pipe(v.string(), v.description('Id of the issue type to be created in Jira.')),
  v.metadata({ ref: 'jira_issue_type_id' }),
)

export type JiraIssueTypeId = v.InferOutput<typeof JiraIssueTypeIdSchema>

export const JiraPriorityMappingSchema = v.pipe(
  v.partial(
    v.object({
      '10': v.pipe(
        v.string(),
        v.description('Id of the Jira priority that low severity findings should be mapped to.'),
      ),
      '20': v.pipe(
        v.string(),
        v.description('Id of the Jira priority that medium severity findings should be mapped to.'),
      ),
      '30': v.pipe(
        v.string(),
        v.description('Id of the Jira status that high severity findings should be mapped to.'),
      ),
    }),
  ),
  v.metadata({ ref: 'jira_priority_mapping' }),
)

export type JiraPriorityMapping = v.InferOutput<typeof JiraPriorityMappingSchema>

export const JiraProjectIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('Id of the Jira project where issues for this target will be created.'),
  ),
  v.metadata({ ref: 'jira_project_id' }),
)

export type JiraProjectId = v.InferOutput<typeof JiraProjectIdSchema>

export const JiraStatusMappingSchema = v.pipe(
  v.partial(
    v.object({
      accepted: v.pipe(
        v.string(),
        v.description('Id of the Jira status that `accepted` findings should be mapped to.'),
      ),
      fixed: v.pipe(
        v.string(),
        v.description('Id of the Jira status that `fixed` findings should be mapped to.'),
      ),
      invalid: v.pipe(
        v.string(),
        v.description('Id of the Jira status that `invalid` findings should be mapped to.'),
      ),
      notfixed: v.pipe(
        v.string(),
        v.description('Id of the Jira status that `notfixed` findings should be mapped to.'),
      ),
    }),
  ),
  v.metadata({ ref: 'jira_status_mapping' }),
)

export type JiraStatusMapping = v.InferOutput<typeof JiraStatusMappingSchema>

export const JiraScopeSchema = v.pipe(
  v.partial(
    v.object({
      allow_jira: JiraAllowJiraSchema,
      auto_sync: JiraAutoSyncSchema,
      issue_type_id: JiraIssueTypeIdSchema,
      priority_mapping: JiraPriorityMappingSchema,
      project_id: JiraProjectIdSchema,
      status_mapping: JiraStatusMappingSchema,
    }),
  ),
  v.metadata({ ref: 'JiraScope' }),
)

export type JiraScope = v.InferOutput<typeof JiraScopeSchema>

export const KeySchema = v.pipe(
  v.partial(v.object({ id: IdSchema, key: TokenSchema, name: IdSchema })),
  v.metadata({ ref: 'Key' }),
)

export type Key = v.InferOutput<typeof KeySchema>

export const LabelSchema = v.pipe(
  v.partial(v.object({ id: IdSchema, name: NameSchema })),
  v.metadata({ ref: 'Label' }),
)

export type Label = v.InferOutput<typeof LabelSchema>

export const UsernameSchema = v.pipe(
  v.pipe(v.string(), v.metadata({ examples: ['example@probely.com'] })),
  v.metadata({ ref: 'username' }),
)

export type Username = v.InferOutput<typeof UsernameSchema>

export const LoginSchema = v.pipe(
  v.object({ password: PasswordSchema, username: UsernameSchema }),
  v.metadata({ ref: 'Login' }),
)

export type Login = v.InferOutput<typeof LoginSchema>

export const ScanDateTimeSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Date time of next scan'),
  ),
  v.metadata({ ref: 'scanDateTime' }),
)

export type ScanDateTime = v.InferOutput<typeof ScanDateTimeSchema>

export const RecurrenceSchema = v.pipe(
  v.pipe(
    v.picklist(['d', 'w', 'm', 'q', '']),
    v.description(
      "Scan recurrence:\n  * d - daily\n  * w - weekly\n  * m - monthly\n  * q - quarterly\n  * '' - no recurrence\n",
    ),
  ),
  v.metadata({ ref: 'recurrence' }),
)

export type Recurrence = v.InferOutput<typeof RecurrenceSchema>

export const ScheduledSchema = v.pipe(
  v.partial(
    v.object({
      changed: ChangedSchema,
      changed_by: ChangedBySchema,
      date_time: ScanDateTimeSchema,
      id: v.pipe(
        v.string(),
        v.description('Scheduled object id'),
        v.metadata({ examples: ['QJxMvgPebu0e'] }),
      ),
      recurrence: RecurrenceSchema,
      target: TargetSimpleSchema,
    }),
  ),
  v.metadata({ ref: 'Scheduled' }),
)

export type Scheduled = v.InferOutput<typeof ScheduledSchema>

export const SlackSchema = v.pipe(
  v.pipe(
    v.object({
      notify_finding_fixed: v.pipe(
        v.optional(v.boolean(), false),
        v.description('Notify of fixed findings.'),
      ),
      notify_high_findings: v.pipe(
        v.optional(v.boolean(), false),
        v.description('Notify of new high severity findings.'),
      ),
      notify_low_findings: v.pipe(
        v.optional(v.boolean(), false),
        v.description('Notify of new low severity findings.'),
      ),
      notify_medium_findings: v.pipe(
        v.optional(v.boolean(), false),
        v.description('Notify of new medium severity findings.'),
      ),
      notify_scan_completed: v.pipe(
        v.optional(v.boolean(), false),
        v.description('Notify of completed scans.'),
      ),
      notify_scan_started: v.pipe(
        v.optional(v.boolean(), false),
        v.description('Notify of started scans.'),
      ),
      webhook_url: v.pipe(
        v.optional(v.string(), ''),
        v.description('Slack notification webhook url.'),
      ),
    }),
    v.description('Options for slack notifications'),
  ),
  v.metadata({ ref: 'Slack' }),
)

export type Slack = v.InferOutput<typeof SlackSchema>

export const CouponsSchema = v.pipe(
  v.pipe(v.array(v.string()), v.description('Coupon ids'), v.metadata({ writeOnly: true })),
  v.metadata({ ref: 'coupons' }),
)

export type Coupons = v.InferOutput<typeof CouponsSchema>

export const TargetIdsSchema = v.pipe(v.array(IdSchema), v.metadata({ ref: 'targetIds' }))

export type TargetIds = v.InferOutput<typeof TargetIdsSchema>

export const SubscriptionSchema = v.pipe(
  v.partial(
    v.object({
      coupon_ids: CouponsSchema,
      plan_id: AccountPlanIdSchema,
      target_ids: TargetIdsSchema,
    }),
  ),
  v.metadata({ ref: 'Subscription' }),
)

export type Subscription = v.InferOutput<typeof SubscriptionSchema>

export const VulnerabilityDefinitionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({ changed: ChangedSchema, desc: DescSchema, id: IdSchema, name: NameSchema }),
    ),
    v.metadata({ readOnly: true }),
  ),
  v.metadata({ ref: 'VulnerabilityDefinition' }),
)

export type VulnerabilityDefinition = v.InferOutput<typeof VulnerabilityDefinitionSchema>

export const EmailTokenSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('Reset token received in the user email'),
    v.metadata({
      examples: [
        'KJUUCY2VIVEHO5KJGVHQ====-PJZXGNKSGNQVSODFPJGQ====-GYZDKOI=-8065bfbf8a0192774f3f/',
      ],
    }),
  ),
  v.metadata({ ref: 'emailToken' }),
)

export type EmailToken = v.InferOutput<typeof EmailTokenSchema>

export const PaginationCountSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Number of objects in the response.'),
    v.metadata({ examples: [6] }),
  ),
  v.metadata({ ref: 'paginationCount' }),
)

export type PaginationCount = v.InferOutput<typeof PaginationCountSchema>

export const PaginationLengthSchema = v.pipe(
  v.pipe(
    v.optional(v.pipe(v.number(), v.integer()), 10),
    v.description('Number of objects per page.'),
    v.metadata({ examples: [10] }),
  ),
  v.metadata({ ref: 'paginationLength' }),
)

export type PaginationLength = v.InferOutput<typeof PaginationLengthSchema>

export const PaginationPageSchema = v.pipe(
  v.pipe(
    v.optional(v.pipe(v.number(), v.integer()), 1),
    v.description('Current page.'),
    v.metadata({ examples: [1] }),
  ),
  v.metadata({ ref: 'paginationPage' }),
)

export type PaginationPage = v.InferOutput<typeof PaginationPageSchema>

export const PaginationPageTotalSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Number of pages.'),
    v.metadata({ examples: [1] }),
  ),
  v.metadata({ ref: 'paginationPageTotal' }),
)

export type PaginationPageTotal = v.InferOutput<typeof PaginationPageTotalSchema>

export const TokenBodySchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('Authentication token'),
    v.metadata({
      examples: [
        'eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJqdGkiOiJKR3ZRSTkzSTJhc0oiLCJ0ZW5hbnQiOiJwcm9iZWx5IiwidXNlcm5hbWUiOiJxd2VAZGVmbnVsbC5ldSJ9.7KtUn-Oy8aevOCv2lAnDroAJojLXmm7m2A4CX5cjwAk',
      ],
    }),
  ),
  v.metadata({ ref: 'tokenBody' }),
)

export type TokenBody = v.InferOutput<typeof TokenBodySchema>

export const TtlSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Token time to live in seconds'),
    v.metadata({ examples: [31536000] }),
  ),
  v.metadata({ ref: 'ttl' }),
)

export type Ttl = v.InferOutput<typeof TtlSchema>

export const VerificationTypeSchema = v.pipe(
  v.pipe(
    v.picklist(['dns', 'file']),
    v.description(
      'Type of verification:\n* dns - we look or a TXT record on the host you registered containing\n`Probely=<verification_token>`\n* file - on the root of the path you registered we look for a file\nnamed `<verification token>` containing `Probely`.\n',
    ),
  ),
  v.metadata({ ref: 'verificationType' }),
)

export type VerificationType = v.InferOutput<typeof VerificationTypeSchema>

export const AssigneeParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.string()),
  ),
)
export const FindingBulkReportParamsSchema = resolver(v.string())
export const FindingSeverityParamsSchema = resolver(FindingSeveritySchema)
export const FindingStateParamsSchema = resolver(FindingStateSchema)
export const IdParamsSchema = resolver(IdSchema)
export const JiraIssueTypeIdParamsSchema = resolver(
  v.pipe(v.string(), v.metadata({ examples: ['10003'], readOnly: true })),
)
export const JiraProjectIdParamsSchema = resolver(
  v.pipe(v.string(), v.metadata({ examples: ['10001'], readOnly: true })),
)
export const LabelParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.string()),
  ),
)
export const OrderingParamsSchema = resolver(
  v.pipe(v.string(), v.metadata({ examples: ['-changed'] })),
)
export const PageParamsSchema = resolver(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    v.metadata({ examples: [1] }),
  ),
)
export const PageLengthParamsSchema = resolver(
  v.pipe(
    v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      '10',
    ),
    v.metadata({ default: 10 }),
  ),
)
export const ScanDateParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
)
export const ScanIdParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.string()),
  ),
)
export const ScanStartedParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
  ),
)
export const ScanStatusParamsSchema = resolver(ScanStatusSchema)
export const SearchParamsSchema = resolver(v.string())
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
  content: { 'application/json': { schema: resolver(v.object({ email: UsernameSchema })) } },
  required: true,
}
export const EmailTokenRequestBody = {
  content: { 'application/json': { schema: resolver(v.object({ token: EmailTokenSchema })) } },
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
        v.object({
          confpassword: v.intersect([
            v.pipe(v.any(), v.description('New user password (confirmation)')),
            PasswordSchema,
          ]),
          current_password: v.intersect([
            v.pipe(v.any(), v.description('Current user password')),
            PasswordSchema,
          ]),
          password: v.intersect([
            v.pipe(v.any(), v.description('New user password')),
            PasswordSchema,
          ]),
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
        v.object({
          confpassword: v.intersect([
            v.pipe(v.any(), v.description('New user password (confirmation)')),
            PasswordSchema,
          ]),
          password: v.intersect([
            v.pipe(v.any(), v.description('New user password')),
            PasswordSchema,
          ]),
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
        v.partial(
          v.object({
            scan_profile: v.pipe(
              v.picklist(['safe', 'normal', 'full', 'lightning']),
              v.description("Override the target's `scan_profile`.\n"),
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
        v.object({ date_time: ScanDateTimeSchema, recurrence: v.optional(RecurrenceSchema) }),
      ),
    },
  },
  required: true,
}
export const SiteRequestBody = {
  content: { 'application/json': { schema: resolver(SiteSchema) } },
  required: true,
}
export const SiteVerifyRequestBody = {
  content: { 'application/json': { schema: resolver(v.object({ type: VerificationTypeSchema })) } },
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
  content: {
    'application/json': { schema: resolver(v.partial(v.object({ token: TokenBodySchema }))) },
  },
  required: true,
}
export const UserRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        v.object({
          email: UserEmailSchema,
          is_admin: v.optional(UserIsAdminSchema),
          name: UserNameSchema,
          title: v.optional(UserTitleSchema),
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
        v.partial(
          v.object({
            count: PaginationCountSchema,
            length: PaginationLengthSchema,
            page: PaginationPageSchema,
            page_total: PaginationPageTotalSchema,
            results: v.pipe(v.array(KeySchema), v.description('API key objects')),
          }),
        ),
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
  content: { 'application/json': { schema: resolver(v.array(ActivitySchema)) } },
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
        v.partial(
          v.object({
            count: PaginationCountSchema,
            length: PaginationLengthSchema,
            page: PaginationPageSchema,
            page_total: PaginationPageTotalSchema,
            results: v.pipe(v.array(AssetSchema), v.description('Asset objects.')),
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
        v.partial(
          v.object({
            results: v.partial(
              v.object({
                high: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Average fix time in seconds for high severity findings'),
                  v.metadata({ examples: [2] }),
                ),
                low: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Average fix time in seconds for low severity findings'),
                  v.metadata({ examples: [3] }),
                ),
                medium: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Average fix time in seconds for medium severity findings'),
                  v.metadata({ examples: [5] }),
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
        v.partial(
          v.object({
            '<field name>': v.array(v.pipe(v.string(), v.description('Error message'))),
            non_field_errors: v.array(v.pipe(v.string(), v.description('Error message'))),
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
        v.partial(v.object({ error: v.pipe(v.string(), v.description('Error message')) })),
      ),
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
      schema: resolver(
        v.partial(
          v.object({ page: v.pipe(v.pipe(v.number(), v.integer()), v.description('Page number')) }),
        ),
      ),
    },
  },
  description: 'Page number for supplied date',
}
export const EndpointCSVResponse = {
  content: { 'application/csv': { schema: resolver(v.file()) } },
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
        v.partial(
          v.object({
            count: PaginationCountSchema,
            length: PaginationLengthSchema,
            page: PaginationPageSchema,
            page_total: PaginationPageTotalSchema,
            results: v.pipe(v.array(EventSchema), v.description('Event objects')),
          }),
        ),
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
        v.partial(
          v.object({
            count: PaginationCountSchema,
            length: PaginationLengthSchema,
            page: PaginationPageSchema,
            page_total: PaginationPageTotalSchema,
            results: v.pipe(v.array(FindingSchema), v.description('Finding objects.')),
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
        v.partial(v.object({ detail: v.pipe(v.string(), v.description('Error message.')) })),
      ),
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
        v.partial(
          v.object({
            count: PaginationCountSchema,
            length: PaginationLengthSchema,
            page: PaginationPageSchema,
            page_total: PaginationPageTotalSchema,
            results: v.pipe(v.array(FrameworkSchema), v.description('Framework objects')),
          }),
        ),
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
  content: {
    'application/json': {
      schema: resolver(
        v.pipe(
          v.partial(v.object({ detail: v.string() })),
          v.metadata({ examples: [{ detail: 'Internal server error.' }] }),
        ),
      ),
    },
  },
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
  content: { 'application/json': { schema: resolver(v.array(JiraIssuePrioritySchema)) } },
  description: 'Jira issue priorities',
}
export const JiraIssueStatusListResponse = {
  content: { 'application/json': { schema: resolver(v.array(JiraIssueStatusSchema)) } },
  description: 'Jira issue statuses',
}
export const JiraIssueTypeListResponse = {
  content: { 'application/json': { schema: resolver(v.array(JiraIssueTypeSchema)) } },
  description: 'Jira issue types available in project',
}
export const JiraProjectListResponse = {
  content: { 'application/json': { schema: resolver(v.array(JiraProjectSchema)) } },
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
        v.partial(
          v.object({
            count: PaginationCountSchema,
            length: PaginationLengthSchema,
            page: PaginationPageSchema,
            page_total: PaginationPageTotalSchema,
            results: v.pipe(v.array(LabelSchema), v.description('label objects.')),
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
        v.partial(
          v.object({
            '0': v.pipe(
              v.object({
                '0': v.pipe(
                  v.optional(v.string(), 'needing attention'),
                  v.description('needing attention'),
                ),
                '1': v.optional(
                  v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of targets')),
                ),
                '2': v.pipe(
                  v.optional(v.string(), 'needs_atention'),
                  v.description('needs_atention'),
                ),
              }),
              v.description(
                'These are arrays, they are being displayed as objects with numerical indexes due to limitations of the framework.\n',
              ),
            ),
            '1': v.pipe(
              v.object({
                '0': v.pipe(
                  v.optional(v.string(), 'no issues found'),
                  v.description('no issues found'),
                ),
                '1': v.optional(
                  v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of targets')),
                ),
                '2': v.pipe(
                  v.optional(v.string(), 'no_issues_found'),
                  v.description('no_issues_found'),
                ),
              }),
              v.description(
                'These are arrays, they are being displayed as objects with numerical indexes due to limitations of the framework.\n',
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
        v.array(
          v.partial(
            v.object({
              highs: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Number of high severity findings'),
                v.metadata({ examples: [3] }),
              ),
              id: v.pipe(
                v.string(),
                v.description('Target id'),
                v.metadata({ examples: ['QJxMvgPebu0e'] }),
              ),
              lows: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Number of low severity findings'),
                v.metadata({ examples: [4] }),
              ),
              mediums: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Number of medium severity findings'),
                v.metadata({ examples: [8] }),
              ),
              name: v.pipe(
                v.string(),
                v.description('Name'),
                v.metadata({ examples: ['Probely'] }),
              ),
              url: v.pipe(
                v.string(),
                v.description("Target's site URL"),
                v.metadata({ examples: ['https://probely.com'] }),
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
        v.partial(v.object({ detail: v.pipe(v.string(), v.description('Not found.')) })),
      ),
    },
  },
  description: 'Not found',
}
export const PlanListResponse = {
  content: { 'application/json': { schema: resolver(v.array(PlanSchema)) } },
  description: 'Plan list',
}
export const ReportResponse = {
  content: { 'application/pdf': { schema: resolver(v.file()) } },
  description: 'Scan report PDF',
}
export const RiskTrendResponse = {
  content: {
    'application/json': {
      schema: resolver(
        v.array(
          v.partial(
            v.object({
              '0': v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('Date time'),
              ),
              '1': v.pipe(v.pipe(v.number(), v.integer()), v.description('Risk score')),
            }),
          ),
        ),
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
        v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          v.description('Dates for which there are scans'),
          v.metadata({ examples: [['2017-06-12', '2017-06-22']] }),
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
        v.partial(
          v.object({
            count: PaginationCountSchema,
            length: PaginationLengthSchema,
            page: PaginationPageSchema,
            page_total: PaginationPageTotalSchema,
            results: v.pipe(v.array(ScanSchema), v.description('Scan objects')),
          }),
        ),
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
        v.partial(
          v.object({
            results: v.pipe(v.array(ScheduledSchema), v.description('Scheduled scan objects')),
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
        v.partial(
          v.object({
            count: PaginationCountSchema,
            length: PaginationLengthSchema,
            page: PaginationPageSchema,
            page_total: PaginationPageTotalSchema,
            results: v.pipe(v.array(ScheduledSchema), v.description('Scheduled scan objects')),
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
        v.partial(
          v.object({
            results: v.partial(
              v.object({
                high: v.array(
                  v.partial(
                    v.object({
                      '0': v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                        v.description('Date time'),
                      ),
                      '1': v.pipe(v.pipe(v.number(), v.integer()), v.description('Risk score')),
                    }),
                  ),
                ),
                low: v.array(
                  v.partial(
                    v.object({
                      '0': v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                        v.description('Date time'),
                      ),
                      '1': v.pipe(v.pipe(v.number(), v.integer()), v.description('Risk score')),
                    }),
                  ),
                ),
                medium: v.array(
                  v.partial(
                    v.object({
                      '0': v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                        v.description('Date time'),
                      ),
                      '1': v.pipe(v.pipe(v.number(), v.integer()), v.description('Risk score')),
                    }),
                  ),
                ),
              }),
            ),
            step: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.description(''),
              v.metadata({ examples: [86400] }),
            ),
          }),
        ),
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
      schema: resolver(
        v.partial(v.object({ message: v.pipe(v.string(), v.description('Message')) })),
      ),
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
        v.partial(
          v.object({
            length: PaginationLengthSchema,
            page: PaginationPageSchema,
            page_total: PaginationPageTotalSchema,
            pagination_count: PaginationCountSchema,
            results: v.pipe(v.array(TargetSchema), v.description('Target objects')),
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
      schema: resolver(v.partial(v.object({ token: TokenSchema, ttl: TtlSchema }))),
    },
  },
  description: 'Token and respective time to live',
}
export const TopVulnsResponse = {
  content: {
    'application/json': {
      schema: resolver(
        v.array(
          v.partial(
            v.object({
              '0': v.pipe(v.string(), v.description('Vulnerability name')),
              '1': v.pipe(v.string(), v.description('Vulnerability count')),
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
        v.pipe(
          v.partial(v.object({ detail: v.string() })),
          v.metadata({ examples: [{ detail: 'Authentication credentials were not provided.' }] }),
        ),
      ),
    },
  },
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
        v.partial(
          v.object({
            count: PaginationCountSchema,
            length: PaginationLengthSchema,
            page: PaginationPageSchema,
            page_total: PaginationPageTotalSchema,
            results: v.pipe(v.array(UserSchema), v.description('User objects')),
          }),
        ),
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
        v.partial(
          v.object({
            count: PaginationCountSchema,
            length: PaginationLengthSchema,
            page: PaginationPageSchema,
            page_total: PaginationPageTotalSchema,
            results: v.pipe(
              v.array(VulnerabilityDefinitionSchema),
              v.description('Vulnerability definition objects.'),
            ),
          }),
        ),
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
        v.partial(
          v.object({
            count: PaginationCountSchema,
            length: PaginationLengthSchema,
            page: PaginationPageSchema,
            page_total: PaginationPageTotalSchema,
            results: v.pipe(v.array(WebhookSchema), v.description('Webhook objects')),
          }),
        ),
      ),
    },
  },
  description: 'Webhook list',
}
