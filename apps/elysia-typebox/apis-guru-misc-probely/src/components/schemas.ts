import { t } from 'elysia'

export const IdSchema = t.String({
  example: 'jMXUw-BE_2vd',
  description: 'Object id.',
  readOnly: true,
})

export const TokenSchema = t.String({
  example:
    'eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJqdGkiOiJKR3ZRSTkzSTJhc0oiLCJ0ZW5hbnQiOiJwcm9iZWx5IiwidXNlcm5hbWUiOiJxd2VAZGVmbnVsbC5ldSJ9.7KtUn-Oy8aevOCv2lAnDroAJojLXmm7m2A4CX5cjwAk',
  description: 'Authentication token',
  readOnly: true,
})

export const NameSchema = t.String({
  example: 'Object name',
  description: 'Custom name for the resource',
  default: '',
})

export const APIKeySchema = t.Object(
  { id: t.Optional(IdSchema), key: t.Optional(TokenSchema), name: t.Optional(NameSchema) },
  { description: 'API Key object' },
)

export const AccountAutoCollectionSchema = t.UnionEnum(['on', 'off'], {
  example: 'on',
  description: 'Collection for the next billing period is autommatic/manual',
  readOnly: true,
  default: undefined,
})

export const AccountBalanceSchema = t.Integer({
  maximum: 9007199254740991,
  example: 0,
  description: 'Account balance in cents',
})

export const CurrencyCodeSchema = t.String({
  example: 'EUR',
  description: '3 letter currency code',
})

export const FreeTargetQuantitySchema = t.Integer({
  maximum: 9007199254740991,
  example: 3,
  description: 'Number of free targets',
})

export const HasUsedTrialSchema = t.Boolean({
  example: true,
  description: "Has account used up it's trial",
})

export const AccountNextBillingAtSchema = t.Date({
  example: '2018-01-31T16:32:17.238553Z',
  description: 'Date of next billing',
  readOnly: true,
})

export const PlanAllowedScanProfilesSchema = t.Array(t.String({ example: 'normal' }), {
  description: 'List of scan profiles allowed by the plan',
})

export const PlanChargeModelSchema = t.UnionEnum(['per_unit', 'flat_fee'], {
  example: 'per_unit',
  description:
    '* per_unit - each target is paid independently\n* flat_fee - targets are paid as a pool\n',
  readOnly: true,
  default: undefined,
})

export const DescSchema = t.String({
  example: 'Object description',
  description: 'Custom description for the resource',
  default: '',
})

export const PlanIsTrialSchema = t.Boolean({ example: false, description: 'Is this a trial plan' })

export const BillingPeriodSchema = t.String({
  example: 1,
  description: 'Number of of period unit between charges',
})

export const BillingPeriodUnitSchema = t.UnionEnum(['month', 'year'], {
  description: 'Unit of billing period',
  default: undefined,
})

export const PriceSchema = t.Integer({
  maximum: 9007199254740991,
  example: 5000,
  description: 'Price in cents',
})

export const PlanSchema = t.Object({
  allowed_scan_profiles: t.Optional(PlanAllowedScanProfilesSchema),
  charge_model: t.Optional(PlanChargeModelSchema),
  currency_code: t.Optional(CurrencyCodeSchema),
  description: t.Optional(DescSchema),
  id: t.Optional(IdSchema),
  is_trial: t.Optional(PlanIsTrialSchema),
  name: t.Optional(NameSchema),
  period: t.Optional(BillingPeriodSchema),
  period_unit: t.Optional(BillingPeriodUnitSchema),
  price: t.Optional(PriceSchema),
})

export const PlanTargetQuantitySchema = t.Integer({
  maximum: 9007199254740991,
  example: 3,
  description: 'Number of subscribed targets',
})

export const PoolSizeSchema = t.Integer({
  maximum: 9007199254740991,
  example: 5,
  description: 'Maximum number of subscribed target for pool plans',
})

export const AccountStatusSchema = t.UnionEnum(['active', 'trial_ended', 'canceled'], {
  example: 'active',
  description:
    '* active - active subscription, either trial or paying\n* trial_ended - trial ended and subscription was discontinued\n* canceled - subscription canceled\n',
  readOnly: true,
  default: undefined,
})

export const TrialEndSchema = t.Date({
  example: '2018-01-31T16:32:52.226652Z',
  description: 'Trial termination date',
})

export const AccountSchema = t.Object({
  auto_collection: t.Optional(AccountAutoCollectionSchema),
  balance: t.Optional(AccountBalanceSchema),
  balance_currency_code: t.Optional(CurrencyCodeSchema),
  free_target_quantity: t.Optional(FreeTargetQuantitySchema),
  has_used_trial: t.Optional(HasUsedTrialSchema),
  heroku: t.Optional(t.Boolean({ description: 'Heroku accounts (for future use)' })),
  next_billing_at: t.Optional(AccountNextBillingAtSchema),
  plan: t.Optional(PlanSchema),
  plan_target_quantity: t.Optional(PlanTargetQuantitySchema),
  pool_size: t.Optional(PoolSizeSchema),
  status: t.Optional(AccountStatusSchema),
  trialEnd: t.Optional(TrialEndSchema),
})

export const ActionSchema = t.Object({
  action: t.Optional(
    t.Union([t.Null(), t.Literal('trial'), t.Literal('plan'), t.Literal('subscribe')], {
      description:
        'Action to enable targets:\n* null - no action required\n* trial - start a trial\n* plan - select a plan to subscribe\n* subscribe - add target to subscribed plan\n',
    }),
  ),
})

export const ActionsSchema = t.Array(
  t.Object({
    action: t.Optional(
      t.UnionEnum(
        ['edit', 'delete', 'trial', 'plan', 'subscribe', 'unsubscribe', 'archive', 'activate'],
        {
          description:
            'Actions are:\n* edit - edit target\n* delete - delete target\n* trial - start a trial with this target\n* plan - select a subscipition plan with this target\n* subscribe - add target to subscribed plan\n* unsubscribe - remove target from subscription\n* archive - archive target\n* activate - unarchive target\n',
          default: undefined,
        },
      ),
    ),
    label: t.Optional(t.String({ description: 'Label or the action' })),
  }),
)

export const ChangedSchema = t.Date({
  example: '2018-01-31T16:32:17.238553Z',
  description: 'Date time of the last change',
  readOnly: true,
})

export const UserEmailSchema = t.String({
  example: 'example@probely.com',
  description:
    "User's email (changing this resets the user's password and revokes existing tokens)",
})

export const UserIdSchema = t.String({ example: 'jMXUw-BE_2vd', description: "User's id" })

export const UserNameSchema = t.String({ example: 'Henrique Cimento', description: "User's name" })

export const ChangedBySchema = t.Object(
  {
    email: t.Optional(UserEmailSchema),
    id: t.Optional(UserIdSchema),
    name: t.Optional(UserNameSchema),
  },
  { description: 'User that last modified the object', readOnly: true },
)

export const ActivitySchema = t.Object({
  change: t.Optional(
    t.UnionEnum(['created', 'comment', 'found', 'changed'], {
      description:
        'Type of change:\n  * created - First time the issue is found\n  * comment - User left a comment in the timeline\n  * found - Found again in a later scan\n  * changed - One of the parameters of the finding was changed\n   (e.g. severity)\n',
      default: undefined,
    }),
  ),
  changed: t.Optional(ChangedSchema),
  changed_by: t.Optional(ChangedBySchema),
  field: t.Optional(t.String({ description: 'Field that was changed' })),
  old_value: t.Optional(t.String({ description: 'Previous value' })),
  value: t.Optional(t.String({ description: 'New value' })),
})

export const CookiesSchema = t.Array(
  t.Object({
    name: t.Optional(t.String({ example: 'cookie_1', description: 'Cookie name.' })),
    value: t.Optional(t.String({ example: 'cookie_value', description: 'Cookie value.' })),
  }),
  { description: 'Custom cookies name/value pairs' },
)

export const HeadersSchema = t.Array(
  t.Object({
    name: t.Optional(t.String({ example: 'X-Custom-Header', description: 'Header name.' })),
    value: t.Optional(t.String({ example: 'XXXXX', description: 'Header value.' })),
  }),
  { description: 'Custom headers name value pairs' },
)

export const HostSchema = t.String({ description: 'Fully qualified hostname' })

export const IncludeSchema = t.Boolean({ description: 'Use this asset in scans.' })

export const FrameworkNamesSchema = t.String({
  example: 'nginx',
  description: 'Framework/Software name.',
})

export const StackSchema = t.Array(FrameworkNamesSchema, {
  description: 'List of frameworks detected on this resource',
  readOnly: true,
})

export const VerificationDateSchema = t.Date({
  example: '2018-01-31T16:32:52.226652Z',
  description: 'Verification date time',
  readOnly: true,
})

export const VerificationLastErrorSchema = t.String({
  description: 'Reason for last verification failure.',
  readOnly: true,
})

export const VerificationMethodSchema = t.UnionEnum(['dns', 'file'], {
  description:
    'Type of verification:\n* dns - we look or a TXT record on the host you registered containing\n`Probely=<verification_token>`\n* file - on the root of the path you registered we look for a file\nnamed `<verification token>` containing `Probely`.\n',
  readOnly: true,
  default: undefined,
})

export const VerificationTokenSchema = t.String({
  example: 'a38351cb-ede8-4dc8-9366-80d3a7042d9a',
  description: 'Token used to verify',
  readOnly: true,
})

export const VerifiedSchema = t.Boolean({
  description: 'Has resource ownership been verified',
  default: false,
  readOnly: true,
})

export const AssetSchema = t.Object(
  {
    changed: t.Optional(ChangedSchema),
    changed_by: t.Optional(ChangedBySchema),
    cookies: t.Optional(CookiesSchema),
    desc: t.Optional(DescSchema),
    headers: t.Optional(HeadersSchema),
    host: t.Optional(HostSchema),
    id: t.Optional(IdSchema),
    include: t.Optional(IncludeSchema),
    name: t.Optional(NameSchema),
    stack: t.Optional(StackSchema),
    verification_date: t.Optional(VerificationDateSchema),
    verification_last_error: t.Optional(VerificationLastErrorSchema),
    verification_method: t.Optional(VerificationMethodSchema),
    verification_token: t.Optional(VerificationTokenSchema),
    verified: t.Optional(VerifiedSchema),
  },
  { description: 'Secondary domain of a target' },
)

export const AssigneeSchema = t.Object(
  {
    email: t.Optional(UserEmailSchema),
    id: t.Optional(UserIdSchema),
    name: t.Optional(UserNameSchema),
  },
  { description: 'Assigned user' },
)

export const PasswordSchema = t.String({ example: 'dolphins' })

export const BasicAuthUsernameSchema = t.String({ example: 'probely', description: 'Username' })

export const BasicAuthSchema = t.Object(
  { password: t.Optional(PasswordSchema), username: t.Optional(BasicAuthUsernameSchema) },
  { description: 'Basic authentication credentials' },
)

export const AddressSchema = t.String({ description: 'Address' })

export const CitySchema = t.String({ example: 'Munich', description: 'City' })

export const CountrySchema = t.String({
  example: 'DE',
  description: 'ISO 3166 alpha-2 country code',
})

export const EmailSchema = t.String({ description: 'Contact email' })

export const FirstNameSchema = t.String({ description: 'First name' })

export const LastNameSchema = t.String({ description: 'Last name' })

export const RegistrationNumberSchema = t.String({ description: 'Company registration number' })

export const VatSchema = t.String({ description: 'Company VAT registration number' })

export const ZipCodeSchema = t.String({ description: 'Address ZIP code' })

export const BillingSchema = t.Object({
  address: AddressSchema,
  city: CitySchema,
  country: CountrySchema,
  email: EmailSchema,
  first_name: FirstNameSchema,
  last_name: LastNameSchema,
  other: t.Optional(t.String({ description: 'Extra data' })),
  reg_number: t.Optional(RegistrationNumberSchema),
  vat_number: VatSchema,
  zip: ZipCodeSchema,
})

export const CreatedBySchema = t.Object(
  {
    email: t.Optional(UserEmailSchema),
    id: t.Optional(UserIdSchema),
    name: t.Optional(UserNameSchema),
  },
  { description: 'User that created the object', readOnly: true },
)

export const DefinitionSchema = t.Object(
  {
    desc: t.Optional(t.String({ description: 'Vulnerability definition description.' })),
    id: t.Optional(t.String({ description: 'Vulnerability definition id.' })),
    name: t.Optional(t.String({ description: 'Vulnerability definition name.' })),
  },
  { readOnly: true },
)

export const UserIsActiveSchema = t.Boolean({
  description: 'Deleted users are marked as not active',
})

export const UserIsAdminSchema = t.Boolean({ description: 'Account admin', readOnly: true })

export const UserIsBillingAdminSchema = t.Boolean({
  description: 'Billing contact for the account',
})

export const UserTitleSchema = t.UnionEnum(
  ['ceo', 'cto', 'cso', 'seceng', 'dev', 'devop', 'manager', 'other'],
  { default: undefined },
)

export const UserSchema = t.Object({
  changed: t.Optional(ChangedSchema),
  changed_by: t.Optional(ChangedBySchema),
  email: t.Optional(UserEmailSchema),
  id: t.Optional(IdSchema),
  is_active: t.Optional(UserIsActiveSchema),
  is_admin: t.Optional(UserIsAdminSchema),
  is_billing_admin: t.Optional(UserIsBillingAdminSchema),
  name: t.Optional(UserNameSchema),
  title: t.Optional(UserTitleSchema),
})

export const ScanProfileSchema = t.UnionEnum(['safe', 'normal', 'full', 'lightning'], {
  example: 'normal',
  description:
    "* lightning - fast simple scan\n* normal - default profile\n* full - does everything the default profile does and adds boolean based\nSQL injection tests\n* safe - doesn't use any content changing methods (no POST, DELETE, etc)\nand tries fewer payloads for SQL injection tests\n",
  default: 'normal',
})

export const ConnectedTargetSchema = t.String({
  description: 'Id of the connected target in a multi-environment targets.\n',
})

export const EnabledSchema = t.Boolean({
  description:
    "Certain operations (e.g. changing a target's `type`) may require going through billing. Until the change is reverted or the billing is settled.\n",
  readOnly: true,
})

export const EnvironmentSchema = t.UnionEnum(['testing', 'production'], {
  description: 'Multi-environment targets can identify environments using this property.\n',
  default: 'testing',
})

export const ReportTypeSchema = t.UnionEnum(['default', 'owasp', 'pci'], {
  description:
    '* default - default report, no extra information added\n* owasp - adds table on OWASP Top 10 most critical web application risks\n* pci - adds table on PCI requirements\n',
  default: undefined,
})

export const FormLoginSchema = t.Array(
  t.Object({
    name: t.Optional(t.String({ example: 'username', description: 'Field name/id' })),
    value: t.Optional(t.String({ example: 'probely', description: 'Field input' })),
  }),
  { description: 'Form login field name, field input pairs' },
)

export const FormLoginCheckPatternSchema = t.String({
  description: 'Pattern to check successful authentication (not used)',
  default: '',
})

export const FormLoginUrlSchema = t.String({
  example: 'https://app.probely.com/',
  description: 'URL for the form login',
  default: '',
})

export const HasBasicAuthSchema = t.Boolean({
  example: true,
  description: 'Use basic authentication in scan',
  default: false,
})

export const HasFormLoginSchema = t.Boolean({
  example: true,
  description: 'Does the resource use form login',
  default: false,
})

export const SiteHostSchema = t.String({
  example: 'app.probely.com',
  description: 'Site host',
  default: '',
  readOnly: true,
})

export const SiteUrlSchema = t.String({
  example: 'https://app.probely.com',
  description:
    'Site URL, it should include the path if the site is not located at the root. This URL can only be set once.\n',
  default: '',
})

export const WhitelistSchema = t.Array(
  t.String({
    example: '/private/path/',
    description: 'Paths that the spider should visit that are not directly accessible\n',
  }),
)

export const SiteSchema = t.Object(
  {
    basic_auth: t.Optional(BasicAuthSchema),
    changed: t.Optional(ChangedSchema),
    changed_by: t.Optional(ChangedBySchema),
    cookies: t.Optional(CookiesSchema),
    desc: t.Optional(DescSchema),
    form_login: t.Optional(FormLoginSchema),
    form_login_check_pattern: t.Optional(FormLoginCheckPatternSchema),
    form_login_url: t.Optional(FormLoginUrlSchema),
    has_basic_auth: t.Optional(HasBasicAuthSchema),
    has_form_login: t.Optional(HasFormLoginSchema),
    headers: t.Optional(HeadersSchema),
    host: t.Optional(SiteHostSchema),
    id: t.Optional(IdSchema),
    name: t.Optional(NameSchema),
    stack: t.Optional(StackSchema),
    url: t.Optional(SiteUrlSchema),
    verification_date: t.Optional(VerificationDateSchema),
    verification_last_error: t.Optional(VerificationLastErrorSchema),
    verification_method: t.Optional(VerificationMethodSchema),
    verification_token: t.Optional(VerificationTokenSchema),
    verified: t.Optional(VerifiedSchema),
    whitelist: t.Optional(WhitelistSchema),
  },
  { description: 'Main resource associated with a target' },
)

export const TargetTypeSchema = t.UnionEnum(['free', 'single', 'multi'], {
  description:
    'The type of a target determines what the limitations imposed on a\ntarget.\n* free - Every account is allowed to have 5 free targets, these targets\ndo not need to be verified but can only perform lightning\nscans.\n* single - Single environment targets need to be verified but are\nallowed to run any type of scan allowed by the plan.\n* multi - Multi environment targets are used when you want\nto scan the same application in different environments.\n',
  default: 'single',
})

export const TargetSchema = t.Object({
  allowed_scan_profiles: t.ReadonlyOptional(
    t.Array(
      t.Object({
        id: t.Optional(ScanProfileSchema),
        name: t.Optional(t.String({ description: 'Name of the scan profile.' })),
      }),
      { description: 'Valid scan profiles for the target.', readOnly: true },
    ),
  ),
  assets: t.ReadonlyOptional(
    t.Array(AssetSchema, {
      description: 'Secondary domains that should be scanned',
      readOnly: true,
    }),
  ),
  changed: t.Optional(ChangedSchema),
  changed_by: t.Optional(ChangedBySchema),
  connected_target: t.Optional(ConnectedTargetSchema),
  enabled: t.Optional(EnabledSchema),
  environment: t.Optional(EnvironmentSchema),
  id: t.Optional(IdSchema),
  labels: t.Optional(
    t.Array(t.String(), {
      description:
        'User labels for the scope. (This feature is currently only available for certain accounts,\nplease contact our support if you are interested in using it)\n',
    }),
  ),
  name: t.Optional(NameSchema),
  report_type: t.Optional(ReportTypeSchema),
  scan_profile: t.Optional(ScanProfileSchema),
  site: t.Optional(SiteSchema),
  type: t.Optional(TargetTypeSchema),
})

export const ScanCompletedSchema = t.Date({
  example: '2018-01-31T16:32:17.238553Z',
  description: 'Date time of scan completion',
  readOnly: true,
})

export const CreatedSchema = t.Date({
  example: '2018-01-31T16:32:17.238553Z',
  description: 'Date time of creation',
  readOnly: true,
})

export const ScanStartedSchema = t.Date({
  example: '2018-01-31T16:32:17.238553Z',
  description: 'Date time of scan start',
  readOnly: true,
})

export const ScanStatusSchema = t.UnionEnum(
  [
    'queued',
    'started',
    'under_review',
    'completed',
    'completed_with_errors',
    'failed',
    'canceled',
    'canceling',
  ],
  {
    description:
      'Current scan status:\n  * queued - Scan queued to start\n  * started - Scan currently running\n  * under_review - Scan is complete but we need to verify some findings\n  * completed - Scan complete\n  * completed_with_errors - Scan complete with error(s) in non essential modules\n  * failed - Something went seriously wrong during the scan\n  * canceled - Scan was canceled\n  * canceling - Stopping scan\n',
    default: undefined,
  },
)

export const TargetSimpleSchema = t.Object(
  {
    desc: t.Optional(DescSchema),
    id: t.Optional(IdSchema),
    name: t.Optional(NameSchema),
    stack: t.Optional(StackSchema),
    url: t.Optional(t.String({ description: "Target's site URL" })),
  },
  { readOnly: true },
)

export const ScanSchema = t.Object({
  changed: t.Optional(ChangedSchema),
  changed_by: t.Optional(ChangedBySchema),
  completed: t.Optional(ScanCompletedSchema),
  crawler: t.Optional(
    t.Object(
      {
        error: t.Optional(
          t.Array(t.String(), { description: 'List of possible errors from the crawler' }),
        ),
        state: t.Optional(
          t.UnionEnum(['started', 'ended'], {
            description: 'The current state of the crawler',
            default: undefined,
          }),
        ),
        status: t.Optional(
          t.Object(
            {
              '0': t.Optional(
                t.Integer({ maximum: 9007199254740991, description: 'Number of crawled URLs' }),
              ),
              '1': t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description: 'Total number of URLs in the queue',
                }),
              ),
            },
            { description: 'The number of crawled URLs and total number of URLs in the queue' },
          ),
        ),
        warning: t.Optional(
          t.Array(t.String(), { description: 'List of possible warnings from the crawler' }),
        ),
      },
      { description: 'Information on the status of the crawling step of the scanning process' },
    ),
  ),
  created: t.Optional(CreatedSchema),
  created_by: t.Optional(CreatedBySchema),
  fingerprinter: t.Optional(
    t.Object(
      {
        count: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'The number of detected frameworks/software on the target',
          }),
        ),
        error: t.Optional(
          t.Array(t.String(), { description: 'List of possible errors from the fingerprinter' }),
        ),
        state: t.Optional(
          t.UnionEnum(['started', 'ended'], {
            description: 'The current state of the fingerprinter',
            default: undefined,
          }),
        ),
        warning: t.Optional(
          t.Array(t.String(), { description: 'List of possible warnings from the fingerprinter' }),
        ),
      },
      { description: 'Information on the status of the crawling step of the scanning process' },
    ),
  ),
  highs: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Number of high severity findings in this scan',
    }),
  ),
  id: t.Optional(IdSchema),
  lows: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Number of low severity findings in this scan',
    }),
  ),
  mediums: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Number of medium severity findings in this scan',
    }),
  ),
  scan_profile: t.Optional(ScanProfileSchema),
  scanner: t.Optional(
    t.Object(
      {
        error: t.Optional(
          t.Array(t.String(), { description: 'List of possible errors from the scanner' }),
        ),
        state: t.Optional(
          t.UnionEnum(['started', 'ended'], {
            description: 'The current state of the scanner',
            default: undefined,
          }),
        ),
        status: t.Optional(
          t.Object(
            {
              '0': t.Optional(
                t.Integer({ maximum: 9007199254740991, description: 'Number of completed tasks' }),
              ),
              '1': t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description: 'Total number of tasks in the queue',
                }),
              ),
            },
            {
              description:
                'The number of scanner tasks completed and total number of tasks in the queue',
            },
          ),
        ),
        warning: t.Optional(
          t.Array(t.String(), { description: 'List of possible warnings from the scanner' }),
        ),
      },
      {
        description:
          'Information on the status of the search for vulnerabilities of the scanning process',
      },
    ),
  ),
  started: t.Optional(ScanStartedSchema),
  status: t.Optional(ScanStatusSchema),
  target: t.Optional(TargetSimpleSchema),
})

export const FindingCVSSScoreSchema = t.Number({
  format: 'float',
  example: 6.5,
  description: 'CVSS score',
  readOnly: true,
})

export const FindingCVSSVectorSchema = t.String({
  example: 'CVSS:3.0/AV:N/AC:L/PR:N/UI:N/S:U/C:L/I:L/A:N',
  description: 'CVSS vector',
  readOnly: true,
})

export const FindingInsertionPointSchema = t.UnionEnum(
  ['cookie', 'header', 'parameter', 'arbitrary_url_param_name', 'url_path_folder', ''],
  {
    description:
      'An insertion point is the place in the HTTP request where the\nmalicious payload is injected to exploit the vulnerability.\n  * cookie - Payload injected into the value of an HTTP cookie\n  * header - Payload injected into the header of an HTTP request\n  * parameter - Payload injected into the value of a query string\n  parameter\n  * arbitrary_url_param - Payload injected into the value of an\n  arbitrarily added query string parameter\n  * url_filename - Payload injected into the URL filename part\n  * url_folder - Payload injected into the URL folder part\n  * multipart_parameter - Payload is inserted into the value of a\n  parameter attribute within a multi-part message body (such as\n  the name of an uploaded file).\n  * <empty> - No payload to inject.\n',
    readOnly: true,
    default: undefined,
  },
)

export const MethodSchema = t.UnionEnum(
  ['GET', 'OPTIONS', 'POST', 'PUT', 'PATCH', 'DELETE', 'HEAD'],
  { description: 'HTTP method', readOnly: true, default: undefined },
)

export const ReporterSchema = t.Object(
  {
    email: t.Optional(UserEmailSchema),
    id: t.Optional(UserIdSchema),
    name: t.Optional(UserNameSchema),
  },
  { description: 'Reporting user', readOnly: true },
)

export const RequestsSchema = t.Array(
  t.Object({ request: t.Optional(t.String()), response: t.Optional(t.String()) }),
  { description: 'Request response pairs that produced the finding', readOnly: true },
)

export const FindingSeveritySchema = t.UnionEnum([10, 20, 30], {
  description:
    'Severity, how serious the issue is considered:\n  * 10 - low\n  * 20 - medium\n  * 30 - high\n',
  default: undefined,
})

export const FindingStateSchema = t.UnionEnum(['notfixed', 'invalid', 'accepted', 'fixed'], {
  description:
    'Finding state:\n  * notfixed - Issue can still be exploited\n  * invalid - Issue determined to be a false positive\n  * accepted - Issue will not be solved and the risk was accepted\n  * fixed - No problem here anymore\n',
  default: undefined,
})

export const FindingSchema = t.Object({
  assignee: t.Optional(AssigneeSchema),
  changed: t.Optional(ChangedSchema),
  changed_by: t.Optional(ChangedBySchema),
  comment: t.Optional(t.String({ description: 'User comment left on the finding.' })),
  cvss_score: t.Optional(FindingCVSSScoreSchema),
  cvss_vector: t.Optional(FindingCVSSVectorSchema),
  definition: t.Optional(DefinitionSchema),
  evidence: t.ReadonlyOptional(
    t.String({ description: 'Evidence for the finding.', readOnly: true }),
  ),
  extra: t.ReadonlyOptional(
    t.String({ description: 'Extra data for the finding.', readOnly: true }),
  ),
  fix: t.ReadonlyOptional(
    t.String({ description: 'Fix sugestion for the vulnerability and framework', readOnly: true }),
  ),
  id: t.Optional(IdSchema),
  insertion_point: t.Optional(FindingInsertionPointSchema),
  labels: t.Optional(t.Array(t.String(), { description: 'User labels for the finding.' })),
  last_found: t.ReadonlyOptional(
    t.Date({
      example: '2018-02-19T18:58:50.906015Z',
      description: 'Date time of the last time the vulnerability was found.',
      readOnly: true,
    }),
  ),
  method: t.Optional(MethodSchema),
  parameter: t.ReadonlyOptional(
    t.String({ description: 'Vulnerable paramenter.', readOnly: true }),
  ),
  params: t.ReadonlyOptional(t.String({ description: 'Request parameters', readOnly: true })),
  path: t.ReadonlyOptional(t.String({ description: 'Finding path.', readOnly: true })),
  reporter: t.Optional(ReporterSchema),
  requests: t.Optional(RequestsSchema),
  scans: t.ReadonlyOptional(
    t.Array(t.String(), {
      description: 'Scan ids where this finding was present.',
      readOnly: true,
    }),
  ),
  severity: t.Optional(FindingSeveritySchema),
  state: t.Optional(FindingStateSchema),
  target: t.Optional(TargetSimpleSchema),
  url: t.ReadonlyOptional(t.String({ description: 'Full finding URL', readOnly: true })),
  value: t.ReadonlyOptional(t.String({ description: 'Value for parameter.', readOnly: true })),
})

export const EventContentSchema = t.Union([UserSchema, TargetSchema, ScanSchema, FindingSchema], {
  description: 'Event object.',
  readOnly: true,
})

export const EventTypeSchema = t.UnionEnum(
  [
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
  ],
  {
    example: 'scan_started',
    description:
      'Event type:\n- `user_created` new user added to account\n- `user_deleted` user deleted from account\n- `target_created` new target added to account\n- `target_deleted` target deleted from account\n- `target_verified` target ownership verified\n- `target_verification_failed` target ownership verification failed\n- `scan_started` scan started on target\n- `scan_canceled` scan on target canceled\n- `scan_completed` scan finished with successfuly\n- `scan_failed` scan finished unsuccessfuly\n- `finding_detected` new finding detected (not found before)\n- `finding_fixed` finding was fixed\n',
    readOnly: true,
    default: undefined,
  },
)

export const EventObjectTypeSchema = t.UnionEnum(['user', 'target', 'scan', 'finding'], {
  description: 'Type of object in the event content.\n',
  readOnly: true,
  default: undefined,
})

export const EventOccurredAtSchema = t.Date({
  example: '2018-01-31T16:32:17.238553Z',
  description: 'Date time of when the event occurred',
  readOnly: true,
})

export const WebhookApiVersionSchema = t.Literal('v1', {
  description: 'API version for the webhook',
})

export const WebhookCheckCertSchema = t.Boolean({
  description: 'Verify webhook URL HTTPS certificate',
})

export const WebhookURLSchema = t.String({ description: 'URL to post events to (must be https)' })

export const WebhookSchema = t.Object({
  api_version: t.Optional(WebhookApiVersionSchema),
  changed: t.Optional(ChangedSchema),
  changed_by: t.Optional(ChangedBySchema),
  check_cert: t.Optional(WebhookCheckCertSchema),
  created: t.Optional(ChangedSchema),
  created_by: t.Optional(ChangedBySchema),
  id: t.Optional(IdSchema),
  name: t.Optional(NameSchema),
  url: WebhookURLSchema,
})

export const WebhookListSchema = t.Array(WebhookSchema)

export const EventSchema = t.Object(
  {
    content: t.Optional(EventContentSchema),
    event_type: t.Optional(EventTypeSchema),
    id: t.Optional(IdSchema),
    object_type: t.Optional(EventObjectTypeSchema),
    ocurred_at: t.Optional(EventOccurredAtSchema),
    webhooks: t.Optional(WebhookListSchema),
  },
  { readOnly: true },
)

export const FindingBulkIdsSchema = t.Object({
  ids: t.Array(t.String(), { description: 'Array of finding ids' }),
})

export const FindingBulkRetestSchema = t.Intersect([
  FindingBulkIdsSchema,
  t.Object({ scan_profile: t.Optional(ScanProfileSchema) }),
])

export const FindingUpdateSchema = t.Object({
  assignee: t.Optional(AssigneeSchema),
  changed: t.Optional(ChangedSchema),
  changed_by: t.Optional(ChangedBySchema),
  comment: t.Optional(t.String({ description: 'User comment left on the finding.' })),
  cvss_score: t.Optional(FindingCVSSScoreSchema),
  cvss_vector: t.Optional(FindingCVSSVectorSchema),
  definition: t.Optional(DefinitionSchema),
  evidence: t.ReadonlyOptional(
    t.String({ description: 'Evidence for the finding.', readOnly: true }),
  ),
  extra: t.ReadonlyOptional(
    t.String({ description: 'Extra data for the finding.', readOnly: true }),
  ),
  fix: t.ReadonlyOptional(
    t.String({ description: 'Fix sugestion for the vulnerability and framework', readOnly: true }),
  ),
  id: t.Optional(IdSchema),
  insertion_point: t.Optional(FindingInsertionPointSchema),
  labels: t.Optional(t.Array(t.String(), { description: 'User labels for the finding.' })),
  last_found: t.ReadonlyOptional(
    t.Date({
      example: '2018-02-19T18:58:50.906015Z',
      description: 'Date time of the last time the vulnerability was found.',
      readOnly: true,
    }),
  ),
  method: t.Optional(MethodSchema),
  parameter: t.ReadonlyOptional(
    t.String({ description: 'Vulnerable paramenter.', readOnly: true }),
  ),
  params: t.ReadonlyOptional(t.String({ description: 'Request parameters', readOnly: true })),
  path: t.ReadonlyOptional(t.String({ description: 'Finding path.', readOnly: true })),
  reporter: t.Optional(ReporterSchema),
  requests: t.Optional(RequestsSchema),
  scans: t.ReadonlyOptional(
    t.Array(t.String(), {
      description: 'Scan ids where this finding was present.',
      readOnly: true,
    }),
  ),
  severity: t.Optional(FindingSeveritySchema),
  state: t.Optional(FindingStateSchema),
  target: t.Optional(TargetSimpleSchema),
  url: t.ReadonlyOptional(t.String({ description: 'Full finding URL', readOnly: true })),
  value: t.ReadonlyOptional(t.String({ description: 'Value for parameter.', readOnly: true })),
})

export const FindingBulkUpdateSchema = t.Intersect([FindingBulkIdsSchema, FindingUpdateSchema])

export const FrameworkSchema = t.Object({
  desc: t.Optional(t.String({ description: 'Framework description' })),
  id: t.Optional(IdSchema),
  name: t.Optional(IdSchema),
})

export const IntegrationFieldsSchema = t.Object({
  heroku: t.Optional(t.Boolean()),
  jira_cloud: t.Optional(t.Boolean()),
  jira_server: t.Optional(t.Boolean()),
  slack: t.Optional(t.Boolean()),
})

export const IntegrationsSchema = t.Object(
  {
    available: t.Optional(IntegrationFieldsSchema),
    installed: t.Optional(IntegrationFieldsSchema),
  },
  { description: 'Available and installed integrations' },
)

export const AccountPlanIdSchema = t.String({
  example: 'jMXUw-BE_2vd',
  description: 'Current plan id',
  readOnly: true,
})

export const InvoiceSchema = t.Object({
  amount_due: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'Amount remaining to pay in cents' }),
  ),
  amount_paid: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'Amount already paid in cents' }),
  ),
  currency_code: t.Optional(CurrencyCodeSchema),
  discounts: t.Optional(
    t.Array(
      t.Object({
        amount: t.Optional(
          t.Integer({ maximum: 9007199254740991, description: 'Discounted amount in cents' }),
        ),
        description: t.Optional(t.String({ description: 'Discount description' })),
      }),
    ),
  ),
  line_items: t.Optional(
    t.Array(
      t.Object({
        amount: t.Optional(
          t.Integer({ maximum: 9007199254740991, description: 'Total amount in cents' }),
        ),
        description: t.Optional(t.String({ description: 'Charge description' })),
        discount_amount: t.Optional(
          t.Integer({ maximum: 9007199254740991, description: 'Discount amount in cents' }),
        ),
        quantity: t.Optional(
          t.Integer({ maximum: 9007199254740991, description: 'Units charged' }),
        ),
        tax_amount: t.Optional(
          t.Integer({ maximum: 9007199254740991, description: 'Tax amount in cents' }),
        ),
        unit_amount: t.Optional(
          t.Integer({ maximum: 9007199254740991, description: 'Price per unit in cents' }),
        ),
      }),
    ),
  ),
  plan: t.Optional(t.String({ description: 'Plan name' })),
  plan_id: t.Optional(AccountPlanIdSchema),
  sub_total: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'Price before taxes in cents' }),
  ),
  taxes: t.Optional(
    t.Array(
      t.Object({
        tax_amount: t.Optional(
          t.Integer({ maximum: 9007199254740991, description: 'Amount of tax in cents' }),
        ),
        tax_name: t.Optional(t.String({ description: 'Name of applied tax' })),
        tax_rate: t.Optional(t.Number({ format: 'float', description: 'Tax rate' })),
      }),
    ),
  ),
  total: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'Price after taxes in cents' }),
  ),
})

export const JiraIssueIdSchema = t.String({
  description: 'Jira issue id connected to this finding',
})

export const JiraSelectiveSyncSchema = t.Boolean({
  description: 'Selective sync active for this finding.',
})

export const JiraFindingSchema = t.Object({
  issue_id: t.Optional(JiraIssueIdSchema),
  selective_sync: t.Optional(JiraSelectiveSyncSchema),
})

export const JiraIssuePrioritySchema = t.Object(
  {
    id: t.Optional(t.String({ example: '3', description: 'Jira issue priority id' })),
    name: t.Optional(t.String({ example: 'Medium', description: 'Jira issue priority name' })),
  },
  { description: 'Jira issue priority.' },
)

export const JiraIssueStatusSchema = t.Object(
  {
    id: t.Optional(t.String({ example: '10003', description: 'Jira issue status id' })),
    name: t.Optional(t.String({ example: 'Backlog', description: 'Jira issue status name' })),
  },
  { description: 'Jira issue status.' },
)

export const JiraIssueTypeSchema = t.Object(
  {
    id: t.Optional(t.String({ example: '10003', description: 'Jira issue type id' })),
    name: t.Optional(t.String({ example: 'Story', description: 'Jira issue type name' })),
  },
  { description: 'Jira issue type.' },
)

export const JiraProjectSchema = t.Object(
  {
    id: t.Optional(t.String({ example: '10001', description: 'Jira project id' })),
    name: t.Optional(t.String({ example: 'Project', description: 'Jira project name' })),
  },
  { description: 'Jira project.' },
)

export const JiraAllowJiraSchema = t.Boolean({
  description: 'Is this target allowed Jira integration.',
})

export const JiraAutoSyncSchema = t.Boolean({
  description: 'Automatically synchronise all findings to Jira issues.',
})

export const JiraIssueTypeIdSchema = t.String({
  description: 'Id of the issue type to be created in Jira.',
})

export const JiraPriorityMappingSchema = t.Object({
  '10': t.Optional(
    t.String({
      description: 'Id of the Jira priority that low severity findings should be mapped to.',
    }),
  ),
  '20': t.Optional(
    t.String({
      description: 'Id of the Jira priority that medium severity findings should be mapped to.',
    }),
  ),
  '30': t.Optional(
    t.String({
      description: 'Id of the Jira status that high severity findings should be mapped to.',
    }),
  ),
})

export const JiraProjectIdSchema = t.String({
  description: 'Id of the Jira project where issues for this target will be created.',
})

export const JiraStatusMappingSchema = t.Object({
  accepted: t.Optional(
    t.String({
      description: 'Id of the Jira status that `accepted` findings should be mapped to.',
    }),
  ),
  fixed: t.Optional(
    t.String({ description: 'Id of the Jira status that `fixed` findings should be mapped to.' }),
  ),
  invalid: t.Optional(
    t.String({ description: 'Id of the Jira status that `invalid` findings should be mapped to.' }),
  ),
  notfixed: t.Optional(
    t.String({
      description: 'Id of the Jira status that `notfixed` findings should be mapped to.',
    }),
  ),
})

export const JiraScopeSchema = t.Object({
  allow_jira: t.Optional(JiraAllowJiraSchema),
  auto_sync: t.Optional(JiraAutoSyncSchema),
  issue_type_id: t.Optional(JiraIssueTypeIdSchema),
  priority_mapping: t.Optional(JiraPriorityMappingSchema),
  project_id: t.Optional(JiraProjectIdSchema),
  status_mapping: t.Optional(JiraStatusMappingSchema),
})

export const KeySchema = t.Object({
  id: t.Optional(IdSchema),
  key: t.Optional(TokenSchema),
  name: t.Optional(IdSchema),
})

export const LabelSchema = t.Object({ id: t.Optional(IdSchema), name: t.Optional(NameSchema) })

export const UsernameSchema = t.String({ example: 'example@probely.com' })

export const LoginSchema = t.Object({ password: PasswordSchema, username: UsernameSchema })

export const ScanDateTimeSchema = t.Date({ description: 'Date time of next scan' })

export const RecurrenceSchema = t.UnionEnum(['d', 'w', 'm', 'q', ''], {
  description:
    "Scan recurrence:\n  * d - daily\n  * w - weekly\n  * m - monthly\n  * q - quarterly\n  * '' - no recurrence\n",
  default: undefined,
})

export const ScheduledSchema = t.Object({
  changed: t.Optional(ChangedSchema),
  changed_by: t.Optional(ChangedBySchema),
  date_time: t.Optional(ScanDateTimeSchema),
  id: t.Optional(t.String({ example: 'QJxMvgPebu0e', description: 'Scheduled object id' })),
  recurrence: t.Optional(RecurrenceSchema),
  target: t.Optional(TargetSimpleSchema),
})

export const SlackSchema = t.Object(
  {
    notify_finding_fixed: t.Optional(
      t.Boolean({ description: 'Notify of fixed findings.', default: false }),
    ),
    notify_high_findings: t.Optional(
      t.Boolean({ description: 'Notify of new high severity findings.', default: false }),
    ),
    notify_low_findings: t.Optional(
      t.Boolean({ description: 'Notify of new low severity findings.', default: false }),
    ),
    notify_medium_findings: t.Optional(
      t.Boolean({ description: 'Notify of new medium severity findings.', default: false }),
    ),
    notify_scan_completed: t.Optional(
      t.Boolean({ description: 'Notify of completed scans.', default: false }),
    ),
    notify_scan_started: t.Optional(
      t.Boolean({ description: 'Notify of started scans.', default: false }),
    ),
    webhook_url: t.Optional(
      t.String({ description: 'Slack notification webhook url.', default: '' }),
    ),
  },
  { description: 'Options for slack notifications' },
)

export const CouponsSchema = t.Array(t.String(), { description: 'Coupon ids', writeOnly: true })

export const TargetIdsSchema = t.Array(IdSchema)

export const SubscriptionSchema = t.Object({
  coupon_ids: t.Optional(CouponsSchema),
  plan_id: t.Optional(AccountPlanIdSchema),
  target_ids: t.Optional(TargetIdsSchema),
})

export const VulnerabilityDefinitionSchema = t.Object(
  {
    changed: t.Optional(ChangedSchema),
    desc: t.Optional(DescSchema),
    id: t.Optional(IdSchema),
    name: t.Optional(NameSchema),
  },
  { readOnly: true },
)

export const EmailTokenSchema = t.String({
  example: 'KJUUCY2VIVEHO5KJGVHQ====-PJZXGNKSGNQVSODFPJGQ====-GYZDKOI=-8065bfbf8a0192774f3f/',
  description: 'Reset token received in the user email',
})

export const PaginationCountSchema = t.Integer({
  maximum: 9007199254740991,
  example: 6,
  description: 'Number of objects in the response.',
})

export const PaginationLengthSchema = t.Integer({
  maximum: 9007199254740991,
  example: 10,
  description: 'Number of objects per page.',
  default: 10,
})

export const PaginationPageSchema = t.Integer({
  maximum: 9007199254740991,
  example: 1,
  description: 'Current page.',
  default: 1,
})

export const PaginationPageTotalSchema = t.Integer({
  maximum: 9007199254740991,
  example: 1,
  description: 'Number of pages.',
})

export const TokenBodySchema = t.String({
  example:
    'eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJqdGkiOiJKR3ZRSTkzSTJhc0oiLCJ0ZW5hbnQiOiJwcm9iZWx5IiwidXNlcm5hbWUiOiJxd2VAZGVmbnVsbC5ldSJ9.7KtUn-Oy8aevOCv2lAnDroAJojLXmm7m2A4CX5cjwAk',
  description: 'Authentication token',
})

export const TtlSchema = t.Integer({
  maximum: 9007199254740991,
  example: 31536000,
  description: 'Token time to live in seconds',
})

export const VerificationTypeSchema = t.UnionEnum(['dns', 'file'], {
  description:
    'Type of verification:\n* dns - we look or a TXT record on the host you registered containing\n`Probely=<verification_token>`\n* file - on the root of the path you registered we look for a file\nnamed `<verification token>` containing `Probely`.\n',
  default: undefined,
})
